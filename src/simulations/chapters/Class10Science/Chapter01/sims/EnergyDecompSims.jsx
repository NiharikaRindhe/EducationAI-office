import { useId } from 'react';
import {
  Beaker,
  BoilingTube,
  BubbleStream,
  BunsenBurner,
  GasPlume,
  HeatWave,
  LabCanvas,
  ParticleCluster,
  Thermometer,
  WatchGlass,
  WireGauzeTripod,
} from './LabPrimitives';
import { clamp01, lerp, lerpColor, SEED_POINTS } from './labMath';

const CAO_LUMPS = [
  { x: 42, y: 168, points: '-16,8 -10,-7 4,-10 15,-2 11,10 -6,11' },
  { x: 74, y: 171, points: '-14,7 -12,-5 0,-9 14,-3 12,9 -4,10' },
  { x: 108, y: 168, points: '-15,8 -9,-8 6,-9 16,0 10,10 -7,11' },
  { x: 58, y: 158, points: '-11,5 -7,-6 5,-7 11,1 7,8 -5,8' },
  { x: 92, y: 159, points: '-10,6 -6,-5 4,-7 12,0 8,8 -4,8' },
];

// CH01-SIM-08: Quicklime Hydration & Whitewashing (Activity 1.4)
export function Sim08Quicklime({ preset, values }) {
  const uid = useId();
  const t = clamp01((values.progress ?? 0) / 100);
  const isWall = preset === 'whitewash';

  if (isWall) {
    const days = (t * 3).toFixed(1);
    const coatAlpha = clamp01(t / 0.28);
    const cure = clamp01((t - 0.25) / 0.75);
    const brushSweep = clamp01(t / 0.3);
    const brushX = 48 + Math.sin(brushSweep * Math.PI * 3) * 85 + brushSweep * 150;
    const brushY = 66 + brushSweep * 86;

    return (
      <LabCanvas>
        <defs>
          <linearGradient id={`${uid}-sheen`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#ffffff" stopOpacity={0.1 + cure * 0.7} />
            <stop offset="50%" stopColor="#f8fafc" stopOpacity={0.05 + cure * 0.45} />
            <stop offset="100%" stopColor="#ffffff" stopOpacity={0.1 + cure * 0.65} />
          </linearGradient>
        </defs>

        {/* Top equation pill */}
        <g transform="translate(320, 26)">
          <rect x="-175" y="-13" width="350" height="26" rx="13" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.2" />
          <text x="0" y="4" textAnchor="middle" className="fill-slate-700 font-mono text-[11px] font-bold">
            Ca(OH)₂(aq) + CO₂(g) → CaCO₃(s) + H₂O(l)
          </text>
        </g>

        {/* Brick & plaster wall panel */}
        <g transform="translate(215, 56)">
          <rect x="0" y="0" width="340" height="224" rx="12" fill="#e2e8f0" stroke="#94a3b8" strokeWidth="2.2" />

          {/* Subtle brick masonry border texture */}
          {[0, 1, 2, 3, 4, 5].map((row) => (
            <g key={row} opacity="0.35">
              <line x1="6" y1={18 + row * 34} x2="334" y2={18 + row * 34} stroke="#94a3b8" strokeWidth="1" />
              {[0, 1, 2, 3].map((col) => (
                <line
                  key={col}
                  x1={42 + col * 78 + (row % 2) * 34}
                  y1={18 + row * 34}
                  x2={42 + col * 78 + (row % 2) * 34}
                  y2={52 + row * 34}
                  stroke="#94a3b8"
                  strokeWidth="1"
                />
              ))}
            </g>
          ))}

          {/* Coated plaster zone */}
          <rect
            x="22"
            y="20"
            width="296"
            height="184"
            rx="8"
            fill={lerpColor('#cbd5e1', '#f8fafc', coatAlpha * 0.88)}
            stroke="#cbd5e1"
            strokeWidth="1.5"
          />

          {/* Matte Ca(OH)2 brush strokes building up */}
          {t > 0.02 && (
            <g opacity={0.45 + coatAlpha * 0.55}>
              {[0, 1, 2, 3, 4].map((idx) => {
                const bandReveal = clamp01((t - idx * 0.045) / 0.14);
                if (bandReveal <= 0.02) return null;
                return (
                  <rect
                    key={idx}
                    x="30"
                    y={30 + idx * 33}
                    width={280 * bandReveal}
                    height="28"
                    rx="10"
                    fill={lerpColor('#f1f5f9', '#ffffff', cure)}
                    opacity={0.78 + cure * 0.22}
                  />
                );
              })}
            </g>
          )}

          {/* Glossy crystalline CaCO3 overlay & shimmer streaks */}
          {cure > 0.05 && (
            <g opacity={cure}>
              <rect x="22" y="20" width="296" height="184" rx="8" fill={`url(#${uid}-sheen)`} />
              <line x1="56" y1="44" x2="112" y2="100" stroke="#ffffff" strokeWidth="8" strokeLinecap="round" opacity="0.88" />
              <line x1="176" y1="54" x2="226" y2="104" stroke="#ffffff" strokeWidth="7" strokeLinecap="round" opacity="0.84" />
              <line x1="234" y1="120" x2="288" y2="174" stroke="#ffffff" strokeWidth="7" strokeLinecap="round" opacity="0.86" />
              {SEED_POINTS.slice(0, 6).map(([px, py], i) => (
                <polygon
                  key={i}
                  points={`${44 + px * 245},${38 + py * 145 - 6} ${44 + px * 245 + 5},${38 + py * 145} ${44 + px * 245},${38 + py * 145 + 6} ${44 + px * 245 - 5},${38 + py * 145}`}
                  fill="#ffffff"
                  stroke="#bae6fd"
                  strokeWidth="0.7"
                  className="ch01-glow-pulse"
                  style={{ '--ch01-dur': `${(1.8 + (i % 3) * 0.4).toFixed(2)}s` }}
                />
              ))}
            </g>
          )}

          {/* Whitewash paintbrush active during application */}
          {t > 0.01 && t < 0.34 && (
            <g transform={`translate(${brushX}, ${brushY}) rotate(-24)`}>
              <rect x="-18" y="-36" width="8" height="24" rx="3" fill="#b45309" />
              <rect x="-24" y="-14" width="20" height="7" rx="2" fill="#94a3b8" />
              <rect x="-26" y="-7" width="24" height="16" rx="2" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1" />
            </g>
          )}

          {/* Evaporating H2O wisps as CaCO3 sets */}
          {cure > 0.2 && (
            <GasPlume
              x={228}
              y={108}
              width={66}
              height={68}
              intensity={cure * 0.55}
              color="#bae6fd"
              opacity={0.5}
              kind="steam"
              label="H₂O↑"
            />
          )}

          <text x="170" y="250" textAnchor="middle" className="fill-slate-700 text-[12px] font-semibold">
            {t < 0.04
              ? 'Uncoated Wall · Day 0.0 (illustrative)'
              : t < 0.32
                ? `Matte Ca(OH)₂ Coat · Day ${days}`
                : `Glossy CaCO₃ Finish · Day ${days}`}
          </text>
        </g>

        {/* Atmospheric CO2 molecules diffusing onto the wall */}
        <g transform="translate(38, 92)">
          <rect x="0" y="-12" width="128" height="24" rx="12" fill="#f0fdfa" stroke="#0f766e" strokeWidth="1.2" />
          <text x="64" y="4" textAnchor="middle" className="fill-teal-800 font-mono text-[11px] font-bold">
            Atmospheric CO₂(g)
          </text>

          {[36, 86, 136].map((dy, idx) => (
            <g key={dy}>
              <path
                d={`M 36 ${dy} Q 96 ${dy - 8} 166 ${dy}`}
                fill="none"
                stroke="#0f766e"
                strokeWidth="2.2"
                className={t > 0.08 ? 'ch01-flow-dash' : undefined}
                opacity={t > 0.08 ? 0.85 : 0.35}
                style={{ '--ch01-dur': `${(1.3 + idx * 0.2).toFixed(2)}s` }}
              />
              <polygon points={`164,${dy - 5} 174,${dy} 164,${dy + 5}`} fill="#0f766e" opacity={t > 0.08 ? 0.9 : 0.35} />
              {/* O=C=O linear molecule */}
              <g
                transform={`translate(${24 + (idx % 2) * 14}, ${dy})`}
                className="ch01-float-slow"
                style={{ '--ch01-delay': `${(-idx * 0.5).toFixed(2)}s` }}
              >
                <circle cx="-11" cy="0" r="5" fill="#ef4444" stroke="#991b1b" strokeWidth="1" />
                <circle cx="0" cy="0" r="6" fill="#334155" stroke="#0f172a" strokeWidth="1" />
                <circle cx="11" cy="0" r="5" fill="#ef4444" stroke="#991b1b" strokeWidth="1" />
              </g>
            </g>
          ))}
        </g>
      </LabCanvas>
    );
  }

  // Stage 1: Beaker of CaO lumps + pouring H2O + fizzing/steaming hydration + heat waves + thermometer
  const steamIntensity = clamp01((t - 0.1) / 0.85);
  const bubbleIntensity = t > 0.06 ? clamp01(Math.sin(t * Math.PI) * 0.85 + t * 0.35) : 0;
  const pouring = t > 0.02 && t < 0.95;

  return (
    <LabCanvas>
      {/* Top classification badge */}
      <g transform="translate(474, 34)">
        <rect x="-112" y="-14" width="224" height="28" rx="14" fill="#fff7ed" stroke="#fb923c" strokeWidth="1.2" />
        <text x="0" y="4" textAnchor="middle" className="fill-orange-800 text-[11px] font-bold">
          Combination + Exothermic
        </text>
      </g>

      {/* Pouring H2O bottle tilted toward beaker */}
      <g transform="translate(116, 78) rotate(118)">
        <rect x="-20" y="-22" width="40" height="54" rx="7" fill="#e0f2fe" fillOpacity="0.65" stroke="#64748b" strokeWidth="2" />
        <rect x="-8" y="-36" width="16" height="16" rx="2.5" fill="#e0f2fe" fillOpacity="0.65" stroke="#64748b" strokeWidth="2" />
        <rect x="-17" y="-12" width="34" height="40" rx="5" fill="#38bdf8" fillOpacity="0.58" />
      </g>
      <text x="108" y="42" textAnchor="middle" className="fill-sky-800 font-mono text-[10.5px] font-bold">
        H₂O(l)
      </text>

      {/* Animated pouring water stream */}
      {pouring && (
        <path
          d="M 148 95 Q 204 102 246 168"
          fill="none"
          stroke="#38bdf8"
          strokeWidth="4.5"
          strokeLinecap="round"
          className="ch01-flow-dash"
          style={{ '--ch01-dur': '0.9s' }}
        />
      )}

      {/* Warm exothermic glow behind beaker */}
      {t > 0.12 && (
        <ellipse
          cx="286"
          cy="288"
          rx="96"
          ry="34"
          fill="#fb923c"
          opacity={t * 0.25}
          className="ch01-glow-pulse"
        />
      )}

      {/* Quicklime beaker */}
      <Beaker
        x={204}
        y={128}
        w={164}
        h={194}
        fillRatio={t < 0.03 ? 0.02 : 0.16 + t * 0.56}
        liquidColor={lerpColor('#e2e8f0', '#f8fafc', t)}
        liquidOpacity={t < 0.03 ? 0.15 : 0.88}
        ripple={t > 0.08}
        tickLabels
        label="CaO(s) + H₂O(l) → Ca(OH)₂(aq)"
      >
        {/* CaO rocky lumps slaking into Ca(OH)2 */}
        {CAO_LUMPS.map((lump, idx) => {
          const shrink = 1 - t * 0.52;
          return (
            <g
              key={idx}
              transform={`translate(${lump.x}, ${lump.y}) scale(${shrink})`}
              className={t > 0.1 && t < 0.85 ? 'ch01-particle-osc' : undefined}
              style={{ '--ch01-delay': `${(-idx * 0.35).toFixed(2)}s` }}
            >
              <polygon
                points={lump.points}
                fill={lerpColor('#cbd5e1', '#ffffff', t)}
                stroke="#64748b"
                strokeWidth="1.4"
              />
            </g>
          );
        })}

        {/* Suspended slaked lime particles */}
        {t > 0.15 && (
          <ParticleCluster
            x={18}
            y={86}
            width={128}
            height={88}
            count={Math.round(t * 14)}
            color="#ffffff"
            strokeColor="#94a3b8"
            radius={2.6}
            motion="oscillate"
            shape="flake"
          />
        )}

        {/* Vigorous hydration fizzing bubbles */}
        <BubbleStream x={24} y={76} width={116} height={98} intensity={bubbleIntensity} color="#ffffff" />
      </Beaker>

      {/* Steam drifting out of beaker */}
      <GasPlume
        x={244}
        y={36}
        width={84}
        height={88}
        intensity={steamIntensity}
        color="#cbd5e1"
        opacity={0.62}
        kind="steam"
        label={steamIntensity > 0.15 ? 'Steam' : undefined}
      />

      {/* Rising exothermic heat waves */}
      <HeatWave x={144} y={182} width={44} height={58} intensity={t} color="#f97316" count={3} />
      <HeatWave x={382} y={182} width={44} height={58} intensity={t} color="#f97316" count={3} />

      {/* Qualitative Thermometer (no invented °C temperatures) */}
      <Thermometer
        x={482}
        y={144}
        level={0.18 + t * 0.74}
        showTicks={false}
        label={t > 0.5 ? 'Hot (Heat Released)' : t > 0.12 ? 'Warming' : 'Initial'}
      />
    </LabCanvas>
  );
}

// CH01-SIM-09: Exothermic vs Endothermic Energy Lab
export function Sim09ExoEndo({ preset, values }) {
  const k = clamp01((values.energy ?? 35) / 100);
  const isEndo = preset === 'caco3';
  const isResp = preset === 'resp';

  const titles = {
    cao: 'CaO + H₂O → Ca(OH)₂ + Energy',
    resp: 'C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O + Energy',
    caco3: 'CaCO₃ + Heat → CaO + CO₂↑',
  };

  // Energy-level diagram curve coordinates (x: 374..590, y: 74..250)
  // Exothermic: Reactants high (y=114) -> Peak (472, 82) -> Products low (y=228)
  // Endothermic: Reactants low (y=224) -> Peak (492, 88) -> Products high (y=120)
  const curvePath = isEndo
    ? 'M 382 224 L 424 224 C 452 224, 466 88, 492 88 C 516 88, 526 120, 548 120 L 588 120'
    : 'M 382 114 L 424 114 C 448 114, 456 82, 476 82 C 500 82, 514 228, 548 228 L 588 228';

  // Interpolate tracer bead position along the energy curve based on k
  const beadX = lerp(396, 574, k);
  const beadY = isEndo
    ? k < 0.25
      ? 224
      : k < 0.55
        ? lerp(224, 88, (k - 0.25) / 0.3)
        : k < 0.78
          ? lerp(88, 120, (k - 0.55) / 0.23)
          : 120
    : k < 0.22
      ? 114
      : k < 0.48
        ? lerp(114, 82, (k - 0.22) / 0.26)
        : k < 0.78
          ? lerp(82, 228, (k - 0.48) / 0.3)
          : 228;

  const arrowColor = isEndo ? '#0284c7' : '#ea580c';

  return (
    <LabCanvas>
      {/* Top equation banner */}
      <g transform="translate(320, 26)">
        <rect x="-185" y="-13" width="370" height="26" rx="13" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.2" />
        <text x="0" y="4" textAnchor="middle" className="fill-slate-800 font-mono text-[11px] font-bold">
          {titles[preset] || titles.cao}
        </text>
      </g>

      {/* LEFT SIDE: Reaction Vessel / Cell Schematic + Heat Flow Arrows */}
      {isResp ? (
        <g transform="translate(184, 186)">
          {/* Outward exothermic energy arrows */}
          {k > 0.06 &&
            [
              { d: 'M -95 -36 L -148 -58', ax: -148, ay: -58, pts: '0,-5 -11,0 0,5' },
              { d: 'M -98 22 L -150 42', ax: -150, ay: 42, pts: '0,-5 -11,0 0,5' },
              { d: 'M 95 -36 L 144 -58', ax: 144, ay: -58, pts: '0,-5 11,0 0,5' },
              { d: 'M 98 22 L 146 42', ax: 146, ay: 42, pts: '0,-5 11,0 0,5' },
            ].map((arr, idx) => (
              <g key={idx} opacity={0.45 + k * 0.55}>
                <path
                  d={arr.d}
                  fill="none"
                  stroke="#ea580c"
                  strokeWidth={2 + k * 2}
                  strokeLinecap="round"
                  className="ch01-flow-dash"
                />
                <circle cx={arr.ax} cy={arr.ay} r="4.5" fill="#f97316" className="ch01-glow-pulse" />
              </g>
            ))}

          {/* Cell membrane */}
          <ellipse cx="0" cy="0" rx="112" ry="78" fill="#fff7ed" stroke="#fb923c" strokeWidth="3" />
          <ellipse cx="0" cy="0" rx="104" ry="70" fill="none" stroke="#fdba74" strokeWidth="1.5" strokeDasharray="5 4" />

          {/* Mitochondrion schematic */}
          <g transform="translate(0, 6)">
            <ellipse
              cx="0"
              cy="0"
              rx="66"
              ry="34"
              fill={lerpColor('#fed7aa', '#fb923c', k * 0.65)}
              stroke="#c2410c"
              strokeWidth="2.2"
            />
            {/* Inner cristae folds */}
            <path
              d="M -52 0 Q -42 -20 -32 0 Q -22 20 -12 0 Q -2 -20 8 0 Q 18 20 28 0 Q 38 -20 48 0"
              fill="none"
              stroke="#9a3412"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
          </g>

          {/* Glucose + O2 entering */}
          <g transform="translate(-72, -32)">
            <polygon points="0,-10 9,-5 9,5 0,10 -9,5 -9,-5" fill="#fde047" stroke="#ca8a04" strokeWidth="1.3" />
            <text x="0" y="-14" textAnchor="middle" className="fill-amber-900 font-mono text-[9px] font-bold">
              C₆H₁₂O₆ + O₂
            </text>
          </g>

          {/* CO2 + H2O leaving */}
          <g transform="translate(56, -42)" className="ch01-float-slow">
            <rect x="-32" y="-10" width="64" height="18" rx="9" fill="#e0f2fe" stroke="#0284c7" strokeWidth="1" />
            <text x="0" y="3" textAnchor="middle" className="fill-sky-900 font-mono text-[9px] font-bold">
              CO₂ + H₂O
            </text>
          </g>

          <text x="0" y="98" textAnchor="middle" className="fill-orange-800 text-[11px] font-bold">
            Cellular Respiration · Energy Released
          </text>
        </g>
      ) : isEndo ? (
        <g>
          {/* Furnace / Bunsen burner + Tripod */}
          <BunsenBurner x={182} y={322} heat={values.energy} />
          <WireGauzeTripod x={182} y={322} standHeight={86} width={118} heat={values.energy} />

          {/* Limestone reaction beaker on tripod */}
          <Beaker
            x={132}
            y={128}
            w={100}
            h={106}
            fillRatio={0.05}
            liquidColor="#f8fafc"
            liquidOpacity={0.15}
            meniscus={false}
          >
            {/* Limestone chips transitioning to CaO */}
            <ParticleCluster
              x={14}
              y={70}
              width={72}
              height={28}
              count={10}
              color={lerpColor('#e2e8f0', '#ffffff', k)}
              strokeColor="#64748b"
              radius={4.5}
              shape="flake"
              motion={k > 0.25 ? 'oscillate' : 'none'}
            />
          </Beaker>
          <text x="182" y="342" textAnchor="middle" className="fill-slate-600 text-[11px] font-semibold">
            CaCO₃(s) → CaO(s) + CO₂↑
          </text>

          {/* Rising CO2 bubbles/gas */}
          {k > 0.2 && (
            <GasPlume
              x={150}
              y={52}
              width={64}
              height={74}
              intensity={k * 0.9}
              color="#94a3b8"
              opacity={0.55}
              kind="gas"
              label="CO₂(g)↑"
            />
          )}

          {/* Animated glowing heat arrows flowing IN */}
          {k > 0.05 && (
            <g opacity={0.45 + k * 0.55}>
              <path
                d="M 52 182 L 120 182"
                fill="none"
                stroke="#0284c7"
                strokeWidth={2.5 + k * 2}
                className="ch01-flow-dash"
              />
              <polygon points="118,176 130,182 118,188" fill="#0284c7" />
              <path
                d="M 312 182 L 244 182"
                fill="none"
                stroke="#0284c7"
                strokeWidth={2.5 + k * 2}
                className="ch01-flow-dash"
              />
              <polygon points="246,176 234,182 246,188" fill="#0284c7" />
              <text x="64" y="168" textAnchor="middle" className="fill-sky-700 text-[10px] font-bold">
                Heat IN
              </text>
              <text x="300" y="168" textAnchor="middle" className="fill-sky-700 text-[10px] font-bold">
                Heat IN
              </text>
            </g>
          )}
        </g>
      ) : (
        <g>
          {/* Exothermic Quicklime beaker */}
          {k > 0.12 && (
            <ellipse cx="182" cy="288" rx="84" ry="26" fill="#fb923c" opacity={k * 0.25} className="ch01-glow-pulse" />
          )}
          <Beaker
            x={124}
            y={156}
            w={116}
            h={166}
            fillRatio={0.25 + k * 0.45}
            liquidColor={lerpColor('#e2e8f0', '#f8fafc', k)}
            liquidOpacity={0.86}
            ripple={k > 0.12}
            label="CaO + H₂O → Ca(OH)₂"
          >
            <ParticleCluster
              x={18}
              y={128}
              width={80}
              height={28}
              count={8}
              color={lerpColor('#cbd5e1', '#ffffff', k)}
              strokeColor="#64748b"
              radius={4.5}
              shape="flake"
              motion={k > 0.12 ? 'oscillate' : 'none'}
            />
            <BubbleStream x={20} y={76} width={76} height={74} intensity={k * 0.85} />
          </Beaker>

          <HeatWave x={152} y={96} width={60} height={48} intensity={k} color="#f97316" count={3} />

          {/* Outward glowing heat arrows */}
          {k > 0.06 && (
            <g opacity={0.45 + k * 0.55}>
              <path
                d="M 118 228 L 52 228"
                fill="none"
                stroke="#ea580c"
                strokeWidth={2.5 + k * 2}
                className="ch01-flow-dash"
              />
              <polygon points="54,222 42,228 54,234" fill="#ea580c" />
              <path
                d="M 246 228 L 312 228"
                fill="none"
                stroke="#ea580c"
                strokeWidth={2.5 + k * 2}
                className="ch01-flow-dash"
              />
              <polygon points="310,222 322,228 310,234" fill="#ea580c" />
              <text x="74" y="214" textAnchor="middle" className="fill-orange-700 text-[10px] font-bold">
                Heat OUT
              </text>
              <text x="292" y="214" textAnchor="middle" className="fill-orange-700 text-[10px] font-bold">
                Heat OUT
              </text>
            </g>
          )}
        </g>
      )}

      {/* RIGHT SIDE: Animated Energy-Level Curve (Enthalpy Diagram) */}
      <g>
        <rect x="348" y="54" width="266" height="252" rx="14" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
        <text x="481" y="73" textAnchor="middle" className="fill-slate-700 text-[11px] font-bold">
          {isEndo ? 'Endothermic Energy Profile' : 'Exothermic Energy Profile'}
        </text>

        {/* Axes */}
        <line x1="376" y1="84" x2="376" y2="262" stroke="#64748b" strokeWidth="1.8" />
        <line x1="376" y1="262" x2="596" y2="262" stroke="#64748b" strokeWidth="1.8" />
        <text x="366" y="176" textAnchor="middle" transform="rotate(-90, 366, 176)" className="fill-slate-500 text-[9.5px] font-semibold">
          Energy
        </text>
        <text x="486" y="278" textAnchor="middle" className="fill-slate-500 text-[9.5px] font-semibold">
          Reaction Progress
        </text>

        {/* Reference dashed plateaus */}
        <line
          x1="376"
          y1={isEndo ? 224 : 114}
          x2="588"
          y2={isEndo ? 224 : 114}
          stroke="#94a3b8"
          strokeWidth="1"
          strokeDasharray="4 4"
        />
        <line
          x1="376"
          y1={isEndo ? 120 : 228}
          x2="588"
          y2={isEndo ? 120 : 228}
          stroke="#94a3b8"
          strokeWidth="1"
          strokeDasharray="4 4"
        />

        {/* Enthalpy Curve */}
        <path d={curvePath} fill="none" stroke={arrowColor} strokeWidth="3" strokeLinecap="round" />

        {/* Labels for Reactants & Products */}
        <text x="404" y={isEndo ? 238 : 104} textAnchor="middle" className="fill-slate-700 text-[9.5px] font-bold">
          Reactants
        </text>
        <text x="568" y={isEndo ? 110 : 242} textAnchor="middle" className="fill-slate-700 text-[9.5px] font-bold">
          Products
        </text>

        {/* Net Enthalpy Arrow (ΔH) */}
        <g opacity={0.4 + k * 0.6}>
          {isEndo ? (
            <>
              <line x1="566" y1="220" x2="566" y2="128" stroke="#0284c7" strokeWidth="2.5" className="ch01-flow-dash" />
              <polygon points="561,131 566,121 571,131" fill="#0284c7" />
              <text x="540" y="176" textAnchor="end" className="fill-sky-700 text-[9.5px] font-bold">
                Heat Absorbed
              </text>
            </>
          ) : (
            <>
              <line x1="406" y1="120" x2="406" y2="218" stroke="#ea580c" strokeWidth="2.5" className="ch01-flow-dash" />
              <polygon points="401,215 406,225 411,215" fill="#ea580c" />
              <text x="414" y="176" textAnchor="start" className="fill-orange-700 text-[9.5px] font-bold">
                Energy Released
              </text>
            </>
          )}
        </g>

        {/* Animated progress bead */}
        <circle cx={beadX} cy={beadY} r="7" fill={arrowColor} fillOpacity="0.22" className="ch01-glow-pulse" />
        <circle cx={beadX} cy={beadY} r="4" fill={arrowColor} stroke="#ffffff" strokeWidth="1.5" />

        <text x="481" y="297" textAnchor="middle" className={`text-[10px] font-bold ${isEndo ? 'fill-sky-700' : 'fill-orange-700'}`}>
          {isEndo ? 'Products > Reactants Energy' : 'Products < Reactants Energy'}
        </text>
      </g>
    </LabCanvas>
  );
}

// CH01-SIM-10: Heating Ferrous Sulphate Crystals (Activity 1.5)
export function Sim10FerrousSulphate({ values }) {
  const heat = clamp01((values.heat ?? 0) / 100);
  // Stage 1 (0..0.45): green FeSO4.7H2O -> white anhydrous FeSO4 + water condensation
  // Stage 2 (0.45..1.0): white FeSO4 -> reddish-brown Fe2O3 + SO2/SO3 gas
  const dehydrate = clamp01(heat / 0.45);
  const decompose = clamp01((heat - 0.45) / 0.55);
  const crystalColor =
    heat < 0.45
      ? lerpColor('#4ade80', '#f1f5f9', dehydrate)
      : lerpColor('#f1f5f9', '#9a3412', decompose);
  const strokeColor =
    heat < 0.45
      ? lerpColor('#15803d', '#94a3b8', dehydrate)
      : lerpColor('#94a3b8', '#7c2d12', decompose);

  return (
    <LabCanvas>
      {/* Stage indicator pills */}
      <g transform="translate(28, 28)">
        <rect
          x="0"
          y="0"
          width="256"
          height="26"
          rx="13"
          fill={heat > 0.03 && heat < 0.48 ? '#ecfdf5' : '#f8fafc'}
          stroke={heat > 0.03 && heat < 0.48 ? '#10b981' : '#cbd5e1'}
          strokeWidth="1.3"
        />
        <text x="128" y="17" textAnchor="middle" className="fill-slate-700 text-[10.5px] font-semibold">
          1. Dehydration: FeSO₄·7H₂O → FeSO₄ + 7H₂O
        </text>

        <rect
          x="0"
          y="34"
          width="256"
          height="26"
          rx="13"
          fill={heat >= 0.48 ? '#fff7ed' : '#f8fafc'}
          stroke={heat >= 0.48 ? '#f97316' : '#cbd5e1'}
          strokeWidth="1.3"
        />
        <text x="128" y="51" textAnchor="middle" className="fill-slate-700 text-[10.5px] font-semibold">
          2. Decomp: 2FeSO₄ → Fe₂O₃ + SO₂ + SO₃
        </text>
      </g>

      {/* Heat shimmer around tube bottom */}
      <HeatWave x={190} y={182} width={58} height={42} intensity={heat} color="#f97316" count={3} />

      {/* Clamp-held tilted boiling tube over burner */}
      <BoilingTube
        x={224}
        y={212}
        w={44}
        h={176}
        angle={68}
        clamp
        standBenchY={322}
        fillRatio={0.28}
        solidColor={crystalColor}
        solidOpacity={0.94}
        condensation={dehydrate * (1 - decompose * 0.25)}
      >
        {/* Crystalline bed inside closed bottom */}
        <ParticleCluster
          x={-14}
          y={-46}
          width={28}
          height={34}
          count={10}
          color={crystalColor}
          strokeColor={strokeColor}
          radius={2.8}
          shape="crystal"
          motion={heat > 0.12 ? 'oscillate' : 'none'}
        />

        {/* Condensed H2O label near mouth */}
        {dehydrate > 0.3 && (
          <text x="0" y="-134" textAnchor="middle" className="fill-sky-700 font-mono text-[9px] font-bold">
            H₂O(l)
          </text>
        )}
      </BoilingTube>

      {/* Stage 1 steam drifting from tube mouth */}
      {dehydrate > 0.15 && decompose < 0.7 && (
        <GasPlume
          x={372}
          y={68}
          width={68}
          height={74}
          intensity={dehydrate * (1 - decompose * 0.9)}
          color="#cbd5e1"
          opacity={0.6}
          kind="steam"
          label="H₂O Steam"
        />
      )}

      {/* Stage 2 swirling SO2 & SO3 gas plumes */}
      {decompose > 0.06 && (
        <g>
          <GasPlume
            x={378}
            y={46}
            width={78}
            height={92}
            intensity={decompose}
            color="#94a3b8"
            opacity={0.55}
            kind="plume"
          />
          <GasPlume
            x={392}
            y={28}
            width={70}
            height={80}
            intensity={decompose * 0.85}
            color="#cbd5e1"
            opacity={0.62}
            kind="plume"
          />
          <g transform="translate(454, 62)" className="ch01-float-slow">
            <rect x="-36" y="-12" width="72" height="22" rx="11" fill="#f1f5f9" stroke="#64748b" strokeWidth="1.2" />
            <text x="0" y="3" textAnchor="middle" className="fill-slate-800 font-mono text-[10.5px] font-bold">
              SO₂(g)↑
            </text>
          </g>
          <g transform="translate(498, 96)" className="ch01-float-slow" style={{ '--ch01-delay': '-0.9s' }}>
            <rect x="-36" y="-12" width="72" height="22" rx="11" fill="#f1f5f9" stroke="#64748b" strokeWidth="1.2" />
            <text x="0" y="3" textAnchor="middle" className="fill-slate-800 font-mono text-[10.5px] font-bold">
              SO₃(g)↑
            </text>
          </g>
        </g>
      )}

      {/* Current solid state badge */}
      <g transform="translate(474, 286)">
        <rect x="-112" y="-14" width="224" height="28" rx="14" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.3" />
        <text x="0" y="4" textAnchor="middle" className="fill-slate-700 text-[11px] font-bold">
          {heat < 0.15
            ? 'FeSO₄·7H₂O (Green Crystals)'
            : heat < 0.48
              ? 'Anhydrous FeSO₄ (White)'
              : 'Fe₂O₃ (Reddish-Brown Solid)'}
        </text>
      </g>

      <BunsenBurner x={210} y={322} heat={values.heat} />
    </LabCanvas>
  );
}

// CH01-SIM-11: Heating Lead Nitrate (Activity 1.6)
export function Sim11LeadNitrate({ values }) {
  const heat = clamp01((values.heat ?? 0) / 100);
  const decomp = clamp01((heat - 0.22) / 0.78);
  const solidColor = lerpColor('#ffffff', '#facc15', decomp);
  const solidStroke = lerpColor('#94a3b8', '#a16207', decomp);

  return (
    <LabCanvas>
      {/* Top observation badges */}
      <g transform="translate(28, 28)">
        <rect x="0" y="0" width="248" height="26" rx="13" fill="#fefce8" stroke="#eab308" strokeWidth="1.2" />
        <text x="124" y="17" textAnchor="middle" className="fill-slate-800 text-[10.5px] font-semibold">
          {decomp < 0.15
            ? 'Solid: Pb(NO₃)₂ (White Crystals)'
            : decomp < 0.65
              ? 'Crackling → Yellow PbO Forming'
              : 'Residue: PbO (Yellow Solid)'}
        </text>

        <rect x="0" y="34" width="248" height="26" rx="13" fill="#fff7ed" stroke="#c2410c" strokeWidth="1.2" />
        <text x="124" y="51" textAnchor="middle" className="fill-amber-900 text-[10.5px] font-semibold">
          {decomp > 0.08 ? 'Gases: NO₂ (Brown) + O₂ (Colourless)' : 'Gases: Apply heat (>22%)'}
        </text>
      </g>

      <HeatWave x={190} y={182} width={58} height={42} intensity={heat} color="#f97316" count={3} />

      {/* Clamp-held boiling tube */}
      <BoilingTube
        x={224}
        y={212}
        w={44}
        h={176}
        angle={68}
        clamp
        standBenchY={322}
        fillRatio={0.28}
        solidColor={solidColor}
        solidOpacity={0.95}
      >
        <ParticleCluster
          x={-14}
          y={-46}
          width={28}
          height={34}
          count={11}
          color={solidColor}
          strokeColor={solidStroke}
          radius={2.8}
          shape="crystal"
          motion={heat > 0.14 ? 'oscillate' : 'none'}
        />

        {/* Crackling bursts inside tube during active decomposition */}
        {decomp > 0.08 && decomp < 0.9 && (
          <g className="ch01-glow-pulse" stroke="#f59e0b" strokeWidth="1.5" strokeLinecap="round">
            <line x1="-10" y1="-52" x2="-15" y2="-60" />
            <line x1="0" y1="-55" x2="2" y2="-64" />
            <line x1="10" y1="-50" x2="16" y2="-58" />
          </g>
        )}
      </BoilingTube>

      {/* Thick, swirling reddish-brown NO2 plumes + colourless O2 markers */}
      {decomp > 0.05 && (
        <g>
          <GasPlume
            x={376}
            y={42}
            width={82}
            height={102}
            intensity={decomp}
            color="#9a3412"
            opacity={0.68}
            kind="plume"
          />
          <GasPlume
            x={398}
            y={22}
            width={78}
            height={88}
            intensity={decomp * 0.9}
            color="#c2410c"
            opacity={0.55}
            kind="plume"
          />

          {/* NO2 badge */}
          <g transform="translate(462, 52)" className="ch01-float-slow">
            <rect x="-46" y="-12" width="92" height="22" rx="11" fill="#ffedd5" stroke="#9a3412" strokeWidth="1.3" />
            <text x="0" y="3" textAnchor="middle" className="fill-amber-950 font-mono text-[10px] font-bold">
              NO₂ (Brown)
            </text>
          </g>

          {/* Colourless O2 molecule markers */}
          {[
            { x: 472, y: 102, d: '-0.4s' },
            { x: 528, y: 74, d: '-1.1s' },
          ].map((m, idx) => (
            <g key={idx} transform={`translate(${m.x}, ${m.y})`} className="ch01-float-slow" style={{ '--ch01-delay': m.d }}>
              <rect x="-32" y="-11" width="64" height="22" rx="11" fill="#ffffff" fillOpacity="0.92" stroke="#0284c7" strokeWidth="1.2" strokeDasharray="3 2" />
              <circle cx="-16" cy="0" r="3.8" fill="#e0f2fe" stroke="#0284c7" strokeWidth="1.2" />
              <circle cx="-9" cy="0" r="3.8" fill="#e0f2fe" stroke="#0284c7" strokeWidth="1.2" />
              <text x="12" y="3" textAnchor="middle" className="fill-sky-800 font-mono text-[9.5px] font-bold">
                O₂(g)
              </text>
            </g>
          ))}
        </g>
      )}

      <BunsenBurner x={210} y={322} heat={values.heat} />
    </LabCanvas>
  );
}

// CH01-SIM-12: Electrolysis of Water (Activity 1.7)
export function Sim12Electrolysis({ preset, values }) {
  const voltage = values.voltage ?? 6;
  const v = clamp01(voltage / 12);
  const t = clamp01((values.time ?? 0) / 100);
  const reversed = preset === 'reversed';
  const switchClosed = voltage > 0;
  const totalGas = v * t;

  const leftIsH2 = !reversed;
  const h2Vol = (totalGas * 20).toFixed(1);
  const o2Vol = (totalGas * 10).toFixed(1);

  // Exact 2:1 gas column height ratio inside identical graduated tubes
  const h2GasPx = totalGas * 90;
  const o2GasPx = totalGas * 45;
  const leftGasPx = leftIsH2 ? h2GasPx : o2GasPx;
  const rightGasPx = leftIsH2 ? o2GasPx : h2GasPx;

  const leftColor = leftIsH2 ? '#0f172a' : '#dc2626';
  const rightColor = leftIsH2 ? '#dc2626' : '#0f172a';
  const currentDur = `${(1.8 - v * 1.1).toFixed(2)}s`;

  return (
    <LabCanvas showBench={false}>
      {/* NCERT Mug / Electrolytic Cell */}
      <g transform="translate(198, 66)">
        {/* Water fill inside mug */}
        <path
          d="M 10 38 L 234 38 L 222 158 Q 220 166 210 166 L 34 166 Q 24 166 22 158 Z"
          fill="#bae6fd"
          fillOpacity="0.52"
        />
        <ellipse cx="122" cy="38" rx="112" ry="5" fill="#bae6fd" fillOpacity="0.68" stroke="#ffffff" strokeWidth="1" />

        {/* Mug body + handle */}
        <path
          d="M 244 48 Q 272 48 272 86 Q 272 124 236 124"
          fill="none"
          stroke="#64748b"
          strokeWidth="6"
          strokeLinecap="round"
        />
        <path
          d="M 4 8 L 22 160 Q 24 170 36 170 L 208 170 Q 220 170 222 160 L 240 8"
          fill="url(#glass-sheen)"
          stroke="#475569"
          strokeWidth="2.6"
          strokeLinejoin="round"
        />

        {/* Rubber stoppers at mug base */}
        <path d="M 52 152 L 80 152 L 84 174 L 48 174 Z" fill="#334155" stroke="#0f172a" strokeWidth="1.2" />
        <path d="M 164 152 L 192 152 L 196 174 L 160 174 Z" fill="#334155" stroke="#0f172a" strokeWidth="1.2" />

        {/* Carbon (graphite) electrodes passing through stoppers */}
        <rect x="60" y="92" width="12" height="90" rx="2" fill="#1e293b" stroke="#0f172a" strokeWidth="1" />
        <rect x="172" y="92" width="12" height="90" rx="2" fill="#1e293b" stroke="#0f172a" strokeWidth="1" />

        <text x="122" y="148" textAnchor="middle" className="fill-sky-900 text-[9px] font-semibold" opacity="0.8">
          Acidulated H₂O
        </text>

        {/* Left & Right Inverted Graduated Test Tubes */}
        {[
          { gx: 42, gasPx: leftGasPx, isH2: leftIsH2 },
          { gx: 154, gasPx: rightGasPx, isH2: !leftIsH2 },
        ].map(({ gx, gasPx, isH2 }, idx) => (
          <g key={idx} transform={`translate(${gx}, -16)`}>
            {/* Water inside inverted tube */}
            <path
              d="M 3 24 A 21 21 0 0 1 45 24 L 45 150 L 3 150 Z"
              fill="#7dd3fc"
              fillOpacity="0.45"
            />
            {/* Collected Gas Column from top dome down */}
            {gasPx > 0.5 && (
              <g>
                <path
                  d={`M 3 24 A 21 21 0 0 1 45 24 L 45 ${Math.max(24, gasPx)} L 3 ${Math.max(24, gasPx)} Z`}
                  fill="#ffffff"
                  fillOpacity="0.94"
                />
                <line
                  x1="3"
                  y1={Math.max(24, gasPx)}
                  x2="45"
                  y2={Math.max(24, gasPx)}
                  stroke="#0284c7"
                  strokeWidth="1.8"
                />
              </g>
            )}

            {/* Rising bubbles from carbon electrode tip */}
            <BubbleStream
              x={8}
              y={52}
              width={32}
              height={72}
              intensity={switchClosed ? (isH2 ? v : v * 0.5) : 0}
              color="#ffffff"
            />

            {/* Inverted glass tube outline */}
            <path
              d="M 2 24 A 22 22 0 0 1 46 24 L 46 152 L 2 152 Z"
              fill="url(#glass-sheen)"
              stroke="#64748b"
              strokeWidth="2.2"
            />

            {/* Graduation ticks (20, 15, 10, 5, 0 mL scale) */}
            {[24, 46, 68, 90, 112].map((ty, tIdx) => (
              <line
                key={ty}
                x1="36"
                y1={ty}
                x2={tIdx % 2 === 0 ? 45 : 41}
                y2={ty}
                stroke="#475569"
                strokeWidth="1.1"
                opacity="0.7"
              />
            ))}

            {/* Top gas + electrode role badge */}
            <text x="24" y="-18" textAnchor="middle" className={`text-[10px] font-bold ${isH2 ? 'fill-slate-800' : 'fill-red-700'}`}>
              {isH2 ? 'Cathode (−)' : 'Anode (+)'}
            </text>
            <text x="24" y="-5" textAnchor="middle" className="fill-teal-800 font-mono text-[11px] font-bold">
              {isH2 ? `H₂: ${h2Vol} mL` : `O₂: ${o2Vol} mL`}
            </text>
          </g>
        ))}

        {/* Exact 2:1 ratio callout between tubes */}
        {totalGas > 0.05 && (
          <g transform="translate(122, 16)">
            <rect x="-26" y="-11" width="52" height="22" rx="11" fill="#ecfdf5" stroke="#0f766e" strokeWidth="1.3" />
            <text x="0" y="3.5" textAnchor="middle" className="fill-teal-800 font-mono text-[10.5px] font-bold">
              2 : 1
            </text>
          </g>
        )}
      </g>

      {/* Circuit wires + Switch + 0–12V Battery */}
      <g>
        {/* Left wire with switch */}
        <path
          d="M 264 248 L 264 298 L 222 298"
          fill="none"
          stroke={leftColor}
          strokeWidth="3"
          strokeLinecap="round"
        />
        <path
          d="M 182 298 L 154 298 L 154 326 L 284 326"
          fill="none"
          stroke={leftColor}
          strokeWidth="3"
          strokeLinecap="round"
        />

        {/* Right wire */}
        <path
          d="M 376 248 L 376 326 L 356 326"
          fill="none"
          stroke={rightColor}
          strokeWidth="3"
          strokeLinecap="round"
        />

        {/* Animated circuit current dots when switch closed */}
        {switchClosed && (
          <g>
            <path
              d="M 264 248 L 264 298 L 154 298 L 154 326 L 284 326"
              fill="none"
              stroke="#fbbf24"
              strokeWidth="2.4"
              className="ch01-flow-dash"
              style={{ '--ch01-dur': currentDur }}
            />
            <path
              d="M 356 326 L 376 326 L 376 248"
              fill="none"
              stroke="#fbbf24"
              strokeWidth="2.4"
              className="ch01-flow-dash"
              style={{ '--ch01-dur': currentDur }}
            />
          </g>
        )}

        {/* Knife Switch */}
        <g transform="translate(182, 298)">
          <circle cx="0" cy="0" r="4" fill="#334155" />
          <circle cx="40" cy="0" r="4" fill="#334155" />
          <line
            x1="0"
            y1="0"
            x2={switchClosed ? 40 : 34}
            y2={switchClosed ? 0 : -16}
            stroke="#0f172a"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <text x="20" y="-16" textAnchor="middle" className="fill-slate-600 text-[9.5px] font-bold">
            {switchClosed ? 'Switch ON' : 'Switch OFF'}
          </text>
        </g>

        {/* 0–12V Battery Unit */}
        <g transform="translate(284, 306)">
          <rect x="0" y="0" width="72" height="36" rx="7" fill="#1e293b" stroke="#0f172a" strokeWidth="1.5" />
          <text x="36" y="22" textAnchor="middle" className="fill-amber-300 font-mono text-[12px] font-bold">
            {voltage}V DC
          </text>
          {/* Terminal polarity badges */}
          <circle cx="-6" cy="18" r="8" fill={leftColor} />
          <text x="-6" y="22" textAnchor="middle" className="fill-white font-mono text-[11px] font-bold">
            {leftIsH2 ? '−' : '+'}
          </text>
          <circle cx="78" cy="18" r="8" fill={rightColor} />
          <text x="78" y="22" textAnchor="middle" className="fill-white font-mono text-[11px] font-bold">
            {leftIsH2 ? '+' : '−'}
          </text>
        </g>
      </g>
    </LabCanvas>
  );
}

// CH01-SIM-13: Sunlight Decomposition of Silver Chloride (Activity 1.8)
export function Sim13SilverChloride({ preset, values }) {
  const sun = clamp01((values.sunlight ?? 75) / 100);
  const time = clamp01((values.time ?? 0) / 100);
  const dark = clamp01(sun * time * 1.15);

  const isAgBr = preset === 'agbr';
  const startHex = isAgBr ? '#fef08a' : '#f8fafc';
  const formula = isAgBr ? 'AgBr' : 'AgCl';
  const gasFormula = isAgBr ? 'Br₂' : 'Cl₂';
  const gasFill = isAgBr ? '#fdba74' : '#d9f99d';
  const gasStroke = isAgBr ? '#c2410c' : '#65a30d';
  const eqText = isAgBr ? '2AgBr(s) → 2Ag(s) + Br₂(g)' : '2AgCl(s) → 2Ag(s) + Cl₂(g)';

  return (
    <LabCanvas>
      {/* Top equation badge */}
      <g transform="translate(384, 30)">
        <rect x="-152" y="-13" width="304" height="26" rx="13" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.2" />
        <text x="0" y="4" textAnchor="middle" className="fill-slate-700 font-mono text-[11px] font-bold">
          {eqText}
        </text>
      </g>

      {/* Sunlight & animated sunbeams */}
      <g opacity={0.18 + sun * 0.82}>
        <circle
          cx="92"
          cy="58"
          r={24 + sun * 10}
          fill="#fef08a"
          className={sun > 0.05 ? 'ch01-glow-pulse' : undefined}
        />
        <circle cx="92" cy="58" r={15 + sun * 6} fill="#facc15" />

        {/* Beams hitting Exposed Watch Glass directly */}
        {sun > 0.04 &&
          [0, 1, 2, 3].map((i) => (
            <line
              key={`exp-${i}`}
              x1={116 + i * 16}
              y1={76}
              x2={146 + i * 28}
              y2={284}
              stroke="#eab308"
              strokeWidth="2.8"
              className="ch01-flow-dash"
              style={{ '--ch01-dur': '1.3s' }}
            />
          ))}

        {/* Beams blocked by Covered Control's opaque shield */}
        {sun > 0.04 &&
          [0, 1, 2].map((i) => (
            <line
              key={`cov-${i}`}
              x1={126 + i * 18}
              y1={64}
              x2={394 + i * 48}
              y2={176}
              stroke="#eab308"
              strokeWidth="2.4"
              opacity="0.7"
              className="ch01-flow-dash"
              style={{ '--ch01-dur': '1.5s' }}
            />
          ))}
      </g>

      {/* Exposed Watch-glass (grounded cleanly on bench y=322) */}
      <WatchGlass
        x={190}
        y={304}
        w={146}
        h={24}
        fillColor={lerpColor(startHex, '#475569', dark)}
        particles={Math.round(dark * 18)}
        particleColor="#cbd5e1"
        label={`Exposed ${formula} → ${dark > 0.32 ? `Grey Ag + ${gasFormula}↑` : formula}`}
      />

      {/* Cl2 / Br2 halogen gas molecules drifting upward from exposed sample */}
      {dark > 0.1 && (
        <g>
          <GasPlume
            x={146}
            y={184}
            width={88}
            height={92}
            intensity={dark * 0.85}
            color={gasFill}
            opacity={0.48}
            kind="gas"
          />
          {[
            { mx: 158, my: 184, d: '0s' },
            { mx: 214, my: 162, d: '-0.8s' },
            { mx: 184, my: 132, d: '-1.5s' },
          ].map((m, idx) => (
            <g
              key={idx}
              transform={`translate(${m.mx}, ${m.my})`}
              opacity={clamp01((dark - idx * 0.12) * 1.4)}
              className="ch01-float-slow"
              style={{ '--ch01-delay': m.d }}
            >
              <circle cx="-5" cy="0" r="5" fill={gasFill} stroke={gasStroke} strokeWidth="1.2" />
              <circle cx="5" cy="0" r="5" fill={gasFill} stroke={gasStroke} strokeWidth="1.2" />
              <text x="20" y="3.5" className="fill-slate-700 font-mono text-[9.5px] font-bold">
                {gasFormula}
              </text>
            </g>
          ))}
        </g>
      )}

      {/* Opaque shield above Covered Control */}
      <g>
        {/* Shadow cone beneath shield */}
        <polygon points="384,192 528,192 536,314 376,314" fill="#cbd5e1" opacity="0.28" />
        {/* Cantilever stand post on right (keeps watch-glass front unobstructed) */}
        <rect x="526" y="316" width="38" height="6" rx="2" fill="#334155" />
        <line x1="545" y1="184" x2="545" y2="318" stroke="#475569" strokeWidth="4" strokeLinecap="round" />
        {/* Opaque shield plate */}
        <rect x="370" y="176" width="178" height="18" rx="6" fill="#334155" stroke="#0f172a" strokeWidth="1.5" />
        <text x="456" y="188.5" textAnchor="middle" className="fill-slate-100 text-[9.5px] font-bold">
          Opaque Shield (Blocks Light)
        </text>
      </g>

      {/* Covered Control Watch-glass (remains completely unchanged, grounded on bench) */}
      <WatchGlass
        x={456}
        y={304}
        w={146}
        h={24}
        fillColor={startHex}
        particles={0}
        label={`Covered Control (${formula} Unchanged)`}
      />
    </LabCanvas>
  );
}
