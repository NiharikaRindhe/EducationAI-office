// Class 7 Science Chapter 9 — Animal Feeding & Upper Digestion (S01–S08)
import { LabCanvas, TestTube, StatusPill, NoteFooter, TokenBadge } from './BioPrimitives';
import ScenePhoto from '../../shared/ScenePhoto';
import { SCENE_PHOTOS } from '../../shared/scenePhotos';

/* S01 — Animal Feeding Explorer */
export function Sim01AnimalFeeding({ preset = 'bee' }) {
  const info = {
    bee: { name: 'Bee', mode: 'Sucks nectar with a tube-like mouthpart', pill: 'Nectar Sucking', tone: 'amber' },
    sunbird: { name: 'Sunbird', mode: 'Sips nectar deep inside flowers with curved beak', pill: 'Nectar Sipping', tone: 'orange' },
    infant: { name: 'Infant Mammal', mode: 'Feeds on mother’s milk for early growth', pill: 'Milk Feeding', tone: 'sky' },
    python: { name: 'Python (Snake)', mode: 'Swallows whole prey without chewing', pill: 'Swallowing Whole', tone: 'emerald' },
    filter: { name: 'Aquatic Filter Feeder', mode: 'Filters tiny floating food particles from water', pill: 'Filter Feeding', tone: 'teal' },
  }[preset] || { name: 'Bee', mode: '', pill: 'Nectar Sucking', tone: 'amber' };

  return (
    <LabCanvas showBench={false}>
      <rect x="44" y="34" width="552" height="276" rx="18" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
      <StatusPill x={320} y={64} text={`${info.name} — ${info.pill}`} tone={info.tone} width={274} />
      <ScenePhoto
        src={{ bee: SCENE_PHOTOS.beeNectar, sunbird: SCENE_PHOTOS.sunbirdNectar, infant: SCENE_PHOTOS.calfMilk, python: SCENE_PHOTOS.pythonSwallow, filter: SCENE_PHOTOS.filterFeeder }[preset] || SCENE_PHOTOS.beeNectar}
        x={150}
        y={82}
        w={340}
        h={186}
      />
      <text x="320" y="282" textAnchor="middle" fill="#334155" fontSize="12" fontWeight="600">{info.mode}</text>
      <NoteFooter text="Animals have varied mouthparts and bodies suited to how they obtain food." />
    </LabCanvas>
  );
}

