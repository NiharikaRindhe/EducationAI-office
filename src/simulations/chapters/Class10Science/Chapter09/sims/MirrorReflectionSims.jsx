import { useId, useState } from 'react';
import { LabCanvas } from '../../Chapter01/sims/LabPrimitives';

const DEG = Math.PI / 180;

function Banner({ title }) {
  return (
    <g transform="translate(320, 20)">
      <rect x="-292" y="-13" width="584" height="26" rx="13" fill="#f1f5f9" stroke="#cbd5e1" strokeWidth="1.2" />
      <text x="0" y="4" textAnchor="middle" className="fill-slate-800 text-[10.5px] font-bold">
        {title}
      </text>
    </g>
  );
}

function clipRayEnd(x0, y0, x1, y1, minX = 34, maxX = 606, minY = 48, maxY = 280) {
  const dx = x1 - x0;
  const dy = y1 - y0;
  let t = 1;
  if (dx < -1e-6) t = Math.min(t, (minX - x0) / dx);
  if (dx > 1e-6) t = Math.min(t, (maxX - x0) / dx);
  if (dy < -1e-6) t = Math.min(t, (minY - y0) / dy);
  if (dy > 1e-6) t = Math.min(t, (maxY - y0) / dy);
  t = Math.max(0, t);
  return [x0 + dx * t, y0 + dy * t];
}

function ArrowRay({ x1, y1, x2, y2, color = '#0f766e', dashed = false, width = 2, arrow = true }) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy);
  if (len < 1 || !Number.isFinite(len)) return null;
  const mx = (x1 + x2) / 2;
  const my = (y1 + y2) / 2;
  const ux = dx / len;
  const uy = dy / len;
  const px = -uy;
  const py = ux;
  const s = 5.5;
  const travel = `${Math.max(0.65, len / 160).toFixed(2)}s`;
  return (
    <g>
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
          strokeWidth={Math.max(1.3, width - 0.3)}
          className="ch01-ray-travel"
          style={{ '--ch01-dur': travel }}
        />
      )}
      {arrow && !dashed && len > 18 && (
        <polygon
          points={`${mx + ux * s},${my + uy * s} ${mx - ux * s * 0.7 + px * s * 0.65},${my - uy * s * 0.7 + py * s * 0.65} ${mx - ux * s * 0.7 - px * s * 0.65},${my - uy * s * 0.7 - py * s * 0.65}`}
          fill={color}
        />
      )}
    </g>
  );
}

function UprightArrow({ x, yBase, heightPx, color = '#0f766e', label, dashed = false, tag }) {
  if (!Number.isFinite(heightPx) || Math.abs(heightPx) < 1.5) return null;
  const yTip = yBase - heightPx;
  const dir = heightPx >= 0 ? -1 : 1; // -1 points up, +1 points down
  const head = Math.min(8, Math.abs(heightPx) * 0.35);
  return (
    <g>
      <line
        x1={x}
        y1={yBase}
        x2={x}
        y2={yTip}
        stroke={color}
        strokeWidth="2.6"
        strokeDasharray={dashed ? '4 3' : undefined}
        strokeLinecap="round"
      />
      <polygon
        points={`${x},${yTip} ${x - 4.5},${yTip - dir * head} ${x + 4.5},${yTip - dir * head}`}
        fill={color}
      />
      {label && (
        <text
          x={x}
          y={heightPx >= 0 ? yTip - 7 : yTip + 13}
          textAnchor="middle"
          className="text-[9.5px] font-bold"
          fill={color}
        >
          {label}
        </text>
      )}
      {tag && (
        <text
          x={x}
          y={heightPx >= 0 ? yBase + 13 : yBase - 6}
          textAnchor="middle"
          className="text-[8.5px] font-mono font-semibold"
          fill={color}
        >
          {tag}
        </text>
      )}
    </g>
  );
}

// Paraxial spherical mirror facing left (incident light left -> right).
// Pole P is at (mx, axisY). At y, x(y) = mx + dir * sag * ((y - axisY)/halfH)^2
// where dir = -1 for concave (edges curve left toward light), +1 for convex (edges curve right).
function mirrorXAtY(mx, axisY, halfH, sag, type, y) {
  const t = Math.max(-1, Math.min(1, (y - axisY) / halfH));
  const dir = type === 'concave' ? -1 : 1;
  return mx + dir * sag * t * t;
}

function SphericalMirror({ mx, axisY = 180, halfH = 74, sag = 7, type = 'concave' }) {
  const yTop = axisY - halfH;
  const yBot = axisY + halfH;
  const dir = type === 'concave' ? -1 : 1;
  const xEdge = mx + dir * sag;
  const xCtrl = mx - dir * sag;
  const d = `M ${xEdge} ${yTop} Q ${xCtrl} ${axisY} ${xEdge} ${yBot}`;

  const hatches = [];
  for (let i = -6; i <= 6; i += 1) {
    const yy = axisY + (i / 6.5) * halfH;
    const xx = mirrorXAtY(mx, axisY, halfH, sag, type, yy);
    hatches.push(
      <line
        key={i}
        x1={xx + 1.5}
        y1={yy}
        x2={xx + 8}
        y2={yy - 5}
        stroke="#64748b"
        strokeWidth="1.2"
      />
    );
  }

  return (
    <g>
      <path d={d} fill="none" stroke="#94a3b8" strokeWidth="5.5" strokeLinecap="round" />
      <path d={d} fill="none" stroke="#0f766e" strokeWidth="2.5" strokeLinecap="round" />
      {hatches}
    </g>
  );
}

function AxisAndMarkers({ axisY = 180, mx, fx, cx, fBehind = false, showF = true, showC = true }) {
  return (
    <g>
      <line x1="28" y1={axisY} x2="612" y2={axisY} stroke="#94a3b8" strokeWidth="1.2" strokeDasharray="5 4" />
      <circle cx={mx} cy={axisY} r="3.2" fill="#0f172a" />
      <text x={mx + 4} y={axisY + 14} className="fill-slate-800 text-[10px] font-bold">
        P
      </text>
      {showF && Number.isFinite(fx) && fx > 24 && fx < 616 && (
        <g>
          <circle cx={fx} cy={axisY} r="3.2" fill={fBehind ? '#6366f1' : '#0f766e'} />
          <text x={fx} y={axisY + 14} textAnchor="middle" className="text-[10px] font-bold" fill={fBehind ? '#4f46e5' : '#0f766e'}>
            F
          </text>
        </g>
      )}
      {showC && Number.isFinite(cx) && cx > 24 && cx < 616 && (
        <g>
          <circle cx={cx} cy={axisY} r="3.2" fill="#334155" />
          <text x={cx} y={axisY + 14} textAnchor="middle" className="fill-slate-700 text-[10px] font-bold">
            C
          </text>
        </g>
      )}
    </g>
  );
}

function LightDirectionBadge() {
  return (
    <g transform="translate(46, 52)">
      <rect x="0" y="0" width="146" height="22" rx="6" fill="#f8fafc" stroke="#cbd5e1" />
      <line x1="10" y1="11" x2="36" y2="11" stroke="#0f766e" strokeWidth="2" />
      <polygon points="40,11 32,7.5 32,14.5" fill="#0f766e" />
      <text x="46" y="14.5" className="fill-slate-700 text-[8.5px] font-semibold">
        Incident Light (L → R)
      </text>
    </g>
  );
}

function EyeIcon({ x, y, lookLeft = false }) {
  return (
    <g transform={`translate(${x}, ${y}) scale(${lookLeft ? -1 : 1}, 1)`}>
      <path d="M -14 0 Q 0 -10 14 0 Q 0 10 -14 0 Z" fill="#ffffff" stroke="#334155" strokeWidth="1.5" />
      <circle cx="2" cy="0" r="4.5" fill="#0f766e" />
      <circle cx="3" cy="0" r="2" fill="#0f172a" />
    </g>
  );
}

// Solve mirror equation 1/f = 1/v + 1/u => v = f*u / (u - f)
function solveMirror(u, f) {
  const denom = u - f;
  if (Math.abs(denom) < 0.05) {
    return { atInfinity: true, v: Infinity, m: Infinity };
  }
  const v = (f * u) / denom;
  const m = -v / u;
  return { atInfinity: false, v, m };
}

