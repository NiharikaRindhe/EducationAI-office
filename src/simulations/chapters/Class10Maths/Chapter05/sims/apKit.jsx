import { useId } from 'react';
import { Caption, Stage } from '../../Chapter01/sims/mathKit';
import { apSequence, clamp01, formatSigned } from '../apMath';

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
  if (spanVal <= 250) return 25;
  if (spanVal <= 600) return 50;
  if (spanVal <= 1500) return 200;
  return 500;
}

function buildTicks(minVal, maxVal, step, includeZero = true) {
  const ticks = [];
  const start = Math.ceil(minVal / step) * step;
  for (let v = start; v <= maxVal + 1e-9; v += step) {
    const clean = Number(v.toFixed(6));
    if (includeZero || clean !== 0) ticks.push(clean);
  }
  return ticks;
}

function clampLabelX(px, frame, pad = 34) {
  return Math.min(frame.right - pad, Math.max(frame.left + pad, px));
}

function clampLabelY(py, frame, pad = 14) {
  return Math.min(frame.bottom - pad, Math.max(frame.top + pad, py));
}

function normalizeSeries(items) {
  if (!Array.isArray(items)) return [];
  return items
    .map((item, idx) => {
      if (typeof item === 'number') {
        return Number.isFinite(item) ? { n: idx + 1, y: item } : null;
      }
      if (item && Number.isFinite(item.y)) {
        return {
          n: Number.isInteger(item.n) ? item.n : idx + 1,
          y: item.y,
          label: item.label,
          color: item.color,
        };
      }
      return null;
    })
    .filter(Boolean);
}

