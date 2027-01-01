// Reusable deterministic SVG apparatus primitives for Chapter 1 simulations.
import { useId } from 'react';
import '../ch01Animations.css';
import { clamp01, SEED_POINTS, SEED_POINTS_24, seededPoint } from './labMath';

const MOTION_CLASS = {
  oscillate: 'ch01-particle-osc',
  settle: 'ch01-precipitate-settle',
  ash: 'ch01-ash-fall',
  float: 'ch01-float-slow',
  none: '',
};

export function LabCanvas({ children, viewBox = '0 0 640 360', showBench = true, benchY = 322 }) {
  return (
    <svg
      viewBox={viewBox}
      className="h-full w-full max-h-[62vh] select-none"
      role="img"
      aria-label="Simulation apparatus"
    >
      <defs>
        <linearGradient id="glass-sheen" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.6" />
          <stop offset="18%" stopColor="#ffffff" stopOpacity="0.14" />
          <stop offset="82%" stopColor="#cbd5e1" stopOpacity="0.06" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0.42" />
        </linearGradient>
        <linearGradient id="glass-highlight" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.7" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0.08" />
        </linearGradient>
        <linearGradient id="flame-outer" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0%" stopColor="#1d4ed8" stopOpacity="0.96" />
          <stop offset="48%" stopColor="#3b82f6" stopOpacity="0.88" />
          <stop offset="78%" stopColor="#f97316" stopOpacity="0.86" />
          <stop offset="100%" stopColor="#fde047" stopOpacity="0.85" />
        </linearGradient>
        <linearGradient id="flame-luminous" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0%" stopColor="#ea580c" stopOpacity="0.95" />
          <stop offset="55%" stopColor="#f59e0b" stopOpacity="0.92" />
          <stop offset="100%" stopColor="#fef08a" stopOpacity="0.88" />
        </linearGradient>
        <linearGradient id="flame-inner" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0%" stopColor="#38bdf8" />
          <stop offset="100%" stopColor="#e0f2fe" />
        </linearGradient>
        <linearGradient id="metal-sheen" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#334155" />
          <stop offset="35%" stopColor="#64748b" />
          <stop offset="70%" stopColor="#475569" />
          <stop offset="100%" stopColor="#1e293b" />
        </linearGradient>
        <linearGradient id="cork-grad" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#78350f" />
          <stop offset="45%" stopColor="#b45309" />
          <stop offset="100%" stopColor="#78350f" />
        </linearGradient>
        <filter id="soft-glow" x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="4" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      {showBench && (
        <g>
          <line x1="32" y1={benchY} x2="608" y2={benchY} stroke="#cbd5e1" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="48" y1={benchY + 4} x2="592" y2={benchY + 4} stroke="#e2e8f0" strokeWidth="1.5" strokeLinecap="round" />
        </g>
      )}
      {children}
    </svg>
  );
}

export function BunsenBurner({
  x = 320,
  y = 322,
  heat = 0,
  airHoleOpen = true,
  showAirHole = true,
  label,
}) {
  const k = clamp01(heat / 100);
  const flameH = 14 + k * 48;
  const flameW = 10 + k * 13;
  const outerFill = airHoleOpen ? 'url(#flame-outer)' : 'url(#flame-luminous)';

  return (
    <g transform={`translate(${x}, ${y})`}>
      {/* Gas inlet nozzle & tubing stub */}
      <path d="M -32 -14 L -12 -14 L -12 -9 L -32 -9 Z" fill="#64748b" />
      <path d="M -32 -11.5 Q -46 -11.5 -52 -4" fill="none" stroke="#475569" strokeWidth="4" strokeLinecap="round" />

      {/* Weighted bevel base */}
      <path d="M -38 0 L -32 -8 L 32 -8 L 38 0 Z" fill="#1e293b" />
      <rect x="-34" y="-8" width="68" height="6" rx="2.5" fill="#334155" />

      {/* Burner barrel */}
      <rect x="-10" y="-45" width="20" height="37" rx="2" fill="url(#metal-sheen)" />

      {/* Air-hole collar */}
      {showAirHole && (
        <g>
          <rect x="-12" y="-23" width="24" height="11" rx="2" fill="#475569" stroke="#334155" strokeWidth="1" />
          {airHoleOpen ? (
            <ellipse cx="0" cy="-17.5" rx="4.5" ry="3.2" fill="#0f172a" stroke="#94a3b8" strokeWidth="0.9" />
          ) : (
            <rect x="-5" y="-19.5" width="10" height="4" rx="1.5" fill="#64748b" />
          )}
        </g>
      )}

      {/* Top burner rim */}
      <rect x="-13" y="-49" width="26" height="5" rx="2" fill="#64748b" />

      {/* Animated flame */}
      {k > 0.03 && (
        <g transform="translate(0, -49)">
          <ellipse
            cx="0"
            cy={-flameH * 0.45}
            rx={flameW * 1.3}
            ry={flameH * 0.68}
            fill={airHoleOpen ? '#60a5fa' : '#fb923c'}
            opacity={0.18 * k}
          />
          <path
            className="ch01-flame-outer"
            d={`M ${-flameW} 0 Q ${-flameW * 0.72} ${-flameH * 0.64} 0 ${-flameH} Q ${flameW * 0.72} ${-flameH * 0.64} ${flameW} 0 Z`}
            fill={outerFill}
          />
          <path
            className="ch01-flame-inner"
            d={`M ${-flameW * 0.44} 0 Q ${-flameW * 0.28} ${-flameH * 0.4} 0 ${-flameH * 0.62} Q ${flameW * 0.28} ${-flameH * 0.4} ${flameW * 0.44} 0 Z`}
            fill="url(#flame-inner)"
          />
        </g>
      )}

      {label && (
        <text x="0" y="18" textAnchor="middle" className="fill-slate-500 text-[11px] font-medium">
          {label}
        </text>
      )}
    </g>
  );
}

