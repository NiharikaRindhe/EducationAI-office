// Class 7 Science Chapter 10 — Hidden Chlorophyll, CO₂, O₂ & Photosynthesis (S09–S16)
import { LabCanvas, Beaker, StatusPill, NoteFooter, SimpleSun, DigitalBox } from './PlantPrimitives';
import ScenePhoto from '../../shared/ScenePhoto';
import { SCENE_PHOTOS } from '../../shared/scenePhotos';

/* S09 — Coloured Leaves and Photosynthesis */
export function Sim09ColouredLeaves({ preset = 'red' }) {
  const fill = { red: '#dc2626', violet: '#7c3aed', brown: '#92400e' }[preset] || '#dc2626';
  return (
    <LabCanvas showBench={false}>
      <path d="M 110 184 Q 210 92 310 184 Q 210 276 110 184 Z" fill={fill} stroke="#1e293b" strokeWidth="2.5" />
      <text x="210" y="294" textAnchor="middle" fill="#334155" fontSize="12" fontWeight="700">Outer Pigment ({preset})</text>
      <text x="326" y="190" textAnchor="middle" fill="#0f766e" fontSize="22" fontWeight="700">→</text>
      <path d="M 350 184 Q 446 96 544 184 Q 446 272 350 184 Z" fill="#1e1b4b" stroke="#0f172a" strokeWidth="2.5" />
      <text x="446" y="294" textAnchor="middle" fill="#0f172a" fontSize="12" fontWeight="700">Starch Test: Blue-Black</text>
      <StatusPill x={320} y={42} text="Other Pigments Can Mask Hidden Chlorophyll" tone="teal" width={296} />
      <NoteFooter text="Red, violet, or brown leaves still contain chlorophyll and can make food." />
    </LabCanvas>
  );
}

/* S10 — Sunlight and Starch Formation (36 h) */
export function Sim10SunAndStarch({ preset = 'both' }) {
  return (
    <LabCanvas showBench={false}>
      {(preset === 'both' || preset === 'sun') && (
        <g transform={`translate(${preset === 'both' ? 176 : 320}, 178)`}>
          <path d="M -96 0 Q 0 -74 96 0 Q 0 74 -96 0 Z" fill="#fde68a" stroke="#475569" strokeWidth="2.5" />
          <path d="M -56 -4 Q 0 -46 56 -4 Q 0 38 -56 -4 Z" fill="#1e1b4b" />
          <text x="0" y="88" textAnchor="middle" fill="#0f766e" fontSize="12" fontWeight="700">In Sunlight: Starch Formed</text>
        </g>
      )}
      {(preset === 'both' || preset === 'dark') && (
        <g transform={`translate(${preset === 'both' ? 464 : 320}, 178)`}>
          <path d="M -96 0 Q 0 -74 96 0 Q 0 74 -96 0 Z" fill="#fef3c7" stroke="#475569" strokeWidth="2.5" />
          <path d="M -56 -4 Q 0 -46 56 -4 Q 0 38 -56 -4 Z" fill="#fde68a" />
          <text x="0" y="88" textAnchor="middle" fill="#b45309" fontSize="12" fontWeight="700">36 h Dark: No New Starch</text>
        </g>
      )}
      <StatusPill x={320} y={40} text="Activity 10.3: Sunlight Is Needed to Form Starch" tone="teal" width={312} />
      <NoteFooter text="Both leaves are variegated and compared after virtual decolourising & iodine testing." />
    </LabCanvas>
  );
}

/* S11 — Destarching a Plant */
export function Sim11Destarch({ preset = 'd0' }) {
  const dark = preset === 'd2';
  return (
    <LabCanvas showBench={false}>
      <rect x="64" y="42" width="512" height="252" rx="18" fill={dark ? '#1e293b' : '#fef9c3'} stroke="#cbd5e1" />
      <rect x="164" y="148" width="312" height="36" rx="18" fill="#475569" />
      <rect x="164" y="148" width={dark ? 28 : 284} height="36" rx="18" fill="#22c55e" />
      <text x="320" y="130" textAnchor="middle" fill={dark ? '#e2e8f0' : '#0f172a'} fontSize="13" fontWeight="700">
        Stored Starch Level (Qualitative)
      </text>
      <StatusPill
        x={320}
        y={236}
        text={dark ? 'After 2–3 Days Dark: Stored Starch Used Up' : 'Start: Leaf Has Stored Starch'}
        tone={dark ? 'amber' : 'emerald'}
        width={296}
      />
      <NoteFooter text="Before CO₂ tests, plants are kept dark for 2–3 days so existing starch is used up." />
    </LabCanvas>
  );
}

