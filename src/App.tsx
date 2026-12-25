import { useCallback, useEffect, useRef, useState } from 'react';
import { ScrollSequence } from './components/ScrollSequence';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { TrustedBrandsSection } from './components/TrustedBrandsSection';
import { EducationSection } from './components/EducationSection';
import { WorkExperienceSection } from './components/WorkExperienceSection';
import { ProjectsGridSection } from './components/ProjectsGridSection';
import { ProjectsSection } from './components/ProjectsSection';
import { ProgrammingLanguagesSection } from './components/ProgrammingLanguagesSection';
import { PROJECTS } from './data/projects';

const OPEN_HOME_LEAVE_MS = 100;
const EXIT_PROJECTS_MS =100;
const HOME_ENTER_MS =100;

function isProjectsRoute(hash: string): boolean {
  return hash === '#/projects' || hash.startsWith('#/projects/');
}

function getInitialProjectIndex(hash: string): number {
  const match = hash.match(/^#\/projects\/(\d+)$/);
  if (!match) return 0;
  const parsed = Number.parseInt(match[1], 10) - 1;
  if (Number.isNaN(parsed) || parsed < 0 || parsed >= PROJECTS.length) {
    return 0;
  }
  return parsed;
}

export function App() {
  const [isProjectsPage, setIsProjectsPage] = useState<boolean>(() =>
    isProjectsRoute(window.location.hash)
  );
  const [selectedProjectIndex, setSelectedProjectIndex] = useState<number>(() =>
    getInitialProjectIndex(window.location.hash)
  );
  const [isLeavingHome, setIsLeavingHome] = useState(false);
  const [isLeavingProjects, setIsLeavingProjects] = useState(false);
  const [isEnteringHome, setIsEnteringHome] = useState(false);

  const savedScrollYRef = useRef<number | null>(null);
  const openTimerRef = useRef<number | null>(null);
  const exitTimerRef = useRef<number | null>(null);
  const enterHomeTimerRef = useRef<number | null>(null);
  const isTransitioningRef = useRef(false);
  const isProjectsPageRef = useRef(isProjectsPage);

  useEffect(() => {
    isProjectsPageRef.current = isProjectsPage;
  }, [isProjectsPage]);

  const clearPendingTimers = useCallback(() => {
    if (openTimerRef.current !== null) {
      window.clearTimeout(openTimerRef.current);
      openTimerRef.current = null;
    }
    if (exitTimerRef.current !== null) {
      window.clearTimeout(exitTimerRef.current);
      exitTimerRef.current = null;
    }
    if (enterHomeTimerRef.current !== null) {
      window.clearTimeout(enterHomeTimerRef.current);
      enterHomeTimerRef.current = null;
    }
  }, []);

  const scrollSmoothlyToProjects = useCallback(() => {
    window.requestAnimationFrame(() => {
      const projectsEl = document.getElementById('projects');
      if (projectsEl) {
        const targetTop = Math.max(
          0,
          projectsEl.getBoundingClientRect().top + window.scrollY - 72
        );
        window.scrollTo({
          top: targetTop,
          behavior: 'instant' as ScrollBehavior,
        });
      } else if (savedScrollYRef.current !== null) {
        window.scrollTo({
          top: savedScrollYRef.current,
          behavior: 'instant' as ScrollBehavior,
        });
      }
      savedScrollYRef.current = null;
    });
  }, []);

  const triggerHomeEntrance = useCallback(() => {
    setIsEnteringHome(true);
    if (enterHomeTimerRef.current !== null) {
      window.clearTimeout(enterHomeTimerRef.current);
    }
    enterHomeTimerRef.current = window.setTimeout(() => {
      setIsEnteringHome(false);
      enterHomeTimerRef.current = null;
    }, HOME_ENTER_MS);
  }, []);

  const openProjectsPage = useCallback(
    (index = 0) => {
      if (isTransitioningRef.current) return;
      isTransitioningRef.current = true;

      const safeIndex = index >= 0 && index < PROJECTS.length ? index : 0;
      savedScrollYRef.current = window.scrollY;
      setIsEnteringHome(false);
      setIsLeavingHome(true);

      openTimerRef.current = window.setTimeout(() => {
        openTimerRef.current = null;
        setIsLeavingHome(false);
        setIsLeavingProjects(false);
        setSelectedProjectIndex(safeIndex);
        setIsProjectsPage(true);
        isTransitioningRef.current = false;

        const nextHash =
          safeIndex > 0 ? `#/projects/${safeIndex + 1}` : '#/projects';
        if (window.location.hash !== nextHash) {
          window.history.pushState(
            { view: 'projects', index: safeIndex },
            '',
            nextHash
          );
        }

        window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
      }, OPEN_HOME_LEAVE_MS);
    },
    []
  );

  const returnToPortfolio = useCallback(() => {
    if (isTransitioningRef.current) return;
    isTransitioningRef.current = true;
    setIsLeavingProjects(true);

    exitTimerRef.current = window.setTimeout(() => {
      exitTimerRef.current = null;
      setIsProjectsPage(false);
      setIsLeavingProjects(false);
      isTransitioningRef.current = false;
      triggerHomeEntrance();

      if (
        window.history.state?.view === 'projects' ||
        isProjectsRoute(window.location.hash)
      ) {
        window.history.replaceState({ view: 'home' }, '', '#projects');
      }

      scrollSmoothlyToProjects();
    }, EXIT_PROJECTS_MS);
  }, [scrollSmoothlyToProjects, triggerHomeEntrance]);

  useEffect(() => {
    const syncFromLocation = () => {
      const hash = window.location.hash;
      const showProjects = isProjectsRoute(hash);

      if (showProjects) {
        clearPendingTimers();
        isTransitioningRef.current = false;
        setIsLeavingHome(false);
        setIsLeavingProjects(false);
        setIsProjectsPage(true);
        setSelectedProjectIndex(getInitialProjectIndex(hash));
        window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
      } else if (isProjectsPageRef.current) {
        clearPendingTimers();
        isTransitioningRef.current = false;
        setIsProjectsPage(false);
        setIsLeavingProjects(false);
        triggerHomeEntrance();
        scrollSmoothlyToProjects();
      }
    };

    window.addEventListener('hashchange', syncFromLocation);
    window.addEventListener('popstate', syncFromLocation);
    return () => {
      window.removeEventListener('hashchange', syncFromLocation);
      window.removeEventListener('popstate', syncFromLocation);
    };
  }, [clearPendingTimers, scrollSmoothlyToProjects, triggerHomeEntrance]);

  useEffect(() => {
    return () => clearPendingTimers();
  }, [clearPendingTimers]);

  const homeMainClass = isLeavingHome
    ? 'portfolio-content portfolio-content--leaving'
    : isEnteringHome
      ? 'portfolio-content portfolio-content--entering'
      : 'portfolio-content';

  return (
    <>
      <ScrollSequence />

      {isProjectsPage ? (
        <main
          className={
            isLeavingProjects
              ? 'projects-page-root projects-page-root--exiting'
              : 'projects-page-root'
          }
        >
          <ProjectsSection
            key={selectedProjectIndex}
            initialIndex={selectedProjectIndex}
            onBack={returnToPortfolio}
          />
        </main>
      ) : (
        <>
          <Navbar />
          <main className={homeMainClass}>
            <HeroSection />
            <EducationSection />
            <WorkExperienceSection />
            <ProjectsGridSection onOpenProjects={openProjectsPage} />
            <ProgrammingLanguagesSection />
            <TrustedBrandsSection />
          </main>
        </>
      )}
    </>
  );
}

export default App;
