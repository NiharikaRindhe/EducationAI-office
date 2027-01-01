import { useId, useState } from 'react';
import { LabCanvas } from '../../Chapter01/sims/LabPrimitives';
import eyeCrossSectionImg from '../assets/human_eye_cross_section.webp';

// =====================================================================
// Shared Optical Helpers & Deterministic Primitives (640 x 360)
// =====================================================================

const STAGE_BOUNDS = { xMin: 26, xMax: 614, yMin: 42, yMax: 342 };

function clampVal(v, lo, hi) {
  return Math.max(lo, Math.min(hi, v));
}

function fmtNum(val, digits = 2) {
  if (!Number.isFinite(val)) return '∞';
  const rounded = Math.round(val * 10 ** digits) / 10 ** digits;
  const clean = Object.is(rounded, -0) ? 0 : rounded;
  return clean.toFixed(digits);
}

function fmtSigned(val, digits = 2) {
  if (!Number.isFinite(val)) return '∞';
  const rounded = Math.round(val * 10 ** digits) / 10 ** digits;
  const clean = Object.is(rounded, -0) ? 0 : rounded;
  return `${clean > 0 ? '+' : ''}${clean.toFixed(digits)}`;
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

function Banner({ title }) {
  return (
    <g transform="translate(320, 20)">
      <rect x="-296" y="-13" width="592" height="26" rx="13" fill="#f1f5f9" stroke="#cbd5e1" strokeWidth="1.2" />
      <text x="0" y="4" textAnchor="middle" className="fill-slate-800 text-[10px] font-bold">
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
  // Some callers write x1="160": text, which + would join instead of add.
  x1 = Number(x1);
  y1 = Number(y1);
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy);
  if (!Number.isFinite(len) || len < 1.2) return null;

  const angleDeg = (Math.atan2(dy, dx) * 180) / Math.PI;
  const mx = x1 + dx * arrowPos;
  const my = y1 + dy * arrowPos;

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
      {arrow && !dashed && len > 20 && (
        <polygon
          points="-4.2,-3 4.2,0 -4.2,3"
          fill={color}
          transform={`translate(${mx}, ${my}) rotate(${angleDeg})`}
        />
      )}
    </g>
  );
}

function SpectacleLens({ type = 'concave', x = 286, cy = 170, halfH = 44, power = 1.5, label }) {
  const strength = clampVal(Math.abs(power), 0.5, 4.5);
  if (type === 'plano') {
    return (
      <g>
        <rect x={x - 3} y={cy - halfH} width="6" height={halfH * 2} rx="2" fill="#e0f2fe" fillOpacity="0.65" stroke="#0284c7" strokeWidth="1.8" />
        {label && (
          <text x={x} y={cy - halfH - 8} textAnchor="middle" className="fill-sky-800 font-mono text-[8.5px] font-bold">
            {label}
          </text>
        )}
      </g>
    );
  }
  const bulge = clampVal(4 + strength * 2.2, 5, 14);
  const rim = clampVal(5 + strength * 1.8, 6, 12);
  const waist = 2.5;

  return (
    <g>
      {type === 'convex' ? (
        <path
          d={`M ${x} ${cy - halfH} Q ${x + bulge * 1.6} ${cy} ${x} ${cy + halfH} Q ${x - bulge * 1.6} ${cy} ${x} ${cy - halfH} Z`}
          fill="#bae6fd"
          fillOpacity="0.52"
          stroke="#0284c7"
          strokeWidth="1.9"
        />
      ) : (
        <path
          d={`M ${x - rim} ${cy - halfH} L ${x + rim} ${cy - halfH} Q ${x + waist} ${cy} ${x + rim} ${cy + halfH} L ${x - rim} ${cy + halfH} Q ${x - waist} ${cy} ${x - rim} ${cy - halfH} Z`}
          fill="#bae6fd"
          fillOpacity="0.52"
          stroke="#0284c7"
          strokeWidth="1.9"
        />
      )}
      {label && (
        <text x={x} y={cy - halfH - 8} textAnchor="middle" className="fill-sky-800 font-mono text-[8.5px] font-bold">
          {label}
        </text>
      )}
    </g>
  );
}

// Clean schematic eyeball (left-to-right light entry; optic nerve at lower-right)
function SchematicEyeball({
  cx = 445,
  cy = 170,
  rx = 84,
  ry = 70,
  lensOffset = -46,
  lensBulge = 11,
  muscleTension = 40,
  retinaHighlight = false,
  showOpticNerve = true,
  label = 'Eye',
}) {
  const lensX = cx + lensOffset;
  const corneaX = cx - rx;
  const corneaBulgeX = corneaX - 18;
  const lensHalfH = clampVal(30 - muscleTension * 0.04, 24, 31);
  const b = clampVal(lensBulge, 6, 20);
  const retinaX = cx + rx - 6;
  const muscleThick = 7 + (muscleTension / 100) * 6;

  return (
    <g>
      {/* Optic nerve sheath exiting lower-right (neural signal pathway) */}
      {showOpticNerve && (
        <g>
          <path
            d={`M ${cx + rx - 10} ${cy + 16} L ${cx + rx + 30} ${cy + 28} L ${cx + rx + 26} ${cy + 46} L ${cx + rx - 14} ${cy + 33} Z`}
            fill="#fef3c7"
            stroke="#d97706"
            strokeWidth="1.4"
          />
          <line x1={cx + rx - 8} y1={cy + 24} x2={cx + rx + 25} y2={cy + 35} stroke="#f59e0b" strokeWidth="1" strokeDasharray="3 3" />
          <text x={cx + rx + 8} y={cy + 56} textAnchor="middle" className="fill-amber-700 text-[7.5px] font-bold">
            Optic Nerve
          </text>
        </g>
      )}

      {/* Outer sclera & cornea */}
      <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill="#f8fafc" stroke="#334155" strokeWidth="2.2" />
      <path
        d={`M ${corneaX + 10} ${cy - ry * 0.56} Q ${corneaBulgeX} ${cy} ${corneaX + 10} ${cy + ry * 0.56}`}
        fill="#e0f2fe"
        fillOpacity="0.45"
        stroke="#0284c7"
        strokeWidth="2.2"
      />

      {/* Inner retina arc at back */}
      <path
        d={`M ${cx + 12} ${cy - ry + 6} A ${rx - 6} ${ry - 6} 0 0 1 ${cx + 12} ${cy + ry - 6}`}
        fill="none"
        stroke={retinaHighlight ? '#0f766e' : '#eab308'}
        strokeWidth={retinaHighlight ? 4.4 : 3.4}
        strokeLinecap="round"
      />

      {/* Ciliary muscles & suspensory ligaments */}
      <path
        d={`M ${lensX - 9} ${cy - ry + 10} Q ${lensX} ${cy - ry + 10 + muscleThick} ${lensX + 10} ${cy - ry + 10} Z`}
        fill="#f87171"
        stroke="#b91c1c"
        strokeWidth="1.1"
      />
      <path
        d={`M ${lensX - 9} ${cy + ry - 10} Q ${lensX} ${cy + ry - 10 - muscleThick} ${lensX + 10} ${cy + ry - 10} Z`}
        fill="#f87171"
        stroke="#b91c1c"
        strokeWidth="1.1"
      />
      {[-5, 0, 5].map((dx) => (
        <g key={dx}>
          <line
            x1={lensX + dx}
            y1={cy - ry + 14 + muscleThick * 0.45}
            x2={lensX + dx * 0.6}
            y2={cy - lensHalfH}
            stroke="#64748b"
            strokeWidth="0.9"
          />
          <line
            x1={lensX + dx}
            y1={cy + ry - 14 - muscleThick * 0.45}
            x2={lensX + dx * 0.6}
            y2={cy + lensHalfH}
            stroke="#64748b"
            strokeWidth="0.9"
          />
        </g>
      ))}

      {/* Iris curtains */}
      <rect x={lensX - 15} y={cy - ry * 0.56} width="5" height={ry * 0.56 - 21} rx="2" fill="#0f766e" />
      <rect x={lensX - 15} y={cy + 21} width="5" height={ry * 0.56 - 21} rx="2" fill="#0f766e" />

      {/* Crystalline lens */}
      <path
        d={`M ${lensX} ${cy - lensHalfH} Q ${lensX + b * 1.45} ${cy} ${lensX} ${cy + lensHalfH} Q ${lensX - b * 1.45} ${cy} ${lensX} ${cy - lensHalfH} Z`}
        fill="#bae6fd"
        fillOpacity="0.65"
        stroke="#0369a1"
        strokeWidth="1.8"
      />

      {/* Retina label */}
      <text x={retinaX - 8} y={cy - ry + 18} textAnchor="end" className="fill-amber-700 text-[8px] font-bold">
        Retina
      </text>
      {label && (
        <text x={cx} y={cy + ry + 16} textAnchor="middle" className="fill-slate-700 text-[9px] font-bold">
          {label}
        </text>
      )}
    </g>
  );
}

// Trace upper/lower rays from an object/lens convergence point onto retina (clipping or dashed continuation)
function EyeInternalRays({
  entryX,
  yTop,
  yBot,
  focusX,
  focusY = 170,
  retinaX,
  bounds,
  color = '#ea580c',
  showBehindDashed = true,
}) {
  const dx = focusX - entryX;
  const dyTop = focusY - yTop;
  const dyBot = focusY - yBot;

  if (Math.abs(dx) < 1e-5) return null;

  if (focusX <= retinaX + 0.5) {
    // Focuses in front of or right on retina
    const tRet = (retinaX - entryX) / dx;
    const endTop = clipRayToBox(entryX, yTop, dx, dyTop, { ...bounds, xMax: retinaX });
    const endBot = clipRayToBox(entryX, yBot, dx, dyBot, { ...bounds, xMax: retinaX });
    const isBefore = focusX < retinaX - 2.5;
    return (
      <g>
        <RaySegment x1={entryX} y1={yTop} x2={endTop.x} y2={endTop.y} color={color} width={1.85} arrowPos={0.48} />
        <RaySegment x1={entryX} y1={yBot} x2={endBot.x} y2={endBot.y} color={color} width={1.85} arrowPos={0.48} />
        <circle cx={focusX} cy={focusY} r="3.6" fill={isBefore ? '#dc2626' : '#0f766e'} stroke="#ffffff" strokeWidth="1.1" />
        {isBefore && tRet > 1 && (
          <ellipse cx={retinaX} cy={focusY} rx="2.5" ry={Math.max(4, Math.abs(endTop.y - endBot.y) * 0.5)} fill="#ef4444" fillOpacity="0.28" stroke="#dc2626" strokeWidth="1" />
        )}
      </g>
    );
  }

  // Focus would lie behind retina: solid up to retina, dashed hypothetical continuation behind retina
  const tRet = clampVal((retinaX - entryX) / dx, 0, 1);
  const retTopY = yTop + dyTop * tRet;
  const retBotY = yBot + dyBot * tRet;
  const extTop = clipRayToBox(retinaX, retTopY, dx, dyTop, bounds);
  const extBot = clipRayToBox(retinaX, retBotY, dx, dyBot, bounds);
  const clippedFocusX = Math.min(focusX, bounds.xMax - 6);

  return (
    <g>
      <RaySegment x1={entryX} y1={yTop} x2={retinaX} y2={retTopY} color={color} width={1.85} arrowPos={0.52} />
      <RaySegment x1={entryX} y1={yBot} x2={retinaX} y2={retBotY} color={color} width={1.85} arrowPos={0.52} />
      <ellipse cx={retinaX} cy={(retTopY + retBotY) / 2} rx="2.6" ry={Math.max(4, Math.abs(retTopY - retBotY) * 0.5)} fill="#ef4444" fillOpacity="0.28" stroke="#dc2626" strokeWidth="1" />
      {showBehindDashed && (
        <g>
          <RaySegment
            x1={retinaX}
            y1={retTopY}
            x2={focusX <= bounds.xMax ? focusX : extTop.x}
            y2={focusX <= bounds.xMax ? focusY : extTop.y}
            color="#dc2626"
            dashed
            arrow={false}
            width={1.45}
          />
          <RaySegment
            x1={retinaX}
            y1={retBotY}
            x2={focusX <= bounds.xMax ? focusX : extBot.x}
            y2={focusX <= bounds.xMax ? focusY : extBot.y}
            color="#dc2626"
            dashed
            arrow={false}
            width={1.45}
          />
          {focusX <= bounds.xMax && (
            <circle cx={clippedFocusX} cy={focusY} r="3.4" fill="#dc2626" stroke="#ffffff" strokeWidth="1.1" />
          )}
        </g>
      )}
    </g>
  );
}

