import { useState } from 'react';
import { CheckCircle2, Footprints, RotateCcw, Save, Sparkles } from 'lucide-react';
import { LabShell, Pill, Scene, SliderControl } from '../../Class6Maths/Chapter01/sims/MathUI';
import { AreaFenceLegend, CoachTip } from './Ch11Art';
import { fmtIN } from './ch11Configs';

const TABS = [
  { id: 'lace', label: 'Quilt Lace' },
  { id: 'twocolour', label: 'Two-Colour Lace' },
  { id: 'equalsides', label: 'Equal Sides' },
  { id: 'target', label: 'Target 26 / 18 cm' },
];

const QUILT_W = 14;
const QUILT_H = 6;
const QUILT_PERIM = 2 * (QUILT_W + QUILT_H); // 40 units

// Returns polyline points for the slice [startUnit, endUnit] walking clockwise from top-left
function traceRectSliceCW(x, y, w, h, startUnit, endUnit, unitPx) {
  const segs = [
    { len: w, dx: 1, dy: 0 },
    { len: h, dx: 0, dy: 1 },
    { len: w, dx: -1, dy: 0 },
    { len: h, dx: 0, dy: -1 },
  ];
  let pos = 0;
  let cx = x;
  let cy = y;
  const pts = [];
  for (const s of segs) {
    const segStart = pos;
    const segEnd = pos + s.len;
    const lo = Math.max(startUnit, segStart);
    const hi = Math.min(endUnit, segEnd);
    if (hi > lo) {
      const p1x = cx + s.dx * (lo - segStart) * unitPx;
      const p1y = cy + s.dy * (lo - segStart) * unitPx;
      const p2x = cx + s.dx * (hi - segStart) * unitPx;
      const p2y = cy + s.dy * (hi - segStart) * unitPx;
      if (pts.length === 0) pts.push([p1x, p1y]);
      pts.push([p2x, p2y]);
    }
    cx += s.dx * s.len * unitPx;
    cy += s.dy * s.len * unitPx;
    pos = segEnd;
  }
  return pts;
}

// Returns polyline points walking counter-clockwise from top-right so extra lace dangles cleanly right
function traceRectFromTopRightCCW(x, y, w, h, units, unitPx) {
  const segs = [
    { len: w, dx: -1, dy: 0 },
    { len: h, dx: 0, dy: 1 },
    { len: w, dx: 1, dy: 0 },
    { len: h, dx: 0, dy: -1 },
  ];
  let rem = Math.max(0, Math.min(2 * (w + h), units));
  let cx = x + w * unitPx;
  let cy = y;
  const pts = [[cx, cy]];
  for (const s of segs) {
    if (rem <= 0) break;
    const take = Math.min(rem, s.len);
    cx += s.dx * take * unitPx;
    cy += s.dy * take * unitPx;
    pts.push([cx, cy]);
    rem -= take;
  }
  return pts;
}

function ptsToD(pts) {
  return pts.map(([px, py], i) => `${i === 0 ? 'M' : 'L'} ${px.toFixed(1)} ${py.toFixed(1)}`).join(' ');
}

function ptsToPoints(pts) {
  return pts.map(([px, py]) => `${px.toFixed(1)},${py.toFixed(1)}`).join(' ');
}

function PatchworkBg({ x, y, cols, rows, cellW, cellH }) {
  const palette = ['#fef3c7', '#e0f2fe', '#dcfce7', '#ffe4e6'];
  const cells = [];
  for (let r = 0; r < rows; r += 1) {
    for (let c = 0; c < cols; c += 1) {
      cells.push(
        <rect
          key={`${r}-${c}`}
          x={x + c * cellW}
          y={y + r * cellH}
          width={cellW}
          height={cellH}
          fill={palette[(r + c) % palette.length]}
          stroke="#cbd5e1"
          strokeWidth="0.7"
          opacity="0.78"
        />
      );
    }
  }
  return <g>{cells}</g>;
}

