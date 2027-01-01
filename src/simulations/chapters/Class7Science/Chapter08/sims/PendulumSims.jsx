// Class 7 Science Chapter 8 — Pendulum & Periodic Motion Sims (S10–S18)
import {
  LabCanvas,
  StatusPill,
  NoteFooter,
  ClockDial,
  DigitalBox,
} from './MotionPrimitives';
import ScenePhoto from '../../shared/ScenePhoto';
import { SCENE_PHOTOS } from '../../shared/scenePhotos';

function PendulumRig({ cx, cy, length, bobR = 14, bobColor = '#0f766e', swingClass = '', label, periodText }) {
  return (
    <g transform={`translate(${cx}, ${cy})`}>
      <line x1="-32" y1="0" x2="32" y2="0" stroke="#334155" strokeWidth="5" strokeLinecap="round" />
      <g className={swingClass}>
        <line x1="0" y1="0" x2="0" y2={length} stroke="#475569" strokeWidth="2" />
        <circle cx="0" cy={length} r={bobR} fill={bobColor} stroke="#0f172a" strokeWidth="1.8" />
      </g>
      {label && <text x="0" y={-14} textAnchor="middle" fill="#334155" fontSize="11.5" fontWeight="700">{label}</text>}
      {periodText && <text x="0" y={length + bobR + 24} textAnchor="middle" fill="#0f766e" fontSize="11" fontWeight="700">{periodText}</text>}
    </g>
  );
}

/* S10 — Pendulum Clock Explorer */
export function Sim10PendulumClock({ preset = 'running' }) {
  const run = preset === 'running';
  return (
    <LabCanvas>
      <ScenePhoto src={SCENE_PHOTOS.pendulumClock} x={48} y={58} w={168} h={220} />
      <rect x="242" y="34" width="156" height="282" rx="14" fill="#92400e" stroke="#451a03" strokeWidth="3" />
      <ClockDial cx={320} cy={118} r={54} secAngle={run ? 90 : 0} minAngle={60} hrAngle={300} />
      <rect x="268" y="190" width="104" height="106" rx="8" fill="#1e293b" stroke="#d97706" strokeWidth="2" />
      <PendulumRig cx={320} cy={194} length={76} bobR={14} bobColor="#fbbf24" swingClass={run ? 'c7s8-swing-med' : ''} />
      <StatusPill x={492} y={118} text={run ? 'Steady Swings Drive Hands' : 'Clock Stopped'} tone={run ? 'teal' : 'slate'} width={186} />
      <NoteFooter text="Schematic clock: regular periodic swings keep steady time (gears not shown)." />
    </LabCanvas>
  );
}

/* S11 — Simple Pendulum Anatomy */
export function Sim11PendulumAnatomy({ preset = 'rest' }) {
  return (
    <LabCanvas>
      <rect x="190" y="54" width="260" height="14" rx="4" fill="#334155" />
      <text x="320" y="42" textAnchor="middle" fill="#334155" fontSize="12" fontWeight="700">Rigid Support</text>

      {/* Ghost extremes */}
      <g opacity={preset === 'rest' ? 0.3 : 0.75}>
        <line x1="320" y1="68" x2="226" y2="238" stroke="#94a3b8" strokeWidth="1.8" strokeDasharray="5 4" />
        <circle cx="226" cy="238" r="14" fill="#e2e8f0" stroke="#64748b" strokeDasharray="3 2" />
        <text x="206" y="274" textAnchor="middle" fill="#64748b" fontSize="11.5" fontWeight="700">Extreme A</text>

        <line x1="320" y1="68" x2="414" y2="238" stroke="#94a3b8" strokeWidth="1.8" strokeDasharray="5 4" />
        <circle cx="414" cy="238" r="14" fill="#e2e8f0" stroke="#64748b" strokeDasharray="3 2" />
        <text x="434" y="274" textAnchor="middle" fill="#64748b" fontSize="11.5" fontWeight="700">Extreme B</text>
      </g>

      <PendulumRig cx={320} cy={68} length={192} bobR={16} bobColor="#0f766e" swingClass={preset === 'swing' ? 'c7s8-swing-med' : ''} />
      <text x="320" y="294" textAnchor="middle" fill="#0f766e" fontSize="12" fontWeight="700">Mean Position (O)</text>
      <text x="366" y="156" fill="#334155" fontSize="11" fontWeight="700">Thread</text>
      <text x="366" y="262" fill="#0f766e" fontSize="11" fontWeight="700">Metal Bob</text>
      <NoteFooter text="Small displacement with a taut string lets the bob swing smoothly about O." />
    </LabCanvas>
  );
}

