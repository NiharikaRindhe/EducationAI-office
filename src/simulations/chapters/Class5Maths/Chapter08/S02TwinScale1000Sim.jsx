import { useState } from 'react';
import {
  ArrowLeftRight,
  Check,
  Droplets,
  Eye,
  EyeOff,
  Package,
  Scale,
  Sparkles,
  Weight,
} from 'lucide-react';
import {
  LabShell,
  Pill,
  Scene,
  SliderControl,
} from '../../Class6Maths/Chapter01/sims/MathUI';
import { CoachTip, JugIcon, SackIcon } from './Ch08Art';
import { fmtIN, fmtSplit1000, MILK_FAMILIES } from './ch08Configs';

function splitDigits3(n) {
  const rem = Math.max(0, Math.min(999, Math.trunc(n)));
  return [
    Math.floor(rem / 100),
    Math.floor((rem % 100) / 10),
    rem % 10,
  ];
}

function PlaceValueTray({ bigVal, remVal, bigUnit, smallUnit, totalSmall, accent = 'amber' }) {
  const [h, t, o] = splitDigits3(remVal);
  const isLiquid = accent === 'sky';
  const boxTone = isLiquid
    ? 'border-sky-200 bg-sky-50/70 text-sky-900'
    : 'border-amber-200 bg-amber-50/70 text-amber-950';
  const zeroTone = 'border-amber-400 bg-amber-100 text-amber-900 ring-2 ring-amber-300/60';

  const hIsPlaceholder = bigVal > 0 && h === 0;
  const tIsPlaceholder = bigVal > 0 && h === 0 && t === 0;

  return (
    <div className="flex flex-wrap items-center justify-center gap-2">
      <div className="flex items-end gap-1.5">
        <div className={`flex flex-col items-center rounded-xl border px-3.5 py-2 ${boxTone}`}>
          <span className="text-[10px] font-bold uppercase tracking-wide opacity-75">
            {bigUnit}
          </span>
          <span className="font-mono text-2xl font-black tabular-nums leading-none">
            {fmtIN(bigVal)}
          </span>
        </div>

        <span className="pb-2 font-mono text-2xl font-black text-slate-300">|</span>

        {[
          { lbl: 'H', val: h, trap: hIsPlaceholder },
          { lbl: 'T', val: t, trap: tIsPlaceholder },
          { lbl: 'O', val: o, trap: false },
        ].map((seat) => (
          <div
            key={seat.lbl}
            className={`flex w-12 flex-col items-center rounded-xl border py-2 ${
              seat.trap ? zeroTone : 'border-slate-200 bg-white text-slate-800'
            }`}
          >
            <span className="text-[10px] font-bold text-slate-500">{seat.lbl}</span>
            <span className="font-mono text-2xl font-black tabular-nums leading-none">
              {seat.val}
            </span>
          </div>
        ))}
      </div>

      <div className="flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-bold text-slate-700">
        <ArrowLeftRight className="h-3.5 w-3.5 text-teal-700" aria-hidden="true" />
        <span className="font-mono text-sm font-black text-teal-800">
          {fmtIN(totalSmall)} {smallUnit}
        </span>
      </div>
    </div>
  );
}

