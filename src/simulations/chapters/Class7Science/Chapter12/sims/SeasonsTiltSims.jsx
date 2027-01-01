// Class 7 Science Chapter 12 — Axial Tilt & Seasons (S21–S28)
import {
  LabCanvas,
  OpticalDefs,
  StarField,
  EarthGlobe,
  LightRay,
  SimpleSun,
  MONTHS_SHORT,
  StatusPill,
  NoteFooter,
} from './SpacePrimitives';

/* S21 — Earth Axial Tilt (Fixed Orientation Around Orbit) */
export function Sim21AxialTilt({ preset = 'all' }) {
  return (
    <LabCanvas showBench={false}>
      <OpticalDefs />
      <rect x="20" y="20" width="600" height="312" rx="16" fill="#091326" />
      <StarField count={22} seed={21} />
      <ellipse cx="320" cy="186" rx="188" ry="86" fill="none" stroke="#475569" strokeWidth="2" strokeDasharray="6 6" />
      <SimpleSun x={320} y={186} r={30} />

      {(preset === 'all' || preset === 'jun') && (
        <g>
          <EarthGlobe cx={132} cy={186} r={28} tilt={23.4} litSide="right" showAxis clipId="c12-s21-jun" />
          <text x={132} y={248} textAnchor="middle" fill="#fde047" fontSize="10.5" fontWeight="800">June (N tilted toward Sun)</text>
        </g>
      )}
      {(preset === 'all' || preset === 'dec') && (
        <g>
          <EarthGlobe cx={508} cy={186} r={28} tilt={23.4} litSide="left" showAxis clipId="c12-s21-dec" />
          <text x={508} y={248} textAnchor="middle" fill="#7dd3fc" fontSize="10.5" fontWeight="800">December (N tilted away)</text>
        </g>
      )}
      {preset === 'all' && (
        <>
          <EarthGlobe cx={320} cy={100} r={22} tilt={23.4} litSide="none" showAxis clipId="c12-s21-mar" />
          <EarthGlobe cx={320} cy={272} r={22} tilt={23.4} litSide="none" showAxis clipId="c12-s21-sep" />
          <text x={320} y={66} textAnchor="middle" fill="#cbd5e1" fontSize="9.5" fontWeight="700">March</text>
          <text x={320} y={316} textAnchor="middle" fill="#cbd5e1" fontSize="9.5" fontWeight="700">September</text>
        </>
      )}

      <StatusPill x={320} y={40} text="Earth’s 23.4° Axis Points the SAME Way All Year!" tone="amber" width={344} />
      <NoteFooter text="Notice all four axis arrows stay parallel — tilting toward the Sun in June and away in December." y={346} />
    </LabCanvas>
  );
}

/* S22 — Sunlight Spread Experiment */
export function Sim22SunlightSpread({ preset = 'direct', values = {} }) {
  const angle = values.angle ?? (preset === 'slanted' ? 45 : preset === 'grazing' ? 25 : 90);
  const rad = (angle * Math.PI) / 180;
  const beamW = 68;
  const spread = beamW / Math.max(0.32, Math.sin(rad));

  return (
    <LabCanvas showBench={false}>
      <OpticalDefs />
      <rect x="20" y="20" width="600" height="312" rx="16" fill="#0f172a" />

      {/* Parallel sunlight beam coming from top */}
      <polygon
        points={`${320 - beamW / 2},72 ${320 + beamW / 2},72 ${320 + spread / 2},246 ${320 - spread / 2},246`}
        fill="#fef08a"
        opacity="0.34"
      />
      {[-28, 0, 28].map((dx) => (
        <LightRay key={dx} x1={320 + dx} y1={76} x2={320 + (dx / (beamW / 2)) * (spread / 2)} y2={242} color="#fde047" width={2.2} animated />
      ))}

      {/* Flat ground patch */}
      <rect x="84" y="246" width="472" height="18" rx="5" fill="#16a34a" stroke="#dcfce7" strokeWidth="1.5" />
      {/* Highlighted lit patch */}
      <rect x={320 - spread / 2} y="244" width={spread} height="22" rx="6" fill={angle > 65 ? '#f97316' : angle > 38 ? '#eab308' : '#38bdf8'} stroke="#ffffff" strokeWidth="2" />
      <text x="320" y="286" textAnchor="middle" fill="#f8fafc" fontSize="11.5" fontWeight="800">
        Lit Patch Width: {Math.round(spread)} px  ({(spread / beamW).toFixed(1)}× beam width)
      </text>

      <StatusPill
        x={320}
        y={42}
        text={`Angle ${angle}° → ${angle > 65 ? 'Concentrated & HOT (Summer-like)' : angle > 38 ? 'Moderately Spread (Warm)' : 'Spread Wide & COOL (Winter-like)'}`}
        tone={angle > 65 ? 'orange' : angle > 38 ? 'amber' : 'sky'}
        width={356}
      />
      <NoteFooter text="The exact same sunlight beam heats a smaller patch intensely when overhead, and spreads cooler when slanted." y={346} />
    </LabCanvas>
  );
}

