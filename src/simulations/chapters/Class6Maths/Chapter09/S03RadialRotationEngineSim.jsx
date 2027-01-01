import { useMemo, useState } from 'react';
import { LabShell, Pill, Scene, SliderControl } from '../Chapter01/sims/MathUI';
import { formatAngleFraction } from './ch09Configs';

const ROTOR_MODES = [
  { id: '2', label: '2 Equal', arms: [0, 180], order: 2 },
  { id: '3', label: '3 Equal', arms: [0, 120, 240], order: 3 },
  { id: '4', label: '4 Equal', arms: [0, 90, 180, 270], order: 4 },
  { id: '5', label: '5 Equal', arms: [0, 72, 144, 216, 288], order: 5 },
  { id: '6', label: '6 Equal', arms: [0, 60, 120, 180, 240, 300], order: 6 },
  { id: '7', label: '7 Equal', arms: Array.from({ length: 7 }, (_, i) => (i * 360) / 7), order: 7 },
  { id: 'alt', label: '60°/120°', arms: [0, 60, 180, 240], order: 2 },
  { id: 'unequal', label: 'Unequal', arms: [0, 80, 200], order: 1 },
  { id: 'circle', label: 'Circle', isCircle: true, order: Infinity },
];

export default function S03RadialRotationEngineSim() {
  const [rotorId, setRotorId] = useState('4');
  const [chiral, setChiral] = useState(false);
  const [angleDeg, setAngleDeg] = useState(90);

  const rotor = ROTOR_MODES.find((r) => r.id === rotorId) || ROTOR_MODES[2];

  const overlapAngles = useMemo(() => {
    if (rotor.isCircle) return [];
    return Array.from({ length: rotor.order }, (_, i) => ({
      label: formatAngleFraction(i + 1, rotor.order),
      deg: (360 * (i + 1)) / rotor.order,
    }));
  }, [rotor]);

  const isExactOverlap = useMemo(() => {
    if (rotor.isCircle) return true;
    const step = 360 / rotor.order;
    const mod = angleDeg % step;
    return Math.min(mod, step - mod) < 0.2 && angleDeg > 0;
  }, [rotor, angleDeg]);

  const matchedChip = overlapAngles.find((item) => Math.abs(item.deg - angleDeg) < 0.05);
  const angleDisplay = matchedChip
    ? matchedChip.label
    : `${Number.isInteger(angleDeg) ? angleDeg : angleDeg.toFixed(1)}°`;

  const renderArmGroup = (strokeColor, fillColor, opacity) => {
    if (rotor.isCircle) {
      return (
        <circle
          cx="140"
          cy="140"
          r="82"
          fill={fillColor}
          fillOpacity={opacity}
          stroke={strokeColor}
          strokeWidth="3"
        />
      );
    }
    return rotor.arms.map((deg, idx) => (
      <g key={idx} transform={`rotate(${deg} 140 140)`}>
        <line x1="140" y1="140" x2="140" y2="54" stroke={strokeColor} strokeWidth="3.5" strokeLinecap="round" />
        {chiral ? (
          <path d="M 140 54 L 166 70 L 140 82 Z" fill={fillColor} fillOpacity={opacity} stroke={strokeColor} strokeWidth="1.4" />
        ) : (
          <circle cx="140" cy="54" r="9" fill={fillColor} fillOpacity={opacity} stroke={strokeColor} strokeWidth="1.5" />
        )}
      </g>
    ));
  };

  return (
    <LabShell
      question="Why are positive overlap angles strictly integer multiples of 360° ÷ order — and why is 17° impossible?"
      note={
        rotor.isCircle
          ? 'Unmarked Circle: matches itself at EVERY angle (infinite rotational symmetry & infinite reflection lines). The dashed line is an angle tracker.'
          : rotor.id === '7'
            ? '7 equal arms → smallest match = 360° ÷ 7 = 51 3/7° (mixed fraction!). Tap any angle chip below to snap directly to it.'
            : rotor.id === 'unequal'
              ? 'Unequal gaps (80°, 120°, 160°): arms miss until 360° (Order 1 — 17° cannot divide 360° either!).'
              : `Order ${rotor.order} → matching positive angles: ${overlapAngles.map((a) => a.label).join(', ')}. Tap any chip to snap precisely!`
      }
    >
      {/* Single Clean Control Row */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-1.5">
          {ROTOR_MODES.map((m) => (
            <Pill
              key={m.id}
              active={rotorId === m.id}
              onClick={() => {
                setRotorId(m.id);
                setAngleDeg(m.isCircle ? 90 : 360 / m.order);
              }}
            >
              {m.label}
            </Pill>
          ))}
        </div>

        {!rotor.isCircle && (
          <Pill active={chiral} onClick={() => setChiral((c) => !c)}>
            {chiral ? 'Windmill Blades (Chiral)' : 'Round Blades'}
          </Pill>
        )}
      </div>

      <div className="py-1">
        <SliderControl
          label="Rotate Angle"
          value={angleDeg}
          min={0}
          max={360}
          step={1}
          displayValue={angleDisplay}
          onChange={setAngleDeg}
        />
      </div>

      <Scene>
        <div className="grid gap-4 md:grid-cols-[270px_1fr] md:items-center">
          <svg viewBox="0 0 280 280" className="mx-auto h-auto w-full max-w-[250px] select-none">
            {/* Ghost Original Outline */}
            {renderArmGroup('#cbd5e1', '#cbd5e1', 0.3)}

            {/* Rotating Copy */}
            <g transform={`rotate(${angleDeg} 140 140)`}>
              {renderArmGroup(
                isExactOverlap ? '#059669' : '#d97706',
                isExactOverlap ? '#10b981' : '#f59e0b',
                0.78
              )}
              <line x1="140" y1="140" x2="140" y2="38" stroke="#e11d48" strokeWidth="1.5" strokeDasharray="3,2" />
            </g>

            <circle cx="140" cy="140" r="6" fill="#0f172a" />

            {rotor.isCircle && (
              <g>
                <line x1="74" y1="258" x2="94" y2="258" stroke="#e11d48" strokeWidth="1.8" strokeDasharray="3,2" />
                <text x="100" y="262" fontSize="11" fontWeight="600" fill="#be123c">
                  Angle tracker
                </text>
              </g>
            )}
          </svg>

          <div className="space-y-3 text-xs">
            <div className="py-1">
              <div className="font-semibold text-slate-500">Order of Rotational Symmetry</div>
              <div className="mt-1 font-mono text-lg font-bold text-slate-900">
                {rotor.isCircle ? '∞ (Circle)' : rotor.order}
              </div>
            </div>

            <div className="border-t border-slate-100 pt-3">
              <div className="mb-1.5 font-semibold text-slate-700">
                Positive Match Angles (0° excluded):
              </div>
              {rotor.isCircle ? (
                <span className="inline-block rounded bg-emerald-100 px-2 py-0.5 font-mono font-bold text-emerald-900">
                  Every angle (Infinite order)
                </span>
              ) : (
                <div className="flex flex-wrap gap-1.5 font-mono">
                  {overlapAngles.map((ang) => {
                    const isActive = Math.abs(angleDeg - ang.deg) < 0.05;
                    return (
                      <button
                        key={ang.label}
                        type="button"
                        onClick={() => setAngleDeg(ang.deg)}
                        className={`cursor-pointer rounded px-2 py-0.5 font-bold transition ${
                          isActive
                            ? 'bg-emerald-600 text-white ring-2 ring-emerald-300'
                            : 'bg-emerald-100 text-emerald-900 hover:bg-emerald-200'
                        }`}
                      >
                        {ang.label}
                      </button>
                    );
                  })}
                </div>
              )}
              {!rotor.isCircle && rotor.order === 1 && (
                <p className="mt-1.5 text-[11px] text-slate-500">
                  Only 360° (no rotational symmetry)
                </p>
              )}
            </div>
          </div>
        </div>
      </Scene>
    </LabShell>
  );
}