function TwinNumberLine({ maxBig, valueBig, bigUnit, smallUnit, highlights, onPick }) {
  const xStart = 32;
  const xEnd = 568;
  const span = xEnd - xStart;
  const ratio = Math.max(0, Math.min(1, valueBig / maxBig));
  const markerX = xStart + ratio * span;

  return (
    <svg viewBox="0 0 600 92" className="w-full" role="img" aria-label={`Double number line from 0 to ${maxBig} ${bigUnit}`}>
      <line x1={xStart} y1="38" x2={xEnd} y2="38" stroke="#0f766e" strokeWidth="3" strokeLinecap="round" />
      <line x1={xStart} y1="62" x2={xEnd} y2="62" stroke="#b45309" strokeWidth="3" strokeLinecap="round" />

      <text x="16" y="42" textAnchor="middle" fontSize="10" fontWeight="800" fill="#0f766e">
        {bigUnit}
      </text>
      <text x="16" y="66" textAnchor="middle" fontSize="10" fontWeight="800" fill="#b45309">
        {smallUnit}
      </text>

      {[0, ...highlights, maxBig]
        .filter((v, i, arr) => arr.indexOf(v) === i)
        .sort((a, b) => a - b)
        .map((v) => {
          const x = xStart + (v / maxBig) * span;
          const active = v === valueBig;
          return (
            <g
              key={v}
              onClick={() => onPick?.(v)}
              className="cursor-pointer"
            >
              <line
                x1={x.toFixed(2)}
                y1="32"
                x2={x.toFixed(2)}
                y2="68"
                stroke={active ? '#0f766e' : '#94a3b8'}
                strokeWidth={active ? 2.5 : 1.5}
              />
              <text
                x={x.toFixed(2)}
                y="24"
                textAnchor="middle"
                fontSize="10"
                fontWeight={active ? '800' : '700'}
                fill={active ? '#0f766e' : '#334155'}
              >
                {v}
              </text>
              <text
                x={x.toFixed(2)}
                y="82"
                textAnchor="middle"
                fontSize="9.5"
                fontWeight={active ? '800' : '600'}
                fill={active ? '#b45309' : '#64748b'}
              >
                {fmtIN(v * 1000)}
              </text>
            </g>
          );
        })}

      {/* Current slider marker */}
      <circle cx={markerX.toFixed(2)} cy="38" r="5.5" fill="#0f766e" stroke="#ffffff" strokeWidth="2" />
      <circle cx={markerX.toFixed(2)} cy="62" r="5.5" fill="#d97706" stroke="#ffffff" strokeWidth="2" />
    </svg>
  );
}

const KG_PRESETS = [
  { id: 'f1', label: 'Flour: 3 kg 500 g', totalG: 3500 },
  { id: 'f2', label: 'Flour: 2 kg 250 g', totalG: 2250 },
  { id: 'f3', label: 'Flour: 7 kg 67 g', totalG: 7067 },
  { id: 'r1', label: '10,760 g', totalG: 10760 },
  { id: 'r2', label: '4,080 g', totalG: 4080 },
  { id: 'r3', label: '12,042 g', totalG: 12042 },
  { id: 'r4', label: '7,300 g', totalG: 7300 },
];

