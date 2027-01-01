import {
  allRatiosFromTerms,
  cleanFloat,
  formatNum,
  gcd,
  makeFrac,
  rad2deg,
  ratiosFromNumbers,
  sidesFromRatio,
  termInt,
  termSqrt,
  termText,
  termValue,
} from '../tgMath';
import { fitRightTriangle, num } from '../tgMath';
import { AngleArc, Caption, RightAngleMark, Stage, VertexDot } from './tgKit';

const RATIO_NAMES = ['sin', 'cos', 'tan', 'cosec', 'sec', 'cot'];

function formatExactNumOrRoot(sq) {
  const r = Math.round(Math.sqrt(sq));
  if (r * r === sq) return String(r);
  return `√${sq}`;
}

export function Sim01RightTriangle({ values = {} }) {
  const hLen = num(values.hLen, 3);
  const vLen = num(values.vLen, 4);
  const refC = num(values.refIdx, 0) >= 0.5;
  const progress = num(values.progress, 100);

  const hypSq = hLen * hLen + vLen * vLen;
  const hypExact = Number.isInteger(hLen) && Number.isInteger(vLen)
    ? formatExactNumOrRoot(hypSq)
    : formatNum(Math.hypot(hLen, vLen), 2);
  const hypVal = Math.hypot(hLen, vLen);
  const degA = rad2deg(Math.atan2(vLen, hLen));
  const degC = 90 - degA;

  const { A, B, C } = fitRightTriangle(hLen, vLen, { x: 58, y: 74, w: 230, h: 195 });
  const showRoles = progress >= 40;
  const showCompare = progress >= 85;

  const oppLen = refC ? hLen : vLen;
  const adjLen = refC ? vLen : hLen;
  const oppSide = refC ? 'AB' : 'BC';
  const adjSide = refC ? 'BC' : 'AB';

  const abColor = showRoles ? (refC ? '#0f766e' : '#0369a1') : '#334155';
  const bcColor = showRoles ? (refC ? '#0369a1' : '#0f766e') : '#334155';
  const acColor = showRoles ? '#b45309' : '#334155';

  return (
    <Stage>
      <Caption
        x={320}
        y={28}
        width={580}
        text={`Right ΔABC (∠B = 90°) — Reference corner: ∠${refC ? 'C' : 'A'}`}
      />

      <polygon points={`${A.x},${A.y} ${B.x},${B.y} ${C.x},${C.y}`} fill="#f8fafc" />
      <RightAngleMark vx={B.x} vy={B.y} ux={A.x} uy={A.y} wx={C.x} wy={C.y} />

      {!refC ? (
        <AngleArc
          cx={A.x}
          cy={A.y}
          startDeg={0}
          endDeg={degA}
          r={30}
          color="#0f766e"
          label={`${degA.toFixed(1)}°`}
          labelDist={48}
        />
      ) : (
        <AngleArc
          cx={C.x}
          cy={C.y}
          startDeg={270 - degC}
          endDeg={270}
          r={30}
          color="#0f766e"
          label={`${degC.toFixed(1)}°`}
          labelDist={48}
        />
      )}

      {/* Sides */}
      <line x1={A.x} y1={A.y} x2={B.x} y2={B.y} stroke={abColor} strokeWidth="3.5" strokeLinecap="round" />
      <line x1={B.x} y1={B.y} x2={C.x} y2={C.y} stroke={bcColor} strokeWidth="3.5" strokeLinecap="round" />
      <line x1={A.x} y1={A.y} x2={C.x} y2={C.y} stroke={acColor} strokeWidth="3.5" strokeLinecap="round" />

      {/* Side length labels */}
      <text x={(A.x + B.x) / 2} y={B.y + 18} textAnchor="middle" fill={abColor} className="text-[11px] font-bold">
        AB = {hLen} {showRoles ? (refC ? '(Opp)' : '(Adj)') : ''}
      </text>
      <text x={B.x + 12} y={(B.y + C.y) / 2 + 4} textAnchor="start" fill={bcColor} className="text-[11px] font-bold">
        BC = {vLen} {showRoles ? (refC ? '(Adj)' : '(Opp)') : ''}
      </text>
      <text
        x={(A.x + C.x) / 2 - 14}
        y={(A.y + C.y) / 2 - 10}
        textAnchor="end"
        fill={acColor}
        className="text-[11px] font-bold"
      >
        AC = {hypExact} {showRoles ? '(Hyp)' : ''}
      </text>

      <VertexDot x={A.x} y={A.y} label="A" dx={-14} dy={6} active={!refC} />
      <VertexDot x={B.x} y={B.y} label="B" dx={14} dy={14} />
      <VertexDot x={C.x} y={C.y} label="C" dx={12} dy={-12} active={refC} />

      {/* Right column: clean role comparison bars */}
      <g transform="translate(360, 74)">
        <text x="0" y="14" className="fill-slate-800 text-[12px] font-bold">
          Looking from ∠{refC ? 'C' : 'A'} ({(refC ? degC : degA).toFixed(1)}°)
        </text>
        <line x1="0" y1="24" x2="245" y2="24" stroke="#e2e8f0" strokeWidth="1" />

        {[
          { role: 'Opposite (O)', side: oppSide, len: oppLen, frac: oppLen / hypVal, color: '#0f766e' },
          { role: 'Adjacent (J)', side: adjSide, len: adjLen, frac: adjLen / hypVal, color: '#0369a1' },
          { role: 'Hypotenuse (H)', side: 'AC', len: hypExact, frac: 1, color: '#b45309' },
        ].map((item, idx) => {
          const y = 46 + idx * 46;
          return (
            <g key={item.role} transform={`translate(0, ${y})`} opacity={showRoles ? 1 : 0.35}>
              <text x="0" y="0" fill={item.color} className="text-[11px] font-bold">
                {item.role}: {item.side} = {item.len}
              </text>
              <rect x="0" y="8" width="235" height="9" rx="4.5" fill="#f1f5f9" />
              <rect x="0" y="8" width={Math.max(8, item.frac * 235)} height="9" rx="4.5" fill={item.color} />
            </g>
          );
        })}

        {showCompare && (
          <g transform="translate(0, 198)">
            <line x1="0" y1="0" x2="245" y2="0" stroke="#e2e8f0" strokeWidth="1" />
            <text x="0" y="20" className="fill-slate-600 text-[11px] font-semibold">
              Hypotenuse AC is always longest (opposite 90°).
            </text>
            <text x="0" y="38" className="fill-teal-700 text-[11px] font-bold">
              Switch ∠A ↔ ∠C: Opposite and Adjacent trade places.
            </text>
          </g>
        )}
      </g>
    </Stage>
  );
}

