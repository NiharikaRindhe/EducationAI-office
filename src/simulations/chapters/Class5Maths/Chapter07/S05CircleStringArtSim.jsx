import { useMemo, useState } from 'react';
import { Check, CircleDot, Undo2, Trash2, Sparkles, AlertTriangle, Plus } from 'lucide-react';
import { LabShell, Pill, Scene, SliderControl } from '../../Class6Maths/Chapter01/sims/MathUI';
import { CoachTip } from './Ch07Art';

const YARN_COLORS = [
  { id: 'teal', label: 'Teal', stroke: '#0f766e', dot: 'bg-teal-700' },
  { id: 'amber', label: 'Amber', stroke: '#b45309', dot: 'bg-amber-600' },
  { id: 'rose', label: 'Rose', stroke: '#be123c', dot: 'bg-rose-600' },
  { id: 'violet', label: 'Violet', stroke: '#6d28d9', dot: 'bg-violet-600' },
];

const THREAD_PRESETS = [
  {
    id: 'textbook',
    label: 'Textbook: +10, −9',
    badge: 'p. 101',
    steps: [10, -9],
    note: 'Alternating +10 then −9 creeps forward by +1 peg after every pair (+10 − 9 = +1).',
  },
  {
    id: 'starburst',
    label: '+7, −6 Starburst',
    badge: 'Extension',
    steps: [7, -6],
    note: 'Student extension: +7 then −6 still creeps forward by +1 peg every pair, making a wider ring.',
  },
  {
    id: 'classic',
    label: '+11 Classic Star',
    badge: 'Extension',
    steps: [11],
    note: 'Student extension: jumping +11 every time visits all 24 pegs in 24 bold chords.',
  },
];

const PEG_COUNT = 24;
const PEG_CX = 190;
const PEG_CY = 190;
const PEG_R = 138;
const LABEL_R = 169;

function normalizeDeg(d) {
  return ((d % 180) + 180) % 180;
}

function shortestAngleDiff(a, b) {
  const diff = Math.abs(normalizeDeg(a) - normalizeDeg(b));
  return Math.min(diff, 180 - diff);
}

function keepDistinctAngle(nextAngle, otherAngle) {
  const n = normalizeDeg(nextAngle);
  const o = normalizeDeg(otherAngle);
  const diff = shortestAngleDiff(n, o);
  if (diff >= 15) return n;
  // Nudge away from the other diameter so they never collapse
  const forward = (n - o + 180) % 180;
  if (forward === 0 || forward < 90) {
    return normalizeDeg(o + 15);
  }
  return normalizeDeg(o - 15);
}

function pointOnCircle(cx, cy, r, deg) {
  const rad = (deg * Math.PI) / 180;
  return { x: cx + r * Math.cos(rad), y: cy + r * Math.sin(rad) };
}

function rightAngleTickPath(v, pPrev, pNext, size = 12) {
  const d1x = pPrev.x - v.x;
  const d1y = pPrev.y - v.y;
  const len1 = Math.hypot(d1x, d1y) || 1;
  const d2x = pNext.x - v.x;
  const d2y = pNext.y - v.y;
  const len2 = Math.hypot(d2x, d2y) || 1;

  const u1x = (d1x / len1) * size;
  const u1y = (d1y / len1) * size;
  const u2x = (d2x / len2) * size;
  const u2y = (d2y / len2) * size;

  const a = { x: v.x + u1x, y: v.y + u1y };
  const b = { x: v.x + u1x + u2x, y: v.y + u1y + u2y };
  const c = { x: v.x + u2x, y: v.y + u2y };
  return `M ${a.x.toFixed(1)} ${a.y.toFixed(1)} L ${b.x.toFixed(1)} ${b.y.toFixed(1)} L ${c.x.toFixed(1)} ${c.y.toFixed(1)}`;
}

function stepPeg(peg, delta) {
  return (((peg - 1 + delta) % PEG_COUNT) + PEG_COUNT) % PEG_COUNT + 1;
}

function pegPos(peg, radius = PEG_R) {
  // Peg 1 at top (12 o'clock), clockwise
  const deg = -90 + (peg - 1) * (360 / PEG_COUNT);
  return pointOnCircle(PEG_CX, PEG_CY, radius, deg);
}