/* S23 — June and December Seasons */
export function Sim23JuneDecSeasons({ preset = 'june' }) {
  const renderEarth = (cx, isJune, clipId) => (
    <g>
      <EarthGlobe cx={cx} cy={184} r={62} tilt={isJune ? 23.4 : -23.4} litSide="left" showAxis showLabels clipId={clipId} />
      <text x={cx} y={96} textAnchor="middle" fill="#fde047" fontSize="11.5" fontWeight="800">
        {isJune ? 'JUNE SOLSTICE' : 'DECEMBER SOLSTICE'}
      </text>
      <text x={cx} y={278} textAnchor="middle" fill={isJune ? '#fb923c' : '#7dd3fc'} fontSize="10.5" fontWeight="700">
        N. Hemisphere: {isJune ? 'SUMMER (Long Days)' : 'WINTER (Short Days)'}
      </text>
      <text x={cx} y={294} textAnchor="middle" fill={isJune ? '#7dd3fc' : '#fb923c'} fontSize="10.5" fontWeight="700">
        S. Hemisphere: {isJune ? 'WINTER (Short Days)' : 'SUMMER (Long Days)'}
      </text>
    </g>
  );

  return (
    <LabCanvas showBench={false}>
      <OpticalDefs />
      <rect x="20" y="20" width="600" height="312" rx="16" fill="#091326" />
      <StarField count={20} seed={23} />

      {preset === 'compare' ? (
        <>
          {renderEarth(182, true, 'c12-s23-j')}
          {renderEarth(458, false, 'c12-s23-d')}
        </>
      ) : (
        <>
          <SimpleSun x={84} y={184} r={34} />
          <LightRay x1={124} y1={148} x2={252} y2={148} color="#fef08a" width={2.2} animated />
          <LightRay x1={124} y1={184} x2={252} y2={184} color="#fef08a" width={2.2} animated />
          <LightRay x1={124} y1={220} x2={252} y2={220} color="#fef08a" width={2.2} animated />
          {renderEarth(360, preset === 'june', 'c12-s23-one')}
        </>
      )}

      <StatusPill x={320} y={40} text="Axial Tilt Directs Stronger Sunlight to One Hemisphere at a Time" tone="amber" width={388} />
      <NoteFooter text="In June the Northern Hemisphere tilts toward the Sun; in December the Southern Hemisphere does." y={346} />
    </LabCanvas>
  );
}

