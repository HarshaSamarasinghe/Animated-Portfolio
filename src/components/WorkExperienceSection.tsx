import govLogo from '../images/GovLogo.png';
import flmsDemoImage from '../images/FLMS_demo.png';

interface ExperienceItem {
  id: string;
  index: string;
  role: string;
  organization: string;
  period: string;
  project: string;
  logo: string;
  logoAlt: string;
  previewImage?: string;
  previewAlt?: string;
  liveUrl?: string;
  highlights: string[];
  tech: string[];
}

const WORK_EXPERIENCES: ExperienceItem[] = [
  {
    id: 'pmo-ict',
    index: '01',
    role: 'Software Engineer Intern',
    organization: "Prime Minister's Office - ICT Division, Sri Lanka.",
    period: 'June 2026 – December 2026',
    project: 'Foreign Leave Management System (FLMS)',
    logo: govLogo,
    logoAlt: "Government of Sri Lanka emblem — Prime Minister's Office ICT Division",
    previewImage: flmsDemoImage,
    previewAlt: 'Foreign Leave Management System (FLMS) preview',
    liveUrl: 'https://pas.pmoffice.gov.lk:903/',
    highlights: [
      'Developed and maintained web application features using Laravel, PHP, React.js, and MySQL and integrated RESTful APIs to connect frontend and backend functionalities.',
      'Improved Public officer and Parliament application forms by implementing input validation, date handling, and user-friendly interface enhancements.',
      'Implemented file upload and download features, PDF letter generation, and application workflow improvements. Also fixed bugs and enhanced dashboard features, search, filtering, and pagination using Git and GitHub.',
      'Identified and resolved software issues through debugging, troubleshooting, and problem-solving to improve system functionality, security, scalability and reliability.',
      'Gained practical industrial experience by working in a professional software development environment, collaborating with team members, and contributing to a real-world web application project.',
    ],
    tech: [
      'Laravel',
      'PHP',
      'React.js',
      'JavaScript',
      'MySQL',
      'REST APIs',
      'CSS',
      'Framer Motion',
      'Google Auth',
    ],
  },
];

export function WorkExperienceSection() {
  return (
    <section
      id="experience"
      className="experience-section"
      aria-labelledby="experience-heading"
    >
      <div className="container experience-inner">
        <div className="experience-header">
          <p className="experience-eyebrow">Professional Experience</p>
          <h2 id="experience-heading" className="experience-title">
            Work Experience
          </h2>
        </div>

        <ol className="experience-list">
          {WORK_EXPERIENCES.map((item) => (
            <li key={item.id} className="experience-item">
              <article className="experience-card">
                <div className="experience-card__top">
                  <span className="experience-period">{item.period}</span>
                  {/* <span className="experience-index">#{item.index}</span> */}
                </div>

                <div className="experience-card__header-body">
                  <div className="experience-card__heading">
                    <h3 className="experience-role">{item.role}</h3>
                    <p className="experience-organization">
                      {item.organization}
                    </p>
                    <p className="experience-project">
                      <span className="experience-project__label">
                        Project:
                      </span>{' '}
                      <span className="experience-project__name">
                        {item.project}
                      </span>
                    </p>
                  </div>

                  <div className="experience-logo-wrap">
                    <img
                      src={item.logo}
                      alt={item.logoAlt}
                      width={116}
                      height={116}
                      loading="lazy"
                      decoding="async"
                      className="experience-logo"
                    />
                  </div>
                </div>

                <div
                  className={
                    item.previewImage
                      ? 'experience-content-grid'
                      : 'experience-content-single'
                  }
                >
                  <ul className="experience-highlights">
                    {item.highlights.map((point, idx) => (
                      <li key={idx} className="experience-highlight-item">
                        <span
                          className="experience-bullet"
                          aria-hidden="true"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>

                  {item.previewImage && (
                    <div className="experience-preview">
                      <div className="experience-preview__frame">
                        <img
                          src={item.previewImage}
                          alt={item.previewAlt ?? `${item.project} preview`}
                          loading="lazy"
                          decoding="async"
                          className="experience-preview__img"
                        />
                        {/* <span className="experience-preview__badge">
                          <span
                            className="experience-preview__dot"
                            aria-hidden="true"
                          />
                          Live Preview
                        </span> */}

                        {item.liveUrl && (
                          <a
                            href={item.liveUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="cta-pill cta-pill--accent experience-live-btn"
                          >
                            <span>See Live App</span>
                            <span
                              className="cta-pill__circle"
                              aria-hidden="true"
                            >
                              <svg
                                viewBox="0 0 16 16"
                                width="13"
                                height="13"
                                fill="none"
                              >
                                <path
                                  d="M4.5 11.5 11.5 4.5m0 0H5.75m5.75 0v5.75"
                                  stroke="currentColor"
                                  strokeWidth="1.75"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                />
                              </svg>
                            </span>
                          </a>
                        )}
                      </div>
                    </div>
                  )}
                </div>

                <div className="experience-card__footer">
                  <span className="experience-tech-label">Tech</span>
                  <ul
                    className="experience-tech-list"
                    aria-label="Technologies used"
                  >
                    {item.tech.map((skill) => (
                      <li key={skill} className="experience-tech-pill">
                        {skill}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
