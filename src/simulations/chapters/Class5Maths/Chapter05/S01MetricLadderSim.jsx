import { useState } from 'react';
import {
  AlertTriangle,
  ArrowLeftRight,
  CheckCircle2,
  Layers,
  PackageCheck,
  Ruler,
  Ungroup,
} from 'lucide-react';
import { LabShell, Pill, Scene, SliderControl } from '../../Class6Maths/Chapter01/sims/MathUI';
import { CoachTip, HankyProp, KidFigure, PhoneProp } from './Ch05Art';
import {
  MIXED_TRAY_PRESETS,
  SILLY_UNIT_ITEMS,
  fmtIN,
  fmtMixedLength,
} from './ch05Configs';

const TABS = [
  { id: 'silly', label: 'Silly Units' },
  { id: 'srs', label: 'Sari, Rods & Statues' },
  { id: 'ladder', label: 'Step Ladder' },
  { id: 'trays', label: 'Mixed Trays' },
];

const LADDER_PAIRS = [
  { id: 'cm-mm', label: 'cm ↔ mm', big: 'cm', small: 'mm', factor: 10, defaultVal: 7 },
  { id: 'm-cm', label: 'm ↔ cm', big: 'm', small: 'cm', factor: 100, defaultVal: 4 },
  { id: 'km-m', label: 'km ↔ m', big: 'km', small: 'm', factor: 1000, defaultVal: 9 },
];

const STATUES = [
  { id: 's91', label: '91 m', m: 91, fill: '#94a3b8', stroke: '#475569', note: 'Textbook example' },
  { id: 's93', label: '93 m', m: 93, fill: '#0d9488', stroke: '#0f766e', note: 'Textbook example' },
  { id: 's182', label: '182 m', m: 182, fill: '#d97706', stroke: '#b45309', note: 'Textbook example' },
];

function StatueSilhouette({ x, baseY, heightPx, fill, stroke, opacity = 1, dashed = false }) {
  const w = Math.max(22, heightPx * 0.2);
  const headR = Math.max(5.5, w * 0.24);
  const plinthH = Math.max(10, heightPx * 0.14);
  const bodyTop = baseY - heightPx + headR * 2.2;
  const bodyBottom = baseY - plinthH;
  const bodyH = Math.max(12, bodyBottom - bodyTop);
  return (
    <g opacity={opacity}>
      {/* Plinth */}
      <rect
        x={x - w * 0.72}
        y={bodyBottom}
        width={w * 1.44}
        height={plinthH}
        rx="2"
        fill={fill}
        stroke={stroke}
        strokeWidth="1.4"
        strokeDasharray={dashed ? '4 3' : undefined}
      />
      {/* Robe / body */}
      <path
        d={`M ${x - w * 0.42} ${bodyBottom} L ${x - w * 0.34} ${bodyTop + bodyH * 0.18} L ${x - w * 0.56} ${bodyTop + bodyH * 0.32} L ${x - w * 0.44} ${bodyTop + bodyH * 0.38} L ${x - w * 0.28} ${bodyTop + bodyH * 0.26} L ${x - w * 0.28} ${bodyTop} L ${x + w * 0.28} ${bodyTop} L ${x + w * 0.28} ${bodyTop + bodyH * 0.26} L ${x + w * 0.44} ${bodyTop + bodyH * 0.38} L ${x + w * 0.56} ${bodyTop + bodyH * 0.32} L ${x + w * 0.34} ${bodyTop + bodyH * 0.18} L ${x + w * 0.42} ${bodyBottom} Z`}
        fill={fill}
        stroke={stroke}
        strokeWidth="1.3"
        strokeLinejoin="round"
        strokeDasharray={dashed ? '4 3' : undefined}
      />
      {/* Head */}
      <circle
        cx={x}
        cy={baseY - heightPx + headR + 1}
        r={headR}
        fill={fill}
        stroke={stroke}
        strokeWidth="1.3"
        strokeDasharray={dashed ? '4 3' : undefined}
      />
    </g>
  );
}

function BuildingSilhouette({ x, baseY, width = 96, height = 148 }) {
  const floors = 3;
  const floorH = height / floors;
  return (
    <g>
      <rect
        x={x}
        y={baseY - height}
        width={width}
        height={height}
        rx="3"
        fill="#e2e8f0"
        stroke="#64748b"
        strokeWidth="1.5"
      />
      {/* Roof lip */}
      <rect x={x - 5} y={baseY - height - 6} width={width + 10} height="8" rx="2" fill="#94a3b8" />
      {[0, 1, 2].map((f) => {
        const wy = baseY - (f + 1) * floorH + 14;
        return (
          <g key={f}>
            <line
              x1={x}
              y1={baseY - f * floorH}
              x2={x + width}
              y2={baseY - f * floorH}
              stroke="#94a3b8"
              strokeWidth="1"
            />
            {[0, 1, 2].map((c) => (
              <rect
                key={c}
                x={x + 13 + c * 26}
                y={wy}
                width="18"
                height="20"
                rx="2"
                fill="#bae6fd"
                stroke="#64748b"
                strokeWidth="1"
              />
            ))}
          </g>
        );
      })}
      <text
        x={x + width / 2}
        y={baseY - height - 12}
        textAnchor="middle"
        fontSize="11"
        fontWeight="700"
        fill="#475569"
      >
        3-storey building
      </text>
    </g>
  );
}

