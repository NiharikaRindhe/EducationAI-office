import { BarMagnet, Compass, CurrentFace, RingSense, Stage, Wire } from './magKit';

function CurlArrows({ cx, cy, anticlockwise = true }) {
  const sweep = anticlockwise ? 0 : 1;
  return (
    <path
      d={`M ${cx + 28} ${cy} A 28 28 0 1 ${sweep} ${cx + 26} ${cy + 8}`}
      fill="none"
      stroke="#0f766e"
      strokeWidth="2.4"
      markerEnd="url(#ch12-arrow)"
    />
  );
}

export function Sim09Thumb({ preset = 'out' }) {
  if (preset === 'line') {
    return (
      <Stage title="East-to-west current: above is north, below is south">
        <text x="80" y="150" className="fill-slate-500 text-[11px] font-bold">West</text>
        <text x="520" y="150" className="fill-slate-500 text-[11px] font-bold">East</text>
        <Wire x1="500" y1="170" x2="120" y2="170" live />
        <Compass x={320} y={100} deg={0} r={18} />
        <Compass x={320} y={250} deg={180} r={18} />
        <text x="360" y="96" className="fill-teal-800 text-[11px] font-bold">above: north</text>
        <text x="360" y="254" className="fill-teal-800 text-[11px] font-bold">below: south</text>
      </Stage>
    );
  }
  const out = preset !== 'in';
  return (
    <Stage title={out ? 'Current out of the page: anticlockwise' : 'Current into the page: clockwise'}>
      <CurrentFace x={280} y={180} out={out} />
      {[48, 78, 108].map((radius) => (
        <circle key={radius} cx="280" cy="180" r={radius} fill="none" stroke="#64748b" strokeWidth="1.5" />
      ))}
      <RingSense cx={280} cy={180} r={78} anticlockwise={out} />
      <CurlArrows cx={120} cy={160} anticlockwise={out} />
      <text x="120" y="230" textAnchor="middle" className="fill-slate-700 text-[10px] font-bold">Thumb = current</text>
      <text x="120" y="248" textAnchor="middle" className="fill-teal-800 text-[10px] font-bold">Fingers = field</text>
    </Stage>
  );
}

export function Sim10Loop({ preset = 'clock' }) {
  const turns = preset === 't2' ? 2 : preset === 't4' ? 4 : 1;
  const clockwise = preset !== 'anti';
  const into = clockwise;
  return (
    <Stage title={turns > 1 ? `Centre field scales as ${turns} coincident turns` : clockwise ? 'Clockwise from above: field into the page inside' : 'Anticlockwise: field out of the page inside'}>
      <ellipse cx="230" cy="180" rx="90" ry="46" fill="none" stroke="#0f172a" strokeWidth={2 + turns} />
      <polygon points={clockwise ? '308,168 332,168 320,190' : '308,192 332,192 320,170'} fill="#0f766e" />
      <CurrentFace x={230} y={180} out={!into} />
      <text x="230" y="270" textAnchor="middle" className="fill-slate-700 text-[11px] font-bold">{into ? 'Inside the loop: into the page' : 'Inside the loop: out of the page'}</text>
      {[1, 2, 4].map((count, index) => (
        <g key={count}>
          <rect x={420} y={100 + index * 48} width={count * 28} height="16" fill={count === turns ? '#99f6e4' : '#e2e8f0'} stroke="#0f766e" />
          <text x="400" y={112 + index * 48} textAnchor="end" className="fill-slate-700 text-[11px] font-bold">{count}</text>
        </g>
      ))}
    </Stage>
  );
}

export function Sim11CoilFilings({ preset = 'forward' }) {
  const forward = preset !== 'reverse';
  return (
    <Stage title="Filings keep the same shape. Arrows reverse with current.">
      <rect x="160" y="80" width="280" height="180" rx="8" fill="#f8fafc" stroke="#cbd5e1" />
      <ellipse cx="300" cy="170" rx="70" ry="34" fill="none" stroke="#0f172a" strokeWidth="3" />
      <path d="M 250 170 C 230 110, 370 110, 350 170" fill="none" stroke="#64748b" strokeWidth="1.4" />
      <path d="M 240 170 C 210 90, 390 90, 360 170" fill="none" stroke="#64748b" strokeWidth="1.4" />
      <line x1="300" y1={forward ? 150 : 130} x2="300" y2={forward ? 120 : 150} stroke="#0f766e" strokeWidth="2" markerEnd="url(#ch12-arrow)" />
    </Stage>
  );
}

export function Sim12Solenoid({ preset = 'on' }) {
  const off = preset === 'off';
  const reversed = preset === 'reversed';
  const compare = preset === 'compare';
  const northRight = !reversed;
  return (
    <Stage title={off ? 'Current off: the air-core field disappears' : northRight ? 'Anticlockwise end is north' : 'Reversed current swaps the poles'}>
      {Array.from({ length: 8 }, (_, index) => (
        <ellipse key={index} cx={160 + index * 28} cy="170" rx="12" ry="36" fill="none" stroke="#0f172a" strokeWidth="2" />
      ))}
      {!off && (
        <line x1={northRight ? 170 : 340} y1="170" x2={northRight ? 340 : 170} y2="170" stroke="#0f766e" strokeWidth="2.4" markerEnd="url(#ch12-arrow)" />
      )}
      {!off && <text x={northRight ? 400 : 100} y="168" className="fill-rose-700 text-[14px] font-bold">N</text>}
      {!off && <text x={northRight ? 100 : 400} y="168" className="fill-slate-700 text-[14px] font-bold">S</text>}
      {!off && <RingSense cx={northRight ? 470 : 70} cy={120} r={24} anticlockwise />}
      {!off && <text x={northRight ? 470 : 70} y={168} textAnchor="middle" className="fill-teal-800 text-[9px] font-bold">anticlockwise</text>}
      {compare && <BarMagnet x={320} y={280} w={180} />}
    </Stage>
  );
}

export function Sim13Electromagnet({ preset = 'core' }) {
  const on = preset !== 'off';
  const core = preset !== 'air';
  return (
    <Stage title={core && on ? 'Soft iron core picks up the pieces' : on ? 'Air core: weaker field' : 'Current off: pieces fall'}>
      <rect x="250" y="150" width="140" height="28" rx="4" fill={core ? '#94a3b8' : 'none'} stroke="#0f172a" />
      {Array.from({ length: 6 }, (_, index) => (
        <ellipse key={index} cx={268 + index * 22} cy="164" rx="8" ry="22" fill="none" stroke="#0f766e" strokeWidth="2" />
      ))}
      <Wire x1="120" y1="120" x2="250" y2="120" live={on} />
      <Wire x1="390" y1="210" x2="500" y2="210" live={on} />
      {(core && on ? [0, 1, 2] : []).map((index) => (
        <rect key={index} x={280 + index * 28} y="188" width="16" height="10" rx="2" fill="#cbd5e1" stroke="#0f172a" />
      ))}
      {!(core && on) && [0, 1, 2].map((index) => (
        <rect key={index} x={280 + index * 28} y="250" width="16" height="10" rx="2" fill="#cbd5e1" stroke="#0f172a" />
      ))}
      <text x="320" y="300" textAnchor="middle" className="fill-slate-600 text-[10px] font-bold">Soft iron. The figure caption says steel.</text>
    </Stage>
  );
}
