// Class 7 Science Chapter 9 — Animal Breathing & Healthy Habits (S33–S39)
import { LabCanvas, StatusPill, NoteFooter, TokenBadge } from './BioPrimitives';
import ScenePhoto from '../../shared/ScenePhoto';
import { SCENE_PHOTOS } from '../../shared/scenePhotos';

/* S33 — Fish Gills Explorer */
export function Sim33FishGills({ preset = 'flow' }) {
  const flow = preset === 'flow';
  return (
    <LabCanvas showBench={false}>
      <rect x="28" y="28" width="584" height="284" rx="16" fill="#e0f2fe" stroke="#93c5fd" />
      {/* Fish body */}
      <ellipse cx="320" cy="176" rx="134" ry="68" fill="#fb923c" stroke="#9a3412" strokeWidth="2.5" />
      <polygon points="444,176 516,126 516,226" fill="#f97316" stroke="#9a3412" strokeWidth="2.5" />
      <circle cx="234" cy="158" r="8" fill="#0f172a" />
      {/* Gill slits */}
      {[274, 290, 306].map((gx) => (
        <path key={gx} d={`M ${gx} 142 Q ${gx + 10} 176 ${gx} 210`} fill="none" stroke="#991b1b" strokeWidth="4.5" strokeLinecap="round" />
      ))}
      {flow && (
        <>
          <line x1="114" y1="184" x2="210" y2="184" stroke="#0284c7" strokeWidth="4" className="c7s9-flow" />
          <TokenBadge x={162} y={162} text="O₂" fill="#059669" r={13} />
          <line x1="308" y1="196" x2="364" y2="256" stroke="#64748b" strokeWidth="3.5" className="c7s9-flow" />
          <TokenBadge x={368} y={260} text="CO₂" fill="#475569" r={14} />
        </>
      )}
      <StatusPill x={320} y={56} text={flow ? 'Water Passes Gills: Dissolved O₂ In, CO₂ Out' : 'Gills Have Rich Blood Supply'} tone="teal" width={306} />
      <NoteFooter text="Fish extract dissolved oxygen from water using gills." />
    </LabCanvas>
  );
}

/* S34 — Tadpole and Adult Frog Breathing */
export function Sim34FrogLifeStages({ preset = 'tadpole' }) {
  const cfg = {
    tadpole: { bg: '#bae6fd', title: 'Tadpole (In Water)', organ: 'Breathes using GILLS', tone: 'sky' },
    land: { bg: '#dcfce7', title: 'Adult Frog (On Land)', organ: 'Breathes using LUNGS', tone: 'emerald' },
    water: { bg: '#e0f2fe', title: 'Adult Frog (In Water)', organ: 'Gas exchange through MOIST SKIN', tone: 'teal' },
  }[preset] || { bg: '#bae6fd', title: 'Tadpole', organ: '', tone: 'sky' };

  return (
    <LabCanvas showBench={false}>
      <rect x="44" y="34" width="552" height="274" rx="18" fill={cfg.bg} stroke="#94a3b8" strokeWidth="1.5" />
      <StatusPill x={320} y={70} text={cfg.title} tone={cfg.tone} width={224} />
      {preset === 'tadpole' ? (
        <g transform="translate(320, 182)">
          <ellipse cx="-24" cy="0" rx="46" ry="28" fill="#4d7c0f" stroke="#1a2e05" strokeWidth="2" />
          <path d="M 22 0 Q 94 -22 142 0 Q 94 22 22 0 Z" fill="#65a30d" />
          <line x1="-18" y1="-28" x2="-28" y2="-44" stroke="#e11d48" strokeWidth="4" />
          <line x1="-8" y1="-28" x2="-8" y2="-46" stroke="#e11d48" strokeWidth="4" />
          <text x="0" y="64" textAnchor="middle" fill="#1e293b" fontSize="13" fontWeight="700">{cfg.organ}</text>
        </g>
      ) : (
        <g transform="translate(320, 182)">
          <ellipse cx="0" cy="6" rx="68" ry="42" fill="#16a34a" stroke="#14532d" strokeWidth="2.5" />
          <circle cx="-30" cy="-34" r="14" fill="#16a34a" stroke="#14532d" strokeWidth="2" />
          <circle cx="30" cy="-34" r="14" fill="#16a34a" stroke="#14532d" strokeWidth="2" />
          <circle cx="-30" cy="-34" r="5" fill="#0f172a" />
          <circle cx="30" cy="-34" r="5" fill="#0f172a" />
          {preset === 'land' ? (
            <>
              <ellipse cx="-16" cy="4" rx="14" ry="18" fill="#fda4af" />
              <ellipse cx="16" cy="4" rx="14" ry="18" fill="#fda4af" />
            </>
          ) : (
            <>
              <TokenBadge x={-78} y={-24} text="O₂" fill="#059669" r={13} />
              <TokenBadge x={78} y={-24} text="CO₂" fill="#475569" r={14} />
            </>
          )}
          <text x="0" y="84" textAnchor="middle" fill="#1e293b" fontSize="13" fontWeight="700">{cfg.organ}</text>
        </g>
      )}
      <NoteFooter text="Amphibians adapt their breathing organs to both life stage and habitat." />
    </LabCanvas>
  );
}

