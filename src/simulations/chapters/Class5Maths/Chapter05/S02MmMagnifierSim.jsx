import { useRef, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Pencil,
  Search,
  Sprout,
} from 'lucide-react';
import { LabShell, Pill, Scene } from '../../Class6Maths/Chapter01/sims/MathUI';
import { CoachTip } from './Ch05Art';
import { SPROUT_DAYS, fmtMixedLength } from './ch05Configs';

const TABS = [
  { id: 'zoom', label: 'Zoom 1 cm' },
  { id: 'measure', label: 'Measure Objects' },
  { id: 'sprout', label: '4-Day Sprout' },
  { id: 'draw', label: 'Draw a Line' },
];

const MEASURE_OBJECTS = [
  { id: 'nail', label: 'Nail', mm: 36 },
  { id: 'screw', label: 'Screw', mm: 48 },
  { id: 'line', label: 'Line', mm: 27 },
];

const DRAW_TARGETS = [
  { id: 't55', label: '5 cm 5 mm (55 mm)', mm: 55 },
  { id: 't67', label: '67 mm (6 cm 7 mm)', mm: 67 },
  { id: 'free', label: 'Free Draw', mm: null },
];

// Build a graceful stem curve whose exact piecewise arc length equals targetPx.
function buildStemCurve(targetPx, straight, rootX, rootY) {
  const N = 40;
  const raw = [];
  for (let i = 0; i <= N; i += 1) {
    const t = i / N;
    const x = straight ? 0 : Math.sin(t * Math.PI * 1.15) * 18 * t + Math.sin(t * Math.PI) * 6;
    const y = -t * 100;
    raw.push({ x, y });
  }
  let rawLen = 0;
  for (let i = 1; i <= N; i += 1) {
    rawLen += Math.hypot(raw[i].x - raw[i - 1].x, raw[i].y - raw[i - 1].y);
  }
  const k = targetPx / rawLen;
  const pts = raw.map((p) => ({ x: rootX + p.x * k, y: rootY + p.y * k }));
  const d = pts
    .map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`)
    .join(' ');
  const end = pts[pts.length - 1];
  const chordPx = Math.hypot(end.x - rootX, end.y - rootY);
  return { d, pts, end, chordPx };
}

function ZoomOneCmTab() {
  const [zoomGap, setZoomGap] = useState(0); // 0 -> 0..1 cm, 1 -> 1..2, 2 -> 2..3, 3 -> 3..4
  const [zoomOpen, setZoomOpen] = useState(true);
  const [countMode, setCountMode] = useState('spaces'); // 'spaces' | 'lines'

  const rx0 = 80;
  const cmPx = 120; // 4 cm = 480 px
  const mmPx = cmPx / 10;

  const gx1 = rx0 + zoomGap * cmPx;
  const gx2 = gx1 + cmPx;

  const lensX0 = 90;
  const lensW = 460;
  const lensStep = lensW / 10;

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center justify-center gap-2">
        <button
          type="button"
          onClick={() => setZoomOpen((v) => !v)}
          className="inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 rounded-full border-2 border-teal-700 bg-teal-700 px-4 py-1.5 text-xs font-extrabold text-white shadow-xs transition-all hover:bg-teal-800"
        >
          <Search className="h-3.5 w-3.5" aria-hidden="true" />
          {zoomOpen ? 'Hide Zoom Lens' : 'Zoom 1 cm'}
        </button>
        <Pill active={countMode === 'spaces'} onClick={() => setCountMode('spaces')}>
          Count spaces (10 mm)
        </Pill>
        <Pill active={countMode === 'lines'} onClick={() => setCountMode('lines')}>
          Count lines trap (11?)
        </Pill>
      </div>

      <Scene className="p-2 sm:p-3">
        <svg viewBox="0 0 640 288" className="h-auto w-full select-none" role="img" aria-label="Wooden ruler zooming into 1 cm showing 10 millimetre spaces">
          <defs>
            <linearGradient id="woodRuler" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#fde68a" />
              <stop offset="100%" stopColor="#f59e0b" />
            </linearGradient>
          </defs>

          <text x="320" y="22" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#475569">
            1 cm = 10 mm
          </text>

          {/* Wooden ruler body */}
          <rect x={rx0 - 20} y="34" width={cmPx * 4 + 40} height="58" rx="8" fill="url(#woodRuler)" stroke="#b45309" strokeWidth="2" />

          {/* Clickable 1 cm gap highlights */}
          {[0, 1, 2, 3].map((g) => {
            const x = rx0 + g * cmPx;
            const active = g === zoomGap;
            return (
              <rect
                key={g}
                x={x}
                y="36"
                width={cmPx}
                height="54"
                fill={active ? '#0d9488' : 'transparent'}
                opacity={active ? 0.22 : 0}
                className="cursor-pointer"
                onClick={() => {
                  setZoomGap(g);
                  setZoomOpen(true);
                }}
              />
            );
          })}

          {/* Highlight border on selected gap */}
          <rect x={gx1} y="35" width={cmPx} height="56" fill="none" stroke="#0f766e" strokeWidth="2.5" rx="3" pointerEvents="none" />

          {/* Ruler ticks 0..40 mm */}
          {Array.from({ length: 41 }, (_, i) => {
            const tx = rx0 + i * mmPx;
            const isCm = i % 10 === 0;
            const isHalf = i % 5 === 0 && !isCm;
            const tickH = isCm ? 26 : isHalf ? 18 : 11;
            return (
              <g key={i} pointerEvents="none">
                <line x1={tx} y1="34" x2={tx} y2={34 + tickH} stroke="#451a03" strokeWidth={isCm ? 2.2 : isHalf ? 1.5 : 1} />
                {isCm && (
                  <text x={tx} y="79" textAnchor="middle" fontSize="14" fontWeight="900" fill="#451a03" fontFamily="ui-monospace, monospace">
                    {i / 10}
                  </text>
                )}
              </g>
            );
          })}
          <text x={rx0 + cmPx * 4 + 14} y="79" textAnchor="end" fontSize="10" fontWeight="800" fill="#78350f">
            cm
          </text>

          {/* Magnifying lens */}
          {zoomOpen && (
            <g>
              {/* Projection trapezoid rays */}
              <polygon
                points={`${gx1},92 ${gx2},92 ${lensX0 + lensW},132 ${lensX0},132`}
                fill="#ccfbf1"
                opacity="0.45"
                stroke="#0d9488"
                strokeWidth="1.4"
                strokeDasharray="5 3"
              />

              {/* Magnified 1 cm capsule */}
              <rect
                x={lensX0 - 14}
                y="128"
                width={lensW + 28}
                height="128"
                rx="22"
                fill="#ffffff"
                stroke="#0f766e"
                strokeWidth="3"
              />

              {/* 10 alternating shaded mm spaces (stepping-stones!) */}
              {Array.from({ length: 10 }, (_, idx) => {
                const sx = lensX0 + idx * lensStep;
                const fill =
                  countMode === 'spaces'
                    ? idx % 2 === 0
                      ? '#ccfbf1'
                      : '#fef3c7'
                    : '#f1f5f9';
                const stroke = countMode === 'spaces' ? '#0d9488' : '#cbd5e1';
                return (
                  <g key={idx}>
                    <rect
                      x={sx + 1}
                      y="156"
                      width={lensStep - 2}
                      height="62"
                      rx="6"
                      fill={fill}
                      stroke={stroke}
                      strokeWidth={countMode === 'spaces' ? 1.5 : 0.8}
                    />
                    {/* Number INSIDE the gap (stepping-stone!) */}
                    {countMode === 'spaces' && (
                      <>
                        <circle cx={sx + lensStep / 2} cy="187" r="13" fill="#ffffff" stroke="#0f766e" strokeWidth="1.5" />
                        <text
                          x={sx + lensStep / 2}
                          y="192"
                          textAnchor="middle"
                          fontSize="13"
                          fontWeight="900"
                          fill="#0f766e"
                          fontFamily="ui-monospace, monospace"
                        >
                          {idx + 1}
                        </text>
                      </>
                    )}
                  </g>
                );
              })}

              {/* 11 tick lines (highlighted in amber ONLY when trap mode is on!) */}
              {Array.from({ length: 11 }, (_, i) => {
                const tx = lensX0 + i * lensStep;
                const isTrap = countMode === 'lines';
                const isEnd = i === 0 || i === 10;
                const isHalf = i === 5;
                return (
                  <g key={i}>
                    <line
                      x1={tx}
                      y1="146"
                      x2={tx}
                      y2={isEnd ? 228 : isHalf ? 222 : 218}
                      stroke={isTrap ? '#d97706' : '#334155'}
                      strokeWidth={isTrap ? 3.2 : isEnd ? 2.8 : isHalf ? 2 : 1.4}
                    />
                    {isTrap && (
                      <>
                        <circle cx={tx} cy="144" r="10.5" fill="#fef3c7" stroke="#d97706" strokeWidth="1.8" />
                        <text
                          x={tx}
                          y="148"
                          textAnchor="middle"
                          fontSize="10"
                          fontWeight="900"
                          fill="#92400e"
                          fontFamily="ui-monospace, monospace"
                        >
                          {i + 1}
                        </text>
                      </>
                    )}
                  </g>
                );
              })}

              {/* cm endpoints below */}
              <text x={lensX0} y="245" textAnchor="middle" fontSize="13" fontWeight="900" fill="#0f172a" fontFamily="ui-monospace, monospace">
                {zoomGap} cm
              </text>
              <text x={lensX0 + lensW} y="245" textAnchor="middle" fontSize="13" fontWeight="900" fill="#0f172a" fontFamily="ui-monospace, monospace">
                {zoomGap + 1} cm
              </text>
              <text x="320" y="245" textAnchor="middle" fontSize="11.5" fontWeight="800" fill={countMode === 'spaces' ? '#0f766e' : '#b45309'}>
                {countMode === 'spaces'
                  ? '10 equal mm spaces between ticks'
                  : '11 fence-post lines around only 10 spaces!'}
              </text>
            </g>
          )}
        </svg>
      </Scene>

      {countMode === 'lines' && (
        <CoachTip tone="oops" title="Oops">
          11 lines, <strong>10 mm spaces</strong> (1 cm = 10 mm).
        </CoachTip>
      )}
    </div>
  );
}

function MeasureObjectsTab() {
  const [objId, setObjId] = useState('nail');
  // Start intentionally misaligned at +6 mm (plastic overhang edge touches object start!)
  const [rulerZeroOffsetMm, setRulerZeroOffsetMm] = useState(6);
  const svgRef = useRef(null);
  const dragRef = useRef(null);

  const obj = MEASURE_OBJECTS.find((o) => o.id === objId) || MEASURE_OBJECTS[0];
  const pxPerMm = 6.5;
  const objStartX = 155;
  const objEndX = objStartX + obj.mm * pxPerMm;
  const overhangMm = 6;
  const rulerLenMm = 60;
  const rulerZeroX = objStartX + rulerZeroOffsetMm * pxPerMm;
  const rulerLeftX = rulerZeroX - overhangMm * pxPerMm;

  const clampOffset = (mm) => Math.max(-14, Math.min(10, Math.round(mm)));

  const handlePointerDown = (e) => {
    const svg = svgRef.current;
    if (!svg) return;
    const rect = svg.getBoundingClientRect();
    const scaleX = 640 / rect.width;
    dragRef.current = {
      pointerId: e.pointerId,
      startClientX: e.clientX,
      scaleX,
      startOffset: rulerZeroOffsetMm,
    };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e) => {
    if (!dragRef.current || dragRef.current.pointerId !== e.pointerId) return;
    const dxSvg = (e.clientX - dragRef.current.startClientX) * dragRef.current.scaleX;
    setRulerZeroOffsetMm(clampOffset(dragRef.current.startOffset + dxSvg / pxPerMm));
  };

  const handlePointerUp = (e) => {
    if (!dragRef.current || dragRef.current.pointerId !== e.pointerId) return;
    dragRef.current = null;
  };

  const aligned = rulerZeroOffsetMm === 0;
  const atOverhang = rulerZeroOffsetMm === overhangMm;
  const atOneCm = rulerZeroOffsetMm === -10;
  const leftRead = -rulerZeroOffsetMm;
  const rightRead = obj.mm - rulerZeroOffsetMm;

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center justify-center gap-2">
        {MEASURE_OBJECTS.map((o) => (
          <Pill key={o.id} active={o.id === objId} onClick={() => setObjId(o.id)}>
            {o.label}
          </Pill>
        ))}
        <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[11px] font-semibold text-slate-600">
          Not to scale
        </span>
      </div>

      <Scene className="p-2 sm:p-3">
        <svg
          ref={svgRef}
          viewBox="0 0 640 232"
          className="h-auto w-full select-none touch-none"
          role="img"
          aria-label={`Measuring a ${obj.label.toLowerCase()} with a sliding translucent plastic ruler`}
        >
          {/* Dashed vertical reference lines from object start & end */}
          <line x1={objStartX} y1="30" x2={objStartX} y2="196" stroke={aligned ? '#10b981' : '#d97706'} strokeWidth="1.8" strokeDasharray="4 3" />
          <line x1={objEndX} y1="30" x2={objEndX} y2="196" stroke="#0f766e" strokeWidth="1.8" strokeDasharray="4 3" />

          {/* Object labels */}
          <text x={objStartX} y="22" textAnchor="middle" fontSize="10.5" fontWeight="800" fill={aligned ? '#047857' : '#b45309'}>
            Object start
          </text>
          <text x={objEndX} y="22" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#0f766e">
            Object end
          </text>

          {/* The Object */}
          {obj.id === 'nail' && (
            <g>
              {/* Flat nail head */}
              <rect x={objStartX} y="54" width="7" height="32" rx="2" fill="#475569" stroke="#1e293b" strokeWidth="1.4" />
              {/* Shaft + pointed tip */}
              <polygon
                points={`${objStartX + 7},64 ${objEndX - 18},64 ${objEndX},70 ${objEndX - 18},76 ${objStartX + 7},76`}
                fill="#94a3b8"
                stroke="#334155"
                strokeWidth="1.4"
                strokeLinejoin="round"
              />
            </g>
          )}
          {obj.id === 'screw' && (
            <g>
              {/* Screw head */}
              <rect x={objStartX} y="52" width="12" height="36" rx="4" fill="#64748b" stroke="#1e293b" strokeWidth="1.5" />
              <line x1={objStartX + 3} y1="64" x2={objStartX + 3} y2="76" stroke="#1e293b" strokeWidth="2.5" />
              {/* Shaft */}
              <polygon
                points={`${objStartX + 12},63 ${objEndX - 14},63 ${objEndX},70 ${objEndX - 14},77 ${objStartX + 12},77`}
                fill="#cbd5e1"
                stroke="#334155"
                strokeWidth="1.3"
              />
              {/* Threads */}
              {Array.from({ length: 12 }, (_, i) => {
                const tx = objStartX + 26 + i * 22;
                if (tx > objEndX - 14) return null;
                return (
                  <line key={i} x1={tx} y1="60" x2={tx + 6} y2="80" stroke="#475569" strokeWidth="2" />
                );
              })}
            </g>
          )}
          {obj.id === 'line' && (
            <g>
              <line x1={objStartX} y1="70" x2={objEndX} y2="70" stroke="#0f766e" strokeWidth="7" strokeLinecap="butt" />
              <line x1={objStartX} y1="54" x2={objStartX} y2="86" stroke="#0f172a" strokeWidth="2.5" />
              <line x1={objEndX} y1="54" x2={objEndX} y2="86" stroke="#0f172a" strokeWidth="2.5" />
            </g>
          )}

          {/* Start-gap indicator when misaligned */}
          {!aligned && (
            <g>
              <rect
                x={Math.min(objStartX, rulerZeroX)}
                y="94"
                width={Math.abs(rulerZeroX - objStartX)}
                height="14"
                rx="3"
                fill="#fef3c7"
                stroke="#d97706"
                strokeWidth="1.5"
              />
              <text
                x={(objStartX + rulerZeroX) / 2}
                y="104"
                textAnchor="middle"
                fontSize="9.5"
                fontWeight="800"
                fill="#92400e"
              >
                {Math.abs(rulerZeroOffsetMm)} mm gap
              </text>
            </g>
          )}

          {/* Draggable Translucent Plastic Ruler (with plastic overhang before 0!) */}
          <g
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            className="cursor-grab active:cursor-grabbing"
          >
            {/* Clear plastic body */}
            <rect
              x={rulerLeftX}
              y="112"
              width={(rulerLenMm + overhangMm) * pxPerMm}
              height="68"
              rx="8"
              fill="#e0f2fe"
              fillOpacity="0.82"
              stroke="#0284c7"
              strokeWidth="2"
            />
            {/* Plastic overhang shaded warning zone before 0 */}
            <rect
              x={rulerLeftX + 1}
              y="113"
              width={overhangMm * pxPerMm - 1}
              height="66"
              rx="7"
              fill="#cbd5e1"
              fillOpacity="0.55"
            />
            <text
              x={rulerLeftX + (overhangMm * pxPerMm) / 2}
              y="150"
              textAnchor="middle"
              fontSize="8.5"
              fontWeight="800"
              fill="#475569"
            >
              edge
            </text>

            {/* Ticks 0..60 mm */}
            {Array.from({ length: rulerLenMm + 1 }, (_, i) => {
              const tx = rulerZeroX + i * pxPerMm;
              const isCm = i % 10 === 0;
              const isHalf = i % 5 === 0 && !isCm;
              const th = isCm ? 26 : isHalf ? 18 : 11;
              return (
                <g key={i}>
                  <line
                    x1={tx}
                    y1="112"
                    x2={tx}
                    y2={112 + th}
                    stroke={i === 0 ? '#0f766e' : '#0f172a'}
                    strokeWidth={i === 0 ? 3 : isCm ? 2 : isHalf ? 1.4 : 0.9}
                  />
                  {isCm && (
                    <text
                      x={tx}
                      y="158"
                      textAnchor="middle"
                      fontSize="13"
                      fontWeight="900"
                      fill={i === 0 ? '#0f766e' : '#0f172a'}
                      fontFamily="ui-monospace, monospace"
                    >
                      {i / 10}
                    </text>
                  )}
                </g>
              );
            })}
            <text x={rulerZeroX + rulerLenMm * pxPerMm - 4} y="172" textAnchor="end" fontSize="9.5" fontWeight="800" fill="#0369a1">
              Drag ruler ◀ ▶ (cm)
            </text>
          </g>

          {/* Reading highlight bubble under ruler */}
          <rect
            x="196"
            y="194"
            width="248"
            height="28"
            rx="14"
            fill={aligned ? '#ecfdf5' : '#fffbeb'}
            stroke={aligned ? '#10b981' : '#f59e0b'}
            strokeWidth="1.6"
          />
          <text
            x="320"
            y="213"
            textAnchor="middle"
            fontSize="12.5"
            fontWeight="800"
            fill={aligned ? '#047857' : '#92400e'}
            fontFamily="ui-monospace, monospace"
          >
            {aligned
              ? `Exact: ${obj.mm} mm = ${fmtMixedLength(obj.mm, 10, 'cm', 'mm')}`
              : `Start at ${leftRead} mm · End at ${rightRead} mm`}
          </text>
        </svg>
      </Scene>

      {/* Big tap-arrow nudge controls */}
      <div className="flex flex-wrap items-center justify-center gap-2">
        <button
          type="button"
          onClick={() => setRulerZeroOffsetMm((v) => clampOffset(v - 10))}
          className="inline-flex min-h-[42px] cursor-pointer items-center gap-1 rounded-xl border border-slate-300 bg-white px-3.5 text-xs font-extrabold text-slate-800 hover:bg-slate-50"
        >
          <ChevronLeft className="h-4 w-4" aria-hidden="true" /> 1 cm
        </button>
        <button
          type="button"
          onClick={() => setRulerZeroOffsetMm((v) => clampOffset(v - 1))}
          className="inline-flex min-h-[42px] cursor-pointer items-center gap-1 rounded-xl border border-slate-300 bg-white px-3.5 text-xs font-extrabold text-slate-800 hover:bg-slate-50"
        >
          <ChevronLeft className="h-4 w-4" aria-hidden="true" /> 1 mm
        </button>
        <button
          type="button"
          onClick={() => setRulerZeroOffsetMm((v) => clampOffset(v + 1))}
          className="inline-flex min-h-[42px] cursor-pointer items-center gap-1 rounded-xl border border-slate-300 bg-white px-3.5 text-xs font-extrabold text-slate-800 hover:bg-slate-50"
        >
          1 mm <ChevronRight className="h-4 w-4" aria-hidden="true" />
        </button>
        <button
          type="button"
          onClick={() => setRulerZeroOffsetMm((v) => clampOffset(v + 10))}
          className="inline-flex min-h-[42px] cursor-pointer items-center gap-1 rounded-xl border border-slate-300 bg-white px-3.5 text-xs font-extrabold text-slate-800 hover:bg-slate-50"
        >
          1 cm <ChevronRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      <CoachTip
        tone={aligned ? 'aha' : 'oops'}
        title={aligned ? 'Exact' : 'Oops'}
      >
        {aligned ? (
          <span className="font-mono font-bold">{obj.mm} mm = {fmtMixedLength(obj.mm, 10, 'cm', 'mm')}</span>
        ) : atOverhang ? (
          <>Edge ≠ 0 mark — slide <strong>left 6 mm</strong>.</>
        ) : atOneCm ? (
          <>Started at 1 cm — slide <strong>right 1 cm</strong>.</>
        ) : (
          <>Off by <span className="font-mono font-bold">{Math.abs(rulerZeroOffsetMm)} mm</span> — slide {rulerZeroOffsetMm > 0 ? 'left' : 'right'}.</>
        )}
      </CoachTip>
    </div>
  );
}

function SproutTab() {
  const [dayNum, setDayNum] = useState(4);
  const [unrolled, setUnrolled] = useState(false);

  const day = SPROUT_DAYS.find((d) => d.day === dayNum) || SPROUT_DAYS[0];
  const pxPerMm = 5.2; // Shared 1:1 visual scale for BOTH stem and ruler!
  const rootX = 148;
  const rootY = 200;
  const stem = buildStemCurve(day.mm * pxPerMm, day.straight, rootX, rootY);
  const chordMm = Math.round(stem.chordPx / pxPerMm);

  const rX0 = 304;
  const rY = 142;

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center justify-center gap-2">
        {SPROUT_DAYS.map((d) => (
          <Pill key={d.day} active={d.day === dayNum} onClick={() => setDayNum(d.day)}>
            Day {d.day} ({d.mm} mm)
          </Pill>
        ))}
        <span className="rounded-full border border-slate-200 bg-slate-100 px-2 py-0.5 text-[11px] font-bold text-slate-600">
          Simulated data
        </span>
      </div>

      <div className="flex justify-center">
        <button
          type="button"
          onClick={() => setUnrolled((v) => !v)}
          className={`inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full border-2 px-6 py-2 text-sm font-extrabold shadow-xs transition-all ${
            unrolled
              ? 'border-purple-700 bg-purple-100 text-purple-900 hover:bg-purple-200'
              : 'border-purple-700 bg-purple-700 text-white hover:bg-purple-800'
          }`}
        >
          <Sprout className="h-4 w-4" aria-hidden="true" />
          {unrolled ? 'Wrap Yarn Back on Stem' : 'Unroll Purple Yarn'}
        </button>
      </div>

      <Scene className="p-2 sm:p-3">
        <svg viewBox="0 0 640 272" className="h-auto w-full select-none" role="img" aria-label={`4-day potted sprout day ${day.day} measuring ${day.mm} mm with purple yarn`}>
          {/* Terracotta pot */}
          <polygon points="104,200 192,200 182,250 114,250" fill="#c2410c" stroke="#9a3412" strokeWidth="1.8" />
          <rect x="98" y="190" width="100" height="14" rx="4" fill="#ea580c" stroke="#9a3412" strokeWidth="1.6" />
          <ellipse cx="148" cy="200" rx="40" ry="5" fill="#451a03" />

          {/* Curved green sprout stem */}
          <path d={stem.d} fill="none" stroke="#16a34a" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
          {/* Two joyful leaves at the tip */}
          <ellipse cx={stem.end.x - 10} cy={stem.end.y - 4} rx="10" ry="5" fill="#22c55e" transform={`rotate(-28 ${stem.end.x - 10} ${stem.end.y - 4})`} />
          <ellipse cx={stem.end.x + 10} cy={stem.end.y - 4} rx="10" ry="5" fill="#16a34a" transform={`rotate(28 ${stem.end.x + 10} ${stem.end.y - 4})`} />

          {/* Straight-line chord hint (only when curved) */}
          {!day.straight && (
            <g>
              <line
                x1={rootX}
                y1={rootY}
                x2={stem.end.x}
                y2={stem.end.y}
                stroke="#94a3b8"
                strokeWidth="2"
                strokeDasharray="4 4"
              />
              <text
                x={Math.min(rootX, stem.end.x) - 10}
                y={(rootY + stem.end.y) / 2}
                textAnchor="end"
                fontSize="10"
                fontWeight="700"
                fill="#64748b"
              >
                straight ≈ {chordMm} mm
              </text>
            </g>
          )}

          {/* Purple yarn thread hugging the stem when NOT unrolled */}
          {!unrolled && (
            <path
              d={stem.d}
              fill="none"
              stroke="#9333ea"
              strokeWidth="4"
              strokeDasharray="7 4"
              strokeLinecap="round"
            />
          )}

          {/* Connector arrow from sprout to ruler */}
          <path d="M 226 142 L 284 142" stroke="#9333ea" strokeWidth="2.5" strokeDasharray={unrolled ? undefined : '4 4'} opacity={unrolled ? 1 : 0.45} />
          <polygon points="290,142 278,135 278,149" fill="#9333ea" opacity={unrolled ? 1 : 0.45} />

          {/* Right side: 0-40 mm ruler at exact same pxPerMm! */}
          <text x={rX0 + 20 * pxPerMm} y="92" textAnchor="middle" fontSize="12" fontWeight="800" fill="#6b21a8">
            {unrolled
              ? `Yarn = ${day.mm} mm`
              : `Day ${day.day} yarn`}
          </text>

          <rect x={rX0 - 12} y={rY} width={40 * pxPerMm + 24} height="56" rx="7" fill="#f8fafc" stroke="#64748b" strokeWidth="1.8" />
          {Array.from({ length: 41 }, (_, i) => {
            const tx = rX0 + i * pxPerMm;
            const isCm = i % 10 === 0;
            const isHalf = i % 5 === 0 && !isCm;
            const th = isCm ? 22 : isHalf ? 15 : 9;
            return (
              <g key={i}>
                <line x1={tx} y1={rY} x2={tx} y2={rY + th} stroke="#334155" strokeWidth={isCm ? 2 : isHalf ? 1.3 : 0.9} />
                {isCm && (
                  <text x={tx} y={rY + 42} textAnchor="middle" fontSize="11" fontWeight="800" fill="#334155" fontFamily="ui-monospace, monospace">
                    {i}
                  </text>
                )}
              </g>
            );
          })}
          <text x={rX0 + 40 * pxPerMm + 6} y={rY + 42} textAnchor="end" fontSize="9.5" fontWeight="800" fill="#64748b">
            mm
          </text>

          {/* Straightened purple yarn lying along 0..day.mm when unrolled */}
          {unrolled && (
            <g>
              <line
                x1={rX0}
                y1={rY - 12}
                x2={rX0 + day.mm * pxPerMm}
                y2={rY - 12}
                stroke="#9333ea"
                strokeWidth="8"
                strokeLinecap="round"
              />
              <line
                x1={rX0 + day.mm * pxPerMm}
                y1={rY - 18}
                x2={rX0 + day.mm * pxPerMm}
                y2={rY + 4}
                stroke="#7e22ce"
                strokeWidth="2.5"
              />
              <circle cx={rX0 + day.mm * pxPerMm} cy={rY - 12} r="5.5" fill="#7e22ce" stroke="#ffffff" strokeWidth="1.8" />
              <rect x={rX0 + day.mm * pxPerMm - 32} y={rY + 66} width="64" height="24" rx="12" fill="#9333ea" />
              <text
                x={rX0 + day.mm * pxPerMm}
                y={rY + 82}
                textAnchor="middle"
                fontSize="11.5"
                fontWeight="800"
                fill="#ffffff"
                fontFamily="ui-monospace, monospace"
              >
                {day.mm} mm
              </text>
            </g>
          )}

          {/* Small straight-chord comparison dot when unrolled on curved days */}
          {unrolled && !day.straight && (
            <g>
              <line x1={rX0 + chordMm * pxPerMm} y1={rY - 26} x2={rX0 + chordMm * pxPerMm} y2={rY - 2} stroke="#94a3b8" strokeWidth="2" strokeDasharray="3 2" />
              <text x={rX0 + chordMm * pxPerMm} y={rY - 30} textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#64748b">
                straight ≈{chordMm}
              </text>
            </g>
          )}

          <text x="148" y="18" textAnchor="middle" fontSize="11" fontWeight="700" fill="#475569">
            Day {day.day} Sprout (1:1 scale with ruler)
          </text>
        </svg>
      </Scene>

      {/* Compact 4-day summary row */}
      <div className="grid grid-cols-4 gap-2">
        {SPROUT_DAYS.map((d, idx) => {
          const active = d.day === dayNum;
          const prev = idx > 0 ? SPROUT_DAYS[idx - 1].mm : 0;
          const delta = d.mm - prev;
          return (
            <button
              key={d.day}
              type="button"
              onClick={() => setDayNum(d.day)}
              className={`cursor-pointer rounded-xl border px-2 py-2 text-center transition-all ${
                active
                  ? 'border-purple-600 bg-purple-50 text-purple-950 ring-2 ring-purple-200'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
              }`}
            >
              <div className="text-[11px] font-bold text-slate-500">Day {d.day}</div>
              <div className="font-mono text-sm font-extrabold tabular-nums">{d.mm} mm</div>
              <div className="text-[10px] font-bold text-emerald-700">
                {idx === 0 ? 'start' : `+${delta} mm`}
              </div>
            </button>
          );
        })}
      </div>

      {unrolled && !day.straight && (
        <CoachTip tone="aha" title="Curved path">
          Yarn = <span className="font-mono font-bold">{day.mm} mm</span> (straight ≈{chordMm} mm)
        </CoachTip>
      )}
    </div>
  );
}

function DrawLineTab() {
  const [targetId, setTargetId] = useState('t55');
  const [drawnMm, setDrawnMm] = useState(40);
  const [checked, setChecked] = useState(false);

  const svgRef = useRef(null);
  const draggingRef = useRef(false);

  const target = DRAW_TARGETS.find((t) => t.id === targetId) || DRAW_TARGETS[0];
  const rx0 = 48;
  const maxMm = 80;
  const pxPerMm = 6.0; // 80 * 6.0 = 480 px -> ends at 528, leaving generous room for pencil

  const clampMm = (mm) => Math.max(0, Math.min(maxMm, Math.round(mm)));

  const updateFromClientX = (clientX) => {
    const svg = svgRef.current;
    if (!svg) return;
    const rect = svg.getBoundingClientRect();
    const xSvg = (clientX - rect.left) * (640 / rect.width);
    setDrawnMm(clampMm((xSvg - rx0) / pxPerMm));
    setChecked(false);
  };

  const handlePointerDown = (e) => {
    draggingRef.current = true;
    e.currentTarget.setPointerCapture(e.pointerId);
    updateFromClientX(e.clientX);
  };

  const handlePointerMove = (e) => {
    if (!draggingRef.current) return;
    updateFromClientX(e.clientX);
  };

  const handlePointerUp = () => {
    draggingRef.current = false;
  };

  const handleNudge = (delta) => {
    setDrawnMm((v) => clampMm(v + delta));
    setChecked(false);
  };

  const diff = target.mm == null ? 0 : drawnMm - target.mm;
  const exact = target.mm != null && diff === 0;

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center justify-center gap-2">
        {DRAW_TARGETS.map((t) => (
          <Pill
            key={t.id}
            active={t.id === targetId}
            onClick={() => {
              setTargetId(t.id);
              setChecked(false);
            }}
          >
            {t.label}
          </Pill>
        ))}
      </div>

      <Scene className="p-2 sm:p-3">
        <svg
          ref={svgRef}
          viewBox="0 0 640 206"
          className="h-auto w-full select-none touch-none cursor-crosshair"
          role="img"
          aria-label="Interactive 0 to 80 mm ruler for drawing a line with a pencil"
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
        >
          {/* Prompt bar */}
          <text x="320" y="24" textAnchor="middle" fontSize="12" fontWeight="800" fill="#334155">
            {target.mm != null
              ? target.label
              : '0–80 mm'}
          </text>

          {/* Drawn line track */}
          <line x1={rx0} y1="90" x2={rx0 + maxMm * pxPerMm} y2="90" stroke="#e2e8f0" strokeWidth="10" strokeLinecap="round" />
          <line
            x1={rx0}
            y1="90"
            x2={rx0 + drawnMm * pxPerMm}
            y2="90"
            stroke={checked && exact ? '#10b981' : '#0d9488'}
            strokeWidth="8"
            strokeLinecap="round"
          />
          {/* Start pin at 0 */}
          <circle cx={rx0} cy="90" r="5" fill="#0f172a" />

          {/* Tilted wooden pencil whose tip snaps right onto drawnMm! */}
          <g transform={`translate(${rx0 + drawnMm * pxPerMm}, 88) rotate(-32)`} pointerEvents="none">
            {/* Lead tip */}
            <polygon points="0,0 10,-4 10,4" fill="#1e293b" />
            {/* Wood cone */}
            <polygon points="10,-4 22,-7 22,7 10,4" fill="#fde68a" />
            {/* Pencil shaft */}
            <rect x="22" y="-7" width="48" height="14" rx="2" fill="#f59e0b" stroke="#b45309" strokeWidth="1.2" />
            {/* Ferrule & eraser */}
            <rect x="70" y="-7" width="7" height="14" fill="#94a3b8" />
            <rect x="77" y="-7" width="9" height="14" rx="3" fill="#f472b6" />
          </g>

          {/* Ruler 0..80 mm */}
          <rect x={rx0 - 12} y="106" width={maxMm * pxPerMm + 24} height="58" rx="8" fill="#f8fafc" stroke="#475569" strokeWidth="1.8" />
          {Array.from({ length: maxMm + 1 }, (_, i) => {
            const tx = rx0 + i * pxPerMm;
            const isCm = i % 10 === 0;
            const isHalf = i % 5 === 0 && !isCm;
            const th = isCm ? 24 : isHalf ? 16 : 9;
            return (
              <g key={i}>
                <line x1={tx} y1="106" x2={tx} y2={106 + th} stroke="#0f172a" strokeWidth={isCm ? 2 : isHalf ? 1.3 : 0.8} />
                {isCm && (
                  <text x={tx} y="148" textAnchor="middle" fontSize="12" fontWeight="800" fill="#0f172a" fontFamily="ui-monospace, monospace">
                    {i / 10}
                  </text>
                )}
              </g>
            );
          })}
          <text x={rx0 + maxMm * pxPerMm + 6} y="159" textAnchor="end" fontSize="9.5" fontWeight="800" fill="#475569">
            cm
          </text>

          {/* Live readout pill */}
          <rect x="200" y="172" width="240" height="26" rx="13" fill="#f0fdfa" stroke="#0f766e" strokeWidth="1.6" />
          <text x="320" y="190" textAnchor="middle" fontSize="13" fontWeight="800" fill="#0f766e" fontFamily="ui-monospace, monospace">
            {drawnMm} mm · {fmtMixedLength(drawnMm, 10, 'cm', 'mm')}
          </text>
        </svg>
      </Scene>

      {/* Nudge buttons + gentle Check button */}
      <div className="flex flex-wrap items-center justify-center gap-2">
        <button
          type="button"
          onClick={() => handleNudge(-5)}
          className="inline-flex min-h-[40px] cursor-pointer items-center gap-0.5 rounded-xl border border-slate-300 bg-white px-3 text-xs font-extrabold text-slate-800 hover:bg-slate-50"
        >
          <ChevronLeft className="h-4 w-4" aria-hidden="true" /> 5 mm
        </button>
        <button
          type="button"
          onClick={() => handleNudge(-1)}
          className="inline-flex min-h-[40px] cursor-pointer items-center gap-0.5 rounded-xl border border-slate-300 bg-white px-3 text-xs font-extrabold text-slate-800 hover:bg-slate-50"
        >
          <ChevronLeft className="h-4 w-4" aria-hidden="true" /> 1 mm
        </button>
        <button
          type="button"
          onClick={() => handleNudge(1)}
          className="inline-flex min-h-[40px] cursor-pointer items-center gap-0.5 rounded-xl border border-slate-300 bg-white px-3 text-xs font-extrabold text-slate-800 hover:bg-slate-50"
        >
          1 mm <ChevronRight className="h-4 w-4" aria-hidden="true" />
        </button>
        <button
          type="button"
          onClick={() => handleNudge(5)}
          className="inline-flex min-h-[40px] cursor-pointer items-center gap-0.5 rounded-xl border border-slate-300 bg-white px-3 text-xs font-extrabold text-slate-800 hover:bg-slate-50"
        >
          5 mm <ChevronRight className="h-4 w-4" aria-hidden="true" />
        </button>
        {target.mm != null && (
          <button
            type="button"
            onClick={() => setChecked(true)}
            className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-xl border-2 border-teal-700 bg-teal-700 px-5 text-xs font-extrabold text-white hover:bg-teal-800"
          >
            {checked && exact ? (
              <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
            ) : checked ? (
              <AlertTriangle className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Pencil className="h-4 w-4" aria-hidden="true" />
            )}
            Check
          </button>
        )}
      </div>

      {target.mm != null && checked && (
        <CoachTip tone={exact ? 'aha' : 'oops'} title={exact ? 'Exact' : 'Oops'}>
          {exact
            ? `${target.mm} mm = ${fmtMixedLength(target.mm, 10, 'cm', 'mm')}`
            : diff < 0
            ? `${Math.abs(diff)} mm short`
            : `${diff} mm long`}
        </CoachTip>
      )}
    </div>
  );
}

export default function S02MmMagnifierSim() {
  const [tab, setTab] = useState('zoom');

  return (
    <LabShell>
      <div className="flex flex-wrap items-center justify-center gap-2">
        {TABS.map((t) => (
          <Pill key={t.id} active={tab === t.id} onClick={() => setTab(t.id)}>
            {t.label}
          </Pill>
        ))}
      </div>

      {tab === 'zoom' && <ZoomOneCmTab />}
      {tab === 'measure' && <MeasureObjectsTab />}
      {tab === 'sprout' && <SproutTab />}
      {tab === 'draw' && <DrawLineTab />}
    </LabShell>
  );
}
