import { useState } from 'react';
import { clamp, useTick } from './labHooks';
import { LabShell, Pill, Scene, SliderRow } from './LabUI';

export function S03EvapCondenseSim() {
  const t = useTick(true);
  const [tab, setTab] = useState('evap'); // 'evap' | 'condense'
  const [timeMin, setTimeMin] = useState(0); // 0..30 min evaporation
  const [flippedPlate, setFlippedPlate] = useState(false);

  const [glassType, setGlassType] = useState('cold'); // 'cold' | 'room'
  const [condMin, setCondMin] = useState(0); // 0..10 min
  const [wipedDry, setWipedDry] = useState(false);
  const [didEvap, setDidEvap] = useState(false);
  const [didCondense, setDidCondense] = useState(false);
  const [exampleScene, setExampleScene] = useState('glass'); // 'glass' | 'dew'

  const puddleFrac = clamp(1 - timeMin / 30, 0, 1);
  const dropCount = glassType === 'cold' && !wipedDry ? Math.round(clamp(condMin / 1.1, 0, 9)) : 0;

  function handleEvapTime(v) {
    setTimeMin(v);
    if (v >= 22) setDidEvap(true);
  }

  function handleCondenseTime(v) {
    setCondMin(v);
    setWipedDry(false);
    if (glassType === 'cold' && v >= 5) setDidCondense(true);
  }

  const completed = didEvap && didCondense;

  const noteText =
    tab === 'evap'
      ? flippedPlate
        ? 'Underside of steel plate is completely dry! Water did NOT seep through steel — it escaped as invisible water vapour.'
        : timeMin >= 25
          ? 'The wet patch evaporated into invisible vapour without boiling! Inspect underside to prove no seepage.'
          : 'Advance time under sunlight/room air to shrink the tablespoon of water on the steel plate.'
      : exampleScene === 'dew'
        ? 'Morning dew on leaves (and drops inside a cooking pot lid) form by condensation of invisible vapour on cool surfaces.'
        : glassType === 'room'
          ? 'Room-temperature dry comparison glass has NO outer droplets — confirming droplets do not seep from inside!'
          : condMin >= 5 && !wipedDry
            ? 'Outer droplets formed while inner water level stayed unchanged at the blue mark — air vapour condensed on the cold glass!'
            : 'Fill with ice water and advance time to 5+ min, then compare with a room-temperature glass.';

  return (
    <LabShell
      question="Where does puddle water go, and why do droplets form on a cold glass?"
      note={noteText}
      completed={completed}
    >
      <div className="flex flex-wrap justify-center gap-1.5">
        <Pill active={tab === 'evap'} onClick={() => setTab('evap')}>
          1. Evaporation (Plate) {didEvap ? '✓' : ''}
        </Pill>
        <Pill active={tab === 'condense'} onClick={() => setTab('condense')}>
          2. Condensation (Cold Glass) {didCondense ? '✓' : ''}
        </Pill>
      </div>

      <Scene>
        {tab === 'evap' ? (
          <svg viewBox="0 0 640 240" className="h-[225px] w-full bg-slate-50 sm:h-[265px]">
            {/* Warm sun rays */}
            <circle cx="536" cy="48" r="24" fill="#facc15" />
            <g transform="translate(320 144)">
              {flippedPlate ? (
                <g>
                  {/* Flipped underside steel surface */}
                  <ellipse cx="0" cy="0" rx="135" ry="28" fill="#cbd5e1" stroke="#475569" strokeWidth="2.5" />
                  <text y="6" textAnchor="middle" fontSize="12.5" fontWeight="800" fill="#0f766e">
                    Underside completely DRY (Zero seepage!)
                  </text>
                </g>
              ) : (
                <g>
                  {/* Steel plate */}
                  <ellipse cx="0" cy="14" rx="145" ry="30" fill="#e2e8f0" stroke="#475569" strokeWidth="2.5" />
                  <ellipse cx="0" cy="8" rx="122" ry="22" fill="#f8fafc" stroke="#94a3b8" strokeWidth="1.5" />
                  {/* Shrinking water patch */}
                  {puddleFrac > 0.04 && (
                    <ellipse
                      cx="0"
                      cy="9"
                      rx={86 * puddleFrac}
                      ry={14 * puddleFrac}
                      fill="#38bdf8"
                      opacity="0.82"
                    />
                  )}
                  {/* Subtle invisible vapour notation arrows rising */}
                  {timeMin > 0 && puddleFrac > 0 && (
                    <g opacity="0.75">
                      {[-32, 0, 32].map((vx, i) => (
                        <path
                          key={i}
                          d={`M ${vx} -12 V ${-42 - ((t * 14 + i * 6) % 16)}`}
                          stroke="#0f766e"
                          strokeWidth="1.8"
                          strokeDasharray="3 3"
                        />
                      ))}
                      <text y="-68" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#0f766e">
                        Water vapour escaping (invisible)
                      </text>
                    </g>
                  )}
                  <text y="68" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#334155">
                    {puddleFrac <= 0.05 ? 'Plate is completely dry!' : `Water left: ${Math.round(puddleFrac * 100)}%`}
                  </text>
                </g>
              )}
            </g>
          </svg>
        ) : (
          <svg viewBox="0 0 640 240" className="h-[225px] w-full bg-slate-50 sm:h-[265px]">
            {exampleScene === 'dew' ? (
              <g transform="translate(320 124)">
                <path d="M -120 26 Q -20 -64 130 -10 Q 10 80 -120 26 Z" fill="#4ade80" stroke="#15803d" strokeWidth="2.5" />
                {[
                  [-45, 4], [-10, -14], [32, -6], [68, 4], [-5, 16],
                ].map(([dx, dy], i) => (
                  <circle key={i} cx={dx} cy={dy} r="5.5" fill="#bae6fd" stroke="#0284c7" strokeWidth="1.5" />
                ))}
                <text y="76" textAnchor="middle" fontSize="12" fontWeight="800" fill="#166534">
                  Morning Dew on Cool Leaf (Air vapour condenses)
                </text>
              </g>
            ) : (
              <g transform="translate(320 128)">
                {/* Glass tumbler */}
                <path d="M -52 -68 L -40 72 H 40 L 52 -68 Z" fill="#ffffff" stroke="#475569" strokeWidth="2.5" />
                <path
                  d="M -47 -22 H 47 L 38 69 H -38 Z"
                  fill={glassType === 'cold' ? '#7dd3fc' : '#bae6fd'}
                  opacity="0.78"
                />
                {/* Permanent marker water level line (stays constant!) */}
                <line x1="-54" y1="-22" x2="-34" y2="-22" stroke="#0f766e" strokeWidth="3" />
                <text x="-60" y="-18" textAnchor="end" fontSize="10.5" fontWeight="700" fill="#0f766e">
                  Fixed water level
                </text>

                {glassType === 'cold' && (
                  <g>
                    <rect x="-24" y="-32" width="16" height="16" rx="3" fill="#ffffff" stroke="#0284c7" strokeWidth="1.4" />
                    <rect x="6" y="-28" width="16" height="16" rx="3" fill="#ffffff" stroke="#0284c7" strokeWidth="1.4" />
                  </g>
                )}

                {/* Outer condensed droplets */}
                {Array.from({ length: dropCount }, (_, idx) => {
                  const side = idx % 2 === 0 ? -1 : 1;
                  const dy = -10 + idx * 9;
                  return (
                    <circle
                      key={idx}
                      cx={side * (45 - Math.floor(idx / 3) * 1.5)}
                      cy={dy}
                      r="3.8"
                      fill="#0284c7"
                      stroke="#ffffff"
                      strokeWidth="0.8"
                    />
                  );
                })}

                <text y="-86" textAnchor="middle" fontSize="12" fontWeight="800" fill={glassType === 'cold' ? '#0369a1' : '#475569'}>
                  {glassType === 'cold'
                    ? dropCount > 0
                      ? `Ice-cold Glass: ${dropCount} outer droplets condensed from air!`
                      : 'Ice-cold Glass (Wait to form droplets)'
                    : 'Room-Temp Glass (Dry outside — no condensation)'}
                </text>
              </g>
            )}
          </svg>
        )}
      </Scene>

      {tab === 'evap' ? (
        <div className="flex flex-col gap-1.5">
          <SliderRow
            label="Time in air"
            value={timeMin}
            min={0}
            max={30}
            onChange={handleEvapTime}
            suffix=" min"
          />
          <div className="flex justify-center">
            <Pill active={flippedPlate} onClick={() => setFlippedPlate((v) => !v)}>
              {flippedPlate ? 'Show Top of Plate' : 'Inspect Underside'}
            </Pill>
          </div>
        </div>
      ) : (
        <div className="flex flex-col gap-1.5">
          {exampleScene === 'glass' && (
            <SliderRow
              label="Wait time"
              value={condMin}
              min={0}
              max={10}
              onChange={handleCondenseTime}
              suffix=" min"
            />
          )}
          <div className="flex flex-wrap justify-center gap-1.5">
            <Pill
              active={exampleScene === 'glass' && glassType === 'cold'}
              onClick={() => { setExampleScene('glass'); setGlassType('cold'); setWipedDry(false); }}
            >
              Cold Ice Glass
            </Pill>
            <Pill
              active={exampleScene === 'glass' && glassType === 'room'}
              onClick={() => { setExampleScene('glass'); setGlassType('room'); }}
            >
              Compare Dry Room Glass
            </Pill>
            {exampleScene === 'glass' && glassType === 'cold' && (
              <Pill active={wipedDry} onClick={() => setWipedDry((v) => !v)}>
                {wipedDry ? 'Show Droplets Again' : 'Wipe Outside Dry'}
              </Pill>
            )}
            <Pill active={exampleScene === 'dew'} onClick={() => setExampleScene('dew')}>
              Dew Example
            </Pill>
          </div>
        </div>
      )}
    </LabShell>
  );
}
