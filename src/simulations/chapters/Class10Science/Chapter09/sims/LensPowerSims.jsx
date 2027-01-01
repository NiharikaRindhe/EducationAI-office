import { useId, useState } from 'react';
import { LabCanvas } from '../../Chapter01/sims/LabPrimitives';

// =====================================================================
// Shared Thin-Lens Optics Helpers & SVG Primitives (640 x 360)
// =====================================================================

const STAGE_BOUNDS = { xMin: 26, xMax: 614, yMin: 44, yMax: 304 };

function clampVal(v, lo, hi) {
  return Math.max(lo, Math.min(hi, v));
}

function fmtNum(val, digits = 2) {
  if (!Number.isFinite(val)) return '∞';
  const rounded = Math.round(val * 10 ** digits) / 10 ** digits;
  return Object.is(rounded, -0) ? '0' : String(rounded);
}

function fmtSigned(val, digits = 2) {
  if (!Number.isFinite(val)) return '∞';
  const rounded = Math.round(val * 10 ** digits) / 10 ** digits;
  const clean = Object.is(rounded, -0) ? 0 : rounded;
  return `${clean > 0 ? '+' : ''}${clean}`;
}

function solveThinLens(u, f) {
  const denom = u + f;
  if (Math.abs(denom) < 1e-6) {
    return {
      v: Infinity,
      m: Infinity,
      isInfinity: true,
      isReal: false,
      isErect: false,
    };
  }
  const v = (f * u) / denom;
  const m = v / u; // Thin-lens magnification m = +v/u (distinct from mirror -v/u)
  return {
    v,
    m,
    isInfinity: false,
    isReal: v > 0,
    isErect: m > 0,
  };
}

function clipRayToBox(x0, y0, dx, dy, bounds = STAGE_BOUNDS) {
  let tMax = 10000;
  if (dx > 1e-9) {
    tMax = Math.min(tMax, (bounds.xMax - x0) / dx);
  } else if (dx < -1e-9) {
    tMax = Math.min(tMax, (bounds.xMin - x0) / dx);
  }
  if (dy > 1e-9) {
    tMax = Math.min(tMax, (bounds.yMax - y0) / dy);
  } else if (dy < -1e-9) {
    tMax = Math.min(tMax, (bounds.yMin - y0) / dy);
  }
  const t = Math.max(0, tMax);
  return { x: x0 + t * dx, y: y0 + t * dy };
}

function HeaderBanner({ title }) {
  return (
    <g transform="translate(320, 20)">
      <rect x="-296" y="-13" width="592" height="26" rx="13" fill="#f1f5f9" stroke="#cbd5e1" strokeWidth="1.2" />
      <text x="0" y="4" textAnchor="middle" className="fill-slate-800 text-[10.5px] font-bold">
        {title}
      </text>
    </g>
  );
}

function RaySegment({
  x1,
  y1,
  x2,
  y2,
  color = '#ea580c',
  dashed = false,
  arrow = true,
  width = 1.9,
  opacity = 1,
  arrowPos = 0.52,
}) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy);
  if (len < 1) return null;

  const angleDeg = (Math.atan2(dy, dx) * 180) / Math.PI;
  const mx = x1 + dx * arrowPos;
  const my = y1 + dy * arrowPos;
  const travel = `${Math.max(0.65, len / 160).toFixed(2)}s`;

  return (
    <g opacity={opacity}>
      <line
        x1={x1}
        y1={y1}
        x2={x2}
        y2={y2}
        stroke={color}
        strokeWidth={width}
        strokeDasharray={dashed ? '5 4' : undefined}
        strokeLinecap="round"
      />
      {!dashed && (
        <line
          x1={x1}
          y1={y1}
          x2={x2}
          y2={y2}
          stroke="#ffffff"
          strokeWidth={Math.max(1.2, width - 0.4)}
          className="ch01-ray-travel"
          style={{ '--ch01-dur': travel }}
        />
      )}
      {arrow && !dashed && len > 24 && (
        <polygon
          points="-4.5,-3.2 4.5,0 -4.5,3.2"
          fill={color}
          transform={`translate(${mx}, ${my}) rotate(${angleDeg})`}
        />
      )}
    </g>
  );
}

function ThinLens({ type = 'convex', cx = 320, cy = 174, halfH = 82, bulge = 14, showCenterLine = true }) {
  const b = clampVal(bulge, 6, 26);
  const waist = 3.5;
  const rim = clampVal(b * 0.9, 8, 22);

  return (
    <g>
      {type === 'convex' ? (
        <path
          d={`M ${cx} ${cy - halfH} Q ${cx + b * 2} ${cy} ${cx} ${cy + halfH} Q ${cx - b * 2} ${cy} ${cx} ${cy - halfH} Z`}
          fill="#bae6fd"
          fillOpacity="0.46"
          stroke="#0284c7"
          strokeWidth="2"
        />
      ) : (
        <path
          d={`M ${cx - rim} ${cy - halfH} L ${cx + rim} ${cy - halfH} Q ${cx + waist} ${cy} ${cx + rim} ${cy + halfH} L ${cx - rim} ${cy + halfH} Q ${cx - waist} ${cy} ${cx - rim} ${cy - halfH} Z`}
          fill="#bae6fd"
          fillOpacity="0.46"
          stroke="#0284c7"
          strokeWidth="2"
        />
      )}
      {showCenterLine && (
        <line
          x1={cx}
          y1={cy - halfH - 10}
          x2={cx}
          y2={cy + halfH + 10}
          stroke="#64748b"
          strokeWidth="1"
          strokeDasharray="3 3"
        />
      )}
      <circle cx={cx} cy={cy} r="3.2" fill="#0f766e" stroke="#ffffff" strokeWidth="1" />
      <text x={cx + 6} y={cy + 13} className="fill-teal-800 font-mono text-[10px] font-bold">
        O
      </text>
    </g>
  );
}

function PrincipalAxis({
  cx = 320,
  cy = 174,
  fPx = 70,
  xMin = 24,
  xMax = 616,
  show2F = true,
  highlightMarker = null,
}) {
  const markers = [
    { id: '2F1', label: '2F₁', x: cx - 2 * fPx },
    { id: 'F1', label: 'F₁', x: cx - fPx },
    { id: 'F2', label: 'F₂', x: cx + fPx },
    { id: '2F2', label: '2F₂', x: cx + 2 * fPx },
  ].filter((m) => (show2F || !m.id.startsWith('2')) && m.x >= xMin + 14 && m.x <= xMax - 14);

  return (
    <g>
      <line x1={xMin} y1={cy} x2={xMax} y2={cy} stroke="#94a3b8" strokeWidth="1.4" />
      {markers.map((m) => {
        const active = highlightMarker === m.id;
        return (
          <g key={m.id} transform={`translate(${m.x}, ${cy})`}>
            <line x1="0" y1="-4" x2="0" y2="4" stroke={active ? '#d97706' : '#475569'} strokeWidth={active ? 2 : 1.4} />
            <circle cx="0" cy="0" r={active ? 3.8 : 2.5} fill={active ? '#d97706' : '#334155'} />
            <text
              x="0"
              y="16"
              textAnchor="middle"
              className={`font-mono text-[9.5px] font-bold ${active ? 'fill-amber-700' : 'fill-slate-700'}`}
            >
              {m.label}
            </text>
          </g>
        );
      })}
    </g>
  );
}

function CandleGlyph({ x, cy, signedHeightPx, virtual = false, opacity = 1, label }) {
  const dir = signedHeightPx >= 0 ? -1 : 1; // +height goes UP (negative SVG y)
  const totalH = Math.max(14, Math.abs(signedHeightPx));
  const flameH = clampVal(totalH * 0.28, 7, 16);
  const bodyH = Math.max(5, totalH - flameH);
  const tipY = cy + dir * totalH;
  const wickBaseY = cy + dir * bodyH;
  const bodyTopY = dir < 0 ? wickBaseY : cy;

  return (
    <g opacity={virtual ? 0.72 : opacity}>
      <rect
        x={x - 4.5}
        y={bodyTopY}
        width="9"
        height={bodyH}
        rx="1.5"
        fill={virtual ? '#fef3c7' : '#f8fafc'}
        stroke={virtual ? '#d97706' : '#475569'}
        strokeWidth="1.2"
        strokeDasharray={virtual ? '3 2' : undefined}
      />
      <line x1={x} y1={wickBaseY} x2={x} y2={wickBaseY + dir * 2.5} stroke="#334155" strokeWidth="1.2" />
      <path
        d={`M ${x} ${tipY} Q ${x + 5} ${wickBaseY + dir * flameH * 0.45} ${x} ${wickBaseY + dir * 1.5} Q ${x - 5} ${wickBaseY + dir * flameH * 0.45} ${x} ${tipY} Z`}
        fill={virtual ? '#fbbf24' : '#f97316'}
        stroke={virtual ? '#d97706' : '#ea580c'}
        strokeWidth="1"
        strokeDasharray={virtual ? '2.5 2' : undefined}
      />
      {label && (
        <text
          x={x}
          y={dir < 0 ? tipY - 7 : tipY + 13}
          textAnchor="middle"
          className={`font-mono text-[9px] font-bold ${virtual ? 'fill-amber-700' : 'fill-slate-800'}`}
        >
          {label}
        </text>
      )}
    </g>
  );
}

function ObjectArrow({ x, cy, signedHeightPx, color = '#0f766e', dashed = false, label }) {
  const tipY = cy - signedHeightPx;
  const up = signedHeightPx >= 0;
  const headY = up ? tipY + 7 : tipY - 7;
  return (
    <g>
      <line
        x1={x}
        y1={cy}
        x2={x}
        y2={tipY}
        stroke={color}
        strokeWidth="2.4"
        strokeDasharray={dashed ? '4 3' : undefined}
      />
      <polygon
        points={`${x},${tipY} ${x - 4.2},${headY} ${x + 4.2},${headY}`}
        fill={color}
        opacity={dashed ? 0.8 : 1}
      />
      {label && (
        <text
          x={x}
          y={up ? tipY - 6 : tipY + 12}
          textAnchor="middle"
          className="font-mono text-[9.5px] font-bold"
          fill={color}
        >
          {label}
        </text>
      )}
    </g>
  );
}

function ObserverEye({ x, y }) {
  return (
    <g transform={`translate(${x}, ${y})`}>
      <path d="M 10 -8 Q -6 0 10 8" fill="none" stroke="#334155" strokeWidth="1.6" strokeLinecap="round" />
      <ellipse cx="4" cy="0" rx="3" ry="4.5" fill="#0f766e" />
      <circle cx="3.2" cy="0" r="1.4" fill="#0f172a" />
      <text x="8" y="18" textAnchor="middle" className="fill-slate-600 font-mono text-[8.5px] font-bold">
        Eye
      </text>
    </g>
  );
}

function ScreenStand({ x, cy, halfH = 66, label = 'Screen' }) {
  return (
    <g>
      <rect x={x - 3} y={cy - halfH} width="6" height={halfH * 2} rx="2" fill="#e2e8f0" stroke="#475569" strokeWidth="1.4" />
      <rect x={x - 11} y={cy + halfH} width="22" height="5" rx="1.5" fill="#475569" />
      <text x={x} y={cy + halfH + 16} textAnchor="middle" className="fill-slate-700 font-mono text-[8.5px] font-bold">
        {label}
      </text>
    </g>
  );
}

// =====================================================================
// CH09-SIM-19 — Convex and Concave Lens Anatomy
// =====================================================================
const ANATOMY_CALLOUTS = {
  O: 'Optical Centre (O): Central point; light passes through undeviated.',
  F: 'Principal Foci (F₁, F₂): Equidistant from O (OF₁ = OF₂ = f).',
  C: 'Centres of Curvature (C₁, C₂ / 2F): Centres of the two spherical surfaces.',
  shape: 'Shape Profile: Convex is thicker at middle; Concave is thinner at middle.',
};

