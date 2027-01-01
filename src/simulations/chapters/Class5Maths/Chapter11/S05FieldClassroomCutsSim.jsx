import { useState } from 'react';
import {
  AlertTriangle,
  Grid2x2,
  Ruler,
  Scissors,
  Sparkles,
} from 'lucide-react';
import { LabShell, Pill, Scene, SliderControl } from '../../Class6Maths/Chapter01/sims/MathUI';
import { AreaFenceLegend, CoachTip } from './Ch11Art';
import { EVERYDAY_ITEMS, fmtIN } from './ch11Configs';

const TABS = [
  { id: 'field', label: '42×34 Field & 64÷16 Garden' },
  { id: 'classroom', label: 'Classroom Floor' },
  { id: 'ruler', label: 'Ruler Station' },
  { id: 'cuts', label: 'Cut-Up Shapes' },
];

const RULER_TICKS = {
  notebook: { x: [0, 6, 12, 18, 24], y: [0, 6, 12, 18] },
  newspaper: { x: [0, 10, 20, 30, 40, 50, 55], y: [0, 10, 20, 30, 35] },
  blackboard: { x: [0, 60, 120, 180, 240], y: [0, 30, 60, 90, 120] },
  ludo: { x: [0, 9, 18, 27, 36], y: [0, 9, 18, 27, 36] },
};

function StatCard({ tone = 'emerald', label, value, sub }) {
  const cls =
    tone === 'rose'
      ? 'border-rose-200 bg-rose-50 text-rose-900'
      : tone === 'amber'
      ? 'border-amber-300 bg-amber-50 text-amber-950'
      : tone === 'teal'
      ? 'border-teal-200 bg-teal-50 text-teal-950'
      : 'border-emerald-200 bg-emerald-50 text-emerald-950';
  return (
    <div className={`rounded-xl border px-3.5 py-2 text-center ${cls}`}>
      <div className="text-[11px] font-bold uppercase tracking-wide opacity-80">{label}</div>
      <div className="font-mono text-lg font-extrabold tabular-nums sm:text-xl">{value}</div>
      {sub ? <div className="text-[11px] font-medium opacity-80">{sub}</div> : null}
    </div>
  );
}

