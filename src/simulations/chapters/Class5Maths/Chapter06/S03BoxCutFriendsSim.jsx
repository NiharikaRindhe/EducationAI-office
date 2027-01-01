import { useState } from 'react';
import { CheckCircle2, RotateCcw, Sparkles, ArrowRight, Eye } from 'lucide-react';
import { LabShell, Pill, Scene } from '../../Class6Maths/Chapter01/sims/MathUI';
import { CoachTip } from './Ch06Art';
import { fmtIN, SHOP_LIBRARY_DATA } from './ch06Configs';

const TABS = [
  { id: 'box', label: 'Box Cut' },
  { id: 'friends', label: '3 Friends (69×45)' },
  { id: 'dairy', label: 'Dairy 3-Digit' },
  { id: 'real', label: 'Cinema, Cricket & Shop' },
];

const BOX_PRESETS = [
  {
    id: 'waste',
    pill: '12 × 35 kg',
    title: 'Year of Kitchen Waste',
    subtitle: '12 months × 35 kg each month',
    a: 12,
    b: 35,
    total: 420,
    unit: 'kg',
    prefix: '',
    suffix: ' kg',
    rows: [10, 2],
    cols: [30, 5],
    trapLabel: 'Skip cross boxes? (300 + 10)',
    trapSum: 310,
    rooms: [
      { id: 'r1', r: 0, c: 0, expr: '10 × 30', val: 300, cross: false, bg: 'bg-teal-100', border: 'border-teal-500', text: 'text-teal-900', svgFill: '#ccfbf1', svgStroke: '#0d9488' },
      { id: 'r2', r: 0, c: 1, expr: '10 × 5', val: 50, cross: true, bg: 'bg-amber-100', border: 'border-amber-500', text: 'text-amber-900', svgFill: '#fef3c7', svgStroke: '#d97706' },
      { id: 'r3', r: 1, c: 0, expr: '2 × 30', val: 60, cross: true, bg: 'bg-sky-100', border: 'border-sky-500', text: 'text-sky-900', svgFill: '#e0f2fe', svgStroke: '#0284c7' },
      { id: 'r4', r: 1, c: 1, expr: '2 × 5', val: 10, cross: false, bg: 'bg-rose-100', border: 'border-rose-500', text: 'text-rose-900', svgFill: '#ffe4e6', svgStroke: '#e11d48' },
    ],
  },
  {
    id: 'compost',
    pill: '150 × 24 ₹',
    title: 'Compost Savings',
    subtitle: '150 kg × ₹24/kg (textbook example price)',
    a: 150,
    b: 24,
    total: 3600,
    unit: '₹',
    prefix: '₹',
    suffix: '',
    rows: [100, 50],
    cols: [20, 4],
    trapLabel: 'Skip cross boxes? (2,000 + 200)',
    trapSum: 2200,
    rooms: [
      { id: 'r1', r: 0, c: 0, expr: '100 × 20', val: 2000, cross: false, bg: 'bg-teal-100', border: 'border-teal-500', text: 'text-teal-900', svgFill: '#ccfbf1', svgStroke: '#0d9488' },
      { id: 'r2', r: 0, c: 1, expr: '100 × 4', val: 400, cross: true, bg: 'bg-amber-100', border: 'border-amber-500', text: 'text-amber-900', svgFill: '#fef3c7', svgStroke: '#d97706' },
      { id: 'r3', r: 1, c: 0, expr: '50 × 20', val: 1000, cross: true, bg: 'bg-sky-100', border: 'border-sky-500', text: 'text-sky-900', svgFill: '#e0f2fe', svgStroke: '#0284c7' },
      { id: 'r4', r: 1, c: 1, expr: '50 × 4', val: 200, cross: false, bg: 'bg-rose-100', border: 'border-rose-500', text: 'text-rose-900', svgFill: '#ffe4e6', svgStroke: '#e11d48' },
    ],
  },
];

const FRIEND_PIECES = [
  { id: 'p2400', tag: 'A', expr: '60 × 40', val: 2400, cls: 'bg-teal-100 border-teal-500 text-teal-950', activeCls: 'bg-teal-600 border-teal-800 text-white shadow-md scale-[1.03]' },
  { id: 'p360', tag: 'B', expr: '9 × 40', val: 360, cls: 'bg-sky-100 border-sky-500 text-sky-950', activeCls: 'bg-sky-600 border-sky-800 text-white shadow-md scale-[1.03]' },
  { id: 'p300', tag: 'C', expr: '60 × 5', val: 300, cls: 'bg-amber-100 border-amber-500 text-amber-950', activeCls: 'bg-amber-500 border-amber-800 text-slate-950 shadow-md scale-[1.03]' },
  { id: 'p45', tag: 'D', expr: '9 × 5', val: 45, cls: 'bg-rose-100 border-rose-500 text-rose-950', activeCls: 'bg-rose-600 border-rose-800 text-white shadow-md scale-[1.03]' },
];

