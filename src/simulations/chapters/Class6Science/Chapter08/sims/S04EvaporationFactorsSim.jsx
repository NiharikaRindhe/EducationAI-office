import { useState } from 'react';
import { clamp, useTick } from './labHooks';
import { LabShell, Pill, Scene } from './LabUI';

const FACTORS = {
  sun: {
    id: 'sun',
    label: 'Sunlight vs Shade',
    keptSame: 'Same bottle caps, same water, still air',
    labelA: 'Sunlight (Warm)',
    labelB: 'Shade (Cooler)',
    timeA: 20,
    timeB: 55,
    rateA: 1.0,
    rateB: 0.36,
    note: 'Higher temperature in sunlight gives water more energy → evaporates nearly 3× faster!',
  },
  wind: {
    id: 'wind',
    label: 'Wind (Fan ON vs OFF)',
    keptSame: 'Identical wet cloths, same room temp',
    labelA: 'Fan ON (Windy)',
    labelB: 'Fan OFF (Still air)',
    timeA: 25,
    timeB: 60,
    rateA: 1.0,
    rateB: 0.42,
    note: 'Moving air carries water vapour away rapidly → clothes dry faster with wind!',
  },
  area: {
    id: 'area',
    label: 'Exposed Surface Area',
    keptSame: 'Same 1 tbsp water, same room conditions',
    labelA: 'Wide Steel Plate',
    labelB: 'Small Bottle Cap',
    timeA: 18,
    timeB: 65,
    rateA: 1.0,
    rateB: 0.28,
    note: 'Spreading water over a larger surface area speeds up evaporation dramatically!',
  },
  humidity: {
    id: 'humidity',
    label: 'Humidity (Dry vs Rainy)',
    keptSame: 'Identical cloths, same breeze',
    labelA: 'Dry Sunny Air',
    labelB: 'Humid Rainy Air',
    timeA: 24,
    timeB: 75,
    rateA: 1.0,
    rateB: 0.32,
    note: 'Humid rainy air already holds lots of vapour → water evaporates much more slowly.',
  },
};