// ---------- TAB 1: Quilt Lace ----------
function QuiltLaceTab() {
  const [reel, setReel] = useState(null);
  const unitPx = 25;
  const qx = 112;
  const qy = 64;
  const qw = QUILT_W * unitPx; // 350
  const qh = QUILT_H * unitPx; // 150

  const reels = [
    { id: 25, label: 'Blue 25 units', swatch: 'bg-blue-600', stroke: '#2563eb', text: 'text-blue-800', border: 'border-blue-300', bg: 'bg-blue-50' },
    { id: 40, label: 'Red 40 units', swatch: 'bg-rose-600', stroke: '#e11d48', text: 'text-rose-800', border: 'border-rose-300', bg: 'bg-rose-50' },
    { id: 50, label: 'Green 50 units', swatch: 'bg-emerald-600', stroke: '#059669', text: 'text-emerald-800', border: 'border-emerald-300', bg: 'bg-emerald-50' },
  ];

  const active = reels.find((r) => r.id === reel) || null;
  const wrappedPts = active ? traceRectFromTopRightCCW(qx, qy, QUILT_W, QUILT_H, active.id, unitPx) : [];
  const gapPts =
    active && active.id < QUILT_PERIM
      ? (() => {
          const segs = [
            { len: QUILT_W, dx: -1, dy: 0 },
            { len: QUILT_H, dx: 0, dy: 1 },
            { len: QUILT_W, dx: 1, dy: 0 },
            { len: QUILT_H, dx: 0, dy: -1 },
          ];
          let pos = 0;
          let cx = qx + qw;
          let cy = qy;
          const out = [];
          for (const s of segs) {
            const lo = Math.max(active.id, pos);
            const hi = Math.min(QUILT_PERIM, pos + s.len);
            if (hi > lo) {
              const p1x = cx + s.dx * (lo - pos) * unitPx;
              const p1y = cy + s.dy * (lo - pos) * unitPx;
              const p2x = cx + s.dx * (hi - pos) * unitPx;
              const p2y = cy + s.dy * (hi - pos) * unitPx;
              if (out.length === 0) out.push([p1x, p1y]);
              out.push([p2x, p2y]);
            }
            cx += s.dx * s.len * unitPx;
            cy += s.dy * s.len * unitPx;
            pos += s.len;
          }
          return out;
        })()
      : [];

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center justify-center gap-2">
        {reels.map((r) => {
          const isSel = reel === r.id;
          return (
            <button
              key={r.id}
              type="button"
              onClick={() => setReel(r.id)}
              className={`inline-flex cursor-pointer items-center gap-2 rounded-full border-2 px-4 py-2 text-xs font-bold transition-all sm:text-sm ${
                isSel
                  ? `${r.border} ${r.bg} ${r.text} shadow-sm ring-2 ring-slate-200`
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
              }`}
            >
              <span className={`h-3 w-3 rounded-full ${r.swatch}`} aria-hidden="true" />
              {r.label}
            </button>
          );
        })}
      </div>

      <Scene className="p-2 sm:p-3">
        <svg viewBox="0 0 640 272" className="mx-auto block h-auto w-full max-w-[640px]" role="img" aria-label="Practice quilt outline 14 by 6 units with lace wrap">
          <text x={qx + qw / 2} y={24} textAnchor="middle" fontSize="13" fontWeight="700" fill="#334155">
            Practice outline (14 × 6 · border = 40)
          </text>

          <PatchworkBg x={qx} y={qy} cols={QUILT_W} rows={QUILT_H} cellW={unitPx} cellH={unitPx} />
          <rect x={qx} y={qy} width={qw} height={qh} fill="none" stroke="#94a3b8" strokeWidth="3" rx="2" />

          {/* Dimension labels placed cleanly inside white pills */}
          <g>
            <rect x={qx + qw / 2 - 36} y={qy + 6} width="72" height="20" rx="10" fill="white" fillOpacity="0.92" />
            <text x={qx + qw / 2} y={qy + 20} textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#475569">
              14 units
            </text>
            <rect x={qx + qw / 2 - 36} y={qy + qh - 26} width="72" height="20" rx="10" fill="white" fillOpacity="0.92" />
            <text x={qx + qw / 2} y={qy + qh - 12} textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#475569">
              14 units
            </text>
            <rect x={qx + 6} y={qy + qh / 2 - 10} width="54" height="20" rx="10" fill="white" fillOpacity="0.92" />
            <text x={qx + 33} y={qy + qh / 2 + 4} textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#475569">
              6 units
            </text>
            <rect x={qx + qw - 60} y={qy + qh / 2 - 10} width="54" height="20" rx="10" fill="white" fillOpacity="0.92" />
            <text x={qx + qw - 33} y={qy + qh / 2 + 4} textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#475569">
              6 units
            </text>
          </g>

          {/* Gap highlight for short lace (Blue 25) */}
          {gapPts.length >= 2 && (
            <g>
              <path
                d={ptsToD(gapPts)}
                fill="none"
                stroke="#f59e0b"
                strokeWidth="7"
                strokeDasharray="10 7"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <rect x={qx + qw / 2 - 66} y={qy + qh / 2 - 14} width="132" height="28" rx="14" fill="#fef3c7" stroke="#f59e0b" strokeWidth="1.5" />
              <text x={qx + qw / 2} y={qy + qh / 2 + 4} textAnchor="middle" fontSize="12" fontWeight="800" fill="#92400e">
                Gap: 15 units bare
              </text>
            </g>
          )}

          {/* Wrapped lace ribbon */}
          {wrappedPts.length >= 2 && active && (
            <path
              d={ptsToD(wrappedPts)}
              fill="none"
              stroke={active.stroke}
              strokeWidth="7"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          )}

          {/* Extra dangling tail for Green 50 */}
          {active && active.id === 50 && (
            <g>
              <path
                d="M 462 64 C 492 64, 492 98, 522 98 C 552 98, 552 64, 582 64 C 594 64, 602 74, 608 88"
                fill="none"
                stroke="#059669"
                strokeWidth="7"
                strokeLinecap="round"
                strokeDasharray="10 0"
              />
              <rect x={480} y={110} width="124" height="26" rx="13" fill="#dcfce7" stroke="#10b981" strokeWidth="1.5" />
              <text x={542} y={127} textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#065f46">
                +10 extra dangling!
              </text>
              <circle cx={462} cy={64} r="6" fill="#065f46" stroke="white" strokeWidth="2" />
            </g>
          )}

          {/* Exact fit bow for Red 40 */}
          {active && active.id === 40 && (
            <g>
              <circle cx={qx + qw} cy={qy} r="8" fill="#e11d48" stroke="white" strokeWidth="2.5" />
              <rect x={qx + qw / 2 - 74} y={qy + qh / 2 - 15} width="148" height="30" rx="15" fill="#ffe4e6" stroke="#e11d48" strokeWidth="1.5" />
              <text x={qx + qw / 2} y={qy + qh / 2 + 5} textAnchor="middle" fontSize="12.5" fontWeight="800" fill="#9f1239">
                EXACT fit! 0 extra
              </text>
            </g>
          )}

          {/* Start pin */}
          <g>
            <circle cx={qx + qw} cy={qy} r="4.5" fill={active ? active.stroke : '#475569'} stroke="white" strokeWidth="1.5" />
            <text x={qx + qw + 10} y={qy - 10} fontSize="11" fontWeight="700" fill="#475569">
              Start
            </text>
          </g>

          {/* Bottom live math readout */}
          <text x={320} y={248} textAnchor="middle" fontSize="12.5" fontWeight="700" fill="#334155">
            {active
              ? active.id === 25
                ? '25 + 15 gap = 40 units'
                : active.id === 40
                ? '14 + 6 + 14 + 6 = 40 · 0 extra'
                : '40 + 10 extra = 50 units'
              : 'Border = 40 units'}
          </text>
        </svg>
      </Scene>

      {active?.id === 25 && (
        <CoachTip tone="oops">Too short — 15 units gap.</CoachTip>
      )}
      {active?.id === 40 && (
        <CoachTip tone="aha">Exact fit — 0 extra.</CoachTip>
      )}
      {active?.id === 50 && (
        <CoachTip tone="oops">10 extra left over (exact = 0 extra).</CoachTip>
      )}
    </div>
  );
}

