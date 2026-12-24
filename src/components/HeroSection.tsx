interface ServiceItem {
  number: string;
  label: string;
}

const SERVICES: ServiceItem[] = [
  { number: '#01', label: 'Brand Strategy' },
  { number: '#02', label: 'Brand Identity Design' },
  { number: '#03', label: 'Packaging Design' },
  { number: '#04', label: 'Creative Direction' },
];

export function HeroSection() {
  return (
    <section id="home" className="hero-section">
      <div className="container hero-inner">
        <div className="hero-main">
          <div className="hero-left">
            <p className="hero-eyebrow">Hey, I&apos;m a</p>
            <h1 className="hero-title">
              Harsha
              <br />
              Samarasinghe
            </h1>
          </div>

          <div className="hero-right">
            <h2 className="hero-subhead">
              Great design should
              <br />
              feel invisible.
            </h2>
            <p className="hero-copy">
              From logo to language, I build brands that connect and convert.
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
