import { useState } from 'react';
import { Minus, Play, Plus, RotateCcw } from 'lucide-react';
import { LabShell, Pill, Scene } from '../../Class6Maths/Chapter01/sims/MathUI';
import { TransportIcon, VehiclePackIcon } from './Ch01Art';
import { TRANSPORTS, TRIP_VEHICLES, fmtIndian } from './ch01Configs';

const MAX_LOG = Math.log10(32000);
const SCALE_TICKS = [
  { km: 3, label: '3 km' },
  { km: 20, label: '20' },
  { km: 100, label: '100' },
  { km: 1000, label: '1k' },
  { km: 28000, label: '28k+' },
];

function logPct(km) {
  return (Math.log10(Math.max(1, km)) / MAX_LOG) * 100;
}

function CyclistRoadScene({ hours, rate }) {
  const maxHours = 6;
  const startX = 48;
  const endX = 592;
  const span = endX - startX;
  const slotW = span / maxHours;
  const riderX = startX + hours * slotW;

  return (
    <div className="w-full max-w-2xl overflow-hidden rounded-2xl border border-sky-200 bg-gradient-to-b from-sky-100 via-sky-50 to-emerald-50 shadow-2xs">
      <svg viewBox="0 0 640 162" className="block h-auto w-full" role="img" aria-label={`Cyclist riding ${hours} hours at ${rate} km each hour for ${hours * rate} km total`}>
        {/* Soft sky clouds */}
        <g fill="#ffffff" opacity="0.85">
          <ellipse cx="110" cy="28" rx="26" ry="10" />
          <ellipse cx="128" cy="22" rx="18" ry="11" />
          <ellipse cx="470" cy="34" rx="30" ry="11" />
          <ellipse cx="494" cy="27" rx="18" ry="10" />
        </g>

        {/* Distant rolling hills */}
        <path d="M0 105 Q95 62 210 98 T440 94 T640 102 V120 H0 Z" fill="#bbf7d0" />
        <path d="M0 112 Q140 82 290 108 T640 105 V126 H0 Z" fill="#86efac" />

        {/* Paved road */}
        <rect x="0" y="114" width="640" height="36" fill="#334155" />
        <rect x="0" y="114" width="640" height="3" fill="#64748b" />
        <rect x="0" y="147" width="640" height="15" fill="#4ade80" />
        <line x1="16" y1="132" x2="624" y2="132" stroke="#fde047" strokeWidth="2.5" strokeDasharray="12 10" opacity="0.7" />

        {/* Start post */}
        <line x1={startX} y1="78" x2={startX} y2="116" stroke="#475569" strokeWidth="3" />
        <rect x={startX - 18} y="66" width="36" height="18" rx="5" fill="#0f172a" />
        <text x={startX} y="78" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#ffffff" fontFamily="monospace">
          0 km
        </text>

        {/* Empty future guide dots */}
        {Array.from({ length: maxHours }, (_, i) => {
          const x = startX + (i + 1) * slotW;
          return (
            <circle
              key={`dot-${i}`}
              cx={x}
              cy="132"
              r="3"
              fill="#94a3b8"
              opacity={i < hours ? 0 : 0.6}
            />
          );
        })}

        {/* Glowing road-milestone hop blocks */}
        {Array.from({ length: hours }, (_, i) => {
          const x1 = startX + i * slotW;
          const midX = x1 + slotW / 2;
          const x2 = x1 + slotW;
          return (
            <g key={`hop-${i}`}>
              {/* Glowing jump arc */}
              <path
                d={`M ${x1 + 3} 114 Q ${midX} 74 ${x2 - 3} 114`}
                fill="none"
                stroke="#14b8a6"
                strokeWidth="3"
                strokeLinecap="round"
                opacity="0.8"
              />
              {/* Glowing road segment block */}
              <rect
                x={x1 + 3}
                y="118"
                width={slotW - 6}
                height="26"
                rx="6"
                fill="#0f766e"
                stroke="#5eead4"
                strokeWidth="2"
              />
              <text
                x={midX}
                y="134.5"
                textAnchor="middle"
                fontSize="12"
                fontWeight="900"
                fill="#ffffff"
                fontFamily="monospace"
              >
                +{rate} km
              </text>
              {/* Cumulative milestone flag */}
              <line x1={x2} y1="88" x2={x2} y2="116" stroke="#0f766e" strokeWidth="2" />
              <rect
                x={x2 - 19}
                y="70"
                width="38"
                height="18"
                rx="9"
                fill={i === hours - 1 ? '#f59e0b' : '#ffffff'}
                stroke={i === hours - 1 ? '#b45309' : '#0f766e'}
                strokeWidth="1.8"
              />
              <text
                x={x2}
                y="82"
                textAnchor="middle"
                fontSize="9.5"
                fontWeight="900"
                fill={i === hours - 1 ? '#451a03' : '#0f766e'}
                fontFamily="monospace"
              >
                {(i + 1) * rate}
              </text>
            </g>
          );
        })}

        {/* Animated Cyclist riding to latest milestone */}
        <g
          style={{
            transform: `translateX(${riderX - 24}px)`,
            transition: 'transform 500ms ease-out',
          }}
        >
          <circle cx="14" cy="107" r="7" fill="#ffffff" fillOpacity="0.45" stroke="#0f766e" strokeWidth="2.5" />
          <circle cx="34" cy="107" r="7" fill="#ffffff" fillOpacity="0.45" stroke="#0f766e" strokeWidth="2.5" />
          <path d="M14 107 L23 95 L34 107 M23 95 L20 107 H28 M31 92 H36 L34 107" stroke="#0d9488" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          {/* Friendly cyclist rider */}
          <circle cx="24" cy="81" r="5" fill="#f59e0b" stroke="#92400e" strokeWidth="1.2" />
          <path d="M24 86 L23 96 L18 103 M24 88 L31 92" stroke="#0f172a" strokeWidth="2.6" strokeLinecap="round" fill="none" />
        </g>
      </svg>
    </div>
  );
}

