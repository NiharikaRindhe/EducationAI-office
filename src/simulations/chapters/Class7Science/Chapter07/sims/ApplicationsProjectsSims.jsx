// Class 7 Science Chapter 7 — Urban Surfaces, Extension & Projects (S33–S40)
import {
  LabCanvas,
  StatusPill,
  NoteFooter,
  HeatArrow,
  CandleGlyph,
  TestTube,
} from './HeatPrimitives';
import ScenePhoto from '../../shared/ScenePhoto';
import { SCENE_PHOTOS } from '../../shared/scenePhotos';

function SurfaceCard({ x, concrete }) {
  return (
    <g transform={`translate(${x}, 50)`}>
      <rect x="0" y="0" width="260" height="258" rx="16" fill="#e0f2fe" stroke="#93c5fd" />
      {[58, 108, 158, 208].map((rx, i) => (
        <line key={rx} x1={rx} y1={26} x2={rx - 6} y2={62} stroke="#0284c7" strokeWidth="2.5" className={`c7s7-drop-${(i % 3) + 1}`} />
      ))}
      <text x="130" y="88" textAnchor="middle" fill="#0f172a" fontSize="12.5" fontWeight="700">
        {concrete ? 'Concrete Surface' : 'Green Vegetated Soil'}
      </text>
      {/* Surface */}
      <rect x="0" y="102" width="260" height="24" fill={concrete ? '#64748b' : '#22c55e'} />
      <rect x="0" y="126" width="260" height="82" fill="#d6a477" />
      <rect x="0" y="208" width="260" height="50" fill="#0ea5e9" />

      {concrete ? (
        <>
          <HeatArrow x1={40} y1={98} x2={228} y2={98} color="#ef4444" strokeWidth={3.5} />
          <text x="130" y="168" textAnchor="middle" fill="#7c2d12" fontSize="11" fontWeight="700">Very little infiltration</text>
          <StatusPill x={130} y={233} text="High Runoff · Low Recharge" tone="rose" width={196} />
        </>
      ) : (
        <>
          <HeatArrow x1={82} y1={114} x2={82} y2={204} color="#059669" strokeWidth={3} />
          <HeatArrow x1={178} y1={114} x2={178} y2={204} color="#059669" strokeWidth={3} />
          <StatusPill x={130} y={233} text="Low Runoff · High Recharge" tone="emerald" width={196} />
        </>
      )}
    </g>
  );
}

/* S33 — Green Land vs Concrete Surfaces */
export function Sim33GreenVsConcrete({ preset = 'both' }) {
  return (
    <LabCanvas showBench={false}>
      {preset === 'both' ? (
        <>
          <SurfaceCard x={44} concrete={false} />
          <SurfaceCard x={336} concrete />
        </>
      ) : (
        <SurfaceCard x={190} concrete={preset === 'concrete'} />
      )}
      <NoteFooter text="Under equal rain, green soil lets more water seep down than concrete (actual rates vary)." />
    </LabCanvas>
  );
}

/* S34 — Build an Ice Stupa (Fig. 7.13) */
export function Sim34IceStupa({ preset = 'winter' }) {
  const spring = preset === 'spring';
  return (
    <LabCanvas showBench={false}>
      <rect x="24" y="18" width="592" height="298" rx="16" fill={spring ? '#fef9c3' : '#dbeafe'} stroke="#cbd5e1" />
      {/* Real Ladakh ice stupa photo */}
      <g>
        <rect x="40" y="76" width="238" height="184" rx="12" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.5" />
        <ScenePhoto src={SCENE_PHOTOS.iceStupa} x="46" y="82" w="226" h="152" />
        <text x="159" y="250" textAnchor="middle" fill="#475569" fontSize="10" fontWeight="700">Real Ice Stupas, Ladakh (CC BY-SA 4.0)</text>
      </g>
      {/* Seasonal schematic on right */}
      <rect x="298" y="76" width="298" height="224" rx="12" fill="#ffffff" stroke="#93c5fd" strokeWidth="1.5" />
      <rect x="298" y="246" width="298" height="54" rx="0" fill={spring ? '#86efac' : '#e2e8f0'} />
      <path d="M 310 186 L 448 248 L 448 142" fill="none" stroke="#475569" strokeWidth="5" />
      <polygon
        points={spring ? '392,246 448,162 504,246' : '372,246 448,120 524,246'}
        fill="#bae6fd"
        stroke="#0284c7"
        strokeWidth="2.2"
      />
      {!spring ? (
        <g>
          <path d="M 448 140 Q 422 98 398 128" fill="none" stroke="#38bdf8" strokeWidth="3" className="c7s7-drop-1" />
          <path d="M 448 140 Q 474 98 498 128" fill="none" stroke="#38bdf8" strokeWidth="3" className="c7s7-drop-2" />
          <StatusPill x={320} y={46} text="Winter: Water Freezes Into Ice Cone" tone="sky" width={256} />
        </g>
      ) : (
        <g>
          <HeatArrow x1={492} y1={236} x2={576} y2={266} color="#0284c7" strokeWidth={3} />
          <text x="546" y="286" textAnchor="middle" fill="#166534" fontSize="10.5" fontWeight="700">Feeds Fields</text>
          <StatusPill x={320} y={46} text="Spring: Ice Melts Slowly for Irrigation" tone="emerald" width={264} />
        </g>
      )}
      <NoteFooter text="Fig. 7.13: Seasonal Ladakh ice stupa concept (photo: Crb43, CC BY-SA 4.0)." />
    </LabCanvas>
  );
}

