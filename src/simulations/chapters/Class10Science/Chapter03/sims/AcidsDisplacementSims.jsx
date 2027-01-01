import {
  BubbleStream,
  IonBadge,
  LabCanvas,
  TestTube,
  Thermometer,
  ZoomInset,
} from '../../Chapter01/sims/LabPrimitives';
import { clamp01, lerp, lerpColor } from '../../Chapter01/sims/labMath';

// CH03-SIM-09: Metals & Acids Comparison with Exceptions (Activity 3.11)
export function Sim09MetalsAcids({ preset, values }) {
  const k = clamp01((values.progress ?? 70) / 100);

  if (preset === 'hcl_compare') {
    const metals = [
      { sym: 'Mg', x: 52, rate: 1.0, col: '#e2e8f0', tag: 'Fastest' },
      { sym: 'Al', x: 144, rate: 0.72, col: '#cbd5e1', tag: 'Fast' },
      { sym: 'Zn', x: 236, rate: 0.48, col: '#94a3b8', tag: 'Mod.' },
      { sym: 'Fe', x: 328, rate: 0.24, col: '#64748b', tag: 'Slow' },
      { sym: 'Cu', x: 420, rate: 0, col: '#d97706', tag: 'None' },
    ];
    return (
      <LabCanvas>
        {/* Grounded test-tube rack holding all 5 tubes on bench y=322 */}
        <line x1="46" y1="264" x2="46" y2="322" stroke="#475569" strokeWidth="4" />
        <line x1="478" y1="264" x2="478" y2="322" stroke="#475569" strokeWidth="4" />
        <rect x="42" y="256" width="440" height="9" rx="3" fill="#64748b" />
        {metals.map((m) => (
          <g key={m.sym}>
            <rect x={m.x} y="66" width="52" height="22" rx="11" fill="#f8fafc" stroke="#cbd5e1" />
            <text x={m.x + 26} y="80" textAnchor="middle" className="fill-slate-700 font-mono text-[9.5px] font-bold">
              {m.tag}
            </text>
            <TestTube x={m.x} y={110} w={52} h={184} fillRatio={0.62} liquidColor="#bae6fd" ticks>
              <rect x="16" y="148" width="20" height="14" rx="3" fill={m.col} stroke="#334155" />
              <BubbleStream x={8} y={82} width={36} height={72} intensity={k * m.rate} />
            </TestTube>
            <text x={m.x + 26} y="342" textAnchor="middle" className="fill-slate-700 text-[12px] font-semibold">
              {m.sym}
            </text>
          </g>
        ))}
        <Thermometer x={552} y={136} level={0.22 + k * 0.58} showTicks={false} label="Exothermic" />
      </LabCanvas>
    );
  }

  const cfg = {
    hno3_exc: {
      title: 'Metals + HNO₃ (Oxidising Acid)',
      sub: 'H₂ gets oxidised to H₂O; forms NO / NO₂',
      col: '#fef3c7',
      bubbles: 0.25,
      bubbleCol: '#f97316',
    },
    hno3_mg_mn: {
      title: 'Mg / Mn + Very Dil. HNO₃',
      sub: 'Exception: Evolves H₂(g)↑',
      col: '#bae6fd',
      bubbles: 0.75,
      bubbleCol: '#ffffff',
    },
    aqua_regia: {
      title: 'Aqua Regia (3 HCl : 1 HNO₃)',
      sub: 'Dissolves Gold (Virtual Conceptual View)',
      col: '#fde047',
      bubbles: 0.3,
      bubbleCol: '#f59e0b',
    },
  }[preset || 'hno3_exc'];

  return (
    <LabCanvas>
      {/* Test-tube rack posts grounded on bench */}
      <line x1="72" y1="264" x2="72" y2="322" stroke="#475569" strokeWidth="4" />
      <line x1="296" y1="264" x2="296" y2="322" stroke="#475569" strokeWidth="4" />
      <rect x="68" y="256" width="232" height="9" rx="3" fill="#64748b" />

      <TestTube x={174} y={114} w={64} h={188} fillRatio={0.62} liquidColor={cfg.col} ticks>
        <circle cx="32" cy="154" r="10" fill={preset === 'aqua_regia' ? '#facc15' : '#94a3b8'} stroke="#475569" />
        <BubbleStream x={10} y={80} width={44} height={74} intensity={k * cfg.bubbles} color={cfg.bubbleCol} />
      </TestTube>
      <text x="206" y="342" textAnchor="middle" className="fill-slate-700 text-[12px] font-semibold">
        {cfg.title}
      </text>

      <g transform="translate(332, 128)">
        <rect x="0" y="0" width="256" height="114" rx="14" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
        <text x="128" y="38" textAnchor="middle" className="fill-teal-800 text-[12px] font-bold">
          {cfg.title}
        </text>
        <text x="128" y="68" textAnchor="middle" className="fill-slate-700 font-mono text-[10.5px] font-semibold">
          {cfg.sub}
        </text>
        <text x="128" y="94" textAnchor="middle" className="fill-slate-400 text-[10px]">
          Virtual-only conceptual model
        </text>
      </g>
    </LabCanvas>
  );
}