// =====================================================================
// SIM 01: Eye Anatomy, Pupil Response & Retinal Image (CH10-SIM-01)
// =====================================================================

const EYE_PARTS = [
  {
    id: 'cornea',
    name: 'Cornea',
    pctX: 0.175,
    pctY: 0.5,
    color: '#0284c7',
    role: 'Transparent front bulge; performs MOST of the refraction of incoming light.',
  },
  {
    id: 'iris',
    name: 'Iris',
    pctX: 0.23,
    pctY: 0.36,
    color: '#0f766e',
    role: 'Dark muscular diaphragm that controls the size of the pupil.',
  },
  {
    id: 'pupil',
    name: 'Pupil',
    pctX: 0.23,
    pctY: 0.493,
    color: '#334155',
    role: 'Opening in the iris (not a muscle) regulating amount of light entering the eye.',
  },
  {
    id: 'lens',
    name: 'Crystalline Lens',
    pctX: 0.326,
    pctY: 0.51,
    color: '#0369a1',
    role: 'Provides finer adjustment of focal length needed to focus objects on the retina.',
  },
  {
    id: 'ciliary',
    name: 'Ciliary Muscles',
    pctX: 0.34,
    pctY: 0.22,
    color: '#dc2626',
    role: 'Modify curvature and focal length of the eye lens (accommodation).',
  },
  {
    id: 'retina',
    name: 'Retina',
    pctX: 0.772,
    pctY: 0.5,
    color: '#d97706',
    role: 'Delicate light-sensitive membrane where a real, inverted image is formed.',
  },
  {
    id: 'optic_nerve',
    name: 'Optic Nerve',
    pctX: 0.84,
    pctY: 0.67,
    color: '#7c3aed',
    role: 'Transmits electrical signals from light-sensitive cells to the brain (no light passes here).',
  },
];

