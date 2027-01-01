// CH02-S16 through CH02-S21: Neutralisation, Products & Heat, Excess, Red Ant Concept, Garden Soil, Industrial Waste.
import { useState } from 'react';
import {
  LabCanvas,
  Beaker,
  TestTube,
  Thermometer,
  HeatWave,
  StatusPill,
  NoteFooter,
  FlowArrowDefs,
} from './IndicatorPrimitives';

/* ── CH02-S16: Neutralisation: Lemon & Lime Water (Activity 2.7) ─────────── */
export function Sim16Neutralisation() {
  const [litmusAdded, setLitmusAdded] = useState(false);
  const [baseSteps, setBaseSteps] = useState(0);
  const [extraAcid, setExtraAcid] = useState(0);
  const acidBalance = 3 - baseSteps + extraAcid;

  const liquidColor = !litmusAdded
    ? '#fef08a'
    : acidBalance > 0
      ? '#ef4444'
      : acidBalance === 0
        ? '#9333ea'
        : '#3b82f6';
  const colourName = !litmusAdded ? 'Pale yellow' : acidBalance > 0 ? 'Red' : acidBalance === 0 ? 'Purple' : 'Blue';
  const stateLabel = !litmusAdded
    ? 'Diluted lemon juice — add blue litmus'
    : acidBalance > 0
      ? 'Acidic: blue litmus has turned red'
      : acidBalance === 0
        ? 'Near-neutral region'
        : 'Basic: excess lime water turns blue';

  function reset() {
    setLitmusAdded(false);
    setBaseSteps(0);
    setExtraAcid(0);
  }

  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-2 p-1">
      <div className="flex flex-wrap justify-center gap-2">
        <button
          type="button"
          disabled={litmusAdded}
          onClick={() => setLitmusAdded(true)}
          className="rounded-lg bg-indigo-600 px-3 py-1 text-xs font-bold text-white hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-50"
        >
          Add Blue Litmus Solution
        </button>
        <button
          type="button"
          disabled={!litmusAdded}
          onClick={() => setBaseSteps((v) => Math.min(6, v + 1))}
          className="rounded-lg bg-sky-600 px-3 py-1 text-xs font-bold text-white hover:bg-sky-700 disabled:cursor-not-allowed disabled:opacity-50"
        >
          Add Lime Water &amp; Swirl
        </button>
        <button
          type="button"
          disabled={!litmusAdded}
          onClick={() => setExtraAcid((v) => Math.min(4, v + 1))}
          className="rounded-lg bg-rose-600 px-3 py-1 text-xs font-bold text-white hover:bg-rose-700 disabled:cursor-not-allowed disabled:opacity-50"
        >
          Add Lemon Juice
        </button>
        <button type="button" onClick={reset} className="rounded-lg border border-slate-300 bg-white px-3 py-1 text-xs font-bold text-slate-600 hover:bg-slate-50">
          Reset Tube
        </button>
      </div>

      <LabCanvas showBench={false} viewBox="0 0 640 270">
        <rect x="24" y="12" width="592" height="248" rx="18" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
        <TestTube x="200" y="48" w={72} h={172} fillRatio={0.62} liquidColor={liquidColor} label="Activity 2.7 Tube" />

        <g transform="translate(432, 134)">
          <rect x="-132" y="-86" width="264" height="172" rx="14" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.5" />
          <StatusPill x="0" y="-54" text={stateLabel} tone={!litmusAdded ? 'amber' : acidBalance > 0 ? 'rose' : acidBalance === 0 ? 'violet' : 'sky'} width={236} />
          <text x="0" y="-16" textAnchor="middle" fill="#334155" fontSize="12" fontWeight="800">Colour: {colourName}</text>
          <text x="0" y="10" textAnchor="middle" fill="#475569" fontSize="11" fontWeight="700">
            {litmusAdded ? 'Blue litmus solution added' : 'Start with diluted lemon juice'}
          </text>
          <text x="0" y="32" textAnchor="middle" fill="#0369a1" fontSize="11.5" fontWeight="700">Lime-water swirls: {baseSteps}</text>
          <text x="0" y="52" textAnchor="middle" fill="#be123c" fontSize="11.5" fontWeight="700">Extra lemon added: {extraAcid}</text>
          <text x="0" y="72" textAnchor="middle" fill="#64748b" fontSize="10">Illustrative steps — not real drop counts</text>
        </g>
      </LabCanvas>
    </div>
  );
}

