import { useMemo, useState } from 'react';
import { Bus, MapPin, RotateCcw, Save, Trash2, Undo2 } from 'lucide-react';
import { LabShell, Pill, Scene } from '../../Class6Maths/Chapter01/sims/MathUI';
import { CoachTip, CompassRose } from './Ch14Art';
import { METRO_EDGES, METRO_LINE_STYLES, METRO_NODES } from './ch14Configs';

const BUS_TASKS = [
  { id: 'bus', label: 'Bus: Parking → S1 → S2' },
  { id: 'east', label: 'East of Jaideep' },
  { id: 'lali', label: 'Lali → Nearest Stop' },
  { id: 'prem', label: 'Prem → S2' },
];

const BUS_STEPS = [
  { x: 76, y: 262, heading: 'N', deg: -90, turn: '—', at: 'Parking' },
  { x: 76, y: 74, heading: 'E', deg: 0, turn: 'Right', at: 'West / Hospital corner' },
  { x: 292, y: 74, heading: 'E', deg: 0, turn: '—', at: 'S1 (Hospital Rd)' },
  { x: 462, y: 74, heading: 'S', deg: 90, turn: 'Right', at: 'Hospital / Park corner' },
  { x: 462, y: 204, heading: 'S', deg: 90, turn: '—', at: 'S2 (Market / Park corner)' },
];

const HOUSES = [
  { id: 'rohan', name: 'Rohan', x: 144, y: 142, color: '#0284c7' },
  { id: 'lali', name: 'Lali', x: 256, y: 142, color: '#d97706' },
  { id: 'jaideep', name: 'Jaideep', x: 412, y: 142, color: '#0f766e' },
  { id: 'prem', name: 'Prem', x: 506, y: 142, color: '#7c3aed' },
  { id: 'raju', name: 'Raju', x: 576, y: 142, color: '#db2777' },
  { id: 'ravi', name: 'Ravi', x: 134, y: 252, color: '#ea580c' },
  { id: 'tinku', name: 'Tinku', x: 294, y: 252, color: '#2563eb' },
  { id: 'golu', name: 'Golu', x: 356, y: 252, color: '#16a34a' },
];

const EAST_TARGETS = new Set(['prem', 'raju']);

const METRO_LABEL_POS = {
  qutb: { dx: 0, dy: 19, anchor: 'middle' },
  saket: { dx: 12, dy: 15, anchor: 'start' },
  hk: { dx: -12, dy: 4, anchor: 'end' },
  ina: { dx: -12, dy: 4, anchor: 'end' },
  cs: { dx: -12, dy: 4, anchor: 'end' },
  rc: { dx: -4, dy: -14, anchor: 'middle' },
  sc: { dx: 6, dy: -14, anchor: 'middle' },
  yb: { dx: 11, dy: -7, anchor: 'start' },
  mv: { dx: 13, dy: 4, anchor: 'start' },
  bg: { dx: 0, dy: 18, anchor: 'middle' },
  km: { dx: 0, dy: 18, anchor: 'middle' },
  mp: { dx: 0, dy: 18, anchor: 'middle' },
};

const NODE_MAP = Object.fromEntries(METRO_NODES.map((n) => [n.id, n]));

function findMetroEdge(a, b) {
  return METRO_EDGES.find((e) => (e.a === a && e.b === b) || (e.a === b && e.b === a)) || null;
}

function getMetroStats(path) {
  const lines = [];
  for (let i = 0; i < path.length - 1; i++) {
    const edge = findMetroEdge(path[i], path[i + 1]);
    if (edge) lines.push(edge.line);
  }
  let transfers = 0;
  for (let i = 1; i < lines.length; i++) {
    if (lines[i] !== lines[i - 1]) transfers += 1;
  }
  const uniqueLines = [];
  for (const ln of lines) {
    if (uniqueLines[uniqueLines.length - 1] !== ln) uniqueLines.push(ln);
  }
  const intermediateStops = Math.max(0, path.length - 2);
  return { intermediateStops, transfers, lines, uniqueLines };
}

