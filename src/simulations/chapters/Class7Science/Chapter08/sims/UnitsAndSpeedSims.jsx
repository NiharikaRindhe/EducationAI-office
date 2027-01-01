// Class 7 Science Chapter 8 — Modern Clocks, Units & Speed Sims (S19–S27)
import {
  LabCanvas,
  StatusPill,
  NoteFooter,
  ClockDial,
  DigitalBox,
  VehicleGlyph,
} from './MotionPrimitives';
import ScenePhoto from '../../shared/ScenePhoto';
import { SCENE_PHOTOS } from '../../shared/scenePhotos';

/* S19 — Quartz and Atomic Clocks */
export function Sim19QuartzAtomic({ preset = 'quartz' }) {
  const cfg = {
    pendulum: { title: 'Pendulum Clock', sub: 'Swinging bob (~1 swing/s)', accent: '#d97706', img: SCENE_PHOTOS.pendulumClock, credit: 'Mechanical periodic motion' },
    quartz: { title: 'Quartz Crystal Clock', sub: 'Vibrating crystal (32,768 times/s)', accent: '#0284c7', img: SCENE_PHOTOS.quartzCrystal, credit: 'Photo: Public domain, Chribbe76' },
    atomic: { title: 'Atomic Clock (NIST-F2)', sub: 'Caesium atomic vibrations (billions/s)', accent: '#0f766e', img: SCENE_PHOTOS.atomicClock, credit: 'Photo: Public domain, NIST' },
  }[preset] || { title: 'Quartz Crystal Clock', sub: '', accent: '#0284c7', img: SCENE_PHOTOS.quartzCrystal, credit: '' };

  return (
    <LabCanvas showBench={false}>
      <rect x="64" y="48" width="512" height="234" rx="18" fill="#0f172a" stroke={cfg.accent} strokeWidth="3" />
      <rect x="176" y="64" width="288" height="172" rx="12" fill="#ffffff" />
      <ScenePhoto src={cfg.img} x={184} y="70" w={272} h={160} />
      <text x="320" y="264" textAnchor="middle" fill="#f8fafc" fontSize="12.5" fontWeight="700">{cfg.sub}</text>
      <StatusPill x={320} y={34} text={cfg.title} tone="teal" width={238} />
      <NoteFooter text={`${cfg.credit} (schematic comparison, no claim of exact clock calibration).`} />
    </LabCanvas>
  );
}

/* S20 — Time Units Explorer */
export function Sim20TimeUnits({ preset = 'min' }) {
  return (
    <LabCanvas showBench={false}>
      <rect x="44" y="42" width="552" height="256" rx="18" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.8" />
      <text x="320" y="78" textAnchor="middle" fill="#0f766e" fontSize="14" fontWeight="700">SI Unit of Time: second (s)</text>

      {/* Conversion blocks */}
      <g transform="translate(96, 128)">
        <rect x="0" y="0" width="128" height="78" rx="12" fill={preset === 'sec' ? '#0f766e' : '#ffffff'} stroke="#0f766e" strokeWidth="2" />
        <text x="64" y="34" textAnchor="middle" fill={preset === 'sec' ? '#fff' : '#0f766e'} fontSize="18" fontWeight="700">1 s</text>
        <text x="64" y="58" textAnchor="middle" fill={preset === 'sec' ? '#ccfbf1' : '#64748b'} fontSize="11">second (SI)</text>
      </g>
      <text x="242" y="172" textAnchor="middle" fill="#475569" fontSize="13" fontWeight="700">×60 →</text>

      <g transform="translate(262, 128)">
        <rect x="0" y="0" width="128" height="78" rx="12" fill={preset === 'min' ? '#0f766e' : '#ffffff'} stroke="#0f766e" strokeWidth="2" />
        <text x="64" y="34" textAnchor="middle" fill={preset === 'min' ? '#fff' : '#0f766e'} fontSize="18" fontWeight="700">1 min</text>
        <text x="64" y="58" textAnchor="middle" fill={preset === 'min' ? '#ccfbf1' : '#64748b'} fontSize="11">= 60 s</text>
      </g>
      <text x="408" y="172" textAnchor="middle" fill="#475569" fontSize="13" fontWeight="700">×60 →</text>

      <g transform="translate(428, 128)">
        <rect x="0" y="0" width="128" height="78" rx="12" fill={preset === 'hr' ? '#0f766e' : '#ffffff'} stroke="#0f766e" strokeWidth="2" />
        <text x="64" y="34" textAnchor="middle" fill={preset === 'hr' ? '#fff' : '#0f766e'} fontSize="18" fontWeight="700">1 h</text>
        <text x="64" y="58" textAnchor="middle" fill={preset === 'hr' ? '#ccfbf1' : '#64748b'} fontSize="11">= 60 min</text>
      </g>

      <DigitalBox x={320} y={252} w={296} label="RELATIONSHIP" value="1 h = 60 min = 3600 s" accent="#0f766e" />
      <NoteFooter text="Always write SI unit symbols lowercase without full stops: s, min, h." />
    </LabCanvas>
  );
}