function FieldGardenTab() {
  const [mode, setMode] = useState('field');
  const [showSplit, setShowSplit] = useState(true);
  const [grassTrap, setGrassTrap] = useState(false);
  const [gardenB, setGardenB] = useState(2);

  if (mode === 'field') {
    const L = 42;
    const B = 34;
    const area = L * B;
    const perim = 2 * (L + B);

    // Non-cramped schematic proportions so the "2" and "4" strips are easy to read
    const x0 = 92;
    const y0 = 56;
    const wMain = 260;
    const wStrip = 86;
    const hMain = 148;
    const hStrip = 66;
    const totalW = wMain + wStrip;
    const totalH = hMain + hStrip;

    return (
      <div className="flex flex-col gap-3">
        <div className="flex flex-wrap items-center justify-center gap-2">
          <Pill active={mode === 'field'} onClick={() => setMode('field')}>
            42 m × 34 m Field
          </Pill>
          <Pill active={mode === 'garden'} onClick={() => setMode('garden')}>
            64 ÷ 16 Missing Breadth
          </Pill>
        </div>

        <Scene className="p-3 sm:p-4">
          <svg
            viewBox="0 0 520 315"
            className="mx-auto block w-full max-w-[540px]"
            role="img"
            aria-label="Rectangular field 42 metres by 34 metres showing area 1,428 square metres and perimeter 152 metres"
          >
            {/* Base field */}
            {!showSplit ? (
              <rect
                x={x0}
                y={y0}
                width={totalW}
                height={totalH}
                rx="4"
                fill="#d1fae5"
                stroke="#059669"
                strokeWidth="1.5"
              />
            ) : (
              <g>
                <rect x={x0} y={y0} width={wMain} height={hMain} fill="#a7f3d0" />
                <rect x={x0 + wMain} y={y0} width={wStrip} height={hMain} fill="#99f6e4" />
                <rect x={x0} y={y0 + hMain} width={wMain} height={hStrip} fill="#bbf7d0" />
                <rect x={x0 + wMain} y={y0 + hMain} width={wStrip} height={hStrip} fill="#fde68a" />

                {/* Split lines */}
                <line
                  x1={x0 + wMain}
                  y1={y0}
                  x2={x0 + wMain}
                  y2={y0 + totalH}
                  stroke="#0f766e"
                  strokeWidth="2"
                  strokeDasharray="6 4"
                />
                <line
                  x1={x0}
                  y1={y0 + hMain}
                  x2={x0 + totalW}
                  y2={y0 + hMain}
                  stroke="#0f766e"
                  strokeWidth="2"
                  strokeDasharray="6 4"
                />

                {/* Sub-area labels */}
                <text
                  x={x0 + wMain / 2}
                  y={y0 + hMain / 2 - 7}
                  textAnchor="middle"
                  className="fill-emerald-950 font-mono text-[13px] font-bold"
                >
                  40 × 30
                </text>
                <text
                  x={x0 + wMain / 2}
                  y={y0 + hMain / 2 + 15}
                  textAnchor="middle"
                  className="fill-emerald-900 font-mono text-[18px] font-extrabold"
                >
                  1,200 sq m
                </text>

                <text
                  x={x0 + wMain + wStrip / 2}
                  y={y0 + hMain / 2 - 7}
                  textAnchor="middle"
                  className="fill-teal-950 font-mono text-[12px] font-bold"
                >
                  2 × 30
                </text>
                <text
                  x={x0 + wMain + wStrip / 2}
                  y={y0 + hMain / 2 + 14}
                  textAnchor="middle"
                  className="fill-teal-900 font-mono text-[16px] font-extrabold"
                >
                  60
                </text>

                <text
                  x={x0 + wMain / 2}
                  y={y0 + hMain + hStrip / 2 - 5}
                  textAnchor="middle"
                  className="fill-emerald-950 font-mono text-[12px] font-bold"
                >
                  40 × 4
                </text>
                <text
                  x={x0 + wMain / 2}
                  y={y0 + hMain + hStrip / 2 + 15}
                  textAnchor="middle"
                  className="fill-emerald-900 font-mono text-[16px] font-extrabold"
                >
                  160
                </text>

                <text
                  x={x0 + wMain + wStrip / 2}
                  y={y0 + hMain + hStrip / 2 - 5}
                  textAnchor="middle"
                  className="fill-amber-950 font-mono text-[12px] font-bold"
                >
                  2 × 4
                </text>
                <text
                  x={x0 + wMain + wStrip / 2}
                  y={y0 + hMain + hStrip / 2 + 15}
                  textAnchor="middle"
                  className="fill-amber-900 font-mono text-[16px] font-extrabold"
                >
                  8
                </text>
              </g>
            )}

            {!showSplit && (
              <g>
                <text
                  x={x0 + totalW / 2}
                  y={y0 + totalH / 2 - 8}
                  textAnchor="middle"
                  className="fill-emerald-950 font-mono text-[15px] font-bold"
                >
                  Grass inside = 42 × 34
                </text>
                <text
                  x={x0 + totalW / 2}
                  y={y0 + totalH / 2 + 20}
                  textAnchor="middle"
                  className="fill-emerald-900 font-mono text-[24px] font-extrabold"
                >
                  1,428 sq m
                </text>
              </g>
            )}

            {/* Outer Fence border */}
            <rect
              x={x0}
              y={y0}
              width={totalW}
              height={totalH}
              fill="none"
              stroke={grassTrap ? '#e11d48' : '#be123c'}
              strokeWidth={grassTrap ? 8 : 4.5}
              strokeDasharray={grassTrap ? '14 6' : undefined}
              rx="2"
            />

            {/* Top dimension labels */}
            {showSplit ? (
              <>
                <text
                  x={x0 + wMain / 2}
                  y={y0 - 12}
                  textAnchor="middle"
                  className="fill-slate-800 font-mono text-[13px] font-bold"
                >
                  40 m
                </text>
                <text
                  x={x0 + wMain + wStrip / 2}
                  y={y0 - 12}
                  textAnchor="middle"
                  className="fill-slate-800 font-mono text-[13px] font-bold"
                >
                  2 m
                </text>
              </>
            ) : null}
            <text
              x={x0 + totalW / 2}
              y={y0 - 34}
              textAnchor="middle"
              className="fill-teal-900 text-[13px] font-extrabold"
            >
              Length = 42 m
            </text>

            {/* Left dimension labels */}
            {showSplit ? (
              <>
                <text
                  x={x0 - 14}
                  y={y0 + hMain / 2 + 4}
                  textAnchor="end"
                  className="fill-slate-800 font-mono text-[13px] font-bold"
                >
                  30 m
                </text>
                <text
                  x={x0 - 14}
                  y={y0 + hMain + hStrip / 2 + 4}
                  textAnchor="end"
                  className="fill-slate-800 font-mono text-[13px] font-bold"
                >
                  4 m
                </text>
              </>
            ) : (
              <text
                x={x0 - 14}
                y={y0 + totalH / 2 + 4}
                textAnchor="end"
                className="fill-teal-900 text-[13px] font-extrabold"
              >
                34 m
              </text>
            )}

            {/* Right total height */}
            <text
              x={x0 + totalW + 14}
              y={y0 + totalH / 2 + 4}
              textAnchor="start"
              className="fill-teal-900 text-[13px] font-extrabold"
            >
              34 m
            </text>

            {/* Bottom sum line */}
            <text
              x={260}
              y={y0 + totalH + 28}
              textAnchor="middle"
              className="fill-slate-700 font-mono text-[12px] font-bold"
            >
              {showSplit
                ? '1,200 + (160 + 60) + 8 = 1,200 + 200 + 20 + 8 = 1,428 sq m'
                : 'Fence around = 42 + 34 + 42 + 34 = 152 m'}
            </text>

            {grassTrap ? (
              <g>
                <rect x="130" y="138" width="260" height="40" rx="20" fill="#fff1f2" stroke="#e11d48" strokeWidth="2.5" />
                <text
                  x="260"
                  y="163"
                  textAnchor="middle"
                  className="fill-rose-800 text-[13px] font-extrabold"
                >
                  That is ONLY the dashed fence!
                </text>
              </g>
            ) : null}
          </svg>
        </Scene>

        <div className="grid grid-cols-2 gap-2.5">
          <StatCard
            tone="emerald"
            label="Area (Grass Inside)"
            value={`${fmtIN(area)} sq m`}
            sub="1,200 + 200 + 20 + 8"
          />
          <StatCard
            tone="rose"
            label="Perimeter (Fence Around)"
            value={`${fmtIN(perim)} m`}
            sub="42 + 34 + 42 + 34"
          />
        </div>

        <div className="flex flex-wrap items-center justify-center gap-2">
          <Pill active={showSplit} onClick={() => setShowSplit((v) => !v)}>
            {showSplit ? 'Split View: On' : 'Show 4-Part Split'}
          </Pill>
          <button
            type="button"
            onClick={() => setGrassTrap((v) => !v)}
            className={`inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-bold transition-all ${
              grassTrap
                ? 'border-amber-500 bg-amber-100 text-amber-950 shadow-xs'
                : 'border-amber-300 bg-amber-50 text-amber-900 hover:bg-amber-100'
            }`}
          >
            <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" />
            Use 42+34+42+34 for grass?
          </button>
        </div>

        {grassTrap && (
          <CoachTip tone="oops" title="Fence ≠ Grass">
            152 m is the fence; grass = <strong>1,428 sq m</strong>.
          </CoachTip>
        )}
      </div>
    );
  }

  // Missing Garden Breadth (Area = 64 sq m, Length = 16 m)
  const L = 16;
  const targetArea = 64;
  const currentArea = L * gardenB;
  const currentPerim = 2 * (L + gardenB);
  const status = currentArea === targetArea ? 'exact' : currentArea < targetArea ? 'low' : 'high';

  const cell = 24;
  const gx = 68;
  const gy = 54;
  const maxRows = 8;
  const gridH = maxRows * cell;
  const gridW = L * cell;

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center justify-center gap-2">
        <Pill active={mode === 'field'} onClick={() => setMode('field')}>
          42 m × 34 m Field
        </Pill>
        <Pill active={mode === 'garden'} onClick={() => setMode('garden')}>
          64 ÷ 16 Missing Breadth
        </Pill>
      </div>

      <Scene className="p-3 sm:p-4">
        <svg
          viewBox="0 0 520 276"
          className="mx-auto block w-full max-w-[540px]"
          role="img"
          aria-label={`Garden with length 16 metres and breadth ${gardenB} metres giving area ${currentArea} square metres`}
        >
          {/* Faint background space up to 8 rows */}
          <rect
            x={gx}
            y={gy}
            width={gridW}
            height={gridH}
            fill="#f8fafc"
            stroke="#cbd5e1"
            strokeWidth="1.5"
            strokeDasharray="4 4"
            rx="3"
          />

          {/* Active garden area */}
          <rect
            x={gx}
            y={gy}
            width={gridW}
            height={gardenB * cell}
            fill={status === 'exact' ? '#a7f3d0' : status === 'low' ? '#ccfbf1' : '#fef3c7'}
            rx="2"
          />

          {/* Unit grid lines inside active garden */}
          {Array.from({ length: L - 1 }, (_, i) => (
            <line
              key={`vc-${i}`}
              x1={gx + (i + 1) * cell}
              y1={gy}
              x2={gx + (i + 1) * cell}
              y2={gy + gardenB * cell}
              stroke={status === 'high' ? '#d97706' : '#059669'}
              strokeOpacity="0.35"
              strokeWidth="1"
            />
          ))}
          {Array.from({ length: gardenB - 1 }, (_, i) => (
            <line
              key={`hc-${i}`}
              x1={gx}
              y1={gy + (i + 1) * cell}
              x2={gx + gridW}
              y2={gy + (i + 1) * cell}
              stroke={status === 'high' ? '#d97706' : '#059669'}
              strokeOpacity="0.35"
              strokeWidth="1"
            />
          ))}

          {/* Fence border */}
          <rect
            x={gx}
            y={gy}
            width={gridW}
            height={gardenB * cell}
            fill="none"
            stroke="#e11d48"
            strokeWidth="4"
            rx="2"
          />

          {/* Top length label */}
          <text
            x={gx + gridW / 2}
            y={gy - 16}
            textAnchor="middle"
            className="fill-teal-900 font-mono text-[14px] font-extrabold"
          >
            Fixed Length = 16 m (16 squares per row)
          </text>

          {/* Left breadth label */}
          <text
            x={gx - 12}
            y={gy + (gardenB * cell) / 2 + 5}
            textAnchor="end"
            className="fill-slate-900 font-mono text-[13px] font-extrabold"
          >
            b = {gardenB} m
          </text>

          {/* Right status badge */}
          <text
            x={gx + gridW + 10}
            y={gy + (gardenB * cell) / 2 + 4}
            textAnchor="start"
            className="fill-slate-700 font-mono text-[12px] font-bold"
          >
            {currentArea}
          </text>

          {/* Bottom live target readout */}
          <text
            x={260}
            y={gy + gridH + 22}
            textAnchor="middle"
            className="fill-slate-800 font-mono text-[13px] font-bold"
          >
            16 × {gardenB} = {currentArea} sq m (Target: 64 sq m)
          </text>
        </svg>
      </Scene>

      <SliderControl
        label="Breadth (b)"
        value={gardenB}
        min={1}
        max={8}
        onChange={setGardenB}
        displayValue={`${gardenB} m`}
      />

      <div className="grid grid-cols-3 gap-2">
        <StatCard
          tone={status === 'exact' ? 'emerald' : status === 'low' ? 'teal' : 'amber'}
          label="Area Now"
          value={`${currentArea} sq m`}
          sub={status === 'exact' ? 'Exact match!' : status === 'low' ? 'Too small' : 'Too big'}
        />
        <StatCard tone="teal" label="Target Area" value="64 sq m" sub="64 ÷ 16 = ?" />
        <StatCard
          tone="rose"
          label="Fence Now"
          value={`${currentPerim} m`}
          sub={`2 × (16 + ${gardenB})`}
        />
      </div>

      {status === 'exact' && (
        <CoachTip tone="aha" title="Solved">
          16 × 4 = 64 → <strong>b = 4 m</strong> (P = 40 m).
        </CoachTip>
      )}
      {status === 'high' && (
        <CoachTip tone="oops" title="Too big">
          +{currentArea - targetArea} sq m over 64.
        </CoachTip>
      )}
    </div>
  );
}

