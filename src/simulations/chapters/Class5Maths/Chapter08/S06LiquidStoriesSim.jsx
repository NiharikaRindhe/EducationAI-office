import { useState } from 'react';
import { AlertTriangle, CheckCircle2, CupSoda, Droplets, Fuel, Package, RotateCcw } from 'lucide-react';
import { LabShell, Pill, Scene } from '../../Class6Maths/Chapter01/sims/MathUI';
import { CoachTip, JugIcon } from './Ch08Art';
import { CONTAINER_RACKS, fmtIN, fmtSplit1000, PETROL_LEDGER } from './ch08Configs';

const TABS = [
  { id: 'rack', label: 'Container Rack' },
  { id: 'petrol', label: 'Petrol Pump' },
  { id: 'milk', label: 'Milk Booth' },
  { id: 'juice', label: 'Juice Stall' },
  { id: 'oil', label: 'Oil & Buttermilk' },
];

const PETROL_TOTAL_L = PETROL_LEDGER.reduce((sum, row) => sum + row.totalL, 0);
const PETROL_MAX_L = Math.max(...PETROL_LEDGER.map((r) => r.totalL));

function jugHeight(capacityMl) {
  if (capacityMl >= 1000) return 62;
  if (capacityMl >= 500) return 50;
  return 38;
}

function jugWidth(capacityMl) {
  if (capacityMl >= 1000) return 44;
  if (capacityMl >= 500) return 38;
  return 30;
}

function ContainerRackTab() {
  const [halfFull, setHalfFull] = useState(false);

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center justify-center gap-2">
        <Pill active={!halfFull} onClick={() => setHalfFull(false)}>
          Full (100%)
        </Pill>
        <Pill active={halfFull} onClick={() => setHalfFull(true)}>
          Half-Full (50%)
        </Pill>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {CONTAINER_RACKS.map((rack) => {
          const currentTotalMl = halfFull ? rack.totalMl / 2 : rack.totalMl;
          const totalW = rack.items.reduce((acc, cap) => acc + jugWidth(cap) + 26, -26);
          let cursorX = Math.max(14, (240 - totalW) / 2);

          return (
            <Scene key={rack.id} className="p-3">
              <div className="mb-1 flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-extrabold text-slate-800">{rack.label}</span>
                <span className="rounded-full bg-slate-100 px-2.5 py-0.5 font-mono text-[11px] font-bold text-slate-800">
                  MAX: {fmtIN(rack.totalMl)} ml ({fmtSplit1000(rack.totalMl, 'l', 'ml')})
                </span>
              </div>

              <svg viewBox="0 0 240 100" className="mx-auto h-auto w-full max-w-[260px]" role="img" aria-label={`${rack.label} measuring jugs`}>
                {/* Shelf line */}
                <line x1="12" y1="78" x2="228" y2="78" stroke="#94a3b8" strokeWidth="3" strokeLinecap="round" />

                {rack.items.map((cap, idx) => {
                  const w = jugWidth(cap);
                  const h = jugHeight(cap);
                  const x = cursorX;
                  cursorX += w + 26;
                  const fillMl = halfFull ? cap / 2 : cap;
                  const label = cap === 1000 ? '1 l' : `${cap} ml`;
                  return (
                    <JugIcon
                      key={`${rack.id}-${idx}`}
                      x={x}
                      y={77 - h}
                      w={w}
                      h={h}
                      capacityMl={cap}
                      fillMl={fillMl}
                      liquid={halfFull ? '#38bdf8' : '#0284c7'}
                      label={label}
                    />
                  );
                })}
              </svg>

              <div className="mt-1 flex items-center justify-between rounded-lg bg-sky-50 px-2.5 py-1.5 text-[11.5px] font-bold text-sky-950">
                <span className="flex items-center gap-1">
                  <Droplets className="h-3.5 w-3.5 text-sky-600" aria-hidden="true" />
                  Liquid now: {fmtIN(currentTotalMl)} ml
                </span>
                <span className="font-mono text-emerald-800">
                  Capacity still {fmtIN(rack.totalMl)} ml
                </span>
              </div>
            </Scene>
          );
        })}
      </div>

      <CoachTip tone="aha" title="Capacity">
        {halfFull
          ? 'Half-full liquid — MAX capacity unchanged.'
          : 'MAX capacity shown per jug.'}
      </CoachTip>
    </div>
  );
}