function HouseIcon({ house, active, found, isAnchor, dim, onClick }) {
  const stroke = found
    ? '#059669'
    : active
      ? '#0f766e'
      : isAnchor
        ? '#0d9488'
        : '#475569';
  const fill = found ? '#d1fae5' : active ? '#ccfbf1' : isAnchor ? '#ccfbf1' : '#ffffff';
  return (
    <g
      transform={`translate(${house.x}, ${house.y})`}
      onClick={onClick}
      className={onClick ? 'cursor-pointer' : undefined}
      opacity={dim ? 0.45 : 1}
    >
      {(found || isAnchor || active) && (
        <circle cx="0" cy="-2" r="20" fill="none" stroke={stroke} strokeWidth="2" strokeDasharray={isAnchor ? '4 2' : undefined} />
      )}
      <polygon points="-12,-3 0,-14 12,-3" fill={house.color} stroke={stroke} strokeWidth="1.2" />
      <rect x="-9" y="-3" width="18" height="13" rx="1.5" fill={fill} stroke={stroke} strokeWidth="1.4" />
      <rect x="-2.5" y="3" width="5" height="7" fill={house.color} opacity="0.85" />
      <rect x="-22" y="13" width="44" height="14" rx="4" fill="#ffffff" fillOpacity="0.92" />
      <text x="0" y="23" textAnchor="middle" fontSize="9.5" fontWeight="700" fill={found ? '#065f46' : isAnchor ? '#115e59' : '#1e293b'}>
        {house.name}
      </text>
    </g>
  );
}

function BusStopMarker({ x, y, label, highlight }) {
  return (
    <g transform={`translate(${x}, ${y})`}>
      {highlight && <circle cx="0" cy="0" r="19" fill="#10b981" fillOpacity="0.2" stroke="#059669" strokeWidth="2" />}
      <circle cx="0" cy="0" r="11" fill={highlight ? '#059669' : '#0f172a'} stroke="#ffffff" strokeWidth="2.5" />
      <text x="0" y="3.5" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#ffffff">
        {label}
      </text>
    </g>
  );
}

