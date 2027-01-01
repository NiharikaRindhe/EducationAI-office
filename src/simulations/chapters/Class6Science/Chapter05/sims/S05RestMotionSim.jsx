import { useState } from 'react';
import { Pause, Play } from 'lucide-react';
import { useTick } from './labHooks';
import { LabShell, Pill, Scene } from './LabUI';

const OBSERVERS = {
  roadside: {
    id: 'roadside',
    label: 'Roadside Observer',
    deepaMotion: true,
    treeMotion: false,
    explain: 'From the roadside, the bus and Deepa change position with time → Deepa is IN MOTION.',
  },
  passenger: {
    id: 'passenger',
    label: 'Fellow Passenger',
    deepaMotion: false,
    treeMotion: true,
    explain: 'Inside the bus, Deepa stays in the same seat relative to her fellow passenger → Deepa is AT REST (while trees move past!).',
  },
  deepa: {
    id: 'deepa',
    label: 'Deepa (Self)',
    deepaMotion: false,
    treeMotion: true,
    explain: 'Taking Deepa/the bus as the reference point, seats stay fixed → AT REST, while roadside trees move past.',
  },
};

export function S05RestMotionSim() {
  const t = useTick(true);
  const [playing, setPlaying] = useState(true);
  const [observerId, setObserverId] = useState('roadside');
  const [answered, setAnswered] = useState({});
  const [feedback, setFeedback] = useState(null);

  const observer = OBSERVERS[observerId];
  const worldOffset = playing ? (t * 75) % 640 : 180;

  // In roadside frame: road/trees fixed, bus moves left-to-right.
  // In bus/passenger frame: bus stays centered at 320, trees & roadside person stream right-to-left.
  const isBusFrame = observerId !== 'roadside';
  const busX = isBusFrame ? 320 : ((worldOffset + 120) % 760) - 100;
  const roadShift = isBusFrame ? -worldOffset : 0;

  function chooseObserver(id) {
    setObserverId(id);
    setFeedback(null);
  }

  function submitState(saysInMotion) {
    const correct = playing ? saysInMotion === observer.deepaMotion : !saysInMotion;
    if (correct) {
      setAnswered((prev) => ({ ...prev, [observerId]: true }));
      setFeedback(
        playing
          ? observer.explain
          : 'With the bus stopped, Deepa is at rest relative to everyone! Play the bus to compare.'
      );
    } else {
      setFeedback(
        !playing
          ? 'Play the bus first, then observe whether Deepa changes position relative to the chosen observer!'
          : observer.deepaMotion
            ? 'Look at the distance between the roadside person and Deepa — it is changing!'
            : 'Look at Deepa and the fellow passenger — their distance inside the bus stays fixed!'
      );
    }
  }

  const answeredCount = Object.keys(answered).length;
  const completed = answeredCount >= 2;

  return (
    <LabShell
      question="When is an object at rest or in motion?"
      note={feedback || `${observer.label}: Watch if Deepa changes position with time, then choose At Rest or In Motion (${answeredCount}/2 observers).`}
      completed={completed}
    >
      <div className="flex flex-wrap justify-center gap-1.5">
        {Object.values(OBSERVERS).map((obs) => (
          <Pill key={obs.id} active={observerId === obs.id} onClick={() => chooseObserver(obs.id)}>
            {obs.label} {answered[obs.id] ? '✓' : ''}
          </Pill>
        ))}
      </div>

      <Scene>
        <svg viewBox="0 0 640 265" className="h-[245px] w-full bg-gradient-to-b from-sky-100 to-emerald-50 sm:h-[295px]">
          {/* Ground & Road */}
          <rect x="0" y="196" width="640" height="69" fill="#94a3b8" />
          <rect x="0" y="182" width="640" height="16" fill="#86efac" />

          {/* Moving or Fixed Roadside Trees & Roadside Observer */}
          {[90, 290, 490, 690].map((baseX, i) => {
            const x = (((baseX + roadShift) % 720) + 720) % 720 - 40;
            return (
              <g key={i} transform={`translate(${x} 182)`}>
                <rect x="-5" y="-44" width="10" height="44" fill="#78350f" />
                <circle cx="0" cy="-58" r="24" fill="#16a34a" />
                {i === 0 && (
                  <g transform="translate(36 0)">
                    <circle cx="0" cy="-32" r="7" fill="#fde68a" stroke="#78350f" strokeWidth="1.5" />
                    <line x1="0" y1="-25" x2="0" y2="-8" stroke="#1e293b" strokeWidth="3" />
                    <line x1="0" y1="-8" x2="-6" y2="0" stroke="#1e293b" strokeWidth="2.5" />
                    <line x1="0" y1="-8" x2="6" y2="0" stroke="#1e293b" strokeWidth="2.5" />
                    <text y="-44" textAnchor="middle" fontSize="9.5" fontWeight="700" fill={observerId === 'roadside' ? '#0f766e' : '#334155'}>
                      Roadside
                    </text>
                  </g>
                )}
              </g>
            );
          })}

          {/* Dashed road markings */}
          {Array.from({ length: 10 }, (_, idx) => {
            const lx = (((idx * 76 + roadShift) % 760) + 760) % 760 - 60;
            return <rect key={idx} x={lx} y="226" width="38" height="5" rx="2" fill="#ffffff" />;
          })}

          {/* Bus with Deepa and Fellow Passenger */}
          <g transform={`translate(${busX} 166)`}>
            <rect x="-112" y="-70" width="224" height="74" rx="14" fill="#f59e0b" stroke="#92400e" strokeWidth="2.5" />
            {/* Windows */}
            <rect x="-94" y="-56" width="54" height="32" rx="6" fill="#e0f2fe" stroke="#92400e" strokeWidth="1.5" />
            <rect x="-26" y="-56" width="54" height="32" rx="6" fill="#e0f2fe" stroke="#92400e" strokeWidth="1.5" />
            <rect x="42" y="-56" width="54" height="32" rx="6" fill="#e0f2fe" stroke="#92400e" strokeWidth="1.5" />

            {/* Fellow Passenger */}
            <circle cx="-66" cy="-36" r="8" fill="#fdba74" stroke="#7c2d12" strokeWidth="1.3" />
            <text x="-66" y="-76" textAnchor="middle" fontSize="9.5" fontWeight="700" fill={observerId === 'passenger' ? '#0f766e' : '#334155'}>
              Passenger
            </text>

            {/* Deepa */}
            <circle cx="2" cy="-36" r="8" fill="#fde68a" stroke="#78350f" strokeWidth="1.3" />
            <text x="2" y="-76" textAnchor="middle" fontSize="10" fontWeight="800" fill="#dc2626">
              Deepa
            </text>

            {/* Wheels */}
            {[-64, 64].map((wx) => (
              <g key={wx} transform={`translate(${wx} 8)`}>
                <circle r="15" fill="#1e293b" />
                <circle r="6" fill="#cbd5e1" />
              </g>
            ))}
          </g>

          {/* Reference Frame Badge */}
          <rect x="16" y="14" width="212" height="28" rx="14" fill="#ffffff" stroke="#cbd5e1" />
          <text x="122" y="32" textAnchor="middle" fontSize="11" fontWeight="800" fill="#0f766e">
            Viewpoint: {observer.label}
          </text>
        </svg>
      </Scene>

      <div className="flex flex-wrap items-center justify-center gap-2">
        <Pill active={playing} onClick={() => setPlaying((v) => !v)}>
          <span className="inline-flex items-center gap-1.5">
            {playing ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
            {playing ? 'Pause Bus' : 'Play Bus'}
          </span>
        </Pill>
        <span className="text-xs font-semibold text-slate-600">Deepa is:</span>
        <Pill active={false} onClick={() => submitState(false)}>At Rest</Pill>
        <Pill active={false} onClick={() => submitState(true)}>In Motion</Pill>
      </div>
    </LabShell>
  );
}
