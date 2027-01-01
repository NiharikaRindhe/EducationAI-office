import { useState } from 'react';
import { LabCanvas, Thermometer } from '../../Chapter01/sims/LabPrimitives';
import { clamp01, lerpColor, seededPoint } from '../../Chapter01/sims/labMath';

// Pure deterministic pseudo-random helper in [0, 1) (never uses Math.random)
function detRand(seed, index) {
  let x = (Math.imul(seed + 1, 374761393) + Math.imul(index + 1, 668265263)) >>> 0;
  x = Math.imul(x ^ (x >>> 13), 1274126177) >>> 0;
  return ((x ^ (x >>> 16)) >>> 0) / 4294967296;
}

function HeaderBanner({ title, sub }) {
  return (
    <g transform="translate(320, 22)">
      <rect x={-268} y={-14} width={536} height={28} rx={14} fill="#f1f5f9" stroke="#cbd5e1" strokeWidth={1.2} />
      <text x={0} y={4} textAnchor="middle" className="fill-slate-900 text-[10.8px] font-bold">
        {title}
        {sub ? ` — ${sub}` : ''}
      </text>
    </g>
  );
}

// Detailed schematic pea plant illustration
function PeaPlantSvg({ x, y, scale = 1, tall = true, flower = 'violet', label, subLabel }) {
  const stemH = tall ? 112 : 56;
  const flowerFill = flower === 'violet' ? '#7c3aed' : '#ffffff';
  const flowerStroke = flower === 'violet' ? '#5b21b6' : '#64748b';
  const wingFill = flower === 'violet' ? '#a78bfa' : '#f1f5f9';
  const leafPairs = tall ? [0.28, 0.56, 0.82] : [0.38, 0.78];

  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      {/* Soil mound & roots */}
      <ellipse cx={0} cy={4} rx={28} ry={6} fill="#d6d3d1" stroke="#a8a29e" strokeWidth={1} />
      <path d="M 0 4 Q -6 14 -14 20 M 0 4 Q 0 16 2 22 M 0 4 Q 8 13 15 19" fill="none" stroke="#78716c" strokeWidth={1.4} />
      {/* Stem */}
      <path
        d={`M 0 4 Q -3 ${-stemH * 0.5} 0 ${-stemH}`}
        fill="none"
        stroke="#15803d"
        strokeWidth={4.5}
        strokeLinecap="round"
      />
      {/* Leaves & tendrils */}
      {leafPairs.map((frac, idx) => {
        const ly = -stemH * frac;
        const dir = idx % 2 === 0 ? 1 : -1;
        return (
          <g key={frac} transform={`translate(0, ${ly})`}>
            <path
              d={`M 0 0 Q ${16 * dir} -10 ${24 * dir} -2 Q ${14 * dir} 8 0 2 Z`}
              fill="#4ade80"
              stroke="#15803d"
              strokeWidth={1.2}
            />
            <path
              d={`M 0 0 Q ${-12 * dir} -8 ${-18 * dir} 0 Q ${-10 * dir} 6 0 2 Z`}
              fill="#22c55e"
              stroke="#15803d"
              strokeWidth={1.1}
            />
            {idx === leafPairs.length - 1 && (
              <path
                d={`M ${12 * dir} -4 Q ${22 * dir} -16 ${16 * dir} -22 Q ${12 * dir} -16 ${18 * dir} -12`}
                fill="none"
                stroke="#16a34a"
                strokeWidth={1.2}
              />
            )}
          </g>
        );
      })}
      {/* Pea blossom at apex */}
      <g transform={`translate(0, ${-stemH - 6})`}>
        <path d="M -8 6 Q 0 12 8 6" fill="#16a34a" />
        <ellipse cx={0} cy={-4} rx={12} ry={9} fill={flowerFill} stroke={flowerStroke} strokeWidth={1.4} />
        <ellipse cx={-6} cy={2} rx={6} ry={5} fill={wingFill} stroke={flowerStroke} strokeWidth={1.1} />
        <ellipse cx={6} cy={2} rx={6} ry={5} fill={wingFill} stroke={flowerStroke} strokeWidth={1.1} />
        <circle cx={0} cy={0} r={3} fill="#fde047" />
      </g>
      {label && (
        <text x={0} y={36} textAnchor="middle" className="fill-slate-800 text-[10px] font-bold">
          {label}
        </text>
      )}
      {subLabel && (
        <text x={0} y={49} textAnchor="middle" className="fill-teal-700 font-mono text-[9.5px] font-bold">
          {subLabel}
        </text>
      )}
    </g>
  );
}

// Reusable chromosome rod with centromere & banding
function ChromosomeRod({
  x = 0,
  y = 0,
  height = 38,
  width = 9,
  color = '#0f766e',
  banded = false,
  allele = '',
  rotate = 0,
  labelColor = '#ffffff',
}) {
  const half = height / 2;
  const r = width / 2;
  return (
    <g transform={`translate(${x}, ${y}) rotate(${rotate})`}>
      {/* Upper chromatid arm */}
      <rect
        x={-r}
        y={-half}
        width={width}
        height={half - 2}
        rx={r}
        fill={color}
        stroke="#0f172a"
        strokeOpacity={0.35}
        strokeWidth={1}
      />
      {/* Lower chromatid arm */}
      <rect
        x={-r}
        y={2}
        width={width}
        height={half - 2}
        rx={r}
        fill={color}
        stroke="#0f172a"
        strokeOpacity={0.35}
        strokeWidth={1}
      />
      {/* Centromere pinch */}
      <circle cx={0} cy={0} r={r * 0.8} fill="#ffffff" stroke={color} strokeWidth={1.4} />
      {/* Patterned bands for accessibility beyond colour */}
      {banded && (
        <g opacity={0.45}>
          <rect x={-r + 1} y={-half + 5} width={width - 2} height={3} fill="#ffffff" />
          <rect x={-r + 1} y={half - 9} width={width - 2} height={3} fill="#ffffff" />
        </g>
      )}
      {allele && (
        <g transform="translate(0, -10)">
          <circle cx={0} cy={0} r={7.5} fill={color} stroke="#ffffff" strokeWidth={1.3} />
          <text x={0} y={3} textAnchor="middle" fill={labelColor} className="font-mono text-[9px] font-bold">
            {allele}
          </text>
        </g>
      )}
    </g>
  );
}

// =====================================================================
// CH08-SIM-13: DNA, Genes, Proteins and Plant Height
// =====================================================================
export function Sim13DnaEnzymeHeight({ preset = 'zoom', values = {} }) {
  const z = clamp01((values.zoomLevel ?? 70) / 100);
  const [selectedLayer, setSelectedLayer] = useState(null);

  if (preset === 'zoom') {
    const autoLayer = z < 0.25 ? 0 : z < 0.55 ? 1 : z < 0.8 ? 2 : 3;
    const activeLayer = selectedLayer ?? autoLayer;
    const layers = [
      { id: 0, title: '1. Plant Cell', desc: 'Cytoplasm + membrane-bound nucleus' },
      { id: 1, title: '2. Nucleus & Chromosomes', desc: 'Paired chromosomes hold genetic DNA' },
      { id: 2, title: '3. DNA Double Helix', desc: 'Coiled strands unwind from chromosome' },
      { id: 3, title: '4. Highlighted Gene', desc: 'Specific DNA section guiding enzyme synthesis' },
    ];

    return (
      <LabCanvas showBench={false}>
        <HeaderBanner title="Hierarchical Zoom: Plant Cell → Nucleus → Chromosome → DNA → Gene" />

        {/* Left Interactive Layer Selector + Structure Cards */}
        <rect x={28} y={46} width={186} height={268} rx={14} fill="#ffffff" stroke="#cbd5e1" strokeWidth={1.5} />
        <text x={121} y={66} textAnchor="middle" className="fill-teal-800 text-[10.5px] font-bold">
          Click or Slide Zoom ({Math.round(z * 100)}%)
        </text>
        {layers.map((lyr, idx) => {
          const isOn = activeLayer === idx;
          return (
            <g
              key={lyr.id}
              transform={`translate(40, ${80 + idx * 54})`}
              onClick={() => setSelectedLayer(selectedLayer === idx ? null : idx)}
              style={{ cursor: 'pointer' }}
            >
              <rect
                x={0}
                y={0}
                width={162}
                height={44}
                rx={9}
                fill={isOn ? '#f0fdfa' : '#f8fafc'}
                stroke={isOn ? '#0f766e' : '#cbd5e1'}
                strokeWidth={isOn ? 2 : 1.2}
              />
              <text x={10} y={18} className={isOn ? 'fill-teal-900 text-[9.5px] font-bold' : 'fill-slate-700 text-[9.5px] font-bold'}>
                {lyr.title}
              </text>
              <text x={10} y={33} className="fill-slate-500 text-[8px]">
                {lyr.desc}
              </text>
            </g>
          );
        })}

        {/* Main Biological Zoom Stage */}
        <rect x={228} y={46} width={384} height={268} rx={14} fill="#ffffff" stroke="#cbd5e1" strokeWidth={1.5} />

        {/* 1. Plant Cell */}
        <g transform="translate(292, 134)">
          <rect
            x={-48}
            y={-56}
            width={96}
            height={112}
            rx={16}
            fill="#dcfce7"
            stroke={activeLayer === 0 ? '#0f766e' : '#16a34a'}
            strokeWidth={activeLayer === 0 ? 3 : 2}
          />
          <rect x={-38} y={-46} width={76} height={92} rx={11} fill="#f0fdf4" stroke="#86efac" strokeWidth={1.2} />
          {/* Vacuole */}
          <ellipse cx={-12} cy={16} rx={18} ry={22} fill="#e0f2fe" stroke="#7dd3fc" strokeWidth={1.2} />
          {/* Nucleus */}
          <circle
            cx={12}
            cy={-12}
            r={22}
            fill="#fef3c7"
            stroke={activeLayer === 1 ? '#0f766e' : '#d97706'}
            strokeWidth={activeLayer === 1 ? 2.8 : 1.6}
          />
          <ChromosomeRod x={7} y={-12} height={18} width={4.5} color="#0f766e" />
          <ChromosomeRod x={17} y={-12} height={18} width={4.5} color="#0284c7" />
          <text x={0} y={74} textAnchor="middle" className="fill-slate-700 text-[9.5px] font-bold">
            Plant Cell &amp; Nucleus
          </text>
        </g>

        {/* Zoom rays from Nucleus to Chromosome */}
        <line x1={314} y1={108} x2={378} y2={78} stroke="#0f766e" strokeWidth={1.3} strokeDasharray="4 3" opacity={0.65} />
        <line x1={314} y1={146} x2={378} y2={176} stroke="#0f766e" strokeWidth={1.3} strokeDasharray="4 3" opacity={0.65} />

        {/* 2. Enlarged Chromosome Pair */}
        <g transform="translate(412, 128)">
          <rect
            x={-34}
            y={-52}
            width={68}
            height={104}
            rx={12}
            fill={activeLayer === 1 ? '#f0fdfa' : '#f8fafc'}
            stroke={activeLayer === 1 ? '#0f766e' : '#cbd5e1'}
            strokeWidth={activeLayer === 1 ? 2.2 : 1.2}
          />
          <ChromosomeRod x={-11} y={-2} height={68} width={11} color="#0f766e" banded />
          <ChromosomeRod x={11} y={-2} height={68} width={11} color="#0284c7" />
          <text x={0} y={70} textAnchor="middle" className="fill-slate-700 text-[9.5px] font-bold">
            Chromosome Pair
          </text>
        </g>

        {/* Zoom rays to DNA + Gene */}
        <line x1={430} y1={110} x2={474} y2={76} stroke="#0284c7" strokeWidth={1.3} strokeDasharray="4 3" opacity={0.7} />
        <line x1={430} y1={146} x2={474} y2={208} stroke="#0284c7" strokeWidth={1.3} strokeDasharray="4 3" opacity={0.7} />

        {/* 3 & 4. Unwound DNA Double Helix + Highlighted Gene Region */}
        <g transform="translate(534, 146)">
          <rect
            x={-60}
            y={-76}
            width={120}
            height={152}
            rx={14}
            fill={activeLayer >= 2 ? '#f0fdfa' : '#f8fafc'}
            stroke={activeLayer >= 2 ? '#0f766e' : '#cbd5e1'}
            strokeWidth={activeLayer >= 2 ? 2.2 : 1.2}
          />
          {/* Highlighted Gene Bracket */}
          <rect
            x={-44}
            y={-28}
            width={88}
            height={56}
            rx={8}
            fill={activeLayer === 3 ? '#ccfbf1' : '#e0f2fe'}
            stroke={activeLayer === 3 ? '#0f766e' : '#0284c7'}
            strokeWidth={activeLayer === 3 ? 2.2 : 1.2}
          />
          {/* DNA helix rungs */}
          {[-54, -40, -26, -12, 2, 16, 30, 44, 58].map((ry, i) => {
            const inGene = ry >= -26 && ry <= 24;
            const xOff = Math.sin(ry * 0.08) * 14;
            return (
              <line
                key={ry}
                x1={-Math.abs(xOff) - 5}
                y1={ry}
                x2={Math.abs(xOff) + 5}
                y2={ry}
                stroke={inGene ? '#0f766e' : '#94a3b8'}
                strokeWidth={inGene ? 2.6 : 1.6}
                opacity={i % 2 === 0 ? 0.95 : 0.7}
              />
            );
          })}
          {/* Two helical backbones */}
          <path
            d="M -14 -64 C 18 -46, -18 -24, 14 -6 C -18 12, 18 34, -14 58"
            fill="none"
            stroke="#0284c7"
            strokeWidth={3}
            strokeLinecap="round"
          />
          <path
            d="M 14 -64 C -18 -46, 18 -24, -14 -6 C 18 12, -18 34, 14 58"
            fill="none"
            stroke="#0f766e"
            strokeWidth={3}
            strokeLinecap="round"
          />
          <text x={0} y={-58} textAnchor="middle" className="fill-sky-900 text-[8.5px] font-bold">
            DNA Helix
          </text>
          <text x={0} y={39} textAnchor="middle" className="fill-teal-900 text-[8.5px] font-bold">
            Gene Region
          </text>
          <text x={0} y={92} textAnchor="middle" className="fill-slate-700 text-[9.5px] font-bold">
            DNA &amp; Gene Section
          </text>
        </g>

        {/* Guardrail footer */}
        <rect x={28} y={322} width={584} height={26} rx={9} fill="#f8fafc" stroke="#cbd5e1" />
        <text x={320} y={339} textAnchor="middle" className="fill-slate-600 text-[9px] font-semibold">
          Genes are DNA sections on chromosomes; many guide protein/enzyme synthesis (not every DNA region encodes a protein).
        </text>
      </LabCanvas>
    );
  }

  // Normal vs Altered Enzyme -> Growth Hormone -> Plant Height Pathway
  const isNormal = preset === 'normal';
  const accent = isNormal ? '#0f766e' : '#ea580c';
  const bgSoft = isNormal ? '#f0fdfa' : '#fff7ed';
  const hormoneFill = isNormal ? 0.85 : 0.28;

  return (
    <LabCanvas showBench={false}>
      <HeaderBanner
        title={
          isNormal
            ? 'Normal Gene → Efficient Enzyme → Abundant Growth Hormone → Tall Pea Plant'
            : 'Altered Gene → Less Efficient Enzyme → Less Hormone → Shorter Pea Plant'
        }
      />

      {/* Step 1: Gene Segment */}
      <rect x={28} y={50} width={126} height={238} rx={12} fill="#ffffff" stroke="#cbd5e1" strokeWidth={1.5} />
      <text x={91} y={72} textAnchor="middle" className="fill-slate-800 text-[10px] font-bold">
        1. Gene Info
      </text>
      <g transform="translate(91, 148)">
        <rect x={-44} y={-52} width={88} height={104} rx={10} fill={bgSoft} stroke={accent} strokeWidth={1.5} />
        {[-34, -18, -2, 14, 30].map((ry, i) => (
          <line
            key={ry}
            x1={-16}
            y1={ry}
            x2={16}
            y2={ry}
            stroke={!isNormal && i === 2 ? '#dc2626' : accent}
            strokeWidth={!isNormal && i === 2 ? 3.5 : 2}
          />
        ))}
        <path d="M -18 -40 C 14 -24, -14 -4, 18 12 C -14 28, 14 40, -16 44" fill="none" stroke="#0284c7" strokeWidth={2.6} />
        <path d="M 18 -40 C -14 -24, 14 -4, -18 12 C 14 28, -14 40, 16 44" fill="none" stroke={accent} strokeWidth={2.6} />
      </g>
      <text x={91} y={224} textAnchor="middle" fill={accent} className="text-[9.5px] font-bold">
        {isNormal ? 'Functional Gene' : 'Altered Gene'}
      </text>
      <text x={91} y={240} textAnchor="middle" className="fill-slate-500 text-[8.2px]">
        {isNormal ? 'Intact enzyme code' : 'Changed sequence'}
      </text>

      {/* Connector 1 -> 2 */}
      <path d="M 156 168 L 176 168" stroke={accent} strokeWidth={2.6} className="ch01-flow-dash" />
      <polygon points="174,162 184,168 174,174" fill={accent} />

      {/* Step 2: Enzyme Protein & Active Site */}
      <rect x={186} y={50} width={144} height={238} rx={12} fill="#ffffff" stroke="#cbd5e1" strokeWidth={1.5} />
      <text x={258} y={72} textAnchor="middle" className="fill-slate-800 text-[10px] font-bold">
        2. Enzyme Activity
      </text>
      <g transform="translate(258, 144)">
        {isNormal ? (
          <g>
            {/* Pac-man / lock-and-key efficient enzyme */}
            <path
              d="M -34 -22 C -34 -42, 34 -42, 34 -18 L 8 -18 L 8 18 L 34 18 C 34 42, -34 42, -34 22 Z"
              fill="#99f6e4"
              stroke="#0f766e"
              strokeWidth={2.2}
            />
            {/* Matching precursor substrate entering active site */}
            <rect x={12} y={-13} width={26} height={26} rx={5} fill="#fde047" stroke="#ca8a04" strokeWidth={1.6} className="ch01-particle-osc" />
          </g>
        ) : (
          <g>
            {/* Distorted enzyme cleft */}
            <path
              d="M -34 -22 C -34 -40, 32 -38, 30 -12 L 16 -4 L 22 10 L 30 18 C 28 40, -34 40, -34 22 Z"
              fill="#fed7aa"
              stroke="#ea580c"
              strokeWidth={2.2}
            />
            {/* Precursor bounces/misaligned */}
            <rect x={22} y={-28} width={22} height={22} rx={5} fill="#fde047" stroke="#ca8a04" strokeWidth={1.5} transform="rotate(18, 33, -17)" />
          </g>
        )}
      </g>
      <text x={258} y={224} textAnchor="middle" fill={accent} className="text-[9.5px] font-bold">
        {isNormal ? 'Efficient Enzyme' : 'Less Efficient Enzyme'}
      </text>
      <text x={258} y={240} textAnchor="middle" className="fill-slate-500 text-[8.2px]">
        {isNormal ? 'Fast hormone synthesis' : 'Slower reaction'}
      </text>

      {/* Connector 2 -> 3 */}
      <path d="M 332 168 L 352 168" stroke={accent} strokeWidth={2.6} className="ch01-flow-dash" />
      <polygon points="350,162 360,168 350,174" fill={accent} />

      {/* Step 3: Qualitative Hormone Output */}
      <rect x={362} y={50} width={116} height={238} rx={12} fill="#ffffff" stroke="#cbd5e1" strokeWidth={1.5} />
      <text x={420} y={72} textAnchor="middle" className="fill-slate-800 text-[10px] font-bold">
        3. Hormone Level
      </text>
      <rect x={398} y={92} width={44} height={112} rx={10} fill="#f1f5f9" stroke="#94a3b8" strokeWidth={1.6} />
      <rect
        x={402}
        y={92 + 108 * (1 - hormoneFill)}
        width={36}
        height={108 * hormoneFill}
        rx={7}
        fill={isNormal ? '#14b8a6' : '#fb923c'}
      />
      {(isNormal ? [0, 1, 2, 3, 4] : [0, 1]).map((idx) => (
        <circle
          key={idx}
          cx={412 + (idx % 2) * 16}
          cy={186 - idx * 18}
          r={4}
          fill="#ffffff"
          opacity={0.85}
          className="ch01-float-slow"
        />
      ))}
      <text x={420} y={224} textAnchor="middle" fill={accent} className="text-[9.5px] font-bold">
        {isNormal ? 'High Hormone' : 'Low Hormone'}
      </text>
      <text x={420} y={240} textAnchor="middle" className="fill-slate-500 text-[8.2px]">
        Qualitative output
      </text>

      {/* Connector 3 -> 4 */}
      <path d="M 480 168 L 496 168" stroke={accent} strokeWidth={2.6} className="ch01-flow-dash" />
      <polygon points="494,162 504,168 494,174" fill={accent} />

      {/* Step 4: Resulting Pea Plant */}
      <rect x={506} y={50} width={106} height={238} rx={12} fill="#ffffff" stroke={accent} strokeWidth={1.8} />
      <text x={559} y={72} textAnchor="middle" className="fill-slate-800 text-[10px] font-bold">
        4. Trait Result
      </text>
      <PeaPlantSvg
        x={559}
        y={236}
        scale={0.96}
        tall={isNormal}
        flower="violet"
        label={isNormal ? 'Tall Plant' : 'Short Plant'}
      />

      {/* Guardrail footer */}
      <rect x={28} y={304} width={584} height={36} rx={9} fill="#f8fafc" stroke="#cbd5e1" />
      <text x={320} y={320} textAnchor="middle" className="fill-slate-700 text-[8.8px] font-bold">
        Qualitative NCERT Model: Genes control traits indirectly via enzyme efficiency &amp; hormone levels.
      </text>
      <text x={320} y={333} textAnchor="middle" className="fill-slate-500 text-[8px]">
        No fixed quantitative hormone units are assumed; altered gene variants can reduce enzyme efficiency.
      </text>
    </LabCanvas>
  );
}