export function Beaker({
  x,
  y,
  w = 120,
  h = 150,
  fillRatio = 0.55,
  liquidColor = '#bae6fd',
  liquidOpacity = 0.72,
  meniscus = true,
  ripple = false,
  tickLabels = false,
  label,
  children,
}) {
  const ratio = clamp01(fillRatio);
  const liqH = ratio * (h - 18);
  const liqY = h - 6 - liqH;
  const rx = Math.max(8, (w - 10) / 2);

  return (
    <g transform={`translate(${x}, ${y})`}>
      {liqH > 1 && (
        <g>
          <rect
            x="5"
            y={liqY}
            width={w - 10}
            height={liqH}
            rx="5"
            fill={liquidColor}
            fillOpacity={liquidOpacity}
          />
          {meniscus && (
            <g className={ripple ? 'ch01-meniscus-ripple' : undefined}>
              <ellipse
                cx={w / 2}
                cy={liqY + 1}
                rx={rx}
                ry="3.8"
                fill={liquidColor}
                fillOpacity={Math.min(1, liquidOpacity + 0.14)}
                stroke="#ffffff"
                strokeOpacity="0.65"
                strokeWidth="1"
              />
              <path
                d={`M 10 ${liqY + 1} Q ${w / 2} ${liqY + 4.5} ${w - 10} ${liqY + 1}`}
                fill="none"
                stroke="#ffffff"
                strokeOpacity="0.55"
                strokeWidth="1.2"
              />
            </g>
          )}
        </g>
      )}

      {children}

      {/* Glass body & flared pouring lip */}
      <path
        d={`M -4 0 L 4 8 L 4 ${h - 8} Q 4 ${h} 14 ${h} L ${w - 14} ${h} Q ${w - 4} ${h} ${w - 4} ${h - 8} L ${w - 4} 8 L ${w + 4} 0`}
        fill="url(#glass-sheen)"
        stroke="#64748b"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      {/* Left glass specular highlight */}
      <line
        x1="10"
        y1="14"
        x2="10"
        y2={h - 14}
        stroke="url(#glass-highlight)"
        strokeWidth="2.5"
        strokeLinecap="round"
      />

      {/* Volumetric graduation ticks */}
      {[0.2, 0.4, 0.6, 0.8].map((tick, i) => {
        const ty = h - 8 - tick * (h - 24);
        const major = i % 2 === 1;
        return (
          <g key={tick}>
            <line
              x1="12"
              y1={ty}
              x2={major ? 26 : 20}
              y2={ty}
              stroke="#64748b"
              strokeWidth={major ? 1.6 : 1.1}
              opacity="0.58"
            />
            {tickLabels && major && (
              <text x="29" y={ty + 3} className="fill-slate-400 font-mono text-[8.5px]">
                {Math.round(tick * 250)}
              </text>
            )}
          </g>
        );
      })}

      {label && (
        <text x={w / 2} y={h + 20} textAnchor="middle" className="fill-slate-600 text-[12px] font-semibold">
          {label}
        </text>
      )}
    </g>
  );
}

