import { useState } from 'react';
import { Flag, Droplets, HandHeart, TrainFront, Ruler, Compass, CircleDot, RotateCcw, Undo2, AlertCircle } from 'lucide-react';
import { LabShell, Pill, Scene } from '../../Class6Maths/Chapter01/sims/MathUI';
import { CoachTip, KidFigure } from './Ch05Art';
import { fmtIN, VIVEK_STATIONS } from './ch05Configs';

const TABS = [
  { id: 'paths', label: '100 m & Paths' },
  { id: 'build', label: 'Build 1 km' },
  { id: 'race', label: '3 km Race' },
  { id: 'train', label: 'Vivek Express' },
];

const ROPE_OPTIONS = [
  { len: 100, label: '100 m', fill: '#0ea5e9', stroke: '#0369a1', stripe: '#bae6fd' },
  { len: 200, label: '200 m', fill: '#8b5cf6', stroke: '#5b21b6', stripe: '#ddd6fe' },
  { len: 250, label: '250 m', fill: '#f59e0b', stroke: '#b45309', stripe: '#fef3c7' },
  { len: 500, label: '500 m', fill: '#0d9488', stroke: '#115e59', stripe: '#99f6e4' },
];

// Intentionally NOT to scale: 200 m looks longest, 1,200 m looks shortest!
const SCHEMATIC_PATHS = [
  {
    id: 'p200',
    metres: 200,
    label: '200 m',
    route: 'Park Gate → Library',
    color: '#0d9488',
    bg: '#ccfbf1',
    visualRank: 'Longest-looking line',
    d: 'M 65 62 C 140 20, 210 92, 300 44 C 390 14, 470 94, 565 48 C 600 32, 630 62, 655 62',
    startX: 65,
    startY: 62,
    endX: 655,
    endY: 62,
    badgeX: 360,
    badgeY: 40,
  },
  {
    id: 'p500',
    metres: 500,
    label: '500 m',
    route: 'Library → Market',
    color: '#d97706',
    bg: '#fef3c7',
    visualRank: 'Medium zig-zag',
    d: 'M 145 128 L 245 104 L 345 148 L 445 106 L 545 130',
    startX: 145,
    startY: 128,
    endX: 545,
    endY: 130,
    badgeX: 345,
    badgeY: 127,
  },
  {
    id: 'p1200',
    metres: 1200,
    label: '1,200 m',
    route: 'Market → Lake',
    color: '#7c3aed',
    bg: '#ede9fe',
    visualRank: 'Shortest-looking line',
    d: 'M 255 202 L 465 202',
    startX: 255,
    startY: 202,
    endX: 465,
    endY: 202,
    badgeX: 360,
    badgeY: 202,
  },
];

const TRAIN_PRESETS = [
  { id: 'vis-vij', a: 5, b: 6, label: 'Visakhapatnam → Vijayawada' },
  { id: 'jal-vij', a: 3, b: 6, label: 'Jalpaiguri → Vijayawada' },
  { id: 'dim-guw', a: 1, b: 2, label: 'Dimapur → Guwahati' },
];

function summarizeRopes(ropes) {
  const counts = {};
  for (const r of ropes) {
    counts[r] = (counts[r] || 0) + 1;
  }
  return Object.keys(counts)
    .map(Number)
    .sort((a, b) => b - a)
    .map((len) => `${counts[len]} × ${len} m`)
    .join(' + ');
}

