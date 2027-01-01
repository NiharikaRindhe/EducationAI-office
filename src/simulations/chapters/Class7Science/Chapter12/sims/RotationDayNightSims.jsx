// Class 7 Science Chapter 12 — Apparent Motion & Earth Rotation Day/Night (S01–S09)
import {
  LabCanvas,
  OpticalDefs,
  StarField,
  EarthGlobe,
  LightRay,
  TorchGlyph,
  TreeGlyph,
  SimpleSun,
  StatusPill,
  NoteFooter,
} from './SpacePrimitives';
import ScenePhoto from '../../shared/ScenePhoto';
import { SCENE_PHOTOS } from '../../shared/scenePhotos';

/* S01 — Shadows Throughout the Day */
export function Sim01TreeShadowDay({ preset = 'morning', values = {} }) {
  const hour = values.hour ?? (preset === 'noon' ? 12 : preset === 'evening' ? 16.5 : 8.5);
  const t = Math.max(0.05, Math.min(0.95, (hour - 6) / 12));
  const arc = Math.PI * (1 - t);
  const sunX = 320 + Math.cos(arc) * 238;
  const sunY = 236 - Math.sin(arc) * 165;
  const treeX = 320;
  const groundY = 248;
  const dx = treeX - sunX;
  const dy = Math.max(26, groundY - sunY);
  const shadowLen = Math.max(-200, Math.min(200, (dx / dy) * 70));
  const tipX = treeX + shadowLen;
  const timeStr = `${Math.floor(hour)}:${hour % 1 >= 0.5 ? '30' : '00'} ${hour >= 12 ? 'PM' : 'AM'}`;

  return (
    <LabCanvas showBench={false}>
      <OpticalDefs />
      <rect x="20" y="20" width="600" height="312" rx="16" fill="url(#c11-day-sky)" />
      <path d="M 82 236 A 238 165 0 0 1 558 236" fill="none" stroke="#f59e0b" strokeWidth="1.8" strokeDasharray="6 6" opacity="0.65" />
      <SimpleSun x={sunX} y={sunY} r={22} />

      <rect x="20" y={groundY} width="600" height="84" fill="#86efac" />
      <text x="48" y="272" fill="#166534" fontSize="11" fontWeight="800">EAST</text>
      <text x="592" y="272" textAnchor="end" fill="#166534" fontSize="11" fontWeight="800">WEST</text>

      {/* Tree shadow on ground */}
      <ellipse cx={(treeX + tipX) / 2} cy={groundY + 4} rx={Math.max(22, Math.abs(shadowLen) / 2 + 16)} ry="9" fill="#14532d" opacity="0.55" />
      <LightRay x1={sunX} y1={sunY} x2={tipX} y2={groundY + 2} color="#f59e0b" width={1.6} dashed opacity={0.75} />
      <TreeGlyph x={treeX} y={groundY + 2} scale={1.08} />

      <StatusPill
        x={320}
        y={42}
        text={`${timeStr} — Shadow ${Math.abs(shadowLen) < 28 ? 'Shortest (Near Noon)' : shadowLen > 0 ? 'Long, Pointing East →' : '← Long, Pointing West'}`}
        tone="amber"
        width={334}
      />
      <NoteFooter text="The Sun appears to arc across the sky because Earth rotates from west to east!" y={346} />
    </LabCanvas>
  );
}

