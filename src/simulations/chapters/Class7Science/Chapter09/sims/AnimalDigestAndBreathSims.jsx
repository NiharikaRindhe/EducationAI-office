// Class 7 Science Chapter 9 — Animal Digestion & Breathing Mechanics (S17–S24)
import { LabCanvas, TestTube, StatusPill, NoteFooter } from './BioPrimitives';
import ScenePhoto from '../../shared/ScenePhoto';
import { SCENE_PHOTOS } from '../../shared/scenePhotos';

/* S17 — Cow Rumination Explorer */
export function Sim17CowRumination({ preset = 'graze' }) {
  const step = { graze: 0, swallow: 1, return: 2, chew: 3 }[preset] ?? 0;
  return (
    <LabCanvas showBench={false}>
      <rect x="44" y="34" width="552" height="274" rx="16" fill="#f0fdf4" stroke="#bbf7d0" strokeWidth="1.5" />
      <ScenePhoto src={SCENE_PHOTOS.cowDigestive} x={78} y={78} w={484} h={196} />
      <StatusPill
        x={320}
        y={58}
        text={['1. Quickly swallows grass', '2. Partly digests in rumen', '3. Cud returns to mouth', '4. Chews cud thoroughly'][step]}
        tone="emerald"
        width={266}
      />
      <NoteFooter text="Ruminants (like cows) bring partially digested food (cud) back to the mouth to chew again." />
    </LabCanvas>
  );
}

/* S18 — Bird Gizzard Explorer (Fig. 9.7) */
export function Sim18BirdGizzard({ preset = 'grit' }) {
  const withGrit = preset === 'grit';
  return (
    <LabCanvas showBench={false}>
      <rect x="64" y="42" width="512" height="260" rx="16" fill="#fffbeb" stroke="#fde68a" />
      <ScenePhoto src={SCENE_PHOTOS.birdDigestiveLabelled} x={92} y={78} w={456} h={196} />
      <StatusPill
        x={320}
        y={58}
        text={withGrit ? 'Muscular Gizzard + Grit Grinds Seeds Finely' : 'Thick Gizzard Muscles Squeeze Food'}
        tone={withGrit ? 'teal' : 'amber'}
        width={306}
      />
      <NoteFooter text="Birds have no teeth—their muscular gizzard (often with tiny pebbles/grit) grinds food." />
    </LabCanvas>
  );
}

/* S19 — Compare Animal Digestive Systems */
export function Sim19CompareDigestive({ preset = 'human' }) {
  const cfg = {
    human: { title: 'Human', key: 'Teeth + single stomach + long small intestine (~6 m)', tone: 'teal', parts: ['Chews thoroughly with teeth', 'J-shaped stomach', 'Small intestine absorbs nutrients'] },
    cow: { title: 'Cow (Ruminant)', key: 'Multi-part stomach including rumen; chews cud', tone: 'emerald', parts: ['Swallows grass fast', 'Microbes break cellulose in rumen', 'Chews cud a second time'] },
    bird: { title: 'Bird', key: 'Beak (no teeth) + crop + muscular gizzard', tone: 'amber', parts: ['Picks & swallows seeds whole', 'Stores/softens in crop', 'Grinds food in gizzard'] },
  }[preset] || { title: 'Human', key: '', tone: 'teal', parts: [] };

  return (
    <LabCanvas showBench={false}>
      <rect x="64" y="42" width="512" height="256" rx="18" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
      <StatusPill x={320} y={62} text={cfg.title} tone={cfg.tone} width={186} />
      <ScenePhoto
        src={{ human: SCENE_PHOTOS.alimentaryCanal, cow: SCENE_PHOTOS.cowDigestive, bird: SCENE_PHOTOS.birdDigestiveLabelled }[preset] || SCENE_PHOTOS.alimentaryCanal}
        x={86}
        y={78}
        w={250}
        h={196}
      />
      <text x="456" y="108" textAnchor="middle" fill="#0f172a" fontSize="10.5" fontWeight="700">{cfg.key}</text>
      {cfg.parts.map((p, i) => (
        <g key={p} transform={`translate(356, ${128 + i * 44})`}>
          <rect x="0" y="0" width="200" height="34" rx="10" fill="#ffffff" stroke="#cbd5e1" />
          <text x="100" y="22" textAnchor="middle" fill="#334155" fontSize="10.5" fontWeight="600">{i + 1}. {p}</text>
        </g>
      ))}
      <NoteFooter text="Digestive structures match each animal’s diet and way of feeding." />
    </LabCanvas>
  );
}