export function TestTube({
  x,
  y,
  w = 56,
  h = 175,
  fillRatio = 0.58,
  liquidColor = '#bae6fd',
  liquidOpacity = 0.72,
  tilted = 0,
  meniscus = true,
  ripple = false,
  ticks = false,
  label,
  children,
}) {
  const r = w / 2;
  const ratio = clamp01(fillRatio);
  const liqH = ratio * (h - 20);
  const liqTop = h - 4 - liqH;
  const cx = w / 2;

  return (
    <g transform={`translate(${x}, ${y})`}>
      <g transform={tilted ? `rotate(${tilted}, ${cx}, 24)` : undefined}>
        {liqH > 2 && (
          <g>
            <path
              d={`M 4 ${Math.min(liqTop, h - r)} L 4 ${h - r} A ${r - 4} ${r - 4} 0 0 0 ${w - 4} ${h - r} L ${w - 4} ${Math.min(liqTop, h - r)} Z`}
              fill={liquidColor}
              fillOpacity={liquidOpacity}
            />
            {meniscus && (
              <g className={ripple ? 'ch01-meniscus-ripple' : undefined}>
                <ellipse
                  cx={cx}
                  cy={Math.min(liqTop, h - r)}
                  rx={Math.max(4, r - 4.5)}
                  ry="2.8"
                  fill={liquidColor}
                  fillOpacity={Math.min(1, liquidOpacity + 0.16)}
                  stroke="#ffffff"
                  strokeOpacity="0.65"
                  strokeWidth="0.9"
                />
              </g>
            )}
          </g>
        )}

        {children}

        <path
          d={`M -3 0 L 2 5 L 2 ${h - r} A ${r - 2} ${r - 2} 0 0 0 ${w - 2} ${h - r} L ${w - 2} 5 L ${w + 3} 0`}
          fill="url(#glass-sheen)"
          stroke="#64748b"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        <line
          x1="7"
          y1="12"
          x2="7"
          y2={h - r - 4}
          stroke="url(#glass-highlight)"
          strokeWidth="2"
          strokeLinecap="round"
        />

        {ticks &&
          [0.2, 0.4, 0.6, 0.8].map((t) => {
            const ty = h - r - t * (h - r - 18);
            return (
              <line
                key={t}
                x1={w - 11}
                y1={ty}
                x2={w - 4}
                y2={ty}
                stroke="#64748b"
                strokeWidth="1.2"
                opacity="0.55"
              />
            );
          })}
      </g>

      {label && (
        <text x={cx} y={h + 20} textAnchor="middle" className="fill-slate-600 text-[12px] font-semibold">
          {label}
        </text>
      )}
    </g>
  );
}