function KgGramTab() {
  const [totalG, setTotalG] = useState(3500);
  const [burstCount, setBurstCount] = useState(0);
  const [debatePick, setDebatePick] = useState(null);
  const [lineKg, setLineKg] = useState(8);

  const wholeKg = Math.floor(totalG / 1000);
  const remG = totalG % 1000;
  const shownKgSacks = Math.max(0, wholeKg - burstCount);
  const shownTrayG = remG + burstCount * 1000;

  function loadPreset(g) {
    setTotalG(g);
    setBurstCount(0);
  }

  function handleBurst() {
    if (wholeKg - burstCount > 0) {
      setBurstCount((c) => c + 1);
    }
  }

  function handlePack() {
    if (burstCount > 0) {
      setBurstCount((c) => c - 1);
    }
  }

  function handleDebate(choice) {
    setDebatePick(choice);
    if (choice === 5050) {
      setTotalG(5050);
      setBurstCount(0);
    }
  }

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-amber-200 bg-amber-50/70 px-3.5 py-2">
        <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wide text-amber-900">
          <Weight className="h-4 w-4 text-amber-700" aria-hidden="true" />
          Weight · 1 kg = 1,000 g
        </span>
        <span className="rounded-full bg-white px-2.5 py-0.5 font-mono text-xs font-bold text-amber-900">
          {fmtSplit1000(totalG, 'kg', 'g')} = {fmtIN(totalG)} g
        </span>
      </div>

      {/* Presets */}
      <div className="flex flex-wrap items-center justify-center gap-1.5">
        {KG_PRESETS.map((p) => (
          <Pill key={p.id} active={totalG === p.totalG} onClick={() => loadPreset(p.totalG)}>
            {p.label}
          </Pill>
        ))}
      </div>

      {/* Interactive Burst Tray */}
      <Scene className="p-3 sm:p-4">
        <div className="flex flex-col gap-3">
          <PlaceValueTray
            bigVal={wholeKg}
            remVal={remG}
            bigUnit="kg"
            smallUnit="g"
            totalSmall={totalG}
            accent="amber"
          />

          <div className="grid items-center gap-3 rounded-xl border border-slate-200 bg-white/90 p-3 sm:grid-cols-[1fr_auto_1fr]">
            {/* Left: intact kg sacks */}
            <div className="flex flex-col items-center gap-1.5">
              <div className="text-[11px] font-bold uppercase tracking-wide text-amber-800">
                1 kg Sacks ({fmtIN(shownKgSacks)})
              </div>
              <div className="flex min-h-[54px] flex-wrap items-center justify-center gap-1">
                {shownKgSacks === 0 && (
                  <span className="text-xs font-medium italic text-slate-400">All sacks burst!</span>
                )}
                {shownKgSacks <= 6
                  ? Array.from({ length: shownKgSacks }).map((_, i) => (
                      <svg key={i} viewBox="0 0 42 46" className="h-11 w-10" aria-hidden="true">
                        <SackIcon x={1} y={1} w={40} h={44} label="1 kg" />
                      </svg>
                    ))
                  : (
                    <div className="flex items-center gap-2 rounded-xl border border-amber-300 bg-amber-50 px-3 py-1.5">
                      <svg viewBox="0 0 42 46" className="h-10 w-9" aria-hidden="true">
                        <SackIcon x={1} y={1} w={40} h={44} label="1 kg" />
                      </svg>
                      <span className="font-mono text-sm font-black text-amber-900">
                        × {fmtIN(shownKgSacks)}
                      </span>
                    </div>
                  )}
              </div>
            </div>

            {/* Middle: Burst / Pack controls */}
            <div className="flex flex-row justify-center gap-2 sm:flex-col">
              <button
                type="button"
                disabled={shownKgSacks === 0}
                onClick={handleBurst}
                className="cursor-pointer rounded-xl border border-amber-500 bg-amber-500 px-3 py-2 text-xs font-extrabold text-white shadow-2xs transition hover:bg-amber-600 disabled:cursor-not-allowed disabled:opacity-40"
              >
                Burst 1 kg → 1,000 g
              </button>
              <button
                type="button"
                disabled={burstCount === 0}
                onClick={handlePack}
                className="cursor-pointer rounded-xl border border-teal-700 bg-white px-3 py-2 text-xs font-extrabold text-teal-800 transition hover:bg-teal-50 disabled:cursor-not-allowed disabled:opacity-40"
              >
                Pack 1,000 g → 1 kg
              </button>
            </div>

            {/* Right: grams tray */}
            <div className="flex flex-col items-center gap-1.5">
              <div className="text-[11px] font-bold uppercase tracking-wide text-teal-800">
                Gram Tray ({fmtIN(shownTrayG)} g)
              </div>
              <div className="flex min-h-[54px] flex-wrap items-center justify-center gap-1">
                {burstCount > 0 && (
                  <span className="inline-flex items-center gap-1 rounded-lg border border-teal-300 bg-teal-50 px-2 py-1 font-mono text-[11px] font-extrabold text-teal-900">
                    <Sparkles className="h-3 w-3" aria-hidden="true" />
                    {burstCount} × 1,000 g
                  </span>
                )}
                {remG > 0 && (
                  <span className="rounded-lg border border-slate-300 bg-slate-100 px-2.5 py-1 font-mono text-[11px] font-extrabold text-slate-800">
                    +{fmtIN(remG)} g
                  </span>
                )}
                {shownTrayG === 0 && (
                  <span className="text-xs font-medium italic text-slate-400">0 g loose</span>
                )}
              </div>
            </div>
          </div>

          {burstCount > 0 && (
            <div className="text-center text-xs font-bold text-teal-800">
              {fmtIN(shownKgSacks)} kg + {fmtIN(shownTrayG)} g = {fmtIN(totalG)} g
            </div>
          )}
        </div>
      </Scene>

      {/* Sugar Zero-Trap Debate */}
      <div className="flex flex-col gap-2 rounded-2xl border border-amber-200 bg-white p-3 shadow-2xs">
        <div className="flex flex-wrap items-center justify-center gap-2 text-xs font-bold text-slate-800 sm:text-[13px]">
          <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-[11px] font-extrabold text-amber-900">
            Zero-Trap Debate
          </span>
          <span>Which equals <strong>5 kg 50 g</strong> of sugar?</span>
          <button
            type="button"
            onClick={() => handleDebate(5050)}
            className={`cursor-pointer rounded-xl border px-3.5 py-1.5 font-mono text-xs font-extrabold transition ${
              debatePick === 5050
                ? 'border-emerald-600 bg-emerald-600 text-white'
                : 'border-slate-200 bg-slate-50 text-slate-800 hover:border-emerald-400 hover:bg-emerald-50'
            }`}
          >
            5,050 g
          </button>
          <button
            type="button"
            onClick={() => handleDebate(5500)}
            className={`cursor-pointer rounded-xl border px-3.5 py-1.5 font-mono text-xs font-extrabold transition ${
              debatePick === 5500
                ? 'border-amber-500 bg-amber-500 text-white'
                : 'border-slate-200 bg-slate-50 text-slate-800 hover:border-amber-400 hover:bg-amber-50'
            }`}
          >
            5,500 g
          </button>
        </div>

        <div className="min-h-[2.25rem]">
          {debatePick === 5050 && (
            <CoachTip tone="aha" title="Correct">
              5 kg 50 g = 5,050 g (0 in hundreds).
            </CoachTip>
          )}
          {debatePick === 5500 && (
            <CoachTip tone="oops" title="Zero Trap">
              5,500 g = 5 kg 500 g (need 0 in hundreds).
            </CoachTip>
          )}
        </div>
      </div>

      {/* Compact Double Number Line */}
      <Scene className="p-3">
        <div className="flex flex-col gap-2">
          <SliderControl
            label="Quick kg ↔ g"
            value={lineKg}
            min={0}
            max={30}
            step={1}
            onChange={setLineKg}
            displayValue={`${lineKg} kg`}
          />
          <TwinNumberLine
            maxBig={30}
            valueBig={lineKg}
            bigUnit="kg"
            smallUnit="g"
            highlights={[8, 15, 25]}
            onPick={setLineKg}
          />
          <div className="text-center font-mono text-xs font-bold text-slate-700">
            {lineKg} kg = <span className="text-amber-800">{fmtIN(lineKg * 1000)} g</span>
          </div>
        </div>
      </Scene>
    </div>
  );
}