export function Sim19LensAnatomy({ preset = 'convex' }) {
  const clipId = useId();
  const [selectedPart, setSelectedPart] = useState('O');
  const [showRuler, setShowRuler] = useState(true);
  const [quizChoice, setQuizChoice] = useState(null);

  const cx = 320;
  const cy = 166;
  const fPx = 72;
  const rPx = 144;

  const isCompare = preset === 'compare';
  const isConcave = preset === 'concave';

  return (
    <LabCanvas showBench={false}>
      <HeaderBanner
        title={
          isCompare
            ? 'Fig. 9.12 Profile Comparison: Double Convex (Converging) vs Double Concave (Diverging)'
            : `Fig. 9.12 ${isConcave ? 'Double Concave' : 'Double Convex'} Lens Anatomy: Click Markers or Pills`
        }
      />
      <rect x="20" y="38" width="600" height="270" rx="14" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.4" />

      {isCompare ? (
        <g>
          {/* Left: Double Convex */}
          <g>
            <rect x="34" y="48" width="276" height="202" rx="10" fill="#f8fafc" stroke="#e2e8f0" />
            <text x="172" y="66" textAnchor="middle" className="fill-teal-800 text-[10.5px] font-bold">
              Double Convex Lens (Converging in Air)
            </text>
            <line x1="46" y1="154" x2="298" y2="154" stroke="#94a3b8" strokeWidth="1.3" />
            <ThinLens type="convex" cx={172} cy={154} halfH={62} bulge={14} />
            <circle cx={114} cy={154} r="2.4" fill="#334155" />
            <text x={114} y="168" textAnchor="middle" className="fill-slate-700 font-mono text-[8.5px] font-bold">F₁</text>
            <circle cx={230} cy={154} r="2.4" fill="#d97706" />
            <text x={230} y="168" textAnchor="middle" className="fill-amber-700 font-mono text-[8.5px] font-bold">F₂</text>
            {[-34, -17, 17, 34].map((dy) => (
              <g key={`cmp-cvx-${dy}`}>
                <RaySegment x1={54} y1={154 + dy} x2={172} y2={154 + dy} color="#ea580c" width={1.6} />
                <RaySegment x1={172} y1={154 + dy} x2={288} y2={154 - dy} color="#ea580c" width={1.6} />
              </g>
            ))}
            <rect x="74" y="220" width="196" height="22" rx="6" fill="#ecfdf5" stroke="#99f6e4" />
            <text x="172" y="234" textAnchor="middle" className="fill-teal-900 text-[9px] font-semibold">
              Thicker at Centre • Real Focus F₂
            </text>
          </g>

          {/* Right: Double Concave */}
          <g>
            <rect x="330" y="48" width="276" height="202" rx="10" fill="#f8fafc" stroke="#e2e8f0" />
            <text x="468" y="66" textAnchor="middle" className="fill-sky-800 text-[10.5px] font-bold">
              Double Concave Lens (Diverging in Air)
            </text>
            <line x1="342" y1="154" x2="594" y2="154" stroke="#94a3b8" strokeWidth="1.3" />
            <ThinLens type="concave" cx={468} cy={154} halfH={62} bulge={14} />
            <circle cx={410} cy={154} r="2.4" fill="#d97706" />
            <text x={410} y="168" textAnchor="middle" className="fill-amber-700 font-mono text-[8.5px] font-bold">F₁</text>
            <circle cx={526} cy={154} r="2.4" fill="#334155" />
            <text x={526} y="168" textAnchor="middle" className="fill-slate-700 font-mono text-[8.5px] font-bold">F₂</text>
            {[-30, -15, 15, 30].map((dy) => {
              const endY = 154 + dy * 2;
              return (
                <g key={`cmp-ccv-${dy}`}>
                  <RaySegment x1={350} y1={154 + dy} x2={468} y2={154 + dy} color="#0284c7" width={1.6} />
                  <RaySegment x1={410} y1={154} x2={468} y2={154 + dy} color="#0284c7" dashed arrow={false} width={1.3} />
                  <RaySegment x1={468} y1={154 + dy} x2={526} y2={endY} color="#0284c7" width={1.6} />
                </g>
              );
            })}
            <rect x="370" y="220" width="196" height="22" rx="6" fill="#f0f9ff" stroke="#bae6fd" />
            <text x="468" y="234" textAnchor="middle" className="fill-sky-900 text-[9px] font-semibold">
              Thinner at Centre • Virtual Focus F₁
            </text>
          </g>
        </g>
      ) : (
        <g>
          <defs>
            <clipPath id={clipId}>
              <rect x="24" y="42" width="592" height="262" rx="10" />
            </clipPath>
          </defs>
          {/* Faint spherical curvature circles showing C1 & C2 geometry (clipped to inner card) */}
          <g clipPath={`url(#${clipId})`}>
            {isConcave ? (
              <g opacity={selectedPart === 'C' ? 0.8 : 0.28}>
                <circle cx={cx - rPx} cy={cy} r={rPx - 4} fill="none" stroke="#64748b" strokeWidth="1.2" strokeDasharray="4 4" />
                <circle cx={cx + rPx} cy={cy} r={rPx - 4} fill="none" stroke="#64748b" strokeWidth="1.2" strokeDasharray="4 4" />
              </g>
            ) : (
              <g opacity={selectedPart === 'C' ? 0.8 : 0.28}>
                <circle cx={cx - rPx} cy={cy} r={rPx + 14} fill="none" stroke="#64748b" strokeWidth="1.2" strokeDasharray="4 4" />
                <circle cx={cx + rPx} cy={cy} r={rPx + 14} fill="none" stroke="#64748b" strokeWidth="1.2" strokeDasharray="4 4" />
              </g>
            )}
          </g>

          {/* Principal axis & markers */}
          <PrincipalAxis
            cx={cx}
            cy={cy}
            fPx={fPx}
            xMin={38}
            xMax={602}
            highlightMarker={selectedPart === 'F' ? 'F2' : selectedPart === 'C' ? '2F1' : null}
          />

          {/* C1 / C2 labels near 2F1 / 2F2 */}
          <text
            x={cx - rPx}
            y={cy - 12}
            textAnchor="middle"
            className={`font-mono text-[9px] font-bold ${selectedPart === 'C' ? 'fill-amber-700' : 'fill-slate-500'}`}
          >
            C₁
          </text>
          <text
            x={cx + rPx}
            y={cy - 12}
            textAnchor="middle"
            className={`font-mono text-[9px] font-bold ${selectedPart === 'C' ? 'fill-amber-700' : 'fill-slate-500'}`}
          >
            C₂
          </text>

          <ThinLens type={isConcave ? 'concave' : 'convex'} cx={cx} cy={cy} halfH={74} bulge={14} />

          {/* Thickness / aperture callout */}
          {selectedPart === 'shape' && (
            <g>
              <line x1={cx - 14} y1={cy} x2={cx + 14} y2={cy} stroke="#d97706" strokeWidth="2.4" />
              <rect x={cx - 72} y={cy - 98} width="144" height="18" rx="6" fill="#fef3c7" stroke="#f59e0b" />
              <text x={cx} y={cy - 86} textAnchor="middle" className="fill-amber-900 text-[8.5px] font-bold">
                {isConcave ? 'Thinner at Centre, Thicker Edges' : 'Thicker at Centre, Thin Edges'}
              </text>
            </g>
          )}

          {/* Radius R dashed bracket when C selected */}
          {selectedPart === 'C' && (
            <g>
              <line x1={cx} y1={cy - 32} x2={cx + rPx} y2={cy - 32} stroke="#d97706" strokeWidth="1.5" strokeDasharray="3 2" />
              <text x={cx + rPx / 2} y={cy - 37} textAnchor="middle" className="fill-amber-700 font-mono text-[9px] font-bold">
                R = 2f = 24.0 cm
              </text>
            </g>
          )}

          {/* Clickable SVG hotspots on O, F1, F2, C1, C2 */}
          <circle cx={cx} cy={cy} r="14" fill="transparent" style={{ cursor: 'pointer' }} onClick={() => setSelectedPart('O')} />
          <circle cx={cx - fPx} cy={cy} r="14" fill="transparent" style={{ cursor: 'pointer' }} onClick={() => setSelectedPart('F')} />
          <circle cx={cx + fPx} cy={cy} r="14" fill="transparent" style={{ cursor: 'pointer' }} onClick={() => setSelectedPart('F')} />
          <circle cx={cx - rPx} cy={cy} r="14" fill="transparent" style={{ cursor: 'pointer' }} onClick={() => setSelectedPart('C')} />
          <circle cx={cx + rPx} cy={cy} r="14" fill="transparent" style={{ cursor: 'pointer' }} onClick={() => setSelectedPart('C')} />

          {/* Focal-length measurement ruler */}
          {showRuler && (
            <g transform={`translate(0, ${cy + 88})`}>
              <line x1={cx - rPx - 20} y1="0" x2={cx + rPx + 20} y2="0" stroke="#475569" strokeWidth="1.2" />
              {[-24, -18, -12, -6, 0, 6, 12, 18, 24].map((cm) => {
                const tx = cx + (cm / 12) * fPx;
                return (
                  <g key={cm} transform={`translate(${tx}, 0)`}>
                    <line x1="0" y1="-3" x2="0" y2="3" stroke="#475569" strokeWidth="1" />
                    <text x="0" y="12" textAnchor="middle" className="fill-slate-600 font-mono text-[7.5px]">
                      {cm}
                    </text>
                  </g>
                );
              })}
              <line x1={cx} y1="-11" x2={cx + fPx} y2="-11" stroke="#0f766e" strokeWidth="1.8" />
              <text x={cx + fPx / 2} y="-15" textAnchor="middle" className="fill-teal-800 font-mono text-[8.5px] font-bold">
                f = {isConcave ? '−12.0' : '+12.0'} cm
              </text>
            </g>
          )}

          {/* Feature selector pills inside canvas */}
          {[
            { id: 'O', label: 'O (Centre)', x: 34 },
            { id: 'F', label: 'F₁ & F₂', x: 118 },
            { id: 'C', label: 'C₁ & C₂', x: 196 },
            { id: 'shape', label: 'Thickness', x: 274 },
          ].map((btn) => {
            const active = selectedPart === btn.id;
            return (
              <g
                key={btn.id}
                transform={`translate(${btn.x}, 46)`}
                onClick={() => setSelectedPart(btn.id)}
                style={{ cursor: 'pointer' }}
              >
                <rect
                  x="0"
                  y="0"
                  width="74"
                  height="20"
                  rx="6"
                  fill={active ? '#0f766e' : '#f1f5f9'}
                  stroke={active ? '#0f766e' : '#cbd5e1'}
                />
                <text
                  x="37"
                  y="13"
                  textAnchor="middle"
                  className={`text-[8.5px] font-bold ${active ? 'fill-white' : 'fill-slate-700'}`}
                >
                  {btn.label}
                </text>
              </g>
            );
          })}

          <g
            transform="translate(506, 46)"
            onClick={() => setShowRuler((r) => !r)}
            style={{ cursor: 'pointer' }}
          >
            <rect
              x="0"
              y="0"
              width="102"
              height="20"
              rx="6"
              fill={showRuler ? '#ecfdf5' : '#f1f5f9'}
              stroke={showRuler ? '#0f766e' : '#cbd5e1'}
            />
            <text x="51" y="13" textAnchor="middle" className="fill-teal-800 text-[8.5px] font-bold">
              {showRuler ? 'Ruler: ON (cm)' : 'Ruler: OFF'}
            </text>
          </g>

          {/* Explanation callout */}
          <rect x="34" y="276" width="572" height="22" rx="6" fill="#f8fafc" stroke="#cbd5e1" />
          <text x="320" y="290" textAnchor="middle" className="fill-slate-800 text-[9px] font-semibold">
            {ANATOMY_CALLOUTS[selectedPart]}
          </text>
        </g>
      )}

      {/* Bottom Knowledge Check Strip */}
      <g transform="translate(20, 316)">
        <rect x="0" y="0" width="600" height="32" rx="8" fill="#f8fafc" stroke="#cbd5e1" />
        <text x="14" y="19" className="fill-slate-700 text-[9.5px] font-bold">
          Check: Which glass lens diverges parallel rays in air?
        </text>
        {['Convex', 'Concave'].map((opt, idx) => {
          const picked = quizChoice === opt;
          const correct = opt === 'Concave';
          return (
            <g
              key={opt}
              transform={`translate(${318 + idx * 82}, 6)`}
              onClick={() => setQuizChoice(opt)}
              style={{ cursor: 'pointer' }}
            >
              <rect
                x="0"
                y="0"
                width="74"
                height="20"
                rx="6"
                fill={picked ? (correct ? '#0f766e' : '#dc2626') : '#ffffff'}
                stroke={picked ? (correct ? '#0f766e' : '#dc2626') : '#94a3b8'}
              />
              <text
                x="37"
                y="13.5"
                textAnchor="middle"
                className={`text-[9px] font-bold ${picked ? 'fill-white' : 'fill-slate-700'}`}
              >
                {opt}
              </text>
            </g>
          );
        })}
        {quizChoice && (
          <text
            x="492"
            y="19"
            className={`text-[9px] font-bold ${quizChoice === 'Concave' ? 'fill-teal-700' : 'fill-red-600'}`}
          >
            {quizChoice === 'Concave' ? '✓ Concave diverges!' : '✗ Try Concave'}
          </text>
        )}
      </g>
    </LabCanvas>
  );
}

