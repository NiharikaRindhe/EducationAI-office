import { useState } from 'react';
import { HeatWave, LabCanvas, Thermometer } from '../../Chapter01/sims/LabPrimitives';
import { clamp01, SEED_POINTS_24 } from '../../Chapter01/sims/labMath';
import earlobeImg from '../assets/earlobe_types.webp';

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

// =====================================================================
// CH08-SIM-01: Variation Across Generations (Fig. 8.1)
// =====================================================================
const GEN_TREE_NODES = [
  { id: 'n0', g: 0, x: 320, y: 74, parent: null, markers: ['#0f766e'], newMarker: null, tag: 'Ancestor' },
  { id: 'n1a', g: 1, x: 186, y: 140, parent: 'n0', markers: ['#0f766e'], newMarker: null, tag: 'Exact Copy' },
  { id: 'n1b', g: 1, x: 454, y: 140, parent: 'n0', markers: ['#0f766e', '#0284c7'], newMarker: '#0284c7', tag: '+ Var B' },
  { id: 'n2a', g: 2, x: 112, y: 208, parent: 'n1a', markers: ['#0f766e'], newMarker: null, tag: 'Same' },
  { id: 'n2b', g: 2, x: 256, y: 208, parent: 'n1a', markers: ['#0f766e', '#d97706'], newMarker: '#d97706', tag: '+ Var Y' },
  { id: 'n2c', g: 2, x: 386, y: 208, parent: 'n1b', markers: ['#0f766e', '#0284c7'], newMarker: null, tag: 'Inherited B' },
  { id: 'n2d', g: 2, x: 526, y: 208, parent: 'n1b', markers: ['#0f766e', '#0284c7', '#e11d48'], newMarker: '#e11d48', tag: '+ Var R' },
  { id: 'n3a', g: 3, x: 76, y: 278, parent: 'n2a', markers: ['#0f766e'], newMarker: null, tag: 'Same' },
  { id: 'n3b', g: 3, x: 154, y: 278, parent: 'n2a', markers: ['#0f766e', '#16a34a'], newMarker: '#16a34a', tag: '+ Var G' },
  { id: 'n3c', g: 3, x: 256, y: 278, parent: 'n2b', markers: ['#0f766e', '#d97706'], newMarker: null, tag: 'Inherited Y' },
  { id: 'n3d', g: 3, x: 356, y: 278, parent: 'n2c', markers: ['#0f766e', '#0284c7'], newMarker: null, tag: 'Inherited B' },
  { id: 'n3e', g: 3, x: 438, y: 278, parent: 'n2c', markers: ['#0f766e', '#0284c7', '#7c3aed'], newMarker: '#7c3aed', tag: '+ Var P' },
  { id: 'n3f', g: 3, x: 536, y: 278, parent: 'n2d', markers: ['#0f766e', '#0284c7', '#e11d48'], newMarker: null, tag: 'Inherited B+R' },
];

function getAncestorChain(nodeId) {
  const chain = new Set();
  let cur = GEN_TREE_NODES.find((n) => n.id === nodeId);
  while (cur) {
    chain.add(cur.id);
    cur = cur.parent ? GEN_TREE_NODES.find((n) => n.id === cur.parent) : null;
  }
  return chain;
}

export function Sim01VariationGenerations({ preset = 'copying', values = {} }) {
  const gen = Math.max(0, Math.min(3, Math.round(values.gen ?? 3)));
  const exact = preset === 'exact';
  const [selectedId, setSelectedId] = useState('n3e');
  const [extraCopyVar, setExtraCopyVar] = useState(true);
  const [prediction, setPrediction] = useState(null);

  const activeNode = GEN_TREE_NODES.find((n) => n.id === selectedId && n.g <= gen) || GEN_TREE_NODES[0];
  const chain = getAncestorChain(activeNode.id);

  return (
    <LabCanvas showBench={false}>
      <HeaderBanner
        title={
          exact
            ? 'Hypothetical Zero-Error Copying (No Variations Added)'
            : 'Fig. 8.1 Branching Lineage: Click Any Organism to Trace Ancestral Markers'
        }
      />

      <rect x="26" y="44" width="588" height="260" rx="14" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.5" />

      {/* Toggle illustrative copying variation */}
      {!exact && (
        <g
          transform="translate(422, 52)"
          onClick={() => setExtraCopyVar((v) => !v)}
          style={{ cursor: 'pointer' }}
        >
          <rect x="0" y="0" width="180" height="20" rx="6" fill={extraCopyVar ? '#0f766e' : '#f1f5f9'} stroke="#cbd5e1" />
          <text x="90" y="13.5" textAnchor="middle" className={`text-[8.5px] font-bold ${extraCopyVar ? 'fill-white' : 'fill-slate-700'}`}>
            {extraCopyVar ? 'Copying Variation: ON' : 'Copying Variation: PAUSED'}
          </text>
        </g>
      )}

      {/* Generation labels */}
      {[0, 1, 2, 3].map((row) => (
        <text
          key={row}
          x="40"
          y={78 + row * 67}
          className={row <= gen ? 'fill-slate-700 font-mono text-[9.5px] font-bold' : 'fill-slate-300 font-mono text-[9.5px]'}
        >
          Gen {row}
        </text>
      ))}

      {/* Lineage edges */}
      {GEN_TREE_NODES.filter((n) => n.g > 0 && n.g <= gen).map((n) => {
        const p = GEN_TREE_NODES.find((m) => m.id === n.parent);
        const inChain = chain.has(n.id) && chain.has(p.id);
        return (
          <line
            key={`edge-${n.id}`}
            x1={p.x}
            y1={p.y + 15}
            x2={n.x}
            y2={n.y - 15}
            stroke={inChain ? '#0f766e' : '#cbd5e1'}
            strokeWidth={inChain ? 2.6 : 1.6}
          />
        );
      })}

      {/* Organism nodes with segmented trait markers */}
      {GEN_TREE_NODES.filter((n) => n.g <= gen).map((n) => {
        const showVars = !exact && extraCopyVar;
        const markers = showVars ? n.markers : ['#0f766e'];
        const isSelected = activeNode.id === n.id;
        const inChain = chain.has(n.id);

        return (
          <g
            key={n.id}
            transform={`translate(${n.x}, ${n.y})`}
            onClick={() => setSelectedId(n.id)}
            style={{ cursor: 'pointer' }}
          >
            <ellipse
              cx="0"
              cy="0"
              rx="28"
              ry="15"
              fill={isSelected ? '#f0fdfa' : '#f8fafc'}
              stroke={isSelected ? '#0f766e' : inChain ? '#14b8a6' : '#94a3b8'}
              strokeWidth={isSelected ? 2.4 : 1.6}
            />
            {/* Symbolic marker bands inside cell */}
            {markers.map((col, idx) => {
              const w = 34 / markers.length;
              return (
                <rect
                  key={idx}
                  x={-17 + idx * w}
                  y="-4"
                  width={Math.max(5, w - 1.5)}
                  height="8"
                  rx="2.5"
                  fill={col}
                />
              );
            })}
            <text x="0" y="26" textAnchor="middle" className="fill-slate-600 text-[8.3px] font-semibold">
              {showVars ? n.tag : n.g === 0 ? 'Ancestor' : 'Exact Copy'}
            </text>
          </g>
        );
      })}

      {/* Bottom explanation + retained prediction check */}
      <rect x="26" y="310" width="588" height="36" rx="10" fill="#f0fdfa" stroke="#99f6e4" />
      <text x="38" y="325" className="fill-teal-900 text-[8.8px] font-bold">
        Trace ({activeNode.tag}):
      </text>
      <text x="38" y="338" className="fill-slate-700 text-[8.4px]">
        {!exact && extraCopyVar
          ? 'Keep ancestral markers + rare new ones.'
          : 'Zero-error copy: identical markers.'}
      </text>

      <text x="366" y="324" className="fill-slate-800 text-[8.3px] font-bold">
        Why similar yet not identical?
      </text>
      {[
        { id: 'both', label: 'Inherited + Rare Copying Var', ok: true },
        { id: 'all', label: 'Every Division Mutates', ok: false },
      ].map((ch, idx) => (
        <g
          key={ch.id}
          transform={`translate(${366 + idx * 124}, 328)`}
          onClick={() => setPrediction(ch.id)}
          style={{ cursor: 'pointer' }}
        >
          <rect
            x="0"
            y="0"
            width="118"
            height="14"
            rx="4"
            fill={prediction === ch.id ? (ch.ok ? '#0f766e' : '#dc2626') : '#ffffff'}
            stroke="#cbd5e1"
          />
          <text
            x="59"
            y="10"
            textAnchor="middle"
            className={`text-[7.5px] font-bold ${prediction === ch.id ? 'fill-white' : 'fill-slate-700'}`}
          >
            {ch.label}
          </text>
        </g>
      ))}
    </LabCanvas>
  );
}

