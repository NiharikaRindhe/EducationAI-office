import { useId } from 'react';
import { Caption, Stage } from '../../Chapter01/sims/mathKit';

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

function pickNiceStep(span) {
  const safeSpan = Math.max(1e-6, span);
  const raw = safeSpan / 10;
  const pow = 10 ** Math.floor(Math.log10(raw));
  const candidates = [1, 2, 2.5, 5, 10];
  for (let i = 0; i < candidates.length; i += 1) {
    const step = candidates[i] * pow;
    if (safeSpan / step <= 12) return step;
  }
  return 10 * pow;
}

function buildTicks(minVal, maxVal, step) {
  const safeStep = Math.max(1e-6, Math.abs(step));
  const startIdx = Math.ceil(minVal / safeStep - 1e-9);
  const endIdx = Math.floor(maxVal / safeStep + 1e-9);
  const ticks = [];
  for (let i = startIdx; i <= endIdx; i += 1) {
    const val = Number((i * safeStep).toFixed(6));
    ticks.push(Object.is(val, -0) ? 0 : val);
  }
  return ticks;
}

function formatTick(val) {
  if (Math.abs(val) < 1e-9) return '0';
  return val < 0 ? `−${Math.abs(val)}` : String(val);
}

function resolveSegmentEndpoints(seg) {
  if (!seg) return null;
  if (seg.from && seg.to) return [seg.from, seg.to];
  if (seg.p1 && seg.p2) return [seg.p1, seg.p2];
  if (seg.x1 != null && seg.y1 != null && seg.x2 != null && seg.y2 != null) {
    return [{ x: seg.x1, y: seg.y1 }, { x: seg.x2, y: seg.y2 }];
  }
  return null;
}

