// Class 7 Science Chapter 7 — Radiation, Combined Modes & Water Cycle Sims (S17–S24)
import {
  LabCanvas,
  StatusPill,
  NoteFooter,
  HeatArrow,
  WavyRay,
  SimpleSun,
} from './HeatPrimitives';
import ScenePhoto from '../../shared/ScenePhoto';
import { SCENE_PHOTOS } from '../../shared/scenePhotos';

function MiniCoast({ x, y, w, h, night }) {
  return (
    <g transform={`translate(${x}, ${y})`}>
      <rect x="0" y="0" width={w} height={h} rx="12" fill={night ? '#0f172a' : '#e0f2fe'} stroke="#cbd5e1" strokeWidth="1.5" />
      <text x={w / 2} y="24" textAnchor="middle" fill={night ? '#fef08a' : '#0369a1'} fontSize="12" fontWeight="700">
        {night ? 'Night: Land Breeze' : 'Day: Sea Breeze'}
      </text>
      {night ? (
        <g>
          <circle cx={34} cy={36} r="11" fill="#fef08a" />
          <circle cx={39} cy={32} r="9" fill="#0f172a" />
        </g>
      ) : (
        <SimpleSun x={38} y={40} r={12} />
      )}
      {/* Land & Sea */}
      <rect x="0" y={h - 54} width={w / 2} height="54" rx="0" fill={night ? '#475569' : '#f59e0b'} />
      <rect x={w / 2} y={h - 50} width={w / 2} height="50" rx="0" fill={night ? '#0284c7' : '#38bdf8'} />
      <text x={w * 0.25} y={h - 22} textAnchor="middle" fill={night ? '#e2e8f0' : '#7c2d12'} fontSize="10.5" fontWeight="700">
        {night ? 'Cooler Land' : 'Warmer Land'}
      </text>
      <text x={w * 0.75} y={h - 22} textAnchor="middle" fill="#f0f9ff" fontSize="10.5" fontWeight="700">
        {night ? 'Warmer Sea' : 'Cooler Sea'}
      </text>
      {/* Circulation */}
      {!night ? (
        <>
          <HeatArrow x1={w * 0.24} y1={h - 62} x2={w * 0.24} y2={62} color="#ef4444" strokeWidth={2.5} />
          <HeatArrow x1={w * 0.30} y1={58} x2={w * 0.72} y2={58} color="#f97316" strokeWidth={2.2} />
          <HeatArrow x1={w * 0.76} y1={66} x2={w * 0.76} y2={h - 62} color="#0284c7" strokeWidth={2.2} />
          <HeatArrow x1={w * 0.72} y1={h - 66} x2={w * 0.30} y2={h - 66} color="#0284c7" strokeWidth={3} />
        </>
      ) : (
        <>
          <HeatArrow x1={w * 0.76} y1={h - 62} x2={w * 0.76} y2={62} color="#fb923c" strokeWidth={2.5} />
          <HeatArrow x1={w * 0.72} y1={58} x2={w * 0.30} y2={58} color="#fbbf24" strokeWidth={2.2} />
          <HeatArrow x1={w * 0.24} y1={66} x2={w * 0.24} y2={h - 62} color="#38bdf8" strokeWidth={2.2} />
          <HeatArrow x1={w * 0.30} y1={h - 66} x2={w * 0.72} y2={h - 66} color="#38bdf8" strokeWidth={3} />
        </>
      )}
    </g>
  );
}

/* S17 — Coastal Day and Night Explorer */
export function Sim17CoastalExplorer({ preset = 'both' }) {
  return (
    <LabCanvas showBench={false}>
      {preset === 'both' ? (
        <>
          <ScenePhoto src={SCENE_PHOTOS.coastDay} x={28} y={48} w={278} h={214} />
          <text x="167" y="286" textAnchor="middle" fill="#0f172a" fontSize="12" fontWeight="700">Day: sea breeze</text>
          <MiniCoast x={334} y={40} w={278} h={262} night />
        </>
      ) : preset === 'night' ? (
        <MiniCoast x={78} y={32} w={484} h={278} night />
      ) : (
        <>
          <ScenePhoto src={SCENE_PHOTOS.coastDay} x={78} y={48} w={484} h={230} />
          <text x="320" y="296" textAnchor="middle" fill="#0f172a" fontSize="12" fontWeight="700">Daytime coast: land warms faster than the sea</text>
        </>
      )}
      <NoteFooter text="Fig. 7.7: Surface breeze reverses between day (sea → land) and night (land → sea)." />
    </LabCanvas>
  );
}

