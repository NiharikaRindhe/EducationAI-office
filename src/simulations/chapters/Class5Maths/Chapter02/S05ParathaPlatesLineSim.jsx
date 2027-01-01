import { useState } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, RotateCcw, Sparkles, Utensils } from 'lucide-react';
import { LabShell, Pill, Scene } from '../../Class6Maths/Chapter01/sims/MathUI';
import {
  FAMILY_HALVES_DAY,
  FAMILY_QUARTERS_DAY,
  TWO_NAME_PRESETS,
  fmtMixedText,
} from './ch02Configs';
import { FracStack, MixedFracBadge, ParathaDisk, PizzaDisk } from './Ch02Art';

const TABS = [
  { id: 'plates', label: 'Plates + Line' },
  { id: 'feast', label: 'Family Feast' },
  { id: 'pizza', label: 'Pizza Handoff' },
  { id: 'names', label: 'Two Names' },
];

const HALF_PRESETS = [5, 6, 7, 8];
const QUARTER_PRESETS = [7, 9, 10, 12];

function WholeLabel({ n, d }) {
  const whole = Math.floor(n / d);
  const rem = n % d;
  if (n === 0) return '0 pieces — empty table!';
  if (rem === 0) return `${whole} exact whole ${whole === 1 ? 'plate' : 'plates'} — 0 leftovers!`;
  if (whole === 0) return `${rem} of ${d} parts (less than 1 whole plate)`;
  return `${whole} whole ${whole === 1 ? 'plate' : 'plates'} + ${rem}/${d} left over`;
}

function ParathaPlateRow({ pieces, denom, diskSize = 86 }) {
  const full = Math.floor(pieces / denom);
  const rem = pieces % denom;
  const slots = [];

  for (let i = 0; i < full; i += 1) {
    slots.push({ key: `full-${i}`, filled: denom, isWhole: true });
  }
  if (rem > 0) {
    slots.push({ key: 'rem', filled: rem, isWhole: false });
  }
  if (slots.length === 0) {
    slots.push({ key: 'empty', filled: 0, isWhole: false });
  }

  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      {slots.map((slot, idx) => (
        <div
          key={slot.key}
          className={`flex flex-col items-center gap-1 rounded-2xl border p-2 transition-all duration-200 ${
            slot.isWhole
              ? 'border-amber-300 bg-amber-50/90 shadow-xs ring-2 ring-amber-200/70'
              : slot.filled === 0
                ? 'border-dashed border-slate-300 bg-slate-50/70'
                : 'border-orange-200 bg-orange-50/70'
          }`}
        >
          <ParathaDisk
            slices={denom}
            filled={slot.filled}
            size={diskSize}
            fillColor={slot.isWhole ? '#f59e0b' : '#fb923c'}
            label={slot.isWhole ? `Whole paratha ${idx + 1}` : `${slot.filled}/${denom} paratha`}
          />
          <span
            className={`rounded-full px-2 py-0.5 font-mono text-[11px] font-bold ${
              slot.isWhole
                ? 'bg-amber-200/80 text-amber-950'
                : slot.filled === 0
                  ? 'bg-slate-200/80 text-slate-600'
                  : 'bg-orange-200/80 text-orange-950'
            }`}
          >
            {slot.isWhole ? `1 whole (${denom}/${denom})` : `${slot.filled}/${denom}`}
          </span>
        </div>
      ))}
    </div>
  );
}

