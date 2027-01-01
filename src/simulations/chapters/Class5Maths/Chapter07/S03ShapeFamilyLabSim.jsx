import { useEffect, useRef, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Columns2,
  FlipHorizontal2,
  Layers,
  RotateCcw,
  Scissors,
  Sparkles,
  Trash2,
} from 'lucide-react';
import { LabShell, Pill, Scene, SliderControl } from '../../Class6Maths/Chapter01/sims/MathUI';
import { CoachTip } from './Ch07Art';

const TABS = [
  { id: 'triangles', label: 'Triangles (Fold & Cut)' },
  { id: 'hinge', label: 'Kite & Hinge' },
  { id: 'grid', label: 'Dot-Grid & Paper Kite' },
];

const TRI_MODES = [
  { id: 'isosceles', label: 'Isosceles Fold' },
  { id: 'equilateral', label: 'Equilateral Fold' },
  { id: 'altitude', label: 'Altitude Cut (30-60-90)' },
];

const SQRT3 = Math.sqrt(3);
const SQRT2 = Math.sqrt(2);
const DEG = Math.PI / 180;

function lerp(a, b, t) {
  return a + (b - a) * t;
}

function easeInOutCubic(t) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

function dist(a, b) {
  return Math.hypot(a.x - b.x, a.y - b.y);
}

function ptStr(pts) {
  return pts.map((p) => `${p.x.toFixed(2)},${p.y.toFixed(2)}`).join(' ');
}

function tickMarks(a, b, count = 1, color = '#0f766e', size = 6, spacing = 5) {
  const mx = (a.x + b.x) / 2;
  const my = (a.y + b.y) / 2;
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const len = Math.hypot(dx, dy) || 1;
  const ux = dx / len;
  const uy = dy / len;
  const nx = -uy;
  const ny = ux;
  const marks = [];
  for (let i = 0; i < count; i++) {
    const offset = (i - (count - 1) / 2) * spacing;
    const cx = mx + ux * offset;
    const cy = my + uy * offset;
    marks.push(
      <line
        key={i}
        x1={cx - nx * size}
        y1={cy - ny * size}
        x2={cx + nx * size}
        y2={cy + ny * size}
        stroke={color}
        strokeWidth="2.4"
        strokeLinecap="round"
      />
    );
  }
  return marks;
}

function chevronArrow(a, b, count = 1, color = '#0369a1', size = 6, pos = 0.5) {
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const len = Math.hypot(dx, dy) || 1;
  const ux = dx / len;
  const uy = dy / len;
  const nx = -uy;
  const ny = ux;
  const arrows = [];
  for (let i = 0; i < count; i++) {
    const cx = a.x + dx * pos + ux * (i - (count - 1) / 2) * 7;
    const cy = a.y + dy * pos + uy * (i - (count - 1) / 2) * 7;
    const tipX = cx + ux * (size * 0.5);
    const tipY = cy + uy * (size * 0.5);
    const backX = cx - ux * (size * 0.65);
    const backY = cy - uy * (size * 0.65);
    arrows.push(
      <polyline
        key={i}
        points={`${backX + nx * size},${backY + ny * size} ${tipX},${tipY} ${backX - nx * size},${backY - ny * size}`}
        fill="none"
        stroke={color}
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    );
  }
  return arrows;
}

function reflectPointAcrossLine(p, l1, l2) {
  const dx = l2.x - l1.x;
  const dy = l2.y - l1.y;
  const lenSq = dx * dx + dy * dy || 1;
  const proj = ((p.x - l1.x) * dx + (p.y - l1.y) * dy) / lenSq;
  const hx = l1.x + proj * dx;
  const hy = l1.y + proj * dy;
  return {
    foot: { x: hx, y: hy },
    reflected: { x: 2 * hx - p.x, y: 2 * hy - p.y },
  };
}

function wedgePath(cx, cy, r, startDeg, endDeg) {
  const a1 = startDeg * DEG;
  const a2 = endDeg * DEG;
  const x1 = cx + r * Math.cos(a1);
  const y1 = cy + r * Math.sin(a1);
  const x2 = cx + r * Math.cos(a2);
  const y2 = cy + r * Math.sin(a2);
  const large = Math.abs(endDeg - startDeg) > 180 ? 1 : 0;
  const sweep = endDeg > startDeg ? 1 : 0;
  return `M ${cx.toFixed(2)} ${cy.toFixed(2)} L ${x1.toFixed(2)} ${y1.toFixed(2)} A ${r} ${r} 0 ${large} ${sweep} ${x2.toFixed(2)} ${y2.toFixed(2)} Z`;
}

function arcOnlyPath(cx, cy, r, startDeg, endDeg) {
  const a1 = startDeg * DEG;
  const a2 = endDeg * DEG;
  const x1 = cx + r * Math.cos(a1);
  const y1 = cy + r * Math.sin(a1);
  const x2 = cx + r * Math.cos(a2);
  const y2 = cy + r * Math.sin(a2);
  const large = Math.abs(endDeg - startDeg) > 180 ? 1 : 0;
  const sweep = endDeg > startDeg ? 1 : 0;
  return `M ${x1.toFixed(2)} ${y1.toFixed(2)} A ${r} ${r} 0 ${large} ${sweep} ${x2.toFixed(2)} ${y2.toFixed(2)}`;
}

// Animated progress controller triggered exclusively inside user event handlers.
function useTween(initial = 0) {
  const [val, setVal] = useState(initial);
  const rafRef = useRef(0);
  const currentRef = useRef(initial);

  useEffect(() => () => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
  }, []);

  function animateTo(target, duration = 560) {
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    const startVal = currentRef.current;
    const startTime = performance.now();
    const tick = (now) => {
      const p = Math.min(1, (now - startTime) / duration);
      const next = lerp(startVal, target, easeInOutCubic(p));
      currentRef.current = next;
      setVal(next);
      if (p < 1) {
        rafRef.current = requestAnimationFrame(tick);
      } else {
        rafRef.current = 0;
      }
    };
    rafRef.current = requestAnimationFrame(tick);
  }

  function snapTo(target) {
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    rafRef.current = 0;
    currentRef.current = target;
    setVal(target);
  }

  return [val, animateTo, snapTo];
}