// ---------- TAB 2: Two-Colour Lace ----------
function TwoColourLaceTab() {
  const [rose, setRose] = useState(14);
  const teal = QUILT_PERIM - rose;

  const unitPx = 25;
  const qx = 145;
  const qy = 44;
  const qw = QUILT_W * unitPx; // 350
  const qh = QUILT_H * unitPx; // 150

  const rosePts = traceRectSliceCW(qx, qy, QUILT_W, QUILT_H, 0, rose, unitPx);
  const tealPts = traceRectSliceCW(qx, qy, QUILT_W, QUILT_H, rose, QUILT_PERIM, unitPx);
  const seam = rosePts[rosePts.length - 1] || [qx, qy];

  const barX = 95;
  const barW = 450;
  const roseBarW = (rose / QUILT_PERIM) * barW;
  const tealBarW = (teal / QUILT_PERIM) * barW;

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-col gap-2">
        <SliderControl
          label="Rose Lace"
          value={rose}
          min={1}
          max={39}
          step={1}
          onChange={setRose}
          displayValue={`${rose} units`}
        />
        <div className="flex flex-wrap items-center justify-center gap-2">
          {[
            { label: 'Half & Half (20 + 20)', val: 20 },
            { label: 'Long Side (14 + 26)', val: 14 },
            { label: 'Short Side (6 + 34)', val: 6 },
          ].map((preset) => (
            <Pill key={preset.val} active={rose === preset.val} onClick={() => setRose(preset.val)}>
              {preset.label}
            </Pill>
          ))}
        </div>
      </div>

      <Scene className="p-2 sm:p-3">
        <svg viewBox="0 0 640 282" className="mx-auto block h-auto w-full max-w-[640px]" role="img" aria-label={`Two-colour lace: ${rose} rose plus ${teal} teal equals 40 units`}>
          <text x={320} y={24} textAnchor="middle" fontSize="13" fontWeight="700" fill="#334155">
            Rose ({rose}) + Teal ({teal}) = 40 units
          </text>

          <PatchworkBg x={qx} y={qy} cols={QUILT_W} rows={QUILT_H} cellW={unitPx} cellH={unitPx} />

          {/* Rose segment */}
          <path
            d={ptsToD(rosePts)}
            fill="none"
            stroke="#e11d48"
            strokeWidth="8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Teal segment */}
          <path
            d={ptsToD(tealPts)}
            fill="none"
            stroke="#0f766e"
            strokeWidth="8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Center live sum */}
          <rect x={qx + qw / 2 - 96} y={qy + qh / 2 - 18} width="192" height="36" rx="18" fill="white" fillOpacity="0.95" stroke="#cbd5e1" strokeWidth="1.5" />
          <text x={qx + qw / 2} y={qy + qh / 2 + 5} textAnchor="middle" fontSize="14" fontWeight="800" fill="#0f172a">
            <tspan fill="#be123c">{rose}</tspan>
            <tspan fill="#475569"> + </tspan>
            <tspan fill="#0f766e">{teal}</tspan>
            <tspan fill="#475569"> = 40 units</tspan>
          </text>

          {/* Start & seam dots */}
          <circle cx={qx} cy={qy} r="5.5" fill="#0f172a" stroke="white" strokeWidth="2" />
          <text x={qx - 10} y={qy - 8} textAnchor="end" fontSize="10.5" fontWeight="700" fill="#334155">
            Start
          </text>
          <circle cx={seam[0]} cy={seam[1]} r="6.5" fill="#f59e0b" stroke="white" strokeWidth="2" />

          {/* Proportional 40-unit ribbon bar */}
          <text x={320} y={222} textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#475569">
            Total = 40 units
          </text>
          <rect x={barX} y={232} width={Math.max(roseBarW, 4)} height={22} rx="4" fill="#e11d48" />
          <rect x={barX + roseBarW} y={232} width={Math.max(tealBarW, 4)} height={22} rx="4" fill="#0f766e" />
          <rect x={barX} y={232} width={barW} height={22} rx="4" fill="none" stroke="#334155" strokeWidth="1.2" />

          {roseBarW >= 48 && (
            <text x={barX + roseBarW / 2} y={247} textAnchor="middle" fontSize="11" fontWeight="800" fill="white">
              Rose {rose}
            </text>
          )}
          {tealBarW >= 48 && (
            <text x={barX + roseBarW + tealBarW / 2} y={247} textAnchor="middle" fontSize="11" fontWeight="800" fill="white">
              Teal {teal}
            </text>
          )}
          <text x={barX} y={268} textAnchor="start" fontSize="10.5" fontWeight="700" fill="#be123c">
            Rose: {fmtIN(rose)} units
          </text>
          <text x={barX + barW} y={268} textAnchor="end" fontSize="10.5" fontWeight="700" fill="#0f766e">
            Teal: {fmtIN(teal)} units
          </text>
        </svg>
      </Scene>

      {rose === teal && (
        <CoachTip tone="aha">Half &amp; half: 20 + 20 = 40.</CoachTip>
      )}
    </div>
  );
}

