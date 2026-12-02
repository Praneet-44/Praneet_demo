import type { ProjectItem } from '../data/portfolioData';

interface ProjectArtworkProps {
  type: ProjectItem['previewType'];
}

export function ProjectArtwork({ type }: ProjectArtworkProps) {
  switch (type) {
    case 'attendance':
      return (
        <svg viewBox="0 0 400 220" className="h-full w-full" aria-hidden="true">
          <rect width="400" height="220" fill="#0B1324" />
          <rect x="20" y="20" width="360" height="180" rx="12" fill="#111C33" stroke="#22D3EE" strokeOpacity="0.25" />
          <rect x="36" y="38" width="120" height="12" rx="6" fill="#22D3EE" fillOpacity="0.85" />
          <rect x="290" y="36" width="70" height="16" rx="8" fill="#10B981" fillOpacity="0.25" />
          <text x="303" y="48" fill="#34D399" fontSize="9" fontFamily="monospace">94.2% AVG</text>
          {[0, 1, 2, 3].map((row) => {
            const y = 72 + row * 28;
            return (
              <g key={row}>
                <rect x="36" y={y} width="324" height="20" rx="6" fill="#182542" />
                <circle cx="50" cy={y + 10} r="4" fill={row === 2 ? '#F59E0B' : '#10B981'} />
                <rect x="64" y={y + 7} width="120" height="6" rx="3" fill="#CBD5E1" fillOpacity="0.7" />
                <rect x="280" y={y + 5} width="64" height="10" rx="5" fill="#22D3EE" fillOpacity="0.22" />
              </g>
            );
          })}
        </svg>
      );

    case 'ecommerce':
      return (
        <svg viewBox="0 0 400 220" className="h-full w-full" aria-hidden="true">
          <rect width="400" height="220" fill="#091326" />
          <rect x="20" y="20" width="360" height="180" rx="12" fill="#101B33" stroke="#38BDF8" strokeOpacity="0.25" />
          {[0, 1, 2].map((col) => {
            const x = 36 + col * 112;
            return (
              <g key={col}>
                <rect x={x} y="40" width="100" height="92" rx="8" fill="#182747" />
                <rect x={x + 12} y="52" width="76" height="44" rx="6" fill="#38BDF8" fillOpacity="0.18" />
                <rect x={x + 12} y="106" width="54" height="6" rx="3" fill="#E2E8F0" fillOpacity="0.8" />
                <rect x={x + 12} y="118" width="34" height="6" rx="3" fill="#38BDF8" />
              </g>
            );
          })}
          <rect x="36" y="148" width="324" height="36" rx="8" fill="#172554" stroke="#38BDF8" strokeOpacity="0.35" />
          <rect x="52" y="162" width="140" height="8" rx="4" fill="#94A3B8" />
          <rect x="256" y="156" width="90" height="20" rx="6" fill="#38BDF8" />
          <text x="275" y="169" fill="#07090F" fontSize="9" fontWeight="bold" fontFamily="monospace">JWT PAY</text>
        </svg>
      );

    case 'bus':
      return (
        <svg viewBox="0 0 400 220" className="h-full w-full" aria-hidden="true">
          <rect width="400" height="220" fill="#081519" />
          <g stroke="#1E3A3A" strokeWidth="1">
            <line x1="0" y1="55" x2="400" y2="55" />
            <line x1="0" y1="110" x2="400" y2="110" />
            <line x1="0" y1="165" x2="400" y2="165" />
            <line x1="100" y1="0" x2="100" y2="220" />
            <line x1="200" y1="0" x2="200" y2="220" />
            <line x1="300" y1="0" x2="300" y2="220" />
          </g>
          <path
            d="M40 165 C100 155, 130 80, 205 95 C270 108, 300 50, 360 65"
            stroke="#10B981"
            strokeWidth="4"
            strokeLinecap="round"
            fill="none"
          />
          <circle cx="95" cy="134" r="14" fill="#F59E0B" fillOpacity="0.25" />
          <circle cx="95" cy="134" r="6" fill="#F59E0B" />
          <circle cx="205" cy="95" r="20" fill="#EF4444" fillOpacity="0.25" />
          <circle cx="205" cy="95" r="7" fill="#EF4444" />
          <circle cx="315" cy="64" r="12" fill="#10B981" fillOpacity="0.3" />
          <circle cx="315" cy="64" r="6" fill="#10B981" />
          <rect x="24" y="22" width="164" height="28" rx="8" fill="#0F2929" stroke="#10B981" strokeOpacity="0.5" />
          <text x="36" y="40" fill="#6EE7B7" fontSize="10" fontFamily="monospace">CROWD SURGE: DISPATCH</text>
        </svg>
      );

    case 'wedding':
      return (
        <svg viewBox="0 0 400 220" className="h-full w-full" aria-hidden="true">
          <rect width="400" height="220" fill="#1A1410" />
          <rect x="34" y="22" width="332" height="176" rx="16" fill="#251C15" stroke="#F59E0B" strokeOpacity="0.35" />
          <rect x="52" y="38" width="296" height="144" rx="10" stroke="#FCD34D" strokeOpacity="0.2" fill="none" />
          <circle cx="200" cy="74" r="16" stroke="#F59E0B" strokeWidth="2" fill="none" />
          <circle cx="216" cy="74" r="16" stroke="#FBBF24" strokeWidth="2" fill="none" />
          <text x="122" y="118" fill="#FEF3C7" fontSize="16" fontFamily="serif">Save The Date</text>
          <rect x="138" y="136" width="124" height="22" rx="11" fill="#F59E0B" fillOpacity="0.9" />
          <text x="163" y="150" fill="#1A1410" fontSize="9" fontWeight="bold" fontFamily="monospace">VIEW SCHEDULE</text>
        </svg>
      );

    case 'portfolio-v1':
    default:
      return (
        <svg viewBox="0 0 400 220" className="h-full w-full" aria-hidden="true">
          <rect width="400" height="220" fill="#0F172A" />
          <rect x="24" y="24" width="352" height="172" rx="10" fill="#1E293B" stroke="#64748B" strokeOpacity="0.4" />
          <rect x="24" y="24" width="352" height="28" rx="10" fill="#334155" />
          <circle cx="44" cy="38" r="4" fill="#94A3B8" />
          <circle cx="58" cy="38" r="4" fill="#94A3B8" />
          <circle cx="72" cy="38" r="4" fill="#94A3B8" />
          <text x="148" y="42" fill="#CBD5E1" fontSize="10" fontFamily="monospace">index.html // v1.0</text>
          <rect x="48" y="74" width="160" height="12" rx="4" fill="#E2E8F0" fillOpacity="0.85" />
          <rect x="48" y="96" width="240" height="8" rx="4" fill="#94A3B8" fillOpacity="0.6" />
          <rect x="48" y="112" width="210" height="8" rx="4" fill="#94A3B8" fillOpacity="0.45" />
          <rect x="48" y="140" width="96" height="26" rx="6" fill="#475569" />
          <text x="64" y="156" fill="#F8FAFC" fontSize="9" fontFamily="monospace">HTML/CSS/JS</text>
        </svg>
      );
  }
}