/* S35 — Place a Smoke Detector */
export function Sim35SmokeDetector({ preset = 'ceiling' }) {
  const pos = {
    ceiling: { x: 320, y: 74, label: 'Ceiling — Senses Rising Smoke Earliest', tone: 'emerald' },
    wall: { x: 500, y: 184, label: 'Mid Wall — Slower Detection', tone: 'amber' },
    floor: { x: 320, y: 294, label: 'Near Floor — Misses Rising Smoke', tone: 'rose' },
  }[preset] || { x: 320, y: 74, label: 'Ceiling — Best Classroom Answer', tone: 'emerald' };

  return (
    <LabCanvas showBench={false}>
      {/* Room */}
      <rect x="96" y="60" width="448" height="248" fill="#f8fafc" stroke="#475569" strokeWidth="3" />
      <text x="150" y="84" fill="#64748b" fontSize="10.5" fontWeight="700">Ceiling</text>
      <text x="150" y="298" fill="#64748b" fontSize="10.5" fontWeight="700">Floor</text>

      {/* Small virtual smoke source */}
      <rect x="292" y="268" width="56" height="14" rx="4" fill="#78350f" />
      <path d="M 320 264 Q 302 198 328 134 Q 344 96 320 68" fill="none" stroke="#64748b" strokeWidth="10" opacity="0.38" className="c7s7-rise-1" />
      <path d="M 320 264 Q 340 198 312 134 Q 298 96 322 68" fill="none" stroke="#94a3b8" strokeWidth="8" opacity="0.35" className="c7s7-rise-2" />
      <HeatArrow x1={236} y1={244} x2={236} y2={98} color="#475569" strokeWidth={2.5} label="Smoke rises" lx={184} ly={172} />

      {/* Smoke detector */}
      <g transform={`translate(${pos.x}, ${pos.y})`}>
        <rect x="-26" y="-10" width="52" height="20" rx="8" fill="#0f766e" stroke="#115e59" strokeWidth="2" />
        <circle cx="0" cy="0" r="4" fill={preset === 'ceiling' ? '#fde047' : '#cbd5e1'} className={preset === 'ceiling' ? 'c7s7-pulse' : undefined} />
      </g>

      <StatusPill x={320} y={32} text={pos.label} tone={pos.tone} width={286} />
      <NoteFooter text="Idealised classroom example; real detector installation follows codes & manufacturer guidance." />
    </LabCanvas>
  );
}

