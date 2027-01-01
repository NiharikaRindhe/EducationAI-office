import { useState } from 'react';
import { LabCanvas } from '../../Chapter01/sims/LabPrimitives';
import { clamp01, lerp } from '../../Chapter01/sims/labMath';
import flowerAnatomyImg from '../assets/flower_anatomy.webp';

// =====================================================================
// SIM 17: Flower Anatomy & Unisexual / Bisexual Classification (Fig. 7.7)
// =====================================================================
const FLOWER_PARTS = [
  {
    id: 'stigma',
    label: 'Stigma (Pistil)',
    role: 'Sticky top of pistil; receives pollen grains',
    tx: 168,
    ty: 96,
    col: '#15803d',
    group: 'Pistil (Female)',
  },
  {
    id: 'style',
    label: 'Style (Pistil)',
    role: 'Elongated stalk connecting stigma to ovary',
    tx: 168,
    ty: 134,
    col: '#16a34a',
    group: 'Pistil (Female)',
  },
  {
    id: 'ovary',
    label: 'Ovary & Ovule',
    role: 'Swollen base; ovule holds female germ-cell',
    tx: 168,
    ty: 194,
    col: '#0f766e',
    group: 'Pistil (Female)',
  },
  {
    id: 'anther',
    label: 'Anther (Stamen)',
    role: 'Produces yellowish pollen grains (carry male germ-cell)',
    tx: 211,
    ty: 125,
    col: '#ca8a04',
    group: 'Stamen (Male)',
  },
  {
    id: 'filament',
    label: 'Filament (Stamen)',
    role: 'Slender stalk supporting the anther',
    tx: 202,
    ty: 159,
    col: '#eab308',
    group: 'Stamen (Male)',
  },
  {
    id: 'petal',
    label: 'Petals (Corolla)',
    role: 'Coloured whorl; attracts insects & shields inner parts',
    tx: 108,
    ty: 159,
    col: '#e11d48',
    group: 'Outer Whorl',
  },
  {
    id: 'sepal',
    label: 'Sepals (Calyx)',
    role: 'Green outer whorl protecting the unopened bud',
    tx: 125,
    ty: 222,
    col: '#4d7c0f',
    group: 'Outer Whorl',
  },
];

const FLOWER_EXAMPLES = [
  {
    id: 'papaya',
    name: 'Papaya Flower',
    answer: 'unisexual',
    note: 'Individual flower has EITHER stamens OR pistil',
  },
  {
    id: 'watermelon',
    name: 'Watermelon Flower',
    answer: 'unisexual',
    note: 'Male flowers (stamens) & female flowers (pistil) are separate',
  },
  {
    id: 'hibiscus',
    name: 'Hibiscus Flower',
    answer: 'bisexual',
    note: 'Single flower bears BOTH stamens & central pistil',
  },
  {
    id: 'mustard',
    name: 'Mustard Flower',
    answer: 'bisexual',
    note: 'Single flower contains BOTH stamens & pistil',
  },
];