/* S35 — Earthworm Skin Breathing */
export function Sim35Earthworm({ preset = 'moist' }) {
  const moist = preset === 'moist';
  return (
    <LabCanvas showBench={false}>
      <rect x="44" y="42" width="552" height="258" rx="18" fill={moist ? '#d6d3d1' : '#fef3c7'} stroke="#a8a29e" />
      <rect x="128" y="156" width="384" height="44" rx="22" fill={moist ? '#b45309' : '#d6a477'} stroke="#78350f" strokeWidth="2.5" />
      {[178, 224, 270, 316, 362, 408, 454].map((sx) => (
        <line key={sx} x1={sx} y1="156" x2={sx} y2="200" stroke="#78350f" strokeWidth="2" />
      ))}
      {moist && (
        <>
          <TokenBadge x={236} y={122} text="O₂ ↓" fill="#059669" r={18} />
          <TokenBadge x={404} y={122} text="CO₂ ↑" fill="#475569" r={20} />
        </>
      )}
      <StatusPill
        x={320}
        y={68}
        text={moist ? 'Moist Skin Enables Gas Exchange' : 'Dry Skin Reduces Gas Exchange!'}
        tone={moist ? 'emerald' : 'rose'}
        width={256}
      />
      <NoteFooter text="Earthworms breathe directly through their thin, moist outer skin." />
    </LabCanvas>
  );
}

/* S36 — Animal Breathing Comparison */
export function Sim36AnimalBreathingCompare({ preset = 'mammal' }) {
  const map = {
    mammal: ['Mammal (e.g. Human, Dog)', 'Lungs', 'Rib cage & diaphragm drive airflow'],
    bird: ['Bird', 'Lungs', 'Birds breathe through lungs'],
    fish: ['Fish', 'Gills', 'Absorbs dissolved oxygen from water'],
    frog: ['Frog (Amphibian)', 'Gills / Lungs / Moist Skin', 'Changes across tadpole and adult stages'],
    worm: ['Earthworm', 'Moist Skin', 'No lungs or gills—exchanges gases across skin'],
  };
  const [name, organ, note] = map[preset] || map.mammal;
  return (
    <LabCanvas showBench={false}>
      <rect x="64" y="54" width="512" height="236" rx="18" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.8" />
      <ScenePhoto
        src={{ mammal: SCENE_PHOTOS.respiratory, bird: SCENE_PHOTOS.birds, fish: SCENE_PHOTOS.fish, frog: SCENE_PHOTOS.frog, worm: SCENE_PHOTOS.earthworm }[preset] || SCENE_PHOTOS.respiratory}
        x={86}
        y={78}
        w={250}
        h={176}
      />
      <StatusPill x={456} y={108} text={name} tone="teal" width={196} />
      <text x="456" y="168" textAnchor="middle" fill="#0f766e" fontSize="20" fontWeight="700">{organ}</text>
      <text x="456" y="206" textAnchor="middle" fill="#475569" fontSize="11.5" fontWeight="600">{note}</text>
      <NoteFooter text="Different animal groups evolved different breathing organs to suit their habitats." />
    </LabCanvas>
  );
}