// =====================================================================
// CH08-SIM-14: Chromosome Pair Inheritance and Gamete Formation
// =====================================================================
export function Sim14ChromosomePairInheritance({ preset = 'meiosis', values = {} }) {
  const s = clamp01((values.stage ?? 60) / 100);

  if (preset === 'compare') {
    return (
      <LabCanvas showBench={false}>
        <HeaderBanner title="Why Gametes Must Halve Chromosome Count (Preventing Doubling)" />

        {/* Left: With Meiosis Halving (Normal) */}
        <rect x={28} y={50} width={284} height={252} rx={14} fill="#f0fdfa" stroke="#0f766e" strokeWidth={1.8} />
        <text x={170} y={74} textAnchor="middle" className="fill-teal-900 text-[11px] font-bold">
          With Halving (Normal Sexual Cycle)
        </text>
        <g transform="translate(96, 124)">
          <circle cx={0} cy={0} r={28} fill="#ffffff" stroke="#0f766e" strokeWidth={1.8} />
          <ChromosomeRod x={-12} y={0} height={24} width={5} color="#e11d48" banded />
          <ChromosomeRod x={-4} y={0} height={24} width={5} color="#e11d48" banded />
          <ChromosomeRod x={4} y={0} height={16} width={5} color="#d97706" banded />
          <ChromosomeRod x={12} y={0} height={16} width={5} color="#d97706" banded />
          <text x={0} y={42} textAnchor="middle" className="fill-slate-700 text-[8.8px] font-bold">Parent 1 (4)</text>
        </g>
        <g transform="translate(244, 124)">
          <circle cx={0} cy={0} r={28} fill="#ffffff" stroke="#0284c7" strokeWidth={1.8} />
          <ChromosomeRod x={-12} y={0} height={24} width={5} color="#0284c7" />
          <ChromosomeRod x={-4} y={0} height={24} width={5} color="#0284c7" />
          <ChromosomeRod x={4} y={0} height={16} width={5} color="#4f46e5" />
          <ChromosomeRod x={12} y={0} height={16} width={5} color="#4f46e5" />
          <text x={0} y={42} textAnchor="middle" className="fill-slate-700 text-[8.8px] font-bold">Parent 2 (4)</text>
        </g>
        {/* Gametes (2 each) */}
        <text x={170} y={184} textAnchor="middle" className="fill-teal-800 text-[9px] font-bold">
          Gametes Receive 1 per Pair (2 + 2)
        </text>
        <g transform="translate(170, 232)">
          <circle cx={0} cy={0} r={32} fill="#ffffff" stroke="#059669" strokeWidth={2.4} />
          <ChromosomeRod x={-12} y={0} height={24} width={5.5} color="#e11d48" banded />
          <ChromosomeRod x={-4} y={0} height={24} width={5.5} color="#0284c7" />
          <ChromosomeRod x={4} y={0} height={16} width={5.5} color="#d97706" banded />
          <ChromosomeRod x={12} y={0} height={16} width={5.5} color="#4f46e5" />
          <text x={0} y={48} textAnchor="middle" className="fill-emerald-900 text-[9.5px] font-bold">
            Zygote = 4 (Constant!)
          </text>
        </g>

        {/* Right: Without Halving (Doubles!) */}
        <rect x={328} y={50} width={284} height={252} rx={14} fill="#fef2f2" stroke="#dc2626" strokeWidth={1.8} />
        <text x={470} y={74} textAnchor="middle" className="fill-rose-900 text-[11px] font-bold">
          Without Halving (Hypothetical Error)
        </text>
        <g transform="translate(396, 124)">
          <circle cx={0} cy={0} r={28} fill="#ffffff" stroke="#dc2626" strokeWidth={1.8} />
          <ChromosomeRod x={-12} y={0} height={24} width={5} color="#e11d48" banded />
          <ChromosomeRod x={-4} y={0} height={24} width={5} color="#e11d48" banded />
          <ChromosomeRod x={4} y={0} height={16} width={5} color="#d97706" banded />
          <ChromosomeRod x={12} y={0} height={16} width={5} color="#d97706" banded />
          <text x={0} y={42} textAnchor="middle" className="fill-rose-800 text-[8.8px] font-bold">Unreduced (4)</text>
        </g>
        <g transform="translate(544, 124)">
          <circle cx={0} cy={0} r={28} fill="#ffffff" stroke="#dc2626" strokeWidth={1.8} />
          <ChromosomeRod x={-12} y={0} height={24} width={5} color="#0284c7" />
          <ChromosomeRod x={-4} y={0} height={24} width={5} color="#0284c7" />
          <ChromosomeRod x={4} y={0} height={16} width={5} color="#4f46e5" />
          <ChromosomeRod x={12} y={0} height={16} width={5} color="#4f46e5" />
          <text x={0} y={42} textAnchor="middle" className="fill-rose-800 text-[8.8px] font-bold">Unreduced (4)</text>
        </g>
        <text x={470} y={184} textAnchor="middle" className="fill-rose-800 text-[9px] font-bold">
          No Halving → 4 + 4 Fuses to 8 → 16 → 32!
        </text>
        <g transform="translate(470, 232)">
          <circle cx={0} cy={0} r={34} fill="#ffffff" stroke="#dc2626" strokeWidth={2.4} strokeDasharray="5 3" />
          {[-21, -15, -9, -3, 3, 9, 15, 21].map((cx, i) => (
            <ChromosomeRod
              key={cx}
              x={cx}
              y={0}
              height={i % 2 === 0 ? 22 : 15}
              width={4.2}
              color={i < 4 ? '#e11d48' : '#0284c7'}
              banded={i < 4}
            />
          ))}
          <text x={0} y={48} textAnchor="middle" className="fill-rose-900 text-[9.5px] font-bold">
            8 Chromosomes (Doubled!)
          </text>
        </g>

        <rect x={28} y={314} width={584} height={28} rx={9} fill="#f8fafc" stroke="#cbd5e1" />
        <text x={320} y={332} textAnchor="middle" className="fill-slate-700 text-[9px] font-semibold">
          Offspring receive 1 chromosome of each pair from each parent, keeping total chromosome count constant across generations.
        </text>
      </LabCanvas>
    );
  }

  const gametesVisible = s >= 0.28;
  const zygoteVisible = s >= 0.66;
  const activeStep = s < 0.28 ? 0 : s < 0.66 ? 1 : 2;

  return (
    <LabCanvas showBench={false}>
      <HeaderBanner title="Diploid Parents (4) → Haploid Gametes (2) → Zygote Restored (4)" />

      {/* Stage progress indicator */}
      {['1. Parent Diploid Cells (4)', '2. Halved Gametes (2)', '3. Restored Zygote (4)'].map((lbl, idx) => {
        const on = activeStep === idx;
        return (
          <g key={lbl} transform={`translate(${44 + idx * 188}, 48)`}>
            <rect x={0} y={0} width={174} height={24} rx={12} fill={on ? '#0f766e' : '#f1f5f9'} stroke={on ? '#0f766e' : '#cbd5e1'} />
            <text x={87} y={16} textAnchor="middle" fill={on ? '#ffffff' : '#475569'} className="text-[9.2px] font-bold">
              {lbl}
            </text>
          </g>
        );
      })}

      {/* Main Cell Stage */}
      <rect x={28} y={82} width={584} height={224} rx={14} fill="#ffffff" stroke="#cbd5e1" strokeWidth={1.5} />

      {/* Maternal Parent Cell (4 chromosomes = 2 pairs) */}
      <g transform="translate(116, 144)">
        <circle cx={0} cy={0} r={42} fill="#fff1f2" stroke="#e11d48" strokeWidth={2.2} />
        <text x={0} y={-48} textAnchor="middle" className="fill-rose-800 text-[9.8px] font-bold">
          Maternal Parent (4)
        </text>
        {/* Pair 1 long (rose, banded) */}
        <ChromosomeRod x={-16} y={-2} height={32} width={7} color="#e11d48" banded />
        <ChromosomeRod x={-6} y={-2} height={32} width={7} color="#fb7185" banded />
        {/* Pair 2 short (amber, banded) */}
        <ChromosomeRod x={6} y={2} height={20} width={7} color="#d97706" banded />
        <ChromosomeRod x={16} y={2} height={20} width={7} color="#f59e0b" banded />
        <text x={0} y={54} textAnchor="middle" className="fill-slate-600 text-[8.5px] font-semibold">
          2 Homologous Pairs
        </text>
      </g>

      {/* Paternal Parent Cell (4 chromosomes = 2 pairs) */}
      <g transform="translate(116, 250)">
        <circle cx={0} cy={0} r={42} fill="#eff6ff" stroke="#0284c7" strokeWidth={2.2} />
        <text x={0} y={-48} textAnchor="middle" className="fill-sky-800 text-[9.8px] font-bold">
          Paternal Parent (4)
        </text>
        {/* Pair 1 long (sky blue, solid) */}
        <ChromosomeRod x={-16} y={-2} height={32} width={7} color="#0284c7" />
        <ChromosomeRod x={-6} y={-2} height={32} width={7} color="#38bdf8" />
        {/* Pair 2 short (indigo, solid) */}
        <ChromosomeRod x={6} y={2} height={20} width={7} color="#4f46e5" />
        <ChromosomeRod x={16} y={2} height={20} width={7} color="#818cf8" />
      </g>

      {/* Meiosis Halving Arrows */}
      <g opacity={gametesVisible ? 1 : 0.3}>
        <path d="M 164 144 L 246 144" stroke="#e11d48" strokeWidth={2.4} className={gametesVisible ? 'ch01-flow-dash' : undefined} />
        <polygon points="244,139 254,144 244,149" fill="#e11d48" />
        <path d="M 164 250 L 246 250" stroke="#0284c7" strokeWidth={2.4} className={gametesVisible ? 'ch01-flow-dash' : undefined} />
        <polygon points="244,245 254,250 244,255" fill="#0284c7" />
        <text x={208} y={198} textAnchor="middle" className="fill-teal-800 text-[9px] font-bold">
          Halved (÷2)
        </text>
      </g>

      {/* Maternal Gamete (Ovum, 2 chromosomes: 1 per pair) */}
      <g transform="translate(306, 144)" opacity={gametesVisible ? 1 : 0.28}>
        <circle cx={0} cy={0} r={34} fill="#ffe4e6" stroke="#e11d48" strokeWidth={2.2} />
        <ChromosomeRod x={-8} y={0} height={30} width={7.5} color="#e11d48" banded />
        <ChromosomeRod x={8} y={2} height={20} width={7.5} color="#d97706" banded />
        <text x={0} y={-41} textAnchor="middle" className="fill-rose-900 text-[9.5px] font-bold">
          Egg Gamete (2)
        </text>
        <text x={0} y={47} textAnchor="middle" className="fill-slate-600 text-[8px]">
          1 long + 1 short
        </text>
      </g>

      {/* Paternal Gamete (Sperm, 2 chromosomes: 1 per pair) */}
      <g transform="translate(306, 250)" opacity={gametesVisible ? 1 : 0.28}>
        <ellipse cx={-6} cy={0} rx={26} ry={22} fill="#dbeafe" stroke="#0284c7" strokeWidth={2.2} />
        <path d="M 20 0 Q 34 -10 46 0" fill="none" stroke="#0284c7" strokeWidth={2.4} strokeLinecap="round" />
        <ChromosomeRod x={-14} y={0} height={28} width={7} color="#0284c7" />
        <ChromosomeRod x={2} y={2} height={18} width={7} color="#4f46e5" />
        <text x={0} y={-30} textAnchor="middle" className="fill-sky-900 text-[9.5px] font-bold">
          Sperm Gamete (2)
        </text>
      </g>

      {/* Fusion Arrows -> Zygote */}
      <g opacity={zygoteVisible ? 1 : 0.25}>
        <path d="M 346 154 L 444 190" stroke="#0f766e" strokeWidth={2.5} />
        <path d="M 350 242 L 444 204" stroke="#0f766e" strokeWidth={2.5} />
        <text x={402} y={200} textAnchor="middle" className="fill-teal-800 text-[8.8px] font-bold">
          Fusion
        </text>
      </g>

      {/* Restored Zygote (4 chromosomes: 1 maternal + 1 paternal in each pair) */}
      <g transform="translate(520, 196)" opacity={zygoteVisible ? 1 : 0.28}>
        <circle cx={0} cy={0} r={54} fill="#ecfdf5" stroke="#059669" strokeWidth={2.8} />
        <text x={0} y={-64} textAnchor="middle" className="fill-emerald-900 text-[10.5px] font-bold">
          Restored Zygote (4)
        </text>
        {/* Pair 1: 1 Maternal (rose banded) + 1 Paternal (blue solid) */}
        <rect x={-32} y={-28} width={28} height={54} rx={8} fill="#ffffff" stroke="#cbd5e1" strokeWidth={1.2} />
        <ChromosomeRod x={-24} y={0} height={32} width={7.5} color="#e11d48" banded />
        <ChromosomeRod x={-12} y={0} height={32} width={7.5} color="#0284c7" />
        <text x={-18} y={36} textAnchor="middle" className="fill-slate-600 text-[7.5px] font-bold">Pair 1</text>

        {/* Pair 2: 1 Maternal (amber banded) + 1 Paternal (indigo solid) */}
        <rect x={4} y={-28} width={28} height={54} rx={8} fill="#ffffff" stroke="#cbd5e1" strokeWidth={1.2} />
        <ChromosomeRod x={12} y={2} height={20} width={7.5} color="#d97706" banded />
        <ChromosomeRod x={24} y={2} height={20} width={7.5} color="#4f46e5" />
        <text x={18} y={36} textAnchor="middle" className="fill-slate-600 text-[7.5px] font-bold">Pair 2</text>

        <text x={0} y={70} textAnchor="middle" className="fill-emerald-800 text-[8.5px] font-bold">
          1 Maternal (striped) + 1 Paternal (solid) per pair
        </text>
      </g>

      <rect x={28} y={316} width={584} height={26} rx={9} fill="#f8fafc" stroke="#cbd5e1" />
      <text x={320} y={333} textAnchor="middle" className="fill-slate-600 text-[8.8px] font-semibold">
        Schematic nuclear meiosis model (all intermediate stages &amp; organellar DNA omitted for clarity).
      </text>
    </LabCanvas>
  );
}

