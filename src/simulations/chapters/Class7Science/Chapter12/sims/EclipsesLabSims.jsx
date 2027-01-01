// Class 7 Science Chapter 12 — Solar & Lunar Eclipses and Globe Seasons Lab (S35–S43)
import {
  LabCanvas,
  OpticalDefs,
  StarField,
  EarthGlobe,
  MoonDisc,
  LightRay,
  SimpleSun,
  StatusPill,
  NoteFooter,
} from './SpacePrimitives';
import ScenePhoto from '../../shared/ScenePhoto';
import { SCENE_PHOTOS } from '../../shared/scenePhotos';

/* S35 — Solar Eclipse Alignment (Sun–Moon–Earth) */
export function Sim35SolarEclipseAlign({ preset = 'aligned', values = {} }) {
  const moonY = values.moonY ?? (preset === 'tilted' ? -38 : 0);
  const aligned = Math.abs(moonY) <= 10;

  return (
    <LabCanvas showBench={false}>
      <OpticalDefs />
      <rect x="20" y="20" width="600" height="312" rx="16" fill="#091326" />
      <StarField count={20} seed={35} />

      <SimpleSun x={92} y={184} r={42} />
      {/* Shadow cone from Moon toward Earth */}
      {aligned && (
        <polygon points={`290,${184 + moonY - 14} 468,180 468,188 290,${184 + moonY + 14}`} fill="#020617" opacity="0.82" stroke="#94a3b8" strokeWidth="0.8" />
      )}
      <LightRay x1={138} y1={154} x2={464} y2={154} color="#fef08a" width={1.8} dashed opacity={0.65} />
      <LightRay x1={138} y1={214} x2={464} y2={214} color="#fef08a" width={1.8} dashed opacity={0.65} />

      <MoonDisc cx={290} cy={184 + moonY} r={16} shade="left" />
      <text x={290} y={184 + moonY - 24} textAnchor="middle" fill="#e2e8f0" fontSize="10" fontWeight="700">Moon (New)</text>

      <EarthGlobe cx={496} cy={184} r={44} tilt={0} litSide="left" showAxis={false} clipId="c12-s35" />
      {aligned && <circle cx={454} cy={184} r="7" fill="#020617" stroke="#fde047" strokeWidth="1.5" />}

      <StatusPill
        x={320}
        y={42}
        text={aligned ? 'Sun → Moon → Earth Aligned! Moon Shadow Hits Earth' : 'Tilted Orbit: Moon’s Shadow Misses Earth (Most Months)'}
        tone={aligned ? 'amber' : 'sky'}
        width={376}
      />
      <NoteFooter text="Because the Moon’s orbit is slightly tilted (~5°), solar eclipses do not happen every new Moon." y={346} />
    </LabCanvas>
  );
}

/* S36 — Total vs Partial Solar Eclipse */
export function Sim36TotalPartialSolar({ preset = 'total' }) {
  const moonOffset = preset === 'total' ? 0 : preset === 'partial' ? 32 : 84;
  return (
    <LabCanvas showBench={false}>
      <OpticalDefs />
      <rect x="20" y="20" width="600" height="312" rx="16" fill="#091326" />
      <StarField count={20} seed={36} />

      {/* Virtual sky disc view */}
      <g transform="translate(320, 184)">
        <circle cx="0" cy="0" r="88" fill="#fef08a" opacity={preset === 'total' ? 0.35 : 0.18} filter="url(#c11-blur-med)" />
        <circle cx="0" cy="0" r="70" fill="#fde047" stroke="#f59e0b" strokeWidth="2.5" />
        <circle cx={moonOffset} cy={preset === 'partial' ? -16 : 0} r={preset === 'total' ? 68 : 66} fill="#091326" />
      </g>

      <StatusPill
        x={320}
        y={42}
        text={preset === 'total' ? 'Inside Umbra: TOTAL Solar Eclipse (Corona Glows!)' : preset === 'partial' ? 'Inside Penumbra: PARTIAL Solar Eclipse' : 'Outside Shadow: Normal Full Sun'}
        tone={preset === 'total' ? 'rose' : 'amber'}
        width={356}
      />
      <NoteFooter text="Only observers inside the narrow dark umbra see totality; a wider region sees a partial bite." y={346} />
    </LabCanvas>
  );
}