/* S12 — One Complete Oscillation */
export function Sim12Oscillation({ preset = 'oabo' }) {
  const oabo = preset === 'oabo';
  return (
    <LabCanvas showBench={false}>
      <rect x="44" y="34" width="552" height="278" rx="16" fill="#f8fafc" stroke="#cbd5e1" />
      <line x1="210" y1="68" x2="430" y2="68" stroke="#334155" strokeWidth="5" />
      <line x1="320" y1="68" x2="320" y2="210" stroke="#94a3b8" strokeDasharray="4 4" />
      <circle cx="220" cy="200" r="14" fill="#fee2e2" stroke="#e11d48" strokeWidth="2" />
      <text x="220" y="236" textAnchor="middle" fill="#e11d48" fontSize="12" fontWeight="700">A</text>
      <circle cx="320" cy="212" r="16" fill="#ccfbf1" stroke="#0f766e" strokeWidth="2.5" />
      <text x="320" y="248" textAnchor="middle" fill="#0f766e" fontSize="12" fontWeight="700">O (Mean)</text>
      <circle cx="420" cy="200" r="14" fill="#dbeafe" stroke="#0284c7" strokeWidth="2" />
      <text x="420" y="236" textAnchor="middle" fill="#0284c7" fontSize="12" fontWeight="700">B</text>

      {oabo ? (
        <path d="M 320 264 Q 260 282 220 256 M 220 176 Q 320 144 420 176 M 420 256 Q 380 282 320 264" fill="none" stroke="#0f766e" strokeWidth="3.2" className="c7s8-flow" />
      ) : (
        <path d="M 220 172 Q 320 132 420 172 M 420 258 Q 320 296 220 258" fill="none" stroke="#e11d48" strokeWidth="3.2" className="c7s8-flow" />
      )}
      <StatusPill
        x={320}
        y={52}
        text={oabo ? '1 Full Oscillation: O → A → B → O' : '1 Full Oscillation: A → B → A'}
        tone={oabo ? 'teal' : 'rose'}
        width={254}
      />
      <NoteFooter text="Count only complete cycles returning to the starting position moving the same way." />
    </LabCanvas>
  );
}

/* S13 — Measure the Time Period (Activity 8.2, Table 8.1) */
export function Sim13TimePeriod({ preset = 't3' }) {
  const rows = [
    { trial: '1', total: '20.1 s', period: '2.01 s' },
    { trial: '2', total: '19.9 s', period: '1.99 s' },
    { trial: '3', total: '20.0 s', period: '2.00 s' },
  ];
  const visible = preset === 't1' ? rows.slice(0, 1) : preset === 't2' ? rows.slice(0, 2) : rows;

  return (
    <LabCanvas showBench={false}>
      <PendulumRig cx={154} cy={54} length={186} bobR={14} swingClass="c7s8-swing-slow" label="L = 100 cm" periodText="T ≈ 2.0 s" />
      {/* Table 8.1 */}
      <g transform="translate(274, 62)">
        <rect x="0" y="0" width="324" height="176" rx="12" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.5" />
        <rect x="0" y="0" width="324" height="36" rx="12" fill="#0f766e" />
        <text x="54" y="23" textAnchor="middle" fill="#fff" fontSize="11" fontWeight="700">Trial</text>
        <text x="158" y="23" textAnchor="middle" fill="#fff" fontSize="11" fontWeight="700">Time (10 osc.)</text>
        <text x="268" y="23" textAnchor="middle" fill="#fff" fontSize="11" fontWeight="700">Period (T)</text>
        {visible.map((r, i) => (
          <g key={r.trial} transform={`translate(0, ${36 + i * 44})`}>
            <line x1="0" y1="0" x2="324" y2="0" stroke="#e2e8f0" />
            <text x="54" y="27" textAnchor="middle" fill="#334155" fontSize="12" fontWeight="700">{r.trial}</text>
            <text x="158" y="27" textAnchor="middle" fill="#0f172a" fontSize="12" fontFamily="ui-monospace, monospace">{r.total}</text>
            <text x="268" y="27" textAnchor="middle" fill="#0f766e" fontSize="12" fontWeight="700" fontFamily="ui-monospace, monospace">{r.period}</text>
          </g>
        ))}
      </g>
      <DigitalBox x={436} y={276} w={278} label="FORMULA (AUTO)" value="T = Total time / 10" accent="#0f766e" />
      <NoteFooter text="Activity 8.2 (sample Table 8.1): timing 10 swings reduces stopwatch error." />
    </LabCanvas>
  );
}