// =====================================================================
// CH09-SIM-20 — Spherical Lens Focus Lab (Activity 9.11)
// =====================================================================
export function Sim20LensFocusLab({ preset = 'convex', values = {} }) {
  const focalMag = clampVal(values.focalMag ?? 12, 8, 20);
  const screenPos = clampVal(values.screenPos ?? 16, 4, 24);
  const [screenCheck, setScreenCheck] = useState(null);

  const isConcave = preset === 'concave';
  const cx = 292;
  const cy = 166;
  const scale = 10.5; // 1 cm = 10.5 px -> -20 cm at 82, +24 cm at 544
  const fPx = focalMag * scale;
  const screenX = cx + screenPos * scale;

  const rayHeights = [-46, -24, 24, 46];
  const distErr = Math.abs(screenPos - focalMag);
  const isSharp = !isConcave && distErr <= 0.6;
  const spotR = isConcave
    ? 46 * (1 + screenPos / focalMag)
    : Math.max(2.5, 46 * (distErr / focalMag));

  return (
    <LabCanvas showBench={false}>
      <HeaderBanner
        title={
          isConcave
            ? 'Activity 9.11: Concave Lens Virtual Focus F₁ (Virtual Parallel Beam — Never View Real Sun)'
            : 'Activity 9.11: Convex Lens Real Focus F₂ on Sliding Screen (Virtual Parallel Beam Only)'
        }
      />
      <rect x="20" y="38" width="600" height="270" rx="14" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.4" />

      {/* Virtual distant beam emitter */}
      <g transform="translate(30, 102)">
        <rect x="0" y="0" width="22" height="128" rx="5" fill="#1e293b" />
        <text x="11" y="-6" textAnchor="middle" className="fill-slate-600 text-[8px] font-bold">
          Distant
        </text>
        <text x="11" y="140" textAnchor="middle" className="fill-slate-600 text-[8px] font-bold">
          Parallel
        </text>
      </g>

      <PrincipalAxis cx={cx} cy={cy} fPx={fPx} xMin={52} xMax={590} show2F={false} highlightMarker={isConcave ? 'F1' : 'F2'} />
      <ThinLens type={isConcave ? 'concave' : 'convex'} cx={cx} cy={cy} halfH={72} bulge={13} />

      {/* Parallel incident + refracted rays */}
      {rayHeights.map((h) => {
        const yHit = cy + h;
        if (!isConcave) {
          // Convex: passes through F2 (cx + fPx, cy) and hits screenX
          const slope = -h / fPx;
          const yAtScreen = yHit + slope * (screenX - cx);
          const clipped = clipRayToBox(cx, yHit, 1, slope, { xMin: cx, xMax: screenX, yMin: 50, yMax: 274 });
          const finalEnd = screenX <= clipped.x + 0.5 ? { x: screenX, y: yAtScreen } : clipped;
          return (
            <g key={`ray20-${h}`}>
              <RaySegment x1={52} y1={yHit} x2={cx} y2={yHit} color="#ea580c" width={1.8} />
              <RaySegment x1={cx} y1={yHit} x2={finalEnd.x} y2={finalEnd.y} color="#ea580c" width={1.8} />
            </g>
          );
        }
        // Concave: diverges from F1 (cx - fPx, cy)
        const slope = h / fPx;
        const yAtScreen = yHit + slope * (screenX - cx);
        const clipped = clipRayToBox(cx, yHit, 1, slope, { xMin: cx, xMax: screenX, yMin: 50, yMax: 274 });
        const finalEnd = screenX <= clipped.x + 0.5 ? { x: screenX, y: yAtScreen } : clipped;
        return (
          <g key={`ray20-${h}`}>
            <RaySegment x1={52} y1={yHit} x2={cx} y2={yHit} color="#0284c7" width={1.8} />
            <RaySegment x1={cx - fPx} y1={cy} x2={cx} y2={yHit} color="#0284c7" dashed arrow={false} width={1.35} />
            <RaySegment x1={cx} y1={yHit} x2={finalEnd.x} y2={finalEnd.y} color="#0284c7" width={1.8} />
          </g>
        );
      })}

      {/* Sliding screen & spot */}
      <ScreenStand x={screenX} cy={cy} halfH={64} label={`Screen (${screenPos} cm)`} />
      {!isConcave ? (
        <ellipse
          cx={screenX}
          cy={cy}
          rx={isSharp ? 4 : 3.5}
          ry={clampVal(spotR, 3, 58)}
          fill={isSharp ? '#f59e0b' : '#fde047'}
          fillOpacity={isSharp ? 0.96 : 0.45}
          stroke={isSharp ? '#ea580c' : '#f59e0b'}
          strokeWidth={isSharp ? 1.5 : 1}
        />
      ) : (
        <ellipse
          cx={screenX}
          cy={cy}
          rx="3"
          ry={clampVal(spotR, 12, 58)}
          fill="#bae6fd"
          fillOpacity="0.35"
          stroke="#0284c7"
          strokeDasharray="3 2"
        />
      )}

      {/* Bench cm scale */}
      <g transform={`translate(0, 266)`}>
        <line x1={cx} y1="0" x2={cx + 24 * scale} y2="0" stroke="#64748b" strokeWidth="1.2" />
        {[0, 4, 8, 12, 16, 20, 24].map((cm) => (
          <g key={cm} transform={`translate(${cx + cm * scale}, 0)`}>
            <line x1="0" y1="-3" x2="0" y2="3" stroke="#64748b" strokeWidth="1" />
            <text x="0" y="12" textAnchor="middle" className="fill-slate-600 font-mono text-[8px]">
              {cm}
            </text>
          </g>
        ))}
        <text x={cx + 25.5 * scale} y="4" className="fill-slate-500 font-mono text-[8px]">
          cm
        </text>
      </g>

      {/* Status pill */}
      <rect
        x="34"
        y="46"
        width="572"
        height="24"
        rx="7"
        fill={isConcave ? '#f0f9ff' : isSharp ? '#ecfdf5' : '#fefce8'}
        stroke={isConcave ? '#7dd3fc' : isSharp ? '#0f766e' : '#fde047'}
      />
      <text
        x="320"
        y="61.5"
        textAnchor="middle"
        className={`font-mono text-[9.5px] font-bold ${
          isConcave ? 'fill-sky-900' : isSharp ? 'fill-teal-800' : 'fill-amber-900'
        }`}
      >
        {isConcave
          ? `Virtual Focus at F₁ = −${focalMag} cm | Rays Diverge: No Sharp Focus on Screen!`
          : isSharp
            ? `Sharp Real Focus Captured at F₂! Measured Focal Length f = +${focalMag} cm`
            : `Spot Blurred (Screen at +${screenPos} cm, F₂ at +${focalMag} cm) — Slide Screen by ${fmtNum(Math.abs(screenPos - focalMag), 1)} cm`}
      </text>

      {/* Bottom Knowledge Check */}
      <g transform="translate(20, 316)">
        <rect x="0" y="0" width="600" height="32" rx="8" fill="#f8fafc" stroke="#cbd5e1" />
        <text x="14" y="19" className="fill-slate-700 text-[9.5px] font-bold">
          Check: Can a screen capture the focus of a concave lens?
        </text>
        {['Yes', 'No'].map((opt, idx) => {
          const picked = screenCheck === opt;
          const ok = opt === 'No';
          return (
            <g
              key={opt}
              transform={`translate(${338 + idx * 72}, 6)`}
              onClick={() => setScreenCheck(opt)}
              style={{ cursor: 'pointer' }}
            >
              <rect
                x="0"
                y="0"
                width="64"
                height="20"
                rx="6"
                fill={picked ? (ok ? '#0f766e' : '#dc2626') : '#ffffff'}
                stroke={picked ? (ok ? '#0f766e' : '#dc2626') : '#94a3b8'}
              />
              <text
                x="32"
                y="13.5"
                textAnchor="middle"
                className={`text-[9px] font-bold ${picked ? 'fill-white' : 'fill-slate-700'}`}
              >
                {opt}
              </text>
            </g>
          );
        })}
        {screenCheck && (
          <text x="492" y="19" className={`text-[9px] font-bold ${screenCheck === 'No' ? 'fill-teal-700' : 'fill-red-600'}`}>
            {screenCheck === 'No' ? '✓ Virtual focus F₁!' : '✗ Only virtual!'}
          </text>
        )}
      </g>
    </LabCanvas>
  );
}

// =====================================================================
// CH09-SIM-21 — Principal Ray Rules for Lenses (Figs. 9.13–9.15)
// =====================================================================
export function Sim21LensRayRules({ preset = 'convex', values = {} }) {
  const rayOffset = clampVal(values.rayOffset ?? 45, 20, 70);
  const [activeRule, setActiveRule] = useState('all'); // 'all' | '1' | '2' | '3'
  const [quizAns, setQuizAns] = useState(null);

  const isConcave = preset === 'concave';
  const cx = 320;
  const cy = 176;
  const fPx = 96;
  const bounds = { xMin: 46, xMax: 594, yMin: 74, yMax: 292 };

  const show1 = activeRule === 'all' || activeRule === '1';
  const show2 = activeRule === 'all' || activeRule === '2';
  const show3 = activeRule === 'all' || activeRule === '3';

  // Rule 1: Parallel to principal axis at y = cy - rayOffset
  const r1Y = cy - rayOffset;
  const r1EmergEnd = isConcave
    ? clipRayToBox(cx, r1Y, fPx, -rayOffset, bounds)
    : clipRayToBox(cx, r1Y, fPx, rayOffset, bounds);

  // Rule 2: Convex through F1 -> parallel; Concave toward F2 -> parallel
  const r2LensY = isConcave ? cy - rayOffset * 0.72 : cy + rayOffset * 0.72;
  const r2Start = isConcave
    ? clipRayToBox(cx, r2LensY, -fPx, -(r2LensY - cy), bounds) // backwards along line from F2 (cx + fPx, cy)
    : clipRayToBox(cx, r2LensY, -fPx, -(r2LensY - cy), bounds); // Wait: let's compute exact slope carefully!
  // Let's compute Rule 2 exact incident start point:
  // Convex passes through F1(cx - fPx, cy) and hits (cx, cy + h2): dx = fPx, dy = h2. Moving backwards from (cx, cy + h2) has (-fPx, -h2).
  // Concave aims at F2(cx + fPx, cy) and hits (cx, cy - h2): dx = fPx, dy = +h2 (since cy - (cy - h2) = +h2). Moving backwards has (-fPx, -h2).
  const r2H = rayOffset * 0.72;
  const r2StartConvex = clipRayToBox(cx, cy + r2H, -fPx, -r2H, bounds);
  const r2StartConcave = clipRayToBox(cx, cy - r2H, -fPx, -r2H, bounds);
  const r2IncStart = isConcave ? r2StartConcave : r2StartConvex;
  void r2Start;

  // Rule 3: Through optical centre O(cx, cy) undeviated
  const r3H = rayOffset * 0.62;
  const r3Dx = 150;
  const r3Dy = r3H;
  const r3Start = clipRayToBox(cx, cy, -r3Dx, -r3Dy, bounds);
  const r3End = clipRayToBox(cx, cy, r3Dx, r3Dy, bounds);

  return (
    <LabCanvas showBench={false}>
      <HeaderBanner
        title={`Figs. 9.13–9.15 Principal Ray Rules (${isConcave ? 'Concave' : 'Convex'} Lens)`}
      />
      <rect x="20" y="38" width="600" height="270" rx="14" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.4" />

      {/* Rule selector pills */}
      {[
        { id: 'all', label: 'All 3 Rules', x: 34, w: 92 },
        { id: '1', label: '1. Parallel → F', x: 134, w: 112 },
        { id: '2', label: isConcave ? '2. Toward F₂ → ||' : '2. Thru F₁ → ||', x: 254, w: 120 },
        { id: '3', label: '3. Thru O (Straight)', x: 382, w: 132 },
      ].map((btn) => {
        const active = activeRule === btn.id;
        return (
          <g
            key={btn.id}
            transform={`translate(${btn.x}, 46)`}
            onClick={() => setActiveRule(btn.id)}
            style={{ cursor: 'pointer' }}
          >
            <rect
              x="0"
              y="0"
              width={btn.w}
              height="20"
              rx="6"
              fill={active ? '#0f766e' : '#f1f5f9'}
              stroke={active ? '#0f766e' : '#cbd5e1'}
            />
            <text
              x={btn.w / 2}
              y="13"
              textAnchor="middle"
              className={`text-[8.5px] font-bold ${active ? 'fill-white' : 'fill-slate-700'}`}
            >
              {btn.label}
            </text>
          </g>
        );
      })}

      <PrincipalAxis cx={cx} cy={cy} fPx={fPx} xMin={46} xMax={594} />
      <ThinLens type={isConcave ? 'concave' : 'convex'} cx={cx} cy={cy} halfH={82} bulge={14} />

      {/* Rule 1: Parallel -> Focus */}
      {show1 && (
        <g>
          <RaySegment x1={54} y1={r1Y} x2={cx} y2={r1Y} color="#ea580c" width={2} />
          {isConcave && (
            <RaySegment x1={cx - fPx} y1={cy} x2={cx} y2={r1Y} color="#ea580c" dashed arrow={false} width={1.4} />
          )}
          <RaySegment x1={cx} y1={r1Y} x2={r1EmergEnd.x} y2={r1EmergEnd.y} color="#ea580c" width={2} />
          <text x="64" y={r1Y - 6} className="fill-orange-700 font-mono text-[8.5px] font-bold">
            Rule 1: Parallel
          </text>
        </g>
      )}

      {/* Rule 2: Focus -> Parallel */}
      {show2 && (
        <g>
          <RaySegment x1={r2IncStart.x} y1={r2IncStart.y} x2={cx} y2={r2LensY} color="#0284c7" width={2} />
          {isConcave && (
            <RaySegment x1={cx} y1={r2LensY} x2={cx + fPx} y2={cy} color="#0284c7" dashed arrow={false} width={1.4} />
          )}
          <RaySegment x1={cx} y1={r2LensY} x2={586} y2={r2LensY} color="#0284c7" width={2} />
          <text x="524" y={r2LensY - 6} textAnchor="end" className="fill-sky-700 font-mono text-[8.5px] font-bold">
            Rule 2: Emerges ||
          </text>
        </g>
      )}

      {/* Rule 3: Optical Centre O */}
      {show3 && (
        <g>
          <RaySegment x1={r3Start.x} y1={r3Start.y} x2={cx} y2={cy} color="#0f766e" width={2} />
          <RaySegment x1={cx} y1={cy} x2={r3End.x} y2={r3End.y} color="#0f766e" width={2} />
          <text x={r3End.x - 10} y={r3End.y - 6} textAnchor="end" className="fill-teal-800 font-mono text-[8.5px] font-bold">
            Rule 3: Thru O (Undeviated)
          </text>
        </g>
      )}

      {/* Bottom Knowledge Check */}
      <g transform="translate(20, 316)">
        <rect x="0" y="0" width="600" height="32" rx="8" fill="#f8fafc" stroke="#cbd5e1" />
        <text x="14" y="19" className="fill-slate-700 text-[9px] font-bold">
          Check: Which ray passes undeviated in thin-lens model?
        </text>
        {[
          { id: 'P', label: 'Parallel' },
          { id: 'F', label: 'Focal' },
          { id: 'O', label: 'Optical Centre O' },
        ].map((opt, idx) => {
          const picked = quizAns === opt.id;
          const ok = opt.id === 'O';
          return (
            <g
              key={opt.id}
              transform={`translate(${308 + idx * 92}, 6)`}
              onClick={() => setQuizAns(opt.id)}
              style={{ cursor: 'pointer' }}
            >
              <rect
                x="0"
                y="0"
                width={opt.id === 'O' ? 102 : 84}
                height="20"
                rx="6"
                fill={picked ? (ok ? '#0f766e' : '#dc2626') : '#ffffff'}
                stroke={picked ? (ok ? '#0f766e' : '#dc2626') : '#94a3b8'}
              />
              <text
                x={opt.id === 'O' ? 51 : 42}
                y="13.5"
                textAnchor="middle"
                className={`text-[8.5px] font-bold ${picked ? 'fill-white' : 'fill-slate-700'}`}
              >
                {opt.label}
              </text>
            </g>
          );
        })}
      </g>
    </LabCanvas>
  );
}