function ClassroomFloorTab() {
  const [lengthM, setLengthM] = useState(8);
  const [breadthM, setBreadthM] = useState(6);
  const [highlight, setHighlight] = useState('both');

  const area = lengthM * breadthM;
  const perim = 2 * (lengthM + breadthM);

  const padX = 80;
  const padY = 58;
  const maxW = 360;
  const maxH = 220;
  const cell = Math.min(maxW / lengthM, maxH / breadthM);
  const rw = cell * lengthM;
  const rh = cell * breadthM;
  const x0 = padX + (maxW - rw) / 2;
  const y0 = padY + (maxH - rh) / 2;

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center justify-center gap-2">
        <span className="rounded-full border border-teal-200 bg-teal-50 px-3 py-1 text-[11px] font-bold text-teal-900">
          Illustrative default
        </span>
      </div>

      <Scene className="p-3 sm:p-4">
        <svg
          viewBox="0 0 520 318"
          className="mx-auto block w-full max-w-[540px]"
          role="img"
          aria-label={`Classroom floor ${lengthM} metres by ${breadthM} metres with area ${area} square metres and perimeter ${perim} metres`}
        >
          {/* Teacher chalkboard strip outside top wall */}
          <rect
            x={x0 + rw * 0.25}
            y={y0 - 24}
            width={rw * 0.5}
            height="10"
            rx="4"
            fill="#0f766e"
          />
          <text
            x={x0 + rw / 2}
            y={y0 - 30}
            textAnchor="middle"
            className="fill-teal-900 text-[11px] font-extrabold"
          >
            Front / Board · Length = {lengthM} m
          </text>

          {/* Floor area fill */}
          <rect
            x={x0}
            y={y0}
            width={rw}
            height={rh}
            fill={highlight === 'ribbon' ? '#f1f5f9' : '#a7f3d0'}
            rx="2"
          />

          {/* 1m x 1m floor tiles */}
          {Array.from({ length: lengthM - 1 }, (_, i) => (
            <line
              key={`cx-${i}`}
              x1={x0 + (i + 1) * cell}
              y1={y0}
              x2={x0 + (i + 1) * cell}
              y2={y0 + rh}
              stroke={highlight === 'ribbon' ? '#cbd5e1' : '#059669'}
              strokeOpacity={highlight === 'ribbon' ? 0.55 : 0.45}
              strokeWidth="1.2"
            />
          ))}
          {Array.from({ length: breadthM - 1 }, (_, i) => (
            <line
              key={`cy-${i}`}
              x1={x0}
              y1={y0 + (i + 1) * cell}
              x2={x0 + rw}
              y2={y0 + (i + 1) * cell}
              stroke={highlight === 'ribbon' ? '#cbd5e1' : '#059669'}
              strokeOpacity={highlight === 'ribbon' ? 0.55 : 0.45}
              strokeWidth="1.2"
            />
          ))}

          {/* Column indices (bottom) */}
          {Array.from({ length: lengthM }, (_, i) => (
            <text
              key={`cn-${i}`}
              x={x0 + (i + 0.5) * cell}
              y={y0 + rh + 18}
              textAnchor="middle"
              className="fill-slate-600 font-mono text-[10px] font-bold"
            >
              {i + 1}
            </text>
          ))}

          {/* Row indices (left) */}
          {Array.from({ length: breadthM }, (_, i) => (
            <text
              key={`rn-${i}`}
              x={x0 - 10}
              y={y0 + (i + 0.5) * cell + 3.5}
              textAnchor="end"
              className="fill-slate-600 font-mono text-[10px] font-bold"
            >
              {i + 1}
            </text>
          ))}

          {/* Center label pill when tiles highlighted */}
          {highlight !== 'ribbon' ? (
            <g>
              <rect
                x={x0 + rw / 2 - 58}
                y={y0 + rh / 2 - 15}
                width="116"
                height="30"
                rx="15"
                fill="rgba(255,255,255,0.9)"
                stroke="#059669"
                strokeWidth="1.5"
              />
              <text
                x={x0 + rw / 2}
                y={y0 + rh / 2 + 5}
                textAnchor="middle"
                className="fill-emerald-950 font-mono text-[12px] font-extrabold"
              >
                {area} floor tiles
              </text>
            </g>
          ) : null}

          {/* Border ribbon (Perimeter) */}
          <rect
            x={x0}
            y={y0}
            width={rw}
            height={rh}
            fill="none"
            stroke="#e11d48"
            strokeWidth={highlight === 'tiles' ? 2 : highlight === 'ribbon' ? 8 : 5}
            strokeDasharray={highlight === 'ribbon' ? '10 5' : undefined}
            strokeOpacity={highlight === 'tiles' ? 0.35 : 1}
            rx="2"
          />

          {/* Right breadth label */}
          <text
            x={x0 + rw + 14}
            y={y0 + rh / 2 + 4}
            textAnchor="start"
            className="fill-teal-900 font-mono text-[12px] font-extrabold"
          >
            {breadthM} m
          </text>

          {/* Bottom caption */}
          <text
            x={260}
            y={306}
            textAnchor="middle"
            className="fill-slate-700 font-mono text-[12px] font-bold"
          >
            1 tile = 1 sq m · Ribbon edge = {lengthM} + {breadthM} + {lengthM} + {breadthM} ={' '}
            {perim} m
          </text>
        </svg>
      </Scene>

      <div className="grid gap-2 sm:grid-cols-2">
        <SliderControl
          label="Length"
          value={lengthM}
          min={4}
          max={12}
          onChange={setLengthM}
          displayValue={`${lengthM} m`}
        />
        <SliderControl
          label="Breadth"
          value={breadthM}
          min={3}
          max={10}
          onChange={setBreadthM}
          displayValue={`${breadthM} m`}
        />
      </div>

      <div className="flex flex-wrap items-center justify-center gap-2">
        <Pill active={highlight === 'both'} onClick={() => setHighlight('both')}>
          Show Both
        </Pill>
        <Pill active={highlight === 'tiles'} onClick={() => setHighlight('tiles')}>
          Floor Tiles (Area)
        </Pill>
        <Pill active={highlight === 'ribbon'} onClick={() => setHighlight('ribbon')}>
          Border Ribbon (Perimeter)
        </Pill>
      </div>

      <div className="grid grid-cols-2 gap-2.5">
        <StatCard
          tone="emerald"
          label="Floor Tiles (Area)"
          value={`${fmtIN(area)} sq m`}
          sub={`${lengthM} × ${breadthM} square metres`}
        />
        <StatCard
          tone="rose"
          label="Border Ribbon (Perimeter)"
          value={`${fmtIN(perim)} m`}
          sub={`2 × (${lengthM} + ${breadthM})`}
        />
      </div>
    </div>
  );
}