/* S14 — Pendulum Length Comparison */
export function Sim14LengthComparison({ preset = 'compare' }) {
  const all = [
    { id: 'short', cx: 146, length: 92, label: 'Short (25 cm)', swing: 'c7s8-swing-fast', p: 'T ≈ 1.0 s' },
    { id: 'medium', cx: 320, length: 148, label: 'Medium (64 cm)', swing: 'c7s8-swing-med', p: 'T ≈ 1.6 s' },
    { id: 'long', cx: 494, length: 204, label: 'Long (100 cm)', swing: 'c7s8-swing-slow', p: 'T ≈ 2.0 s' },
  ];
  const shown = preset === 'compare' ? all : all.filter((x) => x.id === preset);

  return (
    <LabCanvas showBench={false}>
      {shown.map((item) => (
        <PendulumRig
          key={item.id}
          cx={shown.length === 1 ? 320 : item.cx}
          cy={54}
          length={item.length}
          bobR={14}
          swingClass={item.swing}
          label={item.label}
          periodText={item.p}
        />
      ))}
      <StatusPill x={320} y={306} text="Longer String → Longer Time Period" tone="teal" width={250} />
      <NoteFooter text="Same bob mass, fixed gravity, small swing angles." />
    </LabCanvas>
  );
}

/* S15 — Does Bob Mass Matter? */
export function Sim15BobMass({ preset = 'both' }) {
  return (
    <LabCanvas showBench={false}>
      {(preset === 'both' || preset === 'light') && (
        <PendulumRig
          cx={preset === 'both' ? 210 : 320}
          cy={56}
          length={182}
          bobR={12}
          bobColor="#38bdf8"
          swingClass="c7s8-swing-slow"
          label="Light Bob (Fixed L)"
          periodText="T ≈ 2.0 s"
        />
      )}
      {(preset === 'both' || preset === 'heavy') && (
        <PendulumRig
          cx={preset === 'both' ? 430 : 320}
          cy={56}
          length={182}
          bobR={22}
          bobColor="#0f766e"
          swingClass="c7s8-swing-slow"
          label="Heavy Bob (Same L)"
          periodText="T ≈ 2.0 s"
        />
      )}
      <StatusPill x={320} y={308} text="Same Length → Same Time Period (Mass Doesn’t Matter)" tone="emerald" width={366} />
      <NoteFooter text="Ideal simple pendulum (air drag neglected): period depends on length, not bob mass." />
    </LabCanvas>
  );
}

/* S16 — Stopwatch Timing Variation */
export function Sim16StopwatchVariation({ preset = 'manual' }) {
  const vals = preset === 'manual' ? ['19.8 s', '20.3 s', '20.1 s', '19.6 s'] : ['20.00 s', '20.01 s', '20.00 s', '20.00 s'];
  return (
    <LabCanvas showBench={false}>
      <text x="320" y="42" textAnchor="middle" fill="#334155" fontSize="13" fontWeight="700">
        {preset === 'manual' ? 'Manual Stopwatch (Human Reaction Delay)' : 'Automatic Optical Sensor Timing'}
      </text>
      {vals.map((v, i) => (
        <DigitalBox
          key={i}
          x={116 + i * 136}
          y={136}
          w={118}
          label={`TRIAL ${i + 1}`}
          value={v}
          accent={preset === 'manual' ? '#d97706' : '#059669'}
        />
      ))}
      <StatusPill
        x={320}
        y={236}
        text={preset === 'manual' ? 'Small Spread Around 20.0 s (Sample)' : 'Very Consistent Readings (Sample)'}
        tone={preset === 'manual' ? 'amber' : 'emerald'}
        width={268}
      />
      <NoteFooter text="Sample illustration: human reaction time introduces slight variation in manual timing." />
    </LabCanvas>
  );
}