// ---------------------------------------------------------------------------
// TAB 1: Triangles (Fold & Cut) — pp. 96–97
// ---------------------------------------------------------------------------
function TrianglesFoldCutTab() {
  const [mode, setMode] = useState('isosceles');
  const [isoFolded, setIsoFolded] = useState(false);
  const [isoT, animateIso, snapIso] = useTween(0);

  const [eqStacked, setEqStacked] = useState(false);
  const [eqT, animateEq, snapEq] = useTween(0);

  const [altCut, setAltCut] = useState(false);
  const [altT, animateAlt, snapAlt] = useTween(0);
  const [slantedTrap, setSlantedTrap] = useState(false);

  function switchMode(next) {
    setMode(next);
    setIsoFolded(false);
    snapIso(0);
    setEqStacked(false);
    snapEq(0);
    setAltCut(false);
    snapAlt(0);
    setSlantedTrap(false);
  }

  // --- Isosceles geometry: base angles ≈ 65°, apex ≈ 50° ---
  const isoA = { x: 280, y: 44 };
  const isoB = { x: 185, y: 248 };
  const isoC = { x: 375, y: 248 };
  const isoM = { x: 280, y: 248 };
  const isoCos = Math.cos(isoT * Math.PI);
  const foldedC = { x: isoM.x + (isoC.x - isoM.x) * isoCos, y: isoC.y };
  const foldedFront = isoCos >= 0;
  const isoDone = isoT > 0.96;

  // --- Equilateral geometry for corner stacking ---
  const eqS = 192;
  const eqH = (eqS * SQRT3) / 2;
  const eqA = { x: 280, y: 24 };
  const eqB = { x: 280 - eqS / 2, y: 24 + eqH };
  const eqC = { x: 280 + eqS / 2, y: 24 + eqH };
  const stackO = { x: 280, y: 282 };
  const rW = 46;
  const eqDone = eqT > 0.96;

  // --- Altitude Cut geometry (s = 220, exact 30-60-90 halves) ---
  const cutS = 220;
  const cutH = (cutS * SQRT3) / 2;
  const cutA = { x: 280, y: 46 };
  const cutB = { x: 280 - cutS / 2, y: 46 + cutH };
  const cutC = { x: 280 + cutS / 2, y: 46 + cutH };
  const cutM = { x: 280, y: 46 + cutH };
  const slide = altT * 52;
  const cutDone = altT > 0.94;
  // Slanted trap point along base (not midpoint!)
  const slantPt = { x: 332, y: cutM.y };
  const leftSlantDeg = Math.round((Math.atan2(slantPt.x - cutA.x, cutH) + Math.atan2(cutA.x - cutB.x, cutH)) / DEG);
  const rightSlantDeg = 60 - leftSlantDeg;
  const leftBaseCutDeg = 180 - leftSlantDeg - 60;
  const rightBaseCutDeg = 180 - rightSlantDeg - 60;

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center justify-center gap-2">
        {TRI_MODES.map((m) => (
          <Pill key={m.id} active={mode === m.id} onClick={() => switchMode(m.id)}>
            {m.label}
          </Pill>
        ))}
      </div>

      <Scene className="p-2 sm:p-3">
        {mode === 'isosceles' && (
          <svg viewBox="0 0 560 300" className="mx-auto block h-auto w-full max-w-2xl" role="img" aria-label="Isosceles triangle fold along symmetry line">
            <text x="280" y="24" textAnchor="middle" className="fill-slate-500 text-[12px] font-semibold">
              Symmetry line
            </text>

            {/* Left fixed half */}
            <polygon points={ptStr([isoA, isoB, isoM])} fill="#ccfbf1" stroke="#0f766e" strokeWidth="2.6" strokeLinejoin="round" />

            {/* Ghost outline of unfolded right half */}
            <polygon
              points={ptStr([isoA, isoM, isoC])}
              fill="#f1f5f9"
              fillOpacity={isoT > 0.02 ? 0.65 : 0}
              stroke="#94a3b8"
              strokeWidth="1.6"
              strokeDasharray="5 5"
              strokeLinejoin="round"
            />

            {/* Folding right half */}
            <polygon
              points={ptStr([isoA, isoM, foldedC])}
              fill={foldedFront ? '#99f6e4' : '#fde68a'}
              fillOpacity={foldedFront ? 0.92 : 0.72}
              stroke={foldedFront ? '#0f766e' : '#b45309'}
              strokeWidth="2.6"
              strokeLinejoin="round"
            />

            {/* Symmetry line & right angle box at M */}
            <line x1={isoA.x} y1={isoA.y - 8} x2={isoM.x} y2={isoM.y + 12} stroke="#0f766e" strokeWidth="2" strokeDasharray="6 4" />
            <rect x={isoM.x - 12} y={isoM.y - 12} width="12" height="12" fill="none" stroke="#0f766e" strokeWidth="1.8" />

            {/* Equal leg tick marks */}
            {tickMarks(isoA, isoB, 1, '#0f766e', 7)}
            {tickMarks(isoA, foldedC, 1, foldedFront ? '#0f766e' : '#b45309', 7)}
            {tickMarks(isoB, isoC, 2, '#64748b', 5, 5)}

            {/* Equal base angle arcs */}
            <path d={arcOnlyPath(isoB.x, isoB.y, 28, -65, 0)} fill="none" stroke="#e11d48" strokeWidth="3" />
            {foldedFront ? (
              <path d={arcOnlyPath(isoC.x, isoC.y, 28, -180, -115)} fill="none" stroke="#e11d48" strokeWidth="3" />
            ) : (
              <path
                d={arcOnlyPath(foldedC.x, foldedC.y, 28, -65, 0)}
                fill="none"
                stroke="#d97706"
                strokeWidth="3"
                strokeDasharray="4 3"
              />
            )}

            {/* Vertex & angle labels */}
            <text x={isoA.x} y={isoA.y - 12} textAnchor="middle" className="fill-slate-800 text-[13px] font-bold">A</text>
            <text x={isoB.x - 18} y={isoB.y + 8} textAnchor="middle" className="fill-slate-800 text-[13px] font-bold">B</text>
            <text x={isoC.x + 18} y={isoC.y + 8} textAnchor="middle" className="fill-slate-500 text-[13px] font-bold">C</text>
            <text x={isoM.x} y={isoM.y + 24} textAnchor="middle" className="fill-teal-800 text-[11px] font-bold">Midpoint M</text>

            <text x={isoB.x + 36} y={isoB.y - 14} textAnchor="start" className="fill-rose-700 text-[12px] font-bold">65°</text>
            {isoT < 0.15 && (
              <text x={isoC.x - 36} y={isoC.y - 14} textAnchor="end" className="fill-rose-700 text-[12px] font-bold">65°</text>
            )}
            <text x={isoA.x - 62} y={142} textAnchor="end" className="fill-teal-800 text-[12px] font-bold">Equal side</text>
            {isoT < 0.2 && (
              <text x={isoA.x + 62} y={142} textAnchor="start" className="fill-teal-800 text-[12px] font-bold">Equal side</text>
            )}

            {isoDone && (
              <g>
                <rect x="330" y="106" width="194" height="58" rx="12" fill="#ecfdf5" stroke="#10b981" strokeWidth="1.8" />
                <text x="427" y="128" textAnchor="middle" className="fill-emerald-900 text-[12px] font-bold">Exact Match!</text>
                <text x="427" y="146" textAnchor="middle" className="fill-emerald-800 text-[11px] font-semibold">Side AC = AB · ∠C = ∠B = 65°</text>
              </g>
            )}
          </svg>
        )}

        {mode === 'equilateral' && (
          <svg viewBox="0 0 560 310" className="mx-auto block h-auto w-full max-w-2xl" role="img" aria-label="Equilateral triangle corners stacked into 180 degree straight line">
            {/* Base equilateral triangle */}
            <polygon points={ptStr([eqA, eqB, eqC])} fill="#f8fafc" stroke="#0f766e" strokeWidth="2.6" strokeLinejoin="round" />

            {/* Equal side ticks */}
            {tickMarks(eqA, eqB, 1, '#0f766e', 7)}
            {tickMarks(eqA, eqC, 1, '#0f766e', 7)}
            {tickMarks(eqB, eqC, 1, '#0f766e', 7)}
            <text x={eqA.x - 64} y={110} textAnchor="end" className="fill-teal-800 text-[11px] font-bold">Equal</text>
            <text x={eqA.x + 64} y={110} textAnchor="start" className="fill-teal-800 text-[11px] font-bold">Equal</text>
            <text x={280} y={eqB.y + 18} textAnchor="middle" className="fill-teal-800 text-[11px] font-bold">Equal</text>

            {/* Faint home wedges */}
            <path d={wedgePath(eqA.x, eqA.y, rW, 60, 120)} fill="#99f6e4" fillOpacity="0.35" stroke="#0f766e" strokeWidth="1" strokeDasharray="3 3" />
            <path d={wedgePath(eqB.x, eqB.y, rW, -60, 0)} fill="#fde68a" fillOpacity="0.35" stroke="#b45309" strokeWidth="1" strokeDasharray="3 3" />
            <path d={wedgePath(eqC.x, eqC.y, rW, -180, -120)} fill="#fecdd3" fillOpacity="0.35" stroke="#be123c" strokeWidth="1" strokeDasharray="3 3" />

            {/* Straight-line shelf at bottom */}
            <line x1="168" y1={stackO.y} x2="392" y2={stackO.y} stroke="#475569" strokeWidth="2.4" strokeDasharray={eqDone ? 'none' : '6 5'} />
            <circle cx={stackO.x} cy={stackO.y} r="4" fill="#0f766e" />

            {/* Corner B (amber): rotates -120° to span -180°..-120° */}
            <g transform={`translate(${lerp(eqB.x, stackO.x, eqT).toFixed(2)} ${lerp(eqB.y, stackO.y, eqT).toFixed(2)}) rotate(${(-120 * eqT).toFixed(2)})`}>
              <path d={wedgePath(0, 0, rW, -60, 0)} fill="#fde68a" stroke="#b45309" strokeWidth="2" />
              <text x="27" y="-12" textAnchor="middle" className="fill-amber-950 text-[11px] font-bold" transform={`rotate(${(120 * eqT).toFixed(2)} 27 -12)`}>
                60°
              </text>
            </g>

            {/* Corner A (teal): rotates -180° to span -120°..-60° */}
            <g transform={`translate(${lerp(eqA.x, stackO.x, eqT).toFixed(2)} ${lerp(eqA.y, stackO.y, eqT).toFixed(2)}) rotate(${(-180 * eqT).toFixed(2)})`}>
              <path d={wedgePath(0, 0, rW, 60, 120)} fill="#99f6e4" stroke="#0f766e" strokeWidth="2" />
              <text x="0" y="31" textAnchor="middle" className="fill-teal-950 text-[11px] font-bold" transform={`rotate(${(180 * eqT).toFixed(2)} 0 31)`}>
                60°
              </text>
            </g>

            {/* Corner C (rose): rotates +120° to span -60°..0° */}
            <g transform={`translate(${lerp(eqC.x, stackO.x, eqT).toFixed(2)} ${lerp(eqC.y, stackO.y, eqT).toFixed(2)}) rotate(${(120 * eqT).toFixed(2)})`}>
              <path d={wedgePath(0, 0, rW, -180, -120)} fill="#fecdd3" stroke="#be123c" strokeWidth="2" />
              <text x="-27" y="-12" textAnchor="middle" className="fill-rose-950 text-[11px] font-bold" transform={`rotate(${(-120 * eqT).toFixed(2)} -27 -12)`}>
                60°
              </text>
            </g>

            {/* Equation callout */}
            <text x="280" y={stackO.y + 22} textAnchor="middle" className="fill-slate-700 text-[12px] font-bold">
              {eqDone ? '60° + 60° + 60° = 180°' : ''}
            </text>
            {eqDone && (
              <path d={arcOnlyPath(stackO.x, stackO.y, rW + 8, -180, 0)} fill="none" stroke="#10b981" strokeWidth="2.4" strokeDasharray="4 3" />
            )}
          </svg>
        )}

        {mode === 'altitude' && (
          <svg viewBox="0 0 560 308" className="mx-auto block h-auto w-full max-w-2xl" role="img" aria-label="Equilateral triangle cut along its altitude into two 30-60-90 right triangles">
            <text x="280" y="24" textAnchor="middle" className="fill-slate-500 text-[12px] font-semibold">
              {slantedTrap
                ? 'Slanted cut ≠ midpoint'
                : cutDone
                ? '30°–60°–90° halves'
                : 'Cut to midpoint M'}
            </text>

            {/* Left half */}
            <g transform={`translate(${(-slide).toFixed(2)} 0)`}>
              <polygon points={ptStr([cutA, cutB, cutM])} fill="#ccfbf1" stroke="#0f766e" strokeWidth="2.6" strokeLinejoin="round" />
              <rect x={cutM.x - 13} y={cutM.y - 13} width="13" height="13" fill="none" stroke="#0f766e" strokeWidth="2" />
              {/* Angle labels */}
              <path d={arcOnlyPath(cutB.x, cutB.y, 24, -60, 0)} fill="none" stroke="#e11d48" strokeWidth="2.6" />
              <text x={cutB.x + 33} y={cutB.y - 10} textAnchor="middle" className="fill-rose-700 text-[11px] font-bold">60°</text>
              <text x={cutA.x - 14} y={cutA.y + 44} textAnchor="end" className="fill-amber-800 text-[11px] font-bold">30°</text>
              <text x={cutM.x - 21} y={cutM.y - 17} textAnchor="end" className="fill-teal-900 text-[10px] font-bold">90°</text>

              {/* Side ratio labels */}
              <text x={(cutA.x + cutB.x) / 2 - 18} y={(cutA.y + cutB.y) / 2 - 4} textAnchor="end" className="fill-slate-800 text-[12px] font-bold">
                {cutDone ? '2 (hyp)' : '2'}
              </text>
              <text x={(cutB.x + cutM.x) / 2} y={cutM.y + 20} textAnchor="middle" className="fill-slate-800 text-[12px] font-bold">1</text>
              {cutDone && (
                <text x={cutM.x + 8} y={(cutA.y + cutM.y) / 2 + 4} textAnchor="start" className="fill-teal-800 text-[12px] font-bold">√3</text>
              )}
            </g>

            {/* Right half */}
            <g transform={`translate(${slide.toFixed(2)} 0)`}>
              <polygon points={ptStr([cutA, cutM, cutC])} fill="#fde68a" fillOpacity="0.85" stroke="#b45309" strokeWidth="2.6" strokeLinejoin="round" />
              <rect x={cutM.x} y={cutM.y - 13} width="13" height="13" fill="none" stroke="#b45309" strokeWidth="2" />
              <path d={arcOnlyPath(cutC.x, cutC.y, 24, -180, -120)} fill="none" stroke="#e11d48" strokeWidth="2.6" />
              <text x={cutC.x - 33} y={cutC.y - 10} textAnchor="middle" className="fill-rose-700 text-[11px] font-bold">60°</text>
              <text x={cutA.x + 14} y={cutA.y + 44} textAnchor="start" className="fill-amber-900 text-[11px] font-bold">30°</text>
              <text x={cutM.x + 21} y={cutM.y - 17} textAnchor="start" className="fill-amber-900 text-[10px] font-bold">90°</text>

              <text x={(cutA.x + cutC.x) / 2 + 18} y={(cutA.y + cutC.y) / 2 - 4} textAnchor="start" className="fill-slate-800 text-[12px] font-bold">
                {cutDone ? '2 (hyp)' : '2'}
              </text>
              <text x={(cutM.x + cutC.x) / 2} y={cutM.y + 20} textAnchor="middle" className="fill-slate-800 text-[12px] font-bold">1</text>
              {cutDone && (
                <text x={cutM.x - 8} y={(cutA.y + cutM.y) / 2 + 4} textAnchor="end" className="fill-amber-900 text-[12px] font-bold">√3</text>
              )}
            </g>

            {/* Altitude guide line when uncut */}
            {!cutDone && (
              <line x1={cutA.x} y1={cutA.y} x2={cutM.x} y2={cutM.y} stroke="#0f766e" strokeWidth="2.5" strokeDasharray="6 4" />
            )}

            {/* Slanted cut trap overlay */}
            {slantedTrap && !altCut && (
              <g>
                <line x1={cutA.x} y1={cutA.y} x2={slantPt.x} y2={slantPt.y} stroke="#dc2626" strokeWidth="3" strokeDasharray="7 4" />
                <circle cx={slantPt.x} cy={slantPt.y} r="6" fill="#dc2626" />
                <rect x="366" y="70" width="166" height="58" rx="10" fill="#fffbeb" stroke="#f59e0b" strokeWidth="1.8" />
                <text x="449" y="92" textAnchor="middle" className="fill-amber-950 text-[11px] font-bold">Unequal halves!</text>
                <text x="449" y="110" textAnchor="middle" className="fill-amber-900 text-[11px] font-semibold">Top split: {leftSlantDeg}° &amp; {rightSlantDeg}° (not 30°!)</text>
                <text x={slantPt.x} y={slantPt.y + 34} textAnchor="middle" className="fill-red-700 text-[11px] font-bold">Not 90° ({leftBaseCutDeg}° &amp; {rightBaseCutDeg}°)</text>
              </g>
            )}

            {/* Midpoint label */}
            {!altCut && (
              <text x={cutM.x} y={cutM.y + 36} textAnchor="middle" className="fill-teal-800 text-[11px] font-bold">
                Exact Midpoint M
              </text>
            )}

            {cutDone && (
              <text x="280" y="286" textAnchor="middle" className="fill-slate-700 text-[12px] font-bold">
                1 : √3 : 2 (scalene right triangle)
              </text>
            )}
          </svg>
        )}
      </Scene>

      {/* Controls (max 2–3 crisp buttons) */}
      <div className="flex flex-wrap items-center justify-center gap-2">
        {mode === 'isosceles' && (
          <Pill
            active={isoFolded}
            onClick={() => {
              const next = !isoFolded;
              setIsoFolded(next);
              animateIso(next ? 1 : 0, 620);
            }}
          >
            <span className="inline-flex items-center gap-1.5">
              <FlipHorizontal2 className="h-3.5 w-3.5" />
              {isoFolded ? 'Unfold Triangle' : 'Fold on Symmetry Line'}
            </span>
          </Pill>
        )}

        {mode === 'equilateral' && (
          <Pill
            active={eqStacked}
            onClick={() => {
              const next = !eqStacked;
              setEqStacked(next);
              animateEq(next ? 1 : 0, 720);
            }}
          >
            <span className="inline-flex items-center gap-1.5">
              <Layers className="h-3.5 w-3.5" />
              {eqStacked ? 'Reset Corners' : 'Stack All 3 Corners'}
            </span>
          </Pill>
        )}

        {mode === 'altitude' && (
          <>
            <Pill
              active={altCut}
              onClick={() => {
                const next = !altCut;
                setSlantedTrap(false);
                setAltCut(next);
                animateAlt(next ? 1 : 0, 560);
              }}
            >
              <span className="inline-flex items-center gap-1.5">
                <Scissors className="h-3.5 w-3.5" />
                {altCut ? 'Put Back Together' : 'Cut Along Altitude'}
              </span>
            </Pill>
            <Pill
              active={slantedTrap}
              onClick={() => {
                if (altCut) {
                  setAltCut(false);
                  snapAlt(0);
                }
                setSlantedTrap((v) => !v);
              }}
              className={slantedTrap ? '!border-amber-600 !bg-amber-600 !text-white' : ''}
            >
              Slanted cut?
            </Pill>
          </>
        )}
      </div>

      {mode === 'isosceles' && isoDone && (
        <CoachTip tone="aha">Equal legs · ∠B = ∠C = 65°.</CoachTip>
      )}
      {mode === 'equilateral' && eqDone && (
        <CoachTip tone="aha">60° + 60° + 60° = 180°.</CoachTip>
      )}
      {mode === 'altitude' && slantedTrap && (
        <CoachTip tone="oops">Cut straight to midpoint M for 30°-60°-90°.</CoachTip>
      )}
      {mode === 'altitude' && !slantedTrap && cutDone && (
        <CoachTip tone="aha">30°-60°-90° · sides 1 : √3 : 2.</CoachTip>
      )}
    </div>
  );
}

