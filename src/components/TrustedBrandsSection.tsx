export function TrustedBrandsSection() {
  return (
    <section className="brands-section" aria-label="Trusted brands">
      <div className="container brands-inner">
        <p className="brands-heading">
          Trusted by Brands I&apos;ve
          <br />
          Helped Shape
        </p>

        <ul className="brands-list">
          <li className="brand-item">
            <svg viewBox="0 0 24 24" width="22" height="22" fill="none" aria-hidden="true">
              <circle cx="12" cy="12" r="8.5" stroke="currentColor" strokeWidth="2" />
            </svg>
            <span>Supa Blox</span>
          </li>

          <li className="brand-item">
            <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true">
              <path d="M5 4h14l-5.6 8L19 20H5l5.6-8L5 4Z" />
            </svg>
            <span>Hype Blox</span>
          </li>

          <li className="brand-item">
            <svg viewBox="0 0 24 24" width="22" height="22" fill="none" aria-hidden="true">
              <circle cx="12" cy="12" r="8.5" stroke="currentColor" strokeWidth="2" />
              <path d="M12 3.5a8.5 8.5 0 0 1 0 17V3.5Z" fill="currentColor" />
            </svg>
            <span>Frame Blox</span>
          </li>

          <li className="brand-item brand-item--muted">
            <svg viewBox="0 0 28 24" width="26" height="22" fill="none" aria-hidden="true">
              <circle cx="10" cy="12" r="7" stroke="currentColor" strokeWidth="2.2" />
              <circle cx="18" cy="12" r="7" fill="currentColor" />
            </svg>
            <span>Ultra Blox</span>
          </li>
        </ul>
      </div>
    </section>
  );
}
