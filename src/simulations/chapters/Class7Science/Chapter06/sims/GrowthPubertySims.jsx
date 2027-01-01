// CH06-S01 through CH06-S10: Plant & human growth, variations, body structure, voice box, hair, skin pore, puberty vs adolescence.
import { LabCanvas, StatusPill, NoteFooter } from './GrowthPrimitives';
import ScenePhoto from '../../shared/ScenePhoto';
import { SCENE_PHOTOS } from '../../shared/scenePhotos';

export function Sim01SeedToPlant({ preset = 'mature' }) {
  const s = { seed: 0, sprout: 1, mature: 2, flower: 3 }[preset] ?? 2;
  return (
    <LabCanvas showBench={false}>
      <rect x="24" y="18" width="592" height="300" rx="18" fill="#f0f9ff" stroke="#cbd5e1" strokeWidth="1.5" />
      {s === 0 && <ellipse cx="320" cy="196" rx="28" ry="18" fill="#facc15" stroke="#854d0e" strokeWidth="2" />}
      {s === 1 && <ScenePhoto src={SCENE_PHOTOS.plantGrowthStages} x={150} y={68} w={340} h={196} />}
      {s === 2 && <ScenePhoto src={SCENE_PHOTOS.plantHealthy} x={214} y={62} w={212} h={206} />}
      {s === 3 && <ScenePhoto src={SCENE_PHOTOS.hibiscus} x={196} y={62} w={248} h={206} />}
      <StatusPill x="320" y="42" text={['1. Seed in Soil', '2. Young Seedling', '3. Mature Leafy Plant', '4. Flowering & New Seeds'][s]} tone="emerald" width={250} />
      <NoteFooter text="Maturity precedes reproduction — illustrative stages, not a fixed duration • NCERT p. 73" />
    </LabCanvas>
  );
}

export function Sim02HumanJourney({ preset = 'adolescent' }) {
  const list = [
    { id: 'infant', label: 'Infancy', h: 48, x: 96 },
    { id: 'child', label: 'Childhood', h: 86, x: 208 },
    { id: 'adolescent', label: 'Adolescence', h: 122, x: 320 },
    { id: 'adult', label: 'Adulthood', h: 146, x: 432 },
    { id: 'senior', label: 'Old Age', h: 138, x: 544 },
  ];
  return (
    <LabCanvas showBench={false}>
      <rect x="24" y="18" width="592" height="300" rx="18" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
      <line x1="44" y1="258" x2="596" y2="258" stroke="#94a3b8" strokeWidth="2" />
      {list.map((st) => {
        const sel = st.id === preset;
        return (
          <g key={st.id} opacity={sel ? 1 : 0.4}>
            {sel && <rect x={st.x - 42} y="62" width="84" height="218" rx="12" fill="#f0fdfa" stroke="#0f766e" strokeWidth="2" />}
            <rect x={st.x - 16} y={258 - st.h * 0.72} width="32" height={st.h * 0.72} rx="8" fill={sel ? '#0f766e' : '#64748b'} />
            <circle cx={st.x} cy={258 - st.h * 0.72 - 16} r="14" fill="#fde68a" stroke="#475569" strokeWidth="1.5" />
            <text x={st.x} y="274" textAnchor="middle" fill={sel ? '#0f766e' : '#475569'} fontSize="11" fontWeight="700">{st.label}</text>
          </g>
        );
      })}
      <StatusPill x="320" y="42" text="Adolescence Bridges Childhood & Adulthood" tone="teal" width={316} />
      <NoteFooter text="Age boundaries vary for every person — no fixed appearance • NCERT p. 74" />
    </LabCanvas>
  );
}

export function Sim03ChangesCards({ preset = 'height' }) {
  const m = {
    height: { t: 'Height & Build', d: 'Noticeable increase in height & limb length during teen years.' },
    strength: { t: 'Muscular Strength', d: 'Muscles develop gradually supporting sports & daily activity.' },
    voice: { t: 'Voice Changes', d: 'Voice box grows; voice may deepen or crack temporarily.' },
    emotions: { t: 'Emotions & Thinking', d: 'Curiosity, independence, sensitivity & changing moods.' },
  }[preset];
  return (
    <LabCanvas showBench={false}>
      <rect x="24" y="18" width="592" height="300" rx="18" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
      <rect x="135" y="108" width="370" height="146" rx="16" fill="#fff" stroke="#0f766e" strokeWidth="2.2" />
      <text x="320" y="166" textAnchor="middle" fill="#0f172a" fontSize="20" fontWeight="800">{m.t}</text>
      <text x="320" y="204" textAnchor="middle" fill="#475569" fontSize="12.5" fontWeight="600">{m.d}</text>
      <StatusPill x="320" y="42" text="Activity 6.1: Fictional Growing-Up Observations" tone="teal" width={334} />
      <NoteFooter text="Uses anonymous fictional examples — no real student ranking • NCERT pp. 74–75" />
    </LabCanvas>
  );
}