// =====================================================================
// CH09-SIM-01: Law of Reflection
// =====================================================================
export function Sim01LawOfReflection({ preset = 'lab', values = {} }) {
  const [predR, setPredR] = useState(null);
  const [showReflected, setShowReflected] = useState(true);

  const angleI = preset === 'normal_inc' ? 0 : preset === 'check35' ? 35 : (values.angleI ?? 35);
  const angleR = angleI;
  const ox = 320;
  const oy = 258;
  const rayLen = 165;
  const rad = angleI * DEG;

  // Incident from upper-left; reflected toward upper-right
  const ix = ox - rayLen * Math.sin(rad);
  const iy = oy - rayLen * Math.cos(rad);
  const rx = ox + rayLen * Math.sin(rad);
  const ry = oy - rayLen * Math.cos(rad);

  const arcR = 52;
  const arcIx = ox - arcR * Math.sin(rad);
  const arcIy = oy - arcR * Math.cos(rad);
  const arcRx = ox + arcR * Math.sin(rad);
  const arcRy = oy - arcR * Math.cos(rad);

  const ticks = [];
  for (let deg = -90; deg <= 90; deg += 5) {
    const tRad = deg * DEG;
    const rOut = 114;
    const rIn = deg % 15 === 0 ? 102 : 108;
    const x1 = ox + rIn * Math.sin(tRad);
    const y1 = oy - rIn * Math.cos(tRad);
    const x2 = ox + rOut * Math.sin(tRad);
    const y2 = oy - rOut * Math.cos(tRad);
    ticks.push(<line key={deg} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#94a3b8" strokeWidth={deg % 15 === 0 ? 1.4 : 0.8} />);
    if (deg % 30 === 0) {
      const lx = ox + 125 * Math.sin(tRad);
      const ly = oy - 125 * Math.cos(tRad);
      ticks.push(
        <text key={`lbl-${deg}`} x={lx} y={ly + 3} textAnchor="middle" className="fill-slate-500 text-[8.5px] font-mono">
          {Math.abs(deg)}°
        </text>
      );
    }
  }

  return (
    <LabCanvas showBench={false}>
      <Banner
        title={
          preset === 'normal_inc'
            ? 'Normal Incidence (i = 0°): Ray Along Normal Retraces Path (r = 0°)'
            : 'Law of Reflection: ∠i = ∠r (Both Measured From the Normal)'
        }
      />
      <rect x="24" y="40" width="592" height="304" rx="14" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.5" />

      {/* Coplanar tabletop / plane of incidence card */}
      <polygon points="75,264 565,264 595,298 45,298" fill="#f8fafc" stroke="#e2e8f0" strokeWidth="1.2" />
      <text x="86" y="286" className="fill-slate-500 text-[8.5px] font-semibold">
        Same Plane (Incident Ray, Normal &amp; Reflected Ray Are Coplanar)
      </text>

      {/* Protractor semicircle */}
      <path
        d={`M ${ox - 114} ${oy} A 114 114 0 0 1 ${ox + 114} ${oy}`}
        fill="#f8fafc"
        fillOpacity="0.65"
        stroke="#cbd5e1"
        strokeWidth="1.2"
      />
      {ticks}

      {/* Normal */}
      <line x1={ox} y1="74" x2={ox} y2={oy} stroke="#334155" strokeWidth="1.5" strokeDasharray="5 4" />
      <text x={ox} y="66" textAnchor="middle" className="fill-slate-700 text-[10px] font-bold">
        Normal (0°)
      </text>

      {/* Plane mirror */}
      <line x1="100" y1={oy} x2="540" y2={oy} stroke="#0f766e" strokeWidth="3.5" strokeLinecap="round" />
      {Array.from({ length: 28 }, (_, idx) => {
        const hx = 108 + idx * 15.5;
        return <line key={idx} x1={hx} y1={oy + 2} x2={hx - 6} y2={oy + 9} stroke="#64748b" strokeWidth="1.2" />;
      })}
      <text x="536" y={oy - 8} textAnchor="end" className="fill-slate-600 text-[9px] font-semibold">
        Plane Mirror
      </text>

      {/* Angle sectors */}
      {angleI > 0 && (
        <>
          <path d={`M ${ox} ${oy} L ${ox} ${oy - arcR} A ${arcR} ${arcR} 0 0 0 ${arcIx} ${arcIy} Z`} fill="#f59e0b" fillOpacity="0.18" stroke="#d97706" strokeWidth="1.2" />
          <text x={ox - 28 * Math.sin(rad * 0.55) - 10} y={oy - 62} textAnchor="middle" className="fill-amber-700 text-[10px] font-mono font-bold">
            i = {angleI}°
          </text>
          {showReflected && (
            <>
              <path d={`M ${ox} ${oy} L ${ox} ${oy - arcR} A ${arcR} ${arcR} 0 0 1 ${arcRx} ${arcRy} Z`} fill="#0f766e" fillOpacity="0.18" stroke="#0f766e" strokeWidth="1.2" />
              <text x={ox + 28 * Math.sin(rad * 0.55) + 12} y={oy - 62} textAnchor="middle" className="fill-teal-700 text-[10px] font-mono font-bold">
                r = {angleR}°
              </text>
            </>
          )}
        </>
      )}

      {/* Incident & Reflected Rays */}
      <ArrowRay x1={ix} y1={iy} x2={ox} y2={oy} color="#d97706" width={2.6} />
      {/* Beside the middle of the ray: its far end is under the reading boxes. */}
      <text x={ox + (ix - ox) * 0.72 - 8} y={oy + (iy - oy) * 0.72} textAnchor="end" className="fill-amber-700 text-[9.5px] font-bold">
        Incident Ray
      </text>

      {showReflected && (
        <>
          <ArrowRay x1={ox} y1={oy} x2={rx} y2={ry} color="#0f766e" width={2.6} />
          {angleI > 0 ? (
            <text x={ox + (rx - ox) * 0.72 + 8} y={oy + (ry - oy) * 0.72} textAnchor="start" className="fill-teal-700 text-[9.5px] font-bold">
              Reflected Ray
            </text>
          ) : (
            <text x={ox + 12} y="128" className="fill-teal-700 text-[9.5px] font-bold">
              Retraces Along Normal (i = r = 0°)
            </text>
          )}
        </>
      )}

      {/* Readout & Predict/Measure Controls */}
      <g transform="translate(38, 52)">
        <rect x="0" y="0" width="162" height="62" rx="8" fill="#f8fafc" stroke="#cbd5e1" />
        <text x="10" y="17" className="fill-slate-700 text-[9.5px] font-bold">
          Measured From Normal:
        </text>
        <text x="10" y="34" className="fill-amber-700 text-[10.5px] font-mono font-bold">
          ∠i = {angleI}° (glancing {90 - angleI}°)
        </text>
        <text x="10" y="51" className="fill-teal-700 text-[10.5px] font-mono font-bold">
          ∠r = {showReflected ? `${angleR}°` : '? (predict first)'}
        </text>
      </g>

      <g transform="translate(432, 52)">
        <rect x="0" y="0" width="168" height="66" rx="8" fill="#f8fafc" stroke="#cbd5e1" />
        <text x="10" y="16" className="fill-slate-700 text-[9px] font-bold">
          Predict ∠r Before Measuring:
        </text>
        {[angleI, angleI === 45 ? 30 : 90 - angleI].map((opt, idx) => {
          const active = predR === opt;
          const correct = opt === angleI;
          return (
            <g
              key={`${opt}-${idx}`}
              transform={`translate(${10 + idx * 76}, 23)`}
              onClick={() => setPredR(opt)}
              style={{ cursor: 'pointer' }}
            >
              <rect
                x="0"
                y="0"
                width="70"
                height="18"
                rx="5"
                fill={active ? (correct ? '#0f766e' : '#dc2626') : '#ffffff'}
                stroke={active ? 'none' : '#cbd5e1'}
              />
              <text x="35" y="12.5" textAnchor="middle" className={`text-[9px] font-mono font-bold ${active ? 'fill-white' : 'fill-slate-700'}`}>
                r = {opt}°
              </text>
            </g>
          );
        })}
        <g transform="translate(10, 45)" onClick={() => setShowReflected((v) => !v)} style={{ cursor: 'pointer' }}>
          <rect x="0" y="0" width="148" height="16" rx="4" fill={showReflected ? '#e2e8f0' : '#0f766e'} />
          <text x="74" y="11" textAnchor="middle" className={`text-[8.5px] font-bold ${showReflected ? 'fill-slate-700' : 'fill-white'}`}>
            {showReflected ? 'Hide Reflected Ray to Test' : 'Measure Reflected Ray'}
          </text>
        </g>
      </g>

      <text x="320" y="334" textAnchor="middle" className="fill-slate-600 text-[9.5px] font-semibold">
        {predR === angleI
          ? `Verified: ∠i (${angleI}°) = ∠r (${angleR}°). Always measure angles from the normal, not the mirror surface.`
          : predR !== null
            ? `Check again: ${90 - angleI}° is the angle with the mirror surface, not the normal!`
            : 'Rotate the incident ray with the slider and verify ∠i = ∠r from the normal.'}
      </text>
    </LabCanvas>
  );
}

// =====================================================================
// CH09-SIM-02: Plane Mirror Image and Lateral Inversion Explorer
// =====================================================================
const ASYM_CARDS = [
  { id: 'F', text: 'F' },
  { id: 'P', text: 'P' },
  { id: 'AMBULANCE', text: 'AMBULANCE' },
];

export function Sim02PlaneMirrorInversion({ preset = 'ray_dist', values = {} }) {
  const [cardId, setCardId] = useState('F');
  const [cardPred, setCardPred] = useState(null);
  const [revealMirror, setRevealMirror] = useState(true);

  if (preset === 'text_card') {
    const activeCard = ASYM_CARDS.find((c) => c.id === cardId) || ASYM_CARDS[0];
    const isWord = activeCard.text.length > 1;
    return (
      <LabCanvas showBench={false}>
        <Banner title="Plane Mirror Lateral Inversion: Geometric Reflection Reverses Apparent Handedness" />
        <rect x="24" y="40" width="592" height="304" rx="14" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.5" />

        {/* Card selector */}
        <g transform="translate(38, 50)">
          <text x="0" y="13" className="fill-slate-700 text-[9.5px] font-bold">
            Select Asymmetric Card:
          </text>
          {ASYM_CARDS.map((c, idx) => {
            const active = c.id === cardId;
            return (
              <g key={c.id} transform={`translate(${126 + idx * 82}, 0)`} onClick={() => setCardId(c.id)} style={{ cursor: 'pointer' }}>
                <rect x="0" y="0" width="76" height="20" rx="6" fill={active ? '#0f766e' : '#f1f5f9'} stroke="#cbd5e1" />
                <text x="38" y="13.5" textAnchor="middle" className={`text-[9px] font-bold ${active ? 'fill-white' : 'fill-slate-700'}`}>
                  {c.text}
                </text>
              </g>
            );
          })}
        </g>

        {/* Mirror plane */}
        <line x1="320" y1="84" x2="320" y2="262" stroke="#0f766e" strokeWidth="3.5" />
        {Array.from({ length: 14 }, (_, i) => (
          <line key={i} x1="322" y1={90 + i * 12} x2="329" y2={84 + i * 12} stroke="#64748b" strokeWidth="1.2" />
        ))}
        <text x="320" y="78" textAnchor="middle" className="fill-slate-700 text-[9.5px] font-bold">
          Plane Mirror
        </text>

        {/* Real Card in Front */}
        <rect x="96" y="114" width="166" height="114" rx="10" fill="#fef3c7" stroke="#d97706" strokeWidth="1.6" />
        <text x="179" y="132" textAnchor="middle" className="fill-amber-800 text-[9.5px] font-bold">
          Actual Card (In Front)
        </text>
        <text
          x="179"
          y="186"
          textAnchor="middle"
          className={`fill-slate-900 font-mono font-bold ${isWord ? 'text-[22px]' : 'text-[54px]'}`}
        >
          {activeCard.text}
        </text>
        <text x="179" y="218" textAnchor="middle" className="fill-amber-700 text-[8.5px]">
          Asymmetric face oriented toward mirror
        </text>

        {/* Mirror View Behind */}
        <rect x="378" y="114" width="166" height="114" rx="10" fill="#eef2ff" stroke="#6366f1" strokeWidth="1.6" strokeDasharray="5 3" />
        <text x="461" y="132" textAnchor="middle" className="fill-indigo-800 text-[9.5px] font-bold">
          Virtual Mirror View (Behind)
        </text>
        {revealMirror ? (
          <g transform="translate(461, 186) scale(-1, 1)">
            <text
              x="0"
              y="0"
              textAnchor="middle"
              className={`fill-indigo-700 font-mono font-bold ${isWord ? 'text-[22px]' : 'text-[54px]'}`}
            >
              {activeCard.text}
            </text>
          </g>
        ) : (
          <text x="461" y="182" textAnchor="middle" className="fill-indigo-500 text-[12px] font-bold">
            ? Predict &amp; Reveal ?
          </text>
        )}
        <text x="461" y="218" textAnchor="middle" className="fill-indigo-700 text-[8.5px]">
          Each point reflects at equal perpendicular depth
        </text>

        {/* Mapping lines showing point-by-point reflection */}
        <line x1="250" y1="150" x2="390" y2="150" stroke="#94a3b8" strokeWidth="1" strokeDasharray="3 3" />
        <line x1="250" y1="198" x2="390" y2="198" stroke="#94a3b8" strokeWidth="1" strokeDasharray="3 3" />

        {/* Prediction & Reveal controls */}
        <g transform="translate(38, 274)">
          <text x="0" y="14" className="fill-slate-700 text-[9.5px] font-bold">
            Predict Orientation:
          </text>
          {[
            { id: 'lateral', label: 'Erect, Laterally Reversed' },
            { id: 'upside', label: 'Upside Down (Inverted)' },
            { id: 'same', label: 'Unchanged Letter' },
          ].map((opt, idx) => {
            const active = cardPred === opt.id;
            const ok = opt.id === 'lateral';
            return (
              <g key={opt.id} transform={`translate(${118 + idx * 130}, 0)`} onClick={() => setCardPred(opt.id)} style={{ cursor: 'pointer' }}>
                <rect x="0" y="0" width="124" height="22" rx="6" fill={active ? (ok ? '#0f766e' : '#dc2626') : '#f8fafc'} stroke="#cbd5e1" />
                <text x="62" y="14.5" textAnchor="middle" className={`text-[8.5px] font-semibold ${active ? 'fill-white' : 'fill-slate-700'}`}>
                  {opt.label}
                </text>
              </g>
            );
          })}
          <g transform="translate(514, 0)" onClick={() => setRevealMirror((v) => !v)} style={{ cursor: 'pointer' }}>
            <rect x="0" y="0" width="64" height="22" rx="6" fill="#0f766e" />
            <text x="32" y="14.5" textAnchor="middle" className="fill-white text-[8.5px] font-bold">
              {revealMirror ? 'Hide' : 'Reveal'}
            </text>
          </g>
        </g>

        <text x="320" y="328" textAnchor="middle" className="fill-slate-600 text-[9px] font-semibold">
          Not a literal swap of space: front-to-back reflection perpendicular to the mirror reverses apparent handedness.
        </text>
      </LabCanvas>
    );
  }

  // ray_dist mode
  const objDist = values.objDist ?? 4.5;
  const objHeight = values.objHeight ?? 3.0;
  const mx = 320;
  const axisY = 236;
  const scaleX = 28;
  const scaleY = 26;
  const ox = mx - objDist * scaleX;
  const ix = mx + objDist * scaleX;
  const hPx = objHeight * scaleY;
  const yTip = axisY - hPx;

  return (
    <LabCanvas showBench={false}>
      <Banner title="Plane Mirror: Virtual, Erect, Same Size (h′ = h), Equal Distance (|v| = |u|)" />
      <rect x="24" y="40" width="592" height="304" rx="14" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.5" />
      <LightDirectionBadge />

      {/* Optical axis & mirror */}
      <line x1="42" y1={axisY} x2="598" y2={axisY} stroke="#94a3b8" strokeWidth="1.2" strokeDasharray="5 4" />
      <line x1={mx} y1="68" x2={mx} y2="262" stroke="#0f766e" strokeWidth="3.5" />
      {Array.from({ length: 16 }, (_, i) => (
        <line key={i} x1={mx + 2} y1={74 + i * 12} x2={mx + 9} y2={68 + i * 12} stroke="#64748b" strokeWidth="1.2" />
      ))}

      {/* Object & Virtual Image */}
      <UprightArrow x={ox} yBase={axisY} heightPx={hPx} color="#d97706" label={`Object (h=${objHeight.toFixed(1)} cm)`} />
      <UprightArrow x={ix} yBase={axisY} heightPx={hPx} color="#6366f1" dashed label={`Virtual Image (h′=${objHeight.toFixed(1)} cm)`} />

      {/* Ray 1: Horizontal to mirror -> retraces left; dashed backward extension to virtual tip */}
      <ArrowRay x1={ox} y1={yTip} x2={mx} y2={yTip} color="#d97706" />
      <ArrowRay x1={mx} y1={yTip} x2="52" y2={yTip} color="#0f766e" />
      <ArrowRay x1={mx} y1={yTip} x2={ix} y2={yTip} color="#6366f1" dashed arrow={false} />

      {/* Ray 2: Oblique to mirror base (mx, axisY) -> reflects symmetrically toward observer; dashed backward to (ix, yTip) */}
      <ArrowRay x1={ox} y1={yTip} x2={mx} y2={axisY} color="#d97706" />
      {/* Reflected ray passes through (mx, axisY) with slope (hPx / (objDist * scaleX)) going left-down */}
      {(() => {
        const slope = hPx / (objDist * scaleX);
        const rawEndX = mx - objDist * scaleX * 1.15;
        const rawEndY = axisY + slope * (mx - rawEndX);
        const [endX, endY] = clipRayEnd(mx, axisY, rawEndX, rawEndY, 54, 315, 48, 294);
        return (
          <>
            <ArrowRay x1={mx} y1={axisY} x2={endX} y2={endY} color="#0f766e" />
            <EyeIcon x={Math.max(40, endX - 10)} y={Math.min(296, endY + 3)} />
          </>
        );
      })()}
      <ArrowRay x1={mx} y1={axisY} x2={ix} y2={yTip} color="#6366f1" dashed arrow={false} />

      {/* Distance rulers */}
      <g transform={`translate(0, ${axisY + 24})`}>
        <line x1={ox} y1="0" x2={mx} y2="0" stroke="#d97706" strokeWidth="1.5" />
        <line x1={ox} y1="-5" x2={ox} y2="5" stroke="#d97706" strokeWidth="1.5" />
        <text x={(ox + mx) / 2} y="15" textAnchor="middle" className="fill-amber-700 text-[9.5px] font-mono font-bold">
          |u| = {objDist.toFixed(1)} cm
        </text>

        <line x1={mx} y1="0" x2={ix} y2="0" stroke="#6366f1" strokeWidth="1.5" />
        <line x1={ix} y1="-5" x2={ix} y2="5" stroke="#6366f1" strokeWidth="1.5" />
        <text x={(mx + ix) / 2} y="15" textAnchor="middle" className="fill-indigo-700 text-[9.5px] font-mono font-bold">
          |v| = {objDist.toFixed(1)} cm
        </text>
      </g>

      {/* No screen projection guardrail badge */}
      <g transform="translate(362, 52)">
        <rect x="0" y="0" width="238" height="38" rx="8" fill="#eef2ff" stroke="#c7d2fe" />
        <text x="119" y="15" textAnchor="middle" className="fill-indigo-900 text-[9px] font-bold">
          Virtual Image (Behind Mirror)
        </text>
        <text x="119" y="29" textAnchor="middle" className="fill-indigo-700 text-[8.5px]">
          Dashed extensions only — cannot form on a screen
        </text>
      </g>
    </LabCanvas>
  );
}

// =====================================================================
// CH09-SIM-03: Shining Spoon Experiment (Activity 9.1)
// =====================================================================
export function Sim03ShiningSpoon({ preset = 'inner', values = {} }) {
  const dist = values.distance ?? 5;
  const isInner = preset === 'inner';
  // Qualitative spoon approximate focal length ~ 6 cm
  const fApprox = 6;
  const mx = 450;
  const axisY = 182;
  const faceX = mx - dist * 16;

  // Compute approximate image behaviour
  let nature;
  let imgScale;
  let inverted;
  if (isInner) {
    if (dist < fApprox - 0.6) {
      nature = 'Virtual, Erect, Enlarged';
      imgScale = 1.2 + (dist / fApprox) * 0.45;
      inverted = false;
    } else if (Math.abs(dist - fApprox) <= 0.6) {
      nature = 'Near Approximate Focus (Blurred)';
      imgScale = 1.6;
      inverted = false;
    } else {
      const m = fApprox / (dist - fApprox);
      imgScale = Math.min(1.5, Math.max(0.35, m));
      inverted = true;
      nature = m > 1.05 ? 'Real, Inverted, Enlarged' : m < 0.95 ? 'Real, Inverted, Diminished' : 'Real, Inverted, Same Size';
    }
  } else {
    const m = fApprox / (dist + fApprox);
    imgScale = Math.max(0.25, m);
    inverted = false;
    nature = 'Virtual, Erect, Diminished';
  }

  return (
    <LabCanvas showBench={false}>
      <Banner
        title={
          isInner
            ? 'Activity 9.1: Inner Surface of Polished Spoon Approximates a Concave Mirror'
            : 'Activity 9.1: Outer Surface of Polished Spoon Approximates a Convex Mirror'
        }
      />
      <rect x="24" y="40" width="592" height="304" rx="14" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.5" />

      {/* Optical bench line */}
      <line x1="48" y1={axisY} x2="540" y2={axisY} stroke="#cbd5e1" strokeWidth="1.2" strokeDasharray="5 4" />

      {/* Face proxy moving along distance */}
      <g transform={`translate(${faceX}, ${axisY})`}>
        <circle cx="0" cy="-26" r="18" fill="#fef3c7" stroke="#d97706" strokeWidth="1.8" />
        <circle cx="-6" cy="-30" r="2" fill="#78350f" />
        <circle cx="6" cy="-30" r="2" fill="#78350f" />
        <path d="M -6 -20 Q 0 -15 6 -20" fill="none" stroke="#78350f" strokeWidth="1.6" strokeLinecap="round" />
        <text x="0" y="14" textAnchor="middle" className="fill-amber-800 text-[9px] font-bold">
          Your Face ({dist} cm)
        </text>
      </g>

      {/* Dashed sighting rays to spoon */}
      <ArrowRay x1={faceX + 18} y1={axisY - 36} x2={mx - 4} y2={axisY - 28} color="#f59e0b" width={1.6} />
      <ArrowRay x1={faceX + 18} y1={axisY - 16} x2={mx - 4} y2={axisY - 10} color="#f59e0b" width={1.6} />

      {/* Spoon illustration */}
      <g transform={`translate(${mx}, ${axisY})`}>
        {/* Handle */}
        <path d="M 6 62 L 12 128 Q 8 136 0 132 L -4 62 Z" fill="#94a3b8" stroke="#475569" strokeWidth="1.5" />
        {/* Spoon bowl profile */}
        {isInner ? (
          <>
            <path d="M -14 -68 Q 20 0 -14 68 Q 8 70 16 0 Q 8 -70 -14 -68 Z" fill="#e2e8f0" stroke="#475569" strokeWidth="1.5" />
            <path d="M -14 -68 Q 16 0 -14 68" fill="none" stroke="#0f766e" strokeWidth="3" />
          </>
        ) : (
          <>
            <path d="M 14 -68 Q -22 0 14 68 Q 28 66 10 0 Q 28 -66 14 -68 Z" fill="#e2e8f0" stroke="#475569" strokeWidth="1.5" />
            <path d="M 14 -68 Q -22 0 14 68" fill="none" stroke="#0f766e" strokeWidth="3" />
          </>
        )}
        <text x="4" y="-76" textAnchor="middle" className="fill-teal-800 text-[9.5px] font-bold">
          {isInner ? 'Inner Curved Side' : 'Outer Bulging Side'}
        </text>
      </g>

      {/* Zoom preview of image seen in the spoon */}
      <g transform="translate(546, 174)">
        <ellipse cx="0" cy="0" rx="52" ry="74" fill="#f1f5f9" stroke="#64748b" strokeWidth="2.5" />
        <text x="0" y="-82" textAnchor="middle" className="fill-slate-700 text-[9px] font-bold">
          Seen in Spoon
        </text>
        <g transform={`scale(${Math.min(1.55, imgScale) * (inverted ? -1 : 1)})`}>
          <circle cx="0" cy="0" r="18" fill="#fef3c7" stroke="#0f766e" strokeWidth="1.8" />
          <circle cx="-6" cy="-4" r="2" fill="#0f172a" />
          <circle cx="6" cy="-4" r="2" fill="#0f172a" />
          <path d="M -6 5 Q 0 10 6 5" fill="none" stroke="#0f172a" strokeWidth="1.6" strokeLinecap="round" />
        </g>
        {isInner && Math.abs(dist - fApprox) <= 0.6 && (
          <circle cx="0" cy="0" r="28" fill="#ffffff" fillOpacity="0.55" />
        )}
      </g>

      {/* Observation readout & caution note */}
      <g transform="translate(40, 272)">
        <rect x="0" y="0" width="560" height="54" rx="8" fill="#f8fafc" stroke="#cbd5e1" />
        <text x="14" y="20" className="fill-teal-800 text-[10.5px] font-bold">
          Observed Image: {nature}
        </text>
        <text x="14" y="38" className="fill-slate-600 text-[9px]">
          {isInner
            ? 'Close up (< ~6 cm) appears erect & magnified; moving farther flips it inverted (concave-like approximation).'
            : 'Outer surface ALWAYS gives an erect, diminished image regardless of distance (convex-like approximation).'}
        </text>
      </g>
    </LabCanvas>
  );
}

// =====================================================================
// CH09-SIM-04: Mirror Anatomy Builder
// =====================================================================
const ANATOMY_ITEMS = [
  { id: 'P', label: 'P (Pole)', short: 'P · Pole', desc: 'Centre of the reflecting surface of the spherical mirror; lies on the mirror.' },
  { id: 'C', label: 'C (Centre of Curvature)', short: 'C · Centre', desc: 'Centre of the sphere of which the mirror forms a part (outside the mirror).' },
  { id: 'F', label: 'F (Principal Focus)', short: 'F · Focus', desc: 'Midpoint of P and C for small aperture; parallel rays converge/diverge from F.' },
  { id: 'R', label: 'R = PC (Radius)', short: 'R = PC', desc: 'Radius of curvature PC = R; twice the focal length (R = 2f).' },
  { id: 'f', label: 'f = PF (Focal Length)', short: 'f = PF', desc: 'Distance between Pole P and Principal Focus F; f = R / 2.' },
  { id: 'MN', label: 'MN (Aperture)', short: 'MN · Aperture', desc: 'Reflecting diameter MN of the spherical mirror (small compared to R).' },
];

export function Sim04MirrorAnatomy({ preset = 'concave', values = {} }) {
  const clipId = useId();
  const [selected, setSelected] = useState('F');
  const radius = values.radius ?? 20; // cm
  const focal = radius / 2;
  const mx = 320;
  const axisY = 180;
  const scale = 9.2;
  const rPx = radius * scale;
  const fPx = focal * scale;
  const isConcave = preset === 'concave';
  const cx = isConcave ? mx - rPx : mx + rPx;
  const fx = isConcave ? mx - fPx : mx + fPx;
  const activeItem = ANATOMY_ITEMS.find((it) => it.id === selected) || ANATOMY_ITEMS[0];

  return (
    <LabCanvas showBench={false}>
      <Banner
        title={
          isConcave
            ? 'Fig. 9.1–9.2: Concave Mirror Anatomy (C & F Lie in Front of Reflecting Face)'
            : 'Fig. 9.1–9.2: Convex Mirror Anatomy (C & F Lie Behind Reflecting Face)'
        }
      />
      <rect x="24" y="40" width="592" height="304" rx="14" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.5" />
      <defs>
        <clipPath id={clipId}>
          <rect x="26" y="42" width="588" height="300" rx="12" />
        </clipPath>
      </defs>

      {/* Dashed reference sphere (clipped to inner card) */}
      <g clipPath={`url(#${clipId})`}>
        <circle
          cx={cx}
          cy={axisY}
          r={rPx}
          fill="none"
          stroke="#cbd5e1"
          strokeWidth="1.2"
          strokeDasharray="4 4"
        />
      </g>

      {/* Principal axis */}
      <line x1="36" y1={axisY} x2="604" y2={axisY} stroke="#64748b" strokeWidth="1.4" strokeDasharray="6 4" />
      <text x="54" y={axisY - 8} className="fill-slate-500 text-[8.5px] font-semibold">
        Principal Axis
      </text>

      {/* Mirror */}
      <SphericalMirror mx={mx} axisY={axisY} halfH={74} sag={8} type={preset} />
      <text x={mx + (isConcave ? -14 : 14)} y={axisY - 80} textAnchor="middle" className="fill-slate-700 text-[9.5px] font-bold">
        M
      </text>
      <text x={mx + (isConcave ? -14 : 14)} y={axisY + 88} textAnchor="middle" className="fill-slate-700 text-[9.5px] font-bold">
        N
      </text>

      {/* Highlighted aperture MN */}
      {selected === 'MN' && (
        <line x1={mx + (isConcave ? -8 : 8)} y1={axisY - 74} x2={mx + (isConcave ? -8 : 8)} y2={axisY + 74} stroke="#d97706" strokeWidth="2.5" strokeDasharray="3 3" />
      )}

      {/* R and f braces */}
      <g>
        <line x1={cx} y1={axisY + 26} x2={mx} y2={axisY + 26} stroke={selected === 'R' ? '#d97706' : '#94a3b8'} strokeWidth={selected === 'R' ? 2.4 : 1.3} />
        <text x={(cx + mx) / 2} y={axisY + 40} textAnchor="middle" className="text-[9.5px] font-mono font-bold" fill={selected === 'R' ? '#b45309' : '#475569'}>
          PC = R = {radius.toFixed(1)} cm
        </text>
      </g>
      <g>
        <line x1={fx} y1={axisY - 26} x2={mx} y2={axisY - 26} stroke={selected === 'f' ? '#0f766e' : '#64748b'} strokeWidth={selected === 'f' ? 2.4 : 1.3} />
        <text x={(fx + mx) / 2} y={axisY - 33} textAnchor="middle" className="text-[9.5px] font-mono font-bold" fill={selected === 'f' ? '#0f766e' : '#0f766e'}>
          PF = f = {focal.toFixed(1)} cm
        </text>
      </g>

      {/* Interactive markers P, F, C */}
      {[
        { id: 'P', x: mx, color: '#0f172a' },
        { id: 'F', x: fx, color: '#0f766e' },
        { id: 'C', x: cx, color: '#4f46e5' },
      ].map((pt) => {
        const isSel = selected === pt.id;
        return (
          <g key={pt.id} onClick={() => setSelected(pt.id)} style={{ cursor: 'pointer' }}>
            {isSel && <circle cx={pt.x} cy={axisY} r="10" fill={pt.color} fillOpacity="0.16" stroke={pt.color} strokeWidth="1.4" />}
            <circle cx={pt.x} cy={axisY} r="4.5" fill={pt.color} />
            <text x={pt.x} y={axisY + 15} textAnchor="middle" className="text-[10.5px] font-bold" fill={pt.color}>
              {pt.id}
            </text>
          </g>
        );
      })}

      {/* Anatomy selector chips */}
      <g transform="translate(36, 48)">
        {ANATOMY_ITEMS.map((item, idx) => {
          const active = item.id === selected;
          return (
            <g
              key={item.id}
              transform={`translate(${idx * 94}, 0)`}
              onClick={() => setSelected(item.id)}
              style={{ cursor: 'pointer' }}
            >
              <rect x="0" y="0" width="88" height="20" rx="6" fill={active ? '#0f766e' : '#f1f5f9'} stroke="#cbd5e1" />
              <text x="44" y="13.5" textAnchor="middle" className={`text-[8.5px] font-bold ${active ? 'fill-white' : 'fill-slate-700'}`}>
                {item.short}
              </text>
            </g>
          );
        })}
      </g>

      {/* Description bar */}
      <g transform="translate(36, 294)">
        <rect x="0" y="0" width="568" height="38" rx="8" fill="#f8fafc" stroke="#cbd5e1" />
        <text x="12" y="15" className="fill-teal-800 text-[10px] font-bold">
          {activeItem.label}  |  Paraxial Relation: R = 2f ({radius} cm = 2 × {focal} cm)
        </text>
        <text x="12" y="30" className="fill-slate-600 text-[9px]">
          {activeItem.desc}
        </text>
      </g>
    </LabCanvas>
  );
}

// =====================================================================
// CH09-SIM-05: Spherical Mirror Focus Lab (Activity 9.2)
// =====================================================================
export function Sim05MirrorFocusLab({ preset = 'concave', values = {} }) {
  const fMag = values.focalMag ?? 12;
  const screenDist = values.screenPos ?? 16;
  const isConcave = preset === 'concave';
  const mx = 390;
  const axisY = 180;
  const scale = 10.5;
  const fx = isConcave ? mx - fMag * scale : mx + fMag * scale;
  const cx = isConcave ? mx - 2 * fMag * scale : mx + 2 * fMag * scale;
  const screenX = mx - screenDist * scale;
  const offsets = [-54, -28, 28, 54];

  const blurPx = isConcave ? Math.max(1.5, Math.abs(screenDist - fMag) * 2.6) : Math.max(10, 26 + screenDist * 1.4);
  const sharp = isConcave && Math.abs(screenDist - fMag) <= 0.5;

  return (
    <LabCanvas showBench={false}>
      <Banner
        title={
          isConcave
            ? 'Activity 9.2 (Virtual): Slide Screen to Find Sharp Real Focus of Concave Mirror'
            : 'Activity 9.2 (Virtual): Convex Mirror Diverges Parallel Rays From Virtual Focus F'
        }
      />
      <rect x="24" y="40" width="592" height="304" rx="14" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.5" />

      {/* Virtual distant ray source */}
      <rect x="38" y="106" width="38" height="148" rx="6" fill="#fef3c7" stroke="#d97706" strokeWidth="1.4" />
      <text x="57" y="184" textAnchor="middle" transform="rotate(-90 57 184)" className="fill-amber-900 text-[8.5px] font-bold">
        Distant Virtual Source
      </text>

      <AxisAndMarkers axisY={axisY} mx={mx} fx={fx} cx={cx} fBehind={!isConcave} showC={cx > 76 && cx < 606} />
      <SphericalMirror mx={mx} axisY={axisY} halfH={72} sag={7} type={preset} />

      {/* Incident and reflected parallel rays */}
      {offsets.map((dy) => {
        const yHit = axisY + dy;
        const xHit = mirrorXAtY(mx, axisY, 72, 7, preset, yHit);
        if (isConcave) {
          // Ray goes from (76, yHit) -> (xHit, yHit) -> through (fx, axisY) and onward
          const dx = fx - xHit;
          const dyF = axisY - yHit;
          const farX = 86;
          const tEnd = (farX - xHit) / dx;
          const farY = yHit + dyF * tEnd;
          const [endX, endY] = clipRayEnd(xHit, yHit, farX, farY, 80, 606, 46, 282);
          return (
            <g key={dy}>
              <ArrowRay x1={76} y1={yHit} x2={xHit} y2={yHit} color="#d97706" width={1.8} />
              <ArrowRay x1={xHit} y1={yHit} x2={endX} y2={endY} color="#0f766e" width={1.8} />
            </g>
          );
        }
        // Convex: diverges leftward away from virtual focus (fx, axisY)
        const dx = xHit - fx; // negative
        const dyF = yHit - axisY;
        const farX = 86;
        const tEnd = (farX - xHit) / dx;
        const farY = yHit + dyF * tEnd;
        const [endX, endY] = clipRayEnd(xHit, yHit, farX, farY, 80, 606, 46, 282);
        return (
          <g key={dy}>
            <ArrowRay x1={76} y1={yHit} x2={xHit} y2={yHit} color="#d97706" width={1.8} />
            <ArrowRay x1={xHit} y1={yHit} x2={endX} y2={endY} color="#0f766e" width={1.8} />
            <ArrowRay x1={xHit} y1={yHit} x2={fx} y2={axisY} color="#6366f1" dashed width={1.5} arrow={false} />
          </g>
        );
      })}

      {/* Sliding screen / observation card in front of mirror */}
      <g transform={`translate(${screenX}, ${axisY})`}>
        <rect x="-4" y="-66" width="8" height="132" rx="2" fill="#e2e8f0" stroke="#334155" strokeWidth="1.4" />
        <ellipse
          cx="0"
          cy="0"
          rx="3"
          ry={Math.min(58, blurPx)}
          fill={sharp ? '#f59e0b' : '#fde68a'}
          fillOpacity={sharp ? 0.95 : 0.45}
          stroke={sharp ? '#b45309' : 'none'}
        />
        <text x="0" y="-73" textAnchor="middle" className="fill-slate-700 text-[8.5px] font-bold">
          {isConcave ? 'Screen' : 'Probe Card'} ({screenDist.toFixed(1)} cm)
        </text>
      </g>

      {/* Status readout */}
      <g transform="translate(40, 290)">
        <rect x="0" y="0" width="560" height="40" rx="8" fill={sharp ? '#f0fdf4' : '#f8fafc'} stroke={sharp ? '#16a34a' : '#cbd5e1'} />
        <text x="14" y="16" className={`text-[10px] font-bold ${sharp ? 'fill-emerald-800' : 'fill-slate-800'}`}>
          {isConcave
            ? sharp
              ? `Sharp Real Spot on Screen! Pole-to-Screen Distance PF ≈ ${fMag.toFixed(1)} cm`
              : `Spot Radius: ${blurPx.toFixed(1)} px — Slide Screen Toward ${fMag.toFixed(1)} cm to Focus`
            : `Virtual Focus at F (${fMag.toFixed(1)} cm behind mirror) — No Real Spot Forms on Front Probe Card`}
        </text>
        <text x="14" y="32" className="fill-slate-600 text-[8.5px]">
          Virtual optical source only (never view the Sun directly). Concave focus is real; convex focus is virtual (dashed).
        </text>
      </g>
    </LabCanvas>
  );
}

// =====================================================================
// CH09-SIM-06: Principal Ray Rules for Mirrors (Figs. 9.3–9.6)
// =====================================================================
const MIRROR_RULES = [
  { id: 'parallel', label: '1. Parallel → F' },
  { id: 'focus', label: '2. Through/Toward F → Parallel' },
  { id: 'centre', label: '3. Through/Toward C → Retraces' },
  { id: 'pole', label: '4. To Pole P → ∠i = ∠r' },
];

export function Sim06MirrorRayRules({ preset = 'concave', values = {} }) {
  const [rule, setRule] = useState('parallel');
  const h = values.rayOffset ?? 45;
  const isConcave = preset === 'concave';
  const mx = 350;
  const axisY = 186;
  const fPx = 110;
  const cPx = 220;
  const fx = isConcave ? mx - fPx : mx + fPx;
  const cx = isConcave ? mx - cPx : mx + cPx;
  const yHit = axisY - h;
  const xHit = mirrorXAtY(mx, axisY, 76, 7, preset, yHit);

  let incStart;
  let incEnd;
  let refEnd;
  const dashedSegs = [];
  let normalLine = [cx, axisY, xHit, yHit];
  let explanation;

  if (rule === 'parallel') {
    incStart = [65, yHit];
    incEnd = [xHit, yHit];
    if (isConcave) {
      const t = (75 - xHit) / (fx - xHit);
      refEnd = clipRayEnd(xHit, yHit, 75, yHit + (axisY - yHit) * t, 38, 604, 76, 286);
      explanation = 'Parallel incident ray reflects through real focus F (concave).';
    } else {
      const t = (75 - xHit) / (xHit - fx);
      refEnd = clipRayEnd(xHit, yHit, 75, yHit + (yHit - axisY) * t, 38, 604, 76, 286);
      dashedSegs.push([xHit, yHit, fx, axisY]);
      explanation = 'Parallel incident ray diverges as if coming from virtual focus F (convex).';
    }
  } else if (rule === 'focus') {
    if (isConcave) {
      // Incident passes through F to (xHit, yHit)
      const dx = xHit - fx;
      const dy = yHit - axisY;
      const tStart = (65 - fx) / dx;
      incStart = clipRayEnd(xHit, yHit, 65, axisY + dy * tStart, 38, 604, 76, 286);
      incEnd = [xHit, yHit];
      refEnd = [65, yHit];
      explanation = 'Ray through focus F reflects parallel to the principal axis (reversibility).';
    } else {
      // Directed toward virtual F behind mirror
      const dx = fx - xHit;
      const dy = axisY - yHit;
      const tStart = (65 - xHit) / dx;
      incStart = clipRayEnd(xHit, yHit, 65, yHit + dy * tStart, 38, 604, 76, 286);
      incEnd = [xHit, yHit];
      refEnd = [65, yHit];
      dashedSegs.push([xHit, yHit, fx, axisY]);
      explanation = 'Ray directed toward virtual focus F reflects parallel to principal axis.';
    }
  } else if (rule === 'centre') {
    if (isConcave) {
      const dx = xHit - cx;
      const dy = yHit - axisY;
      const tStart = (65 - cx) / dx;
      incStart = clipRayEnd(xHit, yHit, 65, axisY + dy * tStart, 38, 604, 76, 286);
      incEnd = [xHit, yHit];
      refEnd = incStart;
      explanation = 'Ray through C strikes along the normal (90° to mirror) and retraces its path.';
    } else {
      const dx = cx - xHit;
      const dy = axisY - yHit;
      const tStart = (65 - xHit) / dx;
      incStart = clipRayEnd(xHit, yHit, 65, yHit + dy * tStart, 38, 604, 76, 286);
      incEnd = [xHit, yHit];
      refEnd = incStart;
      dashedSegs.push([xHit, yHit, cx, axisY]);
      explanation = 'Ray directed toward C strikes along the normal and retraces its path.';
    }
  } else {
    // pole
    incStart = [95, axisY - h];
    incEnd = [mx, axisY];
    refEnd = [95, axisY + h];
    normalLine = [70, axisY, 560, axisY];
    explanation = 'Ray incident obliquely at Pole P reflects symmetrically (∠i = ∠r with principal axis).';
  }

  return (
    <LabCanvas showBench={false}>
      <Banner title={`Figs. 9.3–9.6: Principal Ray Rules (${isConcave ? 'Concave' : 'Convex'} Mirror)`} />
      <rect x="24" y="40" width="592" height="304" rx="14" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.5" />

      {/* Rule selector buttons */}
      <g transform="translate(36, 48)">
        {MIRROR_RULES.map((r, idx) => {
          const active = r.id === rule;
          return (
            <g key={r.id} transform={`translate(${idx * 143}, 0)`} onClick={() => setRule(r.id)} style={{ cursor: 'pointer' }}>
              <rect x="0" y="0" width="138" height="22" rx="6" fill={active ? '#0f766e' : '#f1f5f9'} stroke="#cbd5e1" />
              <text x="69" y="14.5" textAnchor="middle" className={`text-[8px] font-bold ${active ? 'fill-white' : 'fill-slate-700'}`}>
                {r.label}
              </text>
            </g>
          );
        })}
      </g>

      <AxisAndMarkers axisY={axisY} mx={mx} fx={fx} cx={cx} fBehind={!isConcave} />
      <SphericalMirror mx={mx} axisY={axisY} halfH={76} sag={7} type={preset} />

      {/* Normal at point of incidence */}
      {rule !== 'centre' && (
        <line
          x1={normalLine[0]}
          y1={normalLine[1]}
          x2={normalLine[2]}
          y2={normalLine[3]}
          stroke="#94a3b8"
          strokeWidth="1.1"
          strokeDasharray="3 3"
        />
      )}

      {/* Rays */}
      <ArrowRay x1={incStart[0]} y1={incStart[1]} x2={incEnd[0]} y2={incEnd[1]} color="#d97706" width={2.3} />
      <ArrowRay x1={incEnd[0]} y1={incEnd[1]} x2={refEnd[0]} y2={refEnd[1]} color="#0f766e" width={2.3} />
      {dashedSegs.map((seg, idx) => (
        <ArrowRay key={idx} x1={seg[0]} y1={seg[1]} x2={seg[2]} y2={seg[3]} color="#6366f1" dashed width={1.7} arrow={false} />
      ))}

      {/* Legend & explanation */}
      <g transform="translate(36, 294)">
        <rect x="0" y="0" width="568" height="36" rx="8" fill="#f8fafc" stroke="#cbd5e1" />
        <text x="14" y="22" className="fill-slate-800 text-[9.5px] font-semibold">
          {explanation}
        </text>
      </g>
    </LabCanvas>
  );
}

// =====================================================================
// CH09-SIM-07: Concave Mirror Image Position Lab (Activity 9.3, Table 9.1)
// =====================================================================
const PRESET_U_MAP = {
  beyond_c: 26,
  at_c: 20,
  between_cf: 14.5,
  at_f: 10,
  inside_f: 6,
};

export function Sim07ConcaveImageCases({ preset = 'bench', values = {} }) {
  const fMag = 10;
  const f = -fMag;
  const mx = 415;
  const axisY = 182;
  const scale = 10;
  const fx = mx - fMag * scale;
  const cx = mx - 2 * fMag * scale;
  const hPx = 34;

  if (preset === 'at_inf') {
    return (
      <LabCanvas showBench={false}>
        <Banner title="Table 9.1 (1): Object at Infinity → Real, Inverted, Point-Sized Image at F" />
        <rect x="24" y="40" width="592" height="304" rx="14" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.5" />
        <LightDirectionBadge />
        <AxisAndMarkers axisY={axisY} mx={mx} fx={fx} cx={cx} />
        <SphericalMirror mx={mx} axisY={axisY} halfH={74} sag={7} type="concave" />
        {[-52, -26, 26, 52].map((dy) => {
          const yHit = axisY + dy;
          const xHit = mirrorXAtY(mx, axisY, 74, 7, 'concave', yHit);
          const tEnd = (80 - xHit) / (fx - xHit);
          const [endX, endY] = clipRayEnd(xHit, yHit, 80, yHit + (axisY - yHit) * tEnd, 38, 602, 46, 282);
          return (
            <g key={dy}>
              <ArrowRay x1={52} y1={yHit} x2={xHit} y2={yHit} color="#d97706" width={1.9} />
              <ArrowRay x1={xHit} y1={yHit} x2={endX} y2={endY} color="#0f766e" width={1.9} />
            </g>
          );
        })}
        <circle cx={fx} cy={axisY} r="4.5" fill="#dc2626" />
        <g transform="translate(36, 290)">
          <rect x="0" y="0" width="568" height="40" rx="8" fill="#f0fdf4" stroke="#16a34a" />
          <text x="14" y="17" className="fill-emerald-900 text-[10px] font-bold">
            Object at Infinity → Image at Focus F | Nature: Real, Inverted, Highly Diminished (Point-Sized)
          </text>
          <text x="14" y="32" className="fill-emerald-800 text-[8.5px]">
            Screen placed at F (10.0 cm in front of P) captures a sharp point-sized image.
          </text>
        </g>
      </LabCanvas>
    );
  }

  const uMag = preset === 'bench' ? (values.objDist ?? 26) : (PRESET_U_MAP[preset] ?? 26);
  const u = -uMag;
  const sol = solveMirror(u, f);
  const ox = mx + u * scale;
  const yTip = axisY - hPx;
  const screenDist = values.screenPos ?? 16.5;
  const screenX = mx - screenDist * scale;

  const isVirtual = !sol.atInfinity && sol.v > 0;
  const rawIx = sol.atInfinity ? -999 : mx + sol.v * scale;
  const inBoundsImg = !sol.atInfinity && rawIx >= 46 && rawIx <= 595;
  const clampedIx = Math.max(46, Math.min(595, rawIx));
  const offScaleLeft = !sol.atInfinity && rawIx < 46;
  const offScaleRight = !sol.atInfinity && rawIx > 595;
  const rawImgHPx = sol.atInfinity ? 0 : sol.m * hPx;
  const imgHPx = Math.max(-88, Math.min(88, rawImgHPx));

  // Case classification
  let caseText;
  if (sol.atInfinity) {
    caseText = 'Object at F (u = f): Reflected rays are parallel → Image at Infinity (no finite screen image)';
  } else if (uMag > 20.4) {
    caseText = 'Beyond C: Image between F & C | Real, Inverted, Diminished';
  } else if (Math.abs(uMag - 20) <= 0.4) {
    caseText = 'At C: Image at C | Real, Inverted, Same Size (m = −1.0)';
  } else if (uMag > 10.2) {
    caseText = 'Between C & F: Image beyond C | Real, Inverted, Enlarged';
  } else {
    caseText = 'Between F & P: Virtual, Erect, Enlarged behind mirror (cannot form on screen)';
  }

  const screenSharp = !sol.atInfinity && !isVirtual && Math.abs(screenDist - Math.abs(sol.v)) <= 0.8;

  // Rays from object tip (ox, yTip)
  const xHit1 = mirrorXAtY(mx, axisY, 74, 7, 'concave', yTip);
  const xHit2 = mx;

  // Ray 1 (parallel -> F) reflected direction
  const dx1 = fx - xHit1;
  const dy1 = axisY - yTip;
  const rawRef1EndX = offScaleLeft ? 44 : isVirtual ? 64 : Math.max(44, Math.min(mx - 20, clampedIx - 34));
  const rawRef1EndY = yTip + (dy1 / dx1) * (rawRef1EndX - xHit1);
  const [ref1EndX, ref1EndY] = clipRayEnd(xHit1, yTip, rawRef1EndX, rawRef1EndY, 38, 602, 46, 280);

  // Ray 2 (to Pole P -> symmetric i=r)
  const slope2 = hPx / (mx - ox);
  const rawRef2EndX = offScaleLeft ? 44 : isVirtual ? 64 : Math.max(44, Math.min(mx - 20, clampedIx - 34));
  const rawRef2EndY = axisY + slope2 * (mx - rawRef2EndX);
  const [ref2EndX, ref2EndY] = clipRayEnd(xHit2, axisY, rawRef2EndX, rawRef2EndY, 38, 602, 46, 280);

  return (
    <LabCanvas showBench={false}>
      <Banner title={`Concave Mirror Image Lab (f = −10 cm, C = −20 cm) | |u| = ${uMag.toFixed(1)} cm`} />
      <rect x="24" y="40" width="592" height="304" rx="14" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.5" />
      <LightDirectionBadge />

      <AxisAndMarkers axisY={axisY} mx={mx} fx={fx} cx={cx} />
      <SphericalMirror mx={mx} axisY={axisY} halfH={74} sag={7} type="concave" />

      {/* Object candle/arrow */}
      <UprightArrow x={ox} yBase={axisY} heightPx={hPx} color="#d97706" label="O" tag={`u=${u.toFixed(1)}`} />

      {/* Ray 1: Parallel to mirror -> through F */}
      <ArrowRay x1={ox} y1={yTip} x2={xHit1} y2={yTip} color="#d97706" width={1.8} />
      <ArrowRay x1={xHit1} y1={yTip} x2={ref1EndX} y2={ref1EndY} color="#0f766e" width={1.8} />

      {/* Ray 2: To Pole P -> symmetric reflection */}
      <ArrowRay x1={ox} y1={yTip} x2={xHit2} y2={axisY} color="#d97706" width={1.8} />
      <ArrowRay x1={xHit2} y1={axisY} x2={ref2EndX} y2={ref2EndY} color="#0284c7" width={1.8} />

      {/* Virtual backward extensions ONLY when u < f */}
      {isVirtual && !sol.atInfinity && (() => {
        const [v1x, v1y] = clipRayEnd(xHit1, yTip, rawIx, axisY - rawImgHPx, 46, 595, 48, 280);
        const [v2x, v2y] = clipRayEnd(xHit2, axisY, rawIx, axisY - rawImgHPx, 46, 595, 48, 280);
        return (
          <>
            <ArrowRay x1={xHit1} y1={yTip} x2={v1x} y2={v1y} color="#6366f1" dashed width={1.6} arrow={false} />
            <ArrowRay x1={xHit2} y1={axisY} x2={v2x} y2={v2y} color="#6366f1" dashed width={1.6} arrow={false} />
          </>
        );
      })()}

      {/* Image arrow (never on screen if virtual) */}
      {inBoundsImg && (
        <UprightArrow
          x={rawIx}
          yBase={axisY}
          heightPx={imgHPx}
          color={isVirtual ? '#6366f1' : '#dc2626'}
          dashed={isVirtual}
          label={isVirtual ? 'Virtual I' : 'Real I'}
          tag={`v=${sol.v.toFixed(1)}`}
        />
      )}

      {/* Sliding screen in bench mode */}
      {preset === 'bench' && screenX > 44 && (
        <g transform={`translate(${screenX}, ${axisY})`}>
          <rect x="-3.5" y="-58" width="7" height="116" rx="2" fill="#e2e8f0" stroke="#334155" strokeWidth="1.2" />
          <text x="0" y="-63" textAnchor="middle" className="fill-slate-600 text-[8px] font-bold">
            Screen ({screenDist.toFixed(1)} cm)
          </text>
          {screenSharp && (
            <circle cx="0" cy={Math.max(-48, Math.min(48, -imgHPx * 0.5))} r="4" fill="#dc2626" />
          )}
        </g>
      )}

      {/* Status footer */}
      <g transform="translate(36, 288)">
        <rect x="0" y="0" width="568" height="44" rx="8" fill={sol.atInfinity ? '#fef3c7' : isVirtual ? '#eef2ff' : '#f8fafc'} stroke="#cbd5e1" />
        <text x="14" y="17" className="fill-slate-800 text-[10px] font-bold">
          {caseText}
        </text>
        <text x="14" y="34" className="fill-slate-600 text-[8.5px] font-mono">
          {sol.atInfinity
            ? 'u = −10.0 cm, f = −10.0 cm → v = ∞ (Parallel Reflected Rays)'
            : `u = ${u.toFixed(1)} cm | v = ${sol.v.toFixed(1)} cm | m = ${sol.m.toFixed(2)}${offScaleLeft ? ' (off-scale left)' : offScaleRight ? ' (off-scale right)' : ''}${screenSharp ? ' | Crisp on screen!' : ''}`}
        </text>
      </g>
    </LabCanvas>
  );
}

// =====================================================================
// CH09-SIM-08: Concave Mirror Ray Diagram Challenge (Activity 9.4, Fig. 9.7)
// =====================================================================
const PUZZLE_CASES = {
  beyond_c: { uMag: 28, answer: 'diminished', label: 'Real, Inverted, Diminished' },
  at_c: { uMag: 20, answer: 'same', label: 'Real, Inverted, Same Size' },
  between_cf: { uMag: 15.5, answer: 'enlarged_real', label: 'Real, Inverted, Enlarged' },
  inside_f: { uMag: 6, answer: 'virtual', label: 'Virtual, Erect, Enlarged' },
};

const RAY_PAIR_OPTIONS = [
  { id: 'parallel', label: 'Parallel → F' },
  { id: 'focus', label: 'Through F → Parallel' },
  { id: 'centre', label: 'Through C → Retraces' },
  { id: 'pole', label: 'To Pole P → ∠i = ∠r' },
];

export function Sim08ConcaveRayPuzzle({ preset = 'beyond_c' }) {
  const [selectedRays, setSelectedRays] = useState(['parallel', 'pole']);
  const [guess, setGuess] = useState(null);

  const cfg = PUZZLE_CASES[preset] || PUZZLE_CASES.beyond_c;
  const f = -10;
  const u = -cfg.uMag;
  const sol = solveMirror(u, f);
  const mx = 412;
  const axisY = 184;
  const scale = 10;
  const fx = mx - 10 * scale;
  const cx = mx - 20 * scale;
  const ox = mx + u * scale;
  const hPx = 18;
  const yTip = axisY - hPx;
  const ix = mx + sol.v * scale;
  const imgHPx = sol.m * hPx;
  const iyTip = axisY - imgHPx;
  const isVirtual = sol.v > 0;

  function toggleRay(id) {
    setSelectedRays((prev) => {
      if (prev.includes(id)) return prev.length > 1 ? prev.filter((r) => r !== id) : prev;
      return prev.length >= 2 ? [prev[1], id] : [...prev, id];
    });
  }

  return (
    <LabCanvas showBench={false}>
      <Banner title="Activity 9.4 / Fig. 9.7: Choose 2 Principal Rays to Locate &amp; Classify the Image" />
      <rect x="24" y="40" width="592" height="304" rx="14" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.5" />

      {/* Ray tool buttons */}
      <g transform="translate(36, 48)">
        {RAY_PAIR_OPTIONS.map((r, idx) => {
          const active = selectedRays.includes(r.id);
          return (
            <g key={r.id} transform={`translate(${idx * 143}, 0)`} onClick={() => toggleRay(r.id)} style={{ cursor: 'pointer' }}>
              <rect x="0" y="0" width="138" height="22" rx="6" fill={active ? '#0f766e' : '#f1f5f9'} stroke="#cbd5e1" />
              <text x="69" y="14.5" textAnchor="middle" className={`text-[8px] font-bold ${active ? 'fill-white' : 'fill-slate-700'}`}>
                {active ? '✓ ' : '+ '}
                {r.label}
              </text>
            </g>
          );
        })}
      </g>

      <AxisAndMarkers axisY={axisY} mx={mx} fx={fx} cx={cx} />
      <SphericalMirror mx={mx} axisY={axisY} halfH={84} sag={7} type="concave" />
      <UprightArrow x={ox} yBase={axisY} heightPx={hPx} color="#d97706" label="Object" />

      {/* Draw selected rays */}
      {selectedRays.includes('parallel') && (() => {
        const xHit = mirrorXAtY(mx, axisY, 84, 7, 'concave', yTip);
        const farX = isVirtual ? 65 : Math.max(46, ix - 22);
        const t = (farX - xHit) / (fx - xHit);
        const [endX, endY] = clipRayEnd(xHit, yTip, farX, yTip + (axisY - yTip) * t, 38, 602, 74, 282);
        return (
          <g>
            <ArrowRay x1={ox} y1={yTip} x2={xHit} y2={yTip} color="#d97706" width={1.8} />
            <ArrowRay x1={xHit} y1={yTip} x2={endX} y2={endY} color="#0f766e" width={1.8} />
            {isVirtual && <ArrowRay x1={xHit} y1={yTip} x2={ix} y2={iyTip} color="#6366f1" dashed width={1.6} arrow={false} />}
          </g>
        );
      })()}

      {selectedRays.includes('focus') && (() => {
        const slope = (axisY - yTip) / (fx - ox);
        const yHit = yTip + slope * (mx - ox);
        const xHit = mirrorXAtY(mx, axisY, 84, 7, 'concave', yHit);
        const endX = isVirtual ? 65 : Math.max(46, ix - 22);
        return (
          <g>
            <ArrowRay x1={ox} y1={yTip} x2={xHit} y2={yHit} color="#d97706" width={1.8} />
            <ArrowRay x1={xHit} y1={yHit} x2={endX} y2={yHit} color="#0284c7" width={1.8} />
            {isVirtual && <ArrowRay x1={xHit} y1={yHit} x2={ix} y2={iyTip} color="#6366f1" dashed width={1.6} arrow={false} />}
          </g>
        );
      })()}

      {selectedRays.includes('centre') && (() => {
        const dx = ox - cx;
        if (Math.abs(dx) < 1) {
          // At C: ray through C is vertical and does not strike the mirror
          return (
            <g>
              <line x1={cx} y1={yTip - 10} x2={cx} y2={axisY + 24} stroke="#7c3aed" strokeWidth="1.4" strokeDasharray="3 3" />
              <text x={cx} y={yTip - 16} textAnchor="middle" className="fill-purple-700 text-[8px] font-bold">
                At C: perpendicular to axis (pick Parallel/F/Pole)
              </text>
            </g>
          );
        }
        const dy = yTip - axisY;
        const yHit = axisY + (dy / dx) * (mx - cx);
        const xHit = mirrorXAtY(mx, axisY, 84, 7, 'concave', yHit);
        const farX = isVirtual ? 65 : Math.max(46, Math.min(cx, ix - 16));
        const farY = axisY + ((yHit - axisY) / (xHit - cx)) * (farX - cx);
        const [endX, endY] = clipRayEnd(xHit, yHit, farX, farY, 38, 602, 74, 282);
        return (
          <g>
            <ArrowRay x1={ox} y1={yTip} x2={xHit} y2={yHit} color="#d97706" width={1.8} />
            <ArrowRay x1={xHit} y1={yHit} x2={endX} y2={endY} color="#7c3aed" width={1.8} />
            {isVirtual && <ArrowRay x1={xHit} y1={yHit} x2={ix} y2={iyTip} color="#6366f1" dashed width={1.6} arrow={false} />}
          </g>
        );
      })()}

      {selectedRays.includes('pole') && (() => {
        const slope = hPx / (mx - ox);
        const farX = isVirtual ? 65 : Math.max(46, ix - 22);
        const [endX, endY] = clipRayEnd(mx, axisY, farX, axisY + slope * (mx - farX), 38, 602, 74, 282);
        return (
          <g>
            <ArrowRay x1={ox} y1={yTip} x2={mx} y2={axisY} color="#d97706" width={1.8} />
            <ArrowRay x1={mx} y1={axisY} x2={endX} y2={endY} color="#16a34a" width={1.8} />
            {isVirtual && <ArrowRay x1={mx} y1={axisY} x2={ix} y2={iyTip} color="#6366f1" dashed width={1.6} arrow={false} />}
          </g>
        );
      })()}

      {/* Located Image when 2 rays drawn */}
      {selectedRays.length >= 2 && (
        <UprightArrow
          x={ix}
          yBase={axisY}
          heightPx={imgHPx}
          color={isVirtual ? '#6366f1' : '#dc2626'}
          dashed={isVirtual}
          label={isVirtual ? 'Virtual I' : 'Real I'}
        />
      )}

      {/* Classification Quiz inside bottom of canvas */}
      <g transform="translate(36, 286)">
        {Object.entries(PUZZLE_CASES).map(([key, item], idx) => {
          const active = guess === item.answer;
          const ok = item.answer === cfg.answer;
          return (
            <g key={key} transform={`translate(${idx * 143}, 0)`} onClick={() => setGuess(item.answer)} style={{ cursor: 'pointer' }}>
              <rect x="0" y="0" width="138" height="24" rx="6" fill={active ? (ok ? '#0f766e' : '#dc2626') : '#f8fafc'} stroke="#cbd5e1" />
              <text x="69" y="15" textAnchor="middle" className={`text-[7.5px] font-bold ${active ? 'fill-white' : 'fill-slate-700'}`}>
                {item.label}
              </text>
            </g>
          );
        })}
      </g>
      <text x="320" y="332" textAnchor="middle" className="fill-slate-600 text-[9px] font-semibold">
        {guess === cfg.answer
          ? `Correct! ${cfg.label}. (${isVirtual ? 'Located by dashed backward extensions' : 'Located by solid ray intersection'})`
          : guess
            ? 'Check the intersection/extension size and orientation, then try again.'
            : 'Pick any 2 rays above, observe where they meet, then classify the image.'}
      </text>
    </LabCanvas>
  );
}

// =====================================================================
// CH09-SIM-09: Convex Mirror Pencil Lab (Activity 9.5, Fig. 9.8, Table 9.2)
// =====================================================================
export function Sim09ConvexMirrorPencil({ preset = 'bench', values = {} }) {
  const f = 12; // +12 cm behind mirror
  const mx = 390;
  const axisY = 186;
  const scale = 10.5;
  const fx = mx + f * scale;
  const cx = mx + 2 * f * scale;
  const hPx = 46;

  if (preset === 'at_inf') {
    return (
      <LabCanvas showBench={false}>
        <Banner title="Table 9.2 (1): Object at Infinity → Virtual, Erect, Point-Sized Image at F" />
        <rect x="24" y="40" width="592" height="304" rx="14" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.5" />
        <LightDirectionBadge />
        <AxisAndMarkers axisY={axisY} mx={mx} fx={fx} cx={cx} fBehind />
        <SphericalMirror mx={mx} axisY={axisY} halfH={74} sag={7} type="convex" />
        {[-52, -26, 26, 52].map((dy) => {
          const yHit = axisY + dy;
          const xHit = mirrorXAtY(mx, axisY, 74, 7, 'convex', yHit);
          const tEnd = (70 - xHit) / (xHit - fx);
          const [endX, endY] = clipRayEnd(xHit, yHit, 70, yHit + (yHit - axisY) * tEnd, 38, 602, 46, 282);
          return (
            <g key={dy}>
              <ArrowRay x1={54} y1={yHit} x2={xHit} y2={yHit} color="#d97706" width={1.9} />
              <ArrowRay x1={xHit} y1={yHit} x2={endX} y2={endY} color="#0f766e" width={1.9} />
              <ArrowRay x1={xHit} y1={yHit} x2={fx} y2={axisY} color="#6366f1" dashed width={1.5} arrow={false} />
            </g>
          );
        })}
        <circle cx={fx} cy={axisY} r="4.5" fill="#6366f1" />
        <text x="320" y="316" textAnchor="middle" className="fill-indigo-800 text-[10px] font-bold">
          Virtual, Erect, Point-Sized Image at F (Behind Mirror) — Cannot Be Projected on a Screen
        </text>
      </LabCanvas>
    );
  }

  const uMag = values.objDist ?? 12;
  const u = -uMag;
  const sol = solveMirror(u, f); // v = 12*uMag / (uMag + 12) > 0, 0 < m < 1
  const ox = mx + u * scale;
  const ix = mx + sol.v * scale;
  const imgHPx = sol.m * hPx;
  const yTip = axisY - hPx;

  const xHit1 = mirrorXAtY(mx, axisY, 74, 7, 'convex', yTip);
  const tRef1 = (68 - xHit1) / (xHit1 - fx);
  const rawRef1Y = yTip + (yTip - axisY) * tRef1;
  const [ref1EndX, ref1EndY] = clipRayEnd(xHit1, yTip, 68, rawRef1Y, 38, 602, 46, 280);

  // Ray toward C
  const slopeC = (axisY - yTip) / (cx - ox);
  const yHitC = yTip + slopeC * (mx - ox);
  const xHitC = mirrorXAtY(mx, axisY, 74, 7, 'convex', yHitC);

  return (
    <LabCanvas showBench={false}>
      <Banner title="Activity 9.5 / Table 9.2: Convex Mirror Always Forms Virtual, Erect, Diminished Image" />
      <rect x="24" y="40" width="592" height="304" rx="14" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.5" />
      <LightDirectionBadge />
      <AxisAndMarkers axisY={axisY} mx={mx} fx={fx} cx={cx} fBehind />
      <SphericalMirror mx={mx} axisY={axisY} halfH={74} sag={7} type="convex" />

      {/* Upright Pencil (Object) */}
      <g>
        <rect x={ox - 3.5} y={yTip + 10} width="7" height={hPx - 10} fill="#f59e0b" stroke="#b45309" strokeWidth="1" />
        <polygon points={`${ox},${yTip} ${ox - 3.5},${yTip + 10} ${ox + 3.5},${yTip + 10}`} fill="#fde68a" stroke="#b45309" strokeWidth="1" />
        <text x={ox} y={yTip - 7} textAnchor="middle" className="fill-amber-800 text-[9px] font-bold">
          Pencil (u=−{uMag})
        </text>
      </g>

      {/* Parallel ray -> diverges from F */}
      <ArrowRay x1={ox} y1={yTip} x2={xHit1} y2={yTip} color="#d97706" width={1.8} />
      <ArrowRay x1={xHit1} y1={yTip} x2={ref1EndX} y2={ref1EndY} color="#0f766e" width={1.8} />
      <ArrowRay x1={xHit1} y1={yTip} x2={fx} y2={axisY} color="#6366f1" dashed width={1.5} arrow={false} />

      {/* Ray toward C -> retraces */}
      {(() => {
        const [retX, retY] = clipRayEnd(xHitC, yHitC, ox - 28, yTip - slopeC * 28, 38, 602, 46, 282);
        const [dashCX, dashCY] = clipRayEnd(xHitC, yHitC, cx, axisY, 38, 606, 46, 282);
        return (
          <>
            <ArrowRay x1={ox} y1={yTip} x2={xHitC} y2={yHitC} color="#d97706" width={1.8} />
            <ArrowRay x1={xHitC} y1={yHitC} x2={retX} y2={retY} color="#0284c7" width={1.8} />
            <ArrowRay x1={xHitC} y1={yHitC} x2={dashCX} y2={dashCY} color="#6366f1" dashed width={1.5} arrow={false} />
          </>
        );
      })()}

      {/* Convex virtual image between P & F */}
      <UprightArrow x={ix} yBase={axisY} heightPx={imgHPx} color="#6366f1" dashed label="Image" tag={`v=+${sol.v.toFixed(1)}`} />

      {/* Compare with plane mirror ghost */}
      {preset === 'compare_plane' && (
        <g opacity="0.55">
          <UprightArrow
            x={Math.min(595, mx + uMag * scale)}
            yBase={axisY}
            heightPx={hPx}
            color="#64748b"
            dashed
            label="Plane Mirror Image"
          />
        </g>
      )}

      <g transform="translate(36, 288)">
        <rect x="0" y="0" width="568" height="42" rx="8" fill="#eef2ff" stroke="#c7d2fe" />
        <text x="14" y="17" className="fill-indigo-900 text-[10px] font-bold">
          Between P and F: Virtual, Erect, Diminished | m = +{sol.m.toFixed(2)} (Always &lt; 1 for Real Objects)
        </text>
        <text x="14" y="33" className="fill-indigo-700 text-[8.5px]">
          {preset === 'compare_plane'
            ? 'Unlike a plane mirror (same size, |v| = |u|), a convex mirror shrinks the image closer to P between P & F.'
            : 'Moving the pencil farther away shrinks the image further and shifts it closer to F (never inverted, never enlarged).'}
        </text>
      </g>
    </LabCanvas>
  );
}

// =====================================================================
// CH09-SIM-10: Rear-view Mirror Field of View (Activity 9.6)
// =====================================================================
export function Sim10RearViewField({ preset = 'convex', values = {} }) {
  const apertureMm = values.aperture ?? 50;
  const halfH = 18 + (apertureMm - 30) * 0.55; // 18..45 px
  const mx = 485;
  const axisY = 176;
  const eyeX = 320;
  const eyeY = 236;

  // Normal tilt angle at top and bottom edges
  const tiltDeg = preset === 'convex' ? 14 : preset === 'concave' ? -13 : 0;
  const sag = preset === 'plane' ? 0 : 7;

  const yTop = axisY - halfH;
  const yBot = axisY + halfH;
  const xTop = preset === 'plane' ? mx : mirrorXAtY(mx, axisY, halfH, sag, preset, yTop);
  const xBot = preset === 'plane' ? mx : mirrorXAtY(mx, axisY, halfH, sag, preset, yBot);

  function reflectFromEdge(ex, ey, hx, hy, normalAngleDeg) {
    const a = normalAngleDeg * DEG;
    const nx = -Math.cos(a);
    const ny = Math.sin(a);
    const vx = hx - ex;
    const vy = hy - ey;
    const vLen = Math.hypot(vx, vy);
    const ux = vx / vLen;
    const uy = vy / vLen;
    const dot = ux * nx + uy * ny;
    const rx = ux - 2 * dot * nx;
    const ry = uy - 2 * dot * ny;
    const [endX, endY] = clipRayEnd(hx, hy, hx + rx * 600, hy + ry * 600, 72, 600, 46, 282);
    // Angle of outgoing scene direction (-rx, -ry) -> reflected ray travels in (rx, ry) with rx < 0
    const thetaFromLeft = Math.atan2(ry, -rx);
    return [endX, endY, thetaFromLeft];
  }

  // Top normal for convex tilts upward-left (-tiltDeg in SVG y-down!), bottom normal tilts downward-left (+tiltDeg)
  const topHit = reflectFromEdge(eyeX, eyeY, xTop, yTop, -tiltDeg);
  const botHit = reflectFromEdge(eyeX, eyeY, xBot, yBot, tiltDeg);

  const fovDeg = Math.abs((topHit[2] - botHit[2]) / DEG);

  return (
    <LabCanvas showBench={false}>
      <Banner title={`Activity 9.6: Field of View Comparison (${preset.toUpperCase()} Mirror, Width = ${apertureMm} mm)`} />
      <rect x="24" y="40" width="592" height="304" rx="14" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.5" />

      {/* Distant traffic / trees scene on left */}
      {[
        { y: 78, label: 'Tree', color: '#16a34a' },
        { y: 146, label: 'Car', color: '#0284c7' },
        { y: 214, label: 'Sign', color: '#d97706' },
      ].map((obj) => {
        const minY = Math.min(topHit[1], botHit[1]);
        const maxY = Math.max(topHit[1], botHit[1]);
        const visible = obj.y >= minY && obj.y <= maxY;
        return (
          <g key={obj.label} opacity={visible ? 1 : 0.25}>
            <rect x="44" y={obj.y - 16} width="32" height="32" rx="6" fill={obj.color} fillOpacity="0.18" stroke={obj.color} strokeWidth="1.5" />
            <text x="60" y={obj.y + 4} textAnchor="middle" className="text-[8.5px] font-bold" fill={obj.color}>
              {obj.label}
            </text>
          </g>
        );
      })}

      {/* Field of view shaded cone */}
      <polygon
        points={`${xTop},${yTop} ${topHit[0]},${topHit[1]} ${botHit[0]},${botHit[1]} ${xBot},${yBot}`}
        fill={preset === 'convex' ? '#0f766e' : preset === 'plane' ? '#0284c7' : '#d97706'}
        fillOpacity="0.12"
      />

      {/* Scene -> Mirror -> Eye rays */}
      <ArrowRay x1={topHit[0]} y1={topHit[1]} x2={xTop} y2={yTop} color="#d97706" width={1.8} />
      <ArrowRay x1={xTop} y1={yTop} x2={eyeX} y2={eyeY} color="#0f766e" width={1.8} />
      <ArrowRay x1={botHit[0]} y1={botHit[1]} x2={xBot} y2={yBot} color="#d97706" width={1.8} />
      <ArrowRay x1={xBot} y1={yBot} x2={eyeX} y2={eyeY} color="#0f766e" width={1.8} />

      {/* Mirror */}
      {preset === 'plane' ? (
        <g>
          <line x1={mx} y1={yTop} x2={mx} y2={yBot} stroke="#0f766e" strokeWidth="3.5" />
          {Array.from({ length: Math.floor((yBot - yTop) / 10) }, (_, i) => (
            <line key={i} x1={mx + 2} y1={yTop + 4 + i * 10} x2={mx + 8} y2={yTop + i * 10} stroke="#64748b" strokeWidth="1.2" />
          ))}
        </g>
      ) : (
        <SphericalMirror mx={mx} axisY={axisY} halfH={halfH} sag={sag} type={preset} />
      )}

      {/* Observer Eye */}
      <EyeIcon x={eyeX} y={eyeY} lookLeft={false} />
      <text x={eyeX} y={eyeY + 18} textAnchor="middle" className="fill-slate-700 text-[8.5px] font-bold">
        Driver Eye (Fixed)
      </text>

      {/* Summary bar */}
      <g transform="translate(36, 288)">
        <rect x="0" y="0" width="568" height="42" rx="8" fill="#f8fafc" stroke="#cbd5e1" />
        <text x="14" y="17" className="fill-slate-800 text-[10px] font-bold">
          {preset === 'convex'
            ? `Convex Mirror: Widest Field of View (~${fovDeg.toFixed(0)}° cone) + Always Erect Diminished Image`
            : preset === 'plane'
              ? `Plane Mirror: Narrower Field of View (~${fovDeg.toFixed(0)}° cone) for Equal Aperture (${apertureMm} mm)`
              : `Concave Mirror: Rays Converge/Cross Over (~${fovDeg.toFixed(0)}° cone); Distant Objects Invert — Unsuitable`}
        </text>
        <text x="14" y="33" className="fill-slate-600 text-[8.5px]">
          Increasing mirror aperture widens view for any mirror, while outward convex curvature provides wider coverage for same width.
        </text>
      </g>
    </LabCanvas>
  );
}

// =====================================================================
// CH09-SIM-11: Mirror Applications Designer
// =====================================================================
const APP_SPECS = {
  headlamp: { best: 'concave', idealU: 12, title: 'Car Headlamp / Torch (Bulb Near F → Parallel Beam)' },
  shaving: { best: 'concave', idealU: 6, title: 'Shaving / Dentist Mirror (Inside F → Magnified Erect)' },
  solar: { best: 'concave', idealU: 999, title: 'Virtual Solar Furnace (Parallel Rays → Converge at F)' },
  rearview: { best: 'convex', idealU: 20, title: 'Vehicle Rear-View Mirror (Convex → Wide Erect View)' },
};

export function Sim11MirrorApplications({ preset = 'headlamp', values = {} }) {
  const [chosenMirror, setChosenMirror] = useState(null);
  const spec = APP_SPECS[preset] || APP_SPECS.headlamp;
  const activeMirror = chosenMirror || spec.best;
  const fMag = 12;
  const mx = 430;
  const axisY = 184;
  const scale = 10;
  const fx = activeMirror === 'concave' ? mx - fMag * scale : mx + fMag * scale;
  const sourceDist = values.sourcePos ?? 12;
  const sx = mx - sourceDist * scale;
  const isOptimal = activeMirror === spec.best;

  return (
    <LabCanvas showBench={false}>
      <Banner title={spec.title} />
      <rect x="24" y="40" width="592" height="304" rx="14" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.5" />

      {/* Mirror Type Designer Toggle */}
      <g transform="translate(36, 48)">
        <text x="0" y="14" className="fill-slate-700 text-[9.5px] font-bold">
          Choose Mirror Type:
        </text>
        {['concave', 'convex'].map((mType, idx) => {
          const active = activeMirror === mType;
          return (
            <g key={mType} transform={`translate(${120 + idx * 124}, 0)`} onClick={() => setChosenMirror(mType)} style={{ cursor: 'pointer' }}>
              <rect x="0" y="0" width="116" height="22" rx="6" fill={active ? '#0f766e' : '#f1f5f9'} stroke="#cbd5e1" />
              <text x="58" y="14.5" textAnchor="middle" className={`text-[9px] font-bold ${active ? 'fill-white' : 'fill-slate-700'}`}>
                {mType === 'concave' ? 'Concave Mirror' : 'Convex Mirror'}
              </text>
            </g>
          );
        })}
        <rect x="380" y="0" width="188" height="22" rx="6" fill={isOptimal ? '#f0fdf4' : '#fef2f2'} stroke={isOptimal ? '#16a34a' : '#dc2626'} />
        <text x="474" y="14.5" textAnchor="middle" className={`text-[8.5px] font-bold ${isOptimal ? 'fill-emerald-800' : 'fill-red-700'}`}>
          {isOptimal ? `✓ Optimal (${spec.best})` : `✗ Try ${spec.best} mirror`}
        </text>
      </g>

      <AxisAndMarkers axisY={axisY} mx={mx} fx={fx} cx={activeMirror === 'concave' ? mx - 240 : mx + 240} fBehind={activeMirror === 'convex'} showC={false} />
      <SphericalMirror mx={mx} axisY={axisY} halfH={72} sag={7} type={activeMirror} />

      {preset === 'headlamp' && (
        <g>
          <circle cx={sx} cy={axisY} r="9" fill="#fde047" stroke="#d97706" strokeWidth="2" />
          <text x={sx} y={axisY + 22} textAnchor="middle" className="fill-amber-800 text-[8.5px] font-bold">
            Bulb ({sourceDist} cm)
          </text>
          {[-50, -25, 25, 50].map((dy) => {
            const yHit = axisY + dy;
            const xHit = mirrorXAtY(mx, axisY, 72, 7, activeMirror, yHit);
            const fSigned = activeMirror === 'concave' ? -fMag : fMag;
            const sol = solveMirror(-sourceDist, fSigned);
            let farY = yHit;
            if (!sol.atInfinity) {
              const targetX = mx + sol.v * scale;
              farY = yHit + ((axisY - yHit) / (targetX - xHit)) * (52 - xHit);
            }
            const [refEndX, refEndY] = clipRayEnd(xHit, yHit, 52, farY, 38, 602, 74, 284);
            return (
              <g key={dy}>
                <ArrowRay x1={sx} y1={axisY} x2={xHit} y2={yHit} color="#f59e0b" width={1.8} />
                <ArrowRay x1={xHit} y1={yHit} x2={refEndX} y2={refEndY} color="#0f766e" width={1.9} />
              </g>
            );
          })}
        </g>
      )}

      {preset === 'shaving' && (
        <g>
          <UprightArrow x={sx} yBase={axisY} heightPx={34} color="#d97706" label={`Face/Tooth (${sourceDist} cm)`} />
          {(() => {
            const fSigned = activeMirror === 'concave' ? -fMag : fMag;
            const sol = solveMirror(-sourceDist, fSigned);
            const [r1x, r1y] = clipRayEnd(mx, axisY - 34, 60, axisY - 34 + ((axisY - (axisY - 34)) / (fx - mx)) * (60 - mx), 38, 602, 74, 284);
            if (sol.atInfinity) {
              const slopePole = 34 / (mx - sx);
              const [p2x, p2y] = clipRayEnd(mx, axisY, 60, axisY + slopePole * (mx - 60), 38, 602, 74, 284);
              return (
                <>
                  <ArrowRay x1={sx} y1={axisY - 34} x2={mx} y2={axisY - 34} color="#d97706" width={1.7} />
                  <ArrowRay x1={mx} y1={axisY - 34} x2={r1x} y2={r1y} color="#0f766e" width={1.7} />
                  <ArrowRay x1={sx} y1={axisY - 34} x2={mx} y2={axisY} color="#d97706" width={1.7} />
                  <ArrowRay x1={mx} y1={axisY} x2={p2x} y2={p2y} color="#0284c7" width={1.7} />
                </>
              );
            }
            const rawIx = mx + sol.v * scale;
            const inBounds = rawIx >= 46 && rawIx <= 592;
            const imgH = Math.max(-78, Math.min(78, sol.m * 34));
            const isVirt = sol.v > 0;
            const [vx, vy] = clipRayEnd(mx, axisY - 34, rawIx, axisY - sol.m * 34, 46, 595, 74, 284);
            return (
              <>
                <ArrowRay x1={sx} y1={axisY - 34} x2={mx} y2={axisY - 34} color="#d97706" width={1.7} />
                <ArrowRay x1={mx} y1={axisY - 34} x2={r1x} y2={r1y} color="#0f766e" width={1.7} />
                {isVirt && <ArrowRay x1={mx} y1={axisY - 34} x2={vx} y2={vy} color="#6366f1" dashed arrow={false} />}
                {inBounds && (
                  <UprightArrow x={rawIx} yBase={axisY} heightPx={imgH} color={isVirt ? '#6366f1' : '#dc2626'} dashed={isVirt} label={isVirt ? 'Erect View' : 'Inverted'} />
                )}
              </>
            );
          })()}
        </g>
      )}

      {preset === 'solar' && (
        <g>
          {[-52, -26, 26, 52].map((dy) => {
            const yHit = axisY + dy;
            const xHit = mirrorXAtY(mx, axisY, 72, 7, activeMirror, yHit);
            const t = (75 - xHit) / (activeMirror === 'concave' ? fx - xHit : xHit - fx);
            const rawEndY = activeMirror === 'concave' ? yHit + (axisY - yHit) * t : yHit + (yHit - axisY) * t;
            const [endX, endY] = clipRayEnd(xHit, yHit, 75, rawEndY, 38, 602, 74, 284);
            return (
              <g key={dy}>
                <ArrowRay x1={52} y1={yHit} x2={xHit} y2={yHit} color="#f59e0b" width={1.9} />
                <ArrowRay x1={xHit} y1={yHit} x2={endX} y2={endY} color="#dc2626" width={1.9} />
              </g>
            );
          })}
          {activeMirror === 'concave' && (
            <circle cx={fx} cy={axisY} r="8" fill="#f97316" fillOpacity="0.4" stroke="#dc2626" strokeWidth="1.5" />
          )}
        </g>
      )}

      {preset === 'rearview' && (
        <g>
          <UprightArrow x={135} yBase={axisY} heightPx={44} color="#d97706" label="Vehicle" />
          {(() => {
            const fSigned = activeMirror === 'concave' ? -fMag : fMag;
            const sol = solveMirror(-26, fSigned);
            const ix = Math.max(46, Math.min(592, mx + sol.v * scale));
            const imgH = sol.m * 44;
            const isVirt = sol.v > 0;
            const [r1x, r1y] = clipRayEnd(mx, axisY - 44, 65, axisY - 44 + ((axisY - (axisY - 44)) / (fx - mx)) * (65 - mx), 38, 602, 74, 284);
            return (
              <>
                <ArrowRay x1={135} y1={axisY - 44} x2={mx} y2={axisY - 44} color="#d97706" width={1.7} />
                <ArrowRay x1={mx} y1={axisY - 44} x2={r1x} y2={r1y} color="#0f766e" width={1.7} />
                {isVirt && <ArrowRay x1={mx} y1={axisY - 44} x2={ix} y2={axisY - imgH} color="#6366f1" dashed arrow={false} />}
                <UprightArrow x={ix} yBase={axisY} heightPx={imgH} color={isVirt ? '#6366f1' : '#dc2626'} dashed={isVirt} label={isVirt ? 'Erect View' : 'Inverted'} />
              </>
            );
          })()}
        </g>
      )}

      <g transform="translate(36, 290)">
        <rect x="0" y="0" width="568" height="40" rx="8" fill="#f8fafc" stroke="#cbd5e1" />
        <text x="14" y="17" className="fill-slate-800 text-[9.5px] font-bold">
          {preset === 'headlamp'
            ? sourceDist === fMag && activeMirror === 'concave'
              ? 'Bulb at Focus F (12 cm): Paraxial concave reflector collimates a strong parallel forward beam!'
              : 'Place bulb at F (12 cm) of a concave mirror for parallel collimation.'
            : preset === 'shaving'
              ? activeMirror === 'concave' && sourceDist < fMag
                ? `Object inside F (${sourceDist} < ${fMag} cm): Enlarged, erect virtual image!`
                : 'Move inside F (< 12 cm) of a concave mirror to get an enlarged erect image.'
              : preset === 'solar'
                ? 'Virtual concentration only: Concave mirror brings parallel rays together at real focus F.'
                : 'Convex mirror always gives an erect, diminished image over a wide field of view.'}
        </text>
        <text x="14" y="32" className="fill-slate-500 text-[8.5px]">
          Simplified paraxial model (virtual demonstrations only).
        </text>
      </g>
    </LabCanvas>
  );
}

// =====================================================================
// CH09-SIM-12: Mirror Formula, Sign Convention & Magnification Lab
// =====================================================================
const CHALLENGE_BANK = [
  { id: 'ex91', label: 'Ex 9.1 (Convex)', type: 'convex', u: -5.0, f: 1.5, h: 1.0, unit: 'm', vAns: 1.15, mAns: 0.23, choicesV: ['+1.15 m', '−1.15 m', '+2.14 m'] },
  { id: 'ex92', label: 'Ex 9.2 (Concave)', type: 'concave', u: -25.0, f: -15.0, h: 4.0, unit: 'cm', vAns: -37.5, mAns: -1.5, choicesV: ['−37.5 cm', '+37.5 cm', '−9.4 cm'] },
  { id: 'at_c', label: 'u = −30, f = −15', type: 'concave', u: -30.0, f: -15.0, h: 3.0, unit: 'cm', vAns: -30.0, mAns: -1.0, choicesV: ['−30.0 cm', '+30.0 cm', '−10.0 cm'] },
  { id: 'virt', label: 'u = −10, f = −15', type: 'concave', u: -10.0, f: -15.0, h: 2.0, unit: 'cm', vAns: 30.0, mAns: 3.0, choicesV: ['+30.0 cm', '−30.0 cm', '−6.0 cm'] },
];

export function Sim12MirrorFormulaLab({ preset = 'explore', values = {} }) {
  const [mirrorType, setMirrorType] = useState('concave');
  const [challengeIdx, setChallengeIdx] = useState(0);
  const [signGuess, setSignGuess] = useState(null);
  const [vGuess, setVGuess] = useState(null);
  const [showRays, setShowRays] = useState(true);

  const isChallenge = preset === 'challenge';
  const chItem = CHALLENGE_BANK[challengeIdx % CHALLENGE_BANK.length];

  let activeType = mirrorType;
  let u = -(values.uMag ?? 25);
  let f = mirrorType === 'concave' ? -(values.fMag ?? 15) : (values.fMag ?? 15);
  let h = values.objH ?? 4;
  let unit = 'cm';

  if (preset === 'ex91') {
    activeType = 'convex';
    u = -5.0;
    f = 1.5;
    h = 1.0;
    unit = 'm';
  } else if (preset === 'ex92') {
    activeType = 'concave';
    u = -25.0;
    f = -15.0;
    h = 4.0;
    unit = 'cm';
  } else if (isChallenge) {
    activeType = chItem.type;
    u = chItem.u;
    f = chItem.f;
    h = chItem.h;
    unit = chItem.unit;
  }

  const sol = solveMirror(u, f);
  const hPrime = sol.atInfinity ? Infinity : sol.m * h;

  const mx = 350;
  const axisY = 186;
  const scaleX = unit === 'm' ? 38 : 6.2;
  const scaleY = unit === 'm' ? 28 : 8.5;
  const ox = Math.max(46, mx + u * scaleX);
  const fx = mx + f * scaleX;
  const cx = mx + 2 * f * scaleX;
  const rawIx = sol.atInfinity ? 999 : mx + sol.v * scaleX;
  const inBoundsImg = !sol.atInfinity && rawIx >= 46 && rawIx <= 595;
  const ix = Math.max(46, Math.min(595, rawIx));
  const hPx = Math.min(54, h * scaleY);
  const imgHPx = sol.atInfinity ? 0 : Math.max(-68, Math.min(68, sol.m * hPx));
  const isVirt = !sol.atInfinity && sol.v > 0;

  const ray1TargetX = sol.atInfinity ? 60 : isVirt ? 64 : Math.max(46, ix - 22);
  const ray1TargetY = axisY - hPx + ((axisY - (axisY - hPx)) / (fx - mx)) * (ray1TargetX - mx);
  const [r1EndX, r1EndY] = clipRayEnd(mx, axisY - hPx, ray1TargetX, ray1TargetY, 38, 602, 46, 264);

  const ray2TargetX = sol.atInfinity ? 60 : isVirt ? 64 : Math.max(46, ix - 22);
  const ray2TargetY = axisY + (hPx / (mx - ox)) * (mx - ray2TargetX);
  const [r2EndX, r2EndY] = clipRayEnd(mx, axisY, ray2TargetX, ray2TargetY, 38, 602, 46, 264);

  return (
    <LabCanvas showBench={false}>
      <Banner
        title={
          isChallenge
            ? `Challenge ${challengeIdx + 1}/4 (${chItem.label}): Assign Sign of f & Solve v, m = −v/u`
            : `New Cartesian Mirror Formula: 1/f = 1/v + 1/u  |  m = h′/h = −v/u (${activeType === 'concave' ? 'Concave f < 0' : 'Convex f > 0'})`
        }
      />
      <rect x="24" y="40" width="592" height="304" rx="14" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.5" />

      {/* Top interactive bar */}
      <g transform="translate(36, 46)">
        {preset === 'explore' && (
          <>
            {['concave', 'convex'].map((t, idx) => (
              <g key={t} transform={`translate(${idx * 116}, 0)`} onClick={() => setMirrorType(t)} style={{ cursor: 'pointer' }}>
                <rect x="0" y="0" width="110" height="22" rx="6" fill={mirrorType === t ? '#0f766e' : '#f1f5f9'} stroke="#cbd5e1" />
                <text x="55" y="14.5" textAnchor="middle" className={`text-[9px] font-bold ${mirrorType === t ? 'fill-white' : 'fill-slate-700'}`}>
                  {t === 'concave' ? 'Concave (f < 0)' : 'Convex (f > 0)'}
                </text>
              </g>
            ))}
          </>
        )}
        {isChallenge && (
          <g onClick={() => { setChallengeIdx((i) => (i + 1) % CHALLENGE_BANK.length); setSignGuess(null); setVGuess(null); }} style={{ cursor: 'pointer' }}>
            <rect x="0" y="0" width="150" height="22" rx="6" fill="#0f766e" />
            <text x="75" y="14.5" textAnchor="middle" className="fill-white text-[9px] font-bold">
              Next Case ({challengeIdx + 1}/4) →
            </text>
          </g>
        )}
        <g transform="translate(432, 0)" onClick={() => setShowRays((v) => !v)} style={{ cursor: 'pointer' }}>
          <rect x="0" y="0" width="136" height="22" rx="6" fill={showRays ? '#eef2ff' : '#f1f5f9'} stroke="#cbd5e1" />
          <text x="68" y="14.5" textAnchor="middle" className="fill-slate-700 text-[8.5px] font-bold">
            {showRays ? 'Rays: Visible' : 'Reveal Ray Diagram'}
          </text>
        </g>
      </g>

      {/* Cartesian axis with sign ruler */}
      <AxisAndMarkers axisY={axisY} mx={mx} fx={fx} cx={cx} fBehind={activeType === 'convex'} showC={cx > 38 && cx < 602} />
      <text x="56" y={axisY - 62} className="fill-amber-700 text-[8.5px] font-mono font-bold">
        ← Negative (−x)
      </text>
      <text x="584" y={axisY - 62} textAnchor="end" className="fill-indigo-700 text-[8.5px] font-mono font-bold">
        Positive (+x) →
      </text>
      <SphericalMirror mx={mx} axisY={axisY} halfH={68} sag={6} type={activeType} />

      {/* Object */}
      <UprightArrow x={ox} yBase={axisY} heightPx={hPx} color="#d97706" label={`h=+${h}`} tag={`u=${u}`} />

      {/* Rays & Image */}
      {showRays && (
        <>
          <ArrowRay x1={ox} y1={axisY - hPx} x2={mx} y2={axisY - hPx} color="#d97706" width={1.6} />
          <ArrowRay x1={mx} y1={axisY - hPx} x2={r1EndX} y2={r1EndY} color="#0f766e" width={1.6} />
          <ArrowRay x1={ox} y1={axisY - hPx} x2={mx} y2={axisY} color="#d97706" width={1.6} />
          <ArrowRay x1={mx} y1={axisY} x2={r2EndX} y2={r2EndY} color="#0284c7" width={1.6} />
          {isVirt && inBoundsImg && (
            <>
              <ArrowRay x1={mx} y1={axisY - hPx} x2={ix} y2={axisY - imgHPx} color="#6366f1" dashed arrow={false} />
              <ArrowRay x1={mx} y1={axisY} x2={ix} y2={axisY - imgHPx} color="#6366f1" dashed arrow={false} />
            </>
          )}
          {inBoundsImg && (
            <UprightArrow
              x={ix}
              yBase={axisY}
              heightPx={imgHPx}
              color={isVirt ? '#6366f1' : '#dc2626'}
              dashed={isVirt}
              label={`h′=${hPrime.toFixed(1)}`}
              tag={`v=${sol.v.toFixed(1)}`}
            />
          )}
        </>
      )}

      {/* Bottom Formula & Challenge panel */}
      <g transform="translate(36, 268)">
        <rect x="0" y="0" width="568" height="64" rx="8" fill="#f8fafc" stroke="#cbd5e1" />
        {isChallenge ? (
          <>
            <text x="12" y="17" className="fill-slate-800 text-[9.5px] font-bold">
              Given: {activeType} mirror, |f| = {Math.abs(f)} {unit}, u = {u} {unit}, h = +{h} {unit}.
            </text>
            <text x="12" y="34" className="fill-slate-700 text-[9px] font-bold">
              1) Sign of f:
            </text>
            {['Negative (−)', 'Positive (+)'].map((sLbl, idx) => {
              const sVal = idx === 0 ? 'neg' : 'pos';
              const expected = f < 0 ? 'neg' : 'pos';
              const active = signGuess === sVal;
              return (
                <g key={sVal} transform={`translate(${86 + idx * 94}, 21)`} onClick={() => setSignGuess(sVal)} style={{ cursor: 'pointer' }}>
                  <rect x="0" y="0" width="88" height="18" rx="5" fill={active ? (sVal === expected ? '#0f766e' : '#dc2626') : '#ffffff'} stroke="#cbd5e1" />
                  <text x="44" y="12.5" textAnchor="middle" className={`text-[8.5px] font-bold ${active ? 'fill-white' : 'fill-slate-700'}`}>
                    {sLbl}
                  </text>
                </g>
              );
            })}
            <text x="292" y="34" className="fill-slate-700 text-[9px] font-bold">
              2) v =
            </text>
            {chItem.choicesV.map((opt, idx) => {
              const active = vGuess === opt;
              const ok = idx === 0;
              return (
                <g key={opt} transform={`translate(${326 + idx * 78}, 21)`} onClick={() => setVGuess(opt)} style={{ cursor: 'pointer' }}>
                  <rect x="0" y="0" width="74" height="18" rx="5" fill={active ? (ok ? '#0f766e' : '#dc2626') : '#ffffff'} stroke="#cbd5e1" />
                  <text x="37" y="12.5" textAnchor="middle" className={`text-[8.5px] font-mono font-bold ${active ? 'fill-white' : 'fill-slate-700'}`}>
                    {opt}
                  </text>
                </g>
              );
            })}
            <text x="12" y="54" className="fill-teal-800 text-[9px] font-mono font-bold">
              {vGuess === chItem.choicesV[0]
                ? `Solved: v = ${sol.v.toFixed(2)} ${unit}, m = −v/u = ${sol.m.toFixed(2)} (${sol.m < 0 ? 'Inverted' : 'Erect'}), h′ = ${hPrime.toFixed(2)} ${unit}`
                : 'Use 1/f = 1/v + 1/u → v = fu/(u−f) and m = −v/u.'}
            </text>
          </>
        ) : (
          <>
            <text x="14" y="18" className="fill-slate-800 text-[10px] font-mono font-bold">
              u = {u.toFixed(1)} {unit} | f = {f >= 0 ? `+${f.toFixed(1)}` : f.toFixed(1)} {unit} |{' '}
              {sol.atInfinity ? 'v = ∞ (u = f Singularity: Parallel Rays)' : `v = ${sol.v >= 0 ? `+${sol.v.toFixed(2)}` : sol.v.toFixed(2)} ${unit}`}
            </text>
            <text x="14" y="36" className="fill-teal-800 text-[10px] font-mono font-bold">
              {sol.atInfinity
                ? 'No finite image distance when object sits at principal focus F.'
                : `m = −v/u = ${sol.m >= 0 ? `+${sol.m.toFixed(2)}` : sol.m.toFixed(2)} | h′ = ${hPrime >= 0 ? `+${hPrime.toFixed(2)}` : hPrime.toFixed(2)} ${unit} (${sol.m < 0 ? 'Inverted' : 'Erect'}, ${Math.abs(sol.m) > 1.02 ? 'Enlarged' : Math.abs(sol.m) < 0.98 ? 'Diminished' : 'Same Size'})`}
            </text>
            <text x="14" y="53" className="fill-slate-600 text-[8.5px]">
              Remember: Negative m means INVERTED (not smaller!). Size comes from |m|: |m| &gt; 1 enlarged, |m| &lt; 1 diminished.
            </text>
          </>
        )}
      </g>
    </LabCanvas>
  );
}
