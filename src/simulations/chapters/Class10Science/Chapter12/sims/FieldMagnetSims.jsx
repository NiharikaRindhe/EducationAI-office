import { fmt, relativeWireField } from '../ch12Math';
import { BarMagnet, Compass, CurrentFace, RingSense, Stage, Wire } from './magKit';

function MagnetLoops({ x, y, arrows = true }) {
  const bulges = [34, 58, 84];
  return (
    <g>
      {bulges.map((bulge) => (
        <g key={bulge}>
          <path d={`M ${x - 72} ${y} C ${x - 110} ${y - bulge}, ${x + 110} ${y - bulge}, ${x + 72} ${y}`} fill="none" stroke="#64748b" strokeWidth="1.6" markerEnd={arrows ? 'url(#ch12-arrow)' : undefined} />
          <path d={`M ${x - 72} ${y} C ${x - 110} ${y + bulge}, ${x + 110} ${y + bulge}, ${x + 72} ${y}`} fill="none" stroke="#64748b" strokeWidth="1.6" markerEnd={arrows ? 'url(#ch12-arrow)' : undefined} />
        </g>
      ))}
      {arrows && <line x1={x + 48} y1={y + 32} x2={x - 48} y2={y + 32} stroke="#0f766e" strokeWidth="2.2" markerEnd="url(#ch12-arrow)" />}
      {arrows && <text x={x} y={y - 96} textAnchor="middle" className="fill-teal-800 text-[10px] font-bold">outside N to S</text>}
      {arrows && <text x={x} y={y + 52} textAnchor="middle" className="fill-teal-800 text-[10px] font-bold">inside S to N</text>}
    </g>
  );
}

function Cell({ x, y }) {
  return (
    <g>
      <line x1={x} y1={y - 14} x2={x} y2={y + 14} stroke="#0f172a" strokeWidth="3" />
      <line x1={x + 12} y1={y - 8} x2={x + 12} y2={y + 8} stroke="#0f172a" strokeWidth="3" />
      <text x={x - 14} y={y + 4} textAnchor="end" className="fill-slate-800 text-[12px] font-bold">+</text>
    </g>
  );
}

export function Sim01Oersted({ preset = 'open' }) {
  const live = preset === 'closed';
  return (
    <Stage title={live ? 'Current north to south: needle under the wire turns east' : 'Switch open: needle stays north'}>
      <text x="300" y="52" textAnchor="middle" className="fill-slate-500 text-[10px] font-bold">North</text>
      <text x="300" y="318" textAnchor="middle" className="fill-slate-500 text-[10px] font-bold">South</text>
      <Wire x1="70" y1="64" x2="108" y2="64" live={live} />
      <Cell x={108} y={64} />
      <Wire x1="120" y1="64" x2="300" y2="64" live={live} />
      <Wire x1="70" y1="64" x2="70" y2="280" live={live} />
      <Wire x1="70" y1="280" x2="300" y2="280" live={live} />
      <rect x="160" y="268" width="40" height="24" rx="4" fill="#ffffff" stroke="#0f172a" />
      <text x="180" y="284" textAnchor="middle" className="fill-slate-800 text-[9px] font-bold">{live ? 'on' : 'off'}</text>
      <line x1="300" y1="148" x2="300" y2="212" stroke="#99f6e4" strokeWidth="2" strokeDasharray="3 3" />
      <Compass x={300} y={180} deg={live ? 90 : 0} />
      <Wire x1="300" y1="64" x2="300" y2="148" live={live} />
      <Wire x1="300" y1="212" x2="300" y2="280" live={live} />
      <text x="430" y="160" className="fill-slate-600 text-[11px] font-bold">East</text>
      <text x="430" y="184" className="fill-teal-800 text-[11px] font-bold">{live ? 'needle east' : 'needle north'}</text>
      <text x="430" y="206" className="fill-slate-500 text-[10px] font-bold">compass under the wire</text>
    </Stage>
  );
}

