// Reusable flat-vector SVG props & visual widgets for Class 5 Maths · Chapter 1
// Designed for 10–11-year-olds: crisp shapes, warm friendly palette, zero clutter.

export function PlaceBlockIcon({ placeKey, size = 28 }) {
  if (placeKey === 'TTh') {
    return (
      <svg width={size} height={size} viewBox="0 0 36 36" aria-hidden="true">
        <rect x="2" y="5" width="32" height="27" rx="6" fill="#7c3aed" stroke="#5b21b6" strokeWidth="2" />
        <rect x="6" y="9" width="24" height="19" rx="3" fill="#8b5cf6" />
        <circle cx="18" cy="18.5" r="5.5" fill="#fde047" stroke="#b45309" strokeWidth="1.5" />
        <text x="18" y="21" textAnchor="middle" fontSize="6.5" fontWeight="900" fill="#78350f">10k</text>
      </svg>
    );
  }
  if (placeKey === 'Th') {
    // Labelled 1,000-car shipping crate
    return (
      <svg width={size} height={size} viewBox="0 0 36 36" aria-hidden="true">
        <rect x="2" y="7" width="32" height="22" rx="4" fill="#0284c7" stroke="#075985" strokeWidth="2" />
        <line x1="2" x2="34" y1="14" y2="14" stroke="#38bdf8" strokeWidth="1.5" />
        <line x1="2" x2="34" y1="22" y2="22" stroke="#38bdf8" strokeWidth="1.5" />
        <rect x="8" y="13" width="20" height="10" rx="3" fill="#e0f2fe" />
        <text x="18" y="20.5" textAnchor="middle" fontSize="7.5" fontWeight="900" fill="#0c4a6e">1k</text>
      </svg>
    );
  }
  if (placeKey === 'H') {
    // Teal 100-flat grid square
    return (
      <svg width={size} height={size} viewBox="0 0 36 36" aria-hidden="true">
        <rect x="4" y="4" width="28" height="28" rx="4" fill="#0f766e" stroke="#115e59" strokeWidth="2" />
        <line x1="13" x2="13" y1="4" y2="32" stroke="#5eead4" strokeWidth="1" opacity="0.7" />
        <line x1="23" x2="23" y1="4" y2="32" stroke="#5eead4" strokeWidth="1" opacity="0.7" />
        <line x1="4" x2="32" y1="13" y2="13" stroke="#5eead4" strokeWidth="1" opacity="0.7" />
        <line x1="4" x2="32" y1="23" y2="23" stroke="#5eead4" strokeWidth="1" opacity="0.7" />
        <rect x="9" y="12.5" width="18" height="11" rx="3" fill="#ccfbf1" />
        <text x="18" y="20.5" textAnchor="middle" fontSize="7.5" fontWeight="900" fill="#134e4a">100</text>
      </svg>
    );
  }
  if (placeKey === 'T') {
    // Amber 10-rod
    return (
      <svg width={size} height={size} viewBox="0 0 36 36" aria-hidden="true">
        <rect x="11" y="2" width="14" height="32" rx="4" fill="#f59e0b" stroke="#b45309" strokeWidth="2" />
        {[9, 16, 23, 30].map((y) => (
          <line key={y} x1="11" x2="25" y1={y - 1} y2={y - 1} stroke="#fde68a" strokeWidth="1.2" />
        ))}
        <rect x="12.5" y="12.5" width="11" height="11" rx="2" fill="#fffbeb" />
        <text x="18" y="20.5" textAnchor="middle" fontSize="7" fontWeight="900" fill="#92400e">10</text>
      </svg>
    );
  }
  // Rose 1-cube
  return (
    <svg width={size} height={size} viewBox="0 0 36 36" aria-hidden="true">
      <rect x="7" y="7" width="22" height="22" rx="5" fill="#e11d48" stroke="#9f1239" strokeWidth="2" />
      <rect x="10" y="10" width="6" height="6" rx="1.5" fill="#fda4af" opacity="0.65" />
      <text x="18" y="22" textAnchor="middle" fontSize="11" fontWeight="900" fill="#ffffff">1</text>
    </svg>
  );
}

export function RupeeNoteIcon({ value, size = 56 }) {
  const palette =
    value === 10
      ? { bg: '#d97706', light: '#fef3c7', dark: '#78350f', label: '₹10' }
      : value === 100
        ? { bg: '#7c3aed', light: '#ede9fe', dark: '#4c1d95', label: '₹100' }
        : value === 500
          ? { bg: '#0f766e', light: '#ccfbf1', dark: '#134e4a', label: '₹500' }
          : { bg: '#475569', light: '#f1f5f9', dark: '#1e293b', label: '1,000 Box' };
  const isBox = value === 1000;
  return (
    <svg width={size} height={Math.round(size * 0.56)} viewBox="0 0 64 36" aria-hidden="true">
      <rect
        x="2"
        y="2"
        width="60"
        height="32"
        rx={isBox ? '5' : '4'}
        fill={palette.light}
        stroke={palette.bg}
        strokeWidth="2.5"
        strokeDasharray={isBox ? '5 3' : undefined}
      />
      {!isBox && (
        <rect x="6" y="6" width="52" height="24" rx="2" fill="none" stroke={palette.bg} strokeWidth="1" opacity="0.5" />
      )}
      <text
        x="32"
        y="22"
        textAnchor="middle"
        fontSize={isBox ? '9.5' : '12'}
        fontWeight="900"
        fontFamily="monospace"
        fill={palette.dark}
      >
        {palette.label}
      </text>
    </svg>
  );
}

