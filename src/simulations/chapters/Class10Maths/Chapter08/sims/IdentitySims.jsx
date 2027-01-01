import { fitRightTriangle, formatNum, num } from '../tgMath';
import { AngleArc, Caption, RightAngleMark, Stage, VertexDot } from './tgKit';

function fmtExactScale(coef, rad) {
  if (rad === 1) return formatNum(coef, 2);
  return `${formatNum(coef, 2)}√${rad}`;
}

function simplifyScaledExact(valNum, valRad) {
  // Returns display string for valNum / √valRad? Keep exact numeric + clean radical
  if (valRad === 1) return formatNum(valNum, 2);
  if (Number.isInteger(valNum) && valNum % valRad === 0) {
    return `${valNum / valRad}√${valRad}`;
  }
  return `${formatNum(valNum, 2)}/√${valRad}`;
}

export function Sim11MissingSide({ values = {} }) {
  const angle = [30, 45, 60].includes(num(values.angle, 45)) ? num(values.angle, 45) : 45;
  const knownIdx = Math.min(3, Math.max(1, Math.round(num(values.knownIdx, 1))));
  const knownLen = Math.max(1, num(values.len, 5));
  const progress = num(values.progress, 100);

  let oppNum, adjNum, hypNum;
  let oppTxt, adjTxt, hypTxt, eq1, eq2;

  if (angle === 30) {
    // O : J : H = 1 : √3 : 2
    if (knownIdx === 1) {
      oppNum = knownLen; adjNum = knownLen * Math.sqrt(3); hypNum = 2 * knownLen;
      oppTxt = `${knownLen}`; adjTxt = fmtExactScale(knownLen, 3); hypTxt = `${2 * knownLen}`;
      eq1 = `tan 30° = ${knownLen} / Adj ⇒ Adj = ${adjTxt}`;
      eq2 = `sin 30° = ${knownLen} / Hyp ⇒ Hyp = ${hypTxt}`;
    } else if (knownIdx === 2) {
      adjNum = knownLen; oppNum = knownLen / Math.sqrt(3); hypNum = (2 * knownLen) / Math.sqrt(3);
      adjTxt = `${knownLen}`; oppTxt = simplifyScaledExact(knownLen, 3); hypTxt = simplifyScaledExact(2 * knownLen, 3);
      eq1 = `tan 30° = Opp / ${knownLen} ⇒ Opp = ${oppTxt}`;
      eq2 = `cos 30° = ${knownLen} / Hyp ⇒ Hyp = ${hypTxt}`;
    } else {
      hypNum = knownLen; oppNum = knownLen / 2; adjNum = (knownLen / 2) * Math.sqrt(3);
      hypTxt = `${knownLen}`; oppTxt = formatNum(oppNum, 2); adjTxt = fmtExactScale(knownLen / 2, 3);
      eq1 = `sin 30° = Opp / ${knownLen} ⇒ Opp = ${oppTxt}`;
      eq2 = `cos 30° = Adj / ${knownLen} ⇒ Adj = ${adjTxt}`;
    }
  } else if (angle === 45) {
    // O : J : H = 1 : 1 : √2
    if (knownIdx === 1) {
      oppNum = knownLen; adjNum = knownLen; hypNum = knownLen * Math.SQRT2;
      oppTxt = `${knownLen}`; adjTxt = `${knownLen}`; hypTxt = fmtExactScale(knownLen, 2);
      eq1 = `tan 45° = ${knownLen} / Adj ⇒ Adj = ${adjTxt}`;
      eq2 = `sin 45° = ${knownLen} / Hyp ⇒ Hyp = ${hypTxt}`;
    } else if (knownIdx === 2) {
      adjNum = knownLen; oppNum = knownLen; hypNum = knownLen * Math.SQRT2;
      adjTxt = `${knownLen}`; oppTxt = `${knownLen}`; hypTxt = fmtExactScale(knownLen, 2);
      eq1 = `tan 45° = Opp / ${knownLen} ⇒ Opp = ${oppTxt}`;
      eq2 = `cos 45° = ${knownLen} / Hyp ⇒ Hyp = ${hypTxt}`;
    } else {
      hypNum = knownLen; oppNum = knownLen / Math.SQRT2; adjNum = oppNum;
      hypTxt = `${knownLen}`; oppTxt = simplifyScaledExact(knownLen, 2); adjTxt = oppTxt;
      eq1 = `sin 45° = Opp / ${knownLen} ⇒ Opp = ${oppTxt}`;
      eq2 = `cos 45° = Adj / ${knownLen} ⇒ Adj = ${adjTxt}`;
    }
  } else {
    // 60°: O : J : H = √3 : 1 : 2
    if (knownIdx === 1) {
      oppNum = knownLen; adjNum = knownLen / Math.sqrt(3); hypNum = (2 * knownLen) / Math.sqrt(3);
      oppTxt = `${knownLen}`; adjTxt = simplifyScaledExact(knownLen, 3); hypTxt = simplifyScaledExact(2 * knownLen, 3);
      eq1 = `tan 60° = ${knownLen} / Adj ⇒ Adj = ${adjTxt}`;
      eq2 = `sin 60° = ${knownLen} / Hyp ⇒ Hyp = ${hypTxt}`;
    } else if (knownIdx === 2) {
      adjNum = knownLen; oppNum = knownLen * Math.sqrt(3); hypNum = 2 * knownLen;
      adjTxt = `${knownLen}`; oppTxt = fmtExactScale(knownLen, 3); hypTxt = `${2 * knownLen}`;
      eq1 = `tan 60° = Opp / ${knownLen} ⇒ Opp = ${oppTxt}`;
      eq2 = `cos 60° = ${knownLen} / Hyp ⇒ Hyp = ${hypTxt}`;
    } else {
      hypNum = knownLen; adjNum = knownLen / 2; oppNum = (knownLen / 2) * Math.sqrt(3);
      hypTxt = `${knownLen}`; adjTxt = formatNum(adjNum, 2); oppTxt = fmtExactScale(knownLen / 2, 3);
      eq1 = `cos 60° = Adj / ${knownLen} ⇒ Adj = ${adjTxt}`;
      eq2 = `sin 60° = Opp / ${knownLen} ⇒ Opp = ${oppTxt}`;
    }
  }

  const { A, B, C } = fitRightTriangle(adjNum, oppNum, { x: 52, y: 74, w: 225, h: 190 });
  const showSolve = progress >= 50;
  const showVerify = progress >= 90;

  return (
    <Stage>
      <Caption
        x={320}
        y={28}
        width={580}
        text={`Angle ${angle}° + ${knownIdx === 1 ? 'Opposite' : knownIdx === 2 ? 'Adjacent' : 'Hypotenuse'} = ${knownLen} → solve missing sides`}
      />

      <polygon points={`${A.x},${A.y} ${B.x},${B.y} ${C.x},${C.y}`} fill="#f8fafc" />
      <RightAngleMark vx={B.x} vy={B.y} ux={A.x} uy={A.y} wx={C.x} wy={C.y} />
      <AngleArc cx={A.x} cy={A.y} startDeg={0} endDeg={angle} r={28} color="#0f766e" label={`${angle}°`} labelDist={44} />

      <line x1={A.x} y1={A.y} x2={B.x} y2={B.y} stroke={knownIdx === 2 ? '#b45309' : '#0369a1'} strokeWidth={knownIdx === 2 ? 4.5 : 3} />
      <line x1={B.x} y1={B.y} x2={C.x} y2={C.y} stroke={knownIdx === 1 ? '#b45309' : '#0f766e'} strokeWidth={knownIdx === 1 ? 4.5 : 3} />
      <line x1={A.x} y1={A.y} x2={C.x} y2={C.y} stroke={knownIdx === 3 ? '#b45309' : '#64748b'} strokeWidth={knownIdx === 3 ? 4.5 : 3} />

      <text x={(A.x + B.x) / 2} y={B.y + 18} textAnchor="middle" fill={knownIdx === 2 ? '#b45309' : '#0369a1'} className="text-[11px] font-bold">
        Adj = {showSolve || knownIdx === 2 ? adjTxt : '?'}
      </text>
      <text x={B.x + 10} y={(B.y + C.y) / 2 + 4} textAnchor="start" fill={knownIdx === 1 ? '#b45309' : '#0f766e'} className="text-[11px] font-bold">
        Opp = {showSolve || knownIdx === 1 ? oppTxt : '?'}
      </text>
      <text x={(A.x + C.x) / 2 - 12} y={(A.y + C.y) / 2 - 8} textAnchor="end" fill={knownIdx === 3 ? '#b45309' : '#475569'} className="text-[11px] font-bold">
        Hyp = {showSolve || knownIdx === 3 ? hypTxt : '?'}
      </text>

      <VertexDot x={A.x} y={A.y} label="A" dx={-12} dy={5} active />
      <VertexDot x={B.x} y={B.y} label="B" dx={12} dy={14} />
      <VertexDot x={C.x} y={C.y} label="C" dx={12} dy={-10} />

      <g transform="translate(335, 80)">
        <text x="0" y="10" className="fill-amber-700 text-[12px] font-bold">
          Known: {knownIdx === 1 ? 'Opposite' : knownIdx === 2 ? 'Adjacent' : 'Hypotenuse'} = {knownLen}
        </text>
        <line x1="0" y1="20" x2="275" y2="20" stroke="#e2e8f0" strokeWidth="1" />

        <g opacity={showSolve ? 1 : 0.3}>
          <text x="0" y="48" className="fill-teal-800 text-[11px] font-bold">{eq1}</text>
          <text x="0" y="76" className="fill-sky-800 text-[11px] font-bold">{eq2}</text>
        </g>

        <g transform="translate(0, 118)" opacity={showVerify ? 1 : 0.25}>
          <line x1="0" y1="0" x2="275" y2="0" stroke="#e2e8f0" strokeWidth="1" />
          <text x="0" y="22" className="fill-slate-600 text-[11px] font-semibold">Pythagoras check:</text>
          <text x="0" y="42" className="fill-slate-800 font-mono text-[11px]">
            {formatNum(oppNum, 2)}² + {formatNum(adjNum, 2)}² = {formatNum(oppNum * oppNum + adjNum * adjNum, 2)} = {formatNum(hypNum, 2)}²
          </text>
        </g>
      </g>
    </Stage>
  );
}

