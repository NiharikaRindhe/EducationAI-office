// CH03-S01 through CH03-S07: Daily uses, Torchlight, Cell, Battery, Side-by-side holder, Lamp, LED.
import {
  LabCanvas,
  DryCell,
  IncandescentLamp,
  LedComponent,
  StatusPill,
  NoteFooter,
} from './CircuitPrimitives';
import ScenePhoto from '../../shared/ScenePhoto';
import { SCENE_PHOTOS } from '../../shared/scenePhotos';

/* ── CH03-S01: Electricity Around Us ─────────────────────────────────────── */
export function Sim01AroundUs({ preset = 'home' }) {
  const isHome = preset === 'home';
  const items = isHome
    ? [
        { x: 135, label: 'Ceiling Fan', use: 'Cooling / airflow', color: '#0284c7' },
        { x: 320, label: 'Tube Light / Lamp', use: 'Lighting rooms', color: '#eab308' },
        { x: 505, label: 'Study Desk TV/PC', use: 'Learning & media', color: '#0f766e' },
      ]
    : [
        { x: 135, label: 'Street Lamp', use: 'Safe night roads', color: '#f59e0b' },
        { x: 320, label: 'Traffic Signal', use: 'Guides vehicles', color: '#dc2626' },
        { x: 505, label: 'Electric Train', use: 'Mass transport', color: '#2563eb' },
      ];

  return (
    <LabCanvas showBench={false}>
      <rect x="24" y="18" width="592" height="300" rx="18" fill={isHome ? '#f8fafc' : '#0f172a'} stroke="#cbd5e1" strokeWidth="1.5" />
      <StatusPill x="320" y="42" text={isHome ? 'Electricity at Home' : 'Electricity on the Street'} tone={isHome ? 'teal' : 'amber'} width={220} />
      {items.map((it) => (
        <g key={it.label} transform={`translate(${it.x}, 188)`}>
          <rect x="-78" y="-72" width="156" height="148" rx="14" fill={isHome ? '#ffffff' : '#1e293b'} stroke={it.color} strokeWidth="2" />
          <ScenePhoto src={isHome ? SCENE_PHOTOS.circuitParts : SCENE_PHOTOS.train} x={-62} y={-64} w={124} h={72} />
          <text x="0" y="30" textAnchor="middle" fill={isHome ? '#0f172a' : '#f8fafc'} fontSize="12" fontWeight="800">{it.label}</text>
          <text x="0" y="52" textAnchor="middle" fill={isHome ? '#475569' : '#cbd5e1'} fontSize="10.5">{it.use}</text>
        </g>
      ))}
      <NoteFooter text="Never touch electrical sockets or mains appliances directly — safe supply assumed • NCERT pp. 23–24" />
    </LabCanvas>
  );
}

/* ── CH03-S02: Explore a Torchlight ──────────────────────────────────────── */
export function Sim02Torchlight({ preset = 'xray' }) {
  const isOn = preset === 'on' || preset === 'xray';
  const showInside = preset === 'xray';

  return (
    <LabCanvas showBench={false}>
      <rect x="24" y="18" width="592" height="300" rx="18" fill="#0f172a" stroke="#334155" strokeWidth="1.5" />
      {/* Light beam cone */}
      {isOn && (
        <polygon points="432,126 600,66 600,278 432,218" fill="#fef08a" opacity="0.34" />
      )}
      {/* Torch body */}
      <g transform="translate(116, 172)">
        <rect x="0" y="-40" width="276" height="80" rx="14" fill={showInside ? '#1e293b' : '#334155'} stroke="#94a3b8" strokeWidth="2.5" />
        {/* Reflector head */}
        <polygon points="276,-40 318,-62 318,62 276,40" fill="#475569" stroke="#cbd5e1" strokeWidth="2" />
        {/* Switch slider */}
        <rect x="112" y="-50" width="44" height="12" rx="4" fill={isOn ? '#10b981' : '#ef4444'} />
        <text x="134" y="-58" textAnchor="middle" fill="#e2e8f0" fontSize="10.5" fontWeight="700">
          Switch: {isOn ? 'ON' : 'OFF'}
        </text>
        {showInside && (
          <>
            {/* Spring at back */}
            <path d="M 10 -12 L 22 0 L 10 12 L 22 0" fill="none" stroke="#cbd5e1" strokeWidth="3" />
            <DryCell x="96" y="0" angle={90} scale={0.78} />
            <DryCell x="174" y="0" angle={90} scale={0.78} />
            {/* Metal contact strip along bottom */}
            <path d="M 10 30 L 266 30 L 284 8" fill="none" stroke={isOn ? '#facc15' : '#64748b'} strokeWidth="3" />
            <text x="134" y="58" textAnchor="middle" fill="#cbd5e1" fontSize="10.5" fontWeight="700">
              Metal strip connects back spring → switch → lamp
            </text>
          </>
        )}
        <circle cx="290" cy="0" r="14" fill={isOn ? '#fde047' : '#94a3b8'} className={isOn ? 'c7s3-glow' : undefined} />
      </g>
      <StatusPill x="320" y="42" text={isOn ? 'Closed Path Inside Torch → Lamp Glows' : 'Switch OFF → Open Path'} tone={isOn ? 'amber' : 'slate'} width={274} />
      <NoteFooter text="Two cylindrical cells arranged + to − inside the torch casing • NCERT p. 24" />
    </LabCanvas>
  );
}

