import { useId, useState } from 'react';
import { Pause, Play } from 'lucide-react';
import { clamp, useTick } from './labHooks';
import { BioDefs, LabShell, Pill, Scene, SliderRow } from './LabUI';

const STAGES = [
  { id: 'seed', label: '1. Seed', minDay: 0, maxDay: 6, jumpDay: 3, desc: 'A dormant bean seed absorbs water in warm, moist aerated soil and softens its seed coat.' },
  { id: 'sprout', label: '2. Sprout', minDay: 7, maxDay: 14, jumpDay: 11, desc: 'The radicle root pushes downward first, then a curved young shoot pushes up toward light.' },
  { id: 'seedling', label: '3. Seedling', minDay: 15, maxDay: 24, jumpDay: 20, desc: 'Green leaves unfold to make food by photosynthesis while branching roots absorb water & minerals.' },
  { id: 'mature', label: '4. Mature Plant', minDay: 25, maxDay: 36, jumpDay: 31, desc: 'The stem grows tall and sturdy with multiple pairs of broad green leaves and dense underground roots.' },
  { id: 'flower', label: '5. Flower', minDay: 37, maxDay: 46, jumpDay: 42, desc: 'Blossoms open on the plant. Pollination turns each flower into a future fruit (bean pod).' },
  { id: 'pod', label: '6. Pod with Seeds', minDay: 47, maxDay: 55, jumpDay: 51, desc: 'Bean pods swell with new seeds growing safely inside — each seed holds a new baby embryo!' },
  { id: 'dry', label: '7. Dries & Restarts', minDay: 56, maxDay: 60, jumpDay: 58, desc: 'The parent plant dries up, pods split open, and ripe seeds fall to soil to begin the cycle again.' },
];

function stageForDay(day) {
  return STAGES.find((s) => day >= s.minDay && day <= s.maxDay) || STAGES[STAGES.length - 1];
}

// Ring positions around central plant cutaway
const RING_NODES = [
  { id: 'seed', label: 'Seed', x: 78, y: 196 },
  { id: 'sprout', label: 'Sprout', x: 52, y: 118 },
  { id: 'seedling', label: 'Seedling', x: 96, y: 48 },
  { id: 'mature', label: 'Mature', x: 320, y: 26 },
  { id: 'flower', label: 'Flower', x: 544, y: 48 },
  { id: 'pod', label: 'Pod + Seeds', x: 588, y: 118 },
  { id: 'dry', label: 'Dries', x: 562, y: 196 },
];