export function Sim14PythagoreanIdentity({ values = {} }) {
  const O = num(values.O, 3);
  const J = num(values.J, 4);
  const progress = num(values.progress, 100);
  const hypSq = O * O + J * J;
  const hypVal = Math.sqrt(hypSq);
  const hypInt = Number.isInteger(hypVal) ? Math.round(hypVal) : null;
  const hypTxt = hypInt ? String(hypInt) : `√${hypSq}`;

  const sin2 = (O * O) / hypSq;
  const cos2 = (J * J) / hypSq;
  const degA = (Math.atan2(O, J) * 180) / Math.PI;
  const { A, B, C } = fitRightTriangle(J, O, { x: 48, y: 74, w: 205, h: 185 });

  const showDivide = progress >= 50;
  const showUnitBar = progress >= 85;
  const barW = 250;

  return (
    <Stage>
      <Caption
        x={320}
        y={28}
        width={580}
        text={`O² + J² = H²  (${O}² + ${J}² = ${hypSq})   ÷ ${hypSq}   →   sin²A + cos²A = 1`}
      />

      <polygon points={`${A.x},${A.y} ${B.x},${B.y} ${C.x},${C.y}`} fill="#f8fafc" />
      <RightAngleMark vx={B.x} vy={B.y} ux={A.x} uy={A.y} wx={C.x} wy={C.y} />
      <AngleArc cx={A.x} cy={A.y} startDeg={0} endDeg={degA} r={24} color="#0f766e" label="A" labelDist={38} />

      <line x1={A.x} y1={A.y} x2={B.x} y2={B.y} stroke="#0369a1" strokeWidth="3.5" />
      <line x1={B.x} y1={B.y} x2={C.x} y2={C.y} stroke="#0f766e" strokeWidth="3.5" />
      <line x1={A.x} y1={A.y} x2={C.x} y2={C.y} stroke="#b45309" strokeWidth="3.5" />

      <text x={(A.x + B.x) / 2} y={B.y + 18} textAnchor="middle" className="fill-sky-700 text-[11px] font-bold">J = {J}</text>
      <text x={B.x + 10} y={(B.y + C.y) / 2 + 4} className="fill-teal-700 text-[11px] font-bold">O = {O}</text>
      <text x={(A.x + C.x) / 2 - 10} y={(A.y + C.y) / 2 - 8} textAnchor="end" className="fill-amber-700 text-[11px] font-bold">H = {hypTxt}</text>

      <g transform="translate(320, 76)">
        <text x="0" y="12" className="fill-slate-800 text-[12px] font-bold">
          1. Areas: O² ({O * O}) + J² ({J * J}) = H² ({hypSq})
        </text>
        <rect x="0" y="24" width={Math.max(4, sin2 * barW)} height="14" rx="3" fill="#0f766e" />
        <rect x={Math.max(4, sin2 * barW)} y="24" width={Math.max(4, cos2 * barW)} height="14" rx="3" fill="#0369a1" />
        <rect x="0" y="42" width={barW} height="10" rx="3" fill="#b45309" fillOpacity="0.85" />

        <g transform="translate(0, 82)" opacity={showDivide ? 1 : 0.3}>
          <text x="0" y="0" className="fill-slate-800 text-[12px] font-bold">
            2. Divide every term by H² ({hypSq}):
          </text>
          <text x="0" y="24" className="fill-slate-700 font-mono text-[11px]">
            ({O}/{hypTxt})² + ({J}/{hypTxt})² = {O * O}/{hypSq} + {J * J}/{hypSq} = 1
          </text>
        </g>

        <g transform="translate(0, 146)" opacity={showUnitBar ? 1 : 0.3}>
          <text x="0" y="0" className="fill-teal-800 text-[13px] font-bold">
            3. sin²A + cos²A = 1
          </text>
          <text x="0" y="20" className="fill-slate-600 font-mono text-[11px]">
            sin²A = {sin2.toFixed(3)}   +   cos²A = {cos2.toFixed(3)}   =   1.000
          </text>
          <rect x="0" y="30" width={sin2 * barW} height="16" rx="3" fill="#0f766e" />
          <rect x={sin2 * barW} y="30" width={cos2 * barW} height="16" rx="3" fill="#0369a1" />
        </g>
      </g>
    </Stage>
  );
}