function SillyUnitsTab() {
  const [itemId, setItemId] = useState(SILLY_UNIT_ITEMS[0].id);
  const [choice, setChoice] = useState(null); // null | 'good' | 'silly'

  const item = SILLY_UNIT_ITEMS.find((i) => i.id === itemId) || SILLY_UNIT_ITEMS[0];

  // Vary button order deterministically so kids read the unit instead of clicking left
  const options =
    item.id === 'hanky'
      ? [
          { key: 'silly', label: item.silly.label },
          { key: 'good', label: item.good.label },
        ]
      : item.id === 'well'
      ? [
          { key: 'silly', label: item.silly.label },
          { key: 'good', label: item.good.label },
        ]
      : [
          { key: 'good', label: item.good.label },
          { key: 'silly', label: item.silly.label },
        ];

  const handleItem = (id) => {
    setItemId(id);
    setChoice(null);
  };

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center justify-center gap-2">
        {SILLY_UNIT_ITEMS.map((it) => (
          <Pill key={it.id} active={it.id === itemId} onClick={() => handleItem(it.id)}>
            {it.name}
          </Pill>
        ))}
        <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[11px] font-semibold text-slate-600">
          Textbook examples
        </span>
      </div>

      <Scene className="p-2 sm:p-3">
        <svg viewBox="0 0 640 270" className="h-auto w-full select-none" role="img" aria-label={`${item.name} unit comparison`}>
          {item.id === 'phone' && (
            <>
              <rect x="0" y="0" width="640" height="225" fill="#f0fdfa" />
              <rect x="0" y="225" width="640" height="45" fill="#e2e8f0" />
              <line x1="0" y1="225" x2="640" y2="225" stroke="#94a3b8" strokeWidth="2" />

              {choice === 'silly' ? (
                <>
                  <BuildingSilhouette x={410} baseY={225} width={96} height={150} />
                  <KidFigure x={150} y={225} height={54} label="Child reference height" />
                  <text x="150" y="246" textAnchor="middle" fontSize="11" fontWeight="700" fill="#334155">
                    Child (~1.3 m)
                  </text>
                  <PhoneProp x={295} y={225} scale={3.4} />
                  <line x1="238" y1="42" x2="238" y2="225" stroke="#d97706" strokeWidth="2" strokeDasharray="5 3" />
                  <rect x="192" y="18" width="206" height="22" rx="11" fill="#fef3c7" stroke="#f59e0b" strokeWidth="1.2" />
                  <text x="295" y="33" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#92400e">
                    13 m — taller than 3 storeys!
                  </text>
                </>
              ) : (
                <>
                  <KidFigure x={215} y={225} height={116} label="Child holding mobile phone" />
                  <text x="215" y="247" textAnchor="middle" fontSize="11" fontWeight="700" fill="#334155">
                    Child
                  </text>
                  {/* Realistic tiny phone near hand */}
                  <PhoneProp x={244} y={160} scale={0.34} />
                  {/* Friendly magnifier card showing exact phone */}
                  <line x1="252" y1="148" x2="352" y2="115" stroke="#0d9488" strokeWidth="1.5" strokeDasharray="4 3" />
                  <rect
                    x="340"
                    y="62"
                    width="190"
                    height="120"
                    rx="16"
                    fill="#ffffff"
                    stroke={choice === 'good' ? '#10b981' : '#94a3b8'}
                    strokeWidth="2.2"
                  />
                  <PhoneProp x={435} y={156} scale={1.15} />
                  <text
                    x="435"
                    y="82"
                    textAnchor="middle"
                    fontSize="12"
                    fontWeight="800"
                    fill={choice === 'good' ? '#047857' : '#475569'}
                  >
                    {choice === 'good' ? 'Fits in your hand: 13 cm' : 'Which unit fits a phone?'}
                  </text>
                  <text x="435" y="172" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="#64748b">
                    13 cm ≈ hand length
                  </text>
                </>
              )}
            </>
          )}

          {item.id === 'hanky' && (
            <>
              <rect x="0" y="0" width="640" height="225" fill="#f8fafc" />
              <rect x="0" y="225" width="640" height="45" fill="#dcfce7" />
              <line x1="0" y1="225" x2="640" y2="225" stroke="#4ade80" strokeWidth="2" />

              {choice === 'silly' ? (
                <>
                  {/* Mini playground outline behind the giant hanky */}
                  <rect x="195" y="155" width="360" height="70" rx="8" fill="#bbf7d0" stroke="#16a34a" strokeWidth="1.6" strokeDasharray="6 4" />
                  <text x="545" y="246" textAnchor="end" fontSize="11" fontWeight="700" fill="#166534">
                    Whole playground field
                  </text>
                  {/* Goal posts */}
                  <path d="M 210 225 L 210 185 L 222 185" fill="none" stroke="#475569" strokeWidth="2" />
                  <path d="M 540 225 L 540 185 L 528 185" fill="none" stroke="#475569" strokeWidth="2" />
                  <HankyProp x={375} y={214} scale={3.6} />
                  <KidFigure x={120} y={225} height={54} label="Child reference height" />
                  <text x="120" y="246" textAnchor="middle" fontSize="11" fontWeight="700" fill="#334155">
                    Child
                  </text>
                  <rect x="260" y="14" width="230" height="22" rx="11" fill="#fef3c7" stroke="#f59e0b" strokeWidth="1.2" />
                  <text x="375" y="29" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#92400e">
                    40 m — covers a playground!
                  </text>
                </>
              ) : (
                <>
                  <KidFigure x={220} y={225} height={118} label="Child with pocket handkerchief" />
                  <text x="220" y="247" textAnchor="middle" fontSize="11" fontWeight="700" fill="#334155">
                    Child
                  </text>
                  <HankyProp x={256} y={176} scale={0.44} />
                  <line x1="268" y1="162" x2="352" y2="122" stroke="#0d9488" strokeWidth="1.5" strokeDasharray="4 3" />
                  <rect
                    x="352"
                    y="62"
                    width="172"
                    height="122"
                    rx="16"
                    fill="#ffffff"
                    stroke={choice === 'good' ? '#10b981' : '#94a3b8'}
                    strokeWidth="2.2"
                  />
                  <HankyProp x={438} y={156} scale={1.15} />
                  <text
                    x="438"
                    y="82"
                    textAnchor="middle"
                    fontSize="12"
                    fontWeight="800"
                    fill={choice === 'good' ? '#047857' : '#475569'}
                  >
                    {choice === 'good' ? 'Pocket-sized: 40 cm' : 'Which unit fits a hanky?'}
                  </text>
                  <text x="438" y="174" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="#64748b">
                    40 cm folds into a pocket
                  </text>
                </>
              )}
            </>
          )}

          {item.id === 'well' && (
            <>
              {/* Sky */}
              <rect x="0" y="0" width="640" height="92" fill="#e0f2fe" />
              {/* Grass & earth cutaway */}
              <rect x="0" y="92" width="640" height="10" fill="#4ade80" />
              <rect x="0" y="102" width="640" height="168" fill="#d6b48c" />
              <line x1="0" y1="92" x2="640" y2="92" stroke="#15803d" strokeWidth="2" />
              {/* Ground strata lines */}
              <line x1="0" y1="150" x2="640" y2="150" stroke="#b08968" strokeWidth="1" strokeDasharray="6 6" opacity="0.6" />
              <line x1="0" y1="205" x2="640" y2="205" stroke="#9c6644" strokeWidth="1" strokeDasharray="6 6" opacity="0.6" />

              {/* Child standing on ground beside well */}
              <KidFigure x={215} y={92} height={58} label="Child standing beside well" />
              <text x="215" y="28" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0f172a">
                Ground level (0)
              </text>

              {/* Well stone rim */}
              <rect x="332" y="76" width="96" height="16" rx="3" fill="#94a3b8" stroke="#475569" strokeWidth="1.5" />
              {/* Pulley frame */}
              <path d="M 340 76 L 340 42 L 420 42 L 420 76" fill="none" stroke="#78350f" strokeWidth="3.5" />
              <circle cx="380" cy="48" r="7" fill="#64748b" stroke="#334155" strokeWidth="1.4" />

              {choice === 'silly' ? (
                <>
                  {/* Knee-deep tiny 50 cm bucket-well */}
                  <rect x="342" y="92" width="76" height="26" fill="#38bdf8" stroke="#334155" strokeWidth="1.5" />
                  <rect x="342" y="92" width="76" height="8" fill="#cbd5e1" opacity="0.55" />
                  {/* Rope down into tiny puddle */}
                  <line x1="380" y1="55" x2="380" y2="108" stroke="#78350f" strokeWidth="2" />
                  <rect x="372" y="102" width="16" height="12" rx="2" fill="#b45309" />
                  {/* Knee-height comparison dashed line from kid */}
                  <line x1="215" y1="76" x2="295" y2="76" stroke="#b45309" strokeWidth="1.5" strokeDasharray="3 3" />
                  <rect x="442" y="96" width="174" height="28" rx="10" fill="#fef3c7" stroke="#f59e0b" strokeWidth="1.5" />
                  <text x="529" y="114" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#92400e">
                    50 cm = knee-deep bucket!
                  </text>
                </>
              ) : (
                <>
                  {/* Deep underground brick shaft (50 m) */}
                  <rect x="342" y="92" width="76" height="158" fill="#1e293b" stroke="#334155" strokeWidth="1.8" />
                  <rect x="342" y="212" width="76" height="38" fill="#0284c7" />
                  <ellipse cx="380" cy="212" rx="38" ry="5" fill="#38bdf8" opacity="0.8" />
                  {/* Brick courses */}
                  {[110, 128, 146, 164, 182, 200].map((by) => (
                    <line key={by} x1="342" y1={by} x2="418" y2={by} stroke="#475569" strokeWidth="1" opacity="0.6" />
                  ))}
                  {/* Long rope & bucket */}
                  <line x1="380" y1="55" x2="380" y2="210" stroke="#fde68a" strokeWidth="1.8" strokeDasharray="4 2" />
                  <rect x="372" y="206" width="16" height="13" rx="2" fill="#f59e0b" />
                  {/* Depth arrow */}
                  <line x1="442" y1="96" x2="442" y2="246" stroke={choice === 'good' ? '#047857' : '#475569'} strokeWidth="2.5" />
                  <polygon points="442,250 436,238 448,238" fill={choice === 'good' ? '#047857' : '#475569'} />
                  <rect
                    x="456"
                    y="152"
                    width="156"
                    height="36"
                    rx="10"
                    fill={choice === 'good' ? '#ecfdf5' : '#ffffff'}
                    stroke={choice === 'good' ? '#10b981' : '#94a3b8'}
                    strokeWidth="1.5"
                  />
                  <text
                    x="534"
                    y="168"
                    textAnchor="middle"
                    fontSize="12"
                    fontWeight="800"
                    fill={choice === 'good' ? '#047857' : '#334155'}
                  >
                    {choice === 'good' ? '50 m deep shaft!' : 'How deep is a well?'}
                  </text>
                  <text x="534" y="182" textAnchor="middle" fontSize="10" fontWeight="600" fill="#64748b">
                    goes deep underground
                  </text>
                </>
              )}
            </>
          )}
        </svg>
      </Scene>

      <div className="grid grid-cols-2 gap-3">
        {options.map((opt) => {
          const picked = choice === opt.key;
          const isGood = opt.key === 'good';
          const cls = picked
            ? isGood
              ? 'border-emerald-500 bg-emerald-50 text-emerald-950 ring-2 ring-emerald-200'
              : 'border-amber-500 bg-amber-50 text-amber-950 ring-2 ring-amber-200'
            : 'border-slate-200 bg-white text-slate-800 hover:border-teal-400 hover:bg-teal-50/40';
          return (
            <button
              key={opt.key}
              type="button"
              onClick={() => setChoice(opt.key)}
              className={`flex min-h-[54px] cursor-pointer items-center justify-center gap-2 rounded-2xl border-2 px-4 py-3 text-base font-extrabold transition-all sm:text-lg ${cls}`}
            >
              {picked && isGood && <CheckCircle2 className="h-5 w-5 text-emerald-600" aria-hidden="true" />}
              {picked && !isGood && <AlertTriangle className="h-5 w-5 text-amber-600" aria-hidden="true" />}
              <span className="font-mono tabular-nums">{opt.label}</span>
            </button>
          );
        })}
      </div>

      {choice && (
        <CoachTip
          tone={choice === 'good' ? 'aha' : 'oops'}
          title={choice === 'good' ? 'Good unit' : 'Oops'}
        >
          {choice === 'good' ? item.goodNote : item.sillyNote}
        </CoachTip>
      )}
    </div>
  );
}