export function NumberLineJumps({
  a = 2,
  d = 3,
  count = 5,
  visibleJumps,
  xMin,
  xMax,
  left = 52,
  right = 588,
  y = 200,
  arcHeight = 38,
  showJumpLabels = true,
  showTermMarkers = true,
  highlightIndex = null,
  formatValue = formatSigned,
  children,
}) {
  const rawId = useId();
  const safeId = rawId.replace(/[^a-zA-Z0-9_-]/g, '');
  const posArrowId = `ap-arrow-pos-${safeId}`;
  const negArrowId = `ap-arrow-neg-${safeId}`;

  const safeCount = Math.max(1, Math.min(10, Math.floor(count)));
  const terms = apSequence(a, d, safeCount);
  const totalJumps = safeCount - 1;
  const shownJumps = visibleJumps == null ? totalJumps : Math.max(0, Math.min(totalJumps, visibleJumps));

  const minTerm = Math.min(...terms, 0);
  const maxTerm = Math.max(...terms, 0);
  const pad = Math.max(2, Math.abs(d) * 0.6, (maxTerm - minTerm) * 0.14);
  const domainMin = xMin ?? Math.floor(minTerm - pad);
  const domainMax = xMax ?? Math.ceil(maxTerm + pad);
  const safeSpan = Math.max(1, domainMax - domainMin);

  const X = (val) => left + ((val - domainMin) / safeSpan) * (right - left);
  const tickStep = autoStep(safeSpan);
  const ticks = buildTicks(domainMin, domainMax, tickStep, true);

  const isForward = d > 0;
  const isZero = Math.abs(d) <= 1e-9;
  const jumpStroke = isZero ? '#4338ca' : isForward ? '#0f766e' : '#e11d48';
  const arrowUrl = isForward ? `url(#${posArrowId})` : `url(#${negArrowId})`;
  const jumpTag = `${d > 0 ? '+' : ''}${formatValue(d)}`;

  return (
    <g>
      <defs>
        <marker id={posArrowId} markerWidth="7" markerHeight="7" refX="5.5" refY="3.5" orient="auto">
          <path d="M 0 0.5 L 6 3.5 L 0 6.5 Z" fill="#0f766e" />
        </marker>
        <marker id={negArrowId} markerWidth="7" markerHeight="7" refX="5.5" refY="3.5" orient="auto">
          <path d="M 0 0.5 L 6 3.5 L 0 6.5 Z" fill="#e11d48" />
        </marker>
      </defs>

      <line x1={left - 12} y1={y} x2={right + 12} y2={y} stroke="#334155" strokeWidth="2" strokeLinecap="round" />

      {ticks.map((tick) => {
        const tx = X(tick);
        const isZeroTick = tick === 0;
        return (
          <g key={`nt-${tick}`}>
            <line
              x1={tx}
              y1={y - (isZeroTick ? 7 : 4)}
              x2={tx}
              y2={y + (isZeroTick ? 7 : 4)}
              stroke={isZeroTick ? '#0f172a' : '#64748b'}
              strokeWidth={isZeroTick ? 1.8 : 1.1}
            />
            <text
              x={tx}
              y={y + 20}
              textAnchor="middle"
              className={isZeroTick ? 'fill-slate-900 text-[10px] font-bold' : 'fill-slate-500 text-[9px] font-medium'}
            >
              {formatSigned(tick)}
            </text>
          </g>
        );
      })}

      {isZero && shownJumps > 0 && (
        <g>
          <path
            d={`M ${X(a) - 6} ${y - 6} C ${X(a) - 24} ${y - arcHeight - 16}, ${X(a) + 24} ${y - arcHeight - 16}, ${X(a) + 6} ${y - 6}`}
            fill="none"
            stroke="#4338ca"
            strokeWidth="2"
            strokeDasharray="4 3"
          />
          {showJumpLabels && (
            <text x={X(a)} y={y - arcHeight - 12} textAnchor="middle" className="fill-indigo-700 text-[10px] font-bold">
              d = 0 (no move)
            </text>
          )}
        </g>
      )}

      {!isZero && Array.from({ length: totalJumps }, (_, idx) => {
        const progress = clamp01(shownJumps - idx);
        if (progress <= 0) return null;
        const x1 = X(terms[idx]);
        const x2 = X(terms[idx + 1]);
        const midX = (x1 + x2) / 2;
        const ctrlY = y - arcHeight - (idx % 2) * 8;
        const pathD = `M ${x1} ${y - 4} Q ${midX} ${ctrlY} ${x2} ${y - 5}`;

        return (
          <g key={`jump-${idx}`} opacity={0.25 + 0.75 * progress}>
            <path
              d={pathD}
              fill="none"
              stroke={jumpStroke}
              strokeWidth="2.2"
              markerEnd={progress > 0.75 ? arrowUrl : undefined}
            />
            {showJumpLabels && progress > 0.65 && (
              <text
                x={midX}
                y={ctrlY + 11}
                textAnchor="middle"
                fill={jumpStroke}
                className="text-[10px] font-bold"
              >
                {jumpTag}
              </text>
            )}
          </g>
        );
      })}

      {showTermMarkers && (isZero ? [terms[0]] : terms).map((val, idx) => {
        const termNum = idx + 1;
        const visible = idx === 0 || idx <= Math.ceil(shownJumps);
        if (!visible) return null;
        const px = X(val);
        const isHot = highlightIndex === termNum || (idx === 0 && highlightIndex == null);
        const dotColor = highlightIndex === termNum ? '#b45309' : idx === 0 ? '#0f766e' : '#334155';
        const subLabel = isZero ? `a₁..a${safeCount}` : `a${termNum}`;
        const labelOffsetY = idx % 2 === 0 ? 35 : 49;

        return (
          <g key={`mk-${termNum}`}>
            <circle cx={px} cy={y} r={isHot ? 5.5 : 4.5} fill={dotColor} stroke="#ffffff" strokeWidth="1.8" />
            <text x={px} y={y + labelOffsetY} textAnchor="middle" fill={dotColor} className="text-[10px] font-bold">
              {subLabel} = {formatValue(val)}
            </text>
          </g>
        );
      })}

      {typeof children === 'function' ? children({ X, y, terms }) : children}
    </g>
  );
}