export function ConicalFlask({
  x,
  y,
  w = 136,
  h = 165,
  fillRatio = 0.48,
  liquidColor = '#bae6fd',
  liquidOpacity = 0.72,
  cork = false,
  deliveryTube = false,
  meniscus = true,
  ripple = false,
  ticks = true,
  label,
  children,
}) {
  const clipId = useId();
  const neckW = Math.max(30, w * 0.32);
  const neckLeft = (w - neckW) / 2;
  const neckRight = neckLeft + neckW;
  const neckH = h * 0.3;
  const ratio = clamp01(fillRatio);
  const liqH = ratio * (h - neckH * 0.55 - 8);
  const liqY = h - 4 - liqH;

  // Approximate horizontal width of flask at liqY for meniscus
  const bodyRatio = clamp01((liqY - neckH) / Math.max(1, h - 10 - neckH));
  const halfSpan = (neckW / 2) + bodyRatio * ((w - 10) / 2 - neckW / 2);

  const innerPath = `M ${neckLeft + 3} 6 L ${neckLeft + 3} ${neckH} L 7 ${h - 14} Q 5 ${h - 3} 16 ${h - 3} L ${w - 16} ${h - 3} Q ${w - 5} ${h - 3} ${w - 7} ${h - 14} L ${neckRight - 3} ${neckH} L ${neckRight - 3} 6 Z`;

  return (
    <g transform={`translate(${x}, ${y})`}>
      <defs>
        <clipPath id={clipId}>
          <path d={innerPath} />
        </clipPath>
      </defs>

      {liqH > 1 && (
        <g clipPath={`url(#${clipId})`}>
          <rect
            x="0"
            y={liqY}
            width={w}
            height={liqH + 8}
            fill={liquidColor}
            fillOpacity={liquidOpacity}
          />
          {meniscus && (
            <ellipse
              className={ripple ? 'ch01-meniscus-ripple' : undefined}
              cx={w / 2}
              cy={liqY + 1}
              rx={Math.max(8, halfSpan - 3)}
              ry="3.2"
              fill={liquidColor}
              fillOpacity={Math.min(1, liquidOpacity + 0.16)}
              stroke="#ffffff"
              strokeOpacity="0.6"
              strokeWidth="1"
            />
          )}
        </g>
      )}

      {children}

      {/* Glass flask outline */}
      <path
        d={`M ${neckLeft - 4} 0 L ${neckLeft} 6 L ${neckLeft} ${neckH} L 4 ${h - 14} Q 2 ${h} 16 ${h} L ${w - 16} ${h} Q ${w - 2} ${h} ${w - 4} ${h - 14} L ${neckRight} ${neckH} L ${neckRight} 6 L ${neckRight + 4} 0`}
        fill="url(#glass-sheen)"
        stroke="#64748b"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />

      {/* Specular highlight */}
      <path
        d={`M ${neckLeft + 6} 10 L ${neckLeft + 6} ${neckH + 2} L 12 ${h - 15}`}
        fill="none"
        stroke="url(#glass-highlight)"
        strokeWidth="2"
        strokeLinecap="round"
      />

      {ticks &&
        [0.25, 0.5, 0.75].map((t) => {
          const ty = h - 10 - t * (h - neckH - 16);
          const span = (neckW / 2) + ((ty - neckH) / Math.max(1, h - neckH)) * ((w - 14) / 2 - neckW / 2);
          const tx = w / 2 - span + 8;
          return (
            <line
              key={t}
              x1={tx}
              y1={ty}
              x2={tx + 10}
              y2={ty}
              stroke="#64748b"
              strokeWidth="1.3"
              opacity="0.55"
            />
          );
        })}

      {cork && (
        <path
          d={`M ${neckLeft - 1} -10 L ${neckRight + 1} -10 L ${neckRight - 2} 10 L ${neckLeft + 2} 10 Z`}
          fill="url(#cork-grad)"
          stroke="#451a03"
          strokeWidth="1.5"
        />
      )}

      {deliveryTube && (
        <g>
          <path
            d={`M ${w / 2} 6 L ${w / 2} -24 Q ${w / 2} -36 ${w / 2 + 12} -36 L ${w + 38} -36 Q ${w + 50} -36 ${w + 50} -24 L ${w + 50} 18`}
            fill="none"
            stroke="#64748b"
            strokeWidth="5"
            strokeLinecap="round"
          />
          <path
            d={`M ${w / 2} 6 L ${w / 2} -24 Q ${w / 2} -36 ${w / 2 + 12} -36 L ${w + 38} -36 Q ${w + 50} -36 ${w + 50} -24 L ${w + 50} 18`}
            fill="none"
            stroke="#e2e8f0"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </g>
      )}

      {label && (
        <text x={w / 2} y={h + 20} textAnchor="middle" className="fill-slate-600 text-[12px] font-semibold">
          {label}
        </text>
      )}
    </g>
  );
}