function SariRodsStatuesTab() {
  const [sub, setSub] = useState('sari'); // 'sari' | 'rods' | 'statues'

  // Sari state
  const [sariCm, setSariCm] = useState(204);
  const [sariMixed, setSariMixed] = useState(false);

  // Rods state
  const [rodView, setRodView] = useState('compare'); // 'compare' | 'regroup'
  const [rodTrap, setRodTrap] = useState(false);

  // Statues state
  const [statueCompare, setStatueCompare] = useState('diff-182-93'); // 'diff-182-93' | 'diff-93-91' | 'double-91'

  const sariX0 = 56;
  const sariScale = 0.88; // 600 cm = 528 px
  const sariW = sariCm * sariScale;

  const rodX0 = 60;
  const rodScale = 0.96; // 550 cm = 528 px

  const stBaseY = 232;
  const stScale = 1.02; // 182 m ≈ 186 px

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center justify-center gap-2">
        <Pill active={sub === 'sari'} onClick={() => setSub('sari')}>
          Sari Loom
        </Pill>
        <Pill active={sub === 'rods'} onClick={() => setSub('rods')}>
          Rods
        </Pill>
        <Pill active={sub === 'statues'} onClick={() => setSub('statues')}>
          Statues
        </Pill>
      </div>

      {sub === 'sari' && (
        <>
          <div className="flex flex-wrap items-center justify-center gap-2">
            <Pill active={sariCm === 204} onClick={() => setSariCm(204)}>
              Sari A ({sariMixed ? '2 m 4 cm' : '204 cm'})
            </Pill>
            <Pill active={sariCm === 540} onClick={() => setSariCm(540)}>
              Sari B ({sariMixed ? '5 m 40 cm' : '540 cm'})
            </Pill>
            <button
              type="button"
              onClick={() => setSariMixed((v) => !v)}
              className="inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 rounded-full border-2 border-teal-700 bg-teal-50 px-4 py-1.5 text-xs font-extrabold text-teal-900 transition-all hover:bg-teal-100"
            >
              <ArrowLeftRight className="h-3.5 w-3.5" aria-hidden="true" />
              Flip Label: {sariMixed ? 'm & cm → cm' : 'cm → m & cm'}
            </button>
          </div>

          <Scene className="p-2 sm:p-3">
            <svg viewBox="0 0 640 215" className="h-auto w-full select-none" role="img" aria-label="Woven sari loom length comparison">
              {/* Loom wooden posts */}
              <rect x={sariX0 - 12} y="62" width="12" height="96" rx="4" fill="#92400e" />
              <rect x={sariX0 + 600 * sariScale} y="62" width="12" height="96" rx="4" fill="#92400e" />
              {/* Loom rails */}
              <line x1={sariX0} y1="74" x2={sariX0 + 600 * sariScale} y2="74" stroke="#cbd5e1" strokeWidth="2" strokeDasharray="5 4" />
              <line x1={sariX0} y1="146" x2={sariX0 + 600 * sariScale} y2="146" stroke="#cbd5e1" strokeWidth="2" strokeDasharray="5 4" />

              {/* Sari woven fabric strip (exact same SVG width on flip!) */}
              <rect
                x={sariX0}
                y="80"
                width={sariW}
                height="60"
                rx="4"
                fill="#0d9488"
                stroke="#0f766e"
                strokeWidth="2"
              />
              {/* Top & bottom golden zari borders */}
              <rect x={sariX0} y="84" width={sariW} height="6" fill="#fbbf24" opacity="0.9" />
              <rect x={sariX0} y="130" width={sariW} height="6" fill="#fbbf24" opacity="0.9" />
              {/* End pallu stripe */}
              <rect x={Math.max(sariX0, sariX0 + sariW - 22)} y="80" width={Math.min(22, sariW)} height="60" rx="2" fill="#d97706" opacity="0.85" />
              {/* Whole-metre fold lines inside the sari */}
              {Array.from({ length: Math.floor(sariCm / 100) }, (_, idx) => {
                const mx = sariX0 + (idx + 1) * 100 * sariScale;
                return (
                  <line
                    key={idx}
                    x1={mx}
                    y1="80"
                    x2={mx}
                    y2="140"
                    stroke="#ffffff"
                    strokeWidth="1.8"
                    strokeDasharray="4 3"
                    opacity="0.85"
                  />
                );
              })}

              {/* Bold unit label badge above sari */}
              <rect
                x={sariX0 + sariW / 2 - 68}
                y="24"
                width="136"
                height="32"
                rx="16"
                fill="#ffffff"
                stroke="#0f766e"
                strokeWidth="2"
              />
              <text
                x={sariX0 + sariW / 2}
                y="45"
                textAnchor="middle"
                fontSize="15"
                fontWeight="800"
                fill="#0f766e"
                fontFamily="ui-monospace, monospace"
              >
                {sariMixed ? fmtMixedLength(sariCm, 100, 'm', 'cm') : `${sariCm} cm`}
              </text>
              <line x1={sariX0 + sariW / 2} y1="56" x2={sariX0 + sariW / 2} y2="79" stroke="#0f766e" strokeWidth="1.5" />

              {/* Shared 0-6 m metre ruler below */}
              <line x1={sariX0} y1="168" x2={sariX0 + 600 * sariScale} y2="168" stroke="#334155" strokeWidth="2.2" />
              {[0, 100, 200, 300, 400, 500, 600].map((val) => {
                const tx = sariX0 + val * sariScale;
                return (
                  <g key={val}>
                    <line x1={tx} y1="160" x2={tx} y2="176" stroke="#334155" strokeWidth="2" />
                    <text x={tx} y="194" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#475569" fontFamily="ui-monospace, monospace">
                      {sariMixed ? `${val / 100} m` : `${val} cm`}
                    </text>
                  </g>
                );
              })}

              {/* Vertical drop line at exact end */}
              <line x1={sariX0 + sariW} y1="140" x2={sariX0 + sariW} y2="168" stroke="#d97706" strokeWidth="2" strokeDasharray="3 2" />
              <circle cx={sariX0 + sariW} cy="168" r="4" fill="#d97706" />
            </svg>
          </Scene>

          <CoachTip tone="aha" title="Equal">
            <span className="font-mono font-bold">{sariCm} cm</span> ={' '}
            <span className="font-mono font-bold">{fmtMixedLength(sariCm, 100, 'm', 'cm')}</span>
          </CoachTip>
        </>
      )}

      {sub === 'rods' && (
        <>
          <div className="flex flex-wrap items-center justify-center gap-2">
            <Pill active={rodView === 'compare'} onClick={() => setRodView('compare')}>
              456 cm vs 5 m
            </Pill>
            <Pill active={rodView === 'regroup'} onClick={() => { setRodView('regroup'); setRodTrap(false); }}>
              2 m 150 cm Regroup
            </Pill>
            {rodView === 'compare' && (
              <button
                type="button"
                onClick={() => setRodTrap((v) => !v)}
                className="inline-flex min-h-[34px] cursor-pointer items-center gap-1.5 rounded-full border-2 border-amber-400 bg-amber-50 px-3.5 py-1 text-xs font-extrabold text-amber-900 transition-all hover:bg-amber-100"
              >
                <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" />
                Oops, Look! Is 456 cm &gt; 5 m?
              </button>
            )}
          </div>

          <Scene className="p-2 sm:p-3">
            {rodView === 'compare' ? (
              <svg viewBox="0 0 640 225" className="h-auto w-full select-none" role="img" aria-label="Comparing 456 cm rod and 5 m rod">
                {/* Zero alignment wall */}
                <line x1={rodX0} y1="28" x2={rodX0} y2="184" stroke="#0f172a" strokeWidth="3" />
                <text x={rodX0} y="20" textAnchor="middle" fontSize="11" fontWeight="800" fill="#0f172a">
                  Start at 0
                </text>

                {/* Faint 100 cm gridlines */}
                {[100, 200, 300, 400, 500].map((val) => {
                  const gx = rodX0 + val * rodScale;
                  return (
                    <line key={val} x1={gx} y1="30" x2={gx} y2="178" stroke="#cbd5e1" strokeWidth="1" strokeDasharray="4 4" />
                  );
                })}

                {/* Rod A: 456 cm */}
                <text x={rodX0 + 8} y="56" fontSize="12" fontWeight="800" fill="#0f766e">
                  Rod A: 456 cm
                </text>
                <rect x={rodX0} y="64" width={456 * rodScale} height="30" rx="5" fill="#0d9488" stroke="#0f766e" strokeWidth="1.6" />
                <text x={rodX0 + (456 * rodScale) / 2} y="84" textAnchor="middle" fontSize="12.5" fontWeight="800" fill="#ffffff" fontFamily="ui-monospace, monospace">
                  456 cm
                </text>

                {/* Visible 44 cm gap sticking out! */}
                <rect
                  x={rodX0 + 456 * rodScale}
                  y="64"
                  width={44 * rodScale}
                  height="30"
                  rx="4"
                  fill="#fef3c7"
                  stroke="#d97706"
                  strokeWidth="2"
                  strokeDasharray="4 3"
                />
                <text
                  x={rodX0 + 456 * rodScale + 22 * rodScale}
                  y="54"
                  textAnchor="middle"
                  fontSize="11.5"
                  fontWeight="800"
                  fill="#b45309"
                >
                  44 cm gap!
                </text>

                {/* Rod B: 5 m = 500 cm */}
                <text x={rodX0 + 8} y="122" fontSize="12" fontWeight="800" fill="#b45309">
                  Rod B: 5 m (= 500 cm)
                </text>
                <rect x={rodX0} y="130" width={500 * rodScale} height="30" rx="5" fill="#f59e0b" stroke="#b45309" strokeWidth="1.6" />
                <text x={rodX0 + (500 * rodScale) / 2} y="150" textAnchor="middle" fontSize="12.5" fontWeight="800" fill="#ffffff" fontFamily="ui-monospace, monospace">
                  5 m = 500 cm
                </text>

                {/* Shared axis */}
                <line x1={rodX0} y1="184" x2={rodX0 + 540 * rodScale} y2="184" stroke="#334155" strokeWidth="2" />
                {[0, 100, 200, 300, 400, 500].map((val) => {
                  const tx = rodX0 + val * rodScale;
                  return (
                    <g key={val}>
                      <line x1={tx} y1="178" x2={tx} y2="190" stroke="#334155" strokeWidth="2" />
                      <text x={tx} y="207" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#475569" fontFamily="ui-monospace, monospace">
                        {val} cm
                      </text>
                    </g>
                  );
                })}
              </svg>
            ) : (
              <svg viewBox="0 0 640 225" className="h-auto w-full select-none" role="img" aria-label="Regrouping 2 m 150 cm into 3 m 50 cm">
                {/* Before regrouping */}
                <text x="48" y="38" fontSize="12.5" fontWeight="800" fill="#334155">
                  Before: 2 m + 150 cm (too much in the cm tray!)
                </text>
                <rect x="48" y="48" width={200 * 1.25} height="34" rx="6" fill="#0d9488" stroke="#0f766e" strokeWidth="1.6" />
                <text x="173" y="70" textAnchor="middle" fontSize="13" fontWeight="800" fill="#ffffff" fontFamily="ui-monospace, monospace">
                  2 m (200 cm)
                </text>
                <rect x={48 + 250} y="48" width={100 * 1.25} height="34" rx="6" fill="#f59e0b" stroke="#b45309" strokeWidth="1.6" />
                <text x={48 + 250 + 62.5} y="70" textAnchor="middle" fontSize="12" fontWeight="800" fill="#ffffff" fontFamily="ui-monospace, monospace">
                  100 cm → 1 m
                </text>
                <rect x={48 + 375} y="48" width={50 * 1.25} height="34" rx="6" fill="#99f6e4" stroke="#0f766e" strokeWidth="1.6" />
                <text x={48 + 375 + 31.25} y="70" textAnchor="middle" fontSize="12" fontWeight="800" fill="#0f766e" fontFamily="ui-monospace, monospace">
                  50 cm
                </text>

                {/* Arrow down showing regroup */}
                <path d="M 360 88 L 360 116" stroke="#b45309" strokeWidth="3" />
                <polygon points="360,122 353,110 367,110" fill="#b45309" />
                <text x="374" y="108" fontSize="11.5" fontWeight="800" fill="#b45309">
                  Bundle 100 cm = 1 m!
                </text>

                {/* After regrouping */}
                <text x="48" y="138" fontSize="12.5" fontWeight="800" fill="#047857">
                  After: 3 m 50 cm (= 350 cm total)
                </text>
                <rect x="48" y="148" width={300 * 1.25} height="36" rx="6" fill="#047857" stroke="#065f46" strokeWidth="1.8" />
                <text x={48 + 187.5} y="171" textAnchor="middle" fontSize="13.5" fontWeight="800" fill="#ffffff" fontFamily="ui-monospace, monospace">
                  3 m (300 cm)
                </text>
                <rect x={48 + 375} y="148" width={50 * 1.25} height="36" rx="6" fill="#99f6e4" stroke="#0f766e" strokeWidth="1.8" />
                <text x={48 + 375 + 31.25} y="171" textAnchor="middle" fontSize="12" fontWeight="800" fill="#0f766e" fontFamily="ui-monospace, monospace">
                  50 cm
                </text>

                <text x="320" y="210" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#475569">
                  Remainder guard: 50 cm &lt; 100 cm — finished!
                </text>
              </svg>
            )}
          </Scene>

          {rodView === 'compare' ? (
            rodTrap ? (
              <CoachTip tone="oops" title="Oops">
                <span className="font-mono font-bold">5 m = 500 cm</span>, so{' '}
                <span className="font-mono font-bold">456 cm &lt; 500 cm</span> (44 cm shorter).
              </CoachTip>
            ) : (
              <CoachTip tone="aha" title="Same unit">
                <span className="font-mono font-bold">5 m = 500 cm</span> (+44 cm longer than 456 cm).
              </CoachTip>
            )
          ) : (
            <CoachTip tone="aha" title="Regrouped">
              <span className="font-mono font-bold">2 m 150 cm = 3 m 50 cm = 350 cm</span>
            </CoachTip>
          )}
        </>
      )}

      {sub === 'statues' && (
        <>
          <div className="flex flex-wrap items-center justify-center gap-2">
            <Pill active={statueCompare === 'diff-182-93'} onClick={() => setStatueCompare('diff-182-93')}>
              182 − 93 = 89 m
            </Pill>
            <Pill active={statueCompare === 'diff-93-91'} onClick={() => setStatueCompare('diff-93-91')}>
              93 − 91 = 2 m
            </Pill>
            <Pill active={statueCompare === 'double-91'} onClick={() => setStatueCompare('double-91')}>
              Double 91 m → 182 m
            </Pill>
          </div>

          <Scene className="p-2 sm:p-3">
            <svg viewBox="0 0 640 272" className="h-auto w-full select-none" role="img" aria-label="Comparing textbook statue heights 91 m, 93 m, and 182 m">
              {/* Faint height gridlines */}
              {[0, 50, 100, 150, 200].map((m) => {
                const gy = stBaseY - m * stScale;
                return (
                  <g key={m}>
                    <line x1="68" y1={gy} x2="588" y2={gy} stroke="#e2e8f0" strokeWidth="1" strokeDasharray={m === 0 ? undefined : '4 4'} />
                    <text x="58" y={gy + 4} textAnchor="end" fontSize="10.5" fontWeight="700" fill="#64748b" fontFamily="ui-monospace, monospace">
                      {m} m
                    </text>
                  </g>
                );
              })}

              {/* Ground baseline */}
              <line x1="68" y1={stBaseY} x2="588" y2={stBaseY} stroke="#334155" strokeWidth="2.5" />

              {/* Three zero-aligned statues */}
              <StatueSilhouette x={165} baseY={stBaseY} heightPx={91 * stScale} fill={STATUES[0].fill} stroke={STATUES[0].stroke} />
              <StatueSilhouette x={315} baseY={stBaseY} heightPx={93 * stScale} fill={STATUES[1].fill} stroke={STATUES[1].stroke} />
              <StatueSilhouette x={475} baseY={stBaseY} heightPx={182 * stScale} fill={STATUES[2].fill} stroke={STATUES[2].stroke} />

              {/* Labels under baseline */}
              <text x="165" y="252" textAnchor="middle" fontSize="12.5" fontWeight="800" fill="#334155" fontFamily="ui-monospace, monospace">
                91 m
              </text>
              <text x="315" y="252" textAnchor="middle" fontSize="12.5" fontWeight="800" fill="#0f766e" fontFamily="ui-monospace, monospace">
                93 m
              </text>
              <text x="475" y="252" textAnchor="middle" fontSize="12.5" fontWeight="800" fill="#b45309" fontFamily="ui-monospace, monospace">
                182 m
              </text>

              {/* Textbook note inside top-left */}
              <text x="76" y="20" fontSize="10.5" fontWeight="700" fill="#64748b">
                Textbook examples (not live rankings)
              </text>

              {/* Comparison overlays */}
              {statueCompare === 'diff-182-93' && (
                <g>
                  <line x1="315" y1={stBaseY - 93 * stScale} x2="420" y2={stBaseY - 93 * stScale} stroke="#0f766e" strokeWidth="1.6" strokeDasharray="4 3" />
                  <line x1="406" y1={stBaseY - 182 * stScale} x2="406" y2={stBaseY - 93 * stScale} stroke="#b45309" strokeWidth="2.8" />
                  <polygon points={`406,${stBaseY - 182 * stScale} 400,${stBaseY - 182 * stScale + 10} 412,${stBaseY - 182 * stScale + 10}`} fill="#b45309" />
                  <polygon points={`406,${stBaseY - 93 * stScale} 400,${stBaseY - 93 * stScale - 10} 412,${stBaseY - 93 * stScale - 10}`} fill="#b45309" />
                  <rect x="330" y={stBaseY - 148 * stScale} width="68" height="24" rx="12" fill="#fef3c7" stroke="#d97706" strokeWidth="1.5" />
                  <text x="364" y={stBaseY - 148 * stScale + 16} textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#92400e" fontFamily="ui-monospace, monospace">
                    89 m
                  </text>
                </g>
              )}

              {statueCompare === 'diff-93-91' && (
                <g>
                  <line x1="165" y1={stBaseY - 91 * stScale} x2="265" y2={stBaseY - 91 * stScale} stroke="#475569" strokeWidth="1.5" strokeDasharray="3 3" />
                  <line x1="252" y1={stBaseY - 93 * stScale} x2="252" y2={stBaseY - 91 * stScale} stroke="#0f766e" strokeWidth="4" />
                  <rect x="200" y={stBaseY - 130 * stScale} width="98" height="26" rx="13" fill="#ecfdf5" stroke="#0d9488" strokeWidth="1.6" />
                  <text x="249" y={stBaseY - 130 * stScale + 17} textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#0f766e" fontFamily="ui-monospace, monospace">
                    93 − 91 = 2 m
                  </text>
                  <line x1="249" y1={stBaseY - 130 * stScale + 26} x2="252" y2={stBaseY - 93 * stScale} stroke="#0d9488" strokeWidth="1.5" />
                </g>
              )}

              {statueCompare === 'double-91' && (
                <g>
                  {/* Ghost copy of 91 m stacked directly on top of the 91 m statue */}
                  <StatueSilhouette
                    x={165}
                    baseY={stBaseY - 91 * stScale}
                    heightPx={91 * stScale}
                    fill="#fef3c7"
                    stroke="#d97706"
                    opacity={0.92}
                    dashed
                  />
                  <line x1="165" y1={stBaseY - 182 * stScale} x2="475" y2={stBaseY - 182 * stScale} stroke="#d97706" strokeWidth="2" strokeDasharray="5 4" />
                  <rect x="348" y="10" width="168" height="24" rx="12" fill="#fef3c7" stroke="#d97706" strokeWidth="1.5" />
                  <text x="432" y="26" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#92400e" fontFamily="ui-monospace, monospace">
                    91 + 91 = 182 m (exact!)
                  </text>
                </g>
              )}
            </svg>
          </Scene>

          <CoachTip tone="aha" title="Textbook examples">
            {statueCompare === 'diff-182-93' && (
              <span className="font-mono font-bold">182 m − 93 m = 89 m</span>
            )}
            {statueCompare === 'diff-93-91' && (
              <span className="font-mono font-bold">93 m − 91 m = 2 m</span>
            )}
            {statueCompare === 'double-91' && (
              <span className="font-mono font-bold">2 × 91 m = 182 m</span>
            )}
          </CoachTip>
        </>
      )}
    </div>
  );
}

