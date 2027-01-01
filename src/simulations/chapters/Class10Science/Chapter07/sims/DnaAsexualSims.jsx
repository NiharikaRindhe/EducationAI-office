import {
  GasPlume,
  HeatWave,
  LabCanvas,
  ParticleCluster,
  ZoomInset,
} from '../../Chapter01/sims/LabPrimitives';
import { clamp01, lerp, lerpColor, SEED_POINTS, SEED_POINTS_24 } from '../../Chapter01/sims/labMath';

// Helper: clean header pill inside 640x360 canvas
function HeaderPill({ text, sub }) {
  return (
    <g transform="translate(320, 24)">
      <rect x="-250" y="-15" width="500" height="30" rx="15" fill="#f1f5f9" stroke="#cbd5e1" strokeWidth="1.2" />
      <text x="0" y="4" textAnchor="middle" className="fill-slate-800 text-[11.5px] font-bold">
        {text}
        {sub ? ` — ${sub}` : ''}
      </text>
    </g>
  );
}

// Helper: schematic double-strand DNA helix glyph
function DnaHelix({ x, y, scale = 1, colorA = '#0f766e', colorB = '#0284c7', mutation = false }) {
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      <path
        d="M -10 -22 C 10 -14, -10 -4, 10 4 C -10 12, 10 18, -8 24"
        fill="none"
        stroke={colorA}
        strokeWidth="2.8"
        strokeLinecap="round"
      />
      <path
        d="M 10 -22 C -10 -14, 10 -4, -10 4 C 10 12, -10 18, 8 24"
        fill="none"
        stroke={mutation ? '#ea580c' : colorB}
        strokeWidth="2.8"
        strokeLinecap="round"
      />
      {[-16, -8, 0, 8, 16].map((ry, i) => (
        <line
          key={i}
          x1="-5"
          y1={ry}
          x2="5"
          y2={ry}
          stroke={mutation && i === 2 ? '#ef4444' : '#94a3b8'}
          strokeWidth={mutation && i === 2 ? 2.4 : 1.5}
        />
      ))}
    </g>
  );
}

// Helper: schematic eukaryotic/model cell with organelles
function OrganelleCell({
  cx,
  cy,
  rx = 52,
  ry = 40,
  dnaCount = 1,
  hasApparatus = true,
  failed = false,
  dnaColor = '#0f766e',
  label,
}) {
  return (
    <g transform={`translate(${cx}, ${cy})`}>
      {/* Cell membrane */}
      <ellipse
        cx="0"
        cy="0"
        rx={rx}
        ry={ry}
        fill={failed ? '#fef2f2' : '#f0fdfa'}
        stroke={failed ? '#dc2626' : '#0f766e'}
        strokeWidth="2.4"
        strokeDasharray={failed ? '5 4' : undefined}
      />
      {/* Cellular apparatus (mitochondria + ribosomes/ER) */}
      {hasApparatus ? (
        <g>
          {/* Mitochondrion */}
          <g transform={`translate(${-rx * 0.48}, ${ry * 0.3}) rotate(-18)`}>
            <ellipse cx="0" cy="0" rx="11" ry="5.5" fill="#fed7aa" stroke="#ea580c" strokeWidth="1.2" />
            <path d="M -7 0 Q -3 -3 0 0 Q 3 3 7 0" fill="none" stroke="#c2410c" strokeWidth="1" />
          </g>
          {/* Ribosome / protein machinery dots */}
          <circle cx={rx * 0.45} cy={-ry * 0.35} r="2.8" fill="#0284c7" />
          <circle cx={rx * 0.56} cy={-ry * 0.2} r="2.4" fill="#0284c7" />
          <circle cx={rx * 0.42} cy={ry * 0.35} r="2.6" fill="#0284c7" />
          <path
            d={`M ${-rx * 0.45} ${-ry * 0.38} Q ${-rx * 0.25} ${-ry * 0.5} ${-rx * 0.15} ${-ry * 0.28}`}
            fill="none"
            stroke="#64748b"
            strokeWidth="1.6"
          />
        </g>
      ) : (
        <text x="0" y={ry * 0.58} textAnchor="middle" className="fill-rose-700 text-[8.5px] font-bold">
          No Machinery
        </text>
      )}

      {/* Nucleus & DNA */}
      <circle
        cx="0"
        cy="-4"
        r={Math.min(rx, ry) * 0.44}
        fill="#ffffff"
        fillOpacity="0.9"
        stroke={failed ? '#fca5a5' : '#0d9488'}
        strokeWidth="1.6"
        strokeDasharray="3 2"
      />
      {dnaCount === 1 && <DnaHelix x={0} y={-4} scale={0.62} colorA={dnaColor} />}
      {dnaCount === 2 && (
        <g>
          <DnaHelix x={-9} y={-4} scale={0.52} colorA={dnaColor} />
          <DnaHelix x={9} y={-4} scale={0.52} colorA={dnaColor} />
        </g>
      )}
      {label && (
        <text x="0" y={ry + 16} textAnchor="middle" className="fill-slate-700 text-[10.5px] font-semibold">
          {label}
        </text>
      )}
    </g>
  );
}