const MG_PRESETS = [
  { id: 'm1', label: '4 g 100 mg', totalMg: 4100 },
  { id: 'm2', label: '10 g 500 mg', totalMg: 10500 },
  { id: 'm3', label: '4 g 8 mg (00 trap!)', totalMg: 4008 },
];

const YARD_PRESETS = [
  {
    id: 'y1',
    label: '5,000 kg = 50 q = 5 t',
    headline: '5,000 kg = 50 q = 5 t',
    sub: '5 thousand-kg tonnes, or 50 hundred-kg quintals.',
    tonnes: 5,
    quintals: 50,
    kg: 5000,
    note: '1 tonne (t) = 1,000 kg = 10 quintals (q).',
  },
  {
    id: 'y2',
    label: '9,000 kg = 90 q',
    headline: '9,000 kg = 90 q = 9 t',
    sub: 'Every 100 kg makes 1 quintal: 9,000 ÷ 100 = 90 q!',
    tonnes: 9,
    quintals: 90,
    kg: 9000,
    note: '9,000 kg fills 90 quintal sacks (100 kg each).',
  },
  {
    id: 'y3',
    label: '8 t = 8,000 kg',
    headline: '8 t = 8,000 kg = 80 q',
    sub: 'Multiply tonnes by 1,000 to get kg: 8 × 1,000 = 8,000 kg!',
    tonnes: 8,
    quintals: 80,
    kg: 8000,
    note: '8 big 1-tonne crates hold 8,000 kg total.',
  },
  {
    id: 'y4',
    label: '5,000 kg × 40',
    headline: '5,000 kg × 40 = 2,00,000 kg',
    sub: '40 loads of 5 t each = 200 t = 2,000 q = 2,00,000 kg!',
    tonnes: 200,
    quintals: 2000,
    kg: 200000,
    note: 'Exact integer math: 5 × 40 = 200 tonnes = 2,00,000 kg.',
  },
];