/* S18 — Feel the Heat from a Fireplace */
export function Sim18FireplaceRadiation({ preset = 'on' }) {
  const on = preset === 'on';
  return (
    <LabCanvas>
      <ScenePhoto src={SCENE_PHOTOS.fireplace} x={48} y={78} w={196} h={196} opacity={on ? 1 : 0.55} />
      {on && (
        <g>
          <WavyRay x1={248} y1={176} x2={410} y2={156} color="#ea580c" amp={4.5} cycles={6} />
          <WavyRay x1={252} y1={198} x2={410} y2={196} color="#f97316" amp={4.5} cycles={6} />
          <WavyRay x1={248} y1={222} x2={410} y2={230} color="#f59e0b" amp={4} cycles={6} />
          <text x="328" y="142" textAnchor="middle" fill="#c2410c" fontSize="11.5" fontWeight="700">Heat Radiation</text>
        </g>
      )}
      {/* Person */}
      <circle cx="476" cy="172" r="24" fill={on ? '#fdba74' : '#fed7aa'} stroke="#9a3412" strokeWidth="1.5" />
      <path d="M 448 202 Q 476 194 504 202 L 510 264 L 442 264 Z" fill="#0f766e" />
      <line x1="448" y1="224" x2="416" y2="236" stroke="#0f766e" strokeWidth="10" strokeLinecap="round" />
      <circle cx="414" cy="236" r="6" fill={on ? '#fb923c' : '#fed7aa'} />
      <rect x="442" y="264" width="68" height="14" rx="5" fill="#78350f" />
      <line x1="454" y1="278" x2="454" y2="322" stroke="#78350f" strokeWidth="6" />
      <line x1="498" y1="278" x2="498" y2="322" stroke="#78350f" strokeWidth="6" />
      <StatusPill x={320} y={42} text={on ? 'Warmth Reaches Person by Radiation' : 'Fireplace Off — No Radiated Warmth'} tone={on ? 'orange' : 'slate'} width={268} />
      <NoteFooter text="Radiation travels straight outward without touching the fire (convection also warms room air)." />
    </LabCanvas>
  );
}

/* S19 — Heat from the Sun to Earth */
export function Sim19SunToEarth({ preset = 'radiate' }) {
  const active = preset === 'radiate';
  return (
    <LabCanvas showBench={false}>
      <rect x="24" y="20" width="592" height="296" rx="18" fill="#0f172a" />
      {/* Stars */}
      {[[220, 62], [290, 96], [360, 54], [430, 88], [260, 260], [380, 274], [315, 226], [490, 60]].map(([sx, sy], i) => (
        <circle key={i} cx={sx} cy={sy} r="1.8" fill="#e2e8f0" opacity="0.7" />
      ))}
      <SimpleSun x={112} y={168} r={46} />
      <text x="112" y="244" textAnchor="middle" fill="#fde047" fontSize="12.5" fontWeight="700">Sun</text>

      {/* Empty space label */}
      <rect x="234" y="106" width="168" height="26" rx="13" fill="#1e293b" stroke="#475569" />
      <text x="318" y="123" textAnchor="middle" fill="#cbd5e1" fontSize="10.5" fontWeight="600">Empty Space (No Medium)</text>

      {active && (
        <g>
          <WavyRay x1={174} y1={146} x2={458} y2={156} color="#fbbf24" amp={5} cycles={7} strokeWidth={2.5} />
          <WavyRay x1={178} y1={168} x2={456} y2={168} color="#f97316" amp={5} cycles={7} strokeWidth={2.8} />
          <WavyRay x1={174} y1={190} x2={458} y2={182} color="#fbbf24" amp={5} cycles={7} strokeWidth={2.5} />
        </g>
      )}

      {/* Earth */}
      <circle cx="516" cy="168" r="46" fill="#0284c7" stroke="#38bdf8" strokeWidth="2.5" />
      <path d="M 494 148 Q 518 136 534 156 Q 544 176 520 192 Q 496 188 494 148 Z" fill="#22c55e" />
      <text x="516" y="244" textAnchor="middle" fill="#7dd3fc" fontSize="12.5" fontWeight="700">Earth</text>

      <StatusPill x={320} y={44} text={active ? 'Radiation Travels Across Vacuum of Space' : 'No Air or Solid Between Sun & Earth'} tone={active ? 'amber' : 'slate'} width={286} />
      <NoteFooter text="Unlike conduction and convection, radiation needs no material medium (not to scale)." />
    </LabCanvas>
  );
}

