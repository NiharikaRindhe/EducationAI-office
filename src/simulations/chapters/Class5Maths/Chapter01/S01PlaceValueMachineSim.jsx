import { useState } from 'react';
import { ArrowLeftRight, CheckCircle2, Minus, Plus, Sparkles, Volume2 } from 'lucide-react';
import { LabShell, Pill, Scene } from '../../Class6Maths/Chapter01/sims/MathUI';
import { PlaceBlockIcon, RupeeNoteIcon } from './Ch01Art';
import { PLACE_META, fmtIndian, getDigits5, numberToWordsIndian, speakEnglishNumber } from './ch01Configs';

const BUILD_PRESETS = [
  { label: '9,000', value: 9000, lane: 1 },
  { label: '10,024', value: 10024, lane: 0 },
  { label: '13,520', value: 13520, lane: 2 },
  { label: '45,867', value: 45867, lane: 4 },
  { label: '50,005', value: 50005, lane: 0 },
];

const READ_PRESETS = [10599, 10010, 90009, 23230, 70405, 10304, 23004, 8062];

const BUNDLES = [
  { id: 10, label: '₹10' },
  { id: 100, label: '₹100' },
  { id: 500, label: '₹500' },
  { id: 1000, label: '1,000 box' },
];

// Single unified picker for Tab 3 (no nested sub-tabs!)
const TRAY_ITEMS = [
  { id: 'c7934', kind: 'cash', label: '₹7,934', total: 7934 },
  { id: 'c65342', kind: 'cash', label: '₹65,342', total: 65342 },
  {
    id: 'f983',
    kind: 'flex',
    label: '983',
    total: 983,
    cols: [0, 0, 0, 90, 83],
    summary: '90 T + 83 O',
    standard: '9 H + 8 T + 3 O',
    hint: '90 tens = 900, plus 83 ones = 983!',
  },
  {
    id: 'f607',
    kind: 'flex',
    label: '607',
    total: 607,
    cols: [0, 0, 4, 0, 207],
    summary: '4 H + 207 O',
    standard: '6 H + 7 O',
    hint: '4 hundreds = 400, plus 207 ones = 607!',
  },
  {
    id: 'f7069',
    kind: 'flex',
    label: '7,069',
    total: 7069,
    cols: [0, 5, 20, 0, 69],
    summary: '5 Th + 20 H + 69 O',
    standard: '7 Th + 6 T + 9 O',
    hint: '5 thousands + 20 hundreds + 69 ones = 7,069!',
  },
];

function decomposeLooseRupees(rem) {
  let left = rem;
  const groups = [];
  for (const denom of [500, 100, 10, 1]) {
    const qty = Math.floor(left / denom);
    if (qty > 0) {
      groups.push({ denom, qty });
      left -= qty * denom;
    }
  }
  return groups;
}