export function Sim02Poles({ preset = 'unlike' }) {
  if (preset === 'earth') {
    return (
      <Stage title="No nearby magnet: needle points north">
        <Compass x={320} y={180} deg={0} r={40} />
      </Stage>
    );
  }
  const like = preset === 'like';
  const around = preset === 'around';
  return (
    <Stage title={like ? 'Like poles repel' : around ? 'North-seeking end follows the field' : 'Unlike poles attract'}>
      <BarMagnet x={around ? 250 : 200} y={180} north={like ? 'right' : 'left'} />
      {!around && <BarMagnet x={440} y={180} north="left" />}
      {like && (
        <g stroke="#b45309" strokeWidth="2.4" fill="none">
          <line x1="292" y1="164" x2="250" y2="164" markerEnd="url(#ch12-arrow)" />
          <line x1="348" y1="164" x2="390" y2="164" markerEnd="url(#ch12-arrow)" />
        </g>
      )}
      {!like && !around && <line x1="300" y1="180" x2="340" y2="180" stroke="#0f766e" strokeWidth="2.4" markerEnd="url(#ch12-arrow)" />}
      {around && <Compass x={430} y={110} deg={120} r={22} />}
      {around && <Compass x={430} y={250} deg={-50} r={22} />}
    </Stage>
  );
}

export function Sim03Filings({ preset = 'pattern' }) {
  return (
    <Stage title={preset === 'compass' ? 'Compass shows the arrow sense' : 'Filings align. They do not show arrow direction.'}>
      <MagnetLoops x={300} y={180} arrows={preset === 'compass'} />
      <BarMagnet x={300} y={180} />
      {preset === 'compass' && <Compass x={300} y={100} deg={90} r={18} />}
    </Stage>
  );
}

export function Sim04Trace() {
  return (
    <Stage title="Outside the magnet the traced line runs N to S">
      <BarMagnet x={250} y={190} />
      <path d="M 180 175 C 150 80, 420 80, 330 175" fill="none" stroke="#0f766e" strokeWidth="2.4" markerEnd="url(#ch12-arrow)" />
      <Compass x={168} y={130} deg={-30} r={16} />
      <Compass x={250} y={88} deg={90} r={16} />
      <Compass x={340} y={130} deg={150} r={16} />
      <text x="160" y="108" className="fill-slate-600 text-[10px] font-bold">1</text>
      <text x="250" y="64" textAnchor="middle" className="fill-slate-600 text-[10px] font-bold">2</text>
      <text x="360" y="112" className="fill-slate-600 text-[10px] font-bold">3</text>
    </Stage>
  );
}

export function Sim05Properties({ preset = 'closed' }) {
  if (preset === 'uniform') {
    return (
      <Stage title="Equal spacing: a uniform field">
        {[0, 1, 2, 3, 4].map((row) => (
          <line key={row} x1="80" y1={80 + row * 48} x2="540" y2={80 + row * 48} stroke="#0f766e" strokeWidth="2" markerEnd="url(#ch12-arrow)" />
        ))}
      </Stage>
    );
  }
  if (preset === 'crossing') {
    return (
      <Stage title="Crossing lines are not a real field">
        <path d="M 80 90 C 200 90, 200 270, 320 270" fill="none" stroke="#e11d48" strokeWidth="2.4" />
        <path d="M 80 270 C 200 270, 200 90, 320 90" fill="none" stroke="#e11d48" strokeWidth="2.4" />
        <circle cx="200" cy="180" r="16" fill="#fff1f2" stroke="#e11d48" strokeWidth="2" />
        <text x="420" y="180" className="fill-slate-700 text-[12px] font-bold">One direction at a point</text>
      </Stage>
    );
  }
  return (
    <Stage title="Closed loops: N to S outside, S to N inside">
      <MagnetLoops x={320} y={180} arrows />
      <BarMagnet x={320} y={180} />
    </Stage>
  );
}

