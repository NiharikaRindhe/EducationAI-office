// Shared reusable SVG electrical components for Class 7 Science Chapter 3.
import { LabCanvas } from '../../../Class10Science/Chapter01/sims/LabPrimitives';
import '../ch03Animations.css';

export { LabCanvas };

export function StatusPill({ x, y, text, tone = 'slate', width }) {
  const palette = {
    teal: { bg: '#f0fdfa', border: '#0f766e', ink: '#115e59' },
    amber: { bg: '#fffbeb', border: '#d97706', ink: '#92400e' },
    rose: { bg: '#fff1f2', border: '#e11d48', ink: '#9f1239' },
    sky: { bg: '#f0f9ff', border: '#0284c7', ink: '#075985' },
    emerald: { bg: '#ecfdf5', border: '#059669', ink: '#065f46' },
    slate: { bg: '#f8fafc', border: '#cbd5e1', ink: '#334155' },
  }[tone] || { bg: '#f8fafc', border: '#cbd5e1', ink: '#334155' };
  const w = width ?? Math.max(92, text.length * 6.8 + 20);
  return (
    <g transform={`translate(${x}, ${y})`}>
      <rect x={-w / 2} y={-12} width={w} height={24} rx="12" fill={palette.bg} stroke={palette.border} strokeWidth="1.2" />
      <text x="0" y="4" textAnchor="middle" fill={palette.ink} fontSize="11" fontWeight="700" fontFamily="ui-sans-serif, system-ui, sans-serif">
        {text}
      </text>
    </g>
  );
}

export function NoteFooter({ text, y = 345 }) {
  return (
    <text x="320" y={y} textAnchor="middle" fill="#334155" fontSize="12" fontWeight="600" fontFamily="ui-sans-serif, system-ui, sans-serif">
      {text}
    </text>
  );
}

export function DryCell({ x = 0, y = 0, angle = 0, scale = 1, exhausted = false, label }) {
  return (
    <g transform={`translate(${x}, ${y}) rotate(${angle}) scale(${scale})`}>
      {/* Positive metal cap */}
      <rect x="-10" y="-42" width="20" height="7" rx="2" fill="#cbd5e1" stroke="#475569" strokeWidth="1.4" />
      {/* Body */}
      <rect x="-22" y="-35" width="44" height="66" rx="5" fill={exhausted ? '#64748b' : '#dc2626'} stroke="#1e293b" strokeWidth="1.8" />
      <rect x="-22" y="10" width="44" height="21" rx="3" fill="#1e293b" />
      {/* Negative flat metal disc */}
      <rect x="-18" y="31" width="36" height="4" rx="1.5" fill="#94a3b8" stroke="#475569" strokeWidth="1.1" />
      <text x="0" y="-12" textAnchor="middle" fill="#ffffff" fontSize="16" fontWeight="800">+</text>
      <text x="0" y="25" textAnchor="middle" fill="#e2e8f0" fontSize="15" fontWeight="800">−</text>
      {label && <text x="0" y="52" textAnchor="middle" fill="#334155" fontSize="10.5" fontWeight="700">{label}</text>}
    </g>
  );
}