/* S37 — Oral Hygiene Routine */
export function Sim37OralHygiene({ preset = 'brush' }) {
  const info = {
    brush: ['Brush Teeth Twice Daily', 'Removes trapped food bits & plaque from teeth'],
    tongue: ['Clean the Tongue Gently', 'Helps clear bacteria and food film'],
    rinse: ['Rinse Mouth After Meals', 'Washes away loose food particles and sugars'],
  }[preset] || ['Brush Teeth', ''];

  return (
    <LabCanvas showBench={false}>
      <rect x="64" y="54" width="512" height="236" rx="18" fill="#f0fdfa" stroke="#99f6e4" strokeWidth="2" />
      <g transform="translate(320, 168)">
        {[-96, -48, 0, 48, 96].map((tx) => (
          <rect key={tx} x={tx - 18} y="-22" width="36" height="44" rx="10" fill="#ffffff" stroke="#0f766e" strokeWidth="2.5" />
        ))}
      </g>
      <StatusPill x={320} y={88} text={info[0]} tone="teal" width={236} />
      <text x="320" y="252" textAnchor="middle" fill="#334155" fontSize="12.5" fontWeight="600">{info[1]}</text>
      <NoteFooter text="Good oral hygiene protects teeth and gums right where digestion starts." />
    </LabCanvas>
  );
}

/* S38 — Digestive Health Daily Routine */
export function Sim38DigestiveRoutine({ preset = 'balanced' }) {
  const info = {
    balanced: ['Balanced Meals on Time', 'Includes carbs, proteins, healthy fats, vitamins & minerals'],
    fibre: ['Fibre-Rich Foods & Clean Water', 'Supports smooth bowel movement and helpful gut microbes'],
    mindful: ['Chew Well & Eat Mindfully', 'Breaks food into smaller pieces so saliva works effectively'],
  }[preset] || ['Balanced Meals', ''];

  return (
    <LabCanvas showBench={false}>
      <rect x="64" y="54" width="512" height="236" rx="18" fill="#ecfdf5" stroke="#86efac" strokeWidth="2" />
      <StatusPill x={320} y={114} text={info[0]} tone="emerald" width={274} />
      <text x="320" y="184" textAnchor="middle" fill="#1e293b" fontSize="13" fontWeight="600">{info[1]}</text>
      <NoteFooter text="Qualitative daily habits for healthy digestion (no personal tracking or scoring)." />
    </LabCanvas>
  );
}

/* S39 — Box Breathing Visual Guide */
export function Sim39BoxBreathing({ preset = 'inhale' }) {
  const map = {
    inhale: { label: '1. Inhale Slowly', side: 'top', color: '#0f766e' },
    hold1: { label: '2. Gentle Pause', side: 'right', color: '#0284c7' },
    exhale: { label: '3. Exhale Slowly', side: 'bottom', color: '#d97706' },
    hold2: { label: '4. Gentle Pause', side: 'left', color: '#64748b' },
  };
  const cfg = map[preset] || map.inhale;

  return (
    <LabCanvas showBench={false}>
      <rect x="210" y="76" width="220" height="196" rx="16" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="4" />
      {cfg.side === 'top' && <line x1="210" y1="76" x2="430" y2="76" stroke={cfg.color} strokeWidth="9" strokeLinecap="round" />}
      {cfg.side === 'right' && <line x1="430" y1="76" x2="430" y2="272" stroke={cfg.color} strokeWidth="9" strokeLinecap="round" />}
      {cfg.side === 'bottom' && <line x1="430" y1="272" x2="210" y2="272" stroke={cfg.color} strokeWidth="9" strokeLinecap="round" />}
      {cfg.side === 'left' && <line x1="210" y1="272" x2="210" y2="76" stroke={cfg.color} strokeWidth="9" strokeLinecap="round" />}
      <text x="320" y="182" textAnchor="middle" fill={cfg.color} fontSize="16" fontWeight="700">{cfg.label}</text>
      <text x="320" y="54" textAnchor="middle" fill="#475569" fontSize="11" fontWeight="700">1. Inhale →</text>
      <text x="488" y="180" textAnchor="middle" fill="#475569" fontSize="11" fontWeight="700">2. Pause ↓</text>
      <text x="320" y="298" textAnchor="middle" fill="#475569" fontSize="11" fontWeight="700">← 3. Exhale</text>
      <text x="152" y="180" textAnchor="middle" fill="#475569" fontSize="11" fontWeight="700">↑ 4. Pause</text>
      <NoteFooter text="Optional visual breathing diagram only—no mandatory breath holding required." />
    </LabCanvas>
  );
}