// =====================================================================
// CH09-SIM-22 — Convex Lens Image Position Lab (Activity 9.12, Table 9.4)
// =====================================================================
const PRESET_UMAG_22 = {
  beyond_2f: 26,
  at_2f: 20,
  between_f_2f: 15,
  at_f: 10,
  inside_f: 6,
};

export function Sim22ConvexLensImages({ preset = 'bench', values = {} }) {
  const [objectKind, setObjectKind] = useState('candle'); // 'candle' | 'text'
  const [quizChoice, setQuizChoice] = useState(null);

  const f = 10; // f = +10 cm (2F = 20 cm)
  const scale = 6.5; // 1 cm = 6.5 px
  const cx = 300;
  const cy = 178;
  const fPx = f * scale;
  const bounds = { xMin: 30, xMax: 598, yMin: 56, yMax: 294 };

  const isInf = preset === 'at_inf';
  const uMag = preset === 'bench' ? clampVal(values.objDist ?? 25, 4, 32) : PRESET_UMAG_22[preset] ?? 25;
  const u = -uMag;
  const sol = isInf
    ? { v: 10, m: 0, isInfinity: false, isReal: true, isErect: false }
    : solveThinLens(u, f);

  const hCm = 4.0;
  const hPx = hCm * scale; // 26 px
  const objX = cx + u * scale;

  const screenPos =
    preset === 'bench'
      ? clampVal(values.screenPos ?? 16.5, 6, 40)
      : sol.isReal && Number.isFinite(sol.v)
        ? clampVal(sol.v, 6, 40)
        : 22;
  const screenX = cx + screenPos * scale;

  const rawImgX = sol.isInfinity ? Infinity : cx + sol.v * scale;
  const rawImgHPx = sol.isInfinity ? Infinity : sol.m * hPx;
  const imgXVisible = !sol.isInfinity && rawImgX >= 36 && rawImgX <= 592;
  const imgTipInBox = !sol.isInfinity && cy - rawImgHPx >= 68 && cy - rawImgHPx <= 284;

  // Regime description matching Table 9.4
  let regimeBadge;
  if (isInf) {
    regimeBadge = 'At Infinity → Real, Inverted, Point-Sized at F₂ (v = +10 cm)';
  } else if (sol.isInfinity) {
    regimeBadge = 'Object at F₁ (u = −10 cm) → Parallel Emergent Rays, Image at ∞';
  } else if (sol.isReal) {
    const sizeTxt = Math.abs(sol.m + 1) < 0.05 ? 'Same Size' : Math.abs(sol.m) < 1 ? 'Diminished' : 'Enlarged';
    regimeBadge = `Real & Inverted (${sizeTxt}) | v = ${fmtSigned(sol.v, 1)} cm, m = ${fmtSigned(sol.m, 2)}`;
  } else {
    regimeBadge = `Magnifying Glass (Inside F₁): Virtual, Erect, Enlarged | v = ${fmtSigned(sol.v, 1)} cm, m = ${fmtSigned(sol.m, 2)}`;
  }

  const screenErr = sol.isReal && Number.isFinite(sol.v) ? Math.abs(screenPos - sol.v) : 99;
  const screenSharp = sol.isReal && screenErr <= 1.0;

  return (
    <LabCanvas showBench={false}>
      <HeaderBanner title="Activity 9.12 / Table 9.4: Convex Lens Image Cases & Magnifying Glass (f = +10 cm)" />
      <rect x="20" y="38" width="600" height="270" rx="14" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.4" />

      {/* Top info bar + Candle/Fine-Print toggle */}
      <rect x="30" y="45" width="444" height="22" rx="6" fill={sol.isReal ? '#ecfdf5' : '#fef3c7'} stroke={sol.isReal ? '#99f6e4' : '#f59e0b'} />
      <text x="252" y="59.5" textAnchor="middle" className={`font-mono text-[8.8px] font-bold ${sol.isReal ? 'fill-teal-900' : 'fill-amber-900'}`}>
        {regimeBadge}
      </text>

      {['candle', 'text'].map((kind, idx) => {
        const active = objectKind === kind;
        return (
          <g
            key={kind}
            transform={`translate(${482 + idx * 66}, 45)`}
            onClick={() => setObjectKind(kind)}
            style={{ cursor: 'pointer' }}
          >
            <rect x="0" y="0" width="62" height="22" rx="6" fill={active ? '#0f766e' : '#f1f5f9'} stroke={active ? '#0f766e' : '#cbd5e1'} />
            <text x="31" y="14" textAnchor="middle" className={`text-[8.5px] font-bold ${active ? 'fill-white' : 'fill-slate-700'}`}>
              {kind === 'candle' ? 'Candle' : 'Fine Print'}
            </text>
          </g>
        );
      })}

      <PrincipalAxis cx={cx} cy={cy} fPx={fPx} xMin={30} xMax={598} />
      <ThinLens type="convex" cx={cx} cy={cy} halfH={82} bulge={14} />

      {isInf ? (
        <g>
          {[-44, -22, 22, 44].map((dy) => {
            const end = clipRayToBox(cx, cy + dy, fPx, -dy, bounds);
            return (
              <g key={`inf-${dy}`}>
                <RaySegment x1={44} y1={cy + dy} x2={cx} y2={cy + dy} color="#ea580c" width={1.8} />
                <RaySegment x1={cx} y1={cy + dy} x2={end.x} y2={end.y} color="#ea580c" width={1.8} />
              </g>
            );
          })}
          <circle cx={cx + fPx} cy={cy} r="4.5" fill="#d97706" stroke="#ffffff" strokeWidth="1" />
          <text x={cx + fPx} y={cy - 12} textAnchor="middle" className="fill-amber-700 font-mono text-[8.5px] font-bold">
            Point Image at F₂
          </text>
          <ScreenStand x={cx + fPx} cy={cy} halfH={58} label="Screen (F₂)" />
        </g>
      ) : (
        <g>
          {/* Object: Candle or Fine-Print Card */}
          {objectKind === 'candle' ? (
            <CandleGlyph x={objX} cy={cy} signedHeightPx={hPx} label="Obj" />
          ) : (
            <g>
              <rect x={objX - 11} y={cy - hPx} width="22" height={hPx} rx="2" fill="#f8fafc" stroke="#0f766e" strokeWidth="1.5" />
              <text x={objX} y={cy - hPx * 0.42} textAnchor="middle" className="fill-slate-800 font-mono text-[6.5px] font-bold">
                abc
              </text>
              <text x={objX} y={cy - hPx - 5} textAnchor="middle" className="fill-teal-800 font-mono text-[8.5px] font-bold">
                Text
              </text>
            </g>
          )}

          {/* Ray 1: Parallel -> F2 */}
          {(() => {
            const objTopY = cy - hPx;
            const slope = hPx / fPx;
            const endR1 = clipRayToBox(cx, objTopY, fPx, hPx, bounds);
            const backR1 = !sol.isReal && !sol.isInfinity ? clipRayToBox(cx, objTopY, -fPx, -hPx, bounds) : null;
            return (
              <g>
                <RaySegment x1={objX} y1={objTopY} x2={cx} y2={objTopY} color="#ea580c" width={1.8} />
                <RaySegment x1={cx} y1={objTopY} x2={endR1.x} y2={endR1.y} color="#ea580c" width={1.8} />
                {backR1 && (
                  <RaySegment
                    x1={cx}
                    y1={objTopY}
                    x2={imgXVisible ? rawImgX : backR1.x}
                    y2={imgXVisible ? cy - rawImgHPx : backR1.y}
                    color="#ea580c"
                    dashed
                    arrow={false}
                    width={1.4}
                  />
                )}
                {void slope}
              </g>
            );
          })()}

          {/* Ray 3: Through Optical Centre O */}
          {(() => {
            const objTopY = cy - hPx;
            const dx = cx - objX;
            const dy = hPx; // from (objX, cy - hPx) to (cx, cy)
            const endR3 = clipRayToBox(cx, cy, dx, dy, bounds);
            const backR3 = !sol.isReal && !sol.isInfinity ? clipRayToBox(cx, cy, -dx, -dy, bounds) : null;
            return (
              <g>
                <RaySegment x1={objX} y1={objTopY} x2={cx} y2={cy} color="#0f766e" width={1.8} />
                <RaySegment x1={cx} y1={cy} x2={endR3.x} y2={endR3.y} color="#0f766e" width={1.8} />
                {backR3 && (
                  <RaySegment
                    x1={cx}
                    y1={cy}
                    x2={imgXVisible ? rawImgX : backR3.x}
                    y2={imgXVisible ? cy - rawImgHPx : backR3.y}
                    color="#0f766e"
                    dashed
                    arrow={false}
                    width={1.4}
                  />
                )}
              </g>
            );
          })()}

          {/* Image rendering */}
          {sol.isInfinity ? (
            <g>
              <rect x="380" y="254" width="214" height="22" rx="6" fill="#fef3c7" stroke="#f59e0b" />
              <text x="487" y="268.5" textAnchor="middle" className="fill-amber-900 font-mono text-[8.5px] font-bold">
                Parallel Rays → Image at ∞
              </text>
            </g>
          ) : sol.isReal ? (
            <g>
              {imgXVisible && imgTipInBox ? (
                objectKind === 'candle' ? (
                  <CandleGlyph x={rawImgX} cy={cy} signedHeightPx={rawImgHPx} label="Img" />
                ) : (
                  <ObjectArrow x={rawImgX} cy={cy} signedHeightPx={rawImgHPx} color="#d97706" label="Img" />
                )
              ) : (
                <text x="588" y="264" textAnchor="end" className="fill-amber-700 font-mono text-[8.5px] font-bold">
                  {imgXVisible
                    ? `Enlarged Real Image (v = +${fmtNum(sol.v, 1)} cm, tip off-scale)`
                    : `Real Image Beyond Canvas (v = +${fmtNum(sol.v, 1)} cm)`}
                </text>
              )}

              {/* Screen in bench mode or real presets */}
              <ScreenStand x={screenX} cy={cy} halfH={64} label={`Screen (${fmtNum(screenPos, 1)} cm)`} />
              {screenSharp ? (
                <circle cx={screenX} cy={cy - clampVal(rawImgHPx * 0.5, -52, 52)} r="4" fill="#f59e0b" />
              ) : (
                <ellipse cx={screenX} cy={cy + 14} rx="2.5" ry={clampVal(screenErr * 4, 5, 36)} fill="#fde047" fillOpacity="0.45" />
              )}
            </g>
          ) : (
            <g>
              {/* Virtual image on LEFT side: dashed erect, NEVER on screen */}
              {imgXVisible && imgTipInBox ? (
                objectKind === 'candle' ? (
                  <CandleGlyph x={rawImgX} cy={cy} signedHeightPx={rawImgHPx} virtual label="Virtual Img" />
                ) : (
                  <g>
                    <rect
                      x={rawImgX - 18}
                      y={cy - rawImgHPx}
                      width="36"
                      height={Math.abs(rawImgHPx)}
                      rx="3"
                      fill="#fef3c7"
                      fillOpacity="0.7"
                      stroke="#d97706"
                      strokeWidth="1.4"
                      strokeDasharray="3 2"
                    />
                    <text
                      x={rawImgX}
                      y={cy - rawImgHPx * 0.4}
                      textAnchor="middle"
                      className="fill-amber-900 font-mono text-[11px] font-bold"
                    >
                      abc
                    </text>
                    <text x={rawImgX} y={cy - rawImgHPx - 5} textAnchor="middle" className="fill-amber-700 font-mono text-[8.5px] font-bold">
                      Magnified
                    </text>
                  </g>
                )
              ) : (
                <text x="40" y="88" className="fill-amber-700 font-mono text-[8.5px] font-bold">
                  Virtual Image Extended (v = {fmtNum(sol.v, 1)} cm, m = {fmtSigned(sol.m, 1)}×)
                </text>
              )}

              {/* Observer eye looking through lens + Magnifier callout */}
              <ObserverEye x={545} y={cy + 18} />
              <rect x="378" y="250" width="228" height="48" rx="7" fill="#fffbeb" stroke="#f59e0b" />
              <text x="492" y="264" textAnchor="middle" className="fill-amber-900 font-mono text-[8px] font-bold">
                No Image on Screen (Virtual!) — Look Thru Lens
              </text>
              <text x="492" y="278" textAnchor="middle" className="fill-slate-700 text-[8px] font-semibold">
                Linear m = +v/u = {fmtSigned(sol.m, 2)}× | Perceived angular zoom depends on eye
              </text>
              <text x="492" y="291" textAnchor="middle" className="fill-teal-800 font-mono text-[8px] font-bold">
                Short-f Convex Lens = Magnifying Glass for Fine Print
              </text>
            </g>
          )}
        </g>
      )}

      {/* Bottom Knowledge Check */}
      <g transform="translate(20, 316)">
        <rect x="0" y="0" width="600" height="32" rx="8" fill="#f8fafc" stroke="#cbd5e1" />
        <text x="14" y="19" className="fill-slate-700 text-[9px] font-bold">
          Check: Same-size real image occurs at?
        </text>
        {['u = −F₁', 'u = −2F₁', 'Inside F₁'].map((opt, idx) => {
          const picked = quizChoice === opt;
          const ok = opt === 'u = −2F₁';
          return (
            <g
              key={opt}
              transform={`translate(${248 + idx * 92}, 6)`}
              onClick={() => setQuizChoice(opt)}
              style={{ cursor: 'pointer' }}
            >
              <rect
                x="0"
                y="0"
                width="84"
                height="20"
                rx="6"
                fill={picked ? (ok ? '#0f766e' : '#dc2626') : '#ffffff'}
                stroke={picked ? (ok ? '#0f766e' : '#dc2626') : '#94a3b8'}
              />
              <text x="42" y="13.5" textAnchor="middle" className={`text-[8.5px] font-bold ${picked ? 'fill-white' : 'fill-slate-700'}`}>
                {opt}
              </text>
            </g>
          );
        })}
        {quizChoice && (
          <text x="530" y="19" className={`text-[8.5px] font-bold ${quizChoice === 'u = −2F₁' ? 'fill-teal-700' : 'fill-red-600'}`}>
            {quizChoice === 'u = −2F₁' ? '✓ At 2F₂!' : '✗ Try 2F₁'}
          </text>
        )}
      </g>
    </LabCanvas>
  );
}