// =====================================================================
// CH08-SIM-15: Independent Assortment Visualiser
// =====================================================================
function AssortmentDiagram({ x, y, width, height, orientation = 'A', title }) {
  const isA = orientation === 'A';
  const leftPair2 = isA ? { a: 'Y', col: '#ca8a04', band: false } : { a: 'y', col: '#16a34a', band: true };
  const rightPair2 = isA ? { a: 'y', col: '#16a34a', band: true } : { a: 'Y', col: '#ca8a04', band: false };
  const gam1 = isA ? 'RY' : 'Ry';
  const gam2 = isA ? 'ry' : 'rY';

  return (
    <g transform={`translate(${x}, ${y})`}>
      <rect x={0} y={0} width={width} height={height} rx={14} fill="#ffffff" stroke={isA ? '#0f766e' : '#7c3aed'} strokeWidth={1.8} />
      <text x={width / 2} y={22} textAnchor="middle" fill={isA ? '#0f766e' : '#6d28d9'} className="text-[10.5px] font-bold">
        {title}
      </text>

      {/* Equator Metaphase Alignment Box */}
      <rect x={width / 2 - 74} y={34} width={148} height={92} rx={18} fill="#f8fafc" stroke="#cbd5e1" strokeWidth={1.5} />
      <line x1={width / 2} y1={38} x2={width / 2} y2={122} stroke="#94a3b8" strokeWidth={1.3} strokeDasharray="4 3" />

      {/* Pair 1 (Long: R on left, r on right) */}
      <ChromosomeRod x={width / 2 - 26} y={62} height={36} width={9} color="#0f766e" allele="R" />
      <ChromosomeRod x={width / 2 + 26} y={62} height={36} width={9} color="#ea580c" banded allele="r" />

      {/* Pair 2 (Short: Y/y flips depending on orientation) */}
      <ChromosomeRod x={width / 2 - 26} y={104} height={24} width={8.5} color={leftPair2.col} banded={leftPair2.band} allele={leftPair2.a} />
      <ChromosomeRod x={width / 2 + 26} y={104} height={24} width={8.5} color={rightPair2.col} banded={rightPair2.band} allele={rightPair2.a} />

      {/* Arrows separating left & right sets into gametes */}
      <path d={`M ${width / 2 - 36} 130 L ${width / 2 - 58} 154`} stroke="#475569" strokeWidth={2} />
      <path d={`M ${width / 2 + 36} 130 L ${width / 2 + 58} 154`} stroke="#475569" strokeWidth={2} />

      {/* Resulting Gametes */}
      <g transform={`translate(${width / 2 - 64}, 190)`}>
        <circle cx={0} cy={0} r={30} fill="#f0fdfa" stroke="#0f766e" strokeWidth={2} />
        <ChromosomeRod x={-9} y={0} height={28} width={6.5} color="#0f766e" allele="R" />
        <ChromosomeRod x={9} y={4} height={20} width={6.5} color={leftPair2.col} banded={leftPair2.band} allele={leftPair2.a} />
        <text x={0} y={42} textAnchor="middle" className="fill-slate-800 font-mono text-[11px] font-bold">
          {gam1}
        </text>
      </g>

      <g transform={`translate(${width / 2 + 64}, 190)`}>
        <circle cx={0} cy={0} r={30} fill="#fff7ed" stroke="#ea580c" strokeWidth={2} />
        <ChromosomeRod x={-9} y={0} height={28} width={6.5} color="#ea580c" banded allele="r" />
        <ChromosomeRod x={9} y={4} height={20} width={6.5} color={rightPair2.col} banded={rightPair2.band} allele={rightPair2.a} />
        <text x={0} y={42} textAnchor="middle" className="fill-slate-800 font-mono text-[11px] font-bold">
          {gam2}
        </text>
      </g>
    </g>
  );
}

export function Sim15IndependentAssortment({ preset = 'compare' }) {
  const [flipPair2, setFlipPair2] = useState(false);

  if (preset === 'align_a' || preset === 'align_b') {
    const orient = preset === 'align_a' ? (flipPair2 ? 'B' : 'A') : (flipPair2 ? 'A' : 'B');
    return (
      <LabCanvas showBench={false}>
        <HeaderBanner
          title={
            orient === 'A'
              ? 'Orientation A: R Aligns With Y; r Aligns With y → RY & ry Gametes'
              : 'Orientation B: Pair 2 Flips Independently → Recombinant Ry & rY Gametes'
          }
        />
        <AssortmentDiagram
          x={140}
          y={46}
          width={360}
          height={252}
          orientation={orient}
          title={`Equatorial Alignment ${orient} (Click button below to flip Pair 2)`}
        />
        <g onClick={() => setFlipPair2((f) => !f)} style={{ cursor: 'pointer' }}>
          <rect x={210} y={308} width={220} height={28} rx={14} fill="#0f766e" />
          <text x={320} y={326} textAnchor="middle" className="fill-white text-[10px] font-bold">
            Toggle Pair 2 Orientation (Y/y)
          </text>
        </g>
      </LabCanvas>
    );
  }

  return (
    <LabCanvas showBench={false}>
      <HeaderBanner title="Independent Assortment of Two Unlinked Chromosome Pairs (RrYy → 4 Gametes)" />
      <AssortmentDiagram
        x={28}
        y={46}
        width={282}
        height={252}
        orientation="A"
        title="Orientation A (50% chance) → RY, ry"
      />
      <AssortmentDiagram
        x={330}
        y={46}
        width={282}
        height={252}
        orientation="B"
        title="Orientation B (50% chance) → Ry, rY"
      />
      <rect x={28} y={308} width={584} height={32} rx={10} fill="#f0fdfa" stroke="#5eead4" />
      <text x={320} y={328} textAnchor="middle" className="fill-teal-900 text-[9.4px] font-bold">
        Because R/r and Y/y lie on separate unlinked pairs, R need not stay with y → 1/4 RY, 1/4 Ry, 1/4 rY, 1/4 ry.
      </text>
    </LabCanvas>
  );
}

