// Shared SVG primitives for Class 7 Maths Part 2 — Chapter 3: Finding Common Ground
import { LabCanvas } from '../../../Class10Science/Chapter01/sims/LabPrimitives';
import { StatusPill, NoteFooter } from '../../../Class7Science/Chapter07/sims/HeatPrimitives';
import { primeFactorsList, primeColor } from '../numberTheory';

export { LabCanvas, StatusPill, NoteFooter };

export function FcBackdrop({ fill = '#f8fafc', stroke = '#cbd5e1' }) {
  return <rect x="20" y="20" width="600" height="312" rx="16" fill={fill} stroke={stroke} strokeWidth="1.5" />;
}

export function PrimeChip({ x, y, p, size = 28, dim = false }) {
  const bg = primeColor(p);
  return (
    <g transform={`translate(${x}, ${y})`} opacity={dim ? 0.3 : 1}>
      <rect x={-size / 2} y={-size / 2} width={size} height={size} rx="7" fill={bg} stroke="#0f172a" strokeWidth="1.5" />
      <text x="0" y="4.5" textAnchor="middle" fill={p === 5 ? '#0f172a' : '#ffffff'} fontSize={size * 0.44} fontWeight="900">
        {p}
      </text>
    </g>
  );
}

// Render a p.66 Mystery Colours ring circle for any integer n
export function MysteryCircle({ cx, cy, r = 20, n }) {
  if (n === 1) {
    return (
      <g transform={`translate(${cx}, ${cy})`}>
        <circle cx="0" cy="0" r={r} fill="none" stroke="#94a3b8" strokeWidth="5" />
        <text x="0" y="4" textAnchor="middle" fill="#0f172a" fontSize={r * 0.55} fontWeight="800">1</text>
      </g>
    );
  }
  const primes = primeFactorsList(n);
  const k = primes.length;
  const arcPath = (idx) => {
    if (k === 1) return null;
    const a1 = (idx / k) * Math.PI * 2 - Math.PI / 2;
    const a2 = ((idx + 1) / k) * Math.PI * 2 - Math.PI / 2;
    const x1 = Math.cos(a1) * r;
    const y1 = Math.sin(a1) * r;
    const x2 = Math.cos(a2) * r;
    const y2 = Math.sin(a2) * r;
    const large = a2 - a1 > Math.PI ? 1 : 0;
    return `M ${x1.toFixed(1)} ${y1.toFixed(1)} A ${r} ${r} 0 ${large} 1 ${x2.toFixed(1)} ${y2.toFixed(1)}`;
  };
  return (
    <g transform={`translate(${cx}, ${cy})`}>
      {k === 1 ? (
        <circle cx="0" cy="0" r={r} fill="none" stroke={primeColor(primes[0])} strokeWidth="5.5" />
      ) : (
        primes.map((p, i) => (
          <path key={i} d={arcPath(i)} fill="none" stroke={primeColor(p)} strokeWidth="5.5" />
        ))
      )}
      <text x="0" y="4" textAnchor="middle" fill="#0f172a" fontSize={n >= 100 ? r * 0.42 : r * 0.52} fontWeight="900">
        {n}
      </text>
    </g>
  );
}
