import { useMemo, useState } from 'react';
import { Minus, Plus } from 'lucide-react';
import { LabShell, Pill, Scene, StepperControl } from '../../Chapter01/sims/MathUI';

const PLACE_NAMES = ['Lakh', 'T.Th', 'Th', 'H', 'T', 'O'];

function greedySmallest(targetSum, numDigits) {
  if (targetSum > 9 * numDigits || numDigits < 1 || targetSum < 0) return null;
  if (numDigits === 1) return [targetSum];
  let rem = targetSum;
  const digs = Array(numDigits).fill(0);
  for (let i = numDigits - 1; i >= 0; i -= 1) {
    const maxCap = Math.min(9, rem - (i > 0 && digs[0] === 0 ? 1 : 0));
    const fill = i === 0 ? rem : Math.max(0, maxCap);
    digs[i] = fill;
    rem -= fill;
  }
  return digs;
}

function greedyLargest(targetSum, numDigits) {
  let rem = targetSum;
  return Array.from({ length: numDigits }, () => {
    const d = Math.min(9, rem);
    rem -= d;
    return d;
  });
}

export function S03DigitSumExtremizerSim() {
  const [targetSum, setTargetSum] = useState(14);
  const [digits, setDigits] = useState([5, 4, 5]); // initial 545 -> sum 14

  const currentSum = digits.reduce((a, b) => a + b, 0);
  const numValue = digits.join('');

  const minDigitsCount = Math.max(1, Math.ceil(targetSum / 9));
  const largestLen = Math.max(digits.length, minDigitsCount);
  const overallMinDigits = useMemo(
    () => greedySmallest(targetSum, minDigitsCount),
    [targetSum, minDigitsCount]
  );
  const bestMaxDigits = useMemo(
    () => greedyLargest(targetSum, digits.length),
    [targetSum, digits.length]
  );

  function changeDigit(idx, delta) {
    setDigits((prev) => {
      const next = [...prev];
      const minAllowed = idx === 0 && prev.length > 1 ? 1 : 0;
      next[idx] = Math.max(minAllowed, Math.min(9, next[idx] + delta));
      return next;
    });
  }

  function changeLength(nextLen) {
    if (nextLen > digits.length) {
      setDigits((prev) => [...prev, 0]);
    } else if (nextLen < digits.length && nextLen >= 1) {
      setDigits((prev) => prev.slice(0, nextLen));
    }
  }

  function applySmallestOverall() {
    if (overallMinDigits) setDigits(overallMinDigits);
  }

  function applyLargestSameLen() {
    setDigits(greedyLargest(targetSum, largestLen));
  }

  const hitsTarget = currentSum === targetSum;
  const noteText = hitsTarget
    ? `Exact match! Digits sum to ${targetSum}. Notice appending trailing 0 increases magnitude ×10 without altering the digit sum — so no finite largest unrestricted number exists!`
    : `Current digit sum is ${currentSum} (target ${targetSum}). Adjust digit tiles or click Smallest / Largest to satisfy sum = ${targetSum}.`;

  const placeOffset = PLACE_NAMES.length - digits.length;

  return (
    <LabShell
      question="For a fixed digit sum like 14, how do we build the smallest and largest numbers?"
      note={noteText}
    >
      <div className="flex flex-wrap items-center justify-center gap-2">
        <StepperControl
          label="Target Sum"
          value={targetSum}
          min={5}
          max={25}
          onChange={setTargetSum}
        />
        <StepperControl
          label="Digits"
          value={digits.length}
          min={1}
          max={6}
          onChange={changeLength}
        />
        <Pill onClick={applySmallestOverall}>Smallest Overall</Pill>
        <Pill onClick={applyLargestSameLen}>Largest {largestLen}-Digit</Pill>
        {digits.length < 6 && (
          <Pill onClick={() => setDigits((p) => [...p, 0])}>Append 0 (×10)</Pill>
        )}
      </div>

      <Scene className="py-2">
        <div className="flex flex-col items-center gap-4">
          <div className="flex flex-wrap items-center justify-center gap-2">
            {digits.map((d, idx) => {
              const placeLabel = PLACE_NAMES[placeOffset + idx];
              const isLeading = idx === 0 && digits.length > 1;
              return (
                <div
                  key={idx}
                  className="flex flex-col items-center gap-1.5 rounded-xl bg-slate-50 px-3 py-2"
                >
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    {placeLabel}
                  </span>
                  <button
                    type="button"
                    aria-label={`Increase ${placeLabel}`}
                    disabled={d >= 9}
                    onClick={() => changeDigit(idx, 1)}
                    className="flex h-6 w-8 cursor-pointer items-center justify-center rounded-md bg-slate-200/70 text-slate-700 hover:bg-teal-100 disabled:opacity-35"
                  >
                    <Plus className="h-3.5 w-3.5" />
                  </button>
                  <span className="font-mono text-2xl font-extrabold text-teal-800">{d}</span>
                  <button
                    type="button"
                    aria-label={`Decrease ${placeLabel}`}
                    disabled={d <= (isLeading ? 1 : 0)}
                    onClick={() => changeDigit(idx, -1)}
                    className="flex h-6 w-8 cursor-pointer items-center justify-center rounded-md bg-slate-200/70 text-slate-700 hover:bg-amber-100 disabled:opacity-35"
                  >
                    <Minus className="h-3.5 w-3.5" />
                  </button>
                </div>
              );
            })}
          </div>

          <div className="grid w-full max-w-xl grid-cols-1 gap-2 border-t border-slate-100 pt-3 sm:grid-cols-2">
            <div
              className={`rounded-xl px-3.5 py-2 text-center ${
                hitsTarget
                  ? 'bg-emerald-50 text-emerald-950'
                  : 'bg-amber-50 text-amber-950'
              }`}
            >
              <div className="text-[10px] font-bold uppercase tracking-wider opacity-70">
                Digit Sum Check
              </div>
              <div className="mt-0.5 font-mono text-base font-extrabold">
                {digits.join(' + ')} = {currentSum}{' '}
                <span className="text-xs font-semibold">
                  ({hitsTarget ? `= ${targetSum} ✓` : `target ${targetSum}`})
                </span>
              </div>
            </div>

            <div className="px-3.5 py-2 text-center">
              <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                Current Value &amp; Extremes
              </div>
              <div className="mt-0.5 font-mono text-sm font-bold text-slate-800">
                {Number(numValue).toLocaleString('en-IN')} · {digits.length}-digit max:{' '}
                {targetSum <= 9 * digits.length
                  ? Number(bestMaxDigits.join('')).toLocaleString('en-IN')
                  : 'Need more digits'}
                {overallMinDigits &&
                  ` · Overall min: ${Number(overallMinDigits.join('')).toLocaleString('en-IN')}`}
              </div>
            </div>
          </div>
        </div>
      </Scene>
    </LabShell>
  );
}