export function Sim01EyeAnatomyPupil({ preset = 'anatomy', values = {} }) {
  const [selectedPart, setSelectedPart] = useState('cornea');
  const [objMode, setObjMode] = useState('mid');
  const illum = clampVal(values.illumination ?? 55, 10, 100);
  const clipId = useId();

  // Mode 1: 7-part anatomy explorer on static 4:3 human_eye_cross_section.jpg
  if (preset === 'anatomy') {
    const imgX = 36;
    const imgY = 48;
    const imgW = 320;
    const imgH = 240; // Exact 4:3
    const active = EYE_PARTS.find((p) => p.id === selectedPart) || EYE_PARTS[0];
    const ax = imgX + active.pctX * imgW;
    const ay = imgY + active.pctY * imgH;

    return (
      <LabCanvas showBench={false}>
        <Banner title="10.1 Fig. 10.1 Human Eye Anatomy — Click Any Part or Button to Inspect Function" />
        <rect x="22" y="40" width="596" height="302" rx="14" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.4" />

        {/* Exact 4:3 textbook anatomical illustration */}
        <image
          href={eyeCrossSectionImg}
          x={imgX}
          y={imgY}
          width={imgW}
          height={imgH}
          preserveAspectRatio="xMidYMid meet"
        />

        {/* Interactive landmark hotspots */}
        {EYE_PARTS.map((part) => {
          const px = imgX + part.pctX * imgW;
          const py = imgY + part.pctY * imgH;
          const isSel = part.id === active.id;
          return (
            <g
              key={part.id}
              onClick={() => setSelectedPart(part.id)}
              className="cursor-pointer"
              role="button"
              tabIndex={0}
            >
              {isSel && <circle cx={px} cy={py} r="13" fill={part.color} fillOpacity="0.2" />}
              <circle
                cx={px}
                cy={py}
                r={isSel ? 6.5 : 4.5}
                fill={isSel ? part.color : '#ffffff'}
                stroke={part.color}
                strokeWidth="2.2"
              />
            </g>
          );
        })}

        {/* Leader line from highlighted landmark to callout card */}
        <polyline
          points={`${ax},${ay} ${ax + 18},${ay - 12} 372,${ay > 165 ? 116 : 96}`}
          fill="none"
          stroke={active.color}
          strokeWidth="1.8"
          strokeDasharray="4 3"
        />

        {/* Right panel: 7 selectable structure pills + role explanation */}
        <rect x="372" y="52" width="232" height="278" rx="12" fill="#f8fafc" stroke="#cbd5e1" />
        <text x="488" y="72" textAnchor="middle" className="fill-slate-800 text-[10.5px] font-bold">
          Inspect 7 Eye Structures
        </text>
        {EYE_PARTS.map((part, idx) => {
          const isSel = part.id === active.id;
          const bx = idx % 2 === 0 ? 384 : 492;
          const by = 82 + Math.floor(idx / 2) * 32;
          const bw = idx === 6 ? 208 : 100;
          return (
            <g
              key={part.id}
              onClick={() => setSelectedPart(part.id)}
              className="cursor-pointer"
            >
              <rect
                x={bx}
                y={by}
                width={bw}
                height="26"
                rx="7"
                fill={isSel ? part.color : '#ffffff'}
                stroke={isSel ? part.color : '#cbd5e1'}
                strokeWidth="1.4"
              />
              <text
                x={bx + bw / 2}
                y={by + 16.5}
                textAnchor="middle"
                className="text-[9.5px] font-bold"
                fill={isSel ? '#ffffff' : '#334155'}
              >
                {part.name}
              </text>
            </g>
          );
        })}

        {/* Active part detail card */}
        <rect x="384" y="218" width="208" height="98" rx="10" fill="#ffffff" stroke={active.color} strokeWidth="1.8" />
        <text x="488" y="238" textAnchor="middle" className="text-[11px] font-bold" fill={active.color}>
          {active.name}
        </text>
        <foreignObject x="394" y="246" width="188" height="62">
          <div xmlns="http://www.w3.org/1999/xhtml" className="text-center text-[10.5px] leading-snug font-medium text-slate-700">
            {active.role}
          </div>
        </foreignObject>
        <text x="196" y="316" textAnchor="middle" className="fill-slate-600 text-[9px] font-semibold">
          Click markers on diagram or buttons on right (7 of 7 structures)
        </text>
      </LabCanvas>
    );
  }

  // Mode 2: Pupil Light Reflex (Front view + Cross-section)
  if (preset === 'pupil') {
    const t = (illum - 10) / 90; // 0 = dim, 1 = bright
    const pupilR = 30 - t * 19; // 30 px (dim) -> 11 px (bright)
    const irisOuterR = 52;
    const isBright = illum >= 65;
    const isDim = illum <= 35;
    const stateText = isBright ? 'Bright Light → Small Pupil' : isDim ? 'Dim Light → Large Pupil' : 'Moderate Light → Mid Pupil';

    const cx = 165;
    const cy = 180;
    const sx = 348;
    const sy = 84;
    const sw = 224;
    const sh = 168; // Exact 4:3, kept below the panel title
    const crossIrisX = sx + sw * 0.23;
    const crossMidY = sy + sh * 0.493;
    const pupilGap = sh * (0.046 - t * 0.026);
    const crossIrisTopY = sy + sh * 0.30;
    const crossIrisBotY = sy + sh * 0.69;
    const retinaFocusX = sx + sw * 0.772;
    const retinaFocusY = sy + sh * 0.5;

    return (
      <LabCanvas showBench={false}>
        <Banner title="10.1 Pupil Light Regulation — Iris Contracts/Relaxes to Control Pupil Opening" />
        <rect x="22" y="40" width="596" height="302" rx="14" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.4" />

        {/* Left panel: Front view */}
        <rect x="34" y="52" width="268" height="276" rx="12" fill={isDim ? '#0f172a' : isBright ? '#fefce8' : '#f8fafc'} stroke="#cbd5e1" />
        <text x="168" y="74" textAnchor="middle" className={`text-[10.5px] font-bold ${isDim ? 'fill-slate-100' : 'fill-slate-800'}`}>
          Front View: Iris &amp; Pupil Opening
        </text>
        {/* Almond eye outline */}
        <path
          d={`M ${cx - 86} ${cy} Q ${cx} ${cy - 62} ${cx + 86} ${cy} Q ${cx} ${cy + 62} ${cx - 86} ${cy} Z`}
          fill="#ffffff"
          stroke="#475569"
          strokeWidth="2.2"
        />
        {/* Iris ring */}
        <circle cx={cx} cy={cy} r={irisOuterR} fill="#0f766e" stroke="#115e59" strokeWidth="2" />
        {/* Radial iris muscle lines */}
        {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg) => {
          const rad = (deg * Math.PI) / 180;
          return (
            <line
              key={deg}
              x1={cx + Math.cos(rad) * (pupilR + 2)}
              y1={cy + Math.sin(rad) * (pupilR + 2)}
              x2={cx + Math.cos(rad) * (irisOuterR - 2)}
              y2={cy + Math.sin(rad) * (irisOuterR - 2)}
              stroke="#5eead4"
              strokeWidth="1.1"
              opacity="0.55"
            />
          );
        })}
        {/* Pupil opening */}
        <circle cx={cx} cy={cy} r={pupilR} fill="#020617" />
        <circle cx={cx - pupilR * 0.35} cy={cy - pupilR * 0.35} r={Math.max(2, pupilR * 0.18)} fill="#ffffff" opacity="0.7" />
        <text x={cx} y={cy + 78} textAnchor="middle" className={`font-mono text-[9.5px] font-bold ${isDim ? 'fill-amber-300' : 'fill-teal-800'}`}>
          {stateText}
        </text>
        <text x={cx} y={cy + 94} textAnchor="middle" className={`text-[8.5px] font-semibold ${isDim ? 'fill-slate-300' : 'fill-slate-600'}`}>
          Note: Pupil is an opening (not a muscle); Iris regulates size
        </text>

        {/* Right panel: Cross-section with dynamic aperture & beam */}
        <rect x="314" y="52" width="292" height="276" rx="12" fill="#ffffff" stroke="#cbd5e1" />
        <text x="460" y="72" textAnchor="middle" className="fill-slate-800 text-[10.5px] font-bold">
          Cross-Section: Light Entering Pupil
        </text>
        <image href={eyeCrossSectionImg} x={sx} y={sy} width={sw} height={sh} preserveAspectRatio="xMidYMid meet" />

        {/* Beam width follows the pupil opening between the two iris curtains */}
        <polygon
          points={`${sx - 6},${crossMidY - pupilGap} ${crossIrisX},${crossMidY - pupilGap} ${retinaFocusX},${retinaFocusY} ${crossIrisX},${crossMidY + pupilGap} ${sx - 6},${crossMidY + pupilGap}`}
          fill="#facc15"
          fillOpacity={0.16 + t * 0.28}
        />
        <RaySegment x1={sx - 6} y1={crossMidY - pupilGap * 0.72} x2={retinaFocusX} y2={retinaFocusY} color="#eab308" width={1.6} arrowPos={0.42} />
        <RaySegment x1={sx - 6} y1={crossMidY + pupilGap * 0.72} x2={retinaFocusX} y2={retinaFocusY} color="#eab308" width={1.6} arrowPos={0.42} />
        <line x1={crossIrisX} y1={crossIrisTopY} x2={crossIrisX} y2={crossMidY - pupilGap} stroke="#0f766e" strokeWidth="7" strokeLinecap="round" opacity="0.85" />
        <line x1={crossIrisX} y1={crossIrisBotY} x2={crossIrisX} y2={crossMidY + pupilGap} stroke="#0f766e" strokeWidth="7" strokeLinecap="round" opacity="0.85" />

        <rect x="330" y="274" width="260" height="42" rx="8" fill="#f0fdfa" stroke="#5eead4" />
        <text x="460" y="292" textAnchor="middle" className="fill-teal-900 font-mono text-[9.5px] font-bold">
          Light Intensity = {illum}% ({isBright ? 'Contracted Pupil' : isDim ? 'Dilated Pupil' : 'Intermediate Pupil'})
        </text>
        <text x="460" y="307" textAnchor="middle" className="fill-slate-600 text-[8.5px] font-semibold">
          Qualitative reflex prevents retinal over-exposure in bright light
        </text>
      </LabCanvas>
    );
  }

  // Mode 3 & 4: Cornea-only refraction vs Cornea + Lens fine focus + Optic nerve neural path
  const isCorneaOnly = preset === 'cornea_only';
  const imgX = 148;
  const imgY = 50;
  const imgW = 320;
  const imgH = 240; // Exact 4:3
  const corneaX = imgX + imgW * 0.175;
  const lensX = imgX + imgW * 0.326;
  const retinaX = imgX + imgW * 0.772;
  const nerveMidX = imgX + imgW * 0.84;
  const nerveMidY = imgY + imgH * 0.67;
  const axisY = imgY + imgH * 0.5; // 170

  const objPresets = {
    far: { x: 44, h: 42, label: 'Far Arrow' },
    mid: { x: 74, h: 36, label: 'Mid Arrow' },
    near: { x: 102, h: 30, label: 'Near Arrow' },
  };
  const obj = objPresets[objMode] || objPresets.mid;
  const tipY = axisY - obj.h;
  const baseY = axisY;

  // Compute rays: first hit cornea (most refraction!), then hit lens (fine tuning!)
  const corneaTopY = axisY - 22;
  const corneaBotY = axisY + 22;
  // Without lens, cornea alone refracts ~70% toward retina, converging behind retina (say x = retinaX + 68)
  const corneaOnlyFocusX = retinaX + 64;
  const lensTopY = corneaTopY + ((axisY - corneaTopY) * (lensX - corneaX)) / (corneaOnlyFocusX - corneaX);
  const lensBotY = corneaBotY + ((axisY - corneaBotY) * (lensX - corneaX)) / (corneaOnlyFocusX - corneaX);

  const invImgH = clampVal(obj.h * (135 / (corneaX - obj.x)) * 0.38, 12, 28);
  const retTipY = axisY + invImgH; // inverted!

  return (
    <LabCanvas showBench={false}>
      <Banner
        title={
          isCorneaOnly
            ? 'Cornea-Only View: Outer Corneal Surface Provides Most Refraction (Focus Falls Behind Retina)'
            : 'Cornea + Eye Lens: Real Inverted Image on Retina + Separate Neural Signal Along Optic Nerve'
        }
      />
      <defs>
        <clipPath id={clipId}>
          <rect x="24" y="42" width="592" height="298" rx="12" />
        </clipPath>
      </defs>
      <rect x="22" y="40" width="596" height="302" rx="14" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.4" />

      <g clipPath={`url(#${clipId})`}>
        {/* 4:3 anatomical eye image */}
        <image href={eyeCrossSectionImg} x={imgX} y={imgY} width={imgW} height={imgH} preserveAspectRatio="xMidYMid meet" />

        {/* Principal axis */}
        <line x1="34" y1={axisY} x2={retinaX + 12} y2={axisY} stroke="#94a3b8" strokeWidth="1" strokeDasharray="3 3" />

        {/* Object arrow */}
        <line x1={obj.x} y1={baseY} x2={obj.x} y2={tipY} stroke="#0f766e" strokeWidth="3" strokeLinecap="round" />
        <polygon points={`${obj.x},${tipY - 2} ${obj.x - 4.5},${tipY + 7} ${obj.x + 4.5},${tipY + 7}`} fill="#0f766e" />
        <text x={obj.x} y={tipY - 8} textAnchor="middle" className="fill-teal-800 text-[8.5px] font-bold">
          Object
        </text>

        {/* Cornea refraction marker */}
        <circle cx={corneaX} cy={corneaTopY} r="3" fill="#0284c7" />
        <circle cx={corneaX} cy={corneaBotY} r="3" fill="#0284c7" />

        {/* Incident rays from object tip -> cornea */}
        <RaySegment x1={obj.x} y1={tipY} x2={corneaX} y2={corneaTopY} color="#ea580c" width={1.8} />
        <RaySegment x1={obj.x} y1={tipY} x2={corneaX} y2={corneaBotY} color="#ea580c" width={1.8} />

        {isCorneaOnly ? (
          <g>
            {/* Rays refract strongly at cornea, pass straight past inactive lens, would converge behind retina */}
            <EyeInternalRays
              entryX={corneaX}
              yTop={corneaTopY}
              yBot={corneaBotY}
              focusX={corneaOnlyFocusX}
              focusY={axisY + 10}
              retinaX={retinaX}
              bounds={{ xMin: 30, xMax: 472, yMin: 52, yMax: 292 }}
              color="#ea580c"
              showBehindDashed
            />
            <rect x={lensX - 10} y={axisY - 28} width="20" height="56" rx="10" fill="#ffffff" fillOpacity="0.55" stroke="#94a3b8" strokeDasharray="3 2" />
            <text x={lensX} y={axisY - 34} textAnchor="middle" className="fill-slate-500 text-[8px] font-bold">
              Lens Off
            </text>
          </g>
        ) : (
          <g>
            {/* Cornea -> Lens (major bend at cornea) */}
            <RaySegment x1={corneaX} y1={corneaTopY} x2={lensX} y2={lensTopY} color="#ea580c" width={1.8} arrow={false} />
            <RaySegment x1={corneaX} y1={corneaBotY} x2={lensX} y2={lensBotY} color="#ea580c" width={1.8} arrow={false} />

            {/* Lens fine adjustment -> sharp inverted tip on retina */}
            <RaySegment x1={lensX} y1={lensTopY} x2={retinaX} y2={retTipY} color="#0284c7" width={1.9} arrowPos={0.55} />
            <RaySegment x1={lensX} y1={lensBotY} x2={retinaX} y2={retTipY} color="#0284c7" width={1.9} arrowPos={0.55} />

            {/* Base ray to retina axis */}
            <RaySegment x1={obj.x} y1={baseY} x2={retinaX} y2={axisY} color="#64748b" width={1.3} arrowPos={0.45} />

            {/* Real, inverted retinal image */}
            <line x1={retinaX} y1={axisY} x2={retinaX} y2={retTipY} stroke="#dc2626" strokeWidth="2.8" strokeLinecap="round" />
            <polygon points={`${retinaX},${retTipY + 2} ${retinaX - 4},${retTipY - 6} ${retinaX + 4},${retTipY - 6}`} fill="#dc2626" />
            <text x={retinaX - 8} y={retTipY + 13} textAnchor="end" className="fill-red-700 text-[8px] font-bold">
              Real Inverted Image
            </text>

            {/* Distinct NEURAL SIGNAL pathway (electrical impulses along optic nerve -> Brain; NOT light!) */}
            <polyline
              points={`${retinaX + 2},${axisY + 4} ${nerveMidX},${nerveMidY} 488,206`}
              fill="none"
              stroke="#7c3aed"
              strokeWidth="2.6"
              strokeDasharray="6 4"
            />
            <circle cx={retinaX + 12} cy={axisY + 12} r="3.8" fill="#7c3aed" stroke="#ffffff" strokeWidth="1" />
            <circle cx={nerveMidX} cy={nerveMidY} r="3.8" fill="#7c3aed" stroke="#ffffff" strokeWidth="1" />
            <circle cx="468" cy="206" r="3.8" fill="#7c3aed" stroke="#ffffff" strokeWidth="1" />

            {/* Brain receiver card */}
            <rect x="488" y="166" width="116" height="84" rx="12" fill="#f5f3ff" stroke="#7c3aed" strokeWidth="1.6" />
            <text x="546" y="186" textAnchor="middle" className="fill-violet-900 text-[10px] font-bold">
              Brain (Visual Cortex)
            </text>
            <text x="546" y="203" textAnchor="middle" className="fill-violet-700 text-[8.5px] font-semibold">
              Receives Electrical
            </text>
            <text x="546" y="216" textAnchor="middle" className="fill-violet-700 text-[8.5px] font-semibold">
              Signals via Optic Nerve
            </text>
            <text x="546" y="234" textAnchor="middle" className="fill-slate-600 text-[8px] font-bold">
              (Light stops at Retina!)
            </text>
          </g>
        )}
      </g>

      {/* Interactive object distance pills inside bottom of canvas */}
      {!isCorneaOnly && (
        <g transform="translate(36, 294)">
          <text x="0" y="16" className="fill-slate-700 text-[9px] font-bold">
            Move Object:
          </text>
          {['far', 'mid', 'near'].map((m, idx) => {
            const active = objMode === m;
            return (
              <g key={m} transform={`translate(${70 + idx * 66}, 0)`} onClick={() => setObjMode(m)} className="cursor-pointer">
                <rect x="0" y="0" width="60" height="24" rx="6" fill={active ? '#0f766e' : '#f1f5f9'} stroke={active ? '#0f766e' : '#cbd5e1'} />
                <text x="30" y="15.5" textAnchor="middle" className="text-[8.5px] font-bold" fill={active ? '#ffffff' : '#334155'}>
                  {objPresets[m].label}
                </text>
              </g>
            );
          })}
        </g>
      )}

      {/* Right-top optical legend */}
      <rect x="478" y="54" width="126" height="92" rx="10" fill="#f8fafc" stroke="#cbd5e1" />
      <text x="541" y="72" textAnchor="middle" className="fill-slate-800 text-[9px] font-bold">
        Refraction Roles
      </text>
      <text x="541" y="90" textAnchor="middle" className="fill-orange-700 text-[8.2px] font-semibold">
        1. Cornea: Most refraction
      </text>
      <text x="541" y="106" textAnchor="middle" className="fill-sky-700 text-[8.2px] font-semibold">
        2. Lens: Fine adjustment
      </text>
      <text x="541" y="122" textAnchor="middle" className="fill-red-700 text-[8.2px] font-semibold">
        3. Retina: Real inverted
      </text>
      <text x="541" y="136" textAnchor="middle" className="fill-violet-700 text-[8.2px] font-semibold">
        4. Nerve: Neural signal
      </text>
    </LabCanvas>
  );
}

// =====================================================================
// SIM 02: Power of Accommodation & Ciliary Muscles (CH10-SIM-02)
// =====================================================================