/* S02 — Merry-go-round Explorer (Activity 12.1) */
export function Sim02MerryGoRound({ preset = 'rider', values = {} }) {
  const angle = values.angle ?? 0;
  const isSpin = preset === 'spin';
  const isRider = preset === 'rider';

  return (
    <LabCanvas showBench={false}>
      <OpticalDefs />
      <rect x="20" y="20" width="600" height="312" rx="16" fill="#ecfdf5" stroke="#a7f3d0" />

      {/* Outer ring of stationary trees */}
      <g
        transform={isRider && !isSpin ? `rotate(${angle} 320 184)` : undefined}
        className={isSpin && isRider ? 'c7s12-spin-cw' : undefined}
      >
        {[0, 90, 180, 270].map((deg) => {
          const rad = (deg * Math.PI) / 180;
          const tx = 320 + Math.cos(rad) * 144;
          const ty = 184 + Math.sin(rad) * 96;
          return (
            <g key={deg}>
              <TreeGlyph x={tx} y={ty + 18} scale={0.55} />
              <text x={tx} y={ty + 32} textAnchor="middle" fill="#166534" fontSize="9.5" fontWeight="700">
                {deg === 0 ? 'Tree E' : deg === 90 ? 'Tree S' : deg === 180 ? 'Tree W' : 'Tree N'}
              </text>
            </g>
          );
        })}
      </g>

      {/* Merry-go-round platform */}
      <g
        transform={!isRider && !isSpin ? `rotate(${-angle} 320 184)` : undefined}
        className={isSpin && !isRider ? 'c7s12-spin-ccw' : undefined}
      >
        <ellipse cx="320" cy="184" rx="76" ry="52" fill="#f59e0b" stroke="#92400e" strokeWidth="3" />
        <line x1="244" y1="184" x2="396" y2="184" stroke="#fef3c7" strokeWidth="3" />
        <line x1="320" y1="132" x2="320" y2="236" stroke="#fef3c7" strokeWidth="3" />
        {/* Rider dot */}
        <circle cx="320" cy="146" r="10" fill="#0284c7" stroke="#ffffff" strokeWidth="2" />
        <text x="320" y="150" textAnchor="middle" fill="#ffffff" fontSize="8" fontWeight="800">YOU</text>
      </g>

      {/* Direction arrow */}
      <StatusPill
        x={320}
        y={42}
        text={isRider ? 'Rider View: You Spin Anticlockwise → Trees Seem to Spin CLOCKWISE!' : 'Ground View: Trees Stay Still While Platform Spins Anticlockwise'}
        tone="emerald"
        width={420}
      />
      <NoteFooter text="Activity 12.1: Just like the trees, the Sun & stars appear to move the opposite way of Earth’s spin." y={346} />
    </LabCanvas>
  );
}

/* S03 — Spinning Objects (Axis of Rotation) */
export function Sim03SpinningObjects({ preset = 'top' }) {
  const meta = {
    top: { name: 'Spinning Top', axis: 'Vertical axis through tip & handle', tone: 'amber' },
    fan: { name: 'Ceiling Fan', axis: 'Vertical rod through center hub', tone: 'sky' },
    ball: { name: 'Spinning Ball', axis: 'Invisible line through top & bottom poles', tone: 'emerald' },
    earth: { name: 'Earth Globe', axis: 'Tilted 23.4° axis through North & South Poles', tone: 'teal' },
  }[preset] || { name: 'Spinning Top', axis: 'Vertical axis', tone: 'amber' };

  return (
    <LabCanvas showBench={false}>
      <OpticalDefs />
      <rect x="20" y="20" width="600" height="312" rx="16" fill="#0f172a" />

      {preset === 'top' && (
        <g transform="translate(320, 186)">
          <line x1="0" y1="-92" x2="0" y2="90" stroke="#fde047" strokeWidth="2.5" strokeDasharray="6 4" />
          <polygon points="-58,-18 58,-18 0,72" fill="#f59e0b" stroke="#fef08a" strokeWidth="2" />
          <rect x="-58" y="-26" width="116" height="12" rx="6" fill="#d97706" />
          <rect x="-7" y="-58" width="14" height="34" rx="5" fill="#b45309" />
          <ellipse cx="0" cy="-18" rx="64" ry="12" fill="none" stroke="#38bdf8" strokeWidth="2" strokeDasharray="8 6" className="c7s12-spin-ccw" />
        </g>
      )}
      {preset === 'fan' && (
        <g transform="translate(320, 178)">
          <line x1="0" y1="-92" x2="0" y2="92" stroke="#fde047" strokeWidth="2.5" strokeDasharray="6 4" />
          <g className="c7s12-spin-cw">
            <rect x="-12" y="-88" width="24" height="72" rx="10" fill="#38bdf8" opacity="0.85" />
            <rect x="-12" y="16" width="24" height="72" rx="10" fill="#38bdf8" opacity="0.85" />
            <rect x="-88" y="-12" width="72" height="24" rx="10" fill="#38bdf8" opacity="0.85" />
            <rect x="16" y="-12" width="72" height="24" rx="10" fill="#38bdf8" opacity="0.85" />
          </g>
          <circle cx="0" cy="0" r="22" fill="#cbd5e1" stroke="#0f172a" strokeWidth="2" />
        </g>
      )}
      {preset === 'ball' && (
        <g transform="translate(320, 182)">
          <line x1="0" y1="-96" x2="0" y2="96" stroke="#fde047" strokeWidth="2.5" strokeDasharray="6 4" />
          <circle cx="0" cy="0" r="64" fill="#10b981" stroke="#a7f3d0" strokeWidth="2" />
          <ellipse cx="0" cy="0" rx="64" ry="16" fill="none" stroke="#fef08a" strokeWidth="2" strokeDasharray="6 4" />
          <circle cx="0" cy="-64" r="5" fill="#fde047" />
          <circle cx="0" cy="64" r="5" fill="#fde047" />
        </g>
      )}
      {preset === 'earth' && (
        <EarthGlobe cx={320} cy={182} r={66} tilt={23.4} litSide="full" showAxis showLabels clipId="c12-s03" />
      )}

      <text x="320" y="302" textAnchor="middle" fill="#fde047" fontSize="11.5" fontWeight="700">{meta.axis}</text>
      <StatusPill x={320} y={42} text={`${meta.name} — Imaginary Axis of Rotation`} tone={meta.tone} width={316} />
      <NoteFooter text="Rotation is spinning in place around an imaginary straight line called the axis of rotation." y={346} />
    </LabCanvas>
  );
}

