import { useState } from 'react';
import { LabCanvas } from '../../Chapter01/sims/LabPrimitives';

// Deterministic integer hash / PRNG (Mulberry32) — never uses Math.random()
function seededRng(seedInput) {
  let a = (seedInput >>> 0) + 0x6d2b79f5;
  return function next() {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// Reusable SVG pea plant illustration (Tall vs Short)
function PeaPlant({ x, y, tall = true, scale = 1, label, genotype, flowerColor }) {
  const stemH = tall ? 66 : 30;
  const leafPairs = tall ? [16, 32, 48] : [11, 22];
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      {/* Terracotta pot */}
      <path d="M -13 0 L 13 0 L 10 15 L -10 15 Z" fill="#d97706" stroke="#92400e" strokeWidth="1.2" />
      <rect x="-15" y="-3" width="30" height="4" rx="1.5" fill="#b45309" />
      {/* Soil */}
      <ellipse cx="0" cy="-3" rx="12" ry="2.2" fill="#78350f" />
      {/* Stem */}
      <path
        d={`M 0 -3 Q -2 ${-stemH * 0.5} 0 ${-stemH}`}
        fill="none"
        stroke="#15803d"
        strokeWidth="3"
        strokeLinecap="round"
      />
      {/* Leaves */}
      {leafPairs.map((ly, idx) => (
        <g key={ly} transform={`translate(0, ${-ly})`}>
          <ellipse
            cx={idx % 2 === 0 ? -9 : -8}
            cy="-2"
            rx="8"
            ry="3.6"
            transform="rotate(-22)"
            fill="#22c55e"
            stroke="#15803d"
            strokeWidth="1"
          />
          <ellipse
            cx={idx % 2 === 0 ? 9 : 8}
            cy="-2"
            rx="8"
            ry="3.6"
            transform="rotate(22)"
            fill="#4ade80"
            stroke="#15803d"
            strokeWidth="1"
          />
        </g>
      ))}
      {/* Optional flower or pod */}
      {flowerColor ? (
        <g transform={`translate(0, ${-stemH - 3})`}>
          <circle cx="-4" cy="0" r="4" fill={flowerColor} stroke="#475569" strokeWidth="0.7" />
          <circle cx="4" cy="0" r="4" fill={flowerColor} stroke="#475569" strokeWidth="0.7" />
          <circle cx="0" cy="-4" r="4.5" fill={flowerColor} stroke="#475569" strokeWidth="0.7" />
        </g>
      ) : (
        <g transform={`translate(4, ${-stemH + 6})`}>
          <path d="M 0 0 Q 7 4 4 12 Q -1 8 0 0 Z" fill="#86efac" stroke="#15803d" strokeWidth="1" />
        </g>
      )}
      {genotype && (
        <g transform={`translate(0, ${28})`}>
          <rect x="-18" y="-9" width="36" height="16" rx="6" fill="#f0fdfa" stroke="#0f766e" strokeWidth="1" />
          <text x="0" y="2.5" textAnchor="middle" className="fill-teal-800 font-mono text-[10px] font-bold">
            {genotype}
          </text>
        </g>
      )}
      {label && (
        <text x="0" y={genotype ? 46 : 29} textAnchor="middle" className="fill-slate-700 text-[9.5px] font-semibold">
          {label}
        </text>
      )}
    </g>
  );
}

// Reusable SVG pea seed illustration (Round/Wrinkled x Yellow/Green)
function PeaSeed({ cx, cy, r = 10, round = true, yellow = true }) {
  const fill = yellow ? '#facc15' : '#4ade80';
  const stroke = yellow ? '#a16207' : '#15803d';
  if (round) {
    return (
      <g transform={`translate(${cx}, ${cy})`}>
        <circle cx="0" cy="0" r={r} fill={fill} stroke={stroke} strokeWidth="1.5" />
        <ellipse cx={-r * 0.3} cy={-r * 0.3} rx={r * 0.25} ry={r * 0.15} fill="#ffffff" opacity="0.55" />
      </g>
    );
  }
  const s = r * 0.95;
  return (
    <g transform={`translate(${cx}, ${cy})`}>
      <path
        d={`M ${-s} 0 Q ${-s} ${-s * 0.75} ${-s * 0.35} ${-s * 0.9} Q 0 ${-s * 0.65} ${s * 0.4} ${-s * 0.9} Q ${s} ${-s * 0.6} ${s * 0.85} 0 Q ${s} ${s * 0.7} ${s * 0.35} ${s * 0.85} Q 0 ${s * 0.6} ${-s * 0.4} ${s * 0.85} Q ${-s} ${s * 0.6} ${-s} 0 Z`}
        fill={fill}
        stroke={stroke}
        strokeWidth="1.5"
      />
      <path d={`M ${-s * 0.4} ${-s * 0.2} Q 0 ${s * 0.15} ${s * 0.4} ${-s * 0.25}`} fill="none" stroke={stroke} strokeWidth="1" opacity="0.7" />
    </g>
  );
}

function HeaderBanner({ title }) {
  return (
    <g transform="translate(320, 22)">
      <rect x="-285" y="-14" width="570" height="28" rx="14" fill="#f1f5f9" stroke="#cbd5e1" strokeWidth="1.2" />
      <text x="0" y="4" textAnchor="middle" className="fill-slate-800 text-[11px] font-bold">
        {title}
      </text>
    </g>
  );
}

function normalizePair(a, b) {
  if (a === b) return `${a}${b}`;
  return a === a.toUpperCase() ? `${a}${b}` : `${b}${a}`;
}

// =====================================================================
// CH08-SIM-08: Monohybrid Cross Lab: F1, F2 and Sandbox
// =====================================================================
const PARENTS_MAP = {
  TT: ['T', 'T'],
  Tt: ['T', 't'],
  tt: ['t', 't'],
};

export function Sim08MonohybridCrossLab({ preset = 'f1' }) {
  const [sandboxP1, setSandboxP1] = useState('Tt');
  const [sandboxP2, setSandboxP2] = useState('tt');
  const [filledCells, setFilledCells] = useState({ 0: true, 1: true, 2: false, 3: false });
  const [prediction, setPrediction] = useState(null);

  const p1 = preset === 'f1' ? 'TT' : preset === 'f2' ? 'Tt' : sandboxP1;
  const p2 = preset === 'f1' ? 'tt' : preset === 'f2' ? 'Tt' : sandboxP2;

  const g1 = PARENTS_MAP[p1];
  const g2 = PARENTS_MAP[p2];

  const cells = [];
  for (let r = 0; r < 2; r += 1) {
    for (let c = 0; c < 2; c += 1) {
      const idx = r * 2 + c;
      const geno = normalizePair(g1[r], g2[c]);
      const isTall = geno.includes('T');
      cells.push({ idx, r, c, a1: g1[r], a2: g2[c], geno, isTall });
    }
  }

  const allRevealed = cells.every((cell) => filledCells[cell.idx]);
  const counts = cells.reduce(
    (acc, cell) => {
      acc[cell.geno] += 1;
      if (cell.isTall) acc.tall += 1;
      else acc.short += 1;
      return acc;
    },
    { TT: 0, Tt: 0, tt: 0, tall: 0, short: 0 },
  );

  function toggleCell(idx) {
    setFilledCells((prev) => ({ ...prev, [idx]: !prev[idx] }));
  }

  function revealAll() {
    setFilledCells({ 0: true, 1: true, 2: true, 3: true });
  }

  function clearCells() {
    setFilledCells({ 0: false, 1: false, 2: false, 3: false });
  }

  const questionText =
    preset === 'f1'
      ? 'Predict F1: Any short plants?'
      : preset === 'f2'
        ? 'Predict F2: Fraction Tt?'
        : `Predict ${p1}×${p2}: Any short?`;

  const predChoices =
    preset === 'f1'
      ? [
          { id: 'none', label: '0% Short (All Tall)', ok: true },
          { id: 'quarter', label: '25% Short', ok: false },
        ]
      : preset === 'f2'
        ? [
            { id: 'half', label: '2/4 (1/2) Tt', ok: true },
            { id: 'quarter', label: '1/4 Tt', ok: false },
          ]
        : [
            { id: 'yes', label: 'Some Short Possible', ok: counts.short > 0 },
            { id: 'no', label: '0% Short Expected', ok: counts.short === 0 },
          ];

  const pickedChoice = predChoices.find((ch) => ch.id === prediction);

  return (
    <LabCanvas showBench={false}>
      <HeaderBanner
        title={
          preset === 'f1'
            ? 'Guided F1 Cross: Pure Tall (TT) × Pure Short (tt)'
            : preset === 'f2'
              ? 'Guided F2 Self-Pollination: F1 Tall (Tt) × F1 Tall (Tt)'
              : `Free Monohybrid Sandbox: ${p1} × ${p2}`
        }
      />

      {/* Left Panel: Parental Plants & Gametes */}
      <rect x="26" y="46" width="234" height="294" rx="14" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.5" />
      <text x="143" y="67" textAnchor="middle" className="fill-teal-800 text-[10.5px] font-bold">
        Parents &amp; Haploid Gametes
      </text>

      <PeaPlant x={84} y={156} tall={p1.includes('T')} scale={0.92} genotype={p1} label="Parent 1" />
      <text x="143" y="138" textAnchor="middle" className="fill-slate-400 text-[16px] font-bold">
        ×
      </text>
      <PeaPlant x={202} y={156} tall={p2.includes('T')} scale={0.92} genotype={p2} label="Parent 2" />

      {/* Sandbox parent selectors */}
      {preset === 'sandbox' && (
        <g transform="translate(36, 214)">
          <text x="0" y="10" className="fill-slate-500 text-[8.5px] font-bold">
            P1:
          </text>
          {['TT', 'Tt', 'tt'].map((g, idx) => (
            <g key={`p1-${g}`} transform={`translate(${24 + idx * 30}, 0)`} onClick={() => setSandboxP1(g)} style={{ cursor: 'pointer' }}>
              <rect x="0" y="-2" width="26" height="17" rx="5" fill={sandboxP1 === g ? '#0f766e' : '#f1f5f9'} stroke="#cbd5e1" />
              <text x="13" y="10" textAnchor="middle" className={`font-mono text-[9px] font-bold ${sandboxP1 === g ? 'fill-white' : 'fill-slate-700'}`}>
                {g}
              </text>
            </g>
          ))}
          <text x="116" y="10" className="fill-slate-500 text-[8.5px] font-bold">
            P2:
          </text>
          {['TT', 'Tt', 'tt'].map((g, idx) => (
            <g key={`p2-${g}`} transform={`translate(${136 + idx * 28}, 0)`} onClick={() => setSandboxP2(g)} style={{ cursor: 'pointer' }}>
              <rect x="0" y="-2" width="25" height="17" rx="5" fill={sandboxP2 === g ? '#0f766e' : '#f1f5f9'} stroke="#cbd5e1" />
              <text x="12.5" y="10" textAnchor="middle" className={`font-mono text-[9px] font-bold ${sandboxP2 === g ? 'fill-white' : 'fill-slate-700'}`}>
                {g}
              </text>
            </g>
          ))}
        </g>
      )}

      {/* Gamete separation box */}
      <rect x="38" y={preset === 'sandbox' ? 238 : 220} width="210" height="52" rx="10" fill="#f8fafc" stroke="#cbd5e1" />
      <text x="143" y={preset === 'sandbox' ? 253 : 235} textAnchor="middle" className="fill-slate-600 text-[9px] font-bold">
        1 Allele per Gamete (Equally Likely)
      </text>
      <g transform={`translate(56, ${preset === 'sandbox' ? 261 : 244})`}>
        {g1.map((al, i) => (
          <g key={`g1-${i}`} transform={`translate(${i * 28}, 0)`}>
            <circle cx="10" cy="8" r="10" fill="#ccfbf1" stroke="#0f766e" strokeWidth="1.2" />
            <text x="10" y="11.5" textAnchor="middle" className="fill-teal-900 font-mono text-[10px] font-bold">
              {al}
            </text>
          </g>
        ))}
        <text x="86" y="12" textAnchor="middle" className="fill-slate-400 text-[10px] font-bold">
          &amp;
        </text>
        {g2.map((al, i) => (
          <g key={`g2-${i}`} transform={`translate(${116 + i * 28}, 0)`}>
            <circle cx="10" cy="8" r="10" fill="#e0f2fe" stroke="#0284c7" strokeWidth="1.2" />
            <text x="10" y="11.5" textAnchor="middle" className="fill-sky-900 font-mono text-[10px] font-bold">
              {al}
            </text>
          </g>
        ))}
      </g>

      {/* Prediction retain box */}
      <rect x="38" y="295" width="210" height="36" rx="8" fill="#f0fdfa" stroke="#99f6e4" />
      <text x="46" y="309" className="fill-teal-900 text-[8.5px] font-bold">
        {questionText}
      </text>
      {predChoices.map((ch, idx) => (
        <g key={ch.id} transform={`translate(${46 + idx * 100}, 314)`} onClick={() => setPrediction(ch.id)} style={{ cursor: 'pointer' }}>
          <rect
            x="0"
            y="0"
            width="94"
            height="14"
            rx="4"
            fill={prediction === ch.id ? (ch.ok ? '#0f766e' : '#dc2626') : '#ffffff'}
            stroke="#cbd5e1"
          />
          <text
            x="47"
            y="10"
            textAnchor="middle"
            className={`text-[8px] font-bold ${prediction === ch.id ? 'fill-white' : 'fill-slate-700'}`}
          >
            {ch.label}
          </text>
        </g>
      ))}

      {/* Right Panel: Interactive 2x2 Punnett Square */}
      <rect x="272" y="46" width="342" height="294" rx="14" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.5" />
      <text x="394" y="67" textAnchor="middle" className="fill-slate-800 text-[10.5px] font-bold">
        2×2 Punnett Square (Tap Cells to Reveal)
      </text>

      {/* Action buttons */}
      <g transform="translate(492, 54)" onClick={revealAll} style={{ cursor: 'pointer' }}>
        <rect x="0" y="0" width="54" height="19" rx="6" fill="#0f766e" />
        <text x="27" y="13" textAnchor="middle" className="fill-white text-[8.5px] font-bold">
          Fill All
        </text>
      </g>
      <g transform="translate(552, 54)" onClick={clearCells} style={{ cursor: 'pointer' }}>
        <rect x="0" y="0" width="48" height="19" rx="6" fill="#f1f5f9" stroke="#cbd5e1" />
        <text x="24" y="13" textAnchor="middle" className="fill-slate-700 text-[8.5px] font-bold">
          Clear
        </text>
      </g>

      {/* Column Headers (Parent 2 gametes) */}
      {g2.map((al, c) => (
        <g key={`col-${c}`} transform={`translate(${352 + c * 102}, 86)`}>
          <circle cx="44" cy="12" r="12" fill="#e0f2fe" stroke="#0284c7" strokeWidth="1.4" />
          <text x="44" y="16" textAnchor="middle" className="fill-sky-900 font-mono text-[11px] font-bold">
            {al}
          </text>
        </g>
      ))}

      {/* Row Headers (Parent 1 gametes) + 4 Cells */}
      {g1.map((al, r) => (
        <g key={`row-${r}`} transform={`translate(302, ${118 + r * 72})`}>
          <circle cx="20" cy="30" r="12" fill="#ccfbf1" stroke="#0f766e" strokeWidth="1.4" />
          <text x="20" y="34" textAnchor="middle" className="fill-teal-900 font-mono text-[11px] font-bold">
            {al}
          </text>
          {[0, 1].map((c) => {
            const cell = cells[r * 2 + c];
            const open = filledCells[cell.idx];
            return (
              <g
                key={cell.idx}
                transform={`translate(${50 + c * 102}, 0)`}
                onClick={() => toggleCell(cell.idx)}
                style={{ cursor: 'pointer' }}
              >
                <rect
                  x="0"
                  y="0"
                  width="92"
                  height="62"
                  rx="10"
                  fill={open ? (cell.isTall ? '#f0fdfa' : '#fff7ed') : '#f8fafc'}
                  stroke={open ? (cell.isTall ? '#0f766e' : '#d97706') : '#94a3b8'}
                  strokeWidth={open ? 1.8 : 1.3}
                  strokeDasharray={open ? undefined : '4 3'}
                />
                {open ? (
                  <g>
                    {/* Mini stem icon */}
                    <line
                      x1="22"
                      y1="48"
                      x2="22"
                      y2={cell.isTall ? 14 : 32}
                      stroke="#15803d"
                      strokeWidth="2.6"
                      strokeLinecap="round"
                    />
                    <ellipse cx="16" cy={cell.isTall ? 24 : 38} rx="5" ry="2.4" fill="#22c55e" />
                    <ellipse cx="28" cy={cell.isTall ? 30 : 41} rx="5" ry="2.4" fill="#4ade80" />
                    <text x="60" y="28" textAnchor="middle" className="fill-slate-900 font-mono text-[14px] font-bold">
                      {cell.geno}
                    </text>
                    <text
                      x="60"
                      y="45"
                      textAnchor="middle"
                      className={`text-[9.5px] font-bold ${cell.isTall ? 'fill-teal-700' : 'fill-amber-700'}`}
                    >
                      {cell.isTall ? 'Tall' : 'Short'}
                    </text>
                  </g>
                ) : (
                  <text x="46" y="35" textAnchor="middle" className="fill-slate-400 font-mono text-[10px] font-bold">
                    {cell.a1} + {cell.a2} ?
                  </text>
                )}
              </g>
            );
          })}
        </g>
      ))}

      {/* Ratios & Guardrail Note */}
      <rect x="290" y="266" width="308" height="64" rx="10" fill="#f8fafc" stroke="#cbd5e1" />
      {allRevealed ? (
        <g>
          <text x="304" y="284" className="fill-slate-800 font-mono text-[10px] font-bold">
            Expected Genotype: {counts.TT} TT : {counts.Tt} Tt : {counts.tt} tt
          </text>
          <text x="304" y="301" className="fill-teal-800 font-mono text-[10px] font-bold">
            Expected Phenotype: {counts.tall} Tall : {counts.short} Short
          </text>
          <text x="304" y="319" className="fill-slate-600 text-[8.8px] font-medium">
            {pickedChoice && !pickedChoice.ok
              ? 'Check gametes: Tt×Tt yields 1/2 Tt; TT×tt yields 0% short.'
              : 'Ratios are expected probabilities, not guaranteed in 4 seeds.'}
          </text>
        </g>
      ) : (
        <g>
          <text x="444" y="292" textAnchor="middle" className="fill-slate-600 text-[10px] font-semibold">
            Fill all 4 Punnett cells (or click Fill All) to compare expected ratios.
          </text>
          <text x="444" y="310" textAnchor="middle" className="fill-slate-500 text-[8.8px]">
            {pickedChoice
              ? pickedChoice.ok
                ? 'Prediction recorded — reveal all cells to verify!'
                : 'Hint: trace one allele from each parent into every cell.'
              : 'Record your prediction on the bottom-left before revealing.'}
          </text>
        </g>
      )}
    </LabCanvas>
  );
}

// =====================================================================
// CH08-SIM-09: Probability versus Observed Offspring
// =====================================================================
const SAMPLE_SIZES = { n4: 4, n20: 20, n100: 100, n1000: 1000 };

function runMonohybridSample(n, seed) {
  const rng = seededRng(n * 1009 + seed * 97);
  let tall = 0;
  let short = 0;
  let ttCount = 0;
  let TtCount = 0;
  const items = [];
  for (let i = 0; i < n; i += 1) {
    const a1 = rng() < 0.5 ? 'T' : 't';
    const a2 = rng() < 0.5 ? 'T' : 't';
    const geno = normalizePair(a1, a2);
    const isTall = geno !== 'tt';
    if (isTall) tall += 1;
    else short += 1;
    if (geno === 'TT') ttCount += 1;
    else if (geno === 'Tt') TtCount += 1;
    if (i < 40) items.push({ geno, isTall });
  }
  return { n, tall, short, TT: ttCount, Tt: TtCount, tt: short, items };
}

export function Sim09ProbabilityVsObserved({ preset = 'n4', values = {} }) {
  const n = SAMPLE_SIZES[preset] || 4;
  const seed = Math.round(values.seed ?? 1);
  const [trialOffset, setTrialOffset] = useState(0);
  const [prediction, setPrediction] = useState(null);

  const effectiveSeed = seed + trialOffset * 23;
  const sample = runMonohybridSample(n, effectiveSeed);
  const obsTallPct = ((sample.tall / n) * 100).toFixed(1);
  const obsShortPct = ((sample.short / n) * 100).toFixed(1);

  // Recent 6 trials at current N to show fluctuation narrowing with larger N
  const recentTrials = Array.from({ length: 6 }, (_, idx) => runMonohybridSample(n, effectiveSeed + idx));

  return (
    <LabCanvas showBench={false}>
      <HeaderBanner title={`Tt × Tt Independent Sampling (N = ${n} Seeds, Trial Seed #${seed + trialOffset})`} />

      {/* Left Panel: Garden Plot / Seed Tray */}
      <rect x="26" y="46" width="320" height="294" rx="14" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.5" />
      <text x="42" y="68" className="fill-teal-800 text-[10.5px] font-bold">
        Observed Offspring ({sample.tall} Tall : {sample.short} Short)
      </text>

      <g
        transform="translate(254, 53)"
        onClick={() => setTrialOffset((prev) => prev + 1)}
        style={{ cursor: 'pointer' }}
      >
        <rect x="0" y="0" width="78" height="20" rx="6" fill="#0f766e" />
        <text x="39" y="13.5" textAnchor="middle" className="fill-white text-[9px] font-bold">
          New Sample
        </text>
      </g>

      {n <= 20 ? (
        <g>
          {sample.items.map((item, idx) => {
            const cols = n === 4 ? 4 : 5;
            const col = idx % cols;
            const row = Math.floor(idx / cols);
            const px = n === 4 ? 70 + col * 62 : 62 + col * 58;
            const py = n === 4 ? 176 : 122 + row * 48;
            const sc = n === 4 ? 0.95 : 0.44;
            return (
              <g key={idx}>
                <PeaPlant
                  x={px}
                  y={py}
                  tall={item.isTall}
                  scale={sc}
                  genotype={n === 4 ? item.geno : undefined}
                />
                {n === 20 && (
                  <text
                    x={px}
                    y={py + 16}
                    textAnchor="middle"
                    className={`font-mono text-[8px] font-bold ${item.isTall ? 'fill-teal-800' : 'fill-amber-700'}`}
                  >
                    {item.geno}
                  </text>
                )}
              </g>
            );
          })}
          {n === 4 && (
            <text x="186" y="254" textAnchor="middle" className="fill-slate-600 text-[9.5px] font-semibold">
              Notice: 4 independent draws need NOT give 3 Tall : 1 Short!
            </text>
          )}
        </g>
      ) : (
        <g>
          {/* Seed grid representation for N=100 or N=1000 */}
          <text x="42" y="92" className="fill-slate-500 text-[9px] font-semibold">
            {n === 100 ? 'All 100 offspring dots (Teal = Tall, Amber = Short):' : '100-dot proportional view (scaled from 1000 draws):'}
          </text>
          <g transform="translate(42, 102)">
            {Array.from({ length: 100 }, (_, i) => {
              const col = i % 10;
              const row = Math.floor(i / 10);
              const threshold = Math.round((sample.tall / n) * 100);
              const isTall = i < threshold;
              return (
                <circle
                  key={i}
                  cx={12 + col * 27}
                  cy={10 + row * 16}
                  r={5.2}
                  fill={isTall ? '#0f766e' : '#f59e0b'}
                  opacity={0.9}
                />
              );
            })}
          </g>
          <text x="186" y="276" textAnchor="middle" className="fill-slate-600 font-mono text-[9.5px] font-bold">
            TT: {sample.TT} | Tt: {sample.Tt} | tt: {sample.tt}
          </text>
        </g>
      )}

      {/* Knowledge check inside left panel */}
      <rect x="38" y="292" width="296" height="40" rx="8" fill="#f0fdfa" stroke="#99f6e4" />
      <text x="48" y="307" className="fill-teal-900 text-[8.5px] font-bold">
        Must 4 seeds include exactly 1 short plant?
      </text>
      {[
        { id: 'no', label: 'No — Each Draw Is Random', ok: true },
        { id: 'yes', label: 'Yes — Always 3:1', ok: false },
      ].map((ch, idx) => (
        <g key={ch.id} transform={`translate(${48 + idx * 144}, 312)`} onClick={() => setPrediction(ch.id)} style={{ cursor: 'pointer' }}>
          <rect
            x="0"
            y="0"
            width="134"
            height="15"
            rx="4"
            fill={prediction === ch.id ? (ch.ok ? '#0f766e' : '#dc2626') : '#ffffff'}
            stroke="#cbd5e1"
          />
          <text
            x="67"
            y="10.5"
            textAnchor="middle"
            className={`text-[8px] font-bold ${prediction === ch.id ? 'fill-white' : 'fill-slate-700'}`}
          >
            {ch.label}
          </text>
        </g>
      ))}

      {/* Right Panel: Expected vs Observed Bars + Spread Across 6 Trials */}
      <rect x="358" y="46" width="256" height="294" rx="14" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.5" />
      <text x="486" y="68" textAnchor="middle" className="fill-slate-800 text-[10.5px] font-bold">
        Expected (75% : 25%) vs Observed
      </text>

      {/* Tall bar comparison */}
      <text x="374" y="96" className="fill-teal-800 text-[9.5px] font-bold">
        Tall Phenotype (Expected 75.0%)
      </text>
      <rect x="374" y="102" width="224" height="12" rx="6" fill="#f1f5f9" />
      <rect x="374" y="102" width={224 * 0.75} height="12" rx="6" fill="#99f6e4" />
      <rect x="374" y="118" width="224" height="14" rx="7" fill="#f1f5f9" />
      <rect x="374" y="118" width={224 * (sample.tall / n)} height="14" rx="7" fill="#0f766e" />
      <text x="598" y="129" textAnchor="end" className="fill-slate-800 font-mono text-[9.5px] font-bold">
        {obsTallPct}%
      </text>

      {/* Short bar comparison */}
      <text x="374" y="156" className="fill-amber-800 text-[9.5px] font-bold">
        Short Phenotype (Expected 25.0%)
      </text>
      <rect x="374" y="162" width="224" height="12" rx="6" fill="#f1f5f9" />
      <rect x="374" y="162" width={224 * 0.25} height="12" rx="6" fill="#fde68a" />
      <rect x="374" y="178" width="224" height="14" rx="7" fill="#f1f5f9" />
      <rect x="374" y="178" width={224 * (sample.short / n)} height="14" rx="7" fill="#d97706" />
      <text x="598" y="189" textAnchor="end" className="fill-slate-800 font-mono text-[9.5px] font-bold">
        {obsShortPct}%
      </text>

      {/* 6 Independent Trials Plot */}
      <text x="486" y="216" textAnchor="middle" className="fill-slate-700 text-[9.5px] font-bold">
        Variation Across 6 Trials (N = {n})
      </text>
      <rect x="374" y="224" width="224" height="72" rx="8" fill="#f8fafc" stroke="#e2e8f0" />
      {/* 75% expected line */}
      <line x1="378" y1="242" x2="594" y2="242" stroke="#0f766e" strokeWidth="1.2" strokeDasharray="4 3" />
      <text x="382" y="238" className="fill-teal-700 font-mono text-[7.5px] font-bold">
        75% Expected
      </text>
      {recentTrials.map((tr, idx) => {
        const ratio = tr.tall / n;
        const cx = 396 + idx * 36;
        const cy = 290 - ratio * 62;
        return (
          <g key={idx}>
            <circle cx={cx} cy={cy} r="5" fill={idx === 0 ? '#0f766e' : '#0284c7'} />
            <text x={cx} y={292} textAnchor="middle" className="fill-slate-500 font-mono text-[7.5px]">
              {Math.round(ratio * 100)}%
            </text>
          </g>
        );
      })}

      <text x="486" y="320" textAnchor="middle" className="fill-slate-600 text-[8.8px] font-semibold">
        {prediction === 'no'
          ? 'Correct: independent draws fluctuate most in small samples.'
          : prediction === 'yes'
            ? 'Not guaranteed! Try N=4 across different seeds to see 4:0 or 2:2.'
            : 'Larger samples tend to approach expected 3:1 proportions.'}
      </text>
    </LabCanvas>
  );
}

// =====================================================================
// CH08-SIM-10: Confirm F2 Genotypes and Unknown Tall Parent
// =====================================================================
const HIDDEN_F2_PLANTS = [
  { id: 'A', geno: 'Tt', tall: true, progeny: { tall: 9, short: 3 } },
  { id: 'B', geno: 'TT', tall: true, progeny: { tall: 12, short: 0 } },
  { id: 'C', geno: 'tt', tall: false, progeny: { tall: 0, short: 12 } },
  { id: 'D', geno: 'Tt', tall: true, progeny: { tall: 8, short: 4 } },
];

export function Sim10ConfirmF2UnknownTall({ preset = 'f2_self', values = {} }) {
  const [selectedF2, setSelectedF2] = useState('A');
  const [selfedMap, setSelfedMap] = useState({ A: false, B: false, C: false, D: false });
  const [guesses, setGuesses] = useState({ A: null, B: null, C: null, D: null });

  // Test-cross state
  const [mysteryId, setMysteryId] = useState('plantY'); // plantX = TT, plantY = Tt
  const [tcSeed, setTcSeed] = useState(1);
  const [tcHypothesis, setTcHypothesis] = useState(null);

  if (preset === 'f2_self') {
    const activePlant = HIDDEN_F2_PLANTS.find((p) => p.id === selectedF2);
    const isSelfed = selfedMap[selectedF2];
    const score = HIDDEN_F2_PLANTS.filter((p) => guesses[p.id] === p.geno).length;

    return (
      <LabCanvas showBench={false}>
        <HeaderBanner title={`Confirm 1:2:1 F2 Genotypes by Self-Pollination (${score}/4 Classified)`} />

        {/* Left: 4 F2 Plants */}
        <rect x="26" y="46" width="286" height="294" rx="14" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.5" />
        <text x="169" y="68" textAnchor="middle" className="fill-slate-800 text-[10.5px] font-bold">
          F2 Plants (3 Tall : 1 Short Phenotype)
        </text>

        {HIDDEN_F2_PLANTS.map((p, idx) => {
          const x = 66 + idx * 68;
          const active = selectedF2 === p.id;
          const ok = guesses[p.id] === p.geno;
          return (
            <g key={p.id} onClick={() => setSelectedF2(p.id)} style={{ cursor: 'pointer' }}>
              <rect
                x={x - 28}
                y={82}
                width={56}
                height={146}
                rx={10}
                fill={active ? '#f0fdfa' : '#f8fafc'}
                stroke={active ? '#0f766e' : '#cbd5e1'}
                strokeWidth={active ? 2 : 1.2}
              />
              <PeaPlant x={x} y={170} tall={p.tall} scale={0.78} label={`F2 #${p.id}`} />
              <text x={x} y={214} textAnchor="middle" className="fill-slate-600 font-mono text-[9px] font-bold">
                {ok ? `${p.geno} ✓` : p.tall ? 'Tall (?)' : 'Short'}
              </text>
            </g>
          );
        })}

        <g
          transform="translate(76, 246)"
          onClick={() => setSelfedMap((prev) => ({ ...prev, [selectedF2]: true }))}
          style={{ cursor: 'pointer' }}
        >
          <rect x="0" y="0" width="186" height="28" rx="8" fill="#0f766e" />
          <text x="93" y="18" textAnchor="middle" className="fill-white text-[10px] font-bold">
            Self-Pollinate F2 #{selectedF2}
          </text>
        </g>

        <text x="169" y="298" textAnchor="middle" className="fill-slate-700 text-[9.5px] font-semibold">
          Two tall plants can differ genetically:
        </text>
        <text x="169" y="315" textAnchor="middle" className="fill-teal-800 font-mono text-[9.5px] font-bold">
          1 TT (breeds true) : 2 Tt (splits) : 1 tt
        </text>

        {/* Right: Self-Pollination Offspring & Classification */}
        <rect x="324" y="46" width="290" height="294" rx="14" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.5" />
        <text x="469" y="68" textAnchor="middle" className="fill-slate-800 text-[10.5px] font-bold">
          Self-Pollination Progeny of F2 #{activePlant.id}
        </text>

        {isSelfed ? (
          <g>
            {/* 12 Progeny seedlings */}
            <g transform="translate(344, 88)">
              {Array.from({ length: 12 }, (_, idx) => {
                const isTall = idx < activePlant.progeny.tall;
                const col = idx % 6;
                const row = Math.floor(idx / 6);
                return (
                  <PeaPlant
                    key={idx}
                    x={22 + col * 41}
                    y={46 + row * 56}
                    tall={isTall}
                    scale={0.42}
                  />
                );
              })}
            </g>
            <rect x="342" y="212" width="254" height="36" rx="8" fill="#f8fafc" stroke="#cbd5e1" />
            <text x="469" y="228" textAnchor="middle" className="fill-slate-800 font-mono text-[10px] font-bold">
              Result: {activePlant.progeny.tall} Tall : {activePlant.progeny.short} Short
            </text>
            <text x="469" y="242" textAnchor="middle" className="fill-slate-600 text-[8.8px]">
              {activePlant.progeny.tall === 12
                ? 'All progeny tall → true-breeding tall!'
                : activePlant.progeny.short === 12
                  ? 'All progeny short → recessive!'
                  : 'Both tall and short appeared → carried hidden t!'}
            </text>

            {/* Genotype classification buttons */}
            <text x="469" y="268" textAnchor="middle" className="fill-slate-700 text-[9.5px] font-bold">
              Classify F2 #{activePlant.id} Genotype:
            </text>
            {['TT', 'Tt', 'tt'].map((opt, idx) => {
              const picked = guesses[activePlant.id] === opt;
              const isOk = opt === activePlant.geno;
              return (
                <g
                  key={opt}
                  transform={`translate(${358 + idx * 78}, 278)`}
                  onClick={() => setGuesses((prev) => ({ ...prev, [activePlant.id]: opt }))}
                  style={{ cursor: 'pointer' }}
                >
                  <rect
                    x="0"
                    y="0"
                    width="66"
                    height="24"
                    rx="7"
                    fill={picked ? (isOk ? '#0f766e' : '#dc2626') : '#f1f5f9'}
                    stroke="#cbd5e1"
                  />
                  <text
                    x="33"
                    y="15.5"
                    textAnchor="middle"
                    className={`font-mono text-[10.5px] font-bold ${picked ? 'fill-white' : 'fill-slate-700'}`}
                  >
                    {opt}
                  </text>
                </g>
              );
            })}
            {guesses[activePlant.id] && (
              <text
                x="469"
                y="322"
                textAnchor="middle"
                className={`text-[9px] font-bold ${guesses[activePlant.id] === activePlant.geno ? 'fill-teal-700' : 'fill-rose-700'}`}
              >
                {guesses[activePlant.id] === activePlant.geno
                  ? `Confirmed: F2 #${activePlant.id} is ${activePlant.geno}.`
                  : 'Re-check progeny: did short plants reappear?'}
              </text>
            )}
          </g>
        ) : (
          <g>
            <rect x="348" y="114" width="242" height="128" rx="12" fill="#f8fafc" stroke="#cbd5e1" strokeDasharray="4 3" />
            <text x="469" y="168" textAnchor="middle" className="fill-slate-600 text-[10.5px] font-semibold">
              Click “Self-Pollinate F2 #{activePlant.id}”
            </text>
            <text x="469" y="188" textAnchor="middle" className="fill-slate-500 text-[9.5px]">
              to test whether it breeds true or splits.
            </text>
          </g>
        )}
      </LabCanvas>
    );
  }

  // Test-cross mode: Unknown Tall × tt
  const sampleSize = Math.round(values.sampleSize ?? 8);
  const actualGeno = mysteryId === 'plantX' ? 'TT' : 'Tt';
  const rng = seededRng((mysteryId === 'plantX' ? 31 : 73) + tcSeed * 53 + sampleSize * 11);
  const offspring = Array.from({ length: sampleSize }, () => {
    if (actualGeno === 'TT') return { tall: true, geno: 'Tt' };
    const allele = rng() < 0.5 ? 'T' : 't';
    return { tall: allele === 'T', geno: allele === 'T' ? 'Tt' : 'tt' };
  });
  const tallCount = offspring.filter((o) => o.tall).length;
  const shortCount = offspring.length - tallCount;

  return (
    <LabCanvas showBench={false}>
      <HeaderBanner title="Proposed Extension: Unknown Tall Parent × Known Short (tt) Test Cross" />

      {/* Left: Unknown Tall Parent Selector + Hypotheses */}
      <rect x="26" y="46" width="250" height="294" rx="14" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.5" />
      <text x="151" y="67" textAnchor="middle" className="fill-slate-800 text-[10.5px] font-bold">
        Choose Mystery Tall Parent
      </text>

      {[
        { id: 'plantX', label: 'Mystery Tall X' },
        { id: 'plantY', label: 'Mystery Tall Y' },
      ].map((m, idx) => (
        <g
          key={m.id}
          transform={`translate(${40 + idx * 114}, 76)`}
          onClick={() => {
            setMysteryId(m.id);
            setTcHypothesis(null);
          }}
          style={{ cursor: 'pointer' }}
        >
          <rect
            x="0"
            y="0"
            width="106"
            height="22"
            rx="6"
            fill={mysteryId === m.id ? '#0f766e' : '#f1f5f9'}
            stroke="#cbd5e1"
          />
          <text
            x="53"
            y="14.5"
            textAnchor="middle"
            className={`text-[9px] font-bold ${mysteryId === m.id ? 'fill-white' : 'fill-slate-700'}`}
          >
            {m.label}
          </text>
        </g>
      ))}

      <PeaPlant x={94} y={178} tall scale={0.88} genotype="T?" label={mysteryId === 'plantX' ? 'Tall X' : 'Tall Y'} />
      <text x="151" y="156" textAnchor="middle" className="fill-slate-400 text-[15px] font-bold">
        ×
      </text>
      <PeaPlant x={208} y={178} tall={false} scale={0.88} genotype="tt" label="Tester (tt)" />

      {/* Two Hypothesis Cards */}
      <rect x="38" y="232" width="226" height="44" rx="8" fill="#f8fafc" stroke="#cbd5e1" />
      <text x="48" y="248" className="fill-teal-800 font-mono text-[9px] font-bold">
        If TT × tt → Expected 100% Tt (All Tall)
      </text>
      <text x="48" y="264" className="fill-amber-800 font-mono text-[9px] font-bold">
        If Tt × tt → Expected 1:1 (Tt Tall : tt Short)
      </text>

      {/* Student Inference */}
      <text x="151" y="294" textAnchor="middle" className="fill-slate-700 text-[9px] font-bold">
        What does this sample establish?
      </text>
      {[
        { id: 'carried_t', label: 'Parent carried t', ok: shortCount > 0 },
        { id: 'inconclusive', label: 'Cannot prove TT', ok: shortCount === 0 },
      ].map((h, idx) => (
        <g
          key={h.id}
          transform={`translate(${38 + idx * 114}, 302)`}
          onClick={() => setTcHypothesis(h.id)}
          style={{ cursor: 'pointer' }}
        >
          <rect
            x="0"
            y="0"
            width="110"
            height="22"
            rx="6"
            fill={tcHypothesis === h.id ? (h.ok ? '#0f766e' : '#dc2626') : '#f1f5f9'}
            stroke="#cbd5e1"
          />
          <text
            x="55"
            y="14.5"
            textAnchor="middle"
            className={`text-[8.5px] font-bold ${tcHypothesis === h.id ? 'fill-white' : 'fill-slate-700'}`}
          >
            {h.label}
          </text>
        </g>
      ))}

      {/* Right: Test Cross Progeny */}
      <rect x="288" y="46" width="326" height="294" rx="14" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.5" />
      <text x="304" y="68" className="fill-slate-800 text-[10.5px] font-bold">
        Sampled Progeny (N = {sampleSize})
      </text>
      <g transform="translate(518, 54)" onClick={() => setTcSeed((s) => s + 1)} style={{ cursor: 'pointer' }}>
        <rect x="0" y="0" width="80" height="20" rx="6" fill="#0f766e" />
        <text x="40" y="13.5" textAnchor="middle" className="fill-white text-[8.8px] font-bold">
          Resample
        </text>
      </g>

      <g transform="translate(306, 94)">
        {offspring.map((o, idx) => {
          const col = idx % 8;
          const row = Math.floor(idx / 8);
          return (
            <PeaPlant
              key={idx}
              x={18 + col * 36}
              y={52 + row * 68}
              tall={o.tall}
              scale={0.44}
            />
          );
        })}
      </g>

      <rect x="304" y="232" width="294" height="92" rx="10" fill={shortCount > 0 ? '#fffbeb' : '#f8fafc'} stroke={shortCount > 0 ? '#f59e0b' : '#cbd5e1'} />
      <text x="451" y="254" textAnchor="middle" className="fill-slate-900 font-mono text-[11px] font-bold">
        Observed: {tallCount} Tall : {shortCount} Short
      </text>
      <text x="451" y="275" textAnchor="middle" className="fill-slate-700 text-[9.5px] font-semibold">
        {shortCount > 0
          ? 'Short offspring appeared → parent MUST carry recessive t (Tt).'
          : 'All-tall finite family! Still CANNOT prove TT with 100% certainty.'}
      </text>
      <text x="451" y="294" textAnchor="middle" className="fill-slate-500 text-[8.8px]">
        {shortCount === 0
          ? `With ${sampleSize} seeds, a Tt parent could still give all tall by chance ((1/2)^${sampleSize}).`
          : 'Try Mystery Tall X or smaller N=2 to see why finite all-tall samples remain inconclusive.'}
      </text>
      {tcHypothesis && (
        <text
          x="451"
          y="313"
          textAnchor="middle"
          className={`text-[9px] font-bold ${
            (tcHypothesis === 'carried_t' && shortCount > 0) || (tcHypothesis === 'inconclusive' && shortCount === 0)
              ? 'fill-teal-700'
              : 'fill-rose-700'
          }`}
        >
          {(tcHypothesis === 'carried_t' && shortCount > 0) || (tcHypothesis === 'inconclusive' && shortCount === 0)
            ? 'Accurate inference from this sample!'
            : 'Re-check: finite all-tall families are inconclusive; short progeny establishes t.'}
        </text>
      )}
    </LabCanvas>
  );
}

// =====================================================================
// CH08-SIM-11: Dihybrid Cross Lab: F1, Gametes and 4x4 Punnett Square
// =====================================================================
const DIHYBRID_PRESETS = {
  fig85: {
    title: 'Fig. 8.5: Seed Shape & Colour (RRyy × rrYY)',
    p1: 'RRyy',
    p1Label: 'Round Green',
    p2: 'rrYY',
    p2Label: 'Wrinkled Yellow',
    g1P: 'Ry',
    g2P: 'rY',
    f1: 'RrYy',
    f1Locus1: 'Rr',
    f1Locus2: 'Yy',
    f1Label: 'Round Yellow',
    gametes: ['RY', 'Ry', 'rY', 'ry'],
    cats: [
      { id: 'RY', label: 'Round Yellow', count: 9, color: '#fef9c3', stroke: '#ca8a04', recomb: true },
      { id: 'Ry', label: 'Round Green', count: 3, color: '#dcfce7', stroke: '#15803d', recomb: false },
      { id: 'rY', label: 'Wrinkled Yellow', count: 3, color: '#fef3c7', stroke: '#d97706', recomb: false },
      { id: 'ry', label: 'Wrinkled Green', count: 1, color: '#f0fdf4', stroke: '#166534', recomb: true },
    ],
    classify: (a1, a2, b1, b2) => {
      const hasR = a1 === 'R' || a2 === 'R';
      const hasY = b1 === 'Y' || b2 === 'Y';
      if (hasR && hasY) return 'RY';
      if (hasR && !hasY) return 'Ry';
      if (!hasR && hasY) return 'rY';
      return 'ry';
    },
  },
  prose: {
    title: 'Prose Example: Stem Height & Seed Shape (TTRR × ttrr)',
    p1: 'TTRR',
    p1Label: 'Tall Round',
    p2: 'ttrr',
    p2Label: 'Short Wrinkled',
    g1P: 'TR',
    g2P: 'tr',
    f1: 'TtRr',
    f1Locus1: 'Tt',
    f1Locus2: 'Rr',
    f1Label: 'Tall Round',
    gametes: ['TR', 'Tr', 'tR', 'tr'],
    cats: [
      { id: 'TR', label: 'Tall Round', count: 9, color: '#ccfbf1', stroke: '#0f766e', recomb: false },
      { id: 'Tr', label: 'Tall Wrinkled', count: 3, color: '#e0f2fe', stroke: '#0284c7', recomb: true },
      { id: 'tR', label: 'Short Round', count: 3, color: '#fae8ff', stroke: '#a21caf', recomb: true },
      { id: 'tr', label: 'Short Wrinkled', count: 1, color: '#fff7ed', stroke: '#ea580c', recomb: false },
    ],
    classify: (a1, a2, b1, b2) => {
      const hasT = a1 === 'T' || a2 === 'T';
      const hasR = b1 === 'R' || b2 === 'R';
      if (hasT && hasR) return 'TR';
      if (hasT && !hasR) return 'Tr';
      if (!hasT && hasR) return 'tR';
      return 'tr';
    },
  },
};

export function Sim11DihybridCrossLab({ preset = 'fig85' }) {
  const cfg = DIHYBRID_PRESETS[preset] || DIHYBRID_PRESETS.fig85;
  const [stage, setStage] = useState('punnett'); // 'f1' | 'gametes' | 'punnett'
  const [highlightCat, setHighlightCat] = useState('all'); // 'all' | 'recomb' | catId
  const [gameteCheck, setGameteCheck] = useState(null);

  return (
    <LabCanvas showBench={false}>
      <HeaderBanner title={cfg.title} />

      {/* Stage selector tabs inside canvas */}
      {[
        { id: 'f1', label: '1. P → F1 Cross' },
        { id: 'gametes', label: '2. F1 Gametes (4 Types)' },
        { id: 'punnett', label: '3. 4×4 Punnett Square (9:3:3:1)' },
      ].map((tab, idx) => (
        <g
          key={tab.id}
          transform={`translate(${34 + idx * 194}, 42)`}
          onClick={() => setStage(tab.id)}
          style={{ cursor: 'pointer' }}
        >
          <rect
            x="0"
            y="0"
            width="184"
            height="22"
            rx="11"
            fill={stage === tab.id ? '#0f766e' : '#f1f5f9'}
            stroke={stage === tab.id ? '#0f766e' : '#cbd5e1'}
          />
          <text
            x="92"
            y="14.5"
            textAnchor="middle"
            className={`text-[9.2px] font-bold ${stage === tab.id ? 'fill-white' : 'fill-slate-700'}`}
          >
            {tab.label}
          </text>
        </g>
      ))}

      {stage === 'f1' && (
        <g>
          <rect x="34" y="74" width="572" height="266" rx="14" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.5" />
          {/* Parent 1 */}
          <rect x="64" y="96" width="190" height="114" rx="12" fill="#f8fafc" stroke="#cbd5e1" />
          <text x="159" y="116" textAnchor="middle" className="fill-slate-800 font-mono text-[13px] font-bold">
            P1: {cfg.p1}
          </text>
          <text x="159" y="133" textAnchor="middle" className="fill-slate-600 text-[10px] font-semibold">
            {cfg.p1Label}
          </text>
          {preset === 'fig85' ? (
            <PeaSeed cx={159} cy={166} r={16} round yellow={false} />
          ) : (
            <PeaPlant x={159} y={182} tall scale={0.62} />
          )}
          <text x="159" y="200" textAnchor="middle" className="fill-teal-800 font-mono text-[10px] font-bold">
            Gamete: {cfg.g1P}
          </text>

          <text x="320" y="156" textAnchor="middle" className="fill-slate-400 text-[20px] font-bold">
            ×
          </text>

          {/* Parent 2 */}
          <rect x="386" y="96" width="190" height="114" rx="12" fill="#f8fafc" stroke="#cbd5e1" />
          <text x="481" y="116" textAnchor="middle" className="fill-slate-800 font-mono text-[13px] font-bold">
            P2: {cfg.p2}
          </text>
          <text x="481" y="133" textAnchor="middle" className="fill-slate-600 text-[10px] font-semibold">
            {cfg.p2Label}
          </text>
          {preset === 'fig85' ? (
            <PeaSeed cx={481} cy={166} r={16} round={false} yellow />
          ) : (
            <PeaPlant x={481} y={182} tall={false} scale={0.62} />
          )}
          <text x="481" y="200" textAnchor="middle" className="fill-sky-800 font-mono text-[10px] font-bold">
            Gamete: {cfg.g2P}
          </text>

          {/* F1 Fusion Result */}
          <path d="M 159 212 L 260 248" stroke="#0f766e" strokeWidth="2" />
          <path d="M 481 212 L 380 248" stroke="#0284c7" strokeWidth="2" />
          <rect x="176" y="236" width="288" height="86" rx="12" fill="#f0fdfa" stroke="#0f766e" strokeWidth="1.8" />
          {preset === 'fig85' ? (
            <PeaSeed cx={224} cy={278} r={18} round yellow />
          ) : (
            <PeaPlant x={224} y={302} tall scale={0.65} />
          )}
          <text x="342" y="264" textAnchor="middle" className="fill-teal-900 font-mono text-[14px] font-bold">
            100% F1: {cfg.f1}
          </text>
          <text x="342" y="284" textAnchor="middle" className="fill-slate-700 text-[10.5px] font-semibold">
            Phenotype: {cfg.f1Label}
          </text>
          <text x="342" y="304" textAnchor="middle" className="fill-slate-500 text-[9px]">
            Dominant traits appear in F1; recessive alleles remain carried.
          </text>
        </g>
      )}

      {stage === 'gametes' && (
        <g>
          <rect x="34" y="74" width="572" height="266" rx="14" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.5" />
          <text x="320" y="98" textAnchor="middle" className="fill-slate-800 text-[11px] font-bold">
            Independent Assortment in F1 ({cfg.f1}): 1 Allele From Each Gene Pair → 4 Gametes (1/4 Each)
          </text>

          {/* Two chromosome pairs */}
          <rect x="64" y="114" width="224" height="114" rx="12" fill="#f8fafc" stroke="#cbd5e1" />
          <text x="176" y="134" textAnchor="middle" className="fill-teal-800 text-[9.5px] font-bold">
            Two Independent Gene Pairs
          </text>
          <rect x="92" y="148" width="58" height="30" rx="8" fill="#ccfbf1" stroke="#0f766e" />
          <text x="121" y="167" textAnchor="middle" className="fill-teal-900 font-mono text-[12px] font-bold">
            {cfg.f1Locus1}
          </text>
          <rect x="198" y="148" width="58" height="30" rx="8" fill="#e0f2fe" stroke="#0284c7" />
          <text x="227" y="167" textAnchor="middle" className="fill-sky-900 font-mono text-[12px] font-bold">
            {cfg.f1Locus2}
          </text>
          <text x="176" y="206" textAnchor="middle" className="fill-slate-600 text-[9px]">
            Each gamete gets ONE from Pair 1 + ONE from Pair 2.
          </text>

          {/* 4 Gametes */}
          <rect x="308" y="114" width="268" height="114" rx="12" fill="#f0fdfa" stroke="#99f6e4" />
          <text x="442" y="134" textAnchor="middle" className="fill-teal-900 text-[9.5px] font-bold">
            4 Equally Likely F1 Gametes (25% Each)
          </text>
          {cfg.gametes.map((gm, idx) => (
            <g key={gm} transform={`translate(${324 + idx * 61}, 148)`}>
              <circle cx="24" cy="24" r="22" fill="#ffffff" stroke="#0f766e" strokeWidth="1.8" />
              <text x="24" y="28" textAnchor="middle" className="fill-teal-900 font-mono text-[12px] font-bold">
                {gm}
              </text>
              <text x="24" y="60" textAnchor="middle" className="fill-slate-600 font-mono text-[9px] font-bold">
                1/4
              </text>
            </g>
          ))}

          {/* Knowledge Check */}
          <rect x="64" y="242" width="512" height="80" rx="12" fill="#f8fafc" stroke="#cbd5e1" />
          <text x="320" y="262" textAnchor="middle" className="fill-slate-800 text-[10px] font-bold">
            Quick Check: Can {cfg.f1Locus1.toUpperCase()} (two alleles of the same locus) form a normal gamete?
          </text>
          {[
            { id: 'no', label: 'No — Gamete Gets 1 Allele per Locus', ok: true },
            { id: 'yes', label: 'Yes — Any Two Letters', ok: false },
          ].map((ch, idx) => (
            <g
              key={ch.id}
              transform={`translate(${96 + idx * 234}, 276)`}
              onClick={() => setGameteCheck(ch.id)}
              style={{ cursor: 'pointer' }}
            >
              <rect
                x="0"
                y="0"
                width="214"
                height="26"
                rx="7"
                fill={gameteCheck === ch.id ? (ch.ok ? '#0f766e' : '#dc2626') : '#ffffff'}
                stroke="#cbd5e1"
              />
              <text
                x="107"
                y="16.5"
                textAnchor="middle"
                className={`text-[9px] font-bold ${gameteCheck === ch.id ? 'fill-white' : 'fill-slate-700'}`}
              >
                {ch.label}
              </text>
            </g>
          ))}
        </g>
      )}

      {stage === 'punnett' && (
        <g>
          {/* Left: 4x4 Punnett Square */}
          <rect x="24" y="72" width="356" height="270" rx="12" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.4" />
          {/* Column headers */}
          {cfg.gametes.map((gm, c) => (
            <g key={`c-${gm}`} transform={`translate(${86 + c * 70}, 78)`}>
              <rect x="0" y="0" width="64" height="19" rx="6" fill="#e0f2fe" stroke="#0284c7" />
              <text x="32" y="13" textAnchor="middle" className="fill-sky-900 font-mono text-[10px] font-bold">
                {gm}
              </text>
            </g>
          ))}
          {/* Rows + 16 cells */}
          {cfg.gametes.map((gm1, r) => (
            <g key={`r-${gm1}`} transform={`translate(34, ${102 + r * 58})`}>
              <rect x="0" y="14" width="44" height="24" rx="6" fill="#ccfbf1" stroke="#0f766e" />
              <text x="22" y="30" textAnchor="middle" className="fill-teal-900 font-mono text-[10px] font-bold">
                {gm1}
              </text>
              {cfg.gametes.map((gm2, c) => {
                const pair1 = normalizePair(gm1[0], gm2[0]);
                const pair2 = normalizePair(gm1[1], gm2[1]);
                const geno = `${pair1}${pair2}`;
                const catId = cfg.classify(gm1[0], gm2[0], gm1[1], gm2[1]);
                const cat = cfg.cats.find((ct) => ct.id === catId);
                const dimmed =
                  (highlightCat === 'recomb' && !cat.recomb) ||
                  (highlightCat !== 'all' && highlightCat !== 'recomb' && highlightCat !== catId);

                return (
                  <g key={`${r}-${c}`} transform={`translate(${52 + c * 70}, 0)`} opacity={dimmed ? 0.24 : 1}>
                    <rect
                      x="0"
                      y="0"
                      width="64"
                      height="52"
                      rx="7"
                      fill={cat.color}
                      stroke={cat.stroke}
                      strokeWidth={cat.recomb && highlightCat === 'recomb' ? 2.2 : 1.2}
                    />
                    <text x="32" y="16" textAnchor="middle" className="fill-slate-900 font-mono text-[10px] font-bold">
                      {geno}
                    </text>
                    {preset === 'fig85' ? (
                      <PeaSeed cx={32} cy={35} r={8.5} round={catId === 'RY' || catId === 'Ry'} yellow={catId === 'RY' || catId === 'rY'} />
                    ) : (
                      <g transform="translate(32, 43)">
                        <line x1="-10" y1="2" x2="-10" y2={catId === 'TR' || catId === 'Tr' ? -14 : -6} stroke="#15803d" strokeWidth="2.4" strokeLinecap="round" />
                        <PeaSeed cx={10} cy={-5} r={6.5} round={catId === 'TR' || catId === 'tR'} yellow={false} />
                      </g>
                    )}
                  </g>
                );
              })}
            </g>
          ))}

          {/* Right: 9:3:3:1 Legend & Filter */}
          <rect x="390" y="72" width="226" height="270" rx="12" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.4" />
          <text x="503" y="93" textAnchor="middle" className="fill-slate-800 text-[10.5px] font-bold">
            Expected F2 Ratio (9:3:3:1)
          </text>

          <g transform="translate(402, 102)" onClick={() => setHighlightCat('all')} style={{ cursor: 'pointer' }}>
            <rect x="0" y="0" width="96" height="20" rx="6" fill={highlightCat === 'all' ? '#0f766e' : '#f1f5f9'} stroke="#cbd5e1" />
            <text x="48" y="13.5" textAnchor="middle" className={`text-[8.5px] font-bold ${highlightCat === 'all' ? 'fill-white' : 'fill-slate-700'}`}>
              Show All (16)
            </text>
          </g>
          <g transform="translate(504, 102)" onClick={() => setHighlightCat('recomb')} style={{ cursor: 'pointer' }}>
            <rect x="0" y="0" width="100" height="20" rx="6" fill={highlightCat === 'recomb' ? '#0284c7' : '#f1f5f9'} stroke="#cbd5e1" />
            <text x="50" y="13.5" textAnchor="middle" className={`text-[8.5px] font-bold ${highlightCat === 'recomb' ? 'fill-white' : 'fill-slate-700'}`}>
              New Recombinants
            </text>
          </g>

          {cfg.cats.map((cat, idx) => (
            <g
              key={cat.id}
              transform={`translate(402, ${130 + idx * 40})`}
              onClick={() => setHighlightCat(cat.id)}
              style={{ cursor: 'pointer' }}
            >
              <rect
                x="0"
                y="0"
                width="202"
                height="34"
                rx="8"
                fill={cat.color}
                stroke={highlightCat === cat.id ? '#0f172a' : cat.stroke}
                strokeWidth={highlightCat === cat.id ? 2 : 1.2}
              />
              <text x="10" y="15" className="fill-slate-900 text-[9.5px] font-bold">
                {cat.label}
              </text>
              <text x="10" y="28" className="fill-slate-600 text-[8px] font-semibold">
                {cat.recomb ? 'New Combination!' : 'Parental Combination'}
              </text>
              <text x="192" y="21" textAnchor="end" className="fill-slate-900 font-mono text-[11px] font-bold">
                {cat.count}/16
              </text>
            </g>
          ))}

          <text x="503" y="306" textAnchor="middle" className="fill-slate-700 text-[8.5px] font-semibold">
            {preset === 'fig85'
              ? '9:3:3:1 shows shape & colour assort independently.'
              : 'Short Round & Tall Wrinkled prove independent assortment.'}
          </text>
          <text x="503" y="322" textAnchor="middle" className="fill-teal-800 font-mono text-[8.5px] font-bold">
            {cfg.cats[3].label} ({preset === 'fig85' ? 'rryy' : 'ttrr'}): 1/16 Expected
          </text>
        </g>
      )}
    </LabCanvas>
  );
}

// =====================================================================
// CH08-SIM-12: Mendel's Seed Data Explorer (Fig. 8.5, 556 seeds)
// =====================================================================
const MENDEL_556_DATA = [
  { id: 'ry_dom', label: 'Round Yellow', ratioNum: 9, obs: 315, exp: 312.75, round: true, yellow: true },
  { id: 'rg', label: 'Round Green', ratioNum: 3, obs: 108, exp: 104.25, round: true, yellow: false },
  { id: 'wy', label: 'Wrinkled Yellow', ratioNum: 3, obs: 101, exp: 104.25, round: false, yellow: true },
  { id: 'wg', label: 'Wrinkled Green', ratioNum: 1, obs: 32, exp: 34.75, round: false, yellow: false },
];

export function Sim12MendelSeedDataExplorer({ preset = 'compare' }) {
  const [showExpected, setShowExpected] = useState(true);
  const [answer, setAnswer] = useState(null);

  return (
    <LabCanvas showBench={false}>
      <HeaderBanner title="Fig. 8.5 Mendel’s F2 Seed Data: 556 Seeds Observed vs Expected 9:3:3:1" />

      {/* Left/Main Chart Panel */}
      <rect x="26" y="46" width="388" height="294" rx="14" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.5" />
      <text x="42" y="68" className="fill-slate-800 text-[10.5px] font-bold">
        Category Counts (Total = 556 Seeds)
      </text>

      <g
        transform="translate(274, 53)"
        onClick={() => setShowExpected((prev) => !prev)}
        style={{ cursor: 'pointer' }}
      >
        <rect x="0" y="0" width="128" height="20" rx="6" fill={showExpected ? '#0f766e' : '#f1f5f9'} stroke="#cbd5e1" />
        <text x="64" y="13.5" textAnchor="middle" className={`text-[8.5px] font-bold ${showExpected ? 'fill-white' : 'fill-slate-700'}`}>
          {showExpected ? 'Hide Expected (9:3:3:1)' : 'Compute 9:3:3:1 Expected'}
        </text>
      </g>

      {/* Legend */}
      <rect x="42" y="79" width="10" height="8" rx="2" fill="#0f766e" />
      <text x="56" y="86.5" className="fill-slate-700 text-[8.5px] font-semibold">
        Observed (Mendel)
      </text>
      {showExpected && (
        <g>
          <rect x="164" y="79" width="10" height="8" rx="2" fill="#f59e0b" />
          <text x="178" y="86.5" className="fill-slate-700 text-[8.5px] font-semibold">
            Expected = (Ratio/16) × 556
          </text>
        </g>
      )}

      {/* 4 Category Comparison Rows */}
      {MENDEL_556_DATA.map((row, idx) => {
        const y = 102 + idx * 54;
        const maxBar = 186;
        const obsW = (row.obs / 340) * maxBar;
        const expW = (row.exp / 340) * maxBar;
        const diff = (row.obs - row.exp).toFixed(2);
        const diffLabel = row.obs >= row.exp ? `+${diff}` : diff;

        return (
          <g key={row.id} transform={`translate(40, ${y})`}>
            <PeaSeed cx={12} cy={20} r={10} round={row.round} yellow={row.yellow} />
            <text x="30" y="15" className="fill-slate-900 text-[9.8px] font-bold">
              {row.label} ({row.ratioNum}/16)
            </text>
            <text x="30" y="30" className="fill-slate-500 font-mono text-[8.5px]">
              Obs: {row.obs} {showExpected ? `| Exp: ${row.exp.toFixed(2)} (${diffLabel})` : ''}
            </text>

            {/* Bars */}
            <rect x="178" y="6" width={maxBar} height="11" rx="5" fill="#f1f5f9" />
            <rect x="178" y="6" width={obsW} height="11" rx="5" fill="#0f766e" />
            {showExpected && (
              <g>
                <rect x="178" y="21" width={maxBar} height="11" rx="5" fill="#f1f5f9" />
                <rect x="178" y="21" width={expW} height="11" rx="5" fill="#f59e0b" />
              </g>
            )}
          </g>
        );
      })}

      {/* Totals strip */}
      <rect x="40" y="314" width="360" height="20" rx="6" fill="#f8fafc" stroke="#cbd5e1" />
      <text x="220" y="327.5" textAnchor="middle" className="fill-slate-800 font-mono text-[9px] font-bold">
        Sum Observed = 556 | Sum Expected = 556.00 (Statistical Expectation)
      </text>

      {/* Right Panel: Interpretation & Knowledge Check */}
      <rect x="424" y="46" width="190" height="294" rx="14" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.5" />
      <text x="519" y="68" textAnchor="middle" className="fill-slate-800 text-[10.5px] font-bold">
        {preset === 'deviation' ? 'Why Counts Differ' : 'Data Interpretation'}
      </text>

      <rect x="436" y="82" width="166" height="82" rx="10" fill="#f0fdfa" stroke="#99f6e4" />
      <text x="519" y="100" textAnchor="middle" className="fill-teal-900 text-[9.2px] font-bold">
        Why .25 &amp; .75 Expected?
      </text>
      <text x="519" y="116" textAnchor="middle" className="fill-slate-700 text-[8.5px]">
        Expected counts are averages:
      </text>
      <text x="519" y="131" textAnchor="middle" className="fill-teal-800 font-mono text-[8.5px] font-bold">
        556 × (9/16) = 312.75
      </text>
      <text x="519" y="145" textAnchor="middle" className="fill-teal-800 font-mono text-[8.5px] font-bold">
        556 × (3/16) = 104.25
      </text>
      <text x="519" y="159" textAnchor="middle" className="fill-teal-800 font-mono text-[8.5px] font-bold">
        556 × (1/16) = 34.75
      </text>

      <rect x="436" y="174" width="166" height="60" rx="10" fill="#f8fafc" stroke="#cbd5e1" />
      <text x="519" y="192" textAnchor="middle" className="fill-slate-800 text-[9px] font-bold">
        Real seeds are whole numbers!
      </text>
      <text x="519" y="208" textAnchor="middle" className="fill-slate-600 text-[8.3px]">
        Random sampling causes small
      </text>
      <text x="519" y="221" textAnchor="middle" className="fill-slate-600 text-[8.3px]">
        ±2 to ±4 seed variations.
      </text>

      {/* Knowledge check */}
      <text x="519" y="254" textAnchor="middle" className="fill-slate-800 text-[9px] font-bold">
        Do 315, 108, 101, 32 disprove 9:3:3:1?
      </text>
      {[
        { id: 'no', label: 'No — Random Variation', ok: true },
        { id: 'yes', label: 'Yes — Must Be Exact', ok: false },
      ].map((ch, idx) => (
        <g
          key={ch.id}
          transform={`translate(436, ${264 + idx * 28})`}
          onClick={() => setAnswer(ch.id)}
          style={{ cursor: 'pointer' }}
        >
          <rect
            x="0"
            y="0"
            width="166"
            height="22"
            rx="6"
            fill={answer === ch.id ? (ch.ok ? '#0f766e' : '#dc2626') : '#f1f5f9'}
            stroke="#cbd5e1"
          />
          <text
            x="83"
            y="14.5"
            textAnchor="middle"
            className={`text-[8.6px] font-bold ${answer === ch.id ? 'fill-white' : 'fill-slate-700'}`}
          >
            {ch.label}
          </text>
        </g>
      ))}
      {answer && (
        <text x="519" y="330" textAnchor="middle" className={`text-[8.4px] font-bold ${answer === 'no' ? 'fill-teal-700' : 'fill-rose-700'}`}>
          {answer === 'no'
            ? 'Correct! Observed counts match 9:3:3:1 closely.'
            : 'Expected ratios are statistical averages.'}
        </text>
      )}
    </LabCanvas>
  );
}