export function Sim02AccommodationMuscles({ preset = 'sandbox', values = {} }) {
  const isDistant = preset === 'distant';
  const isNear = preset === 'near';

  const objDist = isDistant ? 200 : isNear ? 25 : clampVal(values.objDist ?? 100, 25, 200);
  const tension = isDistant ? 5 : isNear ? 95 : clampVal(values.muscleTension ?? 40, 0, 100);

  // Required tension increases monotonically as objDist drops from 200 cm -> 25 cm
  const requiredTension = clampVal(((200 - objDist) / 175) * 90 + 5, 5, 95);
  const deltaTension = tension - requiredTension;
  const isFocused = Math.abs(deltaTension) <= 9;

  const eyeCx = 446;
  const eyeCy = 166;
  const eyeRx = 82;
  const eyeRy = 68;
  const retinaX = eyeCx + eyeRx - 6; // 522
  const lensX = eyeCx - 44; // 402
  const lensBulge = 8 + (tension / 100) * 11;

  // Focus position shifts forward if tension > requiredTension, backward if tension < requiredTension
  const focusX = clampVal(retinaX - deltaTension * 1.15, lensX + 36, 595);
  const objX = isDistant ? 42 : clampVal(270 - (objDist / 200) * 210, 48, 252);
  const bounds = { xMin: 30, xMax: 608, yMin: 46, yMax: 274 };

  const muscleLabel = tension < 30 ? 'Relaxed' : tension > 70 ? 'Contracted' : 'Partially Contracted';
  const lensShapeLabel = tension < 30 ? 'Thin (Longer f)' : tension > 70 ? 'Thick (Shorter f)' : 'Moderate Curvature';

  return (
    <LabCanvas showBench={false}>
      <Banner title="10.1.1 Power of Accommodation — Ciliary Muscles Adjust Lens Curvature for Fixed Retina" />
      <rect x="22" y="40" width="596" height="302" rx="14" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.4" />

      {/* Optical axis */}
      <line x1="36" y1={eyeCy} x2={retinaX + 14} y2={eyeCy} stroke="#cbd5e1" strokeWidth="1.2" />

      {/* Object source */}
      {isDistant ? (
        <g>
          <text x="58" y="114" textAnchor="middle" className="fill-teal-800 text-[9px] font-bold">
            Distant Object (≈ ∞)
          </text>
          <RaySegment x1="38" y1={eyeCy - 20} x2={lensX} y2={eyeCy - 20} color="#ea580c" width={1.9} />
          <RaySegment x1="38" y1={eyeCy + 20} x2={lensX} y2={eyeCy + 20} color="#ea580c" width={1.9} />
          <EyeInternalRays entryX={lensX} yTop={eyeCy - 20} yBot={eyeCy + 20} focusX={focusX} focusY={eyeCy} retinaX={retinaX} bounds={bounds} />
        </g>
      ) : (
        <g>
          <circle cx={objX} cy={eyeCy} r="5.5" fill="#0f766e" stroke="#ffffff" strokeWidth="1.5" />
          <text x={objX} y={eyeCy - 12} textAnchor="middle" className="fill-teal-800 font-mono text-[8.8px] font-bold">
            Object ({objDist} cm)
          </text>
          <RaySegment x1={objX} y1={eyeCy} x2={lensX} y2={eyeCy - 22} color="#ea580c" width={1.85} />
          <RaySegment x1={objX} y1={eyeCy} x2={lensX} y2={eyeCy + 22} color="#ea580c" width={1.85} />
          <EyeInternalRays entryX={lensX} yTop={eyeCy - 22} yBot={eyeCy + 22} focusX={focusX} focusY={eyeCy} retinaX={retinaX} bounds={bounds} />
        </g>
      )}

      <SchematicEyeball
        cx={eyeCx}
        cy={eyeCy}
        rx={eyeRx}
        ry={eyeRy}
        lensOffset={-44}
        lensBulge={lensBulge}
        muscleTension={tension}
        retinaHighlight={isFocused}
        showOpticNerve={false}
        label="Fixed Retina Plane"
      />

      {/* Callout cards at bottom */}
      <g transform="translate(36, 266)">
        <rect x="0" y="0" width="176" height="62" rx="10" fill="#fef2f2" stroke="#fca5a5" />
        <text x="88" y="18" textAnchor="middle" className="fill-red-800 text-[9px] font-bold">
          Ciliary Muscles: {muscleLabel}
        </text>
        <text x="88" y="34" textAnchor="middle" className="fill-slate-700 text-[8.2px] font-semibold">
          {tension >= 60 ? 'Ligament tension decreases' : 'Ligaments pull lens flatter'}
        </text>
        <text x="88" y="49" textAnchor="middle" className="fill-slate-600 font-mono text-[8.5px] font-bold">
          Contraction: {tension}%
        </text>
      </g>

      <g transform="translate(226, 266)">
        <rect x="0" y="0" width="184" height="62" rx="10" fill="#f0f9ff" stroke="#7dd3fc" />
        <text x="92" y="18" textAnchor="middle" className="fill-sky-900 text-[9px] font-bold">
          Eye Lens: {lensShapeLabel}
        </text>
        <text x="92" y="35" textAnchor="middle" className="fill-slate-700 text-[8.2px] font-semibold">
          {tension >= 60 ? 'Curvature ↑ → Focal length ↓' : 'Curvature ↓ → Focal length ↑'}
        </text>
        <text x="92" y="50" textAnchor="middle" className="fill-sky-800 font-mono text-[8.3px] font-bold">
          Image distance v = Fixed
        </text>
      </g>

      <g transform="translate(424, 266)">
        <rect
          x="0"
          y="0"
          width="180"
          height="62"
          rx="10"
          fill={isFocused ? '#f0fdfa' : '#fffbeb'}
          stroke={isFocused ? '#0f766e' : '#f59e0b'}
          strokeWidth="1.6"
        />
        <text x="90" y="20" textAnchor="middle" className="text-[9.5px] font-bold" fill={isFocused ? '#0f766e' : '#b45309'}>
          {isFocused ? 'Sharp Focus on Retina ✓' : deltaTension > 0 ? 'Focus Before Retina' : 'Focus Behind Retina'}
        </text>
        <text x="90" y="37" textAnchor="middle" className="fill-slate-700 text-[8.2px] font-semibold">
          {isFocused
            ? 'Muscle state matches distance'
            : deltaTension > 0
              ? 'Relax ciliary muscles slightly'
              : 'Contract ciliary muscles more'}
        </text>
        <text x="90" y="52" textAnchor="middle" className="fill-slate-600 font-mono text-[8px] font-bold">
          Target tension ≈ {Math.round(requiredTension)}%
        </text>
      </g>
    </LabCanvas>
  );
}

// =====================================================================
// SIM 03: Near Point, Far Point & Accommodation Limits (CH10-SIM-03)
// =====================================================================

export function Sim03NearFarPointLimits({ preset = 'bench', values = {} }) {
  const isInfinity = preset === 'infinity';
  const cardDist = preset === 'near_limit' ? 25 : preset === 'too_close' ? 14 : isInfinity ? Infinity : clampVal(values.cardDist ?? 45, 10, 120);

  const eyeCx = 468;
  const eyeCy = 158;
  const eyeRx = 82;
  const eyeRy = 68;
  const lensX = eyeCx - 44; // 424
  const retinaX = eyeCx + eyeRx - 6; // 544
  const bounds = { xMin: 30, xMax: 608, yMin: 44, yMax: 266 };

  const belowNearPoint = !isInfinity && cardDist < 25;
  // Accommodation saturates below 25 cm (max power corresponds to 25 cm focus)
  const effectiveDist = isInfinity ? Infinity : Math.max(25, cardDist);
  const tension = isInfinity ? 5 : clampVal(((120 - effectiveDist) / 95) * 90 + 5, 10, 96);
  const lensBulge = 8 + (tension / 100) * 11;

  // When cardDist < 25, rays converge behind retina proportional to (25 - cardDist)
  const focusX = belowNearPoint ? retinaX + (25 - cardDist) * 3.4 : retinaX;

  // Map cardDist 10..120 cm to optical bench x = 285..64
  const cardX = isInfinity ? 46 : clampVal(300 - (cardDist / 120) * 236, 56, 285);
  const x25 = 300 - (25 / 120) * 236; // ~250.8

  return (
    <LabCanvas showBench={false}>
      <Banner title="10.1.1 Normal Eye Range of Vision — Near Point (≈ 25 cm) to Far Point (∞)" />
      <rect x="22" y="40" width="596" height="302" rx="14" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.4" />

      {/* Optical bench ruler */}
      <line x1="48" y1="234" x2="368" y2="234" stroke="#64748b" strokeWidth="2" />
      {[120, 90, 60, 25, 10].map((cm) => {
        const tx = 300 - (cm / 120) * 236;
        const is25 = cm === 25;
        return (
          <g key={cm}>
            <line x1={tx} y1="229" x2={tx} y2="239" stroke={is25 ? '#0f766e' : '#64748b'} strokeWidth={is25 ? 2.2 : 1.4} />
            <text x={tx} y="252" textAnchor="middle" className={`font-mono text-[8.5px] font-bold ${is25 ? 'fill-teal-700' : 'fill-slate-600'}`}>
              {is25 ? '25 cm (N)' : `${cm}`}
            </text>
          </g>
        );
      })}
      {/* Blur zone shading below 25 cm */}
      <rect x={x25} y="226" width={300 - x25} height="12" fill="#fee2e2" fillOpacity="0.65" />

      {/* Reading card or Infinity source */}
      {isInfinity ? (
        <g>
          <text x="78" y="106" textAnchor="middle" className="fill-teal-800 text-[9.5px] font-bold">
            Far Point (∞): Parallel Rays
          </text>
          <RaySegment x1="42" y1={eyeCy - 20} x2={lensX} y2={eyeCy - 20} color="#0284c7" width={1.9} />
          <RaySegment x1="42" y1={eyeCy + 20} x2={lensX} y2={eyeCy + 20} color="#0284c7" width={1.9} />
          <EyeInternalRays entryX={lensX} yTop={eyeCy - 20} yBot={eyeCy + 20} focusX={retinaX} focusY={eyeCy} retinaX={retinaX} bounds={bounds} color="#0284c7" />
        </g>
      ) : (
        <g>
          <rect x={cardX - 16} y={eyeCy - 26} width="32" height="52" rx="4" fill="#fefce8" stroke="#ca8a04" strokeWidth="1.8" />
          <text x={cardX} y={eyeCy - 4} textAnchor="middle" className="fill-slate-800 font-mono text-[10px] font-bold">
            ABC
          </text>
          <text x={cardX} y={eyeCy + 12} textAnchor="middle" className="fill-slate-600 font-mono text-[7.5px] font-bold">
            {cardDist} cm
          </text>
          <RaySegment x1={cardX + 16} y1={eyeCy} x2={lensX} y2={eyeCy - 21} color="#ea580c" width={1.8} />
          <RaySegment x1={cardX + 16} y1={eyeCy} x2={lensX} y2={eyeCy + 21} color="#ea580c" width={1.8} />
          <EyeInternalRays
            entryX={lensX}
            yTop={eyeCy - 21}
            yBot={eyeCy + 21}
            focusX={focusX}
            focusY={eyeCy}
            retinaX={retinaX}
            bounds={bounds}
            color="#ea580c"
          />
        </g>
      )}

      <SchematicEyeball
        cx={eyeCx}
        cy={eyeCy}
        rx={eyeRx}
        ry={eyeRy}
        lensOffset={-44}
        lensBulge={lensBulge}
        muscleTension={tension}
        retinaHighlight={!belowNearPoint}
        showOpticNerve={false}
        label="Normal Eye Model"
      />

      {/* Constant retinal image-distance bracket */}
      <line x1={lensX} y1={eyeCy + eyeRy + 26} x2={retinaX} y2={eyeCy + eyeRy + 26} stroke="#0f766e" strokeWidth="1.6" />
      <text x={(lensX + retinaX) / 2} y={eyeCy + eyeRy + 39} textAnchor="middle" className="fill-teal-800 font-mono text-[8.5px] font-bold">
        v = Fixed Lens-to-Retina Distance
      </text>

      {/* Status readout box */}
      <rect
        x="36"
        y="268"
        width="340"
        height="58"
        rx="10"
        fill={belowNearPoint ? '#fef2f2' : '#f0fdfa'}
        stroke={belowNearPoint ? '#ef4444' : '#0f766e'}
        strokeWidth="1.5"
      />
      <text x="206" y="289" textAnchor="middle" className="text-[10px] font-bold" fill={belowNearPoint ? '#b91c1c' : '#0f766e'}>
        {belowNearPoint
          ? `Blurred Vision (${cardDist} cm < 25 cm Near Point Limit)`
          : isInfinity
            ? 'Sharp Focus at Far Point (∞) — Relaxed Lens ✓'
            : `Sharp Focus at ${cardDist} cm (Within 25 cm – ∞ Range) ✓`}
      </text>
      <text x="206" y="308" textAnchor="middle" className="fill-slate-700 text-[8.5px] font-semibold">
        {belowNearPoint
          ? 'Eye lens cannot decrease focal length below its minimum limit; rays converge behind retina'
          : 'Focal length f adjusts automatically while image distance v remains fixed'}
      </text>
    </LabCanvas>
  );
}

