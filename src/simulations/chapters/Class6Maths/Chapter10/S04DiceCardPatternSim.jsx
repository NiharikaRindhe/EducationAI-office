import { Fragment, useMemo, useState } from 'react';
import { Dices, RotateCcw } from 'lucide-react';
import { LabShell, Pill, Scene } from '../Chapter01/sims/MathUI';
import {
  CARD_CHALLENGE_CARDS,
  SIGNED_DIE_FACES,
  buildSignedDiceMatrix,
  fmtParen,
  fmtSigned,
} from './ch10Configs';

const TOKEN_PATTERNS = [
  { id: 'ncert100', label: 'NCERT (3 pos, 2 neg)', unit: [1, 1, 1, -1, -1] },
  { id: 'alt4', label: 'Balanced (+1, −1, +1, −1)', unit: [1, -1, 1, -1] },
  { id: 'drop5', label: 'Falling (+1, −1, −1, −1, +1)', unit: [1, -1, -1, -1, 1] },
];

export default function S04DiceCardPatternSim() {
  const [mode, setMode] = useState('dice'); // 'dice' | 'cards' | 'tokens'

  // ── 6×6 Signed Dice State ──
  const { matrix, counts, impossible } = useMemo(() => buildSignedDiceMatrix(), []);
  const [roll, setRoll] = useState([0, 0]); // indices into SIGNED_DIE_FACES
  const [showMatrix, setShowMatrix] = useState(true);
  const [selectedSum, setSelectedSum] = useState(null);

  const rolledD1 = SIGNED_DIE_FACES[roll[0]];
  const rolledD2 = SIGNED_DIE_FACES[roll[1]];
  const rolledSum = rolledD1 + rolledD2;
  const maxFreq = Math.max(...Object.values(counts));

  function rollDice() {
    const i1 = Math.floor(Math.random() * 6);
    const i2 = Math.floor(Math.random() * 6);
    setRoll([i1, i2]);
    setSelectedSum(SIGNED_DIE_FACES[i1] + SIGNED_DIE_FACES[i2]);
  }

  // ── Near −30 Card Challenge State ──
  // Start at NCERT p. 266's sample: (+18) + (+1) − (+7) − (−2) = +14 (distance 44)
  const [expr, setExpr] = useState([
    { id: 'c3', value: 18, op: '+' },
    { id: 'c1', value: 1, op: '+' },
    { id: 'c2', value: 7, op: '-' },
    { id: 'c5', value: -2, op: '-' },
  ]);
  const usedIds = new Set(expr.map((item) => item.id));
  const exprValue = expr.reduce(
    (acc, item) => acc + (item.op === '+' ? item.value : -item.value),
    0,
  );
  const distFromTarget = Math.abs(exprValue - -30);

  function addCard(card, op) {
    if (usedIds.has(card.id)) return;
    setExpr((prev) => [...prev, { ...card, op }]);
  }

  function toggleExprOp(idx) {
    setExpr((prev) => prev.map((it, i) => (i === idx ? { ...it, op: it.op === '+' ? '-' : '+' } : it)));
  }

  function removeExprCard(idx) {
    setExpr((prev) => prev.filter((_, i) => i !== idx));
  }

  // ── 100-Token Pattern State ──
  const [patternId, setPatternId] = useState(TOKEN_PATTERNS[0].id);
  const [showGrouped, setShowGrouped] = useState(true);
  const activePattern = TOKEN_PATTERNS.find((p) => p.id === patternId) || TOKEN_PATTERNS[0];
  const unitLen = activePattern.unit.length;
  const unitNet = activePattern.unit.reduce((a, b) => a + b, 0);
  const fullCycles = Math.floor(100 / unitLen);
  const remainder = 100 % unitLen;
  const remainderSum = activePattern.unit.slice(0, remainder).reduce((a, b) => a + b, 0);
  const total100 = fullCycles * unitNet + remainderSum;

  return (
    <LabShell
      question={
        mode === 'dice'
          ? 'Two dice have faces {−1, +2, −3, +4, −5, +6}. Which sums from −10 to +12 are most frequent — and which are impossible?'
          : mode === 'cards'
            ? 'Combine cards {+1, +7, +18, −5, −2, −9} using + and − (no reuse) to land as close to −30 as possible!'
            : 'How do you find the net value of a 100-token repeating string without counting all 100 tokens?'
      }
      note={
        mode === 'dice'
          ? impossible.length > 0
            ? `Impossible sums between −10 and +12: ${impossible.map((n) => fmtSigned(n)).join(', ')}. Range spans −10 to +12 (36 ordered pairs).`
            : 'Every integer between −10 and +12 appears in the 36 ordered pairs — check the frequency bars!'
          : mode === 'cards'
            ? `Current value = ${fmtSigned(exprValue)} · Distance from −30 = ${distFromTarget}. ${distFromTarget === 0 ? 'Bullseye! Exact −30!' : 'Try subtracting large positives or adding negatives.'}`
            : `100 tokens ÷ ${unitLen} per cycle = ${fullCycles} cycles${remainder ? ` + ${remainder}` : ''}. Net = ${fullCycles} × (${fmtSigned(unitNet)})${remainder ? ` + (${fmtSigned(remainderSum)})` : ''} = ${fmtSigned(total100)}.`
      }
    >
      {/* Top Mode Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-1.5">
          <Pill active={mode === 'dice'} onClick={() => setMode('dice')}>
            6×6 Signed Dice
          </Pill>
          <Pill active={mode === 'cards'} onClick={() => setMode('cards')}>
            Near −30 Card Challenge
          </Pill>
          <Pill active={mode === 'tokens'} onClick={() => setMode('tokens')}>
            100-Token Pattern
          </Pill>
        </div>

        {mode === 'dice' && (
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={rollDice}
              className="inline-flex cursor-pointer items-center gap-1 rounded-full bg-teal-700 px-3 py-1.5 text-xs font-semibold text-white hover:bg-teal-800"
            >
              <Dices className="h-3.5 w-3.5" /> Roll Dice
            </button>
            <Pill active={showMatrix} onClick={() => setShowMatrix((v) => !v)}>
              {showMatrix ? 'Hide 6×6 Matrix' : 'Reveal 6×6 Matrix'}
            </Pill>
          </div>
        )}

        {mode === 'cards' && (
          <button
            type="button"
            onClick={() => setExpr([])}
            className="inline-flex cursor-pointer items-center gap-1 rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700 hover:bg-slate-200/80"
          >
            <RotateCcw className="h-3.5 w-3.5" /> Clear Expression
          </button>
        )}

        {mode === 'tokens' && (
          <Pill active={showGrouped} onClick={() => setShowGrouped((v) => !v)}>
            {showGrouped ? 'Grouped View' : 'Unfold Preview'}
          </Pill>
        )}
      </div>

      <Scene>
        {mode === 'dice' && (
          <div className="flex flex-col gap-3">
            {/* Rolled Pair Banner */}
            <div className="flex flex-wrap items-center justify-center gap-3 border-b border-slate-100 pb-3 text-xs font-bold">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border-2 border-teal-700 bg-white font-mono text-sm font-extrabold text-teal-900">
                {fmtSigned(rolledD1)}
              </span>
              <span className="text-slate-500">+</span>
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border-2 border-sky-700 bg-white font-mono text-sm font-extrabold text-sky-900">
                {fmtSigned(rolledD2)}
              </span>
              <span className="text-slate-500">=</span>
              <span className="rounded-lg bg-teal-700 px-3 py-1.5 font-mono text-sm font-extrabold text-white">
                {fmtSigned(rolledSum)}
              </span>
              <span className="text-[11px] font-medium text-slate-500">
                (Click any bar or matrix cell to inspect all matching pairs)
              </span>
            </div>

            <div className="grid grid-cols-1 gap-3 lg:grid-cols-2">
              {/* 6×6 Sample Space Matrix */}
              {showMatrix && (
                <div className="overflow-x-auto">
                  <div className="inline-grid grid-cols-7 gap-1">
                    <div className="flex h-8 w-9 items-center justify-center rounded bg-slate-100 text-[10px] font-bold text-slate-500">
                      +
                    </div>
                    {SIGNED_DIE_FACES.map((f) => (
                      <div key={`ch-${f}`} className="flex h-8 w-9 items-center justify-center rounded bg-sky-50 font-mono text-xs font-bold text-sky-900">
                        {fmtSigned(f)}
                      </div>
                    ))}
                    {matrix.map((row, r) => (
                      <Fragment key={r}>
                        <div className="flex h-8 w-9 items-center justify-center rounded bg-teal-50 font-mono text-xs font-bold text-teal-900">
                          {fmtSigned(SIGNED_DIE_FACES[r])}
                        </div>
                        {row.map((cell, c) => {
                          const isRolled = r === roll[0] && c === roll[1];
                          const isMatch = selectedSum !== null && cell.sum === selectedSum;
                          return (
                            <button
                              key={`m-${r}-${c}`}
                              type="button"
                              onClick={() => { setRoll([r, c]); setSelectedSum(cell.sum); }}
                              className={`flex h-8 w-9 cursor-pointer items-center justify-center rounded font-mono text-[11px] font-bold transition ${
                                isRolled
                                  ? 'bg-teal-700 text-white ring-2 ring-teal-300'
                                  : isMatch
                                    ? 'bg-amber-200 text-amber-950'
                                    : cell.sum > 0
                                      ? 'bg-emerald-50 text-emerald-900 hover:bg-emerald-100'
                                      : cell.sum < 0
                                        ? 'bg-rose-50 text-rose-900 hover:bg-rose-100'
                                        : 'bg-slate-100 text-slate-800 hover:bg-slate-200'
                              }`}
                            >
                              {fmtSigned(cell.sum, { showPlus: cell.sum > 0 })}
                            </button>
                          );
                        })}
                      </Fragment>
                    ))}
                  </div>
                </div>
              )}

              {/* Frequency Histogram (-10 to +12) */}
              <div className={showMatrix ? '' : 'lg:col-span-2'}>
                <div className="mb-1 flex items-center justify-between text-[11px] font-bold text-slate-600">
                  <span>Outcome Frequency (36 Pairs)</span>
                  <span>
                    {selectedSum !== null
                      ? `Sum ${fmtSigned(selectedSum)}: ${counts[selectedSum]}/36 ways`
                      : 'Click bar to highlight'}
                  </span>
                </div>
                <div className="overflow-x-auto py-1">
                  <div className="flex h-44 min-w-[440px] items-stretch gap-[3px] px-2 pb-2 pt-3">
                    {Array.from({ length: 23 }, (_, i) => -10 + i).map((s) => {
                      const cnt = counts[s];
                      const hPct = maxFreq > 0 ? (cnt / maxFreq) * 100 : 0;
                      const active = selectedSum === s;
                      return (
                        <button
                          key={s}
                          type="button"
                          onClick={() => setSelectedSum(active ? null : s)}
                          title={`Sum ${fmtSigned(s)}: ${cnt}/36`}
                          className="flex h-full flex-1 cursor-pointer flex-col items-center gap-0.5"
                        >
                          <span className="h-3 font-mono text-[8px] font-bold text-slate-500">
                            {cnt > 0 ? cnt : ''}
                          </span>
                          <div className="flex w-full flex-1 items-end">
                            <div
                              className={`w-full rounded-t transition-all ${
                                cnt === 0
                                  ? 'h-1 bg-slate-300'
                                  : active
                                    ? 'bg-amber-500'
                                    : s >= 0
                                      ? 'bg-emerald-500'
                                      : 'bg-rose-500'
                              }`}
                              style={cnt > 0 ? { height: `${Math.max(12, hPct)}%` } : undefined}
                            />
                          </div>
                          <span className={`font-mono text-[8px] ${active ? 'font-extrabold text-slate-900' : 'text-slate-500'}`}>
                            {s}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {mode === 'cards' && (
          <div className="flex flex-col gap-3">
            {/* Expression Builder Strip */}
            <div className="flex min-h-[56px] flex-wrap items-center justify-center gap-1.5 border-b border-slate-100 pb-3">
              {expr.length === 0 ? (
                <span className="text-xs italic text-slate-400">
                  Click any card below with + or − to build an expression near −30
                </span>
              ) : (
                expr.map((item, i) => (
                  <div key={item.id} className="inline-flex items-center gap-1">
                    {(i > 0 || item.op === '-') && (
                      <button
                        type="button"
                        onClick={() => toggleExprOp(i)}
                        title="Click to flip + / −"
                        className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-lg bg-slate-800 font-mono text-sm font-extrabold text-white hover:bg-teal-700"
                      >
                        {item.op === '+' ? '+' : '−'}
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => removeExprCard(i)}
                      title="Click to remove card"
                      className={`cursor-pointer rounded-xl border-2 px-2.5 py-1 font-mono text-sm font-extrabold transition hover:opacity-80 ${
                        item.value >= 0
                          ? 'border-emerald-600 bg-emerald-50 text-emerald-900'
                          : 'border-rose-600 bg-rose-50 text-rose-900'
                      }`}
                    >
                      {fmtParen(item.value)}
                    </button>
                  </div>
                ))
              )}
              <span className="ml-2 rounded-lg bg-teal-700 px-3 py-1.5 font-mono text-sm font-extrabold text-white">
                = {fmtSigned(exprValue)}
              </span>
            </div>

            {/* Available Cards Deck */}
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6">
              {CARD_CHALLENGE_CARDS.map((card) => {
                const used = usedIds.has(card.id);
                return (
                  <div
                    key={card.id}
                    className={`flex flex-col items-center gap-1.5 rounded-xl border-2 p-2.5 ${
                      used
                        ? 'border-slate-200 bg-slate-100 opacity-45'
                        : card.value >= 0
                          ? 'border-emerald-300 bg-white'
                          : 'border-rose-300 bg-white'
                    }`}
                  >
                    <span className="font-mono text-base font-extrabold text-slate-900">
                      {fmtParen(card.value)}
                    </span>
                    <div className="flex w-full gap-1">
                      <button
                        type="button"
                        disabled={used}
                        onClick={() => addCard(card, '+')}
                        className="flex-1 cursor-pointer rounded-lg bg-emerald-600 py-1 text-xs font-bold text-white hover:bg-emerald-700 disabled:cursor-not-allowed"
                      >
                        +
                      </button>
                      <button
                        type="button"
                        disabled={used}
                        onClick={() => addCard(card, '-')}
                        className="flex-1 cursor-pointer rounded-lg bg-rose-600 py-1 text-xs font-bold text-white hover:bg-rose-700 disabled:cursor-not-allowed"
                      >
                        −
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Target Distance Gauge */}
            <div className="text-center text-xs font-semibold text-slate-600">
              Target: <span className="font-mono font-bold text-slate-900">−30</span> · Current:{' '}
              <span className="font-mono font-bold text-teal-800">{fmtSigned(exprValue)}</span> · |Value − (−30)| ={' '}
              <span className={`font-mono font-bold ${distFromTarget === 0 ? 'text-emerald-700' : 'text-amber-700'}`}>
                {distFromTarget}
              </span>
            </div>
          </div>
        )}

        {mode === 'tokens' && (
          <div className="flex flex-col gap-3">
            <div className="flex flex-wrap items-center justify-center gap-1.5">
              {TOKEN_PATTERNS.map((p) => (
                <Pill key={p.id} active={patternId === p.id} onClick={() => setPatternId(p.id)}>
                  {p.label}
                </Pill>
              ))}
            </div>

            {/* Repeating Unit Box */}
            <div className="flex flex-wrap items-center justify-center gap-6 border-b border-slate-100 pb-3.5">
              <div className="flex flex-col items-center gap-1.5">
                <span className="text-[10px] font-bold uppercase tracking-wide text-slate-500">
                  One Repeating Block ({unitLen} tokens)
                </span>
                <div className="flex items-center gap-1.5 rounded-full bg-teal-50/80 px-3 py-2">
                  {activePattern.unit.map((t, i) => (
                    <span
                      key={i}
                      className={`inline-flex h-8 w-8 items-center justify-center rounded-full font-mono text-xs font-extrabold text-white ${
                        t > 0 ? 'bg-emerald-500' : 'bg-rose-500'
                      }`}
                    >
                      {t > 0 ? '+1' : '−1'}
                    </span>
                  ))}
                </div>
                <span className="font-mono text-xs font-bold text-teal-800">
                  Block Net = {fmtSigned(unitNet)}
                </span>
              </div>

              <div className="flex flex-col items-center justify-center px-2 py-1 text-center">
                <span className="text-[10px] font-bold uppercase text-slate-400">100-Token Total</span>
                <span className="font-mono text-lg font-extrabold text-teal-800">
                  {fullCycles} × ({fmtSigned(unitNet)})
                  {remainder > 0 ? ` + (${fmtSigned(remainderSum)})` : ''} = {fmtSigned(total100)}
                </span>
                <span className="text-[11px] text-slate-500">
                  {fullCycles} identical blocks × {unitLen} tokens = {fullCycles * unitLen} tokens
                  {remainder > 0 ? ` + ${remainder} left over` : ''}
                </span>
              </div>
            </div>

            {/* Repeated blocks / unfolded tokens preview */}
            <div className="flex flex-wrap items-center justify-center gap-1.5">
              {showGrouped
                ? Array.from({ length: fullCycles }, (_, idx) => (
                    <span
                      key={idx}
                      className="rounded-full bg-teal-50 px-2 py-0.5 font-mono text-[10px] font-bold text-teal-900"
                    >
                      G{idx + 1}: {fmtSigned(unitNet)}
                    </span>
                  ))
                : Array.from({ length: Math.min(40, unitLen * 6) }, (_, idx) => {
                    const t = activePattern.unit[idx % unitLen];
                    return (
                      <span
                        key={idx}
                        className={`inline-flex h-5 w-5 items-center justify-center rounded-full font-mono text-[9px] font-bold text-white ${
                          t > 0 ? 'bg-emerald-500' : 'bg-rose-500'
                        }`}
                      >
                        {t > 0 ? '+' : '−'}
                      </span>
                    );
                  })}
              {showGrouped ? (
                <span className="w-full pt-0.5 text-center text-[11px] font-semibold text-slate-500">
                  {fullCycles} cycles × {unitLen} tokens = {fullCycles * unitLen} tokens
                  {remainder > 0 ? ` (+ ${remainder} remaining)` : ''}
                </span>
              ) : (
                <span className="text-xs font-bold text-slate-400">… up to 100 tokens</span>
              )}
            </div>
          </div>
        )}
      </Scene>
    </LabShell>
  );
}