export function Sim02SixRatios({ values = {} }) {
  const O = num(values.O, 4);
  const J = num(values.J, 3);
  const progress = num(values.progress, 100);
  const hypSq = O * O + J * J;
  const hypVal = Math.sqrt(hypSq);
  const exactH = Number.isInteger(Math.sqrt(hypSq)) ? Math.round(Math.sqrt(hypSq)) : null;
  const degA = rad2deg(Math.atan2(O, J));

  const ratios = exactH
    ? ratiosFromNumbers(O, J, exactH)
    : allRatiosFromTerms(termInt(O), termInt(J), termSqrt(hypSq));

  const norm = (item) => {
    if (typeof item === 'string') return { text: item, val: null };
    if (item && 'text' in item) return { text: item.text, val: item.value };
    return { text: termText(item), val: termValue(item) };
  };

  const pairs = [
    ['sin A', norm(ratios.sin), 'cosec A', norm(ratios.cosec), '#0f766e'],
    ['cos A', norm(ratios.cos), 'sec A', norm(ratios.sec), '#0369a1'],
    ['tan A', norm(ratios.tan), 'cot A', norm(ratios.cot), '#b45309'],
  ];

  const { A, B, C } = fitRightTriangle(J, O, { x: 48, y: 74, w: 220, h: 195 });
  const hLabel = exactH ? String(exactH) : `√${hypSq}`;
  const showAll = progress >= 45;
  const showRecip = progress >= 85;

  return (
    <Stage>
      <Caption
        x={320}
        y={28}
        width={580}
        text={`O = ${O}, J = ${J}, H = ${hLabel}  →  Three base ratios & their reciprocals`}
      />

      <polygon points={`${A.x},${A.y} ${B.x},${B.y} ${C.x},${C.y}`} fill="#f8fafc" />
      <RightAngleMark vx={B.x} vy={B.y} ux={A.x} uy={A.y} wx={C.x} wy={C.y} />
      <AngleArc cx={A.x} cy={A.y} startDeg={0} endDeg={degA} r={26} color="#0f766e" label="A" labelDist={40} />

      <line x1={A.x} y1={A.y} x2={B.x} y2={B.y} stroke="#0369a1" strokeWidth="3.5" />
      <line x1={B.x} y1={B.y} x2={C.x} y2={C.y} stroke="#0f766e" strokeWidth="3.5" />
      <line x1={A.x} y1={A.y} x2={C.x} y2={C.y} stroke="#b45309" strokeWidth="3.5" />

      <text x={(A.x + B.x) / 2} y={B.y + 18} textAnchor="middle" className="fill-sky-700 text-[11px] font-bold">
        J = {J}
      </text>
      <text x={B.x + 10} y={(B.y + C.y) / 2 + 4} textAnchor="start" className="fill-teal-700 text-[11px] font-bold">
        O = {O}
      </text>
      <text x={(A.x + C.x) / 2 - 12} y={(A.y + C.y) / 2 - 8} textAnchor="end" className="fill-amber-700 text-[11px] font-bold">
        H = {hLabel}
      </text>

      <VertexDot x={A.x} y={A.y} label="A" dx={-12} dy={5} active />
      <VertexDot x={B.x} y={B.y} label="B" dx={12} dy={14} />
      <VertexDot x={C.x} y={C.y} label="C" dx={12} dy={-10} />

      <g transform="translate(325, 76)">
        <text x="0" y="12" className="fill-slate-500 text-[10px] font-bold uppercase tracking-wider">
          Primary Ratio
        </text>
        <text x="165" y="12" className="fill-slate-500 text-[10px] font-bold uppercase tracking-wider">
          Reciprocal (1 / r)
        </text>
        <line x1="0" y1="20" x2="290" y2="20" stroke="#e2e8f0" strokeWidth="1" />

        {pairs.map(([n1, r1, n2, r2, color], idx) => {
          const y = 48 + idx * 66;
          return (
            <g key={n1} transform={`translate(0, ${y})`} opacity={showAll ? 1 : 0.35}>
              <text x="0" y="0" fill={color} className="text-[12px] font-bold">
                {n1} = {r1.text}
              </text>
              <text x="0" y="16" className="fill-slate-500 font-mono text-[10px]">
                ≈ {formatNum(r1.val ?? (idx === 0 ? O / hypVal : idx === 1 ? J / hypVal : O / J), 3)}
              </text>

              {showRecip && (
                <>
                  <line x1="112" y1="-4" x2="152" y2="-4" stroke={color} strokeWidth="1.5" strokeDasharray="3 3" />
                  <text x="132" y="-10" textAnchor="middle" fill={color} className="text-[9px] font-bold">
                    × = 1
                  </text>
                </>
              )}

              <text x="165" y="0" fill={color} className="text-[12px] font-bold">
                {n2} = {r2.text}
              </text>
              <text x="165" y="16" className="fill-slate-500 font-mono text-[10px]">
                ≈ {formatNum(r2.val ?? (idx === 0 ? hypVal / O : idx === 1 ? hypVal / J : J / O), 3)}
              </text>
            </g>
          );
        })}
      </g>
    </Stage>
  );
}