// =====================================================================
// SIM 04: Myopia — Ray Diagram, Correction & Far-Point Calculation (CH10-SIM-04)
// =====================================================================

export function Sim04MyopiaCorrection({ preset = 'corrected_sandbox', values = {} }) {
  const isElongated = preset === 'uncorrected_elongated';
  const isCurved = preset === 'uncorrected_curved';
  const isCase80 = preset === 'case_80cm';
  const isCase120 = preset === 'case_120cm';
  const isWrongConvex = preset === 'wrong_convex';
  const isUncorrected = isElongated || isCurved;

  const farPointCm = isCase80 ? 80 : isCase120 ? 120 : clampVal(values.farPointCm ?? 80, 40, 200);
  const farPointM = farPointCm / 100;
  const reqPowerD = -1 / farPointM;
  const spectacleP = isUncorrected
    ? 0
    : isCase80
      ? -1.25
      : isCase120
        ? -1 / 1.2
        : isWrongConvex
          ? 1.5
          : clampVal(values.spectacleP ?? -1.25, -3.0, 1.5);

  const eyeCx = 468;
  const eyeCy = 152;
  const eyeRx = isElongated ? 94 : 80;
  const eyeRy = 66;
  const lensX = 468 - 44; // 424
  const retinaX = eyeCx + eyeRx - 6;
  const specX = 304;
  const bounds = { xMin: 28, xMax: 610, yMin: 44, yMax: 246 };

  // Uncorrected distant focus falls in front of retina by myopia error
  const myopiaShiftPx = 38;
  const baseFocusX = retinaX - myopiaShiftPx;
  // Spectacle lens shifts convergence back proportionally to -spectacleP / |reqPowerD|
  const correctionRatio = spectacleP / reqPowerD; // +1 means exact correction!
  const actualFocusX = clampVal(baseFocusX + correctionRatio * myopiaShiftPx, lensX + 26, 600);
  const isRestored = !isUncorrected && Math.abs(spectacleP - reqPowerD) <= 0.11;

  // Virtual image point of spectacle lens for parallel incoming rays: at farPoint marker when corrected
  const farMarkerX = clampVal(specX - 180 * (80 / farPointCm), 52, specX - 42);
  const ySpecHit = 20;
  // After spectacle lens, ray slope from (specX, eyeCy ± ySpecHit) toward lensX
  const virtualX = spectacleP < -0.05 ? specX - (specX - farMarkerX) * Math.abs(reqPowerD / spectacleP) : null;
  const yLensTop =
    spectacleP < -0.05 && virtualX !== null
      ? eyeCy - ySpecHit - (ySpecHit * (lensX - specX)) / Math.max(38, specX - virtualX)
      : spectacleP > 0.05
        ? eyeCy - ySpecHit + (ySpecHit * (lensX - specX) * spectacleP) / 480
        : eyeCy - ySpecHit;
  const yLensBot = 2 * eyeCy - yLensTop;

  const specType = spectacleP < -0.05 ? 'concave' : spectacleP > 0.05 ? 'convex' : 'plano';

  return (
    <LabCanvas showBench={false}>
      <Banner title="10.2(a) Myopia (Near-Sightedness) — Diverging Concave Lens Shifts Focus Back to Retina" />
      <rect x="22" y="40" width="596" height="302" rx="14" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.4" />

      {/* Optical axis & Far Point marker */}
      <line x1="36" y1={eyeCy} x2={retinaX + 10} y2={eyeCy} stroke="#cbd5e1" strokeWidth="1.2" />
      <circle cx={farMarkerX} cy={eyeCy} r="4" fill="#0f766e" />
      <line x1={farMarkerX} y1={eyeCy - 24} x2={farMarkerX} y2={eyeCy + 24} stroke="#0f766e" strokeWidth="1.3" strokeDasharray="3 3" />
      <text x={farMarkerX} y={eyeCy - 29} textAnchor="middle" className="fill-teal-800 font-mono text-[8.5px] font-bold">
        Far Point ({fmtNum(farPointM, 2)} m)
      </text>

      {/* Incoming parallel rays from infinity (u = -∞) */}
      <RaySegment x1="38" y1={eyeCy - ySpecHit} x2={isUncorrected ? lensX : specX} y2={eyeCy - ySpecHit} color="#ea580c" width={1.85} arrowPos={0.42} />
      <RaySegment x1="38" y1={eyeCy + ySpecHit} x2={isUncorrected ? lensX : specX} y2={eyeCy + ySpecHit} color="#ea580c" width={1.85} arrowPos={0.42} />

      {!isUncorrected && (
        <g>
          <SpectacleLens
            type={specType}
            x={specX}
            cy={eyeCy}
            halfH={42}
            power={spectacleP}
            label={`${specType === 'concave' ? 'Concave' : specType === 'convex' ? 'Convex' : 'Plano'} ${fmtSigned(spectacleP, 2)} D`}
          />
          <RaySegment x1={specX} y1={eyeCy - ySpecHit} x2={lensX} y2={clampVal(yLensTop, eyeCy - 30, eyeCy - 6)} color="#0284c7" width={1.8} arrow={false} />
          <RaySegment x1={specX} y1={eyeCy + ySpecHit} x2={lensX} y2={clampVal(yLensBot, eyeCy + 6, eyeCy + 30)} color="#0284c7" width={1.8} arrow={false} />
          {/* Dashed backward virtual ray from spectacle lens to far point */}
          {specType === 'concave' && isRestored && (
            <g>
              <RaySegment x1={farMarkerX} y1={eyeCy} x2={specX} y2={eyeCy - ySpecHit} color="#0f766e" dashed arrow={false} width={1.4} />
              <RaySegment x1={farMarkerX} y1={eyeCy} x2={specX} y2={eyeCy + ySpecHit} color="#0f766e" dashed arrow={false} width={1.4} />
            </g>
          )}
        </g>
      )}

      {/* Inside eye rays */}
      <EyeInternalRays
        entryX={lensX}
        yTop={isUncorrected ? eyeCy - ySpecHit : clampVal(yLensTop, eyeCy - 30, eyeCy - 6)}
        yBot={isUncorrected ? eyeCy + ySpecHit : clampVal(yLensBot, eyeCy + 6, eyeCy + 30)}
        focusX={actualFocusX}
        focusY={eyeCy}
        retinaX={retinaX}
        bounds={bounds}
        color={isRestored ? '#0f766e' : '#ea580c'}
      />

      <SchematicEyeball
        cx={eyeCx}
        cy={eyeCy}
        rx={eyeRx}
        ry={eyeRy}
        lensOffset={424 - eyeCx}
        lensBulge={isCurved ? 18 : 11}
        muscleTension={isCurved ? 80 : 30}
        retinaHighlight={isRestored}
        showOpticNerve={false}
        label={isElongated ? 'Elongated Eyeball' : isCurved ? 'Excess Lens Curvature' : 'Myopic Eye'}
      />

      {/* Formula & Calculation Panel */}
      <rect x="34" y="250" width="342" height="78" rx="10" fill="#f8fafc" stroke="#cbd5e1" />
      <text x="205" y="268" textAnchor="middle" className="fill-slate-800 font-mono text-[9.5px] font-bold">
        1/f = 1/v − 1/u   (u = −∞,  v = −{fmtNum(farPointM, 2)} m)
      </text>
      <text x="205" y="286" textAnchor="middle" className="fill-teal-800 font-mono text-[9.5px] font-bold">
        f = −{fmtNum(farPointM, 2)} m   ⇒   Required P = {fmtSigned(reqPowerD, 2)} D
      </text>
      <text x="205" y="304" textAnchor="middle" className="fill-slate-600 text-[8.3px] font-semibold">
        {isUncorrected
          ? 'Uncorrected: Distant parallel rays converge BEFORE the retina'
          : 'Concave lens forms virtual image at far point (f < 0, P < 0)'}
      </text>
      <text x="205" y="319" textAnchor="middle" className="fill-slate-500 text-[7.8px] font-semibold">
        Ideal thin-lens model (negligible vertex distance)
      </text>

      {/* Status card */}
      <rect
        x="388"
        y="250"
        width="218"
        height="78"
        rx="10"
        fill={isRestored ? '#f0fdfa' : '#fef2f2'}
        stroke={isRestored ? '#0f766e' : '#ef4444'}
        strokeWidth="1.6"
      />
      <text x="497" y="274" textAnchor="middle" className="text-[10px] font-bold" fill={isRestored ? '#0f766e' : '#b91c1c'}>
        {isUncorrected
          ? 'Focus In Front of Retina'
          : isRestored
            ? 'Retinal Focus Restored ✓'
            : spectacleP > 0
              ? 'Wrong Lens (Convex Worsens!)'
              : Math.abs(spectacleP) < Math.abs(reqPowerD)
                ? 'Under-Corrected (Still Before Retina)'
                : 'Over-Corrected (Past Retina)'}
      </text>
      <text x="497" y="294" textAnchor="middle" className="fill-slate-700 font-mono text-[9px] font-bold">
        Spectacle: {isUncorrected ? 'None' : `${fmtSigned(spectacleP, 2)} D`}
      </text>
      <text x="497" y="313" textAnchor="middle" className="fill-slate-600 text-[8.2px] font-semibold">
        {isWrongConvex ? 'Convex adds convergence; blurs more' : 'Match P to −1 / Far Point (m)'}
      </text>
    </LabCanvas>
  );
}

// =====================================================================
// SIM 05: Hypermetropia — Ray Diagram, Correction & Near-Point Calc (CH10-SIM-05)
// =====================================================================