/* S04 — Earth Rotation Explorer (West-to-East) */
export function Sim04EarthRotation({ preset = 'top' }) {
  const isSide = preset === 'side';
  const isSpin = preset === 'spin';

  return (
    <LabCanvas showBench={false}>
      <OpticalDefs />
      <rect x="20" y="20" width="600" height="312" rx="16" fill="#091326" />
      <StarField count={28} seed={4} />

      {isSide ? (
        <>
          <EarthGlobe cx={320} cy={184} r={72} tilt={0} litSide="full" showAxis showLabels clipId="c12-s04" />
          <path d="M 250 184 Q 320 222 390 184" fill="none" stroke="#fde047" strokeWidth="3.5" />
          <polygon points="392,184 378,176 380,192" fill="#fde047" />
          <text x="234" y="190" textAnchor="end" fill="#e2e8f0" fontSize="11" fontWeight="800">WEST</text>
          <text x="406" y="190" fill="#e2e8f0" fontSize="11" fontWeight="800">EAST</text>
        </>
      ) : (
        <g transform="translate(320, 184)">
          <g className={isSpin ? 'c7s12-spin-ccw' : undefined}>
            <circle cx="0" cy="0" r="76" fill="#0284c7" stroke="#7dd3fc" strokeWidth="2.5" />
            <ellipse cx="-26" cy="-18" rx="22" ry="16" fill="#22c55e" />
            <ellipse cx="28" cy="24" rx="24" ry="14" fill="#22c55e" />
            <ellipse cx="18" cy="-34" rx="16" ry="12" fill="#22c55e" />
            <circle cx="0" cy="0" r="8" fill="#f8fafc" />
          </g>
          {/* Anticlockwise curved arrow */}
          <path d="M 0 -98 A 98 98 0 0 0 -98 0" fill="none" stroke="#fde047" strokeWidth="3.5" />
          <polygon points="-98,2 -106,-12 -90,-12" fill="#fde047" />
          <text x="0" y="5" textAnchor="middle" fill="#0f172a" fontSize="8" fontWeight="900">N</text>
          <text x="0" y="-110" textAnchor="middle" fill="#fde047" fontSize="10.5" fontWeight="800">Anticlockwise (West → East)</text>
        </g>
      )}

      <StatusPill
        x={320}
        y={42}
        text={isSide ? 'Side View: Earth Spins West → East' : 'Above North Pole: Earth Rotates Anticlockwise!'}
        tone="sky"
        width={334}
      />
      <NoteFooter text="One full rotation relative to the Sun takes about 24 hours (one solar day)." y={346} />
    </LabCanvas>
  );
}

/* S05 — Mark Your Location on Earth (Activity 12.2) */
export function Sim05MarkLocation({ preset = 'p0', values = {} }) {
  const turn = values.turn ?? (preset === 'p180' ? 180 : preset === 'p360' ? 360 : 0);
  const rad = ((turn - 90) * Math.PI) / 180;
  const r = 74;
  const sx = 320 + Math.cos(-rad) * r;
  const sy = 184 + Math.sin(-rad) * r;
  const backAtStart = turn === 0 || turn === 360;

  return (
    <LabCanvas showBench={false}>
      <OpticalDefs />
      <rect x="20" y="20" width="600" height="312" rx="16" fill="#091326" />
      <StarField count={24} seed={5} />

      {/* Reference dashed ring & start marker */}
      <circle cx="320" cy="184" r={r} fill="#0284c7" stroke="#7dd3fc" strokeWidth="2.5" />
      <circle cx="320" cy="184" r="14" fill="#f8fafc" opacity="0.9" />
      <text x="320" y="188" textAnchor="middle" fill="#0f172a" fontSize="9.5" fontWeight="900">N</text>

      {/* Start marker pin */}
      <line x1="320" y1="86" x2="320" y2="108" stroke="#fde047" strokeWidth="2.5" />
      <text x="320" y="79" textAnchor="middle" fill="#fde047" fontSize="10" fontWeight="800">Start Mark</text>

      {/* Rotating sticker */}
      <circle cx={sx} cy={sy} r="10" fill="#f43f5e" stroke="#ffffff" strokeWidth="2" />
      <text x={sx} y={sy + 3.5} textAnchor="middle" fill="#ffffff" fontSize="7.5" fontWeight="900">IN</text>

      <StatusPill
        x={320}
        y={42}
        text={backAtStart ? `Turn ${turn}°: Sticker Back at Starting Position!` : `Turn ${turn}°: Halfway Around the Circle`}
        tone={backAtStart ? 'emerald' : 'amber'}
        width={316}
      />
      <NoteFooter text="Activity 12.2: After one complete 360° spin (1 day), your location returns to face the same direction." y={346} />
    </LabCanvas>
  );
}