export function IncandescentLamp({ x = 0, y = 0, scale = 1, lit = false, broken = false, label }) {
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`} className={lit ? 'c7s3-glow' : undefined}>
      {lit && <circle cx="0" cy="-16" r="38" fill="#fef08a" opacity="0.48" />}
      <circle cx="0" cy="-16" r="24" fill={lit ? '#fde047' : '#e2e8f0'} fillOpacity={lit ? 0.92 : 0.65} stroke={lit ? '#ca8a04' : '#64748b'} strokeWidth="2" />
      {/* Support wires & filament */}
      <line x1="-6" y1="8" x2="-6" y2="-14" stroke="#475569" strokeWidth="1.6" />
      <line x1="6" y1="8" x2="6" y2="-14" stroke="#475569" strokeWidth="1.6" />
      {broken ? (
        <g>
          <path d="M -6 -14 L -2 -20" fill="none" stroke="#dc2626" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M 6 -14 L 3 -19" fill="none" stroke="#dc2626" strokeWidth="2.2" strokeLinecap="round" />
        </g>
      ) : (
        <path d="M -6 -14 Q -3 -26 0 -16 Q 3 -26 6 -14" fill="none" stroke={lit ? '#ea580c' : '#334155'} strokeWidth="2.2" />
      )}
      {/* Screw case & bottom contact */}
      <rect x="-11" y="7" width="22" height="14" rx="2" fill="#94a3b8" stroke="#334155" strokeWidth="1.4" />
      <line x1="-11" y1="12" x2="11" y2="12" stroke="#475569" strokeWidth="1.1" />
      <line x1="-11" y1="17" x2="11" y2="17" stroke="#475569" strokeWidth="1.1" />
      <circle cx="0" cy="24" r="5" fill="#334155" />
      {label && <text x="0" y="42" textAnchor="middle" fill="#334155" fontSize="10.5" fontWeight="700">{label}</text>}
    </g>
  );
}

export function LedComponent({ x = 0, y = 0, scale = 1, color = '#ef4444', lit = false, reversed = false, label }) {
  const longX = reversed ? 8 : -8;
  const shortX = reversed ? -8 : 8;
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`} className={lit ? 'c7s3-glow' : undefined}>
      {lit && <circle cx="0" cy="-18" r="34" fill={color} opacity="0.34" />}
      {/* Dome */}
      <path d="M -16 4 L -16 -14 A 16 16 0 0 1 16 -14 L 16 4 Z" fill={color} fillOpacity={lit ? 0.95 : 0.45} stroke="#334155" strokeWidth="1.8" />
      <rect x="-19" y="2" width="38" height="6" rx="2" fill={color} fillOpacity="0.8" stroke="#334155" strokeWidth="1.4" />
      {/* Leads: longer = anode (+), shorter = cathode (−) */}
      <line x1={longX} y1="8" x2={longX} y2="48" stroke="#64748b" strokeWidth="3.5" strokeLinecap="round" />
      <line x1={shortX} y1="8" x2={shortX} y2="34" stroke="#64748b" strokeWidth="3.5" strokeLinecap="round" />
      <text x={longX} y="60" textAnchor="middle" fill="#0f766e" fontSize="10" fontWeight="800">+</text>
      <text x={shortX} y="46" textAnchor="middle" fill="#475569" fontSize="10" fontWeight="800">−</text>
      {lit && (
        <g stroke={color} strokeWidth="2.2" strokeLinecap="round">
          <line x1="-18" y1="-28" x2="-28" y2="-38" />
          <line x1="0" y1="-34" x2="0" y2="-46" />
          <line x1="18" y1="-28" x2="28" y2="-38" />
        </g>
      )}
      {label && <text x="0" y="76" textAnchor="middle" fill="#334155" fontSize="10.5" fontWeight="700">{label}</text>}
    </g>
  );
}

export function SafetyPinSwitch({ x = 0, y = 0, closed = false, label }) {
  return (
    <g transform={`translate(${x}, ${y})`}>
      <rect x="-54" y="-14" width="108" height="28" rx="6" fill="#fef3c7" stroke="#b45309" strokeWidth="1.4" />
      <circle cx="-36" cy="0" r="6" fill="#94a3b8" stroke="#334155" strokeWidth="1.4" />
      <circle cx="36" cy="0" r="6" fill="#94a3b8" stroke="#334155" strokeWidth="1.4" />
      <line
        x1="-36"
        y1="0"
        x2={closed ? '36' : '22'}
        y2={closed ? '0' : '-28'}
        stroke={closed ? '#0f766e' : '#dc2626'}
        strokeWidth="5"
        strokeLinecap="round"
      />
      {label && <text x="0" y="28" textAnchor="middle" fill="#334155" fontSize="10.5" fontWeight="700">{label}</text>}
    </g>
  );
}