// =====================================================================
// CH08-SIM-02: Asexual versus Sexual Variation
// =====================================================================
function GeneRibbon({ x, y, cols, label, highlight, onClick }) {
  return (
    <g transform={`translate(${x}, ${y})`} onClick={onClick} style={onClick ? { cursor: 'pointer' } : undefined}>
      <ellipse
        cx="0"
        cy="0"
        rx="28"
        ry="15"
        fill={highlight ? '#f0fdfa' : '#ffffff'}
        stroke={highlight ? '#0f766e' : '#94a3b8'}
        strokeWidth={highlight ? 2.2 : 1.5}
      />
      {cols.map((col, idx) => (
        <rect key={idx} x={-18 + idx * 19} y="-5" width="16" height="10" rx="3" fill={col} />
      ))}
      {label && (
        <text x="0" y="26" textAnchor="middle" className="fill-slate-600 font-mono text-[8.5px] font-bold">
          {label}
        </text>
      )}
    </g>
  );
}

const SEXUAL_ROUNDS = [
  [
    { cols: ['#0f766e', '#d97706'], tag: 'A1 + B2', note: 'New Mix!' },
    { cols: ['#0284c7', '#7c3aed'], tag: 'A2 + B1', note: 'New Mix!' },
    { cols: ['#0f766e', '#d97706'], tag: 'A1 + B2', note: 'Repeat Combo' },
    { cols: ['#0284c7', '#d97706'], tag: 'A2 + B2', note: 'Parent 2 Set' },
  ],
  [
    { cols: ['#0f766e', '#7c3aed'], tag: 'A1 + B1', note: 'Parent 1 Set' },
    { cols: ['#0284c7', '#7c3aed'], tag: 'A2 + B1', note: 'New Mix!' },
    { cols: ['#0f766e', '#d97706'], tag: 'A1 + B2', note: 'New Mix!' },
    { cols: ['#0284c7', '#7c3aed'], tag: 'A2 + B1', note: 'Repeat Combo' },
  ],
];

export function Sim02AsexualVsSexualVar({ preset = 'compare' }) {
  const [round, setRound] = useState(0);
  const [tracedIdx, setTracedIdx] = useState(0);
  const [prediction, setPrediction] = useState(null);

  const sexualOffspring = SEXUAL_ROUNDS[round % SEXUAL_ROUNDS.length];
  const asexualOffspring = [
    { cols: ['#0f766e', '#7c3aed'], tag: 'A1 + B1', note: 'Identical Copy' },
    { cols: ['#0f766e', '#7c3aed'], tag: 'A1 + B1', note: 'Identical Copy' },
    { cols: ['#0f766e', '#e11d48'], tag: 'A1 + B1*', note: 'Copying Diff' },
    { cols: ['#0f766e', '#7c3aed'], tag: 'A1 + B1', note: 'Identical Copy' },
  ];

  return (
    <LabCanvas showBench={false}>
      <HeaderBanner title="Asexual Copying vs Sexual Parental Recombination (Tap Offspring to Trace Origin)" />

      {/* Left Card: Asexual */}
      {preset !== 'sexual' && (
        <g>
          <rect
            x="26"
            y="46"
            width={preset === 'asexual' ? 588 : 284}
            height="244"
            rx="14"
            fill="#ffffff"
            stroke="#cbd5e1"
            strokeWidth="1.5"
          />
          <text
            x={preset === 'asexual' ? 320 : 168}
            y="67"
            textAnchor="middle"
            className="fill-teal-800 text-[10.5px] font-bold"
          >
            Asexual Reproduction (Single Parent)
          </text>
          <GeneRibbon
            x={preset === 'asexual' ? 320 : 168}
            y={104}
            cols={['#0f766e', '#7c3aed']}
            label="Parent (A1 + B1)"
            highlight
          />
          {asexualOffspring.map((off, idx) => {
            const ox = preset === 'asexual' ? 110 + idx * 140 : 62 + idx * 70;
            return (
              <g key={idx}>
                <line
                  x1={preset === 'asexual' ? 320 : 168}
                  y1={120}
                  x2={ox}
                  y2={176}
                  stroke={idx === 2 ? '#e11d48' : '#cbd5e1'}
                  strokeWidth={idx === 2 ? 2 : 1.4}
                />
                <GeneRibbon
                  x={ox}
                  y={192}
                  cols={off.cols}
                  label={off.tag}
                  highlight={idx === 2}
                />
                <text
                  x={ox}
                  y={236}
                  textAnchor="middle"
                  className={`text-[8px] font-bold ${idx === 2 ? 'fill-rose-700' : 'fill-slate-500'}`}
                >
                  {off.note}
                </text>
              </g>
            );
          })}
          <text
            x={preset === 'asexual' ? 320 : 168}
            y="272"
            textAnchor="middle"
            className="fill-slate-600 text-[8.8px] font-semibold"
          >
            Mostly similar, yet copying differences (A1+B1*) CAN arise.
          </text>
        </g>
      )}

      {/* Right Card: Sexual */}
      {preset !== 'asexual' && (
        <g>
          <rect
            x={preset === 'sexual' ? 26 : 330}
            y="46"
            width={preset === 'sexual' ? 588 : 284}
            height="244"
            rx="14"
            fill="#ffffff"
            stroke="#cbd5e1"
            strokeWidth="1.5"
          />
          <text
            x={preset === 'sexual' ? 320 : 426}
            y="67"
            textAnchor="middle"
            className="fill-sky-800 text-[10.5px] font-bold"
          >
            {preset === 'sexual' ? 'Sexual Reproduction (Two Parents Combine)' : 'Sexual (Two Parents Combine)'}
          </text>

          <g
            transform={`translate(${preset === 'sexual' ? 496 : 526}, 54)`}
            onClick={() => setRound((r) => r + 1)}
            style={{ cursor: 'pointer' }}
          >
            <rect x="0" y="0" width="76" height="19" rx="6" fill="#0f766e" />
            <text x="38" y="12.5" textAnchor="middle" className="fill-white text-[8.2px] font-bold">
              New Offspring
            </text>
          </g>

          <GeneRibbon
            x={preset === 'sexual' ? 220 : 410}
            y={104}
            cols={['#0f766e', '#7c3aed']}
            label="P1 (A1+B1)"
            highlight
          />
          <GeneRibbon
            x={preset === 'sexual' ? 420 : 534}
            y={104}
            cols={['#0284c7', '#d97706']}
            label="P2 (A2+B2)"
            highlight
          />

          {sexualOffspring.map((off, idx) => {
            const ox = preset === 'sexual' ? 110 + idx * 140 : 366 + idx * 70;
            const active = tracedIdx === idx;
            return (
              <g key={idx}>
                <line
                  x1={preset === 'sexual' ? 220 : 410}
                  y1={120}
                  x2={ox}
                  y2={176}
                  stroke={active ? '#0f766e' : '#e2e8f0'}
                  strokeWidth={active ? 2 : 1.2}
                />
                <line
                  x1={preset === 'sexual' ? 420 : 534}
                  y1={120}
                  x2={ox}
                  y2={176}
                  stroke={active ? '#0284c7' : '#e2e8f0'}
                  strokeWidth={active ? 2 : 1.2}
                />
                <GeneRibbon
                  x={ox}
                  y={192}
                  cols={off.cols}
                  label={off.tag}
                  highlight={active}
                  onClick={() => setTracedIdx(idx)}
                />
                <text
                  x={ox}
                  y={236}
                  textAnchor="middle"
                  className={`text-[8px] font-bold ${off.note === 'New Mix!' ? 'fill-teal-700' : 'fill-slate-500'}`}
                >
                  {off.note}
                </text>
              </g>
            );
          })}
          <text
            x={preset === 'sexual' ? 320 : 472}
            y="272"
            textAnchor="middle"
            className="fill-slate-600 text-[8.8px] font-semibold"
          >
            Combines existing variants; not all sexual offspring differ.
          </text>
        </g>
      )}

      {/* Bottom Knowledge Check */}
      <rect x="26" y="298" width="588" height="44" rx="10" fill="#f0fdfa" stroke="#99f6e4" />
      <text x="42" y="317" className="fill-teal-900 text-[9.5px] font-bold">
        Knowledge Check: Can asexual offspring vary?
      </text>
      <text x="42" y="332" className="fill-slate-600 text-[8.4px]">
        {prediction === 'yes'
          ? 'Correct! Copying differences can arise in asexual reproduction too.'
          : prediction === 'no'
            ? 'Not identical always — rare copying differences can still occur.'
            : 'Choose an answer to verify your reasoning.'}
      </text>
      {[
        { id: 'yes', label: 'Yes (Copying Differences)', ok: true },
        { id: 'no', label: 'No (Always Identical)', ok: false },
      ].map((ch, idx) => (
        <g
          key={ch.id}
          transform={`translate(${330 + idx * 140}, 308)`}
          onClick={() => setPrediction(ch.id)}
          style={{ cursor: 'pointer' }}
        >
          <rect
            x="0"
            y="0"
            width="132"
            height="24"
            rx="6"
            fill={prediction === ch.id ? (ch.ok ? '#0f766e' : '#dc2626') : '#ffffff'}
            stroke="#cbd5e1"
          />
          <text
            x="66"
            y="15.5"
            textAnchor="middle"
            className={`text-[8.5px] font-bold ${prediction === ch.id ? 'fill-white' : 'fill-slate-700'}`}
          >
            {ch.label}
          </text>
        </g>
      ))}
    </LabCanvas>
  );
}