/* S20 — Human Respiratory System Explorer (reuses respiratory_tract.jpg) */
export function Sim20RespiratorySystem({ preset = 'all' }) {
  const notes = {
    all: 'Nostrils → Nasal passages → Windpipe (trachea) → Lungs → Alveoli',
    upper: 'Air is warmed, moistened, and filtered in nasal passages before entering the windpipe.',
    lungs: 'Inside the lungs, bronchi branch into tiny air sacs (alveoli) where gas exchange happens.',
    ribs: 'Rib cage protects the lungs; moving ribs and diaphragm change chest volume.',
  }[preset] || '';

  return (
    <LabCanvas showBench={false}>
      <rect x="24" y="18" width="592" height="302" rx="16" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.5" />
      <image
        href={SCENE_PHOTOS.respiratory}
        x="78"
        y="28"
        width="214"
        height="258"
        preserveAspectRatio="xMidYMid meet"
      />
      <text x="292" y="62" fill="#9f1239" fontSize="10" fontWeight="700">Nostrils</text>
      <line x1="288" y1="58" x2="236" y2="72" stroke="#9f1239" strokeWidth="1.2" />
      <text x="292" y="108" fill="#0369a1" fontSize="10" fontWeight="700">Windpipe</text>
      <line x1="288" y1="104" x2="228" y2="118" stroke="#0369a1" strokeWidth="1.2" />
      <text x="292" y="168" fill="#9f1239" fontSize="10" fontWeight="700">Lungs</text>
      <line x1="288" y1="164" x2="236" y2="176" stroke="#9f1239" strokeWidth="1.2" />
      <text x="36" y="168" fill="#9f1239" fontSize="10" fontWeight="700">Alveoli</text>
      <line x1="78" y1="164" x2="118" y2="156" stroke="#9f1239" strokeWidth="1.2" />
      <text x="292" y="248" fill="#c2410c" fontSize="10" fontWeight="700">Diaphragm</text>
      <line x1="288" y1="244" x2="228" y2="236" stroke="#c2410c" strokeWidth="1.2" />
      <text x="190" y="318" textAnchor="middle" fill="#0369a1" fontSize="11" fontWeight="700">Human breathing organs</text>
      <g transform="translate(348, 66)">
        <rect x="0" y="0" width="246" height="216" rx="14" fill="#f0f9ff" stroke="#bae6fd" />
        <text x="16" y="30" fill="#0369a1" fontSize="13" fontWeight="700">Air Pathway</text>
        {['1. Nostrils', '2. Nasal passages (hair & mucus)', '3. Windpipe (trachea)', '4. Lungs & branches', '5. Tiny air sacs (alveoli)', '6. Rib cage & diaphragm'].map((s, i) => (
          <text key={s} x="20" y={62 + i * 24} fill="#334155" fontSize="11" fontWeight="600">{s}</text>
        ))}
      </g>
      <NoteFooter text={notes} />
    </LabCanvas>
  );
}