/* S12 — Half-Leaf Bottle Experiment (Activity 10.4) */
export function Sim12HalfLeafBottle({ preset = 'iodine' }) {
  const iodine = preset === 'iodine';
  return (
    <LabCanvas>
      <SimpleSun x={102} y={70} r={22} />
      {/* Wide-mouth bottle */}
      <rect x="310" y="136" width="166" height="156" rx="14" fill="#f8fafc" stroke="#475569" strokeWidth="2.5" />
      <rect x="312" y="256" width="162" height="34" rx="4" fill="#e2e8f0" />
      <text x="393" y="278" textAnchor="middle" fill="#334155" fontSize="10.5" fontWeight="700">Caustic soda (NaOH)</text>
      {/* Split cork */}
      <rect x="294" y="176" width="18" height="72" rx="3" fill="#b45309" />
      <text x="278" y="262" textAnchor="middle" fill="#78350f" fontSize="10" fontWeight="700">Split cork</text>
      {/* Half-leaf outside & inside — destarched leaf is pale before the iodine test */}
      <ellipse cx="234" cy="212" rx="64" ry="28" fill={iodine ? '#1e1b4b' : '#fde68a'} stroke="#0f172a" strokeWidth="2" />
      <ellipse cx="364" cy="212" rx="56" ry="26" fill={iodine ? '#fde68a' : '#fef3c7'} stroke="#0f172a" strokeWidth="2" />
      <text x="234" y="168" textAnchor="middle" fill="#0f766e" fontSize="11" fontWeight="700">Outside (Has CO₂)</text>
      <text x="394" y="122" textAnchor="middle" fill="#b45309" fontSize="11" fontWeight="700">Inside (No CO₂)</text>
      {!iodine && (
        <text x="234" y="216" textAnchor="middle" fill="#92400e" fontSize="10" fontWeight="700">Destarched leaf</text>
      )}
      <StatusPill
        x={320}
        y={40}
        text={iodine ? 'Outside: Blue-Black · Inside: No Starch' : 'Activity 10.4: Destarched Leaf in Sunlight'}
        tone={iodine ? 'teal' : 'amber'}
        width={286}
      />
      <NoteFooter text="Activity 10.4: caustic soda (NaOH) absorbs CO₂. Starch forms only in the leaf half that still gets CO₂." />
    </LabCanvas>
  );
}

/* S13 — Four-Pot Photosynthesis Experiment */
export function Sim13FourPot({ preset = 'both' }) {
  const cfg = {
    both: { light: true, co2: true, ok: true, label: 'Light + CO₂ → Starch & O₂ Produced!' },
    noco2: { light: true, co2: false, ok: false, label: 'Light, No CO₂ → No New Starch/O₂' },
    nolight: { light: false, co2: true, ok: false, label: 'Dark + CO₂ → No Photosynthesis' },
    none: { light: false, co2: false, ok: false, label: 'Dark, No CO₂ → No Photosynthesis' },
  }[preset] || { light: true, co2: true, ok: true, label: '' };

  return (
    <LabCanvas showBench={false}>
      <rect x="64" y="42" width="512" height="254" rx="18" fill={cfg.light ? '#fef9c3' : '#1e293b'} stroke="#cbd5e1" />
      <StatusPill x={320} y={84} text={cfg.label} tone={cfg.ok ? 'emerald' : 'amber'} width={296} />
      <DigitalBox x={200} y={182} w={164} label="LIGHT" value={cfg.light ? 'Present' : 'Absent'} accent={cfg.light ? '#d97706' : '#64748b'} />
      <DigitalBox x={440} y={182} w={164} label="CO₂" value={cfg.co2 ? 'Present' : 'Absent'} accent={cfg.co2 ? '#0284c7' : '#64748b'} />
      <StatusPill x={320} y={258} text={cfg.ok ? 'Result: Starch + O₂ Detected' : 'Result: No Starch / No O₂'} tone={cfg.ok ? 'teal' : 'rose'} width={236} />
      <NoteFooter text="Water is supplied adequately in all four setups—both light AND CO₂ are required." />
    </LabCanvas>
  );
}