// =====================================================================
// CH08-SIM-03: Heat-resistant Bacteria and Environmental Advantage
// =====================================================================
function BacteriumSprite({ x, y, tolerant, alive, rot = 0 }) {
  return (
    <g transform={`translate(${x}, ${y}) rotate(${rot})`} opacity={alive ? 1 : 0.25}>
      <rect
        x="-12"
        y="-5"
        width="24"
        height="10"
        rx="5"
        fill={tolerant ? '#fed7aa' : '#ccfbf1'}
        stroke={tolerant ? '#ea580c' : '#0f766e'}
        strokeWidth="1.6"
        strokeDasharray={alive ? undefined : '2 2'}
      />
      {tolerant && <circle cx="5" cy="0" r="2.6" fill="#c2410c" />}
      {!alive && (
        <path d="M -5 -4 L 5 4 M 5 -4 L -5 4" stroke="#dc2626" strokeWidth="1.4" />
      )}
    </g>
  );
}

export function Sim03HeatBacteriaAdvantage({ preset = 'mixed', values = {} }) {
  const heat = clamp01((values.heat ?? 75) / 100);
  const gen = Math.max(0, Math.min(3, Math.round(values.gen ?? 2)));
  const [prediction, setPrediction] = useState(null);

  if (preset === 'cool_return') {
    return (
      <LabCanvas showBench={false}>
        <HeaderBanner title="Trait Advantage Depends on Environment (Normal vs Heated Setting)" />

        {/* Normal condition */}
        <rect x="26" y="48" width="286" height="244" rx="14" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.5" />
        <text x="169" y="70" textAnchor="middle" className="fill-sky-800 text-[10.5px] font-bold">
          Normal Environment (No Heat Stress)
        </text>
        <circle cx="169" cy="156" r="66" fill="#f0f9ff" stroke="#7dd3fc" strokeWidth="2.5" />
        {SEED_POINTS_24.slice(0, 14).map(([px, py], i) => {
          const tol = i < 2;
          return (
            <BacteriumSprite
              key={i}
              x={116 + px * 106}
              y={104 + py * 104}
              tolerant={tol}
              alive
              rot={(i * 37) % 180}
            />
          );
        })}
        <text x="169" y="246" textAnchor="middle" className="fill-slate-700 text-[9.5px] font-semibold">
          Both variants survive; heat-tolerance gives NO edge here.
        </text>
        <text x="169" y="264" textAnchor="middle" className="fill-slate-500 text-[8.6px]">
          (Maintaining heat-shield proteins may even carry a slight cost.)
        </text>

        {/* Heated condition */}
        <rect x="328" y="48" width="286" height="244" rx="14" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.5" />
        <text x="471" y="70" textAnchor="middle" className="fill-amber-800 text-[10.5px] font-bold">
          Heated Environment (Heat Stress)
        </text>
        <circle cx="471" cy="156" r="66" fill="#fff7ed" stroke="#fdba74" strokeWidth="2.5" />
        {SEED_POINTS_24.slice(0, 14).map(([px, py], i) => {
          const tol = i >= 3;
          return (
            <BacteriumSprite
              key={i}
              x={418 + px * 106}
              y={104 + py * 104}
              tolerant={tol}
              alive={tol}
              rot={(i * 41) % 180}
            />
          );
        })}
        <text x="471" y="246" textAnchor="middle" className="fill-amber-900 text-[9.5px] font-semibold">
          Pre-existing tolerant bacteria survive &amp; reproduce.
        </text>
        <text x="471" y="264" textAnchor="middle" className="fill-slate-500 text-[8.6px]">
          Advantage depends on environmental conditions!
        </text>

        <rect x="26" y="302" width="588" height="36" rx="10" fill="#f0fdfa" stroke="#99f6e4" />
        <text x="320" y="324" textAnchor="middle" className="fill-teal-900 text-[9.5px] font-bold">
          Key Idea: Selection acts on pre-existing variation — not every variation is helpful in every setting.
        </text>
      </LabCanvas>
    );
  }

  const hasTolerant = preset === 'mixed';
  const heated = heat >= 0.55;
  const count = 16;

  // Deterministic composition across selection + reproduction generations
  const tolerantFraction = !hasTolerant ? 0 : heated ? [0.25, 0.5, 0.75, 0.94][gen] : 0.25;
  const tolerantCount = Math.round(count * tolerantFraction);

  const cells = SEED_POINTS_24.slice(0, count).map(([px, py], idx) => {
    const isTolerant = idx < tolerantCount;
    const alive = heated ? isTolerant : true;
    return { x: 148 + px * 172, y: 88 + py * 156, isTolerant, alive, rot: (idx * 43) % 180 };
  });
  const aliveCount = cells.filter((c) => c.alive).length;

  return (
    <LabCanvas showBench={false}>
      <HeaderBanner
        title={
          hasTolerant
            ? `Fictional Bacteria Colony (With Pre-Existing Heat-Tolerant Variant, Gen ${gen})`
            : `Uniform Colony (No Heat-Tolerant Variant Present, Gen ${gen})`
        }
      />

      {/* Left: Qualitative Thermometer + Heat Waves */}
      <rect x="26" y="46" width="84" height="252" rx="14" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.5" />
      <Thermometer
        x={68}
        y={72}
        level={0.18 + heat * 0.76}
        showTicks={false}
        label={heated ? 'Heated' : 'Normal'}
      />
      {heated && <HeatWave x={68} y={248} intensity={heat} />}

      {/* Center: Petri Habitat */}
      <rect x="122" y="46" width="234" height="252" rx="14" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.5" />
      <circle
        cx="239"
        cy="166"
        r="98"
        fill={heated ? '#fff7ed' : '#f0fdfa'}
        stroke={heated ? '#fb923c' : '#5eead4'}
        strokeWidth="3"
      />
      {cells.map((c, i) => (
        <BacteriumSprite key={i} x={c.x} y={c.y} tolerant={c.isTolerant} alive={c.alive} rot={c.rot} />
      ))}
      <text x="239" y="284" textAnchor="middle" className="fill-slate-700 font-mono text-[9.5px] font-bold">
        Surviving: {aliveCount}/{count} ({tolerantCount} Tolerant)
      </text>

      {/* Right: Population Bar & Knowledge Check */}
      <rect x="368" y="46" width="246" height="252" rx="14" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.5" />
      <text x="491" y="68" textAnchor="middle" className="fill-slate-800 text-[10.5px] font-bold">
        Population Composition
      </text>

      <text x="384" y="96" className="fill-amber-800 text-[9px] font-bold">
        Heat-Tolerant Variant (Orange)
      </text>
      <rect x="384" y="102" width="214" height="14" rx="7" fill="#f1f5f9" />
      <rect x="384" y="102" width={214 * (tolerantCount / count)} height="14" rx="7" fill="#ea580c" />

      <text x="384" y="138" className="fill-teal-800 text-[9px] font-bold">
        Heat-Sensitive Type (Teal)
      </text>
      <rect x="384" y="144" width="214" height="14" rx="7" fill="#f1f5f9" />
      <rect
        x="384"
        y="144"
        width={214 * ((heated ? 0 : count - tolerantCount) / count)}
        height="14"
        rx="7"
        fill="#0f766e"
      />

      <rect x="384" y="174" width="214" height="52" rx="8" fill="#f8fafc" stroke="#cbd5e1" />
      <text x="491" y="193" textAnchor="middle" className="fill-slate-800 text-[8.8px] font-bold">
        {heated
          ? hasTolerant
            ? 'Heat kills sensitive cells; tolerant survivors multiply.'
            : 'No tolerant variant existed → population collapses.'
          : 'Normal setting: all bacteria survive equally.'}
      </text>
      <text x="491" y="212" textAnchor="middle" className="fill-slate-500 text-[8.2px]">
        (Qualitative teaching model — not real growth rates)
      </text>

      {/* Prediction Check */}
      <text x="491" y="244" textAnchor="middle" className="fill-slate-800 text-[8.8px] font-bold">
        Did heat deliberately create the trait?
      </text>
      {[
        { id: 'no', label: 'No — Existing Variation', ok: true },
        { id: 'yes', label: 'Yes — Heat Created It', ok: false },
      ].map((ch, idx) => (
        <g
          key={ch.id}
          transform={`translate(${384 + idx * 109}, 254)`}
          onClick={() => setPrediction(ch.id)}
          style={{ cursor: 'pointer' }}
        >
          <rect
            x="0"
            y="0"
            width="105"
            height="24"
            rx="6"
            fill={prediction === ch.id ? (ch.ok ? '#0f766e' : '#dc2626') : '#f1f5f9'}
            stroke="#cbd5e1"
          />
          <text
            x="52.5"
            y="15"
            textAnchor="middle"
            className={`text-[8px] font-bold ${prediction === ch.id ? 'fill-white' : 'fill-slate-700'}`}
          >
            {ch.label}
          </text>
        </g>
      ))}

      {/* Bottom Summary Strip */}
      <rect x="26" y="306" width="588" height="34" rx="10" fill="#f0fdfa" stroke="#99f6e4" />
      <text x="320" y="327" textAnchor="middle" className="fill-teal-900 text-[9.5px] font-bold">
        {prediction === 'no'
          ? 'Correct! Heat selected an existing variant — advantage depends on environment.'
          : prediction === 'yes'
            ? 'Check the "All Heat-Sensitive" preset: heat cannot invent a missing variant!'
            : 'Adjust Temperature Stress & Generations, then answer the check above.'}
      </text>
    </LabCanvas>
  );
}

