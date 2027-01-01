import {
  cleanFloat,
  formatNum,
  rad2deg,
  standardEntry,
  termInt,
  termSqrt,
  termText,
} from '../tgMath';
import { AngleArc, Caption, RightAngleMark, Stage, VertexDot } from './tgKit';
import { fitRightTriangle, num } from '../tgMath';

export function Sim06Matching({ values = {} }) {
  const t1O = num(values.t1O, 3);
  const t1J = num(values.t1J, 4);
  const t2O = num(values.t2O, 6);
  const t2J = num(values.t2J, 8);
  const progress = num(values.progress, 100);

  const h1 = Math.hypot(t1O, t1J);
  const h2 = Math.hypot(t2O, t2J);
  const sin1 = t1O / h1;
  const sin2 = t2O / h2;
  const ang1 = rad2deg(Math.atan2(t1O, t1J));
  const ang2 = rad2deg(Math.atan2(t2O, t2J));
  const equal = Math.abs(sin1 - sin2) < 1e-4;

  const tri1 = fitRightTriangle(t1J, t1O, { x: 42, y: 78, w: 160, h: 165 });
  const tri2 = fitRightTriangle(t2J, t2O, { x: 245, y: 78, w: 160, h: 165 });
  const showMatch = progress >= 50;

  return (
    <Stage>
      <Caption
        x={320}
        y={28}
        width={580}
        text={equal ? 'Equal acute trigonometric ratios force equal angles (SSS similarity)' : 'Different ratios → different acute angles'}
      />

      {/* Triangle 1 */}
      <g>
        <text x="122" y="64" textAnchor="middle" className="fill-slate-700 text-[11px] font-bold">
          ΔABC (sin A = {sin1.toFixed(3)})
        </text>
        <polygon points={`${tri1.A.x},${tri1.A.y} ${tri1.B.x},${tri1.B.y} ${tri1.C.x},${tri1.C.y}`} fill="#f8fafc" stroke="#334155" strokeWidth="2.5" />
        <RightAngleMark vx={tri1.B.x} vy={tri1.B.y} ux={tri1.A.x} uy={tri1.A.y} wx={tri1.C.x} wy={tri1.C.y} size={11} />
        <AngleArc cx={tri1.A.x} cy={tri1.A.y} startDeg={0} endDeg={ang1} r={22} color="#0f766e" label={`${ang1.toFixed(1)}°`} labelDist={38} />
        <text x={(tri1.A.x + tri1.B.x) / 2} y={tri1.B.y + 16} textAnchor="middle" className="fill-sky-700 text-[10px] font-bold">{t1J}</text>
        <text x={tri1.B.x + 8} y={(tri1.B.y + tri1.C.y) / 2 + 4} className="fill-teal-700 text-[10px] font-bold">{t1O}</text>
        <VertexDot x={tri1.A.x} y={tri1.A.y} label="A" dx={-10} dy={5} active />
      </g>

      {/* Triangle 2 */}
      <g>
        <text x="325" y="64" textAnchor="middle" className="fill-slate-700 text-[11px] font-bold">
          ΔPQR (sin P = {sin2.toFixed(3)})
        </text>
        <polygon points={`${tri2.A.x},${tri2.A.y} ${tri2.B.x},${tri2.B.y} ${tri2.C.x},${tri2.C.y}`} fill="#f0fdfa" stroke="#0f766e" strokeWidth="2.5" />
        <RightAngleMark vx={tri2.B.x} vy={tri2.B.y} ux={tri2.A.x} uy={tri2.A.y} wx={tri2.C.x} wy={tri2.C.y} size={11} />
        <AngleArc cx={tri2.A.x} cy={tri2.A.y} startDeg={0} endDeg={ang2} r={22} color="#0369a1" label={`${ang2.toFixed(1)}°`} labelDist={38} />
        <text x={(tri2.A.x + tri2.B.x) / 2} y={tri2.B.y + 16} textAnchor="middle" className="fill-sky-700 text-[10px] font-bold">{t2J}</text>
        <text x={tri2.B.x + 8} y={(tri2.B.y + tri2.C.y) / 2 + 4} className="fill-teal-700 text-[10px] font-bold">{t2O}</text>
        <VertexDot x={tri2.A.x} y={tri2.A.y} label="P" dx={-10} dy={5} active />
      </g>

      {/* Comparison column */}
      <g transform="translate(445, 82)" opacity={showMatch ? 1 : 0.35}>
        <text x="0" y="10" fill={equal ? '#0f766e' : '#e11d48'} className="text-[12px] font-bold">
          {equal ? 'Similar (SSS): ∠A = ∠P' : 'Not similar: ∠A ≠ ∠P'}
        </text>
        <line x1="0" y1="20" x2="170" y2="20" stroke="#e2e8f0" strokeWidth="1" />
        <text x="0" y="42" className="fill-slate-700 text-[11px] font-semibold">O ratio: {(t1O / t2O).toFixed(3)}</text>
        <text x="0" y="64" className="fill-slate-700 text-[11px] font-semibold">J ratio: {(t1J / t2J).toFixed(3)}</text>
        <text x="0" y="86" className="fill-slate-700 text-[11px] font-semibold">H ratio: {(h1 / h2).toFixed(3)}</text>

        <text x="0" y="122" className="fill-slate-500 text-[10px] font-bold uppercase">Sine Comparison</text>
        <rect x="0" y="132" width="165" height="8" rx="4" fill="#f1f5f9" />
        <rect x="0" y="132" width={Math.max(4, sin1 * 165)} height="8" rx="4" fill="#0f766e" />
        <rect x="0" y="146" width="165" height="8" rx="4" fill="#f1f5f9" />
        <rect x="0" y="146" width={Math.max(4, sin2 * 165)} height="8" rx="4" fill="#0369a1" />
      </g>
    </Stage>
  );
}