export function Sim17FlowerAnatomy({ preset = 'anatomy' }) {
  const [selectedPart, setSelectedPart] = useState('stigma');
  const [picks, setPicks] = useState({
    papaya: null,
    watermelon: null,
    hibiscus: null,
    mustard: null,
  });

  if (preset === 'classify') {
    const score = FLOWER_EXAMPLES.filter((f) => picks[f.id] === f.answer).length;
    return (
      <LabCanvas showBench={false}>
        <g transform="translate(320, 24)">
          <rect x={-255} y={-14} width={510} height={28} rx={14} fill="#f1f5f9" stroke="#cbd5e1" />
          <text x={0} y={4} textAnchor="middle" fontSize={11} fontWeight="800" fill="#0f172a">
            Individual Flower Classifier: Unisexual vs Bisexual ({score}/4 Matched)
          </text>
        </g>

        {FLOWER_EXAMPLES.map((fl, idx) => {
          const x = 44 + idx * 140;
          const userPick = picks[fl.id];
          const isCorrect = userPick === fl.answer;
          const isWrong = userPick && userPick !== fl.answer;
          const border = isCorrect ? '#16a34a' : isWrong ? '#dc2626' : '#cbd5e1';
          const bg = isCorrect ? '#f0fdf4' : isWrong ? '#fef2f2' : '#ffffff';

          return (
            <g key={fl.id} transform={`translate(${x}, 50)`}>
              <rect x={0} y={0} width={130} height={246} rx={12} fill={bg} stroke={border} strokeWidth={1.8} />
              <text x={65} y={20} textAnchor="middle" fontSize={10.5} fontWeight="800" fill="#0f172a">
                {fl.name}
              </text>

              {/* Species-appropriate individual flower anatomy schematic */}
              <g transform="translate(65, 86)">
                {fl.id === 'papaya' && (
                  <>
                    {/* Left: Staminate flower | Right: Pistillate flower */}
                    <g transform="translate(-26, 0)">
                      <path d="M-14,16 Q-20,-18 -4,-14 Q0,-22 4,-14 Q20,-18 14,16 Z" fill="#fef3c7" stroke="#ca8a04" strokeWidth={1.3} />
                      {[-5, 0, 5].map((sx) => (
                        <g key={sx}>
                          <line x1={sx} y1={10} x2={sx * 1.4} y2={-12} stroke="#ca8a04" strokeWidth={1.6} />
                          <circle cx={sx * 1.4} cy={-13} r={2.6} fill="#facc15" />
                        </g>
                      ))}
                      <text x={0} y={30} textAnchor="middle" fontSize={7.8} fontWeight="700" fill="#92400e">♂ Stamen only</text>
                    </g>
                    <g transform="translate(26, 0)">
                      <path d="M-14,16 Q-20,-16 -4,-12 Q0,-20 4,-12 Q20,-16 14,16 Z" fill="#fef3c7" stroke="#ca8a04" strokeWidth={1.3} />
                      <ellipse cx={0} cy={4} rx={7} ry={10} fill="#bbf7d0" stroke="#15803d" strokeWidth={1.5} />
                      <line x1={0} y1={-6} x2={0} y2={-17} stroke="#15803d" strokeWidth={2.5} />
                      <ellipse cx={0} cy={-18} rx={5} ry={2.5} fill="#22c55e" />
                      <text x={0} y={30} textAnchor="middle" fontSize={7.8} fontWeight="700" fill="#15803d">♀ Pistil only</text>
                    </g>
                  </>
                )}

                {fl.id === 'watermelon' && (
                  <>
                    <g transform="translate(-26, 0)">
                      <path d="M-16,12 Q-18,-14 0,-18 Q18,-14 16,12 Z" fill="#fde047" stroke="#ca8a04" strokeWidth={1.3} />
                      {[-5, 0, 5].map((sx) => (
                        <g key={sx}>
                          <line x1={sx} y1={8} x2={sx * 1.2} y2={-10} stroke="#b45309" strokeWidth={1.5} />
                          <circle cx={sx * 1.2} cy={-11} r={2.4} fill="#f59e0b" />
                        </g>
                      ))}
                      <text x={0} y={30} textAnchor="middle" fontSize={7.8} fontWeight="700" fill="#92400e">♂ Stamen only</text>
                    </g>
                    <g transform="translate(26, 0)">
                      <circle cx={0} cy={14} r={7} fill="#86efac" stroke="#15803d" strokeWidth={1.4} />
                      <path d="M-14,8 Q-16,-14 0,-16 Q16,-14 14,8 Z" fill="#fde047" stroke="#ca8a04" strokeWidth={1.3} />
                      <line x1={0} y1={8} x2={0} y2={-10} stroke="#15803d" strokeWidth={2.4} />
                      <circle cx={0} cy={-12} r={3.5} fill="#22c55e" />
                      <text x={0} y={30} textAnchor="middle" fontSize={7.8} fontWeight="700" fill="#15803d">♀ Pistil only</text>
                    </g>
                  </>
                )}

                {fl.id === 'hibiscus' && (
                  <>
                    <ellipse cx={-20} cy={-4} rx={18} ry={22} fill="#fda4af" stroke="#e11d48" strokeWidth={1.3} />
                    <ellipse cx={20} cy={-4} rx={18} ry={22} fill="#fda4af" stroke="#e11d48" strokeWidth={1.3} />
                    <ellipse cx={0} cy={12} rx={9} ry={11} fill="#bbf7d0" stroke="#15803d" strokeWidth={1.6} />
                    <line x1={0} y1={2} x2={0} y2={-28} stroke="#be123c" strokeWidth={3} />
                    {[-10, -7, 7, 10].map((sx, i) => (
                      <g key={sx}>
                        <line x1={0} y1={-10 - i * 2} x2={sx} y2={-16 - i * 2} stroke="#ca8a04" strokeWidth={1.3} />
                        <circle cx={sx} cy={-16 - i * 2} r={2.5} fill="#facc15" />
                      </g>
                    ))}
                    <circle cx={-3} cy={-30} r={2.6} fill="#15803d" />
                    <circle cx={3} cy={-30} r={2.6} fill="#15803d" />
                    <text x={0} y={34} textAnchor="middle" fontSize={7.8} fontWeight="700" fill="#0f766e">♂ Stamens + ♀ Pistil</text>
                  </>
                )}

                {fl.id === 'mustard' && (
                  <>
                    <ellipse cx={-18} cy={0} rx={15} ry={11} fill="#fef08a" stroke="#ca8a04" strokeWidth={1.3} />
                    <ellipse cx={18} cy={0} rx={15} ry={11} fill="#fef08a" stroke="#ca8a04" strokeWidth={1.3} />
                    <ellipse cx={0} cy={-16} rx={11} ry={14} fill="#fef08a" stroke="#ca8a04" strokeWidth={1.3} />
                    <ellipse cx={0} cy={6} rx={6} ry={10} fill="#bbf7d0" stroke="#15803d" strokeWidth={1.5} />
                    <line x1={0} y1={-4} x2={0} y2={-22} stroke="#15803d" strokeWidth={2.4} />
                    <circle cx={0} cy={-23} r={3} fill="#22c55e" />
                    {[-11, -7, 7, 11].map((sx) => (
                      <g key={sx}>
                        <line x1={sx * 0.5} y1={10} x2={sx} y2={-14} stroke="#b45309" strokeWidth={1.4} />
                        <circle cx={sx} cy={-15} r={2.3} fill="#f59e0b" />
                      </g>
                    ))}
                    <text x={0} y={34} textAnchor="middle" fontSize={7.8} fontWeight="700" fill="#0f766e">♂ Stamens + ♀ Pistil</text>
                  </>
                )}
              </g>

              {/* Classifier buttons */}
              <g
                onClick={() => setPicks((prev) => ({ ...prev, [fl.id]: 'unisexual' }))}
                style={{ cursor: 'pointer' }}
              >
                <rect
                  x={12}
                  y={138}
                  width={106}
                  height={26}
                  rx={8}
                  fill={userPick === 'unisexual' ? '#0f766e' : '#f1f5f9'}
                  stroke={userPick === 'unisexual' ? '#0f766e' : '#cbd5e1'}
                />
                <text
                  x={65}
                  y={155}
                  textAnchor="middle"
                  fontSize={9.4}
                  fontWeight="800"
                  fill={userPick === 'unisexual' ? '#ffffff' : '#334155'}
                >
                  Unisexual
                </text>
              </g>

              <g
                onClick={() => setPicks((prev) => ({ ...prev, [fl.id]: 'bisexual' }))}
                style={{ cursor: 'pointer' }}
              >
                <rect
                  x={12}
                  y={170}
                  width={106}
                  height={26}
                  rx={8}
                  fill={userPick === 'bisexual' ? '#0f766e' : '#f1f5f9'}
                  stroke={userPick === 'bisexual' ? '#0f766e' : '#cbd5e1'}
                />
                <text
                  x={65}
                  y={187}
                  textAnchor="middle"
                  fontSize={9.4}
                  fontWeight="800"
                  fill={userPick === 'bisexual' ? '#ffffff' : '#334155'}
                >
                  Bisexual
                </text>
              </g>

              <text
                x={65}
                y={216}
                textAnchor="middle"
                fontSize={8.2}
                fontWeight="800"
                fill={isCorrect ? '#15803d' : isWrong ? '#dc2626' : '#64748b'}
              >
                {isCorrect ? 'Correct!' : isWrong ? 'Check stamens & pistil' : 'Tap to classify flower'}
              </text>
              <text x={65} y={232} textAnchor="middle" fontSize={7.2} fontWeight="600" fill="#475569">
                {isCorrect ? (fl.answer === 'unisexual' ? 'Either stamens or pistil' : 'Both stamens & pistil') : 'Inspect individual flower'}
              </text>
            </g>
          );
        })}

        <g transform="translate(320, 326)">
          <rect x={-270} y={-14} width={540} height={26} rx={10} fill="#f0fdfa" stroke="#99f6e4" />
          <text x={0} y={3} textAnchor="middle" fontSize={9} fontWeight="700" fill="#0f766e">
            Classify individual flowers (not whole species). Bisexual flowers can still undergo cross-pollination!
          </text>
        </g>
      </LabCanvas>
    );
  }

  const isDissect = preset === 'dissect';
  const activePart = FLOWER_PARTS.find((p) => p.id === selectedPart) || FLOWER_PARTS[0];
  const displayedParts = isDissect
    ? FLOWER_PARTS.filter((p) => p.id !== 'petal' && p.id !== 'sepal')
    : FLOWER_PARTS;

  return (
    <LabCanvas showBench={false}>
      <g transform="translate(320, 24)">
        <rect x={-250} y={-14} width={500} height={28} rx={14} fill="#f1f5f9" stroke="#cbd5e1" />
        <text x={0} y={4} textAnchor="middle" fontSize={11} fontWeight="800" fill="#0f172a">
          {isDissect
            ? 'Virtual Dissection: Sepals & Petals Removed → Inner Reproductive Whorls'
            : 'Fig. 7.7 Longitudinal Section of Flower (Click Any Part)'}
        </text>
      </g>

      {/* Left diagram box */}
      <rect x={44} y={50} width={250} height={248} rx={14} fill="#ffffff" stroke="#cbd5e1" />
      <image
        href={flowerAnatomyImg}
        x={56}
        y={58}
        width={224}
        height={224}
        preserveAspectRatio="xMidYMid meet"
      />

      {/* Virtual removal veil over outer petals & sepals in Dissect mode */}
      {isDissect && (
        <g>
          <path
            d="M56,120 Q112,120 132,190 L132,248 L56,248 Z"
            fill="#ffffff"
            opacity={0.78}
          />
          <path
            d="M280,120 Q224,120 204,190 L204,248 L280,248 Z"
            fill="#ffffff"
            opacity={0.78}
          />
          <rect x={60} y={260} width={218} height={22} rx={7} fill="#f8fafc" stroke="#cbd5e1" strokeDasharray="3 2" />
          <text x={169} y={275} textAnchor="middle" fontSize={8.4} fontWeight="700" fill="#64748b">
            Outer sepals &amp; petals removed virtually
          </text>
        </g>
      )}

      {/* Leader pointers & clickable markers */}
      {displayedParts.map((part) => {
        const active = part.id === activePart.id;
        return (
          <g
            key={part.id}
            onClick={() => setSelectedPart(part.id)}
            style={{ cursor: 'pointer' }}
          >
            {active && (
              <circle cx={part.tx} cy={part.ty} r={14} fill={part.col} opacity={0.22} />
            )}
            <circle
              cx={part.tx}
              cy={part.ty}
              r={active ? 6 : 4.2}
              fill={part.col}
              stroke="#ffffff"
              strokeWidth={1.8}
            />
          </g>
        );
      })}

      {/* Fixed clean leader callout to active part */}
      <line
        x1={activePart.tx}
        y1={activePart.ty}
        x2={294}
        y2={106}
        stroke={activePart.col}
        strokeWidth={1.8}
        strokeDasharray="3 2"
      />
      <circle cx={294} cy={106} r={3.5} fill={activePart.col} />

      {/* Right interactive part selector & role inspector */}
      <rect x={306} y={50} width={290} height={248} rx={14} fill="#ffffff" stroke="#cbd5e1" />
      <text x={451} y={72} textAnchor="middle" fontSize={11} fontWeight="800" fill="#0f766e">
        Select Floral Part to Inspect
      </text>

      {FLOWER_PARTS.map((part, i) => {
        const disabled = isDissect && (part.id === 'petal' || part.id === 'sepal');
        const colIdx = i % 2;
        const rowIdx = Math.floor(i / 2);
        const bx = 318 + colIdx * 136;
        const by = 82 + rowIdx * 32;
        const active = part.id === activePart.id && !disabled;

        return (
          <g
            key={part.id}
            onClick={() => !disabled && setSelectedPart(part.id)}
            style={{ cursor: disabled ? 'default' : 'pointer', opacity: disabled ? 0.35 : 1 }}
          >
            <rect
              x={bx}
              y={by}
              width={130}
              height={26}
              rx={8}
              fill={active ? part.col : '#f8fafc'}
              stroke={active ? part.col : '#cbd5e1'}
            />
            <circle cx={bx + 12} cy={by + 13} r={4} fill={active ? '#ffffff' : part.col} />
            <text
              x={bx + 22}
              y={by + 17}
              fontSize={9}
              fontWeight="800"
              fill={active ? '#ffffff' : '#1e293b'}
            >
              {part.label}
            </text>
          </g>
        );
      })}

      {/* Active part function detail box */}
      <rect x={318} y={214} width={266} height={72} rx={10} fill="#f0fdfa" stroke="#5eead4" />
      <text x={330} y={232} fontSize={9.6} fontWeight="800" fill="#0f766e">
        {activePart.label} · {activePart.group}
      </text>
      <text x={330} y={250} fontSize={8.8} fontWeight="700" fill="#334155">
        {activePart.role}
      </text>
      <text x={330} y={272} fontSize={8} fontWeight="700" fill="#b45309">
        Note: Pollen grain carries male germ-cell (not a single gamete).
      </text>
    </LabCanvas>
  );
}

