import { useId, useState } from 'react';
import { clamp, easeOutCubic, useTick } from './labHooks';
import { LabDefs, LabShell, Pill, Scene, SliderRow } from './LabUI';

export function S04EvaporationSim() {
  const uid = useId();
  const t = useTick(true);
  const [setup, setSetup] = useState('saltOnly'); // 'saltOnly' | 'condenseWater'
  const [heatMethod, setHeatMethod] = useState('sun'); // 'sun' | 'virtualHeat'
  const [evapPct, setEvapPct] = useState(0);
  const [condensePct, setCondensePct] = useState(0);

  const waterLeft = clamp(1 - evapPct / 100, 0, 1);
  const crystalsVisible = evapPct >= 75;
  const didSalt = crystalsVisible;

  const condFrac = clamp(condensePct / 100, 0, 1);
  const condEase = easeOutCubic(condFrac);
  const didWater = condFrac >= 0.75;
  const completed = didSalt && didWater;

  const noteText =
    setup === 'saltOnly'
      ? crystalsVisible
        ? 'Water evaporated cleanly into air, leaving solid white salt crystals! Coastal salt pans work the same way.'
        : 'Textbook example (Salt solution): Increase evaporation to recover solid white salt crystals.'
      : didWater
        ? 'Vapour cooled along the tilted lid, condensed into droplets dripping straight into the recovery beaker, while salt remained behind!'
        : 'Virtual distillation setup: Heat salt water so vapour condenses off the cooled lid tip into the clean collection beaker.';

  return (
    <LabShell
      question="How can we recover salt, and how can we recover water too?"
      note={noteText}
      completed={completed}
    >
      <div className="flex flex-wrap justify-center gap-1.5">
        <Pill active={setup === 'saltOnly'} onClick={() => setSetup('saltOnly')}>
          1. Recover Salt Only {didSalt ? '✓' : ''}
        </Pill>
        <Pill active={setup === 'condenseWater'} onClick={() => setSetup('condenseWater')}>
          2. Recover Water &amp; Salt {didWater ? '✓' : ''}
        </Pill>
      </div>

      <Scene>
        {setup === 'saltOnly' ? (
          <svg viewBox="0 0 640 250" className="h-[235px] w-full sm:h-[280px]">
            <LabDefs prefix={uid} />
            <rect width="640" height="250" fill={heatMethod === 'sun' ? '#fffbeb' : '#f8fafc'} />

            {heatMethod === 'sun' && (
              <g transform="translate(532 50)">
                <circle r="24" fill="#facc15" />
                {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => (
                  <line
                    key={a}
                    x1="0"
                    y1="30"
                    x2="0"
                    y2="38"
                    stroke="#eab308"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    transform={`rotate(${a + t * 18})`}
                  />
                ))}
              </g>
            )}

            <g transform="translate(320 138)">
              {/* Tripod Stand & Wire Gauze under Virtual Spirit Lamp (Fig. 9.8) */}
              {heatMethod === 'virtualHeat' && (
                <g>
                  <line x1="-88" y1="20" x2="-104" y2="86" stroke="#475569" strokeWidth="4" />
                  <line x1="88" y1="20" x2="104" y2="86" stroke="#475569" strokeWidth="4" />
                  <rect x="-94" y="16" width="188" height="6" rx="2" fill="#64748b" />
                  {/* Spirit Lamp + Flickering Flame */}
                  <rect x="-26" y="66" width="52" height="20" rx="5" fill="#e2e8f0" stroke="#475569" strokeWidth="1.8" />
                  <path
                    d={`M -11 66 Q 0 ${38 - Math.sin(t * 14) * 4} 11 66 Z`}
                    fill={`url(#${uid}-flame)`}
                  />
                </g>
              )}

              {/* Porcelain Dish / Salt Pan */}
              <path d="M -104 -18 Q -98 22 0 24 Q 98 22 104 -18 Z" fill="#ffffff" stroke="#475569" strokeWidth="2.4" />
              <ellipse cx="0" cy="-18" rx="104" ry="12" fill="#f1f5f9" stroke="#475569" strokeWidth="1.6" />

              {waterLeft > 0.04 && (
                <ellipse
                  cx="0"
                  cy={-10 + (1 - waterLeft) * 18}
                  rx={88 * (0.35 + 0.65 * waterLeft)}
                  ry={11 * waterLeft}
                  fill={`url(#${uid}-water)`}
                />
              )}

              {/* Faceted Cubic Salt Crystals */}
              {evapPct >= 45 && (
                <g opacity={clamp((evapPct - 42) / 40, 0, 1)}>
                  {[
                    [-38, 8], [-22, 12], [-8, 6], [6, 13], [22, 8], [36, 11], [-14, 15], [14, 4],
                  ].map(([cx, cy], idx) => (
                    <g key={idx} transform={`translate(${cx} ${cy})`}>
                      <rect x="-4.5" y="-4.5" width="9" height="9" rx="1.5" fill="#ffffff" stroke="#64748b" strokeWidth="1.2" />
                      <line x1="-2" y1="-2" x2="2" y2="-2" stroke="#cbd5e1" strokeWidth="1.2" />
                    </g>
                  ))}
                </g>
              )}

              {/* Rising Invisible Vapour Arrows */}
              {evapPct > 8 && evapPct < 98 &&
                [-36, 0, 36].map((vx, i) => (
                  <path
                    key={i}
                    d={`M ${vx} -26 V ${-62 - ((t * 18 + i * 7) % 18)}`}
                    stroke="#0f766e"
                    strokeWidth="2"
                    strokeDasharray="3 3"
                  />
                ))}

              <text y="-78" textAnchor="middle" fontSize="12" fontWeight="800" fill="#0f766e">
                {crystalsVisible ? 'White salt crystals recovered!' : 'Salt solution in porcelain dish'}
              </text>
            </g>
          </svg>
        ) : (
          <svg viewBox="0 0 640 250" className="h-[235px] w-full sm:h-[280px]">
            <LabDefs prefix={uid} />
            <rect width="640" height="250" fill="#f8fafc" />

            {/* Left Heating Beaker */}
            <g transform="translate(185 154)">
              <path d="M -56 -56 L -46 42 H 46 L 56 -56" fill={`url(#${uid}-glass)`} stroke="#475569" strokeWidth="2.4" />
              {condFrac < 0.94 && (
                <path
                  d={`M -48 ${-18 + condEase * 48} H 48 L 44 39 H -44 Z`}
                  fill={`url(#${uid}-water)`}
                />
              )}
              {condFrac >= 0.4 && (
                <g opacity={clamp((condFrac - 0.35) * 2, 0, 1)}>
                  {[-24, -8, 8, 24].map((sx, i) => (
                    <rect key={i} x={sx} y="28" width="7" height="7" rx="1" fill="#ffffff" stroke="#475569" strokeWidth="1.1" />
                  ))}
                </g>
              )}
              {/* Flame beneath */}
              <rect x="-24" y="54" width="48" height="12" rx="3" fill="#475569" />
              <path
                d={`M -11 54 Q 0 ${condFrac > 0.05 ? 32 - Math.sin(t * 14) * 3 : 48} 11 54 Z`}
                fill={`url(#${uid}-flame)`}
              />
              <text y="82" textAnchor="middle" fontSize="11" fontWeight="700" fill="#334155">
                Salt stays in flask
              </text>
            </g>

            {/* Steam Rising into Sloped Condenser Plate */}
            {condFrac > 0.05 &&
              [-14, 4, 22].map((sx, i) => (
                <line
                  key={sx}
                  x1={185 + sx}
                  y1={96 - ((t * 28 + i * 9) % 24)}
                  x2={185 + sx}
                  y2={74 - ((t * 28 + i * 9) % 24)}
                  stroke="#0f766e"
                  strokeWidth="2"
                  strokeDasharray="3 2"
                  opacity="0.7"
                />
              ))}

            {/* Angled Cooled Steel Condenser Lid leading straight over Right Beaker Lip */}
            <g>
              <polygon points="145,54 446,112 443,121 142,63" fill={`url(#${uid}-steel)`} stroke="#334155" strokeWidth="2" />
              <text x="295" y="64" textAnchor="middle" fontSize="11" fontWeight="800" fill="#0284c7" transform="rotate(11 295 64)">
                Cooled Metal Lid (Condenser)
              </text>
            </g>

            {/* Dripping Water Drops falling straight from lower lid tip (442, 121) into Beaker at (445, 134..194) */}
            {condFrac > 0.08 &&
              [0, 1, 2].map((d) => (
                <circle
                  key={d}
                  cx={443}
                  cy={124 + ((t * 62 + d * 20) % 62)}
                  r="4"
                  fill="#0284c7"
                />
              ))}

            {/* Right Recovery Beaker centered directly under condenser drip tip */}
            <g transform="translate(445 158)">
              <path d="M -46 -36 L -38 38 H 38 L 46 -36" fill={`url(#${uid}-glass)`} stroke="#0f766e" strokeWidth="2.4" />
              {condFrac > 0.08 && (
                <path
                  d={`M -39 ${34 - condEase * 44} H 39 L 36 35 H -36 Z`}
                  fill={`url(#${uid}-water)`}
                />
              )}
              <text y="60" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#0f766e">
                Recovered Pure Water
              </text>
            </g>
          </svg>
        )}
      </Scene>

      {setup === 'saltOnly' ? (
        <div className="flex flex-col gap-1.5">
          <div className="flex justify-center gap-1.5">
            <Pill active={heatMethod === 'sun'} onClick={() => setHeatMethod('sun')}>
              Sun &amp; Air (Salt Pans)
            </Pill>
            <Pill active={heatMethod === 'virtualHeat'} onClick={() => setHeatMethod('virtualHeat')}>
              Virtual Spirit Lamp
            </Pill>
          </div>
          <SliderRow label="Evaporate" value={evapPct} min={0} max={100} onChange={setEvapPct} suffix="%" />
        </div>
      ) : (
        <SliderRow label="Boil & condense" value={condensePct} min={0} max={100} onChange={setCondensePct} suffix="%" />
      )}
    </LabShell>
  );
}
