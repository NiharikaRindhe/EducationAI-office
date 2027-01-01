// Shared accessible SVG primitives for Class 7 Maths Part 2 — Chapter 2: Operations with Integers
import { LabCanvas } from '../../../Class10Science/Chapter01/sims/LabPrimitives';
import { StatusPill, NoteFooter } from '../../../Class7Science/Chapter07/sims/HeatPrimitives';

export { LabCanvas, StatusPill, NoteFooter };

export function MathBackdrop({ fill = '#f8fafc', stroke = '#cbd5e1' }) {
  return <rect x="20" y="20" width="600" height="312" rx="16" fill={fill} stroke={stroke} strokeWidth="1.5" />;
}

// Accessible redundant colour+shape token: +1 = green circle, -1 = red square
export function Token({ x, y, sign = 1, r = 11, opacity = 1, crossed = false }) {
  return (
    <g transform={`translate(${x}, ${y})`} opacity={opacity}>
      {sign > 0 ? (
        <>
          <circle cx="0" cy="0" r={r} fill="#10b981" stroke="#065f46" strokeWidth="1.8" />
          <text x="0" y={r * 0.42} textAnchor="middle" fill="#ffffff" fontSize={r * 1.25} fontWeight="900">+</text>
        </>
      ) : (
        <>
          <rect x={-r} y={-r} width={r * 2} height={r * 2} rx="4" fill="#ef4444" stroke="#991b1b" strokeWidth="1.8" />
          <text x="0" y={r * 0.4} textAnchor="middle" fill="#ffffff" fontSize={r * 1.3} fontWeight="900">−</text>
        </>
      )}
      {crossed && (
        <line x1={-r - 3} y1={-r - 3} x2={r + 3} y2={r + 3} stroke="#0f172a" strokeWidth="2.5" strokeLinecap="round" />
      )}
    </g>
  );
}

export function NumberLine({
  min = -12,
  max = 12,
  y = 200,
  x1 = 60,
  x2 = 580,
  step = 1,
  labelStep = 2,
}) {
  const span = max - min;
  const toX = (v) => x1 + ((v - min) / span) * (x2 - x1);
  const ticks = [];
  for (let v = min; v <= max; v += step) ticks.push(v);

  return (
    <g>
      <line x1={x1 - 14} y1={y} x2={x2 + 14} y2={y} stroke="#0f172a" strokeWidth="2.5" />
      <polygon points={`${x2 + 18},${y} ${x2 + 10},${y - 5} ${x2 + 10},${y + 5}`} fill="#0f172a" />
      <polygon points={`${x1 - 18},${y} ${x1 - 10},${y - 5} ${x1 - 10},${y + 5}`} fill="#0f172a" />
      {ticks.map((v) => {
        const tx = toX(v);
        const isZero = v === 0;
        const showLbl = v % labelStep === 0 || isZero;
        return (
          <g key={v}>
            <line
              x1={tx}
              y1={y - (isZero ? 11 : 6)}
              x2={tx}
              y2={y + (isZero ? 11 : 6)}
              stroke={isZero ? '#0f766e' : '#475569'}
              strokeWidth={isZero ? 2.8 : 1.5}
            />
            {showLbl && (
              <text
                x={tx}
                y={y + 24}
                textAnchor="middle"
                fill={isZero ? '#0f766e' : '#334155'}
                fontSize={isZero ? '11.5' : '9.5'}
                fontWeight={isZero ? '900' : '700'}
              >
                {v < 0 ? `−${Math.abs(v)}` : v}
              </text>
            )}
          </g>
        );
      })}
    </g>
  );
}

export function HopArrow({ x1, x2, y, arcH = 38, color = '#0284c7', label }) {
  const mx = (x1 + x2) / 2;
  const dir = x2 >= x1 ? 1 : -1;
  return (
    <g>
      <path
        d={`M ${x1} ${y} Q ${mx} ${y - arcH} ${x2} ${y}`}
        fill="none"
        stroke={color}
        strokeWidth="2.8"
        strokeLinecap="round"
      />
      <polygon
        points={`${x2},${y} ${x2 - dir * 7},${y - 9} ${x2 + dir * 2},${y - 10}`}
        fill={color}
      />
      {label && (
        <text
          x={mx}
          y={y - arcH * 0.62 - 6}
          textAnchor="middle"
          fill={color}
          fontSize="11"
          fontWeight="800"
        >
          {label}
        </text>
      )}
    </g>
  );
}
