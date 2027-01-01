import { useId } from 'react';
import { Caption, Stage } from '../../Chapter01/sims/mathKit';
import { clamp01, clipLineToBounds, isValidLine, lerp, solvePair } from '../leMath';

export { Caption, Stage };

const CHIP_TONES = {
  slate: { fill: '#f8fafc', stroke: '#334155' },
  teal: { fill: '#ccfbf1', stroke: '#0f766e' },
  amber: { fill: '#fef3c7', stroke: '#b45309' },
  rose: { fill: '#ffe4e6', stroke: '#e11d48' },
  indigo: { fill: '#e0e7ff', stroke: '#4338ca' },
};

export function Chip({ x, y, w = 88, h = 30, label, hot = false, tone = 'slate', fade = 1 }) {
  const palette = hot && tone === 'slate' ? CHIP_TONES.teal : (CHIP_TONES[tone] || CHIP_TONES.slate);
  return (
    <g transform={`translate(${x}, ${y})`} opacity={fade}>
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx="8" fill={palette.fill} stroke={palette.stroke} strokeWidth="2" />
      <text y="4" textAnchor="middle" className="fill-slate-900 text-[11px] font-bold">{label}</text>
    </g>
  );
}

function autoStep(spanVal) {
  if (spanVal <= 8) return 1;
  if (spanVal <= 16) return 2;
  if (spanVal <= 40) return 5;
  if (spanVal <= 100) return 10;
  return 20;
}

function buildTicks(minVal, maxVal, step) {
  const ticks = [];
  const start = Math.ceil(minVal / step) * step;
  for (let v = start; v <= maxVal + 1e-9; v += step) {
    const clean = Number(v.toFixed(6));
    if (clean !== 0) ticks.push(clean);
  }
  return ticks;
}

function clampLabelX(px, frame, pad = 34) {
  return Math.min(frame.right - pad, Math.max(frame.left + pad, px));
}

function clampLabelY(py, frame, pad = 14) {
  return Math.min(frame.bottom - pad, Math.max(frame.top + pad, py));
}

