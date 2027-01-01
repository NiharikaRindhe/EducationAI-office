import { useState } from 'react';
import matsyaYantraImg from '../assets/matsya_yantra.webp';
import { useSpringMotion, useTick } from './labHooks';
import { BarMagnetSVG, LabShell, Pill, Scene } from './LabUI';

const REQUIRED_STROKES = 4;

export function S05SimpleCompassSim() {
  const t = useTick(true);
  const [step, setStep] = useState('stroke'); // 'stroke' | 'float' | 'matsya'
  const [strokes, setStrokes] = useState(0);
  const [strokeAnim, setStrokeAnim] = useState({ active: false, startTime: 0 });
  const [testedPins, setTestedPins] = useState(false);
  const [floatType, setFloatType] = useState('cork');
  const [spinKick, setSpinKick] = useState(null);
  const [randomRestDeg, setRandomRestDeg] = useState(52);
  const [restObserved, setRestObserved] = useState(false);

  const isMagnetised = strokes >= REQUIRED_STROKES;
  const effectiveTarget = isMagnetised ? 0 : randomRestDeg;
  const floatMotion = useSpringMotion(effectiveTarget, 0.048, 0.91, spinKick);
  const floatAngle = floatMotion.angle;

  const strokeElapsed = strokeAnim.active ? t - strokeAnim.startTime : 99;
  const isAnimatingStroke = strokeAnim.active && strokeElapsed < 1.3;

  let magnetX = 165;
  let magnetY = 128;
  if (isAnimatingStroke) {
    const u = strokeElapsed / 1.3;
    if (u < 0.55) {
      const p = u / 0.55;
      magnetX = 165 + p * 270;
      magnetY = 148;
    } else {
      const p = (u - 0.55) / 0.45;
      magnetX = 435 - p * 270;
      magnetY = 148 - Math.sin(p * Math.PI) * 86;
    }
  }

  function doStroke() {
    if (isAnimatingStroke) return;
    setTestedPins(false);
    setStrokeAnim({ active: true, startTime: t });
    setStrokes((prev) => Math.min(REQUIRED_STROKES, prev + 1));
  }

  function openFloat() {
    setStep('float');
    if (isMagnetised) {
      setSpinKick((prev) => ({ id: (prev?.id || 0) + 1, offsetDeg: 112, velocity: 4.5 }));
      setRestObserved(true);
    }
  }

  function spinFloat() {
    if (isMagnetised) {
      setSpinKick((prev) => ({
        id: (prev?.id || 0) + 1,
        offsetDeg: (prev?.id || 0) % 2 === 0 ? 135 : -125,
        velocity: (prev?.id || 0) % 2 === 0 ? 6.5 : -6.5,
      }));
      setRestObserved(true);
    } else {
      setRandomRestDeg((prev) => (prev + 73) % 360);
    }
  }

  const completed = isMagnetised && restObserved;
  const noteText =
    step === 'matsya'
      ? 'Ancient Indian Matsya-yantra: a magnetised iron fish floating in oil pointed sailors North–South.'
      : step === 'stroke'
        ? isMagnetised
          ? 'Needle magnetised! Test with steel pins or float it in the water bowl.'
          : `Stroke the bar magnet in one direction along the needle and lift to return (${strokes}/${REQUIRED_STROKES}).`
        : isMagnetised
          ? 'The floating magnetised needle turns and settles North–South.'
          : 'Unmagnetised needle stops at any angle — stroke it in one direction first!';

  return (
    <LabShell
      question="How can a needle become a magnet and point north–south?"
      note={noteText}
      completed={completed}
    >
      <div className="flex flex-wrap justify-center gap-1.5">
        <Pill active={step === 'stroke'} onClick={() => setStep('stroke')}>
          1. Stroke Needle
        </Pill>
        <Pill active={step === 'float'} onClick={openFloat}>
          2. Float Compass
        </Pill>
        <Pill active={step === 'matsya'} onClick={() => setStep('matsya')}>
          Matsya-yantra
        </Pill>
      </div>

      <Scene>
        {step === 'stroke' && (
          <svg viewBox="0 0 640 275" className="h-[255px] w-full bg-slate-50 sm:h-[305px]">
            <rect x="0" y="192" width="640" height="83" fill="#e5caa4" />
            <line x1="0" y1="192" x2="640" y2="192" stroke="#b6905d" strokeWidth="2.5" />

            <path
              d="M 165 148 H 435 C 435 54, 165 54, 165 142"
              fill="none"
              stroke="#0f766e"
              strokeWidth="2"
              strokeDasharray="6 5"
              opacity="0.45"
            />
            <polygon points="310,148 298,142 298,154" fill="#0f766e" opacity="0.6" />

            <g transform="translate(300 183)">
              <path
                d="M -140 -5 H 112 L 146 0 L 112 5 H -140 A 5 5 0 0 1 -140 -5 Z"
                fill={isMagnetised ? '#94a3b8' : '#cbd5e1'}
                stroke="#334155"
                strokeWidth="1.8"
              />
              <ellipse cx="-126" cy="0" rx="8" ry="2.2" fill="#e5caa4" stroke="#475569" strokeWidth="1" />
              {Array.from({ length: 7 }, (_, i) => {
                const dx = -92 + i * 32;
                const aligned = i < Math.round((strokes / REQUIRED_STROKES) * 7);
                const rot = aligned ? 0 : ((i * 67 + 35) % 360) - 180;
                return (
                  <g key={i} transform={`translate(${dx} 0) rotate(${rot})`}>
                    <line x1="-8" y1="0" x2="6" y2="0" stroke={aligned ? '#dc2626' : '#64748b'} strokeWidth="1.8" />
                    <polygon points="8,0 3,-3 3,3" fill={aligned ? '#dc2626' : '#64748b'} />
                  </g>
                );
              })}
            </g>

            <g transform="translate(540 188)">
              {[0, 1, 2, 3].map((k) => {
                const attracted = testedPins && isMagnetised;
                const px = attracted ? -96 + (k % 2) * 14 : -22 + k * 14;
                const py = attracted ? -10 - Math.floor(k / 2) * 6 : -2;
                return (
                  <g key={k} transform={`translate(${px} ${py}) rotate(${attracted ? -18 + k * 12 : 10 * k})`}>
                    <line x1="-10" y1="0" x2="10" y2="0" stroke="#475569" strokeWidth="2.5" strokeLinecap="round" />
                    <circle cx="-10" cy="0" r="2.5" fill="#dc2626" />
                  </g>
                );
              })}
              <text x="0" y="24" textAnchor="middle" fontSize="11" fontWeight="700" fill="#475569">
                {testedPins ? (isMagnetised ? 'Pins stick!' : '0 pins') : 'Steel pins'}
              </text>
            </g>

            <BarMagnetSVG x={magnetX} y={magnetY} w={110} h={30} angle={-28} northRight={false} />

            <rect x="24" y="228" width="220" height="10" rx="5" fill="#ffffff" stroke="#cbd5e1" />
            <rect
              x="24"
              y="228"
              width={(strokes / REQUIRED_STROKES) * 220}
              height="10"
              rx="5"
              fill={isMagnetised ? '#059669' : '#0f766e'}
              style={{ transition: 'width 260ms ease' }}
            />
          </svg>
        )}

        {step === 'float' && (
          <svg viewBox="0 0 640 275" className="h-[255px] w-full bg-slate-50 sm:h-[305px]">
            <text x="320" y="22" textAnchor="middle" fontSize="12.5" fontWeight="800" fill="#dc2626">NORTH (N)</text>
            <text x="320" y="266" textAnchor="middle" fontSize="12.5" fontWeight="800" fill="#475569">SOUTH (S)</text>
            <text x="502" y="144" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#64748b">EAST (E)</text>
            <text x="138" y="144" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#64748b">WEST (W)</text>

            <circle cx="320" cy="140" r="106" fill="#e2e8f0" stroke="#64748b" strokeWidth="3" />
            <circle cx="320" cy="140" r="96" fill="#bae6fd" stroke="#38bdf8" strokeWidth="2" />
            {[0, 1].map((rIdx) => (
              <circle
                key={rIdx}
                cx="320"
                cy="140"
                r={40 + ((t * 18 + rIdx * 28) % 48)}
                fill="none"
                stroke="#ffffff"
                strokeWidth="1.5"
                opacity={0.55 - (((t * 18 + rIdx * 28) % 48) / 50) * 0.5}
              />
            ))}

            {isMagnetised && (
              <line x1="320" y1="42" x2="320" y2="238" stroke="#0f766e" strokeWidth="1.5" strokeDasharray="5 4" opacity="0.5" />
            )}

            <g transform={`translate(320 140) rotate(${floatAngle})`}>
              {floatType === 'cork' ? (
                <g>
                  <circle r="28" fill="#d97706" stroke="#92400e" strokeWidth="2" />
                  <circle r="22" fill="#f59e0b" opacity="0.55" />
                </g>
              ) : (
                <path d="M 0 -44 Q 26 -18 18 32 Q 0 44 -18 32 Q -26 -18 0 -44 Z" fill="#65a30d" stroke="#365314" strokeWidth="2" />
              )}
              <path d="M -4 -56 L 0 -70 L 4 -56 V 58 A 4 4 0 0 1 -4 58 Z" fill="#94a3b8" stroke="#1e293b" strokeWidth="1.5" />
              {isMagnetised && (
                <>
                  <polygon points="0,-70 -4,-52 4,-52" fill="#dc2626" />
                  <circle cx="0" cy="52" r="3.5" fill="#2563eb" />
                </>
              )}
            </g>
          </svg>
        )}

        {step === 'matsya' && (
          <div className="flex flex-col items-center justify-center bg-white p-4">
            <img
              src={matsyaYantraImg}
              alt="Matsya-yantra magnetised iron fish in oil"
              className="h-[220px] w-auto object-contain sm:h-[260px]"
              draggable={false}
            />
          </div>
        )}
      </Scene>

      {step === 'stroke' && (
        <div className="flex flex-wrap justify-center gap-2">
          <Pill active={false} onClick={doStroke} disabled={isAnimatingStroke}>
            Stroke One Way ({strokes}/{REQUIRED_STROKES})
          </Pill>
          <Pill active={testedPins} onClick={() => setTestedPins(true)}>
            Test Pins
          </Pill>
        </div>
      )}

      {step === 'float' && (
        <div className="flex flex-wrap justify-center gap-2">
          <Pill active={floatType === 'cork'} onClick={() => setFloatType('cork')}>Cork</Pill>
          <Pill active={floatType === 'leaf'} onClick={() => setFloatType('leaf')}>Leaf</Pill>
          <Pill active={false} onClick={spinFloat}>Spin &amp; Release</Pill>
        </div>
      )}
    </LabShell>
  );
}
