import { useState } from 'react';
import { CheckCircle2, HelpCircle, RotateCcw, Sparkles } from 'lucide-react';
import { LabShell, Pill, Scene } from '../../Class6Maths/Chapter01/sims/MathUI';
import {
  ONE_DOOR_CARDS,
  ONE_DOOR_PAIRS,
  HALF_DOOR_EXACT,
  HALF_DOOR_CARDS,
  HALF_DOOR_PAIRS,
  compareFrac,
  fmtMixedText,
} from './ch02Configs';
import { AntSvg, FracStack, MixedFracBadge } from './Ch02Art';

const TABS = [
  { id: 'one', label: '1 Whole Door' },
  { id: 'half', label: '½ Door' },
  { id: 'ants', label: 'Ant Parade' },
  { id: 'bonus', label: 'Bonus Card' },
];

function cardKey(f) {
  return `${f.n}/${f.d}`;
}

function classifyAgainst(frac, bench) {
  const cmp = compareFrac(frac, bench);
  if (cmp < 0) return 'less';
  if (cmp === 0) return 'equal';
  return 'more';
}

function DoorStripBar({ n, d, scaleMax, doorVal, doorLabel, doorTone = 'gold', color = '#0f766e', showTicks = true }) {
  const ratio = n / d;
  const fillPct = Math.min(100, (ratio / scaleMax) * 100);
  const doorPct = (doorVal / scaleMax) * 100;
  const tickCount = showTicks && d <= 16 ? Math.min(n, Math.ceil(scaleMax * d)) : 0;

  const isGold = doorTone === 'gold';
  const doorStroke = isGold ? '#d97706' : '#475569';
  const doorBg = isGold ? 'bg-amber-100 border-amber-500 text-amber-950' : 'bg-slate-200 border-slate-500 text-slate-900';

  return (
    <div className="relative flex w-full flex-col gap-1">
      <div className="relative h-9 w-full overflow-hidden rounded-xl border border-slate-200 bg-slate-100/90">
        {/* Filled proportional strip */}
        <div
          className="absolute inset-y-0 left-0 rounded-l-xl transition-all duration-300"
          style={{ width: `${fillPct}%`, backgroundColor: color }}
        />

        {/* Equal denominator slice lines */}
        {tickCount > 0 &&
          Array.from({ length: tickCount }, (_, i) => {
            const xPct = (((i + 1) / d) / scaleMax) * 100;
            if (xPct > fillPct + 0.2 || xPct >= 99.8) return null;
            return (
              <div
                key={i}
                className="absolute inset-y-0 w-px bg-white/65"
                style={{ left: `${xPct}%` }}
              />
            );
          })}

        {/* Archway Gatekeeper line */}
        <div
          className="pointer-events-none absolute inset-y-0 z-10 w-[3px] -translate-x-1/2"
          style={{ left: `${doorPct}%`, backgroundColor: doorStroke }}
        />
      </div>

      {/* Door badge positioned directly under gate line */}
      <div className="relative h-5 w-full text-[10px] font-bold text-slate-500">
        <span className="absolute left-0">0</span>
        <span
          className={`absolute -translate-x-1/2 rounded-full border px-1.5 py-0 font-mono text-[10px] font-extrabold ${doorBg}`}
          style={{ left: `${doorPct}%` }}
        >
          {doorLabel}
        </span>
        <span className="absolute right-0">{scaleMax}</span>
      </div>
    </div>
  );
}

function ZoomGapBar({ a, b, minVal, maxVal, colorA = '#d97706', colorB = '#0f766e' }) {
  const span = maxVal - minVal;
  const pctA = Math.min(100, Math.max(0, ((a.n / a.d - minVal) / span) * 100));
  const pctB = Math.min(100, Math.max(0, ((b.n / b.d - minVal) / span) * 100));
  const decA = (a.n / a.d).toFixed(2);
  const decB = (b.n / b.d).toFixed(2);

  return (
    <div className="flex flex-col gap-1.5 rounded-xl border border-amber-200 bg-white/95 p-2.5">
      <div className="flex items-center justify-between text-[11px] font-bold text-slate-600">
        <span>Zoomed View ({minVal.toFixed(1)} to {maxVal.toFixed(1)})</span>
        <span className="font-mono text-amber-800">Gap revealed!</span>
      </div>
      <div className="flex flex-col gap-1.5">
        <div className="flex items-center gap-2">
          <span className="w-12 text-right font-mono text-xs font-extrabold text-amber-900">
            {a.n}/{a.d}
          </span>
          <div className="relative h-4 flex-1 overflow-hidden rounded-full bg-slate-100">
            <div
              className="h-full rounded-full"
              style={{ width: `${pctA}%`, backgroundColor: colorA }}
            />
          </div>
          <span className="w-10 font-mono text-[11px] font-bold text-slate-600">{decA}</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="w-12 text-right font-mono text-xs font-extrabold text-teal-900">
            {b.n}/{b.d}
          </span>
          <div className="relative h-4 flex-1 overflow-hidden rounded-full bg-slate-100">
            <div
              className="h-full rounded-full"
              style={{ width: `${pctB}%`, backgroundColor: colorB }}
            />
          </div>
          <span className="w-10 font-mono text-[11px] font-bold text-slate-600">{decB}</span>
        </div>
      </div>
    </div>
  );
}