const DAIRY_PRESETS = [
  {
    id: 'milk',
    pill: 'Gir Cow Milk (453 × 13)',
    title: 'Gir Cow Milk',
    a: 453,
    b: 13,
    total: 5889,
    prefix: '',
    suffix: ' L',
    digitsCount: 4,
    cols: ['Th', 'H', 'T', 'O'],
    rows: [
      { id: 'ones', place: 'Ones (3 × 453)', value: 1359, digits: ['1', '3', '5', '9'], zeros: 0, note: '3 × 400 = 1,200 · 3 × 50 = 150 · 3 × 3 = 9', tone: 'bg-sky-50 border-sky-300 text-sky-950' },
      { id: 'tens', place: 'Tens (10 × 453)', value: 4530, digits: ['4', '5', '3', '0'], zeros: 1, note: '1 ten × 453 = 453 shifted 1 room left (+0)', tone: 'bg-amber-50 border-amber-300 text-amber-950' },
    ],
  },
  {
    id: 'ghee',
    pill: 'Ghee Sales (574 × 125)',
    title: 'Ghee Sales',
    a: 574,
    b: 125,
    total: 71750,
    prefix: '₹',
    suffix: '',
    digitsCount: 5,
    cols: ['TTh', 'Th', 'H', 'T', 'O'],
    safeguard: true,
    rows: [
      { id: 'ones', place: 'Ones (5 × 574)', value: 2870, digits: ['', '2', '8', '7', '0'], zeros: 0, note: '5 × 500 = 2,500 · 5 × 70 = 350 · 5 × 4 = 20', tone: 'bg-sky-50 border-sky-300 text-sky-950' },
      { id: 'tens', place: 'Tens (20 × 574)', value: 11480, digits: ['1', '1', '4', '8', '0'], zeros: 1, note: '2 tens × 574 = 2 × 5,740 = 11,480 (+0)', tone: 'bg-amber-50 border-amber-400 text-amber-950' },
      { id: 'hundreds', place: 'Hundreds (100 × 574)', value: 57400, digits: ['5', '7', '4', '0', '0'], zeros: 2, note: '1 hundred × 574 = 57,400 (+00)', tone: 'bg-teal-50 border-teal-400 text-teal-950' },
    ],
  },
];

function formatMoneyUnit(val, prefix, suffix) {
  return `${prefix}${fmtIN(val)}${suffix}`;
}