function ShirtCard({ x, dark }) {
  return (
    <g transform={`translate(${x}, 76)`}>
      <rect x="0" y="0" width="218" height="222" rx="16" fill={dark ? '#fff7ed' : '#f0f9ff'} stroke={dark ? '#fdba74' : '#bae6fd'} strokeWidth="1.5" />
      <SimpleSun x={44} y={44} r={16} />
      {/* Incoming rays */}
      <WavyRay x1={68} y1={48} x2={108} y2={92} color="#f59e0b" amp={3} cycles={3} />
      {/* Shirt silhouette */}
      <path
        d="M 74 96 L 94 84 L 124 84 L 144 96 L 164 122 L 144 134 L 136 122 L 136 176 L 82 176 L 82 122 L 74 134 L 54 122 Z"
        fill={dark ? '#1e293b' : '#f8fafc'}
        stroke={dark ? '#0f172a' : '#64748b'}
        strokeWidth="2"
      />
      {dark ? (
        <>
          <text x="109" y="136" textAnchor="middle" fill="#fed7aa" fontSize="10" fontWeight="700">Absorbs more</text>
          <StatusPill x={109} y={198} text="Dark: Warmer (Winter)" tone="orange" width={166} />
        </>
      ) : (
        <>
          <WavyRay x1={134} y1={108} x2={182} y2={62} color="#38bdf8" amp={3} cycles={3} />
          <text x="109" y="136" textAnchor="middle" fill="#0369a1" fontSize="10" fontWeight="700">Reflects more</text>
          <StatusPill x={109} y={198} text="Light: Cooler (Summer)" tone="sky" width={166} />
        </>
      )}
    </g>
  );
}

/* S20 — Light vs Dark-Coloured Clothes */
export function Sim20LightDarkClothes({ preset = 'both' }) {
  return (
    <LabCanvas showBench={false}>
      <text x="320" y="42" textAnchor="middle" fill="#334155" fontSize="13" fontWeight="700">Matched Fabrics Under Equal Sunlight</text>
      {preset === 'both' && (
        <>
          <ShirtCard x={84} dark={false} />
          <ShirtCard x={338} dark />
        </>
      )}
      {preset === 'light' && <ShirtCard x={211} dark={false} />}
      {preset === 'dark' && <ShirtCard x={211} dark />}
      <NoteFooter text="Dark surfaces absorb more heat radiation; light surfaces reflect more (colour alone ≠ full comfort)." />
    </LabCanvas>
  );
}