function OneWholeDoorTab() {
  const [mode, setMode] = useState('sort');
  const [activeCardIdx, setActiveCardIdx] = useState(0);
  const [sorted, setSorted] = useState({});
  const [feedback, setFeedback] = useState(null);

  const [pairIdx, setPairIdx] = useState(0);
  const [pairAnswer, setPairAnswer] = useState(null);

  const activeCard = ONE_DOOR_CARDS[activeCardIdx];
  const pair = ONE_DOOR_PAIRS[pairIdx];
  const pairCmp = compareFrac(pair.a, pair.b);

  function tryBucket(bucket) {
    const k = cardKey(activeCard);
    const actual = classifyAgainst(activeCard, { n: 1, d: 1 });
    if (bucket === actual) {
      setSorted((prev) => ({ ...prev, [k]: actual }));
      const label =
        actual === 'less' ? 'stops before 1 Whole' : actual === 'equal' ? 'matches 1 Whole exactly' : 'walks past 1 Whole';
      setFeedback({
        ok: true,
        text: `Nice! ${activeCard.n}/${activeCard.d} ${label} (${activeCard.n} vs ${activeCard.d}).`,
      });
      const nextUnsorted = ONE_DOOR_CARDS.findIndex((c, i) => i !== activeCardIdx && !sorted[cardKey(c)] && cardKey(c) !== k);
      if (nextUnsorted >= 0) setActiveCardIdx(nextUnsorted);
    } else {
      setFeedback({
        ok: false,
        text: `Oops, Look! Check where ${activeCard.n}/${activeCard.d} reaches against the golden 1 Whole line (${activeCard.n} pieces of 1/${activeCard.d}).`,
      });
    }
  }

  function selectPair(nextIdx) {
    setPairIdx(nextIdx);
    setPairAnswer(null);
  }

  const zones = [
    { id: 'less', label: 'Less than 1' },
    { id: 'equal', label: 'Equal to 1' },
    { id: 'more', label: 'More than 1' },
  ];

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center justify-center gap-2">
        <Pill active={mode === 'sort'} onClick={() => setMode('sort')}>
          Sort Cards
        </Pill>
        <Pill active={mode === 'compare'} onClick={() => setMode('compare')}>
          Compare Pairs
        </Pill>
      </div>

      {mode === 'sort' && (
        <Scene className="flex flex-col gap-3.5 p-4">
          {/* Card picker */}
          <div className="flex flex-wrap items-center justify-center gap-2">
            {ONE_DOOR_CARDS.map((card, idx) => {
              const placed = sorted[cardKey(card)];
              return (
                <button
                  key={cardKey(card)}
                  type="button"
                  onClick={() => {
                    setActiveCardIdx(idx);
                    setFeedback(null);
                  }}
                  className={`inline-flex cursor-pointer items-center gap-1.5 rounded-xl border px-3 py-1.5 font-mono text-xs font-extrabold transition-all ${
                    idx === activeCardIdx
                      ? 'border-amber-600 bg-amber-500 text-white shadow-xs'
                      : placed
                        ? 'border-teal-300 bg-teal-50 text-teal-800'
                        : 'border-slate-200 bg-white text-slate-800 hover:bg-slate-50'
                  }`}
                >
                  {card.n}/{card.d}
                  {placed && <CheckCircle2 className="h-3.5 w-3.5" />}
                </button>
              );
            })}
          </div>

          {/* Golden 1 Whole Archway & Strip */}
          <div className="rounded-2xl border-2 border-amber-300 bg-gradient-to-b from-amber-50/80 to-white p-3.5">
            <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="rounded-full bg-amber-200 px-2.5 py-0.5 text-[11px] font-extrabold text-amber-950">
                  Golden 1 Whole Door
                </span>
                <span className="text-xs font-semibold text-slate-600">
                  Marching: <strong className="font-mono text-slate-900">{activeCard.n}/{activeCard.d}</strong>
                </span>
              </div>
              <span className="font-mono text-xs font-bold text-teal-800">
                = {fmtMixedText(activeCard.n, activeCard.d)}
              </span>
            </div>

            <DoorStripBar
              n={activeCard.n}
              d={activeCard.d}
              scaleMax={2.5}
              doorVal={1}
              doorLabel="1 Whole"
              doorTone="gold"
              color={
                classifyAgainst(activeCard, { n: 1, d: 1 }) === 'less'
                  ? '#0284c7'
                  : classifyAgainst(activeCard, { n: 1, d: 1 }) === 'equal'
                    ? '#d97706'
                    : '#0f766e'
              }
            />
          </div>

          {/* 3 Landing Zones */}
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
            {zones.map((z) => {
              const items = ONE_DOOR_CARDS.filter((c) => sorted[cardKey(c)] === z.id);
              return (
                <button
                  key={z.id}
                  type="button"
                  onClick={() => tryBucket(z.id)}
                  className="flex min-h-[76px] cursor-pointer flex-col items-center gap-1.5 rounded-2xl border-2 border-dashed border-slate-300 bg-white p-2.5 text-center transition-all hover:border-teal-500 hover:bg-teal-50/40"
                >
                  <span className="text-xs font-extrabold text-slate-800">{z.label}</span>
                  <div className="flex flex-wrap items-center justify-center gap-1">
                    {items.length === 0 ? (
                      <span className="text-[11px] font-medium text-slate-400">Tap to place {activeCard.n}/{activeCard.d}</span>
                    ) : (
                      items.map((c) => (
                        <span
                          key={cardKey(c)}
                          className="rounded-full bg-teal-100 px-2 py-0.5 font-mono text-[11px] font-extrabold text-teal-900"
                        >
                          {c.n}/{c.d}
                        </span>
                      ))
                    )}
                  </div>
                </button>
              );
            })}
          </div>

          {feedback && (
            <div
              className={`flex items-center justify-center gap-1.5 rounded-xl border px-3 py-2 text-center text-xs font-bold ${
                feedback.ok
                  ? 'border-teal-200 bg-teal-50 text-teal-900'
                  : 'border-amber-300 bg-amber-50 text-amber-950'
              }`}
            >
              {feedback.ok ? <Sparkles className="h-4 w-4 shrink-0" /> : <HelpCircle className="h-4 w-4 shrink-0" />}
              <span>{feedback.text}</span>
            </div>
          )}

          {Object.keys(sorted).length > 0 && (
            <div className="flex justify-center">
              <button
                type="button"
                onClick={() => {
                  setSorted({});
                  setFeedback(null);
                  setActiveCardIdx(0);
                }}
                className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-semibold text-slate-600 hover:bg-slate-50"
              >
                <RotateCcw className="h-3 w-3" /> Reset Sort
              </button>
            </div>
          )}
        </Scene>
      )}

      {mode === 'compare' && (
        <Scene className="flex flex-col gap-3.5 p-4">
          <div className="flex flex-wrap items-center justify-center gap-1.5">
            {ONE_DOOR_PAIRS.map((p, idx) => (
              <Pill key={p.id} active={pairIdx === idx} onClick={() => selectPair(idx)}>
                {p.a.n}/{p.a.d} vs {p.b.n}/{p.b.d}
              </Pill>
            ))}
          </div>

          <div className="flex flex-col gap-3 rounded-2xl border-2 border-amber-300 bg-amber-50/40 p-3.5">
            <div className="flex flex-col gap-1">
              <div className="flex items-center gap-2 text-xs font-extrabold text-amber-900">
                <FracStack n={pair.a.n} d={pair.a.d} size="sm" colorClass="text-amber-900" />
                <span>({fmtMixedText(pair.a.n, pair.a.d)})</span>
              </div>
              <DoorStripBar
                n={pair.a.n}
                d={pair.a.d}
                scaleMax={pair.sameSide ? 1.5 : 1.8}
                doorVal={1}
                doorLabel="1 Whole"
                doorTone="gold"
                color="#d97706"
              />
            </div>

            <div className="flex flex-col gap-1">
              <div className="flex items-center gap-2 text-xs font-extrabold text-teal-900">
                <FracStack n={pair.b.n} d={pair.b.d} size="sm" colorClass="text-teal-900" />
                <span>({fmtMixedText(pair.b.n, pair.b.d)})</span>
              </div>
              <DoorStripBar
                n={pair.b.n}
                d={pair.b.d}
                scaleMax={pair.sameSide ? 1.5 : 1.8}
                doorVal={1}
                doorLabel="1 Whole"
                doorTone="gold"
                color="#0f766e"
              />
            </div>

            {pair.sameSide && (
              <ZoomGapBar a={pair.a} b={pair.b} minVal={1.0} maxVal={1.3} />
            )}
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2">
            <span className="text-xs font-bold text-slate-600">Which is bigger?</span>
            <Pill active={pairAnswer === 'a'} onClick={() => setPairAnswer('a')}>
              {pair.a.n}/{pair.a.d}
            </Pill>
            <Pill active={pairAnswer === 'b'} onClick={() => setPairAnswer('b')}>
              {pair.b.n}/{pair.b.d}
            </Pill>
          </div>

          {(pairAnswer || pair.sameSide) && (
            <div
              className={`flex flex-col items-center gap-1 rounded-xl border px-3.5 py-2.5 text-center text-xs font-bold ${
                pair.sameSide
                  ? 'border-amber-300 bg-amber-50 text-amber-950'
                  : (pairAnswer === 'a' && pairCmp > 0) || (pairAnswer === 'b' && pairCmp < 0)
                    ? 'border-teal-200 bg-teal-50 text-teal-900'
                    : 'border-amber-300 bg-amber-50 text-amber-950'
              }`}
            >
              {pair.sameSide ? (
                <>
                  <span>
                    Both beat 1 Whole, so the 1 Door alone can&apos;t decide! Overlay their exact bars to see{' '}
                    <strong className="font-mono">15/12 &gt; 12/10 (1.25 &gt; 1.20)</strong>.
                  </span>
                  <span className="font-mono text-[11px] font-bold text-slate-700">
                    Exact check: {pair.a.n}×{pair.b.d} = {pair.a.n * pair.b.d} &lt; {pair.b.n}×{pair.a.d} ={' '}
                    {pair.b.n * pair.a.d} → {pair.b.n}/{pair.b.d} is bigger!
                  </span>
                </>
              ) : (pairAnswer === 'a' && pairCmp > 0) || (pairAnswer === 'b' && pairCmp < 0) ? (
                <span>
                  <Sparkles className="mr-1 inline h-3.5 w-3.5" />
                  Yes! The 1 Door splits them cleanly:{' '}
                  <strong className="font-mono">
                    {pairCmp > 0 ? `${pair.a.n}/${pair.a.d} > ${pair.b.n}/${pair.b.d}` : `${pair.b.n}/${pair.b.d} > ${pair.a.n}/${pair.a.d}`}
                  </strong>
                </span>
              ) : (
                <span>
                  Oops, Look! One strip crosses (or meets) the golden 1 Whole Door while the other doesn&apos;t — look which bar goes farther right!
                </span>
              )}
            </div>
          )}
        </Scene>
      )}
    </div>
  );
}