/* S37 — Moving Eclipse Shadow */
export function Sim37MovingEclipse({ preset = 'p2', values = {} }) {
  const phase = values.phase ?? (preset === 'p1' ? 12 : preset === 'p2' ? 36 : preset === 'p3' ? 50 : 88);
  const mx = 216 + (phase / 100) * 208;
  const dist = Math.abs(phase - 50);
  const skyDark = Math.max(0.08, 1 - dist / 42);

  return (
    <LabCanvas showBench={false}>
      <OpticalDefs />
      <rect x="20" y="20" width="600" height="312" rx="16" fill="#091326" />
      <rect x="20" y="20" width="600" height="312" rx="16" fill="#020617" opacity={skyDark * 0.45} />

      <circle cx="320" cy="182" r="76" fill="#fde047" stroke="#f59e0b" strokeWidth="2.5" />
      <circle cx={mx} cy="182" r="72" fill="#091326" />

      <StatusPill
        x={320}
        y={42}
        text={`Progress ${phase}% — ${dist < 8 ? 'Brief Totality!' : phase < 50 ? 'Moon Covering Sun' : 'Sunlight Returning'}`}
        tone={dist < 8 ? 'rose' : 'amber'}
        width={326}
      />
      <NoteFooter text="The Moon’s shadow sweeps smoothly across Earth before full daylight returns. (Illustrative sequence)" y={346} />
    </LabCanvas>
  );
}

/* S38 — Safe Solar Eclipse Viewing */
export function Sim38SafeEclipseViewing({ preset = 'certified' }) {
  const info = {
    certified: {
      title: 'SAFE: Certified Solar Eclipse Glasses',
      desc: 'Blocks harmful ultraviolet & intense infrared sunlight safely.',
      tone: 'emerald',
      ok: true,
    },
    projection: {
      title: 'SAFE: Pinhole or Supervised Projection',
      desc: 'Look at the bright projected image on paper/wall — NEVER at the Sun!',
      tone: 'emerald',
      ok: true,
    },
    unsafe: {
      title: 'UNSAFE: Bare Eyes, Sunglasses or Telescopes!',
      desc: 'Ordinary sunglasses do NOT protect eyes — direct gazing causes permanent eye damage.',
      tone: 'rose',
      ok: false,
    },
  }[preset] || { title: 'SAFE', desc: '', tone: 'emerald', ok: true };

  return (
    <LabCanvas showBench={false}>
      <OpticalDefs />
      <rect x="20" y="20" width="600" height="312" rx="16" fill={info.ok ? '#ecfdf5' : '#fff1f2'} stroke={info.ok ? '#10b981' : '#f43f5e'} strokeWidth="2.5" />

      <g transform="translate(320, 174)">
        <clipPath id="c12-s38-clip"><circle cx="0" cy="-16" r="68" /></clipPath>
        <g clipPath="url(#c12-s38-clip)">
          <ScenePhoto src={SCENE_PHOTOS.solarEclipse} x={-72} y={-88} w={144} h={144} />
        </g>
        <circle cx="0" cy="-16" r="68" fill="none" stroke={info.ok ? '#059669' : '#e11d48'} strokeWidth="4" />
        <text x="0" y="84" textAnchor="middle" fill={info.ok ? '#065f46' : '#9f1239'} fontSize="13.5" fontWeight="900">
          {info.ok ? '✓ APPROVED SAFE METHOD' : '✗ DANGEROUS — NEVER DO THIS'}
        </text>
        <text x="0" y="108" textAnchor="middle" fill="#334155" fontSize="11.5" fontWeight="700">
          {info.desc}
        </text>
      </g>

      <StatusPill x={320} y={42} text={info.title} tone={info.tone} width={356} />
      <NoteFooter text="Never look directly at the Sun during an eclipse — use certified filters or indirect projection only." y={346} />
    </LabCanvas>
  );
}

/* S39 — Virtual Mirror Projection */
export function Sim39VirtualMirrorProj({ preset = 'wall', values = {} }) {
  const tilt = values.tilt ?? (preset === 'tilt' ? 10 : 0);
  const spotY = 148 + tilt * 3.2;

  return (
    <LabCanvas showBench={false}>
      <OpticalDefs />
      <rect x="20" y="20" width="600" height="312" rx="16" fill="#0f172a" />
      <SimpleSun x={108} y={84} r={28} />
      {/* Wall screen on right */}
      <rect x="498" y="64" width="66" height="224" rx="6" fill="#f8fafc" stroke="#94a3b8" strokeWidth="2" />
      <text x="531" y="54" textAnchor="middle" fill="#cbd5e1" fontSize="10" fontWeight="700">Shaded Wall</text>

      {/* Incoming ray to tiny mirror on ball stand */}
      <LightRay x1={134} y1={104} x2={290} y2={236} color="#fef08a" width={2.8} animated midArrow />
      <circle cx="290" cy="248" r="14" fill="#cbd5e1" stroke="#475569" />
      <g transform={`translate(290, 236) rotate(${tilt - 18})`}>
        <rect x="-26" y="-4" width="52" height="8" rx="2" fill="url(#c11-mirror-glass)" stroke="#38bdf8" strokeWidth="2" />
      </g>
      <text x="290" y="282" textAnchor="middle" fill="#cbd5e1" fontSize="10" fontWeight="700">Tiny Mirror on Stand</text>

      {/* Reflected ray to wall */}
      <LightRay x1={290} y1={236} x2={498} y2={spotY} color="#fef08a" width={2.8} animated midArrow />
      {/* Safe projected solar crescent / disc */}
      <circle cx="531" cy={spotY} r="18" fill="#fde047" stroke="#f59e0b" strokeWidth="2" />
      <circle cx="539" cy={spotY - 2} r="14" fill="#f8fafc" opacity="0.65" />

      <StatusPill x={320} y={42} text={`Mirror Tilt ${tilt}° → Safe Solar Image Projected on Shaded Wall`} tone="emerald" width={366} />
      <NoteFooter text="Virtual teacher-led demo: a small mirror projects the Sun safely onto a shaded wall without direct eye contact." y={346} />
    </LabCanvas>
  );
}