/* S21 — Read a Wall Clock (Activity 8.3) */
export function Sim21WallClock({ preset = 's15' }) {
  const sec = { s0: 0, s15: 15, s30: 30, s45: 45, s60: 60 }[preset] ?? 0;
  return (
    <LabCanvas showBench={false}>
      <ClockDial cx={320} cy={156} r={96} secAngle={sec * 6} minAngle={sec === 60 ? 6 : 0} hrAngle={300} />
      <DigitalBox x={320} y={292} w={218} label="SECOND HAND" value={`${sec} s${sec === 60 ? ' = 1 min' : ''}`} accent="#e11d48" />
      <StatusPill x={320} y={32} text="1 Tick of the Second Hand = 1 s" tone="rose" width={236} />
      <NoteFooter text="Activity 8.3: 60 one-second ticks complete one full turn of the second hand." />
    </LabCanvas>
  );
}

/* S22 — Tiny Time Intervals */
export function Sim22TinyIntervals({ preset = 'sports' }) {
  return (
    <LabCanvas showBench={false}>
      {preset === 'sports' && (
        <g>
          <rect x="92" y="76" width="456" height="196" rx="18" fill="#0f172a" stroke="#0f766e" strokeWidth="3" />
          <text x="320" y="132" textAnchor="middle" fill="#94a3b8" fontSize="13" fontWeight="700">100 m Sprint Finish (Millisecond Precision)</text>
          <text x="320" y="196" textAnchor="middle" fill="#5eead4" fontSize="42" fontWeight="700" fontFamily="ui-monospace, monospace">09.842 s</text>
          <text x="320" y="236" textAnchor="middle" fill="#cbd5e1" fontSize="11.5">1 millisecond (ms) = 1/1000 of a second</text>
        </g>
      )}
      {preset === 'heartbeat' && (
        <g>
          <rect x="64" y="76" width="512" height="196" rx="18" fill="#0f172a" stroke="#e11d48" strokeWidth="2.5" />
          <path d="M 88 182 L 178 182 L 194 122 L 210 236 L 228 182 L 320 182 L 336 122 L 352 236 L 370 182 L 460 182 L 476 122 L 492 236 L 510 182 L 552 182" fill="none" stroke="#fb7185" strokeWidth="3.5" className="c7s8-flow" />
          <text x="320" y="112" textAnchor="middle" fill="#fecdd3" fontSize="12.5" fontWeight="700">Illustrative Heartbeat Trace (Fractions of a Second)</text>
        </g>
      )}
      {preset === 'digital' && (
        <g>
          <rect x="64" y="76" width="512" height="196" rx="18" fill="#0f172a" stroke="#38bdf8" strokeWidth="2.5" />
          <path d="M 88 214 L 138 214 L 138 134 L 198 134 L 198 214 L 258 214 L 258 134 L 318 134 L 318 214 L 378 214 L 378 134 L 438 134 L 438 214 L 498 214 L 498 134 L 552 134" fill="none" stroke="#38bdf8" strokeWidth="3.5" className="c7s8-flow" />
          <text x="320" y="112" textAnchor="middle" fill="#bae6fd" fontSize="12.5" fontWeight="700">High-Speed Digital Signal (Microsecond Pulses)</text>
        </g>
      )}
      <StatusPill x={320} y={40} text="Modern Tools Measure Tiny Fractions of a Second" tone="teal" width={312} />
      <NoteFooter text="Illustrative examples only—no medical interpretation." />
    </LabCanvas>
  );
}

