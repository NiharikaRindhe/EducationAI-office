// Class 7 Science Chapter 12 — Misconceptions, Tilt Explorer & Apparent Size (S29–S34)
import {
  LabCanvas,
  OpticalDefs,
  StarField,
  EarthGlobe,
  MoonDisc,
  TreeGlyph,
  EyeGlyph,
  SimpleSun,
  LightRay,
  StatusPill,
  NoteFooter,
} from './SpacePrimitives';

/* S29 — Distance Is Not the Cause of Seasons */
export function Sim29DistanceMisconception({ preset = 'both' }) {
  return (
    <LabCanvas showBench={false}>
      <OpticalDefs />
      <rect x="20" y="20" width="600" height="312" rx="16" fill="#091326" />
      <StarField count={20} seed={29} />

      <ellipse cx="320" cy="186" rx="196" ry="90" fill="none" stroke="#475569" strokeWidth="2.5" strokeDasharray="6 6" />
      <SimpleSun x={312} y={186} r={30} />

      {(preset === 'both' || preset === 'jan') && (
        <g>
          <EarthGlobe cx={126} cy={186} r={28} tilt={23.4} litSide="right" showAxis clipId="c12-s29-jan" />
          <text x="126" y="138" textAnchor="middle" fill="#7dd3fc" fontSize="11" fontWeight="800">JANUARY (Closest)</text>
          <text x="126" y="242" textAnchor="middle" fill="#f8fafc" fontSize="10" fontWeight="700">~147 million km</text>
          <text x="126" y="256" textAnchor="middle" fill="#38bdf8" fontSize="9.5" fontWeight="700">Northern WINTER!</text>
        </g>
      )}
      {(preset === 'both' || preset === 'jul') && (
        <g>
          <EarthGlobe cx={516} cy={186} r={28} tilt={23.4} litSide="left" showAxis clipId="c12-s29-jul" />
          <text x="516" y="138" textAnchor="middle" fill="#fb923c" fontSize="11" fontWeight="800">JULY (Farthest)</text>
          <text x="516" y="242" textAnchor="middle" fill="#f8fafc" fontSize="10" fontWeight="700">~152 million km</text>
          <text x="516" y="256" textAnchor="middle" fill="#f97316" fontSize="9.5" fontWeight="700">Northern SUMMER!</text>
        </g>
      )}

      <StatusPill x={320} y={42} text="Earth Is CLOSER in Jan (Northern Winter) — Tilt Causes Seasons!" tone="rose" width={388} />
      <NoteFooter text="The 5 million km distance change is tiny compared to 150 million km — Earth’s axial tilt drives the seasons." y={346} />
    </LabCanvas>
  );
}

/* S30 — Earth Without Axial Tilt */
export function Sim30ZeroTilt({ preset = 'zero' }) {
  const tilt = preset === 'zero' ? 0 : 23.4;
  return (
    <LabCanvas showBench={false}>
      <OpticalDefs />
      <rect x="20" y="20" width="600" height="312" rx="16" fill="#091326" />
      <SimpleSun x={92} y={184} r={32} />
      <EarthGlobe cx={320} cy={184} r={70} tilt={tilt} litSide="left" showAxis showLabels clipId="c12-s30" />
      <text x="320" y="294" textAnchor="middle" fill="#fde047" fontSize="11.5" fontWeight="800">
        {preset === 'zero' ? '0° Tilt: Same Sun Angle & ~12 h Day Every Single Month!' : '23.4° Tilt: Strong Seasonal Shifts Between Summer & Winter'}
      </text>
      <StatusPill x={320} y={42} text={preset === 'zero' ? 'Hypothetical Zero-Tilt Earth (No Tilt Seasons)' : 'Real Earth (23.4° Axial Tilt)'} tone={preset === 'zero' ? 'emerald' : 'amber'} width={334} />
      <NoteFooter text="With 0° tilt, annual daylight variation vanishes — though local weather/oceans still vary." y={346} />
    </LabCanvas>
  );
}

/* S31 — Change Earth's Tilt (Exploratory Project) */
export function Sim31ChangeTilt({ preset = 'earth', values = {} }) {
  const tilt = values.tilt ?? (preset === 'zero' ? 0 : preset === 'large' ? 45 : 23);
  const contrast = tilt === 0 ? 'Almost None' : tilt < 15 ? 'Mild Seasons' : tilt < 32 ? 'Earth-like Seasons' : 'Extreme Seasons!';

  return (
    <LabCanvas showBench={false}>
      <OpticalDefs />
      <rect x="20" y="20" width="600" height="312" rx="16" fill="#091326" />
      <SimpleSun x={96} y={184} r={32} />
      <EarthGlobe cx={320} cy={184} r={68} tilt={tilt} litSide="left" showAxis showLabels clipId="c12-s31" />
      <text x="488" y="180" textAnchor="middle" fill="#fde047" fontSize="13" fontWeight="900">{contrast}</text>
      <text x="488" y="200" textAnchor="middle" fill="#cbd5e1" fontSize="10" fontWeight="700">Seasonal Contrast</text>
      <StatusPill x={320} y={42} text={`Axial Tilt: ${tilt}° → ${contrast}`} tone={tilt > 35 ? 'rose' : 'teal'} width={296} />
      <NoteFooter text="A larger axial tilt creates bigger swings between scorching summer daylight and freezing winter darkness." y={346} />
    </LabCanvas>
  );
}