// ---------- TAB 3: Equal Sides ----------
const EQUAL_SHAPES = [
  {
    id: 'pentagon',
    label: 'Pentagon (4 cm)',
    sides: 5,
    total: 20,
    formula: '5 × 4 cm = 20 cm',
    note: '5 equal sides.',
    build: () => {
      const cx = 320;
      const cy = 144;
      const r = 92;
      const verts = Array.from({ length: 5 }, (_, i) => {
        const a = ((-90 + i * 72) * Math.PI) / 180;
        return [cx + r * Math.cos(a), cy + r * Math.sin(a)];
      });
      const edges = verts.map((p1, i) => {
        const p2 = verts[(i + 1) % 5];
        const mx = (p1[0] + p2[0]) / 2;
        const my = (p1[1] + p2[1]) / 2;
        const dx = mx - cx;
        const dy = my - cy;
        const len = Math.hypot(dx, dy) || 1;
        return { p1, p2, lenCm: 4, lx: mx + (dx / len) * 26, ly: my + (dy / len) * 26, color: '#0f766e' };
      });
      return { verts: [verts], edges, centreLabel: null };
    },
  },
  {
    id: 'bowtie',
    label: 'Bowtie (5 cm)',
    sides: 6,
    total: 30,
    formula: '6 × 5 cm = 30 cm',
    note: '1 shared centre point.',
    build: () => {
      const cx = 320;
      const cy = 128;
      const dx = 88;
      const dy = 51;
      const LT = [cx - dx, cy - dy];
      const LB = [cx - dx, cy + dy];
      const RT = [cx + dx, cy - dy];
      const RB = [cx + dx, cy + dy];
      const C = [cx, cy];
      const edges = [
        { p1: LT, p2: LB, lenCm: 5, lx: cx - dx - 28, ly: cy + 4, color: '#0f766e' },
        { p1: LB, p2: C, lenCm: 5, lx: (LB[0] + C[0]) / 2 - 10, ly: (LB[1] + C[1]) / 2 + 20, color: '#0f766e' },
        { p1: C, p2: RT, lenCm: 5, lx: (C[0] + RT[0]) / 2 + 10, ly: (C[1] + RT[1]) / 2 - 16, color: '#0f766e' },
        { p1: RT, p2: RB, lenCm: 5, lx: cx + dx + 28, ly: cy + 4, color: '#0f766e' },
        { p1: RB, p2: C, lenCm: 5, lx: (RB[0] + C[0]) / 2 + 10, ly: (RB[1] + C[1]) / 2 + 20, color: '#0f766e' },
        { p1: C, p2: LT, lenCm: 5, lx: (C[0] + LT[0]) / 2 - 10, ly: (C[1] + LT[1]) / 2 - 16, color: '#0f766e' },
      ];
      return { verts: [[LT, LB, C], [C, RT, RB]], edges, centreLabel: { x: cx, y: cy } };
    },
  },
  {
    id: 'square',
    label: 'Square (5 × 5 cm)',
    sides: 4,
    total: 20,
    formula: '4 × 5 cm = 20 cm',
    note: '4 equal sides.',
    build: () => {
      const x = 248;
      const y = 66;
      const s = 144;
      const TL = [x, y];
      const TR = [x + s, y];
      const BR = [x + s, y + s];
      const BL = [x, y + s];
      const edges = [
        { p1: TL, p2: TR, lenCm: 5, lx: x + s / 2, ly: y - 16, color: '#0f766e' },
        { p1: TR, p2: BR, lenCm: 5, lx: x + s + 28, ly: y + s / 2 + 4, color: '#0f766e' },
        { p1: BR, p2: BL, lenCm: 5, lx: x + s / 2, ly: y + s + 22, color: '#0f766e' },
        { p1: BL, p2: TL, lenCm: 5, lx: x - 28, ly: y + s / 2 + 4, color: '#0f766e' },
      ];
      return { verts: [[TL, TR, BR, BL]], edges, centreLabel: null };
    },
  },
  {
    id: 'rectangle',
    label: 'Rectangle (6 × 4 cm)',
    sides: 4,
    total: 20,
    formula: '2 × (6 + 4) = 20 cm',
    note: 'Opposite sides equal.',
    build: () => {
      const x = 212;
      const y = 66;
      const w = 216;
      const h = 144;
      const TL = [x, y];
      const TR = [x + w, y];
      const BR = [x + w, y + h];
      const BL = [x, y + h];
      const edges = [
        { p1: TL, p2: TR, lenCm: 6, lx: x + w / 2, ly: y - 16, color: '#e11d48' },
        { p1: TR, p2: BR, lenCm: 4, lx: x + w + 28, ly: y + h / 2 + 4, color: '#4f46e5' },
        { p1: BR, p2: BL, lenCm: 6, lx: x + w / 2, ly: y + h + 22, color: '#e11d48' },
        { p1: BL, p2: TL, lenCm: 4, lx: x - 28, ly: y + h / 2 + 4, color: '#4f46e5' },
      ];
      return { verts: [[TL, TR, BR, BL]], edges, centreLabel: null };
    },
  },
];