/* ── CH02-S17: Acid + Base: Products and Heat ────────────────────────────── */
export function Sim17ProductsHeat({ preset = 'mixed' }) {
  const isMixed = preset === 'mixed' || preset === 'particles';
  return (
    <LabCanvas benchY={292}>
      <rect x="24" y="18" width="592" height="296" rx="18" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />

      <StatusPill
        x="320"
        y="46"
        text="Acid + Base → Salt + Water + Heat"
        tone={isMixed ? 'amber' : 'slate'}
        width={290}
      />

      {preset === 'particles' ? (
        <g transform="translate(320, 180)">
          <rect x="-210" y="-82" width="420" height="164" rx="16" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.6" />
          {[
            [-130, -34, '#e11d48', 'A'], [-95, -34, '#0284c7', 'B'],
            [-15, -34, '#0f766e', 'Salt'], [58, -34, '#38bdf8', 'H₂O'],
            [-130, 32, '#e11d48', 'A'], [-95, 32, '#0284c7', 'B'],
            [-15, 32, '#0f766e', 'Salt'], [58, 32, '#38bdf8', 'H₂O'],
          ].map(([px, py, c, lbl], i) => (
            <g key={i} transform={`translate(${px + (lbl === 'Salt' || lbl === 'H₂O' ? 75 : 0)}, ${py})`}>
              <circle r="19" fill={c} opacity="0.88" />
              <text y="4" textAnchor="middle" fill="#fff" fontSize="9.5" fontWeight="800">{lbl}</text>
            </g>
          ))}
          <text x="-38" y="4" textAnchor="middle" fill="#475569" fontSize="20" fontWeight="800">→</text>
          <text x="0" y="106" textAnchor="middle" fill="#334155" fontSize="11.5" fontWeight="700">Schematic view: matching acid &amp; base form salt + water and release warmth</text>
        </g>
      ) : (
        <>
          <Beaker
            x="170"
            y="128"
            w={136}
            h={148}
            fillRatio={isMixed ? 0.68 : 0.42}
            liquidColor={isMixed ? '#c4b5fd' : '#fda4af'}
            liquidOpacity={0.7}
            label={isMixed ? 'Salt + Water (Neutral)' : 'Starting Acid Only'}
          />
          {isMixed && <HeatWave x="238" y="114" width={88} height={36} intensity={0.85} color="#f97316" count={3} />}
          <Thermometer x="392" y="106" level={isMixed ? 0.72 : 0.34} showTicks={false} label={isMixed ? 'Warmer!' : 'Room Temp'} />
        </>
      )}

      <NoteFooter text="Qualitative heat indicator — no numerical thermochemistry claim • NCERT p. 18" />
    </LabCanvas>
  );
}

/* ── CH02-S18: Too Much Acid or Base? ────────────────────────────────────── */
export function Sim18Excess({ preset = 'three' }) {
  const show = (k) => preset === 'three' || preset === k;
  const vessels = [
    { id: 'excess_acid', x: 145, color: '#ef4444', title: 'Excess Acid', sub: 'Turns blue litmus red', tone: 'rose' },
    { id: 'balanced', x: 320, color: '#9333ea', title: 'Balanced Neutral', sub: 'Neither acid nor base excess', tone: 'violet' },
    { id: 'excess_base', x: 495, color: '#3b82f6', title: 'Excess Base', sub: 'Turns red litmus blue', tone: 'sky' },
  ];

  return (
    <LabCanvas benchY={292}>
      <rect x="24" y="18" width="592" height="296" rx="18" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
      {vessels.filter((v) => show(v.id)).map((v) => (
        <g key={v.id} transform={`translate(${preset === 'three' ? v.x : 320}, 0)`}>
          <StatusPill x="0" y="54" text={v.title} tone={v.tone} width={144} />
          <Beaker x="-50" y="128" w={100} h={142} fillRatio={0.62} liquidColor={v.color} liquidOpacity={0.72} label={v.sub} />
        </g>
      ))}
      <NoteFooter text="Adding excess acid or base shifts the mixture away from neutrality • NCERT pp. 17–18, 20–21" />
    </LabCanvas>
  );
}