// CH03-SIM-10: Metal Displacement Lab (Activity 3.12; Fig. 3.4)
export function Sim10Displacement({ preset, values }) {
  const k = clamp01((values.time ?? 65) / 100);
  const cfg = {
    fe_cuso4: { reacts: true, metalCol: '#64748b', startSol: '#0284c7', endSol: '#86efac', label: 'Test: Fe in CuSO₄(aq)', inIon: 'Cu²⁺', outIon: 'Fe²⁺' },
    cu_feso4: { reacts: false, metalCol: '#d97706', startSol: '#86efac', endSol: '#86efac', label: 'Test: Cu in FeSO₄(aq)', inIon: 'Fe²⁺', outIon: 'Fe²⁺' },
    zn_cuso4: { reacts: true, metalCol: '#94a3b8', startSol: '#0284c7', endSol: '#e0f2fe', label: 'Test: Zn in CuSO₄(aq)', inIon: 'Cu²⁺', outIon: 'Zn²⁺' },
    cu_znso4: { reacts: false, metalCol: '#d97706', startSol: '#e0f2fe', endSol: '#e0f2fe', label: 'Test: Cu in ZnSO₄(aq)', inIon: 'Zn²⁺', outIon: 'Zn²⁺' },
  }[preset || 'fe_cuso4'];

  const solCol = cfg.reacts ? lerpColor(cfg.startSol, cfg.endSol, k) : cfg.startSol;
  const depositCol = cfg.reacts ? lerpColor(cfg.metalCol, '#b45309', k) : cfg.metalCol;

  return (
    <LabCanvas>
      {/* Grounded 2-tube rack on bench y=322 */}
      <line x1="70" y1="264" x2="70" y2="322" stroke="#475569" strokeWidth="4" />
      <line x1="298" y1="264" x2="298" y2="322" stroke="#475569" strokeWidth="4" />
      <rect x="66" y="256" width="236" height="9" rx="3" fill="#64748b" />

      {/* Untreated Control Strip/Nail on left for clear colour reference */}
      <TestTube x={84} y={114} w={60} h={188} fillRatio={0.62} liquidColor={cfg.startSol} ticks>
        <rect x="24" y="-8" width="12" height="160" rx="3" fill={cfg.metalCol} stroke="#334155" strokeWidth="1.1" />
      </TestTube>
      <text x="114" y="342" textAnchor="middle" className="fill-slate-600 text-[11.5px] font-semibold">
        Initial Control
      </text>

      {/* Active Reaction Test Tube */}
      <TestTube x={208} y={106} w={74} h={196} fillRatio={0.62} liquidColor={solCol} ticks>
        <line x1="37" y1="-26" x2="37" y2="-10" stroke="#94a3b8" strokeWidth="2" />
        <rect x="30" y="-12" width="14" height="94" rx="3" fill={cfg.metalCol} stroke="#334155" strokeWidth="1.2" />
        <rect x="29" y="82" width="16" height="92" rx="4" fill={depositCol} stroke="#334155" strokeWidth="1.2" />
      </TestTube>
      <text x="245" y="342" textAnchor="middle" className="fill-slate-700 text-[11.5px] font-semibold">
        {cfg.label}
      </text>

      <ZoomInset
        x={474}
        y={162}
        r={82}
        title={cfg.reacts ? '2e⁻ Transfer ✓' : 'No Displacement'}
        borderColor={cfg.reacts ? '#b45309' : '#64748b'}
        targetX={248}
        targetY={232}
      >
        {cfg.reacts ? (
          <g>
            <IonBadge x={-26} y={-8} symbol={cfg.outIon} r={15} color="#0f766e" bgColor="#ccfbf1" textColor="#115e59" />
            <IonBadge x={26} y={12} symbol="Cu(s)" r={15} color="#b45309" bgColor="#fef3c7" textColor="#78350f" />
            <text x="0" y="46" textAnchor="middle" className="fill-slate-600 text-[9.5px] font-bold">
              Cu plated on immersed surface
            </text>
          </g>
        ) : (
          <g>
            <IonBadge x={0} y={-8} symbol={cfg.inIon} r={16} color="#0284c7" bgColor="#e0f2fe" textColor="#0c4a6e" />
            <text x="0" y="34" textAnchor="middle" className="fill-slate-600 text-[10px] font-bold">
              Less reactive: cannot displace
            </text>
          </g>
        )}
      </ZoomInset>
    </LabCanvas>
  );
}