// =====================================================================
// CH09-SIM-23 — Concave Lens Candle Lab (Activity 9.13, Table 9.5)
// =====================================================================
export function Sim23ConcaveLensCandle({ preset = 'bench', values = {} }) {
  const [tryScreen, setTryScreen] = useState(false);
  const [quizAns, setQuizAns] = useState(null);

  const f = -12; // Concave f = -12 cm
  const scale = 8.2; // 30 cm * 8.2 = 246 px
  const cx = 344;
  const cy = 174;
  const fPx = Math.abs(f) * scale;
  const bounds = { xMin: 30, xMax: 598, yMin: 56, yMax: 292 };

  const isInf = preset === 'at_inf';
  const uMag = clampVal(values.objDist ?? 18, 4, 30);
  const u = -uMag;
  const sol = isInf ? { v: -12, m: 0, isReal: false, isErect: true } : solveThinLens(u, f);

  const hCm = 4.2;
  const hPx = hCm * scale;
  const objX = cx + u * scale;
  const imgX = cx + sol.v * scale;
  const imgHPx = sol.m * hPx;

  return (
    <LabCanvas showBench={false}>
      <HeaderBanner title="Activity 9.13 / Table 9.5: Concave Lens Always Forms Virtual, Erect, Diminished Image" />
      <rect x="20" y="38" width="600" height="270" rx="14" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.4" />

      {/* Top status badge + Screen test toggle */}
      <rect x="30" y="45" width="438" height="22" rx="6" fill="#f0f9ff" stroke="#bae6fd" />
      <text x="249" y="59.5" textAnchor="middle" className="fill-sky-900 font-mono text-[8.8px] font-bold">
        {isInf
          ? 'Object at ∞ → Virtual, Erect, Point-Sized Image at F₁ (v = −12.0 cm)'
          : `u = −${uMag} cm → Image Between O & F₁: v = ${fmtSigned(sol.v, 2)} cm, m = +${fmtNum(sol.m, 2)} (Erect, Diminished)`}
      </text>

      <g
        transform="translate(476, 45)"
        onClick={() => setTryScreen((s) => !s)}
        style={{ cursor: 'pointer' }}
      >
        <rect x="0" y="0" width="132" height="22" rx="6" fill={tryScreen ? '#d97706' : '#f1f5f9'} stroke={tryScreen ? '#d97706' : '#cbd5e1'} />
        <text x="66" y="14" textAnchor="middle" className={`text-[8.5px] font-bold ${tryScreen ? 'fill-white' : 'fill-slate-700'}`}>
          {tryScreen ? 'Screen Test: ON' : 'Test Screen on Right'}
        </text>
      </g>

      <PrincipalAxis cx={cx} cy={cy} fPx={fPx} xMin={30} xMax={598} highlightMarker="F1" />
      <ThinLens type="concave" cx={cx} cy={cy} halfH={82} bulge={14} />

      {isInf ? (
        <g>
          {[-44, -22, 22, 44].map((dy) => {
            const end = clipRayToBox(cx, cy + dy, fPx, dy, bounds);
            return (
              <g key={`ccv-inf-${dy}`}>
                <RaySegment x1={48} y1={cy + dy} x2={cx} y2={cy + dy} color="#0284c7" width={1.8} />
                <RaySegment x1={cx - fPx} y1={cy} x2={cx} y2={cy + dy} color="#0284c7" dashed arrow={false} width={1.4} />
                <RaySegment x1={cx} y1={cy + dy} x2={end.x} y2={end.y} color="#0284c7" width={1.8} />
              </g>
            );
          })}
          <circle cx={cx - fPx} cy={cy} r="4.5" fill="#d97706" stroke="#ffffff" strokeWidth="1" />
          <text x={cx - fPx} y={cy - 12} textAnchor="middle" className="fill-amber-700 font-mono text-[8.5px] font-bold">
            Point Image at F₁
          </text>
          <ObserverEye x={546} y={cy} />
        </g>
      ) : (
        <g>
          <CandleGlyph x={objX} cy={cy} signedHeightPx={hPx} label="Candle" />

          {/* Ray 1: Parallel to axis, diverges from F1 */}
          {(() => {
            const objTopY = cy - hPx;
            const end1 = clipRayToBox(cx, objTopY, fPx, -hPx, bounds);
            return (
              <g>
                <RaySegment x1={objX} y1={objTopY} x2={cx} y2={objTopY} color="#0284c7" width={1.8} />
                <RaySegment x1={cx - fPx} y1={cy} x2={cx} y2={objTopY} color="#0284c7" dashed arrow={false} width={1.4} />
                <RaySegment x1={cx} y1={objTopY} x2={end1.x} y2={end1.y} color="#0284c7" width={1.8} />
              </g>
            );
          })()}

          {/* Ray 3: Through optical centre O undeviated */}
          {(() => {
            const objTopY = cy - hPx;
            const dx = cx - objX;
            const dy = hPx;
            const end3 = clipRayToBox(cx, cy, dx, dy, bounds);
            return (
              <g>
                <RaySegment x1={objX} y1={objTopY} x2={cx} y2={cy} color="#0f766e" width={1.8} />
                <RaySegment x1={cx} y1={cy} x2={end3.x} y2={end3.y} color="#0f766e" width={1.8} />
              </g>
            );
          })()}

          {/* Virtual erect diminished candle between O and F1 */}
          <CandleGlyph x={imgX} cy={cy} signedHeightPx={imgHPx} virtual label="Virtual Img" />
          <ObserverEye x={560} y={cy - 6} />
        </g>
      )}

      {tryScreen && (
        <g>
          <ScreenStand x={486} cy={cy} halfH={60} label="Screen" />
          <rect x="424" y="256" width="176" height="22" rx="6" fill="#fef2f2" stroke="#fca5a5" />
          <text x="512" y="270.5" textAnchor="middle" className="fill-red-700 font-mono text-[8.5px] font-bold">
            No Real Image on Screen!
          </text>
        </g>
      )}

      {/* Bottom Knowledge Check */}
      <g transform="translate(20, 316)">
        <rect x="0" y="0" width="600" height="32" rx="8" fill="#f8fafc" stroke="#cbd5e1" />
        <text x="14" y="19" className="fill-slate-700 text-[9px] font-bold">
          Check: Can a concave lens project a real image of a real candle?
        </text>
        {['Yes', 'No'].map((opt, idx) => {
          const picked = quizAns === opt;
          const ok = opt === 'No';
          return (
            <g
              key={opt}
              transform={`translate(${366 + idx * 72}, 6)`}
              onClick={() => setQuizAns(opt)}
              style={{ cursor: 'pointer' }}
            >
              <rect
                x="0"
                y="0"
                width="64"
                height="20"
                rx="6"
                fill={picked ? (ok ? '#0f766e' : '#dc2626') : '#ffffff'}
                stroke={picked ? (ok ? '#0f766e' : '#dc2626') : '#94a3b8'}
              />
              <text x="32" y="13.5" textAnchor="middle" className={`text-[9px] font-bold ${picked ? 'fill-white' : 'fill-slate-700'}`}>
                {opt}
              </text>
            </g>
          );
        })}
        {quizAns && (
          <text x="518" y="19" className={`text-[8.5px] font-bold ${quizAns === 'No' ? 'fill-teal-700' : 'fill-red-600'}`}>
            {quizAns === 'No' ? '✓ Always virtual' : '✗ Virtual only'}
          </text>
        )}
      </g>
    </LabCanvas>
  );
}

// =====================================================================
// CH09-SIM-24 — Lens Ray Diagram Challenge (Figs. 9.16–9.17)
// =====================================================================
const CHALLENGE_24_CONFIG = {
  convex_beyond_2f: {
    lens: 'convex',
    u: -25,
    f: 10,
    scale: 6.8,
    expectedNature: 'Real & Inverted',
    expectedSize: 'Diminished',
    hint: 'Beyond 2F₁: any 2 rays intersect between F₂ and 2F₂ on the right.',
  },
  convex_between_f_2f: {
    lens: 'convex',
    u: -15,
    f: 10,
    scale: 6.5,
    expectedNature: 'Real & Inverted',
    expectedSize: 'Enlarged',
    hint: 'Between F₁ & 2F₁: emergent rays converge beyond 2F₂.',
  },
  convex_inside_f: {
    lens: 'convex',
    u: -6,
    f: 10,
    scale: 8.5,
    expectedNature: 'Virtual & Erect',
    expectedSize: 'Enlarged',
    hint: 'Inside F₁: emergent rays diverge; extend them backward (dashed) to locate virtual image!',
  },
  concave_finite: {
    lens: 'concave',
    u: -18,
    f: -12,
    scale: 8.0,
    expectedNature: 'Virtual & Erect',
    expectedSize: 'Diminished',
    hint: 'Concave lens: extend diverging emergent rays backward (dashed) between O and F₁.',
  },
};

