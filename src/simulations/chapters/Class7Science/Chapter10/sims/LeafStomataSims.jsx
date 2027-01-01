// Class 7 Science Chapter 10 — Storage, Stomata & Root Uptake (S17–S24)
import { LabCanvas, StatusPill, NoteFooter, TokenBadge } from './PlantPrimitives';
import ScenePhoto from '../../shared/ScenePhoto';
import { SCENE_PHOTOS } from '../../shared/scenePhotos';

/* S17 — Glucose to Stored Starch */
export function Sim17GlucoseToStarch({ preset = 'starch' }) {
  const starch = preset === 'starch';
  return (
    <LabCanvas showBench={false}>
      <rect x="64" y="54" width="512" height="236" rx="18" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.8" />
      {starch ? (
        <g transform="translate(180, 174)">
          <line x1="0" y1="0" x2="280" y2="0" stroke="#0f766e" strokeWidth="5" />
          {[0, 70, 140, 210, 280].map((cx) => (
            <g key={cx}>
              <circle cx={cx} cy="0" r="22" fill="#fbbf24" stroke="#92400e" strokeWidth="2.2" />
              <text x={cx} y="4" textAnchor="middle" fill="#78350f" fontSize="10" fontWeight="700">G</text>
            </g>
          ))}
        </g>
      ) : (
        <g transform="translate(170, 174)">
          {[[0, -24], [78, 22], [156, -20], [234, 24], [300, -14]].map(([cx, cy], i) => (
            <g key={i}>
              <circle cx={cx} cy={cy} r="20" fill="#34d399" stroke="#065f46" strokeWidth="2.2" />
              <text x={cx} y={cy + 4} textAnchor="middle" fill="#064e3b" fontSize="10" fontWeight="700">G</text>
            </g>
          ))}
        </g>
      )}
      <text x="320" y="268" textAnchor="middle" fill="#334155" fontSize="12" fontWeight="700">
        {starch ? 'Each bead is a glucose unit linked into starch' : 'G = glucose molecule made in the leaf'}
      </text>
      <StatusPill
        x={320}
        y={42}
        text={starch ? 'Linked Units: Stored Starch (Insoluble)' : 'Separate Units: Glucose (Made in Leaves)'}
        tone={starch ? 'amber' : 'emerald'}
        width={296}
      />
      <NoteFooter text="Some glucose is used right away; extra glucose is linked and stored as starch." />
    </LabCanvas>
  );
}

/* S18 — Green Stem Photosynthesis */
export function Sim18GreenStem({ preset = 'stem' }) {
  return (
    <LabCanvas showBench={false}>
      {preset === 'leaf' ? (
        <g>
          <rect x="164" y="64" width="312" height="218" rx="14" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.5" />
          <ScenePhoto src={SCENE_PHOTOS.greenLeaf} x={174} y={74} w={292} h={184} />
          <text x="320" y="272" textAnchor="middle" fill="#166534" fontSize="11" fontWeight="700">Green Leaf (Chlorophyll-rich)</text>
          <StatusPill x={320} y={42} text="Green Leaf: Primary Site of Photosynthesis" tone="emerald" width={286} />
        </g>
      ) : (
        <g>
          <rect x="104" y="64" width="206" height="222" rx="14" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.5" />
          <ScenePhoto src={SCENE_PHOTOS.cactus} x={112} y={72} w={190} h={188} />
          <text x="207" y="274" textAnchor="middle" fill="#166534" fontSize="10.5" fontWeight="700">Saguaro Cactus (CC BY-SA 4.0)</text>
          {/* Explanatory card */}
          <rect x="336" y="88" width="212" height="174" rx="14" fill="#f0fdf4" stroke="#86efac" strokeWidth="1.8" />
          <text x="442" y="122" textAnchor="middle" fill="#14532d" fontSize="12.5" fontWeight="700">Why Green Stems Work</text>
          <text x="442" y="156" textAnchor="middle" fill="#334155" fontSize="11">• Leaves reduced to spines</text>
          <text x="442" y="182" textAnchor="middle" fill="#334155" fontSize="11">• Thick green stem stores water</text>
          <text x="442" y="208" textAnchor="middle" fill="#334155" fontSize="11">• Stem chlorophyll makes food</text>
          <text x="442" y="234" textAnchor="middle" fill="#0f766e" fontSize="11" fontWeight="700">in bright desert sunlight</text>
          <StatusPill x={320} y={42} text="Green Stem (e.g. Cactus) Also Contains Chlorophyll" tone="teal" width={332} />
        </g>
      )}
      <NoteFooter text="Any green tissue containing chlorophyll can perform photosynthesis in sunlight." />
    </LabCanvas>
  );
}