function StepLadderTab() {
  const [pairId, setPairId] = useState('cm-mm');
  const [value, setValue] = useState(7);
  const [trapOpen, setTrapOpen] = useState(false);

  const pair = LADDER_PAIRS.find((p) => p.id === pairId) || LADDER_PAIRS[0];
  const converted = value * pair.factor;

  const handlePair = (p) => {
    setPairId(p.id);
    setValue(p.defaultVal);
    setTrapOpen(false);
  };

  // Unequal ladder heights: mm -> cm (+20px), cm -> m (+50px), m -> km (+90px)
  const steps = [
    { unit: 'mm', x: 64, y: 204, w: 100, fill: '#f1f5f9', stroke: '#64748b', text: '#334155', active: pairId === 'cm-mm' },
    { unit: 'cm', x: 196, y: 184, w: 100, fill: '#ccfbf1', stroke: '#0f766e', text: '#115e59', active: pairId === 'cm-mm' || pairId === 'm-cm' },
    { unit: 'm', x: 328, y: 134, w: 100, fill: '#fef3c7', stroke: '#d97706', text: '#92400e', active: pairId === 'm-cm' || pairId === 'km-m' },
    { unit: 'km', x: 460, y: 44, w: 100, fill: '#dbeafe', stroke: '#1d4ed8', text: '#1e3a8a', active: pairId === 'km-m' },
  ];

  const dlX0 = 62;
  const dlX1 = 578;
  const dlW = dlX1 - dlX0;
  const markerX = dlX0 + (value / 10) * dlW;

  return (
    <div className="flex flex-col gap-3">
      {/* Safeguard badge (p. 63 fix) */}
      <div className="flex flex-wrap items-center justify-center gap-2">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-teal-300 bg-teal-50 px-3 py-1 text-xs font-extrabold text-teal-900">
          <Ruler className="h-3.5 w-3.5" aria-hidden="true" />
          <span className="font-mono">50 cm = 500 mm = 0.5 m</span>
        </span>
        <button
          type="button"
          onClick={() => setTrapOpen((v) => !v)}
          className="inline-flex min-h-[32px] cursor-pointer items-center gap-1.5 rounded-full border-2 border-amber-400 bg-amber-50 px-3.5 py-1 text-xs font-extrabold text-amber-900 hover:bg-amber-100"
        >
          <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" />
          Is cm → m ×10?
        </button>
      </div>

      {/* Unequal-height Metric Step Ladder + Locked Double Number Line */}
      <Scene className="p-2 sm:p-3">
        <svg viewBox="0 0 640 374" className="h-auto w-full select-none" role="img" aria-label="Unequal-height metric step ladder and locked double number lines">
          {/* Ladder background label */}
          <text x="64" y="24" fontSize="11.5" fontWeight="800" fill="#475569">
            Metric Step Ladder — steps grow WAY bigger each time!
          </text>

          {/* Unequal step blocks rising up to km */}
          {steps.map((st) => (
            <g key={st.unit}>
              <rect
                x={st.x}
                y={st.y}
                width={st.w}
                height={224 - st.y}
                rx="6"
                fill={st.fill}
                stroke={st.active ? '#0f766e' : st.stroke}
                strokeWidth={st.active ? 2.6 : 1.5}
              />
              <text
                x={st.x + st.w / 2}
                y={st.y + 16}
                textAnchor="middle"
                fontSize="14"
                fontWeight="800"
                fill={st.text}
                fontFamily="ui-monospace, monospace"
              >
                {st.unit}
              </text>
            </g>
          ))}

          {/* Ground line under ladder */}
          <line x1="48" y1="224" x2="580" y2="224" stroke="#334155" strokeWidth="2.2" />

          {/* Step-up arrows & unequal jump badges */}
          {/* mm -> cm (×10) */}
          <path d="M 164 198 Q 180 176 196 184" fill="none" stroke="#0f766e" strokeWidth="2" />
          <polygon points="196,184 187,180 190,188" fill="#0f766e" />
          <rect x="150" y="150" width="58" height="22" rx="11" fill={pairId === 'cm-mm' ? '#0f766e' : '#ffffff'} stroke="#0f766e" strokeWidth="1.5" />
          <text x="179" y="165" textAnchor="middle" fontSize="11" fontWeight="800" fill={pairId === 'cm-mm' ? '#ffffff' : '#0f766e'} fontFamily="ui-monospace, monospace">
            ×10
          </text>

          {/* cm -> m (×100) */}
          <path d="M 296 178 Q 312 134 328 134" fill="none" stroke="#d97706" strokeWidth="2.2" />
          <polygon points="328,134 319,130 321,139" fill="#d97706" />
          <rect x="274" y="106" width="66" height="22" rx="11" fill={pairId === 'm-cm' ? '#d97706' : '#ffffff'} stroke="#d97706" strokeWidth="1.6" />
          <text x="307" y="121" textAnchor="middle" fontSize="11" fontWeight="800" fill={pairId === 'm-cm' ? '#ffffff' : '#92400e'} fontFamily="ui-monospace, monospace">
            ×100
          </text>

          {/* m -> km (×1,000) */}
          <path d="M 428 128 Q 442 46 460 44" fill="none" stroke="#1d4ed8" strokeWidth="2.4" />
          <polygon points="460,44 450,41 453,50" fill="#1d4ed8" />
          <rect x="378" y="34" width="74" height="24" rx="12" fill={pairId === 'km-m' ? '#1d4ed8' : '#ffffff'} stroke="#1d4ed8" strokeWidth="1.8" />
          <text x="415" y="50" textAnchor="middle" fontSize="11" fontWeight="800" fill={pairId === 'km-m' ? '#ffffff' : '#1e3a8a'} fontFamily="ui-monospace, monospace">
            ×1,000
          </text>

          {/* Divider */}
          <line x1="36" y1="242" x2="604" y2="242" stroke="#e2e8f0" strokeWidth="1.5" />

          {/* Locked Double Number Line */}
          <text x="62" y="262" fontSize="11.5" fontWeight="800" fill="#0f766e">
            Locked Double Number Lines: 1 {pair.big} = {fmtIN(pair.factor)} {pair.small}
          </text>

          {/* Top rail (big unit) */}
          <text x="48" y="313" textAnchor="end" fontSize="11.5" fontWeight="800" fill="#0f766e" fontFamily="ui-monospace, monospace">
            {pair.big}
          </text>
          <line x1={dlX0} y1="309" x2={dlX1} y2="309" stroke="#0f766e" strokeWidth="2.5" />

          {/* Bottom rail (small unit) */}
          <text x="48" y="347" textAnchor="end" fontSize="11.5" fontWeight="800" fill="#b45309" fontFamily="ui-monospace, monospace">
            {pair.small}
          </text>
          <line x1={dlX0} y1="343" x2={dlX1} y2="343" stroke="#d97706" strokeWidth="2.5" />

          {/* Locked ticks 0..10 */}
          {Array.from({ length: 11 }, (_, i) => {
            const tx = dlX0 + (i / 10) * dlW;
            const isSel = i === value;
            return (
              <g key={i}>
                <line x1={tx} y1="303" x2={tx} y2="315" stroke={isSel ? '#0f766e' : '#64748b'} strokeWidth={isSel ? 2.5 : 1.2} />
                <line x1={tx} y1="337" x2={tx} y2="349" stroke={isSel ? '#b45309' : '#64748b'} strokeWidth={isSel ? 2.5 : 1.2} />
                {!isSel && (
                  <>
                    <text x={tx} y="298" textAnchor="middle" fontSize="9.5" fontWeight="600" fill="#64748b" fontFamily="ui-monospace, monospace">
                      {i}
                    </text>
                    <text x={tx} y="362" textAnchor="middle" fontSize="8.8" fontWeight="600" fill="#64748b" fontFamily="ui-monospace, monospace">
                      {i === 0 ? '0' : fmtIN(i * pair.factor)}
                    </text>
                  </>
                )}
              </g>
            );
          })}

          {/* Glowing locked marker connecting top & bottom */}
          <line x1={markerX} y1="306" x2={markerX} y2="346" stroke="#0d9488" strokeWidth="4" opacity="0.35" />
          <line x1={markerX} y1="309" x2={markerX} y2="343" stroke="#0f766e" strokeWidth="2.2" />
          <circle cx={markerX} cy="309" r="6" fill="#0f766e" stroke="#ffffff" strokeWidth="2" />
          <circle cx={markerX} cy="343" r="6" fill="#d97706" stroke="#ffffff" strokeWidth="2" />
          <rect x={Math.max(40, Math.min(526, markerX - 36))} y="278" width="72" height="20" rx="10" fill="#0f766e" />
          <text x={Math.max(76, Math.min(562, markerX))} y="292" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#ffffff" fontFamily="ui-monospace, monospace">
            {value} {pair.big}
          </text>
          <rect x={Math.max(36, Math.min(520, markerX - 44))} y="352" width="88" height="19" rx="9" fill="#d97706" />
          <text x={Math.max(80, Math.min(564, markerX))} y="365" textAnchor="middle" fontSize="10" fontWeight="800" fill="#ffffff" fontFamily="ui-monospace, monospace">
            {fmtIN(converted)} {pair.small}
          </text>
        </svg>
      </Scene>

      {/* Pair selector + Slider */}
      <div className="flex flex-wrap items-center justify-center gap-2">
        {LADDER_PAIRS.map((p) => (
          <Pill key={p.id} active={pairId === p.id} onClick={() => handlePair(p)}>
            {p.label}
          </Pill>
        ))}
      </div>

      <SliderControl
        label={`Slide (${pair.big})`}
        value={value}
        min={0}
        max={10}
        step={1}
        onChange={setValue}
        displayValue={`${value} ${pair.big}`}
      />

      {trapOpen && (
        <CoachTip tone="oops" title="Oops">
          <span className="font-mono font-bold">cm → m</span> is <strong>×100</strong> (not ×10);{' '}
          <span className="font-mono font-bold">50 cm = 500 mm = 0.5 m</span>.
        </CoachTip>
      )}
    </div>
  );
}

