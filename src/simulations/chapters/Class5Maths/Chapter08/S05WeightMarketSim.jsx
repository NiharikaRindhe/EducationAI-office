import { useState } from 'react';
import { AlertTriangle, Check, CheckCircle2, Receipt, Scale, ShoppingBag, Sparkles } from 'lucide-react';
import { LabShell, Pill, Scene, SliderControl } from '../../Class6Maths/Chapter01/sims/MathUI';
import { CoachTip, SackIcon } from './Ch08Art';
import { fmtIN, fmtSplit1000, GROCERY_ITEMS } from './ch08Configs';

const TABS = [
  { id: 'sacks', label: 'Potato Sacks' },
  { id: 'nuts', label: 'Share Nuts' },
  { id: 'grocery', label: 'Grocery & Double' },
  { id: 'scrap', label: 'Scrap Dealer' },
];

const SACK_KG = 10;
const SACK_G = 500;
const SACK_TOTAL_G = SACK_KG * 1000 + SACK_G;

const NUTS_TOTAL_G = 4800;

const GROCERY_FULL_TOTAL = GROCERY_ITEMS.reduce((sum, item) => sum + item.cost, 0);

const DOUBLE_ITEMS = {
  rice: {
    id: 'rice',
    label: 'Rice (500 g / 4 people)',
    title: 'Rice Recipe Scaling',
    scales: [
      { id: 'half', label: 'Half', qty: '250 g', metric: '2 people', pct: 25 },
      { id: 'base', label: 'Base', qty: '500 g', metric: '4 people', pct: 50 },
      { id: 'double', label: 'Double', qty: '1,000 g (1 kg)', metric: '8 people', pct: 100 },
    ],
    note: 'Doubling the people from 4 to 8 doubles rice from 500 g to 1,000 g (1 kg).',
  },
  tomatoes: {
    id: 'tomatoes',
    label: 'Tomatoes (5 kg / ₹73)',
    title: 'Tomato Cost Scaling',
    scales: [
      { id: 'half', label: 'Half', qty: '2 kg 500 g', metric: '₹36.50', pct: 25 },
      { id: 'base', label: 'Base', qty: '5 kg', metric: '₹73', pct: 50 },
      { id: 'double', label: 'Double', qty: '10 kg', metric: '₹146', pct: 100 },
    ],
    note: 'Doubling 5 kg → 10 kg doubles the cost from ₹73 → ₹146 (2 × 73 = 146). Half of ₹73 is 3,650 paise = ₹36.50.',
  },
};

const SCRAP_LINES = [
  {
    id: 'newspaper',
    name: 'Newspaper',
    rateLabel: '₹8 per 1 kg',
    bundleKg: 1,
    bundlePrice: 8,
    perKg: 8,
    defaultKg: 16,
    maxKg: 20,
    ticks: [0, 4, 8, 12, 16, 20],
    accent: '#0284c7',
    bgSoft: 'bg-sky-50 border-sky-200',
    badgeClass: 'bg-sky-100 text-sky-900',
    jumpText: '+1 kg = +₹8',
  },
  {
    id: 'iron',
    name: 'Iron',
    rateLabel: '₹200 per 10 kg',
    bundleKg: 10,
    bundlePrice: 200,
    perKg: 20,
    defaultKg: 20,
    maxKg: 40,
    ticks: [0, 10, 20, 30, 40],
    accent: '#b45309',
    bgSoft: 'bg-amber-50 border-amber-200',
    badgeClass: 'bg-amber-100 text-amber-900',
    jumpText: 'Bundle jump: +10 kg = +₹200 (NOT ₹200/kg!)',
  },
  {
    id: 'plastic',
    name: 'Plastic',
    rateLabel: '₹30 per 5 kg',
    bundleKg: 5,
    bundlePrice: 30,
    perKg: 6,
    defaultKg: 10,
    maxKg: 25,
    ticks: [0, 5, 10, 15, 20, 25],
    accent: '#0f766e',
    bgSoft: 'bg-teal-50 border-teal-200',
    badgeClass: 'bg-teal-100 text-teal-900',
    jumpText: 'Bundle jump: +5 kg = +₹30 (NOT ₹30/kg!)',
  },
];