export function Sim04HeightCurves({ preset = 'both' }) {
  return (
    <LabCanvas showBench={false}>
      <rect x="24" y="18" width="592" height="300" rx="18" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
      <line x1="92" y1="266" x2="548" y2="266" stroke="#475569" strokeWidth="2" />
      <line x1="92" y1="76" x2="92" y2="266" stroke="#475569" strokeWidth="2" />
      <text x="320" y="290" textAnchor="middle" fill="#475569" fontSize="11" fontWeight="700">Illustrative Adolescence Timeline →</text>
      <text x="58" y="172" textAnchor="middle" fill="#475569" fontSize="11" fontWeight="700" transform="rotate(-90 58 172)">Relative Height</text>
      {(preset === 'both' || preset === 'early') && (
        <path d="M 105 240 Q 200 220 265 130 T 520 106" fill="none" stroke="#0f766e" strokeWidth="4" strokeLinecap="round" />
      )}
      {(preset === 'both' || preset === 'later') && (
        <path d="M 105 246 Q 280 232 365 148 T 520 102" fill="none" stroke="#d97706" strokeWidth="4" strokeLinecap="round" />
      )}
      <StatusPill x="220" y="42" text="Early Spurt (Teal)" tone="teal" width={144} />
      <StatusPill x="420" y="42" text="Later Spurt (Amber)" tone="amber" width={154} />
      <NoteFooter text="Illustrative curves only — not a growth chart or adult-height predictor • NCERT pp. 75–76" />
    </LabCanvas>
  );
}

export function Sim05BodyDev({ preset = 'teen' }) {
  const teen = preset === 'teen';
  return (
    <LabCanvas showBench={false}>
      <rect x="24" y="18" width="592" height="300" rx="18" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
      <g transform="translate(320, 260)">
        <circle cx="0" cy={teen ? -168 : -122} r={teen ? 20 : 18} fill="#fde68a" stroke="#475569" strokeWidth="2" />
        <rect x={teen ? -36 : -24} y={teen ? -146 : -102} width={teen ? 72 : 48} height={teen ? 78 : 54} rx="14" fill="#0f766e" />
        <rect x={teen ? -22 : -16} y={teen ? -68 : -48} width={teen ? 16 : 12} height={teen ? 68 : 48} rx="5" fill="#334155" />
        <rect x={teen ? 6 : 4} y={teen ? -68 : -48} width={teen ? 16 : 12} height={teen ? 68 : 48} rx="5" fill="#334155" />
      </g>
      <StatusPill x="320" y="42" text={teen ? 'Adolescence: Broader Build & Rapid Growth' : 'Childhood: Earlier Proportion'} tone="teal" width={316} />
      <NoteFooter text="Clothed schematic figure — there is no single ideal body shape • NCERT p. 75" />
    </LabCanvas>
  );
}

export function Sim06VoiceBox({ preset = 'grown' }) {
  const grown = preset === 'grown';
  return (
    <LabCanvas showBench={false}>
      <rect x="24" y="18" width="592" height="300" rx="18" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
      <circle cx="320" cy="176" r={grown ? 76 : 52} fill="#e0f2fe" stroke="#0284c7" strokeWidth="3" />
      <line x1={320 - (grown ? 52 : 32)} y1="176" x2={320 + (grown ? 52 : 32)} y2="176" stroke="#0f766e" strokeWidth={grown ? 10 : 6} strokeLinecap="round" />
      <StatusPill x="320" y="42" text={grown ? 'Larger Larynx & Longer Vocal Folds → Deeper Pitch' : 'Smaller Larynx → Higher Pitch'} tone="sky" width={352} />
      <NoteFooter text="Illustrative schematic — voice changes vary widely & may crack temporarily • NCERT p. 76" />
    </LabCanvas>
  );
}