export function BoilingTube({
  x,
  y,
  w = 44,
  h = 156,
  angle = 62,
  clamp = true,
  standBenchY = 322,
  fillRatio = 0.28,
  solidColor = '#86efac',
  solidOpacity = 0.92,
  liquidColor = '#bae6fd',
  liquidOpacity = 0,
  condensation = 0,
  label,
  children,
}) {
  // (x, y) is the closed bottom center of the tube (right above a burner).
  // Rotating clockwise by `angle` keeps the heated bottom at (x, y) while tilting the mouth up-right.
  const r = w / 2;
  const solidH = clamp01(fillRatio) * (h * 0.55);
  const condK = clamp01(condensation);
  const rad = (angle * Math.PI) / 180;
  const clampDist = h * 0.62;
  const clampWorldX = x + Math.sin(rad) * clampDist;
  const clampWorldY = y - Math.cos(rad) * clampDist;
  const standPostX = clampWorldX - 42;

  return (
    <g>
      {clamp && (
        <g>
          {/* Retort stand base & vertical rod */}
          <rect x={standPostX - 28} y={standBenchY - 7} width="56" height="7" rx="2.5" fill="#334155" />
          <rect x={standPostX - 3} y={clampWorldY - 26} width="6" height={standBenchY - (clampWorldY - 26) - 6} rx="2" fill="#64748b" />
          {/* Bosshead & clamp arm */}
          <rect x={standPostX - 6} y={clampWorldY - 6} width="14" height="12" rx="2" fill="#334155" />
          <line x1={standPostX + 6} y1={clampWorldY} x2={clampWorldX} y2={clampWorldY} stroke="#475569" strokeWidth="5" strokeLinecap="round" />
        </g>
      )}

      <g transform={`translate(${x}, ${y}) rotate(${angle})`}>
        {/* Solid crystals/powder at closed bottom */}
        {solidH > 1 && (
          <path
            d={`M ${-r + 4} ${-Math.max(r, solidH)} L ${-r + 4} ${-r} A ${r - 4} ${r - 4} 0 0 0 ${r - 4} ${-r} L ${r - 4} ${-Math.max(r, solidH)} Q 0 ${-Math.max(r, solidH) + 5} ${-r + 4} ${-Math.max(r, solidH)} Z`}
            fill={solidColor}
            fillOpacity={solidOpacity}
          />
        )}

        {/* Optional liquid */}
        {liquidOpacity > 0.02 && (
          <path
            d={`M ${-r + 4} ${-h * 0.45} L ${-r + 4} ${-r} A ${r - 4} ${r - 4} 0 0 0 ${r - 4} ${-r} L ${r - 4} ${-h * 0.45} Z`}
            fill={liquidColor}
            fillOpacity={liquidOpacity}
          />
        )}

        {/* Condensation droplets near the cooler upper mouth */}
        {condK > 0.04 &&
          SEED_POINTS.slice(0, Math.ceil(condK * 8)).map(([px, py], i) => (
            <ellipse
              key={i}
              cx={(px - 0.5) * (w - 14)}
              cy={-h + 18 + py * 36}
              rx={1.8 + (i % 2) * 0.7}
              ry={2.8 + (i % 2) * 0.9}
              fill="#7dd3fc"
              fillOpacity={0.75 * condK}
              stroke="#e0f2fe"
              strokeWidth="0.6"
            />
          ))}

        {children}

        {/* Boiling tube glass shell */}
        <path
          d={`M ${-r - 3} ${-h} L ${-r + 2} ${-h + 6} L ${-r + 2} ${-r} A ${r - 2} ${r - 2} 0 0 0 ${r - 2} ${-r} L ${r - 2} ${-h + 6} L ${r + 3} ${-h}`}
          fill="url(#glass-sheen)"
          stroke="#64748b"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />

        {/* Clamp collar gripping the tube */}
        {clamp && (
          <rect
            x={-r - 3}
            y={-clampDist - 6}
            width={w + 6}
            height="12"
            rx="3"
            fill="#475569"
            fillOpacity="0.85"
            stroke="#1e293b"
            strokeWidth="1.2"
          />
        )}
      </g>

      {label && (
        <text x={x + 48} y={y + 24} textAnchor="middle" className="fill-slate-600 text-[12px] font-semibold">
          {label}
        </text>
      )}
    </g>
  );
}

export function Thermometer({
  x,
  y,
  level = 0.2,
  tempC,
  minC = 20,
  maxC = 100,
  showTicks = true,
  label,
}) {
  const k = clamp01(level);
  const barH = 14 + k * 76;
  const color = k > 0.65 ? '#ef4444' : k > 0.35 ? '#f97316' : '#0ea5e9';
  const derivedTemp = tempC !== undefined ? tempC : Math.round(minC + k * (maxC - minC));

  return (
    <g transform={`translate(${x}, ${y})`}>
      <rect x="-7" y="0" width="14" height="100" rx="7" fill="#f8fafc" stroke="#64748b" strokeWidth="2" />
      <circle cx="0" cy="108" r="12" fill="#f8fafc" stroke="#64748b" strokeWidth="2" />
      <rect
        x="-3.5"
        y={98 - barH}
        width="7"
        height={barH + 6}
        rx="3.5"
        fill={color}
        style={{ transition: 'all 0.25s ease' }}
      />
      <circle cx="0" cy="108" r="8" fill={color} />
      {/* Glass highlights */}
      <line x1="-4.5" y1="8" x2="-4.5" y2="92" stroke="#ffffff" strokeOpacity="0.7" strokeWidth="1.5" strokeLinecap="round" />
      <circle cx="-4" cy="104" r="2.2" fill="#ffffff" fillOpacity="0.65" />

      {/* °C scale ticks */}
      {[16, 28, 40, 52, 64, 76, 88].map((ty, idx) => {
        const major = idx % 2 === 0;
        return (
          <line
            key={ty}
            x1="7"
            y1={ty}
            x2={major ? 14 : 11}
            y2={ty}
            stroke="#64748b"
            strokeWidth={major ? 1.5 : 1}
          />
        );
      })}
      {showTicks && (
        <g>
          <text x="16" y="19" className="fill-slate-400 font-mono text-[8.5px] font-semibold">
            {maxC}°C
          </text>
          <text x="16" y="91" className="fill-slate-400 font-mono text-[8.5px] font-semibold">
            {minC}°C
          </text>
          {tempC !== undefined && (
            <text x="0" y="-8" textAnchor="middle" className="fill-slate-700 font-mono text-[10px] font-bold">
              {derivedTemp}°C
            </text>
          )}
        </g>
      )}
      {label && (
        <text x="0" y="136" textAnchor="middle" className="fill-slate-600 font-mono text-[11px] font-bold">
          {label}
        </text>
      )}
    </g>
  );
}

