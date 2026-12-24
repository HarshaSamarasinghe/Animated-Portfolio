import cvPdf from '../documents/Harsha Samarasighe CV v4.2.pdf';

interface ProjectCardItem {
  id: string;
  index: string;
  category: string;
  title: string;
}

const PROJECTS: ProjectCardItem[] = [
  {
    id: 'project-01',
    index: '01',
    category: 'Brand Strategy',
    title: 'Monolith Outerwear',
  },
  {
    id: 'project-02',
    index: '02',
    category: 'Brand Identity Design',
    title: 'Sonic Studio',
  },
  {
    id: 'project-03',
    index: '03',
    category: 'Packaging Design',
    title: 'Noir Botanicals',
  },
];

export function BehindDesignsSection() {
  return (
    <section id="about" className="behind-section">
      <div className="container behind-inner">
        <div className="behind-header">
          <div className="behind-left">
            <p className="behind-eyebrow">Behind the Designs</p>
            <h2 className="behind-title">
              Shaping
              <br />
              Experiences That
              <br />
              Make Life Simpler
            </h2>
          </div>

          <div className="behind-right" id="contact">
            <p className="behind-lead">
              I&apos;m a product designer focused on building clean, intuitive
              interfaces that solve real-world problems.
            </p>

            <div className="behind-cta-row">
              <p className="behind-cta-caption">
                Let&apos;s Build Something
                <br />
                Meaningful Together
              </p>

              <a
                href={cvPdf}
                download="Harsha Samarasighe CV v4.2.pdf"
                className="cta-pill cta-pill--accent"
              >
                <span>Download CV</span>
                <span className="cta-pill__circle" aria-hidden="true">
                  <svg viewBox="0 0 16 16" width="13" height="13" fill="none">
                    <path
                      d="M8 2.75v7.5m0 0-3-3m3 3 3-3M3.25 12.75h9.5"
                      stroke="currentColor"
                      strokeWidth="1.75"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
              </a>
            </div>
          </div>
        </div>

        <div id="projects" className="projects-grid">
          {PROJECTS.map((project) => (
            <article key={project.id} className="project-card">
              <div className="project-card__top">
                <span className="project-card__index">#{project.index}</span>
                <span className="project-card__arrow" aria-hidden="true">
                  <svg viewBox="0 0 16 16" width="15" height="15" fill="none">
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

              <div className="project-card__bottom">
                <p className="project-card__category">{project.category}</p>
                <h3 className="project-card__title">{project.title}</h3>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