/* S06 — Globe and Torch Experiment (Day & Night) */
export function Sim06GlobeAndTorch({ preset = 'day' }) {
  const torchOn = preset !== 'torchOff';
  const indiaDay = preset === 'day';

  return (
    <LabCanvas showBench={false}>
      <OpticalDefs />
      <rect x="20" y="20" width="600" height="312" rx="16" fill="#091326" />
      <StarField count={20} seed={6} />

      <TorchGlyph x={118} y={184} on={torchOn} beamColor="#fef08a" />
      {torchOn && (
        <polygon points="128,162 340,104 340,264 128,206" fill="#fef08a" opacity="0.18" />
      )}

      <EarthGlobe
        cx={340}
        cy={184}
        r={72}
        tilt={0}
        litSide={torchOn ? 'left' : 'none'}
        showAxis
        showLabels
        clipId="c12-s06"
        pin={{ x: indiaDay ? -36 : 36, y: -12 }}
      />

      {torchOn && (
        <>
          <text x="292" y="188" textAnchor="middle" fill="#fef08a" fontSize="11" fontWeight="900">DAY</text>
          <text x="388" y="188" textAnchor="middle" fill="#cbd5e1" fontSize="11" fontWeight="900">NIGHT</text>
        </>
      )}

      <StatusPill
        x={320}
        y={42}
        text={!torchOn ? 'Torch OFF: Entire Globe Is Dark!' : indiaDay ? 'India Faces Torch → DAYTIME' : 'India Turned Away → NIGHTTIME'}
        tone={!torchOn ? 'slate' : indiaDay ? 'amber' : 'sky'}
        width={300}
      />
      <NoteFooter text="Because Earth is an opaque sphere, sunlight lights up only one half at a time." y={346} />
    </LabCanvas>
  );
}

/* S07 — Sunrise Across India */
export function Sim07SunriseIndia({ preset = 'eastDawn' }) {
  const shadeX = preset === 'eastDawn' ? 320 : preset === 'bothDay' ? 210 : 418;
  return (
    <LabCanvas showBench={false}>
      <OpticalDefs />
      <rect x="20" y="20" width="600" height="312" rx="16" fill="#0c4a6e" />
      {/* Sunbeams from right (East horizon!) */}
      <rect x={shadeX} y="66" width={600 - shadeX} height="226" rx="12" fill="#fef08a" opacity="0.28" />
      <rect x="20" y="66" width={shadeX - 20} height="226" rx="0" fill="#020617" opacity="0.62" />

      {/* Simplified India silhouette */}
      <polygon
        points="248,116 320,96 364,132 446,138 418,176 352,208 312,268 282,216 218,178"
        fill="#16a34a"
        stroke="#dcfce7"
        strokeWidth="2.5"
      />
      {/* Gujarat (West) & Arunachal Pradesh (East) pins */}
      <circle cx="242" cy="172" r="9" fill="#38bdf8" stroke="#ffffff" strokeWidth="2" />
      <text x="242" y="200" textAnchor="middle" fill="#f8fafc" fontSize="11" fontWeight="800">Gujarat (West)</text>

      <circle cx="426" cy="142" r="9" fill="#f43f5e" stroke="#ffffff" strokeWidth="2" />
      <text x="426" y="124" textAnchor="middle" fill="#f8fafc" fontSize="11" fontWeight="800">Arunachal (East)</text>

      <line x1={shadeX} y1="66" x2={shadeX} y2="292" stroke="#fde047" strokeWidth="3" strokeDasharray="7 5" />
      <text x={shadeX} y="308" textAnchor="middle" fill="#fde047" fontSize="10" fontWeight="800">Sunrise / Sunset Line</text>

      <StatusPill
        x={320}
        y={42}
        text={preset === 'eastDawn' ? 'Arunachal Pradesh Enters Daylight FIRST!' : preset === 'bothDay' ? 'Both East & West India in Daylight' : 'East India Reaches Dusk Earlier Too!'}
        tone="amber"
        width={334}
      />
      <NoteFooter text="Because Earth spins west to east, eastern parts of India meet sunlight roughly 2 hours before western parts." y={346} />
    </LabCanvas>
  );
}

