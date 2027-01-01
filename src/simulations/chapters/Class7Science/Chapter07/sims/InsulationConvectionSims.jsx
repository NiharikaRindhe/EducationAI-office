// Class 7 Science Chapter 7 — Insulation & Convection Sims (S09–S16)
import {
  LabCanvas,
  StatusPill,
  NoteFooter,
  HeatArrow,
  CandleGlyph,
  Beaker,
  Thermometer,
  SimpleSun,
  TempLegend,
} from './HeatPrimitives';

/* S09 — Build a Thermally Insulated House */
export function Sim09InsulatedHouse({ preset = 'solid-summer' }) {
  const [wall, season] = preset.split('-');
  const isSummer = season === 'summer';
  const wallLabel = wall === 'solid' ? 'Solid Brick' : wall === 'hollow' ? 'Hollow Brick (Air)' : 'Layered Wood + Air';
  const flowStrong = wall === 'solid';

  return (
    <LabCanvas showBench={false}>
      <rect x="28" y="20" width="584" height="296" rx="16" fill={isSummer ? '#fef3c7' : '#dbeafe'} stroke="#cbd5e1" />
      <text x="108" y="54" textAnchor="middle" fill={isSummer ? '#b45309' : '#1d4ed8'} fontSize="13" fontWeight="700">
        {isSummer ? 'Hot Outside (Summer)' : 'Cold Outside (Winter)'}
      </text>
      <text x="480" y="54" textAnchor="middle" fill={isSummer ? '#0369a1' : '#b45309'} fontSize="13" fontWeight="700">
        {isSummer ? 'Cool Inside' : 'Warm Inside'}
      </text>

      {/* Wall cross-section */}
      {wall === 'solid' && (
        <rect x="268" y="76" width="104" height="218" rx="4" fill="#b45309" stroke="#78350f" strokeWidth="2" />
      )}
      {wall === 'hollow' && (
        <g>
          <rect x="268" y="76" width="104" height="218" rx="4" fill="#c2410c" stroke="#7c2d12" strokeWidth="2" />
          {[96, 146, 196, 246].map((hy) => (
            <g key={hy}>
              <rect x="282" y={hy} width="32" height="32" rx="4" fill="#e0f2fe" stroke="#0284c7" strokeDasharray="3 2" />
              <rect x="326" y={hy} width="32" height="32" rx="4" fill="#e0f2fe" stroke="#0284c7" strokeDasharray="3 2" />
            </g>
          ))}
        </g>
      )}
      {wall === 'wood' && (
        <g>
          <rect x="268" y="76" width="28" height="218" fill="#a16207" stroke="#713f12" strokeWidth="1.5" />
          <rect x="296" y="76" width="48" height="218" fill="#e0f2fe" stroke="#0284c7" strokeDasharray="4 3" />
          <text x="320" y="190" textAnchor="middle" fill="#0369a1" fontSize="11" fontWeight="700" transform="rotate(-90 320 190)">Trapped Air</text>
          <rect x="344" y="76" width="28" height="218" fill="#a16207" stroke="#713f12" strokeWidth="1.5" />
        </g>
      )}

      {/* Heat flow arrows */}
      {[124, 186, 248].map((ay) => (
        <HeatArrow
          key={ay}
          x1={isSummer ? 176 : 464}
          y1={ay}
          x2={isSummer ? (flowStrong ? 450 : 254) : flowStrong ? 190 : 386}
          y2={ay}
          color="#ef4444"
          strokeWidth={flowStrong ? 3.5 : 1.8}
        />
      ))}

      <StatusPill x={320} y={302} text={`${wallLabel} — ${flowStrong ? 'More Heat Flows' : 'Reduced Heat Flow'}`} tone={flowStrong ? 'rose' : 'teal'} width={290} />
      <NoteFooter text="Hollow bricks and layered walls trap air to slow heat transfer (illustrative, not a calculator)." />
    </LabCanvas>
  );
}