export function Sim05HypermetropiaCorrection({ preset = 'corrected_sandbox', values = {} }) {
  const isShort = preset === 'uncorrected_short';
  const isWeak = preset === 'uncorrected_weak';
  const isCase1m = preset === 'case_1m';
  const isWrongConcave = preset === 'wrong_concave';
  const isUncorrected = isShort || isWeak;

  const nearPointCm = isCase1m ? 100 : clampVal(values.nearPointCm ?? 100, 50, 150);
  const nearPointM = nearPointCm / 100;
  // 1/f = 1/(-nearPointM) - 1/(-0.25) = 4 - 1/nearPointM
  const reqPowerD = 4 - 1 / nearPointM;
  const reqFocalM = 1 / reqPowerD;

  const spectacleP = isUncorrected
    ? 0
    : isCase1m
      ? 3.0
      : isWrongConcave
        ? -1.5
        : clampVal(values.spectacleP ?? 3.0, -2.0, 4.5);

  const eyeCx = 466;
  const eyeCy = 152;
  const eyeRx = isShort ? 66 : 80;
  const eyeRy = 66;
  const lensX = 466 - 44; // 422
  const retinaX = eyeCx + eyeRx - 6;
  const specX = 314;
  const bounds = { xMin: 28, xMax: 610, yMin: 44, yMax: 244 };

  // Normal near point N at 25 cm, receded near point N' strictly left of N
  const nearObjX = 246;
  const recededX = clampVal(246 - 24 - (nearPointCm - 50) * 1.4, 54, 218);

  // Focus behind retina when uncorrected; spectacle convex lens brings focus onto retina
  const behindShiftPx = 46;
  const uncorrFocusX = retinaX + behindShiftPx;
  const correctionRatio = spectacleP / reqPowerD;
  const actualFocusX = clampVal(uncorrFocusX - correctionRatio * behindShiftPx, lensX + 34, 602);
  const isRestored = !isUncorrected && Math.abs(spectacleP - reqPowerD) <= 0.2;

  const ySpecHit = 15;
  // Rays from nearObjX hit spectacle lens, then converge slightly (convex) or diverge more (concave)
  const yLensTop = isUncorrected
    ? eyeCy - 23
    : isRestored
      ? clampVal(eyeCy - ySpecHit - ySpecHit * ((lensX - specX) / Math.max(40, specX - recededX)), eyeCy - 29, eyeCy - 8)
      : clampVal(eyeCy - ySpecHit - 8 + spectacleP * 2.2, eyeCy - 30, eyeCy - 8);
  const yLensBot = 2 * eyeCy - yLensTop;
  const specType = spectacleP > 0.05 ? 'convex' : spectacleP < -0.05 ? 'concave' : 'plano';

  return (
    <LabCanvas showBench={false}>
      <Banner title="10.2(b) Hypermetropia (Far-Sightedness) — Converging Convex Lens Focuses Near Rays on Retina" />
      <rect x="22" y="40" width="596" height="302" rx="14" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.4" />

      <line x1="36" y1={eyeCy} x2={606} y2={eyeCy} stroke="#cbd5e1" strokeWidth="1.2" />

      {/* Receded near point N' (virtual image formed by convex spectacle lens) */}
      <circle cx={recededX} cy={eyeCy} r="3.8" fill="#7c3aed" />
      <text x={recededX} y={eyeCy - 14} textAnchor="middle" className="fill-violet-800 font-mono text-[8.2px] font-bold">
        N′ ({fmtNum(nearPointM, 2)} m)
      </text>

      {/* Normal reading object N at 25 cm (u = -0.25 m) */}
      <circle cx={nearObjX} cy={eyeCy} r="4.5" fill="#0f766e" stroke="#ffffff" strokeWidth="1.3" />
      <text x={nearObjX} y={eyeCy + 20} textAnchor="middle" className="fill-teal-800 font-mono text-[8.5px] font-bold">
        N (25 cm)
      </text>

      {/* Rays from N(25 cm) */}
      <RaySegment x1={nearObjX} y1={eyeCy} x2={isUncorrected ? lensX : specX} y2={eyeCy - ySpecHit} color="#ea580c" width={1.85} />
      <RaySegment x1={nearObjX} y1={eyeCy} x2={isUncorrected ? lensX : specX} y2={eyeCy + ySpecHit} color="#ea580c" width={1.85} />

      {!isUncorrected && (
        <g>
          <SpectacleLens
            type={specType}
            x={specX}
            cy={eyeCy}
            halfH={42}
            power={spectacleP}
            label={`${specType === 'convex' ? 'Convex' : specType === 'concave' ? 'Concave' : 'Plano'} ${fmtSigned(spectacleP, 2)} D`}
          />
          <RaySegment x1={specX} y1={eyeCy - ySpecHit} x2={lensX} y2={yLensTop} color="#0284c7" width={1.8} arrow={false} />
          <RaySegment x1={specX} y1={eyeCy + ySpecHit} x2={lensX} y2={yLensBot} color="#0284c7" width={1.8} arrow={false} />
          {/* Dashed backward virtual image extension to N' when convex */}
          {specType === 'convex' && isRestored && (
            <g>
              <RaySegment x1={recededX} y1={eyeCy} x2={specX} y2={eyeCy - ySpecHit} color="#7c3aed" dashed arrow={false} width={1.4} />
              <RaySegment x1={recededX} y1={eyeCy} x2={specX} y2={eyeCy + ySpecHit} color="#7c3aed" dashed arrow={false} width={1.4} />
            </g>
          )}
        </g>
      )}

      <EyeInternalRays
        entryX={lensX}
        yTop={isUncorrected ? eyeCy - 23 : yLensTop}
        yBot={isUncorrected ? eyeCy + 23 : yLensBot}
        focusX={actualFocusX}
        focusY={eyeCy}
        retinaX={retinaX}
        bounds={bounds}
        color={isRestored ? '#0f766e' : '#ea580c'}
        showBehindDashed
      />

      <SchematicEyeball
        cx={eyeCx}
        cy={eyeCy}
        rx={eyeRx}
        ry={eyeRy}
        lensOffset={422 - eyeCx}
        lensBulge={isWeak ? 7 : 12}
        muscleTension={isWeak ? 20 : 60}
        retinaHighlight={isRestored}
        showOpticNerve={false}
        label={isShort ? 'Too-Short Eyeball' : isWeak ? 'Too-Long Eye Focal Length' : 'Hypermetropic Eye'}
      />

      {/* Calculation Panel */}
      <rect x="34" y="250" width="342" height="78" rx="10" fill="#f8fafc" stroke="#cbd5e1" />
      <text x="205" y="268" textAnchor="middle" className="fill-slate-800 font-mono text-[9.3px] font-bold">
        1/f = 1/v − 1/u   (u = −0.25 m,  v = −{fmtNum(nearPointM, 2)} m)
      </text>
      <text x="205" y="286" textAnchor="middle" className="fill-teal-800 font-mono text-[9.3px] font-bold">
        1/f = {fmtSigned(reqPowerD, 2)} m⁻¹  ⇒  f = {fmtSigned(reqFocalM, 3)} m,  P = {fmtSigned(reqPowerD, 2)} D
      </text>
      <text x="205" y="304" textAnchor="middle" className="fill-slate-600 text-[8.2px] font-semibold">
        {isUncorrected
          ? 'Dashed behind retina = hypothetical convergence (light stops at retina)'
          : 'v is negative because convex lens forms virtual image at N′ on object side'}
      </text>
      <text x="205" y="319" textAnchor="middle" className="fill-slate-500 text-[7.8px] font-semibold">
        Ideal thin-lens model (negligible vertex distance)
      </text>

      {/* Status Box */}
      <rect
        x="388"
        y="250"
        width="218"
        height="78"
        rx="10"
        fill={isRestored ? '#f0fdfa' : '#fef2f2'}
        stroke={isRestored ? '#0f766e' : '#ef4444'}
        strokeWidth="1.6"
      />
      <text x="497" y="274" textAnchor="middle" className="text-[10px] font-bold" fill={isRestored ? '#0f766e' : '#b91c1c'}>
        {isUncorrected
          ? 'Converges Behind Retina'
          : isRestored
            ? 'Near Focus Restored ✓'
            : spectacleP < 0
              ? 'Wrong Lens (Concave Worsens!)'
              : spectacleP < reqPowerD
                ? 'Under-Powered (Still Behind)'
                : 'Over-Powered (Before Retina)'}
      </text>
      <text x="497" y="294" textAnchor="middle" className="fill-slate-700 font-mono text-[9px] font-bold">
        Spectacle: {isUncorrected ? 'None' : `${fmtSigned(spectacleP, 2)} D`}
      </text>
      <text x="497" y="313" textAnchor="middle" className="fill-slate-600 text-[8.2px] font-semibold">
        {isWrongConcave ? 'Concave diverges rays further back' : 'Positive convex power aids near reading'}
      </text>
    </LabCanvas>
  );
}

// =====================================================================
// SIM 06: Presbyopia & Bifocal Lens Explorer (CH10-SIM-06)
// =====================================================================