export function BubbleStream({
  x,
  y,
  width = 40,
  height = 80,
  intensity = 0,
  color = '#ffffff',
  strokeColor = '#94a3b8',
  animated = true,
}) {
  const k = clamp01(intensity);
  if (k <= 0.02) return null;
  const count = Math.ceil(k * 14);
  return (
    <g transform={`translate(${x}, ${y})`}>
      {SEED_POINTS.slice(0, count).map(([px, py], idx) => {
        const cy = (0.28 + py * 0.68) * height;
        const r = 2 + (idx % 3) * 1.3 * (0.65 + 0.35 * k);
        const dur = `${(1.6 + (height / 90) * (1.1 - k * 0.35) + (idx % 4) * 0.18).toFixed(2)}s`;
        const delay = `${(-(idx * 0.27) % 2.1).toFixed(2)}s`;
        const drift = `${(idx % 2 === 0 ? 2.2 : -2.2).toFixed(1)}px`;
        return (
          <g
            key={idx}
            className={animated ? 'ch01-bubble-rise' : undefined}
            style={
              animated
                ? {
                    '--ch01-dur': dur,
                    '--ch01-delay': delay,
                    '--ch01-from': `${Math.max(4, height - cy).toFixed(1)}px`,
                    '--ch01-to': `${(-cy + r).toFixed(1)}px`,
                    '--ch01-drift': drift,
                  }
                : undefined
            }
          >
            <circle
              cx={px * width}
              cy={cy}
              r={r}
              fill={color}
              fillOpacity={0.72}
              stroke={strokeColor}
              strokeWidth="0.75"
            />
            {r >= 2.6 && (
              <circle
                cx={px * width - r * 0.32}
                cy={cy - r * 0.32}
                r={r * 0.26}
                fill="#ffffff"
                fillOpacity="0.9"
              />
            )}
          </g>
        );
      })}
    </g>
  );
}

export function GasPlume({
  x,
  y,
  width = 52,
  height = 95,
  intensity = 0.7,
  color = '#c2410c',
  opacity = 0.55,
  kind = 'plume',
  label,
}) {
  const k = clamp01(intensity);
  if (k <= 0.02) return null;
  const count = Math.max(4, Math.ceil(k * 10));
  const animClass =
    kind === 'steam' ? 'ch01-steam-drift' : kind === 'gas' ? 'ch01-float-slow' : 'ch01-plume-swirl';

  return (
    <g transform={`translate(${x}, ${y})`}>
      {SEED_POINTS.slice(0, count).map(([px, py], idx) => {
        const cx = (0.15 + px * 0.7) * width;
        const cy = (0.25 + py * 0.65) * height;
        const rx = (6 + (idx % 3) * 3.5) * (0.65 + 0.45 * k);
        const ry = rx * 0.78;
        const dur = `${(2.2 + (height / 110) - k * 0.4 + (idx % 3) * 0.28).toFixed(2)}s`;
        const delay = `${(-(idx * 0.33) % 2.4).toFixed(2)}s`;
        const drift = `${(idx % 2 === 0 ? 5 : -4).toFixed(1)}px`;
        return (
          <ellipse
            key={idx}
            cx={cx}
            cy={cy}
            rx={rx}
            ry={ry}
            fill={color}
            fillOpacity={opacity * (0.5 + 0.5 * k)}
            className={animClass}
            style={{
              '--ch01-dur': dur,
              '--ch01-delay': delay,
              '--ch01-from': `${Math.max(4, height - cy).toFixed(1)}px`,
              '--ch01-to': `${(-cy * 0.92).toFixed(1)}px`,
              '--ch01-drift': drift,
            }}
          />
        );
      })}
      {label && (
        <text
          x={width / 2}
          y={-6}
          textAnchor="middle"
          className="fill-slate-600 font-mono text-[10px] font-bold"
        >
          {label}
        </text>
      )}
    </g>
  );
}