/* S08 — Sunrise to Sunset (Equatorial Observer View) */
export function Sim08SunriseSunset({ preset = 'sunrise', values = {} }) {
  const hour = values.hour ?? (preset === 'noon' ? 12 : preset === 'sunset' ? 18 : 6);
  const t = Math.max(0, Math.min(1, (hour - 6) / 12));
  const arc = Math.PI * (1 - t);
  const sunX = 320 + Math.cos(arc) * 218;
  const sunY = 248 - Math.sin(arc) * 164;

  return (
    <LabCanvas showBench={false}>
      <OpticalDefs />
      <rect x="20" y="20" width="600" height="312" rx="16" fill={t < 0.1 || t > 0.9 ? '#312e81' : 'url(#c11-day-sky)'} />
      <path d="M 102 248 A 218 164 0 0 1 538 248" fill="none" stroke="#f59e0b" strokeWidth="2.5" strokeDasharray="7 5" />
      <SimpleSun x={sunX} y={sunY} r={24} />
      <rect x="20" y="248" width="600" height="84" fill="#16a34a" />
      <circle cx="320" cy="248" r="7" fill="#0f172a" />
      <text x="102" y="274" textAnchor="middle" fill="#fef08a" fontSize="11.5" fontWeight="800">EAST (Sunrise)</text>
      <text x="538" y="274" textAnchor="middle" fill="#fef08a" fontSize="11.5" fontWeight="800">WEST (Sunset)</text>
      <StatusPill x={320} y={42} text={`Hour ${hour.toFixed(1)} — ${t < 0.2 ? 'Rising in East' : t > 0.8 ? 'Setting in West' : t > 0.4 && t < 0.6 ? 'Overhead (Equinox)' : 'Moving Across Sky'}`} tone="amber" width={316} />
      <NoteFooter text="At the Equator, the Sun rises nearly straight up in the east and sets straight down in the west." y={346} />
    </LabCanvas>
  );
}

/* S09 — India and USA Day-Night Comparison */
export function Sim09IndiaUsa({ preset = 'indiaDay' }) {
  const indiaLit = preset === 'indiaDay' || preset === 'twilight';
  const usaLit = preset === 'usaDay';

  return (
    <LabCanvas showBench={false}>
      <OpticalDefs />
      <rect x="20" y="20" width="600" height="312" rx="16" fill="#091326" />
      <StarField count={20} seed={9} />

      <SimpleSun x={84} y={182} r={34} />
      <LightRay x1={124} y1={164} x2={240} y2={164} color="#fef08a" width={2} dashed />
      <LightRay x1={124} y1={200} x2={240} y2={200} color="#fef08a" width={2} dashed />

      <EarthGlobe cx={340} cy={182} r={76} tilt={0} litSide="left" showAxis clipId="c12-s09" />

      {/* India & USA badges on opposite sides */}
      <g transform={`translate(${indiaLit ? 286 : 394}, 168)`}>
        <circle cx="0" cy="0" r="8" fill="#f97316" stroke="#ffffff" strokeWidth="2" />
        <text x={indiaLit ? -12 : 12} y="4" textAnchor={indiaLit ? 'end' : 'start'} fill="#fef08a" fontSize="11" fontWeight="800">
          India ({indiaLit ? 'DAY' : 'NIGHT'})
        </text>
      </g>
      <g transform={`translate(${usaLit ? 286 : 394}, 198)`}>
        <circle cx="0" cy="0" r="8" fill="#38bdf8" stroke="#ffffff" strokeWidth="2" />
        <text x={usaLit ? -12 : 12} y="4" textAnchor={usaLit ? 'end' : 'start'} fill="#7dd3fc" fontSize="11" fontWeight="800">
          USA ({usaLit ? 'DAY' : 'NIGHT'})
        </text>
      </g>

      <StatusPill
        x={320}
        y={42}
        text={preset === 'indiaDay' ? 'India Faces Sun (Day) • USA Faces Away (Night)' : preset === 'usaDay' ? 'USA Faces Sun (Day) • India Faces Away (Night)' : 'Near Terminator Line: One in Dawn, Other in Dusk'}
        tone="sky"
        width={356}
      />
      <NoteFooter text="India and the USA sit nearly on opposite sides of Earth, so they have opposite local times." y={346} />
    </LabCanvas>
  );
}