export function Sim03Scaling({ values = {} }) {
  const angle = num(values.angle, 50);
  const k = num(values.k, 1.5);
  const O0 = values.O != null ? num(values.O, 4) : 10 * Math.sin((angle * Math.PI) / 180);
  const J0 = values.J != null ? num(values.J, 3) : 10 * Math.cos((angle * Math.PI) / 180);
  const H0 = Math.hypot(O0, J0);
  const deg = rad2deg(Math.atan2(O0, J0));
  const progress = num(values.progress, 100);

  const ok = O0 * k;
  const jk = J0 * k;
  const hk = H0 * k;

  // Render original triangle inside fixed left slot, scaled triangle scaled relative to max k=3
  const baseUnit = Math.min(130 / Math.max(0.5, J0 * 3), 130 / Math.max(0.5, O0 * 3));
  const w1 = Math.max(26, J0 * baseUnit);
  const h1 = Math.max(20, O0 * baseUnit);
  const w2 = Math.min(185, Math.max(24, w1 * k));
  const h2 = Math.min(185, Math.max(18, h1 * k));

  const bx1 = 44 + w1;
  const by1 = 265;
  const bx2 = 220 + w2;
  const by2 = 265;

  const sinV = O0 / H0;
  const cosV = J0 / H0;
  const tanV = O0 / J0;
  const showScaled = progress >= 45;
  const showRatios = progress >= 85;

  return (
    <Stage>
      <Caption
        x={320}
        y={28}
        width={580}
        text={`Angle ${deg.toFixed(1)}° held fixed while scale k = ${k.toFixed(1)}×  —  every ratio stays constant`}
      />

      {/* Base triangle (k = 1) */}
      <g>
        <text x={44 + w1 / 2} y="66" textAnchor="middle" className="fill-slate-600 text-[11px] font-bold">
          Base (×1)
        </text>
        <polygon points={`44,${by1} ${bx1},${by1} ${bx1},${by1 - h1}`} fill="#f8fafc" stroke="#334155" strokeWidth="2.5" />
        <AngleArc cx={44} cy={by1} startDeg={0} endDeg={deg} r={18} color="#0f766e" />
        <text x={44 + w1 / 2} y={by1 + 16} textAnchor="middle" className="fill-sky-700 text-[10px] font-bold">
          {formatNum(J0, 1)}
        </text>
        <text x={bx1 + 6} y={by1 - h1 / 2 + 3} className="fill-teal-700 text-[10px] font-bold">
          {formatNum(O0, 1)}
        </text>
      </g>

      {/* Scaled triangle (×k) */}
      <g opacity={showScaled ? 1 : 0.25}>
        <text x={220 + w2 / 2} y="66" textAnchor="middle" className="fill-teal-700 text-[11px] font-bold">
          Scaled (×{k.toFixed(1)})
        </text>
        <polygon points={`220,${by2} ${bx2},${by2} ${bx2},${by2 - h2}`} fill="#f0fdfa" stroke="#0f766e" strokeWidth="2.5" />
        <AngleArc cx={220} cy={by2} startDeg={0} endDeg={deg} r={22} color="#0f766e" label={`${deg.toFixed(0)}°`} labelDist={38} />
        <text x={220 + w2 / 2} y={by2 + 16} textAnchor="middle" className="fill-sky-700 text-[10px] font-bold">
          {formatNum(jk, 1)}
        </text>
        <text x={bx2 + 6} y={by2 - h2 / 2 + 3} className="fill-teal-700 text-[10px] font-bold">
          {formatNum(ok, 1)}
        </text>
        <text x={220 + w2 / 2 - 12} y={by2 - h2 / 2 - 8} textAnchor="end" className="fill-amber-700 text-[10px] font-bold">
          {formatNum(hk, 1)}
        </text>
      </g>

      {/* Right ratio invariance ledger */}
      <g transform="translate(435, 76)" opacity={showRatios ? 1 : 0.35}>
        <text x="0" y="12" className="fill-slate-800 text-[12px] font-bold">
          k cancels out cleanly
        </text>
        <line x1="0" y1="20" x2="180" y2="20" stroke="#e2e8f0" strokeWidth="1" />
        {[
          { name: 'sin A', n: ok, d: hk, val: sinV, color: '#0f766e' },
          { name: 'cos A', n: jk, d: hk, val: cosV, color: '#0369a1' },
          { name: 'tan A', n: ok, d: jk, val: tanV, color: '#b45309' },
        ].map((row, idx) => {
          const y = 48 + idx * 58;
          return (
            <g key={row.name} transform={`translate(0, ${y})`}>
              <text x="0" y="0" fill={row.color} className="text-[12px] font-bold">
                {row.name} = {formatNum(row.n, 1)} / {formatNum(row.d, 1)} = {row.val.toFixed(3)}
              </text>
              <rect x="0" y="10" width="175" height="7" rx="3.5" fill="#f1f5f9" />
              <rect x="0" y="10" width={Math.min(175, row.val * 120)} height="7" rx="3.5" fill={row.color} />
            </g>
          );
        })}
      </g>
    </Stage>
  );
}