// =====================================================================
// SIM 18: Pollination — Self, Cross & Agents
// =====================================================================
export function Sim18PollinationAgents({ preset = 'cross_insect', values = {} }) {
  const p = clamp01((values.progress ?? 75) / 100);
  const isSelf = preset === 'self_insect';
  const isWind = preset === 'cross_wind';
  const isWater = preset === 'cross_water';

  // Pollen path coordinates
  const startX = 166;
  const startY = isWater ? 202 : 138;
  const endX = isSelf ? 206 : 434;
  const endY = isWater ? 202 : 126;
  const arcLift = isSelf ? 40 : isWind ? 76 : isWater ? 14 : 74;

  const px = (1 - p) * (1 - p) * startX + 2 * (1 - p) * p * ((startX + endX) / 2) + p * p * endX;
  const py =
    (1 - p) * (1 - p) * startY +
    2 * (1 - p) * p * (Math.min(startY, endY) - arcLift) +
    p * p * endY;

  const agentBadge = isSelf
    ? 'Self-Pollination (Same Flower / Same Plant)'
    : isWind
      ? 'Cross-Pollination via Wind'
      : isWater
        ? 'Cross-Pollination via Water Currents'
        : 'Cross-Pollination via Insect';

  return (
    <LabCanvas showBench={false}>
      <g transform="translate(320, 24)">
        <rect x={-250} y={-14} width={500} height={28} rx={14} fill="#f1f5f9" stroke="#cbd5e1" />
        <text x={0} y={4} textAnchor="middle" fontSize={11} fontWeight="800" fill="#0f172a">
          {agentBadge}
        </text>
      </g>

      <rect x={44} y={50} width={552} height={248} rx={14} fill="#ffffff" stroke="#cbd5e1" />

      {/* Water habitat backdrop for aquatic pollination */}
      {isWater && (
        <g>
          <rect x={48} y={176} width={544} height={118} rx={10} fill="#e0f2fe" opacity={0.7} />
          <path
            d="M48,176 Q140,168 232,176 T416,176 T592,176"
            fill="none"
            stroke="#0284c7"
            strokeWidth={2}
          />
          {[120, 250, 380].map((wx) => (
            <path
              key={wx}
              d={`M${wx},232 Q${wx + 24},224 ${wx + 48},232`}
              fill="none"
              stroke="#0369a1"
              strokeWidth={1.6}
              strokeDasharray="4 3"
            />
          ))}
          <text x={320} y={272} textAnchor="middle" fontSize={9} fontWeight="800" fill="#0369a1">
            Water currents carry pollen between compatible aquatic flowers
          </text>
        </g>
      )}

      {/* Wind streamlines */}
      {isWind && (
        <g>
          {[92, 114, 136].map((wy, idx) => (
            <path
              key={wy}
              d={`M110,${wy} Q280,${wy - 18 + idx * 5} 480,${wy - 4}`}
              fill="none"
              stroke="#38bdf8"
              strokeWidth={1.8}
              strokeDasharray="8 5"
              opacity={0.75}
            />
          ))}
        </g>
      )}

      {/* Plant A (Left) */}
      <g transform="translate(186, 266)">
        <rect x={-46} y={0} width={92} height={18} rx={5} fill="#d6b384" stroke="#92400e" strokeWidth={1.2} />
        <line x1={0} y1={0} x2={0} y2={-114} stroke="#15803d" strokeWidth={5} strokeLinecap="round" />
        <ellipse cx={-20} cy={-44} rx={18} ry={8} fill="#4ade80" stroke="#15803d" transform="rotate(-24, -20, -44)" />
        <ellipse cx={20} cy={-56} rx={18} ry={8} fill="#4ade80" stroke="#15803d" transform="rotate(24, 20, -56)" />
        {/* Flower A */}
        <g transform={`translate(0, ${isWater ? -64 : -124})`}>
          {!isWind && !isWater && (
            <>
              <ellipse cx={-22} cy={-4} rx={18} ry={14} fill="#fda4af" stroke="#e11d48" strokeWidth={1.4} />
              <ellipse cx={22} cy={-4} rx={18} ry={14} fill="#fda4af" stroke="#e11d48" strokeWidth={1.4} />
            </>
          )}
          {isWind && (
            <path d="M-16,6 Q0,14 16,6" fill="none" stroke="#84cc16" strokeWidth={3} />
          )}
          {/* Stamen with anther at x=-20 */}
          <line x1={-10} y1={4} x2={-20} y2={-14} stroke="#ca8a04" strokeWidth={2} />
          <ellipse cx={-20} cy={-16} rx={6} ry={3.8} fill="#facc15" stroke="#a16207" />
          {/* Pistil with stigma at x=+20 (or center) */}
          <ellipse cx={16} cy={4} rx={7} ry={9} fill="#bbf7d0" stroke="#15803d" strokeWidth={1.5} />
          <line x1={16} y1={-4} x2={20} y2={-16} stroke="#15803d" strokeWidth={2.4} />
          <ellipse cx={20} cy={-18} rx={7} ry={3} fill="#22c55e" stroke="#15803d" />
        </g>
        <text x={0} y={30} textAnchor="middle" fontSize={9.4} fontWeight="800" fill="#15803d">
          Plant A (Same Species)
        </text>
      </g>

      {/* Plant B (Right) */}
      <g transform="translate(446, 266)" style={{ opacity: isSelf ? 0.35 : 1 }}>
        <rect x={-46} y={0} width={92} height={18} rx={5} fill="#d6b384" stroke="#92400e" strokeWidth={1.2} />
        <line x1={0} y1={0} x2={0} y2={-114} stroke="#15803d" strokeWidth={5} strokeLinecap="round" />
        <ellipse cx={-20} cy={-50} rx={18} ry={8} fill="#4ade80" stroke="#15803d" transform="rotate(-24, -20, -50)" />
        <ellipse cx={20} cy={-40} rx={18} ry={8} fill="#4ade80" stroke="#15803d" transform="rotate(24, 20, -40)" />
        {/* Flower B */}
        <g transform={`translate(0, ${isWater ? -64 : -124})`}>
          {!isWind && !isWater && (
            <>
              <ellipse cx={-22} cy={-4} rx={18} ry={14} fill="#fda4af" stroke="#e11d48" strokeWidth={1.4} />
              <ellipse cx={22} cy={-4} rx={18} ry={14} fill="#fda4af" stroke="#e11d48" strokeWidth={1.4} />
            </>
          )}
          {/* Stigma target at x=-12 */}
          <ellipse cx={-12} cy={4} rx={7} ry={9} fill="#bbf7d0" stroke="#15803d" strokeWidth={1.5} />
          <line x1={-12} y1={-4} x2={-12} y2={-16} stroke="#15803d" strokeWidth={2.4} />
          <ellipse cx={-12} cy={-18} rx={isWind ? 11 : 7} ry={3.5} fill="#22c55e" stroke="#15803d" />
          {/* Anther */}
          <line x1={12} y1={4} x2={20} y2={-12} stroke="#ca8a04" strokeWidth={2} />
          <ellipse cx={20} cy={-14} rx={5.5} ry={3.5} fill="#facc15" stroke="#a16207" />
        </g>
        <text x={0} y={30} textAnchor="middle" fontSize={9.4} fontWeight="800" fill="#15803d">
          Plant B (Same Species)
        </text>
      </g>

      {/* Dashed route arc */}
      <path
        d={`M${startX},${startY} Q${(startX + endX) / 2},${Math.min(startY, endY) - arcLift} ${endX},${endY}`}
        fill="none"
        stroke="#ca8a04"
        strokeWidth={2}
        strokeDasharray="5 4"
      />

      {/* Moving pollinator (bee) or pollen packet */}
      <g transform={`translate(${px}, ${py})`}>
        {!isWind && !isWater && (
          <g transform="translate(0, -14)">
            {/* Stylised bee */}
            <ellipse cx={-4} cy={-8} rx={7} ry={4} fill="#e0f2fe" stroke="#38bdf8" strokeWidth={1} transform="rotate(-25, -4, -8)" />
            <ellipse cx={4} cy={-8} rx={7} ry={4} fill="#e0f2fe" stroke="#38bdf8" strokeWidth={1} transform="rotate(25, 4, -8)" />
            <ellipse cx={0} cy={0} rx={11} ry={6.5} fill="#facc15" stroke="#1e293b" strokeWidth={1.4} />
            <line x1={-3} y1={-5.5} x2={-3} y2={5.5} stroke="#1e293b" strokeWidth={2} />
            <line x1={3} y1={-5.5} x2={3} y2={5.5} stroke="#1e293b" strokeWidth={2} />
          </g>
        )}
        <circle cx={0} cy={0} r={5.5} fill="#facc15" stroke="#92400e" strokeWidth={1.5} />
        {isWind && (
          <>
            <circle cx={-12} cy={6} r={3.5} fill="#fde047" stroke="#ca8a04" />
            <circle cx={10} cy={-6} r={3.2} fill="#fde047" stroke="#ca8a04" />
          </>
        )}
      </g>

      {/* Labels & guardrail callout */}
      <text x={156} y={96} textAnchor="middle" fontSize={8.8} fontWeight="800" fill="#a16207">
        Anther
      </text>
      <text x={isSelf ? 216 : 434} y={96} textAnchor="middle" fontSize={8.8} fontWeight="800" fill="#15803d">
        Stigma
      </text>

      <rect x={64} y={306} width={512} height={32} rx={10} fill="#f0fdfa" stroke="#5eead4" />
      <text x={320} y={326} textAnchor="middle" fontSize={9.2} fontWeight="800" fill="#0f766e">
        {p >= 0.9
          ? 'Pollen reached stigma (Pollination complete) — Fertilisation happens LATER after pollen tube grows!'
          : 'Pollination = transfer of pollen from anther to stigma (distinct from fertilisation).'}
      </text>
    </LabCanvas>
  );
}