export function Sim24LensRayChallenge({ preset = 'convex_beyond_2f' }) {
  const cfg = CHALLENGE_24_CONFIG[preset] || CHALLENGE_24_CONFIG.convex_beyond_2f;
  const [raysDrawn, setRaysDrawn] = useState({ r1: false, r2: false, r3: false });
  const [predNature, setPredNature] = useState(null);
  const [predSize, setPredSize] = useState(null);
  const [showHint, setShowHint] = useState(false);

  const cx = 320;
  const cy = 180;
  const fPx = Math.abs(cfg.f) * cfg.scale;
  const objX = cx + cfg.u * cfg.scale;
  const hPx = 30;
  const objTopY = cy - hPx;
  const bounds = { xMin: 30, xMax: 598, yMin: 74, yMax: 292 };

  const sol = solveThinLens(cfg.u, cfg.f);
  const imgX = cx + sol.v * cfg.scale;
  const imgHPx = sol.m * hPx;
  const imgTipY = cy - imgHPx;

  const activeCount = [raysDrawn.r1, raysDrawn.r2, raysDrawn.r3].filter(Boolean).length;
  const located = activeCount >= 2;
  const predictionOk = predNature === cfg.expectedNature && predSize === cfg.expectedSize;

  function toggleRay(key) {
    setRaysDrawn((prev) => ({ ...prev, [key]: !prev[key] }));
  }

  // Rule 2 hit height on lens:
  // Convex: line from (objX, objTopY) through F1(cx - fPx, cy) -> hits cx at y = cy + imgHPx!
  // Wait: geometrically, for ANY thin lens, the ray passing through/toward focus emerges parallel at EXACT height y = imgTipY = cy - imgHPx!
  // Let's verify: for convex u=-25, f=10: m = -2/3 -> imgTipY = cy + 20. Line from (cx-25s, cy-30) through F1(cx-10s, cy): slope = 30/(15s) = 2/s -> at cx, y = cy + (2/s)*10s = cy + 20! Exact!
  // For convex inside F1 (u=-6, f=10): ray comes as if from F1(cx-10s, cy) through (cx-6s, cy-30) -> slope = -30/(4s) -> at cx, y = cy - 30 - (30/4s)*6s = cy - 75 = cy - 2.5*30 = imgTipY! Exact!
  // For concave (u=-18, f=-12): ray aims toward F2(cx+12s, cy) from (objX, objTopY) -> at cx, fraction = 12/(18+12) = 0.4 -> y = cy - 0.4*30 = cy - 12 = imgTipY! Exact!
  const r2LensY = clampVal(imgTipY, cy - 78, cy + 78);

  return (
    <LabCanvas showBench={false}>
      <HeaderBanner title="Figs. 9.16–9.17 Construction Challenge: Predict Image, Then Draw Any 2 Principal Rays" />
      <rect x="20" y="38" width="600" height="270" rx="14" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.4" />

      {/* Ray tool buttons */}
      {[
        { key: 'r1', label: '+ Ray 1 (Parallel → F)', x: 30, w: 144 },
        { key: 'r2', label: cfg.lens === 'convex' ? '+ Ray 2 (Thru F₁ → ||)' : '+ Ray 2 (Aim F₂ → ||)', x: 180, w: 146 },
        { key: 'r3', label: '+ Ray 3 (Thru O)', x: 332, w: 112 },
      ].map((btn) => {
        const active = raysDrawn[btn.key];
        return (
          <g
            key={btn.key}
            transform={`translate(${btn.x}, 45)`}
            onClick={() => toggleRay(btn.key)}
            style={{ cursor: 'pointer' }}
          >
            <rect
              x="0"
              y="0"
              width={btn.w}
              height="21"
              rx="6"
              fill={active ? '#0f766e' : '#f1f5f9'}
              stroke={active ? '#0f766e' : '#cbd5e1'}
            />
            <text x={btn.w / 2} y="13.5" textAnchor="middle" className={`text-[8.5px] font-bold ${active ? 'fill-white' : 'fill-slate-700'}`}>
              {btn.label}
            </text>
          </g>
        );
      })}

      {/* Hint & Clear */}
      <g transform="translate(452, 45)" onClick={() => setShowHint((h) => !h)} style={{ cursor: 'pointer' }}>
        <rect x="0" y="0" width="76" height="21" rx="6" fill={showHint ? '#fef3c7' : '#ffffff'} stroke="#f59e0b" />
        <text x="38" y="13.5" textAnchor="middle" className="fill-amber-800 text-[8.5px] font-bold">
          Hint
        </text>
      </g>
      <g
        transform="translate(534, 45)"
        onClick={() => {
          setRaysDrawn({ r1: false, r2: false, r3: false });
          setPredNature(null);
          setPredSize(null);
        }}
        style={{ cursor: 'pointer' }}
      >
        <rect x="0" y="0" width="74" height="21" rx="6" fill="#ffffff" stroke="#94a3b8" />
        <text x="37" y="13.5" textAnchor="middle" className="fill-slate-700 text-[8.5px] font-bold">
          Clear Rays
        </text>
      </g>

      <PrincipalAxis cx={cx} cy={cy} fPx={fPx} xMin={30} xMax={598} />
      <ThinLens type={cfg.lens} cx={cx} cy={cy} halfH={80} bulge={14} />
      <ObjectArrow x={objX} cy={cy} signedHeightPx={hPx} color="#0f766e" label="AB" />

      {/* Constructed Ray 1 */}
      {raysDrawn.r1 && (() => {
        const dy = cfg.lens === 'convex' ? hPx : -hPx;
        const end = clipRayToBox(cx, objTopY, fPx, dy, bounds);
        return (
          <g>
            <RaySegment x1={objX} y1={objTopY} x2={cx} y2={objTopY} color="#ea580c" width={1.9} />
            <RaySegment x1={cx} y1={objTopY} x2={end.x} y2={end.y} color="#ea580c" width={1.9} />
            {!sol.isReal && (
              <RaySegment x1={cx} y1={objTopY} x2={imgX} y2={imgTipY} color="#ea580c" dashed arrow={false} width={1.4} />
            )}
          </g>
        );
      })()}

      {/* Constructed Ray 2 */}
      {raysDrawn.r2 && (() => {
        const end = clipRayToBox(cx, r2LensY, 1, 0, bounds);
        return (
          <g>
            <RaySegment x1={objX} y1={objTopY} x2={cx} y2={r2LensY} color="#0284c7" width={1.9} />
            {cfg.lens === 'concave' && (
              <RaySegment x1={cx} y1={r2LensY} x2={cx + fPx} y2={cy} color="#0284c7" dashed arrow={false} width={1.2} />
            )}
            <RaySegment x1={cx} y1={r2LensY} x2={end.x} y2={end.y} color="#0284c7" width={1.9} />
            {!sol.isReal && (
              <RaySegment x1={cx} y1={r2LensY} x2={imgX} y2={imgTipY} color="#0284c7" dashed arrow={false} width={1.4} />
            )}
          </g>
        );
      })()}

      {/* Constructed Ray 3 */}
      {raysDrawn.r3 && (() => {
        const dx = cx - objX;
        const dy = hPx;
        const end = clipRayToBox(cx, cy, dx, dy, bounds);
        return (
          <g>
            <RaySegment x1={objX} y1={objTopY} x2={cx} y2={cy} color="#0f766e" width={1.9} />
            <RaySegment x1={cx} y1={cy} x2={end.x} y2={end.y} color="#0f766e" width={1.9} />
            {!sol.isReal && (
              <RaySegment x1={cx} y1={cy} x2={imgX} y2={imgTipY} color="#0f766e" dashed arrow={false} width={1.4} />
            )}
          </g>
        );
      })()}

      {/* Located image when >= 2 rays active */}
      {located && (
        <g>
          <circle cx={imgX} cy={imgTipY} r="4.2" fill="#d97706" stroke="#ffffff" strokeWidth="1.2" />
          <ObjectArrow
            x={imgX}
            cy={cy}
            signedHeightPx={imgHPx}
            color="#d97706"
            dashed={!sol.isReal}
            label="A′B′"
          />
        </g>
      )}

      {showHint && (
        <g>
          <rect x="34" y="276" width="572" height="22" rx="6" fill="#fffbeb" stroke="#f59e0b" />
          <text x="320" y="290" textAnchor="middle" className="fill-amber-900 text-[8.8px] font-semibold">
            {cfg.hint}
          </text>
        </g>
      )}

      {/* Bottom Prediction & Verification Dock inside SVG */}
      <g transform="translate(20, 314)">
        <rect x="0" y="0" width="600" height="36" rx="8" fill="#f8fafc" stroke="#cbd5e1" />
        <text x="12" y="15" className="fill-slate-700 text-[8.5px] font-bold">
          Predict:
        </text>
        {['Real & Inverted', 'Virtual & Erect'].map((opt, idx) => {
          const picked = predNature === opt;
          return (
            <g key={opt} transform={`translate(${54 + idx * 100}, 4)`} onClick={() => setPredNature(opt)} style={{ cursor: 'pointer' }}>
              <rect x="0" y="0" width="95" height="14" rx="4" fill={picked ? '#0f766e' : '#ffffff'} stroke="#94a3b8" />
              <text x="47.5" y="10" textAnchor="middle" className={`text-[7.5px] font-bold ${picked ? 'fill-white' : 'fill-slate-700'}`}>
                {opt}
              </text>
            </g>
          );
        })}
        {['Diminished', 'Enlarged'].map((opt, idx) => {
          const picked = predSize === opt;
          return (
            <g key={opt} transform={`translate(${262 + idx * 68}, 4)`} onClick={() => setPredSize(opt)} style={{ cursor: 'pointer' }}>
              <rect x="0" y="0" width="64" height="14" rx="4" fill={picked ? '#0f766e' : '#ffffff'} stroke="#94a3b8" />
              <text x="32" y="10" textAnchor="middle" className={`text-[7.5px] font-bold ${picked ? 'fill-white' : 'fill-slate-700'}`}>
                {opt}
              </text>
            </g>
          );
        })}
        <text x="12" y="30" className="fill-slate-600 font-mono text-[8px] font-semibold">
          {!located
            ? `Rays drawn: ${activeCount}/2 needed to locate A′B′`
            : predNature && predSize
              ? predictionOk
                ? `✓ Verified! ${cfg.expectedNature}, ${cfg.expectedSize} (v = ${fmtSigned(sol.v, 1)} cm)`
                : `✗ Rays show ${cfg.expectedNature}, ${cfg.expectedSize}`
              : `A′B′ located at v = ${fmtSigned(sol.v, 1)} cm — select prediction above to check`}
        </text>
      </g>
    </LabCanvas>
  );
}

