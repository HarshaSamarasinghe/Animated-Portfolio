import type { CSSProperties } from 'react';

interface TechStackItem {
  name: string;
  icon: string;
  glow: string;
  invert?: boolean;
}

const DEVICON_BASE =
  'https://cdn.jsdelivr.net/gh/devicons/devicon@v2.16.0/icons';

const TECH_STACK: TechStackItem[] = [
  {
    name: 'TypeScript',
    icon: `${DEVICON_BASE}/typescript/typescript-original.svg`,
    glow: 'rgba(49, 120, 198, 0.55)',
  },
  {
    name: 'JavaScript',
    icon: `${DEVICON_BASE}/javascript/javascript-original.svg`,
    glow: 'rgba(247, 223, 30, 0.5)',
  },
  {
    name: 'Python',
    icon: `${DEVICON_BASE}/python/python-original.svg`,
    glow: 'rgba(55, 118, 171, 0.55)',
  },
  {
    name: 'Rust',
    icon: `${DEVICON_BASE}/rust/rust-original.svg`,
    glow: 'rgba(255, 255, 255, 0.4)',
    invert: true,
  },
  {
    name: 'Go',
    icon: `${DEVICON_BASE}/go/go-original.svg`,
    glow: 'rgba(0, 173, 216, 0.55)',
  },
  {
    name: 'Java',
    icon: `${DEVICON_BASE}/java/java-original.svg`,
    glow: 'rgba(231, 111, 0, 0.5)',
  },
  {
    name: 'C++',
    icon: `${DEVICON_BASE}/cplusplus/cplusplus-original.svg`,
    glow: 'rgba(0, 89, 156, 0.55)',
  },
  {
    name: 'C#',
    icon: `${DEVICON_BASE}/csharp/csharp-original.svg`,
    glow: 'rgba(155, 79, 150, 0.55)',
  },
  {
    name: 'Kotlin',
    icon: `${DEVICON_BASE}/kotlin/kotlin-original.svg`,
    glow: 'rgba(127, 82, 255, 0.55)',
  },
  {
    name: 'Swift',
    icon: `${DEVICON_BASE}/swift/swift-original.svg`,
    glow: 'rgba(240, 81, 56, 0.55)',
  },
  {
    name: 'React',
    icon: `${DEVICON_BASE}/react/react-original.svg`,
    glow: 'rgba(97, 218, 251, 0.55)',
  },
  {
    name: 'Next.js',
    icon: `${DEVICON_BASE}/nextjs/nextjs-original.svg`,
    glow: 'rgba(255, 255, 255, 0.4)',
    invert: true,
  },
  {
    name: 'Node.js',
    icon: `${DEVICON_BASE}/nodejs/nodejs-original.svg`,
    glow: 'rgba(104, 160, 99, 0.55)',
  },
  {
    name: 'Tailwind CSS',
    icon: `${DEVICON_BASE}/tailwindcss/tailwindcss-original.svg`,
    glow: 'rgba(56, 189, 248, 0.55)',
  },
  {
    name: 'Flutter',
    icon: `${DEVICON_BASE}/flutter/flutter-original.svg`,
    glow: 'rgba(66, 165, 245, 0.55)',
  },
  {
    name: 'Docker',
    icon: `${DEVICON_BASE}/docker/docker-original.svg`,
    glow: 'rgba(36, 150, 237, 0.55)',
  },
  {
    name: 'Kubernetes',
    icon: `${DEVICON_BASE}/kubernetes/kubernetes-original.svg`,
    glow: 'rgba(50, 108, 229, 0.55)',
  },
  {
    name: 'PostgreSQL',
    icon: `${DEVICON_BASE}/postgresql/postgresql-original.svg`,
    glow: 'rgba(51, 103, 145, 0.55)',
  },
  {
    name: 'MongoDB',
    icon: `${DEVICON_BASE}/mongodb/mongodb-original.svg`,
    glow: 'rgba(71, 162, 72, 0.55)',
  },
  {
    name: 'GraphQL',
    icon: `${DEVICON_BASE}/graphql/graphql-plain.svg`,
    glow: 'rgba(225, 0, 152, 0.55)',
  },
];

export function ProgrammingLanguagesSection() {
  return (
    <section
      id="skills"
      className="languages-section"
      aria-labelledby="programming-languages-heading"
    >
      <div className="container languages-inner">
        <div className="languages-header">
          <p className="languages-eyebrow">Tech Stack &amp; Tools</p>
          <h2 id="programming-languages-heading" className="languages-title">
            Programming Languages
          </h2>
        </div>

        <ul className="tech-grid">
          {TECH_STACK.map((item) => (
            <li
              key={item.name}
              className="tech-item"
              style={{ '--item-glow': item.glow } as CSSProperties}
            >
              <div className="tech-item__icon-wrap">
                <img
                  src={item.icon}
                  alt={item.name}
                  width={52}
                  height={52}
                  loading="lazy"
                  decoding="async"
                  className={
                    item.invert
                      ? 'tech-item__icon tech-item__icon--invert'
                      : 'tech-item__icon'
                  }
                />
              </div>
              <span className="tech-item__label">{item.name}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