// =====================================================================
// CH08-SIM-16: Human Chromosome Set Explorer (22 Autosomes + XX/XY = 46)
// =====================================================================
export function Sim16HumanKaryotype({ preset = 'xx' }) {
  const [selectedPair, setSelectedPair] = useState(23);
  const [matchedPairs, setMatchedPairs] = useState({ 1: true, 11: false, 21: false });
  const [puzzleSex, setPuzzleSex] = useState('XX');

  if (preset === 'puzzle') {
    const matchedCount = 19 + Object.values(matchedPairs).filter(Boolean).length;
    const totalChroms = matchedCount * 2 + 2;
    const allSolved = matchedCount === 22;

    return (
      <LabCanvas showBench={false}>
        <HeaderBanner title="Karyotype Pair & Count Challenge: Match Autosome Pairs + Add XX or XY" />

        {/* Left: Unpaired / Interactive Autosome Pairing Cards */}
        <rect x={28} y={48} width={356} height={248} rx={14} fill="#ffffff" stroke="#cbd5e1" strokeWidth={1.5} />
        <text x={206} y={70} textAnchor="middle" className="fill-slate-800 text-[10.5px] font-bold">
          19 Autosome Pairs Already Sorted — Click Remaining 3 Pairs to Match
        </text>

        {/* Mini grid of 19 sorted pairs */}
        <g transform="translate(46, 82)">
          {Array.from({ length: 19 }).map((_, idx) => {
            const col = idx % 10;
            const row = Math.floor(idx / 10);
            const h = 22 - Math.floor(idx / 3) * 2;
            return (
              <g key={idx} transform={`translate(${col * 32 + 12}, ${row * 34 + 14})`}>
                <rect x={-12} y={-14} width={24} height={28} rx={5} fill="#f0fdfa" stroke="#99f6e4" />
                <ChromosomeRod x={-4} y={-2} height={h} width={4} color="#0f766e" banded={idx % 2 === 0} />
                <ChromosomeRod x={4} y={-2} height={h} width={4} color="#0f766e" banded={idx % 2 === 0} />
              </g>
            );
          })}
        </g>

        {/* Interactive 3 pairs to match */}
        {[
          { num: 1, h: 32, col: '#0284c7', label: 'Pair 1 (Long)' },
          { num: 11, h: 24, col: '#7c3aed', label: 'Pair 11 (Med)' },
          { num: 21, h: 15, col: '#d97706', label: 'Pair 21 (Short)' },
        ].map((p, idx) => {
          const isMatched = matchedPairs[p.num];
          return (
            <g
              key={p.num}
              transform={`translate(${48 + idx * 108}, 182)`}
              onClick={() => setMatchedPairs((prev) => ({ ...prev, [p.num]: !prev[p.num] }))}
              style={{ cursor: 'pointer' }}
            >
              <rect
                x={0}
                y={0}
                width={98}
                height={96}
                rx={10}
                fill={isMatched ? '#f0fdf4' : '#fff7ed'}
                stroke={isMatched ? '#16a34a' : '#ea580c'}
                strokeWidth={1.8}
              />
              <ChromosomeRod x={isMatched ? 42 : 24} y={38} height={p.h} width={7} color={p.col} banded />
              <ChromosomeRod x={isMatched ? 56 : 74} y={38} height={p.h} width={7} color={p.col} banded rotate={isMatched ? 0 : 18} />
              <text x={49} y={72} textAnchor="middle" className="fill-slate-800 text-[9px] font-bold">
                {p.label}
              </text>
              <text x={49} y={86} textAnchor="middle" fill={isMatched ? '#15803d' : '#c2410c'} className="text-[8.5px] font-bold">
                {isMatched ? 'Matched (2)' : 'Click to Pair'}
              </text>
            </g>
          );
        })}

        {/* Right: Sex Chromosome Selector & Total Count */}
        <rect x={398} y={48} width={214} height={248} rx={14} fill="#ffffff" stroke="#cbd5e1" strokeWidth={1.5} />
        <text x={505} y={70} textAnchor="middle" className="fill-slate-800 text-[10.5px] font-bold">
          Pair 23 (Sex Chromosomes)
        </text>
        {['XX', 'XY'].map((sx, idx) => {
          const active = puzzleSex === sx;
          return (
            <g
              key={sx}
              transform={`translate(${416 + idx * 94}, 84)`}
              onClick={() => setPuzzleSex(sx)}
              style={{ cursor: 'pointer' }}
            >
              <rect
                x={0}
                y={0}
                width={84}
                height={76}
                rx={10}
                fill={active ? '#f0fdfa' : '#f8fafc'}
                stroke={active ? '#0f766e' : '#cbd5e1'}
                strokeWidth={active ? 2.2 : 1.2}
              />
              <ChromosomeRod x={34} y={30} height={32} width={7} color="#0f766e" />
              <ChromosomeRod x={50} y={sx === 'XX' ? 30 : 37} height={sx === 'XX' ? 32 : 17} width={7} color={sx === 'XX' ? '#0f766e' : '#ea580c'} banded={sx === 'XY'} />
              <text x={42} y={65} textAnchor="middle" className="fill-slate-900 font-mono text-[10px] font-bold">
                {sx}
              </text>
            </g>
          );
        })}

        {/* Live Chromosome Summary */}
        <rect x={416} y={176} width={178} height={104} rx={10} fill={allSolved ? '#ecfdf5' : '#f8fafc'} stroke={allSolved ? '#059669' : '#cbd5e1'} />
        <text x={505} y={198} textAnchor="middle" className="fill-slate-700 text-[9.5px] font-bold">
          Autosome Pairs: {matchedCount} / 22
        </text>
        <text x={505} y={216} textAnchor="middle" className="fill-teal-800 font-mono text-[10px] font-bold">
          Autosomes = {matchedCount * 2}
        </text>
        <text x={505} y={234} textAnchor="middle" className="fill-amber-700 font-mono text-[10px] font-bold">
          Sex Pair ({puzzleSex}) = 2
        </text>
        <text x={505} y={260} textAnchor="middle" fill={allSolved ? '#047857' : '#0f172a'} className="font-mono text-[13px] font-bold">
          Total = {totalChroms} / 46
        </text>

        <rect x={28} y={308} width={584} height={30} rx={9} fill="#f8fafc" stroke="#cbd5e1" />
        <text x={320} y={327} textAnchor="middle" className="fill-slate-600 text-[8.8px] font-semibold">
          Typical human somatic karyotype: 44 autosomes + 2 sex chromosomes (XX or XY) = 46. Variations exist; educational only.
        </text>
      </LabCanvas>
    );
  }

  const isXY = preset === 'xy';
  const pairs = Array.from({ length: 22 }, (_, i) => i + 1);

  return (
    <LabCanvas showBench={false}>
      <HeaderBanner
        title={
          isXY
            ? 'Human Karyotype (XY): 22 Matched Autosome Pairs (44) + Mismatched XY Pair (2) = 46'
            : 'Human Karyotype (XX): 22 Matched Autosome Pairs (44) + Matched XX Pair (2) = 46'
        }
      />

      {/* 22 Autosome Pairs + Pair 23 grid (6 columns x 4 rows) */}
      <rect x={28} y={46} width={434} height={260} rx={14} fill="#ffffff" stroke="#cbd5e1" strokeWidth={1.5} />
      {pairs.map((num, idx) => {
        const col = idx % 6;
        const row = Math.floor(idx / 6);
        const px = 66 + col * 70;
        const py = 80 + row * 61;
        const h = Math.max(13, 32 - Math.floor(idx * 0.85));
        const active = selectedPair === num;
        return (
          <g
            key={num}
            transform={`translate(${px}, ${py})`}
            onClick={() => setSelectedPair(num)}
            style={{ cursor: 'pointer' }}
          >
            <rect
              x={-26}
              y={-24}
              width={52}
              height={52}
              rx={8}
              fill={active ? '#f0fdfa' : '#f8fafc'}
              stroke={active ? '#0f766e' : '#e2e8f0'}
              strokeWidth={active ? 1.8 : 1}
            />
            <ChromosomeRod x={-6} y={-4} height={h} width={5} color="#0f766e" banded={idx % 2 === 0} />
            <ChromosomeRod x={6} y={-4} height={h} width={5} color="#0f766e" banded={idx % 2 === 0} />
            <text x={0} y={23} textAnchor="middle" className="fill-slate-600 font-mono text-[8.2px] font-bold">
              {num}
            </text>
          </g>
        );
      })}

      {/* Pair 23: Sex Chromosomes in row 4 col 5-6 */}
      <g
        transform="translate(381, 263)"
        onClick={() => setSelectedPair(23)}
        style={{ cursor: 'pointer' }}
      >
        <rect
          x={-61}
          y={-24}
          width={122}
          height={52}
          rx={9}
          fill={selectedPair === 23 ? '#fef3c7' : '#fffbeb'}
          stroke={selectedPair === 23 ? '#d97706' : '#f59e0b'}
          strokeWidth={2}
        />
        <ChromosomeRod x={-16} y={-4} height={30} width={6.5} color="#0284c7" />
        <ChromosomeRod
          x={6}
          y={isXY ? 3 : -4}
          height={isXY ? 16 : 30}
          width={6.5}
          color={isXY ? '#ea580c' : '#0284c7'}
          banded={isXY}
        />
        <text x={36} y={2} textAnchor="middle" className="fill-amber-900 font-mono text-[11px] font-bold">
          {isXY ? 'XY' : 'XX'}
        </text>
        <text x={0} y={23} textAnchor="middle" className="fill-amber-800 text-[7.8px] font-bold">
          Pair 23 (Sex)
        </text>
      </g>

      {/* Right Inspector & Breakdown Panel */}
      <rect x={474} y={46} width={138} height={260} rx={14} fill="#ffffff" stroke="#cbd5e1" strokeWidth={1.5} />
      <text x={543} y={70} textAnchor="middle" className="fill-teal-800 text-[10.5px] font-bold">
        Set Breakdown
      </text>
      <rect x={486} y={84} width={114} height={58} rx={9} fill="#f0fdfa" stroke="#99f6e4" />
      <text x={543} y={103} textAnchor="middle" className="fill-teal-900 text-[9px] font-bold">Autosomes</text>
      <text x={543} y={121} textAnchor="middle" className="fill-teal-700 font-mono text-[12px] font-bold">22 Pairs = 44</text>
      <text x={543} y={134} textAnchor="middle" className="fill-slate-600 text-[8px]">Matched homologs</text>

      <rect x={486} y={152} width={114} height={58} rx={9} fill="#fffbeb" stroke="#fcd34d" />
      <text x={543} y={171} textAnchor="middle" className="fill-amber-900 text-[9px] font-bold">Sex Pair (23)</text>
      <text x={543} y={189} textAnchor="middle" className="fill-amber-800 font-mono text-[12px] font-bold">
        1 Pair = {isXY ? 'XY' : 'XX'} (2)
      </text>
      <text x={543} y={202} textAnchor="middle" className="fill-slate-600 text-[8px]">
        {isXY ? 'X normal, Y shorter' : 'Perfectly matched XX'}
      </text>

      <rect x={486} y={222} width={114} height={70} rx={9} fill="#f8fafc" stroke="#cbd5e1" />
      <text x={543} y={242} textAnchor="middle" className="fill-slate-800 text-[9px] font-bold">
        Selected: Pair {selectedPair}
      </text>
      <text x={543} y={260} textAnchor="middle" className="fill-slate-700 font-mono text-[12px] font-bold">
        Total = 46
      </text>
      <text x={543} y={278} textAnchor="middle" className="fill-slate-500 text-[7.8px]">
        {selectedPair === 23 ? (isXY ? 'Mismatched XY' : 'Matched XX') : 'Autosome pair (2)'}
      </text>

      <rect x={28} y={316} width={584} height={26} rx={9} fill="#f8fafc" stroke="#cbd5e1" />
      <text x={320} y={333} textAnchor="middle" className="fill-slate-600 text-[8.8px] font-semibold">
        Click any pair to inspect. Typical model (chromosome variations exist; not a diagnostic tool).
      </text>
    </LabCanvas>
  );
}

