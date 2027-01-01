import { useState } from 'react';
import { LabShell, Pill, Scene } from './LabUI';

const UNITS = [
  { id: 'mm', label: 'mm', name: 'millimetre', inMetres: 0.001 },
  { id: 'cm', label: 'cm', name: 'centimetre', inMetres: 0.01 },
  { id: 'm', label: 'm', name: 'metre', inMetres: 1 },
  { id: 'km', label: 'km', name: 'kilometre', inMetres: 1000 },
];

const OBJECT_CASES = [
  { id: 'coin', label: 'Thickness of a coin', unit: 'mm' },
  { id: 'pencil', label: 'Length of a pencil', unit: 'cm' },
  { id: 'ground', label: 'Length of school ground', unit: 'm' },
  { id: 'city', label: 'Delhi to Lucknow road', unit: 'km' },
];

function formatClean(num) {
  if (!Number.isFinite(num)) return '0';
  return Number(num.toPrecision(10)).toString();
}

function CaseArt({ id }) {
  if (id === 'coin') {
    return (
      <g>
        <ellipse cx="0" cy="-4" rx="44" ry="12" fill="#fde047" stroke="#ca8a04" strokeWidth="2" />
        <path d="M -44 -4 V 8 A 44 12 0 0 0 44 8 V -4" fill="#eab308" stroke="#ca8a04" strokeWidth="2" />
        <line x1="62" y1="-4" x2="62" y2="12" stroke="#0f766e" strokeWidth="2.5" />
        <text x="74" y="8" fontSize="11.5" fontWeight="800" fill="#0f766e">Thickness</text>
      </g>
    );
  }
  if (id === 'pencil') {
    return (
      <g>
        <rect x="-110" y="-8" width="180" height="16" rx="2" fill="#ef4444" stroke="#991b1b" strokeWidth="1.5" />
        <polygon points="70,-8 102,0 70,8" fill="#fde68a" stroke="#b45309" strokeWidth="1.2" />
      </g>
    );
  }
  if (id === 'ground') {
    return (
      <g>
        <rect x="-125" y="-36" width="250" height="72" rx="6" fill="#bbf7d0" stroke="#15803d" strokeWidth="2" />
        <line x1="0" y1="-36" x2="0" y2="36" stroke="#ffffff" strokeWidth="2" />
        <circle r="14" fill="none" stroke="#ffffff" strokeWidth="2" />
      </g>
    );
  }
  return (
    <g>
      <path d="M -130 22 Q -40 -26 40 16 T 135 -12" fill="none" stroke="#475569" strokeWidth="12" strokeLinecap="round" />
      <circle cx="-130" cy="22" r="8" fill="#0f766e" />
      <circle cx="135" cy="-12" r="8" fill="#dc2626" />
      <text x="-130" y="44" textAnchor="middle" fontSize="11" fontWeight="700" fill="#334155">Delhi</text>
      <text x="135" y="-26" textAnchor="middle" fontSize="11" fontWeight="700" fill="#334155">Lucknow</text>
    </g>
  );
}