// =====================================================================
// SIM 19: Pollen Tube Growth & Fertilisation (Fig. 7.8)
// =====================================================================
export function Sim19PollenTubeFertilisation({ preset = 'pathway', values = {} }) {
  const g = clamp01((values.growth ?? 75) / 100);
  const fused = g >= 0.88;

  if (preset === 'ovule_zoom') {
    const germProg = clamp01((g - 0.2) / 0.7);
    const maleX = lerp(224, 304, germProg);
    const maleY = lerp(114, 184, germProg);

    return (
      <LabCanvas showBench={false}>
        <g transform="translate(320, 24)">
          <rect x={-250} y={-14} width={500} height={28} rx={14} fill="#f1f5f9" stroke="#cbd5e1" />
          <text x={0} y={4} textAnchor="middle" fontSize={11} fontWeight="800" fill="#0f172a">
            Ovule Zoom: Male Germ-Cell + Female Germ-Cell → Zygote
          </text>
        </g>

        <rect x={48} y={52} width={544} height={246} rx={14} fill="#ffffff" stroke="#cbd5e1" />

        {/* Magnified Ovule + Embryo Sac */}
        <ellipse cx={320} cy={176} rx={124} ry={92} fill="#f0fdf4" stroke="#15803d" strokeWidth={2.5} />
        <ellipse cx={320} cy={178} rx={86} ry={62} fill="#dcfce7" stroke="#22c55e" strokeWidth={1.8} />
        <text x={320} y={102} textAnchor="middle" fontSize={9.8} fontWeight="800" fill="#15803d">
          Ovule Inside Ovary
        </text>

        {/* Pollen tube tip entering ovule */}
        <path
          d="M174,76 Q204,104 268,154"
          fill="none"
          stroke="#eab308"
          strokeWidth={11}
          strokeLinecap="round"
        />
        <path
          d="M174,76 Q204,104 268,154"
          fill="none"
          stroke="#fef9c3"
          strokeWidth={6}
          strokeLinecap="round"
        />
        <text x={156} y={76} textAnchor="end" fontSize={9.2} fontWeight="800" fill="#a16207">
          Pollen Tube Tip
        </text>

        {/* Female germ-cell / resulting Zygote */}
        {!fused ? (
          <>
            <circle cx={322} cy={186} r={18} fill="#f43f5e" opacity={0.22} stroke="#e11d48" strokeWidth={2} />
            <circle cx={322} cy={186} r={7} fill="#be123c" />
            <text x={322} y={220} textAnchor="middle" fontSize={9.2} fontWeight="800" fill="#9f1239">
              Female Germ-Cell (in Ovule)
            </text>

            <circle cx={maleX} cy={maleY} r={8} fill="#0284c7" stroke="#ffffff" strokeWidth={1.8} />
            <text x={maleX - 14} y={maleY - 12} textAnchor="end" fontSize={8.8} fontWeight="800" fill="#0369a1">
              Male Germ-Cell
            </text>
          </>
        ) : (
          <g>
            <circle cx={320} cy={184} r={24} fill="#0f766e" opacity={0.18} stroke="#0f766e" strokeWidth={2.5} />
            <circle cx={314} cy={184} r={7} fill="#0284c7" />
            <circle cx={326} cy={184} r={7} fill="#be123c" />
            <text x={320} y={224} textAnchor="middle" fontSize={10.5} fontWeight="800" fill="#0f766e">
              Zygote Formed! (Fertilisation Complete)
            </text>
          </g>
        )}

        {/* Guardrail side cards */}
        <rect x={464} y={84} width={114} height={184} rx={10} fill="#f8fafc" stroke="#cbd5e1" />
        <text x={521} y={106} textAnchor="middle" fontSize={9.4} fontWeight="800" fill="#0f172a">
          Key Distinction
        </text>
        <text x={521} y={132} textAnchor="middle" fontSize={8.2} fontWeight="700" fill="#a16207">
          Pollen grain stays
        </text>
        <text x={521} y={144} textAnchor="middle" fontSize={8.2} fontWeight="700" fill="#a16207">
          up on the stigma.
        </text>
        <text x={521} y={176} textAnchor="middle" fontSize={8.2} fontWeight="700" fill="#0369a1">
          Tube carries male
        </text>
        <text x={521} y={188} textAnchor="middle" fontSize={8.2} fontWeight="700" fill="#0369a1">
          germ-cell down.
        </text>
        <text x={521} y={220} textAnchor="middle" fontSize={8.2} fontWeight="700" fill="#0f766e">
          Fusion → Zygote
        </text>
        <text x={521} y={232} textAnchor="middle" fontSize={8.2} fontWeight="700" fill="#0f766e">
          (Chapter-level model).
        </text>
      </LabCanvas>
    );
  }

  // Fig. 7.8 full pistil pathway
  const tubeLen = g;
  const tipY = lerp(84, 240, tubeLen);
  const germY = lerp(84, 232, clamp01((g - 0.1) / 0.85));

  return (
    <LabCanvas showBench={false}>
      <g transform="translate(320, 24)">
        <rect x={-250} y={-14} width={500} height={28} rx={14} fill="#f1f5f9" stroke="#cbd5e1" />
        <text x={0} y={4} textAnchor="middle" fontSize={11} fontWeight="800" fill="#0f172a">
          Fig. 7.8 Germination of Pollen on Stigma &amp; Pollen Tube Growth
        </text>
      </g>

      <rect x={44} y={50} width={286} height={248} rx={14} fill="#ffffff" stroke="#cbd5e1" />

      {/* Pistil cross-section */}
      <g transform="translate(186, 0)">
        {/* Outer carpel wall: stigma -> style -> swollen ovary */}
        <path
          d="M-36,78 Q-42,66 -16,70 L-16,162 Q-52,188 -48,236 Q-42,276 0,278 Q42,276 48,236 Q52,188 16,162 L16,70 Q42,66 36,78 Q22,88 12,86 L12,168 Q40,192 38,234 Q34,264 0,266 Q-34,264 -38,234 Q-40,192 -12,168 L-12,86 Q-22,88 -36,78 Z"
          fill="#bbf7d0"
          stroke="#15803d"
          strokeWidth={2}
        />
        {/* Ovule inside ovary */}
        <ellipse cx={0} cy={224} rx={24} ry={28} fill="#f0fdf4" stroke="#16a34a" strokeWidth={1.8} />
        {/* Female germ-cell */}
        <circle cx={0} cy={230} r={8.5} fill={fused ? '#0f766e' : '#e11d48'} opacity={0.88} />
        {fused && <circle cx={0} cy={230} r={14} fill="none" stroke="#0f766e" strokeWidth={2} />}

        {/* Pollen grain STAYING on stigma */}
        <circle cx={-4} cy={69} r={8} fill="#facc15" stroke="#a16207" strokeWidth={1.8} />
        <circle cx={14} cy={71} r={6} fill="#fde047" stroke="#a16207" strokeWidth={1.3} />

        {/* Growing pollen tube */}
        <path
          d={`M-4,76 Q-2,134 0,${Math.min(tipY, 198)} ${tipY > 198 ? `Q10,216 0,${tipY}` : ''}`}
          fill="none"
          stroke="#ca8a04"
          strokeWidth={4.5}
          strokeLinecap="round"
        />
        {/* Male germ-cell inside tube */}
        {!fused && g > 0.12 && (
          <circle cx={0} cy={Math.min(germY, 224)} r={4.5} fill="#0284c7" stroke="#ffffff" strokeWidth={1.2} />
        )}
      </g>

      {/* Labels on left diagram */}
      <text x={96} y={70} fontSize={8.8} fontWeight="800" fill="#a16207">Pollen grain</text>
      <text x={96} y={84} fontSize={8.2} fontWeight="700" fill="#15803d">Stigma</text>
      <text x={96} y={136} fontSize={8.6} fontWeight="800" fill="#ca8a04">Pollen tube</text>
      <text x={246} y={136} fontSize={8.6} fontWeight="800" fill="#15803d">Style</text>
      <text x={246} y={222} fontSize={8.6} fontWeight="800" fill="#15803d">Ovary</text>
      <text x={94} y={232} fontSize={8.6} fontWeight="800" fill="#be123c">Female</text>
      <text x={94} y={243} fontSize={8.6} fontWeight="800" fill="#be123c">germ-cell</text>

      {/* Right step tracker */}
      <rect x={346} y={50} width={250} height={248} rx={14} fill="#ffffff" stroke="#cbd5e1" />
      <text x={471} y={78} textAnchor="middle" fontSize={11} fontWeight="800" fill="#0f766e">
        Fertilisation Sequence
      </text>

      {[
        { t: '1. Pollen lands on stigma', d: 'Whole pollen grain remains on stigma', on: true },
        { t: '2. Pollen tube grows down style', d: 'Chemically guided toward ovule', on: g >= 0.25 },
        { t: '3. Male germ-cell travels in tube', d: 'Moves down tube to reach ovule', on: g >= 0.55 },
        { t: '4. Gamete fusion → Zygote', d: 'Male + female germ-cell fuse inside ovule', on: fused },
      ].map((st, idx) => (
        <g key={st.t} transform={`translate(362, ${94 + idx * 46})`}>
          <rect
            x={0}
            y={0}
            width={218}
            height={38}
            rx={9}
            fill={st.on ? '#f0fdfa' : '#f8fafc'}
            stroke={st.on ? '#0f766e' : '#e2e8f0'}
          />
          <text x={12} y={16} fontSize={9.2} fontWeight="800" fill={st.on ? '#0f766e' : '#64748b'}>
            {st.t}
          </text>
          <text x={12} y={30} fontSize={8} fontWeight="600" fill="#475569">
            {st.d}
          </text>
        </g>
      ))}
    </LabCanvas>
  );
}

