import { useState } from 'react';
import { LabShell, Pill, Scene } from '../Chapter01/sims/MathUI';
import { CH07_S05_PRESETS, addFrac, cmpFrac, lcm, subFrac } from './ch07Configs';

export default function S05FractionAddSubSim() {
  const [op, setOp] = useState('+'); // '+' | '-'
  const [fracA, setFracA] = useState({ n: 1, d: 2 });
  const [fracB, setFracB] = useState({ n: 1, d: 3 });
  const [aligned, setAligned] = useState(true);

  const safeA = op === '-' && cmpFrac(fracA, fracB) < 0 ? fracB : fracA;
  const safeB = op === '-' && cmpFrac(fracA, fracB) < 0 ? fracA : fracB;

  const commonD = lcm(safeA.d, safeB.d);
  const sameDen = safeA.d === safeB.d;
  const isConverted = aligned || sameDen;

  const sA = safeA.n * (commonD / safeA.d);
  const sB = safeB.n * (commonD / safeB.d);

  const resultReduced = op === '+' ? addFrac(safeA, safeB) : subFrac(safeA, safeB);
  const rawResultNum = op === '+' ? sA + sB : sA - sB;

  const wholePart = Math.floor(resultReduced.n / resultReduced.d);
  const remPart = resultReduced.n % resultReduced.d;
  const mixedText =
    wholePart > 0
      ? remPart === 0
        ? `${wholePart}`
        : `${wholePart} ${remPart}/${resultReduced.d}`
      : `${resultReduced.n}/${resultReduced.d}`;

  const barScaleWholes = rawResultNum > commonD ? 2 : 1;

  return (
    <LabShell
      question="Why must unlike fractions be partitioned onto a common unit grid before adding or subtracting?"
      note={
        !isConverted
          ? op === '+'
            ? `Cannot add /${safeA.d} and /${safeB.d} directly (adding denominators (${safeA.n}+${safeB.n})/(${safeA.d}+${safeB.d}) = ${safeA.n + safeB.n}/${safeA.d + safeB.d} is wrong!). Convert both to 1/${commonD} units first.`
            : `Cannot subtract /${safeB.d} from /${safeA.d} directly (subtracting denominators (${safeA.n}−${safeB.n})/(${safeA.d}−${safeB.d}) is wrong!). Convert both to 1/${commonD} units first.`
          : `${sA}/${commonD} ${op} ${sB}/${commonD} = ${rawResultNum}/${commonD}${
              resultReduced.d !== commonD || wholePart > 0 ? ` = ${mixedText}` : ''
            }.`
      }
    >
      {/* Single Clean Control Row */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-1.5">
          <Pill active={op === '+'} onClick={() => setOp('+')}>
            Add (+)
          </Pill>
          <Pill active={op === '-'} onClick={() => setOp('-')}>
            Subtract (−)
          </Pill>
          {CH07_S05_PRESETS.map((p) => (
            <Pill
              key={p.label}
              active={
                op === p.op &&
                safeA.n === p.a.n &&
                safeA.d === p.a.d &&
                safeB.n === p.b.n &&
                safeB.d === p.b.d
              }
              onClick={() => {
                setOp(p.op);
                setFracA(p.a);
                setFracB(p.b);
              }}
            >
              {p.label}
            </Pill>
          ))}
        </div>

        <Pill active={isConverted} onClick={() => setAligned((v) => !v)}>
          {isConverted ? `Common Units (/${commonD})` : `Convert to /${commonD}`}
        </Pill>
      </div>

      <Scene className="space-y-4">
        {/* Operand Strips */}
        {[
          { tag: `${safeA.n}/${safeA.d}`, frac: safeA, scaled: sA, color: '#0d9488' },
          {
            tag: `${op === '-' ? '− ' : '+ '}${safeB.n}/${safeB.d}`,
            frac: safeB,
            scaled: sB,
            color: op === '-' ? '#e11d48' : '#d97706',
          },
        ].map(({ tag, frac, scaled, color }, idx) => {
          const den = isConverted ? commonD : frac.d;
          const num = isConverted ? scaled : frac.n;
          const totalSlots = den * barScaleWholes;
          return (
            <div key={idx} className="space-y-1">
              <div className="flex items-center justify-between font-mono text-xs font-bold text-slate-700">
                <span>{tag}</span>
                <span>{isConverted ? `${scaled}/${commonD}` : `Different size (1/${frac.d})`}</span>
              </div>
              <div className="flex h-8 w-full overflow-hidden rounded-lg bg-slate-100">
                {Array.from({ length: totalSlots }, (_, c) => {
                  const shaded = c < num;
                  const wholeEdge = c === den - 1 && barScaleWholes > 1;
                  return (
                    <div
                      key={c}
                      className={`flex-1 last:border-r-0 ${
                        wholeEdge ? 'border-r-2 border-slate-700' : 'border-r border-white/75'
                      }`}
                      style={{ backgroundColor: shaded ? color : 'transparent' }}
                    />
                  );
                })}
              </div>
            </div>
          );
        })}

        {/* Combined Result Strip */}
        <div className="border-t border-slate-200 pt-3">
          {!isConverted ? (
            <div className="rounded-lg bg-rose-50/80 px-3 py-2 text-center text-xs font-semibold text-rose-800">
              Pieces have different sizes (1/{safeA.d} vs 1/{safeB.d}). Click Convert to /{commonD} above to align grid units first!
            </div>
          ) : (
            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-xs font-bold text-slate-800">
                <span>Result ({op === '+' ? 'Combined Units' : 'Remaining Units'})</span>
                <span className="font-mono text-sm text-indigo-700">
                  {rawResultNum}/{commonD}
                  {(resultReduced.d !== commonD || wholePart > 0) && ` = ${mixedText}`}
                </span>
              </div>
              <div className="flex h-10 w-full overflow-hidden rounded-lg bg-slate-100 ring-1 ring-indigo-200">
                {Array.from({ length: commonD * barScaleWholes }, (_, c) => {
                  const wholeEdge = c === commonD - 1 && barScaleWholes > 1;
                  let fill = 'transparent';
                  if (op === '+') {
                    if (c < sA) fill = '#0d9488';
                    else if (c < sA + sB) fill = '#d97706';
                  } else if (c < sA - sB) {
                    fill = '#0d9488';
                  } else if (c < sA) {
                    fill = '#fecdd3'; // removed slice indicator
                  }

                  return (
                    <div
                      key={c}
                      className={`flex-1 last:border-r-0 ${
                        wholeEdge ? 'border-r-2 border-slate-700' : 'border-r border-white/75'
                      }`}
                      style={{ backgroundColor: fill }}
                    />
                  );
                })}
              </div>
              <div className="flex items-center justify-between font-mono text-[10px] font-semibold text-slate-400">
                <span>0</span>
                {barScaleWholes === 2 && <span>1</span>}
                <span>{barScaleWholes}</span>
              </div>
            </div>
          )}
        </div>
      </Scene>
    </LabShell>
  );
}