/* S23 — Same Distance Race (100 m) */
export function Sim23SameDistance({ preset = 'finish' }) {
  const xA = preset === 'start' ? 104 : preset === 'mid' ? 320 : 520;
  const xB = preset === 'start' ? 104 : preset === 'mid' ? 268 : 428;
  return (
    <LabCanvas showBench={false}>
      <rect x="44" y="88" width="552" height="154" rx="14" fill="#f8fafc" stroke="#cbd5e1" />
      <line x1="104" y1="88" x2="104" y2="242" stroke="#475569" strokeWidth="3" />
      <line x1="520" y1="88" x2="520" y2="242" stroke="#0f172a" strokeWidth="3.5" strokeDasharray="8 6" />
      <text x="104" y="76" textAnchor="middle" fill="#475569" fontSize="10.5" fontWeight="700">0 m</text>
      <text x="520" y="76" textAnchor="middle" fill="#0f172a" fontSize="10.5" fontWeight="700">100 m</text>
      <VehicleGlyph x={xA} y={138} color="#0f766e" kind="runner" />
      <VehicleGlyph x={xB} y={208} color="#ea580c" kind="runner" />
      <DigitalBox x={196} y={282} w={218} label="RUNNER A (FASTER)" value={preset === 'finish' ? '12.5 s (8 m/s)' : '100 m track'} accent="#0f766e" />
      <DigitalBox x={444} y={282} w={218} label="RUNNER B (SLOWER)" value={preset === 'finish' ? '16.0 s (6.25 m/s)' : '100 m track'} accent="#ea580c" />
      <StatusPill x={320} y={38} text="Same Distance: Less Time = Faster Average Speed" tone="teal" width={312} />
      <NoteFooter text="Comparing finish times compares average speed over the full distance." />
    </LabCanvas>
  );
}

/* S24 — Same Time Motion Race (10 s) */
export function Sim24SameTime({ preset = 't10' }) {
  const frac = preset === 't0' ? 0 : preset === 't5' ? 0.5 : 1;
  return (
    <LabCanvas showBench={false}>
      <rect x="44" y="88" width="552" height="154" rx="14" fill="#f8fafc" stroke="#cbd5e1" />
      {[0, 20, 40, 60, 80, 100].map((m) => (
        <g key={m}>
          <line x1={104 + m * 4.2} y1="88" x2={104 + m * 4.2} y2="242" stroke="#e2e8f0" strokeWidth="1.5" />
          <text x={104 + m * 4.2} y="76" textAnchor="middle" fill="#64748b" fontSize="10" fontWeight="700">{m} m</text>
        </g>
      ))}
      <VehicleGlyph x={104 + 90 * frac * 4.2} y={140} color="#0284c7" kind="bike" />
      <VehicleGlyph x={104 + 50 * frac * 4.2} y={210} color="#7c3aed" kind="runner" />
      <DigitalBox x={196} y={282} w={218} label="BICYCLE (IN 10 s)" value={`${Math.round(90 * frac)} m`} accent="#0284c7" />
      <DigitalBox x={444} y={282} w={218} label="RUNNER (IN 10 s)" value={`${Math.round(50 * frac)} m`} accent="#7c3aed" />
      <StatusPill x={320} y={38} text="Same Time: Greater Distance = Faster Speed" tone="sky" width={296} />
      <NoteFooter text="Constant-speed examples comparing distance covered in the same interval." />
    </LabCanvas>
  );
}