/* S02 — Human Digestive System Explorer (reuses alimentary_canal.jpg) */
export function Sim02DigestiveSystem({ preset = 'all' }) {
  const highlights = {
    all: { label: 'Alimentary Canal + Liver & Pancreas', note: 'Food travels mouth → oesophagus → stomach → small & large intestine → anus.' },
    mouth: { label: 'Mouth & Oesophagus', note: 'Teeth chew food; saliva begins starch breakdown; food pipe pushes food down.' },
    stomach: { label: 'Stomach', note: 'Churns food and mixes it with acid, mucus, and digestive juices.' },
    glands: { label: 'Liver & Pancreas (Accessory)', note: 'Release bile and pancreatic juice into the small intestine (food does not pass through them).' },
    intestines: { label: 'Small & Large Intestine, Rectum & Anus', note: 'Nutrients absorbed in small intestine; water absorbed in large intestine; waste exits anus.' },
  }[preset] || { label: 'Alimentary Canal', note: '' };

  return (
    <LabCanvas showBench={false}>
      <rect x="24" y="18" width="592" height="302" rx="16" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.5" />
      <image
        href={SCENE_PHOTOS.alimentaryCanal}
        x="78"
        y="28"
        width="210"
        height="258"
        preserveAspectRatio="xMidYMid meet"
      />
      <text x="52" y="62" fill="#9f1239" fontSize="10" fontWeight="700">Mouth</text>
      <line x1="86" y1="58" x2="148" y2="62" stroke="#9f1239" strokeWidth="1.2" />
      <text x="44" y="108" fill="#9f1239" fontSize="10" fontWeight="700">Food pipe</text>
      <line x1="92" y1="104" x2="168" y2="112" stroke="#9f1239" strokeWidth="1.2" />
      <text x="40" y="158" fill="#b45309" fontSize="10" fontWeight="700">Liver</text>
      <line x1="68" y1="154" x2="132" y2="162" stroke="#b45309" strokeWidth="1.2" />
      <text x="292" y="168" fill="#be123c" fontSize="10" fontWeight="700">Stomach</text>
      <line x1="288" y1="164" x2="236" y2="168" stroke="#be123c" strokeWidth="1.2" />
      <text x="292" y="196" fill="#a16207" fontSize="10" fontWeight="700">Pancreas</text>
      <line x1="288" y1="192" x2="228" y2="188" stroke="#a16207" strokeWidth="1.2" />
      <text x="36" y="236" fill="#9f1239" fontSize="10" fontWeight="700">Large</text>
      <text x="36" y="248" fill="#9f1239" fontSize="10" fontWeight="700">intestine</text>
      <line x1="78" y1="238" x2="128" y2="228" stroke="#9f1239" strokeWidth="1.2" />
      <text x="292" y="248" fill="#c2410c" fontSize="10" fontWeight="700">Small</text>
      <text x="292" y="260" fill="#c2410c" fontSize="10" fontWeight="700">intestine</text>
      <line x1="288" y1="248" x2="214" y2="236" stroke="#c2410c" strokeWidth="1.2" />
      <text x="292" y="292" fill="#9f1239" fontSize="10" fontWeight="700">Anus</text>
      <line x1="288" y1="288" x2="196" y2="286" stroke="#9f1239" strokeWidth="1.2" />
      <text x="188" y="318" textAnchor="middle" fill="#0f766e" fontSize="11" fontWeight="700">Human digestive tract</text>
      {/* Highlight panel */}
      <g transform="translate(348, 62)">
        <rect x="0" y="0" width="246" height="222" rx="14" fill="#f8fafc" stroke="#cbd5e1" />
        <text x="16" y="30" fill="#0f766e" fontSize="13" fontWeight="700">{highlights.label}</text>
        <line x1="16" y1="42" x2="230" y2="42" stroke="#e2e8f0" />
        <text x="16" y="68" fill="#334155" fontSize="11.2" fontWeight="600">Pathway (Food passes inside):</text>
        {['1. Mouth (Buccal cavity)', '2. Food pipe (Oesophagus)', '3. Stomach', '4. Small intestine', '5. Large intestine → Rectum → Anus'].map((s, i) => (
          <text key={s} x="20" y={90 + i * 20} fill="#475569" fontSize="10.8">{s}</text>
        ))}
        <text x="16" y="200" fill="#b45309" fontSize="10.5" fontWeight="700">Separate glands: Liver &amp; Pancreas</text>
      </g>
      <NoteFooter text={highlights.note} />
    </LabCanvas>
  );
}

/* S03 — Chewing and Mechanical Digestion */
export function Sim03Chewing({ preset = 'mid' }) {
  const pieces = preset === 'whole' ? 1 : preset === 'mid' ? 6 : 18;
  return (
    <LabCanvas showBench={false}>
      <rect x="86" y="54" width="468" height="236" rx="28" fill="#fff1f2" stroke="#fda4af" strokeWidth="2.5" />
      {/* Upper & lower teeth */}
      {[170, 220, 270, 320, 370, 420].map((tx) => (
        <g key={tx}>
          <rect x={tx} y="60" width="38" height="32" rx="8" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.5" />
          <rect x={tx} y={preset === 'mid' ? 242 : 252} width="38" height="32" rx="8" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.5" />
        </g>
      ))}
      {/* Food pieces */}
      {pieces === 1 && <rect x="260" y="142" width="120" height="62" rx="18" fill="#d97706" stroke="#92400e" strokeWidth="2" />}
      {pieces === 6 &&
        [[240, 150], [292, 146], [344, 152], [254, 192], [308, 196], [358, 190]].map(([cx, cy], i) => (
          <circle key={i} cx={cx} cy={cy} r="18" fill="#d97706" stroke="#92400e" strokeWidth="1.5" />
        ))}
      {pieces === 18 &&
        Array.from({ length: 18 }).map((_, i) => (
          <circle key={i} cx={224 + (i % 6) * 38} cy={146 + Math.floor(i / 6) * 28} r="9" fill="#d97706" stroke="#92400e" strokeWidth="1" />
        ))}
      <StatusPill
        x={320}
        y={34}
        text={preset === 'whole' ? 'Large Food Piece' : preset === 'mid' ? 'Broken Into Smaller Pieces' : 'Larger Surface Area for Saliva'}
        tone="teal"
        width={256}
      />
      <NoteFooter text="Mechanical digestion makes pieces smaller without changing the food’s chemical identity." />
    </LabCanvas>
  );
}