/* ── CH02-S19: Red Ant Sting: Neutralisation Concept ─────────────────────── */
export function Sim19AntSting({ preset = 'scene' }) {
  return (
    <LabCanvas showBench={false}>
      <FlowArrowDefs />
      <rect x="24" y="18" width="592" height="300" rx="18" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />

      {preset === 'scene' ? (
        <g transform="translate(320, 168)">
          <StatusPill x="0" y="-124" text="Textbook Concept: Formic Acid + Mild Base" tone="amber" width={310} />
          <rect x="-240" y="-82" width="480" height="172" rx="16" fill="#fffbeb" stroke="#f59e0b" strokeWidth="1.6" />
          {/* Friendly non-graphic ant icon */}
          <g transform="translate(-130, 0)">
            <ellipse cx="-24" cy="4" rx="16" ry="12" fill="#dc2626" />
            <circle cx="0" cy="0" r="10" fill="#dc2626" />
            <circle cx="18" cy="-4" r="12" fill="#b91c1c" />
            <path d="M -8 12 L -16 28 M 0 10 L 0 28 M 10 10 L 18 28" stroke="#7f1d1d" strokeWidth="2.5" strokeLinecap="round" />
            <path d="M 24 -12 L 36 -26 M 20 -14 L 24 -30" stroke="#7f1d1d" strokeWidth="2" strokeLinecap="round" />
          </g>
          <text x="58" y="-24" textAnchor="middle" fill="#92400e" fontSize="14" fontWeight="800">Red Ant Secretion</text>
          <text x="58" y="0" textAnchor="middle" fill="#334155" fontSize="12">Textbook example names</text>
          <text x="58" y="18" textAnchor="middle" fill="#be123c" fontSize="13" fontWeight="800">Formic Acid (Acidic)</text>
          <text x="58" y="48" textAnchor="middle" fill="#475569" fontSize="10.5">Educational concept only — not medical advice</text>
        </g>
      ) : (
        <>
          <Beaker x="116" y="132" w={106} h={136} fillRatio={0.56} liquidColor="#fda4af" label="Model Acid Liquid" />
          <text x="258" y="208" textAnchor="middle" fill="#334155" fontSize="22" fontWeight="800">+</text>
          <Beaker x="292" y="132" w={106} h={136} fillRatio={0.56} liquidColor="#93c5fd" label="Model Mild Base" />
          <path d="M 412 200 L 456 200" stroke="#0f766e" strokeWidth="3" markerEnd="url(#c7s2-arrow-teal)" />
          <Beaker x="470" y="132" w={106} h={136} fillRatio={0.68} liquidColor="#c4b5fd" label="Neutralised" />
          <StatusPill x="320" y="42" text="Abstract Vessel Analogy: Neutralisation Principle" tone="teal" width={316} />
        </>
      )}
      <NoteFooter text="Chemistry concept illustration only — not treatment instructions for bites/stings • NCERT p. 18" />
    </LabCanvas>
  );
}

/* ── CH02-S20: Test and Improve Garden Soil ──────────────────────────────── */
const SOILS = {
  acidic: {
    title: 'Acidic Soil Plot',
    tone: 'rose',
    soilColor: '#7c2d12',
    line1: 'Textbook example: Lime (basic)',
    line2: 'helps neutralise excess acidity.',
    plant: '#84cc16',
    nutrient: 'Check both soil nature & nutrients',
  },
  basic: {
    title: 'Basic Soil Plot',
    tone: 'sky',
    soilColor: '#78716c',
    line1: 'Textbook example: Organic matter / compost',
    line2: 'releases acids gradually to balance soil.',
    plant: '#84cc16',
    nutrient: 'Compost also supports soil structure',
  },
  neutral_low: {
    title: 'Neutral Soil (Low Nutrients)',
    tone: 'amber',
    soilColor: '#92400e',
    line1: 'Soil is neutral — poor growth here is due',
    line2: 'to LOW NUTRIENTS, not acidity!',
    plant: '#eab308',
    nutrient: 'Soil nature alone cannot explain all poor growth',
  },
};