function CircleHalfOverlay({ n, d, size = 76 }) {
  const cx = 50;
  const cy = 50;
  const r = 42;
  const step = 360 / d;

  return (
    <svg width={size} height={size} viewBox="0 0 100 100" aria-label={`${n}/${d} compared to 1/2`}>
      <circle cx={cx} cy={cy} r={r} fill="#f1f5f9" stroke="#cbd5e1" strokeWidth="2" />
      {Array.from({ length: d }, (_, i) => {
        const start = ((i * step - 90) * Math.PI) / 180;
        const end = (((i + 1) * step - 90) * Math.PI) / 180;
        const x1 = cx + r * Math.cos(start);
        const y1 = cy + r * Math.sin(start);
        const x2 = cx + r * Math.cos(end);
        const y2 = cy + r * Math.sin(end);
        const large = step > 180 ? 1 : 0;
        const on = i < n;
        return (
          <path
            key={i}
            d={`M ${cx} ${cy} L ${x1} ${y1} A ${r} ${r} 0 ${large} 1 ${x2} ${y2} Z`}
            fill={on ? '#0d9488' : '#e2e8f0'}
            stroke="#ffffff"
            strokeWidth={d > 16 ? 0.8 : 1.5}
            opacity={on ? 0.92 : 0.65}
          />
        );
      })}
      {/* Exact Silver 1/2 vertical overlay line */}
      <line
        x1={cx}
        y1={4}
        x2={cx}
        y2={96}
        stroke="#334155"
        strokeWidth="2.6"
        strokeDasharray="4 3"
      />
    </svg>
  );
}

