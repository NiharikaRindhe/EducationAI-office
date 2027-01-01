import { useId, useState } from 'react';
import { clamp, easeOutCubic, useTick } from './labHooks';
import { BioDefs, LabShell, Pill, Scene, SliderRow } from './LabUI';

const POTS = [
  { id: 'A', label: 'Pot A · Dry Soil', air: true, water: 'None', sun: true, ok: false, sproutFactor: 0, soil: '#d6d3d1', desc: 'Dry (No water)' },
  { id: 'B', label: 'Pot B · Waterlogged', air: false, water: 'Excess', sun: true, ok: false, sproutFactor: 0, soil: '#78350f', desc: 'Flooded (No air)' },
  { id: 'C', label: 'Pot C · Moist (Dark)', air: true, water: 'Right', sun: false, ok: true, sproutFactor: 0.82, soil: '#92400e', desc: 'Sprouts! (Pale)' },
  { id: 'D', label: 'Pot D · Moist + Light', air: true, water: 'Right', sun: true, ok: true, sproutFactor: 1.0, soil: '#92400e', desc: 'Sprouts! (Green)' },
];

export function S01GerminationSim() {
  const uid = useId();
  const t = useTick(true);
  const [days, setDays] = useState(0); // 0..10 days (accelerated)
  const [tempState, setTempState] = useState('suitable'); // 'cold' | 'suitable' | 'hot'
  const [seedOpen, setSeedOpen] = useState(false);
  const [pickedPot, setPickedPot] = useState(null); // 'C' | 'D'
  const [condChecks, setCondChecks] = useState({});
  const [hint, setHint] = useState(null);

  const growthBase = easeOutCubic(clamp(days / 10, 0, 1));
  const tempAllow = tempState === 'suitable' ? 1 : 0;

  function toggleCond(name, ok) {
    if (!ok) {
      setHint('Bean seeds germinate in dark Pot C too! Sunlight helps green leaf growth later, not sprouting itself.');
      return;
    }
    setHint(null);
    setCondChecks((prev) => ({ ...prev, [name]: true }));
  }

  function handlePotClick(pot) {
    if (tempState !== 'suitable') {
      setHint(
        tempState === 'cold'
          ? 'At very cold temperature, seeds stay dormant and cannot germinate. Switch to Suitable Warmth!'
          : 'At excessive heat, seeds cannot germinate and stay dormant. Switch to Suitable Warmth!',
      );
      return;
    }
    if (days < 5) {
      setHint('Slide Wait (days) to Day 5 or higher first so you can observe which pots germinate!');
      return;
    }
    if (pot.id === 'C') {
      setPickedPot('C');
      setHint('Spot on! Dark Pot C sprouted too — proving germination needs water, air in soil, and suitable warmth (NOT light!). Its shoot stays pale without sun.');
    } else if (pot.id === 'D') {
      setPickedPot('D');
      setHint('Great! Pot D sprouted with water, air in soil, and suitable warmth — and sunlight keeps its leaves green. Notice dark Pot C also germinated!');
    } else if (pot.id === 'A') {
      setHint('Pot A has air and light, but its dry soil has no water — seeds cannot germinate without water.');
    } else {
      setHint('Pot B is flooded with water, pushing air out of the soil spaces — seeds need air to germinate!');
    }
  }

  const condReady = Boolean(condChecks.water && condChecks.air && condChecks.warmth);
  const completed = days >= 5 && tempState === 'suitable' && Boolean(pickedPot) && condReady;

  const skyFill =
    tempState === 'cold' ? '#dbeafe' : tempState === 'hot' ? '#ffedd5' : `url(#${uid}-sky)`;

  const noteText =
    hint ||
    (tempState !== 'suitable'
      ? `Temperature is ${tempState === 'cold' ? 'too cold (frosty)' : 'excessively hot'} — all seeds stay dormant (0 growth)! Switch to Suitable Warmth.`
      : days < 5
        ? 'Advance time across Pots A–D, inspect an opened bean seed, click Pot C or Pot D, and pick the 3 conditions.'
        : 'Both Pot C (dark) and Pot D (light) germinate because they have water + air in soil + suitable warmth!');

  return (
    <LabShell
      question="What does a seed need in order to germinate?"
      note={noteText}
      completed={completed}
    >
      <div className="flex flex-wrap justify-center gap-1.5">
        <Pill active={tempState === 'cold'} onClick={() => { setTempState('cold'); setHint(null); }}>
          Temp: Too Cold
        </Pill>
        <Pill active={tempState === 'suitable'} onClick={() => { setTempState('suitable'); setHint(null); }}>
          Temp: Suitable Warmth
        </Pill>
        <Pill active={tempState === 'hot'} onClick={() => { setTempState('hot'); setHint(null); }}>
          Temp: Too Hot
        </Pill>
        <Pill active={seedOpen} onClick={() => setSeedOpen((v) => !v)}>
          {seedOpen ? 'Hide Seed Anatomy' : 'Open Bean Seed'}
        </Pill>
      </div>

      <Scene>
        <svg viewBox="0 0 640 282" className="h-[250px] w-full sm:h-[296px]">
          <BioDefs prefix={uid} />
          <rect width="640" height="282" fill={skyFill} />

          {/* Subtle ambient temperature visuals */}
          {tempState === 'cold' && (
            <g opacity="0.55" fill="#3b82f6">
              {[58, 165, 290, 412, 540, 600].map((fx, i) => (
                <text
                  key={fx}
                  x={fx}
                  y={36 + ((t * 16 + i * 27) % 105)}
                  fontSize="13"
                  textAnchor="middle"
                >
                  ❄
                </text>
              ))}
            </g>
          )}
          {tempState === 'hot' && (
            <g stroke="#f97316" strokeWidth="2" strokeLinecap="round" fill="none" opacity="0.45">
              {[90, 220, 355, 495, 585].map((hx, i) => (
                <path
                  key={hx}
                  d={`M ${hx} 118 Q ${hx + Math.sin(t * 3 + i) * 5} 96 ${hx} 74 Q ${hx - Math.sin(t * 3 + i) * 5} 52 ${hx} 34`}
                />
              ))}
            </g>
          )}

          {/* Header status */}
          <text x="320" y="19" textAnchor="middle" fontSize="11" fontWeight="700" fill={tempState === 'cold' ? '#1d4ed8' : tempState === 'hot' ? '#c2410c' : '#0f766e'}>
            Accelerated time · Day {days} of 10 · {tempState === 'cold' ? 'Cold (Dormant)' : tempState === 'hot' ? 'Too Hot (Dormant)' : 'Warm (Active)'}
          </text>

          {/* Pots A-D placed low enough that top Seed Anatomy card never overlaps any pot or sprout */}
          {POTS.map((p, idx) => {
            const cx = 104 + idx * 144;
            const sproutH = growthBase * p.sproutFactor * tempAllow * 52;
            const isSelected = pickedPot === p.id;
            const showOutcome = days >= 5;
            const statusText =
              tempState !== 'suitable' && showOutcome
                ? 'Dormant (Temp)'
                : showOutcome
                  ? p.desc
                  : p.label.replace(/^Pot [A-D] · /, '');
            const leafScale = clamp((sproutH - 18) / 34, 0, 1);

            return (
              <g
                key={p.id}
                transform={`translate(${cx} 204)`}
                onClick={() => handlePotClick(p)}
                style={{ cursor: 'pointer' }}
              >
                {/* Dark cover box on Pot C */}
                {!p.sun && (
                  <g>
                    <path
                      d="M -52 12 V -74 H 52 V 12"
                      fill="#1e293b"
                      opacity="0.18"
                      stroke="#334155"
                      strokeWidth="1.5"
                      strokeDasharray="4 3"
                    />
                    <text x="0" y="-61" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#334155">
                      DARK COVER
                    </text>
                  </g>
                )}

                {/* Tiny sun beam on Pot D for clarity */}
                {p.id === 'D' && tempState === 'suitable' && (
                  <polygon points="36,-86 60,-86 24,-10 -24,-10" fill="#fde047" opacity="0.22" />
                )}

                {/* Pot body */}
                <path
                  d="M -40 -10 L -32 36 H 32 L 40 -10 Z"
                  fill={`url(#${uid}-pot)`}
                  stroke={isSelected ? '#059669' : '#7c2d12'}
                  strokeWidth={isSelected ? 3.5 : 2}
                />
                <ellipse cx="0" cy="-10" rx="40" ry="8" fill={p.soil} stroke="#451a03" strokeWidth="1.5" />

                {/* Soil air dots for aerated pots */}
                {p.air && (
                  <g fill="#fef3c7" opacity="0.5">
                    <circle cx="-18" cy="-10" r="1.4" />
                    <circle cx="14" cy="-8" r="1.2" />
                    <circle cx="24" cy="-12" r="1.1" />
                    <circle cx="-25" cy="-12" r="1" />
                  </g>
                )}

                {/* Flooded water on Pot B */}
                {p.id === 'B' && (
                  <g>
                    <ellipse cx="0" cy="-13" rx="39" ry="8.5" fill="#38bdf8" opacity="0.78" />
                    <ellipse cx="-8" cy="-14" rx="16" ry="2.2" fill="#e0f2fe" opacity="0.55" />
                  </g>
                )}

                {/* Bean seed */}
                <ellipse cx="0" cy="-10" rx="7.5" ry="4.2" fill={p.id === 'B' && days >= 5 && tempState === 'suitable' ? '#57534e' : '#991b1b'} />

                {/* Sprout */}
                {sproutH > 3 && (
                  <g>
                    <path
                      d={`M 0 -12 Q ${p.sun ? 2 : -4} ${-12 - sproutH * 0.55} 0 ${-12 - sproutH}`}
                      fill="none"
                      stroke={p.sun ? '#15803d' : '#eab308'}
                      strokeWidth="3.5"
                      strokeLinecap="round"
                    />
                    {leafScale > 0.05 && (
                      <g transform={`translate(0 ${-12 - sproutH + 3}) scale(${leafScale})`}>
                        <path
                          d="M 0 0 C -6 -9 -17 -9 -19 -2 C -16 5 -6 5 0 0 Z"
                          fill={p.sun ? '#22c55e' : '#fef08a'}
                          stroke={p.sun ? '#15803d' : '#ca8a04'}
                          strokeWidth="1"
                        />
                        <path
                          d="M 0 0 C 6 -9 17 -9 19 -2 C 16 5 6 5 0 0 Z"
                          fill={p.sun ? '#22c55e' : '#fef08a'}
                          stroke={p.sun ? '#15803d' : '#ca8a04'}
                          strokeWidth="1"
                        />
                      </g>
                    )}
                  </g>
                )}

                {/* Checkmark badge when selected */}
                {isSelected && (
                  <g transform="translate(34 -24)">
                    <circle r="9" fill="#059669" />
                    <path d="M -4 0 L -1 3 L 4.5 -3" fill="none" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </g>
                )}

                <text y="53" textAnchor="middle" fontSize="11" fontWeight="800" fill="#1e293b">
                  Pot {p.id}
                </text>
                <text
                  y="68"
                  textAnchor="middle"
                  fontSize="9.5"
                  fontWeight="600"
                  fill={
                    tempState !== 'suitable' && showOutcome
                      ? '#64748b'
                      : p.ok && showOutcome
                        ? '#059669'
                        : '#64748b'
                  }
                >
                  {statusText}
                </text>
              </g>
            );
          })}

          {/* Opened Bean Seed callout cleanly positioned at top center — never overlaps Pot D or Pot C */}
          {seedOpen && (
            <g transform={`translate(320 69) scale(${0.98 + 0.015 * Math.sin(t * 2.2)})`}>
              <rect
                x="-158"
                y="-40"
                width="316"
                height="80"
                rx="14"
                fill="#ffffff"
                stroke="#0f766e"
                strokeWidth="2"
              />
              <text x="0" y="-22" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#0f766e">
                Opened Bean Seed Anatomy (Inside the Coat)
              </text>
              {/* Cross-section bean */}
              <g transform="translate(-76 10)">
                <path
                  d="M -42 0 C -42 -22 18 -22 18 -4 C 18 14 -42 26 -42 0 Z"
                  fill="#fef3c7"
                  stroke="#991b1b"
                  strokeWidth="3.2"
                />
                {/* Embryo (plumule + radicle) */}
                <path
                  d="M -6 -2 Q 4 -12 10 -8 M -6 -2 Q -10 10 -17 13"
                  fill="none"
                  stroke="#16a34a"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
                <circle cx="-6" cy="-2" r="2.2" fill="#15803d" />
              </g>
              <g textAnchor="start" fontSize="9.2" fontWeight="700">
                <text x="-38" y="-3" fill="#991b1b">• Seed Coat (softens in water)</text>
                <text x="-38" y="11" fill="#15803d">• Embryo (baby shoot &amp; root)</text>
                <text x="-38" y="25" fill="#b45309">• Cotyledon (stored food)</text>
              </g>
            </g>
          )}
        </svg>
      </Scene>

      <div className="flex flex-col gap-1.5">
        <SliderRow label="Wait (days)" value={days} min={0} max={10} onChange={setDays} displayValue={`Day ${days}`} />
        <div className="flex flex-wrap items-center justify-center gap-1.5">
          <span className="text-xs font-semibold text-slate-500">3 Conditions:</span>
          <Pill active={Boolean(condChecks.water)} onClick={() => toggleCond('water', true)}>
            Water {condChecks.water ? '✓' : ''}
          </Pill>
          <Pill active={Boolean(condChecks.air)} onClick={() => toggleCond('air', true)}>
            Air in Soil {condChecks.air ? '✓' : ''}
          </Pill>
          <Pill active={Boolean(condChecks.warmth)} onClick={() => toggleCond('warmth', true)}>
            Suitable Warmth {condChecks.warmth ? '✓' : ''}
          </Pill>
          <Pill active={false} onClick={() => toggleCond('sun', false)}>
            Sunlight Only
          </Pill>
        </div>
      </div>
    </LabShell>
  );
}