export function Sim15Identities({ values = {} }) {
  const useRoot = num(values.useRoot, 0) >= 0.5;
  const O = useRoot ? Math.sqrt(3) : num(values.O, 3);
  const J = useRoot ? 1 : num(values.J, 4);
  const divIdx = Math.min(3, Math.max(1, Math.round(num(values.divIdx, 1))));
  const oTxt = useRoot ? '√3' : String(O);
  const jTxt = useRoot ? '1' : String(J);
  const hypSq = useRoot ? 4 : O * O + J * J;
  const hTxt = useRoot ? '2' : (Number.isInteger(Math.sqrt(hypSq)) ? String(Math.round(Math.sqrt(hypSq))) : `√${hypSq}`);
  const hypVal = Math.sqrt(hypSq);

  const sinV = O / hypVal;
  const cosV = J / hypVal;
  const tanV = O / J;
  const secV = hypVal / J;
  const cotV = J / O;
  const cosecV = hypVal / O;

  const modes = [
    {
      idx: 1,
      divisor: `H² (${hypSq})`,
      formula: 'sin²A + cos²A = 1',
      lhs: `${(sinV * sinV).toFixed(3)} + ${(cosV * cosV).toFixed(3)}`,
      rhs: '1.000',
      domain: '0° ≤ A ≤ 90° (both 0° & 90° valid)',
      loInc: true,
      hiInc: true,
    },
    {
      idx: 2,
      divisor: `J² (${useRoot ? 1 : J * J})`,
      formula: 'tan²A + 1 = sec²A',
      lhs: `${(tanV * tanV).toFixed(3)} + 1`,
      rhs: (secV * secV).toFixed(3),
      domain: '0° ≤ A < 90° (90° excluded: J = 0)',
      loInc: true,
      hiInc: false,
    },
    {
      idx: 3,
      divisor: `O² (${useRoot ? 3 : O * O})`,
      formula: '1 + cot²A = cosec²A',
      lhs: `1 + ${(cotV * cotV).toFixed(3)}`,
      rhs: (cosecV * cosecV).toFixed(3),
      domain: '0° < A ≤ 90° (0° excluded: O = 0)',
      loInc: false,
      hiInc: true,
    },
  ];
  const active = modes[divIdx - 1];
  const degA = (Math.atan2(O, J) * 180) / Math.PI;
  const { A, B, C } = fitRightTriangle(J, O, { x: 46, y: 74, w: 190, h: 175 });

  return (
    <Stage>
      <Caption
        x={320}
        y={28}
        width={580}
        text={`Divide O² + J² = H² by ${active.divisor}  →  ${active.formula}`}
      />

      <polygon points={`${A.x},${A.y} ${B.x},${B.y} ${C.x},${C.y}`} fill="#f8fafc" />
      <RightAngleMark vx={B.x} vy={B.y} ux={A.x} uy={A.y} wx={C.x} wy={C.y} />
      <AngleArc cx={A.x} cy={A.y} startDeg={0} endDeg={degA} r={22} color="#0f766e" />
      <line x1={A.x} y1={A.y} x2={B.x} y2={B.y} stroke="#0369a1" strokeWidth="3.5" />
      <line x1={B.x} y1={B.y} x2={C.x} y2={C.y} stroke="#0f766e" strokeWidth="3.5" />
      <line x1={A.x} y1={A.y} x2={C.x} y2={C.y} stroke="#b45309" strokeWidth="3.5" />
      <text x={(A.x + B.x) / 2} y={B.y + 18} textAnchor="middle" className="fill-sky-700 text-[11px] font-bold">J={jTxt}</text>
      <text x={B.x + 8} y={(B.y + C.y) / 2 + 4} className="fill-teal-700 text-[11px] font-bold">O={oTxt}</text>
      <text x={(A.x + C.x) / 2 - 10} y={(A.y + C.y) / 2 - 8} textAnchor="end" className="fill-amber-700 text-[11px] font-bold">H={hTxt}</text>

      {/* Three identity rows */}
      <g transform="translate(290, 74)">
        {modes.map((m, idx) => {
          const y = idx * 62;
          const hot = m.idx === divIdx;
          return (
            <g key={m.formula} transform={`translate(0, ${y})`} opacity={hot ? 1 : 0.42}>
              {hot && <rect x="-8" y="-14" width="325" height="50" rx="8" fill="#f0fdfa" />}
              <text x="0" y="4" fill={hot ? '#0f766e' : '#334155'} className="text-[12px] font-bold">
                ÷ {m.divisor}  ⇒  {m.formula}
              </text>
              <text x="0" y="23" className="fill-slate-600 font-mono text-[10px]">
                {m.lhs} = {m.rhs}
              </text>
            </g>
          );
        })}

        {/* Endpoint domain line */}
        <g transform="translate(0, 206)">
          <text x="0" y="-10" className="fill-slate-700 text-[11px] font-bold">{active.domain}</text>
          <line x1="12" y1="8" x2="290" y2="8" stroke="#0f766e" strokeWidth="4" strokeLinecap="round" />
          <circle cx="12" cy="8" r="6" fill={active.loInc ? '#0f766e' : '#ffffff'} stroke={active.loInc ? '#0f766e' : '#e11d48'} strokeWidth="2.5" />
          <circle cx="290" cy="8" r="6" fill={active.hiInc ? '#0f766e' : '#ffffff'} stroke={active.hiInc ? '#0f766e' : '#e11d48'} strokeWidth="2.5" />
          <text x="12" y="26" textAnchor="middle" className="fill-slate-600 text-[10px] font-bold">0°</text>
          <text x="290" y="26" textAnchor="middle" className="fill-slate-600 text-[10px] font-bold">90°</text>
        </g>
      </g>
    </Stage>
  );
}

