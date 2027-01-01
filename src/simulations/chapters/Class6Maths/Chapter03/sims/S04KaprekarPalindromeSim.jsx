import { useMemo, useState } from 'react';
import { LabShell, Pill, Scene } from '../../Chapter01/sims/MathUI';

const MODES = [
  { id: 'kap4', label: '4-Digit Kaprekar (6174)', target: '6174', presets: ['6382', '5683', '2024', '1001'] },
  { id: 'kap3', label: '3-Digit Kaprekar (495)', target: '495', presets: ['321', '752', '108', '409'] },
  { id: 'pal', label: 'Reverse & Add Palindromes', target: null, presets: ['56', '47', '89', '196'] },
];

function isPalindromeStr(s) {
  return s === s.split('').reverse().join('');
}

function stepKaprekar(strVal, width) {
  const padded = String(strVal).padStart(width, '0');
  const digs = padded.split('');
  const desc = [...digs].sort((a, b) => b.localeCompare(a)).join('');
  const asc = [...digs].sort((a, b) => a.localeCompare(b)).join('');
  const diff = String(Number(desc) - Number(asc)).padStart(width, '0');
  return { input: padded, desc, asc, result: diff };
}

function buildTrace(mode, seedStr) {
  if (mode === 'pal') {
    const normalized = String(seedStr).replace(/^0+/, '');
    if (!normalized) return [];
    let curr = BigInt(normalized);
    if (curr < 1n) return [];
    const steps = [];
    for (let i = 0; i < 30; i += 1) {
      const s = curr.toString();
      if (isPalindromeStr(s)) break;
      const revStr = s.split('').reverse().join('');
      const sum = curr + BigInt(revStr);
      steps.push({ input: s, second: revStr, result: sum.toString(), op: '+' });
      curr = sum;
      if (isPalindromeStr(curr.toString())) break;
    }
    return steps;
  }

  const width = mode === 'kap4' ? 4 : 3;
  const fixed = mode === 'kap4' ? '6174' : '495';
  let curr = seedStr.padStart(width, '0');
  const uniqueDigits = new Set(curr.split('')).size;
  if (uniqueDigits < 2) return [{ error: `Repdigit ${curr} subtracts immediately to ${'0'.repeat(width)}. Choose at least 2 distinct digits!` }];

  const steps = [];
  for (let i = 0; i < 10; i += 1) {
    const st = stepKaprekar(curr, width);
    steps.push({ input: st.input, desc: st.desc, asc: st.asc, result: st.result, op: '−' });
    if (st.result === fixed || st.result === curr) break;
    curr = st.result;
  }
  return steps;
}