function PetrolPumpTab() {
  const [selectedId, setSelectedId] = useState('bus');

  const selected = PETROL_LEDGER.find((r) => r.id === selectedId) || PETROL_LEDGER[1];
  const busRow = PETROL_LEDGER.find((r) => r.id === 'bus');
  const truckRow = PETROL_LEDGER.find((r) => r.id === 'truck');
  const busMinusTruck = (busRow?.totalL || 0) - (truckRow?.totalL || 0);

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center justify-center gap-2">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-300 bg-amber-50 px-3 py-1 text-[11.5px] font-bold text-amber-900">
          <Fuel className="h-3.5 w-3.5" aria-hidden="true" />
          Fictional numbers
        </span>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-teal-300 bg-teal-50 px-3 py-1 text-[11.5px] font-bold text-teal-900">
          Buses − Trucks = {fmtIN(busMinusTruck)} l
        </span>
      </div>

      <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
        {/* Interactive table */}
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-100 text-[11px] font-bold text-slate-600">
              <tr>
                <th className="px-3 py-2">Vehicle</th>
                <th className="px-2 py-2 text-right">Count × Each</th>
                <th className="px-3 py-2 text-right">Litres</th>
              </tr>
            </thead>
            <tbody>
              {PETROL_LEDGER.map((row) => {
                const active = row.id === selectedId;
                const isCompare = row.id === 'bus' || row.id === 'truck';
                return (
                  <tr
                    key={row.id}
                    onClick={() => setSelectedId(row.id)}
                    className={`cursor-pointer border-t border-slate-100 transition-colors ${
                      active ? 'bg-teal-50 font-bold text-teal-950' : 'hover:bg-slate-50'
                    }`}
                  >
                    <td className="px-3 py-2.5">
                      <span className="flex items-center gap-1.5">
                        {row.vehicle}
                        {isCompare && (
                          <span className="rounded bg-amber-100 px-1.5 py-0.5 text-[9.5px] font-bold text-amber-900">
                            Compare
                          </span>
                        )}
                      </span>
                    </td>
                    <td className="px-2 py-2.5 text-right font-mono tabular-nums text-slate-600">
                      {row.count} × {fmtIN(row.eachL)} l
                    </td>
                    <td className="px-3 py-2.5 text-right font-mono font-bold tabular-nums">
                      {fmtIN(row.totalL)} l
                    </td>
                  </tr>
                );
              })}
            </tbody>
            <tfoot className="border-t-2 border-emerald-200 bg-emerald-50 font-extrabold text-emerald-950">
              <tr>
                <td className="px-3 py-2.5" colSpan={2}>
                  Total Sold
                </td>
                <td className="px-3 py-2.5 text-right font-mono text-sm tabular-nums">
                  {fmtIN(PETROL_TOTAL_L)} l
                </td>
              </tr>
            </tfoot>
          </table>
        </div>

        {/* Horizontal bar SVG */}
        <Scene className="flex flex-col justify-center p-3">
          <svg viewBox="0 0 420 185" className="h-auto w-full" role="img" aria-label="Horizontal bar chart of petrol sold by vehicle">
            {PETROL_LEDGER.map((row, i) => {
              const y = 16 + i * 33;
              const barW = Math.max(8, Math.round((row.totalL / PETROL_MAX_L) * 230));
              const active = row.id === selectedId;
              const barColor =
                row.id === 'bus'
                  ? '#0f766e'
                  : row.id === 'truck'
                  ? '#d97706'
                  : active
                  ? '#0284c7'
                  : '#64748b';
              return (
                <g key={row.id} onClick={() => setSelectedId(row.id)} style={{ cursor: 'pointer' }}>
                  <text
                    x="104"
                    y={y + 16}
                    textAnchor="end"
                    fontSize="11"
                    fontWeight={active ? '800' : '600'}
                    fill={active ? '#0f172a' : '#475569'}
                  >
                    {row.vehicle}
                  </text>
                  <rect x="112" y={y + 3} width="230" height="20" rx="6" fill="#e2e8f0" opacity="0.55" />
                  <rect
                    x="112"
                    y={y + 3}
                    width={barW}
                    height="20"
                    rx="6"
                    fill={barColor}
                    opacity={active ? 1 : 0.8}
                  />
                  <text x={112 + barW + 8} y={y + 17} fontSize="11" fontWeight="800" fill={active ? '#0f172a' : '#334155'}>
                    {fmtIN(row.totalL)} l
                  </text>
                </g>
              );
            })}
          </svg>
          <p className="mt-1 text-center text-[11.5px] font-semibold text-slate-600">
            Selected: <strong>{selected.vehicle}</strong> — {selected.count} × {fmtIN(selected.eachL)} l ={' '}
            <strong>{fmtIN(selected.totalL)} l</strong>
          </p>
        </Scene>
      </div>

      <CoachTip tone="aha" title="Compare">
        Buses 1,800 l − Trucks 1,500 l = <strong>{fmtIN(busMinusTruck)} l</strong> · Total <strong>{fmtIN(PETROL_TOTAL_L)} l</strong>.
      </CoachTip>
    </div>
  );
}

