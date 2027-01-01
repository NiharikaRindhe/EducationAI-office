import { useState } from 'react';
import { Pause, Play } from 'lucide-react';
import { useTick } from './labHooks';
import { LabShell, Pill, Scene } from './LabUI';

const EXAMPLES = {
  ball: {
    id: 'ball',
    label: 'Rolling Ball',
    types: ['linear'],
    note: 'The ball rolls along a straight line → Linear motion.',
  },
  merry: {
    id: 'merry',
    label: 'Merry-Go-Round',
    types: ['circular', 'periodic'],
    note: 'Seats move around a circle and repeat each turn → Circular motion (also Periodic!).',
  },
  swing: {
    id: 'swing',
    label: 'Playground Swing',
    types: ['oscillatory', 'periodic'],
    note: 'The swing moves to and fro and repeats after equal intervals → Oscillatory AND Periodic!',
  },
  pendulum: {
    id: 'pendulum',
    label: 'Clock Pendulum',
    types: ['oscillatory', 'periodic'],
    note: 'The pendulum swings to and fro in equal time intervals → Oscillatory AND Periodic!',
  },
};

const MOTION_TYPES = [
  { id: 'linear', label: 'Linear' },
  { id: 'circular', label: 'Circular' },
  { id: 'oscillatory', label: 'Oscillatory' },
  { id: 'periodic', label: 'Periodic' },
];