export function Sim06PresbyopiaBifocal({ preset = 'age_compare', values = {} }) {
  const isCompare = preset === 'age_compare';
  const isNearAid = preset === 'near_aid';
  const isBifocalFar = preset === 'bifocal_far';
  const isBifocalNear = preset === 'bifocal_near';

  const cardDist = clampVal(values.cardDist ?? 30, 20, 80);

  if (isCompare || isNearAid) {
    const presbyNearCm = 55;
    const presbySharp = isNearAid || cardDist >= presbyNearCm;
    const normalSharp = cardDist >= 25;

    const cardX = clampVal(220 - ((cardDist - 20) / 60) * 145, 58, 220);
    const topCy = 112;
    const botCy = 236;
    const eyeCx = 468;
    const lensX = eyeCx - 42;
    const retinaX = eyeCx + 68;
    const bounds = { xMin: 30, xMax: 604, yMin: 44, yMax: 332 };

    const topFocusX = normalSharp ? retinaX : retinaX + (25 - cardDist) * 3;
    const botFocusX = presbySharp ? retinaX : retinaX + (presbyNearCm - cardDist) * 1.1;

    return (
      <LabCanvas showBench={false}>
        <Banner
          title={
            isNearAid
              ? 'Simple Presbyopia + Convex Reading Aid — Restores Near Focus Despite Reduced Flexibility'
              : '10.2(c) Presbyopia — Weakened Ciliary Muscles & Stiffer Lens Cause Near Point to Recede'
          }
        />
        <rect x="22" y="40" width="596" height="302" rx="14" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.4" />

        {/* Top row: Normal eye */}
        <text x="48" y="64" className="fill-teal-800 text-[9.5px] font-bold">
          1. Typical Young Eye (Near Point ≈ 25 cm)
        </text>
        <rect x={cardX - 14} y={topCy - 20} width="28" height="40" rx="4" fill="#fefce8" stroke="#ca8a04" strokeWidth="1.5" />
        <text x={cardX} y={topCy + 3} textAnchor="middle" className="fill-slate-800 font-mono text-[8.5px] font-bold">
          {cardDist}cm
        </text>
        <RaySegment x1={cardX + 14} y1={topCy} x2={lensX} y2={topCy - 16} color="#0284c7" width={1.7} />
        <RaySegment x1={cardX + 14} y1={topCy} x2={lensX} y2={topCy + 16} color="#0284c7" width={1.7} />
        <EyeInternalRays entryX={lensX} yTop={topCy - 16} yBot={topCy + 16} focusX={topFocusX} focusY={topCy} retinaX={retinaX} bounds={bounds} color="#0284c7" />
        <SchematicEyeball cx={eyeCx} cy={topCy} rx={74} ry={48} lensOffset={-42} lensBulge={13} muscleTension={75} retinaHighlight={normalSharp} showOpticNerve={false} label="" />
        <text x="582" y={topCy + 4} textAnchor="middle" className={`text-[9px] font-bold ${normalSharp ? 'fill-teal-700' : 'fill-red-600'}`}>
          {normalSharp ? 'Sharp' : 'Blur'}
        </text>

        <line x1="36" y1="174" x2="604" y2="174" stroke="#e2e8f0" strokeWidth="1.4" />

        {/* Bottom row: Presbyopic eye */}
        <text x="48" y="196" className="fill-amber-800 text-[9.5px] font-bold">
          2. Presbyopic Eye (Receded Near Point ≈ 55 cm){isNearAid ? ' + Convex Reading Aid' : ''}
        </text>
        <rect x={cardX - 14} y={botCy - 20} width="28" height="40" rx="4" fill="#fefce8" stroke="#ca8a04" strokeWidth="1.5" />
        <text x={cardX} y={botCy + 3} textAnchor="middle" className="fill-slate-800 font-mono text-[8.5px] font-bold">
          {cardDist}cm
        </text>
        {isNearAid ? (
          <g>
            <SpectacleLens type="convex" x={338} cy={botCy} halfH={30} power={2.0} label="Reading Aid (+)" />
            <RaySegment x1={cardX + 14} y1={botCy} x2={338} y2={botCy - 16} color="#ea580c" width={1.7} />
            <RaySegment x1={cardX + 14} y1={botCy} x2={338} y2={botCy + 16} color="#ea580c" width={1.7} />
            <RaySegment x1={338} y1={botCy - 16} x2={lensX} y2={botCy - 14} color="#0f766e" width={1.7} arrow={false} />
            <RaySegment x1={338} y1={botCy + 16} x2={lensX} y2={botCy + 14} color="#0f766e" width={1.7} arrow={false} />
            <EyeInternalRays entryX={lensX} yTop={botCy - 14} yBot={botCy + 14} focusX={retinaX} focusY={botCy} retinaX={retinaX} bounds={bounds} color="#0f766e" />
          </g>
        ) : (
          <g>
            <RaySegment x1={cardX + 14} y1={botCy} x2={lensX} y2={botCy - 16} color="#ea580c" width={1.7} />
            <RaySegment x1={cardX + 14} y1={botCy} x2={lensX} y2={botCy + 16} color="#ea580c" width={1.7} />
            <EyeInternalRays entryX={lensX} yTop={botCy - 16} yBot={botCy + 16} focusX={botFocusX} focusY={botCy} retinaX={retinaX} bounds={bounds} color="#ea580c" />
          </g>
        )}
        <SchematicEyeball cx={eyeCx} cy={botCy} rx={74} ry={48} lensOffset={-42} lensBulge={8} muscleTension={25} retinaHighlight={presbySharp} showOpticNerve={false} label="" />
        <text x="582" y={botCy + 4} textAnchor="middle" className={`text-[9px] font-bold ${presbySharp ? 'fill-teal-700' : 'fill-red-600'}`}>
          {presbySharp ? 'Sharp ✓' : 'Blurred'}
        </text>

        <text x="320" y="328" textAnchor="middle" className="fill-slate-600 text-[8.5px] font-semibold">
          Qualitative educational comparison — presbyopia reduces lens flexibility with age
        </text>
      </LabCanvas>
    );
  }

  // Bifocal Explorer (Upper Concave for Distant, Lower Convex for Near)
  const bifocalX = 286;
  const eyeCx = 468;
  const eyeCy = 166;
  const lensX = eyeCx - 44;
  const retinaX = eyeCx + 74;
  const bounds = { xMin: 28, xMax: 608, yMin: 44, yMax: 274 };

  return (
    <LabCanvas showBench={false}>
      <Banner
        title={
          isBifocalFar
            ? 'Textbook Bifocal Layout: Upper Concave Zone Aids Distant Vision (Myopia)'
            : 'Textbook Bifocal Layout: Lower Convex Zone Aids Near Reading (Presbyopia)'
        }
      />
      <rect x="22" y="40" width="596" height="302" rx="14" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.4" />

      {/* Two-zone Bifocal Lens drawing */}
      {/* Upper Concave zone (y = 104..166) */}
      <path
        d={`M ${bifocalX - 10} 104 L ${bifocalX + 10} 104 Q ${bifocalX + 2} 135 ${bifocalX + 10} 166 L ${bifocalX - 10} 166 Q ${bifocalX - 2} 135 ${bifocalX - 10} 104 Z`}
        fill={isBifocalFar ? '#bae6fd' : '#f1f5f9'}
        fillOpacity={isBifocalFar ? '0.85' : '0.6'}
        stroke={isBifocalFar ? '#0284c7' : '#94a3b8'}
        strokeWidth="2"
      />
      {/* Lower Convex zone (y = 166..228) */}
      <path
        d={`M ${bifocalX} 166 Q ${bifocalX + 16} 197 ${bifocalX} 228 Q ${bifocalX - 16} 197 ${bifocalX} 166 Z`}
        fill={isBifocalNear ? '#fed7aa' : '#f1f5f9'}
        fillOpacity={isBifocalNear ? '0.85' : '0.6'}
        stroke={isBifocalNear ? '#ea580c' : '#94a3b8'}
        strokeWidth="2"
      />
      <line x1={bifocalX - 14} y1="166" x2={bifocalX + 14} y2="166" stroke="#334155" strokeWidth="1.2" strokeDasharray="2 2" />

      <text x={bifocalX} y="92" textAnchor="middle" className="fill-sky-800 text-[8.5px] font-bold">
        Upper: Concave (Distant)
      </text>
      <text x={bifocalX} y="244" textAnchor="middle" className="fill-orange-800 text-[8.5px] font-bold">
        Lower: Convex (Near)
      </text>

      {isBifocalFar ? (
        <g>
          {/* Distant signpost */}
          <rect x="44" y="102" width="64" height="36" rx="6" fill="#ecfdf5" stroke="#0f766e" strokeWidth="1.5" />
          <text x="76" y="124" textAnchor="middle" className="fill-teal-900 text-[8.5px] font-bold">
            Distant Sign
          </text>
          <RaySegment x1="108" y1="118" x2={bifocalX} y2="118" color="#0284c7" width={1.9} />
          <RaySegment x1="108" y1="146" x2={bifocalX} y2="146" color="#0284c7" width={1.9} />
          <RaySegment x1={bifocalX} y1="118" x2={lensX} y2={eyeCy - 24} color="#0284c7" width={1.8} arrow={false} />
          <RaySegment x1={bifocalX} y1="146" x2={lensX} y2={eyeCy - 4} color="#0284c7" width={1.8} arrow={false} />
          <EyeInternalRays entryX={lensX} yTop={eyeCy - 24} yBot={eyeCy - 4} focusX={retinaX} focusY={eyeCy} retinaX={retinaX} bounds={bounds} color="#0f766e" />
        </g>
      ) : (
        <g>
          {/* Near reading book */}
          <rect x="116" y="182" width="44" height="50" rx="5" fill="#fefce8" stroke="#ca8a04" strokeWidth="1.6" />
          <text x="138" y="210" textAnchor="middle" className="fill-slate-800 font-mono text-[8.5px] font-bold">
            Book
          </text>
          <RaySegment x1="160" y1="204" x2={bifocalX} y2="180" color="#ea580c" width={1.9} />
          <RaySegment x1="160" y1="204" x2={bifocalX} y2="214" color="#ea580c" width={1.9} />
          <RaySegment x1={bifocalX} y1="180" x2={lensX} y2={eyeCy + 4} color="#ea580c" width={1.8} arrow={false} />
          <RaySegment x1={bifocalX} y1="214" x2={lensX} y2={eyeCy + 24} color="#ea580c" width={1.8} arrow={false} />
          <EyeInternalRays entryX={lensX} yTop={eyeCy + 4} yBot={eyeCy + 24} focusX={retinaX} focusY={eyeCy} retinaX={retinaX} bounds={bounds} color="#0f766e" />
        </g>
      )}

      <SchematicEyeball
        cx={eyeCx}
        cy={eyeCy}
        rx={80}
        ry={66}
        lensOffset={-44}
        lensBulge={10}
        muscleTension={30}
        retinaHighlight
        showOpticNerve={false}
        label="Myopia + Presbyopia"
      />

      <rect x="44" y="270" width="552" height="56" rx="10" fill="#f0fdfa" stroke="#5eead4" />
      <text x="320" y="292" textAnchor="middle" className="fill-teal-900 text-[9.5px] font-bold">
        {isBifocalFar
          ? 'Looking Straight Ahead (Distant): Light Passes Through Upper Concave Zone → Sharp Focus on Retina ✓'
          : 'Looking Down (Reading): Light Passes Through Lower Convex Zone → Sharp Focus on Retina ✓'}
      </text>
      <text x="320" y="311" textAnchor="middle" className="fill-slate-600 text-[8.3px] font-semibold">
        Illustrative textbook bifocal layout (for coexisting myopia and presbyopia — not a medical prescription)
      </text>
    </LabCanvas>
  );
}

// =====================================================================
// SIM 07: Vision Defect Detective & Exercise 5 Power Converter (CH10-SIM-07)
// =====================================================================

const DETECTIVE_CASES = {
  case_blackboard: {
    title: 'Case 1: Student Cannot Read Distant Blackboard Clearly',
    evidence: 'Distant parallel rays converge BEFORE the retina.',
    defect: 'myopia',
    lens: 'concave',
    focusShift: -40,
  },
  case_book: {
    title: 'Case 2: Reader Holds Newspaper Farther Away to See Clearly',
    evidence: 'Near rays at 25 cm would converge BEHIND the retina.',
    defect: 'hypermetropia',
    lens: 'convex',
    focusShift: 44,
  },
  case_bifocal: {
    title: 'Case 3: Both Distant Signboard & Near Book Appear Blurred',
    evidence: 'Near-sightedness combined with age-related loss of accommodation.',
    defect: 'presbyopia',
    lens: 'bifocal',
    focusShift: -30,
  },
};

