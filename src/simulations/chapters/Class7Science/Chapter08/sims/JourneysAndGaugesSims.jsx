// Class 7 Science Chapter 8 — Timetables, Formulas, Gauges & Linear Motion (S28–S34)
import {
  LabCanvas,
  StatusPill,
  NoteFooter,
  DigitalBox,
  VehicleGlyph,
} from './MotionPrimitives';
import ScenePhoto from '../../shared/ScenePhoto';
import { SCENE_PHOTOS } from '../../shared/scenePhotos';

/* S28 — Railway Timetable Explorer (Activity 8.4) */
export function Sim28RailwayTimetable({ preset = 'all' }) {
  const rows = [
    { id: 't1', name: 'Express A', dep: '06:00', arr: '10:00', d: '320 km', t: '4 h', s: '80 km/h' },
    { id: 't2', name: 'Fast B', dep: '08:00', arr: '13:00', d: '300 km', t: '5 h', s: '60 km/h' },
    { id: 't3', name: 'Local C', dep: '11:30', arr: '15:30', d: '160 km', t: '4 h', s: '40 km/h' },
  ];
  const shown = preset === 'all' ? rows : rows.filter((r) => r.id === preset);

  return (
    <LabCanvas showBench={false}>
      <text x="320" y="42" textAnchor="middle" fill="#334155" fontSize="13.5" fontWeight="700">Sample Railway Timetable (Activity 8.4)</text>
      <g transform="translate(46, 68)">
        <rect x="0" y="0" width="548" height={50 + shown.length * 50} rx="12" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.5" />
        <rect x="0" y="0" width="548" height="44" rx="12" fill="#0f766e" />
        {[['Train', 64], ['Dep.', 158], ['Arr.', 234], ['Dist.', 316], ['Time', 396], ['Avg Speed', 488]].map(([h, x]) => (
          <text key={h} x={x} y="27" textAnchor="middle" fill="#fff" fontSize="11.5" fontWeight="700">{h}</text>
        ))}
        {shown.map((r, i) => (
          <g key={r.id} transform={`translate(0, ${44 + i * 50})`}>
            <line x1="0" y1="0" x2="548" y2="0" stroke="#e2e8f0" />
            <text x="64" y="30" textAnchor="middle" fill="#0f172a" fontSize="11.5" fontWeight="700">{r.name}</text>
            <text x="158" y="30" textAnchor="middle" fill="#475569" fontSize="11.5" fontFamily="ui-monospace, monospace">{r.dep}</text>
            <text x="234" y="30" textAnchor="middle" fill="#475569" fontSize="11.5" fontFamily="ui-monospace, monospace">{r.arr}</text>
            <text x="316" y="30" textAnchor="middle" fill="#334155" fontSize="11.5" fontWeight="600">{r.d}</text>
            <text x="396" y="30" textAnchor="middle" fill="#334155" fontSize="11.5" fontWeight="600">{r.t}</text>
            <text x="488" y="30" textAnchor="middle" fill="#0f766e" fontSize="12" fontWeight="700" fontFamily="ui-monospace, monospace">{r.s}</text>
          </g>
        ))}
      </g>
      <NoteFooter text="Fictional sample timetable (not live railway data). Average speed = Distance ÷ Total time." />
    </LabCanvas>
  );
}

/* S29 — Speed Distance Time Explorer */
export function Sim29SDTExplorer({ preset = 'speed' }) {
  const cfg = {
    speed: { title: 'Find Speed', f: 'Speed = Distance ÷ Time', ex: '120 km ÷ 2 h = 60 km/h', tone: 'teal' },
    dist: { title: 'Find Distance', f: 'Distance = Speed × Time', ex: '60 km/h × 2 h = 120 km', tone: 'sky' },
    time: { title: 'Find Time', f: 'Time = Distance ÷ Speed', ex: '120 km ÷ 60 km/h = 2 h', tone: 'amber' },
  }[preset] || { title: 'Find Speed', f: 'Speed = Distance ÷ Time', ex: '', tone: 'teal' };

  return (
    <LabCanvas showBench={false}>
      {/* Triangle */}
      <polygon points="320,56 196,216 444,216" fill="#f0fdfa" stroke="#0f766e" strokeWidth="3" />
      <line x1="258" y1="136" x2="382" y2="136" stroke="#0f766e" strokeWidth="2.5" />
      <line x1="320" y1="136" x2="320" y2="216" stroke="#0f766e" strokeWidth="2.5" />
      <text x="320" y="114" textAnchor="middle" fill={preset === 'dist' ? '#0284c7' : '#0f172a'} fontSize="18" fontWeight="700">D</text>
      <text x="278" y="186" textAnchor="middle" fill={preset === 'speed' ? '#0f766e' : '#0f172a'} fontSize="18" fontWeight="700">S</text>
      <text x="362" y="186" textAnchor="middle" fill={preset === 'time' ? '#d97706' : '#0f172a'} fontSize="18" fontWeight="700">T</text>

      <DigitalBox x={320} y={266} w={308} label={cfg.title.toUpperCase()} value={cfg.f} accent="#0f766e" />
      <StatusPill x={320} y={314} text={cfg.ex} tone={cfg.tone} width={226} />
      <NoteFooter text="Note: Time calculation requires a nonzero speed." />
    </LabCanvas>
  );
}