function EqualSidesTab() {
  const [shapeId, setShapeId] = useState('pentagon');
  const [litCount, setLitCount] = useState(0);

  const shape = EQUAL_SHAPES.find((s) => s.id === shapeId) || EQUAL_SHAPES[0];
  const geom = shape.build();
  const runningSum = geom.edges.slice(0, litCount).reduce((acc, e) => acc + e.lenCm, 0);
  const done = litCount >= geom.edges.length;

  function pickShape(id) {
    setShapeId(id);
    setLitCount(0);
  }

  function walkNext() {
    setLitCount((prev) => (prev < geom.edges.length ? prev + 1 : prev));
  }

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center justify-center gap-2">
        {EQUAL_SHAPES.map((s) => (
          <Pill key={s.id} active={shapeId === s.id} onClick={() => pickShape(s.id)}>
            {s.label}
          </Pill>
        ))}
      </div>

      <div className="flex flex-wrap items-center justify-center gap-2">
        <button
          type="button"
          onClick={walkNext}
          disabled={done}
          className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-teal-700 bg-teal-700 px-5 py-2 text-xs font-bold text-white shadow-xs transition-all hover:bg-teal-800 disabled:cursor-default disabled:bg-emerald-600 disabled:border-emerald-600 sm:text-sm"
        >
          {done ? <CheckCircle2 className="h-4 w-4" /> : <Footprints className="h-4 w-4" />}
          {litCount === 0
            ? 'Walk Border'
            : done
            ? `All ${geom.edges.length} Sides Counted!`
            : `Walk Next Side (${litCount}/${geom.edges.length})`}
        </button>
        {litCount > 0 && (
          <button
            type="button"
            onClick={() => setLitCount(0)}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
          >
            <RotateCcw className="h-3.5 w-3.5" /> Clear
          </button>
        )}
      </div>

      <Scene className="p-2 sm:p-3">
        <svg viewBox="0 0 640 278" className="mx-auto block h-auto w-full max-w-[640px]" role="img" aria-label={`${shape.label} border walk`}>
          {geom.verts.map((poly, idx) => (
            <polygon
              key={idx}
              points={ptsToPoints(poly)}
              fill="#f0fdfa"
              stroke="#cbd5e1"
              strokeWidth="4"
              strokeLinejoin="round"
            />
          ))}

          {/* Edges */}
          {geom.edges.map((e, i) => {
            const lit = i < litCount;
            const current = i === litCount - 1;
            return (
              <g key={i}>
                <line
                  x1={e.p1[0]}
                  y1={e.p1[1]}
                  x2={e.p2[0]}
                  y2={e.p2[1]}
                  stroke={lit ? e.color : '#cbd5e1'}
                  strokeWidth={current ? '9' : lit ? '6.5' : '3.5'}
                  strokeLinecap="round"
                />
                <rect
                  x={e.lx - 24}
                  y={e.ly - 11}
                  width="48"
                  height="20"
                  rx="10"
                  fill={lit ? e.color : 'white'}
                  stroke={lit ? e.color : '#cbd5e1'}
                  strokeWidth="1.2"
                />
                <text
                  x={e.lx}
                  y={e.ly + 3}
                  textAnchor="middle"
                  fontSize="11.5"
                  fontWeight="800"
                  fill={lit ? 'white' : '#475569'}
                >
                  {e.lenCm} cm
                </text>
              </g>
            );
          })}

          {geom.centreLabel && (
            <g>
              <circle cx={geom.centreLabel.x} cy={geom.centreLabel.y} r="6.5" fill="#f59e0b" stroke="white" strokeWidth="2" />
              <rect x={geom.centreLabel.x - 62} y={geom.centreLabel.y + 72} width="124" height="22" rx="11" fill="#fef3c7" stroke="#f59e0b" strokeWidth="1.2" />
              <text x={geom.centreLabel.x} y={geom.centreLabel.y + 87} textAnchor="middle" fontSize="11" fontWeight="700" fill="#92400e">
                1 shared centre point
              </text>
            </g>
          )}

          {/* Running addition strip */}
          <text x={320} y={264} textAnchor="middle" fontSize="13" fontWeight="800" fill="#0f172a">
            {litCount === 0
              ? `0 / ${geom.edges.length} sides`
              : `${geom.edges
                  .slice(0, litCount)
                  .map((e) => e.lenCm)
                  .join(' + ')} = ${runningSum} cm`}
          </text>
        </svg>
      </Scene>

      {done && (
        <CoachTip tone="aha" title="Shortcut">
          <strong>{shape.formula}</strong> · {shape.note}
        </CoachTip>
      )}
    </div>
  );
}