// =====================================================================
// CH08-SIM-04: Trait Frequency and Ancestry
// =====================================================================
export function Sim04TraitFrequencyAncestry({ preset = 'a_first', values = {} }) {
  const gen = Math.max(1, Math.min(8, Math.round(values.gen ?? 6)));
  const advantage = clamp01((values.advantage ?? 0) / 100);
  const [answer, setAnswer] = useState(null);

  if (preset === 'evidence') {
    return (
      <LabCanvas showBench={false}>
        <HeaderBanner title="In-Text Question: Does 60% Trait A vs 10% Trait B Prove Which Arose First?" />
        <rect x="26" y="48" width="286" height="228" rx="14" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.5" />
        <text x="169" y="72" textAnchor="middle" className="fill-teal-800 text-[10.5px] font-bold">
          Case 1: Comparable Survival &amp; Chance
        </text>
        <rect x="52" y="92" width="234" height="22" rx="8" fill="#f1f5f9" />
        <rect x="52" y="92" width={234 * 0.6} height="22" rx="8" fill="#0f766e" />
        <text x="62" y="107" className="fill-white font-mono text-[9.5px] font-bold">
          Trait A: 60% (Older)
        </text>
        <rect x="52" y="126" width="234" height="22" rx="8" fill="#f1f5f9" />
        <rect x="52" y="126" width={234 * 0.1} height="22" rx="8" fill="#d97706" />
        <text x="86" y="141" className="fill-slate-800 font-mono text-[9.5px] font-bold">
          Trait B: 10% (Newer)
        </text>
        <text x="169" y="178" textAnchor="middle" className="fill-slate-700 text-[9.2px] font-semibold">
          Under equal survival, an older neutral trait
        </text>
        <text x="169" y="194" textAnchor="middle" className="fill-slate-700 text-[9.2px] font-semibold">
          has had more generations to spread → Clue!
        </text>

        <rect x="328" y="48" width="286" height="228" rx="14" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.5" />
        <text x="471" y="72" textAnchor="middle" className="fill-amber-800 text-[10.5px] font-bold">
          Case 2: Newer Trait With Selection Edge
        </text>
        <rect x="354" y="92" width="234" height="22" rx="8" fill="#f1f5f9" />
        <rect x="354" y="92" width={234 * 0.25} height="22" rx="8" fill="#0f766e" />
        <text x="424" y="107" className="fill-slate-800 font-mono text-[9.5px] font-bold">
          Trait A: 25% (Older)
        </text>
        <rect x="354" y="126" width="234" height="22" rx="8" fill="#f1f5f9" />
        <rect x="354" y="126" width={234 * 0.65} height="22" rx="8" fill="#d97706" />
        <text x="364" y="141" className="fill-white font-mono text-[9.5px] font-bold">
          Trait B: 65% (+Edge)
        </text>
        <text x="471" y="178" textAnchor="middle" className="fill-slate-700 text-[9.2px] font-semibold">
          Selection or random drift can boost a newer trait
        </text>
        <text x="471" y="194" textAnchor="middle" className="fill-slate-700 text-[9.2px] font-semibold">
          above an older trait → Frequency ≠ Certain Proof!
        </text>

        {/* Knowledge check */}
        <rect x="26" y="288" width="588" height="52" rx="10" fill="#f0fdfa" stroke="#99f6e4" />
        <text x="42" y="308" className="fill-teal-900 text-[9.5px] font-bold">
          Does 60% vs 10% prove Trait A arose earlier?
        </text>
        <text x="42" y="325" className="fill-slate-600 text-[8.5px]">
          {answer === 'clue'
            ? 'Correct! Conditional clue if survival is comparable.'
            : answer === 'proof'
              ? 'Not proof — selection/drift can flip ratios.'
              : 'Pick the valid scientific conclusion.'}
        </text>
        {[
          { id: 'clue', label: 'No — Conditional Clue Only', ok: true },
          { id: 'proof', label: 'Yes — Proves A Is Older', ok: false },
        ].map((ch, idx) => (
          <g
            key={ch.id}
            transform={`translate(${326 + idx * 144}, 302)`}
            onClick={() => setAnswer(ch.id)}
            style={{ cursor: 'pointer' }}
          >
            <rect
              x="0"
              y="0"
              width="136"
              height="26"
              rx="6"
              fill={answer === ch.id ? (ch.ok ? '#0f766e' : '#dc2626') : '#ffffff'}
              stroke="#cbd5e1"
            />
            <text
              x="68"
              y="16.5"
              textAnchor="middle"
              className={`text-[8.3px] font-bold ${answer === ch.id ? 'fill-white' : 'fill-slate-700'}`}
            >
              {ch.label}
            </text>
          </g>
        ))}
      </LabCanvas>
    );
  }

  const bFirst = preset === 'b_first';
  // Deterministic frequencies across generations 1..8
  let pctA = bFirst ? Math.min(35, 10 + (gen > 2 ? (gen - 2) * 5 : 0)) : Math.min(60, 15 + gen * 7.5);
  let pctB = bFirst ? Math.min(75, 15 + gen * 8) : Math.min(20, gen >= 4 ? (gen - 3) * 3 : 0);
  if (advantage > 0) {
    pctB = Math.min(85, Math.round(pctB + advantage * gen * 8));
    if (pctA + pctB > 95) pctA = Math.max(5, 95 - pctB);
  }
  pctA = Math.round(pctA);
  pctB = Math.round(pctB);
  const countA = Math.round((pctA / 100) * 20);
  const countB = Math.min(20 - countA, Math.round((pctB / 100) * 20));

  return (
    <LabCanvas showBench={false}>
      <HeaderBanner
        title={
          bFirst
            ? `Reversed Order: Trait B Introduced Gen 1, Trait A Later (Gen ${gen})`
            : `Standard Textbook Order: Trait A Gen 1, Trait B Gen 4 (Gen ${gen})`
        }
      />

      {/* Left: Population 20-organism grid */}
      <rect x="26" y="48" width="324" height="288" rx="14" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.5" />
      <text x="188" y="70" textAnchor="middle" className="fill-slate-800 text-[10.5px] font-bold">
        Population Snapshot (20 Individuals)
      </text>
      {Array.from({ length: 20 }, (_, i) => {
        const col = i % 5;
        const row = Math.floor(i / 5);
        const cx = 68 + col * 60;
        const cy = 112 + row * 48;
        const type = i < countA ? 'A' : i < countA + countB ? 'B' : 'base';
        return (
          <g key={i} transform={`translate(${cx}, ${cy})`}>
            <circle
              cx="0"
              cy="0"
              r="16"
              fill={type === 'A' ? '#ccfbf1' : type === 'B' ? '#fef3c7' : '#f1f5f9'}
              stroke={type === 'A' ? '#0f766e' : type === 'B' ? '#d97706' : '#94a3b8'}
              strokeWidth="1.8"
            />
            <text
              x="0"
              y="4"
              textAnchor="middle"
              className={`font-mono text-[10px] font-bold ${
                type === 'A' ? 'fill-teal-900' : type === 'B' ? 'fill-amber-900' : 'fill-slate-500'
              }`}
            >
              {type === 'base' ? '•' : type}
            </text>
          </g>
        );
      })}
      <text x="188" y="314" textAnchor="middle" className="fill-slate-600 text-[8.8px] font-semibold">
        {bFirst ? 'B arose earlier; A arose later.' : 'A arose earlier; B arose later (Gen 4).'}
      </text>

      {/* Right: Frequency Bars & Conditional Rule */}
      <rect x="364" y="48" width="250" height="288" rx="14" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.5" />
      <text x="489" y="70" textAnchor="middle" className="fill-slate-800 text-[10.5px] font-bold">
        Observed Trait Frequencies
      </text>

      <text x="380" y="106" className="fill-teal-800 text-[9.5px] font-bold">
        Trait A: {pctA}%
      </text>
      <rect x="380" y="114" width="218" height="18" rx="8" fill="#f1f5f9" />
      <rect x="380" y="114" width={218 * (pctA / 100)} height="18" rx="8" fill="#0f766e" />

      <text x="380" y="160" className="fill-amber-800 text-[9.5px] font-bold">
        Trait B: {pctB}% (Edge: {Math.round(advantage * 100)}%)
      </text>
      <rect x="380" y="168" width="218" height="18" rx="8" fill="#f1f5f9" />
      <rect x="380" y="168" width={218 * (pctB / 100)} height="18" rx="8" fill="#d97706" />

      <rect x="380" y="210" width="218" height="106" rx="10" fill="#f0fdfa" stroke="#99f6e4" />
      <text x="489" y="230" textAnchor="middle" className="fill-teal-900 text-[9.5px] font-bold">
        Interpretation Rule
      </text>
      <text x="489" y="248" textAnchor="middle" className="fill-slate-700 text-[8.6px]">
        {advantage > 0.2
          ? 'Notice! Even if Trait B arose later, a survival'
          : 'With comparable survival (0% edge), the older'}
      </text>
      <text x="489" y="263" textAnchor="middle" className="fill-slate-700 text-[8.6px]">
        {advantage > 0.2
          ? 'advantage makes B spread rapidly past A.'
          : 'trait tends to be more common across generations.'}
      </text>
      <text x="489" y="288" textAnchor="middle" className="fill-teal-800 text-[8.6px] font-bold">
        Frequency is a clue, NOT absolute proof.
      </text>
    </LabCanvas>
  );
}