// =====================================================================
// CH08-SIM-17: Human Sex Determination and Probability (Fig. 8.6)
// =====================================================================
export function Sim17SexDeterminationProb({ preset = 'cross', values = {} }) {
  const [nextGuess, setNextGuess] = useState(null);

  if (preset === 'families') {
    const seed = Math.round(values.seed ?? 1);
    const familyCount = Math.round(values.familyCount ?? 10);

    // Deterministic virtual families (3 children each to highlight small-family streaks vs aggregate)
    let totalXX = 0;
    let totalXY = 0;
    const families = Array.from({ length: familyCount }, (_, fIdx) => {
      const children = [0, 1, 2].map((cIdx) => {
        const isXX = detRand(seed * 31, fIdx * 7 + cIdx) < 0.5;
        if (isXX) totalXX += 1;
        else totalXY += 1;
        return isXX ? 'XX' : 'XY';
      });
      return { id: fIdx + 1, children };
    });

    const totalChildren = totalXX + totalXY;
    const pctXX = ((totalXX / totalChildren) * 100).toFixed(1);
    const pctXY = ((totalXY / totalChildren) * 100).toFixed(1);
    const shownFamilies = families.slice(0, 8);

    return (
      <LabCanvas showBench={false}>
        <HeaderBanner title={`Independent Sampling Across ${familyCount} Virtual Families (Seed #${seed})`} />

        {/* Left: Sample Virtual Families */}
        <rect x={28} y={46} width={300} height={254} rx={14} fill="#ffffff" stroke="#cbd5e1" strokeWidth={1.5} />
        <text x={178} y={68} textAnchor="middle" className="fill-slate-800 text-[10.5px] font-bold">
          Sample 3-Child Families (Showing {shownFamilies.length} of {familyCount})
        </text>
        {shownFamilies.map((fam, idx) => {
          const y = 84 + idx * 25;
          const allSame = fam.children[0] === fam.children[1] && fam.children[1] === fam.children[2];
          return (
            <g key={fam.id} transform={`translate(44, ${y})`}>
              <text x={0} y={13} className="fill-slate-500 font-mono text-[8.8px] font-bold">
                Fam {fam.id}:
              </text>
              {fam.children.map((ch, cIdx) => (
                <g key={cIdx} transform={`translate(${54 + cIdx * 52}, 0)`}>
                  <rect
                    x={0}
                    y={0}
                    width={42}
                    height={18}
                    rx={6}
                    fill={ch === 'XX' ? '#fce7f3' : '#e0f2fe'}
                    stroke={ch === 'XX' ? '#db2777' : '#0284c7'}
                  />
                  <text x={21} y={12.5} textAnchor="middle" fill={ch === 'XX' ? '#9d174d' : '#0369a1'} className="font-mono text-[9px] font-bold">
                    {ch}
                  </text>
                </g>
              ))}
              {allSame && (
                <text x={214} y={13} className="fill-amber-700 text-[8.2px] font-bold">
                  All {fam.children[0]}!
                </text>
              )}
            </g>
          );
        })}

        {/* Right: Observed vs Expected 50:50 Comparison */}
        <rect x={342} y={46} width={270} height={254} rx={14} fill="#ffffff" stroke="#cbd5e1" strokeWidth={1.5} />
        <text x={477} y={68} textAnchor="middle" className="fill-teal-800 text-[10.5px] font-bold">
          Aggregate Ratio ({totalChildren} Births)
        </text>

        {/* Bar Chart */}
        <g transform="translate(366, 96)">
          <text x={0} y={12} className="fill-pink-800 text-[9.5px] font-bold">
            Observed XX (Female): {totalXX} ({pctXX}%)
          </text>
          <rect x={0} y={18} width={220} height={20} rx={6} fill="#f1f5f9" stroke="#cbd5e1" />
          <rect x={0} y={18} width={(totalXX / totalChildren) * 220} height={20} rx={6} fill="#db2777" />

          <text x={0} y={58} className="fill-sky-800 text-[9.5px] font-bold">
            Observed XY (Male): {totalXY} ({pctXY}%)
          </text>
          <rect x={0} y={64} width={220} height={20} rx={6} fill="#f1f5f9" stroke="#cbd5e1" />
          <rect x={0} y={64} width={(totalXY / totalChildren) * 220} height={20} rx={6} fill="#0284c7" />

          {/* 50% Expected marker line */}
          <line x1={110} y1={14} x2={110} y2={92} stroke="#0f766e" strokeWidth={2} strokeDasharray="4 3" />
          <text x={110} y={104} textAnchor="middle" className="fill-teal-800 text-[8.5px] font-bold">
            Expected 50%
          </text>
        </g>

        {/* Independent Draw Reminder Box */}
        <rect x={360} y={214} width={234} height={74} rx={10} fill="#f0fdfa" stroke="#5eead4" />
        <text x={477} y={234} textAnchor="middle" className="fill-teal-900 text-[9.2px] font-bold">
          Small Samples Fluctuate; Larger Samples Converge
        </text>
        <text x={477} y={252} textAnchor="middle" className="fill-slate-700 text-[8.3px]">
          Past outcomes (e.g. 3 XY in a row) do NOT change
        </text>
        <text x={477} y={266} textAnchor="middle" className="fill-slate-700 text-[8.3px]">
          the independent 50% XX : 50% XY chance of the next birth.
        </text>

        <rect x={28} y={310} width={584} height={28} rx={9} fill="#f8fafc" stroke="#cbd5e1" />
        <text x={320} y={328} textAnchor="middle" className="fill-slate-600 text-[8.6px] font-semibold">
          Illustrative chance model only — explains probability, not parental choice/blame or demographic prediction.
        </text>
      </LabCanvas>
    );
  }

  return (
    <LabCanvas showBench={false}>
      <HeaderBanner title="Fig. 8.6 Human Sex Determination: Mother (XX) × Father (XY) → 50% XX : 50% XY" />

      {/* Left: Gamete Inheritance Tree (Fig. 8.6 style) */}
      <rect x={28} y={46} width={296} height={254} rx={14} fill="#ffffff" stroke="#cbd5e1" strokeWidth={1.5} />
      {/* Mother XX */}
      <g transform="translate(104, 88)">
        <rect x={-48} y={-22} width={96} height={44} rx={10} fill="#fce7f3" stroke="#db2777" strokeWidth={1.8} />
        <text x={0} y={-4} textAnchor="middle" className="fill-pink-900 text-[9.5px] font-bold">Mother</text>
        <text x={0} y={12} textAnchor="middle" className="fill-pink-800 font-mono text-[11px] font-bold">XX</text>
      </g>
      {/* Father XY */}
      <g transform="translate(248, 88)">
        <rect x={-48} y={-22} width={96} height={44} rx={10} fill="#e0f2fe" stroke="#0284c7" strokeWidth={1.8} />
        <text x={0} y={-4} textAnchor="middle" className="fill-sky-900 text-[9.5px] font-bold">Father</text>
        <text x={0} y={12} textAnchor="middle" className="fill-sky-800 font-mono text-[11px] font-bold">XY</text>
      </g>

      {/* Gametes */}
      <line x1={104} y1={110} x2={104} y2={146} stroke="#db2777" strokeWidth={2} />
      <line x1={248} y1={110} x2={212} y2={146} stroke="#0284c7" strokeWidth={2} />
      <line x1={248} y1={110} x2={284} y2={146} stroke="#ea580c" strokeWidth={2} />

      {/* Egg (always X) */}
      <g transform="translate(104, 170)">
        <circle cx={0} cy={0} r={22} fill="#fce7f3" stroke="#db2777" strokeWidth={2} />
        <text x={0} y={4} textAnchor="middle" className="fill-pink-900 font-mono text-[12px] font-bold">X</text>
        <text x={0} y={34} textAnchor="middle" className="fill-slate-600 text-[8.2px] font-bold">Egg (All X)</text>
      </g>

      {/* Sperm 1 (X) */}
      <g transform="translate(212, 170)" className="ch01-particle-osc">
        <circle cx={0} cy={0} r={17} fill="#e0f2fe" stroke="#0284c7" strokeWidth={2} />
        <path d="M 0 17 Q -5 27 2 34" fill="none" stroke="#0284c7" strokeWidth={2} strokeLinecap="round" />
        <text x={0} y={4} textAnchor="middle" className="fill-sky-900 font-mono text-[11px] font-bold">X</text>
        <text x={0} y={44} textAnchor="middle" className="fill-sky-800 text-[8px] font-bold">50% Sperm X</text>
      </g>

      {/* Sperm 2 (Y) */}
      <g transform="translate(284, 170)" className="ch01-particle-osc">
        <circle cx={0} cy={0} r={17} fill="#ffedd5" stroke="#ea580c" strokeWidth={2} />
        <path d="M 0 17 Q 5 27 -2 34" fill="none" stroke="#ea580c" strokeWidth={2} strokeLinecap="round" />
        <text x={0} y={4} textAnchor="middle" className="fill-amber-900 font-mono text-[11px] font-bold">Y</text>
        <text x={0} y={44} textAnchor="middle" className="fill-amber-800 text-[8px] font-bold">50% Sperm Y</text>
      </g>

      {/* Zygote Outcomes */}
      <rect x={52} y={232} width={110} height={54} rx={10} fill="#fdf2f8" stroke="#db2777" strokeWidth={1.6} />
      <text x={107} y={254} textAnchor="middle" className="fill-pink-900 font-mono text-[13px] font-bold">XX (1/2)</text>
      <text x={107} y={272} textAnchor="middle" className="fill-pink-700 text-[9px] font-bold">Female Child</text>

      <rect x={190} y={232} width={110} height={54} rx={10} fill="#f0f9ff" stroke="#0284c7" strokeWidth={1.6} />
      <text x={245} y={254} textAnchor="middle" className="fill-sky-900 font-mono text-[13px] font-bold">XY (1/2)</text>
      <text x={245} y={272} textAnchor="middle" className="fill-sky-700 text-[9px] font-bold">Male Child</text>

      {/* Right: 2x2 Punnett Square + Gambler's Fallacy Check */}
      <rect x={338} y={46} width={274} height={254} rx={14} fill="#ffffff" stroke="#cbd5e1" strokeWidth={1.5} />
      <text x={475} y={68} textAnchor="middle" className="fill-teal-800 text-[10.5px] font-bold">
        2×2 Sex Chromosome Grid
      </text>

      {/* Grid headers */}
      <text x={450} y={92} textAnchor="middle" className="fill-sky-800 font-mono text-[10.5px] font-bold">Sperm X</text>
      <text x={540} y={92} textAnchor="middle" className="fill-amber-800 font-mono text-[10.5px] font-bold">Sperm Y</text>
      <text x={378} y={124} textAnchor="middle" className="fill-pink-800 font-mono text-[10px] font-bold">Egg X</text>
      <text x={378} y={168} textAnchor="middle" className="fill-pink-800 font-mono text-[10px] font-bold">Egg X</text>

      {[
        { gx: 408, gy: 100, txt: 'XX', sub: 'Female', bg: '#fce7f3', br: '#db2777', tc: '#9d174d' },
        { gx: 498, gy: 100, txt: 'XY', sub: 'Male', bg: '#e0f2fe', br: '#0284c7', tc: '#0369a1' },
        { gx: 408, gy: 144, txt: 'XX', sub: 'Female', bg: '#fce7f3', br: '#db2777', tc: '#9d174d' },
        { gx: 498, gy: 144, txt: 'XY', sub: 'Male', bg: '#e0f2fe', br: '#0284c7', tc: '#0369a1' },
      ].map((cell, i) => (
        <g key={i} transform={`translate(${cell.gx}, ${cell.gy})`}>
          <rect x={0} y={0} width={84} height={38} rx={8} fill={cell.bg} stroke={cell.br} strokeWidth={1.5} />
          <text x={42} y={17} textAnchor="middle" fill={cell.tc} className="font-mono text-[11px] font-bold">{cell.txt}</text>
          <text x={42} y={31} textAnchor="middle" fill={cell.tc} className="text-[8px] font-semibold">{cell.sub}</text>
        </g>
      ))}

      {/* Quick Knowledge Check: After 3 XY births */}
      <rect x={354} y={196} width={242} height={92} rx={10} fill="#f8fafc" stroke="#cbd5e1" />
      <text x={475} y={214} textAnchor="middle" className="fill-slate-800 text-[8.8px] font-bold">
        After 3 XY births, is XX guaranteed next?
      </text>
      {[
        { id: '50', label: 'No — 50% XX / 50% XY', ok: true, bx: 364 },
        { id: '100', label: 'Yes — XX is due', ok: false, bx: 482 },
      ].map((opt) => {
        const picked = nextGuess === opt.id;
        return (
          <g key={opt.id} onClick={() => setNextGuess(opt.id)} style={{ cursor: 'pointer' }}>
            <rect
              x={opt.bx}
              y={224}
              width={106}
              height={24}
              rx={6}
              fill={picked ? (opt.ok ? '#dcfce7' : '#fee2e2') : '#ffffff'}
              stroke={picked ? (opt.ok ? '#16a34a' : '#dc2626') : '#cbd5e1'}
            />
            <text x={opt.bx + 53} y={240} textAnchor="middle" className="fill-slate-800 text-[8.2px] font-bold">
              {opt.label}
            </text>
          </g>
        );
      })}
      <text x={475} y={272} textAnchor="middle" className="fill-teal-800 text-[8px] font-bold">
        {nextGuess === '50'
          ? 'Correct! Every fertilisation draw is independent.'
          : nextGuess === '100'
            ? 'Each sperm fuses independently (still 50:50).'
            : 'Sperm determines X or Y by chance—not parental choice.'}
      </text>

      <rect x={28} y={310} width={584} height={28} rx={9} fill="#f8fafc" stroke="#cbd5e1" />
      <text x={320} y={328} textAnchor="middle" className="fill-slate-600 text-[8.6px] font-semibold">
        Expected 1:1 XX:XY probability applies per birth; typical model (biological variations exist).
      </text>
    </LabCanvas>
  );
}