/* S04 — Chapati and Saliva */
export function Sim04ChapatiSaliva({ preset = 'short' }) {
  const long = preset === 'long';
  return (
    <LabCanvas showBench={false}>
      <rect x="44" y="42" width="552" height="252" rx="18" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
      <text x="190" y="84" textAnchor="middle" fill="#92400e" fontSize="13" fontWeight="700">Starch Chains</text>
      <text x="456" y="84" textAnchor="middle" fill="#0f766e" fontSize="13" fontWeight="700">Simpler Sugars (Sweeter)</text>

      {/* Starch chain */}
      <g transform="translate(106, 150)">
        {[0, 32, 64, 96, 128].map((cx) => (
          <circle key={cx} cx={cx} cy="0" r="14" fill="#fbbf24" stroke="#92400e" strokeWidth="1.5" opacity={long ? 0.35 : 1} />
        ))}
      </g>
      <text x="320" y="156" textAnchor="middle" fill="#0284c7" fontSize="22" fontWeight="700">→</text>
      <text x="320" y="128" textAnchor="middle" fill="#0284c7" fontSize="11.5" fontWeight="700">Saliva</text>

      {/* Separated sugar units */}
      <g transform="translate(386, 150)">
        {[0, 42, 84, 126, 168].map((cx, i) => (
          <circle key={cx} cx={cx} cy={long ? (i % 2 === 0 ? -12 : 14) : 0} r="11" fill="#34d399" stroke="#065f46" strokeWidth="1.5" opacity={long ? 1 : 0.25} />
        ))}
      </g>

      <StatusPill
        x={320}
        y={254}
        text={long ? 'Longer Chew: More Sugar Formed → Sweeter Taste' : 'Short Chew: Mostly Starch Left'}
        tone={long ? 'emerald' : 'amber'}
        width={318}
      />
      <NoteFooter text="Saliva starts breaking starch down into simpler sugars right inside the mouth." />
    </LabCanvas>
  );
}

/* S05 — Rice and Iodine Investigation (Activity 9.1) */
export function Sim05RiceIodine({ preset = 'after' }) {
  const tested = preset === 'after';
  return (
    <LabCanvas>
      {/* Tube A: Boiled rice */}
      <TestTube x={192} y={96} w={56} h={186} fillRatio={0.62} liquidColor={tested ? '#1e1b4b' : '#f1f5f9'} />
      <text x="220" y="78" textAnchor="middle" fill="#0f172a" fontSize="12" fontWeight="700">Tube A: Boiled Rice</text>
      <StatusPill x={220} y={306} text={tested ? 'Blue-Black (Starch)' : 'Before Iodine'} tone={tested ? 'slate' : 'sky'} width={156} />

      {/* Tube B: Chewed rice */}
      <TestTube x={392} y={96} w={56} h={186} fillRatio={0.62} liquidColor={tested ? '#fde68a' : '#f1f5f9'} />
      <text x="420" y="78" textAnchor="middle" fill="#0f172a" fontSize="12" fontWeight="700">Tube B: Chewed Rice</text>
      <StatusPill x={420} y={306} text={tested ? 'Light / No Blue-Black' : 'Before Iodine'} tone={tested ? 'amber' : 'sky'} width={164} />

      {tested && <StatusPill x={320} y={34} text="Saliva Broke Down Starch in Tube B" tone="teal" width={256} />}
      <NoteFooter text="Activity 9.1: Iodine turns blue-black with starch; chewed rice shows less or no blue-black." />
    </LabCanvas>
  );
}