export function S04LengthConversionSim() {
  const [tab, setTab] = useState('convert'); // 'convert' | 'choose'
  const [inputVal, setInputVal] = useState('1.5');
  const [fromUnit, setFromUnit] = useState('km');
  const [toUnit, setToUnit] = useState('m');
  const [convertedPairs, setConvertedPairs] = useState({ 'km-m': true });

  const [caseIdx, setCaseIdx] = useState(0);
  const [chosenUnits, setChosenUnits] = useState({});
  const [unitFeedback, setUnitFeedback] = useState(null);

  const numericVal = Math.max(0, Number(inputVal) || 0);
  const fromDef = UNITS.find((u) => u.id === fromUnit) || UNITS[2];
  const toDef = UNITS.find((u) => u.id === toUnit) || UNITS[1];
  const factor = fromDef.inMetres / toDef.inMetres;
  const outputVal = numericVal * factor;

  const activeCase = OBJECT_CASES[caseIdx];
  const conversionsCount = Object.keys(convertedPairs).length;
  const choicesCorrect = OBJECT_CASES.filter((c) => chosenUnits[c.id] === c.unit).length;
  const completed = conversionsCount >= 3 && choicesCorrect >= 2;

  function updateConversion(nextFrom, nextTo) {
    setFromUnit(nextFrom);
    setToUnit(nextTo);
    if (nextFrom !== nextTo) {
      setConvertedPairs((prev) => ({ ...prev, [`${nextFrom}-${nextTo}`]: true }));
    }
  }

  function pickObjectUnit(unit) {
    if (unit === activeCase.unit) {
      setChosenUnits((prev) => ({ ...prev, [activeCase.id]: unit }));
      setUnitFeedback(`Correct! ${activeCase.label} is best measured in ${unit}.`);
    } else {
      setUnitFeedback(`${unit} is not ideal for ${activeCase.label.toLowerCase()} — try another unit.`);
    }
  }

  const noteText =
    tab === 'convert'
      ? `1 km = 1000 m · 1 m = 100 cm · 1 cm = 10 mm (${conversionsCount}/3 conversions explored)`
      : unitFeedback || `Choose the sensible unit for ${activeCase.label.toLowerCase()} (${choicesCorrect}/2 chosen).`;

  return (
    <LabShell
      question="How are millimetre, centimetre, metre and kilometre related?"
      note={noteText}
      completed={completed}
    >
      <div className="flex justify-center gap-1.5">
        <Pill active={tab === 'convert'} onClick={() => setTab('convert')}>
          Convert Units ({conversionsCount}/3)
        </Pill>
        <Pill active={tab === 'choose'} onClick={() => setTab('choose')}>
          Choose Sensible Unit ({choicesCorrect}/2)
        </Pill>
      </div>

      <Scene>
        {tab === 'convert' ? (
          <svg viewBox="0 0 640 230" className="h-[215px] w-full bg-slate-50 sm:h-[250px]">
            {/* Relation ladder */}
            <g transform="translate(320 44)">
              {['mm', 'cm', 'm', 'km'].map((u, idx) => {
                const ux = (idx - 1.5) * 142;
                const isFrom = u === fromUnit;
                const isTo = u === toUnit;
                return (
                  <g key={u} transform={`translate(${ux} 0)`}>
                    <rect
                      x="-36"
                      y="-18"
                      width="72"
                      height="36"
                      rx="10"
                      fill={isFrom ? '#0f766e' : isTo ? '#0284c7' : '#ffffff'}
                      stroke={isFrom || isTo ? '#0f172a' : '#cbd5e1'}
                      strokeWidth="1.8"
                    />
                    <text y="5" textAnchor="middle" fontSize="14" fontWeight="800" fill={isFrom || isTo ? '#ffffff' : '#334155'}>
                      {u}
                    </text>
                    {idx < 3 && (
                      <text x="71" y="4" textAnchor="middle" fontSize="11" fontWeight="700" fill="#64748b">
                        ×{idx === 0 ? '10' : idx === 1 ? '100' : '1000'}
                      </text>
                    )}
                  </g>
                );
              })}
            </g>

            {/* Live Conversion Display Card */}
            <rect x="64" y="96" width="512" height="106" rx="16" fill="#ffffff" stroke="#cbd5e1" strokeWidth="2" />
            <text x="320" y="136" textAnchor="middle" fontSize="24" fontWeight="800" fill="#0f172a" className="font-mono">
              {formatClean(numericVal)} {fromUnit} = {formatClean(outputVal)} {toUnit}
            </text>
            <text x="320" y="172" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="#0f766e">
              Factor: 1 {fromUnit} = {formatClean(factor)} {toUnit}
            </text>
          </svg>
        ) : (
          <svg viewBox="0 0 640 230" className="h-[215px] w-full bg-slate-50 sm:h-[250px]">
            <text x="320" y="34" textAnchor="middle" fontSize="15" fontWeight="800" fill="#1e293b">
              {activeCase.label}
            </text>
            <g transform="translate(320 128)">
              <CaseArt id={activeCase.id} />
            </g>
            {chosenUnits[activeCase.id] && (
              <text x="320" y="206" textAnchor="middle" fontSize="13" fontWeight="800" fill="#059669">
                ✓ Best unit: {chosenUnits[activeCase.id]}
              </text>
            )}
          </svg>
        )}
      </Scene>

      {tab === 'convert' ? (
        <div className="flex flex-col gap-2">
          <div className="flex flex-wrap items-center justify-center gap-2 px-1 py-1">
            <label className="flex items-center gap-2 text-xs font-bold text-slate-700">
              <span>Value:</span>
              <input
                type="number"
                min="0"
                step="any"
                value={inputVal}
                onChange={(e) => setInputVal(e.target.value)}
                className="w-24 rounded-lg border border-slate-300 px-2.5 py-1 font-mono text-sm font-bold text-slate-900 focus:border-teal-700 focus:outline-none"
              />
            </label>
            <span className="text-xs font-semibold text-slate-400">From:</span>
            {UNITS.map((u) => (
              <Pill key={`f-${u.id}`} active={fromUnit === u.id} onClick={() => updateConversion(u.id, toUnit)}>
                {u.id}
              </Pill>
            ))}
            <span className="text-xs font-semibold text-slate-400">To:</span>
            {UNITS.map((u) => (
              <Pill key={`t-${u.id}`} active={toUnit === u.id} onClick={() => updateConversion(fromUnit, u.id)}>
                {u.id}
              </Pill>
            ))}
          </div>
        </div>
      ) : (
        <div className="flex flex-col gap-2">
          <div className="flex flex-wrap justify-center gap-1.5">
            {OBJECT_CASES.map((c, idx) => (
              <Pill
                key={c.id}
                active={caseIdx === idx}
                onClick={() => {
                  setCaseIdx(idx);
                  setUnitFeedback(null);
                }}
              >
                {c.label} {chosenUnits[c.id] ? '✓' : ''}
              </Pill>
            ))}
          </div>
          <div className="flex flex-wrap justify-center gap-2">
            {UNITS.map((u) => (
              <Pill
                key={u.id}
                active={chosenUnits[activeCase.id] === u.id}
                onClick={() => pickObjectUnit(u.id)}
              >
                {u.id} ({u.name})
              </Pill>
            ))}
          </div>
        </div>
      )}
    </LabShell>
  );
}
