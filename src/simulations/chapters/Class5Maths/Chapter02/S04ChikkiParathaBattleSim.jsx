import { useState } from 'react';
import { CheckCircle2, Layers, Scale, Sparkles } from 'lucide-react';
import { LabShell, Pill, Scene } from '../../Class6Maths/Chapter01/sims/MathUI';
import { CHIKKI_PAIRS, PARATHA_PAIRS, compareFrac } from './ch02Configs';
import { FracStack, ChikkiBarSvg, ParathaDisk } from './Ch02Art';

const TABS = [
  { id: 'chikki', label: 'Chikki: Same Cuts' },
  { id: 'paratha', label: 'Paratha: Same Slices' },
];

function ChikkiBattleTab() {
  const [pairId, setPairId] = useState(CHIKKI_PAIRS[0].id);
  const [picked, setPicked] = useState(null);
  const [showBars, setShowBars] = useState(false);

  const pair = CHIKKI_PAIRS.find((p) => p.id === pairId) || CHIKKI_PAIRS[0];
  const cmp = compareFrac(pair.a, pair.b);
  const winner = cmp > 0 ? 'a' : 'b';
  const isCorrect = picked === winner;
  const isWrong = picked !== null && picked !== winner;
  const bigFrac = winner === 'a' ? pair.a : pair.b;
  const smallFrac = winner === 'a' ? pair.b : pair.a;

  function selectPair(id) {
    setPairId(id);
    setPicked(null);
    setShowBars(false);
  }

  const note = isCorrect
    ? `Yay! Both chikki bars have the same-size cuts (/${pair.a.d}), so ${bigFrac.n} pieces beat ${smallFrac.n} pieces!`
    : isWrong
      ? `Oops, Look! Count the orange chikki pieces carefully — both bars have equal-size cuts (/${pair.a.d}). Tap again!`
      : 'Both peanut-chikki bars are the exact same whole size and same cuts. Tap the BIGGER plate!';

  return (
    <LabShell
      question="Which is Bigger? Tap Plate A or Plate B!"
      note={note}
    >
      <div className="flex flex-wrap items-center justify-center gap-2">
        {CHIKKI_PAIRS.map((p) => (
          <Pill key={p.id} active={p.id === pairId} onClick={() => selectPair(p.id)}>
            {p.a.n}/{p.a.d} vs {p.b.n}/{p.b.d}
          </Pill>
        ))}
      </div>

      <Scene className="p-3 sm:p-5">
        <div className="mb-3 flex items-center justify-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-100 px-3.5 py-1 text-xs font-extrabold uppercase tracking-wide text-amber-900">
            <Sparkles className="h-3.5 w-3.5" />
            Which is Bigger?
          </span>
        </div>

        <div className="grid grid-cols-1 items-center gap-3 sm:grid-cols-[1fr_auto_1fr]">
          {/* Plate A */}
          <button
            type="button"
            onClick={() => setPicked('a')}
            className={`group flex cursor-pointer flex-col items-center gap-2.5 rounded-2xl border-2 p-4 transition-all ${
              picked === 'a' && isCorrect
                ? 'border-emerald-500 bg-emerald-50/90 shadow-md ring-2 ring-emerald-200'
                : picked === 'a' && isWrong
                  ? 'border-rose-400 bg-rose-50/80 shadow-sm'
                  : 'border-amber-200 bg-amber-50/40 hover:border-amber-400 hover:bg-amber-50'
            }`}
          >
            <div className="flex w-full items-center justify-between text-xs font-extrabold">
              <span className="rounded-full bg-white px-2.5 py-0.5 text-slate-700 shadow-2xs">Plate A</span>
              {picked === 'a' && isCorrect && (
                <span className="inline-flex items-center gap-1 text-emerald-700">
                  <CheckCircle2 className="h-4 w-4" /> Winner!
                </span>
              )}
              {picked === 'a' && isWrong && (
                <span className="text-rose-700">Try again!</span>
              )}
            </div>

            <div className="w-full max-w-[280px]">
              <ChikkiBarSvg total={pair.a.d} filled={pair.a.n} />
            </div>

            <div className="flex items-center gap-2.5">
              <FracStack n={pair.a.n} d={pair.a.d} size="lg" colorClass="text-amber-950" />
              <span className="text-xs font-bold text-amber-800">
                {pair.a.n} of {pair.a.d} pieces
              </span>
            </div>
          </button>

          {/* Center sign */}
          <div className="flex items-center justify-center">
            <span
              className={`flex h-12 w-12 items-center justify-center rounded-full border-2 font-mono text-2xl font-black transition-all ${
                isCorrect
                  ? 'border-emerald-500 bg-emerald-600 text-white shadow-sm'
                  : 'border-slate-200 bg-white text-slate-400'
              }`}
            >
              {isCorrect ? (cmp > 0 ? '>' : '<') : '?'}
            </span>
          </div>

          {/* Plate B */}
          <button
            type="button"
            onClick={() => setPicked('b')}
            className={`group flex cursor-pointer flex-col items-center gap-2.5 rounded-2xl border-2 p-4 transition-all ${
              picked === 'b' && isCorrect
                ? 'border-emerald-500 bg-emerald-50/90 shadow-md ring-2 ring-emerald-200'
                : picked === 'b' && isWrong
                  ? 'border-rose-400 bg-rose-50/80 shadow-sm'
                  : 'border-amber-200 bg-amber-50/40 hover:border-amber-400 hover:bg-amber-50'
            }`}
          >
            <div className="flex w-full items-center justify-between text-xs font-extrabold">
              <span className="rounded-full bg-white px-2.5 py-0.5 text-slate-700 shadow-2xs">Plate B</span>
              {picked === 'b' && isCorrect && (
                <span className="inline-flex items-center gap-1 text-emerald-700">
                  <CheckCircle2 className="h-4 w-4" /> Winner!
                </span>
              )}
              {picked === 'b' && isWrong && (
                <span className="text-rose-700">Try again!</span>
              )}
            </div>

            <div className="w-full max-w-[280px]">
              <ChikkiBarSvg total={pair.b.d} filled={pair.b.n} />
            </div>

            <div className="flex items-center gap-2.5">
              <FracStack n={pair.b.n} d={pair.b.d} size="lg" colorClass="text-amber-950" />
              <span className="text-xs font-bold text-amber-800">
                {pair.b.n} of {pair.b.d} pieces
              </span>
            </div>
          </button>
        </div>

        {/* Aligned proportional bars toggle */}
        <div className="mt-4 flex justify-center">
          <button
            type="button"
            onClick={() => setShowBars((v) => !v)}
            className={`inline-flex cursor-pointer items-center gap-2 rounded-full px-5 py-2 text-xs font-extrabold shadow-xs transition-all ${
              showBars
                ? 'bg-slate-700 text-white hover:bg-slate-800'
                : 'bg-teal-700 text-white hover:bg-teal-800'
            }`}
          >
            <Scale className="h-4 w-4" />
            {showBars ? 'Hide Bar Check' : 'Compare Bars'}
          </button>
        </div>

        {showBars && (
          <div className="mt-3 rounded-xl border border-slate-200 bg-slate-50/90 p-3">
            <svg viewBox="0 0 540 86" className="h-auto w-full select-none" aria-label="Aligned chikki bars from left zero">
              <line x1="68" y1="8" x2="68" y2="76" stroke="#475569" strokeWidth="2.5" strokeDasharray="3 2" />
              <text x="68" y="83" textAnchor="middle" fontSize="10" fontWeight="800" fill="#475569">0</text>
              <line x1="518" y1="8" x2="518" y2="76" stroke="#94a3b8" strokeWidth="1.5" strokeDasharray="3 2" />
              <text x="518" y="83" textAnchor="middle" fontSize="10" fontWeight="700" fill="#64748b">1 Whole</text>

              {/* Bar A */}
              <text x="34" y="29" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#92400e" fontFamily="monospace">
                A: {pair.a.n}/{pair.a.d}
              </text>
              <rect x="68" y="14" width="450" height="22" rx="6" fill="#fef3c7" stroke="#d97706" strokeWidth="1.5" />
              <rect x="68" y="14" width={(pair.a.n / pair.a.d) * 450} height="22" rx="6" fill="#d97706" />

              {/* Bar B */}
              <text x="34" y="61" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#0f766e" fontFamily="monospace">
                B: {pair.b.n}/{pair.b.d}
              </text>
              <rect x="68" y="46" width="450" height="22" rx="6" fill="#ccfbf1" stroke="#0f766e" strokeWidth="1.5" />
              <rect x="68" y="46" width={(pair.b.n / pair.b.d) * 450} height="22" rx="6" fill="#0f766e" />

              {/* Highlight gap between bars */}
              <rect
                x={68 + (smallFrac.n / smallFrac.d) * 450}
                y="12"
                width={((bigFrac.n - smallFrac.n) / bigFrac.d) * 450}
                height="58"
                rx="4"
                fill="#10b981"
                fillOpacity="0.18"
                stroke="#059669"
                strokeWidth="2"
                strokeDasharray="4 2"
              />
            </svg>
          </div>
        )}
      </Scene>
    </LabShell>
  );
}

