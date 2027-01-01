// Class 7 Science Chapter 10 — Tissues, Day/Night, Ecosystems & Crops (S33–S40)
import { LabCanvas, TestTube, StatusPill, NoteFooter, SimpleSun, PottedPlant } from './PlantPrimitives';
import ScenePhoto from '../../shared/ScenePhoto';
import { SCENE_PHOTOS } from '../../shared/scenePhotos';

/* S33 — Do All Plant Parts Respire? */
export function Sim33AllPartsRespire({ preset = 'root' }) {
  const label = {
    root: 'Root Cells Respire Continuously (Using Soil Air)',
    stem: 'Living Stem Cells Respire Continuously',
    leaf: 'Leaf Cells Respire Day & Night',
    seed: 'Germinating Seeds Respire Actively',
  }[preset] || '';
  return (
    <LabCanvas showBench={false}>
      <PottedPlant x={320} y={232} height={116} label={label} />
      <StatusPill x={320} y={42} text="ALL Living Plant Parts Carry Out Respiration" tone="teal" width={296} />
      <NoteFooter text="Both green and non-green living tissues break down glucose to release usable energy." />
    </LabCanvas>
  );
}

/* S34 — Plant Day and Night Simulator */
export function Sim34DayNight({ preset = 'day' }) {
  const day = preset === 'day';
  return (
    <LabCanvas showBench={false}>
      <rect x="28" y="20" width="584" height="296" rx="16" fill={day ? '#fef9c3' : '#0f172a'} stroke="#cbd5e1" />
      {day ? <SimpleSun x={106} y={76} r={24} /> : <circle cx="106" cy="76" r="20" fill="#fef08a" />}
      <PottedPlant x={320} y={248} height={116} />
      <StatusPill x={448} y={102} text="Respiration: ON" tone="amber" width={144} />
      <StatusPill x={448} y={146} text={day ? 'Photosynthesis: ON' : 'Photosynthesis: OFF'} tone={day ? 'emerald' : 'slate'} width={166} />
      <NoteFooter text="Respiration happens continuously day AND night; photosynthesis needs light." />
    </LabCanvas>
  );
}

/* S35 — Photosynthesis vs Respiration */
export function Sim35PhotoVsResp({ preset = 'both' }) {
  return (
    <LabCanvas showBench={false}>
      {(preset === 'both' || preset === 'photo') && (
        <g transform={`translate(${preset === 'both' ? 48 : 164}, 58)`}>
          <rect x="0" y="0" width={preset === 'both' ? 256 : 312} height="236" rx="16" fill="#ecfdf5" stroke="#059669" strokeWidth="2.5" />
          <text x={preset === 'both' ? 128 : 156} y="38" textAnchor="middle" fill="#065f46" fontSize="14" fontWeight="700">Photosynthesis</text>
          <text x={preset === 'both' ? 128 : 156} y="88" textAnchor="middle" fill="#334155" fontSize="11.5">• Needs light &amp; chlorophyll</text>
          <text x={preset === 'both' ? 128 : 156} y="126" textAnchor="middle" fill="#334155" fontSize="11.5">• Uses CO₂ + Water</text>
          <text x={preset === 'both' ? 128 : 156} y="164" textAnchor="middle" fill="#334155" fontSize="11.5">• Makes Glucose + O₂</text>
          <text x={preset === 'both' ? 128 : 156} y="202" textAnchor="middle" fill="#059669" fontSize="11" fontWeight="700">Stores energy in food</text>
        </g>
      )}
      {(preset === 'both' || preset === 'resp') && (
        <g transform={`translate(${preset === 'both' ? 336 : 164}, 58)`}>
          <rect x="0" y="0" width={preset === 'both' ? 256 : 312} height="236" rx="16" fill="#fffbeb" stroke="#d97706" strokeWidth="2.5" />
          <text x={preset === 'both' ? 128 : 156} y="38" textAnchor="middle" fill="#92400e" fontSize="14" fontWeight="700">Respiration</text>
          <text x={preset === 'both' ? 128 : 156} y="88" textAnchor="middle" fill="#334155" fontSize="11.5">• Happens day &amp; night</text>
          <text x={preset === 'both' ? 128 : 156} y="126" textAnchor="middle" fill="#334155" fontSize="11.5">• Uses Glucose + O₂</text>
          <text x={preset === 'both' ? 128 : 156} y="164" textAnchor="middle" fill="#334155" fontSize="11.5">• Releases CO₂ + Water</text>
          <text x={preset === 'both' ? 128 : 156} y="202" textAnchor="middle" fill="#d97706" fontSize="11" fontWeight="700">Releases usable energy</text>
        </g>
      )}
      <NoteFooter text="Photosynthesis builds food; respiration breaks it down to release energy." />
    </LabCanvas>
  );
}

