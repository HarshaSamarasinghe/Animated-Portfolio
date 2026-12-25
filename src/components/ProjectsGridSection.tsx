import { PROJECTS } from '../data/projects';
import { ProjectBackdrop } from './ProjectBackdrop';
import flmsDemoImage from '../images/FLMS_demo.png';
import sportZagaDemoImage from '../images/SportZaga_demo.png';
import scholaHubDemoImage from '../images/ScholaHub_demo.png';
import artisanDemoImage from '../images/ARTISAN_demo.png';
import bioGridDemoImage from '../images/BioGrid_demo.png';
import savendraGardenDemoImage from '../images/SavendraGarden_demo.png';

const GRID_DEMO_IMAGES: Record<string, string> = {
  flms: flmsDemoImage,
  sportszaga: sportZagaDemoImage,
  scholahub: scholaHubDemoImage,
  artisan: artisanDemoImage,
  biogrid: bioGridDemoImage,
  savendra_garden: savendraGardenDemoImage,
};

interface ProjectsGridSectionProps {
  onOpenProjects: (initialIndex?: number) => void;
}

export function ProjectsGridSection({
  onOpenProjects,
}: ProjectsGridSectionProps) {
  return (
    <section
      id="projects"
      className="projects-grid-section"
      aria-labelledby="projects-grid-heading"
    >
      <div className="container projects-grid-inner">
        <div className="projects-grid-header">
          <div className="projects-grid-header__left">
            <p className="projects-eyebrow">Selected Works</p>
            <h2 id="projects-grid-heading" className="projects-title">
              Featured Projects
            </h2>
          </div>

          {/* <p className="projects-subtitle">
            Six full-stack, mobile, and creative engineering builds — select a
            card or open the full interactive showcase.
          </p> */}
        </div>

        <div className="pg-grid">
          {PROJECTS.map((project, idx) => (
            <article key={project.id} className="pg-card">
              <button
                type="button"
                className="pg-card__trigger"
                onClick={() => onOpenProjects(idx)}
                aria-label={`Open ${project.shortTitle} in full-screen showcase`}
              >
                <div className="pg-card__media">
                  <ProjectBackdrop
                    project={{ ...project, image: GRID_DEMO_IMAGES[project.id] }}
                    compact
                  />
                  <span className="pg-card__index">#{project.index}</span>
                </div>

                <div className="pg-card__body">
                  <div className="pg-card__top">
                    <p className="pg-card__category">
                      {project.category.split(' · ')[0]}
                    </p>
                    <span className="pg-card__arrow" aria-hidden="true">
                      <svg
                        viewBox="0 0 16 16"
                        width="14"
                        height="14"
                        fill="none"
                      >
                        <path
                          d="M4.5 11.5 11.5 4.5m0 0H5.75m5.75 0v5.75"
                          stroke="currentColor"
                          strokeWidth="1.6"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </span>
                  </div>

                  <h3 className="pg-card__title">{project.shortTitle}</h3>
                  <p className="pg-card__desc">{project.description}</p>

                  <ul
                    className="pg-card__tech"
                    aria-label={`${project.shortTitle} technologies`}
                  >
                    {project.tech.slice(0, 3).map((item) => (
                      <li key={item} className="pg-card__pill">
                        {item}
                      </li>
                    ))}
                    {project.tech.length > 3 && (
                      <li className="pg-card__pill pg-card__pill--more">
                        +{project.tech.length - 3}
                      </li>
                    )}
                  </ul>
                </div>
              </button>
            </article>
          ))}
        </div>

        <div className="projects-grid-cta">
          <button
            type="button"
            className="cta-pill cta-pill--accent pg-see-more-btn"
            onClick={() => onOpenProjects(0)}
          >
            <span>See More Projects</span>
            <span className="cta-pill__circle" aria-hidden="true">
              <svg viewBox="0 0 16 16" width="13" height="13" fill="none">
                <path
                  d="M3.25 8h9.5m0 0-3.5-3.5M12.75 8l-3.5 3.5"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
          </button>
        </div>
      </div>
    </section>
  );
}