/* S32 — Thumb and Distant Object (Activity 12.4) */
export function Sim32ThumbDistant({ preset = 'arm', values = {} }) {
  const thumbDist = values.thumbDist ?? (preset === 'close' ? 35 : 115);
  const eyeX = 92;
  const thumbX = eyeX + thumbDist;
  const treeX = 500;
  // Apparent height of thumb at distance of tree
  const coverH = (24 / thumbDist) * (treeX - eyeX);
  const coversTree = coverH >= 96;

  return (
    <LabCanvas showBench={false}>
      <OpticalDefs />
      <rect x="20" y="20" width="600" height="312" rx="16" fill="url(#c11-day-sky)" />
      <rect x="20" y="266" width="600" height="66" fill="#86efac" />

      {/* Distant tree */}
      <TreeGlyph x={treeX} y={266} scale={1.4} />

      {/* Line-of-sight cone past thumb */}
      <LightRay x1={eyeX + 14} y1={194} x2={treeX} y2={Math.max(40, 194 - coverH / 2)} color="#f59e0b" width={1.8} dashed />
      <LightRay x1={eyeX + 14} y1={194} x2={treeX} y2={Math.min(266, 194 + coverH / 2)} color="#f59e0b" width={1.8} dashed />

      {/* Nearby thumb */}
      <rect x={thumbX - 8} y={182} width="16" height="28" rx="8" fill="#fed7aa" stroke="#9a3412" strokeWidth="1.6" />
      <text x={thumbX} y={228} textAnchor="middle" fill="#9a3412" fontSize="9.5" fontWeight="800">Thumb</text>

      <EyeGlyph x={eyeX} y={194} facing="right" scale={1.15} />

      <StatusPill
        x={320}
        y={42}
        text={coversTree ? 'Thumb Close to Eye → Completely Hides the Giant Tree!' : 'Thumb Farther Out → Only Blocks Part of the Tree'}
        tone="amber"
        width={356}
      />
      <NoteFooter text="Activity 12.4: A tiny nearby object can match the apparent (angular) size of a huge distant object." y={346} />
    </LabCanvas>
  );
}

/* S33 — Apparent Size of Sun and Moon */
export function Sim33ApparentSizeSunMoon({ preset = 'earth' }) {
  return (
    <LabCanvas showBench={false}>
      <OpticalDefs />
      <rect x="20" y="20" width="600" height="312" rx="16" fill="#091326" />
      <StarField count={24} seed={33} />

      {preset === 'space' ? (
        <>
          <SimpleSun x={150} y={182} r={88} />
          <text x="150" y="294" textAnchor="middle" fill="#fde047" fontSize="11.5" fontWeight="800">Sun (~400× wider)</text>
          <MoonDisc cx={466} cy={182} r={10} tint="#e2e8f0" />
          <text x="466" y="218" textAnchor="middle" fill="#e2e8f0" fontSize="11.5" fontWeight="800">Moon (~400× closer)</text>
          <text x="320" y="182" textAnchor="middle" fill="#94a3b8" fontSize="11" fontWeight="700">(Not to scale)</text>
        </>
      ) : (
        <>
          <circle cx="212" cy="182" r="64" fill="#fef08a" stroke="#f59e0b" strokeWidth="3" />
          <text x="212" y="274" textAnchor="middle" fill="#fde047" fontSize="12" fontWeight="800">Sun in Sky (~0.5°)</text>
          <text x="320" y="188" textAnchor="middle" fill="#38bdf8" fontSize="28" fontWeight="900">≈</text>
          <MoonDisc cx="428" cy="182" r="62" tint="#e2e8f0" />
          <text x="428" y="274" textAnchor="middle" fill="#e2e8f0" fontSize="12" fontWeight="800">Moon in Sky (~0.5°)</text>
        </>
      )}

      <StatusPill
        x={320}
        y={42}
        text={preset === 'space' ? 'Real Space Sizes: Sun Is Enormous, Moon Is Tiny' : 'Earth Sky View: Both Look Nearly the Exact Same Size!'}
        tone="sky"
        width={356}
      />
      <NoteFooter text="Because the Sun is ~400× wider AND ~400× farther away, total solar eclipses can happen!" y={346} />
    </LabCanvas>
  );
}

/* S34 — Transit of Venus */
export function Sim34TransitVenus({ preset = 'mid', values = {} }) {
  const pos = values.pos ?? (preset === 'start' ? 12 : preset === 'end' ? 88 : 50);
  const vx = 216 + (pos / 100) * 208;
  return (
    <LabCanvas showBench={false}>
      <OpticalDefs />
      <rect x="20" y="20" width="600" height="312" rx="16" fill="#091326" />
      <circle cx="320" cy="182" r="106" fill="#f59e0b" opacity="0.22" filter="url(#c11-blur-med)" />
      <circle cx="320" cy="182" r="92" fill="#fde047" stroke="#f59e0b" strokeWidth="3" />
      {/* Tiny black dot of Venus */}
      <circle cx={vx} cy={172} r="7" fill="#0f172a" />
      <text x={vx} y={154} textAnchor="middle" fill="#0f172a" fontSize="10" fontWeight="800">Venus</text>

      <StatusPill x={320} y={42} text="Transit of Venus: Tiny Silhouette Dot, NOT a Total Eclipse!" tone="amber" width={366} />
      <NoteFooter text="Venus is much bigger than the Moon, yet far farther away — so it looks too tiny to cover the Sun." y={346} />
    </LabCanvas>
  );
}