export function S06TypesOfMotionSim() {
  const t = useTick(true);
  const [exId, setExId] = useState('ball');
  const [playing, setPlaying] = useState(true);
  const [trace, setTrace] = useState(true);
  const [identified, setIdentified] = useState({});
  const [feedback, setFeedback] = useState(null);

  const clock = playing ? t : 1.1;
  const ex = EXAMPLES[exId];

  // Physics state per example
  const ballX = 95 + ((clock * 110) % 450);
  const ballSpinDeg = ((ballX - 95) / 18) * (180 / Math.PI);
  const merryAngle = clock * 1.45;
  const swingDeg = 34 * Math.cos(clock * 2.2);
  const pendDeg = 24 * Math.cos(clock * 2.5);
  const repeatCount =
    exId === 'merry'
      ? Math.floor(merryAngle / (Math.PI * 2))
      : exId === 'swing'
        ? Math.floor((clock * 2.2) / (Math.PI * 2))
        : exId === 'pendulum'
          ? Math.floor((clock * 2.5) / (Math.PI * 2))
          : 0;

  function classify(typeId) {
    if (ex.types.includes(typeId)) {
      setIdentified((prev) => ({ ...prev, [typeId]: true }));
      setFeedback(ex.note);
    } else {
      setFeedback(`Observe the traced path of the ${ex.label.toLowerCase()} — try another motion type.`);
    }
  }

  const identifiedCount = Object.keys(identified).length;
  const completed = identifiedCount >= 4;

  return (
    <LabShell
      question="How do linear, circular, oscillatory and periodic motion differ?"
      note={feedback || `Trace the motion path and classify all four motion types (${identifiedCount}/4 identified).`}
      completed={completed}
    >
      <div className="flex flex-wrap justify-center gap-1.5">
        {Object.values(EXAMPLES).map((item) => (
          <Pill
            key={item.id}
            active={exId === item.id}
            onClick={() => {
              setExId(item.id);
              setFeedback(null);
            }}
          >
            {item.label}
          </Pill>
        ))}
      </div>

      <Scene>
        <svg viewBox="0 0 640 265" className="h-[245px] w-full bg-slate-50 sm:h-[295px]">
          {exId === 'ball' && (
            <g>
              <line x1="70" y1="194" x2="570" y2="194" stroke="#64748b" strokeWidth="4" strokeLinecap="round" />
              {trace && (
                <line x1="95" y1="176" x2="545" y2="176" stroke="#0f766e" strokeWidth="2.5" strokeDasharray="6 6" />
              )}
              <g transform={`translate(${ballX} 176) rotate(${ballSpinDeg})`}>
                <circle r="18" fill="#0ea5e9" stroke="#0369a1" strokeWidth="2.5" />
                <line x1="-18" y1="0" x2="18" y2="0" stroke="#ffffff" strokeWidth="2" />
                <line x1="0" y1="-18" x2="0" y2="18" stroke="#ffffff" strokeWidth="2" />
              </g>
            </g>
          )}

          {exId === 'merry' && (
            <g transform="translate(320 132)">
              {trace && (
                <circle r="86" fill="none" stroke="#0f766e" strokeWidth="2.5" strokeDasharray="6 6" />
              )}
              <circle r="86" fill="#fef3c7" fillOpacity="0.45" stroke="#d97706" strokeWidth="2" />
              {[0, 90, 180, 270].map((offset, idx) => {
                const rad = merryAngle + (offset * Math.PI) / 180;
                const sx = Math.cos(rad) * 86;
                const sy = Math.sin(rad) * 86;
                return (
                  <g key={offset}>
                    <line x1="0" y1="0" x2={sx} y2={sy} stroke="#94a3b8" strokeWidth="2.5" />
                    <circle cx={sx} cy={sy} r="13" fill={idx === 0 ? '#dc2626' : '#0ea5e9'} stroke="#1e293b" strokeWidth="1.5" />
                  </g>
                );
              })}
              <circle r="14" fill="#d97706" stroke="#78350f" strokeWidth="2" />
              <text x="155" y="-82" fontSize="11.5" fontWeight="700" fill="#0f766e">
                Turns: {repeatCount}
              </text>
            </g>
          )}

          {exId === 'swing' && (
            <g>
              <rect x="0" y="218" width="640" height="47" fill="#bbf7d0" />
              {/* A-frame swing stand */}
              <line x1="210" y1="218" x2="320" y2="42" stroke="#475569" strokeWidth="5" strokeLinecap="round" />
              <line x1="430" y1="218" x2="320" y2="42" stroke="#475569" strokeWidth="5" strokeLinecap="round" />
              {trace && (
                <path
                  d="M 244 176 Q 320 212 396 176"
                  fill="none"
                  stroke="#0f766e"
                  strokeWidth="2.5"
                  strokeDasharray="6 6"
                />
              )}
              <g transform={`translate(320 44) rotate(${swingDeg})`}>
                <line x1="0" y1="0" x2="0" y2="146" stroke="#334155" strokeWidth="2.5" />
                <rect x="-18" y="144" width="36" height="10" rx="4" fill="#f59e0b" stroke="#92400e" strokeWidth="1.5" />
                <circle cx="0" cy="132" r="11" fill="#0f766e" />
              </g>
              <text x="515" y="54" fontSize="11.5" fontWeight="700" fill="#0f766e">
                Repeats: {repeatCount}
              </text>
            </g>
          )}

          {exId === 'pendulum' && (
            <g>
              <rect x="260" y="24" width="120" height="214" rx="14" fill="#d97706" stroke="#78350f" strokeWidth="2.5" />
              <rect x="276" y="88" width="88" height="136" rx="8" fill="#fef3c7" stroke="#92400e" strokeWidth="1.5" />
              <circle cx="320" cy="56" r="22" fill="#ffffff" stroke="#78350f" strokeWidth="2" />
              {trace && (
                <path
                  d="M 272 192 Q 320 206 368 192"
                  fill="none"
                  stroke="#0f766e"
                  strokeWidth="2.5"
                  strokeDasharray="5 5"
                />
              )}
              <g transform={`translate(320 92) rotate(${pendDeg})`}>
                <line x1="0" y1="0" x2="0" y2="104" stroke="#475569" strokeWidth="3" />
                <circle cx="0" cy="108" r="14" fill="#f59e0b" stroke="#92400e" strokeWidth="2" />
              </g>
              <text x="500" y="54" fontSize="11.5" fontWeight="700" fill="#0f766e">
                Repeats: {repeatCount}
              </text>
            </g>
          )}
        </svg>
      </Scene>

      <div className="flex flex-wrap items-center justify-center gap-1.5">
        <Pill active={playing} onClick={() => setPlaying((v) => !v)}>
          <span className="inline-flex items-center gap-1">
            {playing ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
            {playing ? 'Pause' : 'Play'}
          </span>
        </Pill>
        <Pill active={trace} onClick={() => setTrace((v) => !v)}>
          Trace Path
        </Pill>
        <span className="mx-1 h-4 w-px bg-slate-200" />
        {MOTION_TYPES.map((m) => (
          <Pill key={m.id} active={Boolean(identified[m.id])} onClick={() => classify(m.id)}>
            {m.label} {identified[m.id] ? '✓' : ''}
          </Pill>
        ))}
      </div>
    </LabShell>
  );
}