export function LinearPlot({
  xMin = -6,
  xMax = 6,
  yMin = -6,
  yMax = 6,
  left = 56,
  right = 596,
  top = 44,
  bottom = 304,
  lines = [],
  autoCoincident = true,
  showGrid = true,
  xStep,
  yStep,
  xLabel,
  yLabel,
  polygon = null,
  intersection = null,
  intercepts = [],
  points = [],
  probe = null,
  children,
}) {
  const rawId = useId();
  const clipId = `le-plot-${rawId.replace(/[^a-zA-Z0-9_-]/g, '')}`;
  const frame = { left, right, top, bottom };
  const X = (x) => frame.left + ((x - xMin) / (xMax - xMin)) * (frame.right - frame.left);
  const Y = (y) => frame.top + ((yMax - y) / (yMax - yMin)) * (frame.bottom - frame.top);

  const sx = xStep ?? autoStep(xMax - xMin);
  const sy = yStep ?? autoStep(yMax - yMin);
  const xTicks = buildTicks(xMin, xMax, sx);
  const yTicks = buildTicks(yMin, yMax, sy);
  const axisX = 0 >= xMin && 0 <= xMax ? X(0) : null;
  const axisY = 0 >= yMin && 0 <= yMax ? Y(0) : null;

  const isCoincidentPair = Boolean(
    autoCoincident
    && lines.length >= 2
    && isValidLine(lines[0]?.eq)
    && isValidLine(lines[1]?.eq)
    && solvePair(lines[0].eq, lines[1].eq).kind === 'coincident',
  );

  const xTickLabelY = axisY !== null
    ? Math.min(frame.bottom + 13, axisY + 13)
    : frame.bottom + 13;
  const yTickLabelX = axisX !== null
    ? Math.max(frame.left - 7, axisX - 7)
    : frame.left - 7;

  return (
    <g>
      <defs>
        <clipPath id={clipId}>
          <rect x={frame.left} y={frame.top} width={frame.right - frame.left} height={frame.bottom - frame.top} />
        </clipPath>
      </defs>

      <rect
        x={frame.left}
        y={frame.top}
        width={frame.right - frame.left}
        height={frame.bottom - frame.top}
        fill="#f8fafc"
        stroke="#cbd5e1"
        strokeWidth="1.25"
      />

      {showGrid && (
        <g clipPath={`url(#${clipId})`}>
          {xTicks.map((tick) => (
            <line key={`gx-${tick}`} x1={X(tick)} y1={frame.top} x2={X(tick)} y2={frame.bottom} stroke="#e2e8f0" strokeWidth="0.8" />
          ))}
          {yTicks.map((tick) => (
            <line key={`gy-${tick}`} x1={frame.left} y1={Y(tick)} x2={frame.right} y2={Y(tick)} stroke="#e2e8f0" strokeWidth="0.8" />
          ))}
        </g>
      )}

      {axisY !== null && <line x1={frame.left} y1={axisY} x2={frame.right} y2={axisY} stroke="#334155" strokeWidth="1.5" />}
      {axisX !== null && <line x1={axisX} y1={frame.top} x2={axisX} y2={frame.bottom} stroke="#64748b" strokeWidth="1.35" />}

      {xTicks.map((tick) => (
        <g key={`xt-${tick}`}>
          <line x1={X(tick)} y1={(axisY ?? frame.bottom) - 3} x2={X(tick)} y2={(axisY ?? frame.bottom) + 3} stroke="#64748b" />
          <text x={X(tick)} y={xTickLabelY} textAnchor="middle" className="fill-slate-500 text-[9px] font-medium">{tick}</text>
        </g>
      ))}
      {yTicks.map((tick) => (
        <g key={`yt-${tick}`}>
          <line x1={(axisX ?? frame.left) - 3} y1={Y(tick)} x2={(axisX ?? frame.left) + 3} y2={Y(tick)} stroke="#94a3b8" />
          <text x={yTickLabelX} y={Y(tick) + 3} textAnchor="end" className="fill-slate-500 text-[9px] font-medium">{tick}</text>
        </g>
      ))}
      {axisX !== null && axisY !== null && (
        <text x={axisX - 7} y={Math.min(frame.bottom + 13, axisY + 12)} textAnchor="end" className="fill-slate-500 text-[9px] font-semibold">0</text>
      )}

      {xLabel && (
        <text x={frame.right - 6} y={(axisY ?? frame.bottom) - 7} textAnchor="end" className="fill-slate-700 text-[10px] font-bold">{xLabel}</text>
      )}
      {yLabel && (
        <text x={(axisX ?? frame.left) + 8} y={frame.top + 12} textAnchor="start" className="fill-slate-700 text-[10px] font-bold">{yLabel}</text>
      )}

      <g clipPath={`url(#${clipId})`}>
        {polygon && Array.isArray(polygon.points) && polygon.points.length >= 3 && (
          <polygon
            points={polygon.points.map((pt) => `${X(pt.x).toFixed(1)},${Y(pt.y).toFixed(1)}`).join(' ')}
            fill={polygon.fill || 'rgba(15, 118, 110, 0.16)'}
            stroke={polygon.stroke || '#0f766e'}
            strokeWidth={polygon.strokeWidth ?? 1.5}
            opacity={polygon.opacity ?? 1}
          />
        )}

        {lines.map((line, index) => {
          if (!line || !isValidLine(line.eq)) return null;
          const seg = clipLineToBounds(line.eq, xMin, xMax, yMin, yMax);
          if (!seg) return null;
          const draw = clamp01(line.draw ?? 1);
          if (draw <= 0) return null;

          const x1 = X(seg[0].x);
          const y1 = Y(seg[0].y);
          const x2 = lerp(x1, X(seg[1].x), draw);
          const y2 = lerp(y1, Y(seg[1].y), draw);
          const isDashed = Boolean(line.dashed || (index === 1 && isCoincidentPair));
          const dashArray = line.dashArray || (isDashed ? '7 5' : undefined);
          const color = line.color || (index === 0 ? '#0f766e' : '#b45309');

          return (
            <g key={line.id || `line-${index}`} opacity={line.opacity ?? 1}>
              <line
                x1={x1}
                y1={y1}
                x2={x2}
                y2={y2}
                stroke={color}
                strokeWidth={line.strokeWidth ?? 2.5}
                strokeDasharray={dashArray}
                strokeLinecap="round"
              />
              {line.label && draw > 0.75 && (() => {
                const useStart = isCoincidentPair && index > 0;
                const lx = useStart ? x1 : x2;
                const ly = useStart
                  ? (y1 > frame.bottom - 20 ? y1 - 12 : y1 + 14)
                  : (y2 < frame.top + 20 ? y2 + 14 : y2 - 8);
                return (
                  <text
                    x={clampLabelX(lx, frame, 44)}
                    y={clampLabelY(ly, frame, 14)}
                    textAnchor="middle"
                    fill={color}
                    className="text-[10px] font-bold"
                  >
                    {line.label}
                  </text>
                );
              })()}
            </g>
          );
        })}

        {intercepts.map((pt, index) => (
          <g key={pt.key || `int-${index}`} opacity={pt.opacity ?? 1}>
            <circle cx={X(pt.x)} cy={Y(pt.y)} r={pt.r ?? 4.5} fill={pt.color || '#0f766e'} stroke="#ffffff" strokeWidth="1.5" />
            {pt.label && (
              <text
                x={clampLabelX(X(pt.x), frame, 26)}
                y={clampLabelY(Y(pt.y) - 10, frame, 12)}
                textAnchor="middle"
                className="fill-slate-800 text-[10px] font-bold"
              >
                {pt.label}
              </text>
            )}
          </g>
        ))}

        {points.map((pt, index) => (
          <g key={pt.key || `pt-${index}`} opacity={pt.opacity ?? 1}>
            <circle
              cx={X(pt.x)}
              cy={Y(pt.y)}
              r={pt.r ?? 4.5}
              fill={pt.hollow ? '#ffffff' : (pt.color || '#334155')}
              stroke={pt.color || '#334155'}
              strokeWidth="2"
            />
            {pt.label && (
              <text
                x={clampLabelX(X(pt.x) + (pt.dx ?? 0), frame, 28)}
                y={clampLabelY(Y(pt.y) + (pt.dy ?? -10), frame, 12)}
                textAnchor="middle"
                className="fill-slate-800 text-[10px] font-bold"
              >
                {pt.label}
              </text>
            )}
          </g>
        ))}

        {probe && (
          <g opacity={probe.opacity ?? 1}>
            {probe.guides !== false && axisY !== null && (
              <line x1={X(probe.x)} y1={Y(probe.y)} x2={X(probe.x)} y2={axisY} stroke="#64748b" strokeDasharray="3 3" />
            )}
            {probe.guides !== false && axisX !== null && (
              <line x1={X(probe.x)} y1={Y(probe.y)} x2={axisX} y2={Y(probe.y)} stroke="#64748b" strokeDasharray="3 3" />
            )}
            <circle cx={X(probe.x)} cy={Y(probe.y)} r={(probe.r ?? 6) + 3} fill="none" stroke={probe.color || '#0f172a'} strokeWidth="1.5" opacity="0.35" />
            <circle cx={X(probe.x)} cy={Y(probe.y)} r={probe.r ?? 6} fill={probe.color || '#0f172a'} stroke="#ffffff" strokeWidth="1.5" />
            {probe.label && (
              <text
                x={clampLabelX(X(probe.x), frame, 32)}
                y={clampLabelY(Y(probe.y) - 12, frame, 12)}
                textAnchor="middle"
                className="fill-slate-900 text-[10px] font-bold"
              >
                {probe.label}
              </text>
            )}
          </g>
        )}

        {intersection && (
          <g opacity={intersection.opacity ?? 1}>
            {intersection.guides && axisY !== null && (
              <line x1={X(intersection.x)} y1={Y(intersection.y)} x2={X(intersection.x)} y2={axisY} stroke={intersection.color || '#b45309'} strokeDasharray="4 3" />
            )}
            {intersection.guides && axisX !== null && (
              <line x1={X(intersection.x)} y1={Y(intersection.y)} x2={axisX} y2={Y(intersection.y)} stroke={intersection.color || '#b45309'} strokeDasharray="4 3" />
            )}
            <circle cx={X(intersection.x)} cy={Y(intersection.y)} r={intersection.r ?? 6.5} fill={intersection.color || '#b45309'} stroke="#ffffff" strokeWidth="2" />
            {intersection.label && (
              <text
                x={clampLabelX(X(intersection.x), frame, 34)}
                y={clampLabelY(Y(intersection.y) - 12, frame, 12)}
                textAnchor="middle"
                fill={intersection.color || '#92400e'}
                className="text-[10px] font-bold"
              >
                {intersection.label}
              </text>
            )}
          </g>
        )}
      </g>

      {typeof children === 'function' ? children({ X, Y, frame, axisX, axisY, clipId }) : children}
    </g>
  );
}