function PotatoSacksTab() {
  const [count, setCount] = useState(4);
  const [trapShown, setTrapShown] = useState(false);

  const kgTotal = count * SACK_KG;
  const gTotal = count * SACK_G;
  const grandTotalG = count * SACK_TOTAL_G;
  const extraKgText = fmtSplit1000(gTotal, 'kg', 'g');
  const grandText = fmtSplit1000(grandTotalG, 'kg', 'g');

  const sackW = 42;
  const sackGap = 6;
  const rowW = count * sackW + (count - 1) * sackGap;
  const kgStartX = 18 + (206 - rowW) / 2;
  const gStartX = 260 + (206 - rowW) / 2;

  function pickCount(next) {
    setCount(next);
    setTrapShown(false);
  }

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center justify-center gap-2">
        <Pill active={count === 1 && !trapShown} onClick={() => pickCount(1)}>
          1 Sack
        </Pill>
        <Pill active={count === 2 && !trapShown} onClick={() => pickCount(2)}>
          2 Sacks (21 kg)
        </Pill>
        <Pill active={count === 4 && !trapShown} onClick={() => pickCount(4)}>
          4 Sacks (42 kg)
        </Pill>
        <button
          type="button"
          onClick={() => {
            setCount(4);
            setTrapShown(true);
          }}
          className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-bold transition-all ${
            trapShown
              ? 'border-amber-600 bg-amber-500 text-white shadow-xs'
              : 'border-amber-300 bg-amber-50 text-amber-900 hover:bg-amber-100'
          }`}
        >
          <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" />
          Just 40 kg 500 g?
        </button>
      </div>

      <Scene className="p-2 sm:p-3">
        <svg viewBox="0 0 640 218" className="mx-auto h-auto w-full max-w-[640px]" role="img" aria-label="Potato sacks split into kg pile and g pile">
          {/* Top rule pill */}
          <rect x="200" y="6" width="240" height="24" rx="12" fill="#f1f5f9" stroke="#cbd5e1" strokeWidth="1" />
          <text x="320" y="22" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#334155">
            1 sack = 10 kg + 500 g
          </text>

          {/* Left: kg pile */}
          <rect x="18" y="40" width="206" height="162" rx="14" fill="#fffbeb" stroke="#d97706" strokeWidth="1.8" strokeDasharray="5 4" />
          <text x="121" y="62" textAnchor="middle" fontSize="12" fontWeight="800" fill="#92400e">
            kg pile
          </text>
          {Array.from({ length: count }).map((_, i) => (
            <SackIcon
              key={`kg-${i}`}
              x={kgStartX + i * (sackW + sackGap)}
              y={84}
              w={sackW}
              h={50}
              fill="#fef3c7"
              stroke="#b45309"
              label="10 kg"
            />
          ))}
          <text x="121" y="164" textAnchor="middle" fontSize="12" fontWeight="700" fill="#78350f">
            {count} × 10 kg
          </text>
          <text x="121" y="186" textAnchor="middle" fontSize="16" fontWeight="800" fill="#92400e">
            = {fmtIN(kgTotal)} kg
          </text>

          {/* Plus symbol */}
          <circle cx="242" cy="121" r="14" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.5" />
          <text x="242" y="126.5" textAnchor="middle" fontSize="19" fontWeight="800" fill="#0f766e">
            +
          </text>

          {/* Middle: g pile */}
          <rect x="260" y="40" width="206" height="162" rx="14" fill="#f0f9ff" stroke="#0284c7" strokeWidth="1.8" strokeDasharray="5 4" />
          <text x="363" y="62" textAnchor="middle" fontSize="12" fontWeight="800" fill="#075985">
            g pile
          </text>
          {Array.from({ length: count }).map((_, i) => (
            <SackIcon
              key={`g-${i}`}
              x={gStartX + i * (sackW + sackGap)}
              y={88}
              w={sackW}
              h={44}
              fill="#e0f2fe"
              stroke="#0284c7"
              label="500 g"
            />
          ))}
          <text x="363" y="164" textAnchor="middle" fontSize="12" fontWeight="700" fill="#0c4a6e">
            {count} × 500 g = {fmtIN(gTotal)} g
          </text>
          <text x="363" y="186" textAnchor="middle" fontSize="15" fontWeight="800" fill="#0369a1">
            = {extraKgText}
          </text>

          {/* Equals arrow */}
          <text x="484" y="127" textAnchor="middle" fontSize="22" fontWeight="800" fill="#059669">
            =
          </text>

          {/* Right: Total box */}
          <rect x="502" y="48" width="122" height="146" rx="16" fill="#ecfdf5" stroke="#059669" strokeWidth="2.2" />
          <text x="563" y="76" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#047857">
            Total Weight
          </text>
          <text x="563" y="114" textAnchor="middle" fontSize={grandText.length > 6 ? '15' : '24'} fontWeight="900" fill="#065f46">
            {grandText}
          </text>
          <line x1="518" y1="132" x2="608" y2="132" stroke="#a7f3d0" strokeWidth="1.5" />
          <text x="563" y="152" textAnchor="middle" fontSize="11" fontWeight="600" fill="#047857">
            {fmtIN(kgTotal)} kg + {extraKgText}
          </text>
          <text x="563" y="172" textAnchor="middle" fontSize="11" fontWeight="700" fill="#065f46">
            ({fmtIN(grandTotalG)} g)
          </text>
        </svg>
      </Scene>

      {trapShown ? (
        <CoachTip tone="oops" title="Watch the 500 g">
          4 × 500 g = 2 kg → 40 + 2 = <strong>42 kg</strong> (not 40 kg 500 g).
        </CoachTip>
      ) : (
        <CoachTip tone="aha" title="Total">
          {fmtIN(kgTotal)} kg + {fmtIN(gTotal)} g = <strong>{grandText}</strong>.
        </CoachTip>
      )}
    </div>
  );
}

function ShareNutsTab() {
  const [trays, setTrays] = useState(4);
  const [dealt, setDealt] = useState(false);

  const eachG = NUTS_TOTAL_G / trays;
  const cols = 4;
  const rows = trays / cols;
  const trayW = 132;
  const trayH = rows === 1 ? 104 : 68;
  const gapX = 14;
  const gapY = 12;
  const startX = 35;
  const startY = rows === 1 ? 94 : 82;
  const nutDots = trays === 4 ? 12 : 6;

  function changeTrays(next) {
    setTrays(next);
    setDealt(false);
  }

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center justify-center gap-2">
        <Pill active={trays === 4} onClick={() => changeTrays(4)}>
          4 Trays
        </Pill>
        <Pill active={trays === 8} onClick={() => changeTrays(8)}>
          8 Trays
        </Pill>
        <button
          type="button"
          onClick={() => setDealt((v) => !v)}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-emerald-700 bg-emerald-700 px-4 py-1.5 text-xs font-bold text-white shadow-xs transition-all hover:bg-emerald-800"
        >
          <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
          {dealt ? 'Gather Back' : 'Deal Fairly'}
        </button>
      </div>

      <Scene className="p-2 sm:p-3">
        <svg viewBox="0 0 640 242" className="mx-auto h-auto w-full max-w-[640px]" role="img" aria-label="Sharing 4 kg 800 g of nuts fairly across trays">
          {/* Source bowl */}
          <rect
            x="165"
            y="10"
            width="310"
            height="54"
            rx="27"
            fill={dealt ? '#f1f5f9' : '#fef3c7'}
            stroke={dealt ? '#94a3b8' : '#b45309'}
            strokeWidth="2"
          />
          <text x="320" y="33" textAnchor="middle" fontSize="13.5" fontWeight="800" fill={dealt ? '#475569' : '#78350f'}>
            {dealt ? 'Source Bowl: Empty (0 g left)' : 'Total Nuts: 4 kg 800 g (4,800 g)'}
          </text>
          <text x="320" y="51" textAnchor="middle" fontSize="11" fontWeight="600" fill={dealt ? '#64748b' : '#92400e'}>
            {dealt
              ? `Shared equally into ${trays} trays — zero left over!`
              : `Tap "Deal Fairly" to share equally into ${trays} trays`}
          </text>

          {/* Trays */}
          {Array.from({ length: trays }).map((_, idx) => {
            const col = idx % cols;
            const row = Math.floor(idx / cols);
            const x = startX + col * (trayW + gapX);
            const y = startY + row * (trayH + gapY);

            return (
              <g key={idx}>
                <rect
                  x={x}
                  y={y}
                  width={trayW}
                  height={trayH}
                  rx="12"
                  fill={dealt ? '#ecfdf5' : '#f8fafc'}
                  stroke={dealt ? '#059669' : '#94a3b8'}
                  strokeWidth={dealt ? '2' : '1.5'}
                  strokeDasharray={dealt ? undefined : '5 4'}
                />
                <text x={x + trayW / 2} y={y + 18} textAnchor="middle" fontSize="10.5" fontWeight="700" fill={dealt ? '#047857' : '#64748b'}>
                  Tray {idx + 1}
                </text>

                {dealt ? (
                  <>
                    {/* Nut ovals: 6 per row max */}
                    {Array.from({ length: nutDots }).map((__, d) => {
                      const dc = d % 6;
                      const dr = Math.floor(d / 6);
                      const dotStartX = x + (trayW - 6 * 16) / 2 + 8;
                      const dotStartY = rows === 1 ? y + 36 + dr * 16 : y + 31;
                      return (
                        <ellipse
                          key={d}
                          cx={dotStartX + dc * 16}
                          cy={dotStartY}
                          rx="5.5"
                          ry="4"
                          fill="#d97706"
                          stroke="#78350f"
                          strokeWidth="0.9"
                        />
                      );
                    })}
                    <text x={x + trayW / 2} y={y + trayH - 12} textAnchor="middle" fontSize={rows === 1 ? '12.5' : '11.5'} fontWeight="800" fill="#065f46">
                      {fmtSplit1000(eachG, 'kg', 'g')} ({fmtIN(eachG)} g)
                    </text>
                  </>
                ) : (
                  <text x={x + trayW / 2} y={y + trayH / 2 + 10} textAnchor="middle" fontSize="12" fontWeight="700" fill="#94a3b8">
                    0 g
                  </text>
                )}
              </g>
            );
          })}
        </svg>
      </Scene>

      <div className="flex flex-wrap items-center justify-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-3.5 py-2 text-xs font-bold text-emerald-950 sm:text-[13px]">
        <CheckCircle2 className="h-4 w-4 text-emerald-700" aria-hidden="true" />
        <span>
          Exact conservation: {trays} × {fmtIN(eachG)} g = <strong>{fmtIN(trays * eachG)} g</strong> (4 kg 800 g)
        </span>
      </div>
    </div>
  );
}

function GroceryDoubleTab() {
  const [checkedIds, setCheckedIds] = useState(['rice', 'flour', 'sugar']);
  const [doubleItem, setDoubleItem] = useState('rice');
  const [scaleId, setScaleId] = useState('base');

  function toggleItem(id) {
    setCheckedIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  }

  const totalBill = GROCERY_ITEMS.reduce((sum, item) => sum + (checkedIds.includes(item.id) ? item.cost : 0), 0);
  const allChecked = checkedIds.length === GROCERY_ITEMS.length;

  const activeDouble = DOUBLE_ITEMS[doubleItem];
  const activeScale = activeDouble.scales.find((s) => s.id === scaleId) || activeDouble.scales[1];

  return (
    <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
      {/* Grocery Bill Card */}
      <div className="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-3.5 shadow-sm">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-teal-100 text-teal-800">
              <Receipt className="h-4 w-4" aria-hidden="true" />
            </span>
            <div>
              <h3 className="text-sm font-bold text-slate-900">Grocery Bill</h3>
            </div>
          </div>
          <div className="flex gap-1.5">
            <Pill active={allChecked} onClick={() => setCheckedIds(GROCERY_ITEMS.map((i) => i.id))}>
              Add All
            </Pill>
            <Pill active={checkedIds.length === 0} onClick={() => setCheckedIds([])}>
              Clear
            </Pill>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2">
          {GROCERY_ITEMS.map((item) => {
            const on = checkedIds.includes(item.id);
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => toggleItem(item.id)}
                className={`flex min-h-[44px] cursor-pointer items-center justify-between gap-2 rounded-xl border px-3 py-2 text-left text-xs font-semibold transition-all ${
                  on
                    ? 'border-teal-600 bg-teal-50 text-teal-950'
                    : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                }`}
              >
                <span className="flex items-center gap-1.5">
                  <span
                    className={`flex h-4 w-4 shrink-0 items-center justify-center rounded border ${
                      on ? 'border-teal-700 bg-teal-700 text-white' : 'border-slate-300 bg-white'
                    }`}
                  >
                    {on && <Check className="h-3 w-3" aria-hidden="true" />}
                  </span>
                  <span>{item.name}</span>
                </span>
                <span className="font-mono font-bold tabular-nums">₹{fmtIN(item.cost)}</span>
              </button>
            );
          })}
        </div>

        <div className="flex items-center justify-between rounded-xl border border-emerald-200 bg-emerald-50 px-3.5 py-2.5">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-emerald-900">
            <ShoppingBag className="h-4 w-4" aria-hidden="true" />
            <span>
              {checkedIds.length} of {GROCERY_ITEMS.length} items
            </span>
          </div>
          <div className="text-right">
            <span className="font-mono text-lg font-black tabular-nums text-emerald-900">₹{fmtIN(totalBill)}</span>
            {allChecked && (
              <span className="ml-2 rounded-full bg-emerald-200/80 px-2 py-0.5 text-[10px] font-bold text-emerald-950">
                Full: ₹{fmtIN(GROCERY_FULL_TOTAL)}
              </span>
            )}
          </div>
        </div>

        <p className="text-center text-[11px] font-medium italic text-slate-500">
          Illustrative rates
        </p>
      </div>

      {/* Doubling Slider Card */}
      <div className="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-3.5 shadow-sm">
        <div className="flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-amber-100 text-amber-800">
            <Scale className="h-4 w-4" aria-hidden="true" />
          </span>
          <div>
            <h3 className="text-sm font-bold text-slate-900">{activeDouble.title}</h3>
          </div>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {Object.values(DOUBLE_ITEMS).map((entry) => (
            <Pill
              key={entry.id}
              active={doubleItem === entry.id}
              onClick={() => {
                setDoubleItem(entry.id);
                setScaleId('base');
              }}
            >
              {entry.label}
            </Pill>
          ))}
        </div>

        <div className="flex items-center justify-center gap-2">
          {activeDouble.scales.map((s) => (
            <Pill key={s.id} active={scaleId === s.id} onClick={() => setScaleId(s.id)} className="flex-1 text-center">
              {s.label}
            </Pill>
          ))}
        </div>

        <div className="flex flex-col gap-2.5 rounded-xl border border-slate-200 bg-slate-50 p-3">
          {activeDouble.scales.map((s) => {
            const isCurrent = s.id === activeScale.id;
            return (
              <div key={s.id} className="flex flex-col gap-1">
                <div className="flex items-center justify-between text-xs font-bold">
                  <span className={isCurrent ? 'text-teal-800' : 'text-slate-500'}>
                    {s.label}: {s.qty}
                  </span>
                  <span className={`font-mono tabular-nums ${isCurrent ? 'text-teal-900' : 'text-slate-500'}`}>
                    {s.metric}
                  </span>
                </div>
                <div className="h-3.5 w-full overflow-hidden rounded-full bg-slate-200/80">
                  <div
                    className={`h-full rounded-full transition-all duration-200 ${
                      isCurrent ? 'bg-teal-600' : 'bg-slate-400/60'
                    }`}
                    style={{ width: `${s.pct}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>

        <CoachTip tone="info" title="Pattern">
          {activeDouble.note}
        </CoachTip>
      </div>
    </div>
  );
}