// =====================================================================
// CH07-SIM-01: DNA Blueprint, Copying and Cell Division
// =====================================================================
export function Sim01DnaCopying({ preset = 'complete', values = {} }) {
  const t = clamp01((values.stage ?? 70) / 100);

  if (preset === 'protein') {
    const showProtein = t >= 0.35;
    const showTrait = t >= 0.7;
    return (
      <LabCanvas showBench={false}>
        <HeaderPill text="DNA Carries Information → Proteins → Body Design" />
        {/* Step 1: Nucleus & Symbolic DNA Info Cards */}
        <rect x="34" y="56" width="174" height="256" rx="14" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.6" />
        <text x="121" y="78" textAnchor="middle" className="fill-teal-800 text-[11px] font-bold">
          1. Symbolic DNA Info
        </text>
        <DnaHelix x={121} y={122} scale={1.15} />
        <rect x="52" y="162" width="138" height="50" rx="8" fill="#f0fdfa" stroke="#5eead4" strokeWidth="1.3" />
        <text x="121" y="182" textAnchor="middle" className="fill-teal-900 font-mono text-[10px] font-bold">
          Blueprint Card A
        </text>
        <text x="121" y="200" textAnchor="middle" className="fill-slate-600 text-[9.5px]">
          Enzyme / Shape Code
        </text>
        <rect x="52" y="226" width="138" height="50" rx="8" fill="#fff7ed" stroke="#fdba74" strokeWidth="1.3" />
        <text x="121" y="246" textAnchor="middle" className="fill-amber-900 font-mono text-[10px] font-bold">
          Blueprint Card B
        </text>
        <text x="121" y="264" textAnchor="middle" className="fill-slate-600 text-[9.5px]">
          Altered Info Variant
        </text>

        {/* Flow Arrow 1 */}
        <path
          d="M 212 184 L 240 184"
          stroke={showProtein ? '#0f766e' : '#cbd5e1'}
          strokeWidth="3"
          strokeLinecap="round"
        />
        <polygon points="238,178 250,184 238,190" fill={showProtein ? '#0f766e' : '#cbd5e1'} />

        {/* Step 2: Protein Synthesis */}
        <rect
          x="252"
          y="56"
          width="156"
          height="256"
          rx="14"
          fill="#ffffff"
          stroke={showProtein ? '#0284c7' : '#cbd5e1'}
          strokeWidth="1.6"
          opacity={showProtein ? 1 : 0.45}
        />
        <text x="330" y="78" textAnchor="middle" className="fill-sky-800 text-[11px] font-bold">
          2. Protein Made
        </text>
        {/* Folded Protein A */}
        <g transform="translate(330, 148)" className={showProtein ? 'ch01-particle-osc' : undefined}>
          <path
            d="M -30 0 Q -18 -22 0 -10 Q 18 -20 28 2 Q 16 20 0 12 Q -18 22 -30 0 Z"
            fill="#bae6fd"
            stroke="#0284c7"
            strokeWidth="2"
          />
          <text x="0" y="34" textAnchor="middle" className="fill-sky-900 text-[9.5px] font-semibold">
            Protein A (Active)
          </text>
        </g>
        {/* Folded Protein B (different shape) */}
        <g transform="translate(330, 244)" className={showProtein ? 'ch01-particle-osc' : undefined}>
          <polygon
            points="-26,-8 0,-18 28,-6 20,16 -18,14"
            fill="#fed7aa"
            stroke="#ea580c"
            strokeWidth="2"
          />
          <text x="0" y="32" textAnchor="middle" className="fill-amber-900 text-[9.5px] font-semibold">
            Protein B (Changed)
          </text>
        </g>

        {/* Flow Arrow 2 */}
        <path
          d="M 412 184 L 440 184"
          stroke={showTrait ? '#0f766e' : '#cbd5e1'}
          strokeWidth="3"
          strokeLinecap="round"
        />
        <polygon points="438,178 450,184 438,190" fill={showTrait ? '#0f766e' : '#cbd5e1'} />

        {/* Step 3: Body Design / Cell Form */}
        <rect
          x="452"
          y="56"
          width="156"
          height="256"
          rx="14"
          fill="#ffffff"
          stroke={showTrait ? '#0f766e' : '#cbd5e1'}
          strokeWidth="1.6"
          opacity={showTrait ? 1 : 0.45}
        />
        <text x="530" y="78" textAnchor="middle" className="fill-teal-800 text-[11px] font-bold">
          3. Body Design
        </text>
        {/* Fictional Cell Design A */}
        <g transform="translate(530, 148)">
          <ellipse cx="0" cy="0" rx="42" ry="24" fill="#ccfbf1" stroke="#0f766e" strokeWidth="2" />
          <circle cx="-12" cy="0" r="8" fill="#0f766e" opacity="0.25" />
          <text x="0" y="40" textAnchor="middle" className="fill-slate-700 text-[9.5px] font-semibold">
            Design A (Smooth)
          </text>
        </g>
        {/* Fictional Cell Design B */}
        <g transform="translate(530, 244)">
          <polygon
            points="-36,0 -22,-22 0,-16 24,-24 38,0 22,22 0,16 -24,22"
            fill="#ffedd5"
            stroke="#ea580c"
            strokeWidth="2"
          />
          <circle cx="0" cy="0" r="8" fill="#ea580c" opacity="0.25" />
          <text x="0" y="40" textAnchor="middle" className="fill-slate-700 text-[9.5px] font-semibold">
            Design B (Altered)
          </text>
        </g>
      </LabCanvas>
    );
  }

  const isIncomplete = preset === 'incomplete';
  const copyPhase = clamp01(t / 0.45);
  const splitPhase = clamp01((t - 0.45) / 0.55);
  const offset = splitPhase * 92;

  return (
    <LabCanvas showBench={false}>
      <HeaderPill
        text={
          isIncomplete
            ? 'Incomplete Division: DNA Copied Without Cellular Apparatus'
            : 'Complete Division: Both DNA & Cellular Apparatus Copied'
        }
      />

      {/* Stage Box */}
      <rect x="34" y="50" width="572" height="254" rx="16" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.6" />

      {/* Stage steps indicator */}
      <g transform="translate(64, 76)">
        {['1. Parent Cell', '2. DNA + Apparatus Copy', '3. Separation into 2 Cells'].map((lbl, idx) => {
          const active = (idx === 0 && t < 0.25) || (idx === 1 && t >= 0.25 && t < 0.65) || (idx === 2 && t >= 0.65);
          return (
            <g key={lbl} transform={`translate(${idx * 176}, 0)`}>
              <rect
                x="0"
                y="-12"
                width="162"
                height="24"
                rx="12"
                fill={active ? '#0f766e' : '#f8fafc'}
                stroke={active ? '#0f766e' : '#cbd5e1'}
              />
              <text
                x="81"
                y="4"
                textAnchor="middle"
                className={active ? 'fill-white text-[10px] font-bold' : 'fill-slate-600 text-[10px] font-semibold'}
              >
                {lbl}
              </text>
            </g>
          );
        })}
      </g>

      {/* Cell animation */}
      {splitPhase < 0.08 ? (
        <OrganelleCell
          cx={320}
          cy={188}
          rx={lerp(56, 74, copyPhase)}
          ry={lerp(44, 52, copyPhase)}
          dnaCount={copyPhase > 0.35 ? 2 : 1}
          hasApparatus
          label={copyPhase > 0.35 ? 'DNA Copied inside Parent Cell' : 'Parent Cell (DNA + Machinery)'}
        />
      ) : (
        <g>
          {/* Left Daughter Cell (complete) */}
          <OrganelleCell
            cx={320 - offset}
            cy={188}
            rx={52}
            ry={40}
            dnaCount={1}
            hasApparatus
            label="Daughter Cell 1 (Viable)"
          />
          {/* Right Daughter Cell (complete vs missing apparatus) */}
          <OrganelleCell
            cx={320 + offset}
            cy={188}
            rx={52}
            ry={40}
            dnaCount={1}
            hasApparatus={!isIncomplete}
            failed={isIncomplete && splitPhase > 0.5}
            label={
              isIncomplete
                ? 'Daughter 2: DNA Only (Fails)'
                : 'Daughter Cell 2 (Viable)'
            }
          />
        </g>
      )}

      {/* Concise takeaway bar */}
      <text x="320" y="286" textAnchor="middle" className="fill-slate-600 text-[11px] font-semibold">
        {isIncomplete
          ? 'DNA alone cannot run life processes without ribosomes, membranes & organelles.'
          : 'Each daughter cell inherits one DNA copy plus working cellular machinery.'}
      </text>
    </LabCanvas>
  );
}

// =====================================================================
// CH07-SIM-02: Variation Across Generations
// =====================================================================
export function Sim02VariationGenerations({ preset = 'diverse', values = {} }) {
  const gen = Math.max(0, Math.min(3, Math.round(values.gen ?? 3)));
  const exact = preset === 'identical';

  // Tree node positions across 4 rows (Gen 0..3)
  const nodes = [
    // Gen 0
    { g: 0, x: 320, y: 78, color: '#0f766e', border: '#0f766e', tag: 'Parent', broken: false },
    // Gen 1
    { g: 1, x: 190, y: 146, color: '#0f766e', border: '#0f766e', tag: 'Same', broken: false, px: 320, py: 78 },
    { g: 1, x: 450, y: 146, color: exact ? '#0f766e' : '#0284c7', border: exact ? '#0f766e' : '#0284c7', tag: exact ? 'Same' : 'Variant A', broken: false, px: 320, py: 78 },
    // Gen 2
    { g: 2, x: 118, y: 214, color: '#0f766e', border: '#0f766e', tag: 'Same', broken: false, px: 190, py: 146 },
    { g: 2, x: 254, y: 214, color: exact ? '#0f766e' : '#ca8a04', border: exact ? '#0f766e' : '#ca8a04', tag: exact ? 'Same' : 'Variant B', broken: false, px: 190, py: 146 },
    { g: 2, x: 388, y: 214, color: exact ? '#0f766e' : '#0284c7', border: exact ? '#0f766e' : '#0284c7', tag: exact ? 'Same' : 'Inherited A', broken: false, px: 450, py: 146 },
    { g: 2, x: 522, y: 214, color: exact ? '#0f766e' : '#dc2626', border: exact ? '#0f766e' : '#dc2626', tag: exact ? 'Same' : 'Harmful Error', broken: !exact, px: 450, py: 146 },
    // Gen 3 (showing lineages continuing from viable nodes)
    { g: 3, x: 82, y: 286, color: '#0f766e', border: '#0f766e', tag: 'Same', broken: false, px: 118, py: 214 },
    { g: 3, x: 158, y: 286, color: exact ? '#0f766e' : '#16a34a', border: exact ? '#0f766e' : '#16a34a', tag: exact ? 'Same' : 'New C', broken: false, px: 118, py: 214 },
    { g: 3, x: 254, y: 286, color: exact ? '#0f766e' : '#ca8a04', border: exact ? '#0f766e' : '#ca8a04', tag: exact ? 'Same' : 'Inherited B', broken: false, px: 254, py: 214 },
    { g: 3, x: 364, y: 286, color: exact ? '#0f766e' : '#0284c7', border: exact ? '#0f766e' : '#0284c7', tag: exact ? 'Same' : 'Inherited A', broken: false, px: 388, py: 214 },
    { g: 3, x: 448, y: 286, color: exact ? '#0f766e' : '#7c3aed', border: exact ? '#0f766e' : '#7c3aed', tag: exact ? 'Same' : 'Variant A+D', broken: false, px: 388, py: 214 },
    { g: 3, x: 540, y: 286, color: exact ? '#0f766e' : '#94a3b8', border: exact ? '#0f766e' : '#94a3b8', tag: exact ? 'Same' : 'Did Not Survive', broken: !exact, px: 522, py: 214 },
  ];

  return (
    <LabCanvas showBench={false}>
      <HeaderPill
        text={
          exact
            ? 'Hypothetical Exact Copying (Zero Variation)'
            : 'DNA Copying Variations Accumulate Across Generations'
        }
      />
      <rect x="28" y="48" width="584" height="278" rx="16" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.5" />

      {/* Generation labels on left */}
      {[0, 1, 2, 3].map((row) => (
        <text
          key={row}
          x="44"
          y={82 + row * 68}
          className={row <= gen ? 'fill-slate-700 font-mono text-[10px] font-bold' : 'fill-slate-300 font-mono text-[10px]'}
        >
          Gen {row}
        </text>
      ))}

      {/* Connecting lineage lines */}
      {nodes
        .filter((n) => n.g > 0 && n.g <= gen)
        .map((n, i) => (
          <line
            key={`l-${i}`}
            x1={n.px}
            y1={n.py + 16}
            x2={n.x}
            y2={n.y - 16}
            stroke={n.broken ? '#fca5a5' : '#94a3b8'}
            strokeWidth="1.8"
            strokeDasharray={n.broken ? '4 4' : undefined}
          />
        ))}

      {/* Organism cells with symbolic DNA markers */}
      {nodes
        .filter((n) => n.g <= gen)
        .map((n, i) => (
          <g key={`n-${i}`} transform={`translate(${n.x}, ${n.y})`}>
            <ellipse
              cx="0"
              cy="0"
              rx="22"
              ry="15"
              fill={n.broken ? '#fef2f2' : '#f8fafc'}
              stroke={n.border}
              strokeWidth="2.2"
              strokeDasharray={n.broken ? '3 3' : undefined}
              opacity={n.broken && n.g === 3 ? 0.55 : 1}
            />
            {/* Symbolic coloured DNA bar inside cell */}
            <rect x="-11" y="-4" width="22" height="7" rx="3.5" fill={n.color} opacity={n.broken && n.g === 3 ? 0.45 : 0.9} />
            <text x="0" y="26" textAnchor="middle" className="fill-slate-600 text-[9px] font-semibold">
              {n.tag}
            </text>
          </g>
        ))}

      <text x="320" y="344" textAnchor="middle" className="fill-slate-600 text-[11px] font-semibold">
        {exact
          ? 'Without copying variation, all offspring look identical across generations.'
          : 'Offspring inherit past changes + new small errors (not every variation is useful!).'}
      </text>
    </LabCanvas>
  );
}