/* S36 — Snail and Aquatic Plant Experiment (Fig. 10.12) */
export function Sim36SnailPlant({ preset = 'snail' }) {
  const cfg = {
    snail: { title: 'Tube A: Snail Only', color: '#fde68a', res: 'Higher CO₂ (Snail respires)', tone: 'amber' },
    plant: { title: 'Tube B: Plant in Light', color: '#bbf7d0', res: 'Lower CO₂ (Plant absorbs CO₂)', tone: 'emerald' },
    both: { title: 'Tube C: Snail + Plant (Light)', color: '#bae6fd', res: 'Balanced (depends on relative rates)', tone: 'sky' },
    water: { title: 'Tube D: Water Only (Control)', color: '#e0f2fe', res: 'Unchanged Baseline', tone: 'slate' },
  }[preset] || { title: 'Tube A', color: '#fde68a', res: '', tone: 'amber' };

  return (
    <LabCanvas>
      <TestTube x={277} y={88} w={86} h={192} fillRatio={0.76} liquidColor={cfg.color} />
      {(preset === 'snail' || preset === 'both') && <ScenePhoto src={SCENE_PHOTOS.snail} x={286} y={214} w={48} h={48} />}
      {(preset === 'plant' || preset === 'both') && <ScenePhoto src={SCENE_PHOTOS.aquaticPlant} x={318} y={168} w={56} h={88} />}
      <StatusPill x={320} y={40} text={cfg.title} tone="teal" width={236} />
      <StatusPill x={320} y={306} text={cfg.res} tone={cfg.tone} width={286} />
      <NoteFooter text="Fig. 10.12: CO₂ indicator after 2–3 h in light — snail raises CO₂, plant in light lowers it." />
    </LabCanvas>
  );
}

/* S37 — Balance of Oxygen and Carbon Dioxide */
export function Sim37GasBalance({ preset = 'with' }) {
  const ok = preset === 'with';
  return (
    <LabCanvas showBench={false}>
      <rect x="44" y="42" width="552" height="252" rx="18" fill={ok ? '#f0fdf4' : '#f1f5f9'} stroke={ok ? '#86efac' : '#94a3b8'} strokeWidth="2" />
      {ok && (
        <>
          <PottedPlant x={182} y={214} height={96} label="Plants" />
          <line x1="234" y1="138" x2="394" y2="138" stroke="#059669" strokeWidth="4" className="c7s10-flow" />
          <text x="314" y="124" textAnchor="middle" fill="#059669" fontSize="12" fontWeight="700">O₂ &amp; Food →</text>
          <line x1="394" y1="196" x2="234" y2="196" stroke="#0284c7" strokeWidth="4" className="c7s10-flow" />
          <text x="314" y="218" textAnchor="middle" fill="#0284c7" fontSize="12" fontWeight="700">← CO₂</text>
        </>
      )}
      <g transform={`translate(${ok ? 458 : 320}, 178)`}>
        <circle cx="0" cy="-24" r="24" fill="#fed7aa" stroke="#9a3412" />
        <rect x="-28" y="4" width="56" height="52" rx="16" fill="#0f766e" />
        <text x="0" y="76" textAnchor="middle" fill="#0f172a" fontSize="12" fontWeight="700">Animals / Humans</text>
      </g>
      <StatusPill x={320} y={66} text={ok ? 'Cycle Keeps O₂ & CO₂ Balanced' : 'No Plants → No Replenished O₂ or Food!'} tone={ok ? 'emerald' : 'rose'} width={296} />
      <NoteFooter text="Conceptual interdependence diagram (no numerical global forecasts)." />
    </LabCanvas>
  );
}

