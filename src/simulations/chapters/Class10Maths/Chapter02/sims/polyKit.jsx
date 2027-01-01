import { Caption, Stage } from '../../Chapter01/sims/mathKit';

export { Caption, Stage };

export function Chip({ x, y, w = 78, h = 34, label, hot = false, tone = 'slate', fade = 1 }) {
  const fill = tone === 'rose' ? '#ffe4e6' : tone === 'amber' ? '#fef3c7' : hot ? '#ccfbf1' : '#f8fafc';
  const stroke = tone === 'rose' ? '#e11d48' : tone === 'amber' ? '#b45309' : hot ? '#0f766e' : '#334155';
  return (
    <g transform={`translate(${x}, ${y})`} opacity={fade}>
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx="8" fill={fill} stroke={stroke} strokeWidth="2" />
      <text y="4" textAnchor="middle" className="fill-slate-900 text-[12px] font-bold">{label}</text>
    </g>
  );
}

export function Plot({ xMin, xMax, yMin, yMax, fn, markXs = [], draw = 1, top = 48, bottom = 286, children }) {
  const frame = { left: 58, right: 598, top, bottom };
  const X = (x) => frame.left + ((x - xMin) / (xMax - xMin)) * (frame.right - frame.left);
  const Y = (y) => frame.top + ((yMax - y) / (yMax - yMin)) * (frame.bottom - frame.top);
  const xs = [];
  for (let i = 0; i <= 80; i += 1) xs.push(xMin + ((xMax - xMin) * i) / 80);
  markXs.forEach((x) => {
    if (x >= xMin && x <= xMax) xs.push(x);
  });
  if (0 >= xMin && 0 <= xMax) xs.push(0);
  xs.sort((a, b) => a - b);
  const points = xs.map((x) => `${X(x).toFixed(1)},${Y(fn(x)).toFixed(1)}`).join(' ');
  const xTicks = [];
  const yTicks = [];
  const xStep = xMax - xMin > 12 ? 2 : 1;
  const yStep = yMax - yMin > 14 ? 2 : 1;
  for (let x = Math.ceil(xMin / xStep) * xStep; x <= xMax; x += xStep) if (x !== 0) xTicks.push(x);
  for (let y = Math.ceil(yMin / yStep) * yStep; y <= yMax; y += yStep) if (y !== 0) yTicks.push(y);
  const axisX = 0 >= xMin && 0 <= xMax ? X(0) : null;
  const axisY = 0 >= yMin && 0 <= yMax ? Y(0) : null;

  return (
    <g>
      <clipPath id="poly-plot-clip">
        <rect x={frame.left} y={frame.top} width={frame.right - frame.left} height={frame.bottom - frame.top} />
      </clipPath>
      <rect x={frame.left} y={frame.top} width={frame.right - frame.left} height={frame.bottom - frame.top} fill="#f8fafc" stroke="#e2e8f0" />
      {axisY !== null && <line x1={frame.left} y1={axisY} x2={frame.right} y2={axisY} stroke="#0f172a" strokeWidth="1.5" />}
      {axisX !== null && <line x1={axisX} y1={frame.top} x2={axisX} y2={frame.bottom} stroke="#94a3b8" strokeWidth="1.25" />}
      {xTicks.map((tick) => (
        <g key={`x${tick}`}>
          <line x1={X(tick)} y1={axisY === null ? frame.bottom : axisY - 3} x2={X(tick)} y2={axisY === null ? frame.bottom : axisY + 3} stroke="#64748b" />
          <text x={X(tick)} y={(axisY ?? frame.bottom) + 14} textAnchor="middle" className="fill-slate-500 text-[9px]">{tick}</text>
        </g>
      ))}
      {yTicks.map((tick) => (
        <text key={`y${tick}`} x={(axisX ?? frame.left) - 8} y={Y(tick) + 3} textAnchor="end" className="fill-slate-400 text-[9px]">{tick}</text>
      ))}
      <polyline points={points} fill="none" stroke="#0f766e" strokeWidth="2.5" clipPath="url(#poly-plot-clip)" pathLength="1" strokeDasharray="1" strokeDashoffset={1 - draw} />
      {typeof children === 'function' ? children({ X, Y, frame, axisX, axisY }) : children}
    </g>
  );
}