function WavingKidDot({ index }) {
  const colors = ['#f43f5e', '#0ea5e9', '#8b5cf6', '#10b981', '#f97316'];
  const shirt = colors[index % colors.length];
  return (
    <svg width="26" height="32" viewBox="0 0 26 32" className="shrink-0" aria-hidden="true">
      {/* Head */}
      <circle cx="13" cy="8" r="5.2" fill="#fde68a" stroke="#92400e" strokeWidth="1.3" />
      <circle cx="11.3" cy="7.5" r="0.9" fill="#451a03" />
      <circle cx="14.7" cy="7.5" r="0.9" fill="#451a03" />
      <path d="M11 10 Q13 11.8 15 10" stroke="#78350f" strokeWidth="1.1" fill="none" strokeLinecap="round" />
      {/* Body */}
      <rect x="8.5" y="14" width="9" height="10" rx="3.5" fill={shirt} />
      {/* Waving raised arms */}
      <path d="M8.5 16.5 L3.5 11" stroke={shirt} strokeWidth="2.6" strokeLinecap="round" />
      <path d="M17.5 16.5 L22.5 10.5" stroke={shirt} strokeWidth="2.6" strokeLinecap="round" />
      {/* Legs */}
      <line x1="11" y1="24" x2="10" y2="30" stroke="#334155" strokeWidth="2.4" strokeLinecap="round" />
      <line x1="15" y1="24" x2="16" y2="30" stroke="#334155" strokeWidth="2.4" strokeLinecap="round" />
    </svg>
  );
}