function RulerStationTab() {
  const [itemId, setItemId] = useState(EVERYDAY_ITEMS[0].id);
  const [showRuler, setShowRuler] = useState(true);

  const item = EVERYDAY_ITEMS.find((it) => it.id === itemId) || EVERYDAY_ITEMS[0];
  const area = item.l * item.b;
  const perim = 2 * (item.l + item.b);
  const ticks = RULER_TICKS[item.id] || { x: [0, item.l], y: [0, item.b] };

  const maxW = 330;
  const maxH = 195;
  const scale = Math.min(maxW / item.l, maxH / item.b);
  const rw = item.l * scale;
  const rh = item.b * scale;
  const x0 = 95 + (maxW - rw) / 2;
  const y0 = 36 + (maxH - rh) / 2;

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center justify-center gap-2">
        {EVERYDAY_ITEMS.map((it) => (
          <Pill key={it.id} active={it.id === item.id} onClick={() => setItemId(it.id)}>
            {it.name}
          </Pill>
        ))}
      </div>

      <div className="flex flex-wrap items-center justify-center gap-2">
        <span className="rounded-full border border-slate-200 bg-white px-3 py-1 text-[11px] font-semibold text-slate-600">
          Illustrative default
        </span>
        <Pill active={showRuler} onClick={() => setShowRuler((v) => !v)}>
          <span className="inline-flex items-center gap-1">
            <Ruler className="h-3.5 w-3.5" aria-hidden="true" />
            Ruler Ticks: {showRuler ? 'On' : 'Off'}
          </span>
        </Pill>
      </div>

      <Scene className="p-3 sm:p-4">
        <svg
          viewBox="0 0 520 296"
          className="mx-auto block w-full max-w-[540px]"
          role="img"
          aria-label={`${item.name} measuring ${item.l} ${item.unit} by ${item.b} ${item.unit}`}
        >
          {/* Main item body */}
          <rect
            x={x0}
            y={y0}
            width={rw}
            height={rh}
            rx="4"
            fill="#d1fae5"
            stroke="#e11d48"
            strokeWidth="4"
          />

          {/* Subtle everyday decoration */}
          {item.id === 'notebook' ? (
            <g opacity="0.45">
              <line x1={x0 + 28} y1={y0 + 4} x2={x0 + 28} y2={y0 + rh - 4} stroke="#f43f5e" strokeWidth="1.5" />
              {[0.25, 0.4, 0.55, 0.7, 0.85].map((f) => (
                <line
                  key={f}
                  x1={x0 + 14}
                  y1={y0 + rh * f}
                  x2={x0 + rw - 14}
                  y2={y0 + rh * f}
                  stroke="#059669"
                  strokeWidth="1"
                />
              ))}
            </g>
          ) : null}

          {item.id === 'newspaper' ? (
            <g opacity="0.4">
              <rect x={x0 + 14} y={y0 + 14} width={rw - 28} height="16" rx="2" fill="#0f766e" />
              <rect x={x0 + 14} y={y0 + 40} width={(rw - 36) / 2} height={rh - 54} rx="2" fill="#10b981" />
              <rect
                x={x0 + 22 + (rw - 36) / 2}
                y={y0 + 40}
                width={(rw - 36) / 2}
                height={rh - 54}
                rx="2"
                fill="#10b981"
              />
            </g>
          ) : null}

          {item.id === 'blackboard' ? (
            <g>
              <rect x={x0 + 8} y={y0 + 8} width={rw - 16} height={rh - 16} rx="2" fill="#065f46" fillOpacity="0.22" />
              <rect x={x0 + rw * 0.2} y={y0 + rh - 7} width={rw * 0.6} height="5" rx="2" fill="#92400e" opacity="0.65" />
            </g>
          ) : null}

          {item.id === 'ludo' ? (
            <g opacity="0.4">
              <rect x={x0 + 8} y={y0 + 8} width={rw * 0.34} height={rh * 0.34} rx="4" fill="#f43f5e" />
              <rect x={x0 + rw - 8 - rw * 0.34} y={y0 + 8} width={rw * 0.34} height={rh * 0.34} rx="4" fill="#10b981" />
              <rect x={x0 + 8} y={y0 + rh - 8 - rh * 0.34} width={rw * 0.34} height={rh * 0.34} rx="4" fill="#0ea5e9" />
              <rect
                x={x0 + rw - 8 - rw * 0.34}
                y={y0 + rh - 8 - rh * 0.34}
                width={rw * 0.34}
                height={rh * 0.34}
                rx="4"
                fill="#f59e0b"
              />
            </g>
          ) : null}

          {/* Centered dimension badge */}
          <rect
            x={x0 + rw / 2 - 58}
            y={y0 + rh / 2 - 17}
            width="116"
            height="34"
            rx="10"
            fill="rgba(255,255,255,0.92)"
            stroke="#0f766e"
            strokeWidth="1.5"
          />
          <text
            x={x0 + rw / 2}
            y={y0 + rh / 2 + 5}
            textAnchor="middle"
            className="fill-teal-950 font-mono text-[13px] font-extrabold"
          >
            {item.l} × {item.b} {item.unit}
          </text>

          {/* Top name */}
          <text
            x={x0 + rw / 2}
            y={y0 - 12}
            textAnchor="middle"
            className="fill-slate-800 text-[13px] font-extrabold"
          >
            {item.name}
          </text>

          {/* Toggleable Ruler Overlays */}
          {showRuler ? (
            <g>
              {/* Horizontal ruler bar */}
              <rect
                x={x0}
                y={y0 + rh + 12}
                width={rw}
                height="16"
                rx="2"
                fill="#fef3c7"
                stroke="#d97706"
                strokeWidth="1.2"
              />
              {ticks.x.map((val) => {
                const tx = x0 + (val / item.l) * rw;
                return (
                  <g key={`tx-${val}`}>
                    <line x1={tx} y1={y0 + rh + 12} x2={tx} y2={y0 + rh + 22} stroke="#92400e" strokeWidth="1.4" />
                    <text
                      x={tx}
                      y={y0 + rh + 42}
                      textAnchor="middle"
                      className="fill-amber-950 font-mono text-[10px] font-bold"
                    >
                      {val}
                    </text>
                  </g>
                );
              })}
              <text
                x={x0 + rw / 2}
                y={y0 + rh + 58}
                textAnchor="middle"
                className="fill-slate-600 text-[10px] font-semibold"
              >
                Length ({item.unit})
              </text>

              {/* Vertical ruler bar */}
              <rect
                x={x0 - 28}
                y={y0}
                width="16"
                height={rh}
                rx="2"
                fill="#fef3c7"
                stroke="#d97706"
                strokeWidth="1.2"
              />
              {ticks.y.map((val) => {
                const ty = y0 + rh - (val / item.b) * rh;
                return (
                  <g key={`ty-${val}`}>
                    <line x1={x0 - 22} y1={ty} x2={x0 - 12} y2={ty} stroke="#92400e" strokeWidth="1.4" />
                    <text
                      x={x0 - 34}
                      y={ty + 3.5}
                      textAnchor="end"
                      className="fill-amber-950 font-mono text-[10px] font-bold"
                    >
                      {val}
                    </text>
                  </g>
                );
              })}
            </g>
          ) : null}
        </svg>
      </Scene>

      <div className="grid grid-cols-2 gap-2.5">
        <StatCard
          tone="emerald"
          label="Area (Surface)"
          value={`${fmtIN(area)} sq ${item.unit}`}
          sub={`${item.l} × ${item.b}`}
        />
        <StatCard
          tone="rose"
          label="Perimeter (Edge)"
          value={`${fmtIN(perim)} ${item.unit}`}
          sub={`2 × (${item.l} + ${item.b})`}
        />
      </div>
    </div>
  );
}