/* S30 — Bus Journey Explorer (Example 8.2) */
export function Sim30BusJourney({ preset = 'h2' }) {
  const hr = { h0: 0, h1: 1, h2: 2 }[preset] ?? 0;
  return (
    <LabCanvas showBench={false}>
      <rect x="44" y="112" width="552" height="58" rx="10" fill="#e2e8f0" stroke="#94a3b8" />
      {[0, 50, 100].map((km) => (
        <text key={km} x={96 + km * 4.48} y="96" textAnchor="middle" fill="#334155" fontSize="11.5" fontWeight="700">{km} km</text>
      ))}
      <VehicleGlyph x={96 + hr * 224} y={142} color="#d97706" kind="bus" />
      <DigitalBox x={164} y={232} w={156} label="SPEED" value="50 km/h" accent="#d97706" />
      <DigitalBox x={328} y={232} w={140} label="TIME" value={`${hr} h`} accent="#475569" />
      <DigitalBox x={492} y={232} w={156} label="DISTANCE = S × T" value={`${hr * 50} km`} accent="#0f766e" />
      <StatusPill x={320} y={40} text="Example 8.2: 50 km/h × 2 h = 100 km" tone="amber" width={274} />
      <NoteFooter text="Constant-speed bus journey example from the textbook." />
    </LabCanvas>
  );
}

/* S31 — Train Journey Timer (Example 8.3) */
export function Sim31TrainJourney({ preset = 'h4' }) {
  const hr = { h0: 0, h2: 2, h4: 4 }[preset] ?? 0;
  return (
    <LabCanvas showBench={false}>
      <rect x="44" y="112" width="552" height="58" rx="10" fill="#e2e8f0" stroke="#94a3b8" />
      {[0, 180, 360].map((km) => (
        <text key={km} x={96 + (km / 360) * 448} y="96" textAnchor="middle" fill="#334155" fontSize="11.5" fontWeight="700">{km} km</text>
      ))}
      <VehicleGlyph x={96 + (hr / 4) * 448} y={142} color="#0f766e" kind="train" />
      <DigitalBox x={164} y={232} w={156} label="DISTANCE" value={`${hr * 90} km`} accent="#475569" />
      <DigitalBox x={328} y={232} w={140} label="SPEED" value="90 km/h" accent="#0f766e" />
      <DigitalBox x={492} y={232} w={156} label="TIME = d / S" value={`${hr} h`} accent="#0284c7" />
      <StatusPill x={320} y={40} text="Example 8.3: 360 km ÷ 90 km/h = 4 h" tone="teal" width={274} />
      <NoteFooter text="Constant-speed train journey example from the textbook." />
    </LabCanvas>
  );
}

/* S32 — Speedometer and Odometer */
export function Sim32SpeedOdo({ preset = 'cruise' }) {
  const cfg = {
    stop: { speed: 0, angle: -120, odo: '1240.0 km', pill: 'Stopped — Speed = 0, Odometer Unchanged' },
    cruise: { speed: 60, angle: 0, odo: '1245.5 km', pill: 'Cruising — Speed 60 km/h, Distance Increases' },
    slow: { speed: 25, angle: -70, odo: '1248.2 km', pill: 'Slowing Down — Odometer Still Increases!' },
    park: { speed: 0, angle: -120, odo: '1249.0 km', pill: 'Parked Again — Total Distance Kept' },
  }[preset] || { speed: 60, angle: 0, odo: '1245.5 km', pill: '' };

  return (
    <LabCanvas showBench={false}>
      {/* Real car speedometer photo */}
      <g>
        <rect x="28" y="88" width="166" height="170" rx="12" fill="#0f172a" stroke="#475569" strokeWidth="1.8" />
        <ScenePhoto src={SCENE_PHOTOS.carDashboard} x={36} y={96} w={150} h={134} />
        <text x="111" y="248" textAnchor="middle" fill="#cbd5e1" fontSize="10" fontWeight="700">Car Dashboard Gauge</text>
      </g>
      {/* Speedometer dial */}
      <g transform="translate(310, 172)">
        <circle cx="0" cy="0" r="76" fill="#0f172a" stroke="#475569" strokeWidth="5" />
        <path d="M -55 34 A 64 64 0 1 1 55 34" fill="none" stroke="#334155" strokeWidth="9" strokeLinecap="round" />
        <line
          x1="0"
          y1="0"
          x2={Math.sin((cfg.angle * Math.PI) / 180) * 52}
          y2={-Math.cos((cfg.angle * Math.PI) / 180) * 52}
          stroke="#f43f5e"
          strokeWidth="3.8"
          strokeLinecap="round"
        />
        <circle cx="0" cy="0" r="7" fill="#f8fafc" />
        <text x="0" y="36" textAnchor="middle" fill="#5eead4" fontSize="15.5" fontWeight="700" fontFamily="ui-monospace, monospace">{cfg.speed} km/h</text>
        <text x="0" y="100" textAnchor="middle" fill="#334155" fontSize="11" fontWeight="700">Speedometer (Instant)</text>
      </g>
      {/* Odometer box */}
      <g transform="translate(514, 172)">
        <DigitalBox x={0} y={0} w={184} h={74} label="ODOMETER (CUMULATIVE)" value={cfg.odo} accent="#0284c7" />
        <text x="0" y="64" textAnchor="middle" fill="#334155" fontSize="11" fontWeight="700">Total Distance Travelled</text>
      </g>
      <StatusPill x={320} y={38} text={cfg.pill} tone="teal" width={316} />
      <NoteFooter text="In forward travel, the speedometer can drop to 0, but the odometer never decreases (photo: CC BY-SA 3.0)." />
    </LabCanvas>
  );
}

