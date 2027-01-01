import { useId, useState } from 'react';
import { Image as ImageIcon, Pause, Play } from 'lucide-react';
import frogLifeImg from '../../assets/frog_life.webp';
import { clamp, useTick } from './labHooks';
import { BioDefs, LabShell, Pill, Scene, SliderRow } from './LabUI';

const STAGES = [
  {
    id: 'spawn',
    label: '1. Spawn (Jelly Eggs)',
    minP: 0,
    maxP: 20,
    jumpP: 8,
    weeks: 'Weeks 0–2',
    habitat: 'Pond water',
    breathing: 'Dissolved O₂ through jelly',
    tail: 'None yet',
    desc: 'A frog lays a cluster of jelly-coated eggs (spawn) floating near pond weeds so they stay safe and moist.',
  },
  {
    id: 'tadpole',
    label: '2. Tadpole',
    minP: 21,
    maxP: 50,
    jumpP: 35,
    weeks: 'Weeks 2–6',
    habitat: 'Underwater only',
    breathing: 'External gills',
    tail: 'Long swimming tail',
    desc: 'The hatched tadpole looks like a tiny fish! It swims underwater with a long tail and breathes using gills.',
  },
  {
    id: 'froglet',
    label: '3. Froglet',
    minP: 51,
    maxP: 82,
    jumpP: 68,
    weeks: 'Weeks 6–11',
    habitat: 'Shallow water & bank',
    breathing: 'Lungs developing',
    tail: 'Shrinking tail',
    desc: 'Metamorphosis! Back legs sprout first, then front legs grow, the tail shrinks, and lungs replace gills.',
  },
  {
    id: 'adult',
    label: '4. Adult Frog',
    minP: 83,
    maxP: 100,
    jumpP: 96,
    weeks: 'Weeks 12–14+',
    habitat: 'Land & water',
    breathing: 'Lungs + moist skin',
    tail: 'No tail',
    desc: 'Now tailless, the adult frog hops onto land using strong webbed hind legs and breathes with lungs and moist skin!',
  },
];

function stageForProgress(p) {
  return STAGES.find((s) => p >= s.minP && p <= s.maxP) || STAGES[STAGES.length - 1];
}