/* S19 — Leaf Shape Explorer */
export function Sim19LeafShape({ preset = 'both' }) {
  return (
    <LabCanvas showBench={false}>
      {(preset === 'both' || preset === 'broad') && (
        <g transform={`translate(${preset === 'both' ? 186 : 320}, 178)`}>
          <path d="M -112 0 Q 0 -76 112 0 Q 0 76 -112 0 Z" fill="#22c55e" stroke="#15803d" strokeWidth="3" />
          <text x="0" y="92" textAnchor="middle" fill="#166534" fontSize="12" fontWeight="700">Broad Flat Leaf</text>
          <text x="0" y="108" textAnchor="middle" fill="#475569" fontSize="10.5">Large sunlit surface</text>
        </g>
      )}
      {(preset === 'both' || preset === 'narrow') && (
        <g transform={`translate(${preset === 'both' ? 464 : 320}, 178)`}>
          <path d="M -104 0 Q 0 -22 104 0 Q 0 22 -104 0 Z" fill="#16a34a" stroke="#14532d" strokeWidth="3" />
          <text x="0" y="92" textAnchor="middle" fill="#166534" fontSize="12" fontWeight="700">Narrow Leaf</text>
          <text x="0" y="108" textAnchor="middle" fill="#475569" fontSize="10.5">Smaller exposed area</text>
        </g>
      )}
      <StatusPill x={320} y={40} text="Leaf Shapes Vary Across Habitats" tone="teal" width={246} />
      <NoteFooter text="Exposed surface varies with leaf shape; no single leaf shape is universally ‘best’." />
    </LabCanvas>
  );
}

/* S20 — Prepare a Leaf Microscope Slide (Activity 10.6) */
export function Sim20MicroscopeSlide({ preset = 'view' }) {
  return (
    <LabCanvas showBench={false}>
      {preset === 'peel' && (
        <g>
          <path d="M 164 184 Q 320 76 476 184 Q 320 278 164 184 Z" fill="#16a34a" stroke="#14532d" strokeWidth="2.5" />
          <path d="M 320 184 Q 368 150 420 202 Q 372 222 320 184 Z" fill="#dcfce7" stroke="#0f766e" strokeWidth="2" />
          <StatusPill x={320} y={42} text="Step 1: Peel Thin Lower Leaf Layer (Virtual)" tone="emerald" width={306} />
        </g>
      )}
      {preset === 'stain' && (
        <g>
          <rect x="148" y="148" width="344" height="64" rx="6" fill="#e0f2fe" stroke="#64748b" strokeWidth="2.5" />
          <rect x="272" y="156" width="96" height="48" rx="4" fill="#c4b5fd" opacity="0.65" stroke="#7c3aed" strokeWidth="1.5" />
          <StatusPill x={320} y={42} text="Step 2: Wet Slide + Drop of Ink + Coverslip" tone="sky" width={316} />
        </g>
      )}
      {preset === 'view' && (
        <g>
          <circle cx="320" cy="178" r="112" fill="#ede9fe" stroke="#334155" strokeWidth="6" />
          {[[268, 148], [362, 138], [312, 206], [374, 212], [258, 218]].map(([cx, cy], i) => (
            <g key={i} transform={`translate(${cx}, ${cy})`}>
              <ellipse cx="-8" cy="0" rx="8" ry="16" fill="#22c55e" stroke="#14532d" />
              <ellipse cx="8" cy="0" rx="8" ry="16" fill="#22c55e" stroke="#14532d" />
              <ellipse cx="0" cy="0" rx="3.5" ry="9" fill="#0f172a" />
            </g>
          ))}
          <StatusPill x={320} y={36} text="Step 3: Tiny Pores (Stomata) Visible!" tone="teal" width={262} />
        </g>
      )}
      <NoteFooter text="Activity 10.6: Safe virtual slide preparation and microscope view." />
    </LabCanvas>
  );
}