function PathsTab() {
  const [subView, setSubView] = useState('tools'); // 'tools' | 'sort'
  const [tool, setTool] = useState('tape'); // 'tape' | 'wheel' | 'range'
  const [dist, setDist] = useState(100); // 100 | 200
  const [revealed, setRevealed] = useState(true);

  const [orderIds, setOrderIds] = useState([]);
  const [sortHint, setSortHint] = useState(null);

  const steps = dist * 2; // exact 0.5 m illustrative step model: 1 m = 2 steps

  function handlePickPath(id) {
    if (orderIds.includes(id)) return;
    const next = [...orderIds, id];
    const picked = SCHEMATIC_PATHS.find((p) => p.id === id);
    const expectedMetres = [200, 500, 1200][orderIds.length];

    if (picked.metres !== expectedMetres) {
      if (id === 'p1200' && orderIds.length === 0) {
        setSortHint({
          tone: 'oops',
          title: 'Oops',
          text: '1,200 m > 1 km — tap 200 m first.',
        });
      } else {
        setSortHint({
          tone: 'oops',
          title: 'Oops',
          text: `Next shortest: ${fmtIN(expectedMetres)} m, not ${picked.label}.`,
        });
      }
      return;
    }

    setOrderIds(next);
    if (next.length === 3) {
      setSortHint({
        tone: 'aha',
        title: 'Sorted',
        text: '200 m < 500 m < 1,200 m (1,200 m > 1 km).',
      });
    } else {
      setSortHint(null);
    }
  }

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center justify-center gap-2">
        <Pill active={subView === 'tools'} onClick={() => setSubView('tools')}>
          Playground Tools
        </Pill>
        <Pill active={subView === 'sort'} onClick={() => setSubView('sort')}>
          Near &amp; Far Order
        </Pill>
      </div>

      {subView === 'tools' ? (
        <>
          <Scene className="p-2 sm:p-3">
            <svg viewBox="0 0 720 265" className="block w-full h-auto" role="img" aria-label={`Sunny playground showing ${dist} m measured with ${tool}`}>
              <defs>
                <linearGradient id="ch05s03-sky" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#bae6fd" />
                  <stop offset="100%" stopColor="#f0f9ff" />
                </linearGradient>
                <linearGradient id="ch05s03-grass" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#86efac" />
                  <stop offset="100%" stopColor="#4ade80" />
                </linearGradient>
              </defs>

              {/* Sky & ground */}
              <rect x="0" y="0" width="720" height="175" fill="url(#ch05s03-sky)" rx="12" />
              <rect x="0" y="170" width="720" height="95" fill="url(#ch05s03-grass)" rx="4" />
              <rect x="0" y="170" width="720" height="6" fill="#22c55e" opacity="0.45" />

              {/* Sun */}
              <circle cx="635" cy="48" r="24" fill="#fde047" />
              <circle cx="635" cy="48" r="32" fill="#fde047" opacity="0.28" />

              {/* Soft clouds */}
              <g fill="#ffffff" opacity="0.85">
                <ellipse cx="140" cy="48" rx="34" ry="13" />
                <ellipse cx="164" cy="42" rx="22" ry="12" />
                <ellipse cx="420" cy="60" rx="30" ry="11" />
                <ellipse cx="445" cy="54" rx="20" ry="10" />
              </g>

              {/* Distance pills on SVG */}
              <rect x="20" y="16" width="166" height="30" rx="15" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.2" />
              <text x="103" y="36" textAnchor="middle" fontSize="13" fontWeight="700" fill="#0f766e">
                {tool === 'tape' ? 'Tape · Flat ground' : tool === 'wheel' ? 'Wheel · Follows curve' : 'Rangefinder · Straight beam'}
              </text>

              {/* Start pole (0 m) */}
              <line x1="95" y1="100" x2="95" y2="205" stroke="#475569" strokeWidth="4" strokeLinecap="round" />
              <polygon points="97,102 135,114 97,126" fill="#0d9488" />
              <text x="95" y="232" textAnchor="middle" fontSize="13" fontWeight="800" fill="#0f172a" fontFamily="ui-monospace, monospace">
                0 m
              </text>

              {/* Finish pole */}
              <line x1="615" y1="100" x2="615" y2="205" stroke="#475569" strokeWidth="4" strokeLinecap="round" />
              <polygon points="617,102 657,114 617,126" fill="#f59e0b" />
              <text x="615" y="232" textAnchor="middle" fontSize="13" fontWeight="800" fill="#0f172a" fontFamily="ui-monospace, monospace">
                {revealed ? `${fmtIN(dist)} m` : '? m'}
              </text>

              {/* Tool visuals */}
              {tool === 'tape' && (
                <g>
                  <rect x="95" y="198" width="520" height="12" rx="4" fill="#fef08a" stroke="#ca8a04" strokeWidth="1.4" opacity="0.35" />
                  <rect
                    x="95"
                    y="198"
                    width={revealed ? 520 : 120}
                    height="12"
                    rx="4"
                    fill="#facc15"
                    stroke="#a16207"
                    strokeWidth="1.6"
                    style={{ transition: 'width 400ms ease' }}
                  />
                  {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((i) => (
                    <line
                      key={i}
                      x1={95 + i * 52}
                      y1="198"
                      x2={95 + i * 52}
                      y2={i % 2 === 0 ? 206 : 203}
                      stroke="#713f12"
                      strokeWidth={i % 2 === 0 ? '1.8' : '1'}
                    />
                  ))}
                  {/* Tape reel */}
                  <circle cx="95" cy="204" r="10" fill="#ea580c" stroke="#9a3412" strokeWidth="2" />
                  <circle cx="95" cy="204" r="3.5" fill="#fff7ed" />
                </g>
              )}

              {tool === 'wheel' && (
                <g>
                  {/* Curved playground path */}
                  <path
                    d="M 95 204 C 190 155, 290 238, 360 198 C 430 158, 520 232, 615 204"
                    fill="none"
                    stroke="#fef3c7"
                    strokeWidth="14"
                    strokeLinecap="round"
                  />
                  <path
                    d="M 95 204 C 190 155, 290 238, 360 198 C 430 158, 520 232, 615 204"
                    fill="none"
                    stroke="#d97706"
                    strokeWidth="3.5"
                    strokeDasharray="10 7"
                    strokeLinecap="round"
                  />
                  {/* Trundle wheel */}
                  <g
                    transform={revealed ? 'translate(585, 198)' : 'translate(145, 186)'}
                    style={{ transition: 'transform 500ms ease' }}
                  >
                    <line x1="0" y1="0" x2="-22" y2="-38" stroke="#475569" strokeWidth="3.5" strokeLinecap="round" />
                    <circle cx="0" cy="0" r="14" fill="#ffffff" stroke="#0f766e" strokeWidth="4" />
                    <line x1="-10" y1="0" x2="10" y2="0" stroke="#0f766e" strokeWidth="2" />
                    <line x1="0" y1="-10" x2="0" y2="10" stroke="#0f766e" strokeWidth="2" />
                    <circle cx="0" cy="0" r="3" fill="#f59e0b" />
                  </g>
                </g>
              )}

              {tool === 'range' && (
                <g>
                  {/* Ground dashed baseline */}
                  <line x1="95" y1="204" x2="615" y2="204" stroke="#15803d" strokeWidth="2" strokeDasharray="4 6" opacity="0.5" />
                  {/* Straight laser sightline beam */}
                  <line
                    x1="126"
                    y1="149"
                    x2={revealed ? 615 : 230}
                    y2={revealed ? 149 : 149}
                    stroke="#ef4444"
                    strokeWidth="3"
                    strokeDasharray="8 4"
                    style={{ transition: 'all 350ms ease' }}
                  />
                  {revealed && (
                    <>
                      <circle cx="615" cy="149" r="9" fill="#ef4444" opacity="0.25" />
                      <circle cx="615" cy="149" r="4.5" fill="#dc2626" />
                    </>
                  )}
                  {/* Device box */}
                  <rect x="108" y="142" width="20" height="14" rx="3" fill="#0f766e" stroke="#115e59" strokeWidth="1.5" />
                  <circle cx="124" cy="149" r="2.2" fill="#fca5a5" />
                </g>
              )}

              {/* Kid figure */}
              <KidFigure
                x={revealed && tool === 'tape' ? 575 : 70}
                y={202}
                height={70}
                shirt="#0d9488"
                label="Student measuring playground path"
              />

              {/* Readout badge floating in sky */}
              <g transform="translate(360, 74)">
                <rect x="-136" y="-26" width="272" height="58" rx="14" fill="#ffffff" stroke="#99f6e4" strokeWidth="2" />
                <text x="0" y="-4" textAnchor="middle" fontSize="20" fontWeight="800" fill="#0f766e" fontFamily="ui-monospace, monospace">
                  {revealed ? `${fmtIN(dist)} m  ·  ${fmtIN(steps)} steps` : 'Tap Reveal to Measure!'}
                </text>
                <text x="0" y="18" textAnchor="middle" fontSize="11.5" fontWeight="600" fill="#475569">
                  {revealed ? 'Illustrative step model: 1 step = 0.5 m (2 steps = 1 m)' : 'Choose Tape, Wheel, or Rangefinder below'}
                </text>
              </g>
            </svg>
          </Scene>

          {/* Controls */}
          <div className="flex flex-wrap items-center justify-center gap-2">
            <Pill active={tool === 'tape'} onClick={() => setTool('tape')}>
              <span className="inline-flex items-center gap-1.5">
                <Ruler className="h-3.5 w-3.5" aria-hidden="true" /> Tape
              </span>
            </Pill>
            <Pill active={tool === 'wheel'} onClick={() => setTool('wheel')}>
              <span className="inline-flex items-center gap-1.5">
                <CircleDot className="h-3.5 w-3.5" aria-hidden="true" /> Wheel
              </span>
            </Pill>
            <Pill active={tool === 'range'} onClick={() => setTool('range')}>
              <span className="inline-flex items-center gap-1.5">
                <Compass className="h-3.5 w-3.5" aria-hidden="true" /> Rangefinder
              </span>
            </Pill>
            <span className="mx-1 hidden h-5 w-px bg-slate-200 sm:inline-block" />
            <Pill active={dist === 100} onClick={() => setDist(100)}>100 m</Pill>
            <Pill active={dist === 200} onClick={() => setDist(200)}>200 m</Pill>
            <Pill
              active={!revealed}
              onClick={() => setRevealed((r) => !r)}
              className="border-amber-300 bg-amber-50 text-amber-900 hover:bg-amber-100"
            >
              {revealed ? 'Hide Reading' : 'Measure!'}
            </Pill>
          </div>

          <CoachTip tone="info" title="Step model">
            0.5 m/step · 100 m = 200 steps · 200 m = 400 steps
          </CoachTip>
        </>
      ) : (
        <>
          <Scene className="p-2 sm:p-3">
            <div className="mb-1.5 flex items-center justify-center">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-300 bg-amber-50 px-3 py-1 text-xs font-bold text-amber-900">
                <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                Not to scale · Shortest → Longest by label
              </span>
            </div>

            <svg viewBox="0 0 720 245" className="block w-full h-auto" role="img" aria-label="Three schematic paths of 200 m, 500 m, and 1,200 m">
              <rect x="0" y="0" width="720" height="245" rx="12" fill="#f8fafc" />

              {SCHEMATIC_PATHS.map((p) => {
                const pickedIndex = orderIds.indexOf(p.id);
                const isPicked = pickedIndex >= 0;
                return (
                  <g
                    key={p.id}
                    onClick={() => handlePickPath(p.id)}
                    className="cursor-pointer"
                    role="button"
                    tabIndex={0}
                    aria-label={`${p.label} path, ${p.route}`}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        handlePickPath(p.id);
                      }
                    }}
                  >
                    {/* Wide invisible hit band */}
                    <path d={p.d} fill="none" stroke="transparent" strokeWidth="40" />
                    {/* Highlight halo if picked */}
                    {isPicked && (
                      <path d={p.d} fill="none" stroke={p.color} strokeWidth="18" opacity="0.2" strokeLinecap="round" strokeLinejoin="round" />
                    )}
                    {/* Visible path */}
                    <path
                      d={p.d}
                      fill="none"
                      stroke={p.color}
                      strokeWidth="6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeDasharray={p.id === 'p500' ? '12 7' : undefined}
                    />
                    {/* Start / end dots */}
                    <circle cx={p.startX} cy={p.startY} r="7" fill="#ffffff" stroke={p.color} strokeWidth="3" />
                    <circle cx={p.endX} cy={p.endY} r="7" fill={p.color} />

                    {/* Label pill sitting cleanly on the path */}
                    <rect
                      x={p.badgeX - 58}
                      y={p.badgeY - 16}
                      width="116"
                      height="32"
                      rx="16"
                      fill={isPicked ? p.color : '#ffffff'}
                      stroke={p.color}
                      strokeWidth="2.2"
                    />
                    <text
                      x={p.badgeX}
                      y={p.badgeY + 5}
                      textAnchor="middle"
                      fontSize="14"
                      fontWeight="800"
                      fill={isPicked ? '#ffffff' : p.color}
                      fontFamily="ui-monospace, monospace"
                    >
                      {isPicked ? `#${pickedIndex + 1} · ${p.label}` : p.label}
                    </text>

                    {/* Route caption */}
                    <text
                      x={p.badgeX}
                      y={p.badgeY + 31}
                      textAnchor="middle"
                      fontSize="11"
                      fontWeight="600"
                      fill="#475569"
                    >
                      {p.route}
                    </text>
                  </g>
                );
              })}
            </svg>
          </Scene>

          {/* Slots showing chosen order */}
          <div className="flex flex-wrap items-center justify-center gap-2">
            {['1st (Shortest)', '2nd (Middle)', '3rd (Longest)'].map((slotLabel, idx) => {
              const p = SCHEMATIC_PATHS.find((x) => x.id === orderIds[idx]);
              return (
                <div
                  key={slotLabel}
                  className={`inline-flex items-center gap-2 rounded-xl border px-3 py-1.5 text-xs font-bold ${
                    p
                      ? 'border-emerald-300 bg-emerald-50 text-emerald-900'
                      : 'border-dashed border-slate-300 bg-white text-slate-400'
                  }`}
                >
                  <span>{slotLabel}:</span>
                  <span className="font-mono">{p ? p.label : '___'}</span>
                </div>
              );
            })}
            <Pill
              onClick={() => {
                setOrderIds([]);
                setSortHint(null);
              }}
            >
              <span className="inline-flex items-center gap-1">
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" /> Reset Order
              </span>
            </Pill>
          </div>

          {sortHint && (
            <CoachTip tone={sortHint.tone} title={sortHint.title}>
              {sortHint.text}
            </CoachTip>
          )}
        </>
      )}
    </div>
  );
}

