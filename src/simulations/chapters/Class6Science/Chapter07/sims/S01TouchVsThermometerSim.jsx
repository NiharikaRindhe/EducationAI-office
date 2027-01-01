import { useState } from 'react';
import { CalibratedThermometerSVG, LabShell, Pill, Scene } from './LabUI';

const BOWLS = [
  { id: 'A', label: 'A · Warm water', cx: 140, water: '#fed7aa', stroke: '#ea580c', tempC: 40 },
  { id: 'B', label: 'B · Tap (Lukewarm)', cx: 320, water: '#e0f2fe', stroke: '#0284c7', tempC: 25 },
  { id: 'C', label: 'C · Ice-cold water', cx: 500, water: '#bfdbfe', stroke: '#1d4ed8', tempC: 8 },
];

export function S01TouchVsThermometerSim() {
  const [step, setStep] = useState('start'); // 'start' | 'adapt' | 'dipB' | 'measure'
  const [measureTarget, setMeasureTarget] = useState('B');

  const activeBowl = BOWLS.find((b) => b.id === measureTarget) || BOWLS[1];
  const adapted = step === 'adapt' || step === 'dipB' || step === 'measure';
  const dippedB = step === 'dipB' || step === 'measure';
  const measured = step === 'measure';
  const completed = adapted && dippedB && measured;

  const noteText =
    step === 'start'
      ? 'Can touch judge hotness? First dip your Right hand in Warm A and Left hand in Cold C.'
      : step === 'adapt'
        ? 'Your hands adapted to Warm (A) and Ice-cold (C). Now move BOTH hands into Tap water B!'
        : step === 'dipB'
          ? 'Same 25 °C tap water in B feels COOL to the warm-adapted hand and WARM to the cold-adapted hand!'
          : `Example thermometer reading: Container ${activeBowl.id} = ${activeBowl.tempC}.0 °C. A thermometer gives one reliable reading!`;

  return (
    <LabShell question="Can our sense of touch tell the true temperature?" note={noteText} completed={completed}>
      <div className="flex flex-wrap justify-center gap-1.5">
        <Pill active={step === 'adapt'} onClick={() => setStep('adapt')}>
          1. Dip Hands in A &amp; C {adapted ? '✓' : ''}
        </Pill>
        <Pill active={step === 'dipB'} disabled={step === 'start'} onClick={() => setStep('dipB')}>
          2. Move Both to B {dippedB ? '✓' : ''}
        </Pill>
        <Pill active={step === 'measure'} disabled={!dippedB} onClick={() => setStep('measure')}>
          3. Measure with Thermometer {measured ? '✓' : ''}
        </Pill>
      </div>

      <Scene>
        <svg viewBox="0 0 640 245" className="h-[230px] w-full bg-slate-50 sm:h-[275px]">
          {BOWLS.map((b) => (
            <g key={b.id} transform={`translate(${b.cx} 175)`}>
              {/* Container bowl */}
              <path d="M -56 -48 L -44 36 H 44 L 56 -48 Z" fill="#ffffff" stroke="#475569" strokeWidth="2.5" />
              <path d="M -52 -24 H 52 L 42 33 H -42 Z" fill={b.water} opacity="0.88" />
              {b.id === 'C' && (
                <g>
                  <rect x="-24" y="-22" width="12" height="12" rx="2" fill="#ffffff" stroke="#60a5fa" strokeWidth="1.2" />
                  <rect x="6" y="-20" width="12" height="12" rx="2" fill="#ffffff" stroke="#60a5fa" strokeWidth="1.2" />
                </g>
              )}
              {b.id === 'A' && (
                <path d="M -18 -40 Q -14 -52 -18 -62 M 12 -40 Q 16 -52 12 -62" fill="none" stroke="#f97316" strokeWidth="2" opacity="0.7" />
              )}
              <text y="54" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#1e293b">
                {b.label}
              </text>
            </g>
          ))}

          {/* Right hand (adapted in Warm A) & Left hand (adapted in Cold C) */}
          <g
            transform={`translate(${step === 'start' ? 140 : step === 'adapt' ? 140 : 292} ${step === 'start' ? 76 : 148})`}
            style={{ transition: 'transform 450ms ease' }}
          >
            <rect x="-14" y="-28" width="28" height="32" rx="8" fill="#fdba74" stroke="#9a3412" strokeWidth="1.8" />
            <text y="-34" textAnchor="middle" fontSize="10" fontWeight="700" fill="#9a3412">
              {dippedB ? 'Feels COOL!' : 'Right hand'}
            </text>
          </g>

          <g
            transform={`translate(${step === 'start' ? 500 : step === 'adapt' ? 500 : 348} ${step === 'start' ? 76 : 148})`}
            style={{ transition: 'transform 450ms ease' }}
          >
            <rect x="-14" y="-28" width="28" height="32" rx="8" fill="#fed7aa" stroke="#9a3412" strokeWidth="1.8" />
            <text y="-34" textAnchor="middle" fontSize="10" fontWeight="700" fill="#1d4ed8">
              {dippedB ? 'Feels WARM!' : 'Left hand'}
            </text>
          </g>

          {/* Thermometer dipped into selected bowl on step 3 */}
          {measured && (
            <g>
              <CalibratedThermometerSVG
                x={activeBowl.cx}
                y={22}
                height={120}
                minT={0}
                maxT={60}
                temp={activeBowl.tempC}
                majorStep={20}
                minorStep={10}
              />
              <rect x={activeBowl.cx - 42} y="6" width="84" height="22" rx="11" fill="#0f766e" />
              <text x={activeBowl.cx} y="21" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#ffffff">
                {activeBowl.tempC}.0 °C
              </text>
            </g>
          )}
        </svg>
      </Scene>

      {measured && (
        <div className="flex flex-wrap justify-center gap-1.5">
          <span className="self-center text-xs font-semibold text-slate-500">Check container:</span>
          {BOWLS.map((b) => (
            <Pill key={b.id} active={measureTarget === b.id} onClick={() => setMeasureTarget(b.id)}>
              {b.id} ({b.tempC} °C)
            </Pill>
          ))}
        </div>
      )}
    </LabShell>
  );
}
