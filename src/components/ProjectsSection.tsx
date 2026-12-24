import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type TouchEvent,
} from 'react';
import { PROJECTS, type ProjectItem } from '../data/projects';
import { ProjectBackdrop } from './ProjectBackdrop';

const TRANSITION_DURATION_MS = 820;
const AUTOPLAY_DURATION_MS = 5500;

interface MorphState {
  project: ProjectItem;
  fromRect: { top: number; left: number; width: number; height: number };
  toSize: { width: number; height: number };
  expanded: boolean;
}

interface ProjectsSectionProps {
  initialIndex?: number;
  onBack?: () => void;
}

export function ProjectsSection({
  initialIndex = 0,
  onBack,
}: ProjectsSectionProps) {
  const safeInitialIndex =
    initialIndex >= 0 && initialIndex < PROJECTS.length ? initialIndex : 0;

  const [activeIndex, setActiveIndex] = useState(safeInitialIndex);
  const [prevIndex, setPrevIndex] = useState<number | null>(null);
  const [transitionId, setTransitionId] = useState(0);
  const [morphLayer, setMorphLayer] = useState<MorphState | null>(null);

  const stageRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const prevCardLeftsRef = useRef<Map<string, number>>(new Map());
  const isAnimatingRef = useRef(false);
  const transitionTimerRef = useRef<number | null>(null);
  const touchStartXRef = useRef<number | null>(null);

  const activeProject = PROJECTS[activeIndex];
  const outgoingProject = prevIndex !== null ? PROJECTS[prevIndex] : null;

  // Ordered preview queue: the remaining 5 projects following the active one
  const previewQueue = useMemo(() => {
    const queue: Array<{ project: ProjectItem; originalIndex: number }> = [];
    for (let offset = 1; offset < PROJECTS.length; offset += 1) {
      const idx = (activeIndex + offset) % PROJECTS.length;
      queue.push({ project: PROJECTS[idx], originalIndex: idx });
    }
    return queue;
  }, [activeIndex]);

  const navigateTo = useCallback(
    (targetIndex: number) => {
      if (isAnimatingRef.current || targetIndex === activeIndex) return;

      const stageEl = stageRef.current;
      const targetProject = PROJECTS[targetIndex];
      const targetCardEl = cardRefs.current[targetProject.id];

      // Snapshot current preview card X positions for smooth FLIP sliding
      const snapshot = new Map<string, number>();
      Object.entries(cardRefs.current).forEach(([id, el]) => {
        if (el) {
          snapshot.set(id, el.getBoundingClientRect().left);
        }
      });
      prevCardLeftsRef.current = snapshot;

      // Measure starting rect for the expanding card-to-hero morph
      let fromRect: MorphState['fromRect'] | null = null;
      let toSize: MorphState['toSize'] | null = null;
      if (stageEl) {
        const stageRect = stageEl.getBoundingClientRect();
        toSize = { width: stageRect.width, height: stageRect.height };

        if (targetCardEl) {
          const cardRect = targetCardEl.getBoundingClientRect();
          const isWithinStage =
            cardRect.width > 0 &&
            cardRect.left < stageRect.right + 40 &&
            cardRect.right > stageRect.left;

          if (isWithinStage) {
            fromRect = {
              top: cardRect.top - stageRect.top,
              left: cardRect.left - stageRect.left,
              width: cardRect.width,
              height: cardRect.height,
            };
          }
        }

        // Fallback starting card position (e.g. clicking Previous when last card is off-edge)
        if (!fromRect) {
          const fallbackWidth = Math.min(200, stageRect.width * 0.34);
          const fallbackHeight = Math.min(285, stageRect.height * 0.46);
          fromRect = {
            top: Math.max(24, stageRect.height - fallbackHeight - 104),
            left: stageRect.width - fallbackWidth - 28,
            width: fallbackWidth,
            height: fallbackHeight,
          };
        }
      }

      isAnimatingRef.current = true;
      setPrevIndex(activeIndex);
      setActiveIndex(targetIndex);
      setTransitionId((id) => id + 1);

      if (fromRect && toSize) {
        setMorphLayer({
          project: targetProject,
          fromRect,
          toSize,
          expanded: false,
        });
      }

      if (transitionTimerRef.current !== null) {
        window.clearTimeout(transitionTimerRef.current);
      }

      transitionTimerRef.current = window.setTimeout(() => {
        setMorphLayer(null);
        setPrevIndex(null);
        isAnimatingRef.current = false;
        transitionTimerRef.current = null;
      }, TRANSITION_DURATION_MS);
    },
    [activeIndex]
  );

  const handleNext = useCallback(() => {
    navigateTo((activeIndex + 1) % PROJECTS.length);
  }, [activeIndex, navigateTo]);

  const handlePrev = useCallback(() => {
    navigateTo((activeIndex - 1 + PROJECTS.length) % PROJECTS.length);
  }, [activeIndex, navigateTo]);

  // Trigger expansion on next frame after morph layer mounts at card rect
  useEffect(() => {
    if (!morphLayer || morphLayer.expanded) return;

    let raf2 = 0;
    const raf1 = window.requestAnimationFrame(() => {
      raf2 = window.requestAnimationFrame(() => {
        setMorphLayer((current) =>
          current ? { ...current, expanded: true } : null
        );
      });
    });

    return () => {
      window.cancelAnimationFrame(raf1);
      window.cancelAnimationFrame(raf2);
    };
  }, [morphLayer]);

  // Smooth FLIP slide animation for the preview card deck
  useLayoutEffect(() => {
    const prevLefts = prevCardLeftsRef.current;
    if (prevLefts.size === 0) return;

    const animatedEls: HTMLButtonElement[] = [];

    previewQueue.forEach(({ project }, slotIndex) => {
      const el = cardRefs.current[project.id];
      if (!el) return;

      const oldLeft = prevLefts.get(project.id);
      const newLeft = el.getBoundingClientRect().left;

      if (oldLeft !== undefined) {
        const deltaX = oldLeft - newLeft;
        if (Math.abs(deltaX) > 1) {
          el.style.transition = 'none';
          el.style.transform = `translate3d(${deltaX}px, 0, 0)`;
          animatedEls.push(el);
        }
      } else {
        // Newly entering card (previous active hero joining the deck)
        const enterOffset = slotIndex === 0 ? -36 : 72;
        el.style.transition = 'none';
        el.style.transform = `translate3d(${enterOffset}px, 0, 0) scale(0.9)`;
        el.style.opacity = '0';
        animatedEls.push(el);
      }
    });

    prevCardLeftsRef.current = new Map();

    if (animatedEls.length === 0) return;

    // Force single layout flush before transitioning to resting coordinates
    void stageRef.current?.offsetWidth;

    const raf = window.requestAnimationFrame(() => {
      animatedEls.forEach((el) => {
        el.style.transition =
          'transform 760ms cubic-bezier(0.76, 0, 0.24, 1), opacity 620ms ease, border-color 0.28s ease';
        el.style.transform = 'translate3d(0, 0, 0) scale(1)';
        el.style.opacity = '1';
      });
    });

    const cleanup = window.setTimeout(() => {
      animatedEls.forEach((el) => {
        el.style.transition = '';
        el.style.transform = '';
        el.style.opacity = '';
      });
    }, TRANSITION_DURATION_MS);

    return () => {
      window.cancelAnimationFrame(raf);
      window.clearTimeout(cleanup);
    };
  }, [previewQueue]);

  // Global keyboard navigation for full-screen page (ArrowLeft, ArrowRight, Escape)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        handleNext();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        handlePrev();
      } else if (e.key === 'Escape' && onBack) {
        e.preventDefault();
        onBack();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleNext, handlePrev, onBack]);

  // Continuous autoplay regardless of mouse hover or focus
  useEffect(() => {
    const timer = window.setTimeout(() => {
      handleNext();
    }, AUTOPLAY_DURATION_MS);

    return () => window.clearTimeout(timer);
  }, [activeIndex, handleNext]);

  // Cleanup pending timer on unmount
  useEffect(() => {
    return () => {
      if (transitionTimerRef.current !== null) {
        window.clearTimeout(transitionTimerRef.current);
      }
    };
  }, []);

  const handleTouchStart = (e: TouchEvent<HTMLDivElement>) => {
    touchStartXRef.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: TouchEvent<HTMLDivElement>) => {
    if (touchStartXRef.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartXRef.current;
    const deltaX = endX - touchStartXRef.current;
    touchStartXRef.current = null;

    if (Math.abs(deltaX) > 48) {
      if (deltaX < 0) {
        handleNext();
      } else {
        handlePrev();
      }
    }
  };

  return (
    <section
      id="projects"
      className="projects-fullscreen-page"
      aria-labelledby="projects-heading"
    >
      <div
        ref={stageRef}
        className="ps-stage ps-stage--fullscreen"
        role="region"
        aria-roledescription="carousel"
        aria-label="Featured projects showcase"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        {/* Top screen-edge loading line */}
        <div className="ps-autoplay-track" aria-hidden="true">
          <span
            key={`sweep-${activeIndex}`}
            className="ps-autoplay-fill"
            style={{ animationDuration: `${AUTOPLAY_DURATION_MS}ms` }}
          />
        </div>

        {/* Static Active Background (or outgoing background underneath during morph) */}
        <div className="ps-bg-layer" aria-hidden="true">
          {outgoingProject ? (
            <div className="ps-bg ps-bg--outgoing">
              <ProjectBackdrop project={outgoingProject} />
            </div>
          ) : (
            <div className="ps-bg ps-bg--active">
              <ProjectBackdrop project={activeProject} />
            </div>
          )}

          {/* Expanding FLIP Card-to-Hero Morph Layer */}
          {morphLayer && (
            <div
              className={
                morphLayer.expanded
                  ? 'ps-morph-layer ps-morph-layer--expanded'
                  : 'ps-morph-layer'
              }
              style={
                morphLayer.expanded
                  ? {
                      top: '0px',
                      left: '0px',
                      width: `${morphLayer.toSize.width}px`,
                      height: `${morphLayer.toSize.height}px`,
                      borderRadius: '0px',
                    }
                  : {
                      top: `${morphLayer.fromRect.top}px`,
                      left: `${morphLayer.fromRect.left}px`,
                      width: `${morphLayer.fromRect.width}px`,
                      height: `${morphLayer.fromRect.height}px`,
                      borderRadius: '18px',
                    }
              }
            >
              <ProjectBackdrop project={morphLayer.project} />
            </div>
          )}
        </div>

        {/* Full-Screen Top Header preserving all original section header content + Back button */}
        <header className="ps-fullscreen-header">
          <div className="ps-fullscreen-header__left">
            <p className="projects-eyebrow">The things</p>
            <h1 id="projects-heading" className="ps-fullscreen-title">
              I&apos;VE&nbsp;&nbsp;&nbsp;DONE
            </h1>
            {/* <p className="ps-fullscreen-subtitle">
              Six full-stack, mobile, and creative engineering builds — click
              any preview card or use the controls to explore.
            </p> */}
          </div>

          {onBack && (
            <button
              type="button"
              className="ps-back-btn"
              onClick={onBack}
              aria-label="Back to portfolio"
            >
              <svg
                viewBox="0 0 16 16"
                width="15"
                height="15"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M12.75 8h-9.5m0 0 3.5-3.5M3.25 8l3.5 3.5"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span>Back to Portfolio</span>
            </button>
          )}
        </header>

        {/* Foreground Content Grid */}
        <div className="ps-foreground">
          {/* Left Side: Animated Project Details */}
          <div className="ps-details-col">
            {outgoingProject && (
              <div
                key={`exit-${transitionId}`}
                className="ps-details ps-details--exiting"
                aria-hidden="true"
              >
                <span className="ps-accent-bar" />
                <p className="ps-category">{outgoingProject.category}</p>
                <h2 className="ps-hero-title">
                  <span>{outgoingProject.titleLines[0]}</span>
                  <span>{outgoingProject.titleLines[1]}</span>
                </h2>
                <p className="ps-description">{outgoingProject.description}</p>
              </div>
            )}

            <div
              key={`enter-${transitionId}`}
              className={
                transitionId > 0
                  ? 'ps-details ps-details--entering'
                  : 'ps-details'
              }
            >
              <span className="ps-accent-bar ps-anim-bar" />

              <div className="ps-mask">
                <p className="ps-category ps-anim-line ps-anim-d1">
                  {activeProject.category}
                </p>
              </div>

              <h2 className="ps-hero-title">
                <span className="ps-mask">
                  <span className="ps-anim-line ps-anim-d2">
                    {activeProject.titleLines[0]}
                  </span>
                </span>
                <span className="ps-mask">
                  <span className="ps-anim-line ps-anim-d3">
                    {activeProject.titleLines[1]}
                  </span>
                </span>
              </h2>

              <p className="ps-description ps-anim-fade ps-anim-d4">
                {activeProject.description}
              </p>

              <ul
                className="ps-tech-list ps-anim-fade ps-anim-d5"
                aria-label="Technologies used"
              >
                {activeProject.tech.map((item) => (
                  <li key={item} className="ps-tech-pill">
                    {item}
                  </li>
                ))}
              </ul>

              <div className="ps-actions ps-anim-fade ps-anim-d6">
                <a
                  href={activeProject.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="ps-icon-cta"
                  aria-label={`View ${activeProject.shortTitle} source code on GitHub`}
                  title="View on GitHub"
                >
                  <svg
                    viewBox="0 0 24 24"
                    width="17"
                    height="17"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
                  </svg>
                </a>

                <a
                  href={activeProject.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="ps-outline-cta"
                >
                  <span>{activeProject.ctaLabel}</span>
                  <svg
                    viewBox="0 0 16 16"
                    width="14"
                    height="14"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M4.5 11.5 11.5 4.5m0 0H5.75m5.75 0v5.75"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </a>
              </div>
            </div>
          </div>

          {/* Right Side: Upcoming Preview Card Deck + Bottom Controls */}
          <div className="ps-deck-col">
            <div className="ps-deck-viewport">
              <div className="ps-deck-track">
                {previewQueue.map(({ project, originalIndex }) => (
                  <button
                    key={project.id}
                    ref={(el) => {
                      cardRefs.current[project.id] = el;
                    }}
                    type="button"
                    className="ps-preview-card"
                    onClick={() => navigateTo(originalIndex)}
                    aria-label={`Show project ${project.index}: ${project.shortTitle}`}
                  >
                    <ProjectBackdrop project={project} compact />

                    <span className="ps-preview-card__index">
                      #{project.index}
                    </span>

                    <div className="ps-preview-card__body">
                      <span className="ps-preview-card__bar" />
                      <span className="ps-preview-card__category">
                        {project.category.split(' · ')[0]}
                      </span>
                      <span className="ps-preview-card__title">
                        {project.titleLines[0]}
                        <br />
                        {project.titleLines[1]}
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Bottom Navigation Controls + Rolling Counter */}
            <div className="ps-controls">
              <div className="ps-nav-buttons">
                <button
                  type="button"
                  className="ps-nav-btn"
                  onClick={handlePrev}
                  aria-label="Previous project"
                >
                  <svg
                    viewBox="0 0 16 16"
                    width="16"
                    height="16"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M10 3.5 5.5 8l4.5 4.5"
                      stroke="currentColor"
                      strokeWidth="1.75"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </button>

                <button
                  type="button"
                  className="ps-nav-btn"
                  onClick={handleNext}
                  aria-label="Next project"
                >
                  <svg
                    viewBox="0 0 16 16"
                    width="16"
                    height="16"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M6 3.5 10.5 8 6 12.5"
                      stroke="currentColor"
                      strokeWidth="1.75"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </button>
              </div>

              <div
                className="ps-counter"
                aria-live="polite"
                aria-label={`Project ${activeIndex + 1} of ${PROJECTS.length}`}
              >
                <div className="ps-counter__viewport">
                  <div
                    className="ps-counter__track"
                    style={{
                      transform: `translateY(-${activeIndex * 100}%)`,
                    }}
                  >
                    {PROJECTS.map((project) => (
                      <span key={project.id} className="ps-counter__num">
                        {project.index}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