// =====================================================================
// SIM 20: Flower to Fruit and Seed
// =====================================================================
export function Sim20FlowerToFruitSeed({ preset = 'ripen', values = {} }) {
  const p = clamp01((values.progress ?? 75) / 100);

  if (preset === 'map') {
    const rows = [
      { from: 'Zygote', to: 'Embryo (inside seed)', note: 'Divides repeatedly inside ovule', col: '#0f766e' },
      { from: 'Ovule', to: 'Seed (tough coat)', note: 'Protects embryo & stores food', col: '#ca8a04' },
      { from: 'Ovary', to: 'Fruit (ripened ovary)', note: 'Grows rapidly & encloses seed(s)', col: '#e11d48' },
      { from: 'Petals, Sepals, Stamens', to: 'Shrivel & fall off', note: '(In some fruits sepals may persist)', col: '#64748b' },
    ];
    return (
      <LabCanvas showBench={false}>
        <g transform="translate(320, 24)">
          <rect x={-250} y={-14} width={500} height={28} rx={14} fill="#f1f5f9" stroke="#cbd5e1" />
          <text x={0} y={4} textAnchor="middle" fontSize={11} fontWeight="800" fill="#0f172a">
            Post-Fertilisation Fate Mapping (Flower → Fruit &amp; Seed)
          </text>
        </g>

        {rows.map((r, i) => (
          <g key={r.from} transform={`translate(56, ${54 + i * 62})`}>
            <rect x={0} y={0} width={528} height={50} rx={12} fill="#ffffff" stroke="#cbd5e1" />
            <rect x={14} y={10} width={154} height={30} rx={8} fill="#f8fafc" stroke={r.col} strokeWidth={1.6} />
            <text x={91} y={29} textAnchor="middle" fontSize={9.6} fontWeight="800" fill={r.col}>
              {r.from}
            </text>
            <path d="M178,25 L212,25" stroke={r.col} strokeWidth={2.5} />
            <polygon points="210,20 220,25 210,30" fill={r.col} />
            <rect x={228} y={10} width={148} height={30} rx={8} fill="#f0fdfa" stroke={r.col} strokeWidth={1.6} />
            <text x={302} y={29} textAnchor="middle" fontSize={9.6} fontWeight="800" fill="#0f172a">
              {r.to}
            </text>
            <text x={390} y={29} fontSize={8.6} fontWeight="700" fill="#475569">
              {r.note}
            </text>
          </g>
        ))}
      </LabCanvas>
    );
  }

  // Time-lapse Flower -> Fruit & Seed
  const ovaryR = lerp(24, 68, p);
  const ovuleR = lerp(10, 22, p);
  const petalOpacity = clamp01(1 - p * 1.4);
  const fruitTint = p > 0.5 ? '#fca5a5' : '#bbf7d0';
  const fruitStroke = p > 0.5 ? '#dc2626' : '#15803d';

  return (
    <LabCanvas showBench={false}>
      <g transform="translate(320, 24)">
        <rect x={-250} y={-14} width={500} height={28} rx={14} fill="#f1f5f9" stroke="#cbd5e1" />
        <text x={0} y={4} textAnchor="middle" fontSize={11} fontWeight="800" fill="#0f172a">
          Post-Fertilisation Time-Lapse ({Math.round(p * 100)}%)
        </text>
      </g>

      <rect x={44} y={50} width={300} height={248} rx={14} fill="#ffffff" stroke="#cbd5e1" />
      <g transform="translate(194, 186)">
        {/* Pedicel */}
        <line x1={0} y1={ovaryR + 2} x2={0} y2={102} stroke="#15803d" strokeWidth={7} strokeLinecap="round" />
        {/* Withering petals & stamens */}
        <g style={{ opacity: petalOpacity }}>
          <ellipse cx={-48} cy={-24 + p * 36} rx={24} ry={14} fill="#fda4af" stroke="#e11d48" transform={`rotate(${-30 - p * 45})`} />
          <ellipse cx={48} cy={-24 + p * 36} rx={24} ry={14} fill="#fda4af" stroke="#e11d48" transform={`rotate(${30 + p * 45})`} />
          <line x1={-22} y1={0} x2={-34} y2={-44 + p * 30} stroke="#ca8a04" strokeWidth={2} />
          <line x1={22} y1={0} x2={34} y2={-44 + p * 30} stroke="#ca8a04" strokeWidth={2} />
          <line x1={0} y1={-ovaryR} x2={0} y2={-64} stroke="#15803d" strokeWidth={4} />
        </g>

        {/* Green sepals at base */}
        <path d={`M-12,${ovaryR - 2} Q-34,${ovaryR + 12} -44,${ovaryR + 4} Q-26,${ovaryR - 4} -8,${ovaryR - 2}`} fill="#4d7c0f" />
        <path d={`M12,${ovaryR - 2} Q34,${ovaryR + 12} 44,${ovaryR + 4} Q26,${ovaryR - 4} 8,${ovaryR - 2}`} fill="#4d7c0f" />

        {/* Swelling Ovary -> Ripening Fruit */}
        <ellipse cx={0} cy={0} rx={ovaryR * 0.92} ry={ovaryR} fill={fruitTint} stroke={fruitStroke} strokeWidth={2.8} />
        <ellipse cx={0} cy={0} rx={ovaryR * 0.65} ry={ovaryR * 0.72} fill="#fef2f2" opacity={0.55} />

        {/* Ovule -> Tough-coated Seed with Embryo */}
        <ellipse cx={0} cy={0} rx={ovuleR * 0.85} ry={ovuleR} fill="#fde68a" stroke="#92400e" strokeWidth={p > 0.5 ? 2.5 : 1.5} />
        <ellipse cx={0} cy={2} rx={ovuleR * 0.35} ry={ovuleR * 0.45} fill="#22c55e" />
      </g>

      {/* Right comparison readout */}
      <rect x={360} y={50} width={236} height={248} rx={14} fill="#ffffff" stroke="#cbd5e1" />
      <text x={478} y={80} textAnchor="middle" fontSize={11} fontWeight="800" fill="#0f766e">
        What Each Part Becomes
      </text>

      <rect x={376} y={96} width={204} height={48} rx={10} fill="#fef2f2" stroke="#fca5a5" />
      <text x={478} y={116} textAnchor="middle" fontSize={9.6} fontWeight="800" fill="#991b1b">
        Ovary → {p > 0.55 ? 'Ripened Fruit' : 'Swelling Ovary'}
      </text>
      <text x={478} y={133} textAnchor="middle" fontSize={8.2} fontWeight="600" fill="#475569">
        Grows rapidly after fertilisation
      </text>

      <rect x={376} y={154} width={204} height={48} rx={10} fill="#fefce8" stroke="#fde047" />
      <text x={478} y={174} textAnchor="middle" fontSize={9.6} fontWeight="800" fill="#92400e">
        Ovule → {p > 0.55 ? 'Seed (Tough Coat)' : 'Developing Ovule'}
      </text>
      <text x={478} y={191} textAnchor="middle" fontSize={8.2} fontWeight="600" fill="#475569">
        Zygote divides inside to form embryo
      </text>

      <rect x={376} y={212} width={204} height={68} rx={10} fill="#f8fafc" stroke="#cbd5e1" />
      <text x={478} y={232} textAnchor="middle" fontSize={9.2} fontWeight="800" fill="#334155">
        Petals, Sepals, Stamens
      </text>
      <text x={478} y={248} textAnchor="middle" fontSize={8.2} fontWeight="600" fill="#475569">
        {p > 0.5 ? 'Shrivel and fall off' : 'Begin withering after pollination'}
      </text>
      <text x={478} y={266} textAnchor="middle" fontSize={7.8} fontWeight="700" fill="#0f766e">
        (Note: extra floral parts form some fruits)
      </text>
    </LabCanvas>
  );
}