function ScrapDealerTab() {
  const [weights, setWeights] = useState({
    newspaper: 16,
    iron: 20,
    plastic: 10,
  });

  function setWeight(id, val) {
    setWeights((prev) => ({ ...prev, [id]: val }));
  }

  const grandTotal = SCRAP_LINES.reduce(
    (sum, line) => sum + (weights[line.id] / line.bundleKg) * line.bundlePrice,
    0
  );

  return (
    <div className="flex flex-col gap-3">
      <div className="grid grid-cols-1 gap-3">
        {SCRAP_LINES.map((line) => {
          const kg = weights[line.id];
          const rupees = (kg / line.bundleKg) * line.bundlePrice;
          const xStart = 44;
          const xEnd = 556;
          const span = xEnd - xStart;
          const curX = xStart + (kg / line.maxKg) * span;
          const jumpX = xStart + (line.bundleKg / line.maxKg) * span;

          return (
            <div key={line.id} className={`flex flex-col gap-2 rounded-2xl border p-3 shadow-2xs ${line.bgSoft}`}>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-sm font-extrabold text-slate-900">{line.name}</span>
                  <span className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${line.badgeClass}`}>
                    {line.rateLabel}
                  </span>
                </div>
                <div className="font-mono text-sm font-black tabular-nums text-slate-900">
                  {kg} kg → ₹{fmtIN(rupees)}
                </div>
              </div>

              <svg viewBox="0 0 600 76" className="h-auto w-full" role="img" aria-label={`${line.name} double number line`}>
                {/* Jump arc showing one bundle */}
                <path
                  d={`M ${xStart} 24 Q ${(xStart + jumpX) / 2} 4 ${jumpX} 24`}
                  fill="none"
                  stroke={line.accent}
                  strokeWidth="1.8"
                  strokeDasharray="3 2"
                />
                <text x={xStart} y="11" textAnchor="start" fontSize="9.5" fontWeight="700" fill={line.accent}>
                  {line.jumpText}
                </text>

                {/* Top track: kg */}
                <text x="12" y="30" fontSize="10.5" fontWeight="800" fill="#334155">
                  kg
                </text>
                <line x1={xStart} y1="26" x2={xEnd} y2="26" stroke="#94a3b8" strokeWidth="2.5" strokeLinecap="round" />
                <line x1={xStart} y1="26" x2={curX} y2="26" stroke={line.accent} strokeWidth="4" strokeLinecap="round" />

                {/* Bottom track: ₹ */}
                <text x="12" y="61" fontSize="10.5" fontWeight="800" fill="#0f766e">
                  ₹
                </text>
                <line x1={xStart} y1="57" x2={xEnd} y2="57" stroke="#94a3b8" strokeWidth="2.5" strokeLinecap="round" />
                <line x1={xStart} y1="57" x2={curX} y2="57" stroke="#0f766e" strokeWidth="4" strokeLinecap="round" />

                {/* Ticks */}
                {line.ticks.map((t) => {
                  const tx = xStart + (t / line.maxKg) * span;
                  const tv = (t / line.bundleKg) * line.bundlePrice;
                  const active = t === kg;
                  return (
                    <g key={t}>
                      <line x1={tx} y1="21" x2={tx} y2="31" stroke={active ? line.accent : '#64748b'} strokeWidth={active ? '2.5' : '1.5'} />
                      <text x={tx} y="42" textAnchor="middle" fontSize="9.5" fontWeight={active ? '800' : '600'} fill={active ? line.accent : '#475569'}>
                        {t}
                      </text>
                      <line x1={tx} y1="52" x2={tx} y2="62" stroke={active ? '#0f766e' : '#64748b'} strokeWidth={active ? '2.5' : '1.5'} />
                      <text x={tx} y="73" textAnchor="middle" fontSize="9.5" fontWeight={active ? '800' : '600'} fill={active ? '#0f766e' : '#475569'}>
                        ₹{fmtIN(tv)}
                      </text>
                    </g>
                  );
                })}

                {/* Active connector + markers */}
                <line x1={curX} y1="26" x2={curX} y2="57" stroke={line.accent} strokeWidth="2" strokeDasharray="3 2" />
                <circle cx={curX} cy="26" r="5" fill={line.accent} stroke="#ffffff" strokeWidth="1.5" />
                <circle cx={curX} cy="57" r="5" fill="#0f766e" stroke="#ffffff" strokeWidth="1.5" />
              </svg>

              <SliderControl
                label={`${line.name} kg`}
                value={kg}
                min={0}
                max={line.maxKg}
                step={line.bundleKg}
                onChange={(val) => setWeight(line.id, val)}
                displayValue={`${kg} kg (₹${fmtIN(rupees)})`}
              />
            </div>
          );
        })}
      </div>

      <div className="flex flex-wrap items-center justify-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-3.5 py-2 text-xs font-bold text-emerald-950 sm:text-[13px]">
        <span>
          Scrap bill total: <strong>₹{fmtIN(grandTotal)}</strong>
        </span>
        <span className="text-emerald-700">
          (Default NCERT: ₹128 + ₹400 + ₹60 = ₹588)
        </span>
      </div>

      <CoachTip tone="oops" title="Bundle rate">
        Iron ₹200 / 10 kg (₹20/kg) · Plastic ₹30 / 5 kg (₹6/kg).
      </CoachTip>
    </div>
  );
}

export default function S05WeightMarketSim() {
  const [tab, setTab] = useState('sacks');

  return (
    <LabShell>
      <div className="flex flex-wrap items-center justify-center gap-2">
        {TABS.map((t) => (
          <Pill key={t.id} active={tab === t.id} onClick={() => setTab(t.id)}>
            {t.label}
          </Pill>
        ))}
      </div>

      {tab === 'sacks' && <PotatoSacksTab />}
      {tab === 'nuts' && <ShareNutsTab />}
      {tab === 'grocery' && <GroceryDoubleTab />}
      {tab === 'scrap' && <ScrapDealerTab />}
    </LabShell>
  );
}