// ---------------------------------------------------------------------------
// TAB 2: Kite & Hinge — p. 98
// ---------------------------------------------------------------------------
function KiteAndHingeTab() {
  const [sub, setSub] = useState('hinge');
  const [angle, setAngle] = useState(68);
  const [equalSides, setEqualSides] = useState(false);

  const [topH, setTopH] = useState(64);
  const [tailH, setTailH] = useState(134);
  const [compare, setCompare] = useState(false);

  // Hinge geometry (keeps side lengths strictly constant!)
  const base = equalSides ? 154 : 214;
  const side = equalSides ? 154 : 138;
  const rad = angle * DEG;
  const dx = side * Math.cos(rad);
  const dy = side * Math.sin(rad);
  const x0 = 280 - (base + dx) / 2;
  const yB = 228;
  const bl = { x: x0, y: yB };
  const br = { x: x0 + base, y: yB };
  const tr = { x: x0 + base + dx, y: yB - dy };
  const tl = { x: x0 + dx, y: yB - dy };
  const isRight = angle === 90;
  const shapeName = equalSides
    ? isRight ? 'Square!' : 'Rhombus'
    : isRight ? 'Rectangle!' : 'Parallelogram';

  // Kite geometry
  const kW = 86;
  const kCY = 128;
  const kT = { x: 280, y: kCY - topH };
  const kR = { x: 280 + kW, y: kCY };
  const kB = { x: 280, y: kCY + tailH };
  const kL = { x: 280 - kW, y: kCY };
  const shortLen = Math.round(Math.hypot(kW, topH));
  const longLen = Math.round(Math.hypot(kW, tailH));
  const kiteIsRhombus = Math.abs(topH - tailH) <= 2;

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center justify-center gap-2">
        <Pill active={sub === 'hinge'} onClick={() => setSub('hinge')}>
          Parallelogram ↔ Rectangle Hinge
        </Pill>
        <Pill active={sub === 'kite'} onClick={() => setSub('kite')}>
          Kite Explorer
        </Pill>
      </div>

      <Scene className="p-2 sm:p-3">
        {sub === 'hinge' && (
          <svg viewBox="0 0 560 286" className="mx-auto block h-auto w-full max-w-2xl" role="img" aria-label="Hinged quadrilateral changing between parallelogram and rectangle">
            {/* Live shape badge */}
            <g>
              <rect
                x="198"
                y="12"
                width="164"
                height="30"
                rx="15"
                fill={isRight ? '#d1fae5' : '#e0f2fe'}
                stroke={isRight ? '#059669' : '#0284c7'}
                strokeWidth="1.8"
              />
              <text
                x="280"
                y="32"
                textAnchor="middle"
                className={`text-[13px] font-bold ${isRight ? 'fill-emerald-900' : 'fill-sky-900'}`}
              >
                {shapeName}
              </text>
            </g>

            {/* Ground guide */}
            <line x1="78" y1={yB} x2="482" y2={yB} stroke="#cbd5e1" strokeWidth="1.5" strokeDasharray="4 4" />

            {/* Hinged polygon */}
            <polygon
              points={ptStr([bl, br, tr, tl])}
              fill={isRight ? '#a7f3d0' : '#bae6fd'}
              fillOpacity="0.55"
              stroke={isRight ? '#047857' : '#0369a1'}
              strokeWidth="2.8"
              strokeLinejoin="round"
            />

            {/* Parallel chevron arrows */}
            {chevronArrow(bl, br, 1, '#0369a1', 6, 0.3)}
            {chevronArrow(tl, tr, 1, '#0369a1', 6, 0.3)}
            {chevronArrow(bl, tl, 2, '#0f766e', 5, 0.28)}
            {chevronArrow(br, tr, 2, '#0f766e', 5, 0.28)}

            {/* Equal-side ticks */}
            {equalSides ? (
              <>
                {tickMarks(bl, br, 1, '#047857', 7)}
                {tickMarks(tl, tr, 1, '#047857', 7)}
                {tickMarks(bl, tl, 1, '#047857', 7)}
                {tickMarks(br, tr, 1, '#047857', 7)}
              </>
            ) : (
              <>
                {tickMarks(bl, br, 1, '#0369a1', 7)}
                {tickMarks(tl, tr, 1, '#0369a1', 7)}
                {tickMarks(bl, tl, 2, '#b45309', 6, 5)}
                {tickMarks(br, tr, 2, '#b45309', 6, 5)}
              </>
            )}

            {/* Bottom-left angle indicator */}
            {isRight ? (
              <rect x={bl.x} y={bl.y - 18} width="18" height="18" fill="#10b981" fillOpacity="0.25" stroke="#047857" strokeWidth="2.2" />
            ) : (
              <path d={arcOnlyPath(bl.x, bl.y, 26, -angle, 0)} fill="none" stroke="#e11d48" strokeWidth="2.8" />
            )}
            <text x={bl.x + (isRight ? 26 : 33)} y={bl.y - 10} textAnchor="start" className={`text-[12px] font-bold ${isRight ? 'fill-emerald-900' : 'fill-rose-700'}`}>
              {angle}°
            </text>

            {/* Bottom-right supplementary angle */}
            {isRight ? (
              <rect x={br.x - 18} y={br.y - 18} width="18" height="18" fill="#10b981" fillOpacity="0.25" stroke="#047857" strokeWidth="2.2" />
            ) : (
              <path d={arcOnlyPath(br.x, br.y, 26, -180, -angle)} fill="none" stroke="#7c3aed" strokeWidth="2.4" />
            )}
            <text x={br.x - (isRight ? 26 : 34)} y={br.y - 10} textAnchor="end" className={`text-[12px] font-bold ${isRight ? 'fill-emerald-900' : 'fill-violet-800'}`}>
              {180 - angle}°
            </text>

            {/* Hinge pins */}
            {[bl, br, tr, tl].map((p, i) => (
              <circle key={i} cx={p.x} cy={p.y} r="5.2" fill="#fff" stroke={isRight ? '#047857' : '#0369a1'} strokeWidth="2.4" />
            ))}

            {/* Side length caption */}
            <text x="280" y="264" textAnchor="middle" className="fill-slate-600 text-[11px] font-semibold">
              {equalSides ? '4 equal sides · opposite parallel' : 'Opposite sides equal & parallel'}
            </text>
          </svg>
        )}

        {sub === 'kite' && !compare && (
          <svg viewBox="0 0 560 300" className="mx-auto block h-auto w-full max-w-2xl" role="img" aria-label="Interactive kite with adjacent equal sides and perpendicular diagonals">
            {/* Kite body */}
            <polygon points={ptStr([kT, kR, kB, kL])} fill="#f0fdfa" stroke="none" />
            {/* Diagonals */}
            <line x1={kT.x} y1={kT.y} x2={kB.x} y2={kB.y} stroke="#64748b" strokeWidth="1.8" strokeDasharray="5 4" />
            <line x1={kL.x} y1={kL.y} x2={kR.x} y2={kR.y} stroke="#64748b" strokeWidth="1.8" strokeDasharray="5 4" />
            <rect x={280} y={kCY - 12} width="12" height="12" fill="none" stroke="#475569" strokeWidth="1.8" />
            <text x="300" y={kCY - 16} textAnchor="start" className="fill-slate-600 text-[10px] font-bold">90°</text>

            {/* Pair A (short/top adjacent sides) */}
            <line x1={kT.x} y1={kT.y} x2={kL.x} y2={kL.y} stroke="#e11d48" strokeWidth="3.2" strokeLinecap="round" />
            <line x1={kT.x} y1={kT.y} x2={kR.x} y2={kR.y} stroke="#e11d48" strokeWidth="3.2" strokeLinecap="round" />
            {tickMarks(kT, kL, 1, '#e11d48', 7)}
            {tickMarks(kT, kR, 1, '#e11d48', 7)}

            {/* Pair B (long/bottom adjacent sides) */}
            <line x1={kL.x} y1={kL.y} x2={kB.x} y2={kB.y} stroke="#0f766e" strokeWidth="3.2" strokeLinecap="round" />
            <line x1={kR.x} y1={kR.y} x2={kB.x} y2={kB.y} stroke="#0f766e" strokeWidth="3.2" strokeLinecap="round" />
            {tickMarks(kL, kB, 2, '#0f766e', 6, 5)}
            {tickMarks(kR, kB, 2, '#0f766e', 6, 5)}

            {/* Labels */}
            <text x={(kT.x + kL.x) / 2 - 14} y={(kT.y + kL.y) / 2 - 6} textAnchor="end" className="fill-rose-700 text-[11px] font-bold">Pair A ({shortLen})</text>
            <text x={(kT.x + kR.x) / 2 + 14} y={(kT.y + kR.y) / 2 - 6} textAnchor="start" className="fill-rose-700 text-[11px] font-bold">Pair A ({shortLen})</text>
            <text x={(kB.x + kL.x) / 2 - 14} y={(kB.y + kL.y) / 2 + 12} textAnchor="end" className="fill-teal-800 text-[11px] font-bold">Pair B ({longLen})</text>
            <text x={(kB.x + kR.x) / 2 + 14} y={(kB.y + kR.y) / 2 + 12} textAnchor="start" className="fill-teal-800 text-[11px] font-bold">Pair B ({longLen})</text>

            {[kT, kR, kB, kL].map((p, i) => (
              <circle key={i} cx={p.x} cy={p.y} r="4.5" fill="#fff" stroke="#334155" strokeWidth="2.2" />
            ))}
            {kiteIsRhombus && (
              <g>
                <rect x="190" y="6" width="180" height="24" rx="12" fill="#d1fae5" stroke="#059669" strokeWidth="1.5" />
                <text x="280" y="22" textAnchor="middle" className="fill-emerald-900 text-[11px] font-bold">Equal peaks → Rhombus!</text>
              </g>
            )}
          </svg>
        )}

        {sub === 'kite' && compare && (
          <svg viewBox="0 0 560 280" className="mx-auto block h-auto w-full max-w-2xl" role="img" aria-label="Compare Kite adjacent equal sides with Parallelogram opposite equal sides">
            {/* Left: Kite */}
            <g>
              <text x="150" y="28" textAnchor="middle" className="fill-slate-800 text-[13px] font-bold">Kite</text>
              <text x="150" y="45" textAnchor="middle" className="fill-rose-700 text-[11px] font-semibold">Touching (adjacent) pairs equal</text>
              <polygon points="150,64 218,120 150,224 82,120" fill="#fff1f2" stroke="none" />
              <line x1="150" y1="64" x2="82" y2="120" stroke="#e11d48" strokeWidth="3.2" />
              <line x1="150" y1="64" x2="218" y2="120" stroke="#e11d48" strokeWidth="3.2" />
              <line x1="82" y1="120" x2="150" y2="224" stroke="#0f766e" strokeWidth="3.2" />
              <line x1="218" y1="120" x2="150" y2="224" stroke="#0f766e" strokeWidth="3.2" />
              {tickMarks({ x: 150, y: 64 }, { x: 82, y: 120 }, 1, '#e11d48', 6)}
              {tickMarks({ x: 150, y: 64 }, { x: 218, y: 120 }, 1, '#e11d48', 6)}
              {tickMarks({ x: 82, y: 120 }, { x: 150, y: 224 }, 2, '#0f766e', 5, 5)}
              {tickMarks({ x: 218, y: 120 }, { x: 150, y: 224 }, 2, '#0f766e', 5, 5)}
              <line x1="150" y1="64" x2="150" y2="224" stroke="#94a3b8" strokeWidth="1.5" strokeDasharray="4 4" />
              <line x1="82" y1="120" x2="218" y2="120" stroke="#94a3b8" strokeWidth="1.5" strokeDasharray="4 4" />
              <text x="150" y="252" textAnchor="middle" className="fill-slate-600 text-[11px] font-semibold">Diagonals cross at 90°</text>
            </g>

            {/* Divider */}
            <line x1="280" y1="24" x2="280" y2="258" stroke="#e2e8f0" strokeWidth="2" strokeDasharray="5 5" />

            {/* Right: Parallelogram */}
            <g>
              <text x="415" y="28" textAnchor="middle" className="fill-slate-800 text-[13px] font-bold">Parallelogram</text>
              <text x="415" y="45" textAnchor="middle" className="fill-sky-700 text-[11px] font-semibold">Across (opposite) pairs equal</text>
              <polygon points="355,96 495,96 465,204 325,204" fill="#f0f9ff" stroke="none" />
              <line x1="355" y1="96" x2="495" y2="96" stroke="#0369a1" strokeWidth="3.2" />
              <line x1="325" y1="204" x2="465" y2="204" stroke="#0369a1" strokeWidth="3.2" />
              <line x1="355" y1="96" x2="325" y2="204" stroke="#d97706" strokeWidth="3.2" />
              <line x1="495" y1="96" x2="465" y2="204" stroke="#d97706" strokeWidth="3.2" />
              {tickMarks({ x: 355, y: 96 }, { x: 495, y: 96 }, 1, '#0369a1', 6)}
              {tickMarks({ x: 325, y: 204 }, { x: 465, y: 204 }, 1, '#0369a1', 6)}
              {tickMarks({ x: 355, y: 96 }, { x: 325, y: 204 }, 2, '#d97706', 5, 5)}
              {tickMarks({ x: 495, y: 96 }, { x: 465, y: 204 }, 2, '#d97706', 5, 5)}
              <text x="415" y="252" textAnchor="middle" className="fill-slate-600 text-[11px] font-semibold">Opposite sides parallel (»)</text>
            </g>
          </svg>
        )}
      </Scene>

      {sub === 'hinge' ? (
        <div className="flex flex-col gap-2">
          <SliderControl
            label="Tilt Angle"
            value={angle}
            min={50}
            max={125}
            step={1}
            onChange={setAngle}
            displayValue={`${angle}°`}
          />
          <div className="flex flex-wrap items-center justify-center gap-2">
            <Pill active={equalSides} onClick={() => setEqualSides((v) => !v)}>
              {equalSides ? 'Sides Equal (Rhombus ↔ Square)' : 'Make Sides Equal'}
            </Pill>
            {!isRight && (
              <Pill onClick={() => setAngle(90)}>
                Snap to 90°
              </Pill>
            )}
          </div>
          {isRight && (
            <CoachTip tone="aha">
              {equalSides ? 'Square = rhombus at 90°.' : 'Rectangle = parallelogram at 90°.'}
            </CoachTip>
          )}
        </div>
      ) : (
        <div className="flex flex-col gap-2">
          {!compare && (
            <div className="grid gap-2 sm:grid-cols-2">
              <SliderControl label="Top Peak" value={topH} min={40} max={96} step={1} onChange={setTopH} displayValue={`${topH}`} />
              <SliderControl label="Tail Length" value={tailH} min={75} max={148} step={1} onChange={setTailH} displayValue={`${tailH}`} />
            </div>
          )}
          <div className="flex justify-center">
            <Pill active={compare} onClick={() => setCompare((v) => !v)}>
              <span className="inline-flex items-center gap-1.5">
                <Columns2 className="h-3.5 w-3.5" />
                {compare ? 'Back to Kite Sliders' : 'Compare with Parallelogram'}
              </span>
            </Pill>
          </div>
          {(compare || kiteIsRhombus) && (
            <CoachTip tone="aha">
              {compare ? 'Kite: adjacent equal · Parallelogram: opposite equal.' : '4 equal sides → rhombus.'}
            </CoachTip>
          )}
        </div>
      )}
    </div>
  );
}

