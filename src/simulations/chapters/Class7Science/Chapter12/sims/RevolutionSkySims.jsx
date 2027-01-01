// Class 7 Science Chapter 12 — Earth Revolution & Seasonal Night Sky (S16–S20)
import {
  LabCanvas,
  OpticalDefs,
  StarField,
  EarthGlobe,
  SimpleSun,
  MONTHS_SHORT,
  StatusPill,
  NoteFooter,
} from './SpacePrimitives';

/* S16 — Rotation vs Revolution */
export function Sim16RotationVsRevolution({ preset = 'both' }) {
  const showRot = preset === 'both' || preset === 'rotate';
  const showRev = preset === 'both' || preset === 'revolve';

  return (
    <LabCanvas showBench={false}>
      <OpticalDefs />
      <rect x="20" y="20" width="600" height="312" rx="16" fill="#091326" />
      <StarField count={24} seed={16} />

      <SimpleSun x={320} y={184} r={34} />

      {/* Orbit ring */}
      {showRev && (
        <ellipse cx="320" cy="184" rx="188" ry="86" fill="none" stroke="#38bdf8" strokeWidth="2.5" strokeDasharray="8 6" />
      )}

      {/* Earth positioned on right side of orbit */}
      <g className={showRot ? undefined : undefined}>
        <EarthGlobe cx={showRev ? 508 : 320} cy={184} r={34} tilt={23.4} litSide="left" showAxis={showRot} clipId="c12-s16" />
      </g>

      {showRot && (
        <text x={showRev ? 508 : 320} y={248} textAnchor="middle" fill="#fde047" fontSize="10.5" fontWeight="800">
          Rotation (~24 h)
        </text>
      )}
      {showRev && (
        <text x="320" y="294" textAnchor="middle" fill="#7dd3fc" fontSize="11" fontWeight="800">
          Revolution Around Sun (~365 days 6 hours)
        </text>
      )}

      <StatusPill
        x={320}
        y={42}
        text={preset === 'both' ? 'Earth Rotates on Its Axis AND Revolves Around the Sun' : preset === 'rotate' ? 'Rotation: Spinning in Place → Day & Night' : 'Revolution: Orbiting the Sun → One Year'}
        tone="sky"
        width={376}
      />
      <NoteFooter text="Rotation creates day & night (~24 hours); revolution around the Sun creates a year (~365¼ days)." y={346} />
    </LabCanvas>
  );
}

/* S17 — Earth Orbit View */
export function Sim17EarthOrbitView({ preset = 'top' }) {
  const ry = preset === 'top' ? 104 : 52;
  const rx = preset === 'top' ? 106 : 196;

  return (
    <LabCanvas showBench={false}>
      <OpticalDefs />
      <rect x="20" y="20" width="600" height="312" rx="16" fill="#091326" />
      <StarField count={26} seed={17} />
      <ellipse cx="320" cy="184" rx={rx} ry={ry} fill="none" stroke="#38bdf8" strokeWidth="3" strokeDasharray="8 6" />
      <SimpleSun x={320} y={184} r={28} />
      <EarthGlobe cx={320 + rx} cy={184} r={22} tilt={23.4} litSide="left" showAxis={false} clipId="c12-s17" />
      <StatusPill
        x={320}
        y={42}
        text={preset === 'top' ? 'Top-Down View: Orbit Is Nearly Circular!' : 'Tilted Textbook View: Circle Looks Like an Oval'}
        tone="amber"
        width={344}
      />
      <NoteFooter text="Perspective makes Earth’s nearly circular path look squashed in side-angle textbook diagrams." y={346} />
    </LabCanvas>
  );
}

/* S18 — One Year Around the Sun */
export function Sim18OneYearOrbit({ preset = 'jan', values = {} }) {
  const monthIdx = (values.month ?? (preset === 'apr' ? 4 : preset === 'jul' ? 7 : preset === 'oct' ? 10 : 1)) - 1;
  const angle = (monthIdx / 12) * Math.PI * 2;
  const rx = 186, ry = 88;
  const ex = 320 + Math.cos(angle) * rx;
  const ey = 184 + Math.sin(angle) * ry;

  return (
    <LabCanvas showBench={false}>
      <OpticalDefs />
      <rect x="20" y="20" width="600" height="312" rx="16" fill="#091326" />
      <StarField count={22} seed={18} />
      <ellipse cx="320" cy="184" rx={rx} ry={ry} fill="none" stroke="#38bdf8" strokeWidth="2.5" strokeDasharray="7 5" />

      {/* Month markers */}
      {MONTHS_SHORT.map((m, i) => {
        const a = (i / 12) * Math.PI * 2;
        const mx = 320 + Math.cos(a) * (rx + 28);
        const my = 184 + Math.sin(a) * (ry + 22);
        return (
          <text key={m} x={mx} y={my + 4} textAnchor="middle" fill={i === monthIdx ? '#fde047' : '#94a3b8'} fontSize={i === monthIdx ? '11.5' : '9.5'} fontWeight="800">
            {m}
          </text>
        );
      })}

      <SimpleSun x={320} y={184} r={30} />
      <EarthGlobe cx={ex} cy={ey} r={22} tilt={23.4} litSide="none" showAxis={false} clipId="c12-s18" />

      <StatusPill x={320} y={42} text={`Month: ${MONTHS_SHORT[monthIdx]} — 1 Full Orbit ≈ 365 Days 6 Hours`} tone="sky" width={344} />
      <NoteFooter text="Those extra ~6 hours each year add up to 1 full extra day every 4 years (leap year!)." y={346} />
    </LabCanvas>
  );
}