function MixedTraysTab() {
  const [presetId, setPresetId] = useState(MIXED_TRAY_PRESETS[1].id); // 5,792 cm default
  const [bundled, setBundled] = useState(true);

  const preset = MIXED_TRAY_PRESETS.find((p) => p.id === presetId) || MIXED_TRAY_PRESETS[0];
  const bigCount = Math.floor(preset.total / preset.factor);
  const remCount = preset.total % preset.factor;

  const visualBigChips = Math.min(bigCount, 18);
  const extraBigChips = bigCount - visualBigChips;

  const remFillRatio = remCount / preset.factor;

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center justify-center gap-2">
        {MIXED_TRAY_PRESETS.map((p) => (
          <Pill key={p.id} active={p.id === presetId} onClick={() => setPresetId(p.id)}>
            {p.label}
          </Pill>
        ))}
      </div>

      <div className="flex justify-center">
        <button
          type="button"
          onClick={() => setBundled((b) => !b)}
          className={`inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full border-2 px-6 py-2 text-sm font-extrabold shadow-xs transition-all ${
            bundled
              ? 'border-teal-700 bg-teal-700 text-white hover:bg-teal-800'
              : 'border-amber-600 bg-amber-500 text-white hover:bg-amber-600'
          }`}
        >
          {bundled ? (
            <>
              <Ungroup className="h-4 w-4" aria-hidden="true" />
              Unbundle into {preset.small}
            </>
          ) : (
            <>
              <PackageCheck className="h-4 w-4" aria-hidden="true" />
              Bundle {fmtIN(preset.factor)} {preset.small} → 1 {preset.big}
            </>
          )}
        </button>
      </div>

      <Scene className="p-2 sm:p-3">
        <svg viewBox="0 0 640 245" className="h-auto w-full select-none" role="img" aria-label={`Bundling ${preset.label} between ${preset.big} and ${preset.small} trays`}>
          {/* Left Tray: BIG unit */}
          <rect
            x="28"
            y="36"
            width="256"
            height="164"
            rx="16"
            fill={bundled ? '#f0fdfa' : '#f8fafc'}
            stroke={bundled ? '#0f766e' : '#cbd5e1'}
            strokeWidth="2.5"
          />
          <rect x="70" y="20" width="172" height="28" rx="14" fill="#0f766e" />
          <text x="156" y="38" textAnchor="middle" fontSize="12.5" fontWeight="800" fill="#ffffff">
            Big Tray ({preset.big})
          </text>

          {bundled ? (
            <g>
              {/* Big bundled count */}
              <text x="156" y="88" textAnchor="middle" fontSize="34" fontWeight="900" fill="#0f766e" fontFamily="ui-monospace, monospace">
                {fmtIN(bigCount)} {preset.big}
              </text>
              {/* Crate chips (capped for neatness) */}
              {Array.from({ length: visualBigChips }, (_, i) => {
                const col = i % 6;
                const row = Math.floor(i / 6);
                return (
                  <rect
                    key={i}
                    x={56 + col * 34}
                    y={104 + row * 22}
                    width="28"
                    height="17"
                    rx="4"
                    fill="#14b8a6"
                    stroke="#0f766e"
                    strokeWidth="1.2"
                  />
                );
              })}
              {extraBigChips > 0 && (
                <text x="156" y="185" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#0f766e">
                  + {fmtIN(extraBigChips)} more bundled {preset.big}
                </text>
              )}
              {extraBigChips === 0 && (
                <text x="156" y="185" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0f766e">
                  {fmtIN(bigCount)} × {fmtIN(preset.factor)} = {fmtIN(bigCount * preset.factor)} {preset.small}
                </text>
              )}
            </g>
          ) : (
            <g>
              <text x="156" y="114" textAnchor="middle" fontSize="34" fontWeight="900" fill="#94a3b8" fontFamily="ui-monospace, monospace">
                0 {preset.big}
              </text>
              <text x="156" y="142" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#64748b">
                All unbundled into the {preset.small} tray!
              </text>
            </g>
          )}

          {/* Bridge Arrow */}
          <g>
            {bundled ? (
              <>
                <line x1="348" y1="114" x2="294" y2="114" stroke="#0f766e" strokeWidth="3.5" />
                <polygon points="288,114 300,106 300,122" fill="#0f766e" />
                <text x="320" y="99" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#0f766e">
                  ÷ {fmtIN(preset.factor)}
                </text>
                <text x="320" y="135" textAnchor="middle" fontSize="10" fontWeight="700" fill="#475569">
                  bundled
                </text>
              </>
            ) : (
              <>
                <line x1="292" y1="114" x2="346" y2="114" stroke="#d97706" strokeWidth="3.5" />
                <polygon points="352,114 340,106 340,122" fill="#d97706" />
                <text x="320" y="99" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#b45309">
                  × {fmtIN(preset.factor)}
                </text>
                <text x="320" y="135" textAnchor="middle" fontSize="10" fontWeight="700" fill="#475569">
                  unbundled
                </text>
              </>
            )}
          </g>

          {/* Right Tray: SMALL unit */}
          <rect
            x="356"
            y="36"
            width="256"
            height="164"
            rx="16"
            fill="#fffbeb"
            stroke="#d97706"
            strokeWidth="2.5"
          />
          <rect x="394" y="20" width="180" height="28" rx="14" fill="#d97706" />
          <text x="484" y="38" textAnchor="middle" fontSize="12.5" fontWeight="800" fill="#ffffff">
            Small Tray ({preset.small})
          </text>

          {bundled ? (
            <g>
              <text x="484" y="88" textAnchor="middle" fontSize="34" fontWeight="900" fill="#b45309" fontFamily="ui-monospace, monospace">
                {fmtIN(remCount)} {preset.small}
              </text>
              {/* Remainder fill gauge out of 1 full bundle */}
              <text x="484" y="114" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#92400e">
                Leftover fill (1 full {preset.big} = {fmtIN(preset.factor)} {preset.small})
              </text>
              <rect x="386" y="124" width="196" height="26" rx="8" fill="#fef3c7" stroke="#d97706" strokeWidth="1.6" />
              <rect x="386" y="124" width={Math.max(4, remFillRatio * 196)} height="26" rx="8" fill="#f59e0b" />
              <text x="484" y="142" textAnchor="middle" fontSize="11.5" fontWeight="800" fill={remFillRatio > 0.55 ? '#ffffff' : '#78350f'} fontFamily="ui-monospace, monospace">
                {fmtIN(remCount)} / {fmtIN(preset.factor)} {preset.small}
              </text>
              {/* Remainder guard badge */}
              <rect x="392" y="164" width="184" height="24" rx="12" fill="#ecfdf5" stroke="#10b981" strokeWidth="1.4" />
              <text x="484" y="180" textAnchor="middle" fontSize="11" fontWeight="800" fill="#047857" fontFamily="ui-monospace, monospace">
                {fmtIN(remCount)} {preset.small} &lt; {fmtIN(preset.factor)} ✓
              </text>
            </g>
          ) : (
            <g>
              <text x="484" y="102" textAnchor="middle" fontSize="34" fontWeight="900" fill="#b45309" fontFamily="ui-monospace, monospace">
                {fmtIN(preset.total)} {preset.small}
              </text>
              <rect x="386" y="122" width="196" height="26" rx="8" fill="#f59e0b" stroke="#b45309" strokeWidth="1.6" />
              <text x="484" y="140" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#ffffff" fontFamily="ui-monospace, monospace">
                {fmtIN(preset.total)} {preset.small} total
              </text>
              <text x="484" y="176" textAnchor="middle" fontSize="11" fontWeight="700" fill="#92400e">
                Ready to bundle in groups of {fmtIN(preset.factor)}!
              </text>
            </g>
          )}

          {/* Equation strip */}
          <rect x="96" y="210" width="448" height="28" rx="14" fill="#f1f5f9" stroke="#cbd5e1" strokeWidth="1.3" />
          <text x="320" y="229" textAnchor="middle" fontSize="13.5" fontWeight="800" fill="#0f172a" fontFamily="ui-monospace, monospace">
            {fmtIN(preset.total)} {preset.small} = {fmtIN(bigCount)} {preset.big} + {fmtIN(remCount)} {preset.small}
          </text>
        </svg>
      </Scene>

      <CoachTip tone="aha" title="Remainder">
        <span className="font-mono font-bold">
          {fmtIN(remCount)} {preset.small} &lt; {fmtIN(preset.factor)} {preset.small}
        </span>
      </CoachTip>
    </div>
  );
}

export default function S01MetricLadderSim() {
  const [tab, setTab] = useState('silly');

  return (
    <LabShell>
      <div className="flex flex-wrap items-center justify-center gap-2">
        {TABS.map((t) => (
          <Pill key={t.id} active={tab === t.id} onClick={() => setTab(t.id)}>
            {t.id === 'trays' && <Layers className="mr-1 inline h-3.5 w-3.5 align-[-2px]" aria-hidden="true" />}
            {t.label}
          </Pill>
        ))}
      </div>

      {tab === 'silly' && <SillyUnitsTab />}
      {tab === 'srs' && <SariRodsStatuesTab />}
      {tab === 'ladder' && <StepLadderTab />}
      {tab === 'trays' && <MixedTraysTab />}
    </LabShell>
  );
}