/* ── CH03-S03: Electric Cell Explorer ────────────────────────────────────── */
export function Sim03ElectricCell({ preset = 'upright' }) {
  const angle = preset === 'horizontal' ? 90 : preset === 'flipped' ? 180 : 0;
  return (
    <LabCanvas showBench={false}>
      <rect x="24" y="18" width="592" height="300" rx="18" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
      <DryCell x="225" y="170" angle={angle} scale={1.55} />
      <g transform="translate(455, 168)">
        <rect x="-132" y="-76" width="264" height="152" rx="14" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.5" />
        <StatusPill x="0" y="-44" text="Dry Cell Terminals" tone="teal" width={166} />
        <text x="-108" y="-8" fill="#dc2626" fontSize="12.5" fontWeight="800">+ Metal Cap (Positive)</text>
        <text x="-108" y="10" fill="#475569" fontSize="10.5">Raised button end on cylindrical cell</text>
        <text x="-108" y="38" fill="#1e293b" fontSize="12.5" fontWeight="800">− Metal Disc (Negative)</text>
        <text x="-108" y="56" fill="#475569" fontSize="10.5">Flat base end on cylindrical cell</text>
      </g>
      <NoteFooter text="Terminal shape shown applies to the illustrated cylindrical dry cell • NCERT p. 25" />
    </LabCanvas>
  );
}

/* ── CH03-S04: Arrange Cells in a Battery ────────────────────────────────── */
export function Sim04BatteryArrange({ preset = 'correct' }) {
  const ok = preset === 'correct';
  const c1Angle = preset === 'oppose_mm' ? -90 : 90;
  const c2Angle = preset === 'oppose_pp' ? -90 : 90;

  return (
    <LabCanvas showBench={false}>
      <rect x="24" y="18" width="592" height="300" rx="18" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
      <rect x="92" y="128" width="276" height="92" rx="14" fill="#e2e8f0" stroke="#475569" strokeWidth="2" />
      <DryCell x="175" y="174" angle={c1Angle} scale={1.0} label="Cell 1" />
      <DryCell x="285" y="174" angle={c2Angle} scale={1.0} label="Cell 2" />
      {/* Loop to lamp */}
      <path d="M 368 174 L 460 174 L 460 120 L 492 120" fill="none" stroke={ok ? '#eab308' : '#64748b'} strokeWidth="4" />
      <path d="M 92 174 L 64 174 L 64 268 L 492 268 L 492 168" fill="none" stroke={ok ? '#eab308' : '#64748b'} strokeWidth="4" />
      {ok && <path d="M 368 174 L 460 174 L 460 120 L 492 120" fill="none" stroke="#fef08a" strokeWidth="2.4" className="c7s3-flow" />}
      <IncandescentLamp x="492" y="142" scale={1.1} lit={ok} label={ok ? 'Lamp ON' : 'Lamp OFF'} />

      <StatusPill
        x="320"
        y="42"
        text={ok ? 'Correct: −/+ touches −/+ → Battery Works!' : 'Opposing Terminals Cancel Out → Lamp Stays OFF'}
        tone={ok ? 'emerald' : 'rose'}
        width={334}
      />
      <NoteFooter text="Always match + to − across series cell holders; never short terminals directly • NCERT pp. 25–26" />
    </LabCanvas>
  );
}