/* S06 — Starch Test Comparison */
export function Sim06StarchComparison({ preset = 'chapati' }) {
  const cfg = {
    chapati: { title: 'Plain Chapati', color: '#1e1b4b', res: 'Blue-Black → Starch Present', tone: 'slate' },
    chewed: { title: 'Chewed Chapati', color: '#fde68a', res: 'Light/No Blue-Black → Starch Broken Down', tone: 'amber' },
    potato: { title: 'Mashed Potato', color: '#1e1b4b', res: 'Blue-Black → Rich in Starch', tone: 'slate' },
    riceflour: { title: 'Rice Flour + Saliva (35–45 min)', color: '#fef3c7', res: 'Much Lighter → Most Starch Digested', tone: 'emerald' },
  }[preset] || { title: 'Plain Chapati', color: '#1e1b4b', res: '', tone: 'slate' };

  return (
    <LabCanvas>
      <TestTube x={286} y={96} w={68} h={184} fillRatio={0.65} liquidColor={cfg.color} />
      <StatusPill x={320} y={44} text={cfg.title} tone="teal" width={256} />
      <StatusPill x={320} y={304} text={cfg.res} tone={cfg.tone} width={316} />
      <NoteFooter text="Iodine detects remaining starch—it does NOT directly test for sugar." />
    </LabCanvas>
  );
}

/* S07 — Food Pipe Wave Motion (Peristalsis) */
export function Sim07Peristalsis({ preset = 'mid' }) {
  const bolusY = { top: 96, mid: 186, bot: 248 }[preset] ?? 186;
  return (
    <LabCanvas showBench={false}>
      {/* Oesophagus tube walls */}
      <path d="M 276 48 Q 282 140 276 296" fill="none" stroke="#f43f5e" strokeWidth="14" strokeLinecap="round" opacity="0.45" />
      <path d="M 364 48 Q 358 140 364 296" fill="none" stroke="#f43f5e" strokeWidth="14" strokeLinecap="round" opacity="0.45" />
      {/* Contraction ring above bolus */}
      <ellipse cx="320" cy={bolusY - 30} rx="24" ry="10" fill="none" stroke="#e11d48" strokeWidth="4" />
      <text x="418" y={bolusY - 26} fill="#e11d48" fontSize="11" fontWeight="700">Site of contraction</text>
      {/* Food bolus */}
      <circle cx="320" cy={bolusY} r="22" fill="#d97706" stroke="#92400e" strokeWidth="2" />
      <text x="320" y={bolusY + 4} textAnchor="middle" fill="#fff" fontSize="10.5" fontWeight="700">Food</text>
      <ellipse cx="320" cy={bolusY + 34} rx="30" ry="12" fill="none" stroke="#0f766e" strokeWidth="3" strokeDasharray="5 4" />
      <text x="418" y={bolusY + 38} fill="#0f766e" fontSize="11" fontWeight="700">Site of relaxation</text>
      <text x="320" y="324" textAnchor="middle" fill="#0f766e" fontSize="12" fontWeight="700">Toward Stomach ↓</text>
      <StatusPill x={320} y={32} text="Wave-like Contractions Push Food Down" tone="teal" width={262} />
      <NoteFooter text="Schematic oesophagus: rhythmic wall squeezing pushes chewed food toward the stomach." />
    </LabCanvas>
  );
}

/* S08 — Inside the Stomach */
export function Sim08Stomach({ preset = 'churn' }) {
  return (
    <LabCanvas showBench={false}>
      {/* J-shaped stomach */}
      <path d="M 244 62 Q 210 176 266 244 Q 348 308 408 214 Q 442 156 352 132 Q 300 116 286 62 Z" fill="#fecdd3" stroke="#e11d48" strokeWidth="3.5" className={preset === 'churn' ? 'c7s9-pulse' : undefined} />
      {/* Semi-liquid contents */}
      <ellipse cx="332" cy="216" rx="56" ry="30" fill="#fbbf24" opacity="0.72" />
      <TokenBadge x={306} y={214} text="P" fill="#7c3aed" r={12} />
      <TokenBadge x={352} y={222} text="P" fill="#7c3aed" r={12} />

      <g transform="translate(56, 118)">
        <StatusPill x={90} y={0} text="Mucus: Protects Lining" tone="emerald" width={166} />
        <StatusPill x={90} y={42} text="Acid: Kills Germs & Helps Proteins" tone="rose" width={196} />
        <StatusPill x={90} y={84} text="Juices: Start Proteins" tone="amber" width={166} />
      </g>
      <StatusPill x={320} y={34} text={preset === 'enter' ? 'Food Enters Stomach' : preset === 'churn' ? 'Churning Forms Semi-Liquid Food' : 'Inner Lining Roles'} tone="teal" width={246} />
      <NoteFooter text="The stomach churns food and begins breaking down proteins into simpler forms." />
    </LabCanvas>
  );
}