function buildFullLoop(steps) {
  const edges = [];
  let peg = 1;
  let phase = 0;
  for (let i = 0; i < 160; i++) {
    const delta = steps[phase];
    const nextPeg = stepPeg(peg, delta);
    const nextPhase = (phase + 1) % steps.length;
    edges.push({ from: peg, to: nextPeg, delta, phase });
    peg = nextPeg;
    phase = nextPhase;
    if (peg === 1 && phase === 0) break;
  }
  return edges;
}

export default function S05CircleStringArtSim() {
  const [tab, setTab] = useState('diameters');

  // Tab 1: 2 Diameters → Rectangle
  const [angle1, setAngle1] = useState(25);
  const [angle2, setAngle2] = useState(145);
  const [rimOrder, setRimOrder] = useState(true);

  // Tab 2: 24-Peg Thread Art
  const [presetId, setPresetId] = useState('textbook');
  const [yarnId, setYarnId] = useState('teal');
  const [edgeCount, setEdgeCount] = useState(4);

  const preset = THREAD_PRESETS.find((p) => p.id === presetId) || THREAD_PRESETS[0];
  const yarn = YARN_COLORS.find((c) => c.id === yarnId) || YARN_COLORS[0];

  const fullLoop = useMemo(() => buildFullLoop(preset.steps), [preset]);
  const safeCount = Math.min(edgeCount, fullLoop.length);
  const visibleEdges = fullLoop.slice(0, safeCount);
  const loopDone = safeCount >= fullLoop.length;
  const lastEdge = visibleEdges[visibleEdges.length - 1] || null;
  const nextEdge = !loopDone ? fullLoop[safeCount] : null;

  // Diameter geometry
  const cx = 180;
  const cy = 158;
  const rad = 112;
  const diff = shortestAngleDiff(angle1, angle2);
  const isSquare = diff === 90;

  const rimPoints = useMemo(() => {
    const angles = [
      normalizeDeg(angle1),
      normalizeDeg(angle1) + 180,
      normalizeDeg(angle2),
      normalizeDeg(angle2) + 180,
    ].sort((a, b) => a - b);
    const labels = ['A', 'B', 'C', 'D'];
    return angles.map((deg, idx) => ({
      label: labels[idx],
      deg,
      ...pointOnCircle(cx, cy, rad, deg),
      lx: pointOnCircle(cx, cy, rad + 22, deg).x,
      ly: pointOnCircle(cx, cy, rad + 22, deg).y,
    }));
  }, [angle1, angle2]);

  // Rim order: A -> B -> C -> D -> A (rectangle)
  // Crossed order trap: A -> B -> D -> C -> A (bowtie crossing at center)
  const polyPts = rimOrder
    ? [rimPoints[0], rimPoints[1], rimPoints[2], rimPoints[3]]
    : [rimPoints[0], rimPoints[1], rimPoints[3], rimPoints[2]];
  const polyString = polyPts.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ');

  function applyPreset(nextPresetId) {
    setPresetId(nextPresetId);
    setEdgeCount(2);
  }

  return (
    <LabShell>
      <div className="flex flex-wrap items-center justify-center gap-2">
        <Pill active={tab === 'diameters'} onClick={() => setTab('diameters')}>
          2 Diameters → Rectangle
        </Pill>
        <Pill active={tab === 'thread'} onClick={() => setTab('thread')}>
          24-Peg Thread Art
        </Pill>
      </div>

      {tab === 'diameters' ? (
        <div className="flex flex-col gap-3">
          <div className="flex flex-wrap items-center justify-center gap-2">
            <Pill
              active={diff === 25}
              onClick={() => {
                setAngle1(15);
                setAngle2(40);
                setRimOrder(true);
              }}
            >
              Skinny Rectangle
            </Pill>
            <Pill
              active={diff === 60}
              onClick={() => {
                setAngle1(15);
                setAngle2(75);
                setRimOrder(true);
              }}
            >
              Wide Rectangle
            </Pill>
            <Pill
              active={isSquare}
              onClick={() => {
                setAngle1(0);
                setAngle2(90);
                setRimOrder(true);
              }}
            >
              90° Square
            </Pill>
          </div>

          <Scene className="p-3 sm:p-4">
            <div className="flex flex-wrap items-center justify-center gap-2 pb-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-bold text-slate-700">
                <CircleDot className="h-3.5 w-3.5 text-amber-700" aria-hidden="true" />
                Angle between diameters: <span className="font-mono text-teal-800">{diff}°</span>
              </span>

              {rimOrder ? (
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-bold ${
                    isSquare
                      ? 'border-emerald-300 bg-emerald-50 text-emerald-900'
                      : 'border-teal-200 bg-teal-50 text-teal-900'
                  }`}
                >
                  <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  {isSquare ? 'Square (special Rectangle!)' : 'Rectangle · four 90° corners'}
                </span>
              ) : (
                <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-300 bg-amber-50 px-3 py-1 text-xs font-bold text-amber-900">
                  <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" />
                  Crossed Bowtie (not rim order)
                </span>
              )}
            </div>

            <svg
              viewBox="0 0 360 316"
              className="mx-auto block w-full max-w-[380px]"
              role="img"
              aria-label="Timber circle with two diameters forming a rectangle or crossed bowtie"
            >
              <defs>
                <radialGradient id="ch07-wood-disk" cx="38%" cy="32%" r="70%">
                  <stop offset="0%" stopColor="#fbf0d9" />
                  <stop offset="65%" stopColor="#edd1a2" />
                  <stop offset="100%" stopColor="#d7ae72" />
                </radialGradient>
              </defs>

              {/* Soft shadow + timber disc */}
              <circle cx={cx} cy={cy + 4} r={rad + 11} fill="#cbd5e1" opacity="0.55" />
              <circle
                cx={cx}
                cy={cy}
                r={rad + 10}
                fill="#9a6b3f"
                stroke="#784f29"
                strokeWidth="2"
              />
              <circle
                cx={cx}
                cy={cy}
                r={rad}
                fill="url(#ch07-wood-disk)"
                stroke="#855830"
                strokeWidth="2"
              />
              <circle
                cx={cx}
                cy={cy}
                r={rad * 0.72}
                fill="none"
                stroke="#b0824f"
                strokeWidth="1"
                opacity="0.28"
              />
              <circle
                cx={cx}
                cy={cy}
                r={rad * 0.42}
                fill="none"
                stroke="#b0824f"
                strokeWidth="1"
                opacity="0.25"
              />

              {/* Polygon fill */}
              <polygon
                points={polyString}
                fill={rimOrder ? (isSquare ? '#10b981' : '#14b8a6') : '#f59e0b'}
                fillOpacity={rimOrder ? '0.2' : '0.24'}
                stroke={rimOrder ? (isSquare ? '#047857' : '#0f766e') : '#b45309'}
                strokeWidth="3.2"
                strokeLinejoin="round"
                strokeDasharray={rimOrder ? undefined : '7 5'}
              />

              {/* Exact right-angle corner ticks in Rim Order */}
              {rimOrder &&
                rimPoints.map((pt, i) => (
                  <path
                    key={pt.label}
                    d={rightAngleTickPath(
                      pt,
                      rimPoints[(i + 3) % 4],
                      rimPoints[(i + 1) % 4],
                      12
                    )}
                    fill="none"
                    stroke={isSquare ? '#047857' : '#0f766e'}
                    strokeWidth="2"
                  />
                ))}

              {/* Diameter 1 & Diameter 2 */}
              {(() => {
                const p1 = pointOnCircle(cx, cy, rad, angle1);
                const p2 = pointOnCircle(cx, cy, rad, angle1 + 180);
                const q1 = pointOnCircle(cx, cy, rad, angle2);
                const q2 = pointOnCircle(cx, cy, rad, angle2 + 180);
                return (
                  <>
                    <line
                      x1={p1.x}
                      y1={p1.y}
                      x2={p2.x}
                      y2={p2.y}
                      stroke="#78350f"
                      strokeWidth="2.4"
                      strokeLinecap="round"
                    />
                    <line
                      x1={q1.x}
                      y1={q1.y}
                      x2={q2.x}
                      y2={q2.y}
                      stroke="#1d4ed8"
                      strokeWidth="2.4"
                      strokeLinecap="round"
                    />
                  </>
                );
              })()}

              {/* Centre dot */}
              <circle cx={cx} cy={cy} r="5.5" fill="#78350f" stroke="#fef3c7" strokeWidth="2" />
              <text
                x={cx}
                y={cy - 11}
                textAnchor="middle"
                className="fill-amber-950 text-[11px] font-bold"
              >
                O
              </text>

              {/* Endpoint pins and labels */}
              {rimPoints.map((pt) => (
                <g key={pt.label}>
                  <circle
                    cx={pt.x}
                    cy={pt.y}
                    r="5.5"
                    fill="#f59e0b"
                    stroke="#78350f"
                    strokeWidth="1.8"
                  />
                  <text
                    x={pt.lx}
                    y={pt.ly + 4}
                    textAnchor="middle"
                    className="fill-slate-800 text-[13px] font-extrabold"
                  >
                    {pt.label}
                  </text>
                </g>
              ))}
            </svg>

            <div className="mt-2 flex flex-wrap items-center justify-center gap-2">
              <Pill active={rimOrder} onClick={() => setRimOrder(true)}>
                Connect Rim Order
              </Pill>
              <Pill active={!rimOrder} onClick={() => setRimOrder(false)}>
                Crossed Order Trap
              </Pill>
            </div>
          </Scene>

          <div className="grid gap-2 sm:grid-cols-2">
            <SliderControl
              label="Diameter 1"
              value={angle1}
              min={0}
              max={175}
              step={5}
              displayValue={`${angle1}°`}
              onChange={(val) => setAngle1(keepDistinctAngle(val, angle2))}
            />
            <SliderControl
              label="Diameter 2"
              value={angle2}
              min={0}
              max={175}
              step={5}
              displayValue={`${angle2}°`}
              onChange={(val) => setAngle2(keepDistinctAngle(val, angle1))}
            />
          </div>

          {!rimOrder ? (
            <CoachTip tone="oops" title="Crossed">
              Connect rim order to trace 4 sides.
            </CoachTip>
          ) : isSquare ? (
            <CoachTip tone="aha" title="Square">
              90° diameters → Square (special Rectangle).
            </CoachTip>
          ) : null}
        </div>
      ) : (
        <div className="flex flex-col gap-3">
          <div className="flex flex-wrap items-center justify-center gap-2">
            {THREAD_PRESETS.map((item) => (
              <Pill
                key={item.id}
                active={presetId === item.id}
                onClick={() => applyPreset(item.id)}
              >
                {item.label}{' '}
                <span className="ml-1 opacity-75">({item.badge})</span>
              </Pill>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-center gap-1.5">
            {YARN_COLORS.map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => setYarnId(c.id)}
                className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold transition-all ${
                  yarnId === c.id
                    ? 'border-slate-800 bg-slate-900 text-white shadow-xs'
                    : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                }`}
              >
                <span className={`h-2.5 w-2.5 rounded-full ${c.dot}`} aria-hidden="true" />
                {c.label}
              </button>
            ))}
          </div>

          <Scene className="p-3 sm:p-4">
            <div className="mb-2 flex flex-wrap items-center justify-center gap-2 text-xs font-bold">
              <span className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-slate-700">
                Threads: <span className="font-mono text-teal-800">{safeCount} / {fullLoop.length}</span>
              </span>
              {lastEdge ? (
                <span className="rounded-full border border-teal-200 bg-teal-50 px-3 py-1 font-mono text-teal-900">
                  Last: {lastEdge.from} → {lastEdge.to} ({lastEdge.delta > 0 ? `+${lastEdge.delta}` : lastEdge.delta})
                </span>
              ) : (
                <span className="rounded-full border border-slate-200 bg-white px-3 py-1 text-slate-600">
                  Ready at Peg 1
                </span>
              )}
              {nextEdge ? (
                <span className="rounded-full border border-amber-200 bg-amber-50 px-3 py-1 font-mono text-amber-900">
                  Next: {nextEdge.from} → {nextEdge.to} ({nextEdge.delta > 0 ? `+${nextEdge.delta}` : nextEdge.delta})
                </span>
              ) : (
                <span className="inline-flex items-center gap-1 rounded-full border border-emerald-300 bg-emerald-50 px-3 py-1 text-emerald-900">
                  <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                  Loop Complete!
                </span>
              )}
            </div>

            <svg
              viewBox="0 0 380 380"
              className="mx-auto block w-full max-w-[390px]"
              role="img"
              aria-label="24-peg circular wooden board with string art pattern"
            >
              <defs>
                <radialGradient id="ch07-pegboard" cx="38%" cy="32%" r="72%">
                  <stop offset="0%" stopColor="#fcf2dc" />
                  <stop offset="70%" stopColor="#ecd0a0" />
                  <stop offset="100%" stopColor="#cfa368" />
                </radialGradient>
              </defs>

              {/* Board frame */}
              <circle cx={PEG_CX} cy={PEG_CY + 4} r={PEG_R + 18} fill="#cbd5e1" opacity="0.55" />
              <circle
                cx={PEG_CX}
                cy={PEG_CY}
                r={PEG_R + 14}
                fill="#8b5a2b"
                stroke="#6b4420"
                strokeWidth="2"
              />
              <circle
                cx={PEG_CX}
                cy={PEG_CY}
                r={PEG_R + 6}
                fill="url(#ch07-pegboard)"
                stroke="#9a6b3f"
                strokeWidth="1.5"
              />
              <circle
                cx={PEG_CX}
                cy={PEG_CY}
                r={PEG_R}
                fill="none"
                stroke="#b0824f"
                strokeWidth="1"
                strokeDasharray="3 5"
                opacity="0.45"
              />

              {/* Threads */}
              {visibleEdges.map((edge, idx) => {
                const a = pegPos(edge.from);
                const b = pegPos(edge.to);
                const isLatest = idx === visibleEdges.length - 1;
                return (
                  <line
                    key={`${edge.from}-${edge.to}-${idx}`}
                    x1={a.x}
                    y1={a.y}
                    x2={b.x}
                    y2={b.y}
                    stroke={isLatest ? '#0f172a' : yarn.stroke}
                    strokeWidth={isLatest ? 2.6 : 1.75}
                    strokeOpacity={isLatest ? 0.95 : 0.72}
                    strokeLinecap="round"
                  />
                );
              })}

              {/* 24 Brass Nails + Numbers outside rim */}
              {Array.from({ length: PEG_COUNT }, (_, i) => {
                const peg = i + 1;
                const p = pegPos(peg, PEG_R);
                const lp = pegPos(peg, LABEL_R);
                const isActive =
                  (lastEdge && (lastEdge.to === peg || lastEdge.from === peg)) ||
                  (!lastEdge && peg === 1);
                const isStart = peg === 1;
                return (
                  <g key={peg}>
                    <circle
                      cx={p.x}
                      cy={p.y}
                      r={isActive ? 5.6 : 4.2}
                      fill={isStart ? '#10b981' : isActive ? '#f59e0b' : '#eab308'}
                      stroke="#713f12"
                      strokeWidth="1.5"
                    />
                    <text
                      x={lp.x}
                      y={lp.y + 4}
                      textAnchor="middle"
                      className={`text-[11px] font-bold tabular-nums ${
                        isActive ? 'fill-teal-900' : 'fill-slate-700'
                      }`}
                    >
                      {peg}
                    </text>
                  </g>
                );
              })}
            </svg>

            <div className="mt-3 flex flex-wrap items-center justify-center gap-2">
              <Pill
                disabled={loopDone}
                onClick={() => setEdgeCount((c) => Math.min(fullLoop.length, c + 1))}
              >
                <span className="inline-flex items-center gap-1">
                  <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                  Stitch +1
                </span>
              </Pill>
              <Pill
                disabled={loopDone}
                onClick={() => setEdgeCount((c) => Math.min(fullLoop.length, c + 6))}
              >
                Stitch +6
              </Pill>
              <Pill
                active={loopDone}
                disabled={loopDone}
                onClick={() => setEdgeCount(fullLoop.length)}
              >
                Complete Loop
              </Pill>
              <Pill
                disabled={safeCount === 0}
                onClick={() => setEdgeCount((c) => Math.max(0, c - 1))}
              >
                <span className="inline-flex items-center gap-1">
                  <Undo2 className="h-3.5 w-3.5" aria-hidden="true" />
                  Undo
                </span>
              </Pill>
              <Pill disabled={safeCount === 0} onClick={() => setEdgeCount(0)}>
                <span className="inline-flex items-center gap-1">
                  <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                  Clear
                </span>
              </Pill>
            </div>
          </Scene>

          {loopDone && (
            <CoachTip tone="aha" title="Loop Closed">
              Back at Peg 1 in {fullLoop.length} stitches.
            </CoachTip>
          )}
        </div>
      )}
    </LabShell>
  );
}