/* S38 — Build a Bottle Garden */
export function Sim38BottleGarden({ preset = 'sealed' }) {
  const sealed = preset === 'sealed';
  return (
    <LabCanvas>
      <rect x="234" y="76" width="172" height="226" rx="28" fill="#f0f9ff" stroke="#475569" strokeWidth="3" />
      {sealed && <rect x="288" y="54" width="64" height="22" rx="6" fill="#0f766e" />}
      <rect x="236" y="246" width="168" height="54" rx="10" fill="#78350f" opacity="0.8" />
      <PottedPlant x={320} y={244} height={92} potColor="transparent" />
      {sealed && <SimpleSun x={110} y={84} r={22} />}
      <StatusPill
        x={320}
        y={32}
        text={sealed ? 'Sealed in Light: Internal Gas & Water Cycling' : 'Step 1: Add Soil, Plant & Water'}
        tone={sealed ? 'emerald' : 'sky'}
        width={306}
      />
      <NoteFooter text="A sealed bottle garden acts as a miniature ecosystem in suitable light." />
    </LabCanvas>
  );
}

/* S39 — Virtual Greenhouse */
export function Sim39Greenhouse({ preset = 'balanced' }) {
  const cfg = {
    balanced: { h: 132, c: '#16a34a', wilt: false, t: 'Good Light, Water & CO₂ → Thriving Growth', tone: 'emerald' },
    dim: { h: 86, c: '#ca8a04', wilt: false, t: 'Dim Light → Slower, Paler Growth', tone: 'amber' },
    dry: { h: 72, c: '#a16207', wilt: true, t: 'Low Water → Wilted Growth', tone: 'rose' },
    noco2: { h: 78, c: '#ca8a04', wilt: false, t: 'Low CO₂ → Weak Growth, Less Food Made', tone: 'amber' },
  }[preset] || { h: 132, c: '#16a34a', wilt: false, t: '', tone: 'emerald' };

  return (
    <LabCanvas showBench={false}>
      <polygon points="104,116 320,38 536,116 536,304 104,304" fill={preset === 'dim' ? '#e2e8f0' : '#f0fdf4'} stroke="#475569" strokeWidth="3" />
      <PottedPlant x={320} y={248} height={cfg.h} leafColor={cfg.c} wilt={cfg.wilt} />
      <StatusPill x={320} y={96} text={cfg.t} tone={cfg.tone} width={286} />
      <NoteFooter text="Qualitative comparison of growing conditions (no universal optimal numbers claimed)." />
    </LabCanvas>
  );
}

/* S40 — From Seedling to Crop */
export function Sim40SeedlingToCrop({ preset = 'crop' }) {
  const h = { seedling: 52, growing: 102, crop: 146 }[preset] ?? 146;
  return (
    <LabCanvas>
      <SimpleSun x={108} y={76} r={22} />
      <PottedPlant x={210} y={266} height={h} potColor="#78350f" />
      <PottedPlant x={320} y={266} height={h} potColor="#78350f" />
      <PottedPlant x={430} y={266} height={h} potColor="#78350f" />
      <StatusPill
        x={320}
        y={40}
        text={preset === 'seedling' ? 'Stage 1: Seedling Establishment' : preset === 'growing' ? 'Stage 2: Active Photosynthesis & Transport' : 'Stage 3: Mature Crop (Stored Food)'}
        tone="emerald"
        width={296}
      />
      <NoteFooter text="Photosynthesis, xylem/phloem transport, and respiration all work together for crop growth." />
    </LabCanvas>
  );
}