// =====================================================================
// CH07-SIM-03: Heat-resistant Bacteria Survival
// =====================================================================
export function Sim03HeatBacteria({ preset = 'variant', values = {} }) {
  const heat = clamp01((values.heat ?? 75) / 100);
  const hasVariant = preset === 'variant';
  const highHeat = heat > 0.5;

  // 16 deterministic bacteria positions inside petri dish
  const bacteria = SEED_POINTS.map(([px, py], i) => {
    const isTolerant = hasVariant && i % 4 === 0; // 4 pre-existing tolerant variants (25%)
    const alive = isTolerant ? true : heat < 0.45 + (i % 3) * 0.12;
    return {
      cx: 105 + px * 250,
      cy: 105 + py * 165,
      isTolerant,
      alive,
      angle: (i * 37) % 180,
    };
  });

  const aliveCount = bacteria.filter((b) => b.alive).length;
  const tolerantAlive = bacteria.filter((b) => b.alive && b.isTolerant).length;

  return (
    <LabCanvas showBench={false}>
      <HeaderPill
        text={
          hasVariant
            ? 'Pre-existing Heat-Tolerant Variant Survives Temperature Rise'
            : 'No Pre-existing Variant → Population Vulnerable to Warming'
        }
      />

      {/* Virtual Petri Dish / Pond Environment */}
      <g>
        <ellipse
          cx="230"
          cy="190"
          rx="168"
          ry="116"
          fill={lerpColor('#ecfeff', '#ffedd5', heat)}
          stroke="#64748b"
          strokeWidth="3"
        />
        <ellipse
          cx="230"
          cy="190"
          rx="156"
          ry="104"
          fill={lerpColor('#f0f9ff', '#fed7aa', heat * 0.85)}
          fillOpacity="0.6"
          stroke="#cbd5e1"
          strokeWidth="1.2"
        />
        {heat > 0.25 && (
          <HeatWave x={150} y={272} width={160} height={36} intensity={heat} color="#ea580c" count={4} />
        )}

        {/* Rod-shaped bacteria */}
        {bacteria.map((b, i) => (
          <g
            key={i}
            transform={`translate(${b.cx}, ${b.cy}) rotate(${b.angle})`}
            opacity={b.alive ? 1 : 0.25}
          >
            <g
              className={b.alive ? 'ch01-particle-osc' : undefined}
              style={{ '--ch01-dur': `${2.1 + (i % 3) * 0.35}s`, '--ch01-delay': `${-(i * 0.2)}s` }}
            >
              <rect
                x="-11"
                y="-5"
                width="22"
                height="10"
                rx="5"
                fill={b.isTolerant ? '#ea580c' : '#0284c7'}
                stroke={b.isTolerant ? '#9a3412' : '#075985'}
                strokeWidth="1.5"
              />
              {/* Flagellum tail */}
              <path d="M -11 0 Q -17 -4 -22 1" fill="none" stroke="#64748b" strokeWidth="1.2" />
              {!b.alive && (
                <path d="M -6 -6 L 6 6 M -6 6 L 6 -6" stroke="#dc2626" strokeWidth="2" />
              )}
            </g>
          </g>
        ))}

        <text x="230" y="328" textAnchor="middle" className="fill-slate-600 text-[11px] font-semibold">
          Simulated Environment ({highHeat ? 'High Heat Stress' : 'Mild Temperature'})
        </text>
      </g>

      {/* Side Population Summary Panel */}
      <g transform="translate(424, 62)">
        <rect x="0" y="0" width="186" height="252" rx="14" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.5" />
        <text x="93" y="24" textAnchor="middle" className="fill-slate-800 text-[11.5px] font-bold">
          Population Status
        </text>

        {/* Legend */}
        <rect x="20" y="42" width="20" height="9" rx="4.5" fill="#0284c7" stroke="#075985" strokeWidth="1.2" />
        <text x="48" y="50" className="fill-slate-700 text-[10px] font-semibold">
          Heat-Sensitive
        </text>
        <rect x="20" y="64" width="20" height="9" rx="4.5" fill="#ea580c" stroke="#9a3412" strokeWidth="1.2" />
        <text x="48" y="72" className="fill-slate-700 text-[10px] font-semibold">
          Heat-Tolerant Variant
        </text>

        {/* Qualitative survival bar */}
        <text x="20" y="106" className="fill-slate-600 text-[10px] font-semibold">
          Surviving Cells (Illustrative)
        </text>
        <rect x="20" y="114" width="146" height="16" rx="8" fill="#f1f5f9" stroke="#cbd5e1" />
        <rect
          x="20"
          y="114"
          width={(aliveCount / 16) * 146}
          height="16"
          rx="8"
          fill={aliveCount === 0 ? '#ef4444' : tolerantAlive > 0 && highHeat ? '#ea580c' : '#0f766e'}
        />
        <text x="93" y="148" textAnchor="middle" className="fill-slate-800 font-mono text-[11px] font-bold">
          {aliveCount} / 16 Active
        </text>

        {/* Key concept callout */}
        <rect x="14" y="166" width="158" height="72" rx="10" fill="#f8fafc" stroke="#e2e8f0" />
        <text x="93" y="186" textAnchor="middle" className="fill-teal-800 text-[10px] font-bold">
          {highHeat
            ? hasVariant
              ? 'Variant Already Existed!'
              : 'No Tolerant Variant!'
            : 'Pre-existing Variation'}
        </text>
        <text x="93" y="204" textAnchor="middle" className="fill-slate-600 text-[9.5px]">
          {highHeat
            ? hasVariant
              ? 'Heat selected existing variants;'
              : 'Without variation, species'
            : 'Raise temperature stress to'}
        </text>
        <text x="93" y="218" textAnchor="middle" className="fill-slate-600 text-[9.5px]">
          {highHeat
            ? hasVariant
              ? 'it did NOT create them.'
              : 'cannot survive warming.'
            : 'test population resilience.'}
        </text>
      </g>
    </LabCanvas>
  );
}