/* S25 — Speed Measurement Lab */
export function Sim25SpeedLab({ preset = 'cycle' }) {
  const cfg = {
    walk: { name: 'Walker', d: '100 m', t: '50 s', s: '2 m/s', kind: 'runner', color: '#7c3aed' },
    cycle: { name: 'Bicycle', d: '300 m', t: '50 s', s: '6 m/s', kind: 'bike', color: '#0284c7' },
    car: { name: 'Car', d: '600 m', t: '30 s', s: '20 m/s', kind: 'car', color: '#0f766e' },
  }[preset] || { name: 'Bicycle', d: '300 m', t: '50 s', s: '6 m/s', kind: 'bike', color: '#0284c7' };

  return (
    <LabCanvas>
      <rect x="64" y="138" width="512" height="58" rx="10" fill="#e2e8f0" stroke="#94a3b8" />
      <line x1="84" y1="167" x2="556" y2="167" stroke="#ffffff" strokeWidth="3" strokeDasharray="10 10" className="c7s8-flow" />
      <VehicleGlyph x={320} y={162} color={cfg.color} kind={cfg.kind} />
      <DigitalBox x={144} y={258} w={146} label="DISTANCE" value={cfg.d} accent="#475569" />
      <DigitalBox x={320} y={258} w={146} label="TIME" value={cfg.t} accent="#475569" />
      <DigitalBox x={496} y={258} w={146} label="SPEED = d / t" value={cfg.s} accent={cfg.color} />
      <StatusPill x={320} y={44} text={`${cfg.name}: ${cfg.d} ÷ ${cfg.t} = ${cfg.s}`} tone="teal" width={262} />
      <NoteFooter text="Always use consistent units and a positive elapsed time." />
    </LabCanvas>
  );
}

/* S26 — Speed Unit Converter */
export function Sim26UnitConverter({ preset = 'ms10' }) {
  const pair = {
    ms1: { ms: '1 m/s', kmh: '3.6 km/h', eq: '1 × 3.6 = 3.6 km/h' },
    ms10: { ms: '10 m/s', kmh: '36 km/h', eq: '10 × 3.6 = 36 km/h' },
    ms20: { ms: '20 m/s', kmh: '72 km/h', eq: '20 × 3.6 = 72 km/h' },
    kmh54: { ms: '15 m/s', kmh: '54 km/h', eq: '54 ÷ 3.6 = 15 m/s' },
  }[preset] || { ms: '10 m/s', kmh: '36 km/h', eq: '10 × 3.6 = 36 km/h' };

  return (
    <LabCanvas showBench={false}>
      <rect x="64" y="46" width="512" height="248" rx="18" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.8" />
      <DigitalBox x={196} y={154} w={184} label="SI UNIT (m/s)" value={pair.ms} accent="#0f766e" />
      <text x="320" y="160" textAnchor="middle" fill="#0f766e" fontSize="22" fontWeight="700">⇄</text>
      <DigitalBox x={444} y={154} w={184} label="HIGHWAY UNIT (km/h)" value={pair.kmh} accent="#0284c7" />
      <StatusPill x={320} y={84} text="Exact Conversion: 1 m/s = 3.6 km/h" tone="teal" width={262} />
      <StatusPill x={320} y={242} text={pair.eq} tone="sky" width={224} />
      <NoteFooter text="Multiply m/s by 3.6 to get km/h; divide km/h by 3.6 to get m/s." />
    </LabCanvas>
  );
}

/* S27 — Bicycle Ride to School (Example 8.1) */
export function Sim27BicycleSchool({ preset = 'end' }) {
  const frac = preset === 'start' ? 0 : preset === 'half' ? 0.5 : 1;
  return (
    <LabCanvas showBench={false}>
      <rect x="44" y="112" width="552" height="58" rx="10" fill="#e2e8f0" stroke="#94a3b8" />
      <text x="96" y="96" textAnchor="middle" fill="#334155" fontSize="11.5" fontWeight="700">Home (0 km)</text>
      <text x="544" y="96" textAnchor="middle" fill="#0f766e" fontSize="11.5" fontWeight="700">School (3.6 km)</text>
      <ScenePhoto src={SCENE_PHOTOS.bicycle} x={96 + 448 * frac - 42} y={78} w={84} h={62} />
      <DigitalBox x={156} y={232} w={164} label="DISTANCE" value={`${(3.6 * frac).toFixed(1)} km (${Math.round(3600 * frac)} m)`} accent="#475569" />
      <DigitalBox x={338} y={232} w={146} label="TIME" value={`${(15 * frac).toFixed(1)} min`} accent="#475569" />
      <DigitalBox x={504} y={232} w={140} label="AVG SPEED" value={frac === 1 ? '4 m/s' : '—'} accent="#0284c7" />
      <StatusPill x={320} y={40} text={frac === 1 ? 'Example 8.1: 3600 m ÷ 900 s = 4 m/s (14.4 km/h)' : 'Ride in progress — average speed is found at the end'} tone="sky" width={332} />
      <NoteFooter text="Convert 3.6 km = 3600 m and 15 min = 900 s to find average speed in m/s." />
    </LabCanvas>
  );
}