// =====================================================================
// CH08-SIM-05: Inherited Traits Survey and Percentage Lab (Act 8.1, Fig 8.2)
// =====================================================================
const SURVEY_CARDS = [
  { id: 'c1', name: 'Student Card 1', family: 'Family A (Parent)', answer: 'free', desc: 'Rounded free lower lobe' },
  { id: 'c2', name: 'Student Card 2', family: 'Family A (Child)', answer: 'attached', desc: 'Slopes directly to cheek' },
  { id: 'c3', name: 'Student Card 3', family: 'Family B (Parent)', answer: 'uncertain', desc: 'Intermediate / unclear curve' },
  { id: 'c4', name: 'Student Card 4', family: 'Family B (Child)', answer: 'free', desc: 'Distinct free lobe' },
];

export function Sim05EarlobeSurveyLab({ preset = 'survey' }) {
  const [counts, setCounts] = useState({ free: 18, attached: 9, uncertain: 3 });
  const [cardPicks, setCardPicks] = useState({ c1: 'free', c2: null, c3: null, c4: null });
  const [quizAns, setQuizAns] = useState(null);

  const total = counts.free + counts.attached + counts.uncertain;
  const pct = (val) => (total > 0 ? ((val / total) * 100).toFixed(1) : '0.0');

  function adjust(key, delta) {
    setCounts((prev) => ({
      ...prev,
      [key]: Math.max(0, Math.min(60, prev[key] + delta)),
    }));
  }

  if (preset === 'sample_cmp') {
    const small = { free: 4, attached: 2, uncertain: 0, total: 6 };
    const large = { free: 36, attached: 18, uncertain: 6, total: 60 };
    return (
      <LabCanvas showBench={false}>
        <HeaderBanner title="Sample Size Comparison: Small Survey (N = 6) vs Larger Class Survey (N = 60)" />

        <rect x="26" y="48" width="286" height="236" rx="14" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.5" />
        <text x="169" y="70" textAnchor="middle" className="fill-amber-800 text-[10.5px] font-bold">
          Small Sample (N = 6 Fictional Cards)
        </text>
        <text x="48" y="102" className="fill-slate-700 font-mono text-[9.5px] font-bold">
          Free: {small.free}/6 ({((small.free / small.total) * 100).toFixed(1)}%)
        </text>
        <rect x="48" y="110" width="240" height="14" rx="7" fill="#f1f5f9" />
        <rect x="48" y="110" width={240 * (small.free / small.total)} height="14" rx="7" fill="#0f766e" />
        <text x="48" y="148" className="fill-slate-700 font-mono text-[9.5px] font-bold">
          Attached: {small.attached}/6 ({((small.attached / small.total) * 100).toFixed(1)}%)
        </text>
        <rect x="48" y="156" width="240" height="14" rx="7" fill="#f1f5f9" />
        <rect x="48" y="156" width={240 * (small.attached / small.total)} height="14" rx="7" fill="#0284c7" />
        <text x="169" y="212" textAnchor="middle" className="fill-slate-600 text-[9px] font-semibold">
          Just 1 card changes percentage by ±16.7%!
        </text>
        <text x="169" y="230" textAnchor="middle" className="fill-slate-500 text-[8.5px]">
          Small surveys swing wildly between groups.
        </text>

        <rect x="328" y="48" width="286" height="236" rx="14" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.5" />
        <text x="471" y="70" textAnchor="middle" className="fill-teal-800 text-[10.5px] font-bold">
          Larger Synthetic Sample (N = 60)
        </text>
        <text x="350" y="102" className="fill-slate-700 font-mono text-[9.5px] font-bold">
          Free: {large.free}/60 ({((large.free / large.total) * 100).toFixed(1)}%)
        </text>
        <rect x="350" y="110" width="240" height="14" rx="7" fill="#f1f5f9" />
        <rect x="350" y="110" width={240 * (large.free / large.total)} height="14" rx="7" fill="#0f766e" />
        <text x="350" y="148" className="fill-slate-700 font-mono text-[9.5px] font-bold">
          Attached: {large.attached}/60 ({((large.attached / large.total) * 100).toFixed(1)}%)
        </text>
        <rect x="350" y="156" width="240" height="14" rx="7" fill="#f1f5f9" />
        <rect x="350" y="156" width={240 * (large.attached / large.total)} height="14" rx="7" fill="#0284c7" />
        <text x="350" y="194" className="fill-slate-700 font-mono text-[9.5px] font-bold">
          Uncertain: {large.uncertain}/60 ({((large.uncertain / large.total) * 100).toFixed(1)}%)
        </text>
        <rect x="350" y="202" width="240" height="14" rx="7" fill="#f1f5f9" />
        <rect x="350" y="202" width={240 * (large.uncertain / large.total)} height="14" rx="7" fill="#d97706" />
        <text x="471" y="246" textAnchor="middle" className="fill-slate-600 text-[9px] font-semibold">
          Intermediate forms stay visible in real surveys.
        </text>

        <rect x="26" y="294" width="588" height="44" rx="10" fill="#f0fdfa" stroke="#99f6e4" />
        <text x="320" y="320" textAnchor="middle" className="fill-teal-900 text-[9.5px] font-bold">
          Remember: Even a large class percentage cannot prove single-gene dominance without controlled inheritance data.
        </text>
      </LabCanvas>
    );
  }

  if (preset === 'limits') {
    return (
      <LabCanvas showBench={false}>
        <HeaderBanner title="Fictional Family Cards & Why a Small Survey Cannot Prove Simple Dominance" />

        {/* Left: Earlobe reference diagram */}
        <rect x="26" y="48" width="256" height="234" rx="14" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.5" />
        <image
          href={earlobeImg}
          x="36"
          y="58"
          width="236"
          height="177"
          preserveAspectRatio="xMidYMid meet"
        />
        <circle cx={36 + 236 * 0.28} cy={58 + 177 * 0.65} r="14" fill="none" stroke="#0f766e" strokeWidth="2.2" />
        <circle cx={36 + 236 * 0.76} cy={58 + 177 * 0.62} r="14" fill="none" stroke="#0284c7" strokeWidth="2.2" />
        <text x="98" y="252" textAnchor="middle" className="fill-teal-800 text-[9.5px] font-bold">
          Free (Hanging)
        </text>
        <text x="218" y="252" textAnchor="middle" className="fill-sky-800 text-[9.5px] font-bold">
          Attached (Sloping)
        </text>
        <text x="154" y="270" textAnchor="middle" className="fill-slate-500 text-[8.2px]">
          Fig. 8.2 Schematic Reference (Intermediate shapes exist)
        </text>

        {/* Right: Family observations + limitations */}
        <rect x="294" y="48" width="320" height="234" rx="14" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.5" />
        <text x="454" y="70" textAnchor="middle" className="fill-slate-800 text-[10.5px] font-bold">
          Fictional Family Resemblance (No Genotype Inference)
        </text>
        {[
          '• Family 1: Both parents free → child free OR attached.',
          '• Family 2: One free, one attached → child intermediate.',
          '• Trait varies continuously across many individuals.',
          '• Never infer exact genotype from earlobe shape alone!',
        ].map((line, i) => (
          <text key={i} x="312" y={98 + i * 26} className="fill-slate-700 text-[9.2px] font-medium">
            {line}
          </text>
        ))}

        <rect x="310" y="206" width="288" height="62" rx="10" fill="#fffbeb" stroke="#fcd34d" />
        <text x="454" y="226" textAnchor="middle" className="fill-amber-900 text-[9.5px] font-bold">
          Scientific Guardrail (Activity 8.1)
        </text>
        <text x="454" y="244" textAnchor="middle" className="fill-slate-700 text-[8.5px]">
          Earlobe attachment is NOT a reliable single-gene Mendelian trait.
        </text>
        <text x="454" y="258" textAnchor="middle" className="fill-slate-700 text-[8.5px]">
          Small class counts show variation, not dominance rules.
        </text>

        {/* Knowledge check */}
        <rect x="26" y="292" width="588" height="48" rx="10" fill="#f0fdfa" stroke="#99f6e4" />
        <text x="40" y="312" className="fill-teal-900 text-[9px] font-bold">
          Check: 12 of 30 = ? % &amp; does it prove free is dominant?
        </text>
        <text x="40" y="328" className="fill-slate-600 text-[8.3px]">
          {quizAns === '40no'
            ? 'Correct! (12÷30)×100 = 40%, and surveys cannot prove dominance.'
            : quizAns === '40yes'
              ? '40% is right, but frequency never proves dominance!'
              : 'Pick the accurate interpretation.'}
        </text>
        {[
          { id: '40no', label: '40% — No, Survey ≠ Proof', ok: true },
          { id: '40yes', label: '40% — Yes, Proves Dominant', ok: false },
        ].map((ch, idx) => (
          <g
            key={ch.id}
            transform={`translate(${332 + idx * 140}, 303)`}
            onClick={() => setQuizAns(ch.id)}
            style={{ cursor: 'pointer' }}
          >
            <rect
              x="0"
              y="0"
              width="132"
              height="26"
              rx="6"
              fill={quizAns === ch.id ? (ch.ok ? '#0f766e' : '#dc2626') : '#ffffff'}
              stroke="#cbd5e1"
            />
            <text
              x="66"
              y="16.5"
              textAnchor="middle"
              className={`text-[8.1px] font-bold ${quizAns === ch.id ? 'fill-white' : 'fill-slate-700'}`}
            >
              {ch.label}
            </text>
          </g>
        ))}
      </LabCanvas>
    );
  }

  // Default 'survey' preset
  return (
    <LabCanvas showBench={false}>
      <HeaderBanner title="Activity 8.1 & Fig. 8.2: Earlobe Survey Cards & Editable Percentage Lab" />

      {/* Top Left: Fig 8.2 Earlobe Illustration */}
      <rect x="24" y="44" width="248" height="162" rx="12" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.5" />
      <image
        href={earlobeImg}
        x="61"
        y="50"
        width="174"
        height="130"
        preserveAspectRatio="xMidYMid meet"
      />
      {/* Highlight rings aligned to free (~28%,65%) and attached (~76%,62%) */}
      <circle cx={61 + 174 * 0.28} cy={50 + 130 * 0.65} r="13" fill="none" stroke="#0f766e" strokeWidth="2" />
      <circle cx={61 + 174 * 0.76} cy={50 + 130 * 0.62} r="13" fill="none" stroke="#0284c7" strokeWidth="2" />
      <text x="92" y="195" textAnchor="middle" className="fill-teal-800 text-[9px] font-bold">
        Free Earlobe
      </text>
      <text x="206" y="195" textAnchor="middle" className="fill-sky-800 text-[9px] font-bold">
        Attached Earlobe
      </text>

      {/* Bottom Left: Fictional Cards to Classify */}
      <rect x="24" y="214" width="248" height="128" rx="12" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.5" />
      <text x="148" y="232" textAnchor="middle" className="fill-slate-800 text-[9.5px] font-bold">
        Classify Synthetic Cards (Free / Att / Unc)
      </text>
      {SURVEY_CARDS.map((card, i) => {
        const y = 240 + i * 24;
        const pick = cardPicks[card.id];
        return (
          <g key={card.id} transform={`translate(32, ${y})`}>
            <text x="0" y="13" className="fill-slate-700 text-[8px] font-semibold">
              {card.desc}
            </text>
            {[
              { k: 'free', lbl: 'F' },
              { k: 'attached', lbl: 'A' },
              { k: 'uncertain', lbl: 'U' },
            ].map((b, bi) => {
              const active = pick === b.k;
              const ok = b.k === card.answer;
              return (
                <g
                  key={b.k}
                  transform={`translate(${162 + bi * 24}, 0)`}
                  onClick={() => setCardPicks((prev) => ({ ...prev, [card.id]: b.k }))}
                  style={{ cursor: 'pointer' }}
                >
                  <rect
                    x="0"
                    y="1"
                    width="20"
                    height="17"
                    rx="4"
                    fill={active ? (ok ? '#0f766e' : '#dc2626') : '#f1f5f9'}
                    stroke="#cbd5e1"
                  />
                  <text
                    x="10"
                    y="12.5"
                    textAnchor="middle"
                    className={`font-mono text-[8.5px] font-bold ${active ? 'fill-white' : 'fill-slate-700'}`}
                  >
                    {b.lbl}
                  </text>
                </g>
              );
            })}
          </g>
        );
      })}

      {/* Right: Editable Synthetic Class Tally & Live Percentage Dashboard */}
      <rect x="284" y="44" width="330" height="298" rx="14" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.5" />
      <text x="449" y="66" textAnchor="middle" className="fill-slate-800 text-[10.5px] font-bold">
        Synthetic Class Tally &amp; Percentage Calculator
      </text>
      <text x="449" y="82" textAnchor="middle" className="fill-slate-500 font-mono text-[8.5px]">
        % = (Category Count ÷ Total) × 100 | Total N = {total}
      </text>

      {[
        { key: 'free', label: 'Free Earlobe', col: '#0f766e' },
        { key: 'attached', label: 'Attached Earlobe', col: '#0284c7' },
        { key: 'uncertain', label: 'Intermediate / Uncertain', col: '#d97706' },
      ].map((cat, idx) => {
        const y = 96 + idx * 54;
        const val = counts[cat.key];
        const share = total > 0 ? val / total : 0;
        return (
          <g key={cat.key} transform={`translate(300, ${y})`}>
            <text x="0" y="13" className="fill-slate-800 text-[9.5px] font-bold">
              {cat.label}
            </text>
            <text x="298" y="13" textAnchor="end" className="fill-slate-800 font-mono text-[9.5px] font-bold">
              {val} ({pct(val)}%)
            </text>

            {/* +/- buttons */}
            <g onClick={() => adjust(cat.key, -1)} style={{ cursor: 'pointer' }}>
              <rect x="0" y="20" width="22" height="18" rx="5" fill="#f1f5f9" stroke="#cbd5e1" />
              <text x="11" y="33" textAnchor="middle" className="fill-slate-700 font-mono text-[11px] font-bold">
                −
              </text>
            </g>
            <g onClick={() => adjust(cat.key, 1)} style={{ cursor: 'pointer' }}>
              <rect x="26" y="20" width="22" height="18" rx="5" fill="#f1f5f9" stroke="#cbd5e1" />
              <text x="37" y="33" textAnchor="middle" className="fill-slate-700 font-mono text-[11px] font-bold">
                +
              </text>
            </g>

            {/* Bar */}
            <rect x="56" y="22" width="242" height="14" rx="7" fill="#f1f5f9" />
            <rect x="56" y="22" width={242 * share} height="14" rx="7" fill={cat.col} />
          </g>
        );
      })}

      {/* Quick preset sample check (12 of 30) */}
      <rect x="300" y="264" width="298" height="64" rx="10" fill="#f0fdfa" stroke="#99f6e4" />
      <text x="310" y="282" className="fill-teal-900 text-[8.8px] font-bold">
        Check: 12 of 30 = ? % &amp; can survey prove free is dominant?
      </text>
      {[
        { id: '40no', label: '40% & No', ok: true },
        { id: '40yes', label: '40% & Yes', ok: false },
        { id: '12no', label: '12% & No', ok: false },
      ].map((ch, idx) => (
        <g
          key={ch.id}
          transform={`translate(${310 + idx * 94}, 292)`}
          onClick={() => setQuizAns(ch.id)}
          style={{ cursor: 'pointer' }}
        >
          <rect
            x="0"
            y="0"
            width="86"
            height="22"
            rx="6"
            fill={quizAns === ch.id ? (ch.ok ? '#0f766e' : '#dc2626') : '#ffffff'}
            stroke="#cbd5e1"
          />
          <text
            x="43"
            y="14.5"
            textAnchor="middle"
            className={`text-[8.5px] font-bold ${quizAns === ch.id ? 'fill-white' : 'fill-slate-700'}`}
          >
            {ch.label}
          </text>
        </g>
      ))}
    </LabCanvas>
  );
}