// =====================================================================
// CH09-SIM-25 — Half-covered Convex Lens (Exercise 9)
// =====================================================================
export function Sim25HalfCoveredLens({ preset = 'top_half', values = {} }) {
  const [quizAns, setQuizAns] = useState(null);

  const effectiveMaskPct = preset === 'uncovered' ? 0 : clampVal(values.maskPct ?? 50, 0, 75);
  const cx = 310;
  const cy = 172;
  const halfH = 80;
  const f = 12;
  const u = -24; // v = +24 cm, m = -1.0
  const scale = 9.2;
  const fPx = f * scale;
  const objX = cx + u * scale; // 310 - 220.8 = 89.2
  const imgX = cx + 24 * scale; // 530.8
  const hPx = 38;
  const objTopY = cy - hPx;
  const imgTipY = cy + hPx;

  const maskH = (2 * halfH) * (effectiveMaskPct / 100);
  const maskYTop = preset === 'bottom_half' ? cy + halfH - maskH : cy - halfH;
  const maskYBottom = maskYTop + maskH;

  // 5 rays across lens aperture
  const rayFracs = [-0.82, -0.44, 0, 0.44, 0.82];
  const unobstructedFrac = 1 - effectiveMaskPct / 100;
  const imageOpacity = clampVal(0.28 + 0.72 * unobstructedFrac, 0.25, 1);

  return (
    <LabCanvas showBench={false}>
      <HeaderBanner title="Exercise 9: Covering Part of a Convex Lens Leaves Full Complete Image (Dimmer)" />
      <rect x="20" y="38" width="600" height="270" rx="14" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.4" />

      <rect x="30" y="45" width="580" height="22" rx="6" fill={effectiveMaskPct === 0 ? '#ecfdf5' : '#fefce8'} stroke={effectiveMaskPct === 0 ? '#99f6e4' : '#fde047'} />
      <text x="320" y="59.5" textAnchor="middle" className="fill-slate-800 font-mono text-[9px] font-bold">
        {effectiveMaskPct === 0
          ? 'Uncovered Lens: 100% Aperture Transmits Rays → Full Complete Image (Full Brightness)'
          : `${preset === 'bottom_half' ? 'Lower' : 'Upper'} ${effectiveMaskPct}% Masked: Unobstructed Rays Still Form Complete Inverted Image (Dimmer)`}
      </text>

      <PrincipalAxis cx={cx} cy={cy} fPx={fPx} xMin={30} xMax={598} show2F={false} />
      <ThinLens type="convex" cx={cx} cy={cy} halfH={halfH} bulge={14} />

      <CandleGlyph x={objX} cy={cy} signedHeightPx={hPx} label="Candle (2F₁)" />

      {/* 5 rays from candle flame tip */}
      {rayFracs.map((frac) => {
        const yHit = cy + frac * halfH;
        const blocked = effectiveMaskPct > 0 && yHit >= maskYTop - 1 && yHit <= maskYBottom + 1;
        return (
          <g key={`cov-${frac}`}>
            <RaySegment
              x1={objX}
              y1={objTopY}
              x2={blocked ? cx - 10 : cx}
              y2={yHit}
              color={blocked ? '#94a3b8' : '#ea580c'}
              width={blocked ? 1.4 : 1.8}
              opacity={blocked ? 0.65 : 1}
            />
            {blocked ? (
              <text x={cx - 15} y={yHit + 3} textAnchor="end" className="fill-red-600 font-mono text-[9px] font-bold">
                ×
              </text>
            ) : (
              <RaySegment x1={cx} y1={yHit} x2={imgX} y2={imgTipY} color="#ea580c" width={1.8} />
            )}
          </g>
        );
      })}

      {/* Opaque Black Cardboard Mask */}
      {effectiveMaskPct > 0 && (
        <g>
          <rect
            x={cx - 12}
            y={maskYTop}
            width="24"
            height={maskH}
            rx="3"
            fill="#1e293b"
            fillOpacity="0.92"
            stroke="#0f172a"
            strokeWidth="1.2"
          />
          <text x={cx} y={maskYTop + maskH / 2 + 3} textAnchor="middle" className="fill-amber-300 font-mono text-[7.5px] font-bold">
            Mask
          </text>
        </g>
      )}

      {/* Full Complete Inverted Image on Screen (never half-cropped!) */}
      <ScreenStand x={imgX + 10} cy={cy} halfH={64} label="Screen (2F₂)" />
      <CandleGlyph x={imgX} cy={cy} signedHeightPx={-hPx} opacity={imageOpacity} label="Full Img" />

      {/* Bottom Knowledge Check */}
      <g transform="translate(20, 316)">
        <rect x="0" y="0" width="600" height="32" rx="8" fill="#f8fafc" stroke="#cbd5e1" />
        <text x="14" y="19" className="fill-slate-700 text-[9px] font-bold">
          Check: Does covering half the lens make half the image disappear?
        </text>
        {['Yes', 'No'].map((opt, idx) => {
          const picked = quizAns === opt;
          const ok = opt === 'No';
          return (
            <g
              key={opt}
              transform={`translate(${372 + idx * 72}, 6)`}
              onClick={() => setQuizAns(opt)}
              style={{ cursor: 'pointer' }}
            >
              <rect
                x="0"
                y="0"
                width="64"
                height="20"
                rx="6"
                fill={picked ? (ok ? '#0f766e' : '#dc2626') : '#ffffff'}
                stroke={picked ? (ok ? '#0f766e' : '#dc2626') : '#94a3b8'}
              />
              <text x="32" y="13.5" textAnchor="middle" className={`text-[9px] font-bold ${picked ? 'fill-white' : 'fill-slate-700'}`}>
                {opt}
              </text>
            </g>
          );
        })}
        {quizAns && (
          <text x="520" y="19" className={`text-[8.5px] font-bold ${quizAns === 'No' ? 'fill-teal-700' : 'fill-red-600'}`}>
            {quizAns === 'No' ? '✓ Full, dimmer!' : '✗ Full image!'}
          </text>
        )}
      </g>
    </LabCanvas>
  );
}

// =====================================================================
// CH09-SIM-26 — Lens Formula, Sign Convention & Magnification Lab
// =====================================================================
const CHALLENGE_26_PROBLEMS = [
  {
    id: 'q1',
    prompt: 'Ex 9.3: Concave f = −15 cm, v = −10 cm. Find u & m.',
    lens: 'concave',
    u: -30,
    f: -15,
    h: 3,
    targetLabel: 'u (cm)',
    options: [
      { label: 'u = −30 cm, m = +0.33', ok: true },
      { label: 'u = −6 cm, m = −0.33', ok: false },
      { label: 'u = +30 cm, m = −0.33', ok: false },
    ],
  },
  {
    id: 'q2',
    prompt: 'Ex 9.4: Convex f = +10 cm, u = −15 cm, h = +2 cm. Find v & h′.',
    lens: 'convex',
    u: -15,
    f: 10,
    h: 2,
    targetLabel: 'v, h′',
    options: [
      { label: 'v = +30 cm, h′ = −4.0 cm', ok: true },
      { label: 'v = −30 cm, h′ = +4.0 cm', ok: false },
      { label: 'v = +6 cm, h′ = −0.8 cm', ok: false },
    ],
  },
  {
    id: 'q3',
    prompt: 'Ex 10: Convex f = +10 cm, u = −25 cm, h = +5 cm. Find v & h′.',
    lens: 'convex',
    u: -25,
    f: 10,
    h: 5,
    targetLabel: 'v, h′',
    options: [
      { label: 'v = +16.67 cm, h′ = −3.33 cm', ok: true },
      { label: 'v = +16.67 cm, h′ = +3.33 cm', ok: false },
      { label: 'v = −16.67 cm, h′ = −3.33 cm', ok: false },
    ],
  },
  {
    id: 'q4',
    prompt: 'Magnifier: Convex f = +12 cm, u = −8 cm, h = +2 cm. Find v & m.',
    lens: 'convex',
    u: -8,
    f: 12,
    h: 2,
    targetLabel: 'v, m',
    options: [
      { label: 'v = −24 cm, m = +3.0', ok: true },
      { label: 'v = +24 cm, m = −3.0', ok: false },
      { label: 'v = −4.8 cm, m = +0.6', ok: false },
    ],
  },
];

export function Sim26LensFormulaLab({ preset = 'explore', values = {} }) {
  const [exploreLens, setExploreLens] = useState('convex');
  const [challengeIdx, setChallengeIdx] = useState(0);
  const [pickedOpt, setPickedOpt] = useState(null);
  const [revealChallengeRays, setRevealChallengeRays] = useState(false);

  const isChallenge = preset === 'challenge';
  const chProb = CHALLENGE_26_PROBLEMS[challengeIdx];

  let lensType = exploreLens;
  let u = -clampVal(values.uMag ?? 15, 5, 35);
  let f = exploreLens === 'convex' ? clampVal(values.fMag ?? 10, 8, 20) : -clampVal(values.fMag ?? 10, 8, 20);
  let h = clampVal(values.objH ?? 2, 1, 5);

  if (preset === 'ex93') {
    lensType = 'concave';
    u = -30;
    f = -15;
    h = 3;
  } else if (preset === 'ex94') {
    lensType = 'convex';
    u = -15;
    f = 10;
    h = 2;
  } else if (isChallenge) {
    lensType = chProb.lens;
    u = chProb.u;
    f = chProb.f;
    h = chProb.h;
  }

  const sol = solveThinLens(u, f);
  const hPrime = sol.isInfinity ? Infinity : sol.m * h;

  const cx = 310;
  const cy = 148;
  const scale = 6.4; // 35 * 6.4 = 224 px
  const fPx = Math.abs(f) * scale;
  const objX = cx + u * scale;
  const hPx = clampVal(h * 11, 14, 52);
  const imgX = sol.isInfinity ? Infinity : cx + sol.v * scale;
  const imgHPx = sol.isInfinity ? Infinity : sol.m * hPx;
  const imgVisible = !sol.isInfinity && imgX >= 36 && imgX <= 590;
  const bounds = { xMin: 30, xMax: 598, yMin: 56, yMax: 234 };

  const showRays = !isChallenge || revealChallengeRays;

  return (
    <LabCanvas showBench={false}>
      <HeaderBanner
        title={
          preset === 'ex93'
            ? 'NCERT Example 9.3: Concave Lens (f = −15 cm, v = −10 cm → u = −30 cm, m = +1/3)'
            : preset === 'ex94'
              ? 'NCERT Example 9.4: Convex Lens (f = +10 cm, u = −15 cm, h = +2 cm → v = +30 cm, h′ = −4 cm)'
              : isChallenge
                ? 'Challenge Mode: Solve 1/f = 1/v − 1/u & m = +v/u, Then Reveal Ray Verification'
                : 'New Cartesian Lens Formula Lab: 1/f = 1/v − 1/u  |  m = +v/u = h′/h'
        }
      />
      <rect x="20" y="38" width="600" height="310" rx="14" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.4" />

      {/* Top preset controls inside SVG */}
      {preset === 'explore' && (
        <g>
          {['convex', 'concave'].map((lt, idx) => {
            const active = exploreLens === lt;
            return (
              <g key={lt} transform={`translate(${32 + idx * 112}, 44)`} onClick={() => setExploreLens(lt)} style={{ cursor: 'pointer' }}>
                <rect x="0" y="0" width="106" height="20" rx="6" fill={active ? '#0f766e' : '#f1f5f9'} stroke={active ? '#0f766e' : '#cbd5e1'} />
                <text x="53" y="13.5" textAnchor="middle" className={`text-[8.5px] font-bold ${active ? 'fill-white' : 'fill-slate-700'}`}>
                  {lt === 'convex' ? 'Convex (f > 0)' : 'Concave (f < 0)'}
                </text>
              </g>
            );
          })}
          <text x="598" y="57" textAnchor="end" className="fill-slate-500 font-mono text-[8.5px] font-semibold">
            Incident Light → (+x Right, −x Left)
          </text>
        </g>
      )}

      {isChallenge && (
        <g>
          {CHALLENGE_26_PROBLEMS.map((p, idx) => {
            const active = challengeIdx === idx;
            return (
              <g
                key={p.id}
                transform={`translate(${32 + idx * 54}, 44)`}
                onClick={() => {
                  setChallengeIdx(idx);
                  setPickedOpt(null);
                  setRevealChallengeRays(false);
                }}
                style={{ cursor: 'pointer' }}
              >
                <rect x="0" y="0" width="48" height="20" rx="6" fill={active ? '#0f766e' : '#f1f5f9'} stroke={active ? '#0f766e' : '#cbd5e1'} />
                <text x="24" y="13.5" textAnchor="middle" className={`font-mono text-[8.5px] font-bold ${active ? 'fill-white' : 'fill-slate-700'}`}>
                  Q{idx + 1}
                </text>
              </g>
            );
          })}
          <g
            transform="translate(454, 44)"
            onClick={() => setRevealChallengeRays((r) => !r)}
            style={{ cursor: 'pointer' }}
          >
            <rect x="0" y="0" width="152" height="20" rx="6" fill={revealChallengeRays ? '#d97706' : '#ffffff'} stroke="#d97706" />
            <text x="76" y="13.5" textAnchor="middle" className={`text-[8.5px] font-bold ${revealChallengeRays ? 'fill-white' : 'fill-amber-800'}`}>
              {revealChallengeRays ? 'Hide Ray Diagram' : 'Reveal Ray Diagram'}
            </text>
          </g>
        </g>
      )}

      {/* Optical bench axis + Cartesian ruler */}
      <PrincipalAxis cx={cx} cy={cy} fPx={fPx} xMin={30} xMax={598} />
      <ThinLens type={lensType} cx={cx} cy={cy} halfH={68} bulge={13} />
      <ObjectArrow x={objX} cy={cy} signedHeightPx={hPx} color="#0f766e" label={`u=${u}`} />

      {showRays && (
        <g>
          {/* Ray 1 */}
          {(() => {
            const objTopY = cy - hPx;
            const dy = lensType === 'convex' ? hPx : -hPx;
            const end1 = clipRayToBox(cx, objTopY, fPx, dy, bounds);
            const back1 = !sol.isReal && !sol.isInfinity ? clipRayToBox(cx, objTopY, -fPx, -dy, bounds) : null;
            return (
              <g>
                <RaySegment x1={objX} y1={objTopY} x2={cx} y2={objTopY} color="#ea580c" width={1.7} />
                <RaySegment x1={cx} y1={objTopY} x2={end1.x} y2={end1.y} color="#ea580c" width={1.7} />
                {back1 && (
                  <RaySegment
                    x1={cx}
                    y1={objTopY}
                    x2={imgVisible ? imgX : back1.x}
                    y2={imgVisible ? cy - imgHPx : back1.y}
                    color="#ea580c"
                    dashed
                    arrow={false}
                    width={1.3}
                  />
                )}
              </g>
            );
          })()}

          {/* Ray 3 through O */}
          {(() => {
            const objTopY = cy - hPx;
            const dx = cx - objX;
            const dy = hPx;
            const end3 = clipRayToBox(cx, cy, dx, dy, bounds);
            const back3 = !sol.isReal && !sol.isInfinity ? clipRayToBox(cx, cy, -dx, -dy, bounds) : null;
            return (
              <g>
                <RaySegment x1={objX} y1={objTopY} x2={cx} y2={cy} color="#0f766e" width={1.7} />
                <RaySegment x1={cx} y1={cy} x2={end3.x} y2={end3.y} color="#0f766e" width={1.7} />
                {back3 && (
                  <RaySegment
                    x1={cx}
                    y1={cy}
                    x2={imgVisible ? imgX : back3.x}
                    y2={imgVisible ? cy - imgHPx : back3.y}
                    color="#0f766e"
                    dashed
                    arrow={false}
                    width={1.3}
                  />
                )}
              </g>
            );
          })()}

          {!sol.isInfinity && imgVisible && cy - imgHPx >= 56 && cy - imgHPx <= 228 && (
            <ObjectArrow
              x={imgX}
              cy={cy}
              signedHeightPx={imgHPx}
              color="#d97706"
              dashed={!sol.isReal}
              label={`v=${fmtSigned(sol.v, 1)}`}
            />
          )}
        </g>
      )}

      {/* Coordinate Ruler */}
      <g transform="translate(0, 232)">
        <line x1="42" y1="0" x2="596" y2="0" stroke="#64748b" strokeWidth="1.2" />
        {[-40, -30, -20, -10, 0, 10, 20, 30, 40].map((cm) => (
          <g key={cm} transform={`translate(${cx + cm * scale}, 0)`}>
            <line x1="0" y1="-3" x2="0" y2="3" stroke="#64748b" strokeWidth="1" />
            <text x="0" y="12" textAnchor="middle" className="fill-slate-600 font-mono text-[7.5px]">
              {cm > 0 ? `+${cm}` : cm}
            </text>
          </g>
        ))}
      </g>

      {/* Bottom Formula & Substitution / Challenge Panel */}
      {isChallenge ? (
        <g transform="translate(30, 254)">
          <rect x="0" y="0" width="580" height="84" rx="8" fill="#f8fafc" stroke="#cbd5e1" />
          <text x="14" y="18" className="fill-slate-900 text-[9.5px] font-bold">
            {chProb.prompt}
          </text>
          {chProb.options.map((opt, idx) => {
            const picked = pickedOpt === idx;
            return (
              <g
                key={opt.label}
                transform={`translate(${14 + idx * 188}, 28)`}
                onClick={() => setPickedOpt(idx)}
                style={{ cursor: 'pointer' }}
              >
                <rect
                  x="0"
                  y="0"
                  width="180"
                  height="24"
                  rx="6"
                  fill={picked ? (opt.ok ? '#0f766e' : '#dc2626') : '#ffffff'}
                  stroke={picked ? (opt.ok ? '#0f766e' : '#dc2626') : '#94a3b8'}
                />
                <text x="90" y="15.5" textAnchor="middle" className={`font-mono text-[8px] font-bold ${picked ? 'fill-white' : 'fill-slate-700'}`}>
                  {opt.label}
                </text>
              </g>
            );
          })}
          <text x="14" y="72" className={`font-mono text-[8.5px] font-bold ${pickedOpt !== null && chProb.options[pickedOpt].ok ? 'fill-teal-700' : 'fill-slate-600'}`}>
            {pickedOpt === null
              ? 'Select the exact signed solution, then verify with Reveal Ray Diagram.'
              : chProb.options[pickedOpt].ok
                ? `✓ Exact! 1/f = 1/v − 1/u and m = +v/u (${sol.isReal ? 'Real, Inverted' : 'Virtual, Erect'})`
                : '✗ Check Cartesian signs (u < 0, convex f > 0, concave f < 0, lens m = +v/u).'}
          </text>
        </g>
      ) : (
        <g transform="translate(30, 254)">
          <rect x="0" y="0" width="580" height="84" rx="8" fill="#f8fafc" stroke="#cbd5e1" />
          <text x="14" y="18" className="fill-teal-800 font-mono text-[9.5px] font-bold">
            {`Signed Inputs: u = ${u} cm | f = ${fmtSigned(f, 0)} cm | h = +${fmtNum(h, 1)} cm`}
          </text>
          <text x="14" y="38" className="fill-slate-800 font-mono text-[9px] font-semibold">
            {sol.isInfinity
              ? `1/v = 1/(${fmtSigned(f, 0)}) + 1/(${u}) = 0  ⇒  v = ∞ (Emergent Rays Parallel!)`
              : `1/v = 1/f + 1/u = 1/(${fmtSigned(f, 0)}) + 1/(${u})  ⇒  v = fu/(u+f) = ${fmtSigned(sol.v, 2)} cm`}
          </text>
          <text x="14" y="56" className="fill-slate-800 font-mono text-[9px] font-semibold">
            {sol.isInfinity
              ? 'm = +v/u → ∞  (No finite image; u = −f singularity)'
              : `Lens Magnification: m = +v/u = (${fmtSigned(sol.v, 2)}) / (${u}) = ${fmtSigned(sol.m, 2)}  ⇒  h′ = m·h = ${fmtSigned(hPrime, 2)} cm`}
          </text>
          <text x="14" y="74" className="fill-amber-800 font-mono text-[8.5px] font-bold">
            {sol.isInfinity
              ? 'Nature: Image at Infinity (Parallel Rays)'
              : `Nature: ${sol.isReal ? 'Real (+v)' : 'Virtual (−v)'} & ${sol.isErect ? 'Erect (+m)' : 'Inverted (−m)'} | Note: Lens uses m = +v/u`}
          </text>
        </g>
      )}
    </LabCanvas>
  );
}

