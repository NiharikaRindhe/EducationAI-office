// Shared SVG primitives for Class 7 Maths Part 2 — Chapter 5: Connecting the Dots...
import { LabCanvas } from '../../../Class10Science/Chapter01/sims/LabPrimitives';
import { StatusPill, NoteFooter } from '../../../Class7Science/Chapter07/sims/HeatPrimitives';
import { frequencyMap } from '../statsEngine';

export { LabCanvas, StatusPill, NoteFooter };

export function StatBackdrop({ fill = '#f8fafc', stroke = '#cbd5e1' }) {
  return <rect x="20" y="20" width="600" height="312" rx="16" fill={fill} stroke={stroke} strokeWidth="1.5" />;
}

export function BarPatternsDefs() {
  return (
    <defs>
      <pattern id="patDiag" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
        <rect width="8" height="8" fill="#0f766e" />
        <line x1="0" y1="0" x2="0" y2="8" stroke="#99f6e4" strokeWidth="2.5" />
      </pattern>
      <pattern id="patDots" width="8" height="8" patternUnits="userSpaceOnUse">
        <rect width="8" height="8" fill="#f59e0b" />
        <circle cx="4" cy="4" r="1.6" fill="#fef3c7" />
      </pattern>
      <pattern id="patBwDiag" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
        <rect width="8" height="8" fill="#ffffff" />
        <line x1="0" y1="0" x2="0" y2="8" stroke="#0f172a" strokeWidth="2" />
      </pattern>
      <pattern id="patBwDots" width="8" height="8" patternUnits="userSpaceOnUse">
        <rect width="8" height="8" fill="#e2e8f0" />
        <circle cx="4" cy="4" r="1.8" fill="#0f172a" />
      </pattern>
    </defs>
  );
}

export function DotPlotSVG({
  x = 60,
  y = 190,
  width = 520,
  min,
  max,
  step = 10,
  values = [],
  color = '#0f766e',
  label = '',
  mean = null,
  median = null,
  dotR = 5,
  highlightVal = null,
}) {
  const span = Math.max(1, max - min);
  const toX = (v) => x + ((v - min) / span) * width;
  const freq = frequencyMap(values);
  const ticks = [];
  for (let t = min; t <= max + 0.0001; t += step) ticks.push(Number(t.toFixed(2)));

  return (
    <g>
      {label && (
        <text x={x} y={y - 52} fill="#334155" fontSize="11.5" fontWeight="800">
          {label}
        </text>
      )}
      <line x1={x} y1={y} x2={x + width} y2={y} stroke="#475569" strokeWidth="2" />
      {ticks.map((t) => (
        <g key={t}>
          <line x1={toX(t)} y1={y} x2={toX(t)} y2={y + 6} stroke="#475569" strokeWidth="1.4" />
          <text x={toX(t)} y={y + 19} textAnchor="middle" fill="#64748b" fontSize="9.5" fontWeight="700">
            {t}
          </text>
        </g>
      ))}
      {Array.from(freq.entries()).map(([val, cnt]) =>
        Array.from({ length: cnt }, (_, idx) => {
          const isHi = highlightVal !== null && val === highlightVal;
          return (
            <circle
              key={`${val}-${idx}`}
              cx={toX(val)}
              cy={y - dotR - 3 - idx * (dotR * 2 + 2)}
              r={dotR}
              fill={isHi ? '#e11d48' : color}
              stroke="#ffffff"
              strokeWidth="1.2"
            />
          );
        }),
      )}
      {mean !== null && Number.isFinite(mean) && (
        <g>
          <line x1={toX(mean)} y1={y - 58} x2={toX(mean)} y2={y} stroke="#e11d48" strokeWidth="2" />
          <text x={toX(mean)} y={y - 62} textAnchor="middle" fill="#be123c" fontSize="9" fontWeight="900">
            Mean {mean.toFixed(1)}
          </text>
        </g>
      )}
      {median !== null && Number.isFinite(median) && (
        <g>
          <line x1={toX(median)} y1={y - 44} x2={toX(median)} y2={y} stroke="#0284c7" strokeWidth="2" strokeDasharray="4 3" />
          <text x={toX(median)} y={y - 47} textAnchor="middle" fill="#0369a1" fontSize="9" fontWeight="900">
            Med {median.toFixed(1)}
          </text>
        </g>
      )}
    </g>
  );
}
