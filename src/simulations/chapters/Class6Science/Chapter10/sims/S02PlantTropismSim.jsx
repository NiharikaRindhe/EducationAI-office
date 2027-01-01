import { useId, useState } from 'react';
import { clamp, easeOutCubic } from './labHooks';
import { BioDefs, LabShell, Pill, Scene, SliderRow } from './LabUI';

function LeafPair({ x, y, scale, angle = 0 }) {
  if (scale <= 0.04) return null;
  return (
    <g transform={`translate(${x} ${y}) rotate(${angle}) scale(${scale})`}>
      <path
        d="M 0 0 C -6 -9 -17 -9 -20 -2 C -17 6 -6 6 0 0 Z"
        fill="#22c55e"
        stroke="#15803d"
        strokeWidth="1.2"
      />
      <path
        d="M 0 0 C 6 -9 17 -9 20 -2 C 17 6 6 6 0 0 Z"
        fill="#4ade80"
        stroke="#15803d"
        strokeWidth="1.2"
      />
      <line x1="0" y1="0" x2="-15" y2="-1.5" stroke="#15803d" strokeWidth="0.9" opacity="0.6" />
      <line x1="0" y1="0" x2="15" y2="-1.5" stroke="#15803d" strokeWidth="0.9" opacity="0.6" />
    </g>
  );
}