/* S24 — Day Length Explorer */
export function Sim24DayLength({ preset = 'india', values = {} }) {
  const month = values.month ?? 6;
  const latDeg = preset === 'equator' ? 0 : preset === 'arctic' ? 90 : 23;
  // Illustrative solar daylight duration formula (hours)
  const decl = 23.4 * Math.sin(((month - 3) / 12) * Math.PI * 2);
  let dayHours = 12;
  if (latDeg === 90) {
    dayHours = decl >= 0 ? 24 : 0;
  } else {
    const phi = (latDeg * Math.PI) / 180;
    const d = (decl * Math.PI) / 180;
    const cosH = Math.max(-1, Math.min(1, -Math.tan(phi) * Math.tan(d)));
    dayHours = (2 * Math.acos(cosH) * 180) / (Math.PI * 15);
  }
  const nightHours = 24 - dayHours;

  return (
    <LabCanvas showBench={false}>
      <OpticalDefs />
      <rect x="20" y="20" width="600" height="312" rx="16" fill="#0f172a" />

      <text x="320" y="114" textAnchor="middle" fill="#e2e8f0" fontSize="14" fontWeight="800">
        {preset === 'equator' ? 'Equator (0°)' : preset === 'arctic' ? 'North Pole (90°N)' : 'India / Tropic of Cancer (~23°N)'} — {MONTHS_SHORT[month - 1]}
      </text>

      {/* 24-hour visual bar */}
      <g transform="translate(80, 152)">
        <rect x="0" y="0" width="480" height="58" rx="12" fill="#1e293b" stroke="#475569" strokeWidth="2" />
        <rect x="0" y="0" width={(dayHours / 24) * 480} height="58" rx="12" fill="#facc15" />
        <text x={Math.max(46, (dayHours / 24) * 240)} y="35" textAnchor="middle" fill="#0f172a" fontSize="13" fontWeight="900">
          {dayHours > 0 ? `Day ${dayHours.toFixed(1)} h` : ''}
        </text>
        <text x={Math.min(434, (dayHours / 24) * 480 + (nightHours / 24) * 240)} y="35" textAnchor="middle" fill="#bae6fd" fontSize="13" fontWeight="900">
          {nightHours > 0 ? `Night ${nightHours.toFixed(1)} h` : ''}
        </text>
      </g>

      <StatusPill x={320} y={42} text={`Approx. Daylight: ${dayHours.toFixed(1)} hrs  |  Night: ${nightHours.toFixed(1)} hrs`} tone="amber" width={334} />
      <NoteFooter text="Illustrative model: Equator stays near 12 h; mid-latitudes swing moderately; poles swing 0 h to 24 h." y={346} />
    </LabCanvas>
  );
}

/* S25 — Opposite Seasons (India vs Australia) */
export function Sim25OppositeSeasons({ preset = 'dec' }) {
  const isJune = preset === 'june';
  return (
    <LabCanvas showBench={false}>
      <OpticalDefs />
      <rect x="20" y="20" width="600" height="312" rx="16" fill="#0f172a" />

      {/* India card */}
      <rect x="52" y="92" width="246" height="196" rx="16" fill={isJune ? '#fff7ed' : '#e0f2fe'} stroke={isJune ? '#f97316' : '#0284c7'} strokeWidth="3" />
      <text x="175" y="130" textAnchor="middle" fill="#0f172a" fontSize="15" fontWeight="900">India (Northern)</text>
      <text x="175" y="182" textAnchor="middle" fill={isJune ? '#c2410c' : '#0369a1'} fontSize="24" fontWeight="900">
        {isJune ? 'SUMMER' : 'WINTER'}
      </text>
      <text x="175" y="218" textAnchor="middle" fill="#334155" fontSize="11.5" fontWeight="700">
        {isJune ? 'Longer days • Higher Sun' : 'Shorter days • Lower Sun'}
      </text>

      {/* Australia card */}
      <rect x="342" y="92" width="246" height="196" rx="16" fill={!isJune ? '#fff7ed' : '#e0f2fe'} stroke={!isJune ? '#f97316' : '#0284c7'} strokeWidth="3" />
      <text x="465" y="130" textAnchor="middle" fill="#0f172a" fontSize="15" fontWeight="900">Australia (Southern)</text>
      <text x="465" y="182" textAnchor="middle" fill={!isJune ? '#c2410c' : '#0369a1'} fontSize="24" fontWeight="900">
        {!isJune ? 'SUMMER' : 'WINTER'}
      </text>
      <text x="465" y="218" textAnchor="middle" fill="#334155" fontSize="11.5" fontWeight="700">
        {!isJune ? 'Longer days • Higher Sun' : 'Shorter days • Lower Sun'}
      </text>

      <StatusPill x={320} y={42} text={`${isJune ? 'June' : 'December'}: Opposite Hemispheres Have Opposite Seasons!`} tone="teal" width={356} />
      <NoteFooter text="Because Earth’s axis tilts one hemisphere toward the Sun while tilting the other away, seasons are flipped." y={346} />
    </LabCanvas>
  );
}