// =====================================================================
// CH07-SIM-04: Yeast Budding Virtual Lab (Activity 7.1)
// =====================================================================
export function Sim04YeastBudding({ preset = 'budding', values = {} }) {
  const t = clamp01((values.time ?? 70) / 100);
  const isChain = preset === 'chain';

  return (
    <LabCanvas showBench={false}>
      <HeaderPill
        text={
          isChain
            ? 'Activity 7.1: Yeast Budding Forms Attached Chains'
            : 'Activity 7.1: Yeast Budding — Unequal Outgrowth & Separation'
        }
      />

      {/* Virtual Microscope Circular Viewport */}
      <ZoomInset x={225} y={190} r={126} title="Microscope Slide View" borderColor="#0f766e" bgColor="#f8fafc">
        {/* Subtle microscope crosshairs */}
        <line x1="-120" y1="0" x2="120" y2="0" stroke="#e2e8f0" strokeWidth="1" />
        <line x1="0" y1="-120" x2="0" y2="120" stroke="#e2e8f0" strokeWidth="1" />

        {!isChain ? (
          <g>
            {/* Parent Yeast Cell */}
            <ellipse cx="-18" cy="14" rx="44" ry="34" fill="#fef9c3" stroke="#ca8a04" strokeWidth="2.8" />
            <ellipse cx="-28" cy="18" rx="14" ry="11" fill="#fde047" opacity="0.6" />
            <circle cx="-10" cy="8" r="9" fill="#f59e0b" stroke="#b45309" strokeWidth="1.2" />
            <text x="-18" y="62" textAnchor="middle" className="fill-slate-700 text-[10.5px] font-bold">
              Parent Yeast Cell
            </text>

            {/* Developing Bud (grows from small protuberance -> separates slightly at t > 0.85) */}
            {t > 0.08 && (
              <g
                transform={`translate(${lerp(24, 52, clamp01((t - 0.7) / 0.3))}, ${lerp(-4, -22, t)})`}
              >
                <ellipse
                  cx="0"
                  cy="0"
                  rx={lerp(8, 25, t)}
                  ry={lerp(7, 20, t)}
                  fill="#fef08a"
                  stroke="#ca8a04"
                  strokeWidth="2.4"
                />
                {t > 0.4 && (
                  <circle
                    cx="0"
                    cy="-2"
                    r={lerp(3, 5.5, clamp01((t - 0.4) / 0.6))}
                    fill="#f59e0b"
                    stroke="#b45309"
                    strokeWidth="1"
                  />
                )}
                <text x="0" y={lerp(20, 34, t)} textAnchor="middle" className="fill-amber-900 text-[10px] font-bold">
                  {t > 0.85 ? 'Daughter Cell' : 'Small Bud'}
                </text>
              </g>
            )}
          </g>
        ) : (
          <g>
            {/* Parent + chain of unequal buds */}
            <ellipse cx="-54" cy="24" rx="34" ry="26" fill="#fef9c3" stroke="#ca8a04" strokeWidth="2.5" />
            <circle cx="-54" cy="22" r="7" fill="#f59e0b" />
            {t > 0.2 && (
              <g>
                <ellipse cx="-12" cy="4" rx={lerp(10, 22, t)} ry={lerp(8, 17, t)} fill="#fef08a" stroke="#ca8a04" strokeWidth="2.2" />
                <circle cx="-12" cy="3" r="5" fill="#f59e0b" />
              </g>
            )}
            {t > 0.5 && (
              <g>
                <ellipse cx="24" cy="-16" rx={lerp(6, 16, (t - 0.5) * 2)} ry={lerp(5, 13, (t - 0.5) * 2)} fill="#fef08a" stroke="#ca8a04" strokeWidth="2" />
                <circle cx="24" cy="-16" r="3.5" fill="#f59e0b" />
              </g>
            )}
            {t > 0.78 && (
              <ellipse cx="52" cy="-32" rx={lerp(4, 11, (t - 0.78) / 0.22)} ry={lerp(4, 9, (t - 0.78) / 0.22)} fill="#fef9c3" stroke="#ca8a04" strokeWidth="1.8" />
            )}
            <text x="0" y="72" textAnchor="middle" className="fill-amber-900 text-[10.5px] font-bold">
              Bud Chain Colony
            </text>
          </g>
        )}
      </ZoomInset>

      {/* Right Comparison Card: Budding vs Equal Binary Fission */}
      <g transform="translate(390, 66)">
        <rect x="0" y="0" width="218" height="246" rx="14" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.5" />
        <text x="109" y="26" textAnchor="middle" className="fill-teal-800 text-[11.5px] font-bold">
          Budding vs Equal Splitting
        </text>
        {/* Unequal Budding icon */}
        <g transform="translate(56, 78)">
          <ellipse cx="0" cy="0" rx="20" ry="15" fill="#fef08a" stroke="#ca8a04" strokeWidth="1.8" />
          <ellipse cx="20" cy="-10" rx="9" ry="7" fill="#fef08a" stroke="#ca8a04" strokeWidth="1.6" />
          <text x="64" y="-2" className="fill-slate-800 text-[10px] font-bold">
            Yeast Budding
          </text>
          <text x="64" y="13" className="fill-slate-500 text-[9.5px]">
            Unequal outgrowth
          </text>
        </g>

        <line x1="20" y1="120" x2="198" y2="120" stroke="#e2e8f0" />

        {/* Equal splitting icon */}
        <g transform="translate(56, 162)">
          <ellipse cx="-10" cy="0" rx="13" ry="13" fill="#e0f2fe" stroke="#0284c7" strokeWidth="1.8" />
          <ellipse cx="18" cy="0" rx="13" ry="13" fill="#e0f2fe" stroke="#0284c7" strokeWidth="1.8" />
          <text x="64" y="-2" className="fill-slate-800 text-[10px] font-bold">
            Binary Fission
          </text>
          <text x="64" y="13" className="fill-slate-500 text-[9.5px]">
            Two equal halves
          </text>
        </g>

        <rect x="16" y="198" width="186" height="34" rx="8" fill="#f8fafc" stroke="#e2e8f0" />
        <text x="109" y="219" textAnchor="middle" className="fill-slate-600 text-[9.5px] font-semibold">
          Virtual time-lapse (illustrative)
        </text>
      </g>
    </LabCanvas>
  );
}

