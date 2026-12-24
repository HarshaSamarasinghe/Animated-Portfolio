import sbamvLogo from '../images/SBAMV Logo Transparent.png';
import kvLogo from '../images/KV Logo Transparent.png';
import sliitLogo from '../images/SLIIT Logo Transparent.png';

interface SubjectResult {
  name: string;
  grade: string;
}

interface EducationItem {
  id: string;
  index: string;
  period: string;
  isCurrent?: boolean;
  institution: string;
  qualification: string;
  logo?: string;
  logoAlt?: string;
  description?: string;
  subjects?: SubjectResult[];
  highlight?: string;
  note?: string;
}

const EDUCATION_HISTORY: EducationItem[] = [
  {
    id: 'st-bernadettes',
    index: '01',
    period: '2008 - 2019',
    institution: "St/Bernadette's Model School, Polgahawela",
    qualification: 'GCE Ordinary Level',
    logo: sbamvLogo,
    logoAlt: "St/Bernadette's Model School, Polgahawela logo",
    highlight: "Passed with 8A's and 1B.",
  },
  {
    id: 'kegalu-vidyalaya',
    index: '02',
    period: '2020 - 2022',
    institution: 'Kegalu Vidyalaya, Kegalle',
    qualification: 'GCE Advanced Level',
    logo: kvLogo,
    logoAlt: 'Kegalu Vidyalaya, Kegalle logo',
    subjects: [
      { name: 'Biology', grade: 'S' },
      { name: 'Physics', grade: 'S' },
      { name: 'Chemistry', grade: 'S' },
      { name: 'General English', grade: 'C' },
    ],
    note: 'Completed with 3 passes in the first attempt.',
  },
  {
    id: 'sliit',
    index: '03',
    period: '2023 May - Present',
    isCurrent: true,
    institution:
      'Faculty of Computing, Sri Lanka Institute of Information Technology (SLIIT)',
    qualification: 'BSc. (Hons) in Information Technology Specializing in Software Engineering',
    logo: sliitLogo,
    logoAlt: 'Sri Lanka Institute of Information Technology (SLIIT) logo',
    description:
      "I'm a 4th year undergraduate with hands-on experience in software development, skilled in problem-solving and modern computing technologies, with a strong foundation in academic research and practical applications.",
    highlight: 'Current GPA: 3.1',
  },
];

export function EducationSection() {
  return (
    <section
      id="education"
      className="education-section"
      aria-labelledby="education-heading"
    >
      <div className="container education-inner">
        <div className="education-header">
          <p className="education-eyebrow">Academic Background</p>
          <h2 id="education-heading" className="education-title">
            Education
          </h2>
        </div>

        <ol className="education-timeline">
          {EDUCATION_HISTORY.map((item) => (
            <li key={item.id} className="education-item">
              <div className="education-marker" aria-hidden="true">
                <span
                  className={
                    item.isCurrent
                      ? 'education-dot education-dot--current'
                      : 'education-dot'
                  }
                />
              </div>

              <article className="education-card">
                <div className="education-card__top">
                  <span
                    className={
                      item.isCurrent
                        ? 'education-period education-period--current'
                        : 'education-period'
                    }
                  >
                    {item.period}
                  </span>
                  {/* <span className="education-index">#{item.index}</span> */}
                </div>

                <div className="education-card__body">
                  <div className="education-card__content">
                    <div className="education-card__heading">
                      <h3 className="education-qualification">
                        {item.qualification}
                      </h3>
                      <p className="education-institution">
                        {item.institution}
                      </p>
                    </div>

                    {item.description && (
                      <p className="education-description">
                        {item.description}
                      </p>
                    )}

                    {item.subjects && item.subjects.length > 0 && (
                      <div className="education-subjects">
                        <p className="education-subjects__label">Subjects</p>
                        <ul className="education-subjects__list">
                          {item.subjects.map((subject) => (
                            <li
                              key={subject.name}
                              className="education-subject-chip"
                            >
                              <span className="education-subject-chip__name">
                                {subject.name}
                              </span>
                              <span className="education-subject-chip__grade">
                                {subject.grade}
                              </span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {(item.highlight || item.note) && (
                      <div className="education-card__footer">
                        {item.highlight && (
                          <span className="education-highlight">
                            {item.highlight}
                          </span>
                        )}
                        {item.note && (
                          <p className="education-note">{item.note}</p>
                        )}
                      </div>
                    )}
                  </div>

                  {item.logo && (
                    <div className="education-logo-wrap">
                      <img
                        src={item.logo}
                        alt={item.logoAlt ?? `${item.institution} logo`}
                        width={120}
                        height={120}
                        loading="lazy"
                        decoding="async"
                        className="education-logo"
                      />
                    </div>
                  )}
                </div>
              </article>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