function BuildKmTab() {
  const [ropes, setRopes] = useState([]);
  const [oops, setOops] = useState(null);

  const used = ropes.reduce((sum, len) => sum + len, 0);
  const left = 1000 - used;
  const done = used === 1000;

  const TRACK_X = 40;
  const TRACK_W = 640;

  function addRope(len) {
    if (used + len > 1000) {
      setOops(`${fmtIN(used + len)} m > 1,000 m (${fmtIN(left)} m left).`);
      return;
    }
    setOops(null);
    setRopes((prev) => [...prev, len]);
  }

  function undo() {
    setOops(null);
    setRopes((prev) => prev.slice(0, -1));
  }

  function clear() {
    setOops(null);
    setRopes([]);
  }

  const placed = ropes.reduce((acc, len, idx) => {
    const start = acc.length > 0 ? acc[acc.length - 1].end : 0;
    const end = start + len;
    const meta = ROPE_OPTIONS.find((r) => r.len === len);
    acc.push({
      idx,
      len,
      start,
      end,
      x: TRACK_X + (start / 1000) * TRACK_W,
      w: (len / 1000) * TRACK_W,
      meta,
    });
    return acc;
  }, []);

  return (
    <div className="flex flex-col gap-3">
      <Scene className="p-2 sm:p-3">
        <div className="mb-1 flex flex-wrap items-center justify-center gap-2 text-xs font-bold">
          <span className="rounded-full border border-teal-200 bg-teal-50 px-3 py-1 font-mono text-teal-900">
            Goal: 1,000 m = 1 km
          </span>
          <span className="rounded-full border border-slate-200 bg-white px-3 py-1 font-mono text-slate-700">
            Used: {fmtIN(used)} m
          </span>
          <span
            className={`rounded-full border px-3 py-1 font-mono ${
              done
                ? 'border-emerald-300 bg-emerald-50 text-emerald-900'
                : 'border-amber-200 bg-amber-50 text-amber-900'
            }`}
          >
            Left: {fmtIN(left)} m
          </span>
        </div>

        <svg viewBox="0 0 720 175" className="block w-full h-auto" role="img" aria-label={`1 km rope track filled with ${used} m`}>
          <rect x="0" y="0" width="720" height="175" rx="12" fill="#f8fafc" />

          {/* Ruler ticks every 100 m */}
          {[0, 100, 200, 300, 400, 500, 600, 700, 800, 900, 1000].map((m) => {
            const x = TRACK_X + (m / 1000) * TRACK_W;
            const major = m === 0 || m === 500 || m === 1000;
            return (
              <g key={m}>
                <line
                  x1={x}
                  y1={major ? 46 : 56}
                  x2={x}
                  y2={122}
                  stroke={major ? '#64748b' : '#cbd5e1'}
                  strokeWidth={major ? '1.8' : '1'}
                  strokeDasharray={major ? undefined : '3 3'}
                />
                <text
                  x={x}
                  y={144}
                  textAnchor="middle"
                  fontSize={major ? '12' : '10.5'}
                  fontWeight={major ? '800' : '600'}
                  fill={major ? '#0f172a' : '#64748b'}
                  fontFamily="ui-monospace, monospace"
                >
                  {m === 1000 ? '1,000 m' : m === 0 ? '0' : m}
                </text>
                {m === 1000 && (
                  <text x={x} y={160} textAnchor="middle" fontSize="11" fontWeight="800" fill="#0f766e">
                    = 1 km
                  </text>
                )}
              </g>
            );
          })}

          {/* Empty frame */}
          <rect
            x={TRACK_X}
            y={64}
            width={TRACK_W}
            height="48"
            rx="10"
            fill="#ffffff"
            stroke={done ? '#10b981' : '#94a3b8'}
            strokeWidth={done ? '3' : '2.2'}
            strokeDasharray={done ? undefined : '6 4'}
          />

          {/* Placed ropes snapped cleanly end-to-end */}
          {placed.map((seg) => (
            <g key={seg.idx}>
              <rect
                x={seg.x}
                y={66}
                width={seg.w}
                height="44"
                rx="6"
                fill={seg.meta.fill}
                stroke={seg.meta.stroke}
                strokeWidth="2"
              />
              {/* Subtle braided rope sheen */}
              <line
                x1={seg.x + 6}
                y1={76}
                x2={seg.x + seg.w - 6}
                y2={76}
                stroke={seg.meta.stripe}
                strokeWidth="3"
                strokeDasharray="10 8"
                strokeLinecap="round"
                opacity="0.7"
              />
              {/* Label */}
              <text
                x={seg.x + seg.w / 2}
                y={95}
                textAnchor="middle"
                fontSize={seg.len === 100 ? '12' : '14'}
                fontWeight="800"
                fill="#ffffff"
                fontFamily="ui-monospace, monospace"
              >
                {seg.len} m
              </text>
            </g>
          ))}

          {/* Celebratory sparkles when exact 1 km */}
          {done && (
            <g fill="#f59e0b">
              <circle cx="110" cy="30" r="5" />
              <circle cx="240" cy="24" r="4" fill="#10b981" />
              <circle cx="360" cy="20" r="6" />
              <circle cx="480" cy="26" r="4.5" fill="#10b981" />
              <circle cx="615" cy="30" r="5" />
              <text x="360" y="34" textAnchor="middle" fontSize="14" fontWeight="800" fill="#047857">
                ★ EXACTLY 1 KILOMETRE! ★
              </text>
            </g>
          )}
        </svg>
      </Scene>

      {/* Big rope buttons */}
      <div className="flex flex-wrap items-center justify-center gap-2">
        {ROPE_OPTIONS.map((opt) => (
          <button
            key={opt.len}
            type="button"
            onClick={() => addRope(opt.len)}
            className="cursor-pointer rounded-xl border-2 px-4 py-2.5 text-sm font-extrabold text-white shadow-xs transition-transform"
            style={{ backgroundColor: opt.fill, borderColor: opt.stroke }}
          >
            + {opt.label}
          </button>
        ))}
        <Pill onClick={undo} disabled={ropes.length === 0}>
          <span className="inline-flex items-center gap-1">
            <Undo2 className="h-3.5 w-3.5" aria-hidden="true" /> Undo
          </span>
        </Pill>
        <Pill onClick={clear} disabled={ropes.length === 0}>
          <span className="inline-flex items-center gap-1">
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" /> Clear
          </span>
        </Pill>
      </div>

      {oops ? (
        <CoachTip tone="oops" title="Too long">
          {oops}
        </CoachTip>
      ) : done ? (
        <CoachTip tone="aha" title="1 km">
          <strong>{summarizeRopes(ropes)} = 1,000 m = 1 km</strong>
        </CoachTip>
      ) : null}
    </div>
  );
}