export function S04KaprekarPalindromeSim() {
  const [mode, setMode] = useState('kap4');
  const [seed, setSeed] = useState('6382');
  const [draft, setDraft] = useState('6382');
  const [visibleCount, setVisibleCount] = useState(1);

  const meta = MODES.find((m) => m.id === mode);
  const effectiveSeed = mode === 'pal' ? seed.replace(/^0+/, '') || '0' : seed;
  const fullTrace = useMemo(() => buildTrace(mode, effectiveSeed), [mode, effectiveSeed]);
  const hasError = Boolean(fullTrace[0]?.error);
  const shownSteps = hasError ? [] : fullTrace.slice(0, visibleCount);
  const finished = !hasError && visibleCount >= fullTrace.length;

  function selectMode(nextMode) {
    const nextMeta = MODES.find((m) => m.id === nextMode);
    setMode(nextMode);
    setSeed(nextMeta.presets[0]);
    setDraft(nextMeta.presets[0]);
    setVisibleCount(1);
  }

  function choosePreset(p) {
    setSeed(p);
    setDraft(p);
    setVisibleCount(1);
  }

  function handleCustomInput(raw) {
    const width = mode === 'kap3' ? 3 : 4;
    const clean = raw.replace(/\D/g, '').slice(0, width);
    setDraft(clean);
    if (!clean) return;
    if (mode === 'pal') {
      const normalized = clean.replace(/^0+/, '');
      if (!normalized) return;
      setSeed(normalized);
    } else {
      setSeed(clean);
    }
    setVisibleCount(1);
  }

  const lastResult = shownSteps[shownSteps.length - 1]?.result;
  const palStartIsPal = mode === 'pal' && isPalindromeStr(effectiveSeed);
  const palReached = mode === 'pal' && Boolean(lastResult) && isPalindromeStr(lastResult);

  const noteText = hasError
    ? fullTrace[0].error
    : mode === 'pal'
      ? palStartIsPal
        ? `${effectiveSeed} is already a palindrome (0 steps needed)! Try a non-palindromic seed like 56, 89, or 196.`
        : palReached
          ? `Palindrome ${lastResult} reached in ${shownSteps.length} step${shownSteps.length === 1 ? '' : 's'}! Two-digit seeds always reach a palindrome, whereas 196 remains unproved.`
          : finished
            ? `30-step cap reached for ${effectiveSeed} without finding a palindrome (latest: ${lastResult}). Seeds like 196 remain unproved!`
            : `Step ${visibleCount} of ${fullTrace.length}: reverse digits and add repeatedly until reaching a palindrome (capped at 30 steps).`
      : finished
        ? `Seed ${effectiveSeed} reaches fixed-point constant ${meta.target} in ${fullTrace.length} round${fullTrace.length === 1 ? '' : 's'} (where digits rearrange back to ${meta.target}!).`
        : `Round ${visibleCount} of ${fullTrace.length}: sort digits descending − ascending, keeping leading zeros.`;

  return (
    <LabShell
      question="Why do descending–ascending digit steps lock onto 6174 or 495, and how do reverse-and-add chains reach palindromes?"
      note={noteText}
    >
      <div className="flex flex-wrap items-center justify-center gap-2">
        {MODES.map((m) => (
          <Pill key={m.id} active={mode === m.id} onClick={() => selectMode(m.id)}>
            {m.label}
          </Pill>
        ))}
      </div>

      <div className="flex flex-wrap items-center justify-center gap-1.5">
        {meta.presets.map((p) => (
          <Pill key={p} active={seed === p} onClick={() => choosePreset(p)}>
            Seed {p}
          </Pill>
        ))}
        <label className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">
          <span>Custom:</span>
          <input
            type="text"
            inputMode="numeric"
            value={draft}
            placeholder={effectiveSeed}
            onChange={(e) => handleCustomInput(e.target.value)}
            onBlur={() => {
              if (!draft || (mode === 'pal' && !draft.replace(/^0+/, ''))) {
                setDraft(effectiveSeed);
              }
            }}
            className="w-12 bg-transparent font-mono text-xs font-bold text-teal-800 outline-none"
          />
        </label>
        {!hasError && (
          <>
            <Pill
              active={false}
              disabled={finished}
              onClick={() => setVisibleCount((c) => Math.min(fullTrace.length, c + 1))}
            >
              Next Round
            </Pill>
            <Pill
              active={false}
              disabled={finished}
              onClick={() => setVisibleCount(fullTrace.length)}
            >
              Run All
            </Pill>
          </>
        )}
      </div>

      <Scene className="py-2">
        {hasError ? (
          <div className="py-6 text-center text-sm font-semibold text-amber-800">
            {fullTrace[0].error}
          </div>
        ) : palStartIsPal ? (
          <div className="py-6 text-center font-mono text-base font-bold text-emerald-700">
            {effectiveSeed} is already a palindrome! Try a non-palindromic start like 56, 89, or 196.
          </div>
        ) : (
          <div className="mx-auto flex max-h-72 w-full max-w-xl flex-col items-center divide-y divide-slate-100 overflow-y-auto pr-1">
            {shownSteps.map((st, idx) => {
              const isFinalTarget =
                mode === 'pal'
                  ? isPalindromeStr(st.result)
                  : st.result === meta.target;
              const isLong = st.result.length > 10;
              return (
                <div
                  key={idx}
                  className={`flex w-full flex-wrap items-center justify-between gap-2 rounded-lg font-mono ${
                    isLong ? 'px-2.5 py-1.5 text-[11px] break-all' : 'px-3.5 py-2 text-xs sm:text-sm'
                  } ${
                    isFinalTarget
                      ? 'bg-emerald-50 font-bold text-emerald-950'
                      : 'text-slate-800'
                  }`}
                >
                  <span className="shrink-0 text-[11px] font-bold uppercase text-slate-400">
                    Step {idx + 1}
                  </span>
                  {mode === 'pal' ? (
                    <span className={isLong ? 'break-all' : ''}>
                      {st.input} + {st.second} = <strong className="text-teal-800">{st.result}</strong>
                    </span>
                  ) : (
                    <span>
                      [{st.input}] → {st.desc} − {st.asc} ={' '}
                      <strong className={isFinalTarget ? 'text-emerald-700' : 'text-teal-800'}>
                        {st.result}
                      </strong>
                    </span>
                  )}
                  <span className="shrink-0 text-[11px] font-bold">
                    {isFinalTarget ? (mode === 'pal' ? '✓ Palindrome!' : `★ Fixed Point ${meta.target}`) : 'Feed forward →'}
                  </span>
                </div>
              );
            })}
            {mode === 'pal' && finished && !palReached && (
              <div className="mt-1 w-full rounded-lg bg-amber-50 px-3 py-2 text-center text-xs font-semibold text-amber-900">
                30-step limit reached — no palindrome found yet for {effectiveSeed}.
              </div>
            )}
          </div>
        )}
      </Scene>
    </LabShell>
  );
}