/* S10 — Rising Paper Cup Experiment (Activity 7.2) */
export function Sim10RisingPaperCup({ preset = 'balanced' }) {
  const lit = preset === 'lit';
  return (
    <LabCanvas>
      {/* Stand & pivot */}
      <rect x="284" y="302" width="72" height="20" rx="4" fill="#334155" />
      <rect x="315" y="102" width="10" height="200" fill="#475569" />
      {/* Balance beam */}
      <g transform={`rotate(${lit ? -11 : 0} 320 106)`}>
        <line x1="164" y1="106" x2="476" y2="106" stroke="#78350f" strokeWidth="6" strokeLinecap="round" />
        <circle cx="320" cy="106" r="6" fill="#0f172a" />
        {/* Left inverted paper cup */}
        <line x1="196" y1="106" x2="196" y2="146" stroke="#334155" strokeWidth="1.8" />
        <path d="M 166 196 L 176 146 L 216 146 L 226 196 Z" fill="#fef3c7" stroke="#b45309" strokeWidth="1.8" />
        {/* Right inverted paper cup */}
        <line x1="444" y1="106" x2="444" y2="146" stroke="#334155" strokeWidth="1.8" />
        <path d="M 414 196 L 424 146 L 464 146 L 474 196 Z" fill="#fef3c7" stroke="#b45309" strokeWidth="1.8" />
      </g>

      {/* Candle under left cup */}
      <CandleGlyph x={196} y={322} h={74} lit={lit} scale={0.85} />
      {lit && (
        <>
          <HeatArrow x1={184} y1={226} x2={184} y2={176} color="#ea580c" strokeWidth={2.5} />
          <HeatArrow x1={208} y1={226} x2={208} y2={176} color="#ea580c" strokeWidth={2.5} />
          <text x="122" y="196" textAnchor="middle" fill="#c2410c" fontSize="10.5" fontWeight="700">Warm air rises</text>
        </>
      )}

      <StatusPill
        x={320}
        y={42}
        text={lit ? 'Warm Air Expands & Rises → Left Cup Rises' : 'Cups Balanced (No Candle)'}
        tone={lit ? 'orange' : 'slate'}
        width={286}
      />
      <NoteFooter text="Activity 7.2: Qualitative virtual demonstration of rising warm air (no real flame instruction)." />
    </LabCanvas>
  );
}

/* S11 — Balloon in the Sun */
export function Sim11BalloonSun({ preset = 'shade' }) {
  const inSun = preset === 'sun';
  return (
    <LabCanvas showBench={false}>
      <rect x="28" y="20" width="584" height="296" rx="16" fill={inSun ? '#fef9c3' : '#e2e8f0'} stroke="#cbd5e1" />
      {inSun ? (
        <SimpleSun x={110} y={84} r={30} />
      ) : (
        <g transform="translate(110, 84)">
          <rect x="-46" y="-22" width="92" height="44" rx="12" fill="#94a3b8" />
          <text x="0" y="5" textAnchor="middle" fill="#fff" fontSize="11.5" fontWeight="700">SHADE</text>
        </g>
      )}
      {/* Balloon */}
      <g transform="translate(340, 178)">
        <ellipse
          cx="0"
          cy={inSun ? -16 : 0}
          rx={inSun ? 74 : 50}
          ry={inSun ? 86 : 58}
          fill={inSun ? '#f87171' : '#93c5fd'}
          stroke={inSun ? '#b91c1c' : '#1d4ed8'}
          strokeWidth="2.5"
        />
        {/* Moving air dots */}
        {[[-22, -20], [18, -28], [0, 4], [-26, 22], [24, 18]].map(([dx, dy], i) => (
          <circle
            key={i}
            cx={dx * (inSun ? 1.45 : 0.9)}
            cy={dy * (inSun ? 1.45 : 0.9) + (inSun ? -14 : 0)}
            r="4"
            fill="#fff"
            opacity="0.85"
            className={inSun ? 'c7s7-vib-med' : undefined}
          />
        ))}
        <path d={`M -6 ${inSun ? 70 : 58} L 6 ${inSun ? 70 : 58} L 0 ${inSun ? 80 : 68} Z`} fill={inSun ? '#b91c1c' : '#1d4ed8'} />
        <line x1="0" y1={inSun ? 80 : 68} x2="0" y2="122" stroke="#475569" strokeWidth="1.8" />
      </g>

      <StatusPill
        x={340}
        y={44}
        text={inSun ? 'Air Warms & Expands → Balloon Gets Bigger' : 'Cooler Air → Smaller Volume'}
        tone={inSun ? 'orange' : 'sky'}
        width={286}
      />
      <NoteFooter text="Flexible balloon schematic: warming makes trapped air expand (no bursting threshold implied)." />
    </LabCanvas>
  );
}