export default function S01PlaceValueMachineSim() {
  const [tab, setTab] = useState('snap'); // 'snap' | 'read' | 'cash'

  // ── Tab 1: Snap 10 ──
  const [counts, setCounts] = useState([0, 9, 0, 0, 0]);
  const [activeLane, setActiveLane] = useState(1); // Th default (9,000 -> +1 -> Snap!)
  const [snapFlash, setSnapFlash] = useState('');

  // ── Tab 2: Read & Zero ──
  const [readNum, setReadNum] = useState(10010);
  const [commaOn, setCommaOn] = useState(true);
  const [expanded, setExpanded] = useState(false);
  const [dropZerosTrap, setDropZerosTrap] = useState(false);
  const [speaking, setSpeaking] = useState(false);

  // ── Tab 3: Cash & Groups (unified picker, zero nested tabs) ──
  const [trayId, setTrayId] = useState('c7934');
  const [bundleSize, setBundleSize] = useState(10);

  // ── Tab 1 computations ──
  const snapTotal = counts.reduce((sum, c, i) => sum + c * PLACE_META[i].value, 0);
  const readyLaneIndices = counts.reduce((acc, c, i) => {
    if (i > 0 && c >= 10) acc.push(i);
    return acc;
  }, []);
  const snapTarget = readyLaneIndices.includes(activeLane)
    ? activeLane
    : readyLaneIndices.length > 0
      ? readyLaneIndices[0]
      : -1;
  const canSnapAny = snapTarget !== -1;
  const canBreak = counts[activeLane] >= 1 && activeLane < 4;

  function addBlock(delta) {
    setSnapFlash('');
    setCounts((prev) => {
      const next = [...prev];
      const nextVal = next[activeLane] + delta;
      if (nextVal < 0) return prev;
      const newTotal = prev.reduce(
        (s, c, i) => s + (i === activeLane ? nextVal : c) * PLACE_META[i].value,
        0,
      );
      if (newTotal > 99999) {
        setSnapFlash('Mat full at 99,999! (5-digit place-value mat)');
        return prev;
      }
      next[activeLane] = nextVal;
      if (nextVal >= 10 && activeLane > 0) {
        setSnapFlash(`10 ${PLACE_META[activeLane].name}s ready! Tap "Snap 10 → 1"!`);
      } else if (nextVal === 9 && activeLane > 0) {
        setSnapFlash(`9 in ${PLACE_META[activeLane].key} — just 1 more fills all 10 slots!`);
      }
      return next;
    });
  }

  function snapLane(idx) {
    if (idx <= 0 || counts[idx] < 10) return;
    setCounts((prev) => {
      const next = [...prev];
      next[idx] -= 10;
      next[idx - 1] += 1;
      return next;
    });
    setSnapFlash(
      `SNAP! 10 ${PLACE_META[idx].name}s → 1 ${PLACE_META[idx - 1].name}! Total stayed ${fmtIndian(snapTotal)}.`,
    );
    setActiveLane(idx - 1);
  }

  function handleBreak() {
    if (!canBreak) return;
    setCounts((prev) => {
      const next = [...prev];
      next[activeLane] -= 1;
      next[activeLane + 1] += 10;
      return next;
    });
    setSnapFlash(
      `OPENED! 1 ${PLACE_META[activeLane].name} → 10 ${PLACE_META[activeLane + 1].name}s! Total stayed ${fmtIndian(snapTotal)}.`,
    );
    setActiveLane(activeLane + 1);
  }

  function loadBuildPreset(preset) {
    setCounts(getDigits5(preset.value));
    setActiveLane(preset.lane);
    setSnapFlash(
      preset.value === 9000
        ? 'Tap "+1" to drop the 10th crate into Th and snap into 10,000!'
        : `Loaded ${fmtIndian(preset.value)}! Try adding or breaking blocks.`,
    );
  }

  function handleSpeak(num) {
    const words = numberToWordsIndian(num);
    const ok = speakEnglishNumber(words);
    setSpeaking(true);
    window.setTimeout(() => setSpeaking(false), 1400);
    if (!ok) {
      setSnapFlash(`Read aloud: "${words}"`);
    }
  }

  // ── Tab 2 computations ──
  const readDigits = getDigits5(readNum);
  const firstNonZero = readDigits.findIndex((d) => d > 0);
  const activeSlice = firstNonZero === -1 ? [0] : readDigits.slice(firstNonZero);
  const hasDropableZero = activeSlice.includes(0);
  const trappedDigits = activeSlice.filter((d) => d !== 0);
  const trappedNum = trappedDigits.length ? Number(trappedDigits.join('')) : 0;
  const shownNum = dropZerosTrap ? trappedNum : readNum;
  const shownWords = numberToWordsIndian(shownNum);
  const shownDigits5 = getDigits5(shownNum);
  const shownFirstNZ = shownDigits5.findIndex((d) => d > 0);

  const expandedTerms = PLACE_META.map((m, i) => ({
    colIndex: i,
    value: readDigits[i] * m.value,
    digit: readDigits[i],
    meta: m,
  })).filter((t) => t.value > 0);

  // ── Tab 3 computations ──
  const trayItem = TRAY_ITEMS.find((t) => t.id === trayId) || TRAY_ITEMS[0];
  const isCash = trayItem.kind === 'cash';
  const cashVal = trayItem.total;
  const quotient = isCash ? Math.floor(cashVal / bundleSize) : 0;
  const remainder = isCash ? cashVal % bundleSize : 0;
  const looseGroups = isCash ? decomposeLooseRupees(remainder) : [];
  const activeFlexCols = !isCash
    ? PLACE_META.map((meta, idx) => ({ meta, count: trayItem.cols[idx] })).filter((g) => g.count > 0)
    : [];

  const note =
    tab === 'snap'
      ? snapFlash || 'Collect 10 blocks in any lane, then tap "Snap 10 → 1" to trade up!'
      : tab === 'read'
        ? dropZerosTrap
          ? `Without quiet zeros, ${fmtIndian(readNum)} shrinks into ${fmtIndian(trappedNum)}!`
          : `Quiet zeros hold empty seats open — we never say them out loud.`
        : isCash
          ? `${fmtIndian(quotient)} × ${bundleSize === 1000 ? '1,000 box' : `₹${bundleSize}`} + ₹${fmtIndian(remainder)} left = ₹${fmtIndian(cashVal)}!`
          : trayItem.hint;

  return (
    <LabShell
      question="How do 10 small blocks snap into 1 bigger block — and why do quiet zeros matter?"
      note={note}
    >
      {/* Top 3-Tab Switcher */}
      <div className="flex flex-wrap items-center justify-center gap-2">
        <Pill active={tab === 'snap'} onClick={() => setTab('snap')}>
          Snap 10
        </Pill>
        <Pill active={tab === 'read'} onClick={() => setTab('read')}>
          Read &amp; Zero
        </Pill>
        <Pill active={tab === 'cash'} onClick={() => setTab('cash')}>
          Cash &amp; Groups
        </Pill>
      </div>

      <Scene className="bg-gradient-to-b from-amber-50/40 via-white to-slate-50/70 p-3 sm:p-5">
        {/* ══════════════ TAB 1: SNAP 10 ══════════════ */}
        {tab === 'snap' && (
          <div className="flex flex-col gap-3.5">
            {/* Joyful Top Number Banner */}
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border-2 border-teal-700/20 bg-gradient-to-r from-[#0f172a] via-[#134e4a] to-[#0f172a] px-4 py-3 text-white shadow-sm">
              <div className="flex items-baseline gap-3">
                <span className="font-mono text-3xl font-extrabold tracking-wide tabular-nums text-amber-300 sm:text-4xl">
                  {fmtIndian(snapTotal)}
                </span>
                {canSnapAny && (
                  <span className="animate-pulse rounded-full bg-amber-400 px-2.5 py-0.5 text-[11px] font-extrabold text-slate-950">
                    10 ready!
                  </span>
                )}
              </div>
              <div className="flex items-center gap-2">
                <span className="text-right text-xs font-semibold text-teal-100 sm:text-sm">
                  {numberToWordsIndian(snapTotal)}
                </span>
                <button
                  type="button"
                  onClick={() => handleSpeak(snapTotal)}
                  aria-label="Hear number"
                  className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-white/15 text-amber-300 transition hover:bg-white/25"
                >
                  <Volume2 className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* 5 Magnetic Lanes with 5×2 Ten-Slot Frames */}
            <div className="overflow-x-auto pb-1">
              <div className="grid min-w-[660px] grid-cols-5 gap-2.5">
                {PLACE_META.map((meta, idx) => {
                  const count = counts[idx];
                  const selected = activeLane === idx;
                  const readySnap = count >= 10 && idx > 0;
                  const filledSlots = Math.min(count, 10);
                  const extras = Math.max(0, count - 10);

                  return (
                    <div key={meta.key} className="flex flex-col items-stretch gap-1.5">
                      {/* Reserved floating Snap Badge row (no layout shift, no nested buttons!) */}
                      <div className="flex h-7 items-center justify-center">
                        {readySnap ? (
                          <button
                            type="button"
                            onClick={() => snapLane(idx)}
                            className="inline-flex animate-bounce cursor-pointer items-center gap-1 rounded-full bg-amber-500 px-2.5 py-1 text-[11px] font-extrabold text-white shadow-sm ring-2 ring-amber-200 transition hover:bg-amber-600"
                          >
                            <Sparkles className="h-3 w-3" /> Snap 10 → 1
                          </button>
                        ) : selected ? (
                          <span
                            className="rounded-full px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-white"
                            style={{ backgroundColor: meta.color }}
                          >
                            Selected
                          </span>
                        ) : null}
                      </div>

                      {/* Lane Card */}
                      <button
                        type="button"
                        onClick={() => setActiveLane(idx)}
                        style={{
                          backgroundColor: readySnap ? '#fffbeb' : selected ? meta.bg : '#f8fafc',
                          borderColor: readySnap ? '#f59e0b' : selected ? meta.color : '#e2e8f0',
                        }}
                        className={`flex min-h-[152px] cursor-pointer flex-col items-center justify-between rounded-2xl border-2 p-2.5 transition-all duration-200 ${
                          readySnap
                            ? 'shadow-md ring-4 ring-amber-300/70'
                            : selected
                              ? 'shadow-sm'
                              : 'hover:border-slate-300'
                        }`}
                      >
                        {/* Place Header */}
                        <div className="flex w-full items-baseline justify-between px-0.5">
                          <span className="text-xs font-extrabold sm:text-sm" style={{ color: meta.color }}>
                            {meta.key}
                          </span>
                          <span className="font-mono text-[10px] font-bold text-slate-500">
                            {fmtIndian(meta.value)}
                          </span>
                        </div>

                        {/* 5×2 Magnetic Ten-Slot Frame */}
                        <div
                          className="my-2 grid grid-cols-5 gap-1 rounded-xl border border-dashed p-1.5"
                          style={{
                            borderColor: readySnap ? '#f59e0b' : `${meta.color}55`,
                            backgroundColor: '#ffffff',
                          }}
                        >
                          {Array.from({ length: 10 }, (_, slotIdx) => {
                            const hasBlock = slotIdx < filledSlots;
                            return (
                              <span
                                key={slotIdx}
                                className={`flex h-6 w-6 items-center justify-center rounded-md border transition-all duration-200 ${
                                  hasBlock
                                    ? 'border-transparent bg-transparent scale-100'
                                    : 'border-dashed border-slate-200 bg-slate-50/80'
                                }`}
                              >
                                {hasBlock ? (
                                  <PlaceBlockIcon placeKey={meta.key} size={22} />
                                ) : null}
                              </span>
                            );
                          })}
                        </div>

                        {/* Bottom Count + Extra Overflow Pill */}
                        <div className="flex items-center gap-1.5">
                          <span
                            className={`rounded-full px-3 py-0.5 font-mono text-sm font-extrabold tabular-nums ${
                              readySnap
                                ? 'bg-amber-500 text-white'
                                : 'bg-white text-slate-900 shadow-2xs'
                            }`}
                          >
                            {count}
                          </span>
                          {extras > 0 && (
                            <span className="rounded-full bg-amber-100 px-1.5 py-0.5 font-mono text-[10px] font-extrabold text-amber-900">
                              +{extras}
                            </span>
                          )}
                        </div>
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* 4 Big Friendly Buttons */}
            <div className="flex flex-wrap items-center justify-center gap-2.5">
              <button
                type="button"
                onClick={() => addBlock(-1)}
                disabled={counts[activeLane] === 0}
                className="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-full border-2 border-slate-200 bg-white px-5 py-2 text-sm font-extrabold text-slate-700 shadow-2xs transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-35"
              >
                <Minus className="h-4 w-4" /> −1
              </button>
              <button
                type="button"
                onClick={() => addBlock(1)}
                className="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-full bg-teal-700 px-6 py-2 text-sm font-extrabold text-white shadow-sm transition hover:bg-teal-800"
              >
                <Plus className="h-4 w-4" /> +1 {PLACE_META[activeLane].key}
              </button>
              <button
                type="button"
                onClick={() => snapLane(snapTarget)}
                disabled={!canSnapAny}
                className={`inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-full px-5 py-2 text-sm font-extrabold transition disabled:cursor-not-allowed disabled:opacity-35 ${
                  canSnapAny
                    ? 'bg-amber-500 text-white shadow-sm ring-4 ring-amber-200 hover:bg-amber-600'
                    : 'border-2 border-slate-200 bg-slate-100 text-slate-500'
                }`}
              >
                <Sparkles className="h-4 w-4" /> Snap 10 → 1
              </button>
              <button
                type="button"
                onClick={handleBreak}
                disabled={!canBreak}
                className="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-full border-2 border-sky-200 bg-sky-50 px-5 py-2 text-sm font-extrabold text-sky-900 transition hover:bg-sky-100 disabled:cursor-not-allowed disabled:opacity-35"
              >
                <ArrowLeftRight className="h-4 w-4" /> Break 1 → 10
              </button>
            </div>

            {/* Quiet Try Preset Strip */}
            <div className="flex flex-wrap items-center justify-center gap-1.5 border-t border-slate-200/70 pt-2.5">
              <span className="text-[11px] font-bold text-slate-400">Try:</span>
              {BUILD_PRESETS.map((p) => (
                <button
                  key={p.label}
                  type="button"
                  onClick={() => loadBuildPreset(p)}
                  className="cursor-pointer rounded-full border border-slate-200 bg-white px-3 py-1 font-mono text-xs font-bold text-slate-700 transition hover:border-teal-300 hover:bg-teal-50 hover:text-teal-800"
                >
                  {p.label}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* ══════════════ TAB 2: READ & ZERO ══════════════ */}
        {tab === 'read' && (
          <div className="flex flex-col items-center gap-4 py-1">
            {/* Illustrated Royal-Blue Indian Railway Station Signboard */}
            <div className="relative w-full max-w-2xl overflow-hidden rounded-3xl border-[6px] border-amber-400 bg-gradient-to-b from-[#1e3a8a] to-[#172554] px-4 pb-5 pt-4 text-center text-white shadow-lg sm:px-6">
              {/* Brass Corner Rivets */}
              <span className="absolute left-2.5 top-2.5 h-2 w-2 rounded-full bg-amber-300/80" />
              <span className="absolute right-2.5 top-2.5 h-2 w-2 rounded-full bg-amber-300/80" />
              <span className="absolute bottom-2.5 left-2.5 h-2 w-2 rounded-full bg-amber-300/80" />
              <span className="absolute bottom-2.5 right-2.5 h-2 w-2 rounded-full bg-amber-300/80" />

              <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-amber-400/20 px-3 py-0.5 text-[10px] font-extrabold uppercase tracking-widest text-amber-200">
                {dropZerosTrap ? 'Oops! Zeros Dropped!' : 'Railway Station Signboard'}
              </div>

              {/* Digit Tiles Row + Sliding Brass Comma Gate */}
              {!dropZerosTrap ? (
                <div className="mx-auto grid max-w-lg grid-cols-[1fr_1fr_auto_1fr_1fr_1fr] items-end gap-1.5 sm:gap-2">
                  {PLACE_META.map((meta, idx) => {
                    const digit = readDigits[idx];
                    const isLeadingBlank = idx < firstNonZero;
                    const isQuietZero = !isLeadingBlank && digit === 0;

                    const tile = (
                      <div key={meta.key} className="flex flex-col items-center gap-1">
                        <span className="text-[10px] font-extrabold tracking-wide text-amber-200/90 sm:text-xs">
                          {meta.key}
                        </span>
                        <div
                          className={`flex h-16 w-full min-w-[44px] flex-col items-center justify-center rounded-2xl border-b-4 shadow-md transition-all duration-300 sm:h-20 ${
                            isLeadingBlank
                              ? 'border-blue-800/60 bg-blue-950/50 text-blue-500/50'
                              : isQuietZero
                                ? 'border-sky-300 bg-sky-50 text-sky-900'
                                : 'border-slate-300 bg-white text-slate-900'
                          }`}
                        >
                          <span className="font-mono text-3xl font-extrabold tabular-nums sm:text-4xl">
                            {isLeadingBlank ? '–' : digit}
                          </span>
                          {isQuietZero && (
                            <span className="text-[8px] font-extrabold uppercase tracking-wider text-sky-700">
                              quiet
                            </span>
                          )}
                        </div>
                      </div>
                    );

                    // Insert physical sliding brass Comma Gate between Th (idx 1) and H (idx 2)
                    if (idx === 1) {
                      return [
                        tile,
                        <div
                          key="comma-gate"
                          className="relative flex h-20 w-7 flex-col items-center justify-end overflow-hidden sm:h-24 sm:w-8"
                          aria-label={commaOn ? 'Comma gate closed' : 'Comma gate lifted'}
                        >
                          <div className="mb-2 h-14 w-1 rounded-full bg-amber-300/20" />
                          <div
                            className={`absolute bottom-1 flex flex-col items-center transition-all duration-300 ease-out ${
                              commaOn && readNum >= 1000
                                ? 'translate-y-0 opacity-100'
                                : '-translate-y-12 opacity-20'
                            }`}
                          >
                            <div className="h-6 w-1.5 rounded-t-full bg-gradient-to-b from-amber-200 to-amber-500" />
                            <div className="flex h-8 w-6 items-center justify-center rounded-lg border-2 border-amber-200 bg-gradient-to-b from-amber-400 to-amber-600 font-mono text-2xl font-black text-slate-950 shadow-md sm:w-7">
                              ,
                            </div>
                          </div>
                        </div>,
                      ];
                    }
                    return tile;
                  })}
                </div>
              ) : (
                /* Collapsed Trap Display showing 10,010 -> 11 */
                <div className="mx-auto flex max-w-lg flex-col items-center gap-2.5 py-2">
                  <div className="flex flex-wrap items-center justify-center gap-3">
                    <span className="rounded-xl bg-white/10 px-3 py-1 font-mono text-lg font-bold text-rose-200 line-through">
                      {fmtIndian(readNum)}
                    </span>
                    <span className="text-xl font-black text-amber-300">→</span>
                    <div className="flex items-center gap-1.5">
                      {trappedDigits.map((d, i) => (
                        <div
                          key={i}
                          className="flex h-16 w-12 items-center justify-center rounded-2xl border-b-4 border-rose-400 bg-rose-50 font-mono text-3xl font-extrabold text-rose-900 shadow-md sm:h-20 sm:w-14 sm:text-4xl"
                        >
                          {d}
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="rounded-full bg-rose-500/90 px-4 py-1 text-xs font-extrabold text-white shadow-sm">
                    Without quiet zeros, {fmtIndian(readNum)} shrinks into {fmtIndian(trappedNum)}!
                  </div>
                </div>
              )}

              {/* Spoken Words Ribbon */}
              <div
                className={`mx-auto mt-4 flex max-w-lg items-center justify-center gap-2 rounded-2xl border px-4 py-2 transition-all ${
                  speaking
                    ? 'border-amber-300 bg-amber-400/25 text-amber-100'
                    : 'border-white/15 bg-white/10 text-sky-100'
                }`}
              >
                <Volume2
                  className={`h-4 w-4 shrink-0 text-amber-300 ${speaking ? 'animate-pulse' : ''}`}
                />
                <span className="text-sm font-bold sm:text-base">{shownWords}</span>
              </div>
              {dropZerosTrap && (
                <div className="mt-1.5 text-[11px] font-semibold text-amber-200/90">
                  Original was {fmtIndian(readNum)} ({numberToWordsIndian(readNum)}) — {shownFirstNZ < 0 ? 'empty' : 'completely different!'}
                </div>
              )}
            </div>

            {/* Connected Expanded Value Cards aligned to Parent Columns */}
            {expanded && !dropZerosTrap && (
              <div className="w-full max-w-2xl rounded-2xl border border-slate-200 bg-slate-50/90 px-3 pb-3 pt-1 sm:px-6">
                <div className="mx-auto grid max-w-lg grid-cols-5 gap-1.5 sm:gap-2">
                  {PLACE_META.map((meta, idx) => {
                    const digit = readDigits[idx];
                    const termVal = digit * meta.value;
                    const active = termVal > 0;
                    return (
                      <div key={meta.key} className="flex flex-col items-center">
                        {active ? (
                          <>
                            <span
                              className="h-5 w-0.5 rounded-full"
                              style={{ backgroundColor: meta.color }}
                            />
                            <div
                              style={{ backgroundColor: meta.bg, borderColor: meta.color }}
                              className="w-full rounded-xl border-2 px-1 py-1.5 text-center shadow-2xs"
                            >
                              <div
                                className="text-[9px] font-extrabold sm:text-[10px]"
                                style={{ color: meta.color }}
                              >
                                {digit} {meta.key}
                              </div>
                              <div className="font-mono text-xs font-extrabold tabular-nums text-slate-900 sm:text-sm">
                                {fmtIndian(termVal)}
                              </div>
                            </div>
                          </>
                        ) : (
                          <div className="h-full" />
                        )}
                      </div>
                    );
                  })}
                </div>
                <div className="mt-2.5 flex flex-wrap items-center justify-center gap-1.5 font-mono text-xs font-extrabold text-slate-800 sm:text-sm">
                  {expandedTerms.map((t, i) => (
                    <span key={t.meta.key} className="inline-flex items-center gap-1.5">
                      {i > 0 && <span className="text-slate-400">+</span>}
                      <span style={{ color: t.meta.color }}>{fmtIndian(t.value)}</span>
                    </span>
                  ))}
                  <span className="text-slate-400">=</span>
                  <span className="rounded-lg bg-teal-700 px-2 py-0.5 text-white">
                    {fmtIndian(readNum)}
                  </span>
                </div>
              </div>
            )}

            {/* 4 Clean Controls */}
            <div className="flex flex-wrap items-center justify-center gap-2">
              <Pill active={commaOn} onClick={() => setCommaOn((v) => !v)}>
                {commaOn ? 'Comma Gate: ON' : 'Comma Gate: OFF'}
              </Pill>
              <button
                type="button"
                onClick={() => handleSpeak(shownNum)}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-amber-300 bg-amber-50 px-3.5 py-1.5 text-xs font-bold text-amber-950 transition hover:bg-amber-100"
              >
                <Volume2 className="h-3.5 w-3.5" /> Speak
              </button>
              <Pill
                active={expanded}
                onClick={() => {
                  setExpanded((v) => !v);
                  setDropZerosTrap(false);
                }}
              >
                {expanded ? 'Hide Expand' : 'Expand'}
              </Pill>
              {hasDropableZero && (
                <button
                  type="button"
                  onClick={() => setDropZerosTrap((v) => !v)}
                  className={`cursor-pointer rounded-full border px-3.5 py-1.5 text-xs font-bold transition ${
                    dropZerosTrap
                      ? 'border-rose-600 bg-rose-600 text-white shadow-xs'
                      : 'border-rose-200 bg-rose-50 text-rose-800 hover:bg-rose-100'
                  }`}
                >
                  {dropZerosTrap ? 'Put 0s Back!' : 'Oops: Hide 0s?'}
                </button>
              )}
            </div>

            {/* Station Presets */}
            <div className="flex flex-wrap items-center justify-center gap-1.5 border-t border-slate-200/70 pt-2.5">
              {READ_PRESETS.map((num) => (
                <button
                  key={num}
                  type="button"
                  onClick={() => {
                    setReadNum(num);
                    setDropZerosTrap(false);
                  }}
                  className={`cursor-pointer rounded-full border px-3 py-1 font-mono text-xs font-bold transition ${
                    readNum === num
                      ? 'border-teal-700 bg-teal-700 text-white'
                      : 'border-slate-200 bg-white text-slate-700 hover:bg-teal-50'
                  }`}
                >
                  {fmtIndian(num)}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* ══════════════ TAB 3: CASH & GROUPS ══════════════ */}
        {tab === 'cash' && (
          <div className="flex flex-col items-center gap-3.5">
            {/* Single Unified Picker Row (zero nested sub-tabs!) */}
            <div className="flex flex-wrap items-center justify-center gap-1.5">
              <span className="mr-0.5 text-[11px] font-bold text-slate-400">Cash:</span>
              {TRAY_ITEMS.filter((t) => t.kind === 'cash').map((item) => (
                <Pill
                  key={item.id}
                  active={trayId === item.id}
                  onClick={() => setTrayId(item.id)}
                >
                  {item.label}
                </Pill>
              ))}
              <span className="mx-1 text-slate-300">|</span>
              <span className="mr-0.5 text-[11px] font-bold text-slate-400">Blocks:</span>
              {TRAY_ITEMS.filter((t) => t.kind === 'flex').map((item) => (
                <Pill
                  key={item.id}
                  active={trayId === item.id}
                  onClick={() => setTrayId(item.id)}
                >
                  {item.label}
                </Pill>
              ))}
            </div>

            {isCash ? (
              <>
                {/* Pack-Size Selector */}
                <div className="flex flex-wrap items-center justify-center gap-1.5">
                  <span className="mr-0.5 text-[11px] font-bold text-slate-400">Pack into:</span>
                  {BUNDLES.map((b) => (
                    <button
                      key={b.id}
                      type="button"
                      onClick={() => setBundleSize(b.id)}
                      className={`cursor-pointer rounded-full border px-3 py-1 text-xs font-extrabold transition ${
                        bundleSize === b.id
                          ? 'border-amber-600 bg-amber-500 text-white shadow-2xs'
                          : 'border-amber-200 bg-amber-50/70 text-amber-900 hover:bg-amber-100'
                      }`}
                    >
                      {b.label}
                    </button>
                  ))}
                </div>

                {/* Wooden Shopkeeper Tray */}
                <div className="w-full max-w-2xl rounded-3xl border-[6px] border-amber-800/45 bg-gradient-to-b from-amber-100/90 to-amber-50 p-3 shadow-md sm:p-4">
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {/* Left Compartment: Full Stacks */}
                    <div className="flex flex-col items-center justify-between rounded-2xl border-2 border-amber-700/20 bg-white p-3.5 text-center shadow-inner">
                      <div className="text-[10px] font-extrabold uppercase tracking-wider text-slate-500">
                        Full {bundleSize === 1000 ? '1,000-unit boxes' : `₹${bundleSize} stacks`}
                      </div>

                      <div className="my-3 flex flex-wrap items-center justify-center gap-1.5">
                        {quotient === 0 ? (
                          <span className="text-xs font-semibold text-slate-400">No full packs</span>
                        ) : (
                          Array.from({ length: Math.min(quotient, 8) }, (_, idx) => (
                            <RupeeNoteIcon key={idx} value={bundleSize} size={50} />
                          ))
                        )}
                      </div>

                      <div className="flex flex-col items-center gap-1">
                        <span className="inline-flex items-center gap-1 rounded-full bg-teal-700 px-3 py-0.5 font-mono text-sm font-extrabold text-white">
                          × {fmtIndian(quotient)}
                        </span>
                        {quotient > 8 && (
                          <span className="text-[10px] font-semibold text-slate-400">
                            Showing 8 of {fmtIndian(quotient)}
                          </span>
                        )}
                        <span className="font-mono text-xs font-bold text-teal-800">
                          = ₹{fmtIndian(quotient * bundleSize)}
                        </span>
                        {bundleSize === 1000 && (
                          <span className="mt-0.5 rounded-full bg-amber-100 px-2.5 py-0.5 text-[10px] font-extrabold text-amber-900">
                            Grouping box — not a live ₹ note
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Right Compartment: Loose Leftover Notes & Coins */}
                    <div className="flex flex-col items-center justify-between rounded-2xl border-2 border-amber-700/20 bg-white p-3.5 text-center shadow-inner">
                      <div className="text-[10px] font-extrabold uppercase tracking-wider text-slate-500">
                        Loose Leftover
                      </div>

                      <div className="my-3 flex flex-wrap items-center justify-center gap-1.5">
                        {looseGroups.length === 0 ? (
                          <span className="text-xs font-semibold text-slate-400">None left! ₹0</span>
                        ) : (
                          looseGroups.map((grp) => (
                            <div
                              key={grp.denom}
                              className="inline-flex flex-wrap items-center justify-center gap-1"
                            >
                              {Array.from({ length: grp.qty }, (_, i) =>
                                grp.denom === 1 ? (
                                  <span
                                    key={i}
                                    className="inline-flex h-7 w-7 items-center justify-center rounded-full border-2 border-amber-500 bg-amber-200 font-mono text-[10px] font-extrabold text-amber-950 shadow-2xs"
                                  >
                                    ₹1
                                  </span>
                                ) : (
                                  <RupeeNoteIcon key={i} value={grp.denom} size={46} />
                                ),
                              )}
                            </div>
                          ))
                        )}
                      </div>

                      <span className="rounded-full bg-amber-100 px-3 py-0.5 font-mono text-sm font-extrabold text-amber-900">
                        ₹{fmtIndian(remainder)}
                      </span>
                    </div>
                  </div>

                  {/* Verified Check Strip */}
                  <div className="mt-3 flex flex-wrap items-center justify-center gap-1.5 rounded-xl bg-emerald-700 px-3 py-2 font-mono text-xs font-extrabold text-white sm:text-sm">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-200" />
                    <span>
                      {fmtIndian(quotient)} ×{' '}
                      {bundleSize === 1000 ? '1,000 box' : `₹${fmtIndian(bundleSize)}`} + ₹
                      {fmtIndian(remainder)} = ₹{fmtIndian(cashVal)}
                    </span>
                  </div>
                </div>
              </>
            ) : (
              /* Flexible Block Grouping inside the same wooden tray */
              <div className="w-full max-w-2xl rounded-3xl border-[6px] border-amber-800/45 bg-gradient-to-b from-amber-100/90 to-amber-50 p-3 shadow-md sm:p-4">
                <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2 px-1">
                  <span className="rounded-full bg-white px-3 py-1 font-mono text-xs font-extrabold text-slate-800 shadow-2xs">
                    {fmtIndian(trayItem.total)} = {trayItem.summary}
                  </span>
                  <span className="text-[11px] font-bold text-amber-900/80">
                    Standard: {trayItem.standard}
                  </span>
                </div>

                <div
                  className={`grid gap-3 ${
                    activeFlexCols.length === 2 ? 'grid-cols-1 sm:grid-cols-2' : 'grid-cols-1 sm:grid-cols-3'
                  }`}
                >
                  {activeFlexCols.map(({ meta, count }) => (
                    <div
                      key={meta.key}
                      style={{ borderColor: `${meta.color}55` }}
                      className="flex flex-col items-center justify-between rounded-2xl border-2 bg-white p-3 text-center shadow-inner"
                    >
                      <span className="text-xs font-extrabold" style={{ color: meta.color }}>
                        {meta.name}s ({meta.key})
                      </span>

                      <div className="my-2.5 flex flex-wrap items-center justify-center gap-1">
                        {Array.from({ length: Math.min(count, 8) }, (_, idx) => (
                          <PlaceBlockIcon key={idx} placeKey={meta.key} size={26} />
                        ))}
                      </div>

                      <div className="flex flex-col items-center gap-0.5">
                        <span
                          className="rounded-full px-3 py-0.5 font-mono text-sm font-extrabold text-white"
                          style={{ backgroundColor: meta.color }}
                        >
                          × {count}
                        </span>
                        <span className="font-mono text-xs font-bold text-slate-600">
                          = {fmtIndian(count * meta.value)}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-3 flex flex-wrap items-center justify-center gap-2 rounded-xl bg-teal-700 px-3 py-2 font-mono text-xs font-extrabold text-white sm:text-sm">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-teal-200" />
                  <span>
                    {activeFlexCols.map((g) => fmtIndian(g.count * g.meta.value)).join(' + ')} ={' '}
                    {fmtIndian(trayItem.total)}
                  </span>
                  <span className="rounded-full bg-amber-300 px-2 py-0.5 font-sans text-[10px] font-black uppercase text-slate-950">
                    Same Total!
                  </span>
                </div>
              </div>
            )}
          </div>
        )}
      </Scene>
    </LabShell>
  );
}