/* S36 — Keep the Lassi Cold */
export function Sim36LassiCold({ preset = 'nested' }) {
  const nested = preset === 'nested';
  return (
    <LabCanvas>
      <text x="320" y="38" textAnchor="middle" fill="#334155" fontSize="13" fontWeight="700">
        {nested ? 'Nested Tumblers with Trapped Air Gap' : 'Single Metal Tumbler'}
      </text>
      {nested && (
        <g>
          <path d="M 218 118 L 236 296 Q 320 308 404 296 L 422 118 Z" fill="#e0f2fe" stroke="#475569" strokeWidth="2.5" />
          <text x="478" y="214" textAnchor="middle" fill="#0369a1" fontSize="11" fontWeight="700">Air Gap</text>
          <text x="478" y="229" textAnchor="middle" fill="#0369a1" fontSize="10.5">(Insulator)</text>
        </g>
      )}
      {/* Inner lassi glass */}
      <path d="M 254 134 L 268 278 Q 320 288 372 278 L 386 134 Z" fill="#fef3c7" stroke="#92400e" strokeWidth="2.2" />
      <ellipse cx="320" cy="148" rx="64" ry="12" fill="#fffbeb" stroke="#d97706" />
      <text x="320" y="214" textAnchor="middle" fill="#78350f" fontSize="13" fontWeight="700">Cold Lassi</text>

      {/* Incoming heat arrows from warm room */}
      <HeatArrow x1={134} y1={206} x2={nested ? 212 : 246} y2={206} color="#ef4444" strokeWidth={nested ? 1.8 : 3.2} />
      <HeatArrow x1={506} y1={206} x2={nested ? 428 : 394} y2={206} color="#ef4444" strokeWidth={nested ? 1.8 : 3.2} />
      <StatusPill x={320} y={316} text={nested ? 'Air Gap Slows Warming' : 'Warm Room Air Heats Lassi Faster'} tone={nested ? 'teal' : 'amber'} width={250} />
      <NoteFooter text="Assumes comparable cups and a trapped air layer between the tumblers." />
    </LabCanvas>
  );
}

/* S37 — Melting Ice Cubes */
export function Sim37MeltingIce({ preset = 'melting' }) {
  return (
    <LabCanvas>
      {/* Dish */}
      <path d="M 186 254 L 210 292 L 430 292 L 454 254 Z" fill="#e2e8f0" stroke="#64748b" strokeWidth="2" />
      {preset !== 'placed' && (
        <ellipse cx="320" cy="272" rx={preset === 'melted' ? 112 : 76} ry="12" fill="#38bdf8" opacity="0.78" />
      )}
      {preset !== 'melted' && (
        <g>
          <rect x="262" y={preset === 'placed' ? 204 : 226} width="52" height={preset === 'placed' ? 52 : 34} rx="8" fill="#e0f2fe" stroke="#0284c7" strokeWidth="2" />
          <rect x="326" y={preset === 'placed' ? 210 : 230} width="48" height={preset === 'placed' ? 48 : 30} rx="8" fill="#e0f2fe" stroke="#0284c7" strokeWidth="2" />
        </g>
      )}
      {/* Heat arrows pointing INWARD */}
      {preset !== 'melted' && (
        <g>
          <HeatArrow x1={164} y1={182} x2={246} y2={220} color="#ef4444" strokeWidth={2.8} />
          <HeatArrow x1={476} y1={182} x2={394} y2={220} color="#ef4444" strokeWidth={2.8} />
          <HeatArrow x1={320} y1={116} x2={320} y2={192} color="#ef4444" strokeWidth={2.8} label="Warm room air → Ice" ly={102} />
        </g>
      )}
      <StatusPill
        x={320}
        y={42}
        text={preset === 'placed' ? 'Ice Absorbs Heat from Surroundings' : preset === 'melting' ? 'Heat Flows Inward → Ice Melts' : 'Melted Water Reaches Room Temperature'}
        tone={preset === 'melted' ? 'sky' : 'orange'}
        width={278}
      />
      <NoteFooter text="Ice does not give off ‘cold’—heat flows from the warmer surroundings into the ice." />
    </LabCanvas>
  );
}

function TestTubeSetup({ x, bottomHeat }) {
  return (
    <g transform={`translate(${x}, 0)`}>
      <text x="0" y="34" textAnchor="middle" fill="#334155" fontSize="12" fontWeight="700">
        {bottomHeat ? 'Fig. 7.16(a): Bottom Heat' : 'Fig. 7.16(b): Top Heat'}
      </text>
      <g transform={bottomHeat ? 'rotate(18 0 195)' : 'rotate(-18 0 195)'}>
        <TestTube x={-22} y={118} w={44} h={154} fillRatio={0.78} liquidColor="#bae6fd" />
        {/* Thermometer bar (qualitative only — no numbers!) */}
        <rect x="-4" y="96" width="8" height={bottomHeat ? 104 : 158} rx="4" fill="#f8fafc" stroke="#475569" strokeWidth="1" />
        <rect x="-2" y={bottomHeat ? 114 : 216} width="4" height={bottomHeat ? 82 : 34} rx="2" fill="#ef4444" />
        {bottomHeat && (
          <path d="M -10 250 L -10 156" fill="none" stroke="#ea580c" strokeWidth="2.5" className="c7s7-flow" />
        )}
      </g>
      <CandleGlyph x={bottomHeat ? -36 : 44} y={322} h={bottomHeat ? 60 : 128} lit scale={0.72} />
      <StatusPill
        x={0}
        y={292}
        text={bottomHeat ? 'Higher Response' : 'Little Change Below'}
        tone={bottomHeat ? 'orange' : 'sky'}
        width={142}
      />
    </g>
  );
}