// =====================================================================
// CH08-SIM-18: Sex Determination Across Species
// =====================================================================
export function Sim18SpeciesSexDetermination({ preset = 'compare', values = {} }) {
  const cue = clamp01((values.cue ?? 50) / 100);
  const [snailStage, setSnailStage] = useState(0);

  if (preset === 'human') {
    return (
      <LabCanvas showBench={false}>
        <HeaderBanner title="Human Mechanism: Genetic (Chromosomal XX / XY) at Fertilisation" />
        <rect x={44} y={50} width={552} height={248} rx={14} fill="#ffffff" stroke="#cbd5e1" strokeWidth={1.5} />
        <g transform="translate(180, 174)">
          <circle cx={0} cy={0} r={58} fill="#fce7f3" stroke="#db2777" strokeWidth={2.4} />
          <ChromosomeRod x={-14} y={-4} height={44} width={10} color="#db2777" />
          <ChromosomeRod x={14} y={-4} height={44} width={10} color="#db2777" />
          <text x={0} y={78} textAnchor="middle" className="fill-pink-900 font-mono text-[12px] font-bold">XX (Genetic)</text>
        </g>
        <g transform="translate(460, 174)">
          <circle cx={0} cy={0} r={58} fill="#e0f2fe" stroke="#0284c7" strokeWidth={2.4} />
          <ChromosomeRod x={-14} y={-4} height={44} width={10} color="#0284c7" />
          <ChromosomeRod x={14} y={7} height={22} width={10} color="#ea580c" banded />
          <text x={0} y={78} textAnchor="middle" className="fill-sky-900 font-mono text-[12px] font-bold">XY (Genetic)</text>
        </g>
        <rect x={256} y={142} width={128} height={64} rx={12} fill="#f0fdfa" stroke="#0f766e" strokeWidth={1.5} />
        <text x={320} y={168} textAnchor="middle" className="fill-teal-900 text-[9.5px] font-bold">Fixed at Fertilisation</text>
        <text x={320} y={186} textAnchor="middle" className="fill-slate-600 text-[8.5px]">Inherited via X / Y sperm</text>
        <rect x={44} y={310} width={552} height={28} rx={9} fill="#f8fafc" stroke="#cbd5e1" />
        <text x={320} y={328} textAnchor="middle" className="fill-slate-600 text-[8.8px] font-semibold">
          In humans, sex determination is largely genetic via chromosomal inheritance.
        </text>
      </LabCanvas>
    );
  }

  if (preset === 'reptile') {
    const tempZone = cue < 0.35 ? 'Cooler Incubation' : cue > 0.65 ? 'Warmer Incubation' : 'Moderate Incubation';
    const nestBg = lerpColor('#e0f2fe', '#ffedd5', cue);
    const outcomeColor = cue < 0.35 ? '#0284c7' : cue > 0.65 ? '#db2777' : '#7c3aed';
    const outcomeLabel =
      cue < 0.35
        ? 'More Offspring Develop One Sex (Pattern A)'
        : cue > 0.65
          ? 'More Offspring Develop Opposite Sex (Pattern B)'
          : 'Mixed Offspring Sex Outcomes';

    return (
      <LabCanvas showBench={false}>
        <HeaderBanner title="Selected Reptile: Qualitative Incubation Condition Influences Sex" />
        <rect x={36} y={48} width={568} height={252} rx={14} fill="#ffffff" stroke="#cbd5e1" strokeWidth={1.5} />

        {/* Qualitative Thermometer (showTicks={false}, zero invented °C) */}
        <Thermometer x={108} y={108} level={cue} showTicks={false} label={tempZone} />

        {/* Reptile Nest & Eggs */}
        <g transform="translate(356, 178)">
          <ellipse cx={0} cy={46} rx={146} ry={44} fill={nestBg} stroke="#d97706" strokeWidth={2} />
          {/* 5 Eggs in nest */}
          {[-76, -38, 0, 38, 76].map((ex, i) => {
            const hatchStyle = i / 4 < cue ? '#fbcfe8' : '#bae6fd';
            const strokeCol = i / 4 < cue ? '#db2777' : '#0284c7';
            return (
              <g key={ex} transform={`translate(${ex}, ${10 + (i % 2) * 12})`}>
                <ellipse cx={0} cy={0} rx={18} ry={24} fill={hatchStyle} stroke={strokeCol} strokeWidth={2} />
                <text x={0} y={4} textAnchor="middle" fill={strokeCol} className="text-[9px] font-bold">
                  {i / 4 < cue ? 'F*' : 'M*'}
                </text>
              </g>
            );
          })}
          {/* Symbolic Turtle/Reptile Icon */}
          <g transform="translate(0, -68)">
            <path d="M -38 12 Q 0 -24 38 12 Z" fill="#15803d" stroke="#14532d" strokeWidth={1.8} />
            <circle cx={44} cy={6} r={9} fill="#4ade80" stroke="#14532d" strokeWidth={1.5} />
            <circle cx={47} cy={4} r={1.6} fill="#0f172a" />
            <text x={0} y={-24} textAnchor="middle" className="fill-emerald-900 text-[10px] font-bold">
              Selected Reptile Nest (Environmental Cue)
            </text>
          </g>
        </g>

        <rect x={172} y={248} width={384} height={36} rx={9} fill="#f8fafc" stroke={outcomeColor} strokeWidth={1.5} />
        <text x={364} y={270} textAnchor="middle" fill={outcomeColor} className="text-[9.8px] font-bold">
          {outcomeLabel}
        </text>

        <rect x={36} y={310} width={568} height={28} rx={9} fill="#fff7ed" stroke="#fdba74" />
        <text x={320} y={328} textAnchor="middle" className="fill-amber-900 text-[8.6px] font-bold">
          Qualitative model only — no fixed °C threshold shown; different reptile species respond differently (and some use chromosomes).
        </text>
      </LabCanvas>
    );
  }

  if (preset === 'snail') {
    const stages = [
      { id: 0, title: 'Stage 1: Initial Sex', sub: 'Individual begins life functioning as one sex', col: '#0284c7', sym: 'Phase A' },
      { id: 1, title: 'Stage 2: Environmental / Social Cue', sub: 'Surroundings & life-stage signals trigger change', col: '#0f766e', sym: 'Cue' },
      { id: 2, title: 'Stage 3: Sex Change', sub: 'Individual transitions to function as the other sex', col: '#db2777', sym: 'Phase B' },
    ];
    const active = stages[snailStage];

    return (
      <LabCanvas showBench={false}>
        <HeaderBanner title="Certain Snails: Individuals Can Change Sex During Life (Not Genetically Fixed)" />
        <rect x={36} y={48} width={568} height={252} rx={14} fill="#ffffff" stroke="#cbd5e1" strokeWidth={1.5} />

        {/* Clickable Stage Cards */}
        {stages.map((st, idx) => {
          const on = snailStage === idx;
          return (
            <g
              key={st.id}
              transform={`translate(${54 + idx * 184}, 66)`}
              onClick={() => setSnailStage(idx)}
              style={{ cursor: 'pointer' }}
            >
              <rect x={0} y={0} width={168} height={46} rx={10} fill={on ? '#f0fdfa' : '#f8fafc'} stroke={on ? st.col : '#cbd5e1'} strokeWidth={on ? 2 : 1.2} />
              <text x={84} y={18} textAnchor="middle" fill={st.col} className="text-[9.5px] font-bold">{st.title}</text>
              <text x={84} y={34} textAnchor="middle" className="fill-slate-600 text-[8px]">{st.sym}</text>
            </g>
          );
        })}

        {/* Snail Illustration */}
        <g transform="translate(320, 198)">
          {/* Foot */}
          <path d="M -78 30 Q 0 38 82 28 Q 92 16 74 12 Q 20 16 -64 16 Q -84 18 -78 30 Z" fill="#fef3c7" stroke="#d97706" strokeWidth={2} />
          {/* Tentacles */}
          <line x1={68} y1={14} x2={84} y2={-8} stroke="#d97706" strokeWidth={2.2} strokeLinecap="round" />
          <line x1={58} y1={14} x2={68} y2={-10} stroke="#d97706" strokeWidth={2.2} strokeLinecap="round" />
          <circle cx={84} cy={-8} r={2.5} fill="#0f172a" />
          <circle cx={68} cy={-10} r={2.5} fill="#0f172a" />
          {/* Coiled shell */}
          <circle cx={-8} cy={-8} r={40} fill={active.col} fillOpacity={0.22} stroke={active.col} strokeWidth={2.6} />
          <path d="M -8 -8 C 8 -8, 12 -24, -4 -26 C -22 -28, -28 -6, -12 8 C 8 22, 26 2, 16 -24" fill="none" stroke={active.col} strokeWidth={2.4} />
          <text x={0} y={62} textAnchor="middle" fill={active.col} className="text-[10.5px] font-bold">
            {active.title}: {active.sub}
          </text>
        </g>

        <rect x={36} y={310} width={568} height={28} rx={9} fill="#f8fafc" stroke="#cbd5e1" />
        <text x={320} y={328} textAnchor="middle" className="fill-slate-600 text-[8.8px] font-semibold">
          Click stages above to step through sequential sex change (not all snail species share the exact same mechanism).
        </text>
      </LabCanvas>
    );
  }

  // Compare across species
  const speciesCards = [
    {
      title: 'Humans',
      mech: 'Genetic (Chromosomal)',
      detail: 'XX / XY pair inherited at fertilisation',
      col: '#0284c7',
      bg: '#f0f9ff',
      type: 'human',
    },
    {
      title: 'Some Reptiles',
      mech: 'Environmental (Incubation)',
      detail: 'Egg incubation conditions guide sex',
      col: '#d97706',
      bg: '#fffbeb',
      type: 'reptile',
    },
    {
      title: 'Some Snails',
      mech: 'Non-Fixed / Sex Change',
      detail: 'Individuals can change sex during life',
      col: '#0f766e',
      bg: '#f0fdfa',
      type: 'snail',
    },
  ];

  return (
    <LabCanvas showBench={false}>
      <HeaderBanner title="Sex Determination Across Species: Genetic vs Environmental Mechanisms" />
      {speciesCards.map((sp, i) => (
        <g key={sp.title} transform={`translate(${28 + i * 200}, 48)`}>
          <rect x={0} y={0} width={184} height={246} rx={14} fill="#ffffff" stroke={sp.col} strokeWidth={1.8} />
          <rect x={14} y={14} width={156} height={32} rx={8} fill={sp.bg} />
          <text x={92} y={34} textAnchor="middle" fill={sp.col} className="text-[11px] font-bold">{sp.title}</text>

          {/* Biological Glyph */}
          <g transform="translate(92, 114)">
            {sp.type === 'human' && (
              <g>
                <ChromosomeRod x={-14} y={0} height={38} width={8} color="#0284c7" />
                <ChromosomeRod x={14} y={8} height={22} width={8} color="#ea580c" banded />
              </g>
            )}
            {sp.type === 'reptile' && (
              <g>
                <ellipse cx={0} cy={14} rx={36} ry={14} fill="#fef3c7" stroke="#d97706" strokeWidth={1.6} />
                <ellipse cx={-12} cy={4} rx={11} ry={15} fill="#fde68a" stroke="#b45309" strokeWidth={1.6} />
                <ellipse cx={12} cy={4} rx={11} ry={15} fill="#fed7aa" stroke="#ea580c" strokeWidth={1.6} />
              </g>
            )}
            {sp.type === 'snail' && (
              <g>
                <path d="M -30 16 Q 0 22 34 14 Q 30 6 12 8 L -24 8 Z" fill="#fef3c7" stroke="#0f766e" strokeWidth={1.6} />
                <circle cx={-4} cy={-4} r={20} fill="#ccfbf1" stroke="#0f766e" strokeWidth={2} />
                <path d="M -4 -4 C 4 -4, 6 -12, -2 -14 C -12 -14, -14 -2, -4 4" fill="none" stroke="#0f766e" strokeWidth={1.8} />
              </g>
            )}
          </g>

          <text x={92} y={178} textAnchor="middle" fill={sp.col} className="text-[10px] font-bold">
            {sp.mech}
          </text>
          <text x={92} y={198} textAnchor="middle" className="fill-slate-600 text-[8.5px]">
            {sp.detail}
          </text>
          <rect x={18} y={214} width={148} height={20} rx={6} fill={sp.bg} />
          <text x={92} y={228} textAnchor="middle" fill={sp.col} className="text-[8px] font-bold">
            {sp.type === 'human' ? 'Chromosomal' : 'Environmental / Plastic'}
          </text>
        </g>
      ))}
      <rect x={28} y={306} width={584} height={32} rx={9} fill="#f0fdfa" stroke="#5eead4" />
      <text x={320} y={326} textAnchor="middle" className="fill-teal-900 text-[9.5px] font-bold">
        Is sex always determined by chromosomes? No — different species use diverse genetic and environmental cues.
      </text>
    </LabCanvas>
  );
}