export function CoordGrid({
  xMin = -6,
  xMax = 6,
  yMin = -5,
  yMax = 5,
  left = 42,
  right = 400,
  top = 44,
  bottom = 316,
  showGrid = true,
  showQuadrants = false,
  xStep,
  yStep,
  segments = [],
  polygons = [],
  circles = [],
  points = [],
  children,
}) {
  const rawId = useId();
  const clipId = `cg-clip-${rawId.replace(/[^a-zA-Z0-9_-]/g, '')}`;

  const spanX = Math.max(1e-6, xMax - xMin);
  const spanY = Math.max(1e-6, yMax - yMin);
  const availW = Math.max(1, right - left);
  const availH = Math.max(1, bottom - top);
  const unitPx = Math.min(availW / spanX, availH / spanY);

  const plotW = spanX * unitPx;
  const plotH = spanY * unitPx;
  const plotLeft = left + (availW - plotW) / 2;
  const plotTop = top + (availH - plotH) / 2;
  const plotRight = plotLeft + plotW;
  const plotBottom = plotTop + plotH;

  const X = (wx) => plotLeft + (wx - xMin) * unitPx;
  const Y = (wy) => plotBottom - (wy - yMin) * unitPx;
  const axisX = X(0);
  const axisY = Y(0);

  const frame = {
    left: plotLeft,
    right: plotRight,
    top: plotTop,
    bottom: plotBottom,
    width: plotW,
    height: plotH,
    xMin,
    xMax,
    yMin,
    yMax,
  };

  const autoStep = pickNiceStep(Math.max(spanX, spanY));
  const resolvedXStep = xStep ?? yStep ?? autoStep;
  const resolvedYStep = yStep ?? xStep ?? autoStep;
  const xTicks = buildTicks(xMin, xMax, resolvedXStep);
  const yTicks = buildTicks(yMin, yMax, resolvedYStep);

  const hasYAxis = xMin <= 0 && xMax >= 0;
  const hasXAxis = yMin <= 0 && yMax >= 0;
  const xLabelY = hasXAxis && axisY < plotBottom - 18 ? axisY + 12 : plotBottom + 13;
  const yLabelX = hasYAxis && axisX > plotLeft + 24 ? axisX - 6 : plotLeft - 6;

  const quadrantBadges = showQuadrants
    ? [
        { key: 'I', title: 'I (+, +)', x0: Math.max(0, xMin), x1: xMax, y0: Math.max(0, yMin), y1: yMax },
        { key: 'II', title: 'II (−, +)', x0: xMin, x1: Math.min(0, xMax), y0: Math.max(0, yMin), y1: yMax },
        { key: 'III', title: 'III (−, −)', x0: xMin, x1: Math.min(0, xMax), y0: yMin, y1: Math.min(0, yMax) },
        { key: 'IV', title: 'IV (+, −)', x0: Math.max(0, xMin), x1: xMax, y0: yMin, y1: Math.min(0, yMax) },
      ].filter((q) => (q.x1 - q.x0) * unitPx >= 42 && (q.y1 - q.y0) * unitPx >= 32)
    : [];

  return (
    <g>
      <defs>
        <clipPath id={clipId}>
          <rect x={plotLeft} y={plotTop} width={plotW} height={plotH} rx="6" />
        </clipPath>
      </defs>

      <rect
        x={plotLeft}
        y={plotTop}
        width={plotW}
        height={plotH}
        rx="6"
        fill="#ffffff"
        stroke="#cbd5e1"
        strokeWidth="1.5"
      />

      <g clipPath={`url(#${clipId})`}>
        {quadrantBadges.map((q) => {
          const cx = X((q.x0 + q.x1) / 2);
          const cy = Y((q.y0 + q.y1) / 2);
          return (
            <text
              key={`quad-${q.key}`}
              x={cx}
              y={cy}
              textAnchor="middle"
              dominantBaseline="central"
              className="fill-slate-300 text-[11px] font-bold"
            >
              {q.title}
            </text>
          );
        })}

        {showGrid && xTicks.map((tx) => (
          <line
            key={`gx-${tx}`}
            x1={X(tx)}
            y1={plotTop}
            x2={X(tx)}
            y2={plotBottom}
            stroke="#e2e8f0"
            strokeWidth={Math.abs(tx) < 1e-9 ? 0 : 1}
          />
        ))}

        {showGrid && yTicks.map((ty) => (
          <line
            key={`gy-${ty}`}
            x1={plotLeft}
            y1={Y(ty)}
            x2={plotRight}
            y2={Y(ty)}
            stroke="#e2e8f0"
            strokeWidth={Math.abs(ty) < 1e-9 ? 0 : 1}
          />
        ))}

        {hasYAxis && (
          <line
            x1={axisX}
            y1={plotTop}
            x2={axisX}
            y2={plotBottom}
            stroke="#475569"
            strokeWidth="1.6"
          />
        )}

        {hasXAxis && (
          <line
            x1={plotLeft}
            y1={axisY}
            x2={plotRight}
            y2={axisY}
            stroke="#475569"
            strokeWidth="1.6"
          />
        )}

        {(polygons || []).map((poly, idx) => {
          const pts = Array.isArray(poly) ? poly : poly?.points;
          if (!pts || pts.length < 2) return null;
          const attr = pts.map((p) => `${X(p.x)},${Y(p.y)}`).join(' ');
          return (
            <polygon
              key={`poly-${idx}`}
              points={attr}
              fill={poly.fill ?? '#ccfbf1'}
              fillOpacity={poly.fillOpacity ?? 0.35}
              stroke={poly.stroke ?? '#0f766e'}
              strokeWidth={poly.strokeWidth ?? 2}
              strokeDasharray={poly.dashed ? '5 4' : poly.dashArray}
              strokeLinejoin="round"
            />
          );
        })}

        {(circles || []).map((circle, idx) => {
          if (!circle || !Number.isFinite(circle.cx) || !Number.isFinite(circle.cy) || !Number.isFinite(circle.r)) {
            return null;
          }
          return (
            <circle
              key={`circ-${idx}`}
              cx={X(circle.cx)}
              cy={Y(circle.cy)}
              r={Math.max(0, circle.r * unitPx)}
              fill={circle.fill ?? 'none'}
              fillOpacity={circle.fillOpacity ?? 0.12}
              stroke={circle.stroke ?? '#0f766e'}
              strokeWidth={circle.strokeWidth ?? 2}
              strokeDasharray={circle.dashed ? '5 4' : circle.dashArray}
            />
          );
        })}

        {(segments || []).map((seg, idx) => {
          const pair = resolveSegmentEndpoints(seg);
          if (!pair) return null;
          const [p1, p2] = pair;
          return (
            <line
              key={`seg-${idx}`}
              x1={X(p1.x)}
              y1={Y(p1.y)}
              x2={X(p2.x)}
              y2={Y(p2.y)}
              stroke={seg.stroke ?? seg.color ?? '#0f766e'}
              strokeWidth={seg.strokeWidth ?? 2.2}
              strokeDasharray={seg.dashed ? '5 4' : seg.dashArray}
              strokeLinecap="round"
            />
          );
        })}
      </g>

      {xTicks.map((tx) => {
        if (Math.abs(tx) < 1e-9 && hasYAxis && hasXAxis) return null;
        const sx = X(tx);
        if (sx < plotLeft + 6 || sx > plotRight - 6) return null;
        return (
          <text
            key={`xt-${tx}`}
            x={sx}
            y={xLabelY}
            textAnchor="middle"
            className="fill-slate-500 text-[9px] font-semibold"
          >
            {formatTick(tx)}
          </text>
        );
      })}

      {yTicks.map((ty) => {
        if (Math.abs(ty) < 1e-9 && hasYAxis && hasXAxis) return null;
        const sy = Y(ty);
        if (sy < plotTop + 6 || sy > plotBottom - 6) return null;
        return (
          <text
            key={`yt-${ty}`}
            x={yLabelX}
            y={sy + 3}
            textAnchor="end"
            className="fill-slate-500 text-[9px] font-semibold"
          >
            {formatTick(ty)}
          </text>
        );
      })}

      {hasXAxis && hasYAxis && (
        <text
          x={axisX > plotLeft + 14 ? axisX - 5 : axisX + 5}
          y={axisY < plotBottom - 14 ? axisY + 12 : axisY - 5}
          textAnchor={axisX > plotLeft + 14 ? 'end' : 'start'}
          className="fill-slate-600 text-[9px] font-bold"
        >
          O
        </text>
      )}

      {hasXAxis && (
        <text
          x={plotRight - 6}
          y={axisY > plotTop + 14 ? axisY - 6 : axisY + 12}
          textAnchor="end"
          className="fill-slate-700 text-[10px] font-extrabold italic"
        >
          x
        </text>
      )}

      {hasYAxis && (
        <text
          x={axisX < plotRight - 14 ? axisX + 7 : axisX - 7}
          y={plotTop + 11}
          textAnchor={axisX < plotRight - 14 ? 'start' : 'end'}
          className="fill-slate-700 text-[10px] font-extrabold italic"
        >
          y
        </text>
      )}

      {typeof children === 'function'
        ? children({ X, Y, unitPx, frame, axisX, axisY, clipId })
        : children}

      {(segments || []).map((seg, idx) => {
        if (!seg?.label) return null;
        const pair = resolveSegmentEndpoints(seg);
        if (!pair) return null;
        const [p1, p2] = pair;
        const mx = X((p1.x + p2.x) / 2);
        const my = Y((p1.y + p2.y) / 2);
        if (mx < plotLeft || mx > plotRight || my < plotTop || my > plotBottom) return null;
        return (
          <text
            key={`segl-${idx}`}
            x={mx + (seg.labelDx ?? 0)}
            y={my + (seg.labelDy ?? -7)}
            textAnchor="middle"
            fill={seg.stroke ?? seg.color ?? '#0f766e'}
            className="text-[10px] font-bold"
          >
            {seg.label}
          </text>
        );
      })}

      {(points || []).map((pt, idx) => {
        if (!pt || !Number.isFinite(pt.x) || !Number.isFinite(pt.y)) return null;
        if (pt.x < xMin - 1e-6 || pt.x > xMax + 1e-6 || pt.y < yMin - 1e-6 || pt.y > yMax + 1e-6) {
          return null;
        }
        const sx = X(pt.x);
        const sy = Y(pt.y);
        const color = pt.color ?? pt.fill ?? '#0f766e';
        const dx = pt.dx ?? 7;
        const dy = pt.dy ?? -7;
        const anchor = pt.anchor ?? (dx < 0 ? 'end' : dx > 0 ? 'start' : 'middle');
        return (
          <g key={`pt-${idx}`}>
            <circle
              cx={sx}
              cy={sy}
              r={pt.r ?? 4.2}
              fill={color}
              stroke="#ffffff"
              strokeWidth="1.5"
            />
            {pt.label && (
              <text
                x={sx + dx}
                y={sy + dy}
                textAnchor={anchor}
                className="fill-slate-900 text-[10px] font-extrabold"
              >
                {pt.label}
              </text>
            )}
          </g>
        );
      })}
    </g>
  );
}