export function TransportIcon({ id, size = 34 }) {
  const s = size;
  switch (id) {
    case 'foot':
      return (
        <svg width={s} height={s} viewBox="0 0 40 40" aria-hidden="true">
          <circle cx="20" cy="9" r="5" fill="#0f766e" />
          <path d="M20 14 L20 24 M20 17 L13 21 M20 17 L27 20 M20 24 L14 34 M20 24 L26 34" stroke="#0f766e" strokeWidth="3" strokeLinecap="round" fill="none" />
        </svg>
      );
    case 'horse':
      return (
        <svg width={s} height={s} viewBox="0 0 40 40" aria-hidden="true">
          <path d="M8 26 L12 18 L24 18 L27 10 L33 13 L30 19 L27 22 L27 33 M13 23 L13 33 M18 24 L18 33 M23 24 L23 33" stroke="#92400e" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          <rect x="11" y="18" width="16" height="8" rx="4" fill="#d97706" />
          <path d="M25 18 L28 10 L33 13 L30 19 Z" fill="#d97706" />
        </svg>
      );
    case 'cycle':
      return (
        <svg width={s} height={s} viewBox="0 0 40 40" aria-hidden="true">
          <circle cx="11" cy="27" r="7" fill="none" stroke="#0f766e" strokeWidth="2.5" />
          <circle cx="29" cy="27" r="7" fill="none" stroke="#0f766e" strokeWidth="2.5" />
          <path d="M11 27 L19 17 L29 27 M19 17 L15 27 H23 M26 14 H30 L29 27 M17 14 H21" stroke="#0d9488" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        </svg>
      );
    case 'ship':
      return (
        <svg width={s} height={s} viewBox="0 0 40 40" aria-hidden="true">
          <polygon points="7,24 33,24 29,31 11,31" fill="#0369a1" />
          <rect x="18" y="10" width="3" height="14" fill="#78350f" />
          <polygon points="21,11 30,21 21,21" fill="#fbbf24" />
          <path d="M4 34 Q10 31 16 34 T28 34 T36 34" stroke="#38bdf8" strokeWidth="2.2" fill="none" />
        </svg>
      );
    case 'bike':
      return (
        <svg width={s} height={s} viewBox="0 0 40 40" aria-hidden="true">
          <circle cx="10" cy="27" r="6.5" fill="#1e293b" />
          <circle cx="10" cy="27" r="2.8" fill="#cbd5e1" />
          <circle cx="30" cy="27" r="6.5" fill="#1e293b" />
          <circle cx="30" cy="27" r="2.8" fill="#cbd5e1" />
          <path d="M10 27 L18 19 H26 L30 27 M22 19 L25 13 H29" stroke="#e11d48" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        </svg>
      );
    case 'train':
      return (
        <svg width={s} height={s} viewBox="0 0 40 40" aria-hidden="true">
          <rect x="5" y="14" width="28" height="14" rx="4" fill="#dc2626" />
          <rect x="26" y="7" width="6" height="8" rx="1.5" fill="#334155" />
          <rect x="8" y="17" width="9" height="6" rx="1" fill="#bae6fd" />
          <rect x="19" y="17" width="9" height="6" rx="1" fill="#fde047" />
          <circle cx="12" cy="30" r="4" fill="#1e293b" />
          <circle cx="26" cy="30" r="4" fill="#1e293b" />
        </svg>
      );
    case 'plane':
      return (
        <svg width={s} height={s} viewBox="0 0 40 40" aria-hidden="true">
          <path d="M5 22 L33 17 Q37 17 36 20 Q35 22 31 23 L10 25 L6 28 L4 26 Z" fill="#0284c7" />
          <polygon points="15,20 22,9 26,9 21,20" fill="#38bdf8" />
          <polygon points="15,24 20,32 23,32 21,24" fill="#0369a1" />
          <polygon points="5,22 3,15 7,15 10,22" fill="#0369a1" />
        </svg>
      );
    case 'space':
    default:
      return (
        <svg width={s} height={s} viewBox="0 0 40 40" aria-hidden="true">
          <path d="M20 4 Q29 12 28 26 H12 Q11 12 20 4 Z" fill="#7c3aed" stroke="#4c1d95" strokeWidth="1.8" />
          <circle cx="20" cy="17" r="4" fill="#bae6fd" stroke="#4c1d95" strokeWidth="1.5" />
          <polygon points="12,22 6,29 12,27" fill="#f59e0b" />
          <polygon points="28,22 34,29 28,27" fill="#f59e0b" />
          <polygon points="15,26 20,36 25,26" fill="#fb7185" />
        </svg>
      );
  }
}