function MgAndYardTab() {
  const [sub, setSub] = useState('mg');
  const [totalMg, setTotalMg] = useState(4008);
  const [lineG, setLineG] = useState(5);
  const [yardId, setYardId] = useState('y1');

  const wholeG = Math.floor(totalMg / 1000);
  const remMg = totalMg % 1000;
  const activeYard = YARD_PRESETS.find((y) => y.id === yardId) || YARD_PRESETS[0];

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center justify-center gap-2">
        <Pill active={sub === 'mg'} onClick={() => setSub('mg')}>
          Goldsmith (g ↔ mg)
        </Pill>
        <Pill active={sub === 'yard'} onClick={() => setSub('yard')}>
          Quintal &amp; Tonne Yard
        </Pill>
      </div>

      {sub === 'mg' ? (
        <div className="flex flex-col gap-3">
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-amber-200 bg-amber-50/70 px-3.5 py-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wide text-amber-900">
              <Scale className="h-4 w-4 text-amber-700" aria-hidden="true" />
              Weight · 1 g = 1,000 mg
            </span>
            <span className="rounded-full bg-white px-2.5 py-0.5 text-[11px] font-bold text-amber-900">
              Ant ≈ 1–5 mg <span className="font-medium italic text-slate-500">(Illustrative)</span>
            </span>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-1.5">
            {MG_PRESETS.map((p) => (
              <Pill key={p.id} active={totalMg === p.totalMg} onClick={() => setTotalMg(p.totalMg)}>
                {p.label}
              </Pill>
            ))}
          </div>

          <Scene className="p-3 sm:p-4">
            <div className="flex flex-col gap-3">
              <PlaceValueTray
                bigVal={wholeG}
                remVal={remMg}
                bigUnit="g"
                smallUnit="mg"
                totalSmall={totalMg}
                accent="amber"
              />
              <div className="min-h-[2.25rem]">
                {totalMg === 4008 && (
                  <CoachTip tone="oops" title="00 Trap">
                    4 g 8 mg = <strong>4,008 mg</strong> (keep both 0s).
                  </CoachTip>
                )}
              </div>
            </div>
          </Scene>

          <Scene className="p-3">
            <div className="flex flex-col gap-2">
              <SliderControl
                label="Quick g ↔ mg"
                value={lineG}
                min={0}
                max={31}
                step={1}
                onChange={setLineG}
                displayValue={`${lineG} g`}
              />
              <TwinNumberLine
                maxBig={31}
                valueBig={lineG}
                bigUnit="g"
                smallUnit="mg"
                highlights={[5, 12, 20, 25, 31]}
                onPick={setLineG}
              />
              <div className="text-center font-mono text-xs font-bold text-slate-700">
                {lineG} g = <span className="text-amber-800">{fmtIN(lineG * 1000)} mg</span>
              </div>
            </div>
          </Scene>
        </div>
      ) : (
        <div className="flex flex-col gap-3">
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-amber-200 bg-amber-50/70 px-3.5 py-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wide text-amber-900">
              <Package className="h-4 w-4 text-amber-700" aria-hidden="true" />
              100 kg = 1 q · 1,000 kg = 1 t
            </span>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-1.5">
            {YARD_PRESETS.map((y) => (
              <Pill key={y.id} active={yardId === y.id} onClick={() => setYardId(y.id)}>
                {y.label}
              </Pill>
            ))}
          </div>

          <Scene className="p-4">
            <div className="flex flex-col items-center gap-3">
              <div className="rounded-xl border border-amber-200 bg-white px-4 py-2 text-center shadow-2xs">
                <div className="font-mono text-lg font-black text-amber-950 sm:text-xl">
                  {activeYard.headline}
                </div>
                <div className="mt-0.5 text-xs font-medium text-slate-600">{activeYard.sub}</div>
              </div>

              <div className="grid w-full max-w-xl grid-cols-3 gap-2 text-center">
                <div className="rounded-xl border border-slate-200 bg-white p-2.5">
                  <div className="text-[11px] font-bold uppercase text-slate-500">Kilograms</div>
                  <div className="font-mono text-base font-black text-slate-800 sm:text-lg">
                    {fmtIN(activeYard.kg)} kg
                  </div>
                </div>
                <div className="rounded-xl border border-amber-200 bg-amber-50 p-2.5">
                  <div className="text-[11px] font-bold uppercase text-amber-800">Quintals (100 kg)</div>
                  <div className="font-mono text-base font-black text-amber-950 sm:text-lg">
                    {fmtIN(activeYard.quintals)} q
                  </div>
                </div>
                <div className="rounded-xl border border-teal-200 bg-teal-50 p-2.5">
                  <div className="text-[11px] font-bold uppercase text-teal-800">Tonnes (1,000 kg)</div>
                  <div className="font-mono text-base font-black text-teal-950 sm:text-lg">
                    {fmtIN(activeYard.tonnes)} t
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-1.5">
                {activeYard.tonnes <= 10 ? (
                  Array.from({ length: activeYard.tonnes }).map((_, i) => (
                    <div
                      key={i}
                      className="flex h-12 w-14 flex-col items-center justify-center rounded-xl border-2 border-amber-700 bg-amber-100 text-amber-950 shadow-2xs"
                    >
                      <span className="font-mono text-xs font-black">1 t</span>
                      <span className="text-[9px] font-bold">1,000 kg</span>
                    </div>
                  ))
                ) : (
                  <div className="flex items-center gap-3 rounded-xl border-2 border-amber-700 bg-amber-100 px-4 py-2.5 text-amber-950">
                    <div className="flex flex-col items-center">
                      <span className="font-mono text-sm font-black">5 t Crate</span>
                      <span className="text-[10px] font-bold">5,000 kg</span>
                    </div>
                    <span className="font-mono text-lg font-black">× 40</span>
                    <span className="font-mono text-lg font-black">=</span>
                    <span className="font-mono text-sm font-black text-teal-900">
                      2,00,000 kg
                    </span>
                  </div>
                )}
              </div>

              <CoachTip tone="aha" title="Yard Rule">
                {activeYard.note}
              </CoachTip>
            </div>
          </Scene>
        </div>
      )}
    </div>
  );
}

