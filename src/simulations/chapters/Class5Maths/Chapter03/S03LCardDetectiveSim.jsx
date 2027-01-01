import { useMemo, useState } from 'react';
import { LabShell, Scene } from '../../Class6Maths/Chapter01/sims/MathUI';
import { KIND_STYLE, PENTAGON_BASE, classifyInteriorDeg } from './ch03Configs';
import { ActionBtn, Chip, HintCard, LCard, TabRow } from './Ch03Art';

const TABS = [
  { id: 'house', label: 'House' },
  { id: 'roof', label: 'Pentagon Roof' },
  { id: 'gym', label: 'Gymnast' },
];

const HOUSE = [
  { x: 180, y: 255 },
  { x: 360, y: 255 },
  { x: 360, y: 175 },
  { x: 270, y: 36 },
  { x: 180, y: 175 },
];

const HOUSE_MARKS = [
  { id: 'A', i: 0, name: 'left floor' },
  { id: 'B', i: 1, name: 'right floor' },
  { id: 'C', i: 2, name: 'right eave' },
  { id: 'D', i: 3, name: 'roof peak' },
  { id: 'E', i: 4, name: 'left eave' },
];

const POSES = [
  { id: 'acute', label: 'Narrow stance', deg: 42 },
  { id: 'right', label: 'Square stance', deg: 90 },
  { id: 'obtuse', label: 'Wide stance', deg: 128 },
  { id: 'straight', label: 'Split stance', deg: 180 },
];

function interiorDeg(prev, curr, next) {
  const v1x = prev.x - curr.x;
  const v1y = prev.y - curr.y;
  const v2x = next.x - curr.x;
  const v2y = next.y - curr.y;
  const cross = v1x * v2y - v1y * v2x;
  const dot = v1x * v2x + v1y * v2y;
  return Math.abs((Math.atan2(cross, dot) * 180) / Math.PI);
}

function HouseScene() {
  const [mark, setMark] = useState('A');
  const [snapped, setSnapped] = useState(false);
  const [outsideTrap, setOutsideTrap] = useState(false);
  const item = HOUSE_MARKS.find((m) => m.id === mark) || HOUSE_MARKS[0];
  const curr = HOUSE[item.i];
  const prev = HOUSE[(item.i + HOUSE.length - 1) % HOUSE.length];
  const next = HOUSE[(item.i + 1) % HOUSE.length];
  const deg = interiorDeg(
    { x: prev.x, y: -prev.y },
    { x: curr.x, y: -curr.y },
    { x: next.x, y: -next.y },
  );
  const kind = classifyInteriorDeg(deg);
  const style = KIND_STYLE[kind.key];

  return (
    <div className="flex flex-col gap-3">
      <Scene>
        <svg viewBox="0 0 640 320" className="h-auto w-full" role="img" aria-label="House corners with an L-card">
          <rect width="640" height="320" fill="#e0f2fe" />
          <rect x="0" y="250" width="640" height="70" fill="#86efac" />
          <polygon points={HOUSE.map((p) => `${p.x},${p.y}`).join(' ')} fill="#fef3c7" stroke="#b45309" strokeWidth="4" />
          <rect x="246" y="191" width="48" height="64" fill="#fdba74" stroke="#9a3412" strokeWidth="2" />
          {HOUSE_MARKS.map((m) => {
            const p = HOUSE[m.i];
            const active = m.id === mark;
            return (
              <g key={m.id} className="cursor-pointer" onClick={() => { setMark(m.id); setSnapped(false); setOutsideTrap(false); }}>
                <circle cx={p.x} cy={p.y} r={active ? 14 : 11} fill={active ? '#0f766e' : '#fff'} stroke="#0f766e" strokeWidth="2" />
                <text x={p.x} y={p.y + 4} textAnchor="middle" fontSize="11" fontWeight="900" fill={active ? '#fff' : '#0f766e'}>{m.id}</text>
              </g>
            );
          })}
          {snapped ? <LCard x={curr.x - 8} y={curr.y - 46} rotate={item.i === 3 ? 40 : item.i === 2 ? -20 : 0} /> : <LCard x={500} y={70} />}
          {outsideTrap ? (
            <path d={`M ${curr.x} ${curr.y} L ${curr.x + 50} ${curr.y - 10} L ${curr.x + 20} ${curr.y - 50} Z`} fill="#94a3b8" opacity="0.45" />
          ) : (
            <path
              d={`M ${curr.x} ${curr.y} L ${prev.x} ${prev.y} L ${next.x} ${next.y} Z`}
              fill={style.fill}
              opacity="0.22"
            />
          )}
          <text x="500" y="200" textAnchor="middle" fontSize="13" fontWeight="800" fill="#0f172a">Corner {item.id}</text>
          <text x="500" y="224" textAnchor="middle" fontSize="12" fontWeight="700" fill={style.text}>{snapped ? kind.label : 'Snap the L-card'}</text>
        </svg>
      </Scene>
      <div className="flex flex-wrap items-center justify-center gap-2">
        {HOUSE_MARKS.map((m) => (
          <ActionBtn key={m.id} tone={mark === m.id ? 'teal' : 'white'} onClick={() => { setMark(m.id); setSnapped(false); }}>
            {m.id}
          </ActionBtn>
        ))}
        <ActionBtn tone="amber" onClick={() => setSnapped(true)}>Snap L-Card</ActionBtn>
      </div>
      {snapped ? (
        <HintCard tone="teal">
          {kind.key === 'right' ? 'The L-card sits flush. This wall corner is a right angle.' : null}
          {kind.key === 'acute' ? 'The roof edges tuck inside the L-card. This peak is acute.' : null}
          {kind.key === 'obtuse' ? 'The eave is wider than the L-card. This corner is obtuse.' : null}
        </HintCard>
      ) : (
        <HintCard>Tap a lettered corner, then snap the cream L-card into the painted inside slice.</HintCard>
      )}
      <button type="button" className="cursor-pointer text-center text-xs font-bold text-rose-700 underline" onClick={() => setOutsideTrap(true)}>
        What if I look at the outside air?
      </button>
      {outsideTrap ? (
        <HintCard tone="rose">The grey outside wedge is a different angle. Check only the glowing painted slice inside the house.</HintCard>
      ) : null}
    </div>
  );
}