export function Sim07VisionDefectDetective({ preset = 'case_blackboard', values = {} }) {
  const [prevPreset, setPrevPreset] = useState(preset);
  const [pickedDefect, setPickedDefect] = useState(null);
  const [pickedLens, setPickedLens] = useState(null);

  if (preset !== prevPreset) {
    setPrevPreset(preset);
    setPickedDefect(null);
    setPickedLens(null);
  }

  const isCase = Boolean(DETECTIVE_CASES[preset]);
  const isEx5Dist = preset === 'ex5_dist';
  const isEx5Near = preset === 'ex5_near';

  if (isCase) {
    const c = DETECTIVE_CASES[preset];
    const defectCorrect = pickedDefect === c.defect;
    const lensCorrect = pickedLens === c.lens;
    const bothSolved = defectCorrect && lensCorrect;

    const eyeCx = 468;
    const eyeCy = 132;
    const lensX = eyeCx - 42;
    const retinaX = eyeCx + 70;
    const specX = 336;
    const bounds = { xMin: 28, xMax: 608, yMin: 44, yMax: 224 };
    const focusX = bothSolved ? retinaX : retinaX + c.focusShift;
    const ySpec = 18;
    const yLens = bothSolved ? (c.lens === 'convex' ? 14 : 23) : 18;

    return (
      <LabCanvas showBench={false}>
        <Banner title={c.title} />
        <rect x="22" y="40" width="596" height="302" rx="14" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.4" />

        {/* Left Case Evidence Card */}
        <rect x="36" y="54" width="234" height="156" rx="12" fill="#f8fafc" stroke="#cbd5e1" />
        <text x="153" y="76" textAnchor="middle" className="fill-slate-800 text-[10px] font-bold">
          Optical Ray Evidence
        </text>
        <foreignObject x="48" y="86" width="210" height="54">
          <div xmlns="http://www.w3.org/1999/xhtml" className="text-center text-[10px] leading-snug font-semibold text-slate-700">
            {c.evidence}
          </div>
        </foreignObject>
        <rect x="48" y="148" width="210" height="48" rx="8" fill={bothSolved ? '#f0fdfa' : '#fffbeb'} stroke={bothSolved ? '#0f766e' : '#f59e0b'} />
        <text x="153" y="168" textAnchor="middle" className="text-[9.5px] font-bold" fill={bothSolved ? '#0f766e' : '#b45309'}>
          {bothSolved ? 'Solved: Retinal Focus Restored ✓' : 'Select Defect & Corrective Lens Below'}
        </text>
        <text x="153" y="185" textAnchor="middle" className="fill-slate-600 text-[8px] font-semibold">
          Educational case only — not clinical diagnosis
        </text>

        {/* Ray Diagram */}
        {bothSolved && c.lens === 'bifocal' && (
          <g>
            <path
              d={`M ${specX - 7} ${eyeCy - 34} L ${specX + 7} ${eyeCy - 34} Q ${specX + 2} ${eyeCy - 17} ${specX + 7} ${eyeCy} L ${specX - 7} ${eyeCy} Q ${specX - 2} ${eyeCy - 17} ${specX - 7} ${eyeCy - 34} Z`}
              fill="#bae6fd"
              fillOpacity="0.7"
              stroke="#0284c7"
              strokeWidth="1.7"
            />
            <path
              d={`M ${specX} ${eyeCy} Q ${specX + 12} ${eyeCy + 17} ${specX} ${eyeCy + 34} Q ${specX - 12} ${eyeCy + 17} ${specX} ${eyeCy} Z`}
              fill="#fed7aa"
              fillOpacity="0.75"
              stroke="#ea580c"
              strokeWidth="1.7"
            />
            <text x={specX} y={eyeCy - 42} textAnchor="middle" className="fill-sky-800 font-mono text-[8.5px] font-bold">
              Bifocal
            </text>
          </g>
        )}
        {bothSolved && c.lens !== 'bifocal' && (
          <SpectacleLens
            type={c.lens}
            x={specX}
            cy={eyeCy}
            halfH={34}
            power={2.0}
            label={c.lens === 'concave' ? 'Concave (−)' : 'Convex (+)'}
          />
        )}
        {bothSolved ? (
          <g>
            <RaySegment x1="286" y1={c.defect === 'hypermetropia' ? eyeCy : eyeCy - ySpec} x2={specX} y2={eyeCy - ySpec} color="#ea580c" width={1.8} />
            <RaySegment x1="286" y1={c.defect === 'hypermetropia' ? eyeCy : eyeCy + ySpec} x2={specX} y2={eyeCy + ySpec} color="#ea580c" width={1.8} />
            <RaySegment x1={specX} y1={eyeCy - ySpec} x2={lensX} y2={eyeCy - yLens} color="#0284c7" width={1.7} arrow={false} />
            <RaySegment x1={specX} y1={eyeCy + ySpec} x2={lensX} y2={eyeCy + yLens} color="#0284c7" width={1.7} arrow={false} />
          </g>
        ) : (
          <g>
            <RaySegment x1="286" y1={c.defect === 'hypermetropia' ? eyeCy : eyeCy - ySpec} x2={lensX} y2={eyeCy - ySpec} color="#ea580c" width={1.8} />
            <RaySegment x1="286" y1={c.defect === 'hypermetropia' ? eyeCy : eyeCy + ySpec} x2={lensX} y2={eyeCy + ySpec} color="#ea580c" width={1.8} />
          </g>
        )}
        <EyeInternalRays
          entryX={lensX}
          yTop={eyeCy - yLens}
          yBot={eyeCy + yLens}
          focusX={focusX}
          focusY={eyeCy}
          retinaX={retinaX}
          bounds={bounds}
          color={bothSolved ? '#0f766e' : '#ea580c'}
        />
        <SchematicEyeball cx={eyeCx} cy={eyeCy} rx={76} ry={56} lensOffset={-42} lensBulge={11} muscleTension={45} retinaHighlight={bothSolved} showOpticNerve={false} label="" />

        {/* Interactive Selector Pills */}
        <text x="42" y="236" className="fill-slate-800 text-[9.5px] font-bold">
          1. Identify Vision Defect:
        </text>
        {[
          { id: 'myopia', label: 'Myopia' },
          { id: 'hypermetropia', label: 'Hypermetropia' },
          { id: 'presbyopia', label: 'Myopia + Presbyopia' },
        ].map((opt, idx) => {
          const sel = pickedDefect === opt.id;
          const ok = sel && opt.id === c.defect;
          const bad = sel && opt.id !== c.defect;
          return (
            <g key={opt.id} transform={`translate(${184 + idx * 142}, 220)`} onClick={() => setPickedDefect(opt.id)} className="cursor-pointer">
              <rect
                x="0"
                y="0"
                width="134"
                height="26"
                rx="7"
                fill={ok ? '#0f766e' : bad ? '#dc2626' : '#f1f5f9'}
                stroke={ok ? '#0f766e' : bad ? '#dc2626' : '#cbd5e1'}
              />
              <text x="67" y="16.5" textAnchor="middle" className="text-[9px] font-bold" fill={sel ? '#ffffff' : '#334155'}>
                {opt.label}{ok ? ' ✓' : bad ? ' ✕' : ''}
              </text>
            </g>
          );
        })}

        <text x="42" y="276" className="fill-slate-800 text-[9.5px] font-bold">
          2. Choose Corrective Lens:
        </text>
        {[
          { id: 'concave', label: 'Concave (P < 0)' },
          { id: 'convex', label: 'Convex (P > 0)' },
          { id: 'bifocal', label: 'Bifocal Lens' },
        ].map((opt, idx) => {
          const sel = pickedLens === opt.id;
          const ok = sel && opt.id === c.lens;
          const bad = sel && opt.id !== c.lens;
          return (
            <g key={opt.id} transform={`translate(${184 + idx * 142}, 260)`} onClick={() => setPickedLens(opt.id)} className="cursor-pointer">
              <rect
                x="0"
                y="0"
                width="134"
                height="26"
                rx="7"
                fill={ok ? '#0f766e' : bad ? '#dc2626' : '#f1f5f9'}
                stroke={ok ? '#0f766e' : bad ? '#dc2626' : '#cbd5e1'}
              />
              <text x="67" y="16.5" textAnchor="middle" className="text-[9px] font-bold" fill={sel ? '#ffffff' : '#334155'}>
                {opt.label}{ok ? ' ✓' : bad ? ' ✕' : ''}
              </text>
            </g>
          );
        })}

        <g
          transform="translate(494, 300)"
          onClick={() => {
            setPickedDefect(null);
            setPickedLens(null);
          }}
          className="cursor-pointer"
        >
          <rect x="0" y="0" width="106" height="24" rx="6" fill="#f1f5f9" stroke="#cbd5e1" />
          <text x="53" y="15.5" textAnchor="middle" className="fill-slate-700 text-[8.5px] font-bold">
            Clear Choices
          </text>
        </g>
      </LabCanvas>
    );
  }

  // Exercise 5 & Power-to-Focal-Length Converter
  const powerD = isEx5Dist ? -5.5 : isEx5Near ? 1.5 : clampVal(values.powerD ?? -5.5, -6.0, 4.0);
  const isZero = Math.abs(powerD) < 1e-6;
  const focalM = isZero ? Infinity : 1 / powerD;
  const focalCm = isZero ? Infinity : focalM * 100;
  const lensType = isZero ? 'plano' : powerD < 0 ? 'concave' : 'convex';
  const lensName = isZero ? 'Flat Glass (No Power)' : powerD < 0 ? 'Concave (Diverging)' : 'Convex (Converging)';

  const cx = 316;
  const cy = 148;
  const fPx = isZero ? 1000 : clampVal(38 + (1 / Math.max(0.25, Math.abs(powerD))) * 34, 42, 168);
  const bounds = { xMin: 40, xMax: 598, yMin: 52, yMax: 234 };

  return (
    <LabCanvas showBench={false}>
      <Banner
        title={
          isEx5Dist
            ? 'NCERT Exercise 5(i): Distant Vision P = −5.5 D → f = −0.182 m (−18.2 cm, Concave)'
            : isEx5Near
              ? 'NCERT Exercise 5(ii): Near Vision P = +1.5 D → f = +0.667 m (+66.7 cm, Convex)'
              : 'Power ↔ Focal Length Converter: P = 1 / f(m)  |  1 Dioptre (1 D) = 1 m⁻¹'
        }
      />
      <rect x="22" y="40" width="596" height="302" rx="14" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.4" />

      <line x1="44" y1={cy} x2="594" y2={cy} stroke="#94a3b8" strokeWidth="1.3" />
      <SpectacleLens type={lensType} x={cx} cy={cy} halfH={64} power={Math.abs(powerD)} />

      {/* Parallel incident rays */}
      {[-38, -19, 19, 38].map((dy) => {
        const yHit = cy + dy;
        const slope = isZero ? 0 : powerD < 0 ? dy / fPx : -dy / fPx;
        const end = clipRayToBox(cx, yHit, 1, slope, bounds);
        return (
          <g key={dy}>
            <RaySegment x1="60" y1={yHit} x2={cx} y2={yHit} color={powerD < 0 ? '#0284c7' : '#ea580c'} width={1.8} />
            {powerD < 0 && !isZero && (
              <RaySegment x1={cx - fPx} y1={cy} x2={cx} y2={yHit} color="#0284c7" dashed arrow={false} width={1.25} />
            )}
            <RaySegment x1={cx} y1={yHit} x2={end.x} y2={end.y} color={powerD < 0 ? '#0284c7' : '#ea580c'} width={1.8} />
          </g>
        );
      })}

      {/* Focal point dot */}
      {!isZero && (
        <g>
          <circle cx={powerD < 0 ? cx - fPx : cx + fPx} cy={cy} r="4" fill="#0f766e" />
          <text
            x={powerD < 0 ? cx - fPx : cx + fPx}
            y={cy + 16}
            textAnchor="middle"
            className="fill-teal-800 font-mono text-[9px] font-bold"
          >
            F ({fmtSigned(focalCm, 1)} cm)
          </text>
        </g>
      )}

      {/* Conversion Pipeline Cards */}
      <g transform="translate(36, 246)">
        <rect x="0" y="0" width="174" height="74" rx="10" fill="#f8fafc" stroke="#cbd5e1" />
        <text x="87" y="20" textAnchor="middle" className="fill-slate-500 text-[8.5px] font-bold">
          1. Signed Power (P)
        </text>
        <text x="87" y="42" textAnchor="middle" className="fill-slate-900 font-mono text-[13px] font-bold">
          {fmtSigned(powerD, 2)} D
        </text>
        <text x="87" y="61" textAnchor="middle" className="fill-slate-600 text-[8px] font-semibold">
          {Math.abs(powerD) > 2 ? 'Stronger bending (|P| large)' : 'Gentler bending'}
        </text>
      </g>

      <g transform="translate(226, 246)">
        <rect x="0" y="0" width="188" height="74" rx="10" fill="#f0fdfa" stroke="#5eead4" />
        <text x="94" y="20" textAnchor="middle" className="fill-teal-800 text-[8.5px] font-bold">
          2. Focal Length f = 1 / P
        </text>
        <text x="94" y="41" textAnchor="middle" className="fill-teal-900 font-mono text-[11.5px] font-bold">
          {isZero ? '∞' : `${fmtSigned(focalM, 3)} m`}
        </text>
        <text x="94" y="61" textAnchor="middle" className="fill-teal-800 font-mono text-[10px] font-bold">
          {isZero ? '∞ (Zero Power)' : `${fmtSigned(focalCm, 1)} cm`}
        </text>
      </g>

      <g transform="translate(430, 246)">
        <rect x="0" y="0" width="174" height="74" rx="10" fill="#eff6ff" stroke="#93c5fd" />
        <text x="87" y="20" textAnchor="middle" className="fill-sky-900 text-[8.5px] font-bold">
          3. Lens Type &amp; Use
        </text>
        <text x="87" y="41" textAnchor="middle" className="fill-sky-950 text-[10.5px] font-bold">
          {lensName}
        </text>
        <text x="87" y="61" textAnchor="middle" className="fill-slate-600 text-[8px] font-semibold">
          {isZero ? 'No correction' : powerD < 0 ? 'Corrects myopia (distant)' : 'Corrects hypermetropia (near)'}
        </text>
      </g>
    </LabCanvas>
  );
}