function NumberLine0To4({ pieces, denom }) {
  const width = 640;
  const height = 136;
  const left = 42;
  const right = 598;
  const span = right - left;
  const unitW = span / 4;
  const axisY = 82;
  const maxPieces = 4 * denom;
  const tickStep = unitW / denom;
  const landX = left + pieces * tickStep;
  const mixedText = fmtMixedText(pieces, denom);
  const isWhole = pieces > 0 && pieces % denom === 0;

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      className="h-auto w-full select-none"
      role="img"
      aria-label={`Number line from 0 to 4 showing ${pieces}/${denom} equals ${mixedText}`}
    >
      {/* Gentle track highlight from 0 to current landing point */}
      <rect
        x={left}
        y={axisY - 5}
        width={Math.max(0, landX - left)}
        height="10"
        rx="5"
        fill={isWhole ? '#fcd34d' : '#99f6e4'}
        opacity="0.75"
      />

      {/* Base axis line */}
      <line x1={left - 8} y1={axisY} x2={right + 14} y2={axisY} stroke="#334155" strokeWidth="3" strokeLinecap="round" />
      <polygon points={`${right + 18},${axisY} ${right + 8},${axisY - 5} ${right + 8},${axisY + 5}`} fill="#334155" />

      {/* Jump arches for each piece */}
      {Array.from({ length: pieces }, (_, i) => {
        const x1 = left + i * tickStep;
        const x2 = left + (i + 1) * tickStep;
        const mx = (x1 + x2) / 2;
        const archH = denom === 2 ? 32 : 24;
        const isLast = i === pieces - 1;
        return (
          <path
            key={i}
            d={`M ${x1} ${axisY - 4} Q ${mx} ${axisY - archH - 4} ${x2} ${axisY - 4}`}
            fill="none"
            stroke={isLast ? '#0f766e' : '#d97706'}
            strokeWidth={isLast ? 3 : 2.1}
            strokeLinecap="round"
            opacity={isLast ? 1 : 0.72}
          />
        );
      })}

      {/* Ticks for every half or quarter */}
      {Array.from({ length: maxPieces + 1 }, (_, i) => {
        const x = left + i * tickStep;
        const wholeTick = i % denom === 0;
        const wholeVal = i / denom;
        const showSubLabel = denom === 2 ? !wholeTick : i % 2 === 1 && i === pieces;
        return (
          <g key={i}>
            <line
              x1={x}
              y1={axisY - (wholeTick ? 11 : 6)}
              x2={x}
              y2={axisY + (wholeTick ? 12 : 7)}
              stroke={wholeTick ? '#0f172a' : '#64748b'}
              strokeWidth={wholeTick ? 2.6 : 1.6}
            />
            {wholeTick && (
              <text
                x={x}
                y={axisY + 32}
                textAnchor="middle"
                fontSize="16"
                fontWeight="800"
                fill={pieces === i ? '#0f766e' : '#0f172a'}
              >
                {wholeVal}
              </text>
            )}
            {showSubLabel && (
              <text
                x={x}
                y={axisY + 28}
                textAnchor="middle"
                fontSize="10.5"
                fontWeight="700"
                fill={i === pieces ? '#0f766e' : '#64748b'}
              >
                {i}/{denom}
              </text>
            )}
          </g>
        );
      })}

      {/* Glowing landing dot & callout pill */}
      <circle cx={landX} cy={axisY} r="13" fill={isWhole ? '#f59e0b' : '#0d9488'} opacity="0.25" />
      <circle
        cx={landX}
        cy={axisY}
        r="7.5"
        fill={isWhole ? '#d97706' : '#0f766e'}
        stroke="#ffffff"
        strokeWidth="2.5"
      />
      <g transform={`translate(${Math.min(Math.max(landX, 74), width - 74)}, 22)`}>
        <rect
          x="-54"
          y="-16"
          width="108"
          height="26"
          rx="13"
          fill={isWhole ? '#b45309' : '#0f766e'}
        />
        <text x="0" y="2" textAnchor="middle" fontSize="12.5" fontWeight="800" fill="#ffffff">
          {pieces}/{denom} = {mixedText}
        </text>
      </g>
    </svg>
  );
}