function HalfDoorTab() {
  const [exactIdx, setExactIdx] = useState(0);
  const [mode, setMode] = useState('sort');
  const [cardIdx, setCardIdx] = useState(3); // Highlight 15/31 early!
  const [sorted, setSorted] = useState({});
  const [feedback, setFeedback] = useState(null);

  const [pairIdx, setPairIdx] = useState(0);
  const [pairAnswer, setPairAnswer] = useState(null);

  const exactFrac = HALF_DOOR_EXACT[exactIdx];
  const card = HALF_DOOR_CARDS[cardIdx];
  const pair = HALF_DOOR_PAIRS[pairIdx];
  const pairCmp = compareFrac(pair.a, pair.b);

  function tryBucket(bucket) {
    const k = cardKey(card);
    const actual = classifyAgainst(card, { n: 1, d: 2 });
    if (bucket === actual) {
      setSorted((prev) => ({ ...prev, [k]: actual }));
      const checkText =
        k === '15/31'
          ? '2 × 15 = 30 < 31, so 15/31 is just shy of 1/2!'
          : `2 × ${card.n} = ${2 * card.n} ${actual === 'less' ? '<' : actual === 'equal' ? '=' : '>'} ${card.d}.`;
      setFeedback({ ok: true, text: `Spot on! ${k}: ${checkText}` });
    } else {
      setFeedback({
        ok: false,
        text: `Oops, Look! Double the top number: 2 × ${card.n} = ${2 * card.n}. Compare ${2 * card.n} to ${card.d}!`,
      });
    }
  }

  return (
    <div className="flex flex-col gap-3">
      {/* Silver 1/2 Archway Proof Strip */}
      <Scene className="flex flex-col items-center gap-2.5 border-slate-300 bg-gradient-to-b from-slate-100/90 to-white p-3.5">
        <div className="flex flex-wrap items-center justify-center gap-2">
          <span className="rounded-full bg-slate-800 px-2.5 py-0.5 text-[11px] font-extrabold text-white">
            Silver ½ Door
          </span>
          <span className="text-xs font-semibold text-slate-700">
            Exact halves — every single one lines up with the dashed ½ line:
          </span>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-2">
          {HALF_DOOR_EXACT.map((f, i) => (
            <button
              key={cardKey(f)}
              type="button"
              onClick={() => setExactIdx(i)}
              className={`inline-flex cursor-pointer items-center gap-1 rounded-full border px-2.5 py-1 font-mono text-xs font-bold transition-all ${
                i === exactIdx
                  ? 'border-slate-800 bg-slate-800 text-white'
                  : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50'
              }`}
            >
              {f.n}/{f.d}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-3">
          <CircleHalfOverlay n={exactFrac.n} d={exactFrac.d} size={68} />
          <div className="text-xs font-bold text-slate-800">
            <span className="font-mono text-sm text-teal-800">
              {exactFrac.n}/{exactFrac.d} = 1/2
            </span>
            <p className="font-medium text-slate-600">
              2 × {exactFrac.n} = {exactFrac.d} — exact half!
            </p>
          </div>
        </div>
      </Scene>

      <div className="flex flex-wrap items-center justify-center gap-2">
        <Pill active={mode === 'sort'} onClick={() => setMode('sort')}>
          Sort Cards
        </Pill>
        <Pill active={mode === 'compare'} onClick={() => setMode('compare')}>
          Compare Pairs
        </Pill>
      </div>

      {mode === 'sort' && (
        <Scene className="flex flex-col gap-3 p-4">
          <div className="flex flex-wrap items-center justify-center gap-2">
            {HALF_DOOR_CARDS.map((c, idx) => {
              const placed = sorted[cardKey(c)];
              return (
                <button
                  key={cardKey(c)}
                  type="button"
                  onClick={() => {
                    setCardIdx(idx);
                    setFeedback(null);
                  }}
                  className={`inline-flex cursor-pointer items-center gap-1 rounded-xl border px-3 py-1.5 font-mono text-xs font-extrabold ${
                    idx === cardIdx
                      ? 'border-slate-800 bg-slate-800 text-white'
                      : placed
                        ? 'border-teal-300 bg-teal-50 text-teal-800'
                        : 'border-slate-200 bg-white text-slate-800 hover:bg-slate-50'
                  }`}
                >
                  {c.n}/{c.d}
                  {placed && <CheckCircle2 className="h-3.5 w-3.5" />}
                </button>
              );
            })}
          </div>

          <div className="flex flex-col items-center gap-3 rounded-2xl border border-slate-200 bg-slate-50/70 p-3 sm:flex-row">
            <div className="shrink-0">
              <CircleHalfOverlay n={card.n} d={card.d} size={82} />
            </div>
            <div className="flex w-full flex-col gap-2">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold">
                <span className="text-slate-800">
                  Test <span className="font-mono text-sm text-teal-800">{card.n}/{card.d}</span> against ½
                </span>
                <span className="rounded-full bg-white px-2.5 py-0.5 font-mono text-[11px] font-extrabold text-slate-700 border border-slate-200">
                  2 × {card.n} = {2 * card.n} vs {card.d}
                </span>
              </div>
              <DoorStripBar
                n={card.n}
                d={card.d}
                scaleMax={1}
                doorVal={0.5}
                doorLabel="½ Door"
                doorTone="silver"
                color={
                  classifyAgainst(card, { n: 1, d: 2 }) === 'less'
                    ? '#0284c7'
                    : classifyAgainst(card, { n: 1, d: 2 }) === 'equal'
                      ? '#475569'
                      : '#0f766e'
                }
                showTicks={card.d <= 12}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
            {[
              { id: 'less', label: 'Less than ½' },
              { id: 'equal', label: 'Equal to ½' },
              { id: 'more', label: 'More than ½' },
            ].map((z) => {
              const items = HALF_DOOR_CARDS.filter((c) => sorted[cardKey(c)] === z.id);
              return (
                <button
                  key={z.id}
                  type="button"
                  onClick={() => tryBucket(z.id)}
                  className="flex min-h-[70px] cursor-pointer flex-col items-center gap-1 rounded-2xl border-2 border-dashed border-slate-300 bg-white p-2.5 transition-all hover:border-teal-500 hover:bg-teal-50/40"
                >
                  <span className="text-xs font-extrabold text-slate-800">{z.label}</span>
                  <div className="flex flex-wrap items-center justify-center gap-1">
                    {items.length === 0 ? (
                      <span className="text-[11px] font-medium text-slate-400">Place {card.n}/{card.d}</span>
                    ) : (
                      items.map((c) => (
                        <span
                          key={cardKey(c)}
                          className="rounded-full bg-teal-100 px-2 py-0.5 font-mono text-[11px] font-extrabold text-teal-900"
                        >
                          {c.n}/{c.d}
                        </span>
                      ))
                    )}
                  </div>
                </button>
              );
            })}
          </div>

          {feedback && (
            <div
              className={`flex items-center justify-center gap-1.5 rounded-xl border px-3 py-2 text-center text-xs font-bold ${
                feedback.ok
                  ? 'border-teal-200 bg-teal-50 text-teal-900'
                  : 'border-amber-300 bg-amber-50 text-amber-950'
              }`}
            >
              {feedback.ok ? <Sparkles className="h-4 w-4 shrink-0" /> : <HelpCircle className="h-4 w-4 shrink-0" />}
              <span>{feedback.text}</span>
            </div>
          )}
        </Scene>
      )}

      {mode === 'compare' && (
        <Scene className="flex flex-col gap-3 p-4">
          <div className="flex flex-wrap items-center justify-center gap-1.5">
            {HALF_DOOR_PAIRS.map((p, idx) => (
              <Pill
                key={p.id}
                active={pairIdx === idx}
                onClick={() => {
                  setPairIdx(idx);
                  setPairAnswer(null);
                }}
              >
                {p.a.n}/{p.a.d} vs {p.b.n}/{p.b.d}
              </Pill>
            ))}
          </div>

          <div className="flex flex-col gap-3 rounded-2xl border border-slate-300 bg-slate-50/70 p-3.5">
            <div>
              <span className="font-mono text-xs font-extrabold text-amber-900">
                {pair.a.n}/{pair.a.d}
              </span>
              <DoorStripBar
                n={pair.a.n}
                d={pair.a.d}
                scaleMax={1}
                doorVal={0.5}
                doorLabel="½ Door"
                doorTone="silver"
                color="#d97706"
              />
            </div>
            <div>
              <span className="font-mono text-xs font-extrabold text-teal-900">
                {pair.b.n}/{pair.b.d}
              </span>
              <DoorStripBar
                n={pair.b.n}
                d={pair.b.d}
                scaleMax={1}
                doorVal={0.5}
                doorLabel="½ Door"
                doorTone="silver"
                color="#0f766e"
              />
            </div>
            {pair.sameSide && (
              <ZoomGapBar a={pair.a} b={pair.b} minVal={0.5} maxVal={0.8} />
            )}
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2">
            <span className="text-xs font-bold text-slate-600">Which is bigger?</span>
            <Pill active={pairAnswer === 'a'} onClick={() => setPairAnswer('a')}>
              {pair.a.n}/{pair.a.d}
            </Pill>
            <Pill active={pairAnswer === 'b'} onClick={() => setPairAnswer('b')}>
              {pair.b.n}/{pair.b.d}
            </Pill>
          </div>

          {(pairAnswer || pair.sameSide) && (
            <div
              className={`flex flex-col items-center gap-1 rounded-xl border px-3.5 py-2.5 text-center text-xs font-bold ${
                pair.sameSide
                  ? 'border-amber-300 bg-amber-50 text-amber-950'
                  : (pairAnswer === 'a' && pairCmp > 0) || (pairAnswer === 'b' && pairCmp < 0)
                    ? 'border-teal-200 bg-teal-50 text-teal-900'
                    : 'border-amber-300 bg-amber-50 text-amber-950'
              }`}
            >
              {pair.sameSide ? (
                <>
                  <span>
                    Both are more than ½, so the ½ Door alone can&apos;t decide!
                  </span>
                  <span className="font-mono text-[11px] font-extrabold text-slate-800">
                    Exact cross-product: {pair.a.n}×{pair.b.d} = {pair.a.n * pair.b.d} &lt; {pair.b.n}×{pair.a.d} ={' '}
                    {pair.b.n * pair.a.d} → {pair.b.n}/{pair.b.d} &gt; {pair.a.n}/{pair.a.d}!
                  </span>
                </>
              ) : (pairAnswer === 'a' && pairCmp > 0) || (pairAnswer === 'b' && pairCmp < 0) ? (
                <span>
                  <Sparkles className="mr-1 inline h-3.5 w-3.5" />
                  Yes! One sits past ½ while the other is at or below ½:{' '}
                  <strong className="font-mono">
                    {pairCmp > 0 ? `${pair.a.n}/${pair.a.d} > ${pair.b.n}/${pair.b.d}` : `${pair.b.n}/${pair.b.d} > ${pair.a.n}/${pair.a.d}`}
                  </strong>
                </span>
              ) : (
                <span>
                  Oops, Look! Check which strip crosses the silver ½ Door line.
                </span>
              )}
            </div>
          )}
        </Scene>
      )}
    </div>
  );
}

function AntParadeTab() {
  const [antCount, setAntCount] = useState(4);
  const maxAnts = 16;

  const width = 680;
  const height = 148;
  const left = 40;
  const right = 640;
  const span = right - left;
  const quarterW = span / maxAnts; // 37.5 px per 1/4 cm
  const rulerY = 86;

  const isMilestone = antCount === 8 || antCount === 16;

  return (
    <div className="flex flex-col gap-3">
      <Scene className="flex flex-col gap-3 p-4">
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-rose-200 bg-rose-50/70 px-3.5 py-2">
          <div className="flex items-center gap-2 text-sm font-extrabold text-slate-900">
            <span>{antCount} {antCount === 1 ? 'ant' : 'ants'}</span>
            <span className="text-slate-400">=</span>
            <FracStack n={antCount} d={4} colorClass="text-rose-800" />
            <span className="text-slate-400">=</span>
            <MixedFracBadge n={antCount} d={4} size="lg" className="text-teal-800" />
            <span className="text-xs font-bold text-slate-700">cm</span>
          </div>
          {isMilestone && (
            <span className="inline-flex items-center gap-1 rounded-full bg-amber-200 px-3 py-1 text-xs font-extrabold text-amber-950">
              <Sparkles className="h-3.5 w-3.5" />
              {antCount} ants = {antCount}/4 = {antCount / 4} cm!
            </span>
          )}
        </div>

        {/* SVG Centimetre Ruler (0–4 cm) + Nose-to-Tail Ant Parade */}
        <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white px-2 py-2">
          <svg
            viewBox={`0 0 ${width} ${height}`}
            className="h-auto w-full min-w-[540px] select-none"
            role="img"
            aria-label={`Centimetre ruler 0 to 4 with ${antCount} ants, each 1/4 cm long`}
          >
            {/* Ruler wood body */}
            <rect
              x={left - 12}
              y={rulerY}
              width={span + 24}
              height="46"
              rx="8"
              fill="#fef3c7"
              stroke="#b45309"
              strokeWidth="2.2"
            />

            {/* Active distance bar along ruler top */}
            {antCount > 0 && (
              <rect
                x={left}
                y={rulerY - 6}
                width={antCount * quarterW}
                height="6"
                rx="3"
                fill="#0d9488"
              />
            )}

            {/* Exact 1/4 cm slots & nose-to-tail ants */}
            {Array.from({ length: antCount }, (_, i) => {
              const x = left + i * quarterW;
              return (
                <g key={i} transform={`translate(${x}, ${rulerY - 34})`}>
                  <rect
                    x="0"
                    y="23"
                    width={quarterW}
                    height="5"
                    fill={i % 2 === 0 ? '#fecdd3' : '#fda4af'}
                    opacity="0.7"
                  />
                  <g transform="translate(0, 0)">
                    <AntSvg size={quarterW} />
                  </g>
                </g>
              );
            })}

            {/* Quarter ticks 0..16 */}
            {Array.from({ length: maxAnts + 1 }, (_, i) => {
              const x = left + i * quarterW;
              const isWhole = i % 4 === 0;
              const isHalf = i % 4 === 2;
              const tickH = isWhole ? 22 : isHalf ? 15 : 10;
              return (
                <g key={i}>
                  <line
                    x1={x}
                    y1={rulerY}
                    x2={x}
                    y2={rulerY + tickH}
                    stroke={isWhole ? '#78350f' : '#b45309'}
                    strokeWidth={isWhole ? 2.4 : 1.3}
                  />
                  {isWhole && (
                    <text
                      x={x}
                      y={rulerY + 37}
                      textAnchor="middle"
                      fontSize="13.5"
                      fontWeight="800"
                      fill="#78350f"
                    >
                      {i / 4} cm
                    </text>
                  )}
                  {!isWhole && i <= 8 && (
                    <text
                      x={x}
                      y={rulerY + 33}
                      textAnchor="middle"
                      fontSize="8.5"
                      fontWeight="700"
                      fill="#92400e"
                    >
                      {i}/4
                    </text>
                  )}
                </g>
              );
            })}

            {/* Live endpoint pointer */}
            {antCount > 0 && (
              <g transform={`translate(${left + antCount * quarterW}, 24)`}>
                <rect x="-38" y="-13" width="76" height="22" rx="11" fill="#0f766e" />
                <text x="0" y="2" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#ffffff">
                  {antCount}/4 = {fmtMixedText(antCount, 4)}
                </text>
              </g>
            )}
          </svg>
        </div>

        <p className="text-center text-xs font-medium text-slate-600">
          Each ant is exactly <strong>1/4 cm</strong> wide — lined up nose-to-tail with zero gaps and zero overlaps!
        </p>
      </Scene>

      <div className="flex flex-wrap items-center justify-center gap-2">
        <button
          type="button"
          onClick={() => setAntCount((c) => Math.min(maxAnts, c + 1))}
          disabled={antCount >= maxAnts}
          className="cursor-pointer rounded-full border border-rose-700 bg-rose-700 px-4 py-2 text-xs font-extrabold text-white shadow-xs hover:bg-rose-800 disabled:cursor-not-allowed disabled:opacity-40"
        >
          +1 Ant
        </button>
        <button
          type="button"
          onClick={() => setAntCount(maxAnts)}
          disabled={antCount === maxAnts}
          className="cursor-pointer rounded-full border border-teal-700 bg-teal-700 px-4 py-2 text-xs font-extrabold text-white shadow-xs hover:bg-teal-800 disabled:cursor-not-allowed disabled:opacity-40"
        >
          March All (16)
        </button>
        <button
          type="button"
          onClick={() => setAntCount(0)}
          disabled={antCount === 0}
          className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-slate-300 bg-white px-4 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
        >
          <RotateCcw className="h-3.5 w-3.5" /> Reset
        </button>
      </div>
    </div>
  );
}

function BonusCardTab() {
  const [revealed, setRevealed] = useState(false);

  return (
    <div className="flex flex-col gap-3">
      <div className="flex justify-center">
        <span className="rounded-full border border-violet-300 bg-violet-100 px-3.5 py-1 text-xs font-extrabold text-violet-900">
          Optional Non-Fraction Brain Teaser · p. 31
        </span>
      </div>

      <Scene className="flex flex-col items-center gap-4 border-violet-200 bg-gradient-to-b from-violet-50/50 to-white p-4">
        <p className="max-w-lg text-center text-sm font-bold text-slate-800">
          Trace the family tree! Who is the{' '}
          <span className="text-violet-800">child of Father&apos;s only brother</span>?
        </p>

        <svg
          viewBox="0 0 560 270"
          className="h-auto w-full max-w-xl cursor-pointer select-none"
          onClick={() => setRevealed((r) => !r)}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              setRevealed((r) => !r);
            }
          }}
          aria-label="Interactive family tree brain teaser — click to highlight answer path"
        >
          {/* Connection lines */}
          <line x1="280" y1="68" x2="180" y2="122" stroke={revealed ? '#0f766e' : '#cbd5e1'} strokeWidth={revealed ? 4 : 2.5} />
          <line x1="280" y1="68" x2="385" y2="122" stroke="#cbd5e1" strokeWidth="2.5" strokeDasharray="5 4" />
          {/* Child line under Father */}
          <line x1="180" y1="176" x2="180" y2="210" stroke={revealed ? '#0f766e' : '#cbd5e1'} strokeWidth={revealed ? 4.5 : 2.5} />

          {/* Arrow from Bua pointing to Father = her only brother */}
          {revealed && (
            <g>
              <line x1="305" y1="149" x2="255" y2="149" stroke="#7c3aed" strokeWidth="3" strokeDasharray="4 3" />
              <polygon points="249,149 258,144 258,154" fill="#7c3aed" />
            </g>
          )}

          {/* Grandparents */}
          <rect x="190" y="18" width="180" height="50" rx="16" fill="#fef3c7" stroke="#d97706" strokeWidth="2.2" />
          <text x="280" y="42" textAnchor="middle" fontSize="14" fontWeight="800" fill="#78350f">
            Grandparents
          </text>
          <text x="280" y="58" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="#92400e">
            (1 son + 1 daughter)
          </text>

          {/* Father */}
          <rect
            x="92"
            y="122"
            width="176"
            height="54"
            rx="16"
            fill={revealed ? '#ccfbf1' : '#ffffff'}
            stroke={revealed ? '#0f766e' : '#94a3b8'}
            strokeWidth={revealed ? 3.5 : 2}
          />
          <text x="180" y="147" textAnchor="middle" fontSize="14" fontWeight="800" fill={revealed ? '#115e59' : '#1e293b'}>
            Father
          </text>
          <text x="180" y="164" textAnchor="middle" fontSize="10.5" fontWeight="700" fill={revealed ? '#0f766e' : '#64748b'}>
            {revealed ? 'The ONLY brother!' : 'Tap to trace path'}
          </text>

          {/* Father's Sister (Bua) */}
          <rect x="308" y="122" width="160" height="54" rx="16" fill="#f5f3ff" stroke="#a78bfa" strokeWidth="2" />
          <text x="388" y="146" textAnchor="middle" fontSize="13.5" fontWeight="800" fill="#4c1d95">
            Father&apos;s Sister
          </text>
          <text x="388" y="164" textAnchor="middle" fontSize="11" fontWeight="700" fill="#6d28d9">
            (Bua)
          </text>

          {/* Child of Father's Only Brother */}
          <rect
            x="76"
            y="210"
            width="208"
            height="48"
            rx="16"
            fill={revealed ? '#fef08a' : '#f8fafc'}
            stroke={revealed ? '#ca8a04' : '#94a3b8'}
            strokeWidth={revealed ? 3 : 2}
            strokeDasharray={revealed ? undefined : '5 4'}
          />
          <text x="180" y="232" textAnchor="middle" fontSize="13" fontWeight="800" fill={revealed ? '#713f12' : '#475569'}>
            {revealed ? 'YOU or YOUR SIBLING!' : 'Child of Father\u2019s Only Brother?'}
          </text>
          <text x="180" y="248" textAnchor="middle" fontSize="10.5" fontWeight="600" fill={revealed ? '#854d0e' : '#64748b'}>
            {revealed ? 'Tap again to hide' : 'Tap anywhere to reveal'}
          </text>
        </svg>

        {revealed ? (
          <div className="max-w-lg rounded-2xl border-2 border-teal-300 bg-teal-50 px-4 py-3 text-center text-xs font-extrabold text-teal-950 sm:text-[13px]">
            <Sparkles className="mr-1 inline h-4 w-4 text-amber-600" />
            The only brother is YOUR FATHER — so his child is YOU or YOUR SIBLING!
          </div>
        ) : (
          <button
            type="button"
            onClick={() => setRevealed(true)}
            className="cursor-pointer rounded-full border border-violet-700 bg-violet-700 px-5 py-2 text-xs font-extrabold text-white shadow-xs hover:bg-violet-800"
          >
            Highlight the Path!
          </button>
        )}
      </Scene>
    </div>
  );
}

