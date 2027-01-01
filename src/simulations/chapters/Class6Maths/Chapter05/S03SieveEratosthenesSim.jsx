import { useMemo, useState } from 'react';
import { LabShell, Pill, Scene } from '../Chapter01/sims/MathUI';
import { isPrime } from './ch05Configs';

const SIEVE_PRIMES = [2, 3, 5, 7];

export default function S03SieveEratosthenesSim() {
  const [oneExcluded, setOneExcluded] = useState(false);
  const [appliedPrimes, setAppliedPrimes] = useState([]);
  const [checkedEleven, setCheckedEleven] = useState(false);

  const cellStates = useMemo(() => {
    const map = {};
    for (let n = 1; n <= 100; n += 1) {
      if (n === 1) {
        map[n] = oneExcluded ? 'unit-excluded' : 'unvisited';
        continue;
      }
      if (appliedPrimes.includes(n)) {
        map[n] = 'prime-seed';
        continue;
      }
      const struckBy = appliedPrimes.find((p) => n > p && n % p === 0);
      map[n] = struckBy ? `struck-${struckBy}` : 'unvisited';
    }
    return map;
  }, [oneExcluded, appliedPrimes]);

  const fullySieved = oneExcluded && SIEVE_PRIMES.every((p) => appliedPrimes.includes(p));

  const togglePrime = (p) => {
    setOneExcluded(true);
    setCheckedEleven(false);
    setAppliedPrimes((prev) =>
      prev.includes(p) ? prev.filter((x) => x !== p) : [...prev, p].sort((a, b) => a - b)
    );
  };

  const handleToggleOne = () => {
    setOneExcluded((v) => {
      if (v) setCheckedEleven(false);
      return !v;
    });
  };

  const handleRevealAll = () => {
    setOneExcluded(true);
    setAppliedPrimes([...SIEVE_PRIMES]);
    setCheckedEleven(true);
  };

  return (
    <LabShell
      question="Why does crossing multiples of 2, 3, 5, and 7 (never the prime itself) reveal all 25 primes ≤ 100?"
      note={
        checkedEleven && fullySieved
          ? '11² = 121 > 100 — every multiple of 11 below 100 already has a prime factor ≤ 7. All 25 remaining numbers are primes (amber-ringed cells mark the 8 twin-prime pairs)!'
          : fullySieved
            ? 'All 25 primes up to 100 isolated (amber rings mark the 8 twin-prime pairs)! Tap Check 11 to verify why sieving stops at 7.'
            : 'Cross 1 (neither prime nor composite), then cross multiples of 2, 3, 5, and 7.'
      }
    >
      {/* Single Clean Control Row */}
      <div className="flex flex-wrap items-center justify-center gap-1.5">
        <Pill active={oneExcluded} onClick={handleToggleOne}>
          Cross 1
        </Pill>
        {SIEVE_PRIMES.map((p) => {
          const prevAllApplied = SIEVE_PRIMES.filter((q) => q < p).every((q) =>
            appliedPrimes.includes(q)
          );
          return (
            <Pill key={p} active={appliedPrimes.includes(p)} onClick={() => togglePrime(p)}>
              {prevAllApplied ? `×${p} (from ${p * p})` : `×${p}`}
            </Pill>
          );
        })}
        <Pill
          active={checkedEleven && fullySieved}
          disabled={!fullySieved}
          onClick={() => setCheckedEleven((v) => !v)}
        >
          Check 11
        </Pill>
        <Pill active={false} onClick={handleRevealAll}>
          Reveal 25
        </Pill>
      </div>

      {/* Pure 10×10 Sieve Grid */}
      <Scene>
        <div className="grid grid-cols-10 gap-1">
          {Array.from({ length: 100 }, (_, i) => {
            const n = i + 1;
            const state = cellStates[n];
            const isSeed = state === 'prime-seed';
            const isStruck = state.startsWith('struck-') || state === 'unit-excluded';
            const isTwin =
              fullySieved &&
              isPrime(n) &&
              ((n - 2 >= 2 && isPrime(n - 2)) || (n + 2 <= 100 && isPrime(n + 2)));

            let cellClass = 'bg-slate-100/70 text-slate-800';
            if (n === 1 && oneExcluded) {
              cellClass = 'bg-slate-100/50 text-slate-400 line-through';
            } else if (isSeed || (fullySieved && isPrime(n))) {
              cellClass = isTwin
                ? 'bg-emerald-500 font-bold text-white ring-2 ring-amber-300 ring-inset'
                : 'bg-emerald-500 font-bold text-white';
            } else if (isStruck) {
              cellClass = 'bg-slate-100/40 text-slate-400 line-through';
            }

            return (
              <div
                key={n}
                title={isTwin ? `${n} (twin prime)` : undefined}
                className={`flex h-7 items-center justify-center rounded font-mono text-[11px] transition sm:h-8 sm:text-xs ${cellClass}`}
              >
                {n}
              </div>
            );
          })}
        </div>
      </Scene>
    </LabShell>
  );
}