/* S26 — Solstice and Equinox Explorer */
export function Sim26SolsticeEquinox({ preset = 'jun' }) {
  const info = {
    mar: { title: 'March Equinox (~21 Mar)', detail: 'Day ≈ 12 h, Night ≈ 12 h across most of Earth', tilt: 0, lit: 'full', tone: 'emerald' },
    jun: { title: 'June Solstice (~21 Jun)', detail: 'Longest day in Northern Hemisphere; shortest in South', tilt: 23.4, lit: 'left', tone: 'orange' },
    sep: { title: 'September Equinox (~23 Sep)', detail: 'Day ≈ 12 h, Night ≈ 12 h across most of Earth', tilt: 0, lit: 'full', tone: 'emerald' },
    dec: { title: 'December Solstice (~22 Dec)', detail: 'Shortest day in Northern Hemisphere; longest in South', tilt: -23.4, lit: 'left', tone: 'sky' },
  }[preset] || { title: 'June Solstice', detail: 'Longest day north', tilt: 23.4, lit: 'left', tone: 'orange' };

  return (
    <LabCanvas showBench={false}>
      <OpticalDefs />
      <rect x="20" y="20" width="600" height="312" rx="16" fill="#091326" />
      <StarField count={22} seed={26} />
      <SimpleSun x={100} y={184} r={34} />
      <EarthGlobe cx={340} cy={184} r={66} tilt={info.tilt} litSide={info.lit} showAxis showLabels clipId="c12-s26" />
      <text x="320" y="294" textAnchor="middle" fill="#fde047" fontSize="11.5" fontWeight="800">{info.detail}</text>
      <StatusPill x={320} y={42} text={info.title} tone={info.tone} width={286} />
      <NoteFooter text="Solstices mark longest/shortest days; equinoxes mark roughly equal 12-hour day and night." y={346} />
    </LabCanvas>
  );
}

/* S27 — Polar Day and Night */
export function Sim27PolarDayNight({ preset = 'jun' }) {
  const tilt = preset === 'jun' ? 23.4 : preset === 'dec' ? -23.4 : 0;
  return (
    <LabCanvas showBench={false}>
      <OpticalDefs />
      <rect x="20" y="20" width="600" height="312" rx="16" fill="#091326" />
      <StarField count={24} seed={27} />
      <SimpleSun x={92} y={184} r={34} />
      <LightRay x1={134} y1={136} x2={258} y2={136} color="#fef08a" width={2} animated />
      <LightRay x1={134} y1={232} x2={258} y2={232} color="#fef08a" width={2} animated />
      <EarthGlobe cx={350} cy={184} r={70} tilt={tilt} litSide="left" showAxis showLabels clipId="c12-s27" />

      <text x="488" y="136" textAnchor="middle" fill={preset === 'jun' ? '#fde047' : preset === 'dec' ? '#94a3b8' : '#e2e8f0'} fontSize="11.5" fontWeight="800">
        N. Pole: {preset === 'jun' ? '24 h Sun!' : preset === 'dec' ? '24 h Dark!' : 'Grazing'}
      </text>
      <text x="488" y="236" textAnchor="middle" fill={preset === 'dec' ? '#fde047' : preset === 'jun' ? '#94a3b8' : '#e2e8f0'} fontSize="11.5" fontWeight="800">
        S. Pole: {preset === 'dec' ? '24 h Sun!' : preset === 'jun' ? '24 h Dark!' : 'Grazing'}
      </text>

      <StatusPill x={320} y={42} text="Geographic Poles: ~6 Months Daylight, ~6 Months Darkness" tone="sky" width={366} />
      <NoteFooter text="Because the poles sit near Earth’s tilt axis, one stays tilted toward the Sun for half the year." y={346} />
    </LabCanvas>
  );
}

/* S28 — Equator Through the Year */
export function Sim28EquatorYear({ preset = 'mar' }) {
  const tilt = preset === 'jun' ? 23.4 : preset === 'dec' ? -23.4 : 0;
  return (
    <LabCanvas showBench={false}>
      <OpticalDefs />
      <rect x="20" y="20" width="600" height="312" rx="16" fill="#091326" />
      <EarthGlobe cx={320} cy={184} r={72} tilt={tilt} litSide="left" showAxis showLabels clipId="c12-s28" />
      <text x="320" y="294" textAnchor="middle" fill="#fde047" fontSize="12" fontWeight="800">
        Equator is split right down the middle: ~12 h Day / ~12 h Night ALL YEAR!
      </text>
      <StatusPill x={320} y={42} text={`${preset.toUpperCase()} — Equator Always Gets ~12 Hours of Daylight`} tone="emerald" width={356} />
      <NoteFooter text="No matter which way Earth tilts, half of the Equator circle always lies in sunlight." y={346} />
    </LabCanvas>
  );
}
