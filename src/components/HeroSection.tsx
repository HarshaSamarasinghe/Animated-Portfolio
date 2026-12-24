interface ServiceItem {
  number: string;
  label: string;
}

const SERVICES: ServiceItem[] = [
  { number: '#01', label: 'Web Development' },
  { number: '#02', label: 'Frontend Development' },
  { number: '#03', label: 'Backend Development' },
  { number: '#04', label: 'Full-Stack Development' },
  { number: '#05', label: 'Database Design & Management' },
  { number: '#06', label: 'API Development & Integration' },
  { number: '#07', label: 'UI/UX Implementation' },
  { number: '#08', label: 'System Development & Maintenance' },
];
export function HeroSection() {
  return (
    <section id="home" className="hero-section">
      <div className="container hero-inner">
        <div className="hero-main">
          <div className="hero-left">
            <p className="hero-eyebrow">Hey, I&apos;m</p>
            <h1 className="hero-title">
              Harsha
              <br />
              <span className="hero-title__accent">Samarasinghe</span>
            </h1>
          </div>

          <div className="hero-right">
            <h2 className="hero-subhead">
              Software Engineer
            </h2>
            <p className="hero-copy">
              passionate about building innovative, user-friendly solutions through modern technologies and creative problem-solving.
            </p>
          </div>
        </div>

        <ol className="hero-services" aria-label="Core services">
          {SERVICES.map((service) => (
            <li key={service.number} className="hero-service">
              <span className="hero-service__num">{service.number}</span>
              <span className="hero-service__label">{service.label}</span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