/* ── CH03-S05: Explore Side-by-Side Cell Holders ─────────────────────────── */
export function Sim05SideBySideHolder({ preset = 'transparent' }) {
  const xray = preset === 'transparent';
  return (
    <LabCanvas showBench={false}>
      <rect x="24" y="18" width="592" height="300" rx="18" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
      <g transform="translate(320, 174)">
        <rect x="-156" y="-88" width="312" height="176" rx="16" fill={xray ? '#f1f5f9' : '#334155'} stroke="#0f172a" strokeWidth="2.2" />
        {xray ? (
          <>
            <DryCell x="-64" y="0" angle={0} scale={1.12} label="Cell 1" />
            <DryCell x="64" y="0" angle={180} scale={1.12} label="Cell 2" />
            {/* Thick metal bridge strip linking top + of Cell 2? Wait: Cell 1 has + top, Cell 2 flipped has − top! */}
            <path d="M -64 -52 L -64 -68 L 64 -68 L 64 -48" fill="none" stroke="#eab308" strokeWidth="5.5" strokeLinecap="round" className="c7s3-flow" />
            <text x="0" y="-73" textAnchor="middle" fill="#854d0e" fontSize="10.5" fontWeight="800">Internal Metal Strip (+ to −)</text>
            <circle cx="-64" cy="48" r="5" fill="#0f766e" />
            <circle cx="64" cy="48" r="5" fill="#dc2626" />
            <text x="0" y="72" textAnchor="middle" fill="#0f766e" fontSize="11" fontWeight="700">Output: − on left, + on right (still series!)</text>
          </>
        ) : (
          <text x="0" y="6" textAnchor="middle" fill="#e2e8f0" fontSize="13" fontWeight="700">
            Battery Compartment Cover Closed (Click Trace Metal Links)
          </text>
        )}
      </g>
      <StatusPill x="320" y="42" text="Side-by-Side Placement Still Connects Cells in Series" tone="teal" width={340} />
      <NoteFooter text="Physical arrangement does not determine electrical connection — follow metal strips • NCERT p. 31" />
    </LabCanvas>
  );
}

/* ── CH03-S06: Inside an Incandescent Lamp ───────────────────────────────── */
export function Sim06LampAnatomy({ preset = 'cutaway' }) {
  const showLabels = preset === 'cutaway';
  return (
    <LabCanvas showBench={false}>
      <rect x="24" y="18" width="592" height="300" rx="18" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
      <IncandescentLamp x="255" y="190" scale={2.1} lit={preset === 'lit'} />
      {showLabels && (
        <g fontSize="11" fontWeight="700" fill="#0f172a">
          <line x1="274" y1="154" x2="365" y2="122" stroke="#0f766e" strokeWidth="1.6" />
          <text x="372" y="126">Filament (thin tungsten wire)</text>
          <line x1="278" y1="218" x2="365" y2="196" stroke="#0f766e" strokeWidth="1.6" />
          <text x="372" y="200">Terminal 1: Metal screw case</text>
          <line x1="266" y1="240" x2="365" y2="246" stroke="#0f766e" strokeWidth="1.6" />
          <text x="372" y="250">Terminal 2: Bottom metal tip</text>
        </g>
      )}
      <StatusPill x="320" y="42" text="Two Separate Terminals Connected Through One Filament" tone="amber" width={352} />
      <NoteFooter text="Filament glows when heated by current passing between its two separate terminals • NCERT p. 26" />
    </LabCanvas>
  );
}

/* ── CH03-S07: Explore an LED ────────────────────────────────────────────── */
const LED_COLORS = { red: '#ef4444', green: '#22c55e', amber: '#f59e0b', blue: '#3b82f6' };

export function Sim07LedExplorer({ preset = 'red' }) {
  const c = LED_COLORS[preset] || LED_COLORS.red;
  return (
    <LabCanvas showBench={false}>
      <rect x="24" y="18" width="592" height="300" rx="18" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
      <LedComponent x="220" y="168" scale={1.85} color={c} lit={false} />
      <g transform="translate(455, 168)">
        <rect x="-132" y="-76" width="264" height="152" rx="14" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.5" />
        <StatusPill x="0" y="-44" text="Light Emitting Diode (LED)" tone="teal" width={206} />
        <text x="-108" y="-8" fill="#0f766e" fontSize="12.5" fontWeight="800">Longer Lead = Anode (+)</text>
        <text x="-108" y="10" fill="#475569" fontSize="10.5">Connects to cell positive (+)</text>
        <text x="-108" y="38" fill="#1e293b" fontSize="12.5" fontWeight="800">Shorter Lead = Cathode (−)</text>
        <text x="-108" y="56" fill="#475569" fontSize="10.5">Connects to cell negative (−)</text>
      </g>
      <NoteFooter text="Activity 3.5: observe the long and short leads. The LED is not connected to a cell here • NCERT p. 27" />
    </LabCanvas>
  );
}
