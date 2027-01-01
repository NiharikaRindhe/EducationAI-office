// Class 7 Science Chapter 10 — Plant Growth & Starch Tests (S01–S08)
import { LabCanvas, Beaker, TestTube, StatusPill, NoteFooter, SimpleSun } from './PlantPrimitives';
import ScenePhoto from '../../shared/ScenePhoto';
import { SCENE_PHOTOS } from '../../shared/scenePhotos';

/* S01 — Watch a Plant Grow */
export function Sim01PlantGrow({ preset = 'd1' }) {
  const cfg = {
    d1: { h: 48, label: 'Day 1: Young Seedling', tone: 'sky' },
    d7: { h: 98, label: 'Day 7: More Leaves & Taller Stem', tone: 'teal' },
    d14: { h: 146, label: 'Day 14: Taller, Thicker Stem & Branches', tone: 'emerald' },
  }[preset] || { h: 48, label: 'Day 1', tone: 'sky' };
  return (
    <LabCanvas>
      <SimpleSun x={106} y={76} r={24} />
      <ScenePhoto src={SCENE_PHOTOS.plantGrowthStages} x={150} y={78} w={340} h={196} />
      <text x="320" y="292" textAnchor="middle" fill="#0f172a" fontSize="12" fontWeight="700">{cfg.label} — growth sequence shown left to right</text>
      <StatusPill x={320} y={38} text="Living Plants Grow With Sunlight, Water & Air" tone={cfg.tone} width={296} />
      <NoteFooter text="Qualitative growth schematic: new leaves, height, and stem thickness increase over time." />
    </LabCanvas>
  );
}

/* S02 — Three-Pot Plant Growth Experiment (Activity 10.1) */
export function Sim02ThreePots({ preset = 'all' }) {
  const show = (id) => preset === 'all' || preset === id;
  return (
    <LabCanvas>
      <StatusPill x={320} y={34} text="Activity 10.1: After 2 Weeks (Table 10.1)" tone="teal" width={274} />
      {show('a') && (
        <g>
          <ScenePhoto src={SCENE_PHOTOS.plantHealthy} x={preset === 'all' ? 78 : 230} y={58} w={128} h={196} />
          <text x={preset === 'all' ? 142 : 294} y={272} textAnchor="middle" fill="#0f172a" fontSize="11.5" fontWeight="700">Pot A: Sun + Water</text>
          <text x={preset === 'all' ? 142 : 294} y={288} textAnchor="middle" fill="#475569" fontSize="10">Healthy, tall, green</text>
        </g>
      )}
      {show('b') && (
        <g>
          <ScenePhoto src={SCENE_PHOTOS.plantWilted} x={preset === 'all' ? 256 : 230} y={58} w={128} h={196} />
          <text x={preset === 'all' ? 320 : 294} y={272} textAnchor="middle" fill="#0f172a" fontSize="11.5" fontWeight="700">Pot B: Sun, No Water</text>
          <text x={preset === 'all' ? 320 : 294} y={288} textAnchor="middle" fill="#475569" fontSize="10">Wilted / dried</text>
        </g>
      )}
      {show('c') && (
        <g>
          <ScenePhoto src={SCENE_PHOTOS.plantPale} x={preset === 'all' ? 434 : 230} y={58} w={128} h={196} />
          <text x={preset === 'all' ? 498 : 294} y={272} textAnchor="middle" fill="#0f172a" fontSize="11.5" fontWeight="700">Pot C: Dark + Water</text>
          <text x={preset === 'all' ? 498 : 294} y={288} textAnchor="middle" fill="#475569" fontSize="10">Pale, weak growth</text>
        </g>
      )}
      <NoteFooter text="Plants need BOTH sunlight and water for healthy green growth (illustrative comparison)." />
    </LabCanvas>
  );
}