function OpenStoryBookSvg({ pages, wordsPerPage }) {
  // Thickness grows smoothly from 50 -> 500 pages
  const stackHeight = 4 + Math.round(((pages - 50) / 450) * 26);
  const stackLayers = Math.max(2, Math.round(pages / 50));
  // Word bars grow from 10 -> 100 words/page (1..10 neat lines per page)
  const wordLines = Math.max(1, Math.round(wordsPerPage / 10));
  const yBase = 152;
  const coverBottom = yBase + stackHeight + 9;

  return (
    <div className="w-full max-w-md rounded-2xl border border-amber-100 bg-gradient-to-b from-amber-50/70 to-white px-3 py-3">
      <svg viewBox="0 0 460 218" className="mx-auto block h-auto w-full" role="img" aria-label={`Open book with ${pages} pages and about ${wordsPerPage} words per page`}>
        {/* Soft table shadow */}
        <ellipse cx="230" cy={coverBottom + 6} rx="188" ry="12" fill="#cbd5e1" opacity="0.5" />

        {/* Hardcover base */}
        <path
          d={`M 38 ${yBase - 6} L 214 ${yBase - 6} Q 230 ${yBase + 4} 246 ${yBase - 6} L 422 ${yBase - 6} L 422 ${coverBottom} Q 230 ${coverBottom + 10} 38 ${coverBottom} Z`}
          fill="#0f766e"
          stroke="#115e59"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />

        {/* Fanned page layers (thickness = pages) */}
        {Array.from({ length: stackLayers }, (_, i) => {
          const t = (i + 1) / stackLayers;
          const dy = t * stackHeight;
          const inset = (1 - t) * 4;
          return (
            <path
              key={i}
              d={`M ${46 + inset} ${yBase + dy} Q 130 ${yBase + dy + 4} 226 ${yBase + dy + 8} Q 330 ${yBase + dy + 4} ${414 - inset} ${yBase + dy}`}
              fill="none"
              stroke={i % 2 === 0 ? '#e2e8f0' : '#fef3c7'}
              strokeWidth="2.4"
              strokeLinecap="round"
              style={{ transition: 'all 300ms ease-out' }}
            />
          );
        })}

        {/* Open left page */}
        <path
          d="M 48 56 Q 138 40 228 60 L 228 156 Q 138 140 48 152 Z"
          fill="#fffdf7"
          stroke="#cbd5e1"
          strokeWidth="2"
          strokeLinejoin="round"
        />

        {/* Open right page */}
        <path
          d="M 412 56 Q 322 40 232 60 L 232 156 Q 322 140 412 152 Z"
          fill="#fffdf7"
          stroke="#cbd5e1"
          strokeWidth="2"
          strokeLinejoin="round"
        />

        {/* Center spine shadow */}
        <path d="M 225 58 Q 230 62 235 58 L 235 156 Q 230 160 225 156 Z" fill="#cbd5e1" opacity="0.55" />

        {/* Cute ribbon bookmark */}
        <path d="M 228 60 L 228 176 L 234 170 L 240 176 L 240 60 Z" fill="#f43f5e" opacity="0.9" />

        {/* Left page: little picture + word bars */}
        <rect x="68" y="64" width="52" height="30" rx="5" fill="#e0f2fe" stroke="#7dd3fc" strokeWidth="1.5" />
        <circle cx="82" cy="76" r="5" fill="#fbbf24" />
        <path d="M 71 91 L 87 79 L 98 88 L 107 82 L 117 91 Z" fill="#22c55e" />

        {/* Word-line bars inside left page */}
        {Array.from({ length: wordLines }, (_, i) => {
          const y = 66 + i * 7.8;
          const xStart = i < 4 ? 128 : 68;
          const fullW = i < 4 ? 82 : 142;
          const w = i === wordLines - 1 ? fullW * 0.68 : fullW;
          return (
            <rect
              key={`L-${i}`}
              x={xStart}
              y={y}
              width={w}
              height="4.2"
              rx="2.1"
              fill={i % 3 === 0 ? '#0d9488' : '#64748b'}
              opacity={i % 3 === 0 ? 0.72 : 0.48}
            />
          );
        })}

        {/* Word-line bars inside right page */}
        {Array.from({ length: wordLines }, (_, i) => {
          const y = 66 + i * 7.8;
          const w = i === wordLines - 1 ? 94 : 140;
          return (
            <rect
              key={`R-${i}`}
              x="250"
              y={y}
              width={w}
              height="4.2"
              rx="2.1"
              fill={i % 3 === 1 ? '#7c3aed' : '#64748b'}
              opacity={i % 3 === 1 ? 0.68 : 0.48}
            />
          );
        })}

        {/* Page count badge tucked neatly below */}
        <g>
          <rect x="64" y="18" width="98" height="22" rx="11" fill="#0f766e" />
          <text x="113" y="32.5" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#ffffff">
            {pages} pages thick
          </text>
          <rect x="298" y="18" width="112" height="22" rx="11" fill="#7c3aed" />
          <text x="354" y="32.5" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#ffffff">
            {wordsPerPage} words / page
          </text>
        </g>
      </svg>
    </div>
  );
}