export function Sim06Reverse({ preset = 'south' }) {
  const live = preset !== 'open';
  const east = preset !== 'north';
  return (
    <Stage title={preset === 'open' ? 'No current: needle north' : east ? 'Current north to south: needle east' : 'Reversed current: needle west'}>
      <text x="320" y="58" textAnchor="middle" className="fill-slate-500 text-[10px] font-bold">North</text>
      <text x="320" y="312" textAnchor="middle" className="fill-slate-500 text-[10px] font-bold">South</text>
      <line x1="320" y1="148" x2="320" y2="212" stroke="#99f6e4" strokeWidth="2" strokeDasharray="3 3" />
      <Compass x={320} y={180} deg={live ? (east ? 90 : -90) : 0} />
      <Wire x1="320" y1={east ? 70 : 148} x2="320" y2={east ? 148 : 70} live={live} />
      <Wire x1="320" y1={east ? 212 : 290} x2="320" y2={east ? 290 : 212} live={live} />
      <text x="460" y="176" className="fill-slate-600 text-[11px] font-bold">East</text>
      <text x="180" y="176" textAnchor="end" className="fill-slate-600 text-[11px] font-bold">West</text>
      <text x="460" y="210" className="fill-teal-800 text-[11px] font-bold">{live ? (east ? 'points east' : 'points west') : 'points north'}</text>
    </Stage>
  );
}

export function Sim07StraightFilings({ preset = 'out' }) {
  const out = preset !== 'in';
  const rings = [40, 68, 96];
  return (
    <Stage title={out ? 'Current out of the page: anticlockwise' : 'Current reversed: clockwise'}>
      <rect x="150" y="70" width="280" height="230" rx="8" fill="#f8fafc" stroke="#cbd5e1" />
      {rings.map((radius) => (
        <circle key={radius} cx="290" cy="180" r={radius} fill="none" stroke="#64748b" strokeWidth="1.5" />
      ))}
      <CurrentFace x={290} y={180} out={out} />
      <RingSense cx={290} cy={180} r={68} anticlockwise={out} />
      <Compass x={470} y={180} deg={out ? 0 : 180} r={22} />
      <text x="470" y="230" textAnchor="middle" className="fill-teal-800 text-[10px] font-bold">{out ? 'P points north' : 'P points south'}</text>
    </Stage>
  );
}

export function Sim08Strength({ preset = 'i2' }) {
  const table = {
    i1: { current: 1, distance: 1 },
    i2: { current: 2, distance: 1 },
    i3: { current: 3, distance: 1 },
    r1: { current: 2, distance: 1 },
    r2: { current: 2, distance: 2 },
    r4: { current: 2, distance: 4 },
  }[preset] || { current: 2, distance: 1 };
  const field = relativeWireField(table.current, table.distance);
  const points = preset.startsWith('r')
    ? [[1, relativeWireField(2, 1)], [2, relativeWireField(2, 2)], [4, relativeWireField(2, 4)]]
    : [[1, 1], [2, 2], [3, 3]];
  return (
    <Stage title="Ideal long wire: relative field follows I / r">
      <CurrentFace x={120} y={180} out />
      <circle cx="120" cy="180" r={28 + table.distance * 16} fill="none" stroke="#0f766e" strokeWidth="1.6" />
      <circle cx={120 + 28 + table.distance * 16} cy="180" r="5" fill="#0f766e" />
      {points.map((point, index) => {
        const selected = point[0] === (preset.startsWith('r') ? table.distance : table.current);
        return (
          <g key={point[0]}>
            <rect x={330 + index * 80} y={220 - point[1] * 40} width="36" height={point[1] * 40} fill={selected ? '#99f6e4' : '#e2e8f0'} stroke="#0f766e" />
            <text x={348 + index * 80} y="238" textAnchor="middle" className="fill-slate-800 text-[10px] font-bold">{fmt(point[1], 2)}</text>
            <text x={348 + index * 80} y="254" textAnchor="middle" className="fill-slate-500 text-[9px] font-bold">{preset.startsWith('r') ? `${point[0]} cm` : `${point[0]} A`}</text>
          </g>
        );
      })}
      <text x="450" y="90" textAnchor="middle" className="fill-slate-700 text-[11px] font-bold">{`now ${fmt(field, 2)}`}</text>
    </Stage>
  );
}