/* S40 — Lunar Eclipse Alignment (Sun–Earth–Moon) */
export function Sim40LunarEclipseAlign({ preset = 'aligned', values = {} }) {
  const moonY = values.moonY ?? (preset === 'above' ? -42 : 0);
  const inShadow = Math.abs(moonY) <= 18;

  return (
    <LabCanvas showBench={false}>
      <OpticalDefs />
      <rect x="20" y="20" width="600" height="312" rx="16" fill="#091326" />
      <StarField count={22} seed={40} />

      <SimpleSun x={88} y={184} r={38} />
      {/* Earth's wide dark shadow cone extending right */}
      <polygon points="300,144 548,162 548,206 300,224" fill="#020617" opacity="0.86" stroke="#475569" strokeWidth="1" />
      <EarthGlobe cx={292} cy={184} r={44} tilt={0} litSide="left" showAxis={false} clipId="c12-s40" />

      <MoonDisc cx={468} cy={184 + moonY} r={18} tint={inShadow ? '#b45309' : '#f8fafc'} />
      <text x="468" y={184 + moonY + 34} textAnchor="middle" fill="#fde047" fontSize="10" fontWeight="700">
        {inShadow ? 'In Earth’s Shadow!' : 'Full Moon (Lit)'}
      </text>

      <StatusPill
        x={320}
        y={42}
        text={inShadow ? 'Sun → Earth → Moon Aligned: Lunar Eclipse!' : 'Moon Above Earth’s Shadow: Normal Full Moon'}
        tone={inShadow ? 'rose' : 'sky'}
        width={344}
      />
      <NoteFooter text="During a lunar eclipse, Earth sits right between the Sun and the full Moon, casting its wide shadow." y={346} />
    </LabCanvas>
  );
}

/* S41 — Total vs Partial Lunar Eclipse */
export function Sim41TotalPartialLunar({ preset = 'partial', values = {} }) {
  const progress = values.progress ?? (preset === 'full' ? 0 : preset === 'total' ? 100 : 50);
  const k = progress / 100;
  const moonFill = k > 0.78 ? '#9a3412' : '#e2e8f0';

  return (
    <LabCanvas showBench={false}>
      <OpticalDefs />
      <rect x="20" y="20" width="600" height="312" rx="16" fill="#091326" />
      <StarField count={26} seed={41} />

      <g transform="translate(320, 184)">
        <circle cx="0" cy="0" r="82" fill={moonFill} stroke="#cbd5e1" strokeWidth="2" />
        {/* Partial dark shadow sliding across */}
        {k > 0.05 && k <= 0.78 && (
          <circle cx={140 - k * 150} cy="0" r="80" fill="#1c1917" opacity="0.82" />
        )}
        {k > 0.78 && (
          <circle cx="0" cy="0" r="82" fill="#dc2626" opacity="0.28" />
        )}
      </g>

      <StatusPill
        x={320}
        y={42}
        text={k < 0.15 ? 'Full Moon (Bright White)' : k > 0.78 ? 'Totality: Soft Reddish “Copper” Glow (Illustrative)' : `Partial Darkening (${progress}%)`}
        tone={k > 0.78 ? 'rose' : 'amber'}
        width={356}
      />
      <NoteFooter text="During totality, Earth’s atmosphere bends a little reddish sunlight onto the Moon — safe to view directly!" y={346} />
    </LabCanvas>
  );
}