// =====================================================================
// CH07-SIM-05: Bread Mould (Rhizopus) and Spore Formation Lab
// =====================================================================
export function Sim05BreadMouldSpores({ preset = 'moist', values = {} }) {
  const t = clamp01((values.days ?? 75) / 100);

  if (preset === 'yeast_cmp') {
    return (
      <LabCanvas showBench={false}>
        <HeaderPill text="Rhizopus (Bread Mould) vs Yeast" />
        {/* Left: Rhizopus */}
        <rect x="44" y="56" width="260" height="260" rx="16" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.6" />
        <text x="174" y="82" textAnchor="middle" className="fill-teal-800 text-[12px] font-bold">
          Bread Mould (Rhizopus)
        </text>
        {/* Hyphae + Sporangiophore + Sporangium */}
        <path d="M 80 236 Q 130 220 174 236 Q 218 248 268 232" fill="none" stroke="#64748b" strokeWidth="3.5" />
        <line x1="174" y1="232" x2="174" y2="146" stroke="#475569" strokeWidth="3.5" />
        <circle cx="174" cy="134" r="22" fill="#334155" stroke="#0f172a" strokeWidth="2" />
        <ParticleCluster x={156} y={118} width={36} height={32} count={9} color="#fbbf24" strokeColor="#78350f" radius={2.2} motion="none" />
        <text x="174" y="274" textAnchor="middle" className="fill-slate-700 text-[10.5px] font-semibold">
          Multicellular thread-like hyphae
        </text>
        <text x="174" y="292" textAnchor="middle" className="fill-slate-500 text-[10px]">
          Blob-on-a-stick sporangia → Spores
        </text>

        {/* Right: Yeast */}
        <rect x="336" y="56" width="260" height="260" rx="16" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.6" />
        <text x="466" y="82" textAnchor="middle" className="fill-amber-800 text-[12px] font-bold">
          Yeast (Unicellular Fungus)
        </text>
        <ellipse cx="452" cy="178" rx="34" ry="26" fill="#fef08a" stroke="#ca8a04" strokeWidth="2.5" />
        <ellipse cx="492" cy="154" rx="15" ry="12" fill="#fef9c3" stroke="#ca8a04" strokeWidth="2" />
        <circle cx="452" cy="176" r="7" fill="#f59e0b" />
        <text x="466" y="274" textAnchor="middle" className="fill-slate-700 text-[10.5px] font-semibold">
          Single oval cell (no hyphae)
        </text>
        <text x="466" y="292" textAnchor="middle" className="fill-slate-500 text-[10px]">
          Reproduces by budding
        </text>
      </LabCanvas>
    );
  }

  const isMoist = preset === 'moist';
  const sporesReleased = clamp01((t - 0.38) / 0.62);

  return (
    <LabCanvas showBench={false}>
      <HeaderPill
        text={
          isMoist
            ? 'Fig. 7.6 Rhizopus on Moist Bread: Hyphae, Sporangium & Spores'
            : 'Dry Surface Control: Thick-Walled Spores Remain Dormant'
        }
      />

      {/* Bread Slice Base */}
      <g>
        <path
          d="M 52 248 Q 52 230 74 230 L 366 230 Q 388 230 388 248 L 388 300 Q 388 312 374 312 L 66 312 Q 52 312 52 300 Z"
          fill={isMoist ? '#fde68a' : '#fef3c7'}
          stroke="#b45309"
          strokeWidth="2.2"
        />
        <text x="220" y="294" textAnchor="middle" className="fill-amber-900 text-[11px] font-bold">
          {isMoist ? 'Moist Bread Surface (Virtual)' : 'Dry Bread Surface (No Moisture)'}
        </text>

        {/* Thread-like Hyphae network growing across bread */}
        {t > 0.1 && (
          <g opacity={clamp01(t * 1.4)}>
            <path
              d="M 102 232 Q 152 218 206 232 Q 260 242 328 230"
              fill="none"
              stroke="#475569"
              strokeWidth="3"
            />
            <path d="M 150 232 L 138 252 M 220 234 L 228 256 M 280 232 L 290 250" stroke="#64748b" strokeWidth="1.8" />
          </g>
        )}

        {/* Sporangiophores & Sporangia ("blobs on a stick") */}
        {t > 0.2 && (
          <g>
            {[
              [148, 128, 16],
              [220, 108, 22],
              [294, 134, 15],
            ].map(([sx, sy, sr], idx) => {
              const stemTop = lerp(230, sy, clamp01(t * 1.3));
              return (
                <g key={idx}>
                  <line x1={sx} y1="230" x2={sx} y2={stemTop} stroke="#475569" strokeWidth="3.2" />
                  {t > 0.3 && (
                    <circle
                      cx={sx}
                      cy={stemTop}
                      r={sr * clamp01((t - 0.25) * 1.4)}
                      fill="#1e293b"
                      stroke="#0f172a"
                      strokeWidth="1.5"
                    />
                  )}
                </g>
              );
            })}
          </g>
        )}

        {/* Released Spores drifting outward */}
        {sporesReleased > 0.05 && (
          <g>
            {SEED_POINTS_24.slice(0, Math.ceil(sporesReleased * 14)).map(([px, py], i) => {
              const sx = 175 + px * 170;
              const sy = lerp(108, isMoist ? 148 + py * 82 : 120 + py * 60, sporesReleased);
              return (
                <g
                  key={i}
                  className="ch01-float-slow"
                  style={{ '--ch01-dur': `${2.4 + (i % 3) * 0.3}s`, '--ch01-delay': `${-(i * 0.25)}s` }}
                >
                  <circle cx={sx} cy={sy} r="3.6" fill="#fbbf24" stroke="#78350f" strokeWidth="1.3" />
                </g>
              );
            })}
            <GasPlume x={182} y={56} width={76} height={46} intensity={0.35} color="#94a3b8" kind="gas" />
          </g>
        )}
      </g>

      {/* Leader Labels */}
      <g className="fill-slate-700 text-[10.5px] font-bold">
        <text x="108" y="108">Sporangium</text>
        <line x1="170" y1="106" x2="196" y2="108" stroke="#64748b" strokeWidth="1.2" />
        <text x="342" y="196">Hyphae</text>
        <line x1="308" y1="224" x2="338" y2="198" stroke="#64748b" strokeWidth="1.2" />
      </g>

      {/* Zoom Inset: Thick-walled Spore Germination Outcome */}
      <ZoomInset
        x={514}
        y={152}
        r={82}
        title="Protected Spore"
        borderColor={isMoist ? '#0f766e' : '#b45309'}
        targetX={255}
        targetY={132}
      >
        <circle cx="0" cy="-8" r="22" fill="#fde68a" stroke="#78350f" strokeWidth="4" />
        <circle cx="0" cy="-8" r="14" fill="#fbbf24" />
        {isMoist && sporesReleased > 0.3 ? (
          <g>
            <path d="M 0 12 Q 8 34 26 42" fill="none" stroke="#15803d" strokeWidth="3.5" strokeLinecap="round" />
            <text x="0" y="58" textAnchor="middle" className="fill-teal-800 text-[9.5px] font-bold">
              Some Germinate
            </text>
          </g>
        ) : (
          <text x="0" y="42" textAnchor="middle" className="fill-amber-900 text-[9.5px] font-bold">
            {isMoist ? 'Thick Protective Wall' : 'Dormant (Needs Moisture)'}
          </text>
        )}
      </ZoomInset>

      <text x="514" y="256" textAnchor="middle" className="fill-slate-600 text-[10px] font-semibold">
        {isMoist ? 'Not all spores germinate' : 'Wall protects until moist'}
      </text>
    </LabCanvas>
  );
}