// =====================================================================
// SIM 21: Activity 7.7 — Bengal Gram Germination Lab (Fig. 7.9)
// =====================================================================
const SEED_PARTS = [
  { id: 'cotyledon', name: 'Cotyledons (Food Store)', role: 'Store nutrients for the growing embryo' },
  { id: 'plumule', name: 'Plumule (Future Shoot)', role: 'Grows upward to form stem & first leaves' },
  { id: 'radicle', name: 'Radicle (Future Root)', role: 'Emerges downward to anchor & absorb water' },
];

export function Sim21BengalGramGermination({ preset = 'moist_air', values = {} }) {
  const [seedPart, setSeedPart] = useState('cotyledon');
  const d = clamp01((values.days ?? 75) / 100);

  if (preset === 'dissect') {
    const active = SEED_PARTS.find((s) => s.id === seedPart) || SEED_PARTS[0];
    return (
      <LabCanvas showBench={false}>
        <g transform="translate(320, 24)">
          <rect x={-250} y={-14} width={500} height={28} rx={14} fill="#f1f5f9" stroke="#cbd5e1" />
          <text x={0} y={4} textAnchor="middle" fontSize={11} fontWeight="800" fill="#0f172a">
            Activity 7.7 / Fig. 7.9: Soaked Bengal Gram Seed Dissection
          </text>
        </g>

        <rect x={44} y={50} width={300} height={248} rx={14} fill="#ffffff" stroke="#cbd5e1" />

        {/* Split open Bengal gram dicot seed */}
        <g transform="translate(194, 174)">
          {/* Left cotyledon */}
          <path
            d="M-6,-58 C-62,-54 -78,10 -46,56 C-26,78 -6,66 -6,48 Z"
            fill={seedPart === 'cotyledon' ? '#fde047' : '#fef08a'}
            stroke="#a16207"
            strokeWidth={2.4}
            onClick={() => setSeedPart('cotyledon')}
            style={{ cursor: 'pointer' }}
          />
          {/* Right cotyledon */}
          <path
            d="M6,-58 C62,-54 78,10 46,56 C26,78 6,66 6,48 Z"
            fill={seedPart === 'cotyledon' ? '#fde047' : '#fef08a'}
            stroke="#a16207"
            strokeWidth={2.4}
            onClick={() => setSeedPart('cotyledon')}
            style={{ cursor: 'pointer' }}
          />
          {/* Embryo axis: Plumule (top green leaves) + Radicle (bottom pointed root) */}
          <g onClick={() => setSeedPart('plumule')} style={{ cursor: 'pointer' }}>
            <path d="M0,-6 Q-12,-28 -4,-40 Q2,-30 0,-18 Q6,-34 12,-38 Q12,-20 2,-6 Z" fill="#22c55e" stroke="#15803d" strokeWidth={1.6} />
            <circle cx={4} cy={-30} r={seedPart === 'plumule' ? 14 : 0} fill="#16a34a" opacity={0.2} />
          </g>
          <g onClick={() => setSeedPart('radicle')} style={{ cursor: 'pointer' }}>
            <path d="M-4,-6 L4,-6 L2,34 Q0,44 -2,34 Z" fill="#f59e0b" stroke="#92400e" strokeWidth={1.5} />
            <circle cx={0} cy={20} r={seedPart === 'radicle' ? 14 : 0} fill="#d97706" opacity={0.22} />
          </g>
        </g>

        <text x={118} y={134} fontSize={9} fontWeight="800" fill="#92400e">Cotyledon</text>
        <text x={244} y={134} fontSize={9} fontWeight="800" fill="#15803d">Plumule</text>
        <line x1={202} y1={144} x2={240} y2={132} stroke="#15803d" strokeWidth={1.3} />
        <text x={244} y={208} fontSize={9} fontWeight="800" fill="#b45309">Radicle</text>
        <line x1={198} y1={194} x2={240} y2={205} stroke="#b45309" strokeWidth={1.3} />

        {/* Right selector */}
        <rect x={360} y={50} width={236} height={248} rx={14} fill="#ffffff" stroke="#cbd5e1" />
        <text x={478} y={78} textAnchor="middle" fontSize={11} fontWeight="800" fill="#0f766e">
          Seed Structures (Click to Inspect)
        </text>
        {SEED_PARTS.map((sp, i) => {
          const on = sp.id === seedPart;
          return (
            <g key={sp.id} onClick={() => setSeedPart(sp.id)} style={{ cursor: 'pointer' }}>
              <rect
                x={376}
                y={94 + i * 44}
                width={204}
                height={36}
                rx={9}
                fill={on ? '#0f766e' : '#f8fafc'}
                stroke={on ? '#0f766e' : '#cbd5e1'}
              />
              <text x={478} y={116 + i * 44} textAnchor="middle" fontSize={9.6} fontWeight="800" fill={on ? '#ffffff' : '#1e293b'}>
                {sp.name}
              </text>
            </g>
          );
        })}

        <rect x={376} y={232} width={204} height={54} rx={10} fill="#f0fdfa" stroke="#5eead4" />
        <text x={478} y={252} textAnchor="middle" fontSize={8.8} fontWeight="800" fill="#0f766e">
          {active.name}
        </text>
        <text x={478} y={270} textAnchor="middle" fontSize={8.2} fontWeight="700" fill="#334155">
          {active.role}
        </text>
      </LabCanvas>
    );
  }

  // Controlled comparison mode: Treatment Dish vs Moist+Air Control Dish
  const isMoist = preset === 'moist_air';
  const isDry = preset === 'dry_ctrl';
  const isSubmerged = preset === 'no_air';

  const shootLen = isMoist ? d * 56 : 0;
  const rootLen = isMoist ? d * 42 : 0;
  const ctrlShoot = d * 56;
  const ctrlRoot = d * 42;

  return (
    <LabCanvas showBench={false}>
      <g transform="translate(320, 24)">
        <rect x={-255} y={-14} width={510} height={28} rx={14} fill="#f1f5f9" stroke="#cbd5e1" />
        <text x={0} y={4} textAnchor="middle" fontSize={11} fontWeight="800" fill="#0f172a">
          Controlled Germination Comparison: {isMoist ? 'Moist Cotton + Air' : isDry ? 'Dry Control (No Water)' : 'Submerged (Low O₂)'}
        </text>
      </g>

      {/* Left: Selected Treatment Setup */}
      <rect x={44} y={50} width={268} height={246} rx={14} fill="#ffffff" stroke="#cbd5e1" />
      <text x={178} y={74} textAnchor="middle" fontSize={10.5} fontWeight="800" fill="#0f172a">
        Test Setup: {isMoist ? 'Moist + Air' : isDry ? 'Dry Cotton' : 'Submerged in Water'}
      </text>

      <g transform="translate(178, 224)">
        {/* Glass dish / beaker */}
        <path d="M-74,-80 L-74,28 Q-74,36 -66,36 L66,36 Q74,36 74,28 L74,-80" fill="none" stroke="#64748b" strokeWidth={2.5} />
        {isSubmerged && (
          <rect x={-72} y={-54} width={144} height={86} rx={4} fill="#bae6fd" opacity={0.65} />
        )}
        {/* Cotton pad */}
        <rect x={-66} y={10} width={132} height={22} rx={8} fill={isDry ? '#f1f5f9' : '#e0f2fe'} stroke="#94a3b8" strokeWidth={1.4} />
        {/* Bengal gram seed + growth */}
        {rootLen > 2 && (
          <path d={`M0,10 Q-4,${12 + rootLen * 0.5} -16,${14 + rootLen * 0.45}`} fill="none" stroke="#d97706" strokeWidth={3} strokeLinecap="round" />
        )}
        <ellipse cx={0} cy={4} rx={14} ry={10} fill={isDry ? '#b45309' : '#ca8a04'} stroke="#78350f" strokeWidth={1.8} />
        {shootLen > 2 && (
          <g>
            <path d={`M0,-2 Q8,${-10 - shootLen * 0.5} 0,${-8 - shootLen}`} fill="none" stroke="#16a34a" strokeWidth={3.5} strokeLinecap="round" />
            <ellipse cx={-7} cy={-8 - shootLen} rx={8} ry={4} fill="#22c55e" transform={`rotate(-25, -7, ${-8 - shootLen})`} />
            <ellipse cx={7} cy={-8 - shootLen} rx={8} ry={4} fill="#4ade80" transform={`rotate(25, 7, ${-8 - shootLen})`} />
          </g>
        )}
      </g>
      <text x={178} y={282} textAnchor="middle" fontSize={9.2} fontWeight="800" fill={isMoist ? '#15803d' : '#b45309'}>
        {isMoist
          ? 'Plumule & radicle grow into seedling'
          : isDry
            ? 'No water → Seed remains dormant'
            : 'Low oxygen → Germination fails'}
      </text>

      {/* Right: Unchanged Moist+Air Control */}
      <rect x={328} y={50} width={268} height={246} rx={14} fill="#f0fdf4" stroke="#86efac" />
      <text x={462} y={74} textAnchor="middle" fontSize={10.5} fontWeight="800" fill="#15803d">
        Unchanged Control (Moist + Air + Warmth)
      </text>

      <g transform="translate(462, 224)">
        <path d="M-74,-80 L-74,28 Q-74,36 -66,36 L66,36 Q74,36 74,28 L74,-80" fill="none" stroke="#64748b" strokeWidth={2.5} />
        <rect x={-66} y={10} width={132} height={22} rx={8} fill="#e0f2fe" stroke="#94a3b8" strokeWidth={1.4} />
        {ctrlRoot > 2 && (
          <path d={`M0,10 Q-4,${12 + ctrlRoot * 0.5} -16,${14 + ctrlRoot * 0.45}`} fill="none" stroke="#d97706" strokeWidth={3} strokeLinecap="round" />
        )}
        <ellipse cx={0} cy={4} rx={14} ry={10} fill="#ca8a04" stroke="#78350f" strokeWidth={1.8} />
        {ctrlShoot > 2 && (
          <g>
            <path d={`M0,-2 Q8,${-10 - ctrlShoot * 0.5} 0,${-8 - ctrlShoot}`} fill="none" stroke="#16a34a" strokeWidth={3.5} strokeLinecap="round" />
            <ellipse cx={-7} cy={-8 - ctrlShoot} rx={8} ry={4} fill="#22c55e" transform={`rotate(-25, -7, ${-8 - ctrlShoot})`} />
            <ellipse cx={7} cy={-8 - ctrlShoot} rx={8} ry={4} fill="#4ade80" transform={`rotate(25, 7, ${-8 - ctrlShoot})`} />
          </g>
        )}
      </g>
      <text x={462} y={282} textAnchor="middle" fontSize={9.2} fontWeight="800" fill="#15803d">
        Control germinates for fair comparison
      </text>

      <rect x={64} y={306} width={512} height={28} rx={9} fill="#f8fafc" stroke="#cbd5e1" />
      <text x={320} y={324} textAnchor="middle" fontSize={8.6} fontWeight="700" fill="#475569">
        Moisture, oxygen &amp; suitable warmth support germination (teaching model; no fixed thresholds).
      </text>
    </LabCanvas>
  );
}