export function DiscreteApPlot({
  terms = [],
  secondaryTerms = [],
  mode = 'points',
  secondaryMode = 'points',
  connectPrimary = false,
  primaryColor = '#0f766e',
  negativeColor = '#e11d48',
  secondaryColor = '#b45309',
  primaryLabel = '',
  secondaryLabel = '',
  targetY = null,
  targetLabel = '',
  highlightIndices = [],
  xMin,
  xMax,
  yMin,
  yMax,
  left = 60,
  right = 596,
  top = 44,
  bottom = 302,
  xStep,
  yStep,
  xLabel = 'n',
  yLabel = '',
  showGrid = true,
  children,
}) {
  const rawId = useId();
  const clipId = `ap-plot-${rawId.replace(/[^a-zA-Z0-9_-]/g, '')}`;
  const frame = { left, right, top, bottom };

  const primary = normalizeSeries(terms);
  const secondary = normalizeSeries(secondaryTerms);
  const allPts = [...primary, ...secondary];

  const maxN = Math.max(4, ...allPts.map((pt) => pt.n));
  const minN = Math.min(1, ...allPts.map((pt) => pt.n));
  const domainXMin = xMin ?? Math.max(0, minN - 0.8);
  const domainXMax = xMax ?? maxN + 0.8;

  const yValues = allPts.map((pt) => pt.y);
  if (targetY !== null && Number.isFinite(targetY)) yValues.push(targetY);
  if (mode === 'bars' || mode === 'both' || secondaryMode === 'bars') yValues.push(0);
  if (yValues.length === 0) yValues.push(0, 10);

  const rawYMin = Math.min(...yValues);
  const rawYMax = Math.max(...yValues);
  const ySpanRaw = Math.max(2, rawYMax - rawYMin);
  const yPad = Math.max(1, ySpanRaw * 0.14);
  const domainYMin = yMin ?? (rawYMin >= 0 && rawYMin <= yPad ? 0 : Math.floor(rawYMin - yPad));
  const domainYMax = yMax ?? Math.ceil(rawYMax + yPad);

  const safeXSpan = Math.max(1, domainXMax - domainXMin);
  const safeYSpan = Math.max(1, domainYMax - domainYMin);
  const X = (n) => frame.left + ((n - domainXMin) / safeXSpan) * (frame.right - frame.left);
  const Y = (val) => frame.top + ((domainYMax - val) / safeYSpan) * (frame.bottom - frame.top);

  const sx = xStep ?? autoStep(safeXSpan);
  const sy = yStep ?? autoStep(safeYSpan);
  const xTicks = buildTicks(Math.max(1, Math.ceil(domainXMin)), Math.floor(domainXMax), sx, false);
  const yTicks = buildTicks(domainYMin, domainYMax, sy, false);
  const axisY = 0 >= domainYMin && 0 <= domainYMax ? Y(0) : null;
  const zeroBaseY = axisY ?? frame.bottom;

  const barWidth = Math.min(22, Math.max(6, ((frame.right - frame.left) / Math.max(4, safeXSpan)) * 0.48));
  const highlightSet = new Set(highlightIndices);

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
      <line x1={frame.left} y1={frame.top} x2={frame.left} y2={frame.bottom} stroke="#64748b" strokeWidth="1.35" />

      {xTicks.map((tick) => (
        <g key={`xt-${tick}`}>
          <line x1={X(tick)} y1={frame.bottom - 3} x2={X(tick)} y2={frame.bottom + 3} stroke="#64748b" />
          <text x={X(tick)} y={frame.bottom + 14} textAnchor="middle" className="fill-slate-500 text-[9px] font-medium">{tick}</text>
        </g>
      ))}
      {yTicks.map((tick) => (
        <g key={`yt-${tick}`}>
          <line x1={frame.left - 3} y1={Y(tick)} x2={frame.left + 3} y2={Y(tick)} stroke="#94a3b8" />
          <text x={frame.left - 7} y={Y(tick) + 3} textAnchor="end" className="fill-slate-500 text-[9px] font-medium">{formatSigned(tick)}</text>
        </g>
      ))}
      {axisY !== null && (
        <text x={frame.left - 7} y={axisY + 3} textAnchor="end" className="fill-slate-600 text-[9px] font-semibold">0</text>
      )}

      {xLabel && (
        <text x={frame.right - 6} y={frame.bottom - 6} textAnchor="end" className="fill-slate-700 text-[10px] font-bold">{xLabel}</text>
      )}
      {yLabel && (
        <text x={frame.left + 8} y={frame.top + 12} textAnchor="start" className="fill-slate-700 text-[10px] font-bold">{yLabel}</text>
      )}

      <g clipPath={`url(#${clipId})`}>
        {targetY !== null && Number.isFinite(targetY) && (
          <g>
            <line
              x1={frame.left}
              y1={Y(targetY)}
              x2={frame.right}
              y2={Y(targetY)}
              stroke="#b45309"
              strokeWidth="1.8"
              strokeDasharray="6 4"
            />
            {targetLabel && (
              <text
                x={frame.right - 8}
                y={clampLabelY(Y(targetY) - 6, frame, 12)}
                textAnchor="end"
                className="fill-amber-800 text-[10px] font-bold"
              >
                {targetLabel}
              </text>
            )}
          </g>
        )}

        {(mode === 'bars' || mode === 'both') && primary.map((pt) => {
          const px = X(pt.n);
          const py = Y(pt.y);
          const topY = Math.min(zeroBaseY, py);
          const barH = Math.max(1.5, Math.abs(py - zeroBaseY));
          const fill = pt.color || (pt.y < 0 ? negativeColor : primaryColor);
          const isHot = highlightSet.has(pt.n);
          return (
            <g key={`bar-${pt.n}`}>
              <rect
                x={px - barWidth / 2}
                y={topY}
                width={barWidth}
                height={barH}
                rx="3"
                fill={fill}
                opacity={isHot ? 0.95 : 0.78}
                stroke={isHot ? '#0f172a' : 'none'}
                strokeWidth={isHot ? 1.5 : 0}
              />
            </g>
          );
        })}

        {connectPrimary && primary.length >= 2 && (
          <polyline
            fill="none"
            stroke={primaryColor}
            strokeWidth="1.5"
            strokeDasharray="4 4"
            opacity="0.55"
            points={primary.map((pt) => `${X(pt.n).toFixed(1)},${Y(pt.y).toFixed(1)}`).join(' ')}
          />
        )}

        {secondary.length >= 2 && secondaryMode === 'line' && (
          <polyline
            fill="none"
            stroke={secondaryColor}
            strokeWidth="2"
            strokeDasharray="5 4"
            opacity="0.75"
            points={secondary.map((pt) => `${X(pt.n).toFixed(1)},${Y(pt.y).toFixed(1)}`).join(' ')}
          />
        )}

        {secondary.map((pt) => {
          const px = X(pt.n);
          const py = Y(pt.y);
          const color = pt.color || secondaryColor;
          return (
            <g key={`sec-${pt.n}`}>
              <circle cx={px} cy={py} r="4.5" fill={color} stroke="#ffffff" strokeWidth="1.5" />
              {pt.label && (
                <text
                  x={clampLabelX(px, frame, 26)}
                  y={clampLabelY(py + 15, frame, 12)}
                  textAnchor="middle"
                  fill={color}
                  className="text-[9px] font-bold"
                >
                  {pt.label}
                </text>
              )}
            </g>
          );
        })}

        {(mode === 'points' || mode === 'both') && primary.map((pt) => {
          const px = X(pt.n);
          const py = Y(pt.y);
          const color = pt.color || (pt.y < 0 ? negativeColor : primaryColor);
          const isHot = highlightSet.has(pt.n);
          return (
            <g key={`pt-${pt.n}`}>
              {isHot && (
                <circle cx={px} cy={py} r="9" fill="none" stroke="#b45309" strokeWidth="2" />
              )}
              <circle cx={px} cy={py} r={isHot ? 5.5 : 4.5} fill={color} stroke="#ffffff" strokeWidth="1.6" />
              {pt.label && (
                <text
                  x={clampLabelX(px, frame, 26)}
                  y={clampLabelY(pt.y < 0 ? py + 14 : py - 9, frame, 12)}
                  textAnchor="middle"
                  className="fill-slate-800 text-[9px] font-bold"
                >
                  {pt.label}
                </text>
              )}
            </g>
          );
        })}
      </g>

      {(primaryLabel || secondaryLabel) && (
        <g transform={`translate(${frame.right - 8}, ${frame.top + 14})`}>
          {primaryLabel && (
            <g transform={secondaryLabel ? 'translate(0, 0)' : 'translate(0, 0)'}>
              <circle cx="-8" cy="-3" r="4" fill={primaryColor} />
              <text x="-16" y="0" textAnchor="end" className="fill-slate-700 text-[10px] font-bold">{primaryLabel}</text>
            </g>
          )}
          {secondaryLabel && (
            <g transform={`translate(0, ${primaryLabel ? 15 : 0})`}>
              <circle cx="-8" cy="-3" r="4" fill={secondaryColor} />
              <text x="-16" y="0" textAnchor="end" className="fill-slate-700 text-[10px] font-bold">{secondaryLabel}</text>
            </g>
          )}
        </g>
      )}

      {typeof children === 'function' ? children({ X, Y, frame, axisY, clipId }) : children}
    </g>
  );
}