// ---------------------------------------------------------------------------
// TAB 3: Dot-Grid & Paper Kite — pp. 99–100
// ---------------------------------------------------------------------------
const PAPER_STEPS = [
  'Square paper (A, B opposite corners)',
  'Fold diagonal crease D–C',
  'Fold corner A to crease',
  'Fold corner B to crease → Kite',
];

const GRID_PRESETS = [
  { id: 'kite', label: 'Draw a Kite', pts: [{ x: 3, y: 1 }, { x: 5, y: 2 }, { x: 3, y: 5 }, { x: 1, y: 2 }] },
  { id: 'para', label: 'Draw a Parallelogram', pts: [{ x: 2, y: 2 }, { x: 5, y: 2 }, { x: 4, y: 4 }, { x: 1, y: 4 }] },
  { id: 'rotPara', label: 'Rotated Parallelogram', pts: [{ x: 1, y: 4 }, { x: 3, y: 1 }, { x: 5, y: 2 }, { x: 3, y: 5 }] },
];

function cross(o, a, b) {
  return (a.x - o.x) * (b.y - o.y) - (a.y - o.y) * (b.x - o.x);
}

function classifyQuad(rawPts) {
  if (rawPts.length !== 4) return null;
  const cx = rawPts.reduce((s, p) => s + p.x, 0) / 4;
  const cy = rawPts.reduce((s, p) => s + p.y, 0) / 4;
  const ordered = [...rawPts].sort((a, b) => Math.atan2(a.y - cy, a.x - cx) - Math.atan2(b.y - cy, b.x - cx));
  const area2 = Math.abs(
    ordered.reduce((s, p, i) => {
      const q = ordered[(i + 1) % 4];
      return s + (p.x * q.y - q.x * p.y);
    }, 0)
  );
  if (area2 < 0.01) {
    return { kind: 'flat', label: 'Flat line — try moving a dot!', ordered, equalGroups: [] };
  }
  // Check strict/valid simple quad (no 3 collinear turning backwards into bowtie)
  const d2 = (p, q) => (p.x - q.x) ** 2 + (p.y - q.y) ** 2;
  const s = [0, 1, 2, 3].map((i) => d2(ordered[i], ordered[(i + 1) % 4]));
  const cVals = [0, 1, 2, 3].map((i) => cross(ordered[i], ordered[(i + 1) % 4], ordered[(i + 2) % 4]));
  const allSameSign = cVals.every((c) => c > 0) || cVals.every((c) => c < 0);
  const dot = (a, b, c) => (a.x - b.x) * (c.x - b.x) + (a.y - b.y) * (c.y - b.y);
  const isRightAt = (i) => Math.abs(dot(ordered[(i + 3) % 4], ordered[i], ordered[(i + 1) % 4])) === 0;
  const allRight = [0, 1, 2, 3].every(isRightAt);

  const oppEqual = s[0] === s[2] && s[1] === s[3];
  const allEqual = s[0] === s[1] && s[1] === s[2] && s[2] === s[3];
  const adjKite = (s[0] === s[1] && s[2] === s[3]) || (s[1] === s[2] && s[3] === s[0]);

  if (allSameSign && allEqual && allRight) {
    return {
      kind: 'square',
      label: 'Square! (Also a rectangle, rhombus, parallelogram & kite!)',
      ordered,
      equalGroups: [{ edges: [0, 1, 2, 3], color: '#047857', ticks: 1 }],
    };
  }
  if (allSameSign && oppEqual && allRight) {
    return {
      kind: 'rectangle',
      label: 'Rectangle! (Also a special parallelogram!)',
      ordered,
      equalGroups: [
        { edges: [0, 2], color: '#0369a1', ticks: 1 },
        { edges: [1, 3], color: '#d97706', ticks: 2 },
      ],
    };
  }
  if (allSameSign && allEqual) {
    return {
      kind: 'rhombus',
      label: 'Rhombus! (All 4 sides equal — also a parallelogram & kite!)',
      ordered,
      equalGroups: [{ edges: [0, 1, 2, 3], color: '#0f766e', ticks: 1 }],
    };
  }
  if (allSameSign && oppEqual) {
    return {
      kind: 'parallelogram',
      label: 'Parallelogram! (Opposite sides equal & parallel!)',
      ordered,
      equalGroups: [
        { edges: [0, 2], color: '#0369a1', ticks: 1 },
        { edges: [1, 3], color: '#d97706', ticks: 2 },
      ],
    };
  }
  if (adjKite && area2 > 0) {
    const firstPair = s[0] === s[1] && s[2] === s[3];
    return {
      kind: 'kite',
      label: 'Kite! (2 pairs of touching equal sides!)',
      ordered,
      equalGroups: firstPair
        ? [
            { edges: [0, 1], color: '#e11d48', ticks: 1 },
            { edges: [2, 3], color: '#0f766e', ticks: 2 },
          ]
        : [
            { edges: [1, 2], color: '#e11d48', ticks: 1 },
            { edges: [3, 0], color: '#0f766e', ticks: 2 },
          ],
    };
  }
  return {
    kind: 'other',
    label: '4-sided shape! Try nudging one dot to make a kite or parallelogram.',
    ordered,
    equalGroups: [],
  };
}