export function S04PlantLifeCycleSim() {
  const uid = useId();
  const t = useTick(true);
  const [manualDay, setManualDay] = useState(0);
  const [playAnchor, setPlayAnchor] = useState(null); // { startDay, startT } | null
  const [visited, setVisited] = useState({ seed: true });

  const playing = playAnchor !== null;
  const day = playing
    ? Math.round((playAnchor.startDay + (t - playAnchor.startT) * 4.5) % 61)
    : manualDay;

  const activeStage = stageForDay(day);
  const visitedMap = { ...visited, [activeStage.id]: true };
  const visitedCount = STAGES.filter((s) => visitedMap[s.id]).length;
  const completed = visitedCount === STAGES.length;

  // Smooth interpolation factors driven by day 0..60
  const rootGrow = clamp((day - 4) / 22, 0, 1);
  const stemGrow = clamp((day - 6) / 28, 0, 1);
  const leafGrow = clamp((day - 12) / 20, 0, 1);
  const upperLeafGrow = clamp((day - 20) / 16, 0, 1);
  const flowerGrow = day < 36 ? 0 : day < 48 ? clamp((day - 36) / 6, 0, 1) : clamp(1 - (day - 48) / 4, 0, 1);
  const podGrow = clamp((day - 45) / 8, 0, 1);
  const dryFade = clamp((day - 54) / 6, 0, 1);
  const seedDrop = clamp((day - 56) / 4, 0, 1);

  const leafFill = dryFade > 0.45 ? '#b45309' : dryFade > 0.15 ? '#ca8a04' : '#22c55e';
  const leafStroke = dryFade > 0.35 ? '#78350f' : '#15803d';
  const stemStroke = dryFade > 0.4 ? '#92400e' : '#15803d';
  const podFill = dryFade > 0.35 ? '#d97706' : '#4ade80';
  const podStroke = dryFade > 0.35 ? '#78350f' : '#15803d';

  const sway = playing ? Math.sin(t * 2.2) * (1 - dryFade) * 2.2 : 0;

  function selectDay(nextDay) {
    setPlayAnchor(null);
    setManualDay(nextDay);
    const st = stageForDay(nextDay);
    setVisited((prev) => ({ ...prev, [st.id]: true }));
  }

  function togglePlay() {
    if (playing) {
      setManualDay(day);
      setPlayAnchor(null);
      setVisited((prev) => ({ ...prev, [activeStage.id]: true }));
    } else {
      setPlayAnchor({ startDay: manualDay >= 60 ? 0 : manualDay, startT: t });
    }
  }

  const stemH = stemGrow * 116;

  return (
    <LabShell
      question="How does a single bean seed grow, flower, make pods, and restart the cycle?"
      note={`Day ${day} (${activeStage.label}): ${activeStage.desc} (${visitedCount}/7 stages explored)`}
      completed={completed}
    >
      {/* Stage Quick-Jump Pills */}
      <div className="flex flex-wrap justify-center gap-1.5">
        <Pill active={playing} onClick={togglePlay} className="inline-flex items-center gap-1">
          {playing ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
          {playing ? 'Pause' : 'Play Cycle'}
        </Pill>
        {STAGES.map((s) => (
          <Pill
            key={s.id}
            active={activeStage.id === s.id}
            onClick={() => selectDay(s.jumpDay)}
          >
            {s.label} {visitedMap[s.id] ? '✓' : ''}
          </Pill>
        ))}
      </div>

      <Scene>
        <svg viewBox="0 0 640 278" className="h-[245px] w-full sm:h-[296px]">
          <defs>
            <linearGradient id={`${uid}-soil`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#92400e" />
              <stop offset="100%" stopColor="#451a03" />
            </linearGradient>
          </defs>
          <BioDefs prefix={uid} />
          <rect width="640" height="278" fill={`url(#${uid}-sky)`} />

          {/* Sun orb */}
          <circle cx="486" cy="80" r="18" fill="#facc15" opacity={dryFade > 0.5 ? 0.55 : 0.9} />

          {/* Curved circular cycle track around center */}
          <path
            d="M 88 214 C 34 150, 42 62, 118 42 C 235 16, 405 16, 522 42 C 598 62, 606 150, 552 214"
            fill="none"
            stroke="#99f6e4"
            strokeWidth="3.5"
            strokeDasharray="6 5"
          />
          {/* Return arrow along soil from Dries -> Seed */}
          <path
            d="M 552 228 C 440 264, 200 264, 88 228"
            fill="none"
            stroke="#0f766e"
            strokeWidth="2.5"
            strokeDasharray="5 4"
            opacity="0.7"
          />
          <polygon points="88,228 100,224 96,236" fill="#0f766e" opacity="0.75" />
          <text x="320" y="266" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#0f766e">
            Fresh seeds fall into soil → Life cycle repeats!
          </text>

          {/* Clickable Cycle Ring Nodes */}
          {RING_NODES.map((node) => {
            const st = STAGES.find((s) => s.id === node.id);
            const isActive = activeStage.id === node.id;
            const isDone = Boolean(visitedMap[node.id]);
            return (
              <g
                key={node.id}
                transform={`translate(${node.x} ${node.y})`}
                onClick={() => selectDay(st.jumpDay)}
                style={{ cursor: 'pointer' }}
              >
                <rect
                  x="-42"
                  y="-13"
                  width="84"
                  height="26"
                  rx="13"
                  fill={isActive ? '#0f766e' : isDone ? '#ecfdf5' : '#ffffff'}
                  stroke={isActive ? '#0f766e' : isDone ? '#10b981' : '#94a3b8'}
                  strokeWidth={isActive ? 2.5 : 1.5}
                />
                <text
                  y="4"
                  textAnchor="middle"
                  fontSize="9.5"
                  fontWeight="700"
                  fill={isActive ? '#ffffff' : isDone ? '#065f46' : '#334155'}
                >
                  {node.label}
                </text>
              </g>
            );
          })}

          {/* Central Soil Cutaway Box */}
          <g transform="translate(320 192)">
            {/* Soil ground */}
            <rect x="-152" y="0" width="304" height="58" rx="10" fill={`url(#${uid}-soil)`} stroke="#451a03" strokeWidth="2" />
            <path d="M -152 0 H 152" stroke="#15803d" strokeWidth="4" />

            {/* Underground roots */}
            {rootGrow > 0.02 && (
              <g stroke="#e7e5e4" strokeLinecap="round" fill="none" opacity={1 - dryFade * 0.45}>
                <path d={`M 0 2 Q ${-4 * rootGrow} ${20 * rootGrow} 0 ${46 * rootGrow}`} strokeWidth="3.2" />
                <path d={`M 0 ${14 * rootGrow} Q ${-24 * rootGrow} ${22 * rootGrow} ${-48 * rootGrow} ${36 * rootGrow}`} strokeWidth="2" />
                <path d={`M 0 ${16 * rootGrow} Q ${26 * rootGrow} ${24 * rootGrow} ${50 * rootGrow} ${38 * rootGrow}`} strokeWidth="2" />
                <path d={`M 0 ${26 * rootGrow} Q ${-18 * rootGrow} ${38 * rootGrow} ${-30 * rootGrow} ${48 * rootGrow}`} strokeWidth="1.5" />
                <path d={`M 0 ${28 * rootGrow} Q ${18 * rootGrow} ${40 * rootGrow} ${32 * rootGrow} ${48 * rootGrow}`} strokeWidth="1.5" />
              </g>
            )}

            {/* Original planted bean seed */}
            <ellipse
              cx="0"
              cy="6"
              rx={day < 10 ? 9 : 7}
              ry={day < 10 ? 5.5 : 4}
              fill="#991b1b"
              stroke="#450a0a"
              strokeWidth="1.2"
              opacity={day > 32 ? 0.2 : 1}
            />

            {/* Growing bean plant above soil */}
            {stemGrow > 0.01 && (
              <g transform={`rotate(${sway} 0 0)`}>
                <path
                  d={`M 0 0 Q ${day < 13 ? -12 : -4} ${-stemH * 0.45} 0 ${-stemH}`}
                  fill="none"
                  stroke={stemStroke}
                  strokeWidth={2.5 + stemGrow * 3.5}
                  strokeLinecap="round"
                />

                {/* First leaf pair (cotyledon + primary) */}
                {leafGrow > 0.05 && (
                  <g transform={`translate(0 ${-Math.min(stemH, 48)}) scale(${leafGrow})`}>
                    <path d="M 0 0 C -18 -14 -42 -10 -46 4 C -30 14 -12 10 0 0 Z" fill={leafFill} stroke={leafStroke} strokeWidth="1.5" />
                    <path d="M 0 0 C 18 -14 42 -10 46 4 C 30 14 12 10 0 0 Z" fill={leafFill} stroke={leafStroke} strokeWidth="1.5" />
                  </g>
                )}

                {/* Upper leaf pairs */}
                {upperLeafGrow > 0.05 && (
                  <g transform={`translate(0 ${-Math.min(stemH, 86)}) scale(${upperLeafGrow})`}>
                    <path d="M 0 0 C -16 -14 -38 -10 -40 4 C -24 12 -10 8 0 0 Z" fill={leafFill} stroke={leafStroke} strokeWidth="1.5" />
                    <path d="M 0 0 C 16 -14 38 -10 40 4 C 24 12 10 8 0 0 Z" fill={leafFill} stroke={leafStroke} strokeWidth="1.5" />
                  </g>
                )}

                {/* Crown leaves */}
                {upperLeafGrow > 0.25 && (
                  <g transform={`translate(0 ${-stemH}) scale(${upperLeafGrow * 0.85})`}>
                    <path d="M 0 0 C -12 -16 -24 -18 -26 -6 C -16 2 -6 2 0 0 Z" fill={leafFill} stroke={leafStroke} strokeWidth="1.3" />
                    <path d="M 0 0 C 12 -16 24 -18 26 -6 C 16 2 6 2 0 0 Z" fill={leafFill} stroke={leafStroke} strokeWidth="1.3" />
                  </g>
                )}

                {/* Flowers (white/pink blossoms) */}
                {flowerGrow > 0.05 && (
                  <>
                    {[
                      { x: -24, y: -74 },
                      { x: 24, y: -96 },
                      { x: -16, y: -110 },
                    ].map((fl) => (
                      <g
                        key={`${fl.x}-${fl.y}`}
                        transform={`translate(${fl.x} ${fl.y}) scale(${flowerGrow})`}
                      >
                        <circle cx="-5" cy="0" r="5.5" fill="#fbcfe8" stroke="#be185d" strokeWidth="1" />
                        <circle cx="5" cy="0" r="5.5" fill="#fbcfe8" stroke="#be185d" strokeWidth="1" />
                        <circle cx="0" cy="-5" r="5.5" fill="#ffffff" stroke="#be185d" strokeWidth="1" />
                        <circle cx="0" cy="0" r="3" fill="#facc15" />
                      </g>
                    ))}
                  </>
                )}

                {/* Bean Pods (with visible seeds inside) */}
                {podGrow > 0.05 && (
                  <>
                    {[
                      { x: -26, y: -72, rot: 22 },
                      { x: 26, y: -88, rot: -20 },
                    ].map((pd) => (
                      <g
                        key={`${pd.x}-${pd.y}`}
                        transform={`translate(${pd.x} ${pd.y}) rotate(${pd.rot}) scale(${podGrow})`}
                      >
                        <path
                          d="M -4 0 C -14 14 -12 36 -2 44 C 8 36 10 14 2 0 Z"
                          fill={podFill}
                          stroke={podStroke}
                          strokeWidth="1.8"
                        />
                        <circle cx="-1" cy="14" r="3.6" fill="#991b1b" />
                        <circle cx="-1" cy="24" r="3.6" fill="#991b1b" />
                        <circle cx="-1" cy="34" r="3.6" fill="#991b1b" />
                      </g>
                    ))}
                  </>
                )}
              </g>
            )}

            {/* Dropping fresh bean seeds in Dry/Restart stage */}
            {seedDrop > 0.05 && (
              <g>
                {[-38, -22, 34, 52].map((sx, i) => (
                  <ellipse
                    key={sx}
                    cx={sx}
                    cy={-60 + seedDrop * (60 + (i % 2) * 8)}
                    rx="5"
                    ry="3.2"
                    fill="#991b1b"
                    stroke="#450a0a"
                    strokeWidth="0.9"
                  />
                ))}
              </g>
            )}

            {/* Subtle Day counter */}
            <text x="-140" y="-128" fontSize="11" fontWeight="800" fill="#0f766e">
              Day {day} / 60
            </text>
          </g>
        </svg>
      </Scene>

      <SliderRow
        label="Timeline (days)"
        value={day}
        min={0}
        max={60}
        onChange={selectDay}
        displayValue={`Day ${day}`}
      />
    </LabShell>
  );
}
