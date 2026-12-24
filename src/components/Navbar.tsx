import { useEffect, useState } from 'react';
import cvPdf from '../documents/Harsha Samarasighe CV v4.2.pdf';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const isScrolled = window.scrollY > 24;
      setScrolled((prev) => (prev === isScrolled ? prev : isScrolled));
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={scrolled ? 'site-header site-header--scrolled' : 'site-header'}
    >
      <div className="container nav-inner">
        <a href="#home" className="nav-brand">
          Harsha Samarasinghe
        </a>

        <nav className="nav-actions" aria-label="Primary navigation">
          <ul className="nav-links">
            <li>
              <a href="#home">Home</a>
            </li>
            <li>
              <a href="#education">Education</a>
            </li>
            <li>
              <a href="#experience">Experience</a>
            </li>
            <li>
              <a href="#projects">Projects</a>
            </li>
            <li>
              <a href="#skills">Skills</a>
            </li>
            <li>
              <a href="#contact">Contact</a>
            </li>
          </ul>

          <a
            href={cvPdf}
            download="Harsha Samarasighe CV v4.2.pdf"
            className="cta-pill cta-pill--light"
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
        </nav>
      </div>
    </header>
  );
}