function DotGridAndPaperKiteTab() {
  const [sub, setSub] = useState('paper');
  const [step, setStep] = useState(0);
  const [flapA, animateA, snapA] = useTween(0);
  const [flapB, animateB, snapB] = useTween(0);

  const [dots, setDots] = useState(GRID_PRESETS[0].pts);

  function goToStep(next) {
    const clamped = Math.max(0, Math.min(3, next));
    setStep(clamped);
    if (clamped <= 1) {
      if (flapA > 0) animateA(0, 420);
      else snapA(0);
      if (flapB > 0) animateB(0, 420);
      else snapB(0);
    } else if (clamped === 2) {
      animateA(1, 640);
      if (flapB > 0) animateB(0, 420);
      else snapB(0);
    } else {
      snapA(1);
      animateB(1, 640);
    }
  }

  // Exact square & kite fold math (side S = 204)
  const S = 204;
  const x0 = 178;
  const y0 = 56;
  const pA = { x: x0, y: y0 }; // top-left corner A
  const pC = { x: x0 + S, y: y0 }; // top-right corner C (kite peak)
  const pB = { x: x0 + S, y: y0 + S }; // bottom-right corner B
  const pD = { x: x0, y: y0 + S }; // bottom-left corner D (kite tail)
  // Exact crease points: P on A-C at distance S*(√2-1) from A; Q on C-B at distance S*(√2-1) from B
  const offset = S * (SQRT2 - 1);
  const pP = { x: x0 + offset, y: y0 };
  const pQ = { x: x0 + S, y: y0 + S - offset };

  const reflA = reflectPointAcrossLine(pA, pD, pP);
  const reflB = reflectPointAcrossLine(pB, pD, pQ);
  const cosA = Math.cos(flapA * Math.PI);
  const cosB = Math.cos(flapB * Math.PI);
  const curA = {
    x: reflA.foot.x + (pA.x - reflA.foot.x) * cosA,
    y: reflA.foot.y + (pA.y - reflA.foot.y) * cosA,
  };
  const curB = {
    x: reflB.foot.x + (pB.x - reflB.foot.x) * cosB,
    y: reflB.foot.y + (pB.y - reflB.foot.y) * cosB,
  };

  // Dot-grid builder coordinates (7 x 7)
  const gStep = 38;
  const gX0 = 166;
  const gY0 = 36;
  const toSVG = (p) => ({ x: gX0 + p.x * gStep, y: gY0 + p.y * gStep });
  const quadInfo = classifyQuad(dots);

  function toggleDot(gx, gy) {
    const idx = dots.findIndex((p) => p.x === gx && p.y === gy);
    if (idx >= 0) {
      setDots(dots.filter((_, i) => i !== idx));
    } else if (dots.length < 4) {
      setDots([...dots, { x: gx, y: gy }]);
    } else {
      setDots([...dots.slice(1), { x: gx, y: gy }]);
    }
  }

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center justify-center gap-2">
        <Pill active={sub === 'paper'} onClick={() => setSub('paper')}>
          Paper-Fold Kite (p. 100)
        </Pill>
        <Pill active={sub === 'dots'} onClick={() => setSub('dots')}>
          Dot-Grid Builder (p. 99)
        </Pill>
      </div>

      <Scene className="p-2 sm:p-3">
        {sub === 'paper' ? (
          <svg viewBox="0 0 560 308" className="mx-auto block h-auto w-full max-w-2xl" role="img" aria-label="Step-by-step square paper fold turning into a kite">
            <text x="280" y="28" textAnchor="middle" className="fill-slate-600 text-[12px] font-semibold">
              {PAPER_STEPS[step]}
            </text>

            {/* Fixed center kite body D-P-C-Q */}
            <polygon points={ptStr([pD, pP, pC, pQ])} fill={step === 3 && flapB > 0.9 ? '#ccfbf1' : '#fef9c3'} stroke="#334155" strokeWidth="2.2" strokeLinejoin="round" />

            {/* Ghost original square outline */}
            <polygon points={ptStr([pA, pC, pB, pD])} fill="none" stroke="#cbd5e1" strokeWidth="1.5" strokeDasharray="5 4" />

            {/* Diagonal crease D -> C (shown from step 1 onward, faint hint on step 0) */}
            <line
              x1={pD.x}
              y1={pD.y}
              x2={pC.x}
              y2={pC.y}
              stroke={step >= 1 ? '#0f766e' : '#94a3b8'}
              strokeWidth={step >= 1 ? 2.4 : 1.6}
              strokeDasharray="7 4"
            />

            {/* Crease hints on D-P and D-Q */}
            {step >= 1 && (
              <>
                <line x1={pD.x} y1={pD.y} x2={pP.x} y2={pP.y} stroke="#b45309" strokeWidth="1.6" strokeDasharray="4 4" />
                <line x1={pD.x} y1={pD.y} x2={pQ.x} y2={pQ.y} stroke="#b45309" strokeWidth="1.6" strokeDasharray="4 4" />
              </>
            )}

            {/* Flap A (top-left corner folding across D-P) */}
            <polygon
              points={ptStr([pD, pP, curA])}
              fill={cosA >= 0 ? '#fef08a' : '#99f6e4'}
              fillOpacity={cosA >= 0 ? 0.95 : 0.88}
              stroke={cosA >= 0 ? '#ca8a04' : '#0f766e'}
              strokeWidth="2.2"
              strokeLinejoin="round"
            />

            {/* Flap B (bottom-right corner folding across D-Q) */}
            <polygon
              points={ptStr([pD, pQ, curB])}
              fill={cosB >= 0 ? '#fef08a' : '#6ee7b7'}
              fillOpacity={cosB >= 0 ? 0.95 : 0.88}
              stroke={cosB >= 0 ? '#ca8a04' : '#047857'}
              strokeWidth="2.2"
              strokeLinejoin="round"
            />

            {/* Highlight equal kite edges at step 3 */}
            {step === 3 && flapB > 0.9 && (
              <g>
                <line x1={pC.x} y1={pC.y} x2={pP.x} y2={pP.y} stroke="#e11d48" strokeWidth="3.4" />
                <line x1={pC.x} y1={pC.y} x2={pQ.x} y2={pQ.y} stroke="#e11d48" strokeWidth="3.4" />
                <line x1={pD.x} y1={pD.y} x2={pP.x} y2={pP.y} stroke="#0f766e" strokeWidth="3.4" />
                <line x1={pD.x} y1={pD.y} x2={pQ.x} y2={pQ.y} stroke="#0f766e" strokeWidth="3.4" />
                {tickMarks(pC, pP, 1, '#e11d48', 7)}
                {tickMarks(pC, pQ, 1, '#e11d48', 7)}
                {tickMarks(pD, pP, 2, '#0f766e', 6, 5)}
                {tickMarks(pD, pQ, 2, '#0f766e', 6, 5)}
              </g>
            )}

            {/* Corner markers A, B, C, D */}
            <circle cx={curA.x} cy={curA.y} r="6" fill="#fff" stroke="#e11d48" strokeWidth="2.2" />
            <text x={curA.x - (flapA > 0.7 ? 0 : 16)} y={curA.y + (flapA > 0.7 ? -11 : 4)} textAnchor="middle" className="fill-rose-700 text-[12px] font-bold">
              {flapA > 0.85 ? "A'" : 'A'}
            </text>

            <circle cx={curB.x} cy={curB.y} r="6" fill="#fff" stroke="#0369a1" strokeWidth="2.2" />
            <text x={curB.x + (flapB > 0.7 ? 15 : 16)} y={curB.y + (flapB > 0.7 ? 16 : 4)} textAnchor="middle" className="fill-sky-700 text-[12px] font-bold">
              {flapB > 0.85 ? "B'" : 'B'}
            </text>

            <text x={pC.x + 14} y={pC.y + 4} textAnchor="start" className="fill-slate-600 text-[11px] font-bold">C</text>
            <text x={pD.x - 14} y={pD.y + 4} textAnchor="end" className="fill-slate-600 text-[11px] font-bold">D</text>

            <text x="280" y="292" textAnchor="middle" className="fill-slate-500 text-[11px] font-semibold">
              {step === 3 && flapB > 0.9 ? 'CP = CQ · DP = DQ → Kite' : `Step ${step} / 3`}
            </text>
          </svg>
        ) : (
          <svg viewBox="0 0 560 302" className="mx-auto block h-auto w-full max-w-2xl" role="img" aria-label="7 by 7 dot grid builder for kites and parallelograms">
            {/* Completed shape */}
            {quadInfo && (
              <g>
                <polygon
                  points={ptStr(quadInfo.ordered.map(toSVG))}
                  fill={
                    quadInfo.kind === 'kite' ? '#ffe4e6'
                      : quadInfo.kind === 'flat' || quadInfo.kind === 'other' ? '#f1f5f9'
                      : '#ccfbf1'
                  }
                  fillOpacity="0.85"
                  stroke="#334155"
                  strokeWidth="2.2"
                  strokeLinejoin="round"
                />
                {quadInfo.equalGroups.map((g, gi) =>
                  g.edges.map((ei) => {
                    const a = toSVG(quadInfo.ordered[ei]);
                    const b = toSVG(quadInfo.ordered[(ei + 1) % 4]);
                    return (
                      <g key={`${gi}-${ei}`}>
                        <line x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke={g.color} strokeWidth="3.2" />
                        {tickMarks(a, b, g.ticks, g.color, 6, 5)}
                      </g>
                    );
                  })
                )}
              </g>
            )}

            {/* Open polyline when fewer than 4 dots */}
            {dots.length >= 2 && dots.length < 4 && (
              <polyline
                points={ptStr(dots.map(toSVG))}
                fill="none"
                stroke="#0f766e"
                strokeWidth="2.4"
                strokeDasharray="5 4"
              />
            )}

            {/* 7 x 7 dot grid */}
            {Array.from({ length: 7 }).map((_, gy) =>
              Array.from({ length: 7 }).map((__, gx) => {
                const pos = toSVG({ x: gx, y: gy });
                const activeIdx = dots.findIndex((p) => p.x === gx && p.y === gy);
                const selected = activeIdx >= 0;
                return (
                  <g
                    key={`${gx}-${gy}`}
                    className="cursor-pointer"
                    role="button"
                    tabIndex={0}
                    aria-label={`Grid dot ${gx}, ${gy}`}
                    onClick={() => toggleDot(gx, gy)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        toggleDot(gx, gy);
                      }
                    }}
                  >
                    <circle cx={pos.x} cy={pos.y} r="15" fill="transparent" />
                    <circle
                      cx={pos.x}
                      cy={pos.y}
                      r={selected ? 7 : 4.2}
                      fill={selected ? '#0f766e' : '#94a3b8'}
                      stroke={selected ? '#fff' : 'none'}
                      strokeWidth={selected ? 2 : 0}
                    />
                    {selected && (
                      <text x={pos.x} y={pos.y + 3.5} textAnchor="middle" className="fill-white text-[9px] font-bold">
                        {activeIdx + 1}
                      </text>
                    )}
                  </g>
                );
              })
            )}

            <text x="280" y="290" textAnchor="middle" className="fill-slate-600 text-[11px] font-semibold">
              {dots.length < 4
                ? `Tap ${4 - dots.length} more dot${4 - dots.length === 1 ? '' : 's'} to form a 4-sided shape`
                : `Side lengths: ${quadInfo.ordered
                    .map((p, i) => dist(p, quadInfo.ordered[(i + 1) % 4]).toFixed(1))
                    .join(' · ')} units`}
            </text>
          </svg>
        )}
      </Scene>

      {sub === 'paper' ? (
        <div className="flex flex-wrap items-center justify-center gap-2">
          <Pill disabled={step === 0} onClick={() => goToStep(step - 1)}>
            <span className="inline-flex items-center gap-1">
              <ChevronLeft className="h-3.5 w-3.5" /> Back
            </span>
          </Pill>
          <span className="rounded-full border border-slate-200 bg-white px-3 py-1 font-mono text-xs font-bold text-teal-800">
            Step {step} / 3
          </span>
          <Pill active={step < 3} disabled={step === 3} onClick={() => goToStep(step + 1)}>
            <span className="inline-flex items-center gap-1">
              Next Step <ChevronRight className="h-3.5 w-3.5" />
            </span>
          </Pill>
          {step === 3 && (
            <Pill onClick={() => goToStep(0)}>
              <span className="inline-flex items-center gap-1">
                <RotateCcw className="h-3.5 w-3.5" /> Replay
              </span>
            </Pill>
          )}
        </div>
      ) : (
        <div className="flex flex-wrap items-center justify-center gap-2">
          {GRID_PRESETS.map((pr) => (
            <Pill key={pr.id} onClick={() => setDots(pr.pts)}>
              {pr.label}
            </Pill>
          ))}
          <Pill onClick={() => setDots([])}>
            <span className="inline-flex items-center gap-1">
              <Trash2 className="h-3.5 w-3.5" /> Clear
            </span>
          </Pill>
        </div>
      )}

      {sub === 'paper' ? (
        step === 3 && (
          <CoachTip tone="aha">CP = CQ · DP = DQ → Kite.</CoachTip>
        )
      ) : (
        quadInfo && (
          <CoachTip tone={['kite', 'parallelogram', 'rectangle', 'rhombus', 'square'].includes(quadInfo.kind) ? 'aha' : 'info'}>
            {quadInfo.label}
          </CoachTip>
        )
      )}
    </div>
  );
}

// ---------------------------------------------------------------------------
// Main exported component
// ---------------------------------------------------------------------------
export default function S03ShapeFamilyLabSim() {
  const [tab, setTab] = useState('triangles');

  return (
    <LabShell>
      <div className="flex flex-wrap items-center justify-center gap-2">
        {TABS.map((t) => (
          <Pill key={t.id} active={tab === t.id} onClick={() => setTab(t.id)}>
            <span className="inline-flex items-center gap-1.5">
              {tab === t.id && <Sparkles className="h-3 w-3" />}
              {t.label}
            </span>
          </Pill>
        ))}
      </div>

      {tab === 'triangles' && <TrianglesFoldCutTab />}
      {tab === 'hinge' && <KiteAndHingeTab />}
      {tab === 'grid' && <DotGridAndPaperKiteTab />}

      <div className="sr-only" aria-live="polite">
        Active tab: {TABS.find((t) => t.id === tab)?.label}.
      </div>
    </LabShell>
  );
}