export function Sim18MythBuster({ preset = 'myth1', values = {} }) {
  const angleA = Math.min(85, Math.max(5, num(values.angleA, 30)));
  const angleB = Math.min(85, Math.max(5, num(values.angleB, 30)));
  const radA = (angleA * Math.PI) / 180;
  const radB = (angleB * Math.PI) / 180;

  if (preset === 'myth1') {
    const { A, B, C } = fitRightTriangle(1, Math.sqrt(3), { x: 64, y: 74, w: 195, h: 195 });
    return (
      <Stage>
        <Caption x={320} y={28} width={580} text="Myth 1: “tan A < 1 always” — FALSE (tan 60° = √3 ≈ 1.73 > 1)" />
        <polygon points={`${A.x},${A.y} ${B.x},${B.y} ${C.x},${C.y}`} fill="#f8fafc" />
        <RightAngleMark vx={B.x} vy={B.y} ux={A.x} uy={A.y} wx={C.x} wy={C.y} />
        <AngleArc cx={A.x} cy={A.y} startDeg={0} endDeg={60} r={24} color="#0f766e" label="60°" labelDist={40} />
        <line x1={A.x} y1={A.y} x2={B.x} y2={B.y} stroke="#0369a1" strokeWidth="3.5" />
        <line x1={B.x} y1={B.y} x2={C.x} y2={C.y} stroke="#0f766e" strokeWidth="3.5" />
        <line x1={A.x} y1={A.y} x2={C.x} y2={C.y} stroke="#b45309" strokeWidth="3.5" />
        <text x={(A.x + B.x) / 2} y={B.y + 18} textAnchor="middle" className="fill-sky-700 text-[11px] font-bold">J = 1</text>
        <text x={B.x + 10} y={(B.y + C.y) / 2 + 4} className="fill-teal-700 text-[11px] font-bold">O = √3 ≈ 1.73</text>

        <g transform="translate(340, 105)">
          <text x="0" y="0" className="fill-rose-700 text-[13px] font-bold">MYTH BUSTED: tan A can exceed 1</text>
          <text x="0" y="28" className="fill-slate-700 text-[11px]">Whenever A &gt; 45°, Opposite &gt; Adjacent.</text>
          <rect x="0" y="54" width="120" height="12" rx="4" fill="#0369a1" />
          <text x="128" y="64" className="fill-sky-700 text-[11px] font-bold">Adj = 1</text>
          <rect x="0" y="80" width={120 * Math.sqrt(3)} height="12" rx="4" fill="#0f766e" />
          <text x={120 * Math.sqrt(3) + 8} y="90" className="fill-teal-700 text-[11px] font-bold">Opp = √3</text>
        </g>
      </Stage>
    );
  }

  if (preset === 'myth2') {
    return (
      <Stage>
        <Caption x={320} y={28} width={580} text="Myth 2: “sin A = 4/3 is possible” — FALSE (Opposite can never exceed Hypotenuse)" />
        <g transform="translate(80, 100)">
          <text x="0" y="0" className="fill-rose-700 text-[13px] font-bold">MYTH BUSTED: Opposite = 4 cannot fit inside Hypotenuse = 3</text>
          <text x="0" y="24" className="fill-slate-600 text-[11px]">In every right triangle, Hypotenuse is the longest side, so sin A = O/H ≤ 1.</text>

          <g transform="translate(0, 62)">
            <text x="0" y="0" className="fill-amber-700 text-[11px] font-bold">Max possible Hypotenuse = 3</text>
            <rect x="0" y="10" width="240" height="16" rx="4" fill="#b45309" />
            <text x="0" y="56" className="fill-rose-700 text-[11px] font-bold">Claimed Opposite leg = 4 (impossible overhang!)</text>
            <rect x="0" y="66" width="320" height="16" rx="4" fill="#e11d48" />
            <line x1="240" y1="6" x2="240" y2="90" stroke="#334155" strokeWidth="2" strokeDasharray="4 4" />
          </g>
        </g>
      </Stage>
    );
  }

  if (preset === 'truth') {
    const s = Math.sin(radA);
    const c = Math.cos(radA);
    const diff = Math.abs(s - c);
    return (
      <Stage>
        <Caption x={320} y={28} width={580} text="Truth: sin A = cos A happens ONLY at A = 45° on [0°, 90°]" />
        <g transform="translate(75, 84)">
          <text x="0" y="10" className="fill-teal-800 text-[12px] font-bold">
            sin A (0 → 1) and cos A (1 → 0) cross at a single point: 45°
          </text>
          <line x1="0" y1="150" x2="480" y2="150" stroke="#94a3b8" strokeWidth="1.5" />
          <line x1="0" y1="30" x2="0" y2="150" stroke="#94a3b8" strokeWidth="1.5" />

          {/* Smooth curves 0..90 */}
          <path
            d={`M 0 150 ${Array.from({ length: 19 }, (_, i) => {
              const deg = i * 5;
              const x = (deg / 90) * 480;
              const y = 150 - Math.sin((deg * Math.PI) / 180) * 110;
              return `L ${x} ${y}`;
            }).join(' ')}`}
            fill="none"
            stroke="#0f766e"
            strokeWidth="3"
          />
          <path
            d={`M 0 40 ${Array.from({ length: 19 }, (_, i) => {
              const deg = i * 5;
              const x = (deg / 90) * 480;
              const y = 150 - Math.cos((deg * Math.PI) / 180) * 110;
              return `L ${x} ${y}`;
            }).join(' ')}`}
            fill="none"
            stroke="#0369a1"
            strokeWidth="3"
          />
          <circle cx="240" cy={150 - Math.SQRT1_2 * 110} r="6" fill="#b45309" stroke="#ffffff" strokeWidth="2" />
          <text x="240" y="172" textAnchor="middle" className="fill-amber-700 text-[11px] font-bold">
            45°: 1/√2 ≈ 0.707 ({diff < 1e-3 ? 'MATCH' : `gap ${diff.toFixed(2)}`})
          </text>
        </g>
      </Stage>
    );
  }

  if (preset === 'final') {
    return (
      <Stage>
        <Caption x={320} y={28} width={580} text="Mission: 9sec²A − 9tan²A = 9(sec²A − tan²A) = 9 × 1 = 9" />
        <g transform="translate(80, 96)">
          <text x="0" y="0" className="fill-teal-800 text-[13px] font-bold">
            Factor out 9 → each unit block equals sec²A − tan²A = 1
          </text>
          <g transform="translate(0, 34)">
            {Array.from({ length: 9 }, (_, i) => (
              <g key={i} transform={`translate(${i * 52}, 0)`}>
                <rect x="0" y="0" width="44" height="44" rx="6" fill="#ccfbf1" stroke="#0f766e" strokeWidth="2" />
                <text x="22" y="27" textAnchor="middle" className="fill-teal-900 text-[14px] font-bold">1</text>
              </g>
            ))}
          </g>
          <text x="0" y="122" className="fill-slate-800 text-[14px] font-bold">
            Total = 9 × (1) = 9   (true for every angle in 0° ≤ A &lt; 90°)
          </text>
        </g>
      </Stage>
    );
  }

  // myth3 & explore: sin(A+B) vs sin A + sin B + sin A vs cos A
  const sinSum = Math.sin(radA + radB);
  const sumSines = Math.sin(radA) + Math.sin(radB);
  const maxBar = 280;

  return (
    <Stage>
      <Caption
        x={320}
        y={28}
        width={580}
        text={`Myth 3 Counterexample: sin(${angleA}°+${angleB}°) = ${sinSum.toFixed(3)}  ≠  sin ${angleA}° + sin ${angleB}° = ${sumSines.toFixed(3)}`}
      />
      <g transform="translate(75, 92)">
        <text x="0" y="0" className="fill-teal-700 text-[12px] font-bold">
          Left side: sin({angleA}° + {angleB}°) = sin({angleA + angleB}°) = {sinSum.toFixed(3)}
        </text>
        <rect x="0" y="12" width={Math.max(4, (sinSum / 2) * maxBar)} height="18" rx="5" fill="#0f766e" />

        <text x="0" y="66" className="fill-rose-700 text-[12px] font-bold">
          Right side: sin({angleA}°) + sin({angleB}°) = {Math.sin(radA).toFixed(3)} + {Math.sin(radB).toFixed(3)} = {sumSines.toFixed(3)}
        </text>
        <rect x="0" y="78" width={Math.max(4, (sumSines / 2) * maxBar)} height="18" rx="5" fill="#e11d48" />

        <line x1={maxBar / 2} y1="6" x2={maxBar / 2} y2="108" stroke="#64748b" strokeWidth="1.5" strokeDasharray="4 4" />
        <text x={maxBar / 2} y="126" textAnchor="middle" className="fill-slate-600 text-[10px] font-bold">
          Max sine = 1.000 ({sumSines > 1 ? 'sum can even exceed 1!' : 'bars differ'})
        </text>
      </g>
    </Stage>
  );
}