function RaceTab() {
  const [showWater, setShowWater] = useState(true);
  const [showHelpers, setShowHelpers] = useState(false);
  const [showFlags, setShowFlags] = useState(false);
  const [waterTrap, setWaterTrap] = useState(false);

  const TRACK_X = 50;
  const TRACK_W = 620;
  const toX = (m) => TRACK_X + (m / 3000) * TRACK_W;

  const waterStops = [500, 1000, 1500, 2000, 2500, 3000];
  const helperStops = [300, 600, 900, 1200, 1500, 1800, 2100, 2400, 2700, 3000];
  const flagStops = Array.from({ length: 60 }, (_, i) => (i + 1) * 50); // 50..3000, 30 red + 30 blue

  return (
    <div className="flex flex-col gap-3">
      <Scene className="p-2 sm:p-3">
        {/* Mandatory prominent rule pill inside the scene */}
        <div className="mb-2 flex flex-wrap items-center justify-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full border-2 border-teal-700 bg-teal-700 px-3.5 py-1 text-xs font-extrabold text-white shadow-xs">
            Include 3,000 m, exclude 0 m
          </span>
          {showFlags && (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-rose-300 bg-rose-50 px-3 py-1 text-xs font-bold text-rose-900">
              <span className="inline-block h-2.5 w-2.5 rounded-full bg-rose-500" />
              30 red +{' '}
              <span className="inline-block h-2.5 w-2.5 rounded-full bg-sky-600" />
              30 blue = 60 flags
            </span>
          )}
        </div>

        <svg viewBox="0 0 720 260" className="block w-full h-auto" role="img" aria-label="3 km race track from 0 m to 3,000 m with Sheena and Jennifer">
          <rect x="0" y="0" width="720" height="260" rx="12" fill="#f8fafc" />

          {/* Start zone label */}
          <text x={TRACK_X} y="24" textAnchor="middle" fontSize="11" fontWeight="800" fill="#64748b">
            START (Skip!)
          </text>
          {/* Finish banner */}
          <rect x={TRACK_X + TRACK_W - 44} y="8" width="88" height="22" rx="11" fill="#047857" />
          <text x={TRACK_X + TRACK_W} y="23" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#ffffff">
            FINISH ✓
          </text>

          {/* Race track lanes */}
          <rect x={TRACK_X} y="102" width={TRACK_W} height="74" rx="10" fill="#fde68a" stroke="#d97706" strokeWidth="2" />
          <line x1={TRACK_X} y1="139" x2={TRACK_X + TRACK_W} y2="139" stroke="#f59e0b" strokeWidth="2" strokeDasharray="10 8" />

          {/* Checkered finish line */}
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <rect
              key={i}
              x={TRACK_X + TRACK_W - 4}
              y={104 + i * 11.6}
              width="8"
              height="11.6"
              fill={i % 2 === 0 ? '#0f172a' : '#ffffff'}
            />
          ))}

          {/* Dashed start line */}
          <line x1={TRACK_X} y1="98" x2={TRACK_X} y2="180" stroke="#64748b" strokeWidth="3" strokeDasharray="5 4" />

          {/* 500 m tick labels */}
          {[0, 500, 1000, 1500, 2000, 2500, 3000].map((m) => {
            const x = toX(m);
            return (
              <g key={m}>
                <line x1={x} y1="176" x2={x} y2="186" stroke="#475569" strokeWidth="2" />
                <text
                  x={x}
                  y="202"
                  textAnchor="middle"
                  fontSize="11.5"
                  fontWeight="800"
                  fill={m === 0 ? '#64748b' : m === 3000 ? '#047857' : '#0f172a'}
                  fontFamily="ui-monospace, monospace"
                >
                  {m === 3000 ? '3,000 m' : m === 0 ? '0 m' : fmtIN(m)}
                </text>
                {m === 3000 && (
                  <text x={x} y="216" textAnchor="middle" fontSize="10" fontWeight="700" fill="#047857">
                    (3 km)
                  </text>
                )}
              </g>
            );
          })}

          {/* Runners: Sheena & Jennifer */}
          <KidFigure x={TRACK_X - 18} y={136} height={46} shirt="#0d9488" label="Sheena" />
          <text x={TRACK_X - 18} y="232" textAnchor="middle" fontSize="10" fontWeight="700" fill="#0f766e">
            Sheena
          </text>
          <KidFigure x={TRACK_X - 18} y={176} height={44} shirt="#db2777" label="Jennifer" />
          <text x={TRACK_X - 18} y="246" textAnchor="middle" fontSize="10" fontWeight="700" fill="#be185d">
            Jennifer
          </text>

          {/* Flags every 50 m (60 flags: 30 red, 30 blue) — raised above water circles */}
          {showFlags && (
            <g>
              {flagStops.map((m, idx) => {
                const x = toX(m);
                const isRed = idx % 2 === 0; // 50 m red, 100 m blue ...
                const fill = isRed ? '#e11d48' : '#0284c7';
                return (
                  <g key={m}>
                    <line x1={x} y1="44" x2={x} y2="100" stroke="#64748b" strokeWidth="1" />
                    <polygon points={`${x},44 ${x + 7.5},49 ${x},54`} fill={fill} />
                  </g>
                );
              })}
            </g>
          )}

          {/* Water stations every 500 m (6 stations) */}
          {showWater && (
            <g>
              {waterStops.map((m, idx) => {
                const x = toX(m);
                return (
                  <g key={m}>
                    <line x1={x} y1="90" x2={x} y2="104" stroke="#0284c7" strokeWidth="2" />
                    <circle cx={x} cy="84" r="12" fill="#e0f2fe" stroke="#0284c7" strokeWidth="2" />
                    <text x={x} y="88" textAnchor="middle" fontSize="10" fontWeight="800" fill="#0369a1" fontFamily="ui-monospace, monospace">
                      W{idx + 1}
                    </text>
                  </g>
                );
              })}
            </g>
          )}

          {/* Trap warning marker at 0 m */}
          {waterTrap && (
            <g>
              <circle cx={TRACK_X} cy="84" r="15" fill="#fef3c7" stroke="#d97706" strokeWidth="2.5" strokeDasharray="4 2" />
              <text x={TRACK_X} y="88" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#92400e">
                W?
              </text>
              <line x1={TRACK_X - 10} y1="74" x2={TRACK_X + 10} y2="94" stroke="#dc2626" strokeWidth="3" strokeLinecap="round" />
            </g>
          )}

          {/* Helpers every 300 m (10 helpers) */}
          {showHelpers && (
            <g>
              {helperStops.map((m, idx) => {
                const x = toX(m);
                return (
                  <g key={m}>
                    <circle cx={x} cy="158" r="10.5" fill="#ffedd5" stroke="#c2410c" strokeWidth="2" />
                    <text x={x} y="162" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#9a3412" fontFamily="ui-monospace, monospace">
                      H{idx + 1}
                    </text>
                  </g>
                );
              })}
            </g>
          )}

          {/* Bottom live count strip */}
          <g transform="translate(360, 236)">
            <rect x="-245" y="-14" width="490" height="28" rx="14" fill="#ffffff" stroke="#e2e8f0" strokeWidth="1.5" />
            <text x="0" y="4" textAnchor="middle" fontSize="12" fontWeight="700" fill="#334155" fontFamily="ui-monospace, monospace">
              {[
                showWater ? 'Water: 3,000÷500 = 6' : null,
                showHelpers ? 'Helpers: 3,000÷300 = 10' : null,
                showFlags ? 'Flags: 3,000÷50 = 60 (30R+30B)' : null,
              ]
                .filter(Boolean)
                .join('   ·   ') || 'Toggle Water, Helpers, or Flags below'}
            </text>
          </g>
        </svg>
      </Scene>

      <div className="flex flex-wrap items-center justify-center gap-2">
        <Pill active={showWater} onClick={() => setShowWater((v) => !v)}>
          <span className="inline-flex items-center gap-1.5">
            <Droplets className="h-3.5 w-3.5" aria-hidden="true" /> Water (500 m → 6)
          </span>
        </Pill>
        <Pill active={showHelpers} onClick={() => setShowHelpers((v) => !v)}>
          <span className="inline-flex items-center gap-1.5">
            <HandHeart className="h-3.5 w-3.5" aria-hidden="true" /> Helpers (300 m → 10)
          </span>
        </Pill>
        <Pill active={showFlags} onClick={() => setShowFlags((v) => !v)}>
          <span className="inline-flex items-center gap-1.5">
            <Flag className="h-3.5 w-3.5" aria-hidden="true" /> Flags (50 m → 60)
          </span>
        </Pill>
        <Pill
          active={waterTrap}
          onClick={() => setWaterTrap((v) => !v)}
          className={waterTrap ? '' : 'border-amber-300 bg-amber-50 text-amber-900 hover:bg-amber-100'}
        >
          Put water at 0 m too?
        </Pill>
      </div>

      {waterTrap && (
        <CoachTip tone="oops" title="Oops">
          Exclude 0 m → <strong>3,000 ÷ 500 = 6</strong> (not 7).
        </CoachTip>
      )}
    </div>
  );
}