function MilkBoothTab() {
  const [glassesPoured, setGlassesPoured] = useState(false);
  const [leftoverAdded, setLeftoverAdded] = useState(false);
  const [priced, setPriced] = useState(false);

  const pouredMl = glassesPoured ? 8 * 360 : 0;
  const leftoverMl = leftoverAdded ? 120 : 0;
  const totalMl = pouredMl + leftoverMl;
  const conserved = glassesPoured && leftoverAdded && totalMl === 3000;

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center justify-center gap-2">
        <Pill active={glassesPoured} onClick={() => setGlassesPoured(true)}>
          Pour 8 Glasses
        </Pill>
        <Pill active={leftoverAdded} onClick={() => setLeftoverAdded(true)}>
          Add 120 ml Leftover
        </Pill>
        <Pill active={priced} onClick={() => setPriced(true)}>
          Price at ₹40/l
        </Pill>
        {(glassesPoured || leftoverAdded || priced) && (
          <button
            type="button"
            onClick={() => {
              setGlassesPoured(false);
              setLeftoverAdded(false);
              setPriced(false);
            }}
            className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-600 hover:bg-slate-50"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            Reset
          </button>
        )}
      </div>

      <Scene className="p-2 sm:p-3">
        <svg viewBox="0 0 640 206" className="mx-auto h-auto w-full max-w-[640px]" role="img" aria-label="8 milk glasses of 360 ml plus 120 ml leftover equals 3 litres">
          {/* 8 glasses box */}
          <rect x="16" y="20" width="406" height="166" rx="14" fill="#fefce8" stroke="#ca8a04" strokeWidth="1.6" strokeDasharray="5 4" />
          <text x="219" y="42" textAnchor="middle" fontSize="12" fontWeight="800" fill="#854d0e">
            8 Milk Glasses × 360 ml
          </text>

          {Array.from({ length: 8 }).map((_, i) => {
            const x = 30 + i * 48;
            const y = 62;
            const fillH = glassesPoured ? 52 : 0;
            return (
              <g key={i}>
                <rect x={x} y={y} width="38" height="66" rx="5" fill="#f8fafc" stroke="#334155" strokeWidth="1.8" />
                {fillH > 0 && (
                  <rect x={x + 2.5} y={y + 64 - fillH} width="33" height={fillH} rx="3" fill="#fef08a" stroke="#eab308" strokeWidth="0.6" />
                )}
                <text x={x + 19} y={y + 82} textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#475569">
                  {glassesPoured ? '360' : '0'}
                </text>
              </g>
            );
          })}

          <text x="219" y="169" textAnchor="middle" fontSize="14" fontWeight="800" fill="#713f12">
            {glassesPoured ? '= 2,880 ml' : 'Tap "Pour 8 Glasses"'}
          </text>

          {/* Plus icon */}
          <text x="438" y="108" textAnchor="middle" fontSize="22" fontWeight="800" fill="#0f766e">
            +
          </text>

          {/* Leftover bottle */}
          <g opacity={leftoverAdded ? 1 : 0.45}>
            <JugIcon
              x={454}
              y={58}
              w={42}
              h={68}
              capacityMl={1000}
              fillMl={leftoverAdded ? 120 : 0}
              liquid="#fde047"
              label="120 ml"
            />
          </g>
          <text x="475" y="156" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#475569">
            Bottle left
          </text>

          {/* Summary panel */}
          <rect
            x="522"
            y="34"
            width="104"
            height="138"
            rx="16"
            fill={conserved ? '#ecfdf5' : '#f8fafc'}
            stroke={conserved ? '#059669' : '#94a3b8'}
            strokeWidth="2"
          />
          <text x="574" y="59" textAnchor="middle" fontSize="11" fontWeight="700" fill={conserved ? '#047857' : '#64748b'}>
            Total Milk
          </text>
          <text x="574" y="88" textAnchor="middle" fontSize="17" fontWeight="900" fill={conserved ? '#065f46' : '#334155'}>
            {fmtIN(totalMl)} ml
          </text>
          <text x="574" y="108" textAnchor="middle" fontSize="12.5" fontWeight="800" fill={conserved ? '#047857' : '#64748b'}>
            {totalMl === 3000 ? '= 3 l' : ''}
          </text>
          <line x1="538" y1="120" x2="610" y2="120" stroke={conserved ? '#a7f3d0' : '#cbd5e1'} strokeWidth="1.5" />
          <text x="574" y="139" textAnchor="middle" fontSize="10" fontWeight="700" fill="#475569">
            {priced ? '3 l × ₹40/l' : 'Cost @ ₹40/l'}
          </text>
          <text x="574" y="159" textAnchor="middle" fontSize="16" fontWeight="900" fill={priced ? '#0f766e' : '#94a3b8'}>
            {priced ? '₹120' : '—'}
          </text>
        </svg>
      </Scene>

      {conserved && (
        <div className="flex flex-wrap items-center justify-center gap-2 rounded-xl border border-emerald-300 bg-emerald-50 px-3.5 py-2 text-xs font-bold text-emerald-950 sm:text-[13px]">
          <CheckCircle2 className="h-4 w-4 text-emerald-700" aria-hidden="true" />
          <span>
            2,880 ml + 120 ml = <strong>3,000 ml = 3 l</strong>
            {priced ? ' · 3 l × ₹40/l = ₹120' : ''}
          </span>
        </div>
      )}
    </div>
  );
}