/* S17 — Playground Swing Explorer */
export function Sim17PlaygroundSwing({ preset = 'short-light' }) {
  const [len, mass] = preset.split('-');
  const isLong = len === 'long';
  const isHeavy = mass === 'heavy';
  return (
    <LabCanvas showBench={false}>
      <rect x="34" y="28" width="572" height="284" rx="16" fill="#eff6ff" stroke="#bfdbfe" />
      <g>
        <rect x="52" y="76" width="228" height="196" rx="12" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.5" />
        <ScenePhoto src={SCENE_PHOTOS.playgroundSwing} x={60} y={84} w={212} h={164} />
        <text x="166" y="263" textAnchor="middle" fill="#475569" fontSize="10.5" fontWeight="700">Real Playground Swings</text>
      </g>
      <line x1="336" y1="78" x2="544" y2="78" stroke="#475569" strokeWidth="8" strokeLinecap="round" />
      <PendulumRig
        cx={440}
        cy={78}
        length={isLong ? 174 : 114}
        bobR={isHeavy ? 22 : 14}
        bobColor={isHeavy ? '#ea580c' : '#0284c7'}
        swingClass={isLong ? 'c7s8-swing-slow' : 'c7s8-swing-fast'}
        periodText={isLong ? 'Longer Period (Slower Swing)' : 'Shorter Period (Faster Swing)'}
      />
      <StatusPill
        x={320}
        y={48}
        text={`${isLong ? 'Long Chain' : 'Short Chain'} · ${isHeavy ? 'Heavier Rider' : 'Lighter Rider'}`}
        tone="teal"
        width={242}
      />
      <NoteFooter text="Like a pendulum, swing period depends mainly on chain length—not rider mass (photo: CC BY-SA 3.0)." />
    </LabCanvas>
  );
}

/* S18 — Pulse as a Timekeeper */
export function Sim18PulseTimekeeper({ preset = 'rest' }) {
  const active = preset === 'active';
  return (
    <LabCanvas showBench={false}>
      <rect x="64" y="72" width="512" height="148" rx="16" fill="#0f172a" />
      {/* Pulse waveform */}
      <path
        d={
          active
            ? 'M 80 146 L 110 146 L 122 104 L 134 186 L 146 146 L 176 146 L 188 104 L 200 186 L 212 146 L 242 146 L 254 104 L 266 186 L 278 146 L 308 146 L 320 104 L 332 186 L 344 146 L 374 146 L 386 104 L 398 186 L 410 146 L 440 146 L 452 104 L 464 186 L 476 146 L 560 146'
            : 'M 80 146 L 150 146 L 164 108 L 178 182 L 192 146 L 290 146 L 304 108 L 318 182 L 332 146 L 430 146 L 444 108 L 458 182 L 472 146 L 560 146'
        }
        fill="none"
        stroke={active ? '#fb7185' : '#34d399'}
        strokeWidth="3.2"
        className="c7s8-flow"
      />
      <DigitalBox
        x={320}
        y={266}
        w={248}
        label="FICTIONAL PULSE COUNT"
        value={active ? '~110 beats/min' : '~72 beats/min'}
        accent={active ? '#e11d48' : '#059669'}
      />
      <StatusPill x={320} y={42} text={active ? 'After Activity: Pulse Beats Faster' : 'At Rest: Slower Pulse'} tone={active ? 'rose' : 'emerald'} width={246} />
      <NoteFooter text="Not a medical reading—pulse rate changes with activity, so it is NOT a steady clock." />
    </LabCanvas>
  );
}