function ParathaBattleTab() {
  const [pairId, setPairId] = useState(PARATHA_PAIRS[0].id);
  const [picked, setPicked] = useState(null);
  const [stackOn, setStackOn] = useState(false);

  const pair = PARATHA_PAIRS.find((p) => p.id === pairId) || PARATHA_PAIRS[0];
  const cmp = compareFrac(pair.a, pair.b);
  const winner = cmp > 0 ? 'a' : 'b';
  const isCorrect = picked === winner;
  const isWrong = picked !== null && picked !== winner;

  const smallerDen = Math.min(pair.a.d, pair.b.d);
  const largerDen = Math.max(pair.a.d, pair.b.d);
  const count = pair.a.n;

  function selectPair(id) {
    setPairId(id);
    setPicked(null);
    setStackOn(false);
  }

  function handlePick(side) {
    setPicked(side);
    if (side !== winner) {
      setStackOn(true);
    }
  }

  const note = isCorrect
    ? `Woohoo! Fewer friends (${smallerDen}) means BIGGER slices — so ${count}/${smallerDen} > ${count}/${largerDen}!`
    : isWrong
      ? `Oops, Look! Sharing 1 paratha among ${largerDen} friends makes skinnier slices than among ${smallerDen} — so ${count} bigger slices win (${count}/${smallerDen} > ${count}/${largerDen})!`
      : `Both parathas are the exact same size! Tap the plate that gives MORE paratha.`;

  return (
    <LabShell
      question="Same number of slices — DIFFERENT cuts! Which plate gives MORE paratha?"
      note={note}
    >
      <div className="flex flex-wrap items-center justify-center gap-2">
        {PARATHA_PAIRS.map((p) => (
          <Pill key={p.id} active={p.id === pairId} onClick={() => selectPair(p.id)}>
            {p.a.n}/{p.a.d} vs {p.b.n}/{p.b.d}
          </Pill>
        ))}
      </div>

      <Scene className="p-3 sm:p-5">
        <div className="mb-3 flex flex-wrap items-center justify-center gap-2">
          <button
            type="button"
            onClick={() => setStackOn((v) => !v)}
            className={`inline-flex cursor-pointer items-center gap-2 rounded-full px-5 py-2 text-xs font-extrabold text-white shadow-sm transition-all ${
              stackOn ? 'bg-teal-800 hover:bg-teal-900' : 'bg-teal-700 hover:bg-teal-800'
            }`}
          >
            <Layers className="h-4 w-4" />
            {stackOn ? 'Remove Stacked Slice' : 'Stack 1 Slice on Top!'}
          </button>

          {stackOn && (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-teal-300 bg-teal-50 px-3 py-1 text-xs font-bold text-teal-900">
              <span className="inline-block h-2.5 w-2.5 rounded-full border border-teal-700 bg-teal-500/40" />
              Dashed teal 1/{smallerDen} swallows 1/{largerDen}!
            </span>
          )}
        </div>

        <div className="grid grid-cols-1 items-center gap-3 sm:grid-cols-[1fr_auto_1fr]">
          {/* Plate A */}
          <button
            type="button"
            onClick={() => handlePick('a')}
            className={`flex cursor-pointer flex-col items-center gap-2 rounded-2xl border-2 p-4 transition-all ${
              picked === 'a' && isCorrect
                ? 'border-emerald-500 bg-emerald-50/90 shadow-md ring-2 ring-emerald-200'
                : picked === 'a' && isWrong
                  ? 'border-rose-400 bg-rose-50/80 shadow-sm'
                  : 'border-amber-200 bg-amber-50/35 hover:border-amber-400 hover:bg-amber-50'
            }`}
          >
            <div className="flex w-full items-center justify-between text-xs font-extrabold">
              <span className="rounded-full bg-white px-2.5 py-0.5 text-slate-700 shadow-2xs">Plate A</span>
              {picked === 'a' && isCorrect && (
                <span className="inline-flex items-center gap-1 text-emerald-700">
                  <CheckCircle2 className="h-4 w-4" /> Winner!
                </span>
              )}
              {picked === 'a' && isWrong && (
                <span className="text-rose-700">Skinnier slices!</span>
              )}
            </div>

            <ParathaDisk
              slices={pair.a.d}
              filled={pair.a.n}
              size={140}
              highlightFirst={stackOn}
              overlaySlices={stackOn && pair.a.d === largerDen ? smallerDen : 0}
              label={`Plate A ${pair.a.n}/${pair.a.d} paratha`}
            />

            <div className="flex flex-col items-center gap-0.5">
              <FracStack n={pair.a.n} d={pair.a.d} size="lg" colorClass="text-amber-950" />
              <span className="text-xs font-bold text-slate-600">
                {pair.a.n} slices · shared by {pair.a.d} friends
              </span>
              {stackOn && pair.a.d === largerDen && (
                <span className="mt-0.5 rounded-full bg-teal-100 px-2 py-0.5 text-[11px] font-extrabold text-teal-900">
                  1/{smallerDen} covers MORE than 1/{largerDen}!
                </span>
              )}
            </div>
          </button>

          {/* Center sign */}
          <div className="flex items-center justify-center">
            <span
              className={`flex h-12 w-12 items-center justify-center rounded-full border-2 font-mono text-2xl font-black transition-all ${
                isCorrect
                  ? 'border-emerald-500 bg-emerald-600 text-white shadow-sm'
                  : 'border-slate-200 bg-white text-slate-400'
              }`}
            >
              {isCorrect ? (cmp > 0 ? '>' : '<') : '?'}
            </span>
          </div>

          {/* Plate B */}
          <button
            type="button"
            onClick={() => handlePick('b')}
            className={`flex cursor-pointer flex-col items-center gap-2 rounded-2xl border-2 p-4 transition-all ${
              picked === 'b' && isCorrect
                ? 'border-emerald-500 bg-emerald-50/90 shadow-md ring-2 ring-emerald-200'
                : picked === 'b' && isWrong
                  ? 'border-rose-400 bg-rose-50/80 shadow-sm'
                  : 'border-amber-200 bg-amber-50/35 hover:border-amber-400 hover:bg-amber-50'
            }`}
          >
            <div className="flex w-full items-center justify-between text-xs font-extrabold">
              <span className="rounded-full bg-white px-2.5 py-0.5 text-slate-700 shadow-2xs">Plate B</span>
              {picked === 'b' && isCorrect && (
                <span className="inline-flex items-center gap-1 text-emerald-700">
                  <CheckCircle2 className="h-4 w-4" /> Winner!
                </span>
              )}
              {picked === 'b' && isWrong && (
                <span className="text-rose-700">Skinnier slices!</span>
              )}
            </div>

            <ParathaDisk
              slices={pair.b.d}
              filled={pair.b.n}
              size={140}
              highlightFirst={stackOn}
              overlaySlices={stackOn && pair.b.d === largerDen ? smallerDen : 0}
              label={`Plate B ${pair.b.n}/${pair.b.d} paratha`}
            />

            <div className="flex flex-col items-center gap-0.5">
              <FracStack n={pair.b.n} d={pair.b.d} size="lg" colorClass="text-amber-950" />
              <span className="text-xs font-bold text-slate-600">
                {pair.b.n} slices · shared by {pair.b.d} friends
              </span>
              {stackOn && pair.b.d === largerDen && (
                <span className="mt-0.5 rounded-full bg-teal-100 px-2 py-0.5 text-[11px] font-extrabold text-teal-900">
                  1/{smallerDen} covers MORE than 1/{largerDen}!
                </span>
              )}
            </div>
          </button>
        </div>
      </Scene>
    </LabShell>
  );
}

export default function S04ChikkiParathaBattleSim() {
  const [tab, setTab] = useState('chikki');

  return (
    <div className="mx-auto flex w-full max-w-4xl flex-col gap-3">
      <div className="flex flex-wrap items-center justify-center gap-2">
        {TABS.map((t) => (
          <Pill key={t.id} active={tab === t.id} onClick={() => setTab(t.id)}>
            {t.label}
          </Pill>
        ))}
      </div>

      {tab === 'chikki' && <ChikkiBattleTab />}
      {tab === 'paratha' && <ParathaBattleTab />}
    </div>
  );
}