function BoxCutTab() {
  const [presetId, setPresetId] = useState('waste');
  const [picked, setPicked] = useState(() => new Set());
  const [trapOn, setTrapOn] = useState(false);

  const preset = BOX_PRESETS.find((p) => p.id === presetId) || BOX_PRESETS[0];
  const sum = preset.rooms.reduce((acc, rm) => (picked.has(rm.id) ? acc + rm.val : acc), 0);
  const allPicked = preset.rooms.every((rm) => picked.has(rm.id));

  function switchPreset(nextId) {
    setPresetId(nextId);
    setPicked(new Set());
    setTrapOn(false);
  }

  function toggleRoom(id) {
    setTrapOn(false);
    setPicked((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  function pickAll() {
    setTrapOn(false);
    setPicked(new Set(preset.rooms.map((r) => r.id)));
  }

  function clearAll() {
    setTrapOn(false);
    setPicked(new Set());
  }

  function triggerTrap() {
    setPicked(new Set(['r1', 'r4']));
    setTrapOn(true);
  }

  // SVG layout coordinates (generous padding, zero overlap)
  const colX = [110, 350];
  const colW = [234, 150];
  const rowY = [54, 174];
  const rowH = [114, 78];

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center justify-center gap-2">
        {BOX_PRESETS.map((p) => (
          <Pill key={p.id} active={presetId === p.id} onClick={() => switchPreset(p.id)}>
            {p.pill}
          </Pill>
        ))}
      </div>

      <Scene className="p-3 sm:p-4">
        <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
          <p className="text-sm font-bold text-slate-800">{preset.title}</p>
          <div className="rounded-xl border border-teal-200 bg-teal-50 px-3 py-1 font-mono text-sm font-extrabold tabular-nums text-teal-900">
            {fmtIN(preset.a)} × {fmtIN(preset.b)} = ?
          </div>
        </div>

        <svg
          viewBox="0 0 540 278"
          className="mx-auto w-full max-w-[540px] select-none"
          role="group"
          aria-label={`${preset.a} times ${preset.b} box cut grid`}
        >
          {/* Top split headers */}
          <text x={colX[0] + colW[0] / 2} y={32} textAnchor="middle" fontSize="15" fontWeight="800" fill="#0f766e">
            {preset.cols[0]}
          </text>
          <text x={colX[0] + colW[0] + 3} y={32} textAnchor="middle" fontSize="15" fontWeight="800" fill="#94a3b8">
            +
          </text>
          <text x={colX[1] + colW[1] / 2} y={32} textAnchor="middle" fontSize="15" fontWeight="800" fill="#b45309">
            {preset.cols[1]}
          </text>

          {/* Left split headers */}
          <text x={58} y={rowY[0] + rowH[0] / 2 + 5} textAnchor="middle" fontSize="15" fontWeight="800" fill="#0f766e">
            {preset.rows[0]}
          </text>
          <text x={58} y={rowY[0] + rowH[0] + 6} textAnchor="middle" fontSize="14" fontWeight="800" fill="#94a3b8">
            +
          </text>
          <text x={58} y={rowY[1] + rowH[1] / 2 + 5} textAnchor="middle" fontSize="15" fontWeight="800" fill="#0369a1">
            {preset.rows[1]}
          </text>

          {/* 4 interactive rooms */}
          {preset.rooms.map((rm) => {
            const x = colX[rm.c];
            const y = rowY[rm.r];
            const w = colW[rm.c];
            const h = rowH[rm.r];
            const isPicked = picked.has(rm.id);
            const isMissed = trapOn && rm.cross;

            return (
              <g
                key={rm.id}
                role="button"
                tabIndex={0}
                aria-pressed={isPicked}
                aria-label={`${rm.expr} equals ${fmtIN(rm.val)}${isPicked ? ', counted' : ', tap to count'}`}
                onClick={() => toggleRoom(rm.id)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    toggleRoom(rm.id);
                  }
                }}
                className="cursor-pointer focus:outline-none"
              >
                <rect
                  x={x}
                  y={y}
                  width={w}
                  height={h}
                  rx="12"
                  fill={isPicked ? rm.svgFill : isMissed ? '#fef3c7' : '#f8fafc'}
                  stroke={isMissed ? '#d97706' : isPicked ? rm.svgStroke : '#cbd5e1'}
                  strokeWidth={isMissed ? 3.5 : isPicked ? 3 : 2}
                  strokeDasharray={isMissed ? '7 4' : isPicked ? 'none' : '5 4'}
                  className={isMissed ? 'animate-pulse' : ''}
                />
                <text
                  x={x + w / 2}
                  y={y + h / 2 - 14}
                  textAnchor="middle"
                  fontSize="12"
                  fontWeight="700"
                  fill={isPicked ? '#334155' : '#64748b'}
                >
                  {rm.expr}
                </text>
                <text
                  x={x + w / 2}
                  y={y + h / 2 + 12}
                  textAnchor="middle"
                  fontSize={h > 90 ? '24' : '19'}
                  fontWeight="900"
                  fill={isPicked ? '#0f172a' : isMissed ? '#b45309' : '#94a3b8'}
                >
                  {isPicked ? formatMoneyUnit(rm.val, preset.prefix, '') : isMissed ? 'MISSED!' : '?'}
                </text>
                <text
                  x={x + w / 2}
                  y={y + h - 10}
                  textAnchor="middle"
                  fontSize="10"
                  fontWeight="700"
                  fill={isPicked ? '#0f766e' : isMissed ? '#b45309' : '#94a3b8'}
                >
                  {isPicked ? '✓ Counted' : isMissed ? 'Tap to include' : 'Tap room'}
                </text>
              </g>
            );
          })}
        </svg>

        {/* Running sum bar */}
        <div className="mt-2 flex flex-wrap items-center justify-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5">
          {preset.rooms.map((rm, idx) => {
            const on = picked.has(rm.id);
            return (
              <span key={rm.id} className="inline-flex items-center gap-1.5">
                {idx > 0 && <span className="text-xs font-bold text-slate-400">+</span>}
                <span
                  className={`rounded-lg border px-2 py-1 font-mono text-xs font-extrabold tabular-nums transition-all ${
                    on
                      ? `${rm.bg} ${rm.border} ${rm.text}`
                      : trapOn && rm.cross
                      ? 'animate-pulse border-amber-400 bg-amber-100 text-amber-900'
                      : 'border-dashed border-slate-300 bg-white text-slate-400'
                  }`}
                >
                  {on ? fmtIN(rm.val) : trapOn && rm.cross ? 'missed' : '___'}
                </span>
              </span>
            );
          })}
          <span className="text-sm font-black text-slate-500">=</span>
          <span
            className={`rounded-lg px-3 py-1 font-mono text-sm font-black tabular-nums ${
              allPicked
                ? 'bg-emerald-600 text-white shadow-xs'
                : trapOn
                ? 'bg-amber-200 text-amber-950'
                : 'bg-slate-200 text-slate-800'
            }`}
          >
            {formatMoneyUnit(sum, preset.prefix, preset.suffix)}
          </span>
        </div>
      </Scene>

      <div className="flex flex-wrap items-center justify-center gap-2">
        <button
          type="button"
          onClick={pickAll}
          className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-xl bg-teal-700 px-4 py-2 text-xs font-bold text-white shadow-xs transition hover:bg-teal-800"
        >
          <CheckCircle2 className="h-4 w-4" /> Add All 4
        </button>
        <button
          type="button"
          onClick={triggerTrap}
          className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-xl border-2 border-amber-400 bg-amber-50 px-3.5 py-2 text-xs font-bold text-amber-950 transition hover:bg-amber-100"
        >
          {preset.trapLabel}
        </button>
        <button
          type="button"
          onClick={clearAll}
          className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-bold text-slate-700 transition hover:bg-slate-50"
        >
          <RotateCcw className="h-3.5 w-3.5" /> Clear
        </button>
      </div>

      {trapOn ? (
        <CoachTip tone="oops" title="Oops">
          {fmtIN(preset.trapSum)} misses 2 boxes — total is <strong>{formatMoneyUnit(preset.total, preset.prefix, preset.suffix)}</strong>.
        </CoachTip>
      ) : allPicked ? (
        <CoachTip tone="aha" title="Total">
          {preset.rooms.map((r) => fmtIN(r.val)).join(' + ')} = <strong>{formatMoneyUnit(preset.total, preset.prefix, preset.suffix)}</strong>
        </CoachTip>
      ) : null}
    </div>
  );
}