// =====================================================================
// CH08-SIM-19: Evidence and Dominance Detective
// =====================================================================
export function Sim19EvidenceDetective({ preset = 'blood' }) {
  const [bloodHyp, setBloodHyp] = useState('A');
  const [studyPick, setStudyPick] = useState(null);

  if (preset === 'blood') {
    const isADom = bloodHyp === 'A';
    return (
      <LabCanvas showBench={false}>
        <HeaderBanner title="NCERT Case: Father (Group A) + Mother (Group O) → Daughter (Group O)" />

        {/* Left: Observed Family */}
        <rect x={28} y={48} width={224} height={248} rx={14} fill="#ffffff" stroke="#cbd5e1" strokeWidth={1.5} />
        <text x={140} y={70} textAnchor="middle" className="fill-slate-800 text-[10.5px] font-bold">
          Single Family Observation
        </text>
        <g transform="translate(88, 120)">
          <circle cx={0} cy={0} r={24} fill="#fee2e2" stroke="#dc2626" strokeWidth={2} />
          <text x={0} y={5} textAnchor="middle" className="fill-rose-900 font-mono text-[14px] font-bold">A</text>
          <text x={0} y={38} textAnchor="middle" className="fill-slate-700 text-[8.8px] font-bold">Father</text>
        </g>
        <g transform="translate(192, 120)">
          <circle cx={0} cy={0} r={24} fill="#e0f2fe" stroke="#0284c7" strokeWidth={2} />
          <text x={0} y={5} textAnchor="middle" className="fill-sky-900 font-mono text-[14px] font-bold">O</text>
          <text x={0} y={38} textAnchor="middle" className="fill-slate-700 text-[8.8px] font-bold">Mother</text>
        </g>
        <line x1={112} y1={120} x2={168} y2={120} stroke="#64748b" strokeWidth={2} />
        <line x1={140} y1={120} x2={140} y2={194} stroke="#64748b" strokeWidth={2} />
        <g transform="translate(140, 222)">
          <circle cx={0} cy={0} r={26} fill="#e0f2fe" stroke="#0284c7" strokeWidth={2.4} />
          <text x={0} y={5} textAnchor="middle" className="fill-sky-900 font-mono text-[15px] font-bold">O</text>
          <text x={0} y={40} textAnchor="middle" className="fill-slate-700 text-[9px] font-bold">Daughter (Group O)</text>
        </g>

        {/* Right: Test Two Competing Dominance Hypotheses */}
        <rect x={266} y={48} width={346} height={248} rx={14} fill="#ffffff" stroke="#cbd5e1" strokeWidth={1.5} />
        <text x={439} y={70} textAnchor="middle" className="fill-teal-800 text-[10.5px] font-bold">
          Can This Single Observation Prove Which Is Dominant?
        </text>
        {[
          { id: 'A', label: 'Test: Suppose A is Dominant' },
          { id: 'O', label: 'Test: Suppose O were Dominant' },
        ].map((h, i) => {
          const on = bloodHyp === h.id;
          return (
            <g
              key={h.id}
              transform={`translate(${282 + i * 162}, 84)`}
              onClick={() => setBloodHyp(h.id)}
              style={{ cursor: 'pointer' }}
            >
              <rect x={0} y={0} width={152} height={30} rx={8} fill={on ? '#0f766e' : '#f1f5f9'} stroke={on ? '#0f766e' : '#cbd5e1'} />
              <text x={76} y={19} textAnchor="middle" fill={on ? '#ffffff' : '#334155'} className="text-[8.8px] font-bold">
                {h.label}
              </text>
            </g>
          );
        })}

        <rect x={282} y={126} width={314} height={92} rx={10} fill="#f0fdfa" stroke="#5eead4" />
        <text x={439} y={148} textAnchor="middle" className="fill-teal-900 font-mono text-[10px] font-bold">
          {isADom
            ? 'Father (I^A i) × Mother (i i) → 50% O-group possible!'
            : 'Father (a a) × Mother (O a) → 50% O-group possible!'}
        </text>
        <text x={439} y={168} textAnchor="middle" className="fill-slate-700 text-[8.8px]">
          {isADom
            ? 'If Father carries one recessive allele, daughter can be O.'
            : 'Even under the opposite assumption, an O child still fits!'}
        </text>
        <text x={439} y={196} textAnchor="middle" className="fill-amber-800 text-[9.5px] font-bold">
          Verdict: Insufficient Evidence! Both hypotheses fit this trio.
        </text>

        <rect x={282} y={228} width={314} height={54} rx={9} fill="#fff7ed" stroke="#fdba74" />
        <text x={439} y={247} textAnchor="middle" className="fill-amber-900 text-[8.8px] font-bold">
          Missing Evidence Needed:
        </text>
        <text x={439} y={263} textAnchor="middle" className="fill-slate-700 text-[8.2px]">
          Multi-generation families &amp; multiple crosses (real ABO also involves I^A, I^B, i).
        </text>

        <rect x={28} y={306} width={584} height={32} rx={9} fill="#f8fafc" stroke="#cbd5e1" />
        <text x={320} y={326} textAnchor="middle" className="fill-slate-600 text-[8.6px] font-semibold">
          Answer: No — one A + O → O family does NOT tell us whether A or O is dominant.
        </text>
      </LabCanvas>
    );
  }

  if (preset === 'eye') {
    const eyes = [
      { label: 'Parent 1', iris: '#451a03', sub: 'Dark Brown' },
      { label: 'Parent 2', iris: '#0284c7', sub: 'Light Blue' },
      { label: 'Child 1', iris: '#78350f', sub: 'Brown' },
      { label: 'Child 2', iris: '#a16207', sub: 'Hazel' },
    ];
    return (
      <LabCanvas showBench={false}>
        <HeaderBanner title="Human Eye Colour Case: Avoid Oversimplified Single-Gene Claims" />
        <rect x={28} y={48} width={584} height={248} rx={14} fill="#ffffff" stroke="#cbd5e1" strokeWidth={1.5} />
        {eyes.map((e, i) => (
          <g key={e.label} transform={`translate(${110 + i * 140}, 122)`}>
            <ellipse cx={0} cy={0} rx={44} ry={24} fill="#f8fafc" stroke="#64748b" strokeWidth={1.8} />
            <circle cx={0} cy={0} r={16} fill={e.iris} />
            <circle cx={0} cy={0} r={7} fill="#0f172a" />
            <circle cx={-4} cy={-4} r={2.5} fill="#ffffff" />
            <text x={0} y={42} textAnchor="middle" className="fill-slate-800 text-[9.5px] font-bold">{e.label}</text>
            <text x={0} y={56} textAnchor="middle" className="fill-slate-600 text-[8.5px]">{e.sub}</text>
          </g>
        ))}

        <rect x={54} y={200} width={532} height={80} rx={12} fill="#fff7ed" stroke="#fdba74" strokeWidth={1.5} />
        <text x={320} y={222} textAnchor="middle" className="fill-amber-900 text-[10.2px] font-bold">
          Why Can&apos;t We Reduce Eye Colour to a Simple Two-Allele Rule?
        </text>
        <text x={320} y={242} textAnchor="middle" className="fill-slate-700 text-[9px]">
          Real human eye colour spans a continuous spectrum (dark brown, hazel, green, blue) shaped by
        </text>
        <text x={320} y={258} textAnchor="middle" className="fill-slate-700 text-[9px]">
          multiple genes — a small family observation cannot prove single-gene dominance.
        </text>

        <rect x={28} y={306} width={584} height={32} rx={9} fill="#f8fafc" stroke="#cbd5e1" />
        <text x={320} y={326} textAnchor="middle" className="fill-slate-600 text-[8.6px] font-semibold">
          NCERT Guardrail: Do not reduce real human eye colour to an unsupported single-gene dominant/recessive model.
        </text>
      </LabCanvas>
    );
  }

  // Fictional dog coat colour study design
  return (
    <LabCanvas showBench={false}>
      <HeaderBanner title="Fictional Dog Coat Case: Identifying Missing Evidence & Study Design" />
      <rect x={28} y={48} width={584} height={248} rx={14} fill="#ffffff" stroke="#cbd5e1" strokeWidth={1.5} />

      {/* Fictional Observation Card */}
      <g transform="translate(52, 68)">
        <rect x={0} y={0} width={246} height={156} rx={12} fill="#f8fafc" stroke="#cbd5e1" />
        <text x={123} y={22} textAnchor="middle" className="fill-slate-800 text-[10px] font-bold">
          Observed: Black × White → 2 Black, 1 White
        </text>
        {/* Stylized dog silhouettes */}
        {[
          { x: 64, y: 66, fill: '#1e293b', lbl: 'Black' },
          { x: 182, y: 66, fill: '#f8fafc', lbl: 'White' },
        ].map((d) => (
          <g key={d.lbl} transform={`translate(${d.x}, ${d.y})`}>
            <ellipse cx={0} cy={8} rx={22} ry={12} fill={d.fill} stroke="#475569" strokeWidth={1.6} />
            <circle cx={18} cy={-4} r={9} fill={d.fill} stroke="#475569" strokeWidth={1.6} />
            <polygon points="14,-11 20,-18 22,-9" fill={d.fill} stroke="#475569" strokeWidth={1.2} />
            <text x={0} y={34} textAnchor="middle" className="fill-slate-700 text-[8.5px] font-bold">{d.lbl}</text>
          </g>
        ))}
        <text x={123} y={134} textAnchor="middle" className="fill-amber-800 text-[8.6px] font-bold">
          Small sample — parental ancestry unknown!
        </text>
      </g>

      {/* Right: Choose Evidence Study */}
      <text x={450} y={76} textAnchor="middle" className="fill-teal-800 text-[10px] font-bold">
        Select Best Next Investigation:
      </text>
      {[
        {
          id: 'small',
          t: 'A. Stop after 3 puppies & declare Black dominant',
          ok: false,
          fb: 'Insufficient! Unknown parental history & tiny sample.',
          y: 92,
        },
        {
          id: 'pedigree',
          t: 'B. Track multi-generation pedigree & larger sample',
          ok: true,
          fb: 'Correct! Larger pedigrees test ratios & multi-gene effects.',
          y: 146,
        },
      ].map((opt) => {
        const picked = studyPick === opt.id;
        return (
          <g key={opt.id} onClick={() => setStudyPick(opt.id)} style={{ cursor: 'pointer' }}>
            <rect
              x={314}
              y={opt.y}
              width={276}
              height={42}
              rx={9}
              fill={picked ? (opt.ok ? '#f0fdf4' : '#fef2f2') : '#ffffff'}
              stroke={picked ? (opt.ok ? '#16a34a' : '#dc2626') : '#cbd5e1'}
              strokeWidth={1.6}
            />
            <text x={326} y={opt.y + 25} className="fill-slate-800 text-[8.8px] font-bold">
              {opt.t}
            </text>
          </g>
        );
      })}

      <rect x={314} y={202} width={276} height={58} rx={9} fill="#f0fdfa" stroke="#5eead4" />
      <text x={452} y={226} textAnchor="middle" className="fill-teal-900 text-[8.8px] font-bold">
        {studyPick === 'pedigree'
          ? 'Correct! Multi-generation pedigrees & larger records are needed.'
          : studyPick === 'small'
            ? '3 offspring cannot prove dominance or rule out multiple genes.'
            : 'Click option A or B to evaluate evidence strength.'}
      </text>
      <text x={452} y={244} textAnchor="middle" className="fill-slate-600 text-[8px]">
        Observational pedigree analysis avoids unnecessary breeding.
      </text>

      <rect x={28} y={306} width={584} height={32} rx={9} fill="#f8fafc" stroke="#cbd5e1" />
      <text x={320} y={326} textAnchor="middle" className="fill-slate-600 text-[8.6px] font-semibold">
        Real coat colour involves multiple loci; small family observations alone cannot confirm simple dominance.
      </text>
    </LabCanvas>
  );
}

// =====================================================================
// CH08-SIM-20: Two-trait Parent Genotype Challenge (Exercise Q1)
// =====================================================================
const CANDIDATES_Q1 = [
  {
    geno: 'TTWW',
    gametes: ['TW'],
    offspring: [{ geno: 'TtWw', pheno: 'Tall Violet', tall: true, flower: 'violet', frac: '100%' }],
    matchAllViolet: true,
    matchHalfShort: false,
    note: 'Produces ONLY Tall Violet offspring — fails "~half short".',
  },
  {
    geno: 'TTww',
    gametes: ['Tw'],
    offspring: [{ geno: 'Ttww', pheno: 'Tall White', tall: true, flower: 'white', frac: '100%' }],
    matchAllViolet: false,
    matchHalfShort: false,
    note: 'Produces ONLY Tall White offspring — fails both observations.',
  },
  {
    geno: 'TtWW',
    gametes: ['TW', 'tW'],
    offspring: [
      { geno: 'TtWw', pheno: 'Tall Violet', tall: true, flower: 'violet', frac: '1/2 (50%)' },
      { geno: 'ttWw', pheno: 'Short Violet', tall: false, flower: 'violet', frac: '1/2 (50%)' },
    ],
    matchAllViolet: true,
    matchHalfShort: true,
    note: 'Expected match! All Violet (WW×ww→Ww) & ~Half Short (Tt×tt→1:1).',
  },
  {
    geno: 'TtWw',
    gametes: ['TW', 'Tw', 'tW', 'tw'],
    offspring: [
      { geno: 'TtWw', pheno: 'Tall Violet', tall: true, flower: 'violet', frac: '1/4' },
      { geno: 'Ttww', pheno: 'Tall White', tall: true, flower: 'white', frac: '1/4' },
      { geno: 'ttWw', pheno: 'Short Violet', tall: false, flower: 'violet', frac: '1/4' },
      { geno: 'ttww', pheno: 'Short White', tall: false, flower: 'white', frac: '1/4' },
    ],
    matchAllViolet: false,
    matchHalfShort: true,
    note: 'Produces ~50% White flowers too — fails "all violet".',
  },
];

export function Sim20TwoTraitParentChallenge({ preset = 'puzzle' }) {
  const [selectedGeno, setSelectedGeno] = useState('TtWW');

  if (preset === 'verify') {
    return (
      <LabCanvas showBench={false}>
        <HeaderBanner title="Verify Cross: TtWW (Tall Violet) × ttww (Short White) → 1/2 TtWw : 1/2 ttWw" />
        <rect x={28} y={48} width={584} height={248} rx={14} fill="#ffffff" stroke="#cbd5e1" strokeWidth={1.5} />

        {/* Gamete Cross Table */}
        <g transform="translate(56, 76)">
          <text x={115} y={14} textAnchor="middle" className="fill-teal-800 text-[10.5px] font-bold">
            Gamete Cross (TtWW × ttww)
          </text>
          <text x={115} y={42} textAnchor="middle" className="fill-slate-600 font-mono text-[9.5px] font-bold">
            ttww produces only: tw (100%)
          </text>

          <rect x={10} y={56} width={100} height={32} rx={8} fill="#f0fdfa" stroke="#0f766e" />
          <text x={60} y={76} textAnchor="middle" className="fill-teal-900 font-mono text-[11px] font-bold">TW (1/2)</text>

          <rect x={122} y={56} width={100} height={32} rx={8} fill="#f0fdfa" stroke="#0f766e" />
          <text x={172} y={76} textAnchor="middle" className="fill-teal-900 font-mono text-[11px] font-bold">tW (1/2)</text>

          <line x1={60} y1={88} x2={60} y2={116} stroke="#0f766e" strokeWidth={2} />
          <line x1={172} y1={88} x2={172} y2={116} stroke="#0f766e" strokeWidth={2} />

          <rect x={10} y={118} width={100} height={66} rx={10} fill="#f5f3ff" stroke="#7c3aed" strokeWidth={1.8} />
          <text x={60} y={142} textAnchor="middle" className="fill-violet-900 font-mono text-[12px] font-bold">TtWw</text>
          <text x={60} y={162} textAnchor="middle" className="fill-slate-700 text-[9px] font-bold">Tall + Violet (50%)</text>

          <rect x={122} y={118} width={100} height={66} rx={10} fill="#f5f3ff" stroke="#7c3aed" strokeWidth={1.8} />
          <text x={172} y={142} textAnchor="middle" className="fill-violet-900 font-mono text-[12px] font-bold">ttWw</text>
          <text x={172} y={162} textAnchor="middle" className="fill-slate-700 text-[9px] font-bold">Short + Violet (50%)</text>
        </g>

        {/* Visual Offspring Plants */}
        <PeaPlantSvg x={392} y={240} scale={0.9} tall flower="violet" label="1/2 Tall Violet" subLabel="TtWw" />
        <PeaPlantSvg x={516} y={240} scale={0.9} tall={false} flower="violet" label="1/2 Short Violet" subLabel="ttWw" />

        <rect x={28} y={306} width={584} height={32} rx={9} fill="#fffbeb" stroke="#fcd34d" />
        <text x={320} y={326} textAnchor="middle" className="fill-amber-900 text-[8.6px] font-bold">
          Assumptions: Complete dominance &amp; representative sample (finite all-violet sample does not mathematically prove WW).
        </text>
      </LabCanvas>
    );
  }

  const cand = CANDIDATES_Q1.find((c) => c.geno === selectedGeno) || CANDIDATES_Q1[2];

  return (
    <LabCanvas showBench={false}>
      <HeaderBanner title="NCERT Exercise Q1: Tall Violet (?) × Short White (ttww) → All Violet & ~Half Short" />

      {/* Left: Parent Cross & Candidate Buttons */}
      <rect x={28} y={46} width={230} height={254} rx={14} fill="#ffffff" stroke="#cbd5e1" strokeWidth={1.5} />
      <text x={143} y={68} textAnchor="middle" className="fill-slate-800 text-[10px] font-bold">
        Select Candidate Parent Genotype:
      </text>
      {CANDIDATES_Q1.map((c, idx) => {
        const active = c.geno === selectedGeno;
        return (
          <g
            key={c.geno}
            transform={`translate(44, ${80 + idx * 44})`}
            onClick={() => setSelectedGeno(c.geno)}
            style={{ cursor: 'pointer' }}
          >
            <rect
              x={0}
              y={0}
              width={198}
              height={36}
              rx={9}
              fill={active ? '#0f766e' : '#f8fafc'}
              stroke={active ? '#0f766e' : '#cbd5e1'}
              strokeWidth={1.6}
            />
            <text x={99} y={22} textAnchor="middle" fill={active ? '#ffffff' : '#0f172a'} className="font-mono text-[12px] font-bold">
              {c.geno} × ttww
            </text>
          </g>
        );
      })}
      <text x={143} y={272} textAnchor="middle" className="fill-slate-600 text-[8.4px] font-semibold">
        Gametes of {cand.geno}: {cand.gametes.join(', ')}
      </text>
      <text x={143} y={286} textAnchor="middle" className="fill-slate-500 text-[8px]">
        Gamete of ttww: tw
      </text>

      {/* Right: Predicted Progeny & Criterion Check */}
      <rect x={270} y={46} width={342} height={254} rx={14} fill="#ffffff" stroke={cand.matchAllViolet && cand.matchHalfShort ? '#059669' : '#cbd5e1'} strokeWidth={1.8} />
      <text x={441} y={68} textAnchor="middle" className="fill-teal-800 text-[10.5px] font-bold">
        Predicted Offspring for {cand.geno} × ttww
      </text>

      {cand.offspring.map((off, idx) => {
        const count = cand.offspring.length;
        const spacing = count === 1 ? 0 : count === 2 ? 136 : 80;
        const startX = 441 - ((count - 1) * spacing) / 2;
        return (
          <PeaPlantSvg
            key={off.geno}
            x={startX + idx * spacing}
            y={192}
            scale={count === 4 ? 0.68 : 0.82}
            tall={off.tall}
            flower={off.flower}
            label={`${off.frac}`}
            subLabel={off.geno}
          />
        );
      })}

      {/* Checkmarks */}
      <rect x={286} y={248} width={150} height={22} rx={6} fill={cand.matchAllViolet ? '#dcfce7' : '#fee2e2'} />
      <text x={361} y={263} textAnchor="middle" fill={cand.matchAllViolet ? '#15803d' : '#b91c1c'} className="text-[8.5px] font-bold">
        {cand.matchAllViolet ? '✓ All Violet Flowers' : '✗ Has White Flowers'}
      </text>

      <rect x={446} y={248} width={150} height={22} rx={6} fill={cand.matchHalfShort ? '#dcfce7' : '#fee2e2'} />
      <text x={521} y={263} textAnchor="middle" fill={cand.matchHalfShort ? '#15803d' : '#b91c1c'} className="text-[8.5px] font-bold">
        {cand.matchHalfShort ? '✓ ~Half Short Plants' : '✗ Zero Short Plants'}
      </text>

      <text x={441} y={290} textAnchor="middle" className="fill-slate-800 text-[8.8px] font-bold">
        {cand.note}
      </text>

      <rect x={28} y={308} width={584} height={30} rx={9} fill="#fffbeb" stroke="#fcd34d" />
      <text x={320} y={327} textAnchor="middle" className="fill-amber-900 text-[8.5px] font-bold">
        Exercise Assumptions: Complete dominance &amp; sufficiently large sample (finite all-violet offspring cannot prove WW absolutely).
      </text>
    </LabCanvas>
  );
}