export function Sim20GardenSoil({ preset = 'acidic' }) {
  const s = SOILS[preset] || SOILS.acidic;
  return (
    <LabCanvas showBench={false}>
      <rect x="24" y="18" width="592" height="300" rx="18" fill="#f0f9ff" stroke="#cbd5e1" strokeWidth="1.5" />
      <StatusPill x="320" y="42" text={s.title} tone={s.tone} width={250} />
      {/* Soil cutaway */}
      <rect x="24" y="218" width="592" height="100" rx="10" fill={s.soilColor} />
      {/* Garden plant */}
      <g transform="translate(175, 218)">
        <rect x="-5" y="-86" width="10" height="86" rx="4" fill="#15803d" />
        <path d="M -4 -42 Q -46 -72 -54 -38 Q -32 -18 -4 -34 Z" fill={s.plant} stroke="#166534" strokeWidth="1.6" />
        <path d="M 4 -54 Q 48 -84 56 -48 Q 34 -26 4 -46 Z" fill={s.plant} stroke="#166534" strokeWidth="1.6" />
      </g>
      {/* Info card */}
      <g transform="translate(425, 148)">
        <rect x="-162" y="-58" width="324" height="116" rx="14" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.6" />
        <text x="0" y="-26" textAnchor="middle" fill="#64748b" fontSize="10.5" fontWeight="700">MANAGEMENT PRINCIPLE</text>
        <text x="0" y="0" textAnchor="middle" fill="#0f172a" fontSize="11.2" fontWeight="700">
          {s.line1}
        </text>
        <text x="0" y="18" textAnchor="middle" fill="#0f172a" fontSize="11.2" fontWeight="700">
          {s.line2}
        </text>
        <text x="0" y="42" textAnchor="middle" fill="#0f766e" fontSize="10.5" fontWeight="700">{s.nutrient}</text>
      </g>
      <NoteFooter text="Illustrative scenario — not an agricultural dosing prescription • NCERT pp. 18–19, 21–22" />
    </LabCanvas>
  );
}

/* ── CH02-S21: Industrial Waste and Lake Life ────────────────────────────── */
export function Sim21IndustrialWaste({ preset = 'untreated' }) {
  const treated = preset === 'treated';
  return (
    <LabCanvas showBench={false}>
      <FlowArrowDefs />
      <rect x="24" y="18" width="592" height="300" rx="18" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />

      {/* Factory */}
      <g transform="translate(96, 174)">
        <rect x="-48" y="-36" width="96" height="82" rx="4" fill="#64748b" />
        <rect x="-32" y="-76" width="18" height="40" fill="#475569" />
        <rect x="8" y="-66" width="18" height="30" fill="#475569" />
        <text x="0" y="64" textAnchor="middle" fill="#334155" fontSize="11" fontWeight="700">Factory Waste</text>
      </g>

      {/* Pipe to treatment or lake */}
      <path d="M 144 186 L 236 186" stroke="#ef4444" strokeWidth="8" className="c7s2-flow" />

      {/* Treatment tank */}
      <g transform="translate(308, 178)">
        <rect x="-72" y="-44" width="144" height="92" rx="10" fill={treated ? '#ccfbf1' : '#f1f5f9'} stroke={treated ? '#0f766e' : '#94a3b8'} strokeWidth="2.2" strokeDasharray={treated ? undefined : '5 4'} />
        <text x="0" y="-12" textAnchor="middle" fill={treated ? '#115e59' : '#64748b'} fontSize="11" fontWeight="800">
          {treated ? 'Treatment Tank' : 'BYPASSED!'}
        </text>
        <text x="0" y="8" textAnchor="middle" fill={treated ? '#0f766e' : '#dc2626'} fontSize="10" fontWeight="700">
          {treated ? 'Neutralise + Test Quality' : 'Acidic waste flows straight out'}
        </text>
      </g>

      {/* Pipe to lake */}
      <path d="M 380 186 L 456 186" stroke={treated ? '#0284c7' : '#ef4444'} strokeWidth="8" className="c7s2-flow" />

      {/* Lake ecosystem */}
      <g transform="translate(526, 186)">
        <ellipse cx="0" cy="14" rx="70" ry="52" fill={treated ? '#38bdf8' : '#fb7185'} stroke={treated ? '#0284c7' : '#be123c'} strokeWidth="2" opacity="0.82" />
        <text x="0" y="10" textAnchor="middle" fill="#ffffff" fontSize="11.5" fontWeight="800">
          {treated ? 'Lake Protected' : 'Aquatic Life'}
        </text>
        <text x="0" y="28" textAnchor="middle" fill="#ffffff" fontSize="10.5" fontWeight="700">
          {treated ? '(Tested First)' : 'At High Risk!'}
        </text>
      </g>

      <StatusPill
        x="320"
        y="42"
        text={treated ? 'Treated + Quality Checked Before Release' : 'Untreated Acidic Discharge Harms Lake'}
        tone={treated ? 'emerald' : 'rose'}
        width={300}
      />
      <NoteFooter text="Neutralisation alone does not remove all pollutants — full testing is required • NCERT p. 19" />
    </LabCanvas>
  );
}