/* S21 — Nasal Hair and Mucus Filter */
export function Sim21NasalFilter({ preset = 'dusty' }) {
  return (
    <LabCanvas showBench={false}>
      <rect x="64" y="92" width="512" height="148" rx="34" fill="#ffe4e6" stroke="#e11d48" strokeWidth="2.5" />
      {/* Nasal hairs */}
      {[156, 200, 244, 288, 332].map((hx) => (
        <g key={hx}>
          <line x1={hx} y1="92" x2={hx + 10} y2="132" stroke="#78350f" strokeWidth="3.5" strokeLinecap="round" />
          <line x1={hx} y1="240" x2={hx + 10} y2="200" stroke="#78350f" strokeWidth="3.5" strokeLinecap="round" />
        </g>
      ))}
      <text x="320" y="266" textAnchor="middle" fill="#9f1239" fontSize="11.5" fontWeight="700">Moist Mucus Lining + Nasal Hair</text>
      {/* Airflow arrow */}
      <line x1="86" y1="166" x2="548" y2="166" stroke="#0284c7" strokeWidth="3" className="c7s9-flow" />
      {preset !== 'clean' &&
        [[184, 134], [246, 202], [304, 138], [392, 166]].map(([dx, dy], i) => (
          <circle key={i} cx={dx} cy={dy} r={i === 3 ? 3.5 : 6} fill="#64748b" />
        ))}
      {preset === 'sneeze' && <StatusPill x={156} y={64} text="← Sneeze Expels Dust!" tone="rose" width={166} />}
      <StatusPill
        x={preset === 'sneeze' ? 404 : 320}
        y={64}
        text={preset === 'clean' ? 'Clean Air Flows Through' : preset === 'dusty' ? 'Hair & Mucus Trap Most Dust' : 'Irritation Triggers Sneeze'}
        tone={preset === 'clean' ? 'sky' : 'teal'}
        width={226}
      />
      <NoteFooter text="Some fine particles may still slip past—breathing cleaner air protects the lungs." />
    </LabCanvas>
  );
}

/* S22 — Build a Bottle Lung Model (Activity 9.2) */
export function Sim22BottleLung({ preset = 'pull' }) {
  const pull = preset === 'pull';
  const push = preset === 'push';
  const rBalloon = pull ? 34 : push ? 16 : 24;
  return (
    <LabCanvas showBench={false}>
      {/* Plastic bottle bell */}
      <path d="M 294 64 L 346 64 L 346 96 L 404 128 L 404 268 L 236 268 L 236 128 L 294 96 Z" fill="#f0f9ff" stroke="#475569" strokeWidth="3" />
      {/* Y-tube */}
      <line x1="320" y1="54" x2="320" y2="146" stroke="#334155" strokeWidth="10" strokeLinecap="round" />
      <line x1="320" y1="146" x2="278" y2="178" stroke="#334155" strokeWidth="7" strokeLinecap="round" />
      <line x1="320" y1="146" x2="362" y2="178" stroke="#334155" strokeWidth="7" strokeLinecap="round" />
      {/* Balloons (lungs) */}
      <circle cx="278" cy="196" r={rBalloon} fill="#fb7185" stroke="#be123c" strokeWidth="2" />
      <circle cx="362" cy="196" r={rBalloon} fill="#fb7185" stroke="#be123c" strokeWidth="2" />
      {/* Rubber sheet (diaphragm) */}
      <path d={`M 236 268 Q 320 ${pull ? 316 : push ? 236 : 272} 404 268`} fill="none" stroke="#0f766e" strokeWidth="7" strokeLinecap="round" />
      <StatusPill
        x={320}
        y={34}
        text={pull ? 'Pull Down → Balloons Inflate (Inhale)' : push ? 'Release Sheet Up → Balloons Deflate (Exhale)' : 'Neutral Sheet (Resting)'}
        tone={pull ? 'emerald' : push ? 'amber' : 'slate'}
        width={266}
      />
      <NoteFooter text="Activity 9.2: Models diaphragm action only—it does NOT reproduce rib cage movement." />
    </LabCanvas>
  );
}