export function VehiclePackIcon({ id, filled = true, seated = 0, cap = 25 }) {
  const pct = Math.min(100, Math.round((seated / cap) * 100));
  const bg = filled ? '#0f766e' : '#fef3c7';
  const stroke = filled ? '#115e59' : '#d97706';
  const isPlane = id === 'plane';
  const isBoat = id === 'boat';

  if (isPlane) {
    return (
      <svg width="68" height="32" viewBox="0 0 68 32" aria-hidden="true">
        <rect x="6" y="10" width="54" height="14" rx="7" fill={bg} stroke={stroke} strokeWidth="2" />
        <polygon points="28,10 38,2 44,2 37,10" fill={stroke} opacity="0.75" />
        <rect x="11" y="14" width="44" height="6" rx="3" fill="#ffffff" opacity="0.3" />
        <rect x="11" y="14" width={Math.round((44 * pct) / 100)} height="6" rx="3" fill="#fde047" />
        <text x="33" y="29" textAnchor="middle" fontSize="8" fontWeight="800" fill="#334155">
          {seated}/{cap}
        </text>
      </svg>
    );
  }
  if (isBoat) {
    return (
      <svg width="56" height="32" viewBox="0 0 56 32" aria-hidden="true">
        <polygon points="4,10 52,10 45,22 11,22" fill={bg} stroke={stroke} strokeWidth="2" />
        <rect x="13" y="12" width={Math.round((30 * pct) / 100)} height="6" rx="2" fill="#fde047" />
        <text x="28" y="30" textAnchor="middle" fontSize="8" fontWeight="800" fill="#334155">
          {seated}/{cap}
        </text>
      </svg>
    );
  }
  return (
    <svg width="54" height="32" viewBox="0 0 54 32" aria-hidden="true">
      <rect x="3" y="5" width="48" height="18" rx="4" fill={bg} stroke={stroke} strokeWidth="2" />
      <rect x="7" y="9" width="40" height="7" rx="2" fill="#ffffff" opacity="0.35" />
      <rect x="7" y="9" width={Math.round((40 * pct) / 100)} height="7" rx="2" fill="#fde047" />
      <circle cx="14" cy="24" r="4" fill="#1e293b" />
      <circle cx="40" cy="24" r="4" fill="#1e293b" />
      <text x="27" y="15" textAnchor="middle" fontSize="6.5" fontWeight="900" fill={filled ? '#134e4a' : '#78350f'}>
        {seated}/{cap}
      </text>
    </svg>
  );
}

export function RiverItemIcon({ id, size = 34 }) {
  if (id === 'lion') {
    return (
      <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden="true">
        <circle cx="20" cy="21" r="14" fill="#d97706" />
        <circle cx="20" cy="21" r="9.5" fill="#fde68a" />
        <circle cx="16.5" cy="19" r="1.6" fill="#1e293b" />
        <circle cx="23.5" cy="19" r="1.6" fill="#1e293b" />
        <polygon points="18,23 22,23 20,25.5" fill="#78350f" />
        <path d="M17 26.5 Q20 28.5 23 26.5" stroke="#78350f" strokeWidth="1.3" fill="none" strokeLinecap="round" />
      </svg>
    );
  }
  if (id === 'sheep') {
    return (
      <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden="true">
        <circle cx="14" cy="16" r="7" fill="#ffffff" stroke="#94a3b8" strokeWidth="1.5" />
        <circle cx="26" cy="16" r="7" fill="#ffffff" stroke="#94a3b8" strokeWidth="1.5" />
        <circle cx="20" cy="12" r="7" fill="#ffffff" stroke="#94a3b8" strokeWidth="1.5" />
        <circle cx="20" cy="22" r="8" fill="#ffffff" stroke="#94a3b8" strokeWidth="1.5" />
        <ellipse cx="20" cy="22" rx="6.5" ry="7" fill="#334155" />
        <circle cx="17.5" cy="21" r="1.4" fill="#ffffff" />
        <circle cx="22.5" cy="21" r="1.4" fill="#ffffff" />
      </svg>
    );
  }
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden="true">
      <rect x="6" y="29" width="28" height="4" rx="2" fill="#15803d" />
      <path d="M12 29 Q9 18 14 11 Q17 20 17 29 Z" fill="#22c55e" stroke="#15803d" strokeWidth="1.2" />
      <path d="M20 29 Q20 14 21 7 Q25 17 24 29 Z" fill="#4ade80" stroke="#15803d" strokeWidth="1.2" />
      <path d="M26 29 Q29 19 32 13 Q30 22 29 29 Z" fill="#16a34a" stroke="#15803d" strokeWidth="1.2" />
    </svg>
  );
}

export function HorseIcon({ size = 20, gold = false }) {
  return (
    <svg width={size} height={size} viewBox="0 0 28 28" aria-hidden="true">
      <path
        d="M6 21 L9 12 L15 10 L17 4 L21 7 L20 11 L23 14 L20 21 Z"
        fill={gold ? '#d97706' : '#78350f'}
        stroke={gold ? '#78350f' : '#451a03'}
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <circle cx="18.2" cy="8.8" r="1.1" fill="#fffbeb" />
    </svg>
  );
}