export default function S05TravelBusPackerSim() {
  const [tab, setTab] = useState('race'); // 'race' | 'packer' | 'book'

  // ── Tab 1: Race Track & Cyclist ──
  const [raceSub, setRaceSub] = useState('compare'); // 'compare' | 'cyclist'
  const [raced, setRaced] = useState(true);
  const [hours, setHours] = useState(4);
  const [rate, setRate] = useState(15);

  // ── Tab 2: Trip Bus Packer ──
  const [vehicleId, setVehicleId] = useState('minibus');
  const [extraKids, setExtraKids] = useState(0);

  // ── Tab 3: Big Book Estimator ──
  const [pages, setPages] = useState(200);
  const [wordsPerPage, setWordsPerPage] = useState(50);

  const vehicle = TRIP_VEHICLES.find((v) => v.id === vehicleId) || TRIP_VEHICLES[6];
  const totalKids = 461 + 439 + extraKids;
  const fullVehicles = Math.floor(totalKids / vehicle.cap);
  const leftoverKids = totalKids % vehicle.cap;
  const neededVehicles = leftoverKids > 0 ? fullVehicles + 1 : fullVehicles;
  const emptySeats = leftoverKids > 0 ? vehicle.cap - leftoverKids : 0;
  const visibleFleetCount = fullVehicles > 12 ? 10 : fullVehicles;

  const totalWords = pages * wordsPerPage;
  const digitLen = String(totalWords).length;

  const note =
    tab === 'race'
      ? raceSub === 'compare'
        ? raced
          ? 'Compressed scale shows slow walking (3–5 km) beside a rocket (≥ 28,000 km) in 1 hour!'
          : 'All 8 rides are lined up at the start gate — hit Race! to launch.'
        : `${Array.from({ length: hours }, () => rate).join(' + ')} = ${rate} × ${hours} = ${rate * hours} km!`
      : tab === 'packer'
        ? leftoverKids > 0
          ? `${fullVehicles} full + ${leftoverKids} waving leftover kid${leftoverKids === 1 ? '' : 's'}! You need ${neededVehicles} ${vehicle.name}${neededVehicles === 1 ? '' : 's'} (${emptySeats} open seat${emptySeats === 1 ? '' : 's'}).`
          : `Exact fit! ${totalKids} ÷ ${vehicle.cap} = ${neededVehicles} full ${vehicle.name}${neededVehicles === 1 ? '' : 's'} and 0 kids left behind.`
        : `${fmtIndian(pages)} pages × ${wordsPerPage} words/page ≈ ${fmtIndian(totalWords)} words (${digitLen}-digit number!).`;

  return (
    <LabShell
      question="How far do rides go in 1 hour — and why do leftover kids need one extra bus?"
      note={note}
    >
      <div className="flex flex-wrap items-center justify-center gap-2">
        <Pill active={tab === 'race'} onClick={() => setTab('race')}>
          Race Track
        </Pill>
        <Pill active={tab === 'packer'} onClick={() => setTab('packer')}>
          Trip Packer
        </Pill>
        <Pill active={tab === 'book'} onClick={() => setTab('book')}>
          Big Book
        </Pill>
      </div>

      <Scene className="bg-white p-3 sm:p-4">
        {tab === 'race' && (
          <div className="flex flex-col gap-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2">
                <Pill active={raceSub === 'compare'} onClick={() => setRaceSub('compare')}>
                  8 Rides
                </Pill>
                <Pill active={raceSub === 'cyclist'} onClick={() => setRaceSub('cyclist')}>
                  Cyclist Hops
                </Pill>
              </div>

              {raceSub === 'compare' && (
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full border border-violet-200 bg-violet-50 px-2.5 py-1 text-[10px] font-bold text-violet-800">
                    Compressed scale (slow → super fast!)
                  </span>
                  <button
                    type="button"
                    onClick={() => setRaced((r) => !r)}
                    className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-extrabold text-white shadow-xs transition ${
                      raced ? 'bg-slate-700 hover:bg-slate-800' : 'bg-teal-600 hover:bg-teal-700'
                    }`}
                  >
                    {raced ? (
                      <>
                        <RotateCcw className="h-3.5 w-3.5" /> Reset Race
                      </>
                    ) : (
                      <>
                        <Play className="h-3.5 w-3.5 fill-current" /> Race!
                      </>
                    )}
                  </button>
                </div>
              )}
            </div>

            {raceSub === 'compare' ? (
              <div className="flex flex-col gap-2">
                {/* Compressed scale tick header */}
                <div className="grid grid-cols-[88px_1fr_92px] items-end gap-2 sm:grid-cols-[110px_1fr_114px]">
                  <span className="text-[10px] font-bold uppercase tracking-wide text-slate-400">
                    Ride
                  </span>
                  <div className="relative h-4">
                    {SCALE_TICKS.map((tick) => {
                      const pct = logPct(tick.km);
                      const isEnd = tick.km === 28000;
                      return (
                        <span
                          key={tick.km}
                          style={isEnd ? { right: 0 } : { left: `${pct}%` }}
                          className={`absolute bottom-0 whitespace-nowrap font-mono text-[9px] font-bold text-slate-400 ${
                            isEnd ? '' : '-translate-x-1/2'
                          }`}
                        >
                          {tick.label}
                        </span>
                      );
                    })}
                  </div>
                  <span className="text-right text-[10px] font-bold uppercase tracking-wide text-slate-400">
                    1 Hour
                  </span>
                </div>

                {TRANSPORTS.map((t) => {
                  const startPct = logPct(t.min);
                  const endPct = t.atLeast ? 100 : logPct(t.max);
                  const targetPct = raced ? endPct : 0;
                  const trailClass = t.atLeast
                    ? 'bg-gradient-to-r from-violet-300 via-violet-500 to-fuchsia-600'
                    : t.max > 500
                      ? 'bg-gradient-to-r from-sky-200 to-sky-500'
                      : 'bg-gradient-to-r from-teal-200 to-teal-500';
                  return (
                    <div
                      key={t.id}
                      className="grid grid-cols-[88px_1fr_92px] items-center gap-2 sm:grid-cols-[110px_1fr_114px]"
                    >
                      <div className="min-w-0">
                        <div className="truncate text-xs font-extrabold text-slate-800">
                          {t.name}
                        </div>
                        <div className="truncate text-[10px] font-medium text-slate-400">
                          {t.terrain}
                        </div>
                      </div>

                      <div
                        className={`relative h-9 overflow-hidden rounded-full border ${
                          t.atLeast
                            ? 'border-violet-300 bg-violet-950/90'
                            : 'border-slate-200 bg-slate-100'
                        }`}
                      >
                        {/* Star dots on rocket lane */}
                        {t.atLeast && (
                          <div className="pointer-events-none absolute inset-0 flex items-center justify-around px-6 opacity-50">
                            <span className="h-1 w-1 rounded-full bg-white" />
                            <span className="h-1.5 w-1.5 rounded-full bg-amber-200" />
                            <span className="h-1 w-1 rounded-full bg-white" />
                            <span className="h-1 w-1 rounded-full bg-sky-200" />
                            <span className="h-1 w-1 rounded-full bg-white" />
                          </div>
                        )}

                        {/* Soft animated progress trail */}
                        <div
                          style={{
                            width: raced ? `${endPct}%` : '0%',
                          }}
                          className={`absolute top-2 bottom-2 left-0 rounded-full opacity-45 transition-all duration-1000 ease-out motion-reduce:transition-none ${trailClass}`}
                        />

                        {/* Bright min-to-max range highlight */}
                        <div
                          style={{
                            left: `${Math.max(0, startPct - 1.5)}%`,
                            width: `${Math.max(4, endPct - startPct + 1.5)}%`,
                            opacity: raced ? 1 : 0,
                          }}
                          className={`absolute top-2.5 bottom-2.5 rounded-full transition-all duration-1000 ease-out motion-reduce:transition-none ${
                            t.atLeast ? 'bg-violet-400' : t.max > 500 ? 'bg-sky-600' : 'bg-teal-600'
                          }`}
                        />

                        {/* Moving vehicle icon */}
                        <div
                          style={{
                            left: `calc(${targetPct}% - ${(targetPct / 100) * 32}px)`,
                          }}
                          className="absolute top-0.5 flex h-8 w-8 items-center justify-center rounded-full border border-white bg-white/95 shadow-xs transition-all duration-1000 ease-out motion-reduce:transition-none"
                        >
                          <TransportIcon id={t.id} size={24} />
                        </div>
                      </div>

                      <div
                        className={`text-right font-mono text-[11px] font-extrabold ${
                          t.atLeast ? 'text-violet-700' : 'text-slate-700'
                        }`}
                      >
                        {t.atLeast ? `≥ ${fmtIndian(t.min)} km` : `${t.min}–${t.max} km`}
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="flex flex-col items-center gap-3 py-1">
                <div className="flex flex-wrap items-center justify-center gap-2">
                  <Pill active={rate === 15} onClick={() => { setRate(15); setHours(4); }}>
                    15 km/h
                  </Pill>
                  <Pill active={rate === 12} onClick={() => { setRate(12); setHours(3); }}>
                    12 km/h
                  </Pill>
                </div>

                <CyclistRoadScene hours={hours} rate={rate} />

                <div className="rounded-full bg-teal-50 px-3.5 py-1 font-mono text-xs font-extrabold text-teal-900">
                  {Array.from({ length: hours }, () => rate).join(' + ')} = {rate * hours} km
                </div>

                <div className="flex items-center gap-2.5">
                  <button
                    type="button"
                    disabled={hours <= 1}
                    onClick={() => setHours((h) => h - 1)}
                    className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-extrabold text-slate-700 shadow-2xs hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    <Minus className="h-4 w-4" /> −1 Hour
                  </button>
                  <span className="rounded-full bg-teal-700 px-4 py-2 font-mono text-sm font-extrabold text-white shadow-xs">
                    {hours} hr · {rate * hours} km
                  </span>
                  <button
                    type="button"
                    disabled={hours >= 6}
                    onClick={() => setHours((h) => h + 1)}
                    className="inline-flex cursor-pointer items-center gap-1 rounded-full bg-teal-700 px-4 py-2 text-xs font-extrabold text-white shadow-xs hover:bg-teal-800 disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    <Plus className="h-4 w-4" /> +1 Hour
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {tab === 'packer' && (
          <div className="flex flex-col items-center gap-3">
            {/* Top student total equation */}
            <div className="flex flex-wrap items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-2 text-xs font-bold text-slate-700">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-rose-100 px-2.5 py-0.5 text-rose-800">
                <span className="h-2 w-2 rounded-full bg-rose-500" /> 461 girls
              </span>
              <span className="text-slate-400">+</span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-100 px-2.5 py-0.5 text-sky-800">
                <span className="h-2 w-2 rounded-full bg-sky-500" /> 439 boys
              </span>
              {extraKids > 0 && (
                <>
                  <span className="text-slate-400">+</span>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-100 px-2.5 py-0.5 text-amber-900">
                    +{extraKids} guests
                  </span>
                </>
              )}
              <span className="text-slate-400">=</span>
              <span className="rounded-full bg-slate-900 px-3 py-0.5 font-mono text-sm font-extrabold text-white">
                {fmtIndian(totalKids)} students
              </span>
            </div>

            {/* 8 Vehicle capacity buttons */}
            <div className="flex flex-wrap items-center justify-center gap-1.5">
              {TRIP_VEHICLES.map((v) => (
                <Pill key={v.id} active={vehicleId === v.id} onClick={() => setVehicleId(v.id)}>
                  {v.name} ({v.cap})
                </Pill>
              ))}
            </div>

            {/* Main Parking Yard */}
            <div
              className={`w-full max-w-2xl overflow-hidden rounded-2xl border-2 ${
                leftoverKids > 0 ? 'border-teal-400' : 'border-emerald-500'
              }`}
            >
              <div
                className={`flex flex-wrap items-center justify-between gap-2 px-3.5 py-2 text-xs font-extrabold ${
                  leftoverKids > 0
                    ? 'bg-teal-600 text-white'
                    : 'bg-emerald-600 text-white'
                }`}
              >
                <span>
                  {leftoverKids > 0
                    ? `Parking Yard · ${fullVehicles} Full ${vehicle.name}${fullVehicles === 1 ? '' : 's'}`
                    : `Exact Fit! · ${neededVehicles} Full ${vehicle.name}${neededVehicles === 1 ? '' : 's'}`}
                </span>
                <span className="rounded-full bg-white/20 px-2.5 py-0.5 font-mono text-[11px]">
                  {leftoverKids > 0
                    ? `${fmtIndian(fullVehicles * vehicle.cap)} seated`
                    : `${fmtIndian(totalKids)} seated · 0 left over`}
                </span>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-2 bg-slate-100/80 px-3 py-3.5">
                {Array.from({ length: visibleFleetCount }, (_, i) => (
                  <div
                    key={i}
                    className="flex flex-col items-center rounded-xl border border-slate-200/80 bg-white px-1.5 py-1 shadow-2xs"
                  >
                    <VehiclePackIcon
                      id={vehicle.id}
                      filled
                      seated={vehicle.cap}
                      cap={vehicle.cap}
                    />
                  </div>
                ))}

                {fullVehicles > 12 && (
                  <div className="flex items-center gap-1.5 rounded-xl border-2 border-teal-600 bg-teal-50 px-3 py-2 font-mono text-xs font-extrabold text-teal-900 shadow-2xs">
                    <span>× {fmtIndian(fullVehicles)} total</span>
                  </div>
                )}
              </div>
            </div>

            {/* Separate pulsing amber Curb Box ONLY when leftover kids exist */}
            {leftoverKids > 0 && (
              <div className="flex w-full max-w-2xl flex-col items-center justify-between gap-3 rounded-2xl border-2 border-dashed border-amber-500 bg-amber-50 px-4 py-3 shadow-xs sm:flex-row">
                <div className="flex flex-col items-center gap-1.5 sm:items-start">
                  <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-amber-900">
                    <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-amber-500" />
                    Curb Box · {leftoverKids} leftover kid{leftoverKids === 1 ? '' : 's'} waving!
                  </span>
                  <div className="flex flex-wrap items-center justify-center gap-0.5 sm:justify-start">
                    {Array.from({ length: Math.min(leftoverKids, 14) }, (_, i) => (
                      <WavingKidDot key={i} index={i} />
                    ))}
                    {leftoverKids > 14 && (
                      <span className="ml-1 rounded-full bg-amber-200 px-2 py-0.5 font-mono text-[11px] font-extrabold text-amber-950">
                        +{leftoverKids - 14}
                      </span>
                    )}
                  </div>
                </div>

                <div className="flex flex-col items-center gap-1.5 rounded-xl border-2 border-amber-400 bg-white px-3.5 py-2 shadow-xs">
                  <span className="text-[11px] font-extrabold text-amber-800">
                    +1 Extra {vehicle.name}!
                  </span>
                  <VehiclePackIcon
                    id={vehicle.id}
                    filled={false}
                    seated={leftoverKids}
                    cap={vehicle.cap}
                  />
                  {/* Visual open-seat slots for small vehicles */}
                  {vehicle.cap <= 25 ? (
                    <div className="flex max-w-[164px] flex-wrap items-center justify-center gap-1 pt-0.5">
                      {Array.from({ length: vehicle.cap }, (_, s) => (
                        <span
                          key={s}
                          title={s < leftoverKids ? 'Filled seat' : 'Open seat'}
                          className={`h-2.5 w-2.5 rounded-[3px] ${
                            s < leftoverKids
                              ? 'bg-amber-500'
                              : 'border border-dashed border-amber-400 bg-amber-50'
                          }`}
                        />
                      ))}
                    </div>
                  ) : (
                    <span className="rounded-full border border-dashed border-amber-400 bg-amber-50 px-2 py-0.5 text-[10px] font-bold text-amber-800">
                      {emptySeats} open seats
                    </span>
                  )}
                </div>
              </div>
            )}

            {/* Final tally pill + controls */}
            <div className="flex flex-wrap items-center justify-center gap-2">
              <span
                className={`rounded-full px-3.5 py-1.5 font-mono text-xs font-extrabold ${
                  leftoverKids > 0
                    ? 'bg-amber-100 text-amber-950'
                    : 'bg-emerald-100 text-emerald-950'
                }`}
              >
                Need {neededVehicles} {vehicle.name}{neededVehicles === 1 ? '' : 's'}
                {leftoverKids > 0 ? ` (${fullVehicles} full + 1 extra)` : ' (exact fit!)'}
              </span>

              <button
                type="button"
                onClick={() => setExtraKids((k) => Math.min(24, k + 5))}
                className="cursor-pointer rounded-full border border-amber-300 bg-amber-50 px-3.5 py-1.5 text-xs font-extrabold text-amber-900 hover:bg-amber-100"
              >
                +5 Guest Kids
              </button>

              {extraKids > 0 && (
                <button
                  type="button"
                  onClick={() => setExtraKids(0)}
                  className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-bold text-slate-600 hover:bg-slate-50"
                >
                  <RotateCcw className="h-3 w-3" /> Back to 900
                </button>
              )}
            </div>

            <p className="text-center text-[10px] font-medium text-slate-400">
              Vehicle capacities are textbook arithmetic models (p. 10), not real safety limits.
            </p>
          </div>
        )}

        {tab === 'book' && (
          <div className="flex flex-col items-center gap-3.5 py-1">
            <OpenStoryBookSvg pages={pages} wordsPerPage={wordsPerPage} />

            <div className="grid w-full max-w-xl grid-cols-1 gap-2.5 sm:grid-cols-2">
              <div className="flex items-center justify-between rounded-xl border border-teal-200 bg-teal-50/70 px-3.5 py-2">
                <span className="text-xs font-extrabold text-teal-900">Pages</span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    aria-label="Fewer pages"
                    disabled={pages <= 50}
                    onClick={() => setPages((p) => p - 50)}
                    className="h-7 w-7 cursor-pointer rounded-full bg-white font-bold text-teal-900 shadow-xs hover:bg-teal-100 disabled:opacity-40"
                  >
                    −
                  </button>
                  <span className="min-w-[3rem] text-center font-mono text-base font-extrabold text-teal-950">
                    {pages}
                  </span>
                  <button
                    type="button"
                    aria-label="More pages"
                    disabled={pages >= 500}
                    onClick={() => setPages((p) => p + 50)}
                    className="h-7 w-7 cursor-pointer rounded-full bg-white font-bold text-teal-900 shadow-xs hover:bg-teal-100 disabled:opacity-40"
                  >
                    +
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between rounded-xl border border-violet-200 bg-violet-50/70 px-3.5 py-2">
                <span className="text-xs font-extrabold text-violet-900">Words / page</span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    aria-label="Fewer words per page"
                    disabled={wordsPerPage <= 10}
                    onClick={() => setWordsPerPage((w) => w - 10)}
                    className="h-7 w-7 cursor-pointer rounded-full bg-white font-bold text-violet-900 shadow-xs hover:bg-violet-100 disabled:opacity-40"
                  >
                    −
                  </button>
                  <span className="min-w-[2.5rem] text-center font-mono text-base font-extrabold text-violet-950">
                    {wordsPerPage}
                  </span>
                  <button
                    type="button"
                    aria-label="More words per page"
                    disabled={wordsPerPage >= 100}
                    onClick={() => setWordsPerPage((w) => w + 10)}
                    className="h-7 w-7 cursor-pointer rounded-full bg-white font-bold text-violet-900 shadow-xs hover:bg-violet-100 disabled:opacity-40"
                  >
                    +
                  </button>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3 rounded-2xl border-2 border-teal-500 bg-teal-50 px-6 py-3">
              <span className="font-mono text-2xl font-extrabold text-teal-950 sm:text-3xl">
                ≈ {fmtIndian(totalWords)} words
              </span>
              <span
                className={`rounded-full px-3 py-1 text-xs font-extrabold ${
                  digitLen >= 5
                    ? 'bg-violet-600 text-white'
                    : digitLen === 4
                      ? 'bg-sky-600 text-white'
                      : 'bg-emerald-600 text-white'
                }`}
              >
                {digitLen}-digit
              </span>
            </div>
          </div>
        )}
      </Scene>
    </LabShell>
  );
}
