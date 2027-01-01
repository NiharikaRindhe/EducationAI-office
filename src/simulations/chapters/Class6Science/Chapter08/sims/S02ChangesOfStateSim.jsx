import { useState } from 'react';
import { clamp, useTick } from './labHooks';
import { LabShell, Pill, Scene } from './LabUI';

const PROCESSES = {
  melt: {
    id: 'melt',
    label: '1. Melt (Heat)',
    from: 'Ice (Solid)',
    to: 'Water (Liquid)',
    action: 'Apply Virtual Heat',
    note: 'Heating supplies energy so solid ice melts continuously into liquid water.',
  },
  freeze: {
    id: 'freeze',
    label: '2. Freeze (Cool)',
    from: 'Water (Liquid)',
    to: 'Ice (Solid)',
    action: 'Place in Freezer',
    note: 'Cooling removes heat so liquid water freezes into rigid ice cubes.',
  },
  boil: {
    id: 'boil',
    label: '3. Boil / Evaporate',
    from: 'Water (Liquid)',
    to: 'Water Vapour (Gas)',
    action: 'Heat Water',
    note: 'Heating turns water to invisible vapour! Just above, cooled tiny droplets appear as visible steam mist.',
  },
  condense: {
    id: 'condense',
    label: '4. Condense (Cool Lid)',
    from: 'Vapour (Gas)',
    to: 'Droplets (Liquid)',
    action: 'Hold Cool Lid',
    note: 'Invisible water vapour hits the cold steel lid and condenses back into visible liquid drops.',
  },
};