export function Sim07FortyFive({ values = {} }) {
  const k = num(values.k, 5);
  const progress = num(values.progress, 100);
  const std = standardEntry(45);
  const showRatios = progress >= 70;

  const { A, B, C } = fitRightTriangle(1, 1, { x: 64, y: 74, w: 205, h: 205 });

  return (
    <Stage>
      <Caption
        x={320}
        y={28}
        width={580}
        text={`45°-45°-90° Isosceles Right Δ: O = J = ${k}, H = ${k}√2 ≈ ${formatNum(k * Math.SQRT2, 2)}`}
      />

      <polygon points={`${A.x},${A.y} ${B.x},${B.y} ${C.x},${C.y}`} fill="#f8fafc" />
      <RightAngleMark vx={B.x} vy={B.y} ux={A.x} uy={A.y} wx={C.x} wy={C.y} />
      <AngleArc cx={A.x} cy={A.y} startDeg={0} endDeg={45} r={30} color="#0f766e" label="45°" labelDist={48} />
      <AngleArc cx={C.x} cy={C.y} startDeg={225} endDeg={270} r={30} color="#0369a1" label="45°" labelDist={48} />

      <line x1={A.x} y1={A.y} x2={B.x} y2={B.y} stroke="#0369a1" strokeWidth="3.5" />
      <line x1={B.x} y1={B.y} x2={C.x} y2={C.y} stroke="#0f766e" strokeWidth="3.5" />
      <line x1={A.x} y1={A.y} x2={C.x} y2={C.y} stroke="#b45309" strokeWidth="3.5" />

      {/* Equal leg ticks */}
      <line x1={(A.x + B.x) / 2} y1={B.y - 6} x2={(A.x + B.x) / 2} y2={B.y + 6} stroke="#0369a1" strokeWidth="2" />
      <line x1={B.x - 6} y1={(B.y + C.y) / 2} x2={B.x + 6} y2={(B.y + C.y) / 2} stroke="#0f766e" strokeWidth="2" />

      <text x={(A.x + B.x) / 2} y={B.y + 20} textAnchor="middle" className="fill-sky-700 text-[11px] font-bold">
        J = {k}
      </text>
      <text x={B.x + 12} y={(B.y + C.y) / 2 + 4} textAnchor="start" className="fill-teal-700 text-[11px] font-bold">
        O = {k}
      </text>
      <text x={(A.x + C.x) / 2 - 14} y={(A.y + C.y) / 2 - 10} textAnchor="end" className="fill-amber-700 text-[11px] font-bold">
        H = {k}√2
      </text>

      <VertexDot x={A.x} y={A.y} label="A" dx={-12} dy={5} active />
      <VertexDot x={B.x} y={B.y} label="B" dx={12} dy={14} />
      <VertexDot x={C.x} y={C.y} label="C" dx={12} dy={-10} />

      <g transform="translate(350, 78)" opacity={showRatios ? 1 : 0.35}>
        <text x="0" y="12" className="fill-slate-800 text-[12px] font-bold">Exact 45° Ratios ({k} cancels out)</text>
        <line x1="0" y1="22" x2="250" y2="22" stroke="#e2e8f0" strokeWidth="1" />
        {[
          ['sin 45°', termText(std.sin), 'cosec 45°', termText(std.cosec), '#0f766e'],
          ['cos 45°', termText(std.cos), 'sec 45°', termText(std.sec), '#0369a1'],
          ['tan 45°', termText(std.tan), 'cot 45°', termText(std.cot), '#b45309'],
        ].map(([k1, v1, k2, v2, color], i) => (
          <g key={k1} transform={`translate(0, ${52 + i * 52})`}>
            <text x="0" y="0" fill={color} className="text-[12px] font-bold">{k1} = {v1}</text>
            <text x="135" y="0" fill={color} className="text-[12px] font-bold">{k2} = {v2}</text>
          </g>
        ))}
      </g>
    </Stage>
  );
}