function PlatesLineTab() {
  const [denom, setDenom] = useState(2);
  const [pieces, setPieces] = useState(5);
  const maxPieces = denom * 4;
  const isWhole = pieces > 0 && pieces % denom === 0;
  const presets = denom === 2 ? HALF_PRESETS : QUARTER_PRESETS;

  function switchDenom(nextDenom) {
    setDenom(nextDenom);
    setPieces(nextDenom === 2 ? 5 : 9);
  }

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center justify-center gap-2">
        <Pill active={denom === 2} onClick={() => switchDenom(2)}>
          Halves (1/2)
        </Pill>
        <Pill active={denom === 4} onClick={() => switchDenom(4)}>
          Quarters (1/4)
        </Pill>
      </div>

      <Scene className="flex flex-col gap-4 p-4">
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-amber-200 bg-amber-50/70 px-3 py-2">
          <div className="flex items-center gap-2 text-sm font-extrabold text-slate-900">
            <FracStack n={pieces} d={denom} colorClass="text-amber-900" />
            <span className="text-slate-400">=</span>
            <MixedFracBadge n={pieces} d={denom} size="lg" className="text-teal-800" />
            <span className="text-xs font-semibold text-slate-600">parathas</span>
          </div>
          {isWhole ? (
            <span className="inline-flex items-center gap-1 rounded-full bg-amber-200 px-3 py-1 text-xs font-extrabold text-amber-950">
              <Sparkles className="h-3.5 w-3.5" /> Exact whole plates — 0 leftovers!
            </span>
          ) : (
            <span className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-slate-700 border border-slate-200">
              <WholeLabel n={pieces} d={denom} />
            </span>
          )}
        </div>

        <ParathaPlateRow pieces={pieces} denom={denom} diskSize={84} />

        <div className="rounded-2xl border border-slate-200 bg-white px-2 py-2 sm:px-4">
          <NumberLine0To4 pieces={pieces} denom={denom} />
        </div>
      </Scene>

      <div className="flex flex-wrap items-center justify-center gap-2">
        <button
          type="button"
          onClick={() => setPieces((p) => Math.max(0, p - 1))}
          disabled={pieces <= 0}
          className="cursor-pointer rounded-full border border-slate-300 bg-white px-4 py-2 text-xs font-extrabold text-slate-800 shadow-2xs hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
        >
          −1 Piece
        </button>
        <button
          type="button"
          onClick={() => setPieces((p) => Math.min(maxPieces, p + 1))}
          disabled={pieces >= maxPieces}
          className="cursor-pointer rounded-full border border-teal-700 bg-teal-700 px-4 py-2 text-xs font-extrabold text-white shadow-xs hover:bg-teal-800 disabled:cursor-not-allowed disabled:opacity-40"
        >
          +1 Piece
        </button>
        <div className="flex flex-wrap items-center justify-center gap-1.5 pl-1">
          {presets.map((val) => (
            <Pill key={val} active={pieces === val} onClick={() => setPieces(val)}>
              {val}/{denom}
            </Pill>
          ))}
        </div>
      </div>
    </div>
  );
}

function MiniFamilyDisks({ pieces, denom }) {
  const full = Math.floor(pieces / denom);
  const rem = pieces % denom;
  const shown = [];
  for (let i = 0; i < full; i += 1) shown.push({ filled: denom, key: `f-${i}` });
  if (rem > 0) shown.push({ filled: rem, key: 'r' });

  return (
    <div className="flex flex-wrap items-center justify-center gap-1">
      {shown.map((d) => (
        <ParathaDisk
          key={d.key}
          slices={denom}
          filled={d.filled}
          size={36}
          fillColor={d.filled === denom ? '#f59e0b' : '#fb923c'}
        />
      ))}
    </div>
  );
}