// =====================================================================
// CH07-SIM-06: Fission in Unicellular Organisms (Amoeba, Leishmania, Plasmodium)
// =====================================================================
export function Sim06UnicellularFission({ preset = 'amoeba', values = {} }) {
  const t = clamp01((values.stage ?? 72) / 100);

  if (preset === 'leishmania') {
    const split = clamp01((t - 0.35) / 0.65);
    const sep = split * 44;
    return (
      <LabCanvas showBench={false}>
        <HeaderPill text="Fig. 7.1(b) Leishmania: Binary Fission in Definite Longitudinal Plane" />
        <ZoomInset x={236} y={188} r={126} title="Longitudinal Plane" borderColor="#0f766e" bgColor="#f8fafc">
          {/* Definite longitudinal division dashed line */}
          <line x1="0" y1="-110" x2="0" y2="110" stroke="#0f766e" strokeWidth="1.6" strokeDasharray="5 4" />
          {/* Left / single cell shifting left */}
          <g transform={`translate(${-sep}, 0)`}>
            <path d="M 0 -46 Q 22 -14 14 34 Q 0 56 -14 34 Q -22 -14 0 -46 Z" fill="#e0f2fe" stroke="#0284c7" strokeWidth="2.4" />
            {/* Whip-like flagellum */}
            <path d="M 0 -46 Q -14 -72 6 -94" fill="none" stroke="#0369a1" strokeWidth="2.4" strokeLinecap="round" />
            <circle cx="0" cy="4" r="9" fill="#0284c7" />
          </g>
          {/* Second daughter forming longitudinally */}
          {t > 0.25 && (
            <g transform={`translate(${sep}, 0)`} opacity={clamp01((t - 0.25) * 2)}>
              <path d="M 0 -46 Q 22 -14 14 34 Q 0 56 -14 34 Q -22 -14 0 -46 Z" fill="#e0f2fe" stroke="#0284c7" strokeWidth="2.4" />
              <path d="M 0 -46 Q 14 -72 -6 -94" fill="none" stroke="#0369a1" strokeWidth="2.4" strokeLinecap="round" />
              <circle cx="0" cy="4" r="9" fill="#0284c7" />
            </g>
          )}
        </ZoomInset>

        <g transform="translate(396, 86)">
          <rect x="0" y="0" width="206" height="204" rx="14" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.5" />
          <text x="103" y="28" textAnchor="middle" className="fill-sky-800 text-[11.5px] font-bold">
            Definite Orientation
          </text>
          <text x="103" y="64" textAnchor="middle" className="fill-slate-700 text-[10.5px]">
            Whip-like flagellum at one end
          </text>
          <text x="103" y="84" textAnchor="middle" className="fill-slate-700 text-[10.5px]">
            gives organised body symmetry.
          </text>
          <rect x="18" y="112" width="170" height="66" rx="10" fill="#f0f9ff" stroke="#bae6fd" />
          <text x="103" y="138" textAnchor="middle" className="fill-sky-900 text-[10.5px] font-bold">
            Splits along longitudinal axis
          </text>
          <text x="103" y="158" textAnchor="middle" className="fill-slate-600 text-[9.5px]">
            (Unlike Amoeba’s any-plane split)
          </text>
        </g>
      </LabCanvas>
    );
  }

  if (preset === 'plasmodium') {
    const burst = t > 0.72;
    const nucleiCount = Math.max(1, Math.ceil(t * 14));
    return (
      <LabCanvas showBench={false}>
        <HeaderPill text="Fig. 7.2 Plasmodium: Multiple Fission (Many Daughter Cells)" />
        <ZoomInset x={236} y={188} r={126} title="Multiple Fission" borderColor="#7c3aed" bgColor="#f8fafc">
          {/* Protective cyst wall rupturing at burst */}
          <circle
            cx="0"
            cy="0"
            r={76}
            fill="#f5f3ff"
            fillOpacity={burst ? 0.3 : 0.8}
            stroke="#7c3aed"
            strokeWidth="3"
            strokeDasharray={burst ? '12 10' : undefined}
          />
          {SEED_POINTS.slice(0, nucleiCount).map(([px, py], i) => {
            const spread = burst ? 1.45 : 0.85;
            const cx = (px - 0.5) * 110 * spread;
            const cy = (py - 0.5) * 110 * spread;
            return (
              <g key={i} className="ch01-particle-osc" style={{ '--ch01-dur': '2.2s', '--ch01-delay': `${-(i * 0.2)}s` }}>
                <circle cx={cx} cy={cy} r={t > 0.45 ? 10 : 6} fill="#ddd6fe" stroke="#6d28d9" strokeWidth="1.5" />
                <circle cx={cx} cy={cy} r="3.6" fill="#5b21b6" />
              </g>
            );
          })}
        </ZoomInset>

        <g transform="translate(396, 86)">
          <rect x="0" y="0" width="206" height="204" rx="14" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.5" />
          <text x="103" y="28" textAnchor="middle" className="fill-violet-800 text-[11.5px] font-bold">
            Simultaneous Daughter Cells
          </text>
          <text x="103" y="64" textAnchor="middle" className="fill-slate-700 text-[10px]">
            1. Parent nucleus divides repeatedly
          </text>
          <text x="103" y="84" textAnchor="middle" className="fill-slate-700 text-[10px]">
            inside a protective cyst.
          </text>
          <text x="103" y="114" textAnchor="middle" className="fill-slate-700 text-[10px]">
            2. Cytoplasm surrounds each nucleus.
          </text>
          <rect x="18" y="134" width="170" height="48" rx="10" fill="#f5f3ff" stroke="#ddd6fe" />
          <text x="103" y="156" textAnchor="middle" className="fill-violet-900 text-[10.5px] font-bold">
            Many Daughter Cells Released
          </text>
          <text x="103" y="172" textAnchor="middle" className="fill-slate-600 text-[9px]">
            (Illustrative diagram — non-pathogen)
          </text>
        </g>
      </LabCanvas>
    );
  }

  // Amoeba (any plane binary fission)
  const split = clamp01((t - 0.35) / 0.65);
  const offset = split * 46;
  return (
    <LabCanvas showBench={false}>
      <HeaderPill text="Fig. 7.1(a) Amoeba: Binary Fission Can Occur in Any Plane" />
      <ZoomInset x={236} y={188} r={126} title="Amoeba Slide View" borderColor="#0f766e" bgColor="#f8fafc">
        {/* Any-plane axes shown */}
        <line x1="-90" y1="-55" x2="90" y2="55" stroke="#cbd5e1" strokeWidth="1.3" strokeDasharray="4 4" />
        <line x1="0" y1="-105" x2="0" y2="105" stroke="#0f766e" strokeWidth="1.5" strokeDasharray="5 4" />

        {/* Left / dividing Amoeba */}
        <g transform={`translate(${-offset}, 0)`}>
          <path
            d="M -38 -12 Q -48 -36 -20 -34 Q 2 -48 22 -26 Q 42 -12 28 16 Q 36 40 8 34 Q -18 46 -32 22 Q -48 6 -38 -12 Z"
            fill="#ccfbf1"
            stroke="#0f766e"
            strokeWidth="2.4"
          />
          <circle cx="-6" cy="-2" r="9.5" fill="#0f766e" />
          <circle cx="14" cy="14" r="5" fill="#ffffff" stroke="#0284c7" strokeWidth="1.3" />
        </g>

        {/* Second half */}
        {t > 0.22 && (
          <g transform={`translate(${offset}, 0)`} opacity={clamp01((t - 0.22) * 1.8)}>
            <path
              d="M -30 -16 Q -14 -40 16 -32 Q 44 -20 34 8 Q 42 36 12 36 Q -14 42 -26 20 Q -40 4 -30 -16 Z"
              fill="#ccfbf1"
              stroke="#0f766e"
              strokeWidth="2.4"
            />
            <circle cx="4" cy="0" r="9.5" fill="#0f766e" />
            <circle cx="-12" cy="14" r="5" fill="#ffffff" stroke="#0284c7" strokeWidth="1.3" />
          </g>
        )}
      </ZoomInset>

      <g transform="translate(396, 86)">
        <rect x="0" y="0" width="206" height="204" rx="14" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.5" />
        <text x="103" y="28" textAnchor="middle" className="fill-teal-800 text-[11.5px] font-bold">
          Binary Fission (Amoeba)
        </text>
        <text x="103" y="64" textAnchor="middle" className="fill-slate-700 text-[10px]">
          1. Nucleus elongates & divides.
        </text>
        <text x="103" y="88" textAnchor="middle" className="fill-slate-700 text-[10px]">
          2. Cytoplasm pinches into two cells.
        </text>
        <rect x="18" y="114" width="170" height="64" rx="10" fill="#f0fdfa" stroke="#99f6e4" />
        <text x="103" y="140" textAnchor="middle" className="fill-teal-900 text-[10.5px] font-bold">
          2 Equal Daughter Cells
        </text>
        <text x="103" y="160" textAnchor="middle" className="fill-slate-600 text-[9.5px]">
          No fixed body axis → Any plane!
        </text>
      </g>
    </LabCanvas>
  );
}

// =====================================================================
// CH07-SIM-07: Spirogyra Fragmentation (Activity 7.4)
// =====================================================================
function SpirogyraSegment({ x, y, cells = 3, label }) {
  const w = cells * 34;
  return (
    <g transform={`translate(${x}, ${y})`}>
      <rect x="0" y="-16" width={w} height="32" rx="6" fill="#dcfce7" stroke="#15803d" strokeWidth="2.2" />
      {Array.from({ length: cells }).map((_, i) => {
        const cx = i * 34;
        return (
          <g key={i}>
            {i > 0 && <line x1={cx} y1="-16" x2={cx} y2="16" stroke="#15803d" strokeWidth="1.8" />}
            {/* Spiral ribbon chloroplast */}
            <path
              d={`M ${cx + 4} -10 Q ${cx + 12} 10 ${cx + 20} -8 Q ${cx + 26} 10 ${cx + 30} -4`}
              fill="none"
              stroke="#16a34a"
              strokeWidth="3.2"
              strokeLinecap="round"
            />
            <circle cx={cx + 17} cy="0" r="3" fill="#14532d" opacity="0.55" />
          </g>
        );
      })}
      {label && (
        <text x={w / 2} y="34" textAnchor="middle" className="fill-slate-700 text-[10px] font-semibold">
          {label}
        </text>
      )}
    </g>
  );
}