export function S02PlantTropismSim() {
  const uid = useId();
  const [setup, setSetup] = useState('upright'); // 'upright' | 'inverted' | 'lightBox'
  const [lightSide, setLightSide] = useState('right'); // 'right' | 'left'
  const [days, setDays] = useState(0); // 0..7 accelerated days
  const [waterOk, setWaterOk] = useState(true);
  const [seen, setSeen] = useState({ upright: false, inverted: false, lightBox: false });

  const u = easeOutCubic(clamp(days / 7, 0, 1)) * (waterOk ? 1 : 0);
  const leafScale = clamp((u - 0.12) / 0.88, 0, 1);
  const dir = lightSide === 'right' ? 1 : -1;

  function handleDays(v) {
    setDays(v);
    if (v >= 5 && waterOk) {
      setSeen((prev) => ({ ...prev, [setup]: true }));
    }
  }

  function chooseSetup(s) {
    setSetup(s);
    if (days >= 5 && waterOk) {
      setSeen((prev) => ({ ...prev, [s]: true }));
    }
  }

  const completed = seen.upright && seen.inverted && seen.lightBox;

  const noteText = !waterOk
    ? 'Without water wetting the blotting paper, seedlings cannot absorb moisture to grow!'
    : setup === 'upright'
      ? `Beaker A (Upright): Root grows downward into moisture while shoot grows upward (Day ${days}, accelerated).`
      : setup === 'inverted'
        ? 'Beaker B (Inverted): Even upside down, the root bends downward toward gravity while the shoot bends upward!'
        : `Beaker C (Side-Light Box, ${lightSide} hole): Inside the dark box, the shoot curves visibly toward the bright window while roots grow downward!`;

  return (
    <LabShell
      question="How do roots and shoots respond to gravity, water and directional light?"
      note={noteText}
      completed={completed}
    >
      <div className="flex flex-wrap justify-center gap-1.5">
        <Pill active={setup === 'upright'} onClick={() => chooseSetup('upright')}>
          A. Upright {seen.upright ? '✓' : ''}
        </Pill>
        <Pill active={setup === 'inverted'} onClick={() => chooseSetup('inverted')}>
          B. Inverted Seedling {seen.inverted ? '✓' : ''}
        </Pill>
        <Pill active={setup === 'lightBox'} onClick={() => chooseSetup('lightBox')}>
          C. Side-Light Box {seen.lightBox ? '✓' : ''}
        </Pill>
        <Pill active={waterOk} onClick={() => setWaterOk((v) => !v)}>
          Water Level: {waterOk ? 'Wet Paper' : 'Dry'}
        </Pill>
      </div>

      <Scene>
        <svg viewBox="0 0 640 256" className="h-[236px] w-full sm:h-[280px]">
          <defs>
            <linearGradient id={`${uid}-beam-right`} x1="1" y1="0" x2="0" y2="0.4">
              <stop offset="0%" stopColor="#fef08a" stopOpacity="0.92" />
              <stop offset="55%" stopColor="#fde047" stopOpacity="0.48" />
              <stop offset="100%" stopColor="#fde047" stopOpacity="0.06" />
            </linearGradient>
            <linearGradient id={`${uid}-beam-left`} x1="0" y1="0" x2="1" y2="0.4">
              <stop offset="0%" stopColor="#fef08a" stopOpacity="0.92" />
              <stop offset="55%" stopColor="#fde047" stopOpacity="0.48" />
              <stop offset="100%" stopColor="#fde047" stopOpacity="0.06" />
            </linearGradient>
          </defs>
          <BioDefs prefix={uid} />
          <rect width="640" height="256" fill={`url(#${uid}-sky)`} />
          <text x="320" y="20" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0f766e">
            Accelerated Growth · Day {days} of 7
          </text>

          {/* Gravity indicator arrow on left */}
          <g transform="translate(88 118)" opacity="0.68">
            <line x1="0" y1="-22" x2="0" y2="24" stroke="#475569" strokeWidth="2" strokeDasharray="3 2" />
            <polygon points="-5,20 5,20 0,29" fill="#475569" />
            <text x="0" y="-30" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#475569">
              Gravity
            </text>
          </g>

          {/* High-contrast dark cardboard light-box chamber */}
          {setup === 'lightBox' && (
            <g transform="translate(320 138)">
              <rect
                x="-168"
                y="-94"
                width="336"
                height="200"
                rx="8"
                fill="#1e293b"
                stroke="#b45309"
                strokeWidth="5"
              />
              {lightSide === 'right' ? (
                <g>
                  {/* Sun outside window */}
                  <circle cx="204" cy="-34" r="14" fill="#facc15" />
                  {/* Window cut-out */}
                  <rect x="163" y="-56" width="12" height="44" fill="#fef08a" stroke="#f59e0b" strokeWidth="1.5" />
                  {/* Bright high-contrast beam shining onto the seedling */}
                  <polygon
                    points="163,-56 -40,-6 -40,42 163,-12"
                    fill={`url(#${uid}-beam-right)`}
                  />
                  <text x="204" y="-8" textAnchor="middle" fontSize="9" fontWeight="700" fill="#b45309">
                    Light
                  </text>
                </g>
              ) : (
                <g>
                  <circle cx="-204" cy="-34" r="14" fill="#facc15" />
                  <rect x="-175" y="-56" width="12" height="44" fill="#fef08a" stroke="#f59e0b" strokeWidth="1.5" />
                  <polygon
                    points="-163,-56 40,-6 40,42 -163,-12"
                    fill={`url(#${uid}-beam-left)`}
                  />
                  <text x="-204" y="-8" textAnchor="middle" fontSize="9" fontWeight="700" fill="#b45309">
                    Light
                  </text>
                </g>
              )}
              <text x="0" y="96" textAnchor="middle" fontSize="9" fontWeight="700" fill="#cbd5e1">
                Dark Cardboard Box (Only one window open)
              </text>
            </g>
          )}

          {/* Beaker + blotting paper + germinating seedling */}
          <g transform="translate(320 152)">
            {/* Beaker glass */}
            <path
              d="M -56 -68 L -46 66 H 46 L 56 -68"
              fill={setup === 'lightBox' ? '#f8fafc' : `url(#${uid}-glass)`}
              fillOpacity={setup === 'lightBox' ? 0.14 : 1}
              stroke={setup === 'lightBox' ? '#94a3b8' : '#475569'}
              strokeWidth="2.4"
            />
            {waterOk && (
              <path d="M -48 34 H 48 L 44 63 H -44 Z" fill={`url(#${uid}-pond)`} />
            )}
            {/* Blotting paper strip */}
            <rect
              x="-24"
              y="-54"
              width="48"
              height="112"
              rx="2"
              fill={waterOk ? '#f8fafc' : '#e7e5e4'}
              stroke="#cbd5e1"
              strokeWidth="1.5"
            />
            {waterOk && (
              <text x="0" y="50" textAnchor="middle" fontSize="7.5" fontWeight="700" fill="#0369a1">
                WATER
              </text>
            )}

            {/* SETUP A: Upright */}
            {setup === 'upright' && (
              <g>
                {/* Root grows downward into moisture */}
                {u > 0.02 && (
                  <g>
                    <line x1="0" y1="0" x2="0" y2={8 + u * 36} stroke="#a8a29e" strokeWidth="3.5" strokeLinecap="round" />
                    {u > 0.45 && (
                      <g stroke="#a8a29e" strokeWidth="1.8" strokeLinecap="round">
                        <line x1="0" y1={18 + u * 8} x2={-10 * u} y2={26 + u * 10} />
                        <line x1="0" y1={22 + u * 12} x2={10 * u} y2={31 + u * 12} />
                      </g>
                    )}
                  </g>
                )}
                {/* Shoot grows upward */}
                {u > 0.02 && (
                  <line x1="0" y1="-8" x2="0" y2={-12 - u * 48} stroke="#16a34a" strokeWidth="4" strokeLinecap="round" />
                )}
                {/* Leaves scale strictly from 0 at Day 0 */}
                <LeafPair x={0} y={-12 - u * 48} scale={leafScale} />
                <ellipse cx="0" cy="-6" rx="9" ry="7" fill="#991b1b" stroke="#7f1d1d" strokeWidth="1.2" />
              </g>
            )}

            {/* SETUP B: Inverted Seedling */}
            {setup === 'inverted' && (
              <g>
                {/* Root originally pointed UP, bends downward! */}
                {u > 0.02 && (
                  <path
                    d={`M 0 -10 C 0 ${-24 - u * 4}, ${30 * u} ${-26 + u * 46}, ${24 * u} ${-10 + u * 54}`}
                    fill="none"
                    stroke="#a8a29e"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                  />
                )}
                {/* Shoot originally pointed DOWN, curves gracefully upward! */}
                {u > 0.02 && (
                  <path
                    d={`M 0 0 C 0 ${16 + u * 8}, ${-32 * u} ${18 - u * 60}, ${-24 * u} ${6 - u * 64}`}
                    fill="none"
                    stroke="#16a34a"
                    strokeWidth="4"
                    strokeLinecap="round"
                  />
                )}
                {/* Real curved leaf pair at tip of upward-bending shoot */}
                <LeafPair
                  x={-24 * u}
                  y={6 - u * 64}
                  scale={leafScale}
                  angle={-10}
                />
                <ellipse cx="0" cy="-6" rx="9" ry="7" fill="#991b1b" stroke="#7f1d1d" strokeWidth="1.2" />
                {u > 0.35 && (
                  <g fontSize="8.5" fontWeight="700">
                    <text x="-52" y="-38" textAnchor="end" fill="#15803d">Shoot ↑</text>
                    <text x="52" y="26" textAnchor="start" fill="#57534e">Root ↓</text>
                  </g>
                )}
              </g>
            )}

            {/* SETUP C: Side-Light Box */}
            {setup === 'lightBox' && (
              <g>
                {/* Root always straight down */}
                {u > 0.02 && (
                  <line x1="0" y1="0" x2="0" y2={8 + u * 36} stroke="#a8a29e" strokeWidth="3.4" strokeLinecap="round" />
                )}
                {/* Shoot bends strongly RIGHT or LEFT right into the incoming window beam */}
                {u > 0.02 && (
                  <path
                    d={`M 0 -8 C ${dir * 6 * u} -26, ${dir * 32 * u} -44, ${dir * 68 * u} ${-16 - u * 26}`}
                    fill="none"
                    stroke="#22c55e"
                    strokeWidth="4.4"
                    strokeLinecap="round"
                  />
                )}
                <LeafPair
                  x={dir * 68 * u}
                  y={-16 - u * 26}
                  scale={leafScale}
                  angle={dir * 34}
                />
                <ellipse cx="0" cy="-6" rx="9" ry="7" fill="#991b1b" stroke="#7f1d1d" strokeWidth="1.2" />
              </g>
            )}
          </g>
        </svg>
      </Scene>

      <div className="flex flex-col gap-1.5">
        <SliderRow label="Wait (days)" value={days} min={0} max={7} onChange={handleDays} displayValue={`Day ${days}`} />
        {setup === 'lightBox' && (
          <div className="flex justify-center gap-2">
            <Pill active={lightSide === 'left'} onClick={() => setLightSide('left')}>
              Open Left Hole
            </Pill>
            <Pill active={lightSide === 'right'} onClick={() => setLightSide('right')}>
              Open Right Hole
            </Pill>
          </div>
        )}
      </div>
    </LabShell>
  );
}