/* S12 — Watch the Smoke Rise */
export function Sim12SmokeRise({ preset = 'upright' }) {
  const down = preset === 'downward';
  return (
    <LabCanvas>
      <rect x="110" y="34" width="420" height="270" rx="16" fill="#f8fafc" stroke="#cbd5e1" />
      {down ? (
        <g>
          <rect x="292" y="132" width="56" height="12" rx="4" fill="#64748b" />
          <line x1="320" y1="144" x2="320" y2="230" stroke="#78350f" strokeWidth="4" />
          <circle cx="320" cy="232" r="4.5" fill="#f97316" className="c7s7-pulse" />
          <path d="M 320 226 Q 290 180 326 124 Q 350 88 320 52" fill="none" stroke="#64748b" strokeWidth="6" opacity="0.45" className="c7s7-rise-1" />
          <path d="M 320 226 Q 348 182 312 122 Q 292 84 326 52" fill="none" stroke="#94a3b8" strokeWidth="5" opacity="0.4" className="c7s7-rise-2" />
          <HeatArrow x1={250} y1={220} x2={250} y2={92} color="#475569" strokeWidth={2.4} label="Smoke rises" lx={206} ly={156} />
        </g>
      ) : (
        <g>
          <rect x="290" y="294" width="60" height="10" rx="4" fill="#64748b" />
          <line x1="320" y1="294" x2="320" y2="206" stroke="#78350f" strokeWidth="4" />
          <circle cx="320" cy="204" r="4.5" fill="#f97316" className="c7s7-pulse" />
          <path d="M 320 198 Q 302 150 326 106 Q 340 76 320 48" fill="none" stroke="#64748b" strokeWidth="6" opacity="0.45" className="c7s7-rise-1" />
          <path d="M 320 198 Q 342 152 314 108 Q 300 78 324 48" fill="none" stroke="#94a3b8" strokeWidth="5" opacity="0.4" className="c7s7-rise-2" />
          <HeatArrow x1={250} y1={202} x2={250} y2={88} color="#475569" strokeWidth={2.4} label="Smoke rises" lx={206} ly={146} />
        </g>
      )}
      <StatusPill x={320} y={24} text="Warm Smoke Always Rises in Still Air" tone="teal" width={248} />
      <NoteFooter text="Warm gases are lighter than cooler surrounding air and rise upward; drafts can shift direction." />
    </LabCanvas>
  );
}

/* S13 — Water Convection Experiment (Activity 7.3) */
export function Sim13WaterConvection({ preset = 'still' }) {
  const heating = preset === 'heating';
  return (
    <LabCanvas>
      <Beaker x={235} y={78} w={170} h={154} fillRatio={0.78} liquidColor="#dbeafe" />
      {/* Base stand */}
      <line x1="226" y1="236" x2="414" y2="236" stroke="#475569" strokeWidth="5" strokeLinecap="round" />
      <line x1="242" y1="236" x2="242" y2="322" stroke="#475569" strokeWidth="4" />
      <line x1="398" y1="236" x2="398" y2="322" stroke="#475569" strokeWidth="4" />
      <CandleGlyph x={320} y={322} h={64} lit={heating} scale={0.75} />

      {/* Tracer crystal at centre bottom */}
      <circle cx="320" cy="222" r="7" fill="#9333ea" stroke="#581c87" strokeWidth="1.2" />

      {heating ? (
        <g>
          {/* Left convection loop */}
          <path d="M 314 214 L 314 128 Q 272 118 258 148 L 258 214 Q 278 228 310 220" fill="none" stroke="#9333ea" strokeWidth="3.2" className="c7s7-flow" />
          {/* Right convection loop */}
          <path d="M 326 214 L 326 128 Q 368 118 382 148 L 382 214 Q 362 228 330 220" fill="none" stroke="#9333ea" strokeWidth="3.2" className="c7s7-flow" />
          <text x="320" y="102" textAnchor="middle" fill="#7e22ce" fontSize="11" fontWeight="700">Warm water rises at centre</text>
          <text x="164" y="182" textAnchor="middle" fill="#0369a1" fontSize="10.5" fontWeight="700">Cooler water</text>
          <text x="164" y="196" textAnchor="middle" fill="#0369a1" fontSize="10.5" fontWeight="700">sinks at sides</text>
          <text x="476" y="182" textAnchor="middle" fill="#0369a1" fontSize="10.5" fontWeight="700">Cooler water</text>
          <text x="476" y="196" textAnchor="middle" fill="#0369a1" fontSize="10.5" fontWeight="700">sinks at sides</text>
        </g>
      ) : (
        <text x="320" y="176" textAnchor="middle" fill="#7e22ce" fontSize="11" fontWeight="600">Coloured tracer rests at bottom</text>
      )}

      <StatusPill
        x={320}
        y={38}
        text={heating ? 'Convection Current Circulates Tracer' : 'No Heating: Water Is Still'}
        tone={heating ? 'orange' : 'sky'}
        width={256}
      />
      <NoteFooter text="Activity 7.3: Coloured tracer makes the rising & sinking water circulation visible." />
    </LabCanvas>
  );
}