export function Sim05OneRatio({ values = {} }) {
  const ratioIdx = Math.min(6, Math.max(1, Math.round(num(values.ratioIdx, 3))));
  const ratioName = RATIO_NAMES[ratioIdx - 1];
  const n = Math.max(1, Math.round(num(values.n, 4)));
  const d = Math.max(1, Math.round(num(values.d, 3)));
  const progress = num(values.progress, 100);

  const g = gcd(n, d);
  const red = makeFrac(n, d);
  const res = sidesFromRatio(ratioName, red);
  const showThird = progress >= 65;
  const showAll = progress >= 90;

  if (!res.valid) {
    return (
      <Stage>
        <Caption
          x={320}
          y={28}
          width={580}
          text={`${ratioName} A = ${n}/${d} is IMPOSSIBLE for an acute right triangle`}
        />
        <g transform="translate(80, 115)">
          <text x="0" y="0" className="fill-rose-700 text-[13px] font-bold">
            Domain Violation: Hypotenuse must be the strictly longest side
          </text>
          <text x="0" y="34" className="fill-slate-700 text-[12px]">
            {ratioName === 'sin' || ratioName === 'cos'
              ? `${ratioName} A = leg / Hypotenuse requires numerator < denominator (${n} < ${d})`
              : `${ratioName} A = Hypotenuse / leg requires numerator > denominator (${n} > ${d})`}
          </text>
          <g transform="translate(0, 68)">
            <text x="0" y="0" className="fill-slate-600 text-[11px] font-bold">Numerator ({n}) vs Denominator ({d})</text>
            <rect x="0" y="12" width={Math.min(460, n * 28)} height="16" rx="4" fill="#e11d48" fillOpacity="0.8" />
            <rect x="0" y="36" width={Math.min(460, d * 28)} height="16" rx="4" fill="#0f766e" fillOpacity="0.8" />
          </g>
        </g>
      </Stage>
    );
  }

  const oVal = termValue(res.O);
  const jVal = termValue(res.J);
  const { A, B, C } = fitRightTriangle(jVal, oVal, { x: 52, y: 74, w: 225, h: 190 });
  const degA = rad2deg(Math.atan2(oVal, jVal));
  const six = allRatiosFromTerms(res.O, res.J, res.H);

  return (
    <Stage>
      <Caption
        x={320}
        y={28}
        width={580}
        text={`Given ${ratioName} A = ${res.p}/${res.q}${g > 1 ? ` (from ${n}/${d})` : ''} → k-triangle + Pythagoras`}
      />

      <polygon points={`${A.x},${A.y} ${B.x},${B.y} ${C.x},${C.y}`} fill="#f8fafc" />
      <RightAngleMark vx={B.x} vy={B.y} ux={A.x} uy={A.y} wx={C.x} wy={C.y} />
      <AngleArc cx={A.x} cy={A.y} startDeg={0} endDeg={degA} r={26} color="#0f766e" label="A" labelDist={38} />

      <line x1={A.x} y1={A.y} x2={B.x} y2={B.y} stroke="#0369a1" strokeWidth="3.5" />
      <line x1={B.x} y1={B.y} x2={C.x} y2={C.y} stroke="#0f766e" strokeWidth="3.5" />
      <line x1={A.x} y1={A.y} x2={C.x} y2={C.y} stroke="#b45309" strokeWidth="3.5" />

      <text x={(A.x + B.x) / 2} y={B.y + 18} textAnchor="middle" className="fill-sky-700 text-[11px] font-bold">
        J = {termText(res.J)}k
      </text>
      <text x={B.x + 10} y={(B.y + C.y) / 2 + 4} textAnchor="start" className="fill-teal-700 text-[11px] font-bold">
        O = {termText(res.O)}k
      </text>
      <text x={(A.x + C.x) / 2 - 12} y={(A.y + C.y) / 2 - 8} textAnchor="end" className="fill-amber-700 text-[11px] font-bold">
        H = {termText(res.H)}k
      </text>

      <VertexDot x={A.x} y={A.y} label="A" dx={-12} dy={4} active />
      <VertexDot x={B.x} y={B.y} label="B" dx={12} dy={14} />
      <VertexDot x={C.x} y={C.y} label="C" dx={12} dy={-10} />

      <g transform="translate(335, 76)">
        <text x="0" y="14" className="fill-slate-700 text-[11px] font-bold" opacity={showThird ? 1 : 0.35}>
          Pythagoras: ({termText(res.O)}k)² + ({termText(res.J)}k)² = ({termText(res.H)}k)²
        </text>
        <line x1="0" y1="24" x2="275" y2="24" stroke="#e2e8f0" strokeWidth="1" />

        <g opacity={showAll ? 1 : 0.3}>
          {RATIO_NAMES.map((rKey, idx) => {
            const col = idx < 3 ? 0 : 145;
            const row = idx % 3;
            const y = 58 + row * 48;
            const isGiven = rKey === ratioName;
            return (
              <g key={rKey} transform={`translate(${col}, ${y})`}>
                <text
                  x="0"
                  y="0"
                  fill={isGiven ? '#b45309' : '#0f766e'}
                  className="text-[12px] font-bold"
                >
                  {rKey} A = {termText(six[rKey])}
                </text>
                <text x="0" y="15" className="fill-slate-400 font-mono text-[10px]">
                  ≈ {cleanFloat(termValue(six[rKey])).toFixed(3)}
                </text>
              </g>
            );
          })}
        </g>
      </g>
    </Stage>
  );
}