export function Sim07SpirogyraFragmentation({ preset = 'fragment', values = {} }) {
  const t = clamp01((values.growth ?? 72) / 100);

  if (preset === 'damaged') {
    return (
      <LabCanvas showBench={false}>
        <HeaderPill text="Why Complex Animals Cannot Reproduce by Fragmentation" />
        <rect x="44" y="60" width="262" height="250" rx="16" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.6" />
        <text x="175" y="88" textAnchor="middle" className="fill-teal-800 text-[11.5px] font-bold">
          Simple Repeated Cells (Spirogyra)
        </text>
        <SpirogyraSegment x={76} y={150} cells={3} label="Repeating photosynthetic cells" />
        <text x="175" y="232" textAnchor="middle" className="fill-slate-600 text-[10px]">
          Each viable fragment repeats the same
        </text>
        <text x="175" y="248" textAnchor="middle" className="fill-slate-600 text-[10px]">
          simple cell pattern (damaged pieces fail).
        </text>

        <rect x="334" y="60" width="262" height="250" rx="16" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.6" />
        <text x="465" y="88" textAnchor="middle" className="fill-rose-800 text-[11.5px] font-bold">
          Specialised Organs (Complex Animals)
        </text>
        {/* Schematic organ blocks */}
        <g transform="translate(382, 134)">
          <rect x="0" y="0" width="52" height="32" rx="8" fill="#fee2e2" stroke="#dc2626" />
          <text x="26" y="20" textAnchor="middle" className="fill-rose-900 text-[9.5px] font-bold">Heart</text>
          <rect x="64" y="0" width="52" height="32" rx="8" fill="#e0f2fe" stroke="#0284c7" />
          <text x="90" y="20" textAnchor="middle" className="fill-sky-900 text-[9.5px] font-bold">Lungs</text>
          <rect x="128" y="0" width="52" height="32" rx="8" fill="#fef3c7" stroke="#d97706" />
          <text x="154" y="20" textAnchor="middle" className="fill-amber-900 text-[9.5px] font-bold">Brain</text>
        </g>
        <text x="465" y="218" textAnchor="middle" className="fill-slate-700 text-[10px] font-semibold">
          Cells are organised into tissues & organs
        </text>
        <text x="465" y="236" textAnchor="middle" className="fill-slate-600 text-[10px]">
          in specific places—cannot divide cell-by-cell.
        </text>
      </LabCanvas>
    );
  }

  const breakPhase = clamp01(t / 0.35);
  const growCells = Math.min(5, 2 + Math.floor(clamp01((t - 0.35) / 0.65) * 3));

  return (
    <LabCanvas showBench={false}>
      <HeaderPill text="Activity 7.4 Spirogyra: Mature Filament Fragments → New Individuals" />
      <rect x="34" y="54" width="572" height="270" rx="16" fill="#ecfeff" fillOpacity="0.45" stroke="#cbd5e1" strokeWidth="1.6" />

      {/* Top: Mature Filament before / during breaking */}
      <text x="320" y="84" textAnchor="middle" className="fill-teal-900 text-[11px] font-bold">
        1. Mature Pond Filament (Spiral Chloroplasts)
      </text>
      <SpirogyraSegment x={218} y={114} cells={6} />

      {/* Break arrows */}
      {breakPhase > 0.25 && (
        <g opacity={breakPhase}>
          <path d="M 240 144 L 180 184" stroke="#0f766e" strokeWidth="2.2" strokeDasharray="4 4" />
          <path d="M 320 144 L 320 184" stroke="#0f766e" strokeWidth="2.2" strokeDasharray="4 4" />
          <path d="M 400 144 L 460 184" stroke="#0f766e" strokeWidth="2.2" strokeDasharray="4 4" />
        </g>
      )}

      {/* Growing Fragments */}
      {t > 0.2 && (
        <g>
          <SpirogyraSegment
            x={82 - (growCells - 2) * 10}
            y={228}
            cells={growCells}
            label={`Fragment 1 (${growCells} cells)`}
          />
          <SpirogyraSegment
            x={286 - (growCells - 2) * 14}
            y={228}
            cells={growCells}
            label={`Fragment 2 (${growCells} cells)`}
          />
          <SpirogyraSegment
            x={476 - (growCells - 2) * 16}
            y={228}
            cells={Math.max(2, growCells - 1)}
            label="Fragment 3"
          />
        </g>
      )}

      <text x="320" y="306" textAnchor="middle" className="fill-slate-600 text-[10.5px] font-semibold">
        Viable fragments elongate by cell division (severely damaged pieces do not always survive).
      </text>
    </LabCanvas>
  );
}

// =====================================================================
// CH07-SIM-08: Planaria Regeneration (Fig. 7.3)
// =====================================================================
function PlanariaPart({ x, y, part, regen = 0, label }) {
  // part: 'head' | 'mid' | 'tail'
  const showHead = part === 'head' || regen > 0.45;
  const showMid = part === 'mid' || regen > 0.25;
  const showTail = part === 'tail' || regen > 0.45;
  const headAlpha = part === 'head' ? 1 : clamp01((regen - 0.35) / 0.65);
  const midAlpha = part === 'mid' ? 1 : clamp01((regen - 0.15) / 0.65);
  const tailAlpha = part === 'tail' ? 1 : clamp01((regen - 0.35) / 0.65);

  return (
    <g transform={`translate(${x}, ${y})`}>
      {/* Head with auricles & eyespots */}
      {showHead && (
        <g opacity={headAlpha}>
          <path
            d="M 0 -54 Q -18 -46 -20 -26 L 20 -26 Q 18 -46 0 -54 Z"
            fill={part === 'head' ? '#d97706' : '#fed7aa'}
            stroke="#92400e"
            strokeWidth="1.8"
          />
          <circle cx="-6" cy="-38" r="2.6" fill="#0f172a" />
          <circle cx="6" cy="-38" r="2.6" fill="#0f172a" />
        </g>
      )}
      {/* Mid body */}
      {showMid && (
        <g opacity={midAlpha}>
          <rect
            x="-17"
            y="-26"
            width="34"
            height="42"
            fill={part === 'mid' ? '#d97706' : '#fed7aa'}
            stroke="#92400e"
            strokeWidth="1.8"
          />
          <ellipse cx="0" cy="-4" rx="5" ry="12" fill="#fef3c7" opacity="0.65" />
        </g>
      )}
      {/* Tail */}
      {showTail && (
        <g opacity={tailAlpha}>
          <path
            d="M -17 16 L 17 16 Q 12 42 0 56 Q -12 42 -17 16 Z"
            fill={part === 'tail' ? '#d97706' : '#fed7aa'}
            stroke="#92400e"
            strokeWidth="1.8"
          />
        </g>
      )}
      {/* Blastema proliferation glow */}
      {regen > 0.08 && regen < 0.85 && (
        <circle
          cx="0"
          cy={part === 'head' ? -24 : part === 'tail' ? 16 : -4}
          r="9"
          fill="#2dd4bf"
          fillOpacity="0.45"
          className="ch01-glow-pulse"
        />
      )}
      {label && (
        <text x="0" y="76" textAnchor="middle" className="fill-slate-700 text-[10px] font-semibold">
          {label}
        </text>
      )}
    </g>
  );
}