/* S23 — Inhalation and Exhalation */
export function Sim23InhaleExhale({ preset = 'inhale' }) {
  const inhale = preset === 'inhale';
  return (
    <LabCanvas showBench={false}>
      <text x="320" y="38" textAnchor="middle" fill="#0f766e" fontSize="14" fontWeight="700">
        {inhale ? 'Inhalation: Air Enters Lungs' : 'Exhalation: Air Leaves Lungs'}
      </text>
      {/* Windpipe */}
      <rect x="308" y="64" width="24" height="58" rx="6" fill="#94a3b8" />
      <line x1="320" y1={inhale ? 58 : 114} x2="320" y2={inhale ? 114 : 58} stroke="#0284c7" strokeWidth="3.5" className="c7s9-flow" />
      {/* Rib cage outline */}
      <ellipse cx="320" cy="196" rx={inhale ? 116 : 86} ry={inhale ? 84 : 70} fill="#e0f2fe" stroke="#475569" strokeWidth="4" strokeDasharray="10 6" />
      {/* Lungs */}
      <ellipse cx="282" cy="186" rx={inhale ? 38 : 26} ry={inhale ? 52 : 40} fill="#fda4af" stroke="#e11d48" strokeWidth="2" />
      <ellipse cx="358" cy="186" rx={inhale ? 38 : 26} ry={inhale ? 52 : 40} fill="#fda4af" stroke="#e11d48" strokeWidth="2" />
      {/* Diaphragm */}
      <path d={`M 216 266 Q 320 ${inhale ? 286 : 238} 424 266`} fill="none" stroke="#0f766e" strokeWidth="7" strokeLinecap="round" />
      <text x="348" y="78" fill="#475569" fontSize="11" fontWeight="700">Windpipe</text>
      <text x="392" y="186" fill="#9f1239" fontSize="11" fontWeight="700">Lungs</text>
      <text x="430" y="268" fill="#0f766e" fontSize="11" fontWeight="700">Diaphragm</text>
      <StatusPill
        x={320}
        y={312}
        text={inhale ? 'Ribs Up & Out · Diaphragm Down · Chest Larger' : 'Ribs Down & In · Diaphragm Up · Chest Smaller'}
        tone={inhale ? 'teal' : 'amber'}
        width={334}
      />
      <NoteFooter text="Inhalation brings air in; exhalation lets air out as the chest volume changes." />
    </LabCanvas>
  );
}

/* S24 — Inhaled vs Exhaled Air Lime Water Test (Activity 9.3) */
export function Sim24LimeWater({ preset = 'after' }) {
  const after = preset === 'after';
  return (
    <LabCanvas>
      <TestTube x={187} y={96} w={58} h={184} fillRatio={0.6} liquidColor={after ? '#f1f5f9' : '#e0f2fe'} />
      <text x="216" y="76" textAnchor="middle" fill="#334155" fontSize="12" fontWeight="700">Tube A: Ambient Air</text>
      <StatusPill x={216} y={304} text={after ? 'Does Not Turn Milky' : 'Clear Lime Water'} tone="sky" width={174} />

      <TestTube x={395} y={96} w={58} h={184} fillRatio={0.6} liquidColor={after ? '#cbd5e1' : '#e0f2fe'} />
      <text x="424" y="76" textAnchor="middle" fill="#0f766e" fontSize="12" fontWeight="700">Tube B: Exhaled Air</text>
      <StatusPill x={424} y={304} text={after ? 'Turns Milky Faster (More CO₂)' : 'Clear Lime Water'} tone={after ? 'teal' : 'sky'} width={196} />

      {after && (
        <>
          <circle cx="424" cy="240" r="4" fill="#fff" className="c7s9-bubble-1" />
          <circle cx="416" cy="230" r="3" fill="#fff" className="c7s9-bubble-2" />
        </>
      )}
      <NoteFooter text="Activity 9.3: Tube A stays clear; exhaled air in Tube B turns lime water milky." />
    </LabCanvas>
  );
}
