import { useEffect, useState } from 'react';
import { LabCanvas } from '../../Chapter01/sims/LabPrimitives';
import { clamp01, lerpColor } from '../../Chapter01/sims/labMath';

const DEG = Math.PI / 180;
const RAD = 180 / Math.PI;
const N_AIR = 1.0003;

const VIBGYOR_BANDS = [
  { key: 'R', name: 'Red', color: '#dc2626', n: 1.512 },
  { key: 'O', name: 'Orange', color: '#ea580c', n: 1.517 },
  { key: 'Y', name: 'Yellow', color: '#eab308', n: 1.522 },
  { key: 'G', name: 'Green', color: '#16a34a', n: 1.527 },
  { key: 'B', name: 'Blue', color: '#2563eb', n: 1.535 },
  { key: 'I', name: 'Indigo', color: '#4f46e5', n: 1.542 },
  { key: 'V', name: 'Violet', color: '#7c3aed', n: 1.550 },
];

function clamp(v, lo, hi) {
  return Math.max(lo, Math.min(hi, v));
}

function normVec(x, y) {
  const len = Math.hypot(x, y) || 1;
  return { x: x / len, y: y / len };
}

function snellRefractAngle(thetaDeg, n1, n2) {
  const sin1 = Math.sin(thetaDeg * DEG);
  const sin2Raw = (n1 / n2) * sin1;
  const critDeg = n1 > n2 ? Math.asin(clamp(n2 / n1, -1, 1)) * RAD : null;
  if (Math.abs(sin2Raw) > 1 - 1e-6) {
    return { tir: true, rDeg: null, critDeg };
  }
  return { tir: false, rDeg: Math.asin(clamp(sin2Raw, -1, 1)) * RAD, critDeg };
}

function refractVec(dir, surfNormal, n1, n2) {
  const dot = dir.x * surfNormal.x + dir.y * surfNormal.y;
  const n = dot < 0 ? surfNormal : { x: -surfNormal.x, y: -surfNormal.y };
  const cos1 = clamp(-(dir.x * n.x + dir.y * n.y), 0, 1);
  const eta = n1 / n2;
  const sin2Sq = eta * eta * Math.max(0, 1 - cos1 * cos1);
  if (sin2Sq > 1 - 1e-6) {
    // Total internal reflection across boundary
    const refl = normVec(
      dir.x + 2 * cos1 * n.x,
      dir.y + 2 * cos1 * n.y
    );
    return { tir: true, dir: refl, theta1Deg: Math.acos(cos1) * RAD, theta2Deg: null };
  }
  const cos2 = Math.sqrt(Math.max(0, 1 - sin2Sq));
  const out = normVec(
    eta * dir.x + (eta * cos1 - cos2) * n.x,
    eta * dir.y + (eta * cos1 - cos2) * n.y
  );
  return {
    tir: false,
    dir: out,
    theta1Deg: Math.acos(cos1) * RAD,
    theta2Deg: Math.acos(clamp(cos2, -1, 1)) * RAD,
  };
}

function raySegHit(origin, dir, a, b) {
  const sx = b.x - a.x;
  const sy = b.y - a.y;
  const denom = dir.x * sy - dir.y * sx;
  if (Math.abs(denom) < 1e-7) return null;
  const qpx = a.x - origin.x;
  const qpy = a.y - origin.y;
  const t = (qpx * sy - qpy * sx) / denom;
  const u = (qpx * dir.y - qpy * dir.x) / denom;
  if (t > 1e-3 && u >= -1e-4 && u <= 1 + 1e-4) {
    return {
      t,
      u: clamp(u, 0, 1),
      pt: { x: origin.x + t * dir.x, y: origin.y + t * dir.y },
    };
  }
  return null;
}

function clipRayToBox(origin, dir, minX, maxX, minY, maxY, maxLen = 400) {
  let bestT = maxLen;
  if (Math.abs(dir.x) > 1e-6) {
    const tx = dir.x > 0 ? (maxX - origin.x) / dir.x : (minX - origin.x) / dir.x;
    if (tx > 0 && tx < bestT) bestT = tx;
  }
  if (Math.abs(dir.y) > 1e-6) {
    const ty = dir.y > 0 ? (maxY - origin.y) / dir.y : (minY - origin.y) / dir.y;
    if (ty > 0 && ty < bestT) bestT = ty;
  }
  bestT = Math.max(2, bestT);
  return { x: origin.x + bestT * dir.x, y: origin.y + bestT * dir.y };
}

function buildPrism(cx, cy, height, prismADeg, inverted = false) {
  const halfA = (prismADeg / 2) * DEG;
  const halfBase = height * Math.tan(halfA);
  const raw = [
    { x: cx, y: cy - height * 0.5 },
    { x: cx - halfBase, y: cy + height * 0.5 },
    { x: cx + halfBase, y: cy + height * 0.5 },
  ];
  const verts = inverted
    ? raw.map((v) => ({ x: 2 * cx - v.x, y: 2 * cy - v.y }))
    : raw;

  const edges = [
    { name: 'left', a: verts[0], b: verts[1] },
    { name: 'base', a: verts[1], b: verts[2] },
    { name: 'right', a: verts[2], b: verts[0] },
  ].map((e) => {
    const dx = e.b.x - e.a.x;
    const dy = e.b.y - e.a.y;
    // CCW visual winding in SVG => (-dy, dx) points outward
    const outNormal = normVec(-dy, dx);
    return { ...e, outNormal };
  });

  return { verts, edges, cx, cy, height, halfBase, prismADeg, inverted };
}

function traceRayThroughPrism(incOrigin, incDir, prism, nGlass, nAir = N_AIR) {
  // Find first entry hit on prism edges
  let entryHit = null;
  for (let idx = 0; idx < prism.edges.length; idx += 1) {
    const edge = prism.edges[idx];
    const hit = raySegHit(incOrigin, incDir, edge.a, edge.b);
    if (hit && (!entryHit || hit.t < entryHit.t)) {
      entryHit = { ...hit, edge };
    }
  }
  if (!entryHit) {
    return { hit: false, tir: false };
  }

  const inNormal1 = { x: -entryHit.edge.outNormal.x, y: -entryHit.edge.outNormal.y };
  const refr1 = refractVec(incDir, inNormal1, nAir, nGlass);
  const entryPt = entryHit.pt;

  // Find internal hit on one of the other two edges
  let exitHit = null;
  for (let idx = 0; idx < prism.edges.length; idx += 1) {
    const edge = prism.edges[idx];
    if (edge.name === entryHit.edge.name) continue;
    const hit = raySegHit(entryPt, refr1.dir, edge.a, edge.b);
    if (hit && (!exitHit || hit.t < exitHit.t)) {
      exitHit = { ...hit, edge };
    }
  }

  if (!exitHit) {
    return {
      hit: true,
      tir: true,
      entryPt,
      entryOutNormal: entryHit.edge.outNormal,
      iDeg: refr1.theta1Deg,
      r1Deg: refr1.theta2Deg,
      internalDir: refr1.dir,
    };
  }

  const exitPt = exitHit.pt;
  // Outward normal points into air
  const refr2 = refractVec(refr1.dir, exitHit.edge.outNormal, nGlass, nAir);

  if (refr2.tir) {
    // Trace one internal bounce after TIR to base/opposite edge
    let bounceHit = null;
    for (let idx = 0; idx < prism.edges.length; idx += 1) {
      const edge = prism.edges[idx];
      if (edge.name === exitHit.edge.name) continue;
      const hit = raySegHit(exitPt, refr2.dir, edge.a, edge.b);
      if (hit && (!bounceHit || hit.t < bounceHit.t)) {
        bounceHit = { ...hit, edge };
      }
    }
    let bounceExitDir = null;
    if (bounceHit) {
      const refrBounce = refractVec(refr2.dir, bounceHit.edge.outNormal, nGlass, nAir);
      if (!refrBounce.tir) {
        bounceExitDir = refrBounce.dir;
      }
    }
    return {
      hit: true,
      tir: true,
      entryPt,
      exitPt,
      entryOutNormal: entryHit.edge.outNormal,
      exitOutNormal: exitHit.edge.outNormal,
      iDeg: refr1.theta1Deg,
      r1Deg: refr1.theta2Deg,
      r2Deg: refr2.theta1Deg,
      internalDir: refr1.dir,
      tirReflDir: refr2.dir,
      bouncePt: bounceHit ? bounceHit.pt : null,
      bounceExitDir,
    };
  }

  const incAngle = Math.atan2(incDir.y, incDir.x);
  const emAngle = Math.atan2(refr2.dir.y, refr2.dir.x);
  let devRad = emAngle - incAngle;
  while (devRad > Math.PI) devRad -= 2 * Math.PI;
  while (devRad < -Math.PI) devRad += 2 * Math.PI;

  return {
    hit: true,
    tir: false,
    hitBase: exitHit.edge.name === 'base',
    entryPt,
    exitPt,
    entryOutNormal: entryHit.edge.outNormal,
    exitOutNormal: exitHit.edge.outNormal,
    iDeg: refr1.theta1Deg,
    r1Deg: refr1.theta2Deg,
    r2Deg: refr2.theta1Deg,
    eDeg: refr2.theta2Deg,
    devDeg: Math.abs(devRad) * RAD,
    internalDir: refr1.dir,
    emergentDir: refr2.dir,
  };
}