function FriendsTab() {
  const [selected, setSelected] = useState(() => new Set(['p2400']));

  function togglePiece(id) {
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  function highlightAll() {
    setSelected(new Set(FRIEND_PIECES.map((p) => p.id)));
  }

  function clearAll() {
    setSelected(new Set());
  }

  const getPiece = (id) => FRIEND_PIECES.find((p) => p.id === id);
  const selectedSum = FRIEND_PIECES.reduce((acc, p) => (selected.has(p.id) ? acc + p.val : acc), 0);
  const allOn = selected.size === 4;

  function renderChip(id, extra = '') {
    const p = getPiece(id);
    const active = selected.has(id);
    return (
      <button
        key={id}
        type="button"
        aria-pressed={active}
        onClick={() => togglePiece(id)}
        className={`flex min-h-[44px] w-full cursor-pointer flex-col items-center justify-center rounded-xl border-2 px-2 py-1.5 text-center transition-all duration-150 ${
          active ? p.activeCls : `${p.cls} opacity-80 hover:opacity-100`
        } ${extra}`}
      >
        <span className="text-[10px] font-bold uppercase tracking-wide opacity-80">
          {p.tag} · {p.expr}
        </span>
        <span className="font-mono text-sm font-black tabular-nums sm:text-base">
          {fmtIN(p.val)}
        </span>
      </button>
    );
  }

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center justify-center gap-2">
        <span className="rounded-full border border-teal-200 bg-teal-50 px-3 py-1 font-mono text-xs font-extrabold text-teal-900">
          69 × 45 = 3,105
        </span>
        <button
          type="button"
          onClick={highlightAll}
          className="inline-flex min-h-[36px] cursor-pointer items-center gap-1 rounded-xl bg-teal-700 px-3.5 py-1.5 text-xs font-bold text-white hover:bg-teal-800"
        >
          <Sparkles className="h-3.5 w-3.5" /> Highlight All
        </button>
        <button
          type="button"
          onClick={clearAll}
          className="inline-flex min-h-[36px] cursor-pointer items-center gap-1 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-50"
        >
          <RotateCcw className="h-3.5 w-3.5" /> Clear
        </button>
      </div>

      <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
        {/* Nida: 4-room box grid */}
        <Scene className="flex flex-col gap-2 p-3">
          <div className="text-center">
            <p className="text-sm font-extrabold text-slate-800">Nida</p>
            <p className="text-[11px] font-medium text-slate-500">Box grid · Column sums</p>
          </div>
          <div className="grid grid-cols-[28px_1fr_1fr] items-center gap-1.5">
            <span />
            <span className="text-center font-mono text-xs font-extrabold text-teal-800">60</span>
            <span className="text-center font-mono text-xs font-extrabold text-sky-800">9</span>

            <span className="text-center font-mono text-xs font-extrabold text-slate-700">40</span>
            {renderChip('p2400')}
            {renderChip('p360')}

            <span className="text-center font-mono text-xs font-extrabold text-slate-700">5</span>
            {renderChip('p300')}
            {renderChip('p45')}

            <span className="text-center text-[10px] font-bold text-slate-400">Sum</span>
            <div className="rounded-lg bg-slate-100 py-1 text-center font-mono text-xs font-extrabold tabular-nums text-slate-800">
              2,700
            </div>
            <div className="rounded-lg bg-slate-100 py-1 text-center font-mono text-xs font-extrabold tabular-nums text-slate-800">
              405
            </div>
          </div>
          <div className="mt-auto rounded-lg bg-emerald-50 px-2 py-1.5 text-center font-mono text-xs font-black tabular-nums text-emerald-900">
            2,700 + 405 = 3,105
          </div>
        </Scene>

        {/* Kanti: 4-line list */}
        <Scene className="flex flex-col gap-2 p-3">
          <div className="text-center">
            <p className="text-sm font-extrabold text-slate-800">Kanti</p>
            <p className="text-[11px] font-medium text-slate-500">4-line stacked list</p>
          </div>
          <div className="flex flex-col gap-1.5">
            {renderChip('p45')}
            {renderChip('p300')}
            {renderChip('p360')}
            {renderChip('p2400')}
          </div>
          <div className="mt-auto rounded-lg bg-emerald-50 px-2 py-1.5 text-center font-mono text-xs font-black tabular-nums text-emerald-900">
            Total = 3,105
          </div>
        </Scene>

        {/* John: Row-wise */}
        <Scene className="flex flex-col gap-2 p-3">
          <div className="text-center">
            <p className="text-sm font-extrabold text-slate-800">John</p>
            <p className="text-[11px] font-medium text-slate-500">Row-wise (5 × 69, then 40 × 69)</p>
          </div>
          <div className="flex flex-col gap-2.5">
            <div className="rounded-xl border border-slate-200 bg-slate-50/80 p-2">
              <div className="mb-1 flex items-center justify-between text-[11px] font-bold text-slate-600">
                <span>Row 1: 5 × 69</span>
                <span className="font-mono font-extrabold text-slate-900">= 345</span>
              </div>
              <div className="grid grid-cols-2 gap-1.5">
                {renderChip('p300')}
                {renderChip('p45')}
              </div>
            </div>
            <div className="rounded-xl border border-slate-200 bg-slate-50/80 p-2">
              <div className="mb-1 flex items-center justify-between text-[11px] font-bold text-slate-600">
                <span>Row 2: 40 × 69</span>
                <span className="font-mono font-extrabold text-slate-900">= 2,760</span>
              </div>
              <div className="grid grid-cols-2 gap-1.5">
                {renderChip('p2400')}
                {renderChip('p360')}
              </div>
            </div>
          </div>
          <div className="mt-auto rounded-lg bg-emerald-50 px-2 py-1.5 text-center font-mono text-xs font-black tabular-nums text-emerald-900">
            345 + 2,760 = 3,105
          </div>
        </Scene>
      </div>

      {selected.size > 0 && (
        <CoachTip tone={allOn ? 'aha' : 'info'} title={allOn ? 'Same 4' : 'Sum'}>
          <strong className="font-mono tabular-nums">
            {FRIEND_PIECES.filter((p) => selected.has(p.id)).map((p) => fmtIN(p.val)).join(' + ')} = {fmtIN(selectedSum)}
          </strong>
        </CoachTip>
      )}
    </div>
  );
}