function FamilyFeastTab() {
  const [day, setDay] = useState('halves');
  const [movedIdx, setMovedIdx] = useState([]);

  const isHalves = day === 'halves';
  const denom = isHalves ? 2 : 4;
  const family = isHalves ? FAMILY_HALVES_DAY : FAMILY_QUARTERS_DAY;
  const targetPieces = isHalves ? 36 : 52;
  const targetWholes = isHalves ? 18 : 13;

  const movedTotal = movedIdx.reduce((sum, idx) => sum + family[idx].pieces, 0);
  const allMoved = movedIdx.length === family.length;
  const trayWholes = Math.floor(movedTotal / denom);
  const trayRem = movedTotal % denom;

  function switchDay(nextDay) {
    setDay(nextDay);
    setMovedIdx([]);
  }

  function togglePlate(idx) {
    setMovedIdx((prev) =>
      prev.includes(idx) ? prev.filter((item) => item !== idx) : [...prev, idx],
    );
  }

  function moveAll() {
    setMovedIdx(family.map((_, idx) => idx));
  }

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center justify-center gap-2">
        <Pill active={isHalves} onClick={() => switchDay('halves')}>
          Halves-Day (18)
        </Pill>
        <Pill active={!isHalves} onClick={() => switchDay('quarters')}>
          Quarters-Day (13)
        </Pill>
        <button
          type="button"
          onClick={moveAll}
          disabled={allMoved}
          className="cursor-pointer rounded-full border border-amber-600 bg-amber-500 px-3.5 py-1.5 text-xs font-extrabold text-white shadow-xs hover:bg-amber-600 disabled:cursor-not-allowed disabled:opacity-45"
        >
          Move All to Tray!
        </button>
        <button
          type="button"
          onClick={() => setMovedIdx([])}
          disabled={movedIdx.length === 0}
          className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-45"
        >
          <RotateCcw className="h-3 w-3" /> Reset Plates
        </button>
      </div>

      <Scene className="flex flex-col gap-3 p-4">
        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
          {family.map((person, idx) => {
            const served = movedIdx.includes(idx);
            return (
              <button
                key={person.name}
                type="button"
                onClick={() => togglePlate(idx)}
                className={`relative flex cursor-pointer flex-col items-center gap-1.5 rounded-2xl border p-3 text-center transition-all duration-150 ${
                  served
                    ? 'border-teal-300 bg-teal-50/70 opacity-65'
                    : 'border-amber-200 bg-white shadow-2xs hover:border-amber-400 hover:bg-amber-50/40'
                }`}
              >
                {served && (
                  <span className="absolute right-2 top-2 inline-flex items-center gap-0.5 rounded-full bg-teal-700 px-1.5 py-0.5 text-[10px] font-bold text-white">
                    <CheckCircle2 className="h-3 w-3" /> In Tray
                  </span>
                )}
                <span className="text-xs font-extrabold text-slate-800">{person.name}</span>
                <MiniFamilyDisks pieces={person.pieces} denom={denom} />
                <div className="flex items-center gap-1.5 text-xs font-bold text-slate-700">
                  <FracStack n={person.pieces} d={denom} size="sm" colorClass="text-amber-900" />
                  <span className="text-slate-400">=</span>
                  <MixedFracBadge n={person.pieces} d={denom} size="sm" className="text-teal-800" />
                </div>
              </button>
            );
          })}
        </div>

        {/* Shared Serving Tray */}
        <div
          className={`flex flex-col items-center gap-2.5 rounded-2xl border-2 p-3.5 transition-colors ${
            allMoved
              ? 'border-amber-400 bg-gradient-to-r from-amber-50 via-yellow-50 to-amber-50'
              : 'border-dashed border-slate-300 bg-slate-50/80'
          }`}
        >
          <div className="flex flex-wrap items-center justify-center gap-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wide text-slate-600">
              <Utensils className="h-3.5 w-3.5 text-amber-700" /> Shared Serving Tray
            </span>
            <span className="rounded-full bg-white px-2.5 py-0.5 text-[11px] font-bold text-slate-600 border border-slate-200">
              {movedIdx.length} / {family.length} plates
            </span>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2 text-base font-extrabold text-slate-900">
            <FracStack n={movedTotal} d={denom} colorClass="text-amber-900" />
            <span className="text-slate-400">=</span>
            <MixedFracBadge n={movedTotal} d={denom} size="lg" className="text-teal-800" />
            <span className="text-sm font-bold text-slate-700">
              {movedTotal === denom ? 'paratha' : 'parathas'}
            </span>
          </div>

          <div className="flex max-w-full flex-wrap items-center justify-center gap-1">
            {movedTotal === 0 && (
              <span className="text-xs font-medium text-slate-500">
                Tap any family plate above to add its share to the tray!
              </span>
            )}
            {Array.from({ length: trayWholes }, (_, i) => (
              <ParathaDisk
                key={`tw-${i}`}
                slices={denom}
                filled={denom}
                size={32}
                fillColor="#f59e0b"
              />
            ))}
            {trayRem > 0 && (
              <ParathaDisk slices={denom} filled={trayRem} size={32} fillColor="#fb923c" />
            )}
          </div>

          {allMoved && (
            <div className="inline-flex items-center gap-1.5 rounded-full bg-amber-200 px-3.5 py-1 text-xs font-extrabold text-amber-950">
              <Sparkles className="h-3.5 w-3.5" />
              All 6 plates combined: {targetPieces}/{denom} = {targetWholes} whole parathas — 0 leftovers!
            </div>
          )}
        </div>
      </Scene>
    </div>
  );
}