function toSvg(pt) {
  return { x: 120 + pt.x * 70, y: 280 - pt.y * 32 };
}

function RoofScene() {
  const [peakY, setPeakY] = useState(6);
  const [corner, setCorner] = useState(3);
  const [snapped, setSnapped] = useState(true);
  const verts = PENTAGON_BASE.map((p, i) => (i === 3 ? { x: 2, y: peakY } : p));
  const kinds = verts.map((curr, i) => {
    const prev = verts[(i + verts.length - 1) % verts.length];
    const next = verts[(i + 1) % verts.length];
    return classifyInteriorDeg(interiorDeg(prev, curr, next));
  });
  const counts = kinds.reduce((acc, k) => {
    acc[k.key] = (acc[k.key] || 0) + 1;
    return acc;
  }, {});
  const svgPts = verts.map(toSvg);
  const curr = svgPts[corner];
  const kind = kinds[corner];
  const style = KIND_STYLE[kind.key];

  return (
    <div className="flex flex-col gap-3">
      <Scene>
        <svg viewBox="0 0 640 330" className="h-auto w-full" role="img" aria-label="Pentagon roof on grid paper">
          <rect width="640" height="330" fill="#f8fafc" />
          {Array.from({ length: 9 }, (_, i) => (
            <line key={`v${i}`} x1={120 + i * 35} y1="40" x2={120 + i * 35} y2="290" stroke="#e2e8f0" />
          ))}
          {Array.from({ length: 8 }, (_, i) => (
            <line key={`h${i}`} x1="120" y1={40 + i * 32} x2="470" y2={40 + i * 32} stroke="#e2e8f0" />
          ))}
          <polygon points={svgPts.map((p) => `${p.x},${p.y}`).join(' ')} fill="#fde68a" stroke="#b45309" strokeWidth="3" />
          {svgPts.map((p, i) => (
            <g key={i} className="cursor-pointer" onClick={() => setCorner(i)}>
              <circle cx={p.x} cy={p.y} r={corner === i ? 12 : 8} fill={KIND_STYLE[kinds[i].key].fill} />
              <text x={p.x} y={p.y - 14} textAnchor="middle" fontSize="11" fontWeight="800" fill="#334155">{kinds[i].short}</text>
            </g>
          ))}
          {snapped ? <LCard x={curr.x - 6} y={curr.y - 48} /> : null}
          <text x="545" y="90" textAnchor="middle" fontSize="12" fontWeight="800" fill="#0f172a">Live count</text>
          <text x="545" y="118" textAnchor="middle" fontSize="12" fontWeight="700" fill="#0f766e">{counts.right || 0} right</text>
          <text x="545" y="140" textAnchor="middle" fontSize="12" fontWeight="700" fill="#5b21b6">{counts.obtuse || 0} obtuse</text>
          <text x="545" y="162" textAnchor="middle" fontSize="12" fontWeight="700" fill="#9a3412">{counts.acute || 0} acute</text>
        </svg>
      </Scene>
      <label className="mx-auto flex w-full max-w-lg items-center gap-3 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-bold text-slate-700">
        Roof height
        <input
          type="range"
          min="3.6"
          max="7.4"
          step="0.1"
          value={peakY}
          onChange={(e) => setPeakY(Number(e.target.value))}
          className="w-full cursor-pointer accent-amber-600"
        />
      </label>
      <div className="flex flex-wrap items-center justify-center gap-2">
        <ActionBtn tone="white" onClick={() => setPeakY(6)}>Book roof (2,6)</ActionBtn>
        <ActionBtn onClick={() => setSnapped(true)}>Snap L-Card</ActionBtn>
      </div>
      <div className="flex flex-wrap items-center justify-center gap-2">
        <Chip>Corner {corner + 1}: {kind.label}</Chip>
        <Chip color={style.text} bg={style.light}>Peak stays above the eaves so sides never cross</Chip>
      </div>
      <HintCard>
        At height 6 the roof is the book pentagon: 2 right angles on the floor, 2 obtuse eaves, and 1 acute peak.
      </HintCard>
    </div>
  );
}