// ---------- TAB 4: Target 26 / 18 cm ----------
function TargetLoopTab() {
  const [target, setTarget] = useState(26);
  const [length, setLength] = useState(1);
  const [savedByTarget, setSavedByTarget] = useState({ 26: [], 18: [] });
  const [feedback, setFeedback] = useState(null);

  const half = target / 2; // 13 or 9
  const safeL = Math.max(1, Math.min(half - 1, length));
  const breadth = half - safeL;
  const maxDistinct = Math.floor(half / 2); // 6 for 26 cm, 4 for 18 cm
  const saved = savedByTarget[target];

  const key = `${Math.min(safeL, breadth)}x${Math.max(safeL, breadth)}`;

  function switchTarget(nextTarget) {
    setTarget(nextTarget);
    setLength(1);
    setFeedback(null);
  }

  function handleSave() {
    const existing = saved.find((s) => s.key === key);
    if (existing) {
      if (existing.l === safeL && existing.b === breadth) {
        setFeedback({
          tone: 'info',
          msg: `Already saved ${Math.min(safeL, breadth)} × ${Math.max(safeL, breadth)} cm.`,
        });
      } else {
        setFeedback({
          tone: 'oops',
          msg: 'Same rectangle rotated.',
        });
      }
      return;
    }
    const nextList = [...saved, { key, l: safeL, b: breadth, min: Math.min(safeL, breadth), max: Math.max(safeL, breadth) }].sort(
      (a, b) => a.min - b.min
    );
    setSavedByTarget((prev) => ({ ...prev, [target]: nextList }));
    if (nextList.length === maxDistinct) {
      setFeedback({
        tone: 'aha',
        msg: `All ${maxDistinct} found for ${target} cm!`,
      });
    } else {
      setFeedback({
        tone: 'aha',
        msg: `Saved ${Math.min(safeL, breadth)} × ${Math.max(safeL, breadth)} cm (${nextList.length}/${maxDistinct}).`,
      });
    }
  }

  // Fit rectangle nicely on SVG canvas
  const maxCols = half - 1;
  const cellPx = Math.min(34, Math.floor(420 / Math.max(safeL, maxCols)), Math.floor(156 / Math.max(breadth, 6)));
  const rw = safeL * cellPx;
  const rh = breadth * cellPx;
  const rx = 320 - rw / 2;
  const ry = 132 - rh / 2;

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center justify-center gap-2">
        <Pill active={target === 26} onClick={() => switchTarget(26)}>
          26 cm Loop (6 shapes)
        </Pill>
        <Pill active={target === 18} onClick={() => switchTarget(18)}>
          18 cm Loop (4 shapes)
        </Pill>
      </div>

      <div className="grid grid-cols-1 gap-2 sm:grid-cols-[1fr_auto] sm:items-center">
        <SliderControl
          label="Length (l)"
          value={safeL}
          min={1}
          max={half - 1}
          step={1}
          onChange={(v) => {
            setLength(v);
            setFeedback(null);
          }}
          displayValue={`${safeL} × ${breadth} cm`}
        />
        <button
          type="button"
          onClick={handleSave}
          className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-teal-700 bg-teal-700 px-4 py-2.5 text-xs font-bold text-white shadow-xs transition-all hover:bg-teal-800 sm:text-sm"
        >
          <Save className="h-4 w-4" />
          Save Shape
        </button>
      </div>

      <Scene className="p-2 sm:p-3">
        <svg viewBox="0 0 640 250" className="mx-auto block h-auto w-full max-w-[640px]" role="img" aria-label={`Rectangle ${safeL} by ${breadth} cm with perimeter ${target} cm`}>
          <text x={320} y={24} textAnchor="middle" fontSize="13" fontWeight="700" fill="#334155">
            l + b = {half} cm  →  Perimeter = 2 × ({safeL} + {breadth}) = {target} cm
          </text>

          {/* Grid cells inside rectangle */}
          {Array.from({ length: breadth }, (_, r) =>
            Array.from({ length: safeL }, (_, c) => (
              <rect
                key={`${r}-${c}`}
                x={rx + c * cellPx}
                y={ry + r * cellPx}
                width={cellPx}
                height={cellPx}
                fill={(r + c) % 2 === 0 ? '#ccfbf1' : '#e0f2fe'}
                stroke="#94a3b8"
                strokeWidth="0.9"
              />
            ))
          )}
          <rect x={rx} y={ry} width={rw} height={rh} fill="none" stroke="#e11d48" strokeWidth="4.5" rx="2" />

          {/* Clean dimension badges */}
          <text x={rx + rw / 2} y={ry - 10} textAnchor="middle" fontSize="12.5" fontWeight="800" fill="#9f1239">
            l = {safeL} cm
          </text>
          <text x={rx - 12} y={ry + rh / 2 + 4} textAnchor="end" fontSize="12.5" fontWeight="800" fill="#0f766e">
            b = {breadth} cm
          </text>
          <text x={320} y={236} textAnchor="middle" fontSize="12" fontWeight="700" fill="#475569">
            Area: {fmtIN(safeL * breadth)} sq cm · Border: {target} cm
          </text>
        </svg>
      </Scene>

      {/* Saved shapes tray */}
      <div className="rounded-xl border border-slate-200 bg-white px-3 py-2.5">
        <div className="mb-2 flex items-center justify-between text-xs font-bold text-slate-700">
          <span className="inline-flex items-center gap-1.5">
            <Sparkles className="h-3.5 w-3.5 text-teal-700" />
            Saved Shapes ({saved.length} / {maxDistinct})
          </span>
          <span className="text-[11px] font-medium text-slate-500">
            Rotations = same shape
          </span>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-2">
          {Array.from({ length: maxDistinct }, (_, idx) => {
            const item = saved[idx];
            if (!item) {
              return (
                <div
                  key={idx}
                  className="flex h-12 w-20 items-center justify-center rounded-lg border border-dashed border-slate-300 bg-slate-50 text-[11px] font-semibold text-slate-400"
                >
                  ?
                </div>
              );
            }
            const mw = Math.min(44, item.max * 3.5);
            const mh = Math.max(8, item.min * 3.5);
            return (
              <div
                key={item.key}
                className="flex h-12 w-20 flex-col items-center justify-center gap-0.5 rounded-lg border border-emerald-300 bg-emerald-50 px-1.5 py-1"
              >
                <svg width="48" height="22" viewBox="0 0 48 22" aria-hidden="true">
                  <rect
                    x={(48 - mw) / 2}
                    y={(22 - mh) / 2}
                    width={mw}
                    height={mh}
                    fill="#99f6e4"
                    stroke="#e11d48"
                    strokeWidth="1.8"
                  />
                </svg>
                <span className="font-mono text-[10.5px] font-bold text-emerald-950">
                  {item.min} × {item.max}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {feedback && (
        <CoachTip tone={feedback.tone}>{feedback.msg}</CoachTip>
      )}
    </div>
  );
}

export default function S01QuiltLaceWrapperSim() {
  const [tab, setTab] = useState('lace');

  return (
    <LabShell note={<AreaFenceLegend />}>
      <div className="flex flex-wrap items-center justify-center gap-1.5">
        {TABS.map((t) => (
          <Pill key={t.id} active={tab === t.id} onClick={() => setTab(t.id)}>
            {t.label}
          </Pill>
        ))}
      </div>
      {tab === 'lace' && <QuiltLaceTab />}
      {tab === 'twocolour' && <TwoColourLaceTab />}
      {tab === 'equalsides' && <EqualSidesTab />}
      {tab === 'target' && <TargetLoopTab />}
    </LabShell>
  );
}