function PizzaHandoffTab() {
  const [step, setStep] = useState(0);

  const stepsMeta = [
    {
      pill: '1. Cut 2 Pizzas',
      headline: '2 whole pizzas are cut into 3 equal slices each (6 thirds total).',
      sub: 'Each of the 6 family members starts with 1/3 of a pizza.',
    },
    {
      pill: '2. Give to 2 Kids',
      headline: 'Grandparents give theirs to Raman (3/3 = 1). Parents give theirs to Radhika (3/3 = 1).',
      sub: 'Both kids now hold 1 exact whole pizza each — still 6/3 = 2 pizzas total!',
    },
    {
      pill: '3. Share 1 Slice!',
      headline: 'Raman gives 1 slice to Radhika!',
      sub: 'Raman has 2/3, Radhika has 4/3 = 1 1/3 — total is still glued at 6/3 = 2 pizzas!',
    },
  ];

  const current = stepsMeta[step];

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center justify-center gap-2">
        {stepsMeta.map((s, idx) => (
          <Pill key={s.pill} active={step === idx} onClick={() => setStep(idx)}>
            {s.pill}
          </Pill>
        ))}
      </div>

      <Scene className="flex flex-col gap-4 p-4">
        {/* Live Conservation Badge */}
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-teal-200 bg-teal-50/80 px-3 py-2">
          <div className="text-xs font-bold text-teal-950 sm:text-[13px]">{current.headline}</div>
          <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-teal-700 px-3 py-1 font-mono text-xs font-extrabold text-white">
            Total = 6/3 = 2 pizzas
          </span>
        </div>

        {/* Step 0: 2 whole thirds pizzas + 6 family plates */}
        {step === 0 && (
          <div className="flex flex-col items-center gap-4">
            <div className="flex items-center justify-center gap-5">
              <div className="flex flex-col items-center gap-1">
                <PizzaDisk slices={3} filled={3} size={96} label="Pizza 1 cut in thirds" />
                <span className="font-mono text-xs font-bold text-amber-900">Pizza 1 (3/3)</span>
              </div>
              <span className="text-2xl font-black text-slate-400">+</span>
              <div className="flex flex-col items-center gap-1">
                <PizzaDisk slices={3} filled={3} size={96} label="Pizza 2 cut in thirds" />
                <span className="font-mono text-xs font-bold text-amber-900">Pizza 2 (3/3)</span>
              </div>
            </div>

            <div className="grid w-full grid-cols-3 gap-2 sm:grid-cols-6">
              {['Dadaji', 'Dadiji', 'Raman', 'Maa', 'Baba', 'Radhika'].map((name) => (
                <div
                  key={name}
                  className="flex flex-col items-center gap-1 rounded-xl border border-orange-200 bg-orange-50/60 p-2"
                >
                  <PizzaDisk slices={3} filled={1} size={48} label={`${name} has 1/3`} />
                  <span className="text-[11px] font-extrabold text-slate-800">{name}</span>
                  <span className="font-mono text-[11px] font-bold text-orange-800">1/3</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Step 1: Grandparents → Raman (3/3 = 1), Parents → Radhika (3/3 = 1) */}
        {step === 1 && (
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div className="flex flex-col items-center gap-2.5 rounded-2xl border-2 border-amber-300 bg-amber-50/70 p-3.5">
              <div className="flex items-center gap-2 text-xs font-bold text-slate-600">
                <span className="rounded-full bg-white px-2 py-0.5 border border-slate-200">Dadaji (1/3)</span>
                <span>+</span>
                <span className="rounded-full bg-white px-2 py-0.5 border border-slate-200">Dadiji (1/3)</span>
                <ArrowRight className="h-3.5 w-3.5 text-amber-700" />
              </div>
              <PizzaDisk slices={3} filled={3} size={96} label="Raman has 3/3 = 1 pizza" />
              <div className="flex items-center gap-2">
                <span className="text-sm font-extrabold text-slate-900">Raman:</span>
                <FracStack n={3} d={3} colorClass="text-amber-900" />
                <span className="text-slate-400">=</span>
                <MixedFracBadge n={3} d={3} size="lg" className="text-teal-800" />
              </div>
            </div>

            <div className="flex flex-col items-center gap-2.5 rounded-2xl border-2 border-teal-300 bg-teal-50/70 p-3.5">
              <div className="flex items-center gap-2 text-xs font-bold text-slate-600">
                <span className="rounded-full bg-white px-2 py-0.5 border border-slate-200">Maa (1/3)</span>
                <span>+</span>
                <span className="rounded-full bg-white px-2 py-0.5 border border-slate-200">Baba (1/3)</span>
                <ArrowRight className="h-3.5 w-3.5 text-teal-700" />
              </div>
              <PizzaDisk slices={3} filled={3} size={96} label="Radhika has 3/3 = 1 pizza" />
              <div className="flex items-center gap-2">
                <span className="text-sm font-extrabold text-slate-900">Radhika:</span>
                <FracStack n={3} d={3} colorClass="text-teal-900" />
                <span className="text-slate-400">=</span>
                <MixedFracBadge n={3} d={3} size="lg" className="text-teal-800" />
              </div>
            </div>
          </div>
        )}

        {/* Step 2: Raman gives 1 slice to Radhika! */}
        {step === 2 && (
          <div className="flex flex-col items-center gap-3">
            <div className="grid w-full grid-cols-1 items-center gap-3 sm:grid-cols-[1fr_auto_1fr]">
              <div className="flex flex-col items-center gap-2 rounded-2xl border border-amber-300 bg-amber-50/60 p-3.5">
                <span className="text-sm font-extrabold text-slate-900">Raman</span>
                <PizzaDisk slices={3} filled={2} size={94} label="Raman has 2/3 pizza" />
                <div className="flex items-center gap-2">
                  <FracStack n={2} d={3} size="lg" colorClass="text-amber-900" />
                  <span className="text-xs font-semibold text-slate-600">of a pizza</span>
                </div>
              </div>

              <div className="flex flex-col items-center gap-1 rounded-xl border border-orange-300 bg-orange-100 px-3 py-2 text-center">
                <span className="text-[11px] font-extrabold text-orange-950">Gives 1/3</span>
                <ArrowRight className="h-5 w-5 text-orange-700 rotate-90 sm:rotate-0" />
              </div>

              <div className="flex flex-col items-center gap-2 rounded-2xl border-2 border-teal-400 bg-teal-50/80 p-3.5">
                <span className="text-sm font-extrabold text-slate-900">Radhika</span>
                <div className="flex items-center gap-2">
                  <PizzaDisk slices={3} filled={3} size={78} label="1 whole pizza" />
                  <PizzaDisk slices={3} filled={1} size={78} label="1/3 extra pizza" />
                </div>
                <div className="flex items-center gap-2">
                  <FracStack n={4} d={3} size="lg" colorClass="text-teal-900" />
                  <span className="text-slate-400">=</span>
                  <MixedFracBadge n={4} d={3} size="lg" className="text-teal-800" />
                </div>
              </div>
            </div>

            <div className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-1.5 font-mono text-xs font-extrabold text-slate-800 border border-slate-200 shadow-2xs">
              2/3 + 4/3 = 6/3 = 2 pizzas — not a single slice vanished!
            </div>
          </div>
        )}

        <p className="text-center text-xs font-medium text-slate-600">{current.sub}</p>
      </Scene>

      <div className="flex items-center justify-center gap-2">
        <button
          type="button"
          onClick={() => setStep((s) => Math.max(0, s - 1))}
          disabled={step === 0}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-slate-300 bg-white px-4 py-2 text-xs font-extrabold text-slate-800 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> Back
        </button>
        <button
          type="button"
          onClick={() => setStep((s) => Math.min(2, s + 1))}
          disabled={step === 2}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-teal-700 bg-teal-700 px-4 py-2 text-xs font-extrabold text-white shadow-xs hover:bg-teal-800 disabled:cursor-not-allowed disabled:opacity-40"
        >
          Next Step <ArrowRight className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
}

function TwoNamesTab() {
  const [selectedIdx, setSelectedIdx] = useState(1); // Default: 5/3 = 1 2/3
  const { n, d } = TWO_NAME_PRESETS[selectedIdx];
  const whole = Math.floor(n / d);
  const rem = n % d;
  const isWhole = rem === 0;
  const isLessThanOne = whole === 0;

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center justify-center gap-1.5">
        {TWO_NAME_PRESETS.map((preset, idx) => (
          <Pill
            key={`${preset.n}/${preset.d}`}
            active={selectedIdx === idx}
            onClick={() => setSelectedIdx(idx)}
          >
            {preset.n}/{preset.d}
          </Pill>
        ))}
      </div>

      <Scene className="flex flex-col items-center gap-4 p-5">
        <ParathaPlateRow pieces={n} denom={d} diskSize={98} />

        <div className="flex flex-wrap items-center justify-center gap-4 rounded-2xl border border-slate-200 bg-white px-6 py-3 shadow-2xs">
          <div className="flex flex-col items-center gap-0.5">
            <span className="text-[10px] font-bold uppercase tracking-wide text-slate-400">
              Piece Name
            </span>
            <FracStack n={n} d={d} size="lg" colorClass="text-amber-900" />
          </div>

          <span className="text-2xl font-black text-slate-400">=</span>

          <div className="flex flex-col items-center gap-0.5">
            <span className="text-[10px] font-bold uppercase tracking-wide text-slate-400">
              Plate Name
            </span>
            <MixedFracBadge n={n} d={d} size="lg" className="text-teal-800" />
          </div>
        </div>

        {isWhole ? (
          <div className="inline-flex items-center gap-1.5 rounded-full bg-amber-200 px-3.5 py-1 text-xs font-extrabold text-amber-950">
            <Sparkles className="h-3.5 w-3.5" />
            {n}/{d} = {whole} exact whole {whole === 1 ? 'plate' : 'plates'} — 0 leftovers!
          </div>
        ) : isLessThanOne ? (
          <div className="rounded-full border border-slate-200 bg-slate-50 px-3.5 py-1 text-xs font-semibold text-slate-700">
            {n}/{d} is less than 1 whole plate — both names are {n}/{d}
            {n === 4 && d === 8 ? ' (which also equals 1/2!)' : '.'}
          </div>
        ) : (
          <div className="rounded-full border border-teal-200 bg-teal-50 px-3.5 py-1 text-xs font-semibold text-teal-900">
            {n} pieces of 1/{d} = {whole} full {whole === 1 ? 'plate' : 'plates'} ({whole * d}/{d}) +{' '}
            {rem}/{d} left over!
          </div>
        )}
      </Scene>
    </div>
  );
}

export default function S05ParathaPlatesLineSim() {
  const [tab, setTab] = useState('plates');

  const meta = {
    plates: {
      question: 'When pieces fill a whole plate, what number does it land on?',
      note: 'Every 2/2 or 4/4 zips into 1 golden whole paratha. Whole numbers never show 0 leftovers!',
    },
    feast: {
      question: 'Put all 6 family plates together — how many whole parathas in all?',
      note: 'Halves-Day combines to 36/2 = 18 parathas. Quarters-Day combines to 52/4 = 13 parathas.',
    },
    pizza: {
      question: 'If Raman shares 1 slice with Radhika, does the total pizza change?',
      note: 'Moving slices only redistributes them: 2/3 + 4/3 is still 6/3 = 2 whole pizzas!',
    },
    names: {
      question: 'How does the same plate wear two fraction names?',
      note: 'Count all equal pieces for the top-heavy name (5/3), or full plates + leftovers for the mixed name (1 2/3).',
    },
  }[tab];

  return (
    <LabShell question={meta.question} note={meta.note}>
      <div className="flex flex-wrap items-center justify-center gap-1.5">
        {TABS.map((t) => (
          <Pill key={t.id} active={tab === t.id} onClick={() => setTab(t.id)}>
            {t.label}
          </Pill>
        ))}
      </div>

      {tab === 'plates' && <PlatesLineTab />}
      {tab === 'feast' && <FamilyFeastTab />}
      {tab === 'pizza' && <PizzaHandoffTab />}
      {tab === 'names' && <TwoNamesTab />}
    </LabShell>
  );
}