export function Sim07HairGrowth({ preset = 'facial' }) {
  const m = {
    facial: 'Facial hair (moustache/beard) develops gradually in many boys.',
    underarm: 'Hair develops in underarms across teens at varied paces.',
    other: 'Body hair patterns naturally vary by individual & genetics.',
  }[preset];
  return (
    <LabCanvas showBench={false}>
      <rect x="24" y="18" width="592" height="300" rx="18" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
      <rect x="135" y="114" width="370" height="132" rx="16" fill="#fff" stroke="#0f766e" strokeWidth="2" />
      <text x="320" y="168" textAnchor="middle" fill="#0f172a" fontSize="18" fontWeight="800">{preset.toUpperCase()} REGION</text>
      <text x="320" y="204" textAnchor="middle" fill="#475569" fontSize="12.5" fontWeight="600">{m}</text>
      <StatusPill x="320" y="42" text="Hair Growth During Puberty Is Completely Normal" tone="emerald" width={334} />
      <NoteFooter text="Non-explicit educational summary — timing differs for everyone • NCERT pp. 76–77" />
    </LabCanvas>
  );
}

export function Sim08Pimples({ preset = 'blocked' }) {
  const m = {
    clear: { t: '1. Clear Skin Pore', c: '#bae6fd', d: 'Natural oil flows freely to the surface' },
    oil: { t: '2. Extra Oil Produced', c: '#facc15', d: 'Hormones can increase oil gland activity' },
    blocked: { t: '3. Blocked & Inflamed Pore', c: '#f43f5e', d: 'Oil + dead skin cells may block the pore' },
    care: { t: '4. Gentle Daily Hygiene', c: '#22c55e', d: 'Wash gently with clean water; avoid squeezing' },
  }[preset];
  return (
    <LabCanvas showBench={false}>
      <rect x="24" y="18" width="592" height="300" rx="18" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
      <rect x="145" y="132" width="350" height="122" rx="12" fill="#fed7aa" stroke="#ea580c" strokeWidth="2" />
      <rect x="292" y="128" width="56" height="96" rx="16" fill="#fff" stroke="#9a3412" strokeWidth="2" />
      <circle cx="320" cy="148" r="22" fill={m.c} stroke="#334155" strokeWidth="1.6" />
      <StatusPill x="320" y="42" text={`${m.t}: ${m.d}`} tone="amber" width={400} />
      <NoteFooter text="Acne has multiple causes — no squeezing or guaranteed cure claims • NCERT pp. 76, 85" />
    </LabCanvas>
  );
}

export function Sim09OwnPace({ preset = 'compare' }) {
  return (
    <LabCanvas showBench={false}>
      <rect x="24" y="18" width="592" height="300" rx="18" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
      {(preset === 'compare' || preset === 'a') && (
        <g transform="translate(80, 128)">
          <rect x="0" y="-22" width="480" height="44" rx="12" fill="#f0fdfa" stroke="#0f766e" strokeWidth="2" />
          <text x="20" y="5" fill="#115e59" fontSize="12" fontWeight="800">Fictional Student A: Height spurt → Voice change → Hair growth</text>
        </g>
      )}
      {(preset === 'compare' || preset === 'b') && (
        <g transform="translate(80, 212)">
          <rect x="0" y="-22" width="480" height="44" rx="12" fill="#fffbeb" stroke="#d97706" strokeWidth="2" />
          <text x="20" y="5" fill="#92400e" fontSize="12" fontWeight="800">Fictional Student B: Hair growth → Height spurt → Voice change</text>
        </g>
      )}
      <StatusPill x="320" y="42" text="Both Timelines Are Healthy & Normal!" tone="emerald" width={290} />
      <NoteFooter text="No maturity score or comparison ranking — everyone grows at their own pace • NCERT p. 76" />
    </LabCanvas>
  );
}

export function Sim10PubertyVsAdol({ preset = 'compare' }) {
  return (
    <div className="flex h-full w-full flex-col justify-center gap-3 p-3">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {(preset === 'compare' || preset === 'external') && (
          <div className="rounded-2xl border border-teal-200 bg-teal-50/70 p-4">
            <div className="text-sm font-extrabold text-teal-900">External Changes</div>
            <p className="mt-2 text-xs text-slate-700">Height growth, voice change, facial/body hair, skin oiliness &amp; build changes.</p>
          </div>
        )}
        {(preset === 'compare' || preset === 'internal') && (
          <div className="rounded-2xl border border-sky-200 bg-sky-50/70 p-4">
            <div className="text-sm font-extrabold text-sky-900">Internal Changes</div>
            <p className="mt-2 text-xs text-slate-700">Hormonal signalling &amp; maturation preparing the body for adulthood (including menstruation in girls).</p>
          </div>
        )}
      </div>
      <p className="px-3 text-center text-xs font-semibold leading-5 text-slate-600">
        <strong>Adolescence</strong> covers broader physical, emotional and social growth.
        {' '}<strong>Puberty</strong> is the stage of external and internal body changes • NCERT pp. 77, 87
      </p>
    </div>
  );
}
