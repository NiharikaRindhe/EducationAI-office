import { useMemo, useState } from 'react';
import { LabShell, Pill, Scene } from '../Chapter01/sims/MathUI';

const DIVISORS = [2, 5, 10, 4, 8];
const PRESETS = [120, 220, 1736, 8552];

export default function S06PlaceValueDivisibilitySim() {
  const [inputText, setInputText] = useState('120');
  const [divisor, setDivisor] = useState(8);

  const value = inputText === '' ? 0 : parseInt(inputText, 10);
  const tailDigits = divisor === 4 ? 2 : divisor === 8 ? 3 : 1;
  const powTen = 10 ** tailDigits;

  const breakdown = useMemo(() => {
    const thousands = Math.floor(value / 1000);
    const hundreds = Math.floor((value % 1000) / 100);
    const tens = Math.floor((value % 100) / 10);
    const ones = value % 10;

    const guaranteedPrefix = Math.floor(value / powTen) * powTen;
    const tailValue = value % powTen;
    const quotient = Math.floor(value / divisor);
    const remainder = value % divisor;

    return {
      thousands,
      hundreds,
      tens,
      ones,
      guaranteedPrefix,
      tailValue,
      tailStr: String(tailValue).padStart(tailDigits, '0'),
      quotient,
      remainder,
      divisible: remainder === 0,
    };
  }, [value, powTen, divisor, tailDigits]);

  const handleNumberInput = (raw) => {
    const digits = raw.replace(/[^0-9]/g, '');
    if (digits === '') {
      setInputText('');
      return;
    }
    setInputText(String(Math.min(9999, parseInt(digits, 10))));
  };

  return (
    <LabShell
      question="Why does checking ÷2, 5, 10 need 1 trailing digit, ÷4 need 2 digits, and ÷8 need 3 digits?"
      note={`${value} = ${breakdown.quotient} × ${divisor} + ${breakdown.remainder} → ${
        breakdown.divisible ? `Divisible by ${divisor}!` : `Remainder ${breakdown.remainder}.`
      } Prefix drops out cleanly because ${powTen} ÷ ${divisor} (R0).`}
    >
      {/* Single Clean Control Row */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-1.5">
          <input
            aria-label="Test integer N"
            type="text"
            inputMode="numeric"
            value={inputText}
            onChange={(e) => handleNumberInput(e.target.value)}
            className="w-20 rounded-full border border-slate-300 bg-white px-3 py-1 font-mono text-xs font-bold text-slate-900"
          />
          {PRESETS.map((p) => (
            <Pill key={p} active={inputText !== '' && value === p} onClick={() => setInputText(String(p))}>
              {p}
            </Pill>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {DIVISORS.map((d) => (
            <Pill key={d} active={divisor === d} onClick={() => setDivisor(d)}>
              ÷{d}
            </Pill>
          ))}
        </div>
      </div>

      {/* Prefix vs Tail Block Split */}
      <Scene>
        <div className="grid gap-3 md:grid-cols-2">
          <div className="rounded-xl bg-emerald-50/70 px-3.5 py-2.5">
            <div className="mb-1 flex items-center justify-between text-xs font-bold text-emerald-800">
              <span>Divisible Prefix (×{powTen})</span>
              <span className="font-mono">{powTen} ÷ {divisor} (R0)</span>
            </div>
            <div className="font-mono text-2xl font-bold text-emerald-900">{breakdown.guaranteedPrefix}</div>
          </div>

          <div
            className={`rounded-xl px-3.5 py-2.5 ${
              breakdown.divisible ? 'bg-teal-50/70' : 'bg-rose-50/70'
            }`}
          >
            <div
              className={`mb-1 flex items-center justify-between text-xs font-bold ${
                breakdown.divisible ? 'text-teal-800' : 'text-rose-800'
              }`}
            >
              <span>Last {tailDigits} Digit{tailDigits > 1 ? 's' : ''} (Tail)</span>
              <span className="font-mono">R{breakdown.remainder}</span>
            </div>
            <div
              className={`font-mono text-2xl font-bold ${
                breakdown.divisible ? 'text-teal-900' : 'text-rose-900'
              }`}
            >
              {breakdown.tailStr}
            </div>
          </div>
        </div>

        <div className="mt-3 grid grid-cols-4 gap-2 border-t border-slate-100 pt-3 text-center text-xs">
          {[
            { unit: 1000, count: breakdown.thousands, label: '1000s' },
            { unit: 100, count: breakdown.hundreds, label: '100s' },
            { unit: 10, count: breakdown.tens, label: '10s' },
            { unit: 1, count: breakdown.ones, label: '1s' },
          ].map((blk) => {
            const unitDivisible = blk.unit % divisor === 0;
            const tintAmber = !unitDivisible && !breakdown.divisible;
            return (
              <div
                key={blk.unit}
                className={`rounded-lg py-2 ${
                  unitDivisible
                    ? 'bg-emerald-50/50'
                    : tintAmber
                      ? 'bg-amber-50/60'
                      : 'bg-slate-50/70'
                }`}
              >
                <div className="text-[11px] font-semibold text-slate-500">{blk.label}</div>
                <div className="my-0.5 font-mono text-base font-bold text-slate-900">
                  {blk.count} × {blk.unit}
                </div>
                <div
                  className={`font-mono text-[10px] font-bold ${
                    unitDivisible
                      ? 'text-emerald-700'
                      : tintAmber
                        ? 'text-amber-800'
                        : 'text-slate-600'
                  }`}
                >
                  {blk.unit === 1
                    ? 'Tail'
                    : `${blk.unit} ÷ ${divisor} (R${blk.unit % divisor})`}
                </div>
              </div>
            );
          })}
        </div>
      </Scene>
    </LabShell>
  );
}