function arrowHead(x1, y1, x2, y2, frac = 0.52, size = 5) {
  const mx = x1 + (x2 - x1) * frac;
  const my = y1 + (y2 - y1) * frac;
  const a = Math.atan2(y2 - y1, x2 - x1);
  const c = Math.cos(a);
  const s = Math.sin(a);
  const p1 = `${(mx + size * c).toFixed(1)},${(my + size * s).toFixed(1)}`;
  const p2 = `${(mx - size * 0.85 * c + size * 0.65 * s).toFixed(1)},${(my - size * 0.85 * s - size * 0.65 * c).toFixed(1)}`;
  const p3 = `${(mx - size * 0.85 * c - size * 0.65 * s).toFixed(1)},${(my - size * 0.85 * s + size * 0.65 * c).toFixed(1)}`;
  return `${p1} ${p2} ${p3}`;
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

function EyeSymbol({ x, y, angleDeg = 0, label, labelPos = 'top' }) {
  return (
    <g transform={`translate(${x}, ${y})`}>
      <g transform={`rotate(${angleDeg})`}>
        <path d="M -15 0 Q 0 -10 15 0 Q 0 10 -15 0 Z" fill="#ffffff" stroke="#0f172a" strokeWidth="1.7" />
        <circle cx="-1" cy="0" r="4.6" fill="#0f766e" />
        <circle cx="-1.5" cy="0" r="2" fill="#0f172a" />
        <circle cx="-2.8" cy="-1.4" r="0.9" fill="#ffffff" />
      </g>
      {label && (
        <text
          x="0"
          y={labelPos === 'bottom' ? 20 : -14}
          textAnchor="middle"
          className="fill-slate-700 text-[9px] font-bold"
        >
          {label}
        </text>
      )}
    </g>
  );
}

function PinMarker({ x, y, label, color = '#e11d48' }) {
  return (
    <g transform={`translate(${x}, ${y})`}>
      <circle cx="0" cy="0" r="2.2" fill="#0f172a" />
      <line x1="0" y1="0" x2="0" y2="-11" stroke="#334155" strokeWidth="1.4" />
      <circle cx="0" cy="-12" r="3.8" fill={color} stroke="#ffffff" strokeWidth="0.9" />
      <text x="6" y="-8" className="fill-slate-900 font-mono text-[9.5px] font-bold">
        {label}
      </text>
    </g>
  );
}

// =====================================================================
// CH10-SIM-08: Four-Pin Prism Experiment & Geometry (Activity 10.1)
// =====================================================================
export function Sim08FourPinPrismLab({ preset = 'measure', values = {} }) {
  const angleI = clamp(values.angleI ?? 45, 25, 65);
  const [prismRemoved, setPrismRemoved] = useState(false);

  if (preset === 'anatomy') {
    return (
      <LabCanvas showBench={false}>
        <HeaderBanner title="Triangular Glass Prism Geometry: 2 Triangular Bases & 3 Rectangular Lateral Faces" />

        {/* Left Card: 3D Isometric Prism */}
        <g transform="translate(22, 42)">
          <rect x="0" y="0" width="326" height="302" rx="12" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.3" />
          <text x="14" y="22" className="fill-slate-800 text-[10.5px] font-bold">
            3D Isometric Glass Prism
          </text>

          {/* Back triangular base */}
          <polygon
            points="162,76 86,214 238,214"
            fill="#99f6e4"
            fillOpacity="0.22"
            stroke="#0f766e"
            strokeWidth="1.3"
            strokeDasharray="4 3"
          />
          {/* Left lateral rectangular face */}
          <polygon
            points="162,76 86,214 134,244 210,106"
            fill="#ccfbf1"
            fillOpacity="0.52"
            stroke="#0f766e"
            strokeWidth="1.8"
          />
          {/* Right inclined lateral face */}
          <polygon
            points="162,76 210,106 286,244 238,214"
            fill="#5eead4"
            fillOpacity="0.35"
            stroke="#0f766e"
            strokeWidth="1.8"
          />
          {/* Front triangular base */}
          <polygon
            points="210,106 134,244 286,244"
            fill="#a7f3d0"
            fillOpacity="0.45"
            stroke="#0f766e"
            strokeWidth="2.1"
          />
          {/* Prism Angle A highlight arc */}
          <path d="M 197 129 A 26 26 0 0 0 223 129" fill="none" stroke="#e11d48" strokeWidth="2.2" />
          <text x="210" y="148" textAnchor="middle" className="fill-rose-700 font-mono text-[11px] font-bold">
            ∠A
          </text>

          {/* Callouts */}
          <line x1="175" y1="84" x2="108" y2="54" stroke="#475569" strokeWidth="1.1" />
          <text x="104" y="52" textAnchor="end" className="fill-slate-700 text-[9px] font-bold">
            Refracting Edge
          </text>

          <line x1="128" y1="158" x2="68" y2="158" stroke="#0f766e" strokeWidth="1.1" />
          <text x="64" y="154" textAnchor="end" className="fill-teal-800 text-[9px] font-bold">
            Inclined
          </text>
          <text x="64" y="165" textAnchor="end" className="fill-teal-800 text-[9px] font-bold">
            Face AB
          </text>

          <line x1="252" y1="158" x2="270" y2="132" stroke="#0f766e" strokeWidth="1.1" />
          <text x="272" y="124" className="fill-teal-800 text-[9px] font-bold">
            Inclined
          </text>
          <text x="272" y="135" className="fill-teal-800 text-[9px] font-bold">
            Face AC
          </text>

          <line x1="210" y1="224" x2="210" y2="262" stroke="#334155" strokeWidth="1.1" />
          <text x="210" y="276" textAnchor="middle" className="fill-slate-800 text-[9.5px] font-bold">
            Front Triangular Base (and Rear Base)
          </text>
          <text x="163" y="292" textAnchor="middle" className="fill-slate-500 text-[8.5px] font-semibold">
            3 Rectangular Lateral Faces (2 inclined refracting + 1 base)
          </text>
        </g>

        {/* Right Card: 2D Cross-Section + Angle A */}
        <g transform="translate(362, 42)">
          <rect x="0" y="0" width="256" height="302" rx="12" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.3" />
          <text x="14" y="22" className="fill-slate-800 text-[10.5px] font-bold">
            2D Cross-Section on Paper
          </text>

          <polygon points="128,58 58,180 198,180" fill="#ccfbf1" fillOpacity="0.6" stroke="#0f766e" strokeWidth="2.2" />
          <path d="M 114 82 A 28 28 0 0 0 142 82" fill="none" stroke="#e11d48" strokeWidth="2.2" />
          <text x="128" y="48" textAnchor="middle" className="fill-slate-900 font-mono text-[11px] font-bold">
            A
          </text>
          <text x="48" y="185" textAnchor="end" className="fill-slate-900 font-mono text-[11px] font-bold">
            B
          </text>
          <text x="208" y="185" className="fill-slate-900 font-mono text-[11px] font-bold">
            C
          </text>
          <text x="128" y="102" textAnchor="middle" className="fill-rose-700 font-mono text-[10px] font-bold">
            A = 60°
          </text>
          <text x="128" y="196" textAnchor="middle" className="fill-slate-600 text-[9px] font-semibold">
            Prism Base (BC)
          </text>

          <rect x="14" y="212" width="228" height="76" rx="8" fill="#f0fdfa" stroke="#99f6e4" />
          <text x="24" y="232" className="fill-teal-900 text-[9.5px] font-bold">
            Angle of the Prism (∠A):
          </text>
          <text x="24" y="248" className="fill-teal-800 text-[8.8px] font-semibold">
            Angle between its two inclined lateral
          </text>
          <text x="24" y="262" className="fill-teal-800 text-[8.8px] font-semibold">
            refracting faces (AB and AC).
          </text>
          <text x="24" y="278" className="fill-slate-600 text-[8.5px] font-semibold">
            Select Step 1–3 below to trace with 4 pins.
          </text>
        </g>
      </LabCanvas>
    );
  }

  // Drawing board geometry for place_pq, align_rs, measure
  const prismA = 60;
  const prism = buildPrism(220, 198, 128, prismA, false);
  const [vA, vB, vC] = prism.verts;

  // Face AB inward normal is at +30 deg from +x (since outward normal is -150 deg)
  // Incident ray hits AB from bottom-left: SVG angle = 30 - angleI
  const incDir = normVec(Math.cos((30 - angleI) * DEG), Math.sin((30 - angleI) * DEG));
  const entryTarget = {
    x: vA.x * 0.45 + vB.x * 0.55,
    y: vA.y * 0.45 + vB.y * 0.55,
  };
  const incOrigin = {
    x: entryTarget.x - 115 * incDir.x,
    y: entryTarget.y - 115 * incDir.y,
  };
  const trace = traceRayThroughPrism(incOrigin, incDir, prism, 1.5, N_AIR);
  const E = trace.entryPt || entryTarget;
  const F = trace.exitPt || { x: vA.x * 0.52 + vC.x * 0.48, y: vA.y * 0.52 + vC.y * 0.48 };
  const emDir = trace.emergentDir || normVec(1, 0.35);

  const pPin = { x: E.x - 84 * incDir.x, y: E.y - 84 * incDir.y };
  const qPin = { x: E.x - 42 * incDir.x, y: E.y - 42 * incDir.y };
  const rPin = { x: F.x + 42 * emDir.x, y: F.y + 42 * emDir.y };
  const sPin = { x: F.x + 84 * emDir.x, y: F.y + 84 * emDir.y };
  const emEnd = clipRayToBox(F, emDir, 28, 412, 46, 338, 118);

  // Intersection G of forward incident continuation & backward emergent extension
  const forwardContEnd = clipRayToBox(E, incDir, 28, 412, 46, 338, 175);
  const backwardHit = raySegHit(E, incDir, { x: F.x - 160 * emDir.x, y: F.y - 160 * emDir.y }, F);
  const G = backwardHit ? backwardHit.pt : { x: (E.x + F.x) / 2, y: (E.y + F.y) / 2 - 12 };

  const showRS = preset === 'align_rs' || preset === 'measure';
  const showMeasure = preset === 'measure';

  return (
    <LabCanvas showBench={false}>
      <defs>
        <clipPath id="ch10-sim08-board">
          <rect x="24" y="42" width="394" height="302" rx="12" />
        </clipPath>
      </defs>

      <HeaderBanner
        title={
          preset === 'place_pq'
            ? 'Step 1 (Activity 10.1): Fix Pins P & Q Along Incident Line PE Toward Face AB'
            : preset === 'align_rs'
              ? 'Step 2: Sight Images of P & Q Through Face AC and Align Pins R & S Collinearly'
              : `Step 3 (Fig. 10.4): Normals at E & F → ∠i = ${angleI}°, ∠e = ${(trace.eDeg ?? 0).toFixed(1)}°, ∠D = ${(trace.devDeg ?? 0).toFixed(1)}°`
        }
      />

      {/* Left: Drawing Board */}
      <g clipPath="url(#ch10-sim08-board)">
        <rect x="24" y="42" width="394" height="302" rx="12" fill="#fffbeb" stroke="#cbd5e1" strokeWidth="1.5" />
        <text x="36" y="60" className="fill-slate-600 text-[9.5px] font-bold">
          Drawing Board (White Sheet)
        </text>

        {/* Prism Outline ABC */}
        <polygon
          points={`${vA.x},${vA.y} ${vB.x},${vB.y} ${vC.x},${vC.y}`}
          fill={prismRemoved && showMeasure ? 'none' : '#99f6e4'}
          fillOpacity={prismRemoved && showMeasure ? 0 : 0.42}
          stroke="#0f766e"
          strokeWidth={prismRemoved && showMeasure ? '1.6' : '2.2'}
          strokeDasharray={prismRemoved && showMeasure ? '5 3' : undefined}
        />
        <text x={vA.x} y={vA.y - 8} textAnchor="middle" className="fill-teal-900 font-mono text-[10.5px] font-bold">
          A
        </text>
        <text x={vB.x - 10} y={vB.y + 8} textAnchor="end" className="fill-teal-900 font-mono text-[10.5px] font-bold">
          B
        </text>
        <text x={vC.x + 10} y={vC.y + 8} className="fill-teal-900 font-mono text-[10.5px] font-bold">
          C
        </text>

        {/* Incident Ray PE */}
        <line x1={incOrigin.x} y1={incOrigin.y} x2={E.x} y2={E.y} stroke="#ea580c" strokeWidth="2.2" />
        <polygon points={arrowHead(incOrigin.x, incOrigin.y, E.x, E.y, 0.55, 5)} fill="#ea580c" />
        <text x={pPin.x - 12} y={pPin.y + 14} className="fill-amber-800 font-mono text-[9.5px] font-bold">
          PE
        </text>

        {/* Internal Refracted Ray EF & Emergent FS */}
        {showRS && (
          <g>
            <line
              x1={E.x}
              y1={E.y}
              x2={F.x}
              y2={F.y}
              stroke="#0f766e"
              strokeWidth="2.1"
              strokeDasharray={showMeasure ? undefined : '4 3'}
            />
            {showMeasure && <polygon points={arrowHead(E.x, E.y, F.x, F.y, 0.55, 4.5)} fill="#0f766e" />}

            <line x1={F.x} y1={F.y} x2={emEnd.x} y2={emEnd.y} stroke="#ea580c" strokeWidth="2.2" />
            <polygon points={arrowHead(F.x, F.y, emEnd.x, emEnd.y, 0.55, 5)} fill="#ea580c" />
            <text x={sPin.x + 10} y={sPin.y + 12} className="fill-amber-800 font-mono text-[9.5px] font-bold">
              FS
            </text>
          </g>
        )}

        {/* Step 2 Eye sighting through AC */}
        {preset === 'align_rs' && (
          <EyeSymbol
            x={clamp(emEnd.x + 6, 355, 398)}
            y={clamp(emEnd.y + 4, 150, 310)}
            angleDeg={Math.atan2(emDir.y, emDir.x) * RAD + 180}
            label="View P, Q"
          />
        )}

        {/* Step 3 Normals, Extensions, and Angle D */}
        {showMeasure && (
          <g>
            {/* Normal NN' at E */}
            <line
              x1={E.x - 42 * trace.entryOutNormal.x}
              y1={E.y - 42 * trace.entryOutNormal.y}
              x2={E.x + 42 * trace.entryOutNormal.x}
              y2={E.y + 42 * trace.entryOutNormal.y}
              stroke="#334155"
              strokeWidth="1.2"
              strokeDasharray="4 3"
            />
            <text
              x={E.x + 48 * trace.entryOutNormal.x}
              y={E.y + 48 * trace.entryOutNormal.y}
              textAnchor="middle"
              className="fill-slate-700 font-mono text-[9px] font-bold"
            >
              N
            </text>
            <text
              x={E.x - 48 * trace.entryOutNormal.x}
              y={E.y - 48 * trace.entryOutNormal.y + 4}
              textAnchor="middle"
              className="fill-slate-700 font-mono text-[9px] font-bold"
            >
              N′
            </text>

            {/* Normal MM' at F */}
            <line
              x1={F.x - 42 * trace.exitOutNormal.x}
              y1={F.y - 42 * trace.exitOutNormal.y}
              x2={F.x + 42 * trace.exitOutNormal.x}
              y2={F.y + 42 * trace.exitOutNormal.y}
              stroke="#334155"
              strokeWidth="1.2"
              strokeDasharray="4 3"
            />
            <text
              x={F.x + 48 * trace.exitOutNormal.x}
              y={F.y + 48 * trace.exitOutNormal.y}
              textAnchor="middle"
              className="fill-slate-700 font-mono text-[9px] font-bold"
            >
              M
            </text>
            <text
              x={F.x - 48 * trace.exitOutNormal.x}
              y={F.y - 48 * trace.exitOutNormal.y + 4}
              textAnchor="middle"
              className="fill-slate-700 font-mono text-[9px] font-bold"
            >
              M′
            </text>

            {/* Dashed forward extension of PE & backward extension of FS meeting at G */}
            <line x1={E.x} y1={E.y} x2={forwardContEnd.x} y2={forwardContEnd.y} stroke="#64748b" strokeWidth="1.3" strokeDasharray="5 3" />
            <line x1={F.x} y1={F.y} x2={G.x} y2={G.y} stroke="#e11d48" strokeWidth="1.4" strokeDasharray="4 3" />
            <circle cx={G.x} cy={G.y} r="2.8" fill="#e11d48" />
            <text x={G.x - 4} y={G.y - 7} textAnchor="end" className="fill-rose-700 font-mono text-[9px] font-bold">
              G
            </text>

            {/* Deviation arc at G */}
            {(() => {
              const rArc = 26;
              const p1x = G.x + rArc * incDir.x;
              const p1y = G.y + rArc * incDir.y;
              const p2x = G.x + rArc * emDir.x;
              const p2y = G.y + rArc * emDir.y;
              return (
                <g>
                  <path
                    d={`M ${p1x.toFixed(1)} ${p1y.toFixed(1)} A ${rArc} ${rArc} 0 0 1 ${p2x.toFixed(1)} ${p2y.toFixed(1)}`}
                    fill="none"
                    stroke="#e11d48"
                    strokeWidth="2"
                  />
                  <text x={G.x + 34} y={G.y + 6} className="fill-rose-700 font-mono text-[9.5px] font-bold">
                    ∠D
                  </text>
                </g>
              );
            })()}
          </g>
        )}

        {/* Interface Points E & F */}
        <circle cx={E.x} cy={E.y} r="3" fill="#0f172a" />
        <text x={E.x - 10} y={E.y + 12} className="fill-slate-900 font-mono text-[9.5px] font-bold">
          E
        </text>
        {showRS && (
          <g>
            <circle cx={F.x} cy={F.y} r="3" fill="#0f172a" />
            <text x={F.x + 8} y={F.y + 12} className="fill-slate-900 font-mono text-[9.5px] font-bold">
              F
            </text>
          </g>
        )}

        {/* Four Pins */}
        <PinMarker x={pPin.x} y={pPin.y} label="P" color="#e11d48" />
        <PinMarker x={qPin.x} y={qPin.y} label="Q" color="#e11d48" />
        {showRS && (
          <g>
            <PinMarker x={rPin.x} y={rPin.y} label="R" color="#0284c7" />
            <PinMarker x={sPin.x} y={sPin.y} label="S" color="#0284c7" />
          </g>
        )}
      </g>

      {/* Right Data Panel */}
      <g transform="translate(430, 42)">
        <rect x="0" y="0" width="188" height="302" rx="12" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.3" />
        <text x="12" y="22" className="fill-slate-800 text-[10.5px] font-bold">
          Fig. 10.4 Angle Readout
        </text>
        <line x1="12" y1="30" x2="176" y2="30" stroke="#e2e8f0" />

        <g transform="translate(12, 40)">
          <rect x="0" y="0" width="164" height="126" rx="8" fill="#ffffff" stroke="#e2e8f0" />
          <text x="10" y="20" className="fill-slate-600 text-[9.5px] font-semibold">
            Prism Angle (∠A):
          </text>
          <text x="154" y="20" textAnchor="end" className="fill-teal-800 font-mono text-[10.5px] font-bold">
            {prismA}°
          </text>
          <text x="10" y="42" className="fill-slate-600 text-[9.5px] font-semibold">
            Incidence (∠i):
          </text>
          <text x="154" y="42" textAnchor="end" className="fill-amber-700 font-mono text-[10.5px] font-bold">
            {angleI.toFixed(1)}°
          </text>
          <text x="10" y="64" className="fill-slate-600 text-[9.5px] font-semibold">
            Refracted (∠r₁):
          </text>
          <text x="154" y="64" textAnchor="end" className="fill-teal-700 font-mono text-[10.5px] font-bold">
            {(trace.r1Deg ?? 0).toFixed(1)}°
          </text>
          <text x="10" y="86" className="fill-slate-600 text-[9.5px] font-semibold">
            Emergence (∠e):
          </text>
          <text x="154" y="86" textAnchor="end" className="fill-amber-700 font-mono text-[10.5px] font-bold">
            {showRS ? `${(trace.eDeg ?? 0).toFixed(1)}°` : '—'}
          </text>
          <text x="10" y="110" className="fill-rose-700 text-[9.5px] font-bold">
            Deviation (∠D):
          </text>
          <text x="154" y="110" textAnchor="end" className="fill-rose-700 font-mono text-[10.5px] font-bold">
            {showMeasure ? `${(trace.devDeg ?? 0).toFixed(1)}°` : '—'}
          </text>
        </g>

        <rect x="12" y="176" width="164" height="72" rx="8" fill="#f0fdfa" stroke="#99f6e4" />
        <text x="20" y="195" className="fill-teal-900 text-[9px] font-bold">
          Bending Summary:
        </text>
        <text x="20" y="211" className="fill-teal-800 text-[8.5px] font-semibold">
          • Entry E (air→glass): toward normal
        </text>
        <text x="20" y="226" className="fill-teal-800 text-[8.5px] font-semibold">
          • Exit F (glass→air): away from normal
        </text>
        <text x="20" y="240" className="fill-teal-700 font-mono text-[8.5px] font-bold">
          Ext: i+e−A = {(angleI + (trace.eDeg ?? 0) - prismA).toFixed(1)}°
        </text>

        {showMeasure ? (
          <g transform="translate(12, 258)" onClick={() => setPrismRemoved((v) => !v)} style={{ cursor: 'pointer' }}>
            <rect x="0" y="0" width="164" height="32" rx="8" fill={prismRemoved ? '#0f766e' : '#ffffff'} stroke="#cbd5e1" />
            <text
              x="82"
              y="20"
              textAnchor="middle"
              className={`text-[9.5px] font-bold ${prismRemoved ? 'fill-white' : 'fill-slate-700'}`}
            >
              {prismRemoved ? 'Place Prism Back' : 'Remove Prism (Inspect Sheet)'}
            </text>
          </g>
        ) : (
          <g transform="translate(12, 258)">
            <rect x="0" y="0" width="164" height="32" rx="8" fill="#ffffff" stroke="#e2e8f0" />
            <text x="82" y="20" textAnchor="middle" className="fill-slate-600 text-[8.8px] font-semibold">
              {preset === 'place_pq' ? 'Next: Align R & S through AC' : 'Next: Measure Normals & ∠D'}
            </text>
          </g>
        )}
      </g>
    </LabCanvas>
  );
}

// =====================================================================
// CH10-SIM-09: Prism Angle of Deviation & Slab Comparison
// =====================================================================
export function Sim09PrismDeviationVsSlab({ preset = 'prism', values = {} }) {
  const isTirPreset = preset === 'tir_limit';
  const angleI = isTirPreset ? 18 : clamp(values.angleI ?? 45, 15, 75);
  const refIndex = isTirPreset ? 1.65 : clamp(values.refIndex ?? 1.5, 1.33, 1.75);
  const prismA = isTirPreset ? 65 : clamp(values.prismA ?? 60, 45, 70);

  const critDeg = Math.asin(clamp(N_AIR / refIndex, -1, 1)) * RAD;

  if (preset === 'compare_slab') {
    // Side-by-side comparison at identical angleI and refIndex
    const prism = buildPrism(158, 198, 108, prismA, false);
    const leftFaceAngle = (90 - prismA / 2) * DEG; // inward normal angle from +x
    const incAnglePrism = leftFaceAngle - angleI * DEG;
    const incDirP = normVec(Math.cos(incAnglePrism), Math.sin(incAnglePrism));
    const entryP = {
      x: prism.verts[0].x * 0.45 + prism.verts[1].x * 0.55,
      y: prism.verts[0].y * 0.45 + prism.verts[1].y * 0.55,
    };
    const origP = { x: entryP.x - 86 * incDirP.x, y: entryP.y - 86 * incDirP.y };
    const trP = traceRayThroughPrism(origP, incDirP, prism, refIndex, N_AIR);
    const emEndP = trP.exitPt && trP.emergentDir
      ? clipRayToBox(trP.exitPt, trP.emergentDir, 20, 304, 48, 336, 95)
      : null;

    // Slab comparison (right half x: 326..618)
    const slabX = 368;
    const slabW = 204;
    const slabH = 74;
    const yTop = 160;
    const yBot = yTop + slabH;
    const xO = 432;
    const snSlab = snellRefractAngle(angleI, N_AIR, refIndex);
    const rSlab = snSlab.rDeg ?? 0;
    const xOp = xO + slabH * Math.tan(rSlab * DEG);
    const ux = Math.sin(angleI * DEG);
    const uy = Math.cos(angleI * DEG);
    const slabIncStart = { x: xO - 54 * ux, y: yTop - 54 * uy };
    const slabEmEnd = { x: xOp + 54 * ux, y: yBot + 54 * uy };
    const slabContEnd = { x: xO + 132 * ux, y: yTop + 132 * uy };
    const latShift = (slabH / 16) * (Math.sin((angleI - rSlab) * DEG) / Math.cos(rSlab * DEG));

    return (
      <LabCanvas showBench={false}>
        <defs>
          <clipPath id="ch10-sim09-left">
            <rect x="22" y="42" width="290" height="302" rx="12" />
          </clipPath>
          <clipPath id="ch10-sim09-right">
            <rect x="328" y="42" width="290" height="302" rx="12" />
          </clipPath>
        </defs>

        <HeaderBanner
          title={`Same Glass (n = ${refIndex.toFixed(2)}) & Incidence (i = ${angleI}°): Inclined Prism Faces vs Parallel Slab`}
        />

        {/* Left: Prism */}
        <g clipPath="url(#ch10-sim09-left)">
          <rect x="22" y="42" width="290" height="302" rx="12" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.4" />
          <text x="167" y="64" textAnchor="middle" className="fill-slate-800 text-[10.5px] font-bold">
            Triangular Prism (A = {prismA}°)
          </text>
          <polygon
            points={`${prism.verts[0].x},${prism.verts[0].y} ${prism.verts[1].x},${prism.verts[1].y} ${prism.verts[2].x},${prism.verts[2].y}`}
            fill="#99f6e4"
            fillOpacity="0.48"
            stroke="#0f766e"
            strokeWidth="2"
          />
          {trP.hit && (
            <g>
              <line x1={origP.x} y1={origP.y} x2={trP.entryPt.x} y2={trP.entryPt.y} stroke="#ea580c" strokeWidth="2.1" />
              <polygon points={arrowHead(origP.x, origP.y, trP.entryPt.x, trP.entryPt.y, 0.52, 4.5)} fill="#ea580c" />
              {!trP.tir && trP.exitPt && emEndP ? (
                <g>
                  <line x1={trP.entryPt.x} y1={trP.entryPt.y} x2={trP.exitPt.x} y2={trP.exitPt.y} stroke="#0f766e" strokeWidth="2.1" />
                  <line x1={trP.exitPt.x} y1={trP.exitPt.y} x2={emEndP.x} y2={emEndP.y} stroke="#ea580c" strokeWidth="2.1" />
                  <polygon points={arrowHead(trP.exitPt.x, trP.exitPt.y, emEndP.x, emEndP.y, 0.55, 4.5)} fill="#ea580c" />
                </g>
              ) : (
                trP.exitPt && (
                  <g>
                    <line x1={trP.entryPt.x} y1={trP.entryPt.y} x2={trP.exitPt.x} y2={trP.exitPt.y} stroke="#0f766e" strokeWidth="2.1" />
                    <line x1={trP.exitPt.x} y1={trP.exitPt.y} x2={trP.bouncePt?.x ?? trP.exitPt.x - 24} y2={trP.bouncePt?.y ?? trP.exitPt.y + 30} stroke="#e11d48" strokeWidth="2.1" />
                    <text x="167" y="280" textAnchor="middle" className="fill-rose-700 text-[9px] font-bold">
                      TIR at Exit Face (No Transmission)
                    </text>
                  </g>
                )
              )}
            </g>
          )}
          <rect x="38" y="290" width="258" height="42" rx="8" fill="#fff1f2" stroke="#fecdd3" />
          <text x="167" y="308" textAnchor="middle" className="fill-rose-800 font-mono text-[9.5px] font-bold">
            {trP.tir ? 'TIR Guard: r₂ > θc (No Exit Ray)' : `Net Deviation D = ${trP.devDeg?.toFixed(1)}°`}
          </text>
          <text x="167" y="323" textAnchor="middle" className="fill-rose-700 text-[8.5px] font-semibold">
            Inclined faces → emergent ray NOT parallel
          </text>
        </g>

        {/* Right: Parallel Slab */}
        <g clipPath="url(#ch10-sim09-right)">
          <rect x="328" y="42" width="290" height="302" rx="12" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.4" />
          <text x="473" y="64" textAnchor="middle" className="fill-slate-800 text-[10.5px] font-bold">
            Parallel-Sided Glass Slab
          </text>
          <rect x={slabX} y={yTop} width={slabW} height={slabH} rx="3" fill="#99f6e4" fillOpacity="0.48" stroke="#0f766e" strokeWidth="2" />
          <line x1={xO} y1={yTop - 26} x2={xO} y2={yTop + 26} stroke="#475569" strokeWidth="1.1" strokeDasharray="3 3" />
          <line x1={xOp} y1={yBot - 26} x2={xOp} y2={yBot + 26} stroke="#475569" strokeWidth="1.1" strokeDasharray="3 3" />

          <line x1={xO} y1={yTop} x2={slabContEnd.x} y2={slabContEnd.y} stroke="#64748b" strokeWidth="1.3" strokeDasharray="4 3" />
          <line x1={slabIncStart.x} y1={slabIncStart.y} x2={xO} y2={yTop} stroke="#ea580c" strokeWidth="2.1" />
          <polygon points={arrowHead(slabIncStart.x, slabIncStart.y, xO, yTop, 0.52, 4.5)} fill="#ea580c" />
          <line x1={xO} y1={yTop} x2={xOp} y2={yBot} stroke="#0f766e" strokeWidth="2.1" />
          <line x1={xOp} y1={yBot} x2={slabEmEnd.x} y2={slabEmEnd.y} stroke="#ea580c" strokeWidth="2.1" />
          <polygon points={arrowHead(xOp, yBot, slabEmEnd.x, slabEmEnd.y, 0.55, 4.5)} fill="#ea580c" />

          <rect x="344" y="290" width="258" height="42" rx="8" fill="#f0fdfa" stroke="#99f6e4" />
          <text x="473" y="308" textAnchor="middle" className="fill-teal-900 font-mono text-[9.5px] font-bold">
            Deviation D = 0.0° (∠e = ∠i = {angleI}°)
          </text>
          <text x="473" y="323" textAnchor="middle" className="fill-teal-700 text-[8.5px] font-semibold">
            Parallel faces → lateral shift ({latShift.toFixed(2)} cm) only
          </text>
        </g>
      </LabCanvas>
    );
  }

  // Single prism deviation / TIR guard view
  const prism = buildPrism(214, 198, 134, prismA, false);
  const leftFaceInNormalDeg = 90 - prismA / 2;
  const incAngleSvg = (leftFaceInNormalDeg - angleI) * DEG;
  const incDir = normVec(Math.cos(incAngleSvg), Math.sin(incAngleSvg));
  const entryTarget = {
    x: prism.verts[0].x * 0.48 + prism.verts[1].x * 0.52,
    y: prism.verts[0].y * 0.48 + prism.verts[1].y * 0.52,
  };
  const incOrigin = {
    x: entryTarget.x - 108 * incDir.x,
    y: entryTarget.y - 108 * incDir.y,
  };
  const trace = traceRayThroughPrism(incOrigin, incDir, prism, refIndex, N_AIR);
  const E = trace.entryPt || entryTarget;
  const F = trace.exitPt;
  const emEnd = F && trace.emergentDir ? clipRayToBox(F, trace.emergentDir, 28, 412, 46, 338, 120) : null;
  const bounceExitEnd =
    trace.bouncePt && trace.bounceExitDir
      ? clipRayToBox(trace.bouncePt, trace.bounceExitDir, 28, 412, 46, 338, 90)
      : null;

  return (
    <LabCanvas showBench={false}>
      <defs>
        <clipPath id="ch10-sim09-board">
          <rect x="24" y="42" width="394" height="302" rx="12" />
        </clipPath>
      </defs>

      <HeaderBanner
        title={
          trace.tir
            ? `TIR Guard Active: Internal Angle r₂ = ${(trace.r2Deg ?? 0).toFixed(1)}° > θc = ${critDeg.toFixed(1)}°`
            : `Snell Trace: i = ${angleI}°, e = ${(trace.eDeg ?? 0).toFixed(1)}°, A = ${prismA}° ⇒ D = ${(trace.devDeg ?? 0).toFixed(1)}°`
        }
      />

      <g clipPath="url(#ch10-sim09-board)">
        <rect x="24" y="42" width="394" height="302" rx="12" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
        <polygon
          points={`${prism.verts[0].x},${prism.verts[0].y} ${prism.verts[1].x},${prism.verts[1].y} ${prism.verts[2].x},${prism.verts[2].y}`}
          fill="#99f6e4"
          fillOpacity="0.48"
          stroke="#0f766e"
          strokeWidth="2.2"
        />
        <text x={prism.verts[0].x} y={prism.verts[0].y - 8} textAnchor="middle" className="fill-teal-900 font-mono text-[10px] font-bold">
          A = {prismA}°
        </text>
        <text x={prism.verts[1].x - 8} y={prism.verts[1].y + 10} textAnchor="end" className="fill-teal-900 font-mono text-[10px] font-bold">
          B
        </text>
        <text x={prism.verts[2].x + 8} y={prism.verts[2].y + 10} className="fill-teal-900 font-mono text-[10px] font-bold">
          C
        </text>

        {/* Normals at E and F */}
        <line
          x1={E.x - 38 * trace.entryOutNormal.x}
          y1={E.y - 38 * trace.entryOutNormal.y}
          x2={E.x + 38 * trace.entryOutNormal.x}
          y2={E.y + 38 * trace.entryOutNormal.y}
          stroke="#475569"
          strokeWidth="1.2"
          strokeDasharray="4 3"
        />
        {F && trace.exitOutNormal && (
          <line
            x1={F.x - 38 * trace.exitOutNormal.x}
            y1={F.y - 38 * trace.exitOutNormal.y}
            x2={F.x + 38 * trace.exitOutNormal.x}
            y2={F.y + 38 * trace.exitOutNormal.y}
            stroke="#475569"
            strokeWidth="1.2"
            strokeDasharray="4 3"
          />
        )}

        {/* Incident Ray */}
        <line x1={incOrigin.x} y1={incOrigin.y} x2={E.x} y2={E.y} stroke="#ea580c" strokeWidth="2.3" />
        <polygon points={arrowHead(incOrigin.x, incOrigin.y, E.x, E.y, 0.55, 5)} fill="#ea580c" />

        {/* Internal Ray */}
        {F && (
          <g>
            <line x1={E.x} y1={E.y} x2={F.x} y2={F.y} stroke="#0f766e" strokeWidth="2.3" />
            <polygon points={arrowHead(E.x, E.y, F.x, F.y, 0.55, 4.5)} fill="#0f766e" />
          </g>
        )}

        {/* Emergent or TIR Branch */}
        {!trace.tir && F && emEnd && (
          <g>
            <line x1={E.x} y1={E.y} x2={clipRayToBox(E, incDir, 28, 412, 46, 338, 170).x} y2={clipRayToBox(E, incDir, 28, 412, 46, 338, 170).y} stroke="#64748b" strokeWidth="1.2" strokeDasharray="4 3" />
            <line x1={F.x} y1={F.y} x2={emEnd.x} y2={emEnd.y} stroke="#ea580c" strokeWidth="2.3" />
            <polygon points={arrowHead(F.x, F.y, emEnd.x, emEnd.y, 0.55, 5)} fill="#ea580c" />
          </g>
        )}

        {trace.tir && F && (
          <g>
            {trace.bouncePt && (
              <g>
                <line x1={F.x} y1={F.y} x2={trace.bouncePt.x} y2={trace.bouncePt.y} stroke="#e11d48" strokeWidth="2.3" />
                <polygon points={arrowHead(F.x, F.y, trace.bouncePt.x, trace.bouncePt.y, 0.52, 4.5)} fill="#e11d48" />
                {bounceExitEnd && (
                  <line x1={trace.bouncePt.x} y1={trace.bouncePt.y} x2={bounceExitEnd.x} y2={bounceExitEnd.y} stroke="#e11d48" strokeWidth="2.1" />
                )}
              </g>
            )}
            <rect x="44" y="294" width="354" height="34" rx="8" fill="#fff1f2" stroke="#fda4af" />
            <text x="221" y="315" textAnchor="middle" className="fill-rose-800 text-[9.5px] font-bold">
              Total Internal Reflection at Face AC — No Exit Transmission
            </text>
          </g>
        )}

        <circle cx={E.x} cy={E.y} r="3" fill="#0f172a" />
        {F && <circle cx={F.x} cy={F.y} r="3" fill="#0f172a" />}
      </g>

      {/* Right Data Panel */}
      <g transform="translate(430, 42)">
        <rect x="0" y="0" width="188" height="302" rx="12" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.3" />
        <text x="12" y="22" className="fill-slate-800 text-[10.5px] font-bold">
          Snell&apos;s Law Ray Data
        </text>
        <line x1="12" y1="30" x2="176" y2="30" stroke="#e2e8f0" />

        <g transform="translate(12, 40)">
          <rect x="0" y="0" width="164" height="146" rx="8" fill="#ffffff" stroke="#e2e8f0" />
          <text x="10" y="20" className="fill-slate-600 text-[9.5px] font-semibold">
            Refractive Index (n):
          </text>
          <text x="154" y="20" textAnchor="end" className="fill-teal-800 font-mono text-[10.5px] font-bold">
            {refIndex.toFixed(2)}
          </text>
          <text x="10" y="42" className="fill-slate-600 text-[9.5px] font-semibold">
            Critical Angle (θc):
          </text>
          <text x="154" y="42" textAnchor="end" className="fill-slate-800 font-mono text-[10.5px] font-bold">
            {critDeg.toFixed(1)}°
          </text>
          <text x="10" y="64" className="fill-slate-600 text-[9.5px] font-semibold">
            Entry i → r₁:
          </text>
          <text x="154" y="64" textAnchor="end" className="fill-teal-700 font-mono text-[10px] font-bold">
            {angleI}° → {(trace.r1Deg ?? 0).toFixed(1)}°
          </text>
          <text x="10" y="86" className="fill-slate-600 text-[9.5px] font-semibold">
            Internal Hit (r₂):
          </text>
          <text x="154" y="86" textAnchor="end" className="fill-slate-800 font-mono text-[10px] font-bold">
            {(trace.r2Deg ?? 0).toFixed(1)}°
          </text>
          <text x="10" y="108" className="fill-slate-600 text-[9.5px] font-semibold">
            Emergence (∠e):
          </text>
          <text x="154" y="108" textAnchor="end" className="fill-amber-700 font-mono text-[10px] font-bold">
            {trace.tir ? 'TIR' : `${(trace.eDeg ?? 0).toFixed(1)}°`}
          </text>
          <text x="10" y="132" className="fill-rose-700 text-[9.5px] font-bold">
            Deviation (∠D):
          </text>
          <text x="154" y="132" textAnchor="end" className="fill-rose-700 font-mono text-[10.5px] font-bold">
            {trace.tir ? 'N/A (TIR)' : `${(trace.devDeg ?? 0).toFixed(1)}°`}
          </text>
        </g>

        <rect x="12" y="198" width="164" height="90" rx="8" fill={trace.tir ? '#fff1f2' : '#f0fdfa'} stroke={trace.tir ? '#fecdd3' : '#99f6e4'} />
        <text x="20" y="218" className={`text-[9.5px] font-bold ${trace.tir ? 'fill-rose-900' : 'fill-teal-900'}`}>
          {trace.tir ? 'TIR / Non-Transmitted' : 'Extension Formula'}
        </text>
        <text x="20" y="236" className={`font-mono text-[9px] font-bold ${trace.tir ? 'fill-rose-800' : 'fill-teal-800'}`}>
          {trace.tir ? `r₂ (${(trace.r2Deg ?? 0).toFixed(1)}°) > θc (${critDeg.toFixed(1)}°)` : 'D = i + e − A'}
        </text>
        <text x="20" y="254" className="fill-slate-700 text-[8.5px] font-semibold">
          {trace.tir
            ? 'Ray reflects internally instead of'
            : trace.hitBase
              ? 'Path hits prism base (non-standard).'
              : `= ${angleI}° + ${(trace.eDeg ?? 0).toFixed(1)}° − ${prismA}°`}
        </text>
        <text x="20" y="270" className="fill-slate-700 text-[8.5px] font-semibold">
          {trace.tir ? 'exiting face AC.' : '(Valid on transmitted path)'}
        </text>
      </g>
    </LabCanvas>
  );
}

// =====================================================================
// CH10-SIM-10: White Light Dispersion & Spectrum Lab (Activity 10.2)
// =====================================================================
/** Height of the i-th colour's name: 12 apart, centred on the spectrum, and never off the board. */
function spectrumLabelY(bands, i) {
  const ys = bands.map((b) => b.screenPt?.y).filter(Number.isFinite);
  const middle = ys.reduce((sum, y) => sum + y, 0) / ys.length;
  const half = ((bands.length - 1) / 2) * 12;
  return Math.min(330 - half, Math.max(70 + half, middle)) + i * 12 - half;
}

export function Sim10WhiteLightDispersion({ preset = 'white', values = {} }) {
  const angleI = clamp(values.angleI ?? 48, 30, 65);
  const screenDist = clamp(values.screenDist ?? 65, 20, 100);
  const [flipOrder, setFlipOrder] = useState(false);

  const prism = buildPrism(236, 202, 134, 60, false);
  const incDir = normVec(Math.cos((30 - angleI) * DEG), Math.sin((30 - angleI) * DEG));
  const entryTarget = {
    x: prism.verts[0].x * 0.45 + prism.verts[1].x * 0.55,
    y: prism.verts[0].y * 0.45 + prism.verts[1].y * 0.55,
  };
  const slitX = 86;
  const tSlit = (slitX - entryTarget.x) / (incDir.x || 1);
  const slitPt = { x: slitX, y: entryTarget.y + tSlit * incDir.y };

  // Screen X responds to screenDist (20..100% -> x 365..520)
  const screenX = 355 + (screenDist / 100) * 158;

  const selectedBands =
    preset === 'red_vs_violet'
      ? [VIBGYOR_BANDS[0], VIBGYOR_BANDS[6]]
      : preset === 'green_only'
        ? [VIBGYOR_BANDS[3]]
        : VIBGYOR_BANDS;

  const tracedBands = selectedBands.map((band) => {
    const tr = traceRayThroughPrism(slitPt, incDir, prism, band.n, N_AIR);
    let screenPt = null;
    if (tr.hit && !tr.tir && tr.exitPt && tr.emergentDir) {
      const tScr = (screenX - tr.exitPt.x) / Math.max(0.1, tr.emergentDir.x);
      screenPt = {
        x: screenX,
        y: clamp(tr.exitPt.y + tScr * tr.emergentDir.y, 62, 326),
      };
    }
    return { ...band, tr, screenPt };
  });

  const redTrace = tracedBands.find((b) => b.key === 'R');
  const violetTrace = tracedBands.find((b) => b.key === 'V');

  return (
    <LabCanvas showBench={false}>
      <defs>
        <clipPath id="ch10-sim10-stage">
          <rect x="20" y="42" width="600" height="302" rx="12" />
        </clipPath>
        <linearGradient id="ch10-vibgyor-grad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#dc2626" />
          <stop offset="16%" stopColor="#ea580c" />
          <stop offset="33%" stopColor="#eab308" />
          <stop offset="50%" stopColor="#16a34a" />
          <stop offset="68%" stopColor="#2563eb" />
          <stop offset="84%" stopColor="#4f46e5" />
          <stop offset="100%" stopColor="#7c3aed" />
        </linearGradient>
      </defs>

      <HeaderBanner
        title={
          preset === 'red_vs_violet'
            ? `Illustrative Glass: n(Violet) = 1.550 > n(Red) = 1.512 ⇒ D(V) = ${(violetTrace?.tr.devDeg ?? 0).toFixed(1)}° > D(R) = ${(redTrace?.tr.devDeg ?? 0).toFixed(1)}°`
            : preset === 'green_only'
              ? 'Single Wavelength Green Ray: Refracts at Both Faces Without Splitting Into Other Colours'
              : 'Activity 10.2 (Fig. 10.5): Continuous Spectrum (VIBGYOR) — Red Least, Violet Most Deviated'
        }
      />

      <g clipPath="url(#ch10-sim10-stage)">
        {/* Darkened optics bench background for vivid white & spectral rays */}
        <rect x="20" y="42" width="600" height="302" rx="12" fill="#0f172a" stroke="#334155" strokeWidth="1.5" />

        {/* Virtual Sunlight Source & Cardboard Slit */}
        <circle cx="44" cy={clamp(slitPt.y - 10, 75, 290)} r="15" fill="#fde047" opacity="0.22" />
        <circle cx="44" cy={clamp(slitPt.y - 10, 75, 290)} r="9" fill="#fef08a" />
        <text x="44" y={clamp(slitPt.y - 10, 75, 290) + 22} textAnchor="middle" className="fill-amber-200 text-[8.5px] font-bold">
          Sun (Virtual)
        </text>

        {/* Cardboard Slit */}
        <rect x={slitX - 4} y="76" width="8" height={Math.max(8, slitPt.y - 80)} fill="#64748b" rx="2" />
        <rect x={slitX - 4} y={slitPt.y + 4} width="8" height={Math.max(8, 314 - slitPt.y)} fill="#64748b" rx="2" />
        <text x={slitX} y="68" textAnchor="middle" className="fill-slate-300 text-[8.5px] font-bold">
          Slit
        </text>

        {/* Incoming Beam (White or Green) */}
        <line
          x1="48"
          y1={clamp(slitPt.y - (slitPt.x - 48) * (incDir.y / (incDir.x || 1)), 60, 320)}
          x2={entryTarget.x}
          y2={entryTarget.y}
          stroke={preset === 'green_only' ? '#22c55e' : '#f8fafc'}
          strokeWidth="4.2"
          strokeLinecap="round"
        />
        <text x="128" y={entryTarget.y - 22} textAnchor="middle" className="fill-slate-200 text-[9px] font-bold">
          {preset === 'green_only' ? 'Green Ray' : 'White Light'}
        </text>

        {/* Glass Prism */}
        <polygon
          points={`${prism.verts[0].x},${prism.verts[0].y} ${prism.verts[1].x},${prism.verts[1].y} ${prism.verts[2].x},${prism.verts[2].y}`}
          fill="#94a3b8"
          fillOpacity="0.22"
          stroke="#cbd5e1"
          strokeWidth="2"
        />

        {/* Continuous spectrum fan fill in white mode */}
        {preset === 'white' && redTrace?.tr.exitPt && violetTrace?.tr.exitPt && redTrace?.screenPt && violetTrace?.screenPt && (
          <polygon
            points={`${redTrace.tr.exitPt.x},${redTrace.tr.exitPt.y} ${redTrace.screenPt.x},${redTrace.screenPt.y} ${violetTrace.screenPt.x},${violetTrace.screenPt.y} ${violetTrace.tr.exitPt.x},${violetTrace.tr.exitPt.y}`}
            fill="url(#ch10-vibgyor-grad)"
            opacity="0.28"
          />
        )}

        {/* Traced Spectral Rays */}
        {tracedBands.map((b) => {
          if (!b.tr.hit || b.tr.tir || !b.tr.exitPt || !b.screenPt) return null;
          return (
            <g key={b.key}>
              <line x1={b.tr.entryPt.x} y1={b.tr.entryPt.y} x2={b.tr.exitPt.x} y2={b.tr.exitPt.y} stroke={b.color} strokeWidth="1.6" opacity="0.85" />
              <line x1={b.tr.exitPt.x} y1={b.tr.exitPt.y} x2={b.screenPt.x} y2={b.screenPt.y} stroke={b.color} strokeWidth="2.1" />
            </g>
          );
        })}

        {/* White Screen */}
        <rect x={screenX} y="60" width="12" height="266" rx="3" fill="#f8fafc" stroke="#94a3b8" strokeWidth="1.5" />
        <text x={screenX + 6} y="53" textAnchor="middle" className="fill-slate-300 text-[8.5px] font-bold">
          Screen
        </text>

        {/* Spectrum Strip & Accessible Non-Colour Labels on Screen */}
        {preset === 'white' && redTrace?.screenPt && violetTrace?.screenPt && (
          <g>
            <rect
              x={screenX + 1}
              y={Math.min(redTrace.screenPt.y, violetTrace.screenPt.y) - 3}
              width="10"
              height={Math.max(18, Math.abs(violetTrace.screenPt.y - redTrace.screenPt.y) + 6)}
              rx="2"
              fill="url(#ch10-vibgyor-grad)"
            />
            {/* The colours land a few pixels apart, so the names are spread out and joined to them by lines. */}
            {tracedBands.map((b, i) =>
              b.screenPt ? (
                <g key={`lbl-${b.key}`}>
                  <circle cx={screenX + 6} cy={b.screenPt.y} r="2" fill="#ffffff" />
                  <line x1={screenX + 13} y1={b.screenPt.y} x2={screenX + 25} y2={spectrumLabelY(tracedBands, i)} stroke={b.color} strokeWidth="1" />
                  <text x={screenX + 28} y={spectrumLabelY(tracedBands, i) + 3} className="fill-slate-100 font-mono text-[8.5px] font-bold">
                    {b.key} — {b.name}
                  </text>
                </g>
              ) : null
            )}
          </g>
        )}

        {preset !== 'white' &&
          tracedBands.map((b) =>
            b.screenPt ? (
              <g key={`spot-${b.key}`}>
                <circle cx={screenX + 6} cy={b.screenPt.y} r="4.5" fill={b.color} stroke="#ffffff" strokeWidth="1" />
                <text x={screenX + 16} y={b.screenPt.y + 3} className="fill-slate-100 font-mono text-[9px] font-bold">
                  {b.name} (D={b.tr.devDeg?.toFixed(1)}°)
                </text>
              </g>
            ) : null
          )}

        {/* Info & Deviation Order Callout Box */}
        <g transform="translate(28, 256)">
          <rect x="0" y="0" width="234" height="74" rx="8" fill="#1e293b" stroke="#475569" strokeWidth="1.2" />
          <text x="12" y="18" className="fill-teal-300 text-[9px] font-bold">
            {flipOrder ? 'Deviation Order (Most → Least):' : 'Deviation Order (Least → Most):'}
          </text>
          <text x="12" y="34" className="fill-slate-100 font-mono text-[9.5px] font-bold">
            {flipOrder ? 'V → I → B → G → Y → O → R' : 'R → O → Y → G → B → I → V'}
          </text>
          <text x="12" y="50" className="fill-slate-300 text-[8.3px] font-medium">
            Continuous spectrum (illustrative glass data).
          </text>
          <text
            x="12"
            y="64"
            onClick={() => setFlipOrder((v) => !v)}
            style={{ cursor: 'pointer' }}
            className="fill-amber-300 text-[8.5px] font-bold"
          >
            [Click to toggle order reference]
          </text>
        </g>
      </g>
    </LabCanvas>
  );
}

// =====================================================================
// CH10-SIM-11: Newton's Two-Prism Recombination & Monochromatic Test
// =====================================================================
export function Sim11TwoPrismRecombination({ preset = 'recombine', values = {} }) {
  const prismGap = clamp(values.prismGap ?? 45, 15, 85);
  const gapPx = 56 + (prismGap / 100) * 116;

  // Prism 1 (upright matched geometry)
  const prismAngleA = 36;
  const p1 = buildPrism(144, 134, 118, prismAngleA, false);
  const incDir = normVec(1, -0.22);
  const entryTarget1 = {
    x: p1.verts[0].x * 0.48 + p1.verts[1].x * 0.52,
    y: p1.verts[0].y * 0.48 + p1.verts[1].y * 0.52,
  };
  const srcPt = { x: 42, y: entryTarget1.y - ((entryTarget1.x - 42) * incDir.y) / (incDir.x || 1) };

  const activeBands =
    preset === 'mono_red'
      ? [VIBGYOR_BANDS[0]]
      : preset === 'mono_blue'
        ? [VIBGYOR_BANDS[4]]
        : VIBGYOR_BANDS;

  // Trace all bands through Prism 1 first
  const p1Traces = VIBGYOR_BANDS.map((b) => ({
    ...b,
    tr1: traceRayThroughPrism(srcPt, incDir, p1, b.n, N_AIR),
  }));

  // Align Prism 2 center dynamically onto Green ray exiting P1 so full bundle enters P2 cleanly
  const green1 = p1Traces[3].tr1;
  const greenExit = green1.exitPt || { x: 168, y: 138 };
  const greenDir = green1.emergentDir || normVec(0.98, 0.16);
  const p2Center = {
    x: greenExit.x + gapPx * greenDir.x + 22,
    y: greenExit.y + gapPx * greenDir.y + (preset === 'misaligned' ? 8 : 0),
  };

  const showP2 = preset !== 'single_prism';
  const p2Inverted = preset !== 'misaligned';
  const p2 = buildPrism(p2Center.x, p2Center.y, 118, prismAngleA, p2Inverted);

  const screenX = 556;
  const slitX = greenExit.x + gapPx * 0.48 * greenDir.x;

  const fullTraces = p1Traces.map((item) => {
    const isSelected = activeBands.some((ab) => ab.key === item.key);
    const { tr1 } = item;
    if (!tr1.hit || tr1.tir || !tr1.exitPt || !tr1.emergentDir) {
      return { ...item, isSelected, valid: false };
    }
    if (!showP2) {
      const tScr = (screenX - tr1.exitPt.x) / Math.max(0.1, tr1.emergentDir.x);
      return {
        ...item,
        isSelected,
        valid: true,
        screenPt: { x: screenX, y: clamp(tr1.exitPt.y + tScr * tr1.emergentDir.y, 54, 328) },
      };
    }

    // If monochromatic slit is active and this band is blocked, stop at slit
    if ((preset === 'mono_red' || preset === 'mono_blue') && !isSelected) {
      const tBlock = (slitX - tr1.exitPt.x) / Math.max(0.1, tr1.emergentDir.x);
      return {
        ...item,
        isSelected: false,
        blockedAtSlit: true,
        slitHitPt: {
          x: slitX,
          y: tr1.exitPt.y + tBlock * tr1.emergentDir.y,
        },
      };
    }

    const tr2 = traceRayThroughPrism(tr1.exitPt, tr1.emergentDir, p2, item.n, N_AIR);
    if (!tr2.hit || tr2.tir || !tr2.exitPt || !tr2.emergentDir) {
      return { ...item, isSelected, tr2, valid: false };
    }
    const tScr = (screenX - tr2.exitPt.x) / Math.max(0.1, tr2.emergentDir.x);
    return {
      ...item,
      isSelected,
      valid: true,
      tr2,
      screenPt: { x: screenX, y: clamp(tr2.exitPt.y + tScr * tr2.emergentDir.y, 54, 328) },
    };
  });

  const validOut = fullTraces.filter((t) => t.valid && t.screenPt);
  const ySpread =
    validOut.length >= 2
      ? Math.abs(validOut[validOut.length - 1].screenPt.y - validOut[0].screenPt.y)
      : 0;
  const recombinedWhite = preset === 'recombine' && validOut.length >= 5 && ySpread < 18;

  return (
    <LabCanvas showBench={false}>
      <defs>
        <clipPath id="ch10-sim11-stage">
          <rect x="20" y="42" width="600" height="302" rx="12" />
        </clipPath>
      </defs>

      <HeaderBanner
        title={
          preset === 'single_prism'
            ? 'Prism P₁ Alone: Disperses White Light Into Continuous VIBGYOR Spectrum'
            : preset === 'recombine'
              ? 'Newton’s Experiment (Fig. 10.6): Matched Inverted P₂ Recombines Spectrum → White Light'
              : preset === 'misaligned'
                ? 'Upright P₂ (Not Inverted): Adds Extra Bending & Widens Spectral Spread'
                : `Monochromatic Slit (${preset === 'mono_red' ? 'Red' : 'Blue'}): Ideal Single Colour Bends Without Splitting`
        }
      />

      <g clipPath="url(#ch10-sim11-stage)">
        <rect x="20" y="42" width="600" height="302" rx="12" fill="#0f172a" stroke="#334155" strokeWidth="1.5" />

        {/* Incident White Beam */}
        <line x1={srcPt.x} y1={srcPt.y} x2={entryTarget1.x} y2={entryTarget1.y} stroke="#f8fafc" strokeWidth="4.2" strokeLinecap="round" />
        <text x="64" y={srcPt.y - 14} className="fill-slate-200 text-[9px] font-bold">
          White Light
        </text>

        {/* Prism P1 */}
        <polygon
          points={`${p1.verts[0].x},${p1.verts[0].y} ${p1.verts[1].x},${p1.verts[1].y} ${p1.verts[2].x},${p1.verts[2].y}`}
          fill="#94a3b8"
          fillOpacity="0.22"
          stroke="#cbd5e1"
          strokeWidth="2"
        />
        <text x={p1.cx} y={p1.verts[1].y + 14} textAnchor="middle" className="fill-teal-300 font-mono text-[9.5px] font-bold">
          P₁ (Upright)
        </text>

        {/* Prism P2 */}
        {showP2 && (
          <g>
            <polygon
              points={`${p2.verts[0].x},${p2.verts[0].y} ${p2.verts[1].x},${p2.verts[1].y} ${p2.verts[2].x},${p2.verts[2].y}`}
              fill="#94a3b8"
              fillOpacity="0.22"
              stroke="#5eead4"
              strokeWidth="2"
            />
            <text
              x={p2.cx}
              y={p2Inverted ? p2.verts[0].y + 14 : p2.verts[1].y + 14}
              textAnchor="middle"
              className="fill-teal-300 font-mono text-[9.5px] font-bold"
            >
              P₂ ({p2Inverted ? 'Inverted' : 'Upright'})
            </text>
          </g>
        )}

        {/* Spectral Slit Mask in Mono Modes */}
        {(preset === 'mono_red' || preset === 'mono_blue') && (() => {
          const passItem = fullTraces.find((t) => t.isSelected);
          const passY = passItem?.tr1?.exitPt
            ? passItem.tr1.exitPt.y +
              ((slitX - passItem.tr1.exitPt.x) / Math.max(0.1, passItem.tr1.emergentDir.x)) * passItem.tr1.emergentDir.y
            : 185;
          return (
            <g>
              <rect x={slitX - 3} y="76" width="6" height={Math.max(6, passY - 82)} fill="#475569" rx="1.5" />
              <rect x={slitX - 3} y={passY + 6} width="6" height={Math.max(6, 304 - passY)} fill="#475569" rx="1.5" />
              <text x={slitX} y="68" textAnchor="middle" className="fill-amber-300 text-[8.5px] font-bold">
                Spectral Slit
              </text>
            </g>
          );
        })()}

        {/* Ray Paths */}
        {fullTraces.map((t) => {
          if (!t.tr1.hit || t.tr1.tir || !t.tr1.exitPt) return null;
          if (t.blockedAtSlit && t.slitHitPt) {
            return (
              <g key={t.key} opacity="0.45">
                <line x1={t.tr1.entryPt.x} y1={t.tr1.entryPt.y} x2={t.tr1.exitPt.x} y2={t.tr1.exitPt.y} stroke={t.color} strokeWidth="1.4" />
                <line x1={t.tr1.exitPt.x} y1={t.tr1.exitPt.y} x2={t.slitHitPt.x} y2={t.slitHitPt.y} stroke={t.color} strokeWidth="1.6" />
              </g>
            );
          }
          if (!t.valid) return null;

          return (
            <g key={t.key}>
              <line x1={t.tr1.entryPt.x} y1={t.tr1.entryPt.y} x2={t.tr1.exitPt.x} y2={t.tr1.exitPt.y} stroke={t.color} strokeWidth="1.6" />
              {showP2 && t.tr2 ? (
                <g>
                  <line x1={t.tr1.exitPt.x} y1={t.tr1.exitPt.y} x2={t.tr2.entryPt.x} y2={t.tr2.entryPt.y} stroke={t.color} strokeWidth="1.8" />
                  <line x1={t.tr2.entryPt.x} y1={t.tr2.entryPt.y} x2={t.tr2.exitPt.x} y2={t.tr2.exitPt.y} stroke={t.color} strokeWidth="1.6" />
                  <line
                    x1={t.tr2.exitPt.x}
                    y1={t.tr2.exitPt.y}
                    x2={t.screenPt.x}
                    y2={t.screenPt.y}
                    stroke={recombinedWhite ? '#f8fafc' : t.color}
                    strokeWidth={recombinedWhite ? '2.4' : '2.1'}
                    opacity={recombinedWhite ? 0.85 : 1}
                  />
                </g>
              ) : (
                <line x1={t.tr1.exitPt.x} y1={t.tr1.exitPt.y} x2={t.screenPt.x} y2={t.screenPt.y} stroke={t.color} strokeWidth="2.0" />
              )}
            </g>
          );
        })}

        {/* Screen */}
        <rect x={screenX} y="56" width="12" height="270" rx="3" fill="#e2e8f0" stroke="#94a3b8" strokeWidth="1.5" />
        <text x={screenX + 6} y="50" textAnchor="middle" className="fill-slate-300 text-[8.5px] font-bold">
          Screen
        </text>

        {recombinedWhite && validOut[3]?.screenPt && (
          <g>
            <circle cx={screenX + 6} cy={validOut[3].screenPt.y} r="7" fill="#ffffff" stroke="#5eead4" strokeWidth="2" />
            <text x={screenX - 8} y={validOut[3].screenPt.y - 14} textAnchor="end" className="fill-white text-[9.5px] font-bold">
              Recombined White Light
            </text>
          </g>
        )}

        {!recombinedWhite &&
          validOut.map((t) => (
            <g key={`out-${t.key}`}>
              <circle cx={screenX + 6} cy={t.screenPt.y} r="3" fill={t.color} />
              <text x={screenX + 16} y={t.screenPt.y + 3} className="fill-slate-100 font-mono text-[8.5px] font-bold">
                {t.key}
              </text>
            </g>
          ))}

        {/* Bottom Explanatory Pill */}
        <rect x="34" y="294" width="384" height="36" rx="8" fill="#1e293b" stroke="#475569" strokeWidth="1.1" />
        <text x="226" y="310" textAnchor="middle" className="fill-teal-300 text-[9px] font-bold">
          {preset === 'recombine'
            ? 'Opposite angular deviations in P₁ and inverted P₂ cancel → White Beam'
            : preset === 'mono_red' || preset === 'mono_blue'
              ? 'Ideal monochromatic model: single spectral colour bends without splitting'
              : preset === 'misaligned'
                ? 'Upright P₂ adds further deviation instead of cancelling dispersion'
                : 'Add inverted identical prism P₂ to recombine the spectrum'}
        </text>
        <text x="226" y="323" textAnchor="middle" className="fill-slate-300 text-[8.2px] font-medium">
          {preset === 'mono_red' || preset === 'mono_blue'
            ? '(Note: real narrowband beams have finite bandwidth; ideal ray has zero new colours)'
            : 'Matched geometry & exact Snell ray tracing at all 4 prism faces'}
        </text>
      </g>
    </LabCanvas>
  );
}

// =====================================================================
// CH10-SIM-12: Raindrop Ray Path (Fig. 10.8)
// =====================================================================
function traceRaindrop(impactFrac, nWater) {
  const sinI = clamp(impactFrac, 0.05, 0.98);
  const iRad = Math.asin(sinI);
  const rRad = Math.asin(clamp(sinI / nWater, -1, 1));
  const iDeg = iRad * RAD;
  const rDeg = rRad * RAD;
  // Angle of incoming horizontal (+x) ray relative to center-to-entry radius
  const entryPhi = Math.PI - iRad; // entry point on left-upper semicircle
  const reflPhi = entryPhi - (Math.PI - 2 * rRad); // internal reflection point on right back
  const exitPhi = reflPhi - (Math.PI - 2 * rRad); // exit point on lower-left semicircle
  // Direction of exiting ray: deviation D = pi + 2*i - 4*r => angle from -x (toward sun) is (4*r - 2*i)
  const rainbowAngleDeg = (4 * rRad - 2 * iRad) * RAD;
  const exitAngleSvg = Math.PI - (4 * rRad - 2 * iRad); // downward-left (+y down)
  // Transmitted branch out the back at reflPhi: exits at angle r relative to outward normal (reflPhi)
  const transOutAngleSvg = reflPhi - (iRad - rRad);
  return {
    iDeg,
    rDeg,
    entryPhi,
    reflPhi,
    exitPhi,
    rainbowAngleDeg,
    exitAngleSvg,
    transOutAngleSvg,
  };
}

export function Sim12RaindropRayPath({ preset = 'full_path', values = {} }) {
  const impactFrac = clamp(values.impactParam ?? 84, 55, 92) / 100;
  const cx = 248;
  const cy = 178;
  const R = 94;

  const dropBands = [
    { key: 'R', name: 'Red', n: 1.331, color: '#dc2626' },
    { key: 'G', name: 'Green', n: 1.338, color: '#16a34a' },
    { key: 'V', name: 'Violet', n: 1.344, color: '#7c3aed' },
  ];
  const active =
    preset === 'red_vs_violet'
      ? [dropBands[0], dropBands[2]]
      : preset === 'transmitted_note'
        ? [dropBands[0]]
        : dropBands;

  const traced = active.map((b) => {
    const tr = traceRaindrop(impactFrac, b.n);
    const p1 = { x: cx + R * Math.cos(tr.entryPhi), y: cy - R * Math.sin(tr.entryPhi) };
    const p2 = { x: cx + R * Math.cos(tr.reflPhi), y: cy - R * Math.sin(tr.reflPhi) };
    const p3 = { x: cx + R * Math.cos(tr.exitPhi), y: cy - R * Math.sin(tr.exitPhi) };
    // Exit ray goes downward-left toward observer
    const outDir = normVec(Math.cos(tr.exitAngleSvg), Math.sin(tr.exitAngleSvg));
    const pOut = clipRayToBox(p3, outDir, 28, 412, 46, 338, 128);
    // Transmitted ray at p2 goes rightward-down
    const transDir = normVec(Math.cos(tr.transOutAngleSvg), -Math.sin(tr.transOutAngleSvg));
    const pTrans = clipRayToBox(p2, transDir, 28, 412, 46, 338, 72);
    return { ...b, tr, p1, p2, p3, pOut, pTrans };
  });

  const primary = traced[0];
  const redData = traceRaindrop(impactFrac, 1.331);
  const violetData = traceRaindrop(impactFrac, 1.344);

  return (
    <LabCanvas showBench={false}>
      <defs>
        <clipPath id="ch10-sim12-stage">
          <rect x="24" y="42" width="394" height="302" rx="12" />
        </clipPath>
      </defs>

      <HeaderBanner
        title={
          preset === 'red_vs_violet'
            ? `Water Drop Dispersion: Red Exit ≈ ${redData.rainbowAngleDeg.toFixed(1)}° vs Violet ≈ ${violetData.rainbowAngleDeg.toFixed(1)}°`
            : preset === 'transmitted_note'
              ? 'Partial Internal Reflection: Rainbow Branch Reflects While Transmitted Branch Exits Back'
              : 'Fig. 10.8: Raindrop Path — (1) Entry Refraction + Dispersion → (2) Internal Reflection → (3) Exit Refraction'
        }
      />

      <g clipPath="url(#ch10-sim12-stage)">
        <rect x="24" y="42" width="394" height="302" rx="12" fill="#f0f9ff" stroke="#cbd5e1" strokeWidth="1.4" />

        {/* Spherical Water Drop */}
        <circle cx={cx} cy={cy} r={R} fill="#bae6fd" fillOpacity="0.48" stroke="#0284c7" strokeWidth="2.2" />
        <circle cx={cx - 32} cy={cy - 34} r="14" fill="#ffffff" opacity="0.38" />
        <text x={cx} y={cy - R - 10} textAnchor="middle" className="fill-sky-900 text-[10px] font-bold">
          Spherical Raindrop (Water)
        </text>

        {/* Center & Radius Normals at Entry and Reflection */}
        <circle cx={cx} cy={cy} r="2.2" fill="#64748b" />
        <line x1={cx} y1={cy} x2={primary.p2.x + 22 * Math.cos(primary.tr.reflPhi)} y2={primary.p2.y - 22 * Math.sin(primary.tr.reflPhi)} stroke="#64748b" strokeWidth="1.1" strokeDasharray="3 3" />

        {/* Incoming White Sunlight Ray */}
        <line x1="36" y1={primary.p1.y} x2={primary.p1.x} y2={primary.p1.y} stroke="#f59e0b" strokeWidth="3.2" />
        <polygon points={arrowHead(36, primary.p1.y, primary.p1.x, primary.p1.y, 0.55, 5)} fill="#d97706" />
        <text x="78" y={primary.p1.y - 10} textAnchor="middle" className="fill-amber-800 text-[9.5px] font-bold">
          Sunlight
        </text>

        {/* Stage Paths */}
        {traced.map((b) => (
          <g key={b.key}>
            <line x1={b.p1.x} y1={b.p1.y} x2={b.p2.x} y2={b.p2.y} stroke={b.color} strokeWidth="2" />
            <line x1={b.p2.x} y1={b.p2.y} x2={b.p3.x} y2={b.p3.y} stroke={b.color} strokeWidth="2" />
            <line x1={b.p3.x} y1={b.p3.y} x2={b.pOut.x} y2={b.pOut.y} stroke={b.color} strokeWidth="2.2" />
            <polygon points={arrowHead(b.p3.x, b.p3.y, b.pOut.x, b.pOut.y, 0.58, 4.5)} fill={b.color} />

            {/* Transmitted branch at back of drop */}
            <line
              x1={b.p2.x}
              y1={b.p2.y}
              x2={b.pTrans.x}
              y2={b.pTrans.y}
              stroke={preset === 'transmitted_note' ? '#0284c7' : '#94a3b8'}
              strokeWidth={preset === 'transmitted_note' ? '2.1' : '1.3'}
              strokeDasharray={preset === 'transmitted_note' ? '4 2' : '3 3'}
            />
          </g>
        ))}

        {/* Stage Badges 1, 2, 3 */}
        <g transform={`translate(${primary.p1.x - 4}, ${primary.p1.y - 12})`}>
          <circle cx="0" cy="0" r="8" fill="#0f766e" />
          <text x="0" y="3.5" textAnchor="middle" className="fill-white font-mono text-[9px] font-bold">1</text>
        </g>
        <g transform={`translate(${primary.p2.x + 12}, ${primary.p2.y - 8})`}>
          <circle cx="0" cy="0" r="8" fill="#0f766e" />
          <text x="0" y="3.5" textAnchor="middle" className="fill-white font-mono text-[9px] font-bold">2</text>
        </g>
        <g transform={`translate(${primary.p3.x - 10}, ${primary.p3.y + 12})`}>
          <circle cx="0" cy="0" r="8" fill="#0f766e" />
          <text x="0" y="3.5" textAnchor="middle" className="fill-white font-mono text-[9px] font-bold">3</text>
        </g>

        {preset === 'transmitted_note' && (
          <text x={primary.pTrans.x - 4} y={primary.pTrans.y - 10} textAnchor="end" className="fill-sky-800 text-[8.8px] font-bold">
            Transmitted Branch
          </text>
        )}

        {/* Observer Eye */}
        <EyeSymbol
          x={clamp(primary.pOut.x - 14, 54, 150)}
          y={clamp(primary.pOut.y + 8, 250, 322)}
          angleDeg={-38}
          label="Observer"
          labelPos="bottom"
        />
      </g>

      {/* Right Data Card */}
      <g transform="translate(430, 42)">
        <rect x="0" y="0" width="188" height="302" rx="12" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.3" />
        <text x="12" y="22" className="fill-slate-800 text-[10.5px] font-bold">
          3-Stage Raindrop Physics
        </text>
        <line x1="12" y1="30" x2="176" y2="30" stroke="#e2e8f0" />

        <g transform="translate(12, 40)">
          <rect x="0" y="0" width="164" height="120" rx="8" fill="#ffffff" stroke="#e2e8f0" />
          <text x="10" y="20" className="fill-teal-800 text-[9px] font-bold">
            ① Entry Refraction + Dispersion
          </text>
          <text x="10" y="34" className="fill-slate-600 text-[8.3px]">
            Violet (n=1.344) bends more than Red.
          </text>
          <text x="10" y="56" className="fill-teal-800 text-[9px] font-bold">
            ② Internal Reflection (Back)
          </text>
          <text x="10" y="70" className="fill-slate-600 text-[8.3px]">
            Partial reflection (no TIR needed).
          </text>
          <text x="10" y="92" className="fill-teal-800 text-[9px] font-bold">
            ③ Exit Refraction
          </text>
          <text x="10" y="106" className="fill-slate-600 text-[8.3px]">
            Further separation toward observer.
          </text>
        </g>

        <g transform="translate(12, 170)">
          <rect x="0" y="0" width="164" height="118" rx="8" fill="#f0fdfa" stroke="#99f6e4" />
          <text x="10" y="19" className="fill-teal-900 text-[9.5px] font-bold">
            Exit Angles (Impact {(impactFrac * 100).toFixed(0)}%)
          </text>
          <text x="10" y="40" className="fill-rose-700 font-mono text-[9.5px] font-bold">
            Red Exit: {redData.rainbowAngleDeg.toFixed(1)}°
          </text>
          <text x="10" y="58" className="fill-violet-700 font-mono text-[9.5px] font-bold">
            Violet Exit: {violetData.rainbowAngleDeg.toFixed(1)}°
          </text>
          <text x="10" y="80" className="fill-slate-700 text-[8.3px] font-semibold">
            Note: A transmitted branch also
          </text>
          <text x="10" y="94" className="fill-slate-700 text-[8.3px] font-semibold">
            exits the back of the droplet
          </text>
          <text x="10" y="108" className="fill-slate-700 text-[8.3px] font-semibold">
            (dashed line).
          </text>
        </g>
      </g>
    </LabCanvas>
  );
}

// =====================================================================
// CH10-SIM-13: Rainbow Formation & Observer Position (Fig. 10.7)
// =====================================================================
export function Sim13RainbowObserver({ preset = 'rain_shower', values = {} }) {
  const isFacingSun = preset === 'facing_sun';
  const noDroplets = preset === 'no_droplets';
  const isFountain = preset === 'fountain_spray';
  const sunAlt = isFacingSun || noDroplets ? 22 : clamp(values.sunAlt ?? 22, 5, 50);

  const bowVisible = !isFacingSun && !noDroplets && sunAlt <= 42;
  const groundY = 292;
  const obsX = 200;
  const obsY = groundY - 28;

  // Sun position on left (behind observer) unless facing_sun (on right in front of observer)
  const sunX = isFacingSun ? 520 : 88;
  const sunY = clamp(obsY - Math.tan(sunAlt * DEG) * 145, 68, 250);

  // Primary rainbow arch on right side opposite sun (arch peak drops as sunAlt increases)
  const archCenterX = 486;
  const bowHeight = clamp((42 - sunAlt) * 3.4, 8, 138);
  const bowColors = ['#dc2626', '#ea580c', '#eab308', '#16a34a', '#2563eb', '#4f46e5', '#7c3aed'];

  return (
    <LabCanvas showBench={false}>
      <defs>
        <clipPath id="ch10-sim13-stage">
          <rect x="20" y="42" width="600" height="302" rx="12" />
        </clipPath>
      </defs>

      <HeaderBanner
        title={
          isFacingSun
            ? 'Facing the Sun: No Primary Rainbow Ahead (Back-Scattered Rays Travel Away From You; No Direct Viewing)'
            : noDroplets
              ? 'Clear Dry Sky (No Droplets): Without Water Droplets There Is No Dispersion/Reflection — No Rainbow'
              : sunAlt > 42
                ? `Sun Too High (${sunAlt}° > 42°): Primary Rainbow Lies Below the Horizon`
                : `Sun Behind Observer (${sunAlt}°): Primary Rainbow Opposite Sun (Red Outer, Violet Inner)`
        }
      />

      <g clipPath="url(#ch10-sim13-stage)">
        {/* Sky backdrop */}
        <rect x="20" y="42" width="600" height={groundY - 42} fill={noDroplets ? '#e0f2fe' : '#cbd5e1'} />
        {/* Ground */}
        <rect x="20" y={groundY} width="600" height={344 - groundY} fill="#bbf7d0" stroke="#86efac" />

        {/* Sun Behind Observer (or Ahead in facing_sun) */}
        <circle cx={sunX} cy={sunY} r="24" fill="#fde047" opacity="0.35" />
        <circle cx={sunX} cy={sunY} r="15" fill="#facc15" stroke="#eab308" strokeWidth="1.5" />
        <text x={sunX} y={sunY - 22} textAnchor="middle" className="fill-amber-900 text-[9.5px] font-bold">
          Sun ({sunAlt}°)
        </text>

        {/* Sun rays */}
        {!isFacingSun && (
          <g opacity="0.65">
            <line x1={sunX + 18} y1={sunY + 6} x2="418" y2={sunY + 62} stroke="#f59e0b" strokeWidth="1.6" strokeDasharray="5 3" />
            <line x1={sunX + 18} y1={sunY + 14} x2="438" y2={sunY + 104} stroke="#f59e0b" strokeWidth="1.6" strokeDasharray="5 3" />
          </g>
        )}

        {/* Rain Cloud or Fountain Spray */}
        {preset === 'rain_shower' && (
          <g>
            <path
              d="M 380 86 Q 400 62 434 72 Q 466 56 498 74 Q 534 68 552 92 Q 568 110 544 122 L 388 122 Q 362 112 380 86 Z"
              fill="#64748b"
            />
            {[0, 1, 2, 3, 4, 5, 6].map((idx) => (
              <line
                key={idx}
                x1={396 + idx * 24}
                y1={128 + (idx % 2) * 14}
                x2={392 + idx * 24}
                y2={148 + (idx % 2) * 14}
                stroke="#0284c7"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            ))}
          </g>
        )}

        {isFountain && (
          <g>
            <rect x="444" y={groundY - 14} width="84" height="14" rx="4" fill="#475569" />
            <path d="M 486 278 Q 456 176 426 278" fill="none" stroke="#38bdf8" strokeWidth="2.5" opacity="0.7" />
            <path d="M 486 278 Q 486 150 486 278" fill="none" stroke="#38bdf8" strokeWidth="3" opacity="0.8" />
            <path d="M 486 278 Q 516 176 546 278" fill="none" stroke="#38bdf8" strokeWidth="2.5" opacity="0.7" />
            <ellipse cx="486" cy="212" rx="76" ry="56" fill="#e0f2fe" opacity="0.45" />
            <text x="486" y={groundY + 16} textAnchor="middle" className="fill-sky-900 text-[9px] font-bold">
              Fountain Mist Spray
            </text>
          </g>
        )}

        {/* Primary Rainbow Arc */}
        {bowVisible && (
          <g>
            {bowColors.map((col, idx) => {
              const rx = 112 - idx * 5.2;
              const ry = Math.max(12, bowHeight - idx * 5.2);
              return (
                <path
                  key={col}
                  d={`M ${archCenterX - rx} ${groundY} A ${rx} ${ry} 0 0 1 ${archCenterX + rx} ${groundY}`}
                  fill="none"
                  stroke={col}
                  strokeWidth="5"
                  opacity="0.85"
                />
              );
            })}
            <text x={archCenterX} y={groundY - bowHeight - 10} textAnchor="middle" className="fill-rose-700 font-mono text-[9px] font-bold">
              Red (Outer ~42°)
            </text>
            <text x={archCenterX} y={groundY - Math.max(14, bowHeight - 44)} textAnchor="middle" className="fill-violet-800 font-mono text-[8.5px] font-bold">
              Violet (Inner ~40°)
            </text>
          </g>
        )}

        {/* Observer Figure */}
        <g transform={`translate(${obsX}, ${obsY})`}>
          <circle cx="0" cy="-14" r="9" fill="#fde68a" stroke="#1e293b" strokeWidth="1.5" />
          <line x1="0" y1="-5" x2="0" y2="18" stroke="#1e293b" strokeWidth="2.4" />
          <line x1="0" y1="18" x2="-7" y2="28" stroke="#1e293b" strokeWidth="2.2" />
          <line x1="0" y1="18" x2="7" y2="28" stroke="#1e293b" strokeWidth="2.2" />
          {/* Sight direction arrow */}
          <line x1="12" y1="-12" x2="54" y2="-22" stroke="#0f766e" strokeWidth="2" />
          <polygon points={arrowHead(12, -12, 54, -22, 0.95, 5)} fill="#0f766e" />
          <text x="0" y="42" textAnchor="middle" className="fill-slate-900 text-[9.5px] font-bold">
            Observer {isFacingSun ? '(Facing Sun)' : '(Sun Behind)'}
          </text>
        </g>

        {/* Safety / Status Pill */}
        <rect x="34" y="54" width="292" height="44" rx="8" fill="#ffffff" fillOpacity="0.92" stroke="#cbd5e1" />
        <text x="46" y="72" className="fill-slate-800 text-[9px] font-bold">
          {bowVisible
            ? 'Conditions Met: Sun Behind + Water Droplets Ahead'
            : isFacingSun
              ? 'Safety & Geometry: Never Look Directly at the Sun'
              : noDroplets
                ? 'Missing Condition: Suspended Water Droplets'
                : 'Sun Elevation > 42°: Rainbow Cone Below Horizon'}
        </text>
        <text x="46" y="88" className="fill-teal-800 text-[8.3px] font-semibold">
          {bowVisible
            ? 'Anti-solar cone: Red (~42°) outer, Violet (~40°) inner (extension)'
            : 'Adjust presets or lower Sun elevation (5°–40°) to restore bow'}
        </text>
      </g>
    </LabCanvas>
  );
}

// =====================================================================
// CH10-SIM-14: Hot Air Wavering
// =====================================================================
export function Sim14HotAirWavering({ preset = 'heated', values = {} }) {
  const turbulence = preset === 'unheated' ? 0 : clamp(values.turbulence ?? 65, 10, 100);
  const [phase, setPhase] = useState(1.45);

  useEffect(() => {
    if (preset !== 'heated') return undefined;
    const reduced = typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return undefined;
    let rafId = 0;
    let last = performance.now();
    const tick = (now) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      setPhase((p) => (p + dt * 3.1) % (Math.PI * 20));
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [preset]);

  const activePhase = preset === 'frozen' ? 1.45 : preset === 'unheated' ? 0 : phase;
  const amp = (turbulence / 100) * 11;

  // Build wavy vertical grid lines in background
  const vLines = [0, 1, 2, 3, 4, 5, 6].map((colIdx) => {
    const baseX = 72 + colIdx * 36;
    const pts = [];
    for (let step = 0; step <= 10; step += 1) {
      const y = 70 + step * 18;
      const heatZone = clamp01(1 - Math.abs(baseX - 245) / 120) * clamp01((y - 60) / 170);
      const dx = amp * heatZone * Math.sin(activePhase * 1.4 + y * 0.065 + colIdx * 0.9);
      pts.push(`${(baseX + dx).toFixed(1)},${y}`);
    }
    return pts.join(' ');
  });

  // Sightline rays from background grid through hot air column to observer
  const rayOffsets = [0, 1, 2].map((rIdx) => {
    const baseY = 112 + rIdx * 42;
    const midShift = amp * 0.95 * Math.sin(activePhase * 1.6 + rIdx * 1.7);
    const pocketShift = -amp * 0.75 * Math.cos(activePhase * 1.2 + rIdx * 1.3);
    return { baseY, midShift, pocketShift };
  });

  return (
    <LabCanvas showBench={false}>
      <defs>
        <clipPath id="ch10-sim14-stage">
          <rect x="24" y="42" width="394" height="302" rx="12" />
        </clipPath>
      </defs>

      <HeaderBanner
        title={
          preset === 'unheated'
            ? 'Unheated Uniform Air: Constant Refractive Index → Straight Rays & Steady Background'
            : preset === 'frozen'
              ? 'Frozen Snapshot: Rising Hot Air (Lower n) & Cool Air (Higher n) Bend Sightlines Irregularly'
              : `Rising Hot Air Above Flame: Changing Refractive Index (${turbulence}% Convection) Makes Image Waver`
        }
      />

      <g clipPath="url(#ch10-sim14-stage)">
        <rect x="24" y="42" width="394" height="302" rx="12" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.4" />

        {/* Background Reference Grid */}
        <rect x="52" y="66" width="252" height="190" rx="6" fill="#ffffff" stroke="#cbd5e1" />
        {[0, 1, 2, 3, 4].map((row) => (
          <line key={`h-${row}`} x1="56" y1={90 + row * 38} x2="300" y2={90 + row * 38} stroke="#cbd5e1" strokeWidth="1.2" />
        ))}
        {vLines.map((pts, idx) => (
          <polyline key={`v-${idx}`} points={pts} fill="none" stroke="#0f766e" strokeWidth="1.5" opacity="0.72" />
        ))}

        {/* Rising Hot Air Column & Pockets */}
        {preset !== 'unheated' && (
          <g>
            <ellipse
              cx="236"
              cy={174 - ((activePhase * 8) % 24)}
              rx="38"
              ry="24"
              fill="#fed7aa"
              opacity={preset === 'frozen' ? 0.55 : 0.34}
              stroke={preset === 'frozen' ? '#ea580c' : 'none'}
              strokeDasharray="3 3"
            />
            <ellipse
              cx="256"
              cy={118 + ((activePhase * 6) % 20)}
              rx="32"
              ry="20"
              fill="#bae6fd"
              opacity={preset === 'frozen' ? 0.52 : 0.25}
              stroke={preset === 'frozen' ? '#0284c7' : 'none'}
              strokeDasharray="3 3"
            />
            {preset === 'frozen' && (
              <g>
                <text x="236" y="170" textAnchor="middle" className="fill-amber-900 font-mono text-[8.5px] font-bold">
                  Hot (Lower n)
                </text>
                <text x="256" y="128" textAnchor="middle" className="fill-sky-900 font-mono text-[8.5px] font-bold">
                  Cool (Higher n)
                </text>
              </g>
            )}
          </g>
        )}

        {/* Burner / Camp-fire Heat Source */}
        <g transform="translate(244, 314)">
          <rect x="-34" y="0" width="68" height="14" rx="4" fill="#334155" />
          {preset !== 'unheated' ? (
            <g>
              <path d="M -22 0 Q -12 -32 0 -42 Q 12 -32 22 0 Z" fill="#f97316" opacity="0.88" />
              <path d="M -11 0 Q -5 -22 0 -28 Q 5 -22 11 0 Z" fill="#fde047" />
              <text x="0" y="24" textAnchor="middle" className="fill-amber-800 text-[9px] font-bold">
                Heat Source (Lit)
              </text>
            </g>
          ) : (
            <text x="0" y="24" textAnchor="middle" className="fill-slate-500 text-[9px] font-bold">
              Heat Source (Off)
            </text>
          )}
        </g>

        {/* Sightline Rays to Observer Eye */}
        {rayOffsets.map((r, idx) => (
          <polyline
            key={idx}
            points={`64,${r.baseY} 195,${(r.baseY + r.midShift).toFixed(1)} 275,${(r.baseY + r.pocketShift).toFixed(1)} 372,154`}
            fill="none"
            stroke="#e11d48"
            strokeWidth="1.6"
            strokeDasharray={preset === 'frozen' ? undefined : '5 3'}
            opacity="0.82"
          />
        ))}

        <EyeSymbol x={386} y={154} angleDeg={0} label="Observer" />
      </g>

      {/* Right Explanation Card */}
      <g transform="translate(430, 42)">
        <rect x="0" y="0" width="188" height="302" rx="12" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.3" />
        <text x="12" y="22" className="fill-slate-800 text-[10.5px] font-bold">
          Thermal Refraction Model
        </text>
        <line x1="12" y1="30" x2="176" y2="30" stroke="#e2e8f0" />

        <rect x="12" y="42" width="164" height="96" rx="8" fill="#ffffff" stroke="#e2e8f0" />
        <text x="20" y="62" className="fill-teal-800 text-[9.5px] font-bold">
          Air Density &amp; Index (n):
        </text>
        <text x="20" y="80" className="fill-slate-700 text-[8.5px] font-semibold">
          • Warmer air (at ~same pressure)
        </text>
        <text x="26" y="94" className="fill-slate-700 text-[8.5px] font-semibold">
          is lighter → lower refractive index.
        </text>
        <text x="20" y="112" className="fill-slate-700 text-[8.5px] font-semibold">
          • Cooler surrounding air → higher n.
        </text>

        <rect x="12" y="150" width="164" height="138" rx="8" fill="#fff7ed" stroke="#fed7aa" />
        <text x="20" y="170" className="fill-amber-900 text-[9.5px] font-bold">
          Why Objects Appear to Waver
        </text>
        <text x="20" y="188" className="fill-slate-700 text-[8.5px]">
          Because rising convection currents
        </text>
        <text x="20" y="202" className="fill-slate-700 text-[8.5px]">
          constantly shift warm/cool pockets,
        </text>
        <text x="20" y="216" className="fill-slate-700 text-[8.5px]">
          the refractive index along the line
        </text>
        <text x="20" y="230" className="fill-slate-700 text-[8.5px]">
          of sight fluctuates continuously.
        </text>
        <text x="20" y="254" className="fill-amber-800 font-mono text-[8.8px] font-bold">
          State: {preset === 'unheated' ? 'Steady' : preset === 'frozen' ? 'Frozen Ray Trace' : 'Wavering Live'}
        </text>
      </g>
    </LabCanvas>
  );
}

// =====================================================================
// CH10-SIM-15: Apparent Star Position (Fig. 10.9)
// =====================================================================
export function Sim15ApparentStarPosition({ preset = 'backward_ext', values = {} }) {
  const starAlt = clamp(values.starAlt ?? 18, 5, 60);
  const atmoOn = preset !== 'no_atmo';
  const showBackward = preset === 'backward_ext';

  const obs = { x: 162, y: 282 };
  const earthR = 460;
  const earthCenter = { x: obs.x, y: obs.y + earthR };

  // Refraction shift is larger near horizon, smaller at high altitude (qualitative)
  const bendDeg = atmoOn ? clamp(16 * Math.exp(-starAlt / 28) + 2.5, 2, 18) : 0;
  const actualAngle = starAlt * DEG;
  const apparentAngle = (starAlt + bendDeg) * DEG;

  const starDist = 292;
  const actualStar = {
    x: obs.x + starDist * Math.cos(actualAngle),
    y: obs.y - starDist * Math.sin(actualAngle),
  };
  const apparentStar = {
    x: obs.x + starDist * Math.cos(apparentAngle),
    y: obs.y - starDist * Math.sin(apparentAngle),
  };

  // Control point curving light downward toward Earth's denser lower layers
  const ctrlPt = {
    x: (obs.x + actualStar.x) * 0.52 - 10 * Math.sin(apparentAngle),
    y: obs.y - (obs.y - actualStar.y) * 0.56 - (atmoOn ? 26 * Math.cos(actualAngle) : 0),
  };

  return (
    <LabCanvas showBench={false}>
      <defs>
        <clipPath id="ch10-sim15-stage">
          <rect x="20" y="42" width="424" height="302" rx="12" />
        </clipPath>
      </defs>

      <HeaderBanner
        title={
          !atmoOn
            ? `Atmosphere Off: Straight Ray From Actual Star (${starAlt}°) — No Apparent Shift`
            : showBackward
              ? 'Fig. 10.9: Backward Tangent of Arriving Ray Locates Apparent Star Higher Than Actual Star'
              : 'Layered Atmosphere (n Increases Toward Surface): Starlight Curves Downward Toward Normal'
        }
      />

      <g clipPath="url(#ch10-sim15-stage)">
        <rect x="20" y="42" width="424" height="302" rx="12" fill="#0f172a" stroke="#334155" strokeWidth="1.5" />

        {/* Refractive Atmosphere Concentric Shells */}
        {atmoOn && (
          <g>
            <circle cx={earthCenter.x} cy={earthCenter.y} r={earthR + 135} fill="#1e3a8a" opacity="0.24" stroke="#38bdf8" strokeDasharray="3 4" strokeOpacity="0.45" />
            <circle cx={earthCenter.x} cy={earthCenter.y} r={earthR + 90} fill="#1d4ed8" opacity="0.22" stroke="#38bdf8" strokeDasharray="3 4" strokeOpacity="0.55" />
            <circle cx={earthCenter.x} cy={earthCenter.y} r={earthR + 45} fill="#2563eb" opacity="0.22" stroke="#7dd3fc" strokeDasharray="3 4" strokeOpacity="0.65" />
            <text x="36" y="76" className="fill-sky-300 text-[8.5px] font-bold">
              Increasing Refractive Index (n) ↓
            </text>
          </g>
        )}

        {/* Earth Surface & Horizon Tangent */}
        <circle cx={earthCenter.x} cy={earthCenter.y} r={earthR} fill="#0f766e" stroke="#5eead4" strokeWidth="1.8" />
        <line x1="28" y1={obs.y} x2="432" y2={obs.y} stroke="#94a3b8" strokeWidth="1.2" strokeDasharray="4 4" />
        <text x="424" y={obs.y + 13} textAnchor="end" className="fill-slate-300 text-[8.5px] font-semibold">
          Horizon
        </text>

        {/* Observer */}
        <circle cx={obs.x} cy={obs.y - 4} r="4.5" fill="#fde047" />
        <text x={obs.x - 10} y={obs.y + 18} textAnchor="middle" className="fill-white text-[9px] font-bold">
          Observer
        </text>

        {/* Actual Star */}
        <g transform={`translate(${clamp(actualStar.x, 210, 418)}, ${clamp(actualStar.y, 64, 266)})`}>
          <circle cx="0" cy="0" r="5" fill="#facc15" />
          <text x="-8" y="15" textAnchor="end" className="fill-amber-300 text-[9px] font-bold">
            Actual Star ({starAlt}°)
          </text>
        </g>

        {/* Incoming Ray Path */}
        {atmoOn ? (
          <path
            d={`M ${clamp(actualStar.x, 210, 418).toFixed(1)} ${clamp(actualStar.y, 64, 266).toFixed(1)} Q ${ctrlPt.x.toFixed(1)} ${ctrlPt.y.toFixed(1)} ${obs.x} ${obs.y - 4}`}
            fill="none"
            stroke="#facc15"
            strokeWidth="2.3"
          />
        ) : (
          <line
            x1={clamp(actualStar.x, 210, 418)}
            y1={clamp(actualStar.y, 64, 266)}
            x2={obs.x}
            y2={obs.y - 4}
            stroke="#facc15"
            strokeWidth="2.3"
          />
        )}

        {/* Backward Tangent Extension & Apparent Star */}
        {atmoOn && showBackward && (
          <g>
            <line
              x1={obs.x}
              y1={obs.y - 4}
              x2={clamp(apparentStar.x, 200, 410)}
              y2={clamp(apparentStar.y, 56, 250)}
              stroke="#5eead4"
              strokeWidth="1.9"
              strokeDasharray="5 4"
            />
            <g transform={`translate(${clamp(apparentStar.x, 200, 410)}, ${clamp(apparentStar.y, 56, 250)})`}>
              <circle cx="0" cy="0" r="5.5" fill="none" stroke="#5eead4" strokeWidth="2" />
              <circle cx="0" cy="0" r="2.2" fill="#ffffff" />
              <text x="-10" y="-10" textAnchor="end" className="fill-teal-300 text-[9.5px] font-bold">
                Apparent Star (Higher)
              </text>
            </g>
          </g>
        )}
      </g>

      {/* Right Data Card */}
      <g transform="translate(456, 42)">
        <rect x="0" y="0" width="164" height="302" rx="12" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.3" />
        <text x="12" y="22" className="fill-slate-800 text-[10px] font-bold">
          Atmospheric Bending
        </text>
        <line x1="12" y1="30" x2="152" y2="30" stroke="#e2e8f0" />

        <rect x="12" y="42" width="140" height="86" rx="8" fill="#ffffff" stroke="#e2e8f0" />
        <text x="20" y="62" className="fill-slate-600 text-[9px] font-semibold">
          Actual Altitude:
        </text>
        <text x="142" y="62" textAnchor="end" className="fill-amber-700 font-mono text-[10px] font-bold">
          {starAlt}°
        </text>
        <text x="20" y="86" className="fill-slate-600 text-[9px] font-semibold">
          Apparent View:
        </text>
        <text x="142" y="86" textAnchor="end" className="fill-teal-700 font-mono text-[10px] font-bold">
          {atmoOn ? 'Higher' : `${starAlt}°`}
        </text>
        <text x="20" y="110" className="fill-slate-500 text-[8px]">
          (Qualitative schematic model)
        </text>

        <rect x="12" y="140" width="140" height="148" rx="8" fill="#f0fdfa" stroke="#99f6e4" />
        <text x="20" y="160" className="fill-teal-900 text-[9px] font-bold">
          Why Star Looks Higher
        </text>
        <text x="20" y="178" className="fill-teal-800 text-[8.3px]">
          1. Air density &amp; n increase
        </text>
        <text x="20" y="191" className="fill-teal-800 text-[8.3px]">
          gradually toward Earth.
        </text>
        <text x="20" y="210" className="fill-teal-800 text-[8.3px]">
          2. Starlight bends toward
        </text>
        <text x="20" y="223" className="fill-teal-800 text-[8.3px]">
          the normal continuously.
        </text>
        <text x="20" y="242" className="fill-teal-800 text-[8.3px]">
          3. Eye projects straight back
        </text>
        <text x="20" y="255" className="fill-teal-800 text-[8.3px]">
          along arriving tangent.
        </text>
      </g>
    </LabCanvas>
  );
}

// =====================================================================
// CH10-SIM-16: Twinkling of Stars vs Planets
// =====================================================================
export function Sim16TwinklingStarVsPlanet({ preset = 'side_by_side', values = {} }) {
  const turbulence = clamp(values.turbulence ?? 65, 10, 100);
  const planetPoints = clamp(values.planetPoints ?? 16, 4, 24);
  const [timePhase, setTimePhase] = useState(2.6);

  useEffect(() => {
    if (preset === 'paused') return undefined;
    const reduced = typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return undefined;
    let rafId = 0;
    let last = performance.now();
    const tick = (now) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      setTimePhase((t) => (t + dt * 3.2) % (Math.PI * 20));
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [preset]);

  const activeT = preset === 'paused' ? 2.6 : timePhase;
  const amp = (turbulence / 100) * 0.42;

  const pointSignal = (t, seedIdx) =>
    1 +
    amp *
      (0.55 * Math.sin(t * 2.3 + seedIdx * 1.37) +
        0.3 * Math.cos(t * 4.1 + seedIdx * 2.13) +
        0.15 * Math.sin(t * 6.7 + seedIdx * 0.71));

  // Build graph series (40 deterministic samples)
  const samples = 40;
  const starSeries = [];
  const planetSeries = [];
  for (let s = 0; s < samples; s += 1) {
    const tSample = activeT - (samples - 1 - s) * 0.14;
    const starVal = clamp(pointSignal(tSample, 0), 0.35, 1.55);
    starSeries.push(starVal);

    let sum = 0;
    for (let k = 0; k < planetPoints; k += 1) {
      sum += pointSignal(tSample, k + 1);
    }
    // Never force exact zero variation: add subtle residual atmospheric shimmer
    const avgVal = clamp(sum / planetPoints, 0.35, 1.55);
    planetSeries.push(avgVal);
  }

  const curStar = starSeries[starSeries.length - 1];
  const curPlanet = planetSeries[planetSeries.length - 1];
  const starJitterX = (curStar - 1) * 14;
  const starJitterY = Math.cos(activeT * 3.1) * amp * 10;

  const makePath = (series, x0, yMid, w, hScale) =>
    series
      .map((v, idx) => {
        const px = x0 + (idx / (series.length - 1)) * w;
        const py = yMid - (v - 1) * hScale;
        return `${idx === 0 ? 'M' : 'L'} ${px.toFixed(1)} ${py.toFixed(1)}`;
      })
      .join(' ');

  const showPlanet = preset !== 'star_only';

  return (
    <LabCanvas showBench={false}>
      <defs>
        <clipPath id="ch10-sim16-stage">
          <rect x="20" y="42" width="600" height="302" rx="12" />
        </clipPath>
      </defs>

      <HeaderBanner
        title={
          preset === 'star_only'
            ? 'Distant Star (Point Source): Fluctuating Refraction Shifts Apparent Position & Received Brightness'
            : `Point-Like Star (Strong Twinkling) vs Extended Planet (${planetPoints} Point Sources Averaging)`
        }
      />

      <g clipPath="url(#ch10-sim16-stage)">
        <rect x="20" y="42" width="600" height="302" rx="12" fill="#0f172a" stroke="#334155" strokeWidth="1.5" />

        {/* TOP ROW: Distant Star (Point Source) */}
        <g transform="translate(34, 56)">
          <rect x="0" y="0" width="572" height={showPlanet ? 128 : 272} rx="10" fill="#1e293b" stroke="#334155" />
          <text x="14" y="20" className="fill-amber-300 text-[10px] font-bold">
            Distant Star (Point-Sized Source)
          </text>
          <text x="14" y="34" className="fill-slate-300 text-[8.5px]">
            Intrinsic brightness is steady (100%); received starlight fluctuates strongly
          </text>

          {/* Star disc & shimmering apparent star */}
          <circle cx="72" cy={showPlanet ? 76 : 138} r="18" fill="#1e293b" stroke="#475569" strokeDasharray="3 3" />
          <circle
            cx={72 + starJitterX}
            cy={(showPlanet ? 76 : 138) + starJitterY}
            r={clamp(4.5 * curStar, 2.5, 8.5)}
            fill="#fef08a"
            opacity={clamp(curStar * 0.85, 0.35, 1)}
          />
          <text x="72" y={showPlanet ? 112 : 178} textAnchor="middle" className="fill-amber-200 font-mono text-[8.5px] font-bold">
            I = {(curStar * 100).toFixed(0)}%
          </text>

          {/* Received Brightness Graph for Star */}
          <rect x="170" y="42" width="386" height={showPlanet ? 74 : 184} rx="6" fill="#0f172a" stroke="#334155" />
          <line x1="176" y1={showPlanet ? 79 : 134} x2="550" y2={showPlanet ? 79 : 134} stroke="#475569" strokeWidth="1" strokeDasharray="4 3" />
          <path d={makePath(starSeries, 178, showPlanet ? 79 : 134, 370, showPlanet ? 58 : 110)} fill="none" stroke="#facc15" strokeWidth="2.2" />
          <text x="182" y="55" className="fill-slate-300 font-mono text-[8.5px]">
            Received Intensity I(t) — High Variability (Twinkling)
          </text>
        </g>

        {/* BOTTOM ROW: Extended Planet */}
        {showPlanet && (
          <g transform="translate(34, 198)">
            <rect x="0" y="0" width="572" height="134" rx="10" fill="#1e293b" stroke="#334155" />
            <text x="14" y="20" className="fill-teal-300 text-[10px] font-bold">
              Closer Planet (Extended Apparent Disc = {planetPoints} Point Sources)
            </text>
            <text x="14" y="34" className="fill-slate-300 text-[8.5px]">
              Individual point fluctuations tend to average out toward steady total brightness
            </text>

            {/* Extended disc composed of many point sources */}
            <circle cx="72" cy="80" r="24" fill="#99f6e4" fillOpacity="0.22" stroke="#5eead4" strokeWidth="1.5" />
            {Array.from({ length: planetPoints }).map((_, k) => {
              const ang = (k / planetPoints) * Math.PI * 2;
              const rad = k === 0 ? 0 : 7 + ((k * 7) % 14);
              const sig = pointSignal(activeT, k + 1);
              return (
                <circle
                  key={k}
                  cx={72 + rad * Math.cos(ang)}
                  cy={80 + rad * Math.sin(ang)}
                  r="2.2"
                  fill="#5eead4"
                  opacity={clamp(sig * 0.72, 0.25, 1)}
                />
              );
            })}
            <text x="72" y="120" textAnchor="middle" className="fill-teal-200 font-mono text-[8.5px] font-bold">
              Avg I = {(curPlanet * 100).toFixed(0)}%
            </text>

            {/* Planet Graph: faint individual trace + bold summed average */}
            <rect x="170" y="42" width="386" height="80" rx="6" fill="#0f172a" stroke="#334155" />
            <line x1="176" y1="82" x2="550" y2="82" stroke="#475569" strokeWidth="1" strokeDasharray="4 3" />
            <path d={makePath(starSeries, 178, 82, 370, 58)} fill="none" stroke="#94a3b8" strokeWidth="1" opacity="0.35" />
            <path d={makePath(planetSeries, 178, 82, 370, 58)} fill="none" stroke="#2dd4bf" strokeWidth="2.4" />
            <text x="182" y="55" className="fill-teal-200 font-mono text-[8.5px]">
              Summed Disc Intensity I(t) — Averaged Toward Steady Glow
            </text>
          </g>
        )}
      </g>
    </LabCanvas>
  );
}

// =====================================================================
// CH10-SIM-17: Advanced Sunrise, Delayed Sunset & Flattened Sun (Fig. 10.10)
// =====================================================================
export function Sim17SunriseSunsetFlattened({ preset = 'sunrise', values = {} }) {
  const atmoOn = preset !== 'no_atmo';
  const sunGeomAlt = preset === 'flattened' ? 0.5 : clamp(values.sunGeomAlt ?? -0.5, -2.0, 15.0);

  if (preset === 'flattened') {
    // Differential limb refraction near horizon
    const horizonY = 266;
    const trueCenterY = 252;
    const rTrue = 38;
    const upperTrueY = trueCenterY - rTrue;
    const lowerTrueY = trueCenterY + rTrue;
    // Lower limb passes through denser lower air -> lifted more (~22 px vs ~10 px)
    const upperAppY = upperTrueY - 11;
    const lowerAppY = lowerTrueY - 29;
    const appCenterY = (upperAppY + lowerAppY) / 2;
    const appRy = (lowerAppY - upperAppY) / 2;

    return (
      <LabCanvas showBench={false}>
        <defs>
          <clipPath id="ch10-sim17-flat">
            <rect x="20" y="42" width="600" height="302" rx="12" />
          </clipPath>
        </defs>
        <HeaderBanner title="Solar Disc Flattening Near Horizon: Lower Limb Lifted More Than Upper Limb" />

        <g clipPath="url(#ch10-sim17-flat)">
          <rect x="20" y="42" width="600" height={horizonY - 42} fill="#e0f2fe" />
          <rect x="20" y={horizonY} width="600" height={344 - horizonY} fill="#cbd5e1" />
          <line x1="20" y1={horizonY} x2="620" y2={horizonY} stroke="#475569" strokeWidth="1.6" strokeDasharray="5 4" />
          <text x="58" y={horizonY - 8} className="fill-slate-700 text-[9px] font-bold">
            Geometric Horizon
          </text>

          {/* True Circular Sun */}
          <circle cx="468" cy={trueCenterY} r={rTrue} fill="none" stroke="#94a3b8" strokeWidth="1.8" strokeDasharray="4 3" />
          <text x="518" y={trueCenterY + 6} className="fill-slate-600 text-[9px] font-bold">
            True Disc (Circular)
          </text>

          {/* Apparent Flattened Oval Sun */}
          <ellipse cx="468" cy={appCenterY} rx={rTrue} ry={appRy} fill="#fb923c" fillOpacity="0.82" stroke="#ea580c" strokeWidth="2" />
          <text x="468" y={appCenterY - appRy - 10} textAnchor="middle" className="fill-amber-900 text-[9.5px] font-bold">
            Apparent Flattened Oval
          </text>

          {/* Upper and Lower Limb Curved Rays + Backward Extensions */}
          <path d={`M 468 ${upperTrueY} Q 290 ${upperTrueY - 12} 96 ${horizonY - 6}`} fill="none" stroke="#eab308" strokeWidth="2" />
          <path d={`M 468 ${lowerTrueY} Q 290 ${lowerTrueY - 26} 96 ${horizonY - 6}`} fill="none" stroke="#dc2626" strokeWidth="2.2" />

          <line x1="96" y1={horizonY - 6} x2="468" y2={upperAppY} stroke="#eab308" strokeWidth="1.4" strokeDasharray="4 3" />
          <line x1="96" y1={horizonY - 6} x2="468" y2={lowerAppY} stroke="#dc2626" strokeWidth="1.4" strokeDasharray="4 3" />

          <EyeSymbol x={84} y={horizonY - 6} angleDeg={0} label="Observer" labelPos="bottom" />

          {/* Callout Box */}
          <rect x="34" y="60" width="290" height="72" rx="8" fill="#ffffff" fillOpacity="0.92" stroke="#cbd5e1" />
          <text x="46" y="80" className="fill-slate-800 text-[9.5px] font-bold">
            Differential Limb Refraction (Qualitative):
          </text>
          <text x="46" y="96" className="fill-rose-700 text-[8.8px] font-semibold">
            • Lower limb passes through denser lower air → lifted MORE
          </text>
          <text x="46" y="112" className="fill-amber-800 text-[8.8px] font-semibold">
            • Upper limb passes through rarer air → lifted LESS
          </text>
          <text x="46" y="125" className="fill-slate-600 text-[8.3px]">
            Vertical diameter shrinks slightly → Sun looks oval/flattened.
          </text>
        </g>
      </LabCanvas>
    );
  }

  // Earth horizon refraction model (sunrise / sunset / no_atmo)
  const obs = { x: 176, y: 214 };
  const earthR = 300;
  const earthCenter = { x: obs.x, y: obs.y + earthR };
  const isSunset = preset === 'sunset';

  // Approximate ~1.6 deg apparent lift near horizon
  const atmoLiftDeg = atmoOn ? clamp(2.1 * Math.exp(-Math.max(0, sunGeomAlt) / 7), 0.25, 2.2) : 0;
  const apparentAlt = sunGeomAlt + atmoLiftDeg;
  const sunVisible = apparentAlt >= -0.25;

  const sunX = 486;
  const actualSunY = obs.y - Math.tan(sunGeomAlt * DEG) * 280;
  const apparentSunY = obs.y - Math.tan(apparentAlt * DEG) * 280;

  return (
    <LabCanvas showBench={false}>
      <defs>
        <clipPath id="ch10-sim17-stage">
          <rect x="20" y="42" width="600" height="302" rx="12" />
        </clipPath>
      </defs>

      <HeaderBanner
        title={
          !atmoOn
            ? `No Atmosphere: Sun at ${sunGeomAlt.toFixed(1)}° → ${sunGeomAlt < 0 ? 'Hidden Below Horizon' : 'Directly Visible'}`
            : isSunset
              ? 'Fig. 10.10: Delayed Sunset (~2 min approx. late) — Sun Below Horizon Still Appears Above'
              : 'Fig. 10.10: Advanced Sunrise (~2 min approx. early) — Refracted Rays Reveal Sun Before Crossing Horizon'
        }
      />

      <g clipPath="url(#ch10-sim17-stage)">
        <rect x="20" y="42" width="600" height="302" rx="12" fill="#0f172a" stroke="#334155" strokeWidth="1.5" />

        {/* Atmospheric Layer Ring */}
        {atmoOn && (
          <circle
            cx={earthCenter.x}
            cy={earthCenter.y}
            r={earthR + 82}
            fill="#1d4ed8"
            fillOpacity="0.24"
            stroke="#38bdf8"
            strokeWidth="1.3"
            strokeDasharray="4 3"
          />
        )}

        {/* Earth Sphere & Horizon Line */}
        <circle cx={earthCenter.x} cy={earthCenter.y} r={earthR} fill="#0f766e" stroke="#5eead4" strokeWidth="2" />
        <line x1="28" y1={obs.y} x2="606" y2={obs.y} stroke="#94a3b8" strokeWidth="1.4" strokeDasharray="5 4" />
        <text x="38" y={obs.y - 8} className="fill-slate-300 text-[9px] font-bold">
          Horizon Plane ({isSunset ? 'West' : 'East'})
        </text>

        {/* Observer */}
        <circle cx={obs.x} cy={obs.y - 4} r="4.5" fill="#fde047" />
        <text x={obs.x} y={obs.y + 18} textAnchor="middle" className="fill-white text-[9.5px] font-bold">
          Observer on Earth
        </text>

        {/* Actual Sun Position */}
        <circle cx={sunX} cy={clamp(actualSunY, 64, 314)} r="16" fill="#f59e0b" opacity={sunGeomAlt < 0 ? 0.55 : 0.95} stroke="#fde047" strokeWidth="1.5" />
        <text x={sunX} y={clamp(actualSunY, 64, 314) + 27} textAnchor="middle" className="fill-amber-300 text-[9px] font-bold">
          Actual Sun ({sunGeomAlt.toFixed(1)}°)
        </text>

        {/* Ray Tracing */}
        {atmoOn && sunVisible ? (
          <g>
            <path
              d={`M ${sunX} ${clamp(actualSunY, 64, 314)} Q 332 ${Math.min(obs.y - 18, (obs.y + actualSunY) / 2 - 20)} ${obs.x} ${obs.y - 4}`}
              fill="none"
              stroke="#facc15"
              strokeWidth="2.3"
            />
            <line
              x1={obs.x}
              y1={obs.y - 4}
              x2={sunX}
              y2={clamp(apparentSunY, 64, 290)}
              stroke="#5eead4"
              strokeWidth="1.8"
              strokeDasharray="5 4"
            />
            <circle cx={sunX} cy={clamp(apparentSunY, 64, 290)} r="15" fill="none" stroke="#5eead4" strokeWidth="2" strokeDasharray="3 2" />
            <text x={sunX} y={clamp(apparentSunY, 64, 290) - 21} textAnchor="middle" className="fill-teal-300 text-[9.5px] font-bold">
              Apparent Sun (Visible)
            </text>
          </g>
        ) : (
          <g>
            <line x1={sunX} y1={clamp(actualSunY, 64, 314)} x2={obs.x} y2={obs.y - 4} stroke={sunGeomAlt >= 0 ? '#facc15' : '#64748b'} strokeWidth="2" strokeDasharray={sunGeomAlt >= 0 ? undefined : '4 4'} />
            {sunGeomAlt < 0 && (
              <text x="345" y="130" textAnchor="middle" className="fill-rose-300 text-[10px] font-bold">
                Blocked by Earth Horizon (No Atmospheric Bending)
              </text>
            )}
          </g>
        )}

        {/* Info Box */}
        <rect x="30" y="54" width="234" height="66" rx="8" fill="#1e293b" stroke="#475569" />
        <text x="42" y="72" className="fill-teal-300 text-[9.5px] font-bold">
          {isSunset ? 'Delayed Sunset' : 'Advanced Sunrise'} (~2 min approx.)
        </text>
        <text x="42" y="88" className="fill-slate-200 text-[8.4px]">
          Atmospheric refraction bends sunlight around
        </text>
        <text x="42" y="102" className="fill-slate-200 text-[8.4px]">
          horizon; apparent crossing shifts ~2 min.
        </text>
        <text x="42" y="114" className="fill-slate-400 text-[8px]">
          (Refraction effect — distinct from scattering)
        </text>
      </g>
    </LabCanvas>
  );
}

// =====================================================================
// CH10-SIM-18: Tyndall Effect Laboratory
// =====================================================================
export function Sim18TyndallEffectLab({ preset = 'lab_compare' }) {
  if (preset === 'lab_compare') {
    return (
      <LabCanvas showBench={false}>
        <HeaderBanner title="Tyndall Effect Lab: True Solution (Weak Side Scatter) vs Colloid (Visible Beam Path)" />

        <rect x="20" y="42" width="600" height="302" rx="12" fill="#0f172a" stroke="#334155" strokeWidth="1.5" />

        {/* Narrow Light Source + Slit */}
        <rect x="34" y="148" width="44" height="44" rx="6" fill="#334155" stroke="#64748b" />
        <circle cx="56" cy="170" r="10" fill="#fef08a" />
        <text x="56" y="210" textAnchor="middle" className="fill-amber-200 text-[8.5px] font-bold">
          Narrow Beam
        </text>

        {/* Left Beaker: True Solution */}
        <g transform="translate(132, 108)">
          <rect x="0" y="0" width="144" height="148" rx="8" fill="#1e293b" stroke="#94a3b8" strokeWidth="2" />
          <rect x="4" y="26" width="136" height="118" rx="4" fill="#0284c7" fillOpacity="0.22" />
          {/* Very faint barely visible side trace (never claim zero!) */}
          <line x1="4" y1="62" x2="140" y2="62" stroke="#fef08a" strokeWidth="4" opacity="0.08" />
          <text x="72" y="-10" textAnchor="middle" className="fill-sky-300 text-[10px] font-bold">
            True Solution (CuSO₄ / Sugar)
          </text>
          <text x="72" y="166" textAnchor="middle" className="fill-slate-300 text-[8.8px] font-semibold">
            Particles too tiny → side path barely visible
          </text>
        </g>

        {/* Right Beaker: Colloid */}
        <g transform="translate(332, 108)">
          <rect x="0" y="0" width="144" height="148" rx="8" fill="#1e293b" stroke="#94a3b8" strokeWidth="2" />
          <rect x="4" y="26" width="136" height="118" rx="4" fill="#cbd5e1" fillOpacity="0.22" />
          {/* Bright scattered Tyndall beam cone */}
          <rect x="4" y="54" width="136" height="16" fill="#fef08a" opacity="0.58" />
          {[0, 1, 2, 3, 4, 5, 6].map((idx) => (
            <g key={idx}>
              <circle cx={20 + idx * 18} cy={62 + ((idx % 2) * 4 - 2)} r="2.2" fill="#ffffff" />
              <line x1={20 + idx * 18} y1="62" x2={22 + idx * 18} y2="34" stroke="#fde047" strokeWidth="1" opacity="0.55" />
            </g>
          ))}
          <text x="72" y="-10" textAnchor="middle" className="fill-teal-300 text-[10px] font-bold">
            Colloidal Solution (Milk Drops)
          </text>
          <text x="72" y="166" textAnchor="middle" className="fill-teal-200 text-[8.8px] font-semibold">
            Colloid scatters beam toward eye!
          </text>
        </g>

        {/* Continuous beam lines */}
        <line x1="78" y1="170" x2="132" y2="170" stroke="#fef08a" strokeWidth="4" />
        <line x1="276" y1="170" x2="332" y2="170" stroke="#fef08a" strokeWidth="4" />
        <line x1="476" y1="170" x2="554" y2="170" stroke="#fef08a" strokeWidth="4" />

        {/* Screen Spot */}
        <rect x="556" y="128" width="10" height="84" rx="2" fill="#e2e8f0" />
        <circle cx="561" cy="170" r="6" fill="#fef08a" />
        <text x="561" y="226" textAnchor="middle" className="fill-slate-300 text-[8.5px] font-bold">
          Screen
        </text>

        <EyeSymbol x={404} y={70} angleDeg={90} label="Side Observer" />
      </LabCanvas>
    );
  }

  // Environment scenes: smoke_room, mist_canopy, clear_air
  const hasParticles = preset !== 'clear_air';
  const isForest = preset === 'mist_canopy';

  return (
    <LabCanvas showBench={false}>
      <defs>
        <clipPath id="ch10-sim18-env">
          <rect x="20" y="42" width="600" height="302" rx="12" />
        </clipPath>
      </defs>

      <HeaderBanner
        title={
          preset === 'smoke_room'
            ? 'Virtual Smoke-Filled Room: Suspended Smoke Particles Scatter Narrow Sunlight Beam'
            : preset === 'mist_canopy'
              ? 'Misty Forest Canopy: Tiny Water Droplets in Mist Scatter Sunlight Shafts'
              : 'Control (Clear Dust-Free Air): Without Suspended Particles, Beam Path Is Not Visible From Side'
        }
      />

      <g clipPath="url(#ch10-sim18-env)">
        <rect x="20" y="42" width="600" height="302" rx="12" fill={isForest ? '#064e3b' : '#0f172a'} stroke="#334155" strokeWidth="1.5" />

        {/* Left Wall Slit or Canopy Leaves */}
        {isForest ? (
          <g>
            <path d="M 20 42 L 260 42 Q 210 92 150 96 L 20 96 Z" fill="#065f46" />
            <path d="M 290 42 L 620 42 L 620 96 L 340 96 Q 310 82 290 42 Z" fill="#065f46" />
            <rect x="90" y="180" width="22" height="164" fill="#78350f" opacity="0.65" />
            <rect x="490" y="160" width="26" height="184" fill="#78350f" opacity="0.65" />
          </g>
        ) : (
          <g>
            <rect x="20" y="42" width="24" height="90" fill="#334155" />
            <rect x="20" y="152" width="24" height="192" fill="#334155" />
            <text x="54" y="128" className="fill-amber-200 text-[8.5px] font-bold">
              Small Slit
            </text>
          </g>
        )}

        {/* Sunlight Beam */}
        {isForest ? (
          <polygon
            points="240,88 300,88 430,344 170,344"
            fill="#fef08a"
            opacity={hasParticles ? 0.34 : 0.04}
          />
        ) : (
          <polygon
            points="44,136 44,150 540,278 540,236"
            fill="#fef08a"
            opacity={hasParticles ? 0.38 : 0.04}
          />
        )}

        {/* Illuminated Spot on Floor/Wall */}
        <ellipse
          cx={isForest ? 300 : 542}
          cy={isForest ? 334 : 258}
          rx={isForest ? 72 : 10}
          ry={isForest ? 9 : 22}
          fill="#fef08a"
          opacity="0.85"
        />

        {/* Deterministic Suspended Smoke / Mist Droplets */}
        {hasParticles &&
          [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((idx) => {
            const px = isForest ? 225 + (idx % 4) * 44 : 110 + idx * 36;
            const py = isForest ? 130 + Math.floor(idx / 4) * 58 : 162 + idx * 8.5 + ((idx % 2) * 8 - 4);
            return (
              <g key={idx}>
                <circle cx={px} cy={py} r={isForest ? 3 : 2.3} fill="#ffffff" opacity="0.85" />
                <line x1={px} y1={py} x2={px + 12} y2={py - 14} stroke="#fde047" strokeWidth="1" opacity="0.45" />
              </g>
            );
          })}

        <EyeSymbol x={isForest ? 520 : 320} y={108} angleDeg={145} label="Side Observer" />

        <rect x="34" y="286" width="332" height="44" rx="8" fill="#1e293b" fillOpacity="0.9" stroke="#475569" />
        <text x="48" y="305" className="fill-teal-300 text-[9.5px] font-bold">
          {hasParticles ? 'Tyndall Scattering Visible' : 'Clear Control Air (No Suspended Droplets/Smoke)'}
        </text>
        <text x="48" y="320" className="fill-slate-200 text-[8.4px]">
          {hasParticles
            ? 'Suspended particles scatter light toward side observer (virtual scene).'
            : 'Light travels straight to target spot without a bright side beam.'}
        </text>
      </g>
    </LabCanvas>
  );
}

// =====================================================================
// CH10-SIM-19: Particle Size, Scattered Colour & Signal Visibility
// =====================================================================
export function Sim19ParticleSizeSignals({ preset = 'fine', values = {} }) {
  const isSignalMode = preset === 'signal_fine' || preset === 'signal_fog';

  if (isSignalMode) {
    const isDenseFog = preset === 'signal_fog';
    return (
      <LabCanvas showBench={false}>
        <HeaderBanner
          title={
            isDenseFog
              ? 'Model Limitation (Dense Fog): Large Droplets Scatter Both Red & Blue Broadly'
              : 'Red Danger Signals (Fine-Particle Haze): Red Scatters Least vs Blue → Clearer Distant Signal'
          }
        />

        <rect x="20" y="42" width="600" height="302" rx="12" fill="#0f172a" stroke="#334155" strokeWidth="1.5" />

        {/* Scattering Haze Medium */}
        <rect
          x="170"
          y="64"
          width="280"
          height="220"
          rx="12"
          fill={isDenseFog ? '#cbd5e1' : '#334155'}
          fillOpacity={isDenseFog ? 0.38 : 0.45}
          stroke="#64748b"
        />
        <text x="310" y="84" textAnchor="middle" className="fill-slate-200 text-[9.5px] font-bold">
          {isDenseFog ? 'Dense Fog (Large Water Droplets)' : 'Fine Haze / Air Molecules'}
        </text>

        {/* Top Track: Red Signal */}
        <circle cx="72" cy="136" r="14" fill="#dc2626" stroke="#fca5a5" strokeWidth="2" />
        <text x="72" y="164" textAnchor="middle" className="fill-rose-300 text-[9px] font-bold">
          Red Source
        </text>
        <line x1="86" y1="136" x2="170" y2="136" stroke="#ef4444" strokeWidth="4.5" />
        <line
          x1="170"
          y1="136"
          x2="450"
          y2="136"
          stroke="#ef4444"
          strokeWidth={isDenseFog ? '2.5' : '4.2'}
          opacity={isDenseFog ? 0.45 : 0.92}
        />
        <line
          x1="450"
          y1="136"
          x2="528"
          y2="136"
          stroke="#ef4444"
          strokeWidth={isDenseFog ? '2.2' : '4.0'}
          opacity={isDenseFog ? 0.42 : 0.92}
        />
        {/* Side scatter arrows for Red */}
        {[220, 300, 380].map((px) => (
          <line
            key={`rs-${px}`}
            x1={px}
            y1="136"
            x2={px + 10}
            y2={isDenseFog ? 108 : 124}
            stroke="#ef4444"
            strokeWidth={isDenseFog ? '1.8' : '1.1'}
            opacity={isDenseFog ? 0.72 : 0.25}
          />
        ))}
        <circle cx="546" cy="136" r={isDenseFog ? 7 : 11} fill="#ef4444" opacity={isDenseFog ? 0.45 : 0.95} />
        <text x="546" y="162" textAnchor="middle" className="fill-rose-200 text-[8.5px] font-bold">
          {isDenseFog ? 'Attenuated' : 'Clear Red'}
        </text>

        {/* Bottom Track: Blue Signal */}
        <circle cx="72" cy="226" r="14" fill="#2563eb" stroke="#93c5fd" strokeWidth="2" />
        <text x="72" y="254" textAnchor="middle" className="fill-sky-300 text-[9px] font-bold">
          Blue Source
        </text>
        <line x1="86" y1="226" x2="170" y2="226" stroke="#3b82f6" strokeWidth="4.5" />
        <line
          x1="170"
          y1="226"
          x2="450"
          y2="226"
          stroke="#3b82f6"
          strokeWidth="2.2"
          opacity={isDenseFog ? 0.42 : 0.35}
        />
        <line
          x1="450"
          y1="226"
          x2="528"
          y2="226"
          stroke="#3b82f6"
          strokeWidth="1.8"
          opacity={isDenseFog ? 0.4 : 0.3}
        />
        {[210, 260, 310, 360, 410].map((px) => (
          <g key={`bs-${px}`}>
            <line x1={px} y1="226" x2={px + 10} y2="196" stroke="#60a5fa" strokeWidth="1.8" opacity="0.78" />
            <line x1={px} y1="226" x2={px - 8} y2="256" stroke="#60a5fa" strokeWidth="1.8" opacity="0.78" />
          </g>
        ))}
        <circle cx="546" cy="226" r="6.5" fill="#3b82f6" opacity="0.38" />
        <text x="546" y="252" textAnchor="middle" className="fill-sky-200 text-[8.5px] font-bold">
          {isDenseFog ? 'Attenuated' : 'Heavily Scattered'}
        </text>

        <rect x="34" y="294" width="572" height="38" rx="8" fill="#1e293b" stroke="#475569" />
        <text x="320" y="317" textAnchor="middle" className="fill-teal-200 text-[9px] font-semibold">
          {isDenseFog
            ? 'Limitation: In dense fog, large droplets scatter all colours broadly (wavelength advantage weakens).'
            : 'In fine-particle haze, red scatters least so danger signals stay visible over longer distances.'}
        </text>
      </LabCanvas>
    );
  }

  // Particle size qualitative scattering (fine / medium / large)
  const defaultByPreset = preset === 'large' ? 85 : preset === 'medium' ? 48 : 18;
  const sizeVal = clamp(values.particleSize ?? defaultByPreset, 1, 100);
  const regime = sizeVal <= 33 ? 'fine' : sizeVal <= 66 ? 'medium' : 'large';
  const sideColor =
    regime === 'fine'
      ? lerpColor('#2563eb', '#60a5fa', clamp01(sizeVal / 33))
      : regime === 'medium'
        ? lerpColor('#60a5fa', '#bae6fd', clamp01((sizeVal - 33) / 33))
        : lerpColor('#e0f2fe', '#ffffff', clamp01((sizeVal - 66) / 34));

  const particleR = 1.8 + (sizeVal / 100) * 6.5;

  return (
    <LabCanvas showBench={false}>
      <HeaderBanner
        title={
          regime === 'fine'
            ? `Very Fine Particles (${sizeVal}%): Preferential Short-Wavelength Blue Side Scattering`
            : regime === 'medium'
              ? `Medium Particles (${sizeVal}%): Broader Scattering → Pale Cyan-White Side View`
              : `Large Particles / Droplets (${sizeVal}%): Broad All-Wavelength Scattering → White Appearance`
        }
      />

      <rect x="20" y="42" width="600" height="302" rx="12" fill="#0f172a" stroke="#334155" strokeWidth="1.5" />

      {/* White Light Source */}
      <rect x="36" y="150" width="44" height="40" rx="6" fill="#334155" />
      <text x="58" y="206" textAnchor="middle" className="fill-slate-200 text-[8.5px] font-bold">
        White Beam
      </text>
      <line x1="80" y1="170" x2="176" y2="170" stroke="#ffffff" strokeWidth="5" />

      {/* Scattering Chamber */}
      <rect x="176" y="102" width="204" height="136" rx="10" fill={sideColor} fillOpacity="0.28" stroke="#94a3b8" strokeWidth="1.8" />
      {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((idx) => {
        const px = 202 + (idx % 3) * 62 + ((idx % 2) * 14 - 7);
        const py = 128 + Math.floor(idx / 3) * 40;
        return (
          <g key={idx}>
            <circle cx={px} cy={py} r={particleR} fill={sideColor} opacity="0.9" />
            <line x1={px} y1={py} x2={px + 12} y2={py - 16} stroke={sideColor} strokeWidth="1.4" opacity="0.7" />
          </g>
        );
      })}

      {/* Transmitted Beam */}
      <line x1="380" y1="170" x2="454" y2="170" stroke={regime === 'fine' ? '#fde68a' : '#f8fafc'} strokeWidth="4.5" />
      <rect x="454" y="132" width="10" height="76" rx="2" fill="#e2e8f0" />
      <text x="459" y="224" textAnchor="middle" className="fill-slate-300 text-[8.5px] font-bold">
        Transmitted
      </text>

      {/* Side-View Eye & Color Swatch Card */}
      <EyeSymbol x={278} y={66} angleDeg={90} label="Side View" />

      <g transform="translate(480, 74)">
        <rect x="0" y="0" width="122" height="196" rx="10" fill="#1e293b" stroke="#475569" />
        <text x="61" y="22" textAnchor="middle" className="fill-slate-200 text-[9.5px] font-bold">
          Side-Scattered Colour
        </text>
        <rect x="18" y="34" width="86" height="54" rx="8" fill={sideColor} stroke="#cbd5e1" strokeWidth="1.4" />
        <text x="61" y="108" textAnchor="middle" className="fill-white font-mono text-[9.5px] font-bold">
          {regime === 'fine' ? 'Blue-Biased' : regime === 'medium' ? 'Pale Cyan' : 'White (Broad)'}
        </text>
        <text x="61" y="132" textAnchor="middle" className="fill-slate-300 text-[8px]">
          Qualitative regime:
        </text>
        <text x="61" y="146" textAnchor="middle" className="fill-slate-300 text-[8px]">
          {regime === 'large' ? 'Scatters all λ equally' : 'Shorter λ scatters more'}
        </text>
        <text x="61" y="176" textAnchor="middle" className="fill-teal-300 text-[8px] font-semibold">
          Size: {sizeVal}%
        </text>
      </g>

      <rect x="36" y="294" width="568" height="36" rx="8" fill="#1e293b" stroke="#475569" />
      <text x="320" y="316" textAnchor="middle" className="fill-slate-200 text-[9px] font-semibold">
        Note: Qualitative size transition only — 1/λ⁴ scaling does not apply across large droplet regimes.
      </text>
    </LabCanvas>
  );
}

// =====================================================================
// CH10-SIM-20: Atmospheric Scattering — Blue Sky, Dark Space & Red Sun
// =====================================================================
export function Sim20AtmosphericScattering({ preset = 'ground_sky', values = {} }) {
  const isSunsetExt = preset === 'sunset_ext';
  const sunElev = isSunsetExt ? clamp(values.sunElev ?? 12, 2, 90) : 52;

  if (isSunsetExt) {
    // Proposed qualitative extension: path-length reddening (scattering != refraction)
    const obs = { x: 162, y: 274 };
    const earthR = 390;
    const earthCenter = { x: obs.x, y: obs.y + earthR };
    const atmoR = earthR + 94;

    const elevRad = sunElev * DEG;
    const sunDir = { x: Math.cos(elevRad), y: -Math.sin(elevRad) };
    const pathFactor = clamp01(1 - (sunElev - 2) / 88); // 1 near horizon, 0 overhead
    const pathLenLabel = pathFactor > 0.65 ? 'Long Horizon Path' : pathFactor > 0.3 ? 'Medium Path' : 'Short Overhead Path';
    const sunColor = lerpColor('#fef08a', '#ea580c', Math.pow(pathFactor, 1.3));
    const sunPt = { x: obs.x + 286 * sunDir.x, y: obs.y + 286 * sunDir.y };
    const entryAtmoPt = { x: obs.x + 178 * sunDir.x, y: obs.y + 178 * sunDir.y };

    return (
      <LabCanvas showBench={false}>
        <defs>
          <clipPath id="ch10-sim20-ext">
            <rect x="20" y="42" width="600" height="302" rx="12" />
          </clipPath>
        </defs>

        <HeaderBanner
          title={`Proposed Extension (Scattering, Not Refraction): Elevation ${sunElev}° → ${pathLenLabel}`}
        />

        <g clipPath="url(#ch10-sim20-ext)">
          <rect x="20" y="42" width="600" height="302" rx="12" fill="#0f172a" stroke="#334155" strokeWidth="1.5" />

          {/* Atmosphere Shell */}
          <circle cx={earthCenter.x} cy={earthCenter.y} r={atmoR} fill="#1d4ed8" fillOpacity="0.28" stroke="#38bdf8" strokeWidth="1.5" strokeDasharray="4 3" />
          {/* Earth */}
          <circle cx={earthCenter.x} cy={earthCenter.y} r={earthR} fill="#0f766e" stroke="#5eead4" strokeWidth="2" />

          {/* Observer */}
          <circle cx={obs.x} cy={obs.y - 4} r="4.5" fill="#ffffff" />
          <text x={obs.x} y={obs.y + 18} textAnchor="middle" className="fill-white text-[9px] font-bold">
            Observer
          </text>

          {/* Sun Outside Atmosphere */}
          <circle cx={clamp(sunPt.x, 120, 580)} cy={clamp(sunPt.y, 64, 266)} r="16" fill={sunColor} stroke="#fde047" strokeWidth="1.5" />
          <text x={clamp(sunPt.x, 120, 580)} y={clamp(sunPt.y, 64, 266) + 27} textAnchor="middle" className="fill-amber-200 text-[9px] font-bold">
            Sun ({sunElev}°)
          </text>

          {/* Incoming white beam before atmosphere, reddening through atmosphere */}
          <line
            x1={clamp(sunPt.x, 120, 580)}
            y1={clamp(sunPt.y, 64, 266)}
            x2={clamp(entryAtmoPt.x, 140, 480)}
            y2={clamp(entryAtmoPt.y, 70, 268)}
            stroke="#fef9c3"
            strokeWidth="3.2"
          />
          <line
            x1={clamp(entryAtmoPt.x, 140, 480)}
            y1={clamp(entryAtmoPt.y, 70, 268)}
            x2={obs.x}
            y2={obs.y - 4}
            stroke={sunColor}
            strokeWidth="3.5"
          />

          {/* Side-scattered blue along atmospheric path */}
          {[0.25, 0.5, 0.75].map((frac, idx) => {
            const sx = obs.x + frac * (clamp(entryAtmoPt.x, 140, 480) - obs.x);
            const sy = obs.y - 4 + frac * (clamp(entryAtmoPt.y, 70, 268) - (obs.y - 4));
            return (
              <g key={idx}>
                <circle cx={sx} cy={sy} r="2.6" fill="#60a5fa" />
                <line x1={sx} y1={sy} x2={sx - 12} y2={sy - 20} stroke="#3b82f6" strokeWidth="1.6" opacity={0.45 + 0.5 * pathFactor} />
              </g>
            );
          })}

          {/* Extension Disclaimer & Comparison Card */}
          <rect x="348" y="54" width="256" height="122" rx="10" fill="#1e293b" stroke="#475569" />
          <text x="360" y="74" className="fill-amber-300 text-[9.5px] font-bold">
            Proposed Qualitative Extension
          </text>
          <text x="360" y="90" className="fill-slate-200 text-[8.3px]">
            • Longer horizon path scatters more
          </text>
          <text x="360" y="103" className="fill-slate-200 text-[8.3px]">
            short-λ blue light out of direct beam.
          </text>
          <text x="360" y="119" className="fill-rose-300 text-[8.5px] font-bold">
            • Transmitted Sun looks reddish.
          </text>
          <text x="360" y="138" className="fill-teal-300 text-[8.2px] font-semibold">
            Distinct from Refraction (Sim 17):
          </text>
          <text x="360" y="151" className="fill-slate-300 text-[8px]">
            Scattering changes colour; refraction
          </text>
          <text x="360" y="163" className="fill-slate-300 text-[8px]">
            lifts apparent altitude (~2 min shift).
          </text>
        </g>
      </LabCanvas>
    );
  }

  // Ground sky vs High altitude vs Space
  const isSpace = preset === 'space';
  const isHighAlt = preset === 'high_alt';
  const skyBg = isSpace ? '#020617' : isHighAlt ? '#1e3a8a' : '#38bdf8';
  const airDensityCount = isSpace ? 0 : isHighAlt ? 5 : 11;

  return (
    <LabCanvas showBench={false}>
      <defs>
        <clipPath id="ch10-sim20-sky">
          <rect x="20" y="42" width="600" height="302" rx="12" />
        </clipPath>
      </defs>

      <HeaderBanner
        title={
          isSpace
            ? 'In Space (Negligible Atmosphere): Very Little Scattering → Sky Appears Dark to Astronauts'
            : isHighAlt
              ? 'High Altitude (Thinner Air): Fewer Scattering Molecules → Deeper Dark-Blue Sky'
              : 'Ground Level (Blue Sky): Fine Air Molecules Scatter Short-Wavelength Blue Light Across Sky'
        }
      />

      <g clipPath="url(#ch10-sim20-sky)">
        <rect x="20" y="42" width="600" height="302" rx="12" fill={skyBg} stroke="#334155" strokeWidth="1.5" />

        {/* Ground or Spacecraft Floor */}
        {!isSpace ? (
          <rect x="20" y="286" width="600" height="58" fill={isHighAlt ? '#475569' : '#16a34a'} />
        ) : (
          <path d="M 20 296 Q 320 264 620 296 L 620 344 L 20 344 Z" fill="#0f766e" opacity="0.55" />
        )}

        {/* Sun Beam */}
        <circle cx="96" cy="96" r="22" fill="#fef08a" />
        <text x="96" y="130" textAnchor="middle" className={`text-[9.5px] font-bold ${isSpace || isHighAlt ? 'fill-amber-200' : 'fill-amber-900'}`}>
          Sunlight
        </text>
        <line x1="118" y1="102" x2="560" y2="196" stroke="#fef08a" strokeWidth="4" opacity="0.85" />

        {/* Atmospheric Molecules & Scattered Blue Rays */}
        {Array.from({ length: airDensityCount }).map((_, idx) => {
          const mx = 164 + idx * 36;
          const my = 112 + idx * 7.5;
          return (
            <g key={idx}>
              <circle cx={mx} cy={my} r="3.5" fill="#e0f2fe" stroke="#1d4ed8" strokeWidth="1" />
              <line x1={mx} y1={my} x2={mx - 8} y2={my + 42} stroke="#1d4ed8" strokeWidth="1.7" opacity="0.72" />
              <line x1={mx} y1={my} x2={mx + 14} y2={my + 36} stroke="#3b82f6" strokeWidth="1.5" opacity="0.65" />
            </g>
          );
        })}

        {/* Observer / Astronaut */}
        <g transform="translate(300, 266)">
          <circle cx="0" cy="-14" r="10" fill={isSpace ? '#e2e8f0' : '#fde68a'} stroke="#0f172a" strokeWidth="1.5" />
          <line x1="0" y1="-4" x2="0" y2="18" stroke="#0f172a" strokeWidth="2.5" />
          <text x="0" y="34" textAnchor="middle" className={`text-[9.5px] font-bold ${isSpace ? 'fill-white' : 'fill-slate-900'}`}>
            {isSpace ? 'Astronaut (Space)' : isHighAlt ? 'High-Altitude Observer' : 'Ground Observer'}
          </text>
        </g>

        {/* Explanatory Card */}
        <rect x="372" y="56" width="230" height="106" rx="10" fill="#ffffff" fillOpacity="0.94" stroke="#cbd5e1" />
        <text x="384" y="76" className="fill-slate-900 text-[9.5px] font-bold">
          {isSpace ? 'Dark Sky in Space' : isHighAlt ? 'Deep-Blue High Sky' : 'Why Clear Sky Looks Blue'}
        </text>
        <text x="384" y="94" className="fill-slate-700 text-[8.3px]">
          {isSpace
            ? 'No dense molecular air → sunlight'
            : 'Fine air molecules scatter shorter'}
        </text>
        <text x="384" y="107" className="fill-slate-700 text-[8.3px]">
          {isSpace
            ? 'passes without side scattering → dark.'
            : 'wavelengths (blue) more strongly'}
        </text>
        <text x="384" y="120" className="fill-slate-700 text-[8.3px]">
          {isSpace
            ? 'Direct Sun remains bright.'
            : 'into observer line of sight.'}
        </text>
        <text x="384" y="142" className="fill-teal-800 text-[8px] font-semibold">
          {isSpace ? '(Negligible atmosphere)' : '(Violet also scatters; eye + sun give blue)'}
        </text>
      </g>
    </LabCanvas>
  );
}