export function HeatWave({ x, y, width = 64, height = 42, intensity = 0.7, color = '#f97316', count = 3 }) {
  const k = clamp01(intensity);
  if (k <= 0.05) return null;
  const waves = Math.max(1, Math.min(5, count));

  return (
    <g transform={`translate(${x}, ${y})`} opacity={0.35 + k * 0.55}>
      {Array.from({ length: waves }).map((_, idx) => {
        const wx = ((idx + 0.5) / waves) * width;
        const dur = `${(1.8 - k * 0.5 + idx * 0.18).toFixed(2)}s`;
        const delay = `${(-(idx * 0.35)).toFixed(2)}s`;
        return (
          <path
            key={idx}
            d={`M ${wx} ${height} Q ${wx - 6} ${height * 0.68} ${wx} ${height * 0.45} Q ${wx + 6} ${height * 0.22} ${wx} 0`}
            fill="none"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            className="ch01-heat-shimmer"
            style={{
              '--ch01-dur': dur,
              '--ch01-delay': delay,
              '--ch01-from': '2px',
              '--ch01-to': `${(-height * 0.85).toFixed(1)}px`,
            }}
          />
        );
      })}
    </g>
  );
}

export function ParticleCluster({
  x = 0,
  y = 0,
  width = 80,
  height = 60,
  count = 12,
  color = '#eab308',
  strokeColor = '#a16207',
  radius = 4,
  motion = 'oscillate',
  opacity = 0.9,
  shape = 'circle',
  seedOffset = 0,
}) {
  const n = Math.max(0, Math.round(count));
  if (n === 0) return null;
  const animClass = MOTION_CLASS[motion] || '';

  return (
    <g transform={`translate(${x}, ${y})`}>
      {Array.from({ length: n }).map((_, idx) => {
        const [px, py] =
          idx + seedOffset < SEED_POINTS_24.length
            ? SEED_POINTS_24[idx + seedOffset]
            : seededPoint(idx, seedOffset);
        const cx = px * width;
        const cy = py * height;
        const r = radius * (0.82 + ((idx % 3) * 0.15));
        const dur = `${(2.2 + (idx % 4) * 0.35).toFixed(2)}s`;
        const delay = `${(-(idx * 0.29) % 2.1).toFixed(2)}s`;
        const style = animClass
          ? {
              '--ch01-dur': dur,
              '--ch01-delay': delay,
              '--ch01-from': motion === 'settle' ? `${(-0.62 * height).toFixed(1)}px` : motion === 'ash' ? '-8px' : '0px',
              '--ch01-to': motion === 'settle' ? '0px' : motion === 'ash' ? `${(0.72 * height).toFixed(1)}px` : '0px',
              '--ch01-drift': `${(idx % 2 === 0 ? 3 : -3).toFixed(1)}px`,
            }
          : undefined;

        if (shape === 'crystal') {
          return (
            <polygon
              key={idx}
              points={`${cx},${cy - r * 1.25} ${cx + r * 0.95},${cy} ${cx},${cy + r * 1.25} ${cx - r * 0.95},${cy}`}
              fill={color}
              fillOpacity={opacity}
              stroke={strokeColor}
              strokeWidth="0.9"
              className={animClass || undefined}
              style={style}
            />
          );
        }

        if (shape === 'flake') {
          return (
            <polygon
              key={idx}
              points={`${cx - r},${cy - r * 0.4} ${cx + r * 0.3},${cy - r} ${cx + r},${cy + r * 0.3} ${cx - r * 0.2},${cy + r * 0.9}`}
              fill={color}
              fillOpacity={opacity}
              stroke={strokeColor}
              strokeWidth="0.8"
              className={animClass || undefined}
              style={style}
            />
          );
        }

        return (
          <circle
            key={idx}
            cx={cx}
            cy={cy}
            r={r}
            fill={color}
            fillOpacity={opacity}
            stroke={strokeColor}
            strokeWidth="0.85"
            className={animClass || undefined}
            style={style}
          />
        );
      })}
    </g>
  );
}

export function IonBadge({
  x,
  y,
  symbol,
  charge = '',
  color = '#0284c7',
  bgColor = '#e0f2fe',
  textColor = '#0c4a6e',
  r = 13,
  motion = 'oscillate',
  delay = 0,
}) {
  const animClass = MOTION_CLASS[motion] || '';
  return (
    <g transform={`translate(${x}, ${y})`}>
      <g
        className={animClass || undefined}
        style={animClass ? { '--ch01-dur': '2.5s', '--ch01-delay': `${delay}s` } : undefined}
      >
        <circle cx="0" cy="0" r={r + 2.5} fill={color} fillOpacity="0.14" />
        <circle cx="0" cy="0" r={r} fill={bgColor} stroke={color} strokeWidth="1.5" />
        <text
          x="0"
          y="3.5"
          textAnchor="middle"
          fill={textColor}
          className="font-mono text-[9.5px] font-bold"
        >
          {symbol}
          {charge && (
            <tspan baselineShift="super" fontSize="7">
              {charge}
            </tspan>
          )}
        </text>
      </g>
    </g>
  );
}