export default function S03StreetMetroGraphSim() {
  const [mode, setMode] = useState('bus');

  // Bus Street Map state
  const [task, setTask] = useState('bus');
  const [busStep, setBusStep] = useState(0);
  const [eastFound, setEastFound] = useState([]);
  const [busTip, setBusTip] = useState(null);

  // Metro Schematic state
  const [metroPath, setMetroPath] = useState(['qutb']);
  const [savedRoutes, setSavedRoutes] = useState([]);
  const [metroTip, setMetroTip] = useState(null);

  const busPos = BUS_STEPS[busStep];
  const metroStats = useMemo(() => getMetroStats(metroPath), [metroPath]);
  const lastMetroId = metroPath[metroPath.length - 1];
  const metroDone = lastMetroId === 'sc';

  const activeEdgeKeys = useMemo(() => {
    const keys = new Map();
    for (let i = 0; i < metroPath.length - 1; i++) {
      const a = metroPath[i];
      const b = metroPath[i + 1];
      const edge = findMetroEdge(a, b);
      if (edge) {
        keys.set(`${a}-${b}`, edge.line);
        keys.set(`${b}-${a}`, edge.line);
      }
    }
    return keys;
  }, [metroPath]);

  const adjacentIds = useMemo(() => {
    if (metroDone) return new Set();
    const set = new Set();
    for (const e of METRO_EDGES) {
      if (e.a === lastMetroId && !metroPath.includes(e.b)) set.add(e.b);
      if (e.b === lastMetroId && !metroPath.includes(e.a)) set.add(e.a);
    }
    return set;
  }, [lastMetroId, metroDone, metroPath]);

  function switchMode(nextMode) {
    setMode(nextMode);
  }

  function selectBusTask(nextTask) {
    setTask(nextTask);
    if (nextTask === 'bus') {
      setBusStep(0);
      setBusTip(null);
    } else if (nextTask === 'east') {
      setEastFound([]);
      setBusTip(null);
    } else if (nextTask === 'lali') {
      setBusTip({ tone: 'aha', title: 'Nearest', text: 'S1 on Hospital Road is much closer to Lali than S2.' });
    } else if (nextTask === 'prem') {
      setBusTip({ tone: 'aha', title: 'South', text: 'From Prem, head South toward the Market / Park corner to reach S2.' });
    }
  }

  function stepBus() {
    if (busStep >= BUS_STEPS.length - 1) {
      setBusStep(0);
      setBusTip(null);
      return;
    }
    const next = busStep + 1;
    setBusStep(next);
    const info = BUS_STEPS[next];
    if (info.turn === 'Right') {
      setBusTip({ tone: 'aha', title: 'Turn Right', text: `Heading turns to ${info.heading} at the ${info.at}.` });
    } else if (next === BUS_STEPS.length - 1) {
      setBusTip({ tone: 'aha', title: 'Arrived', text: 'Bus reached S2 via N → E → S (2 right turns).' });
    } else {
      setBusTip({ tone: 'info', title: 'Stop', text: `Reached ${info.at}, heading ${info.heading}.` });
    }
  }

  function handleHouseClick(house) {
    if (task !== 'east') return;
    if (house.id === 'jaideep') {
      setBusTip({ tone: 'info', title: 'Anchor', text: 'Jaideep is your reference — tap houses due East of him.' });
      return;
    }
    if (!EAST_TARGETS.has(house.id)) {
      setBusTip({ tone: 'oops', title: 'Oops', text: `${house.name} is West of Jaideep — check the compass rose.` });
      return;
    }
    if (eastFound.includes(house.id)) return;
    const next = [...eastFound, house.id];
    setEastFound(next);
    if (next.length === 2) {
      setBusTip({ tone: 'aha', title: 'Exact', text: 'Prem and Raju are both due East of Jaideep.' });
    } else {
      setBusTip({ tone: 'aha', title: '1 of 2', text: `Found ${house.name} — tap one more house East of Jaideep.` });
    }
  }

  function handleStationClick(nodeId) {
    if (nodeId === lastMetroId) return;
    if (metroDone) {
      setMetroTip({ tone: 'info', title: 'Done', text: 'Save this route or clear to trace another path.' });
      return;
    }
    if (metroPath.includes(nodeId)) {
      setMetroTip({ tone: 'oops', title: 'Oops', text: 'Station already visited — use Undo to backtrack.' });
      return;
    }
    const edge = findMetroEdge(lastMetroId, nodeId);
    if (!edge) {
      setMetroTip({ tone: 'oops', title: 'Oops', text: 'No direct track there — tap a connected station.' });
      return;
    }
    const nextPath = [...metroPath, nodeId];
    setMetroPath(nextPath);
    if (nodeId === 'sc') {
      const st = getMetroStats(nextPath);
      setMetroTip({
        tone: 'aha',
        title: 'Arrived',
        text: `${st.intermediateStops} intermediate stops, ${st.transfers} line transfer${st.transfers === 1 ? '' : 's'}.`,
      });
    } else {
      setMetroTip(null);
    }
  }

  function undoMetro() {
    if (metroPath.length <= 1) return;
    setMetroPath((prev) => prev.slice(0, -1));
    setMetroTip(null);
  }

  function clearMetro() {
    setMetroPath(['qutb']);
    setMetroTip(null);
  }

  function saveCurrentRoute() {
    if (!metroDone) return;
    const sig = metroPath.join('>');
    if (savedRoutes.some((r) => r.sig === sig)) {
      setMetroTip({ tone: 'oops', title: 'Saved', text: 'That exact route is already in your comparison cards.' });
      return;
    }
    if (savedRoutes.length >= 3) {
      setMetroTip({ tone: 'oops', title: 'Full', text: 'Remove a saved route card to add another.' });
      return;
    }
    const label = metroStats.uniqueLines
      .map((ln) => METRO_LINE_STYLES[ln].name.replace(' Line', ''))
      .join(' → ');
    const viaKey = metroPath.includes('rc')
      ? 'via Rajiv Chowk'
      : metroPath.includes('cs') && metroPath.includes('km')
        ? 'via Central Sec. & Kalkaji'
        : metroPath.includes('bg')
          ? 'via Botanical Garden'
          : metroPath.includes('mv')
            ? 'via Mayur Vihar'
            : `via ${NODE_MAP[metroPath[2]]?.label || 'alt'}`;
    setSavedRoutes((prev) => [
      ...prev,
      {
        sig,
        via: viaKey,
        lineLabel: label,
        stops: metroStats.intermediateStops,
        transfers: metroStats.transfers,
        lineColors: metroStats.uniqueLines,
      },
    ]);
    setMetroTip({ tone: 'aha', title: 'Saved', text: `Saved route (${metroStats.intermediateStops} stops, ${metroStats.transfers} transfer${metroStats.transfers === 1 ? '' : 's'}).` });
  }

  function removeSavedRoute(sig) {
    setSavedRoutes((prev) => prev.filter((r) => r.sig !== sig));
  }

  const tip = mode === 'bus' ? busTip : metroTip;

  return (
    <LabShell>
      {/* Mode Pills */}
      <div className="flex flex-wrap items-center justify-center gap-2">
        <Pill active={mode === 'bus'} onClick={() => switchMode('bus')}>
          Bus Street Map
        </Pill>
        <Pill active={mode === 'metro'} onClick={() => switchMode('metro')}>
          Metro Schematic
        </Pill>
      </div>

      {/* Fixed-height SVG Scene */}
      <Scene className="bg-white">
        {mode === 'bus' ? (
          <svg
            viewBox="0 0 640 310"
            className="block w-full select-none"
            role="img"
            aria-label="Street map with Parking, West Road, Hospital Road, Park Road, Market Road, S1, S2 and neighbourhood houses"
          >
            <rect x="0" y="0" width="640" height="310" fill="#f8fafc" />

            {/* Subtle map lawn zones */}
            <rect x="96" y="96" width="350" height="92" rx="10" fill="#f0fdf4" opacity="0.55" />
            <rect x="294" y="114" width="76" height="58" rx="10" fill="#bbf7d0" stroke="#4ade80" strokeWidth="1.5" />
            <text x="332" y="140" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#166534">Children&apos;s</text>
            <text x="332" y="152" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#166534">Park</text>

            {/* Hospital building */}
            <rect x="196" y="16" width="90" height="36" rx="7" fill="#fef2f2" stroke="#dc2626" strokeWidth="1.6" />
            <rect x="206" y="25" width="14" height="14" rx="2" fill="#dc2626" />
            <path d="M213 28v8M209 32h8" stroke="#ffffff" strokeWidth="2.2" strokeLinecap="round" />
            <text x="253" y="38" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#991b1b">Hospital</text>

            {/* Shopping Centre */}
            <rect x="172" y="232" width="90" height="38" rx="7" fill="#fefce8" stroke="#ca8a04" strokeWidth="1.5" />
            <text x="217" y="249" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#854d0e">Shopping</text>
            <text x="217" y="261" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#854d0e">Centre</text>

            {/* Basketball Court */}
            <rect x="494" y="230" width="94" height="44" rx="6" fill="#ffedd5" stroke="#ea580c" strokeWidth="1.6" />
            <line x1="541" y1="230" x2="541" y2="274" stroke="#ea580c" strokeWidth="1.2" />
            <circle cx="541" cy="252" r="8" fill="none" stroke="#ea580c" strokeWidth="1.2" />
            <text x="541" y="286" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="#9a3412">Basketball Court</text>

            {/* Roads (outer curb + surface + dashed center) */}
            <g strokeLinecap="square" strokeLinejoin="round">
              {/* West Road */}
              <line x1="76" y1="74" x2="76" y2="268" stroke="#94a3b8" strokeWidth="26" />
              {/* Hospital Road */}
              <line x1="76" y1="74" x2="462" y2="74" stroke="#94a3b8" strokeWidth="26" />
              {/* Park Road */}
              <line x1="462" y1="74" x2="462" y2="270" stroke="#94a3b8" strokeWidth="26" />
              {/* Market Road */}
              <line x1="76" y1="204" x2="606" y2="204" stroke="#94a3b8" strokeWidth="26" />

              <line x1="76" y1="74" x2="76" y2="268" stroke="#e2e8f0" strokeWidth="22" />
              <line x1="76" y1="74" x2="462" y2="74" stroke="#e2e8f0" strokeWidth="22" />
              <line x1="462" y1="74" x2="462" y2="270" stroke="#e2e8f0" strokeWidth="22" />
              <line x1="76" y1="204" x2="606" y2="204" stroke="#e2e8f0" strokeWidth="22" />

              <line x1="76" y1="74" x2="76" y2="262" stroke="#ffffff" strokeWidth="2" strokeDasharray="6 6" />
              <line x1="76" y1="74" x2="462" y2="74" stroke="#ffffff" strokeWidth="2" strokeDasharray="6 6" />
              <line x1="462" y1="74" x2="462" y2="266" stroke="#ffffff" strokeWidth="2" strokeDasharray="6 6" />
              <line x1="76" y1="204" x2="604" y2="204" stroke="#ffffff" strokeWidth="2" strokeDasharray="6 6" />
            </g>

            {/* Road labels */}
            <text x="160" y="96" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#475569">Hospital Road</text>
            <text x="180" y="191" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#475569">Market Road</text>
            <text x="58" y="168" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#475569" transform="rotate(-90 58 168)">West Road</text>
            <text x="444" y="146" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#475569" transform="rotate(-90 444 146)">Park Road</text>

            {/* Parking lot */}
            <rect x="44" y="256" width="64" height="28" rx="6" fill="#dbeafe" stroke="#2563eb" strokeWidth="1.5" />
            <text x="76" y="274" textAnchor="middle" fontSize="10" fontWeight="800" fill="#1d4ed8">Parking</text>

            {/* Bus traced path highlight */}
            {task === 'bus' && busStep > 0 && (
              <polyline
                points={BUS_STEPS.slice(0, busStep + 1)
                  .map((p) => `${p.x},${p.y}`)
                  .join(' ')}
                fill="none"
                stroke="#0f766e"
                strokeWidth="5"
                strokeLinecap="round"
                strokeLinejoin="round"
                opacity="0.85"
              />
            )}

            {/* East of Jaideep helper line */}
            {task === 'east' && (
              <line
                x1="412"
                y1="142"
                x2="594"
                y2="142"
                stroke="#0d9488"
                strokeWidth="2.5"
                strokeDasharray="5 4"
                opacity="0.65"
              />
            )}

            {/* Lali -> S1 highlight */}
            {task === 'lali' && (
              <g>
                <defs>
                  <marker id="ch14-lali-arrow" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
                    <path d="M0,0 L8,4 L0,8 Z" fill="#059669" />
                  </marker>
                </defs>
                <line
                  x1="256"
                  y1="128"
                  x2="288"
                  y2="86"
                  stroke="#059669"
                  strokeWidth="3.5"
                  strokeDasharray="6 3"
                  markerEnd="url(#ch14-lali-arrow)"
                />
                <rect x="210" y="96" width="54" height="17" rx="6" fill="#d1fae5" stroke="#059669" strokeWidth="1" />
                <text x="237" y="108" textAnchor="middle" fontSize="9" fontWeight="800" fill="#065f46">Nearest!</text>
              </g>
            )}

            {/* Prem -> S2 South highlight */}
            {task === 'prem' && (
              <g>
                <defs>
                  <marker id="ch14-prem-arrow" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
                    <path d="M0,0 L8,4 L0,8 Z" fill="#059669" />
                  </marker>
                </defs>
                <line
                  x1="506"
                  y1="158"
                  x2="478"
                  y2="196"
                  stroke="#059669"
                  strokeWidth="4"
                  markerEnd="url(#ch14-prem-arrow)"
                />
                <rect x="502" y="170" width="44" height="18" rx="6" fill="#059669" />
                <text x="524" y="182" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#ffffff">South</text>
              </g>
            )}

            {/* Bus Stops S1 & S2 */}
            <BusStopMarker x={292} y={74} label="S1" highlight={task === 'lali' || (task === 'bus' && busStep === 2)} />
            <BusStopMarker x={462} y={204} label="S2" highlight={task === 'prem' || (task === 'bus' && busStep === 4)} />

            {/* Houses */}
            {HOUSES.map((h) => {
              const isEastTask = task === 'east';
              const found = isEastTask && eastFound.includes(h.id);
              const isAnchor = isEastTask && h.id === 'jaideep';
              const isFocused = (task === 'lali' && h.id === 'lali') || (task === 'prem' && h.id === 'prem');
              const dim = (task === 'lali' && h.id !== 'lali') || (task === 'prem' && h.id !== 'prem');
              return (
                <HouseIcon
                  key={h.id}
                  house={h}
                  active={isFocused}
                  found={found}
                  isAnchor={isAnchor}
                  dim={dim}
                  onClick={isEastTask ? () => handleHouseClick(h) : undefined}
                />
              );
            })}

            {/* Animated Bus */}
            {task === 'bus' && (
              <g
                style={{
                  transform: `translate(${busPos.x}px, ${busPos.y}px)`,
                  transition: 'transform 460ms cubic-bezier(0.22, 1, 0.36, 1)',
                }}
              >
                <g
                  style={{
                    transform: `rotate(${busPos.deg}deg)`,
                    transition: 'transform 260ms ease',
                  }}
                >
                  <rect x="-15" y="-9" width="30" height="18" rx="5" fill="#f59e0b" stroke="#78350f" strokeWidth="1.8" />
                  <rect x="4" y="-6.5" width="7" height="13" rx="1.5" fill="#bae6fd" stroke="#0369a1" strokeWidth="0.9" />
                  <polygon points="15,0 11,-3.5 11,3.5" fill="#fef3c7" />
                </g>
              </g>
            )}

            {/* Compass Rose */}
            <CompassRose cx={594} cy={42} r={22} />

            {/* Scale note badge */}
            <rect x="12" y="282" width="112" height="18" rx="9" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1" />
            <text x="68" y="294" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="#475569">
              No km scale on map
            </text>
          </svg>
        ) : (
          <svg
            viewBox="0 0 640 310"
            className="block w-full select-none"
            role="img"
            aria-label="Delhi Metro schematic subgraph from Qutb Minar to Supreme Court"
          >
            <rect x="0" y="0" width="640" height="310" fill="#f8fafc" />

            {/* Schematic disclaimer badge */}
            <rect x="12" y="10" width="194" height="20" rx="10" fill="#f1f5f9" stroke="#cbd5e1" strokeWidth="1" />
            <text x="109" y="23.5" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#475569">
              Textbook schematic (not live network)
            </text>

            {/* Edges */}
            {METRO_EDGES.map((edge) => {
              const a = NODE_MAP[edge.a];
              const b = NODE_MAP[edge.b];
              const style = METRO_LINE_STYLES[edge.line];
              const key = `${edge.a}-${edge.b}`;
              const isSelected = activeEdgeKeys.has(key);
              const isAdjacentHint =
                !metroDone && (edge.a === lastMetroId || edge.b === lastMetroId) &&
                (!metroPath.includes(edge.a) || !metroPath.includes(edge.b));
              return (
                <g key={key}>
                  {isSelected && (
                    <line
                      x1={a.x}
                      y1={a.y}
                      x2={b.x}
                      y2={b.y}
                      stroke="#0f172a"
                      strokeWidth="11"
                      strokeLinecap="round"
                      opacity="0.22"
                    />
                  )}
                  <line
                    x1={a.x}
                    y1={a.y}
                    x2={b.x}
                    y2={b.y}
                    stroke={style.stroke}
                    strokeWidth={isSelected ? 7.5 : isAdjacentHint ? 5.5 : 4.5}
                    strokeLinecap="round"
                    opacity={isSelected || isAdjacentHint ? 1 : 0.45}
                  />
                </g>
              );
            })}

            {/* Stations */}
            {METRO_NODES.map((node) => {
              const lp = METRO_LABEL_POS[node.id] || { dx: 0, dy: 16, anchor: 'middle' };
              const inPath = metroPath.includes(node.id);
              const isCurrent = node.id === lastMetroId;
              const isStart = node.id === 'qutb';
              const isEnd = node.id === 'sc';
              const isNext = adjacentIds.has(node.id);
              const primaryColor = METRO_LINE_STYLES[node.lines[0]].stroke;
              return (
                <g
                  key={node.id}
                  transform={`translate(${node.x}, ${node.y})`}
                  onClick={() => handleStationClick(node.id)}
                  className="cursor-pointer"
                >
                  {/* Tap hit target */}
                  <circle cx="0" cy="0" r="18" fill="transparent" />

                  {/* Next adjacent hint ring */}
                  {isNext && (
                    <circle cx="0" cy="0" r="14" fill="none" stroke="#0d9488" strokeWidth="2" strokeDasharray="3 2.5" />
                  )}

                  {/* Active current ring */}
                  {isCurrent && (
                    <circle cx="0" cy="0" r="14" fill="#0f766e" fillOpacity="0.18" stroke="#0f766e" strokeWidth="2.2" />
                  )}

                  {/* Double-ring interchange vs single station dot */}
                  {node.interchange ? (
                    <>
                      <circle cx="0" cy="0" r="9" fill="#ffffff" stroke="#0f172a" strokeWidth="2.4" />
                      <circle cx="0" cy="0" r="4.8" fill={inPath ? '#0f766e' : primaryColor} stroke="#ffffff" strokeWidth="1.2" />
                    </>
                  ) : (
                    <circle
                      cx="0"
                      cy="0"
                      r={isStart || isEnd ? 8 : 6.2}
                      fill={inPath ? '#0f766e' : '#ffffff'}
                      stroke={isEnd ? '#1d4ed8' : isStart ? '#a16207' : primaryColor}
                      strokeWidth="2.6"
                    />
                  )}

                  {/* Start / End mini badges */}
                  {isStart && (
                    <g transform="translate(-52, 0)">
                      <rect x="-22" y="-7" width="44" height="14" rx="7" fill="#fef08a" stroke="#ca8a04" strokeWidth="1" />
                      <text x="0" y="3" textAnchor="middle" fontSize="8" fontWeight="800" fill="#713f12">START</text>
                    </g>
                  )}
                  {isEnd && (
                    <g transform="translate(0, -32)">
                      <rect x="-18" y="-7" width="36" height="14" rx="7" fill="#dbeafe" stroke="#2563eb" strokeWidth="1" />
                      <text x="0" y="3" textAnchor="middle" fontSize="8" fontWeight="800" fill="#1e3a8a">END</text>
                    </g>
                  )}

                  <text
                    x={lp.dx}
                    y={lp.dy}
                    textAnchor={lp.anchor}
                    fontSize="10"
                    fontWeight={inPath || isStart || isEnd ? '800' : '600'}
                    fill={inPath ? '#0f172a' : '#334155'}
                  >
                    {node.label}
                  </text>
                </g>
              );
            })}

            {/* Interchange key */}
            <g transform="translate(524, 24)">
              <circle cx="0" cy="0" r="6" fill="#ffffff" stroke="#0f172a" strokeWidth="1.8" />
              <circle cx="0" cy="0" r="3" fill="#64748b" />
              <text x="11" y="3.5" fontSize="9.5" fontWeight="700" fill="#334155">Interchange</text>
            </g>

            {/* Line legend strip */}
            <g transform="translate(20, 292)">
              {Object.entries(METRO_LINE_STYLES).map(([key, st], idx) => (
                <g key={key} transform={`translate(${idx * 120}, 0)`}>
                  <line x1="0" y1="0" x2="20" y2="0" stroke={st.stroke} strokeWidth="5" strokeLinecap="round" />
                  <text x="26" y="3.5" fontSize="9.5" fontWeight="700" fill="#334155">
                    {st.name}
                  </text>
                </g>
              ))}
            </g>
          </svg>
        )}
      </Scene>

      {/* Reserved 1-line CoachTip slot (zero layout shift) */}
      <div className="flex min-h-[2.25rem] items-center justify-center">
        {tip ? (
          <CoachTip tone={tip.tone} title={tip.title}>
            {tip.text}
          </CoachTip>
        ) : null}
      </div>

      {/* Compact controls */}
      {mode === 'bus' ? (
        <div className="flex flex-col gap-2">
          <div className="flex flex-wrap items-center justify-center gap-1.5">
            {BUS_TASKS.map((t) => (
              <Pill key={t.id} active={task === t.id} onClick={() => selectBusTask(t.id)}>
                {t.label}
              </Pill>
            ))}
          </div>

          <div className="flex min-h-[2.5rem] flex-wrap items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700">
            {task === 'bus' && (
              <>
                <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2.5 py-1 text-slate-700">
                  <Bus className="h-3.5 w-3.5 text-amber-600" aria-hidden="true" />
                  {busPos.at}
                </span>
                <span className="font-mono text-teal-800">Heading: {busPos.heading}</span>
                <span className="font-mono text-slate-600">Turn: {busPos.turn}</span>
                <button
                  type="button"
                  onClick={stepBus}
                  className="cursor-pointer rounded-full border border-teal-700 bg-teal-700 px-3 py-1 text-xs font-semibold text-white hover:bg-teal-800"
                >
                  {busStep >= BUS_STEPS.length - 1 ? 'Replay' : 'Step Bus'}
                </button>
              </>
            )}
            {task === 'east' && (
              <>
                <span className="inline-flex items-center gap-1 text-slate-700">
                  <MapPin className="h-3.5 w-3.5 text-teal-700" aria-hidden="true" />
                  Tap houses East of Jaideep
                </span>
                <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 font-mono font-bold text-emerald-800">
                  {eastFound.length}/2 found
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setEastFound([]);
                    setBusTip(null);
                  }}
                  className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-slate-200 bg-white px-2.5 py-1 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                >
                  <RotateCcw className="h-3 w-3" aria-hidden="true" /> Reset
                </button>
              </>
            )}
            {task === 'lali' && (
              <span className="font-semibold text-emerald-800">
                Lali → Nearest Stop: <strong>S1</strong> (Hospital Road)
              </span>
            )}
            {task === 'prem' && (
              <span className="font-semibold text-emerald-800">
                Prem → S2 direction: <strong>South</strong>
              </span>
            )}
          </div>
        </div>
      ) : (
        <div className="flex flex-col gap-2">
          <div className="flex flex-wrap items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700">
            <span className="font-mono text-teal-800">
              Stops (excl. ends): {metroStats.intermediateStops}
            </span>
            <span className="font-mono text-indigo-800">
              Transfers: {metroStats.transfers}
            </span>
            <button
              type="button"
              onClick={undoMetro}
              disabled={metroPath.length <= 1}
              className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-slate-200 bg-white px-2.5 py-1 text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <Undo2 className="h-3 w-3" aria-hidden="true" /> Undo
            </button>
            <button
              type="button"
              onClick={clearMetro}
              disabled={metroPath.length <= 1}
              className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-slate-200 bg-white px-2.5 py-1 text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <RotateCcw className="h-3 w-3" aria-hidden="true" /> Clear
            </button>
            <button
              type="button"
              onClick={saveCurrentRoute}
              disabled={!metroDone}
              className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-teal-700 bg-teal-700 px-3 py-1 text-xs font-semibold text-white hover:bg-teal-800 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <Save className="h-3 w-3" aria-hidden="true" /> Save Route
            </button>
          </div>

          {/* Fixed-height 3-slot comparison cards */}
          <div className="grid grid-cols-3 gap-2">
            {[0, 1, 2].map((idx) => {
              const r = savedRoutes[idx];
              if (!r) {
                return (
                  <div
                    key={idx}
                    className="flex h-[3.75rem] items-center justify-center rounded-xl border border-dashed border-slate-200 bg-slate-50/70 text-[11px] font-medium text-slate-400"
                  >
                    Route {idx + 1}
                  </div>
                );
              }
              return (
                <div
                  key={r.sig}
                  className="flex h-[3.75rem] flex-col justify-between rounded-xl border border-slate-200 bg-white px-2.5 py-1.5 text-[11px]"
                >
                  <div className="flex items-center justify-between gap-1">
                    <span className="truncate font-bold text-slate-800">{r.via}</span>
                    <button
                      type="button"
                      aria-label={`Remove ${r.via}`}
                      onClick={() => removeSavedRoute(r.sig)}
                      className="cursor-pointer rounded p-0.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
                    >
                      <Trash2 className="h-3 w-3" aria-hidden="true" />
                    </button>
                  </div>
                  <div className="flex items-center justify-between gap-1 font-mono text-[10.5px] font-bold">
                    <span className="text-teal-800">{r.stops} stops</span>
                    <span className="text-indigo-800">{r.transfers} xfer{r.transfers === 1 ? '' : 's'}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </LabShell>
  );
}
