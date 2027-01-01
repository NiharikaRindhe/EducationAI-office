import { Caption, Stage } from './mathKit';

export function Sim07Balance({ preset = 'two' }) {
  const three = preset === 'three';
  const missing = preset === 'missing';
  const left = three ? 6 * 360 : missing ? 4 * 60 : 6 * 36;
  const right = three ? 6 * 72 * 120 : missing ? 12 * 20 : 12 * 18;
  const even = left === right;
  const leftLabel = three ? '6 × 360' : missing ? '4 × 60' : '6 × 36';
  const rightLabel = three ? '6 × 72 × 120' : missing ? '12 × 20' : '12 × 18';
  const leftTop = even ? 108 : 72;
  const rightTop = even ? 108 : 156;
  return (
    <Stage title={three ? 'For three numbers the products do not match' : missing ? '4 × 60 = 12 × 20, so b = 20' : 'For two numbers the products match'}>
      <line x1="150" y1={leftTop + 64} x2="320" y2="248" stroke="#0f172a" strokeWidth="4" />
      <line x1="490" y1={rightTop + 64} x2="320" y2="248" stroke="#0f172a" strokeWidth="4" />
      <polygon points="320,248 300,286 340,286" fill="#0f172a" />
      <rect x="70" y={leftTop} width="160" height="64" rx="8" fill="#ccfbf1" stroke="#0f766e" />
      <rect x="410" y={rightTop} width="160" height="64" rx="8" fill={even ? '#ccfbf1' : '#fee2e2'} stroke={even ? '#0f766e' : '#e11d48'} />
      <Caption x={150} y={leftTop + 26}>{leftLabel}</Caption>
      <Caption x={150} y={leftTop + 46}>{String(left)}</Caption>
      <Caption x={490} y={rightTop + 26}>{rightLabel}</Caption>
      <Caption x={490} y={rightTop + 46}>{String(right)}</Caption>
    </Stage>
  );
}

export function Sim08Track({ preset = 'start' }) {
  const minute = preset === 'a' ? 12 : preset === 'b' ? 18 : preset === 'both' ? 36 : 0;
  const place = (period) => {
    const turn = (minute % period) / period;
    const angle = turn * Math.PI * 2;
    return [320 + Math.sin(angle) * 100, 180 - Math.cos(angle) * 100];
  };
  const [ax, ay] = place(12);
  const [bx, by] = place(18);
  const together = Math.hypot(ax - bx, ay - by) < 12;
  const aPos = together ? [ax - 18, ay] : [ax, ay];
  const bPos = together ? [bx + 18, by] : [bx, by];
  const laps = (period) => {
    const count = minute / period;
    return Number.isInteger(count) ? String(count) : count.toFixed(1);
  };
  return (
    <Stage title={minute === 36 ? 'First shared return to the start: 36 min' : minute === 0 ? 'Both leave the start together' : `Only one runner is back at ${minute} min`}>
      <circle cx="320" cy="180" r="100" fill="none" stroke="#cbd5e1" strokeWidth="8" />
      <circle cx="320" cy="80" r="5" fill="#0f172a" />
      <Caption x={320} y={58}>Start</Caption>
      <circle cx={aPos[0]} cy={aPos[1]} r="14" fill="#0f766e" />
      <text x={aPos[0]} y={aPos[1] + 4} textAnchor="middle" className="fill-white text-[11px] font-bold">A</text>
      <circle cx={bPos[0]} cy={bPos[1]} r="14" fill="#b45309" />
      <text x={bPos[0]} y={bPos[1] + 4} textAnchor="middle" className="fill-white text-[11px] font-bold">B</text>
      <Caption x={140} y={310}>A · 12 min · {laps(12)} laps</Caption>
      <Caption x={500} y={310}>B · 18 min · {laps(18)} laps</Caption>
    </Stage>
  );
}