function TrainTab() {
  const [selected, setSelected] = useState([5, 6]); // Visakhapatnam -> Vijayawada = 350 km

  const count = VIVEK_STATIONS.length;
  const RAIL_X = 56;
  const RAIL_W = 628;
  const stationX = (i) => RAIL_X + (i / (count - 1)) * RAIL_W;

  function pickStation(idx) {
    setSelected((prev) => {
      if (prev.length === 0) return [idx];
      if (prev.length === 1) {
        if (prev[0] === idx) return prev;
        return [prev[0], idx];
      }
      return [idx];
    });
  }

  const hasPair = selected.length === 2;
  const lowIdx = hasPair ? Math.min(selected[0], selected[1]) : selected[0] ?? 0;
  const highIdx = hasPair ? Math.max(selected[0], selected[1]) : selected[0] ?? 0;
  const fromSt = VIVEK_STATIONS[lowIdx];
  const toSt = VIVEK_STATIONS[highIdx];
  const diffKm = toSt.km - fromSt.km;

  const midX = (stationX(lowIdx) + stationX(highIdx)) / 2;

  return (
    <div className="flex flex-col gap-3">
      <Scene className="p-2 sm:p-3">
        <div className="mb-1 flex flex-wrap items-center justify-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-teal-200 bg-teal-50 px-3 py-1 text-xs font-bold text-teal-900">
            <TrainFront className="h-3.5 w-3.5" aria-hidden="true" />
            Vivek Express · Pick 2 stations
          </span>
          <span className="rounded-full border border-slate-200 bg-white px-2.5 py-0.5 text-[11px] font-semibold text-slate-600">
            Not to scale — subtract km
          </span>
        </div>

        <svg viewBox="0 0 740 245" className="block w-full h-auto" role="img" aria-label="Vivek Express stations from Dibrugarh 0 km to Kanniyakumari 4,187 km">
          <rect x="0" y="0" width="740" height="245" rx="12" fill="#f8fafc" />

          {/* Track sleepers */}
          {Array.from({ length: 42 }, (_, i) => {
            const x = RAIL_X + (i / 41) * RAIL_W;
            return <line key={i} x1={x} y1="115" x2={x} y2="129" stroke="#cbd5e1" strokeWidth="3" strokeLinecap="round" />;
          })}

          {/* Base rail */}
          <line x1={RAIL_X} y1="122" x2={RAIL_X + RAIL_W} y2="122" stroke="#94a3b8" strokeWidth="6" strokeLinecap="round" />

          {/* Highlighted stretch rail */}
          {hasPair && (
            <g>
              <line
                x1={stationX(lowIdx)}
                y1="122"
                x2={stationX(highIdx)}
                y2="122"
                stroke="#5eead4"
                strokeWidth="16"
                strokeLinecap="round"
                opacity="0.5"
              />
              <line
                x1={stationX(lowIdx)}
                y1="122"
                x2={stationX(highIdx)}
                y2="122"
                stroke="#0f766e"
                strokeWidth="7"
                strokeLinecap="round"
              />
              {/* Little flat-vector train icon centered on stretch */}
              <g transform={`translate(${midX}, 98)`}>
                <rect x="-22" y="-12" width="44" height="22" rx="6" fill="#0f766e" stroke="#115e59" strokeWidth="1.8" />
                <rect x="-15" y="-7" width="9" height="7" rx="1.5" fill="#bae6fd" />
                <rect x="-3" y="-7" width="9" height="7" rx="1.5" fill="#bae6fd" />
                <rect x="9" y="-7" width="8" height="7" rx="1.5" fill="#fde047" />
                <circle cx="-12" cy="11" r="4" fill="#1e293b" />
                <circle cx="12" cy="11" r="4" fill="#1e293b" />
              </g>
            </g>
          )}

          {/* Stations with alternating above/below boards so zero overlap */}
          {VIVEK_STATIONS.map((st, idx) => {
            const x = stationX(idx);
            const above = idx % 2 === 0;
            const isEnd = selected.includes(idx);
            const inSpan = hasPair && idx > lowIdx && idx < highIdx;
            const boardY = above ? 30 : 158;
            const lineY1 = above ? 72 : 132;
            const lineY2 = above ? 112 : 158;
            const shortName = st.name.replace(' Road', '').replace(' JN', '');

            return (
              <g
                key={st.id}
                onClick={() => pickStation(idx)}
                className="cursor-pointer"
                role="button"
                tabIndex={0}
                aria-label={`${st.name}, ${fmtIN(st.km)} km from Dibrugarh`}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    pickStation(idx);
                  }
                }}
              >
                {/* Connector stem */}
                <line x1={x} y1={lineY1} x2={x} y2={lineY2} stroke={isEnd ? '#0f766e' : '#94a3b8'} strokeWidth={isEnd ? '2.5' : '1.5'} />

                {/* Station board */}
                <rect
                  x={x - 52}
                  y={boardY}
                  width="104"
                  height="42"
                  rx="8"
                  fill={isEnd ? '#0f766e' : inSpan ? '#ccfbf1' : '#ffffff'}
                  stroke={isEnd ? '#115e59' : inSpan ? '#0d9488' : '#cbd5e1'}
                  strokeWidth={isEnd ? '2.4' : '1.5'}
                />
                <text
                  x={x}
                  y={boardY + 17}
                  textAnchor="middle"
                  fontSize="10.5"
                  fontWeight="800"
                  fill={isEnd ? '#ffffff' : '#0f172a'}
                >
                  {shortName}
                </text>
                <text
                  x={x}
                  y={boardY + 34}
                  textAnchor="middle"
                  fontSize="11.5"
                  fontWeight="800"
                  fill={isEnd ? '#fef08a' : '#0f766e'}
                  fontFamily="ui-monospace, monospace"
                >
                  {fmtIN(st.km)} km
                </text>

                {/* Rail node circle + wide touch target */}
                <circle cx={x} cy="122" r="22" fill="transparent" />
                <circle
                  cx={x}
                  cy="122"
                  r={isEnd ? '9' : '6.5'}
                  fill={isEnd ? '#f59e0b' : inSpan ? '#0d9488' : '#ffffff'}
                  stroke={isEnd ? '#92400e' : '#0f766e'}
                  strokeWidth="2.8"
                />
              </g>
            );
          })}
        </svg>
      </Scene>

      {/* Quick preset chips */}
      <div className="flex flex-wrap items-center justify-center gap-2">
        {TRAIN_PRESETS.map((pr) => {
          const active = hasPair && lowIdx === pr.a && highIdx === pr.b;
          return (
            <Pill key={pr.id} active={active} onClick={() => setSelected([pr.a, pr.b])}>
              {pr.label}
            </Pill>
          );
        })}
      </div>

      {/* Exact subtraction readout */}
      {hasPair && (
        <CoachTip tone="aha" title="Distance">
          <span className="font-mono font-bold">
            {fmtIN(toSt.km)} − {fmtIN(fromSt.km)} = {fmtIN(diffKm)} km
          </span>{' '}
          ({fromSt.name} → {toSt.name})
        </CoachTip>
      )}
    </div>
  );
}

export default function S03BuildKmRaceSim() {
  const [tab, setTab] = useState('paths');

  return (
    <LabShell>
      <div className="flex flex-wrap items-center justify-center gap-2">
        {TABS.map((t) => (
          <Pill key={t.id} active={tab === t.id} onClick={() => setTab(t.id)}>
            {t.label}
          </Pill>
        ))}
      </div>

      {tab === 'paths' && <PathsTab />}
      {tab === 'build' && <BuildKmTab />}
      {tab === 'race' && <RaceTab />}
      {tab === 'train' && <TrainTab />}
    </LabShell>
  );
}