export function S06FrogCycleSim() {
  const uid = useId();
  const t = useTick(true);
  const [manualP, setManualP] = useState(8);
  const [playAnchor, setPlayAnchor] = useState(null); // { startP, startT } | null
  const [showRefArt, setShowRefArt] = useState(false);
  const [seen, setSeen] = useState({ spawn: true });

  const playing = playAnchor !== null;
  const p = playing
    ? Math.round((playAnchor.startP + (t - playAnchor.startT) * 9.5) % 101)
    : manualP;

  const stage = stageForProgress(p);
  const seenMap = { ...seen, [stage.id]: true };
  const visitedCount = STAGES.filter((s) => seenMap[s.id]).length;
  const completed = visitedCount === STAGES.length;

  function setProgress(nextP) {
    setPlayAnchor(null);
    setManualP(nextP);
    const st = stageForProgress(nextP);
    setSeen((prev) => ({ ...prev, [st.id]: true }));
  }

  function togglePlay() {
    if (playing) {
      setManualP(p);
      setPlayAnchor(null);
      setSeen((prev) => ({ ...prev, [stage.id]: true }));
    } else {
      setPlayAnchor({ startP: manualP >= 98 ? 0 : manualP, startT: t });
    }
  }

  // Smooth morph parameters
  const backLegGrow = clamp((p - 46) / 18, 0, 1);
  const frontLegGrow = clamp((p - 62) / 16, 0, 1);
  const tailLen = p < 20 ? 0 : p < 55 ? 58 : clamp(58 * (1 - (p - 55) / 30), 0, 58);
  const gillOpacity = p < 20 ? 0 : p < 48 ? 1 : clamp(1 - (p - 48) / 14, 0, 1);
  const greenBlend = clamp((p - 48) / 32, 0, 1);
  const bodyColor = greenBlend > 0.65 ? '#22c55e' : greenBlend > 0.3 ? '#65a30d' : '#4d7c0f';
  const bankLerp = clamp((p - 65) / 28, 0, 1);

  // Creature moves smoothly from underwater (left) to pond bank (right)
  const creatureX = 248 + bankLerp * 224;
  const creatureY = 178 - bankLerp * 70 + (bankLerp > 0.9 ? Math.abs(Math.sin(t * 2.2)) * -14 : Math.sin(t * 2.4) * 5);
  const tailWag = Math.sin(t * 9) * (tailLen > 8 ? 10 : 2);
  const throatPulse = 1 + Math.sin(t * 3.8) * 0.16;

  return (
    <LabShell
      question="How does a water-breathing tadpole transform into a land-and-water frog?"
      note={`${stage.label} (${stage.weeks}): ${stage.desc} (${visitedCount}/4 stages explored)`}
      completed={completed}
    >
      {/* Controls */}
      <div className="flex flex-wrap justify-center gap-1.5">
        <Pill active={playing} onClick={togglePlay} className="inline-flex items-center gap-1">
          {playing ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
          {playing ? 'Pause' : 'Play Morph'}
        </Pill>
        {STAGES.map((s) => (
          <Pill key={s.id} active={stage.id === s.id} onClick={() => setProgress(s.jumpP)}>
            {s.label} {seenMap[s.id] ? '✓' : ''}
          </Pill>
        ))}
        <Pill
          active={showRefArt}
          onClick={() => setShowRefArt((v) => !v)}
          className="inline-flex items-center gap-1"
        >
          <ImageIcon className="h-3.5 w-3.5" />
          {showRefArt ? 'Interactive Cutaway' : 'Cycle Diagram'}
        </Pill>
      </div>

      {showRefArt ? (
        <Scene className="flex flex-col items-center bg-white p-3">
          <img
            src={frogLifeImg}
            alt="Circular life cycle of a frog from spawn eggs to tadpole, froglet, and adult frog"
            className="max-h-[260px] w-auto rounded-xl object-contain sm:max-h-[296px]"
          />
          <p className="mt-1.5 text-[11px] font-semibold text-slate-500">
            Reference cycle: Spawn (eggs) → Tadpole → Froglet (legs grow, tail shrinks) → Adult Frog
          </p>
        </Scene>
      ) : (
        <Scene>
          <svg viewBox="0 0 640 256" className="h-[232px] w-full sm:h-[278px]">
            <BioDefs prefix={uid} />
            {/* Sky */}
            <rect width="640" height="256" fill={`url(#${uid}-sky)`} />

            {/* Cattails / Reeds on bank */}
            <g stroke="#15803d" strokeWidth="3" strokeLinecap="round">
              <line x1="566" y1="128" x2="562" y2="48" />
              <line x1="588" y1="130" x2="594" y2="58" />
              <line x1="544" y1="128" x2="536" y2="70" />
            </g>
            <rect x="558" y="54" width="8" height="24" rx="4" fill="#78350f" />
            <rect x="590" y="62" width="8" height="22" rx="4" fill="#78350f" />

            {/* Pond water body */}
            <rect x="0" y="130" width="420" height="126" fill={`url(#${uid}-pond)`} />
            <line x1="0" y1="130" x2="410" y2="130" stroke="#e0f2fe" strokeWidth="3" />

            {/* Underwater pond plants */}
            <g fill="none" stroke="#15803d" strokeWidth="3.5" strokeLinecap="round" opacity="0.7">
              <path d={`M 58 242 Q ${50 + Math.sin(t * 1.6) * 6} 198 64 162`} />
              <path d={`M 82 242 Q ${92 + Math.sin(t * 1.8) * 5} 204 78 172`} />
              <path d={`M 308 242 Q ${298 + Math.sin(t * 1.5) * 6} 208 312 180`} />
            </g>

            {/* Muddy Pond Bank rising to Grassy Land on right */}
            <path
              d="M 0 236 L 285 236 C 350 226, 395 152, 430 124 L 640 124 V 256 H 0 Z"
              fill="#78350f"
              stroke="#451a03"
              strokeWidth="2"
            />
            <path
              d="M 426 124 L 640 124 V 136 L 418 136 Z"
              fill="#16a34a"
            />

            {/* Lily Pad floating */}
            <ellipse cx="182" cy="130" rx="42" ry="7" fill="#22c55e" stroke="#15803d" strokeWidth="1.5" />
            <polygon points="182,130 206,125 208,133" fill="#38bdf8" />

            {/* Labels */}
            <text x="16" y="22" fontSize="11" fontWeight="800" fill="#0f766e">
              Pond-to-Bank Metamorphosis Cutaway · {stage.weeks}
            </text>
            <text x="20" y="150" fontSize="9.5" fontWeight="700" fill="#e0f2fe">
              POND WATER
            </text>
            <text x="530" y="156" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#fef3c7">
              GRASSY BANK
            </text>

            {/* STAGE 1: Jelly Egg Spawn Cluster */}
            {p < 28 && (
              <g transform="translate(116 144)" opacity={clamp(1 - (p - 18) / 10, 0, 1)}>
                {[
                  [-20, -4], [-4, -10], [14, -6], [-12, 10], [4, 8], [20, 10], [-26, 12],
                ].map(([ex, ey]) => (
                  <g key={`${ex}-${ey}`} transform={`translate(${ex} ${ey + Math.sin(t * 2 + ex) * 1.5})`}>
                    <circle r="11" fill="#ecfdf5" opacity="0.72" stroke="#99f6e4" strokeWidth="1.2" />
                    <circle r="4.8" fill="#1e293b" />
                  </g>
                ))}
                <text x="0" y="34" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#ffffff">
                  Spawn (Jelly Eggs)
                </text>
              </g>
            )}

            {/* STAGES 2, 3, 4: Smoothly morphing Tadpole -> Froglet -> Adult Frog */}
            {p >= 18 && (
              <g transform={`translate(${creatureX} ${creatureY})`}>
                {/* Tail (shrinks away in Froglet -> Adult) */}
                {tailLen > 1 && (
                  <g>
                    <path
                      d={`M -16 0 Q ${-16 - tailLen * 0.5} ${tailWag * 0.7} ${-16 - tailLen} ${tailWag}`}
                      fill="none"
                      stroke="#84cc16"
                      strokeWidth="12"
                      strokeLinecap="round"
                      opacity="0.45"
                    />
                    <path
                      d={`M -16 0 Q ${-16 - tailLen * 0.5} ${tailWag * 0.7} ${-16 - tailLen} ${tailWag}`}
                      fill="none"
                      stroke={bodyColor}
                      strokeWidth="5.5"
                      strokeLinecap="round"
                    />
                  </g>
                )}

                {/* Back Hind Leg (strong muscular leg grows first!) */}
                {backLegGrow > 0.04 && (
                  <g transform={`translate(-10 8) scale(${backLegGrow})`}>
                    <path
                      d="M 0 0 Q -20 12 -8 24 L -26 24"
                      fill="none"
                      stroke="#15803d"
                      strokeWidth="6.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path d="M -26 24 L -34 20 M -26 24 L -35 25 M -26 24 L -32 30" stroke="#15803d" strokeWidth="2.5" strokeLinecap="round" />
                  </g>
                )}

                {/* Front Leg (grows after back legs) */}
                {frontLegGrow > 0.04 && (
                  <g transform={`translate(14 8) scale(${frontLegGrow})`}>
                    <path
                      d="M 0 0 L 8 18 L 18 22"
                      fill="none"
                      stroke="#15803d"
                      strokeWidth="4.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </g>
                )}

                {/* Body */}
                <ellipse
                  cx="0"
                  cy="0"
                  rx={20 + greenBlend * 4}
                  ry={12 + greenBlend * 4}
                  fill={bodyColor}
                  stroke="#14532d"
                  strokeWidth="2"
                />

                {/* Adult belly & pulsing breathing throat sac */}
                {greenBlend > 0.25 && (
                  <ellipse
                    cx="14"
                    cy={6}
                    rx={8 * throatPulse}
                    ry={5.5 * throatPulse}
                    fill="#fef9c3"
                    opacity={greenBlend}
                  />
                )}

                {/* Spots on Froglet / Adult */}
                {greenBlend > 0.35 && (
                  <g fill="#14532d" opacity={greenBlend * 0.7}>
                    <circle cx="-6" cy="-5" r="3" />
                    <circle cx="4" cy="-7" r="2.4" />
                    <circle cx="-12" cy="2" r="2.2" />
                  </g>
                )}

                {/* External Feathery Gills (visible in Tadpole stage only) */}
                {gillOpacity > 0.05 && (
                  <g stroke="#fb7185" strokeWidth="2.2" strokeLinecap="round" opacity={gillOpacity}>
                    <path d="M 4 -8 L -4 -18 M 6 -6 L -6 -13 M 4 8 L -4 18" />
                  </g>
                )}

                {/* Prominent Eyes */}
                <circle cx="14" cy={-5 - greenBlend * 6} r={4 + greenBlend * 2} fill="#facc15" stroke="#14532d" strokeWidth="1.2" />
                <circle cx="15" cy={-5 - greenBlend * 6} r={2 + greenBlend * 0.6} fill="#0f172a" />
              </g>
            )}
          </svg>
        </Scene>
      )}

      {/* Stage Trait Comparison Strip */}
      <div className="grid grid-cols-3 gap-2 py-1 text-center">
        <div className="px-2 py-1">
          <div className="text-[10px] font-bold uppercase tracking-wide text-slate-400">Habitat</div>
          <div className="text-xs font-bold text-slate-800">{stage.habitat}</div>
        </div>
        <div className="px-2 py-1">
          <div className="text-[10px] font-bold uppercase tracking-wide text-slate-400">Breathing</div>
          <div className="text-xs font-bold text-teal-800">{stage.breathing}</div>
        </div>
        <div className="px-2 py-1">
          <div className="text-[10px] font-bold uppercase tracking-wide text-slate-400">Tail</div>
          <div className="text-xs font-bold text-slate-800">{stage.tail}</div>
        </div>
      </div>

      <SliderRow
        label="Metamorphosis"
        value={p}
        min={0}
        max={100}
        onChange={setProgress}
        displayValue={`${p}%`}
      />
    </LabShell>
  );
}
