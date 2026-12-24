import type { CSSProperties } from 'react';
import type { BackdropMotif, ProjectItem } from '../data/projects';

function BackdropArtwork({ motif }: { motif: BackdropMotif }) {
  switch (motif) {
    case 'grid':
      return (
        <svg
          className="ps-backdrop__motif"
          viewBox="0 0 800 500"
          fill="none"
          aria-hidden="true"
        >
          <g stroke="currentColor" strokeOpacity="0.16" strokeWidth="1">
            {Array.from({ length: 11 }, (_, i) => (
              <line key={`v-${i}`} x1={i * 80} y1="0" x2={i * 80} y2="500" />
            ))}
            {Array.from({ length: 7 }, (_, i) => (
              <line key={`h-${i}`} x1="0" y1={i * 80} x2="800" y2={i * 80} />
            ))}
          </g>
          <rect
            x="440"
            y="80"
            width="240"
            height="160"
            rx="18"
            stroke="currentColor"
            strokeOpacity="0.28"
            strokeWidth="1.5"
          />
          <rect
            x="470"
            y="112"
            width="110"
            height="12"
            rx="6"
            fill="currentColor"
            fillOpacity="0.25"
          />
          <rect
            x="470"
            y="140"
            width="180"
            height="8"
            rx="4"
            fill="currentColor"
            fillOpacity="0.15"
          />
          <rect
            x="470"
            y="160"
            width="150"
            height="8"
            rx="4"
            fill="currentColor"
            fillOpacity="0.15"
          />
          <circle
            cx="632"
            cy="198"
            r="18"
            stroke="#ff551a"
            strokeOpacity="0.7"
            strokeWidth="2"
          />
        </svg>
      );
    case 'kinetic':
      return (
        <svg
          className="ps-backdrop__motif"
          viewBox="0 0 800 500"
          fill="none"
          aria-hidden="true"
        >
          <g stroke="currentColor" strokeOpacity="0.18" strokeWidth="1.4">
            <line x1="220" y1="500" x2="720" y2="0" />
            <line x1="300" y1="500" x2="800" y2="0" />
            <line x1="380" y1="500" x2="880" y2="0" />
            <line x1="140" y1="500" x2="640" y2="0" />
          </g>
          <path
            d="M360 350 L540 120 L660 120 L480 350 Z"
            stroke="currentColor"
            strokeOpacity="0.22"
            strokeWidth="1.5"
            fill="currentColor"
            fillOpacity="0.04"
          />
          <circle
            cx="575"
            cy="165"
            r="64"
            stroke="#ff551a"
            strokeOpacity="0.45"
            strokeWidth="1.5"
            strokeDasharray="6 6"
          />
        </svg>
      );
    case 'nodes':
      return (
        <svg
          className="ps-backdrop__motif"
          viewBox="0 0 800 500"
          fill="none"
          aria-hidden="true"
        >
          <g stroke="currentColor" strokeOpacity="0.2" strokeWidth="1.2">
            <line x1="420" y1="110" x2="560" y2="170" />
            <line x1="560" y1="170" x2="680" y2="115" />
            <line x1="560" y1="170" x2="500" y2="290" />
            <line x1="560" y1="170" x2="670" y2="275" />
            <line x1="500" y1="290" x2="670" y2="275" />
            <line x1="420" y1="110" x2="360" y2="230" />
          </g>
          {[
            [420, 110, 12],
            [560, 170, 18],
            [680, 115, 10],
            [500, 290, 14],
            [670, 275, 11],
            [360, 230, 9],
          ].map(([cx, cy, r], idx) => (
            <g key={idx}>
              <circle
                cx={cx}
                cy={cy}
                r={r}
                fill="currentColor"
                fillOpacity="0.1"
                stroke="currentColor"
                strokeOpacity="0.35"
                strokeWidth="1.4"
              />
              <circle
                cx={cx}
                cy={cy}
                r={3.5}
                fill={idx === 1 ? '#ff551a' : 'currentColor'}
                fillOpacity={idx === 1 ? '0.9' : '0.6'}
              />
            </g>
          ))}
        </svg>
      );
    case 'constellation':
      return (
        <svg
          className="ps-backdrop__motif"
          viewBox="0 0 800 500"
          fill="none"
          aria-hidden="true"
        >
          <rect
            x="490"
            y="64"
            width="176"
            height="332"
            rx="28"
            stroke="currentColor"
            strokeOpacity="0.24"
            strokeWidth="1.5"
            fill="currentColor"
            fillOpacity="0.03"
          />
          <rect
            x="550"
            y="80"
            width="56"
            height="6"
            rx="3"
            fill="currentColor"
            fillOpacity="0.28"
          />
          <circle
            cx="578"
            cy="185"
            r="46"
            stroke="#ff551a"
            strokeOpacity="0.55"
            strokeWidth="1.5"
          />
          <circle
            cx="578"
            cy="185"
            r="78"
            stroke="currentColor"
            strokeOpacity="0.16"
            strokeWidth="1"
            strokeDasharray="4 6"
          />
          <path
            d="M522 280 H634 M522 302 H606 M522 324 H582"
            stroke="currentColor"
            strokeOpacity="0.24"
            strokeWidth="6"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'rings':
      return (
        <svg
          className="ps-backdrop__motif"
          viewBox="0 0 800 500"
          fill="none"
          aria-hidden="true"
        >
          {[68, 118, 168, 224, 286].map((r, i) => (
            <circle
              key={r}
              cx="565"
              cy="200"
              r={r}
              stroke={i === 1 ? '#ff551a' : 'currentColor'}
              strokeOpacity={i === 1 ? '0.45' : 0.18 - i * 0.02}
              strokeWidth="1.3"
            />
          ))}
          <path
            d="M360 200 H770 M565 10 V390"
            stroke="currentColor"
            strokeOpacity="0.1"
            strokeWidth="1"
          />
        </svg>
      );
    case 'orbital':
      return (
        <svg
          className="ps-backdrop__motif"
          viewBox="0 0 800 500"
          fill="none"
          aria-hidden="true"
        >
          <ellipse
            cx="560"
            cy="210"
            rx="210"
            ry="76"
            transform="rotate(-22 560 210)"
            stroke="currentColor"
            strokeOpacity="0.22"
            strokeWidth="1.4"
          />
          <ellipse
            cx="560"
            cy="210"
            rx="210"
            ry="76"
            transform="rotate(28 560 210)"
            stroke="#ff551a"
            strokeOpacity="0.45"
            strokeWidth="1.4"
          />
          <circle
            cx="560"
            cy="210"
            r="38"
            fill="#ff551a"
            fillOpacity="0.16"
            stroke="#ff551a"
            strokeOpacity="0.65"
            strokeWidth="1.5"
          />
        </svg>
      );
  }
}

export function ProjectBackdrop({
  project,
  compact = false,
}: {
  project: ProjectItem;
  compact?: boolean;
}) {
  return (
    <div
      className={compact ? 'ps-backdrop ps-backdrop--compact' : 'ps-backdrop'}
      style={
        {
          background: project.backdrop,
          '--ps-glow': project.accentGlow,
        } as CSSProperties
      }
    >
      {project.image ? (
        <img
          src={project.image}
          alt={project.shortTitle}
          className="ps-backdrop__img"
          loading="lazy"
          decoding="async"
        />
      ) : (
        <BackdropArtwork motif={project.motif} />
      )}
      <div className="ps-backdrop__scrim" aria-hidden="true" />
    </div>
  );
}