/* S42 — Solar vs Lunar Eclipse Comparison */
export function Sim42SolarVsLunar({ preset = 'compare' }) {
  const showS = preset === 'compare' || preset === 'solar';
  const showL = preset === 'compare' || preset === 'lunar';

  return (
    <LabCanvas showBench={false}>
      <OpticalDefs />
      <rect x="20" y="20" width="600" height="312" rx="16" fill="#091326" />

      {showS && (
        <g transform={`translate(${preset === 'compare' ? 182 : 320}, 182)`}>
          <rect x="-126" y="-104" width="252" height="212" rx="14" fill="#1e293b" stroke="#f59e0b" strokeWidth="2.5" />
          <text x="0" y="-80" textAnchor="middle" fill="#fde047" fontSize="13" fontWeight="900">SOLAR ECLIPSE</text>
          <SimpleSun x={-64} y={-24} r={20} />
          <MoonDisc cx={0} cy={-24} r={9} />
          <EarthGlobe cx={62} cy={-24} r={22} tilt={0} litSide="left" showAxis={false} clipId="c12-s42-s" />
          <text x="0" y="28" textAnchor="middle" fill="#f8fafc" fontSize="10.5" fontWeight="700">Order: Sun – Moon – Earth</text>
          <text x="0" y="48" textAnchor="middle" fill="#cbd5e1" fontSize="10" fontWeight="600">Phase: New Moon • Narrow shadow</text>
          <text x="0" y="68" textAnchor="middle" fill="#fda4af" fontSize="10" fontWeight="800">NEVER view directly!</text>
        </g>
      )}

      {showL && (
        <g transform={`translate(${preset === 'compare' ? 458 : 320}, 182)`}>
          <rect x="-126" y="-104" width="252" height="212" rx="14" fill="#1e293b" stroke="#38bdf8" strokeWidth="2.5" />
          <text x="0" y="-80" textAnchor="middle" fill="#7dd3fc" fontSize="13" fontWeight="900">LUNAR ECLIPSE</text>
          <SimpleSun x={-66} y={-24} r={20} />
          <EarthGlobe cx={0} cy={-24} r={22} tilt={0} litSide="left" showAxis={false} clipId="c12-s42-l" />
          <MoonDisc cx={66} cy={-24} r={10} tint="#b45309" />
          <text x="0" y="28" textAnchor="middle" fill="#f8fafc" fontSize="10.5" fontWeight="700">Order: Sun – Earth – Moon</text>
          <text x="0" y="48" textAnchor="middle" fill="#cbd5e1" fontSize="10" fontWeight="600">Phase: Full Moon • Night side sees it</text>
          <text x="0" y="68" textAnchor="middle" fill="#86efac" fontSize="10" fontWeight="800">Safe to watch with bare eyes!</text>
        </g>
      )}

      <StatusPill x={320} y={40} text="Comparing Solar and Lunar Eclipses" tone="teal" width={286} />
      <NoteFooter text="Solar eclipses are brief and narrow; lunar eclipses last longer and are visible across the night side of Earth." y={346} />
    </LabCanvas>
  );
}

/* S43 — Virtual Globe Seasons Laboratory */
export function Sim43GlobeSeasonsLab({ preset = 'jun' }) {
  const pos = {
    mar: { x: 320, y: 98, lit: 'full', label: 'March Equinox: Equal day & night globally' },
    jun: { x: 132, y: 186, lit: 'right', label: 'June Solstice: N. Hemisphere tilts TOWARD Sun (Summer)' },
    sep: { x: 320, y: 274, lit: 'full', label: 'September Equinox: Equal day & night globally' },
    dec: { x: 508, y: 186, lit: 'left', label: 'December Solstice: N. Hemisphere tilts AWAY (Winter)' },
  }[preset] || { x: 132, y: 186, lit: 'right', label: 'June' };

  return (
    <LabCanvas showBench={false}>
      <OpticalDefs />
      <rect x="20" y="20" width="600" height="312" rx="16" fill="#091326" />
      <StarField count={26} seed={43} />

      <ellipse cx="320" cy="186" rx="188" ry="88" fill="none" stroke="#38bdf8" strokeWidth="2.5" strokeDasharray="8 6" />
      <SimpleSun x={320} y={186} r={34} />
      <text x="320" y="190" textAnchor="middle" fill="#0f172a" fontSize="9.5" fontWeight="900">LAMP</text>

      {/* Ghost orbital slots */}
      {['mar', 'jun', 'sep', 'dec'].map((k) => {
        const coords = { mar: [320, 98], jun: [132, 186], sep: [320, 274], dec: [508, 186] }[k];
        return (
          <circle key={k} cx={coords[0]} cy={coords[1]} r="10" fill={k === preset ? '#facc15' : '#334155'} opacity="0.6" />
        );
      })}

      {/* Tilted globe maintaining fixed orientation */}
      <EarthGlobe cx={pos.x} cy={pos.y} r={36} tilt={23.4} litSide={pos.lit} showAxis showLabels clipId="c12-s43" />

      <StatusPill x={320} y={40} text={pos.label} tone="amber" width={400} />
      <NoteFooter text="Virtual lamp & globe lab: keep the tilted axis parallel as you walk around all four orbital positions!" y={346} />
    </LabCanvas>
  );
}