function DairyTab() {
  const [presetId, setPresetId] = useState('ghee');
  const [step, setStep] = useState(0);

  const preset = DAIRY_PRESETS.find((p) => p.id === presetId) || DAIRY_PRESETS[0];
  const maxSteps = preset.rows.length;
  const shownSum = preset.rows.slice(0, step).reduce((acc, r) => acc + r.value, 0);
  const done = step >= maxSteps;

  function selectPreset(id) {
    setPresetId(id);
    setStep(0);
  }

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center justify-center gap-2">
        {DAIRY_PRESETS.map((p) => (
          <Pill key={p.id} active={presetId === p.id} onClick={() => selectPreset(p.id)}>
            {p.pill}
          </Pill>
        ))}
      </div>

      {preset.safeguard && (
        <CoachTip tone="oops" title="p. 83 fix">
          p. 83 fix: <strong>20 × 574 = 11,480</strong> (not 2 × 3,740)
        </CoachTip>
      )}

      <Scene className="p-3 sm:p-4">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <p className="text-sm font-extrabold text-slate-800">{preset.title}</p>
          <div className="rounded-xl border border-teal-200 bg-teal-50 px-3 py-1 font-mono text-sm font-black tabular-nums text-teal-900">
            {fmtIN(preset.a)} × {fmtIN(preset.b)}
          </div>
        </div>

        {/* Aligned place-value table */}
        <div className="overflow-x-auto">
          <div className="mx-auto flex min-w-[320px] max-w-[600px] flex-col gap-2">
            {/* Header row */}
            <div className="flex items-center gap-2 px-1">
              <div className="w-36 shrink-0 text-[11px] font-bold uppercase tracking-wide text-slate-400 sm:w-44">
                Row
              </div>
              <div
                className="grid flex-1 gap-1 text-center"
                style={{ gridTemplateColumns: `repeat(${preset.digitsCount}, minmax(0, 1fr))` }}
              >
                {preset.cols.map((c) => (
                  <span key={c} className="rounded-md bg-slate-100 py-0.5 text-[10px] font-extrabold text-slate-500">
                    {c}
                  </span>
                ))}
              </div>
            </div>

            {/* Revealed partial rows */}
            {preset.rows.map((row, idx) => {
              const visible = idx < step;
              const zeroStartIdx = row.digits.length - row.zeros;
              return (
                <div
                  key={row.id}
                  className={`flex flex-col gap-1 rounded-xl border p-2 transition-all duration-200 ${
                    visible ? row.tone : 'border-dashed border-slate-200 bg-slate-50/70 opacity-60'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <div className="w-36 shrink-0 text-xs font-extrabold sm:w-44">
                      {row.place}
                    </div>
                    <div
                      className="grid flex-1 gap-1 text-center"
                      style={{ gridTemplateColumns: `repeat(${preset.digitsCount}, minmax(0, 1fr))` }}
                    >
                      {row.digits.map((d, di) => {
                        const isPlaceholderZero = visible && row.zeros > 0 && di >= zeroStartIdx;
                        return (
                          <span
                            key={di}
                            className={`flex h-9 items-center justify-center rounded-lg font-mono text-base font-black tabular-nums ${
                              !visible
                                ? 'bg-white/60 text-slate-300'
                                : isPlaceholderZero
                                ? 'border-2 border-amber-500 bg-amber-300 text-amber-950 shadow-xs'
                                : d === ''
                                ? 'bg-transparent'
                                : 'bg-white text-slate-900 shadow-2xs'
                            }`}
                          >
                            {visible ? d : '·'}
                          </span>
                        );
                      })}
                    </div>
                  </div>
                  {visible && (
                    <p className="pl-1 text-[11px] font-semibold opacity-85">
                      {row.note}
                    </p>
                  )}
                </div>
              );
            })}

            {/* Running Total Row */}
            <div className="mt-1 flex items-center gap-2 rounded-xl border-2 border-emerald-400 bg-emerald-50 p-2">
              <div className="w-36 shrink-0 text-xs font-black text-emerald-950 sm:w-44">
                {done ? 'Final Total' : 'Sum so far'}
              </div>
              <div className="flex flex-1 items-center justify-end pr-2 font-mono text-xl font-black tabular-nums text-emerald-900">
                {step === 0 ? '—' : formatMoneyUnit(shownSum, preset.prefix, preset.suffix)}
              </div>
            </div>
          </div>
        </div>
      </Scene>

      <div className="flex flex-wrap items-center justify-center gap-2">
        <button
          type="button"
          disabled={done}
          onClick={() => setStep((s) => Math.min(maxSteps, s + 1))}
          className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-xl bg-teal-700 px-4 py-2 text-xs font-bold text-white shadow-xs hover:bg-teal-800 disabled:cursor-not-allowed disabled:opacity-45"
        >
          <ArrowRight className="h-4 w-4" />
          {done ? 'All Rows Shown' : step === 0 ? 'Step 1: Ones' : step === 1 ? 'Step 2: Tens' : 'Step 3: Hundreds'}
        </button>
        <button
          type="button"
          onClick={() => setStep(maxSteps)}
          className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-xl border border-teal-300 bg-teal-50 px-3.5 py-2 text-xs font-bold text-teal-900 hover:bg-teal-100"
        >
          <Eye className="h-4 w-4" /> Show All
        </button>
        <button
          type="button"
          onClick={() => setStep(0)}
          className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50"
        >
          <RotateCcw className="h-3.5 w-3.5" /> Reset
        </button>
      </div>

      {done && (
        <CoachTip tone="aha" title="Total">
          {preset.rows.map((r) => fmtIN(r.value)).join(' + ')} = <strong>{formatMoneyUnit(preset.total, preset.prefix, preset.suffix)}</strong>
        </CoachTip>
      )}
    </div>
  );
}

function CinemaPanel() {
  const { rows, cols, fullStart, extraRows } = SHOP_LIBRARY_DATA.cinema;
  const [step, setStep] = useState(0); // 0, 1 (4 rows=48), 2 (4+3=7 rows=84)
  const filledRows = step === 0 ? 0 : step === 1 ? fullStart : fullStart + extraRows;
  const people = filledRows * cols;

  return (
    <div className="flex flex-col gap-3">
      <Scene className="p-3 sm:p-4">
        <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
          <p className="text-sm font-extrabold text-slate-800">
            Cinema Hall ({rows} rows × {cols} seats = {rows * cols})
          </p>
          <span className="rounded-lg bg-teal-50 px-2.5 py-1 font-mono text-xs font-black tabular-nums text-teal-900">
            Seated: {people} / {rows * cols}
          </span>
        </div>

        <svg viewBox="0 0 520 264" className="mx-auto w-full max-w-[520px]" role="img" aria-label="Cinema 8 by 12 seat grid">
          {/* Screen */}
          <rect x="70" y="10" width="380" height="16" rx="8" fill="#cbd5e1" />
          <text x="260" y="22" textAnchor="middle" fontSize="10" fontWeight="800" fill="#334155">
            CINEMA SCREEN
          </text>

          {Array.from({ length: rows }).map((_, rIdx) => {
            const y = 38 + rIdx * 27;
            const isStep1 = step >= 1 && rIdx < fullStart;
            const isStep2 = step >= 2 && rIdx >= fullStart && rIdx < fullStart + extraRows;
            const rowTag = isStep1 ? 'S1' : isStep2 ? 'S2' : 'Empty';
            const fill = isStep1 ? '#0d9488' : isStep2 ? '#f59e0b' : '#f1f5f9';
            const stroke = isStep1 ? '#0f766e' : isStep2 ? '#b45309' : '#cbd5e1';

            return (
              <g key={rIdx}>
                <text x="40" y={y + 14} textAnchor="end" fontSize="11" fontWeight="700" fill="#475569">
                  Row {rIdx + 1}
                </text>
                {Array.from({ length: cols }).map((__, cIdx) => {
                  const x = 56 + cIdx * 31;
                  return (
                    <rect
                      key={cIdx}
                      x={x}
                      y={y}
                      width="24"
                      height="19"
                      rx="5"
                      fill={fill}
                      stroke={stroke}
                      strokeWidth="1.2"
                    />
                  );
                })}
                <text
                  x="436"
                  y={y + 14}
                  fontSize="10"
                  fontWeight="800"
                  fill={isStep1 ? '#0f766e' : isStep2 ? '#b45309' : '#94a3b8'}
                >
                  {rowTag}
                </text>
              </g>
            );
          })}
        </svg>
      </Scene>

      <div className="flex flex-wrap items-center justify-center gap-2">
        <button
          type="button"
          onClick={() => setStep(1)}
          className={`min-h-[40px] cursor-pointer rounded-xl border-2 px-3.5 py-2 text-xs font-bold transition ${
            step === 1 ? 'border-teal-700 bg-teal-700 text-white' : 'border-teal-300 bg-teal-50 text-teal-900 hover:bg-teal-100'
          }`}
        >
          Step 1: Fill 4 rows (48)
        </button>
        <button
          type="button"
          disabled={step < 1}
          onClick={() => setStep(2)}
          className={`min-h-[40px] cursor-pointer rounded-xl border-2 px-3.5 py-2 text-xs font-bold transition disabled:cursor-not-allowed disabled:opacity-45 ${
            step === 2 ? 'border-amber-600 bg-amber-500 text-slate-950' : 'border-amber-300 bg-amber-50 text-amber-950 hover:bg-amber-100'
          }`}
        >
          Step 2: Fill 3 empty rows (+36)
        </button>
        <button
          type="button"
          onClick={() => setStep(0)}
          className="inline-flex min-h-[40px] cursor-pointer items-center gap-1 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50"
        >
          <RotateCcw className="h-3.5 w-3.5" /> Reset
        </button>
      </div>

      {step > 0 && (
        <CoachTip tone={step === 2 ? 'aha' : 'info'} title={step === 2 ? 'Total' : 'Step 1'}>
          {step === 1 ? '4 × 12 = 48 (rows 1–4)' : '48 + 36 = 84 (row 8 empty)'}
        </CoachTip>
      )}
    </div>
  );
}

function CricketPanel() {
  const { fours, sixes, running, extras } = SHOP_LIBRARY_DATA.cricket;
  const items = [
    { id: 'f', label: `Fours (${fours} × 4)`, val: fours * 4, color: 'bg-sky-500', tint: 'border-sky-300 bg-sky-50 text-sky-950' },
    { id: 's', label: `Sixes (${sixes} × 6)`, val: sixes * 6, color: 'bg-teal-600', tint: 'border-teal-300 bg-teal-50 text-teal-950' },
    { id: 'r', label: 'Running between wickets', val: running, color: 'bg-amber-500', tint: 'border-amber-300 bg-amber-50 text-amber-950' },
    { id: 'e', label: 'Extras (wides/no-balls)', val: extras, color: 'bg-rose-500', tint: 'border-rose-300 bg-rose-50 text-rose-950' },
  ];
  const [picked, setPicked] = useState(() => new Set(items.map((i) => i.id)));
  const maxVal = running;
  const total = items.reduce((a, i) => (picked.has(i.id) ? a + i.val : a), 0);

  function toggle(id) {
    setPicked((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  return (
    <div className="flex flex-col gap-3">
      <Scene className="flex flex-col gap-2.5 p-3 sm:p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-sm font-extrabold text-slate-800">Cricket Scoreboard Breakdown</p>
          <span className="rounded-lg bg-emerald-100 px-3 py-1 font-mono text-sm font-black tabular-nums text-emerald-900">
            Total: {total} runs
          </span>
        </div>
        {items.map((item) => {
          const on = picked.has(item.id);
          const pct = Math.max(8, Math.round((item.val / maxVal) * 100));
          return (
            <button
              key={item.id}
              type="button"
              aria-pressed={on}
              onClick={() => toggle(item.id)}
              className={`flex cursor-pointer flex-col gap-1.5 rounded-xl border-2 px-3 py-2 text-left transition ${
                on ? item.tint : 'border-dashed border-slate-200 bg-slate-50 opacity-55'
              }`}
            >
              <div className="flex items-center justify-between gap-2 text-xs font-extrabold">
                <span>{on ? '✓ ' : '+ '}{item.label}</span>
                <span className="font-mono text-sm font-black tabular-nums">{item.val}</span>
              </div>
              <div className="h-3.5 w-full overflow-hidden rounded-full bg-white/80">
                <div className={`h-full rounded-full transition-all ${on ? item.color : 'bg-slate-300'}`} style={{ width: `${pct}%` }} />
              </div>
            </button>
          );
        })}
      </Scene>
      <CoachTip tone="aha" title="Total">
        96 + 108 + 234 + 23 = <strong>461 runs</strong>
      </CoachTip>
    </div>
  );
}

function ShopPanel() {
  const { bulbs, bulbPrice, tubes, tubePrice } = SHOP_LIBRARY_DATA.shop;
  const bulbTotal = bulbs * bulbPrice;
  const tubeTotal = tubes * tubePrice;
  const grandTotal = bulbTotal + tubeTotal;
  const [showTotal, setShowTotal] = useState(true);

  return (
    <div className="flex flex-col gap-3">
      <Scene className="grid grid-cols-1 gap-3 p-3 sm:grid-cols-2 sm:p-4">
        <div className="flex flex-col gap-2 rounded-xl border-2 border-amber-300 bg-amber-50 p-3">
          <p className="text-xs font-extrabold uppercase tracking-wide text-amber-800">Bulbs · Anjali&apos;s Shop</p>
          <p className="font-mono text-lg font-black text-amber-950">{bulbs} × ₹{bulbPrice} = ₹{fmtIN(bulbTotal)}</p>
          <div className="grid grid-cols-2 gap-1.5 text-center text-xs font-bold">
            <div className="rounded-lg bg-white p-2 text-amber-900">10 × 25 = <strong>₹250</strong></div>
            <div className="rounded-lg bg-white p-2 text-amber-900">5 × 25 = <strong>₹125</strong></div>
          </div>
        </div>
        <div className="flex flex-col gap-2 rounded-xl border-2 border-sky-300 bg-sky-50 p-3">
          <p className="text-xs font-extrabold uppercase tracking-wide text-sky-800">Tube Lights</p>
          <p className="font-mono text-lg font-black text-sky-950">{tubes} × ₹{tubePrice} = ₹{fmtIN(tubeTotal)}</p>
          <div className="grid grid-cols-2 gap-1.5 text-center text-xs font-bold">
            <div className="rounded-lg bg-white p-2 text-sky-900">10 × 34 = <strong>₹340</strong></div>
            <div className="rounded-lg bg-white p-2 text-sky-900">2 × 34 = <strong>₹68</strong></div>
          </div>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border-2 border-emerald-400 bg-emerald-50 px-4 py-3 sm:col-span-2">
          <span className="text-sm font-extrabold text-emerald-950">Total Shop Bill</span>
          <div className="flex items-center gap-2">
            <span className="font-mono text-xl font-black tabular-nums text-emerald-900">
              {showTotal ? `₹${fmtIN(bulbTotal)} + ₹${fmtIN(tubeTotal)} = ₹${fmtIN(grandTotal)}` : `₹${fmtIN(bulbTotal)} + ₹${fmtIN(tubeTotal)} = ?`}
            </span>
            <button
              type="button"
              onClick={() => setShowTotal((v) => !v)}
              className="cursor-pointer rounded-lg border border-emerald-400 bg-white px-2.5 py-1 text-xs font-bold text-emerald-900 hover:bg-emerald-100"
            >
              {showTotal ? 'Hide' : 'Add'}
            </button>
          </div>
        </div>
      </Scene>
      <CoachTip tone="aha" title="Total">
        <strong>₹375 + ₹408 = ₹783</strong>
      </CoachTip>
    </div>
  );
}

function LibraryPanel() {
  const { shelves, perShelf } = SHOP_LIBRARY_DATA.library;
  const tensVal = 80 * perShelf;
  const onesVal = 6 * perShelf;
  const total = shelves * perShelf;
  const [part80, setPart80] = useState(true);
  const [part6, setPart6] = useState(true);

  const sum = (part80 ? tensVal : 0) + (part6 ? onesVal : 0);

  return (
    <div className="flex flex-col gap-3">
      <Scene className="flex flex-col gap-3 p-3 sm:p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-sm font-extrabold text-slate-800">
            Library ({shelves} shelves × {perShelf} books)
          </p>
          <span className="rounded-lg bg-teal-50 px-3 py-1 font-mono text-sm font-black tabular-nums text-teal-900">
            {fmtIN(sum)} books
          </span>
        </div>
        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-[4fr_1.4fr]">
          <button
            type="button"
            aria-pressed={part80}
            onClick={() => setPart80((v) => !v)}
            className={`flex min-h-[84px] cursor-pointer flex-col items-center justify-center rounded-xl border-2 p-3 transition ${
              part80 ? 'border-teal-500 bg-teal-100 text-teal-950' : 'border-dashed border-slate-300 bg-slate-50 text-slate-400'
            }`}
          >
            <span className="text-xs font-extrabold">80 shelves × {perShelf} books</span>
            <span className="font-mono text-2xl font-black tabular-nums">{fmtIN(tensVal)}</span>
            <span className="text-[11px] font-semibold opacity-80">8,000 + 4,800 + 160</span>
          </button>
          <button
            type="button"
            aria-pressed={part6}
            onClick={() => setPart6((v) => !v)}
            className={`flex min-h-[84px] cursor-pointer flex-col items-center justify-center rounded-xl border-2 p-3 transition ${
              part6 ? 'border-amber-500 bg-amber-100 text-amber-950' : 'border-dashed border-slate-300 bg-slate-50 text-slate-400'
            }`}
          >
            <span className="text-xs font-extrabold">6 × {perShelf}</span>
            <span className="font-mono text-xl font-black tabular-nums">{fmtIN(onesVal)}</span>
            <span className="text-[11px] font-semibold opacity-80">600 + 360 + 12</span>
          </button>
        </div>
      </Scene>
      <CoachTip tone="aha" title="Total">
        12,960 + 972 = <strong>{fmtIN(total)} books</strong>
      </CoachTip>
    </div>
  );
}

function RealLifeTab() {
  const [sub, setSub] = useState('cinema');
  const subs = [
    { id: 'cinema', label: 'Cinema (8×12)' },
    { id: 'cricket', label: 'Cricket' },
    { id: 'shop', label: 'Shop (Anjali)' },
    { id: 'library', label: 'Library' },
  ];

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center justify-center gap-2">
        {subs.map((s) => (
          <Pill key={s.id} active={sub === s.id} onClick={() => setSub(s.id)}>
            {s.label}
          </Pill>
        ))}
      </div>
      {sub === 'cinema' && <CinemaPanel />}
      {sub === 'cricket' && <CricketPanel />}
      {sub === 'shop' && <ShopPanel />}
      {sub === 'library' && <LibraryPanel />}
    </div>
  );
}

export default function S03BoxCutFriendsSim() {
  const [tab, setTab] = useState('box');

  return (
    <LabShell>
      <div className="flex flex-wrap items-center justify-center gap-1.5">
        {TABS.map((t) => (
          <Pill key={t.id} active={tab === t.id} onClick={() => setTab(t.id)}>
            {t.label}
          </Pill>
        ))}
      </div>

      {tab === 'box' && <BoxCutTab />}
      {tab === 'friends' && <FriendsTab />}
      {tab === 'dairy' && <DairyTab />}
      {tab === 'real' && <RealLifeTab />}
    </LabShell>
  );
}