export function WireGauzeTripod({ x = 320, y = 322, standHeight = 82, width = 110, heat = 0 }) {
  const k = clamp01(heat / 100);
  const half = width / 2;
  const topY = -standHeight;

  return (
    <g transform={`translate(${x}, ${y})`}>
      {/* Tripod legs */}
      <line x1={-half + 10} y1={topY + 4} x2={-half - 10} y2="0" stroke="#475569" strokeWidth="4" strokeLinecap="round" />
      <line x1={half - 10} y1={topY + 4} x2={half + 10} y2="0" stroke="#475569" strokeWidth="4" strokeLinecap="round" />
      <line x1="0" y1={topY + 4} x2="0" y2="0" stroke="#64748b" strokeWidth="3" strokeLinecap="round" opacity="0.65" />

      {/* Ring frame */}
      <rect x={-half} y={topY} width={width} height="6" rx="2.5" fill="#334155" />

      {/* Wire gauze center */}
      <rect
        x={-half + 10}
        y={topY - 2}
        width={width - 20}
        height="4"
        rx="1.5"
        fill={k > 0.2 ? '#fb923c' : '#94a3b8'}
        fillOpacity={0.35 + k * 0.45}
        stroke="#475569"
        strokeWidth="1"
      />
      {k > 0.15 && (
        <ellipse
          cx="0"
          cy={topY}
          rx={width * 0.28}
          ry="4"
          fill="#f97316"
          opacity={k * 0.42}
        />
      )}
    </g>
  );
}

export function WatchGlass({
  x,
  y,
  w = 110,
  h = 22,
  fillColor,
  fillOpacity = 0.9,
  particles = 0,
  particleColor = '#94a3b8',
  label,
}) {
  const half = w / 2;
  return (
    <g transform={`translate(${x}, ${y})`}>
      {fillColor && (
        <path
          d={`M ${-half + 14} 2 Q 0 ${-h * 0.6} ${half - 14} 2 Q 0 ${h * 0.72} ${-half + 14} 2 Z`}
          fill={fillColor}
          fillOpacity={fillOpacity}
        />
      )}
      {particles > 0 && (
        <ParticleCluster
          x={-half + 18}
          y={-h * 0.35}
          width={w - 36}
          height={h * 0.75}
          count={particles}
          color={particleColor}
          strokeColor="#475569"
          radius={2.3}
          motion="none"
          shape="flake"
        />
      )}
      <path
        d={`M ${-half} -4 Q 0 ${h} ${half} -4`}
        fill="url(#glass-sheen)"
        stroke="#64748b"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <path
        d={`M ${-half + 10} -1 Q 0 ${h - 6} ${half - 10} -1`}
        fill="none"
        stroke="#ffffff"
        strokeOpacity="0.65"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      {label && (
        <text x="0" y={h + 10} textAnchor="middle" className="fill-slate-600 text-[11px] font-semibold">
          {label}
        </text>
      )}
    </g>
  );
}

export function ZoomInset({
  x,
  y,
  r = 54,
  title,
  borderColor = '#0f766e',
  bgColor = '#f8fafc',
  targetX,
  targetY,
  children,
}) {
  const clipId = useId();
  return (
    <g>
      {targetX !== undefined && targetY !== undefined && (
        <line
          x1={x}
          y1={y}
          x2={targetX}
          y2={targetY}
          stroke={borderColor}
          strokeWidth="1.5"
          strokeDasharray="4 4"
          opacity="0.7"
        />
      )}
      <g transform={`translate(${x}, ${y})`}>
        <defs>
          <clipPath id={clipId}>
            <circle cx="0" cy="0" r={r - 2} />
          </clipPath>
        </defs>
        <circle cx="0" cy="0" r={r + 3} fill="#ffffff" fillOpacity="0.9" />
        <circle cx="0" cy="0" r={r} fill={bgColor} stroke={borderColor} strokeWidth="2.5" />
        <g clipPath={`url(#${clipId})`}>{children}</g>
        <circle
          cx="0"
          cy="0"
          r={r - 1.5}
          fill="none"
          stroke="#ffffff"
          strokeOpacity="0.55"
          strokeWidth="1.5"
        />
        {title && (
          <g transform={`translate(0, ${-r - 10})`}>
            <rect x="-46" y="-10" width="92" height="16" rx="8" fill="#ffffff" stroke={borderColor} strokeWidth="1.2" />
            <text x="0" y="1.5" textAnchor="middle" fill={borderColor} className="text-[9.5px] font-bold">
              {title}
            </text>
          </g>
        )}
      </g>
    </g>
  );
}