// =====================================================================
// CH08-SIM-06: Mendel's Pea Garden (8.2.2)
// =====================================================================
function GardenSpecimen({ x, y, trait, variant }) {
  if (trait === 'height') {
    const tall = variant === 'dom';
    const h = tall ? 62 : 28;
    return (
      <g transform={`translate(${x}, ${y})`}>
        <rect x="-14" y="0" width="28" height="10" rx="3" fill="#b45309" />
        <line x1="0" y1="0" x2="0" y2={-h} stroke="#15803d" strokeWidth="3" strokeLinecap="round" />
        <ellipse cx="-8" cy={-h * 0.45} rx="7" ry="3.2" fill="#22c55e" />
        <ellipse cx="8" cy={-h * 0.72} rx="7" ry="3.2" fill="#4ade80" />
      </g>
    );
  }
  if (trait === 'seed') {
    const round = variant === 'dom';
    return (
      <g transform={`translate(${x}, ${y - 20})`}>
        {round ? (
          <circle cx="0" cy="0" r="14" fill="#facc15" stroke="#a16207" strokeWidth="1.8" />
        ) : (
          <path
            d="M -13 0 Q -13 -11 -5 -13 Q 0 -9 5 -13 Q 13 -8 12 0 Q 13 10 5 12 Q 0 9 -5 12 Q -13 9 -13 0 Z"
            fill="#facc15"
            stroke="#a16207"
            strokeWidth="1.8"
          />
        )}
      </g>
    );
  }
  const violet = variant === 'dom';
  const fill = violet ? '#9333ea' : '#f8fafc';
  const stroke = violet ? '#581c87' : '#94a3b8';
  return (
    <g transform={`translate(${x}, ${y - 24})`}>
      <line x1="0" y1="0" x2="0" y2="24" stroke="#15803d" strokeWidth="2.5" />
      <circle cx="-7" cy="-2" r="7" fill={fill} stroke={stroke} strokeWidth="1.2" />
      <circle cx="7" cy="-2" r="7" fill={fill} stroke={stroke} strokeWidth="1.2" />
      <circle cx="0" cy="-9" r="7.5" fill={fill} stroke={stroke} strokeWidth="1.2" />
      <circle cx="0" cy="-2" r="3" fill="#facc15" />
    </g>
  );
}