export default function S06GatekeeperAntsSim() {
  const [tab, setTab] = useState('one');

  const meta = {
    one: {
      question: 'Use the golden 1 Whole Door to sort and compare fractions!',
      note: 'If one fraction is under 1 and the other is over 1, the 1 Door decides instantly. If both sit on the same side, compare their exact strips!',
    },
    half: {
      question: 'Use the silver ½ Door to spot fractions smaller than, equal to, or bigger than ½!',
      note: 'Quick check: compare 2 × top with bottom. If both fractions beat ½, the ½ Door alone cannot decide — use exact strips or cross-products.',
    },
    ants: {
      question: 'Line up ¼ cm ants nose-to-tail — how many centimetres long is the parade?',
      note: 'Every 4 ants fill 1 full cm: 8 ants = 8/4 = 2 cm, and 16 ants = 16/4 = 4 cm.',
    },
    bonus: {
      question: 'Just for fun: can you untangle this family riddle from page 31?',
      note: 'This is an optional non-fraction brain teaser — tap the family tree to trace who the only brother really is!',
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

      {tab === 'one' && <OneWholeDoorTab />}
      {tab === 'half' && <HalfDoorTab />}
      {tab === 'ants' && <AntParadeTab />}
      {tab === 'bonus' && <BonusCardTab />}
    </LabShell>
  );
}