/* S21 — Stomata Under the Microscope */
export function Sim21Stomata({ preset = 'open' }) {
  const open = preset === 'open';
  return (
    <LabCanvas showBench={false}>
      <ScenePhoto src={SCENE_PHOTOS.stomataMicro} x={196} y={52} w={248} h={220} opacity={open ? 1 : 0.72} />
      <text x="168" y="168" textAnchor="middle" fill="#14532d" fontSize="11" fontWeight="700">Guard cell</text>
      <line x1="196" y1="164" x2="268" y2="162" stroke="#14532d" strokeWidth="1.4" />
      <text x="472" y="168" textAnchor="middle" fill="#14532d" fontSize="11" fontWeight="700">Guard cell</text>
      <line x1="444" y1="164" x2="372" y2="162" stroke="#14532d" strokeWidth="1.4" />
      <text x="320" y="292" textAnchor="middle" fill="#0f172a" fontSize="11" fontWeight="700">{open ? 'Pore open' : 'Pore closed'}</text>
      <StatusPill x={320} y={34} text={open ? 'Open Stoma (Gas Exchange Pore)' : 'Closed Stoma'} tone={open ? 'emerald' : 'slate'} width={246} />
      <NoteFooter text="Stomata are tiny pores on leaf surfaces through which gases enter and leave." />
    </LabCanvas>
  );
}

/* S22 — Gas Exchange Through Stomata */
export function Sim22StomataGases({ preset = 'photo' }) {
  const photo = preset === 'photo';
  return (
    <LabCanvas showBench={false}>
      <circle cx="320" cy="176" r="98" fill="#dcfce7" stroke="#16a34a" strokeWidth="4" />
      <ellipse cx="320" cy="176" rx="18" ry="40" fill="#0f172a" />
      <line x1="112" y1="156" x2="296" y2="156" stroke={photo ? '#0284c7' : '#059669'} strokeWidth="4" className="c7s10-flow" />
      <TokenBadge x={182} y={132} text={photo ? 'CO₂ IN' : 'O₂ IN'} fill={photo ? '#0284c7' : '#059669'} r={22} />

      <line x1="344" y1="196" x2="528" y2="196" stroke={photo ? '#059669' : '#475569'} strokeWidth="4" className="c7s10-flow" />
      <TokenBadge x={456} y={172} text={photo ? 'O₂ OUT' : 'CO₂ OUT'} fill={photo ? '#059669' : '#475569'} r={24} />

      <StatusPill
        x={320}
        y={42}
        text={photo ? 'Photosynthesis: CO₂ Enters, O₂ Exits' : 'Respiration: O₂ Enters, CO₂ Exits'}
        tone={photo ? 'emerald' : 'amber'}
        width={286}
      />
      <NoteFooter text="Shown separately for clarity—living leaves respire continuously." />
    </LabCanvas>
  );
}

/* S23 — Roots Absorb Water and Minerals */
export function Sim23RootsAbsorb({ preset = 'wet' }) {
  const wet = preset === 'wet';
  return (
    <LabCanvas showBench={false}>
      <rect x="44" y="164" width="552" height="148" rx="10" fill={wet ? '#78350f' : '#b45309'} opacity={wet ? 0.85 : 0.65} />
      {/* Stem & roots */}
      <line x1="320" y1="54" x2="320" y2="164" stroke="#16a34a" strokeWidth="12" />
      <path d="M 320 164 L 240 248 M 320 164 L 320 278 M 320 164 L 400 248 M 280 206 L 210 218 M 360 206 L 430 218" fill="none" stroke="#fef3c7" strokeWidth="5" strokeLinecap="round" />
      {wet && (
        <>
          <TokenBadge x={200} y={248} text="H₂O" fill="#0284c7" r={16} />
          <TokenBadge x={440} y={248} text="Min." fill="#0f766e" r={16} />
          <line x1="320" y1="262" x2="320" y2="74" stroke="#38bdf8" strokeWidth="3.5" className="c7s10-flow" />
        </>
      )}
      <StatusPill x={320} y={38} text={wet ? 'Roots Absorb Water & Dissolved Minerals' : 'Dry Soil: Little Water Available'} tone={wet ? 'sky' : 'amber'} width={286} />
      <NoteFooter text="Water and dissolved minerals move from soil into roots and up into the plant." />
    </LabCanvas>
  );
}

/* S24 — Colour-Changing White Flower (Activity 10.7) */
export function Sim24WhiteFlower({ preset = 'red' }) {
  const red = preset === 'red';
  return (
    <LabCanvas>
      <ScenePhoto src={red ? SCENE_PHOTOS.flowerRedWater : SCENE_PHOTOS.whiteFlower} x={196} y={52} w={248} h={236} />
      <StatusPill x={320} y={34} text={red ? 'Red Dye Rises Through Stem to Petals!' : 'Plain Water: Flower Stays White'} tone={red ? 'rose' : 'sky'} width={286} />
      <NoteFooter text="Activity 10.7: A cut white-flower twig takes up coloured water through the stem." />
    </LabCanvas>
  );
}
