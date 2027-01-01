import { useState } from 'react';
import { clamp, useTick } from './labHooks';
import { LabShell, Pill, Scene } from './LabUI';

export function S01ThreeStatesSim() {
  const t = useTick(true);
  const [stateId, setStateId] = useState('solid'); // 'solid' | 'liquid' | 'gas'
  const [liquidInDish, setLiquidInDish] = useState(false);
  const [solidInDish, setSolidInDish] = useState(false);
  const [gasReleased, setGasReleased] = useState(false);
  const [gasStart, setGasStart] = useState(-10);
  const [showParticles, setShowParticles] = useState(false);
  const [seen, setSeen] = useState({ solid: true });

  const gasFrac = gasReleased ? clamp((t - gasStart) / 1.5, 0, 1) : 0;

  function chooseState(next) {
    setStateId(next);
    setSeen((prev) => ({ ...prev, [next]: true }));
  }

  function handleLiquidPour() {
    setLiquidInDish((v) => !v);
    setSeen((prev) => ({ ...prev, poured: true }));
  }

  function handleReleaseGas() {
    setGasReleased(true);
    setGasStart(t);
    setSeen((prev) => ({ ...prev, spread: true }));
  }

  const completed = Boolean(seen.solid && seen.liquid && seen.gas && (seen.poured || seen.spread) && showParticles);

  const noteText =
    stateId === 'solid'
      ? `Ice (Solid): Keeps its own fixed cube shape whether in a glass or wide dish. ${showParticles ? 'Particles are tightly packed.' : 'Toggle Particle View to inspect!'}`
      : stateId === 'liquid'
        ? `Water (Liquid · 200 mL): Flows and takes the container’s shape while volume stays 200 mL. ${showParticles ? 'Particles slide closely past one another.' : ''}`
        : gasReleased
          ? 'Water Vapour (Gas): Invisible vapour spreads to fill all available space with no fixed shape or volume (dots are an illustrative model).'
          : 'Click "Release Vapour" to watch gaseous water spread across the closed bell jar.';

  return (
    <LabShell
      question="How do ice, liquid water and water vapour differ?"
      note={noteText}
      completed={completed}
    >
      <div className="flex flex-wrap justify-center gap-1.5">
        <Pill active={stateId === 'solid'} onClick={() => chooseState('solid')}>
          1. Ice (Solid) {seen.solid ? '✓' : ''}
        </Pill>
        <Pill active={stateId === 'liquid'} onClick={() => chooseState('liquid')}>
          2. Water (Liquid) {seen.liquid ? '✓' : ''}
        </Pill>
        <Pill active={stateId === 'gas'} onClick={() => chooseState('gas')}>
          3. Water Vapour (Gas) {seen.gas ? '✓' : ''}
        </Pill>
        <Pill active={showParticles} onClick={() => setShowParticles((v) => !v)}>
          Particle View
        </Pill>
      </div>

      <Scene>
        <svg viewBox="0 0 640 245" className="h-[230px] w-full bg-slate-50 sm:h-[275px]">
          {stateId === 'solid' && (
            <g>
              {/* Tall glass (left) & Wide dish (right) */}
              <path d="M 130 90 L 142 198 H 222 L 234 90" fill="#ffffff" stroke="#475569" strokeWidth="2.4" />
              <path d="M 355 154 L 372 198 H 512 L 529 154" fill="#ffffff" stroke="#475569" strokeWidth="2.4" />
              <text x="182" y="218" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#475569">Narrow Tumbler</text>
              <text x="442" y="218" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#475569">Wide Dish</text>

              {/* Rigid Ice Cube keeps shape in either vessel */}
              <g transform={`translate(${solidInDish ? 442 : 182} ${solidInDish ? 174 : 174})`} style={{ transition: 'transform 450ms ease' }}>
                <rect x="-24" y="-22" width="48" height="44" rx="6" fill="#bae6fd" stroke="#0284c7" strokeWidth="2.4" />
                <polygon points="-24,-22 -14,-32 34,-32 24,-22" fill="#e0f2fe" stroke="#0284c7" strokeWidth="1.8" />
                <polygon points="24,-22 34,-32 34,12 24,22" fill="#7dd3fc" stroke="#0284c7" strokeWidth="1.8" />
                <text y="-42" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#0369a1">Fixed Shape</text>
              </g>
            </g>
          )}

          {stateId === 'liquid' && (
            <g>
              {/* Tall tumbler */}
              <path d="M 136 86 L 146 200 H 222 L 232 86" fill="#ffffff" stroke="#475569" strokeWidth="2.4" />
              {!liquidInDish ? (
                <path d="M 140 120 H 228 L 220 197 H 148 Z" fill="#38bdf8" opacity="0.72" />
              ) : (
                <path d="M 228 118 Q 290 126 364 172" fill="none" stroke="#38bdf8" strokeWidth="4" strokeDasharray="5 4" opacity="0.6" />
              )}

              {/* Wide flat bowl */}
              <path d="M 352 146 L 370 200 H 514 L 532 146" fill="#ffffff" stroke="#475569" strokeWidth="2.4" />
              {liquidInDish && (
                <path d="M 360 166 H 524 L 512 197 H 372 Z" fill="#38bdf8" opacity="0.72" />
              )}

              <text x="184" y="218" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#334155">
                Tall Glass ({!liquidInDish ? '200 mL' : 'Empty'})
              </text>
              <text x="442" y="218" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#334155">
                Wide Dish ({liquidInDish ? '200 mL · Wide shape' : 'Empty'})
              </text>
            </g>
          )}

          {stateId === 'gas' && (
            <g transform="translate(260 128)">
              {/* Sealed Bell Jar */}
              <path d="M -110 80 V -36 A 110 68 0 0 1 110 -36 V 80 Z" fill="#ffffff" stroke="#475569" strokeWidth="2.5" />
              <rect x="-120" y="78" width="240" height="10" rx="4" fill="#64748b" />
              {/* Warm dish at bottom */}
              <ellipse cx="0" cy="70" rx="46" ry="9" fill="#fed7aa" stroke="#c2410c" strokeWidth="1.8" />
              {/* Spreading gas model dots inside chamber (clearly noted as invisible in reality) */}
              {Array.from({ length: 14 }, (_, i) => {
                const spread = gasReleased ? gasFrac : 0.12;
                const ang = i * 1.9 + t * (gasReleased ? 0.9 : 0.3);
                const radX = (24 + (i % 4) * 20) * (0.2 + spread * 0.85);
                const riseY = 58 - spread * (28 + (i % 5) * 24) + Math.sin(t * 2 + i) * 5;
                return (
                  <circle
                    key={i}
                    cx={Math.cos(ang) * radX}
                    cy={riseY}
                    r="3.2"
                    fill="#0284c7"
                    opacity={gasReleased ? 0.52 : 0.28}
                  />
                );
              })}
              <text y="106" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0f766e">
                Vapour is invisible in reality — model dots show spreading
              </text>
            </g>
          )}

          {/* Particle Arrangement Inset */}
          {showParticles && (
            <g transform="translate(556 76)">
              <circle r="54" fill="#ffffff" stroke="#0f766e" strokeWidth="2.5" />
              <text y="-36" textAnchor="middle" fontSize="10" fontWeight="800" fill="#0f766e">
                {stateId === 'solid' ? 'Tight Solid' : stateId === 'liquid' ? 'Sliding Liquid' : 'Wide Gas'}
              </text>
              {stateId === 'solid' &&
                [-14, 0, 14].flatMap((px) =>
                  [-10, 4, 18].map((py) => (
                    <circle key={`${px}:${py}`} cx={px} cy={py} r="5.5" fill="#0284c7" />
                  ))
                )}
              {stateId === 'liquid' &&
                [
                  [-18, -8], [-2, -4], [14, -10],
                  [-14, 8], [2, 12], [18, 6],
                  [-4, 24], [12, 22],
                ].map(([px, py], i) => (
                  <circle
                    key={i}
                    cx={px + Math.sin(t * 2.5 + i) * 2.2}
                    cy={py + Math.cos(t * 2.2 + i) * 2}
                    r="5.2"
                    fill="#38bdf8"
                    stroke="#0369a1"
                    strokeWidth="1"
                  />
                ))}
              {stateId === 'gas' &&
                [
                  [-26, -16], [20, -14], [-8, 12], [28, 18], [-22, 24],
                ].map(([px, py], i) => (
                  <circle
                    key={i}
                    cx={px + Math.sin(t * 4 + i * 2) * 8}
                    cy={py + Math.cos(t * 3.5 + i) * 7}
                    r="4.5"
                    fill="#0d9488"
                  />
                ))}
            </g>
          )}
        </svg>
      </Scene>

      <div className="flex flex-wrap justify-center gap-1.5">
        {stateId === 'solid' && (
          <Pill active={solidInDish} onClick={() => setSolidInDish((v) => !v)}>
            {solidInDish ? 'Move to Tumbler' : 'Move to Wide Dish'}
          </Pill>
        )}
        {stateId === 'liquid' && (
          <Pill active={liquidInDish} onClick={handleLiquidPour}>
            {liquidInDish ? 'Pour Back to Tumbler' : 'Pour into Wide Dish'}
          </Pill>
        )}
        {stateId === 'gas' && (
          <Pill active={gasReleased} onClick={handleReleaseGas}>
            {gasReleased ? 'Vapour Spreads ✓' : 'Release Vapour'}
          </Pill>
        )}
      </div>
    </LabShell>
  );
}