// CH03-SIM-11: Reactivity Series Explorer (Table 3.2)
const SERIES = [
  { sym: 'K', name: 'Potassium', tier: 'High', water: 'Cold Water (Violent)' },
  { sym: 'Na', name: 'Sodium', tier: 'High', water: 'Cold Water (Violent)' },
  { sym: 'Ca', name: 'Calcium', tier: 'High', water: 'Cold Water (Floats)' },
  { sym: 'Mg', name: 'Magnesium', tier: 'High', water: 'Hot Water' },
  { sym: 'Al', name: 'Aluminium', tier: 'High', water: 'Steam Only' },
  { sym: 'Zn', name: 'Zinc', tier: 'Middle', water: 'Steam Only' },
  { sym: 'Fe', name: 'Iron', tier: 'Middle', water: 'Steam Only' },
  { sym: 'Pb', name: 'Lead', tier: 'Middle', water: 'Minimal' },
  { sym: 'Cu', name: 'Copper', tier: 'Low', water: 'No Reaction' },
  { sym: 'Hg', name: 'Mercury', tier: 'Low', water: 'No Reaction' },
  { sym: 'Ag', name: 'Silver', tier: 'Low', water: 'No Reaction' },
  { sym: 'Au', name: 'Gold', tier: 'Low', water: 'No Reaction' },
];

export function Sim11ReactivitySeries({ values }) {
  const idx = Math.round(values.rankIndex ?? 5);
  const selected = SERIES[idx] || SERIES[5];
  const aboveH = idx <= 7;

  return (
    <LabCanvas showBench={false}>
      <text x="196" y="36" textAnchor="middle" className="fill-slate-700 text-[12px] font-bold">
        NCERT Activity Series (Highest → Lowest)
      </text>

      {SERIES.map((el, i) => {
        const yPos = 52 + i * 23;
        const barW = lerp(196, 66, i / 11);
        const active = i === idx;
        return (
          <g key={el.sym} transform={`translate(76, ${yPos})`}>
            <rect
              x="0"
              y="0"
              width={barW}
              height="18"
              rx="5"
              fill={active ? '#0f766e' : i <= 7 ? '#ccfbf1' : '#fef3c7'}
              stroke={active ? '#134e4a' : '#cbd5e1'}
              strokeWidth={active ? 2 : 1}
            />
            <text x="12" y="13" className={`font-mono text-[10.5px] font-bold ${active ? 'fill-white' : 'fill-slate-800'}`}>
              {el.sym} · {el.name}
            </text>
            {i === 7 && (
              <g transform="translate(210, 12)">
                <line x1="-216" y1="9" x2="40" y2="9" stroke="#dc2626" strokeWidth="1.5" strokeDasharray="4 3" />
                <text x="48" y="12" className="fill-rose-700 font-mono text-[10px] font-bold">
                  [H] Reference
                </text>
              </g>
            )}
          </g>
        );
      })}

      <g transform="translate(384, 92)">
        <rect x="0" y="0" width="222" height="176" rx="16" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
        <text x="111" y="34" textAnchor="middle" className="fill-teal-800 font-mono text-[15px] font-bold">
          {selected.sym} ({selected.name})
        </text>
        <text x="111" y="58" textAnchor="middle" className="fill-slate-600 text-[11px] font-semibold">
          Tier: {selected.tier} Reactivity
        </text>
        <text x="111" y="82" textAnchor="middle" className="fill-sky-700 font-mono text-[10.5px] font-bold">
          Water: {selected.water}
        </text>
        <rect x="18" y="98" width="186" height="58" rx="10" fill={aboveH ? '#ecfdf5' : '#fff1f2'} stroke={aboveH ? '#10b981' : '#fda4af'} />
        <text x="111" y="120" textAnchor="middle" className={`text-[10.5px] font-bold ${aboveH ? 'fill-emerald-800' : 'fill-rose-700'}`}>
          {aboveH ? '✓ Above [H]: Displaces H₂' : '✕ Below [H]: No H₂ with HCl'}
        </text>
        <text x="111" y="140" textAnchor="middle" className="fill-slate-600 text-[9.5px]">
          {idx < 8 ? `✓ Displaces Cu²⁺ from CuSO₄` : '✕ Cannot displace Cu²⁺'}
        </text>
      </g>
    </LabCanvas>
  );
}