/* S03 — Sunlight vs Darkness */
export function Sim03SunVsDark({ preset = 'both' }) {
  return (
    <LabCanvas showBench={false}>
      {(preset === 'both' || preset === 'sun') && (
        <g>
          <rect x={preset === 'both' ? 44 : 164} y="38" width={preset === 'both' ? 256 : 312} height="270" rx="16" fill="#fef9c3" stroke="#fde68a" />
          <SimpleSun x={preset === 'both' ? 98 : 218} y={84} r={18} />
          <ScenePhoto src={SCENE_PHOTOS.plantHealthy} x={preset === 'both' ? 108 : 246} y={78} w={128} h={176} />
          <text x={preset === 'both' ? 172 : 320} y={272} textAnchor="middle" fill="#0f172a" fontSize="11.5" fontWeight="700">In Sunlight (Watered)</text>
          <text x={preset === 'both' ? 172 : 320} y={288} textAnchor="middle" fill="#475569" fontSize="10">Green & sturdy</text>
        </g>
      )}
      {(preset === 'both' || preset === 'dark') && (
        <g>
          <rect x={preset === 'both' ? 340 : 164} y="38" width={preset === 'both' ? 256 : 312} height="270" rx="16" fill="#1e293b" stroke="#475569" />
          <ScenePhoto src={SCENE_PHOTOS.plantPale} x={preset === 'both' ? 404 : 246} y={78} w={128} h={176} />
          <text x={preset === 'both' ? 468 : 320} y={272} textAnchor="middle" fill="#fef08a" fontSize="11.5" fontWeight="700">In Darkness (Watered)</text>
          <text x={preset === 'both' ? 468 : 320} y={288} textAnchor="middle" fill="#fde68a" fontSize="10.5" fontWeight="600">Pale yellow leaves</text>
        </g>
      )}
      <NoteFooter text="Equal water given to both: sunlight is essential for healthy green leaves." />
    </LabCanvas>
  );
}

/* S04 — Watered vs Unwatered Plant */
export function Sim04WaterVsDry({ preset = 'both' }) {
  return (
    <LabCanvas showBench={false}>
      <SimpleSun x={320} y={48} r={18} />
      {(preset === 'both' || preset === 'watered') && (
        <g>
          <ScenePhoto src={SCENE_PHOTOS.plantHealthy} x={preset === 'both' ? 140 : 256} y={70} w={128} h={186} />
          <text x={preset === 'both' ? 204 : 320} y={274} textAnchor="middle" fill="#0f172a" fontSize="11.5" fontWeight="700">Watered Plant</text>
          <text x={preset === 'both' ? 204 : 320} y={290} textAnchor="middle" fill="#475569" fontSize="10">Upright & healthy</text>
        </g>
      )}
      {(preset === 'both' || preset === 'dry') && (
        <g>
          <ScenePhoto src={SCENE_PHOTOS.plantWilted} x={preset === 'both' ? 372 : 256} y={70} w={128} h={186} />
          <text x={preset === 'both' ? 436 : 320} y={274} textAnchor="middle" fill="#0f172a" fontSize="11.5" fontWeight="700">Unwatered Plant</text>
          <text x={preset === 'both' ? 436 : 320} y={290} textAnchor="middle" fill="#475569" fontSize="10">Droops & wilts</text>
        </g>
      )}
      <NoteFooter text="Both kept in sunlight: water keeps plant cells firm and supports growth." />
    </LabCanvas>
  );
}

/* S05 — Leaves: Food Factories */
export function Sim05LeafFactory({ preset = 'leaf' }) {
  return (
    <LabCanvas showBench={false}>
      {preset === 'leaf' ? (
        <g>
          <ScenePhoto src={SCENE_PHOTOS.greenLeaf} x={150} y={62} w={340} h={210} />
          <StatusPill x={320} y={44} text="Green Leaves Are the Food Factories of Plants" tone="emerald" width={296} />
          <text x="320" y="292" textAnchor="middle" fill="#166534" fontSize="12" fontWeight="700">Green colour comes from chlorophyll</text>
        </g>
      ) : (
        <g>
          <circle cx="320" cy="176" r="106" fill="#dcfce7" stroke="#16a34a" strokeWidth="4" />
          {[[268, 134], [322, 126], [374, 152], [284, 198], [344, 212], [312, 168]].map(([cx, cy], i) => (
            <ellipse key={i} cx={cx} cy={cy} rx="22" ry="12" fill="#16a34a" stroke="#14532d" strokeWidth="1.5" className="c7s10-pulse" />
          ))}
          <text x="320" y="292" textAnchor="middle" fill="#166534" fontSize="12" fontWeight="700">Chloroplasts contain chlorophyll</text>
          <StatusPill x={320} y={38} text="Zoomed View: Chlorophyll Captures Sunlight" tone="emerald" width={286} />
        </g>
      )}
      <NoteFooter text="Chlorophyll inside leaf cells captures sunlight energy to make food." />
    </LabCanvas>
  );
}