const PEA_TRAITS = {
  height: { domLabel: 'Tall (TT / Tt)', recLabel: 'Short (tt)', title: 'Stem Height: Tall × Short' },
  seed: { domLabel: 'Round (RR / Rr)', recLabel: 'Wrinkled (rr)', title: 'Seed Shape: Round × Wrinkled' },
  flower: { domLabel: 'Violet (VV / Vv)', recLabel: 'White (vv)', title: 'Flower Colour: Violet × White' },
};

export function Sim06MendelPeaGarden({ preset = 'height', values = {} }) {
  const gen = Math.max(0, Math.min(2, Math.round(values.gen ?? 2)));
  const info = PEA_TRAITS[preset] || PEA_TRAITS.height;
  const [answer, setAnswer] = useState(null);

  return (
    <LabCanvas showBench={false}>
      <HeaderBanner title={`Mendel’s Pea Garden — ${info.title} (Controlled Crosses Across Generations)`} />

      {/* Three generation garden beds */}
      {[
        { g: 0, title: 'Parental (P)', sub: 'Pure Contrasting Lines', items: ['dom', 'rec'], note: 'Controlled cross-pollination' },
        { g: 1, title: 'F1 Generation', sub: 'All Show Dominant Trait', items: ['dom', 'dom', 'dom', 'dom'], note: 'Recessive trait masked' },
        { g: 2, title: 'F2 Generation', sub: 'Self-Pollinating F1', items: ['dom', 'dom', 'dom', 'rec'], note: 'Recessive trait reappears!' },
      ].map((bed, idx) => {
        const active = bed.g <= gen;
        const bx = 26 + idx * 200;
        return (
          <g key={bed.g} opacity={active ? 1 : 0.28}>
            <rect
              x={bx}
              y="48"
              width="188"
              height="226"
              rx="14"
              fill="#ffffff"
              stroke={bed.g === gen ? '#0f766e' : '#cbd5e1'}
              strokeWidth={bed.g === gen ? 2.2 : 1.4}
            />
            <text x={bx + 94} y="70" textAnchor="middle" className="fill-slate-900 text-[10.5px] font-bold">
              {bed.title}
            </text>
            <text x={bx + 94} y="85" textAnchor="middle" className="fill-slate-500 text-[8.5px] font-semibold">
              {bed.sub}
            </text>

            {/* Soil bed */}
            <rect x={bx + 14} y="204" width="160" height="14" rx="6" fill="#92400e" opacity="0.25" />

            {bed.items.map((variant, i) => {
              const sx = bed.items.length === 2 ? bx + 58 + i * 72 : bx + 35 + i * 39;
              return <GardenSpecimen key={i} x={sx} y={202} trait={preset} variant={variant} />;
            })}

            <text x={bx + 94} y="240" textAnchor="middle" className="fill-teal-800 text-[8.5px] font-bold">
              {bed.g === 0 ? `${info.domLabel} × ${info.recLabel}` : bed.g === 1 ? `100% ${info.domLabel}` : 'Expected ~3 : 1 Ratio'}
            </text>
            <text x={bx + 94} y="256" textAnchor="middle" className="fill-slate-500 text-[8.2px]">
              {bed.note}
            </text>
          </g>
        );
      })}

      {/* Knowledge check bar */}
      <rect x="26" y="286" width="588" height="54" rx="10" fill="#f0fdfa" stroke="#99f6e4" />
      <text x="40" y="306" className="fill-teal-900 text-[9.5px] font-bold">
        Why did Mendel track more than one generation (P → F1 → F2)?
      </text>
      <text x="40" y="324" className="fill-slate-600 text-[8.5px]">
        {answer === 'reappear'
          ? 'Correct! A recessive trait hidden in F1 can reappear unchanged in F2.'
          : answer === 'gone'
            ? 'Not destroyed — F2 proves the recessive trait was still inherited.'
            : 'Choose an explanation (timings are illustrative).'}
      </text>
      {[
        { id: 'reappear', label: 'Recessive Reappears in F2', ok: true },
        { id: 'gone', label: 'F1 Destroys Recessive', ok: false },
      ].map((ch, idx) => (
        <g
          key={ch.id}
          transform={`translate(${352 + idx * 128}, 299)`}
          onClick={() => setAnswer(ch.id)}
          style={{ cursor: 'pointer' }}
        >
          <rect
            x="0"
            y="0"
            width="122"
            height="28"
            rx="6"
            fill={answer === ch.id ? (ch.ok ? '#0f766e' : '#dc2626') : '#ffffff'}
            stroke="#cbd5e1"
          />
          <text
            x="61"
            y="17.5"
            textAnchor="middle"
            className={`text-[8.1px] font-bold ${answer === ch.id ? 'fill-white' : 'fill-slate-700'}`}
          >
            {ch.label}
          </text>
        </g>
      ))}
    </LabCanvas>
  );
}