/* S14 — Soil vs Water Heating Experiment (Activity 7.4) */
export function Sim14SoilVsWater({ preset = 't0' }) {
  const levels = {
    t0: { soil: 0.25, water: 0.25, sun: false, label: '0 min — Equal Starting State' },
    sun10: { soil: 0.58, water: 0.36, sun: true, label: 'Sun 10 min — Soil Warms Faster' },
    sun20: { soil: 0.88, water: 0.52, sun: true, label: 'Sun 20 min — Soil Much Warmer' },
    shade10: { soil: 0.52, water: 0.44, sun: false, label: 'Shade 10 min — Soil Cools Faster' },
    shade20: { soil: 0.30, water: 0.36, sun: false, label: 'Shade 20 min — Water Holds Heat Longer' },
  };
  const st = levels[preset] || levels.t0;

  return (
    <LabCanvas>
      <rect x="28" y="18" width="584" height="304" rx="16" fill={st.sun ? '#fef9c3' : '#f1f5f9'} stroke="#cbd5e1" />
      {st.sun && <SimpleSun x={320} y={66} r={22} />}
      {!st.sun && preset !== 't0' && <StatusPill x={320} y={66} text="Indoors / Shade" tone="slate" width={136} />}

      {/* Soil bowl */}
      <g>
        <path d="M 104 226 Q 186 296 268 226 Z" fill="#92400e" stroke="#451a03" strokeWidth="2" />
        <ellipse cx="186" cy="226" rx="82" ry="18" fill="#b45309" stroke="#78350f" strokeWidth="1.8" />
        <text x="186" y="294" textAnchor="middle" fill="#78350f" fontSize="12.5" fontWeight="700">Soil Bowl</text>
        <Thermometer x={186} y={136} level={st.soil} showTicks={false} />
        <text x="186" y="118" textAnchor="middle" fill="#9a3412" fontSize="11" fontWeight="700">
          {st.soil > 0.7 ? 'Warmer' : st.soil > 0.4 ? 'Warm' : 'Cooler'}
        </text>
      </g>

      {/* Water bowl */}
      <g>
        <path d="M 372 226 Q 454 296 536 226 Z" fill="#0284c7" stroke="#0c4a6e" strokeWidth="2" />
        <ellipse cx="454" cy="226" rx="82" ry="18" fill="#38bdf8" stroke="#0284c7" strokeWidth="1.8" />
        <text x="454" y="294" textAnchor="middle" fill="#0369a1" fontSize="12.5" fontWeight="700">Water Bowl</text>
        <Thermometer x={454} y={136} level={st.water} showTicks={false} />
        <text x="454" y="118" textAnchor="middle" fill="#0369a1" fontSize="11" fontWeight="700">
          {st.water > 0.5 ? 'Moderately Warm' : st.water > 0.32 ? 'Slightly Warm' : 'Cooler'}
        </text>
      </g>

      <StatusPill x={320} y={30} text={st.label} tone={st.sun ? 'orange' : 'sky'} width={268} />
      <NoteFooter text="Activity 7.4: Soil heats up and cools down faster than water (illustrative qualitative levels)." />
    </LabCanvas>
  );
}