// =====================================================================
// CH09-SIM-27 — Lens Power and Dioptre (9.3.8, Exercises 16–17)
// =====================================================================
export function Sim27LensPowerDioptre({ preset = 'convex', values = {} }) {
  const [quizAns, setQuizAns] = useState(null);

  const isCase15 = preset === 'case_15d';
  const isCaseM2 = preset === 'case_m2d';
  const isConcave = preset === 'concave' || isCaseM2;

  let focalCmSigned = clampVal(values.focalCm ?? 50, 10, 100);
  if (isConcave && !isCaseM2) focalCmSigned = -focalCmSigned;
  if (isCase15) focalCmSigned = 100 / 1.5; // +66.67 cm -> +1.5 D
  if (isCaseM2) focalCmSigned = -50; // -50 cm -> -2.0 D

  const focalM = focalCmSigned / 100;
  const powerD = 1 / focalM;
  const absPower = Math.abs(powerD);

  const cx = 290;
  const cy = 158;
  // Map |f| from 10..100 cm cleanly onto SVG focal distance 46..190 px
  const fPx = clampVal(36 + Math.abs(focalCmSigned) * 1.54, 46, 194);
  const bulge = clampVal(8 + absPower * 1.8, 9, 24);
  const bounds = { xMin: 40, xMax: 598, yMin: 56, yMax: 242 };

  return (
    <LabCanvas showBench={false}>
      <HeaderBanner title="9.3.8 Power of a Lens: P = 1 / f (in metres)  |  1 Dioptre (D) = 1 m⁻¹" />
      <rect x="20" y="38" width="600" height="270" rx="14" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.4" />

      <PrincipalAxis cx={cx} cy={cy} fPx={fPx} xMin={40} xMax={598} show2F={false} highlightMarker={isConcave ? 'F1' : 'F2'} />
      <ThinLens type={isConcave ? 'concave' : 'convex'} cx={cx} cy={cy} halfH={72} bulge={bulge} />

      {/* Parallel incident rays converging or diverging according to |P| */}
      {[-44, -22, 22, 44].map((dy) => {
        const yHit = cy + dy;
        const slope = isConcave ? dy / fPx : -dy / fPx;
        const end = clipRayToBox(cx, yHit, 1, slope, bounds);
        return (
          <g key={`p-ray-${dy}`}>
            <RaySegment x1={52} y1={yHit} x2={cx} y2={yHit} color={isConcave ? '#0284c7' : '#ea580c'} width={1.8} />
            {isConcave && (
              <RaySegment x1={cx - fPx} y1={cy} x2={cx} y2={yHit} color="#0284c7" dashed arrow={false} width={1.3} />
            )}
            <RaySegment x1={cx} y1={yHit} x2={end.x} y2={end.y} color={isConcave ? '#0284c7' : '#ea580c'} width={1.8} />
          </g>
        );
      })}

      {/* Focal distance bracket */}
      <line
        x1={cx}
        y1={cy + 82}
        x2={isConcave ? cx - fPx : cx + fPx}
        y2={cy + 82}
        stroke="#0f766e"
        strokeWidth="1.8"
      />
      <text
        x={isConcave ? cx - fPx / 2 : cx + fPx / 2}
        y={cy + 96}
        textAnchor="middle"
        className="fill-teal-800 font-mono text-[8.8px] font-bold"
      >
        {`f = ${fmtSigned(focalM, 3)} m`}
      </text>

      {/* Conversion pipeline boxes */}
      <g transform="translate(34, 260)">
        <rect x="0" y="0" width="176" height="38" rx="7" fill="#f8fafc" stroke="#cbd5e1" />
        <text x="88" y="14" textAnchor="middle" className="fill-slate-500 text-[8px] font-bold">
          1. Focal Length (cm)
        </text>
        <text x="88" y="29" textAnchor="middle" className="fill-slate-900 font-mono text-[10.5px] font-bold">
          f = {fmtSigned(focalCmSigned, 1)} cm
        </text>

        <text x="190" y="24" textAnchor="middle" className="fill-teal-700 font-mono text-[12px] font-bold">
          →
        </text>

        <rect x="204" y="0" width="176" height="38" rx="7" fill="#f8fafc" stroke="#cbd5e1" />
        <text x="292" y="14" textAnchor="middle" className="fill-slate-500 text-[8px] font-bold">
          2. Convert to Metres (÷ 100)
        </text>
        <text x="292" y="29" textAnchor="middle" className="fill-slate-900 font-mono text-[10.5px] font-bold">
          f = {fmtSigned(focalM, 3)} m
        </text>

        <text x="394" y="24" textAnchor="middle" className="fill-teal-700 font-mono text-[12px] font-bold">
          →
        </text>

        <rect x="408" y="0" width="164" height="38" rx="7" fill={isConcave ? '#f0f9ff' : '#ecfdf5'} stroke={isConcave ? '#0284c7' : '#0f766e'} />
        <text x="490" y="14" textAnchor="middle" className="fill-slate-600 text-[8px] font-bold">
          3. Power P = 1 / f(m)
        </text>
        <text x="490" y="29" textAnchor="middle" className={`font-mono text-[11px] font-bold ${isConcave ? 'fill-sky-800' : 'fill-teal-800'}`}>
          P = {fmtSigned(powerD, 2)} D
        </text>
      </g>

      {/* Bottom Knowledge Check */}
      <g transform="translate(20, 316)">
        <rect x="0" y="0" width="600" height="32" rx="8" fill="#f8fafc" stroke="#cbd5e1" />
        <text x="14" y="19" className="fill-slate-700 text-[9px] font-bold">
          {isCase15
            ? 'Check: For P = +1.5 D, f ≈ ?'
            : 'Check: For P = −2.0 D, f = ?'}
        </text>
        {(isCase15
          ? [
              { id: 'a', label: '+0.667 m', ok: true },
              { id: 'b', label: '−0.667 m', ok: false },
              { id: 'c', label: '+1.5 m', ok: false },
            ]
          : [
              { id: 'a', label: '−0.50 m', ok: true },
              { id: 'b', label: '+0.50 m', ok: false },
              { id: 'c', label: '−2.0 m', ok: false },
            ]
        ).map((opt, idx) => {
          const picked = quizAns === opt.id;
          return (
            <g
              key={opt.id}
              transform={`translate(${240 + idx * 90}, 6)`}
              onClick={() => setQuizAns(opt.id)}
              style={{ cursor: 'pointer' }}
            >
              <rect
                x="0"
                y="0"
                width="82"
                height="20"
                rx="6"
                fill={picked ? (opt.ok ? '#0f766e' : '#dc2626') : '#ffffff'}
                stroke={picked ? (opt.ok ? '#0f766e' : '#dc2626') : '#94a3b8'}
              />
              <text x="41" y="13.5" textAnchor="middle" className={`font-mono text-[8.5px] font-bold ${picked ? 'fill-white' : 'fill-slate-700'}`}>
                {opt.label}
              </text>
            </g>
          );
        })}
        {quizAns && (
          <text x="518" y="19" className={`text-[8.5px] font-bold ${quizAns === 'a' ? 'fill-teal-700' : 'fill-red-600'}`}>
            {quizAns === 'a' ? '✓ f = 1/P' : '✗ Use 1/P'}
          </text>
        )}
      </g>
    </LabCanvas>
  );
}