/* S33 — Uniform Linear Motion */
export function Sim33UniformMotion({ preset = 'i4' }) {
  const step = { i0: 0, i2: 2, i4: 4 }[preset] ?? 0;
  const pts = [0, 1, 2, 3, 4].slice(0, step + 1);
  return (
    <LabCanvas showBench={false}>
      <rect x="44" y="128" width="552" height="58" rx="10" fill="#e2e8f0" stroke="#94a3b8" />
      <line x1="64" y1="157" x2="576" y2="157" stroke="#64748b" strokeWidth="3" />
      {pts.map((i) => {
        const x = 96 + i * 112;
        return (
          <g key={i}>
            <circle cx={x} cy="157" r="7" fill="#0f766e" />
            <text x={x} y="212" textAnchor="middle" fill="#0f766e" fontSize="11" fontWeight="700">{i * 20} km</text>
            <text x={x} y="228" textAnchor="middle" fill="#64748b" fontSize="10">{i * 10} min</text>
            {i > 0 && <text x={x - 56} y="114" textAnchor="middle" fill="#0f766e" fontSize="10.5" fontWeight="700">+20 km</text>}
          </g>
        );
      })}
      <VehicleGlyph x={96 + step * 112} y={154} color="#0f766e" kind="train" />
      <StatusPill x={320} y={44} text="Uniform Linear Motion: Equal Gaps in Equal Time" tone="teal" width={316} />
      <NoteFooter text="Straight track with constant speed: covers 20 km in every 10-minute interval." />
    </LabCanvas>
  );
}

/* S34 — Non-uniform Linear Motion */
export function Sim34NonUniformMotion({ preset = 'i4' }) {
  const step = { i0: 0, i2: 2, i4: 4 }[preset] ?? 0;
  const dists = [0, 12, 38, 52, 80];
  const diffs = ['', '+12 km', '+26 km', '+14 km', '+28 km'];
  const pts = dists.slice(0, step + 1);
  return (
    <LabCanvas showBench={false}>
      <rect x="44" y="128" width="552" height="58" rx="10" fill="#e2e8f0" stroke="#94a3b8" />
      <line x1="64" y1="157" x2="576" y2="157" stroke="#64748b" strokeWidth="3" />
      {pts.map((d, i) => {
        const x = 96 + (d / 80) * 448;
        const prevX = i > 0 ? 96 + (dists[i - 1] / 80) * 448 : x;
        return (
          <g key={i}>
            <circle cx={x} cy="157" r="7" fill="#e11d48" />
            <text x={x} y="212" textAnchor="middle" fill="#e11d48" fontSize="11" fontWeight="700">{d} km</text>
            <text x={x} y="228" textAnchor="middle" fill="#64748b" fontSize="10">{i * 10} min</text>
            {i > 0 && <text x={(x + prevX) / 2} y="114" textAnchor="middle" fill="#e11d48" fontSize="10.5" fontWeight="700">{diffs[i]}</text>}
          </g>
        );
      })}
      <VehicleGlyph x={96 + (dists[step] / 80) * 448} y={154} color="#e11d48" kind="train" />
      <StatusPill x={320} y={44} text="Non-uniform Linear Motion: Unequal Gaps in Equal Time" tone="rose" width={346} />
      <NoteFooter text="Straight track with changing speed: unequal distances in equal 10-minute intervals." />
    </LabCanvas>
  );
}