function CutUpShapesTab() {
  const [preset, setPreset] = useState('q6');
  const [q6Joined, setQ6Joined] = useState(false);
  const [lMode, setLMode] = useState('horizontal'); // 'horizontal' | 'vertical' | 'overlap'
  const [tMode, setTMode] = useState('horizontal'); // 'horizontal' | 'vertical'

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center justify-center gap-2">
        <Pill active={preset === 'q6'} onClick={() => setPreset('q6')}>
          p. 153 Q6 (32×18 cm)
        </Pill>
        <Pill active={preset === 'l'} onClick={() => setPreset('l')}>
          L-Shape Patio
        </Pill>
        <Pill active={preset === 't'} onClick={() => setPreset('t')}>
          T-Shape
        </Pill>
      </div>

      {preset === 'q6' ? (
        <>
          <Scene className="p-3 sm:p-4">
            <svg
              viewBox="0 0 520 278"
              className="mx-auto block w-full max-w-[540px]"
              role="img"
              aria-label="Rectangle 32 cm wide split into 6 cm top strip and 12 cm bottom strip giving total 576 sq cm"
            >
              {/* Top 32 x 6 */}
              <rect
                x="100"
                y={q6Joined ? 54 : 44}
                width="320"
                height="60"
                fill="#99f6e4"
                stroke="#0f766e"
                strokeWidth="2"
                rx="3"
              />
              <text
                x="260"
                y={q6Joined ? 89 : 79}
                textAnchor="middle"
                className="fill-teal-950 font-mono text-[14px] font-extrabold"
              >
                {q6Joined ? '' : '32 × 6 = 192 sq cm'}
              </text>

              {/* Bottom 32 x 12 */}
              <rect
                x="100"
                y={q6Joined ? 114 : 118}
                width="320"
                height="120"
                fill="#a7f3d0"
                stroke="#059669"
                strokeWidth="2"
                rx="3"
              />
              <text
                x="260"
                y={q6Joined ? 180 : 184}
                textAnchor="middle"
                className="fill-emerald-950 font-mono text-[15px] font-extrabold"
              >
                {q6Joined ? '' : '32 × 12 = 384 sq cm'}
              </text>

              {q6Joined ? (
                <g>
                  <line x1="100" y1="114" x2="420" y2="114" stroke="#0f766e" strokeWidth="1.5" strokeDasharray="6 4" />
                  <rect x="100" y="54" width="320" height="180" fill="none" stroke="#e11d48" strokeWidth="4.5" rx="3" />
                  <rect
                    x="156"
                    y="122"
                    width="208"
                    height="44"
                    rx="12"
                    fill="rgba(255,255,255,0.92)"
                    stroke="#059669"
                    strokeWidth="2"
                  />
                  <text
                    x="260"
                    y="149"
                    textAnchor="middle"
                    className="fill-emerald-950 font-mono text-[16px] font-extrabold"
                  >
                    32 × 18 = 576 sq cm
                  </text>
                </g>
              ) : (
                <text
                  x="260"
                  y="260"
                  textAnchor="middle"
                  className="fill-slate-800 font-mono text-[13px] font-bold"
                >
                  192 + 384 = 576 sq cm (same as 32 × 18!)
                </text>
              )}

              {/* Top width label */}
              <text
                x="260"
                y={q6Joined ? 38 : 30}
                textAnchor="middle"
                className="fill-teal-900 font-mono text-[13px] font-extrabold"
              >
                Width = 32 cm
              </text>

              {/* Left heights */}
              <text
                x="88"
                y={q6Joined ? 88 : 78}
                textAnchor="end"
                className="fill-teal-900 font-mono text-[12px] font-bold"
              >
                6 cm
              </text>
              <text
                x="88"
                y={q6Joined ? 178 : 182}
                textAnchor="end"
                className="fill-emerald-900 font-mono text-[12px] font-bold"
              >
                12 cm
              </text>

              {/* Right total height */}
              <text
                x="434"
                y="148"
                textAnchor="start"
                className="fill-slate-800 font-mono text-[12px] font-extrabold"
              >
                18 cm
              </text>
            </svg>
          </Scene>

          <div className="flex flex-wrap items-center justify-center gap-2">
            <Pill active={!q6Joined} onClick={() => setQ6Joined(false)}>
              <span className="inline-flex items-center gap-1">
                <Scissors className="h-3.5 w-3.5" aria-hidden="true" />6 + 12 Cut
              </span>
            </Pill>
            <Pill active={q6Joined} onClick={() => setQ6Joined(true)}>
              Whole 32 × 18
            </Pill>
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            <StatCard
              tone="emerald"
              label="Total Area"
              value="576 sq cm"
              sub="192 + 384 = 32 × 18"
            />
            <StatCard tone="rose" label="Perimeter" value="100 cm" sub="2 × (32 + 18)" />
          </div>

          <CoachTip tone="aha" title="Shortcut">
            6 + 12 = 18 cm → <strong>32 × 18 = 576 sq cm</strong>.
          </CoachTip>
        </>
      ) : null}

      {preset === 'l' ? (
        <>
          <Scene className="p-3 sm:p-4">
            <svg
              viewBox="0 0 520 296"
              className="mx-auto block w-full max-w-[540px]"
              role="img"
              aria-label="L-shape patio measuring 10 m wide and 8 m tall with cut-up area 56 sq m"
            >
              <defs>
                <pattern
                  id="ch11-overlap-stripe"
                  width="10"
                  height="10"
                  patternUnits="userSpaceOnUse"
                  patternTransform="rotate(45)"
                >
                  <rect width="10" height="10" fill="#fde68a" />
                  <line x1="0" y1="0" x2="0" y2="10" stroke="#e11d48" strokeWidth="3.5" strokeOpacity="0.6" />
                </pattern>
              </defs>

              {/* Scale: 1m = 26px; origin x=130, y=42 */}
              {lMode === 'horizontal' ? (
                <g>
                  <rect x="130" y="42" width="104" height="104" fill="#99f6e4" />
                  <rect x="130" y="146" width="260" height="104" fill="#a7f3d0" />
                  <line x1="130" y1="146" x2="234" y2="146" stroke="#0f766e" strokeWidth="2.5" strokeDasharray="7 5" />
                  <text x="182" y="92" textAnchor="middle" className="fill-teal-950 font-mono text-[12px] font-bold">
                    4 × 4
                  </text>
                  <text x="182" y="110" textAnchor="middle" className="fill-teal-900 font-mono text-[14px] font-extrabold">
                    16 sq m
                  </text>
                  <text x="260" y="196" textAnchor="middle" className="fill-emerald-950 font-mono text-[12px] font-bold">
                    10 × 4
                  </text>
                  <text x="260" y="214" textAnchor="middle" className="fill-emerald-900 font-mono text-[14px] font-extrabold">
                    40 sq m
                  </text>
                </g>
              ) : null}

              {lMode === 'vertical' ? (
                <g>
                  <rect x="130" y="42" width="104" height="208" fill="#99f6e4" />
                  <rect x="234" y="146" width="156" height="104" fill="#a7f3d0" />
                  <line x1="234" y1="146" x2="234" y2="250" stroke="#0f766e" strokeWidth="2.5" strokeDasharray="7 5" />
                  <text x="182" y="142" textAnchor="middle" className="fill-teal-950 font-mono text-[12px] font-bold">
                    4 × 8
                  </text>
                  <text x="182" y="160" textAnchor="middle" className="fill-teal-900 font-mono text-[14px] font-extrabold">
                    32 sq m
                  </text>
                  <text x="312" y="196" textAnchor="middle" className="fill-emerald-950 font-mono text-[12px] font-bold">
                    6 × 4
                  </text>
                  <text x="312" y="214" textAnchor="middle" className="fill-emerald-900 font-mono text-[14px] font-extrabold">
                    24 sq m
                  </text>
                </g>
              ) : null}

              {lMode === 'overlap' ? (
                <g>
                  <rect x="130" y="42" width="104" height="208" fill="#99f6e4" opacity="0.85" />
                  <rect x="130" y="146" width="260" height="104" fill="#a7f3d0" opacity="0.85" />
                  {/* Overlapping corner */}
                  <rect
                    x="130"
                    y="146"
                    width="104"
                    height="104"
                    fill="url(#ch11-overlap-stripe)"
                    stroke="#e11d48"
                    strokeWidth="2.5"
                  />
                  <text x="182" y="96" textAnchor="middle" className="fill-teal-950 font-mono text-[12px] font-bold">
                    4 × 8 = 32
                  </text>
                  <text x="312" y="196" textAnchor="middle" className="fill-emerald-950 font-mono text-[12px] font-bold">
                    10 × 4 = 40
                  </text>
                  <rect x="138" y="180" width="88" height="36" rx="8" fill="rgba(255,255,255,0.92)" stroke="#e11d48" strokeWidth="1.5" />
                  <text x="182" y="195" textAnchor="middle" className="fill-rose-800 text-[9.5px] font-extrabold">
                    COUNTED
                  </text>
                  <text x="182" y="209" textAnchor="middle" className="fill-rose-800 font-mono text-[10.5px] font-extrabold">
                    TWICE (+16)
                  </text>
                </g>
              ) : null}

              {/* Exact L-shape outer fence */}
              <path
                d="M 130 42 L 234 42 L 234 146 L 390 146 L 390 250 L 130 250 Z"
                fill="none"
                stroke="#e11d48"
                strokeWidth="4"
                strokeLinejoin="round"
              />

              {/* Outside dimension labels */}
              <text x="182" y="30" textAnchor="middle" className="fill-slate-800 font-mono text-[12px] font-bold">
                4 m
              </text>
              <text x="246" y="98" textAnchor="start" className="fill-slate-800 font-mono text-[12px] font-bold">
                4 m
              </text>
              <text x="312" y="136" textAnchor="middle" className="fill-slate-800 font-mono text-[12px] font-bold">
                6 m
              </text>
              <text x="404" y="202" textAnchor="start" className="fill-slate-800 font-mono text-[12px] font-bold">
                4 m
              </text>
              <text x="260" y="272" textAnchor="middle" className="fill-slate-800 font-mono text-[12px] font-bold">
                10 m
              </text>
              <text x="116" y="150" textAnchor="end" className="fill-slate-800 font-mono text-[12px] font-bold">
                8 m
              </text>
            </svg>
          </Scene>

          <div className="flex flex-wrap items-center justify-center gap-2">
            <Pill active={lMode === 'horizontal'} onClick={() => setLMode('horizontal')}>
              Horizontal Cut
            </Pill>
            <Pill active={lMode === 'vertical'} onClick={() => setLMode('vertical')}>
              Vertical Cut
            </Pill>
            <button
              type="button"
              onClick={() => setLMode('overlap')}
              className={`inline-flex min-h-[34px] cursor-pointer items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-bold transition-all ${
                lMode === 'overlap'
                  ? 'border-amber-500 bg-amber-100 text-amber-950 shadow-xs'
                  : 'border-amber-300 bg-amber-50 text-amber-900 hover:bg-amber-100'
              }`}
            >
              <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" />
              Overlap corner trap!
            </button>
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            <StatCard
              tone={lMode === 'overlap' ? 'amber' : 'emerald'}
              label={lMode === 'overlap' ? 'Wrong Total (Double-Counted)' : 'Total Area'}
              value={lMode === 'overlap' ? '72 sq m!' : '56 sq m'}
              sub={
                lMode === 'horizontal'
                  ? '16 + 40 = 56 sq m'
                  : lMode === 'vertical'
                  ? '32 + 24 = 56 sq m'
                  : '32 + 40 = 72 (16 counted twice!)'
              }
            />
            <StatCard tone="rose" label="Perimeter (Fence)" value="36 m" sub="4+4+6+4+10+8" />
          </div>

          {lMode === 'overlap' ? (
            <CoachTip tone="oops" title="Overlap">
              4×4 corner (16) counted twice → 72 − 16 = <strong>56 sq m</strong>.
            </CoachTip>
          ) : (
            <CoachTip tone="aha" title="Exact Match">
              Practice cut · Both give <strong>56 sq m</strong>.
            </CoachTip>
          )}
        </>
      ) : null}

      {preset === 't' ? (
        <>
          <Scene className="p-3 sm:p-4">
            <svg
              viewBox="0 0 520 296"
              className="mx-auto block w-full max-w-[540px]"
              role="img"
              aria-label="T-shape measuring 12 m wide across top and 9 m tall with cut-up area 60 sq m"
            >
              {/* Scale: 1m = 22px; origin x=128, y=48; width=264, height=198 */}
              {tMode === 'horizontal' ? (
                <g>
                  <rect x="128" y="48" width="264" height="66" fill="#99f6e4" />
                  <rect x="216" y="114" width="88" height="132" fill="#a7f3d0" />
                  <line x1="216" y1="114" x2="304" y2="114" stroke="#0f766e" strokeWidth="2.5" strokeDasharray="7 5" />
                  <text x="260" y="79" textAnchor="middle" className="fill-teal-950 font-mono text-[12px] font-bold">
                    Top Bar: 12 × 3
                  </text>
                  <text x="260" y="97" textAnchor="middle" className="fill-teal-900 font-mono text-[14px] font-extrabold">
                    36 sq m
                  </text>
                  <text x="260" y="176" textAnchor="middle" className="fill-emerald-950 font-mono text-[12px] font-bold">
                    Stem: 4 × 6
                  </text>
                  <text x="260" y="194" textAnchor="middle" className="fill-emerald-900 font-mono text-[14px] font-extrabold">
                    24 sq m
                  </text>
                </g>
              ) : (
                <g>
                  <rect x="128" y="48" width="88" height="66" fill="#bae6fd" />
                  <rect x="216" y="48" width="88" height="198" fill="#a7f3d0" />
                  <rect x="304" y="48" width="88" height="66" fill="#bae6fd" />
                  <line x1="216" y1="48" x2="216" y2="114" stroke="#0f766e" strokeWidth="2.5" strokeDasharray="7 5" />
                  <line x1="304" y1="48" x2="304" y2="114" stroke="#0f766e" strokeWidth="2.5" strokeDasharray="7 5" />
                  <text x="172" y="78" textAnchor="middle" className="fill-sky-950 font-mono text-[11px] font-bold">
                    4 × 3
                  </text>
                  <text x="172" y="95" textAnchor="middle" className="fill-sky-900 font-mono text-[13px] font-extrabold">
                    12
                  </text>
                  <text x="260" y="144" textAnchor="middle" className="fill-emerald-950 font-mono text-[12px] font-bold">
                    4 × 9
                  </text>
                  <text x="260" y="162" textAnchor="middle" className="fill-emerald-900 font-mono text-[14px] font-extrabold">
                    36 sq m
                  </text>
                  <text x="348" y="78" textAnchor="middle" className="fill-sky-950 font-mono text-[11px] font-bold">
                    4 × 3
                  </text>
                  <text x="348" y="95" textAnchor="middle" className="fill-sky-900 font-mono text-[13px] font-extrabold">
                    12
                  </text>
                </g>
              )}

              {/* Outer T-shape fence */}
              <path
                d="M 128 48 L 392 48 L 392 114 L 304 114 L 304 246 L 216 246 L 216 114 L 128 114 Z"
                fill="none"
                stroke="#e11d48"
                strokeWidth="4"
                strokeLinejoin="round"
              />

              {/* Outside dimension labels */}
              <text x="260" y="34" textAnchor="middle" className="fill-slate-800 font-mono text-[12px] font-bold">
                12 m (4 + 4 + 4)
              </text>
              <text x="114" y="85" textAnchor="end" className="fill-slate-800 font-mono text-[12px] font-bold">
                3 m
              </text>
              <text x="406" y="85" textAnchor="start" className="fill-slate-800 font-mono text-[12px] font-bold">
                3 m
              </text>
              <text x="202" y="184" textAnchor="end" className="fill-slate-800 font-mono text-[12px] font-bold">
                6 m
              </text>
              <text x="318" y="184" textAnchor="start" className="fill-slate-800 font-mono text-[12px] font-bold">
                6 m
              </text>
              <text x="260" y="268" textAnchor="middle" className="fill-slate-800 font-mono text-[12px] font-bold">
                4 m
              </text>
            </svg>
          </Scene>

          <div className="flex flex-wrap items-center justify-center gap-2">
            <Pill active={tMode === 'horizontal'} onClick={() => setTMode('horizontal')}>
              <span className="inline-flex items-center gap-1">
                <Scissors className="h-3.5 w-3.5" aria-hidden="true" />
                Top Bar + Stem
              </span>
            </Pill>
            <Pill active={tMode === 'vertical'} onClick={() => setTMode('vertical')}>
              <span className="inline-flex items-center gap-1">
                <Grid2x2 className="h-3.5 w-3.5" aria-hidden="true" />3 Vertical Strips
              </span>
            </Pill>
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            <StatCard
              tone="emerald"
              label="Total Area"
              value="60 sq m"
              sub={tMode === 'horizontal' ? '36 + 24 = 60 sq m' : '12 + 36 + 12 = 60 sq m'}
            />
            <StatCard
              tone="rose"
              label="Perimeter (Fence)"
              value="42 m"
              sub="12+3+4+6+4+6+4+3"
            />
          </div>

          <CoachTip tone="aha" title="Exact Match">
            <Sparkles className="mr-1 inline h-3.5 w-3.5 text-emerald-700" aria-hidden="true" />
            Practice cut · Both give <strong>60 sq m</strong>.
          </CoachTip>
        </>
      ) : null}
    </div>
  );
}

export default function S05FieldClassroomCutsSim() {
  const [tab, setTab] = useState('field');

  return (
    <LabShell note={<AreaFenceLegend />}>
      <div className="flex flex-wrap items-center justify-center gap-1.5">
        {TABS.map((t) => (
          <Pill key={t.id} active={tab === t.id} onClick={() => setTab(t.id)}>
            {t.label}
          </Pill>
        ))}
      </div>

      {tab === 'field' ? <FieldGardenTab /> : null}
      {tab === 'classroom' ? <ClassroomFloorTab /> : null}
      {tab === 'ruler' ? <RulerStationTab /> : null}
      {tab === 'cuts' ? <CutUpShapesTab /> : null}
    </LabShell>
  );
}