/* S14 — Aquatic Plant Bubble Experiment (Activity 10.5) */
export function Sim14AquaticBubbles({ preset = 'light' }) {
  const light = preset === 'light';
  return (
    <LabCanvas>
      <rect x="28" y="18" width="584" height="298" rx="16" fill={light ? '#fef9c3' : '#1e293b'} stroke="#cbd5e1" />
      {light && <SimpleSun x={108} y={76} r={22} />}
      <ScenePhoto src={SCENE_PHOTOS.aquaticPlant} x={78} y={108} w={150} h={176} />
      <Beaker x={225} y={114} w={190} h={164} fillRatio={0.82} liquidColor="#bae6fd" />
      {/* Inverted funnel & tube */}
      <polygon points="256,268 384,268 334,196 306,196" fill="none" stroke="#475569" strokeWidth="2.5" />
      <rect x="304" y="96" width="32" height="104" rx="8" fill="#e0f2fe" stroke="#475569" strokeWidth="2" />
      {/* Aquatic plant */}
      <path d="M 320 264 Q 300 232 320 212 M 320 264 Q 344 236 322 216" fill="none" stroke="#15803d" strokeWidth="6" strokeLinecap="round" />
      {light && (
        <>
          <circle cx="320" cy="204" r="4" fill="#fff" className="c7s10-bubble-1" />
          <circle cx="316" cy="196" r="3.5" fill="#fff" className="c7s10-bubble-2" />
          <circle cx="324" cy="188" r="4" fill="#fff" className="c7s10-bubble-3" />
          <rect x="306" y="98" width="28" height="30" rx="6" fill="#ffffff" />
          <text x="394" y="118" fill="#0f766e" fontSize="11" fontWeight="700">← Oxygen gas</text>
        </>
      )}
      <StatusPill x={480} y={64} text={light ? 'Bubbles Collect in Light' : 'No Bubbles in Dark'} tone={light ? 'emerald' : 'slate'} width={186} />
      <NoteFooter text="Activity 10.5: Oxygen bubbles are released by aquatic plants in suitable sunlight." />
    </LabCanvas>
  );
}

/* S15 — Test the Collected Oxygen */
export function Sim15TestOxygen({ preset = 'oxygen' }) {
  const oxy = preset === 'oxygen';
  return (
    <LabCanvas>
      <rect x="268" y="64" width="104" height="186" rx="16" fill={oxy ? '#ecfdf5' : '#f1f5f9'} stroke="#475569" strokeWidth="2.5" />
      {/* Matchstick */}
      <line x1="320" y1="246" x2="320" y2="168" stroke="#92400e" strokeWidth="5" />
      <path
        d={oxy ? 'M 320 112 Q 344 148 320 172 Q 296 148 320 112 Z' : 'M 320 144 Q 330 158 320 170 Q 310 158 320 144 Z'}
        fill={oxy ? '#f97316' : '#fbbf24'}
        className="c7s10-pulse"
      />
      <StatusPill
        x={320}
        y={38}
        text={oxy ? 'Oxygen-Rich Gas: Flame Burns Brighter!' : 'Normal Air: Steady Small Flame'}
        tone={oxy ? 'orange' : 'slate'}
        width={286}
      />
      <NoteFooter text="Virtual matchstick demo: oxygen supports combustion (no real flame required)." />
    </LabCanvas>
  );
}

/* S16 — Interactive Photosynthesis Simulator */
export function Sim16PhotosynthesisSim({ preset = 'all' }) {
  const ok = preset === 'all';
  const missing = { nosun: 'No Sunlight', nowater: 'No Water', noco2: 'No CO₂' }[preset];
  return (
    <LabCanvas showBench={false}>
      <rect x="44" y="42" width="552" height="252" rx="18" fill={ok ? '#ecfdf5' : '#f8fafc'} stroke={ok ? '#10b981' : '#cbd5e1'} strokeWidth="2" />
      <ScenePhoto src={SCENE_PHOTOS.photosynthesis} x={168} y={58} w={304} h={176} opacity={ok ? 1 : 0.45} />
      <StatusPill x={320} y={250} text={ok ? 'Photosynthesis Active!' : `Missing: ${missing}`} tone={ok ? 'emerald' : 'rose'} width={236} />
      <NoteFooter text="Word equation: Carbon dioxide + Water → Glucose + Oxygen (in sunlight with chlorophyll)." />
    </LabCanvas>
  );
}