/* S21 — Three Modes of Heat Transfer */
export function Sim21ThreeModes({ preset = 'all' }) {
  const showCond = preset === 'all' || preset === 'conduction';
  const showConv = preset === 'all' || preset === 'convection';
  const showRad = preset === 'all' || preset === 'radiation';

  return (
    <LabCanvas>
      {/* Flame */}
      <rect x="200" y="286" width="180" height="36" rx="8" fill="#334155" />
      {[238, 266, 290, 314, 342].map((fx) => (
        <path key={fx} d={`M ${fx - 8} 286 Q ${fx} 248 ${fx + 8} 286 Z`} fill="#f97316" className="c7s7-pulse" />
      ))}

      {/* Metal pan & water */}
      <path d="M 192 162 L 204 246 Q 290 254 376 246 L 388 162 Z" fill="#64748b" stroke="#1e293b" strokeWidth="2.2" opacity={showCond ? 1 : 0.65} />
      <rect x="208" y="182" width="164" height="58" rx="6" fill="#bae6fd" opacity={showConv ? 0.95 : 0.55} />
      {/* Handle */}
      <rect x="386" y="170" width="128" height="16" rx="8" fill="#78350f" stroke="#451a03" strokeWidth="1.5" />

      {/* Conduction overlay */}
      {showCond && (
        <g>
          <HeatArrow x1={230} y1={249} x2={346} y2={249} color="#dc2626" strokeWidth={3.2} />
          <HeatArrow x1={380} y1={178} x2={428} y2={178} color="#dc2626" strokeWidth={3} />
          <StatusPill x={486} y={248} text="Conduction: Pan Metal" tone="rose" width={156} />
        </g>
      )}

      {/* Convection overlay */}
      {showConv && (
        <g>
          <path d="M 284 234 L 284 190 Q 246 184 236 208 L 236 232 Q 258 240 280 236" fill="none" stroke="#0284c7" strokeWidth="2.8" className="c7s7-flow" />
          <path d="M 296 234 L 296 190 Q 334 184 344 208 L 344 232 Q 322 240 300 236" fill="none" stroke="#0284c7" strokeWidth="2.8" className="c7s7-flow" />
          <StatusPill x={290} y={136} text="Convection: Circulating Water" tone="sky" width={196} />
        </g>
      )}

      {/* Radiation overlay */}
      {showRad && (
        <g>
          <WavyRay x1={194} y1={218} x2={112} y2={182} color="#ea580c" amp={4} cycles={4} />
          <WavyRay x1={194} y1={248} x2={108} y2={248} color="#f97316" amp={4} cycles={4} />
          <StatusPill x={108} y={156} text="Radiation Outward" tone="orange" width={136} />
        </g>
      )}

      <StatusPill x={320} y={40} text="All Three Modes Coexist Around a Heated Pan" tone="teal" width={296} />
      <NoteFooter text="NCERT: heat from the flame to the utensil is conduction. Water then warms by convection; the hot pan also radiates heat." />
    </LabCanvas>
  );
}

/* S22 — Traditional Bukhari Heater Explorer */
export function Sim22Bukhari({ preset = 'overview' }) {
  const focus = (part) => preset === 'overview' || preset === part;
  return (
    <LabCanvas>
      {/* Room walls */}
      <rect x="44" y="28" width="552" height="294" rx="14" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
      {/* Chimney pipe */}
      <rect x="292" y="28" width="38" height="148" fill={focus('chimney') ? '#475569' : '#94a3b8'} stroke="#1e293b" strokeWidth="2" />
      {/* Rising smoke in chimney */}
      <path d="M 311 168 L 311 36" fill="none" stroke="#e2e8f0" strokeWidth="4" className="c7s7-flow" />

      {/* Iron stove body */}
      <rect x="248" y="176" width="128" height="114" rx="10" fill={focus('stove') ? '#334155' : '#64748b'} stroke="#0f172a" strokeWidth="2.2" />
      <rect x="286" y="218" width="52" height="46" rx="6" fill="#0f172a" />
      <path d="M 294 260 Q 312 222 330 260 Z" fill="#f97316" className="c7s7-pulse" />
      {/* Legs */}
      <line x1="264" y1="290" x2="256" y2="322" stroke="#1e293b" strokeWidth="6" />
      <line x1="360" y1="290" x2="368" y2="322" stroke="#1e293b" strokeWidth="6" />

      {/* Cooking pot on top */}
      <rect x="328" y="148" width="44" height="28" rx="4" fill={focus('top') ? '#cbd5e1' : '#e2e8f0'} stroke="#475569" strokeWidth="1.8" />
      {focus('top') && (
        <>
          <HeatArrow x1={350} y1={182} x2={350} y2={150} color="#ef4444" strokeWidth={2.5} />
          <StatusPill x={464} y={154} text="Conduction → Cooking Top" tone="rose" width={174} />
        </>
      )}
      {focus('stove') && (
        <>
          <WavyRay x1={242} y1={228} x2={146} y2={228} color="#ea580c" amp={4} cycles={4} />
          <WavyRay x1={382} y1={228} x2={478} y2={228} color="#ea580c" amp={4} cycles={4} />
          <StatusPill x={144} y={264} text="Radiation Warms Room" tone="orange" width={156} />
        </>
      )}
      {focus('chimney') && (
        <StatusPill x={446} y={76} text="Convection Vents Smoke Out" tone="sky" width={186} />
      )}
      <NoteFooter text="Traditional Himalayan bukhari schematic: uses conduction, convection, and radiation together." />
    </LabCanvas>
  );
}