const REVERSE_ML_CHIPS = [
  { id: 'c1', label: '3,008 ml = 3 l 8 ml', totalMl: 3008 },
  { id: 'c2', label: '9,090 ml = 9 l 90 ml', totalMl: 9090 },
  { id: 'c3', label: '14 l 75 ml = 14,075 ml', totalMl: 14075 },
  { id: 'c4', label: '8,086 ml = 8 l 86 ml', totalMl: 8086 },
  { id: 'c5', label: '12 l 200 ml = 12,200 ml', totalMl: 12200 },
  { id: 'c6', label: '18 l 350 ml = 18,350 ml', totalMl: 18350 },
];

function LiquidTab() {
  const [bottles, setBottles] = useState(1);
  const [debatePick, setDebatePick] = useState(null);
  const [revealed, setRevealed] = useState({});
  const [activeChipMl, setActiveChipMl] = useState(3008);

  const totalMl = bottles * 500;
  const refills = bottles - 1;
  const allRevealed = MILK_FAMILIES.every((row) => revealed[row.family]);

  function toggleRevealAll() {
    if (allRevealed) {
      setRevealed({});
    } else {
      const next = {};
      for (const row of MILK_FAMILIES) {
        next[row.family] = true;
      }
      setRevealed(next);
    }
  }

  function revealOne(family) {
    setRevealed((prev) => ({ ...prev, [family]: !prev[family] }));
  }

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-sky-200 bg-sky-50/80 px-3.5 py-2">
        <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wide text-sky-900">
          <Droplets className="h-4 w-4 text-sky-700" aria-hidden="true" />
          Liquid · 1 l = 1,000 ml
        </span>
        <span className="rounded-full bg-white px-2.5 py-0.5 text-[11px] font-bold text-sky-900">
          Weight ≠ Liquid
        </span>
      </div>

      {/* 500 ml bottle refills */}
      <Scene className="p-3 sm:p-4">
        <div className="grid items-center gap-4 md:grid-cols-[170px_1fr]">
          <div className="flex flex-col items-center">
            <svg viewBox="0 0 110 116" className="h-28 w-28" role="img" aria-label={`3 litre jug filled to ${fmtIN(totalMl)} ml`}>
              <JugIcon
                x={22}
                y={8}
                capacityMl={3000}
                fillMl={totalMl}
                w={58}
                h={84}
                liquid="#0ea5e9"
                label={`${fmtSplit1000(totalMl, 'l', 'ml')}`}
              />
            </svg>
          </div>

          <div className="flex flex-col gap-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-extrabold text-slate-800">
                500 ml Bottle Refills into a 3 l Jug
              </span>
              <span className="font-mono text-xs font-black text-sky-800">
                {bottles} × 500 ml = {fmtIN(totalMl)} ml ({fmtSplit1000(totalMl, 'l', 'ml')})
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              {[1, 2, 3, 4, 5, 6].map((n) => (
                <button
                  key={n}
                  type="button"
                  onClick={() => setBottles(n)}
                  className={`flex h-11 w-14 cursor-pointer flex-col items-center justify-center rounded-xl border text-[10px] font-bold transition ${
                    n <= bottles
                      ? 'border-sky-600 bg-sky-500 text-white shadow-2xs'
                      : 'border-slate-200 bg-white text-slate-600 hover:bg-sky-50'
                  }`}
                >
                  <span>#{n}</span>
                  <span className="font-mono text-[9.5px]">500 ml</span>
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                disabled={bottles >= 6}
                onClick={() => setBottles((b) => Math.min(6, b + 1))}
                className="cursor-pointer rounded-xl border border-sky-700 bg-sky-700 px-3 py-1.5 text-xs font-bold text-white hover:bg-sky-800 disabled:cursor-not-allowed disabled:opacity-40"
              >
                + Pour 500 ml
              </button>
              <button
                type="button"
                disabled={bottles <= 1}
                onClick={() => setBottles(1)}
                className="cursor-pointer rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
              >
                Reset to 1
              </button>
              <span className="text-xs font-bold text-sky-900">
                {bottles === 6
                  ? '6 full = 5 refills'
                  : `${refills} refill${refills === 1 ? '' : 's'}`}
              </span>
            </div>
          </div>
        </div>
      </Scene>

      {/* Bottle Zero-Trap Debate */}
      <div className="flex flex-col gap-2 rounded-2xl border border-sky-200 bg-white p-3 shadow-2xs">
        <div className="flex flex-wrap items-center justify-center gap-2 text-xs font-bold text-slate-800 sm:text-[13px]">
          <span className="rounded-full bg-sky-100 px-2.5 py-0.5 text-[11px] font-extrabold text-sky-900">
            Zero-Trap Debate
          </span>
          <span>Which equals <strong>1 l 400 ml</strong>?</span>
          <button
            type="button"
            onClick={() => setDebatePick(1400)}
            className={`cursor-pointer rounded-xl border px-3.5 py-1.5 font-mono text-xs font-extrabold transition ${
              debatePick === 1400
                ? 'border-emerald-600 bg-emerald-600 text-white'
                : 'border-slate-200 bg-slate-50 text-slate-800 hover:border-emerald-400 hover:bg-emerald-50'
            }`}
          >
            1,400 ml
          </button>
          <button
            type="button"
            onClick={() => setDebatePick(1040)}
            className={`cursor-pointer rounded-xl border px-3.5 py-1.5 font-mono text-xs font-extrabold transition ${
              debatePick === 1040
                ? 'border-amber-500 bg-amber-500 text-white'
                : 'border-slate-200 bg-slate-50 text-slate-800 hover:border-amber-400 hover:bg-amber-50'
            }`}
          >
            1,040 ml
          </button>
        </div>

        {debatePick === 1400 && (
          <CoachTip tone="aha" title="Correct">
            1 l 400 ml = 1,400 ml.
          </CoachTip>
        )}
        {debatePick === 1040 && (
          <CoachTip tone="oops" title="Zero Trap">
            1,040 ml = 1 l 40 ml.
          </CoachTip>
        )}
      </div>

      {/* Weekly Milk Delivery Table */}
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xs">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 bg-sky-50/70 px-3.5 py-2">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-extrabold text-slate-800">Milk Delivery</span>
            <span className="rounded-full bg-amber-200 px-2 py-0.5 text-[10.5px] font-extrabold text-amber-950">
              Weekly (not daily)
            </span>
          </div>
          <button
            type="button"
            onClick={toggleRevealAll}
            className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-sky-700 bg-white px-3 py-1 text-xs font-bold text-sky-800 hover:bg-sky-50"
          >
            {allRevealed ? <EyeOff className="h-3.5 w-3.5" aria-hidden="true" /> : <Eye className="h-3.5 w-3.5" aria-hidden="true" />}
            {allRevealed ? 'Hide Missing' : 'Reveal Missing'}
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-100 bg-slate-50 text-[11px] font-bold uppercase tracking-wide text-slate-500">
                <th className="px-3.5 py-2">Family</th>
                <th className="px-3.5 py-2">Litres (l)</th>
                <th className="px-3.5 py-2">Millilitres (ml)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {MILK_FAMILIES.map((row) => {
                const isShown = Boolean(revealed[row.family]);
                return (
                  <tr key={row.family} className="hover:bg-slate-50/60">
                    <td className="px-3.5 py-2 font-bold text-slate-800">{row.family}</td>
                    <td className="px-3.5 py-2 font-mono font-bold">
                      {row.given === 'l' ? (
                        <span className="text-slate-800">{row.l} l</span>
                      ) : (
                        <button
                          type="button"
                          onClick={() => revealOne(row.family)}
                          className={`inline-flex cursor-pointer items-center gap-1 rounded-lg border px-2.5 py-1 text-xs font-extrabold transition ${
                            isShown
                              ? 'border-emerald-300 bg-emerald-50 text-emerald-800'
                              : 'border-dashed border-sky-300 bg-sky-50 text-sky-800 hover:bg-sky-100'
                          }`}
                        >
                          {isShown ? (
                            <>
                              <Check className="h-3 w-3" aria-hidden="true" />
                              {row.l} l
                            </>
                          ) : (
                            'Tap to reveal'
                          )}
                        </button>
                      )}
                    </td>
                    <td className="px-3.5 py-2 font-mono font-bold">
                      {row.given === 'ml' ? (
                        <span className="text-slate-800">{fmtIN(row.ml)} ml</span>
                      ) : (
                        <button
                          type="button"
                          onClick={() => revealOne(row.family)}
                          className={`inline-flex cursor-pointer items-center gap-1 rounded-lg border px-2.5 py-1 text-xs font-extrabold transition ${
                            isShown
                              ? 'border-emerald-300 bg-emerald-50 text-emerald-800'
                              : 'border-dashed border-sky-300 bg-sky-50 text-sky-800 hover:bg-sky-100'
                          }`}
                        >
                          {isShown ? (
                            <>
                              <Check className="h-3 w-3" aria-hidden="true" />
                              {fmtIN(row.ml)} ml
                            </>
                          ) : (
                            'Tap to reveal'
                          )}
                        </button>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Reverse Chips */}
      <Scene className="p-3">
        <div className="flex flex-col gap-2.5">
          <div className="text-center text-[11px] font-bold uppercase tracking-wide text-slate-500">
            Reverse Chips
          </div>
          <div className="flex flex-wrap items-center justify-center gap-1.5">
            {REVERSE_ML_CHIPS.map((c) => (
              <Pill key={c.id} active={activeChipMl === c.totalMl} onClick={() => setActiveChipMl(c.totalMl)}>
                {c.label}
              </Pill>
            ))}
          </div>
          <PlaceValueTray
            bigVal={Math.floor(activeChipMl / 1000)}
            remVal={activeChipMl % 1000}
            bigUnit="l"
            smallUnit="ml"
            totalSmall={activeChipMl}
            accent="sky"
          />
        </div>
      </Scene>
    </div>
  );
}

export default function S02TwinScale1000Sim() {
  const [tab, setTab] = useState('kg');

  return (
    <LabShell>
      <div className="flex flex-wrap items-center justify-center gap-2">
        <Pill active={tab === 'kg'} onClick={() => setTab('kg')}>
          kg ↔ g (Weight)
        </Pill>
        <Pill active={tab === 'mg'} onClick={() => setTab('mg')}>
          g ↔ mg &amp; Yard
        </Pill>
        <Pill active={tab === 'l'} onClick={() => setTab('l')}>
          l ↔ ml (Liquid)
        </Pill>
      </div>

      {tab === 'kg' ? <KgGramTab /> : tab === 'mg' ? <MgAndYardTab /> : <LiquidTab />}
    </LabShell>
  );
}