export function Sim08PlanariaRegeneration({ preset = 'three_cut', values = {} }) {
  const t = clamp01((values.stage ?? 75) / 100);

  if (preset === 'limit') {
    return (
      <LabCanvas showBench={false}>
        <HeaderPill text="Regeneration Is NOT the Same as Routine Reproduction" />
        <rect x="44" y="60" width="260" height="252" rx="16" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.5" />
        <text x="174" y="88" textAnchor="middle" className="fill-teal-800 text-[11.5px] font-bold">
          Specialised Cells Needed
        </text>
        <PlanariaPart x={174} y={176} part="mid" regen={0.85} />
        <text x="174" y="274" textAnchor="middle" className="fill-slate-600 text-[10px]">
          Most organisms do NOT depend on
        </text>
        <text x="174" y="290" textAnchor="middle" className="fill-slate-600 text-[10px]">
          accidental injury to reproduce.
        </text>

        <rect x="336" y="60" width="260" height="252" rx="16" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.5" />
        <text x="466" y="88" textAnchor="middle" className="fill-amber-800 text-[11.5px] font-bold">
          Species & Fragment Limits
        </text>
        <text x="466" y="138" textAnchor="middle" className="fill-slate-700 text-[10.5px] font-semibold">
          • Only certain simple animals
        </text>
        <text x="466" y="158" textAnchor="middle" className="fill-slate-600 text-[10px]">
          (Planaria, Hydra) regenerate whole bodies.
        </text>
        <text x="466" y="198" textAnchor="middle" className="fill-slate-700 text-[10.5px] font-semibold">
          • Not every tiny piece survives.
        </text>
        <text x="466" y="238" textAnchor="middle" className="fill-slate-700 text-[10.5px] font-semibold">
          • Complex animals lack whole-body
        </text>
        <text x="466" y="256" textAnchor="middle" className="fill-slate-600 text-[10px]">
          regeneration (schematic diagram only).
        </text>
      </LabCanvas>
    );
  }

  return (
    <LabCanvas showBench={false}>
      <HeaderPill text="Fig. 7.3 Planaria Regeneration (Specialised Cell Differentiation)" />
      {/* Original Planaria Diagram */}
      <rect x="34" y="56" width="154" height="258" rx="14" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.5" />
      <text x="111" y="80" textAnchor="middle" className="fill-slate-700 text-[11px] font-bold">
        Original Diagram
      </text>
      <PlanariaPart x={111} y={182} part="head" regen={1} />
      {/* Virtual dashed cut lines */}
      <line x1="76" y1="156" x2="146" y2="156" stroke="#dc2626" strokeWidth="1.8" strokeDasharray="4 3" />
      <line x1="76" y1="198" x2="146" y2="198" stroke="#dc2626" strokeWidth="1.8" strokeDasharray="4 3" />
      <text x="111" y="294" textAnchor="middle" className="fill-rose-700 text-[9.5px] font-semibold">
        Schematic Segments
      </text>

      {/* Regenerating 3 Segments */}
      <rect x="206" y="56" width="400" height="258" rx="14" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.5" />
      <text x="406" y="80" textAnchor="middle" className="fill-teal-800 text-[11px] font-bold">
        {t < 0.25
          ? 'Three Separated Diagram Segments'
          : t < 0.75
            ? 'Specialised Cells Proliferate & Differentiate'
            : 'Complete Individuals Re-formed'}
      </text>
      <PlanariaPart x={276} y={182} part="head" regen={t} label="Head Segment" />
      <PlanariaPart x={406} y={182} part="mid" regen={t} label="Middle Segment" />
      <PlanariaPart x={536} y={182} part="tail" regen={t} label="Tail Segment" />
    </LabCanvas>
  );
}

// =====================================================================
// CH07-SIM-09: Hydra Budding (Fig. 7.4)
// =====================================================================
export function Sim09HydraBudding({ preset = 'bud', values = {} }) {
  const t = clamp01((values.stage ?? 72) / 100);

  if (preset === 'compare_yeast') {
    return (
      <LabCanvas showBench={false}>
        <HeaderPill text="Comparing Budding in Hydra vs Yeast" />
        <rect x="44" y="60" width="260" height="252" rx="16" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.5" />
        <text x="174" y="86" textAnchor="middle" className="fill-teal-800 text-[12px] font-bold">
          Hydra (Multicellular)
        </text>
        {/* Schematic Hydra */}
        <g transform="translate(174, 210)">
          <path d="M -12 40 L -10 -45 L 10 -45 L 12 40 Z" fill="#99f6e4" stroke="#0f766e" strokeWidth="2.2" />
          {/* Tentacles */}
          {[-24, -12, 0, 12, 24].map((tx, i) => (
            <path key={i} d={`M ${tx * 0.35} -45 Q ${tx} -74 ${tx * 1.3} -82`} fill="none" stroke="#0f766e" strokeWidth="2.4" strokeLinecap="round" />
          ))}
          {/* Bud */}
          <path d="M 10 8 Q 34 -2 38 -20 L 48 -14 Q 36 12 10 20 Z" fill="#5eead4" stroke="#0f766e" strokeWidth="1.8" />
        </g>
        <text x="174" y="286" textAnchor="middle" className="fill-slate-600 text-[10px] font-semibold">
          Repeated division of regenerative cells
        </text>

        <rect x="336" y="60" width="260" height="252" rx="16" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.5" />
        <text x="466" y="86" textAnchor="middle" className="fill-amber-800 text-[12px] font-bold">
          Yeast (Unicellular)
        </text>
        <ellipse cx="456" cy="184" rx="34" ry="26" fill="#fef08a" stroke="#ca8a04" strokeWidth="2.4" />
        <ellipse cx="496" cy="158" rx="15" ry="12" fill="#fef9c3" stroke="#ca8a04" strokeWidth="2" />
        <text x="466" y="286" textAnchor="middle" className="fill-slate-600 text-[10px] font-semibold">
          Single cell forms small bud outgrowth
        </text>
      </LabCanvas>
    );
  }

  const detached = t > 0.85;
  const budScale = lerp(0.15, 0.72, clamp01(t / 0.85));
  const budX = detached ? lerp(32, 92, (t - 0.85) / 0.15) : 14;
  const budY = detached ? lerp(4, 34, (t - 0.85) / 0.15) : 4;

  return (
    <LabCanvas showBench={false}>
      <HeaderPill text="Fig. 7.4 Hydra Budding: Regenerative Cell Division → New Individual" />
      {/* Pond water frame */}
      <rect x="38" y="54" width="380" height="266" rx="16" fill="#ecfeff" fillOpacity="0.6" stroke="#cbd5e1" strokeWidth="1.6" />
      <rect x="44" y="284" width="368" height="32" rx="8" fill="#cbd5e1" fillOpacity="0.45" />

      {/* Parent Hydra anchored to substrate */}
      <g transform="translate(186, 244)">
        <ellipse cx="0" cy="40" rx="20" ry="6" fill="#0f766e" opacity="0.35" />
        <path d="M -14 40 Q -12 -18 -13 -68 L 13 -68 Q 12 -18 14 40 Z" fill="#99f6e4" stroke="#0f766e" strokeWidth="2.4" />
        {/* Parent tentacles swaying gently */}
        {[-28, -14, 0, 14, 28].map((tx, i) => (
          <path
            key={i}
            d={`M ${tx * 0.4} -68 Q ${tx} -102 ${tx * 1.35} -116`}
            fill="none"
            stroke="#0f766e"
            strokeWidth="2.6"
            strokeLinecap="round"
            className="ch01-float-slow"
            style={{ '--ch01-dur': `${2.4 + i * 0.2}s` }}
          />
        ))}
        {/* Bud site highlight */}
        {t <= 0.25 && (
          <circle cx="14" cy="4" r="8" fill="#14b8a6" fillOpacity="0.5" className="ch01-glow-pulse" />
        )}

        {/* Developing / Detached Daughter Hydra Bud */}
        {t > 0.08 && (
          <g transform={`translate(${budX}, ${budY}) rotate(${detached ? 0 : 42}) scale(${budScale})`}>
            <path d="M -11 0 L -10 -62 L 10 -62 L 11 0 Z" fill="#5eead4" stroke="#0f766e" strokeWidth="2.4" />
            {t > 0.42 &&
              [-22, -8, 8, 22].map((bx, i) => (
                <path
                  key={i}
                  d={`M ${bx * 0.35} -62 Q ${bx} -88 ${bx * 1.2} -96`}
                  fill="none"
                  stroke="#0f766e"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                />
              ))}
          </g>
        )}
      </g>

      {/* Stage Notes Panel */}
      <g transform="translate(436, 68)">
        <rect x="0" y="0" width="174" height="236" rx="14" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.5" />
        <text x="87" y="28" textAnchor="middle" className="fill-teal-800 text-[11.5px] font-bold">
          Budding Stages
        </text>
        {[
          ['1. Bud Site', t >= 0.05],
          ['2. Cell Division Outgrowth', t >= 0.25],
          ['3. Tentacles Form', t >= 0.45],
          ['4. Detaches When Mature', t >= 0.85],
        ].map(([lbl, active], i) => (
          <g key={lbl} transform={`translate(14, ${54 + i * 40})`}>
            <rect
              x="0"
              y="0"
              width="146"
              height="28"
              rx="8"
              fill={active ? '#f0fdfa' : '#f8fafc'}
              stroke={active ? '#0f766e' : '#e2e8f0'}
            />
            <text x="73" y="18" textAnchor="middle" className={active ? 'fill-teal-900 text-[10px] font-bold' : 'fill-slate-400 text-[10px]'}>
              {lbl}
            </text>
          </g>
        ))}
      </g>
    </LabCanvas>
  );
}