function JuiceStallTab() {
  const [served, setServed] = useState(0);

  const MAX_GLASSES = 20;
  const TANK_ML = 5000;
  const GLASS_ML = 250;
  const PRICE = 25;

  const leftMl = TANK_ML - served * GLASS_ML;
  const revenue = served * PRICE;
  const fillRatio = leftMl / TANK_ML;
  const innerTankH = 128;
  const fillH = Math.round(innerTankH * fillRatio);

  const tenNext = Math.min(MAX_GLASSES, served + 10);
  const tenLeftAfter = TANK_ML - tenNext * GLASS_ML;

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center justify-center gap-2">
        <Pill active={false} disabled={served >= MAX_GLASSES} onClick={() => setServed((v) => Math.min(MAX_GLASSES, v + 1))}>
          Serve 1 Glass
        </Pill>
        <Pill active={false} disabled={served > 10} onClick={() => setServed(tenNext)}>
          Serve 10 Glasses ({fmtIN(tenLeftAfter)} ml left)
        </Pill>
        <Pill active={served === MAX_GLASSES} onClick={() => setServed(MAX_GLASSES)}>
          Serve All 20 (Empty!)
        </Pill>
        <button
          type="button"
          onClick={() => setServed(0)}
          className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
        >
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          Reset
        </button>
      </div>

      <Scene className="p-2 sm:p-3">
        <svg viewBox="0 0 640 212" className="mx-auto h-auto w-full max-w-[640px]" role="img" aria-label="5 litre juice tank serving 20 glasses of 250 ml each">
          {/* Tank on left */}
          <text x="122" y="24" textAnchor="middle" fontSize="12.5" fontWeight="800" fill="#9a3412">
            5 l Juice Tank (5,000 ml)
          </text>
          <rect x="64" y="34" width="116" height="136" rx="12" fill="#fff7ed" stroke="#9a3412" strokeWidth="2.4" />
          {fillH > 0 && (
            <rect x="67" y={167 - fillH} width="110" height={fillH} rx="8" fill="#fb923c" opacity="0.88" />
          )}
          {/* Tick marks 1l..4l */}
          {[1, 2, 3, 4].map((l) => {
            const ty = 167 - (l / 5) * innerTankH;
            return (
              <g key={l}>
                <line x1="67" y1={ty} x2="84" y2={ty} stroke="#7c2d12" strokeWidth="1.2" opacity="0.7" />
                <text x="58" y={ty + 4} textAnchor="end" fontSize="9.5" fontWeight="700" fill="#7c2d12">
                  {l} l
                </text>
              </g>
            );
          })}
          <text x="122" y="192" textAnchor="middle" fontSize="13" fontWeight="800" fill={leftMl === 0 ? '#64748b' : '#c2410c'}>
            Left: {fmtIN(leftMl)} ml
          </text>

          {/* Right: 20 glasses (5 x 4) */}
          <rect x="224" y="26" width="398" height="156" rx="14" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
          <text x="423" y="47" textAnchor="middle" fontSize="12" fontWeight="800" fill="#334155">
            250 ml Glasses at ₹25 each ({served} / 20 served)
          </text>
          {Array.from({ length: MAX_GLASSES }).map((_, i) => {
            const col = i % 5;
            const row = Math.floor(i / 5);
            const x = 248 + col * 72;
            const y = 58 + row * 29;
            const isServed = i < served;
            return (
              <g key={i}>
                <rect
                  x={x}
                  y={y}
                  width="58"
                  height="22"
                  rx="6"
                  fill={isServed ? '#fed7aa' : '#ffffff'}
                  stroke={isServed ? '#ea580c' : '#cbd5e1'}
                  strokeWidth="1.5"
                />
                <text x={x + 29} y={y + 15} textAnchor="middle" fontSize="9.5" fontWeight="700" fill={isServed ? '#9a3412' : '#94a3b8'}>
                  {isServed ? '₹25 ✓' : `${i + 1}`}
                </text>
              </g>
            );
          })}
          <text x="423" y="196" textAnchor="middle" fontSize="12.5" fontWeight="800" fill="#0f766e">
            <tspan>Collected: {served} × ₹25 = </tspan>
            <tspan fill="#047857">₹{fmtIN(revenue)} revenue</tspan>
          </text>
        </svg>
      </Scene>

      <div className="flex flex-wrap items-center justify-center gap-2">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-300 bg-emerald-50 px-3.5 py-1.5 text-xs font-extrabold text-emerald-950">
          <CupSoda className="h-4 w-4 text-emerald-700" aria-hidden="true" />
          ₹{fmtIN(revenue)} revenue {served === MAX_GLASSES ? '(All 20 served!)' : `(Full tank = ₹500 revenue)`}
        </span>
      </div>

      <CoachTip tone="info" title="Revenue ≠ Profit">
        ₹500 = revenue (before costs).
      </CoachTip>
    </div>
  );
}