export function S02ChangesOfStateSim() {
  const t = useTick(true);
  const [procId, setProcId] = useState('melt');
  const [startT, setStartT] = useState(null);
  const [waxMode, setWaxMode] = useState(false);
  const [done, setDone] = useState({});

  const proc = PROCESSES[procId];
  const animFrac = startT !== null ? clamp((t - startT) / 1.8, 0, 1) : 0;
  const active = animFrac > 0.05;

  function chooseProc(id) {
    setProcId(id);
    setStartT(null);
  }

  function runProcess() {
    setStartT(t);
    setDone((prev) => ({ ...prev, [procId]: true }));
  }

  const completed = done.melt && done.freeze && done.boil && done.condense;

  const noteText = waxMode
    ? `Other substance example: Candle wax / coconut oil also melts cleanly on gentle warming and solidifies back when cooled!`
    : active
      ? proc.note
      : `Choose "${proc.action}" to watch ${proc.from} change to ${proc.to}.`;

  return (
    <LabShell
      question="How do heating and cooling change water from one state to another?"
      note={noteText}
      completed={completed}
    >
      <div className="flex flex-wrap justify-center gap-1.5">
        {Object.values(PROCESSES).map((p) => (
          <Pill key={p.id} active={!waxMode && procId === p.id} onClick={() => { setWaxMode(false); chooseProc(p.id); }}>
            {p.label} {done[p.id] ? '✓' : ''}
          </Pill>
        ))}
        <Pill active={waxMode} onClick={() => { setWaxMode((v) => !v); setStartT(t); }}>
          Extra: Wax Melt
        </Pill>
      </div>

      <Scene>
        <svg viewBox="0 0 640 245" className="h-[230px] w-full bg-slate-50 sm:h-[275px]">
          {waxMode ? (
            <g transform="translate(320 132)">
              <path d="M -68 24 L -56 64 H 56 L 68 24 Z" fill="#ffffff" stroke="#475569" strokeWidth="2.5" />
              {/* Candle wax softening into molten pool */}
              <rect
                x={-28 - animFrac * 18}
                y={-28 + animFrac * 54}
                width={56 + animFrac * 36}
                height={56 - animFrac * 40}
                rx="6"
                fill="#fef08a"
                stroke="#ca8a04"
                strokeWidth="2"
              />
              {/* Warm dish burner */}
              <path d="M -18 82 Q 0 62 18 82 Z" fill="#f97316" opacity={active ? 0.9 : 0.25} />
              <text y="-58" textAnchor="middle" fontSize="13" fontWeight="800" fill="#a16207">
                {animFrac > 0.7 ? 'Molten Liquid Wax (cool back to solidify)' : 'Solid Candle Wax'}
              </text>
            </g>
          ) : (
            <g transform="translate(320 136)">
              {/* Beaker / Pan */}
              <path d="M -78 -56 L -66 64 H 66 L 78 -56" fill="#ffffff" stroke="#475569" strokeWidth="2.5" />

              {procId === 'melt' && (
                <g>
                  {/* Water puddle rising as ice melts */}
                  <path
                    d={`M ${-68 - animFrac * 2} ${58 - animFrac * 44} H ${68 + animFrac * 2} L 64 61 H -64 Z`}
                    fill="#38bdf8"
                    opacity="0.72"
                  />
                  {/* Shrinking ice block */}
                  {animFrac < 0.95 && (
                    <rect
                      x={-26 * (1 - animFrac * 0.7)}
                      y={12 + animFrac * 28}
                      width={52 * (1 - animFrac * 0.7)}
                      height={46 * (1 - animFrac * 0.7)}
                      rx="5"
                      fill="#bae6fd"
                      stroke="#0284c7"
                      strokeWidth="2"
                    />
                  )}
                  <path d="M -16 86 Q 0 62 16 86 Z" fill="#f97316" opacity={active ? 0.9 : 0.25} />
                </g>
              )}

              {procId === 'freeze' && (
                <g>
                  {/* Cold freezer chamber frost */}
                  <rect x="-110" y="-76" width="220" height="156" rx="12" fill="none" stroke="#60a5fa" strokeWidth="2" strokeDasharray="6 4" opacity={active ? 0.9 : 0.25} />
                  <path d="M -68 6 H 68 L 64 61 H -64 Z" fill={animFrac > 0.75 ? '#bae6fd' : '#38bdf8'} opacity="0.8" />
                  {animFrac > 0.45 && (
                    <g opacity={clamp((animFrac - 0.4) * 2, 0, 1)}>
                      <rect x="-38" y="14" width="30" height="30" rx="4" fill="#e0f2fe" stroke="#0284c7" strokeWidth="2" />
                      <rect x="8" y="14" width="30" height="30" rx="4" fill="#e0f2fe" stroke="#0284c7" strokeWidth="2" />
                    </g>
                  )}
                </g>
              )}

              {procId === 'boil' && (
                <g>
                  <path d="M -70 4 H 70 L 64 61 H -64 Z" fill="#38bdf8" opacity="0.78" />
                  <path d="M -16 86 Q 0 62 16 86 Z" fill="#f97316" opacity={active ? 0.95 : 0.25} />
                  {active && (
                    <g>
                      {[0, 1, 2].map((b) => (
                        <circle
                          key={b}
                          cx={-26 + b * 26}
                          cy={56 - ((t * 48 + b * 14) % 48)}
                          r="4"
                          fill="#ffffff"
                          stroke="#0284c7"
                          strokeWidth="1.2"
                        />
                      ))}
                      {/* Invisible vapour label right at hot surface + visible droplets mist above! */}
                      <text x="98" y="-8" fontSize="11" fontWeight="700" fill="#0f766e">
                        Water vapour (invisible)
                      </text>
                      <line x1="68" y1="-12" x2="94" y2="-12" stroke="#0f766e" strokeWidth="1.2" strokeDasharray="3 2" />
                      {/* Rising droplets mist higher up */}
                      {[-24, 0, 24, -12, 14].map((mx, idx) => (
                        <circle
                          key={idx}
                          cx={mx + Math.sin(t * 2 + idx) * 6}
                          cy={-42 - ((t * 24 + idx * 9) % 34)}
                          r="6.5"
                          fill="#cbd5e1"
                          opacity="0.55"
                        />
                      ))}
                      <text x="98" y="-56" fontSize="11" fontWeight="700" fill="#475569">
                        Mist (tiny water droplets)
                      </text>
                    </g>
                  )}
                </g>
              )}

              {procId === 'condense' && (
                <g>
                  <path d="M -70 10 H 70 L 64 61 H -64 Z" fill="#38bdf8" opacity="0.72" />
                  {/* Cool Steel Lid lowering onto beaker */}
                  <g transform={`translate(0 ${active ? -58 : -88})`} style={{ transition: 'transform 400ms ease' }}>
                    <rect x="-88" y="-8" width="176" height="10" rx="4" fill="#94a3b8" stroke="#334155" strokeWidth="2" />
                    <rect x="-16" y="-20" width="32" height="12" rx="4" fill="#475569" />
                    {animFrac > 0.35 &&
                      [-46, -20, 6, 32, 52].map((dx, i) => (
                        <circle
                          key={i}
                          cx={dx}
                          cy={8 + ((animFrac > 0.7 ? (t * 24 + i * 7) % 16 : 0))}
                          r="4.2"
                          fill="#0284c7"
                        />
                      ))}
                  </g>
                  {active && (
                    <text x="0" y="-92" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#0369a1">
                      Invisible vapour cools on steel lid → Liquid drops!
                    </text>
                  )}
                </g>
              )}
            </g>
          )}
        </svg>
      </Scene>

      <div className="flex justify-center">
        <Pill active={active} onClick={runProcess}>
          {waxMode ? 'Heat Candle Wax' : proc.action}
        </Pill>
      </div>
    </LabShell>
  );
}