/* S38 — Heating Water from Different Positions (Fig. 7.16) */
export function Sim38TestTubePositions({ preset = 'both' }) {
  return (
    <LabCanvas>
      {preset === 'both' ? (
        <>
          <TestTubeSetup x={182} bottomHeat />
          <TestTubeSetup x={458} bottomHeat={false} />
        </>
      ) : (
        <TestTubeSetup x={320} bottomHeat={preset === 'a'} />
      )}
      <NoteFooter text="Fig. 7.16 qualitative comparison: bottom heating drives convection throughout the water." />
    </LabCanvas>
  );
}

/* S39 — Paper Wrapped Around a Metal Rod */
export function Sim39PaperMetalRod({ preset = 'rod' }) {
  const onRod = preset === 'rod';
  return (
    <LabCanvas>
      <CandleGlyph x={320} y={322} h={96} lit scale={0.85} />
      {onRod ? (
        <g>
          <rect x="130" y="160" width="380" height="36" rx="18" fill="#64748b" stroke="#1e293b" strokeWidth="2" />
          <rect x="272" y="158" width="96" height="40" rx="4" fill="#fef3c7" stroke="#d97706" strokeWidth="2" />
          <HeatArrow x1={264} y1={178} x2={156} y2={178} color="#ea580c" strokeWidth={3} />
          <HeatArrow x1={376} y1={178} x2={484} y2={178} color="#ea580c" strokeWidth={3} />
          <text x="320" y="138" textAnchor="middle" fill="#334155" fontSize="11.5" fontWeight="700">Metal conducts heat away from paper</text>
          <StatusPill x={320} y={44} text="Delayed Paper Heating (Metal Spreads Heat)" tone="teal" width={296} />
        </g>
      ) : (
        <g>
          <rect x="272" y="158" width="96" height="40" rx="4" fill="#fed7aa" stroke="#ea580c" strokeWidth="2" />
          <circle cx="320" cy="186" r="14" fill="#7c2d12" opacity="0.55" className="c7s7-pulse" />
          <text x="320" y="138" textAnchor="middle" fill="#b91c1c" fontSize="11.5" fontWeight="700">Paper heats quickly at the flame spot</text>
          <StatusPill x={320} y={44} text="No Metal Rod: Heat Stays Concentrated" tone="rose" width={274} />
        </g>
      )}
      <NoteFooter text="Virtual-only demonstration: paper can still burn with sufficient heating." />
    </LabCanvas>
  );
}

/* S40 — Rotating Paper Spiral */
export function Sim40PaperSpiral({ preset = 'on' }) {
  const on = preset === 'on';
  return (
    <LabCanvas>
      <CandleGlyph x={320} y={322} h={72} lit={on} scale={0.8} />
      {/* Thread from top */}
      <line x1="320" y1="36" x2="320" y2="112" stroke="#475569" strokeWidth="2" />
      {/* Spiral */}
      <g transform="translate(320, 148)">
        <g className={on ? 'c7s7-spin-slow' : undefined}>
          <path
            d="M 0 0 m -6 0 a 6 6 0 1 0 12 0 a 16 16 0 1 0 -32 0 a 26 26 0 1 0 52 0 a 36 36 0 1 0 -72 0 a 46 46 0 1 0 92 0"
            fill="none"
            stroke="#0f766e"
            strokeWidth="5"
            strokeLinecap="round"
          />
        </g>
      </g>
      {on && (
        <>
          <HeatArrow x1={250} y1={260} x2={250} y2={166} color="#ea580c" strokeWidth={2.5} label="Rising warm air" lx={184} ly={214} />
          <HeatArrow x1={390} y1={260} x2={390} y2={166} color="#ea580c" strokeWidth={2.5} />
        </>
      )}
      <StatusPill x={320} y={24} text={on ? 'Rising Warm Air Spins the Spiral' : 'Candle Off — Spiral Stays Still'} tone={on ? 'orange' : 'slate'} width={246} />
      <NoteFooter text="Qualitative convection motion (virtual-only—do not hold paper close to a real flame)." />
    </LabCanvas>
  );
}