function OilButtermilkTab() {
  const [dealt, setDealt] = useState(false);
  const [trapShown, setTrapShown] = useState(false);

  return (
    <div className="flex flex-col gap-3">
      {/* Oil Sharing Card */}
      <div className="flex flex-col gap-2.5 rounded-2xl border border-slate-200 bg-white p-3.5 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-amber-100 text-amber-800">
              <Package className="h-4 w-4" aria-hidden="true" />
            </span>
            <div>
              <h3 className="text-sm font-bold text-slate-900">Oil Sharing: 8 l 400 ml ÷ 7 Tins</h3>
              <p className="text-[11px] font-medium text-slate-500">8,400 ml ÷ 7 = 1,200 ml (1 l 200 ml) per tin</p>
            </div>
          </div>
          <Pill active={dealt} onClick={() => setDealt((v) => !v)}>
            {dealt ? 'Reset Tins' : 'Deal into 7 Tins'}
          </Pill>
        </div>

        <Scene className="p-2">
          <svg viewBox="0 0 640 108" className="mx-auto h-auto w-full max-w-[640px]" role="img" aria-label="7 oil tins holding 1,200 ml each">
            {Array.from({ length: 7 }).map((_, i) => (
              <JugIcon
                key={i}
                x={28 + i * 86}
                y={14}
                w={42}
                h={62}
                capacityMl={1500}
                fillMl={dealt ? 1200 : 0}
                liquid="#eab308"
                label={dealt ? '1,200 ml' : `Tin ${i + 1}`}
              />
            ))}
          </svg>
        </Scene>

        {dealt && (
          <div className="flex items-center justify-center gap-1.5 rounded-xl border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-xs font-bold text-emerald-950">
            <CheckCircle2 className="h-3.5 w-3.5 text-emerald-700" aria-hidden="true" />
            7 × 1,200 ml = <strong>8,400 ml (8 l 400 ml)</strong> · Each tin holds <strong>1 l 200 ml</strong>
          </div>
        )}
      </div>

      {/* Buttermilk Cans Card */}
      <div className="flex flex-col gap-2.5 rounded-2xl border border-slate-200 bg-white p-3.5 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className="text-sm font-bold text-slate-900">Buttermilk Cans: 8 × 1 l 75 ml</h3>
            <p className="text-[11px] font-medium text-slate-500">1 l 75 ml = 1,075 ml → 8 × 1,075 ml = 8,600 ml (8 l 600 ml)</p>
          </div>
          <div className="flex flex-wrap gap-1.5">
            <Pill active={!trapShown} onClick={() => setTrapShown(false)}>
              Correct: 8,600 ml
            </Pill>
            <button
              type="button"
              onClick={() => setTrapShown(true)}
              className={`inline-flex cursor-pointer items-center gap-1 rounded-full border px-3 py-1.5 text-xs font-bold transition-all ${
                trapShown
                  ? 'border-amber-600 bg-amber-500 text-white shadow-xs'
                  : 'border-amber-300 bg-amber-50 text-amber-900 hover:bg-amber-100'
              }`}
            >
              <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" />
              Oops: 8 × 175 ml?
            </button>
          </div>
        </div>

        <Scene className="p-2">
          <svg viewBox="0 0 640 106" className="mx-auto h-auto w-full max-w-[640px]" role="img" aria-label="8 buttermilk cans of 1 l 75 ml each">
            {Array.from({ length: 8 }).map((_, i) => {
              const x = 18 + i * 76;
              return (
                <g key={i}>
                  <rect x={x} y={14} width="64" height="58" rx="9" fill="#f0f9ff" stroke="#0284c7" strokeWidth="1.8" />
                  <rect x={x + 12} y={7} width="40" height="7" rx="3" fill="#0369a1" />
                  <text x={x + 32} y={37} textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#0c4a6e">
                    {trapShown ? '175 ml?' : '1,075 ml'}
                  </text>
                  <text x={x + 32} y={55} textAnchor="middle" fontSize="9.5" fontWeight="700" fill={trapShown ? '#b45309' : '#0284c7'}>
                    {trapShown ? 'no zero!' : '1 l + 75 ml'}
                  </text>
                </g>
              );
            })}
            <text x="320" y="96" textAnchor="middle" fontSize="12.5" fontWeight="800" fill={trapShown ? '#b45309' : '#065f46'}>
              {trapShown
                ? '8 × 175 ml = 1,400 ml (Way too small!)'
                : '8 × 1,000 ml (8,000 ml) + 8 × 75 ml (600 ml) = 8,600 ml (8 l 600 ml)'}
            </text>
          </svg>
        </Scene>

        {trapShown ? (
          <CoachTip tone="oops" title="Zero Trap">
            <strong>1,075 ml (not 175 ml)</strong> — keep the hundreds zero!
          </CoachTip>
        ) : (
          <CoachTip tone="aha" title="1 l 75 ml">
            <strong>1,075 ml (not 175 ml)</strong> · 8 cans = <strong>8,600 ml</strong>.
          </CoachTip>
        )}
      </div>
    </div>
  );
}

export default function S06LiquidStoriesSim() {
  const [tab, setTab] = useState('rack');

  return (
    <LabShell>
      <div className="flex flex-wrap items-center justify-center gap-2">
        {TABS.map((t) => (
          <Pill key={t.id} active={tab === t.id} onClick={() => setTab(t.id)}>
            {t.label}
          </Pill>
        ))}
      </div>

      {tab === 'rack' && <ContainerRackTab />}
      {tab === 'petrol' && <PetrolPumpTab />}
      {tab === 'milk' && <MilkBoothTab />}
      {tab === 'juice' && <JuiceStallTab />}
      {tab === 'oil' && <OilButtermilkTab />}
    </LabShell>
  );
}