/* S15 — Sea Breeze Simulator */
export function Sim15SeaBreeze({ preset = 'day' }) {
  const active = preset === 'day';
  return (
    <LabCanvas showBench={false}>
      <rect x="28" y="20" width="584" height="296" rx="16" fill="#e0f2fe" stroke="#93c5fd" />
      <SimpleSun x={102} y={70} r={24} />
      <TempLegend x={496} y={32} />
      {/* Land */}
      <path d="M 28 240 L 320 240 L 336 316 L 28 316 Z" fill={active ? '#f59e0b' : '#d6a477'} stroke="#b45309" strokeWidth="1.5" />
      <text x="160" y="284" textAnchor="middle" fill="#7c2d12" fontSize="13" fontWeight="700">
        {active ? 'Warmer Land' : 'Land'}
      </text>
      {/* Sea */}
      <path d="M 320 248 L 612 248 L 612 316 L 336 316 Z" fill="#0ea5e9" stroke="#0369a1" strokeWidth="1.5" />
      <text x="470" y="284" textAnchor="middle" fill="#f0f9ff" fontSize="13" fontWeight="700">
        {active ? 'Cooler Sea' : 'Sea'}
      </text>

      {active && (
        <g>
          <HeatArrow x1={164} y1={228} x2={164} y2={112} color="#ef4444" strokeWidth={3.5} label="Warm air rises" lx={108} ly={172} />
          <HeatArrow x1={178} y1={108} x2={466} y2={108} color="#f97316" strokeWidth={3} label="Aloft air moves seaward" />
          <HeatArrow x1={474} y1={116} x2={474} y2={228} color="#0284c7" strokeWidth={3} label="Cool air sinks" lx={532} ly={172} />
          <HeatArrow x1={460} y1={226} x2={182} y2={226} color="#0284c7" strokeWidth={3.8} label="Sea Breeze (Sea → Land)" ly={210} />
        </g>
      )}
      {!active && (
        <text x="320" y="168" textAnchor="middle" fill="#0f766e" fontSize="13" fontWeight="700">
          Choose Daytime Sea Breeze to see warm air rise over land
        </text>
      )}
      <StatusPill x={320} y={44} text={active ? 'Daytime: Sea Breeze Blows Inland' : 'Before Uneven Heating'} tone={active ? 'teal' : 'slate'} width={246} />
      <NoteFooter text="Idealised daytime coastal circulation: land heats faster than sea." />
    </LabCanvas>
  );
}

/* S16 — Land Breeze Simulator */
export function Sim16LandBreeze({ preset = 'night' }) {
  const active = preset === 'night';
  return (
    <LabCanvas showBench={false}>
      <rect x="28" y="20" width="584" height="296" rx="16" fill="#0f172a" stroke="#334155" />
      {/* Moon */}
      <circle cx="96" cy="70" r="20" fill="#fef08a" />
      <circle cx="105" cy="64" r="16" fill="#0f172a" />
      {/* Land */}
      <path d="M 28 240 L 320 240 L 336 316 L 28 316 Z" fill={active ? '#475569' : '#64748b'} stroke="#334155" strokeWidth="1.5" />
      <text x="160" y="284" textAnchor="middle" fill="#e2e8f0" fontSize="13" fontWeight="700">
        {active ? 'Cooler Land' : 'Land'}
      </text>
      {/* Sea */}
      <path d="M 320 248 L 612 248 L 612 316 L 336 316 Z" fill={active ? '#0284c7' : '#0369a1'} stroke="#38bdf8" strokeWidth="1.5" />
      <text x="470" y="284" textAnchor="middle" fill="#fef08a" fontSize="13" fontWeight="700">
        {active ? 'Warmer Sea' : 'Sea'}
      </text>

      {active && (
        <g>
          <HeatArrow x1={474} y1={228} x2={474} y2={112} color="#fb923c" strokeWidth={3.5} label="Warm air rises" lx={532} ly={172} />
          <HeatArrow x1={460} y1={108} x2={178} y2={108} color="#fbbf24" strokeWidth={3} label="Aloft air moves landward" />
          <HeatArrow x1={164} y1={116} x2={164} y2={228} color="#38bdf8" strokeWidth={3} label="Cool air sinks" lx={106} ly={172} />
          <HeatArrow x1={182} y1={226} x2={460} y2={226} color="#38bdf8" strokeWidth={3.8} label="Land Breeze (Land → Sea)" ly={210} />
        </g>
      )}
      {!active && (
        <text x="320" y="168" textAnchor="middle" fill="#fde68a" fontSize="13" fontWeight="700">
          Choose Nighttime Land Breeze to see cool air move seaward
        </text>
      )}
      <StatusPill x={320} y={44} text={active ? 'Nighttime: Land Breeze Blows Seaward' : 'Evening Transition'} tone={active ? 'sky' : 'slate'} width={262} />
      <NoteFooter text="Idealised nighttime coastal circulation: land cools faster than sea." />
    </LabCanvas>
  );
}