function GymScene() {
  const [poseId, setPoseId] = useState('right');
  const [snapped, setSnapped] = useState(false);
  const pose = POSES.find((p) => p.id === poseId) || POSES[1];
  const kind = classifyInteriorDeg(pose.deg);
  const rad = (pose.deg * Math.PI) / 180;
  const hip = { x: 250, y: 150 };
  const left = { x: hip.x - 90 * Math.sin(rad / 2), y: hip.y + 90 * Math.cos(rad / 2) };
  const right = { x: hip.x + 90 * Math.sin(rad / 2), y: hip.y + 90 * Math.cos(rad / 2) };

  return (
    <div className="flex flex-col gap-3">
      <Scene>
        <svg viewBox="0 0 640 320" className="h-auto w-full" role="img" aria-label="Schematic gymnast leg angle">
          <rect width="640" height="320" fill="#faf5ff" />
          <circle cx={hip.x} cy="78" r="16" fill="#fdba74" stroke="#c2410c" />
          <line x1={hip.x} y1="94" x2={hip.x} y2={hip.y} stroke="#7c3aed" strokeWidth="6" />
          <line x1={hip.x} y1={hip.y} x2={left.x} y2={left.y} stroke="#db2777" strokeWidth="7" strokeLinecap="round" />
          <line x1={hip.x} y1={hip.y} x2={right.x} y2={right.y} stroke="#db2777" strokeWidth="7" strokeLinecap="round" />
          <path d={`M ${hip.x} ${hip.y} L ${left.x} ${left.y} A 90 90 0 0 0 ${right.x} ${right.y} Z`} fill="#c4b5fd" opacity="0.35" />
          {snapped ? <LCard x={hip.x - 4} y={hip.y - 8} rotate={180} /> : <LCard x={500} y={60} />}
          <text x="500" y="180" textAnchor="middle" fontSize="14" fontWeight="800" fill="#5b21b6">{kind.label}</text>
          <text x="500" y="204" textAnchor="middle" fontSize="11" fontWeight="700" fill="#6d28d9">Schematic pose only</text>
        </svg>
      </Scene>
      <div className="flex flex-wrap items-center justify-center gap-2">
        {POSES.map((p) => (
          <ActionBtn key={p.id} tone={poseId === p.id ? 'teal' : 'white'} onClick={() => { setPoseId(p.id); setSnapped(false); }}>
            {p.label}
          </ActionBtn>
        ))}
        <ActionBtn tone="amber" onClick={() => setSnapped(true)}>Snap L-Card</ActionBtn>
      </div>
      <HintCard>These stick figures are angle models, not exercise instructions. Legs, roofs, and doors all use the same L-card test.</HintCard>
    </div>
  );
}

export default function S03LCardDetectiveSim() {
  const [tab, setTab] = useState('house');
  const question = useMemo(() => {
    if (tab === 'roof') return 'Can you find 2 right, 2 obtuse, and 1 acute corner on this five-sided roof?';
    if (tab === 'gym') return 'Do the gymnast’s legs make an acute, right, obtuse, or straight opening?';
    return 'Does this house corner fit the L-card, tuck inside it, or open wider than it?';
  }, [tab]);

  return (
    <LabShell question={question} note="Always test the marked inside corner. A square paper corner is enough to sort acute, right, and obtuse.">
      <TabRow tabs={TABS} value={tab} onChange={setTab} />
      {tab === 'house' ? <HouseScene /> : null}
      {tab === 'roof' ? <RoofScene /> : null}
      {tab === 'gym' ? <GymScene /> : null}
    </LabShell>
  );
}