// =====================================================================
// CH08-SIM-21: Heredity Master Simulator (Integrated Lab)
// =====================================================================
const MASTER_CHECKS = {
  variation: {
    q: 'Did warm environment create the heat-tolerant bacteria trait?',
    a: 'No — pre-existing variants survived',
    b: 'Yes — bacteria mutated on demand',
    correct: 'a',
    exp: 'Selection acts on pre-existing variation; advantage depends on conditions.',
  },
  mendel: {
    q: 'Why can two Tall pea plants produce a Short offspring?',
    a: 'Both tall parents carried masked recessive t (Tt × Tt)',
    b: 'Tall plants always lose T during growth',
    correct: 'a',
    exp: 'Tt × Tt yields expected 1 TT : 2 Tt : 1 tt (3 Tall : 1 Short).',
  },
  chromosomes: {
    q: 'Why must gametes have half the parent chromosome count?',
    a: 'So fertilisation restores constant count (not doubling)',
    b: 'Because gametes carry only maternal DNA',
    correct: 'a',
    exp: 'Half from egg + half from sperm restores pairs; sperm X/Y gives 50:50 XX/XY.',
  },
  evidence: {
    q: 'Does a single A + O → O family prove blood group A is dominant?',
    a: 'No — insufficient evidence from one small family',
    b: 'Yes — A is always shown in every child',
    correct: 'a',
    exp: 'Both hypotheses fit one trio; distinguish expected ratios from small-sample luck.',
  },
};

export function Sim21HeredityMaster({ preset = 'variation' }) {
  const [answers, setAnswers] = useState({});
  const activeKey = MASTER_CHECKS[preset] ? preset : 'variation';
  const chk = MASTER_CHECKS[activeKey];
  const picked = answers[activeKey];

  const zoneTitle =
    activeKey === 'variation'
      ? 'Zone 1: Variation & Survival Lab'
      : activeKey === 'mendel'
        ? 'Zone 2: Mendel’s Pea Garden & Crosses'
        : activeKey === 'chromosomes'
          ? 'Zone 3: Chromosome Bench & XX/XY'
          : 'Zone 4: Evidence & Probability Data Desk';

  return (
    <LabCanvas showBench={false}>
      <HeaderBanner title={`Virtual Genetics Laboratory — ${zoneTitle}`} />

      {/* Upper Visual Stage per Zone */}
      <rect x={28} y={46} width={584} height={156} rx={14} fill="#ffffff" stroke="#cbd5e1" strokeWidth={1.5} />

      {activeKey === 'variation' && (
        <g transform="translate(48, 60)">
          {/* Petri dish normal vs heat */}
          <g transform="translate(110, 68)">
            <circle cx={0} cy={0} r={46} fill="#f0fdfa" stroke="#0f766e" strokeWidth={2} />
            {[0, 1, 2, 3, 4, 5].map((i) => {
              const [px, py] = seededPoint(i, 4);
              const tolerant = i < 2;
              return (
                <ellipse
                  key={i}
                  cx={(px - 0.5) * 62}
                  cy={(py - 0.5) * 62}
                  rx={6}
                  ry={3.5}
                  fill={tolerant ? '#ea580c' : '#0284c7'}
                  className="ch01-particle-osc"
                />
              );
            })}
            <text x={0} y={60} textAnchor="middle" className="fill-slate-700 text-[9px] font-bold">
              Pre-existing Variants (Normal)
            </text>
          </g>
          <path d="M 184 68 L 244 68" stroke="#ea580c" strokeWidth={2.5} className="ch01-flow-dash" />
          <text x={214} y={58} textAnchor="middle" className="fill-amber-700 text-[8.5px] font-bold">Heat Stress</text>
          <g transform="translate(314, 68)">
            <circle cx={0} cy={0} r={46} fill="#fff7ed" stroke="#ea580c" strokeWidth={2} />
            {[0, 1, 2, 3].map((i) => {
              const [px, py] = seededPoint(i, 9);
              return (
                <ellipse
                  key={i}
                  cx={(px - 0.5) * 58}
                  cy={(py - 0.5) * 58}
                  rx={6.5}
                  ry={3.8}
                  fill="#ea580c"
                  className="ch01-particle-osc"
                />
              );
            })}
            <text x={0} y={60} textAnchor="middle" className="fill-amber-900 text-[9px] font-bold">
              Heat-Tolerant Survive &amp; Divide
            </text>
          </g>
          <g transform="translate(464, 64)">
            <rect x={-72} y={-44} width={144} height={88} rx={10} fill="#f8fafc" stroke="#cbd5e1" />
            <text x={0} y={-18} textAnchor="middle" className="fill-teal-800 text-[9.5px] font-bold">Key Takeaway</text>
            <text x={0} y={2} textAnchor="middle" className="fill-slate-700 text-[8.4px]">Copying variations +</text>
            <text x={0} y={16} textAnchor="middle" className="fill-slate-700 text-[8.4px]">sexual combinations</text>
            <text x={0} y={30} textAnchor="middle" className="fill-slate-700 text-[8.4px]">provide raw diversity.</text>
          </g>
        </g>
      )}

      {activeKey === 'mendel' && (
        <g transform="translate(48, 56)">
          <PeaPlantSvg x={62} y={104} scale={0.62} tall flower="violet" label="Tt (Tall)" />
          <text x={110} y={70} textAnchor="middle" className="fill-slate-700 text-[16px] font-bold">×</text>
          <PeaPlantSvg x={158} y={104} scale={0.62} tall flower="violet" label="Tt (Tall)" />
          <path d="M 206 66 L 244 66" stroke="#0f766e" strokeWidth={2.5} />
          <polygon points="242,61 252,66 242,71" fill="#0f766e" />
          <PeaPlantSvg x={294} y={104} scale={0.62} tall flower="violet" label="3/4 Tall (TT, Tt)" />
          <PeaPlantSvg x={378} y={104} scale={0.62} tall={false} flower="violet" label="1/4 Short (tt)" />
          <rect x={428} y={16} width={128} height={108} rx={10} fill="#f0fdfa" stroke="#5eead4" />
          <text x={492} y={40} textAnchor="middle" className="fill-teal-900 text-[9.5px] font-bold">Dihybrid (RrYy)</text>
          <text x={492} y={62} textAnchor="middle" className="fill-teal-700 font-mono text-[12px] font-bold">9 : 3 : 3 : 1</text>
          <text x={492} y={84} textAnchor="middle" className="fill-slate-600 text-[8.2px]">Unlinked loci assort</text>
          <text x={492} y={98} textAnchor="middle" className="fill-slate-600 text-[8.2px]">independently in F2.</text>
        </g>
      )}

      {activeKey === 'chromosomes' && (
        <g transform="translate(48, 58)">
          <g transform="translate(86, 66)">
            <circle cx={0} cy={0} r={34} fill="#fff1f2" stroke="#e11d48" strokeWidth={2} />
            <ChromosomeRod x={-10} y={0} height={24} width={5.5} color="#e11d48" banded />
            <ChromosomeRod x={0} y={0} height={24} width={5.5} color="#0284c7" />
            <ChromosomeRod x={10} y={0} height={16} width={5.5} color="#d97706" banded />
            <text x={0} y={50} textAnchor="middle" className="fill-slate-800 text-[8.8px] font-bold">Halved → Restored</text>
          </g>
          <g transform="translate(264, 66)">
            <rect x={-74} y={-40} width={148} height={80} rx={10} fill="#f0fdfa" stroke="#0f766e" strokeWidth={1.6} />
            <text x={0} y={-14} textAnchor="middle" className="fill-teal-900 font-mono text-[10.5px] font-bold">44 + XX / XY = 46</text>
            <text x={0} y={6} textAnchor="middle" className="fill-slate-700 text-[8.5px]">Egg (X) × Sperm (X or Y)</text>
            <text x={0} y={24} textAnchor="middle" className="fill-teal-700 text-[8.8px] font-bold">50:50 Expected Ratio</text>
          </g>
          <g transform="translate(460, 66)">
            <rect x={-78} y={-40} width={156} height={80} rx={10} fill="#fffbeb" stroke="#f59e0b" strokeWidth={1.6} />
            <text x={0} y={-14} textAnchor="middle" className="fill-amber-900 text-[9.5px] font-bold">Gene → Enzyme → Trait</text>
            <text x={0} y={6} textAnchor="middle" className="fill-slate-700 text-[8.3px]">Some reptiles &amp; snails</text>
            <text x={0} y={22} textAnchor="middle" className="fill-slate-700 text-[8.3px]">use environmental cues.</text>
          </g>
        </g>
      )}

      {activeKey === 'evidence' && (
        <g transform="translate(48, 58)">
          <rect x={16} y={14} width={166} height={106} rx={10} fill="#f0fdfa" stroke="#0f766e" strokeWidth={1.5} />
          <text x={99} y={38} textAnchor="middle" className="fill-teal-900 text-[9.5px] font-bold">Fig. 8.5 (556 Seeds)</text>
          <text x={99} y={58} textAnchor="middle" className="fill-slate-700 font-mono text-[9px] font-bold">315 : 108 : 101 : 32</text>
          <text x={99} y={76} textAnchor="middle" className="fill-teal-700 font-mono text-[8.5px]">Exp: 312.75 : 104.25...</text>
          <text x={99} y={98} textAnchor="middle" className="fill-slate-600 text-[8px]">Small deviations normal</text>

          <rect x={198} y={14} width={166} height={106} rx={10} fill="#fff7ed" stroke="#ea580c" strokeWidth={1.5} />
          <text x={281} y={38} textAnchor="middle" className="fill-amber-900 text-[9.5px] font-bold">Blood A + O → O</text>
          <text x={281} y={58} textAnchor="middle" className="fill-slate-700 text-[8.4px]">1 family cannot prove</text>
          <text x={281} y={74} textAnchor="middle" className="fill-slate-700 text-[8.4px]">simple dominance;</text>
          <text x={281} y={92} textAnchor="middle" className="fill-amber-800 text-[8.4px] font-bold">need larger pedigrees.</text>

          <rect x={380} y={14} width={166} height={106} rx={10} fill="#f5f3ff" stroke="#7c3aed" strokeWidth={1.5} />
          <text x={463} y={38} textAnchor="middle" className="fill-violet-900 text-[9.5px] font-bold">Exercise Q1: TtWW</text>
          <text x={463} y={58} textAnchor="middle" className="fill-slate-700 text-[8.4px]">All Violet (WW) +</text>
          <text x={463} y={74} textAnchor="middle" className="fill-slate-700 text-[8.4px]">~Half Short (Tt)</text>
          <text x={463} y={92} textAnchor="middle" className="fill-violet-800 text-[8.4px] font-bold">under dominance model.</text>
        </g>
      )}

      {/* Lower Interactive Reasoning Desk */}
      <rect x={28} y={214} width={584} height={126} rx={14} fill="#ffffff" stroke="#0f766e" strokeWidth={1.6} />
      <text x={320} y={236} textAnchor="middle" className="fill-slate-900 text-[10.5px] font-bold">
        Reasoning Check: {chk.q}
      </text>

      {[
        { k: 'a', text: chk.a, x: 46 },
        { k: 'b', text: chk.b, x: 328 },
      ].map((opt) => {
        const isPicked = picked === opt.k;
        const isOk = opt.k === chk.correct;
        return (
          <g
            key={opt.k}
            onClick={() => setAnswers((prev) => ({ ...prev, [activeKey]: opt.k }))}
            style={{ cursor: 'pointer' }}
          >
            <rect
              x={opt.x}
              y={248}
              width={266}
              height={36}
              rx={9}
              fill={isPicked ? (isOk ? '#dcfce7' : '#fee2e2') : '#f8fafc'}
              stroke={isPicked ? (isOk ? '#16a34a' : '#dc2626') : '#cbd5e1'}
              strokeWidth={1.6}
            />
            <text x={opt.x + 133} y={270} textAnchor="middle" className="fill-slate-800 text-[8.8px] font-bold">
              {opt.text}
            </text>
          </g>
        );
      })}

      <rect x={46} y={294} width={548} height={32} rx={8} fill="#f0fdfa" stroke="#99f6e4" />
      <text x={320} y={314} textAnchor="middle" className="fill-teal-900 text-[8.8px] font-bold">
        {picked ? (picked === chk.correct ? `✓ ${chk.exp}` : `Retry — Hint: ${chk.exp}`) : 'Select an answer above to test your Chapter 8 reasoning (retries allowed).'}
      </text>
    </LabCanvas>
  );
}