export function Sim08ThirtySixty({ values = {} }) {
  const k = num(values.k, 5);
  const ref = num(values.refAngle, 30) >= 45 ? 60 : 30;
  const progress = num(values.progress, 100);
  const std = standardEntry(ref);
  const showAlt = progress >= 45;
  const showRatios = progress >= 85;

  // Equilateral triangle: left P, right R, top Q, foot M
  const sidePx = 195;
  const hPx = (sidePx * Math.sqrt(3)) / 2;
  const M = { x: 165, y: 270 };
  const P = { x: M.x - sidePx / 2, y: M.y };
  const R = { x: M.x + sidePx / 2, y: M.y };
  const Q = { x: M.x, y: M.y - hPx };

  const altText = termText(termInt(k).den === 1 ? { num: k, den: 1, rad: 3 } : termSqrt(3 * k * k));

  return (
    <Stage>
      <Caption
        x={320}
        y={28}
        width={580}
        text={`Equilateral Δ (side ${2 * k}) bisected → right half has base ${k}, altitude ${altText}, angle ${ref}°`}
      />

      {/* Right ghost half */}
      <polygon
        points={`${M.x},${M.y} ${R.x},${R.y} ${Q.x},${Q.y}`}
        fill="#f8fafc"
        stroke="#cbd5e1"
        strokeWidth="1.5"
        strokeDasharray="4 4"
      />
      {/* Active left 30-60-90 half */}
      <polygon
        points={`${P.x},${P.y} ${M.x},${M.y} ${Q.x},${Q.y}`}
        fill="#f0fdfa"
        stroke="#0f766e"
        strokeWidth="3"
      />
      {showAlt && <RightAngleMark vx={M.x} vy={M.y} ux={P.x} uy={P.y} wx={Q.x} wy={Q.y} size={11} />}

      {ref === 60 ? (
        <AngleArc cx={P.x} cy={P.y} startDeg={0} endDeg={60} r={28} color="#0f766e" label="60°" labelDist={44} />
      ) : (
        <AngleArc cx={Q.x} cy={Q.y} startDeg={240} endDeg={270} r={34} color="#0f766e" label="30°" labelDist={52} />
      )}

      <text x={(P.x + M.x) / 2} y={M.y + 18} textAnchor="middle" className="fill-sky-700 text-[11px] font-bold">
        PM = {k}
      </text>
      <text x={M.x + 8} y={(M.y + Q.y) / 2 + 4} textAnchor="start" className="fill-teal-700 text-[11px] font-bold">
        QM = {altText}
      </text>
      <text x={(P.x + Q.x) / 2 - 14} y={(P.y + Q.y) / 2 - 6} textAnchor="end" className="fill-amber-700 text-[11px] font-bold">
        PQ = {2 * k}
      </text>

      <VertexDot x={P.x} y={P.y} label="P" dx={-12} dy={4} active={ref === 60} />
      <VertexDot x={M.x} y={M.y} label="M" dx={0} dy={16} />
      <VertexDot x={Q.x} y={Q.y} label="Q" dx={0} dy={-12} active={ref === 30} />

      <g transform="translate(335, 78)" opacity={showRatios ? 1 : 0.35}>
        <text x="0" y="12" className="fill-slate-800 text-[12px] font-bold">
          Exact Ratios at {ref}°
        </text>
        <line x1="0" y1="22" x2="270" y2="22" stroke="#e2e8f0" strokeWidth="1" />
        {[
          [`sin ${ref}°`, termText(std.sin), `cosec ${ref}°`, termText(std.cosec), '#0f766e'],
          [`cos ${ref}°`, termText(std.cos), `sec ${ref}°`, termText(std.sec), '#0369a1'],
          [`tan ${ref}°`, termText(std.tan), `cot ${ref}°`, termText(std.cot), '#b45309'],
        ].map(([k1, v1, k2, v2, color], i) => (
          <g key={k1} transform={`translate(0, ${54 + i * 54})`}>
            <text x="0" y="0" fill={color} className="text-[12px] font-bold">{k1} = {v1}</text>
            <text x="140" y="0" fill={color} className="text-[12px] font-bold">{k2} = {v2}</text>
          </g>
        ))}
      </g>
    </Stage>
  );
}