export function S04EvaporationFactorsSim() {
  const t = useTick(true);
  const [factorId, setFactorId] = useState('sun');
  const [testStart, setTestStart] = useState(null);
  const [tested, setTested] = useState({});

  const factor = FACTORS[factorId];
  const elapsed = testStart !== null ? clamp((t - testStart) / 2.2, 0, 1) : 0;
  const wetA = clamp(1 - elapsed * factor.rateA, 0, 1);
  const wetB = clamp(1 - elapsed * factor.rateB, 0, 1);

  function chooseFactor(id) {
    setFactorId(id);
    setTestStart(null);
  }

  function runFairTest() {
    setTestStart(t);
    setTested((prev) => ({ ...prev, [factorId]: true }));
  }

  const testedCount = Object.keys(tested).length;
  const completed = testedCount >= 2;

  const noteText =
    testStart !== null
      ? `${factor.note} (Fair test kept fixed: ${factor.keptSame}.)`
      : `Pick one factor and click "Start Fair Test" — only ONE condition changes at a time (${testedCount}/2 tested).`;

  return (
    <LabShell
      question="How do heat, wind, surface area and humidity change drying?"
      note={noteText}
      completed={completed}
    >
      <div className="flex flex-wrap justify-center gap-1.5">
        {Object.values(FACTORS).map((f) => (
          <Pill key={f.id} active={factorId === f.id} onClick={() => chooseFactor(f.id)}>
            {f.label} {tested[f.id] ? '✓' : ''}
          </Pill>
        ))}
      </div>

      <Scene>
        <svg viewBox="0 0 640 245" className="h-[230px] w-full bg-slate-50 sm:h-[275px]">
          {/* Divider + Fair Test Rule Header */}
          <line x1="320" y1="36" x2="320" y2="232" stroke="#cbd5e1" strokeWidth="2" strokeDasharray="5 4" />
          <text x="320" y="22" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#0f766e">
            Fair Test · Same: {factor.keptSame}
          </text>

          {/* Left Setup A (Faster condition) */}
          <g transform="translate(160 132)">
            {factorId === 'sun' && <circle cx="0" cy="-64" r="20" fill="#facc15" />}
            {factorId === 'wind' && (
              <g transform="translate(-84 -42)">
                <circle r="16" fill="#e2e8f0" stroke="#475569" strokeWidth="2" />
                <line x1="-10" y1="0" x2="10" y2="0" stroke="#0f766e" strokeWidth="3" transform={`rotate(${t * 320})`} />
              </g>
            )}
            {factorId === 'area' ? (
              <g>
                <ellipse cx="0" cy="24" rx="88" ry="18" fill="#e2e8f0" stroke="#475569" strokeWidth="2" />
                {wetA > 0.03 && <ellipse cx="0" cy="22" rx={72 * wetA} ry={11 * wetA} fill="#38bdf8" />}
              </g>
            ) : factorId === 'sun' ? (
              <g>
                <rect x="-26" y="8" width="52" height="22" rx="4" fill="#cbd5e1" stroke="#475569" strokeWidth="2" />
                {wetA > 0.03 && <ellipse cx="0" cy="14" rx={20 * wetA} ry={5 * wetA} fill="#38bdf8" />}
              </g>
            ) : (
              <g>
                <rect x="-46" y="-32" width="92" height="64" rx="6" fill="#bae6fd" stroke="#0284c7" strokeWidth="2" />
                <rect x="-46" y={-32 + (1 - wetA) * 64} width="92" height={wetA * 64} rx="4" fill="#0284c7" opacity="0.45" />
              </g>
            )}
            <text y="68" textAnchor="middle" fontSize="12" fontWeight="800" fill="#0f766e">
              {factor.labelA}
            </text>
            <text y="86" textAnchor="middle" fontSize="11" fontWeight="700" fill="#334155">
              {wetA <= 0.04 ? `Dry! (~${factor.timeA} min example)` : `Moisture: ${Math.round(wetA * 100)}%`}
            </text>
          </g>

          {/* Right Setup B (Slower condition) */}
          <g transform="translate(480 132)">
            {factorId === 'sun' && <path d="M -52 -66 Q 0 -92 52 -66 Z" fill="#94a3b8" />}
            {factorId === 'humidity' &&
              [-48, -16, 20, 48].map((rx, i) => (
                <circle key={i} cx={rx} cy={-56 + (i % 2) * 14} r="5" fill="#94a3b8" opacity="0.55" />
              ))}
            {factorId === 'area' ? (
              <g>
                <rect x="-22" y="10" width="44" height="22" rx="4" fill="#cbd5e1" stroke="#475569" strokeWidth="2" />
                {wetB > 0.03 && <ellipse cx="0" cy="14" rx={17 * wetB} ry={4 * wetB} fill="#38bdf8" />}
              </g>
            ) : factorId === 'sun' ? (
              <g>
                <rect x="-26" y="8" width="52" height="22" rx="4" fill="#cbd5e1" stroke="#475569" strokeWidth="2" />
                {wetB > 0.03 && <ellipse cx="0" cy="14" rx={20 * wetB} ry={5 * wetB} fill="#38bdf8" />}
              </g>
            ) : (
              <g>
                <rect x="-46" y="-32" width="92" height="64" rx="6" fill="#bae6fd" stroke="#0284c7" strokeWidth="2" />
                <rect x="-46" y={-32 + (1 - wetB) * 64} width="92" height={wetB * 64} rx="4" fill="#0284c7" opacity="0.45" />
              </g>
            )}
            <text y="68" textAnchor="middle" fontSize="12" fontWeight="800" fill="#475569">
              {factor.labelB}
            </text>
            <text y="86" textAnchor="middle" fontSize="11" fontWeight="700" fill="#334155">
              {testStart !== null ? `Still wet: ${Math.round(wetB * 100)}% (~${factor.timeB} min)` : 'Ready'}
            </text>
          </g>
        </svg>
      </Scene>

      <div className="flex justify-center">
        <Pill active={testStart !== null} onClick={runFairTest}>
          {testStart !== null ? 'Run Fair Test Again' : 'Start Fair Test'}
        </Pill>
      </div>
    </LabShell>
  );
}