/* S06 — Leaf Starch Testing Lab (Activity 10.2) */
export function Sim06StarchLab({ preset = 'boil' }) {
  return (
    <LabCanvas>
      {preset === 'boil' && (
        <g>
          <Beaker x={242} y={104} w={156} h={144} fillRatio={0.72} liquidColor="#bae6fd" />
          <ellipse cx="320" cy="198" rx="44" ry="18" fill="#16a34a" stroke="#14532d" strokeWidth="2" />
          <circle cx="294" cy="216" r="4" fill="#fff" className="c7s10-bubble-1" />
          <circle cx="346" cy="222" r="5" fill="#fff" className="c7s10-bubble-2" />
          <StatusPill x={320} y={42} text="Step 1: Soften Leaf in Hot Water (Virtual)" tone="sky" width={286} />
        </g>
      )}
      {preset === 'decolour' && (
        <g>
          <Beaker x={237} y={124} w={166} h={134} fillRatio={0.72} liquidColor="#bae6fd" />
          <TestTube x={293} y={96} w={54} h={146} fillRatio={0.62} liquidColor="#bbf7d0" />
          <text x="320" y="86" textAnchor="middle" fill="#166534" fontSize="11" fontWeight="700">Alcohol in water bath</text>
          <ellipse cx="320" cy="192" rx="18" ry="26" fill="#fef3c7" stroke="#ca8a04" strokeWidth="1.5" />
          <StatusPill x={320} y={42} text="Step 2: Remove Chlorophyll with Alcohol" tone="amber" width={296} />
        </g>
      )}
      {preset === 'iodine' && (
        <g>
          <ellipse cx="320" cy="226" rx="124" ry="38" fill="#f8fafc" stroke="#64748b" strokeWidth="2.5" />
          <path d="M 232 226 Q 320 170 408 226 Q 320 264 232 226 Z" fill="#1e1b4b" stroke="#0f172a" strokeWidth="2" />
          <StatusPill x={320} y={42} text="Step 3: Iodine Turns Blue-Black → Starch Present" tone="slate" width={316} />
        </g>
      )}
      <NoteFooter text="Activity 10.2: kill the leaf in hot water, remove chlorophyll in alcohol, then add iodine." />
    </LabCanvas>
  );
}

/* S07 — Why Decolourise a Leaf? */
export function Sim07WhyDecolourise({ preset = 'pale' }) {
  const pale = preset === 'pale';
  return (
    <LabCanvas showBench={false}>
      <path d="M 186 184 Q 320 68 454 184 Q 320 296 186 184 Z" fill={pale ? '#1e1b4b' : '#166534'} stroke="#0f172a" strokeWidth="3" />
      <StatusPill
        x={320}
        y={44}
        text={pale ? 'Decolourised Leaf: Blue-Black Stands Out Clearly' : 'Green Leaf: Dark Pigment Masks Iodine Change'}
        tone={pale ? 'teal' : 'amber'}
        width={332}
      />
      <NoteFooter text="Removing chlorophyll makes the iodine starch colour change easy to observe." />
    </LabCanvas>
  );
}

/* S08 — Green and Non-green Leaf Patches (Activity 10.3) */
export function Sim08VariegatedLeaf({ preset = 'after' }) {
  const after = preset === 'after';
  return (
    <LabCanvas showBench={false}>
      {/* Leaf base (non-green patch) */}
      <path d="M 176 184 Q 320 64 464 184 Q 320 296 176 184 Z" fill={after ? '#fde68a' : '#fef9c3'} stroke="#475569" strokeWidth="3" />
      {/* Green patch */}
      <path d="M 226 176 Q 320 96 410 174 Q 320 248 226 176 Z" fill={after ? '#1e1b4b' : '#16a34a'} stroke="#0f172a" strokeWidth="2" />
      <StatusPill
        x={320}
        y={42}
        text={after ? 'After Iodine: Green Patch Turns Blue-Black' : 'Variegated Leaf: Green + Non-Green Patches'}
        tone={after ? 'teal' : 'emerald'}
        width={306}
      />
      <text x="320" y="302" textAnchor="middle" fill="#334155" fontSize="11.5" fontWeight="600">
        {after ? 'Non-green patch shows little/no detectable starch.' : 'Keep in sunlight before virtual iodine testing.'}
      </text>
      <NoteFooter text="Activity 10.3: A negative starch test does NOT prove zero chlorophyll is present." />
    </LabCanvas>
  );
}