export function Sim09Journey({ values = {} }) {
  const angle = Math.min(90, Math.max(0, num(values.angle, 45)));
  const rad = (angle * Math.PI) / 180;
  const sinV = Math.sin(rad);
  const cosV = Math.cos(rad);
  const tanUndef = angle === 90;
  const cotUndef = angle === 0;
  const secUndef = angle === 90;
  const cosecUndef = angle === 0;

  const std = [0, 30, 45, 60, 90].includes(angle) ? standardEntry(angle) : null;
  const R = 148;
  const A = { x: 82, y: 262 };
  const C = { x: A.x + R * cosV, y: A.y - R * sinV };
  const B = { x: C.x, y: A.y };

  const fmtVal = (val, stdKey) => {
    if (std && std[stdKey] !== undefined) {
      return std[stdKey] === 'undefined' ? 'undef (÷0)' : termText(std[stdKey]);
    }
    return cleanFloat(val).toFixed(3);
  };

  return (
    <Stage>
      <Caption
        x={320}
        y={28}
        width={580}
        text={`Angle A = ${angle}° — Opp shrinks to 0 at 0°, Adj shrinks to 0 at 90°`}
      />

      {/* Quarter arc guide */}
      <path
        d={`M ${A.x + R} ${A.y} A ${R} ${R} 0 0 0 ${A.x} ${A.y - R}`}
        fill="none"
        stroke="#cbd5e1"
        strokeWidth="1.5"
        strokeDasharray="4 4"
      />
      <line x1={A.x} y1={A.y} x2={A.x + R + 12} y2={A.y} stroke="#94a3b8" strokeWidth="1" />
      <line x1={A.x} y1={A.y} x2={A.x} y2={A.y - R - 12} stroke="#94a3b8" strokeWidth="1" />

      {/* Active triangle */}
      {angle > 0 && angle < 90 && (
        <polygon points={`${A.x},${A.y} ${B.x},${B.y} ${C.x},${C.y}`} fill="#f0fdfa" />
      )}
      <line x1={A.x} y1={A.y} x2={B.x} y2={B.y} stroke="#0369a1" strokeWidth="4" />
      <line x1={B.x} y1={B.y} x2={C.x} y2={C.y} stroke="#0f766e" strokeWidth="4" />
      <line x1={A.x} y1={A.y} x2={C.x} y2={C.y} stroke="#b45309" strokeWidth="3.5" />

      {angle > 2 && angle < 88 && (
        <RightAngleMark vx={B.x} vy={B.y} ux={A.x} uy={A.y} wx={C.x} wy={C.y} size={10} />
      )}
      {angle > 0 && (
        <AngleArc cx={A.x} cy={A.y} startDeg={0} endDeg={angle} r={30} color="#0f766e" label={`${angle}°`} labelDist={48} />
      )}

      <VertexDot x={A.x} y={A.y} label="A" dx={-12} dy={6} active />
      <VertexDot x={C.x} y={C.y} label="C" dx={10} dy={-10} />

      {/* Side ratios summary + bars */}
      <g transform="translate(320, 74)">
        <text x="0" y="12" className="fill-slate-800 text-[12px] font-bold">
          Height (sin A) vs Base (cos A) on unit Hyp = 1
        </text>
        <line x1="0" y1="20" x2="290" y2="20" stroke="#e2e8f0" strokeWidth="1" />

        {/* Sin / Cos bars */}
        <g transform="translate(0, 40)">
          <text x="0" y="0" className="fill-teal-700 text-[11px] font-bold">
            sin {angle}° = {fmtVal(sinV, 'sin')}
          </text>
          <rect x="0" y="7" width="240" height="9" rx="4.5" fill="#f1f5f9" />
          <rect x="0" y="7" width={Math.max(2, sinV * 240)} height="9" rx="4.5" fill="#0f766e" />
        </g>

        <g transform="translate(0, 78)">
          <text x="0" y="0" className="fill-sky-700 text-[11px] font-bold">
            cos {angle}° = {fmtVal(cosV, 'cos')}
          </text>
          <rect x="0" y="7" width="240" height="9" rx="4.5" fill="#f1f5f9" />
          <rect x="0" y="7" width={Math.max(2, cosV * 240)} height="9" rx="4.5" fill="#0369a1" />
        </g>

        {/* Remaining 4 */}
        <g transform="translate(0, 128)">
          <text x="0" y="0" fill={tanUndef ? '#e11d48' : '#b45309'} className="text-[11px] font-bold">
            tan {angle}° = {tanUndef ? 'undef (÷0)' : fmtVal(sinV / cosV, 'tan')}
          </text>
          <text x="150" y="0" fill={cotUndef ? '#e11d48' : '#b45309'} className="text-[11px] font-bold">
            cot {angle}° = {cotUndef ? 'undef (÷0)' : fmtVal(cosV / sinV, 'cot')}
          </text>
          <text x="0" y="28" fill={cosecUndef ? '#e11d48' : '#0f766e'} className="text-[11px] font-bold">
            cosec {angle}° = {cosecUndef ? 'undef (÷0)' : fmtVal(1 / sinV, 'cosec')}
          </text>
          <text x="150" y="28" fill={secUndef ? '#e11d48' : '#0369a1'} className="text-[11px] font-bold">
            sec {angle}° = {secUndef ? 'undef (÷0)' : fmtVal(1 / cosV, 'sec')}
          </text>
        </g>

        <text x="0" y="192" className="fill-slate-500 text-[10px] font-semibold">
          Endpoint division by 0 makes tan/sec (90°) and cot/cosec (0°) undefined.
        </text>
      </g>
    </Stage>
  );
}