// =====================================================================
// CH08-SIM-07: Gene Pair, Dominance and Trait Builder (Fig. 8.3)
// =====================================================================
export function Sim07GenePairTraitBuilder({ preset = 'builder' }) {
  const [slot1, setSlot1] = useState('T');
  const [slot2, setSlot2] = useState('t');
  const [prediction, setPrediction] = useState(null);
  const [revealed, setRevealed] = useState(false);

  // Mystery mode state
  const [mysteryTallPicks, setMysteryTallPicks] = useState({ TT: false, Tt: false, tt: false });

  if (preset === 'mystery') {
    const tallOk = mysteryTallPicks.TT && mysteryTallPicks.Tt && !mysteryTallPicks.tt;
    return (
      <LabCanvas showBench={false}>
        <HeaderBanner title="Hidden Genotype Challenge: Which Gene Pairs Can Produce a Tall Pea Plant?" />

        <rect x="26" y="48" width="276" height="240" rx="14" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.5" />
        <text x="164" y="70" textAnchor="middle" className="fill-slate-800 text-[10.5px] font-bold">
          Mystery Tall Plant (Phenotype: Tall)
        </text>
        <GardenSpecimen x={164} y={178} trait="height" variant="dom" />
        <rect x="114" y="196" width="100" height="24" rx="8" fill="#f0fdfa" stroke="#0f766e" />
        <text x="164" y="212" textAnchor="middle" className="fill-teal-900 font-mono text-[11px] font-bold">
          Genotype: ??
        </text>
        <text x="164" y="246" textAnchor="middle" className="fill-slate-600 text-[9px] font-semibold">
          Appearance alone cannot tell TT from Tt!
        </text>

        <rect x="316" y="48" width="298" height="240" rx="14" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.5" />
        <text x="465" y="70" textAnchor="middle" className="fill-slate-800 text-[10.5px] font-bold">
          Select ALL Valid Genotypes for Tall:
        </text>
        {['TT', 'Tt', 'tt'].map((g, idx) => {
          const on = mysteryTallPicks[g];
          return (
            <g
              key={g}
              transform={`translate(340, ${90 + idx * 54})`}
              onClick={() => setMysteryTallPicks((prev) => ({ ...prev, [g]: !prev[g] }))}
              style={{ cursor: 'pointer' }}
            >
              <rect
                x="0"
                y="0"
                width="250"
                height="42"
                rx="10"
                fill={on ? '#f0fdfa' : '#f8fafc'}
                stroke={on ? '#0f766e' : '#cbd5e1'}
                strokeWidth={on ? 2 : 1.3}
              />
              <text x="20" y="25" className="fill-slate-900 font-mono text-[13px] font-bold">
                {g}
              </text>
              <text x="72" y="25" className="fill-slate-600 text-[9.5px] font-semibold">
                {g === 'TT' ? 'Two dominant alleles' : g === 'Tt' ? 'One dominant + one recessive' : 'Two recessive alleles'}
              </text>
            </g>
          );
        })}

        <rect x="26" y="298" width="588" height="42" rx="10" fill={tallOk ? '#f0fdf4' : '#f0fdfa'} stroke={tallOk ? '#16a34a' : '#99f6e4'} />
        <text x="320" y="323" textAnchor="middle" className={`text-[9.8px] font-bold ${tallOk ? 'fill-emerald-800' : 'fill-teal-900'}`}>
          {tallOk
            ? 'Verified! Both TT and Tt produce Tall plants; only tt produces Short.'
            : 'Toggle all genotypes above that express the Tall phenotype in Mendel’s model.'}
        </text>
      </LabCanvas>
    );
  }

  if (preset === 'compare') {
    return (
      <LabCanvas showBench={false}>
        <HeaderBanner title="Homozygous Tall (TT) vs Heterozygous Tall (Tt): Recessive t Is Masked, Not Absent" />

        {[
          { x: 26, title: 'Homozygous Tall (TT)', alleles: ['T', 'T'], note: 'Both copies encode tall trait.', sub: 'Passes only T to gametes.' },
          { x: 328, title: 'Heterozygous Tall (Tt)', alleles: ['T', 't'], note: 'One dominant T masks recessive t.', sub: 't stays present in DNA & can pass to offspring!' },
        ].map((card) => (
          <g key={card.title}>
            <rect x={card.x} y="48" width="286" height="236" rx="14" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.5" />
            <text x={card.x + 143} y="70" textAnchor="middle" className="fill-teal-800 text-[10.5px] font-bold">
              {card.title}
            </text>
            <GardenSpecimen x={card.x + 86} y={178} trait="height" variant="dom" />
            <text x={card.x + 86} y="204" textAnchor="middle" className="fill-slate-700 text-[9.5px] font-bold">
              Phenotype: Tall
            </text>

            {/* Chromosome allele bars */}
            {card.alleles.map((al, i) => (
              <g key={i} transform={`translate(${card.x + 178 + i * 40}, 102)`}>
                <rect
                  x="0"
                  y="0"
                  width="24"
                  height="86"
                  rx="12"
                  fill={al === 'T' ? '#ccfbf1' : '#fef3c7'}
                  stroke={al === 'T' ? '#0f766e' : '#d97706'}
                  strokeWidth="2"
                />
                <circle cx="12" cy="42" r="5" fill="#94a3b8" />
                <text
                  x="12"
                  y="24"
                  textAnchor="middle"
                  className={`font-mono text-[13px] font-bold ${al === 'T' ? 'fill-teal-900' : 'fill-amber-900'}`}
                >
                  {al}
                </text>
              </g>
            ))}
            <text x={card.x + 143} y="236" textAnchor="middle" className="fill-slate-800 text-[9px] font-semibold">
              {card.note}
            </text>
            <text x={card.x + 143} y="254" textAnchor="middle" className="fill-slate-500 text-[8.3px]">
              {card.sub}
            </text>
          </g>
        ))}

        <rect x="26" y="294" width="588" height="44" rx="10" fill="#f0fdfa" stroke="#99f6e4" />
        <text x="320" y="320" textAnchor="middle" className="fill-teal-900 text-[9.3px] font-bold">
          Dominance is trait-specific (how alleles interact for height) — it does NOT mean “stronger” or “superior”.
        </text>
      </LabCanvas>
    );
  }

  const normalized = slot1 === slot2 ? `${slot1}${slot2}` : 'Tt';
  const isTall = normalized.includes('T');

  return (
    <LabCanvas showBench={false}>
      <HeaderBanner title="Gene Pair Builder: Build TT, Tt or tt, Predict Plant Height & Reveal" />

      {/* Left: Allele Slot Controls */}
      <rect x="26" y="48" width="292" height="288" rx="14" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.5" />
      <text x="172" y="70" textAnchor="middle" className="fill-slate-800 text-[10.5px] font-bold">
        1. Choose Two Alleles (Genotype)
      </text>

      {[
        { label: 'Allele 1', val: slot1, set: setSlot1, x: 64 },
        { label: 'Allele 2', val: slot2, set: setSlot2, x: 188 },
      ].map((slot) => (
        <g key={slot.label} transform={`translate(${slot.x}, 86)`}>
          <text x="45" y="10" textAnchor="middle" className="fill-slate-500 text-[9px] font-bold">
            {slot.label}
          </text>
          <rect
            x="17"
            y="18"
            width="56"
            height="68"
            rx="12"
            fill={slot.val === 'T' ? '#ccfbf1' : '#fef3c7'}
            stroke={slot.val === 'T' ? '#0f766e' : '#d97706'}
            strokeWidth="2"
          />
          <text
            x="45"
            y="58"
            textAnchor="middle"
            className={`font-mono text-[22px] font-bold ${slot.val === 'T' ? 'fill-teal-900' : 'fill-amber-900'}`}
          >
            {slot.val}
          </text>
          {['T', 't'].map((opt, oi) => (
            <g
              key={opt}
              transform={`translate(${oi * 46}, 96)`}
              onClick={() => {
                slot.set(opt);
                setRevealed(false);
              }}
              style={{ cursor: 'pointer' }}
            >
              <rect
                x="0"
                y="0"
                width="42"
                height="24"
                rx="6"
                fill={slot.val === opt ? '#0f766e' : '#f1f5f9'}
                stroke="#cbd5e1"
              />
              <text
                x="21"
                y="16"
                textAnchor="middle"
                className={`font-mono text-[11px] font-bold ${slot.val === opt ? 'fill-white' : 'fill-slate-700'}`}
              >
                {opt}
              </text>
            </g>
          ))}
        </g>
      ))}

      {/* Step 2: Retain prediction */}
      <text x="172" y="232" textAnchor="middle" className="fill-slate-800 text-[9.5px] font-bold">
        2. Predict Phenotype Before Revealing:
      </text>
      {[
        { id: 'tall', label: 'Tall Plant' },
        { id: 'short', label: 'Short Plant' },
      ].map((p, idx) => (
        <g
          key={p.id}
          transform={`translate(${46 + idx * 130}, 242)`}
          onClick={() => setPrediction(p.id)}
          style={{ cursor: 'pointer' }}
        >
          <rect
            x="0"
            y="0"
            width="120"
            height="24"
            rx="6"
            fill={prediction === p.id ? '#0284c7' : '#f1f5f9'}
            stroke="#cbd5e1"
          />
          <text
            x="60"
            y="15.5"
            textAnchor="middle"
            className={`text-[9px] font-bold ${prediction === p.id ? 'fill-white' : 'fill-slate-700'}`}
          >
            {p.label}
          </text>
        </g>
      ))}

      <g
        transform="translate(82, 282)"
        onClick={() => setRevealed(true)}
        style={{ cursor: 'pointer' }}
      >
        <rect x="0" y="0" width="180" height="32" rx="8" fill="#0f766e" />
        <text x="90" y="20" textAnchor="middle" className="fill-white text-[10.5px] font-bold">
          Reveal Phenotype ({normalized})
        </text>
      </g>

      {/* Right: Phenotype Preview & Explanation */}
      <rect x="332" y="48" width="282" height="288" rx="14" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.5" />
      <text x="473" y="70" textAnchor="middle" className="fill-slate-800 text-[10.5px] font-bold">
        3. Genotype → Phenotype Output
      </text>

      {revealed ? (
        <g>
          <GardenSpecimen x={473} y={182} trait="height" variant={isTall ? 'dom' : 'rec'} />
          <rect x="398" y="198" width="150" height="26" rx="8" fill={isTall ? '#f0fdfa' : '#fff7ed'} stroke={isTall ? '#0f766e' : '#d97706'} />
          <text x="473" y="215" textAnchor="middle" className="fill-slate-900 font-mono text-[11px] font-bold">
            {normalized} → {isTall ? 'Tall' : 'Short'}
          </text>
          <text x="473" y="250" textAnchor="middle" className="fill-slate-700 text-[9px] font-semibold">
            {normalized === 'Tt'
              ? 'Dominant T masks recessive t, yet t remains in DNA!'
              : normalized === 'TT'
                ? 'Two dominant alleles express Tall.'
                : 'Two recessive alleles (tt) express Short.'}
          </text>
          {prediction && (
            <text
              x="473"
              y="276"
              textAnchor="middle"
              className={`text-[9.5px] font-bold ${(prediction === 'tall') === isTall ? 'fill-teal-700' : 'fill-rose-700'}`}
            >
              {(prediction === 'tall') === isTall
                ? 'Your prediction matched!'
                : 'Prediction differed — dominant T alone gives Tall.'}
            </text>
          )}
        </g>
      ) : (
        <g>
          <rect x="364" y="108" width="218" height="130" rx="12" fill="#f8fafc" stroke="#cbd5e1" strokeDasharray="4 3" />
          <text x="473" y="164" textAnchor="middle" className="fill-slate-600 font-mono text-[13px] font-bold">
            Genotype: {normalized}
          </text>
          <text x="473" y="188" textAnchor="middle" className="fill-slate-500 text-[9.5px]">
            Record prediction, then click Reveal.
          </text>
        </g>
      )}
    </LabCanvas>
  );
}