function LineScene({ x, sunny }) {
  return (
    <g transform={`translate(${x}, 54)`}>
      <rect x="0" y="0" width="256" height="252" rx="16" fill={sunny ? '#fef9c3' : '#e2e8f0'} stroke="#cbd5e1" />
      {sunny ? (
        <SimpleSun x={48} y={44} r={18} />
      ) : (
        <g transform="translate(48, 44)">
          <rect x="-32" y="-14" width="64" height="28" rx="10" fill="#64748b" />
          <text x="0" y="4" textAnchor="middle" fill="#fff" fontSize="10" fontWeight="700">SHADE</text>
        </g>
      )}
      {/* Clothesline & shirt */}
      <line x1="28" y1="106" x2="228" y2="106" stroke="#475569" strokeWidth="2.5" />
      <path d="M 88 112 L 168 112 L 186 142 L 164 154 L 154 138 L 154 198 L 102 198 L 102 138 L 92 154 L 70 142 Z" fill={sunny ? '#bae6fd' : '#38bdf8'} stroke="#0284c7" strokeWidth="1.8" />
      {/* Evaporating vapour waves */}
      <path d="M 114 148 Q 108 130 114 114" fill="none" stroke="#0284c7" strokeWidth="2" className={sunny ? 'c7s7-rise-1' : 'c7s7-pulse'} opacity={sunny ? 0.9 : 0.35} />
      <path d="M 142 154 Q 148 134 142 118" fill="none" stroke="#0284c7" strokeWidth="2" className={sunny ? 'c7s7-rise-2' : 'c7s7-pulse'} opacity={sunny ? 0.9 : 0.35} />
      {/* Moisture bar */}
      <rect x="44" y="216" width="168" height="12" rx="6" fill="#e2e8f0" stroke="#94a3b8" />
      <rect x="44" y="216" width={sunny ? 44 : 128} height="12" rx="6" fill="#0284c7" />
      <text x="128" y="244" textAnchor="middle" fill="#334155" fontSize="11" fontWeight="700">
        {sunny ? 'Sunny: Faster Evaporation' : 'Shade: Slower Evaporation'}
      </text>
    </g>
  );
}

/* S23 — Drying Wet Clothes */
export function Sim23DryingClothes({ preset = 'compare' }) {
  return (
    <LabCanvas showBench={false}>
      {preset === 'compare' ? (
        <>
          <LineScene x={52} sunny={false} />
          <LineScene x={332} sunny />
        </>
      ) : (
        <LineScene x={192} sunny={preset === 'sun'} />
      )}
      <NoteFooter text="Heat speeds up evaporation (wind and humidity also matter in real conditions)." />
    </LabCanvas>
  );
}

/* S24 — Water Cycle Simulator */
export function Sim24WaterCycle({ preset = 'all' }) {
  const hi = (stage) => preset === 'all' || preset === stage;
  return (
    <LabCanvas showBench={false}>
      <rect x="24" y="18" width="592" height="302" rx="16" fill="#e0f2fe" stroke="#93c5fd" />
      <ScenePhoto src={SCENE_PHOTOS.waterCycle} x={36} y={42} w={568} h={248} />
      {hi('evap') && <StatusPill x={118} y={300} text="Evaporation" tone="sky" width={108} />}
      {hi('transp') && <StatusPill x={236} y={300} text="Transpiration" tone="emerald" width={112} />}
      {hi('cond') && <StatusPill x={356} y={300} text="Condensation" tone="slate" width={118} />}
      {hi('precip') && <StatusPill x={478} y={300} text="Precipitation" tone="sky" width={112} />}
      <NoteFooter text="Water vapour is invisible; clouds are tiny water droplets or ice crystals." />
    </LabCanvas>
  );
}