/* S19 — Changing Night Sky */
export function Sim19ChangingNightSky({ preset = 'jun' }) {
  const angles = { mar: -90, jun: 180, sep: 90, dec: 0 };
  const constellations = {
    mar: 'Spring Sky Constellations',
    jun: 'Summer Sky Constellations',
    sep: 'Autumn Sky Constellations',
    dec: 'Winter Sky Constellations',
  };
  const deg = angles[preset] ?? 180;
  const rad = (deg * Math.PI) / 180;
  const ex = 320 + Math.cos(rad) * 116;
  const ey = 186 + Math.sin(rad) * 78;
  const nx = ex + Math.cos(rad) * 58;
  const ny = ey + Math.sin(rad) * 44;

  return (
    <LabCanvas showBench={false}>
      <OpticalDefs />
      <rect x="20" y="20" width="600" height="312" rx="16" fill="#091326" />
      <StarField count={32} seed={19} />
      <ellipse cx="320" cy="186" rx="116" ry="78" fill="none" stroke="#475569" strokeWidth="1.8" strokeDasharray="6 5" />
      <SimpleSun x={320} y={186} r={24} />
      <EarthGlobe cx={ex} cy={ey} r={20} tilt={0} litSide="none" showAxis={false} clipId="c12-s19" />
      {/* Outward night-side arrow */}
      <line x1={ex} y1={ey} x2={nx} y2={ny} stroke="#fde047" strokeWidth="3" />
      <text x={nx} y={ny + (Math.sin(rad) > 0 ? 18 : -10)} textAnchor="middle" fill="#fde047" fontSize="10.5" fontWeight="800">
        Night Sky View
      </text>
      <StatusPill x={320} y={42} text={`${preset.toUpperCase()} — Night Side Faces ${constellations[preset]}`} tone="amber" width={366} />
      <NoteFooter text="As Earth moves around the Sun, its dark night side points toward different stars each season." y={346} />
    </LabCanvas>
  );
}

/* S20 — Seasonal Star Patterns */
export function Sim20SeasonalStars({ preset = 'winter' }) {
  const skies = {
    winter: { title: 'Dec–Jan Sky (Illustrative)', color: '#93c5fd', pts: [[220, 150], [260, 170], [300, 190], [340, 140], [390, 210], [440, 160]] },
    spring: { title: 'Mar–Apr Sky (Illustrative)', color: '#fef08a', pts: [[200, 180], [250, 120], [310, 150], [370, 110], [420, 170], [450, 220]] },
    monsoon: { title: 'Jun–Jul Sky (Illustrative)', color: '#86efac', pts: [[190, 140], [240, 210], [310, 220], [360, 160], [410, 130], [460, 190]] },
    autumn: { title: 'Sep–Oct Sky (Illustrative)', color: '#fda4af', pts: [[210, 130], [270, 130], [270, 200], [210, 200], [380, 150], [430, 180]] },
  };
  const s = skies[preset] || skies.winter;

  return (
    <LabCanvas showBench={false}>
      <OpticalDefs />
      <rect x="20" y="20" width="600" height="312" rx="16" fill="url(#c11-night-sky)" />
      <StarField count={26} seed={20} />

      <polyline points={s.pts.map(([x, y]) => `${x},${y}`).join(' ')} fill="none" stroke={s.color} strokeWidth="2.2" opacity="0.8" />
      {s.pts.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="5.5" fill={s.color} stroke="#ffffff" strokeWidth="1" />
      ))}

      <rect x="20" y="264" width="600" height="68" fill="#0f172a" stroke="#334155" />
      <text x="320" y="302" textAnchor="middle" fill="#e2e8f0" fontSize="11" fontWeight="700">
        Horizon View (Illustrative Regional Sky — Pattern Shifts Every Season)
      </text>
      <StatusPill x={320} y={42} text={s.title} tone="sky" width={290} />
      <NoteFooter text="Communities worldwide have long watched changing star patterns as natural seasonal calendars." y={346} />
    </LabCanvas>
  );
}
