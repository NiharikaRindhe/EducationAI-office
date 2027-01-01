// Class 7 Maths Part 2 Chapter 7 — History, Brahmagupta, Visual Puzzles, Maze & Magic Trick (S21–S32)
import { LabCanvas, AlgBackdrop, StatusPill, NoteFooter, ScaleBeam } from './AlgPrimitives';
import { solveAxB_CxD } from '../linearAlgebraEngine';

/* S21 — Ancient Indian Bījagaṇita Translator (yā & rū) */
export function Sim21Bijaganita({ preset = 'eq1' }) {
  const is1 = preset === 'eq1';
  return (
    <LabCanvas showBench={false}>
      <AlgBackdrop fill="#fefce8" stroke="#fde047" />
      <rect x="76" y="102" width="218" height="172" rx="12" fill="#ffffff" stroke="#b45309" strokeWidth="2" />
      <text x="185" y="132" textAnchor="middle" fill="#b45309" fontSize="12" fontWeight="900">Modern Notation</text>
      <text x="185" y="186" textAnchor="middle" fill="#0f172a" fontSize="20" fontWeight="900">{is1 ? '3x + 4 = 2x + 8' : '2x − 8 = 4'}</text>
      <text x="185" y="232" textAnchor="middle" fill="#059669" fontSize="18" fontWeight="900">{is1 ? 'x = 4' : 'x = 6'}</text>

      <rect x="346" y="102" width="218" height="172" rx="12" fill="#fef3c7" stroke="#92400e" strokeWidth="2" />
      <text x="455" y="132" textAnchor="middle" fill="#92400e" fontSize="12" fontWeight="900">Bījagaṇita Tablet</text>
      <text x="455" y="176" textAnchor="middle" fill="#0f172a" fontSize="17" fontWeight="900">{is1 ? 'yā 3  rū 4' : 'yā 2  rū 8̇'}</text>
      <line x1="386" y1="192" x2="524" y2="192" stroke="#92400e" strokeWidth="1.5" strokeDasharray="4 3" />
      <text x="455" y="220" textAnchor="middle" fill="#0f172a" fontSize="17" fontWeight="900">{is1 ? 'yā 2  rū 8' : 'yā 0  rū 4'}</text>
      <text x="455" y="254" textAnchor="middle" fill="#065f46" fontSize="13.5" fontWeight="900">{is1 ? '⇒ yā 1 = rū 4' : '⇒ yā 1 = rū 6'}</text>
      <StatusPill x={320} y={42} text="pp. 182–183 — Brahmagupta / Bhāskarāchārya yā & rū" tone="amber" width={360} />
      <NoteFooter text="Overdot (8̇) marks negative numerals; vertical subtraction isolates yā = unknown." y={346} />
    </LabCanvas>
  );
}

/* S22 — Bhāskarāchārya's Horses Wealth Balance */
export function Sim22Horses({ preset = 's3' }) {
  const cfg = {
    s1: { l: '300 coins + 6h', r: '10h − 100 debt', msg: 'Set up: 300 + 6h = 10h − 100' },
    s2: { l: '400 coins + 6h', r: '10h (debt cleared!)', msg: 'Add +100 coins to both men!' },
    s3: { l: '400 coins', r: '4 horses ⇒ h = ₹100!', msg: 'Subtract 6h → 400 = 4h → ₹100/horse!' },
  }[preset] || {};
  return (
    <LabCanvas showBench={false}>
      <AlgBackdrop />
      <ScaleBeam leftLabel={cfg.l} rightLabel={cfg.r} tilt={0} />
      <StatusPill x={320} y={42} text={`Ex 16 — ${cfg.msg}`} tone="emerald" width={368} />
      <NoteFooter text="Check wealth: 300 + 6(100) = ₹900  ===  10(100) − 100 = ₹900!" y={346} />
    </LabCanvas>
  );
}

/* S23 — Brahmagupta's Direct Formula (Ax + B = Cx + D) */
export function Sim23Brahmagupta({ preset = 'p1', values = {} }) {
  const A = preset === 'p3' ? 4 : values.A ?? 5;
  const B = values.B ?? 4;
  const C = preset === 'p3' ? 4 : values.C ?? 3;
  const D = values.D ?? 8;
  const res = solveAxB_CxD(A, B, C, D);
  return (
    <LabCanvas showBench={false}>
      <AlgBackdrop />
      <rect x="76" y="102" width="488" height="172" rx="16" fill="#ecfdf5" stroke="#10b981" strokeWidth="2.5" />
      <text x="320" y="144" textAnchor="middle" fill="#0f172a" fontSize="22" fontWeight="900">{A}x + ({B}) = {C}x + ({D})</text>
      <text x="320" y="188" textAnchor="middle" fill="#0369a1" fontSize="15" fontWeight="800">x = (D − B) / (A − C) = ({D} − ({B})) / ({A} − {C}) = {D - B} / {A - C}</text>
      <text x="320" y="236" textAnchor="middle" fill={res.status === 'unique' ? '#059669' : '#be123c'} fontSize="24" fontWeight="900">{res.label}</text>
      <StatusPill x={320} y={42} text="p. 184 — Brahmagupta’s Closed-Form Solution Rule" tone={res.status === 'unique' ? 'emerald' : 'rose'} width={356} />
      <NoteFooter text="When A = C, denominator becomes 0 (no unique solution)." y={346} />
    </LabCanvas>
  );
}

/* S24 — Ranju's Notes & Hidden Dot Blobs */
export function Sim24NotesBlobs({ preset = 'blobs' }) {
  if (preset === 'notes') {
    return (
      <LabCanvas showBench={false}>
        <AlgBackdrop />
        <g transform="translate(80, 114)">
          {[0, 1, 2, 3, 4].map((i) => (
            <g key={i} transform={`translate(${i * 98}, 0)`}>
              <rect x="0" y="0" width="82" height="44" rx="8" fill="#ccfbf1" stroke="#0f766e" strokeWidth="2" />
              <text x="41" y="27" textAnchor="middle" fill="#0f766e" fontSize="14" fontWeight="900">₹50</text>
              <rect x="0" y="54" width="82" height="44" rx="8" fill="#fef3c7" stroke="#d97706" strokeWidth="2" />
              <text x="41" y="81" textAnchor="middle" fill="#b45309" fontSize="14" fontWeight="900">₹100</text>
            </g>
          ))}
        </g>
        <text x="320" y="270" textAnchor="middle" fill="#0f172a" fontSize="18" fontWeight="900">5 × (₹50 + ₹100) = 5 × ₹150 = ₹750!</text>
        <StatusPill x={320} y={42} text="p. 185 Q2 — Equal Count of ₹50 & ₹100 Notes = 5 Each!" tone="teal" width={368} />
        <NoteFooter text="50n + 100n = 750 → 150n = 750 → n = 5 pairs." y={346} />
      </LabCanvas>
    );
  }
  const lifted = preset === 'lift';
  return (
    <LabCanvas showBench={false}>
      <AlgBackdrop />
      <g transform="translate(96, 134)">
        {[0, 1, 2].map((b) => (
          <g key={b} transform={`translate(${b * 124}, 0)`}>
            <rect x="0" y="0" width="96" height="96" rx="48" fill={lifted ? '#e0f2fe' : '#0f172a'} stroke="#0284c7" strokeWidth="2.5" />
            {lifted ? (
              <text x="48" y="56" textAnchor="middle" fill="#0369a1" fontSize="26" fontWeight="900">7 dots</text>
            ) : (
              <text x="48" y="54" textAnchor="middle" fill="#ffffff" fontSize="15" fontWeight="900">Blob {b + 1}</text>
            )}
          </g>
        ))}
        {/* 4 visible blue dots */}
        {[[396, 20], [430, 20], [396, 62], [430, 62]].map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r="10" fill="#0284c7" />
        ))}
      </g>
      <text x="320" y="282" textAnchor="middle" fill="#0f172a" fontSize="16" fontWeight="900">3b + 4 visible = 25 total  →  3b = 21  →  b = 7 dots per blob!</text>
      <StatusPill x={320} y={42} text="p. 185 Q3 — Lift the 3 Black Blobs to Check Total = 25!" tone="sky" width={368} />
      <NoteFooter text="Identical hidden groups translate directly to kx + c = total." y={346} />
    </LabCanvas>
  );
}

/* S25 — Input-Output Algebra Machines (Q4–Q5) */
export function Sim25Machines({ preset = 'q4a' }) {
  const cfg = {
    q4a: ['Rule: +3 → ×4 → −5', 'Output 43  ⇒  Input = 9', 'Output 75  ⇒  Input = 17'],
    q4b: ['Rule: 3x − (x + 3) = 2x − 3', 'Output 63  ⇒  Input = 33', 'Output 227  ⇒  Input = 115'],
    q5: ['Machine 1: ÷3 → ÷3 = +5  ⇒  45!', 'Machine 2: −4 → −4 = −11  ⇒  −3!', 'Always invert the LAST step first!'],
  }[preset] || [];
  return (
    <LabCanvas showBench={false}>
      <AlgBackdrop />
      <g transform="translate(86, 104)">
        {cfg.map((l, i) => (
          <g key={i} transform={`translate(0, ${i * 64})`}>
            <rect x="0" y="0" width="468" height="48" rx="12" fill={i === 0 ? '#e0f2fe' : '#ecfdf5'} stroke={i === 0 ? '#0284c7' : '#10b981'} strokeWidth="2" />
            <text x="234" y="30" textAnchor="middle" fill="#0f172a" fontSize="15.5" fontWeight="900">{l}</text>
          </g>
        ))}
      </g>
      <StatusPill x={320} y={42} text="pp. 185–186 Q4–Q5 — Reversible Algebra Machines" tone="sky" width={348} />
      <NoteFooter text="Check Q4b example: input 12 → 3(12) − (12+3) = 36 − 15 = 21 ✓." y={346} />
    </LabCanvas>
  );
}

/* S26 — Window Grill Rod-Gap Blueprint (34 cm) */
export function Sim26WindowGrill({ preset = 'g4', values = {} }) {
  const g = preset === 'g3' ? 3 : values.g ?? 4;
  const total = 5 * 2 + 6 * g;
  const scale = 420 / 34;
  let cx = 110;
  return (
    <LabCanvas showBench={false}>
      <AlgBackdrop />
      <rect x="106" y="132" width="428" height="84" rx="4" fill="#e0f2fe" stroke="#0f172a" strokeWidth="3" />
      {[0, 1, 2, 3, 4, 5].map((i) => {
        const gw = g * scale;
        const gx = cx;
        cx += gw;
        const rx = cx;
        if (i < 5) cx += 2 * scale;
        return (
          <g key={i}>
            <rect x={gx} y="134" width={gw} height="80" fill="#bae6fd" opacity="0.55" />
            {i < 5 && <rect x={rx} y="134" width={2 * scale} height="80" fill="#475569" />}
          </g>
        );
      })}
      <text x="320" y="256" textAnchor="middle" fill="#0f172a" fontSize="16" fontWeight="900">
        5 rods (2 cm) + 6 gaps ({g} cm) = {total.toFixed(1)} cm  (Target: 34 cm)
      </text>
      <StatusPill x={320} y={42} text={Math.abs(total - 34) < 0.01 ? 'EXACT FIT! g = 4 cm Matches 34 cm Frame!' : `p. 187 Q8 — Total = ${total.toFixed(1)} cm (Adjust g to 4 cm)`} tone={Math.abs(total - 34) < 0.01 ? 'emerald' : 'amber'} width={368} />
      <NoteFooter text="5 × 2 = 10 cm → remaining 24 cm ÷ 6 equal gaps = 4.0 cm!" y={346} />
    </LabCanvas>
  );
}

/* S27 — Juice/Milkshake & Bakhśhāli Manuscript */
export function Sim27JuiceBakhshali({ preset = 'q9' }) {
  if (preset === 'q14') {
    const parts = [1, 2, 6, 24];
    const cols = ['#0f766e', '#0284c7', '#d97706', '#db2777'];
    let x = 64;
    return (
      <LabCanvas showBench={false}>
        <AlgBackdrop />
        {parts.map((p, i) => {
          const w = (p / 33) * 512;
          const cx = x;
          x += w;
          return (
            <g key={i}>
              <rect x={cx} y="142" width={w - 2} height="56" rx="5" fill={cols[i]} />
              <text x={cx + w / 2} y="175" textAnchor="middle" fill="#ffffff" fontSize="10.5" fontWeight="900">{p * 4}</text>
            </g>
          );
        })}
        <text x="320" y="250" textAnchor="middle" fill="#0f172a" fontSize="16" fontWeight="900">x + 2x + 6x + 24x = 33x = 132  ⇒  x = 4!  (4, 8, 24, 96)</text>
        <StatusPill x={320} y={42} text="p. 188 Q14 — Bakhśhāli Manuscript (300 CE)" tone="teal" width={348} />
        <NoteFooter text="Each person gets 2×, 3×, then 4× the previous share (sum = 132)." y={346} />
      </LabCanvas>
    );
  }
  return (
    <LabCanvas showBench={false}>
      <AlgBackdrop />
      <rect x="76" y="102" width="488" height="172" rx="16" fill="#ecfdf5" stroke="#10b981" strokeWidth="2.4" />
      <text x="320" y="148" textAnchor="middle" fill="#0f172a" fontSize="18" fontWeight="900">4(m − 15) + 7m = 600</text>
      <text x="320" y="190" textAnchor="middle" fill="#334155" fontSize="16" fontWeight="800">11m − 60 = 600  →  11m = 660</text>
      <text x="320" y="236" textAnchor="middle" fill="#059669" fontSize="22" fontWeight="900">Milkshake = ₹60  •  Juice = ₹45!</text>
      <StatusPill x={320} y={42} text="p. 187 Q9 — Linked Juice & Milkshake Pricing" tone="emerald" width={344} />
      <NoteFooter text="Check: 4(₹45) + 7(₹60) = ₹180 + ₹420 = ₹600 ✓." y={346} />
    </LabCanvas>
  );
}

/* S28 — Triangle-Angle Equation Solver (Q12) */
export function Sim28TriangleAngles({ preset = 't1' }) {
  const is1 = preset === 't1';
  const labels = is1 ? ['y = 50°', 'y + 15 = 65°', 'y + 15 = 65°'] : ['x = 60°', 'x − 10 = 50°', 'x + 10 = 70°'];
  return (
    <LabCanvas showBench={false}>
      <AlgBackdrop />
      <polygon points="320,96 196,264 444,264" fill="#ccfbf1" stroke="#0f766e" strokeWidth="3" />
      <text x="320" y="138" textAnchor="middle" fill="#0f172a" fontSize="12.5" fontWeight="900">{labels[0]}</text>
      <text x="242" y="252" textAnchor="middle" fill="#0f172a" fontSize="11.5" fontWeight="900">{labels[1]}</text>
      <text x="398" y="252" textAnchor="middle" fill="#0f172a" fontSize="11.5" fontWeight="900">{labels[2]}</text>
      <text x="320" y="302" textAnchor="middle" fill="#059669" fontSize="14.5" fontWeight="900">
        {is1 ? '3y + 30° = 180° → y = 50° (Isosceles!)' : '3x = 180° → x = 60° (50°, 60°, 70°!)'}
      </text>
      <StatusPill x={320} y={42} text="p. 187 Q12 — Triangle Angle-Sum Equations (= 180°)" tone="teal" width={356} />
      <NoteFooter text="Check sum: 50° + 65° + 65° = 180°  •  50° + 60° + 70° = 180°!" y={346} />
    </LabCanvas>
  );
}

/* S29 — Stick-Sequence Pattern Solver (Q16) */
export function Sim29StickSeq({ preset = 'seq1' }) {
  const is1 = preset === 'seq1';
  return (
    <LabCanvas showBench={false}>
      <AlgBackdrop />
      <rect x="76" y="102" width="488" height="172" rx="16" fill="#ffffff" stroke={is1 ? '#0f766e' : '#d97706'} strokeWidth="2.4" />
      <text x="320" y="142" textAnchor="middle" fill="#0f172a" fontSize="20" fontWeight="900">{is1 ? 'Seq 1 (Square Row + Cap): 3n + 3' : 'Seq 2 (Diagonal Staircase): 6n + 1'}</text>
      <text x="320" y="186" textAnchor="middle" fill="#0284c7" fontSize="15" fontWeight="800">{is1 ? 'Pos 11: 11 squares, 36 sticks' : 'Pos 11: 22 squares, 67 sticks'}</text>
      <text x="320" y="232" textAnchor="middle" fill="#059669" fontSize="16" fontWeight="900">{is1 ? '85 sticks: NO  •  150 sticks: YES (n = 49!)' : '85 sticks: YES (n = 14!)  •  150 sticks: NO'}</text>
      <StatusPill x={320} y={42} text="p. 188 Q16 — Testing 85 and 150 Sticks" tone={is1 ? 'teal' : 'amber'} width={332} />
      <NoteFooter text="Integer feasibility depends on remainder after dividing by Δs." y={346} />
    </LabCanvas>
  );
}

/* S30 — Equation Maze Start-to-End (Q19) */
const MAZE_CELLS = [
  ['8x=20+3x', '−7=11−3x', '15=19−4x'],
  ['2x−9=−3', '−2x=−42', '2x+3=x+5'],
  ['8m+8=−72', '2(x+1)−10=18', '2x+5=3(x−1)'],
  ['−4=16−5k', '2x−9=3−x', 'END ★'],
];
const MAZE_PATH = new Set(['0,0', '1,0', '1,1', '0,2', '1,2', '2,2', '2,1', '2,0', '3,0', '3,1', '3,2']);

export function Sim30Maze({ preset = 'solved' }) {
  const show = preset === 'solved';
  return (
    <LabCanvas showBench={false}>
      <AlgBackdrop />
      <g transform="translate(106, 74)">
        {MAZE_CELLS.map((row, r) =>
          row.map((lbl, c) => {
            const onPath = show && MAZE_PATH.has(`${r},${c}`);
            return (
              <g key={`${r}-${c}`} transform={`translate(${c * 144}, ${r * 54})`}>
                <rect x="0" y="0" width="134" height="44" rx="8" fill={lbl.includes('END') ? '#fef3c7' : onPath ? '#bbf7d0' : '#ffffff'} stroke={onPath ? '#059669' : '#94a3b8'} strokeWidth={onPath ? 2.4 : 1.2} />
                <text x="67" y="26" textAnchor="middle" fill="#0f172a" fontSize="11.5" fontWeight="900">{lbl}</text>
              </g>
            );
          }),
        )}
      </g>
      <StatusPill x={320} y={42} text="p. 189 Q19 — Equation Maze (4 → 3 → 21 → 1 → 2 → 8 → 13 → −10 → 4 → 4!)" tone="emerald" width={396} />
      <NoteFooter text="Follow each equation’s exact root door from START (0,0) to END ★ (3,2)." y={346} />
    </LabCanvas>
  );
}

/* S31 — Beach Children & Donkeys Puzzle (Q20) */
export function Sim31BeachPuzzle({ preset = 'd12', values = {} }) {
  const d = preset === 'd0' ? 0 : values.d ?? 12;
  const c = 28 - d;
  const feet = 4 * d + 2 * c;
  return (
    <LabCanvas showBench={false}>
      <AlgBackdrop fill="#fefce8" stroke="#fde047" />
      <g transform="translate(88, 92)">
        {Array.from({ length: 28 }, (_, i) => {
          const isDonkey = i < d;
          const x = (i % 7) * 66;
          const y = Math.floor(i / 7) * 40;
          return (
            <g key={i} transform={`translate(${x}, ${y})`}>
              <rect x="0" y="0" width="58" height="32" rx="7" fill={isDonkey ? '#92400e' : '#0284c7'} />
              <text x="29" y="20" textAnchor="middle" fill="#ffffff" fontSize="10" fontWeight="900">{isDonkey ? '4 ft' : '2 ft'}</text>
            </g>
          );
        })}
      </g>
      <text x="320" y="284" textAnchor="middle" fill="#0f172a" fontSize="15" fontWeight="900">
        {d} Donkeys ({4 * d} ft)  +  {c} Children ({2 * c} ft)  =  {feet} ft  (Target: 80 ft)
      </text>
      <StatusPill x={320} y={42} text={feet === 80 ? 'SOLVED! 12 Donkeys & 16 Children = 80 Feet!' : `p. 189 Q20 — Swap Children → Donkeys (+2 ft each)`} tone={feet === 80 ? 'emerald' : 'amber'} width={368} />
      <NoteFooter text="4d + 2(28 − d) = 80 → 2d = 24 → d = 12 donkeys, 16 children." y={346} />
    </LabCanvas>
  );
}

/* S32 — Explain the Magic Trick (Always 8!) */
export function Sim32MagicTrick({ preset = 'n7' }) {
  const x = preset === 'nm12' ? -12 : preset === 'n35' ? 3.5 : 7;
  const rows = [
    ['1. Pick x', `${x}`, 'x'],
    ['2. Multiply ×2', `${2 * x}`, '2x'],
    ['3. Add 10', `${2 * x + 10}`, '2x + 10'],
    ['4. Divide ÷2', `${x + 5}`, 'x + 5'],
    ['5. Subtract x', `5`, '5  (x cancels!)'],
    ['6. Add 3', `8 ★`, '8 ★ (ALWAYS!)'],
  ];
  return (
    <LabCanvas showBench={false}>
      <AlgBackdrop />
      <g transform="translate(86, 82)">
        {rows.map(([step, num, sym], i) => (
          <g key={step} transform={`translate(0, ${i * 38})`}>
            <rect x="0" y="0" width="468" height="31" rx="7" fill={i === 5 ? '#ecfdf5' : i === 4 ? '#fef3c7' : '#ffffff'} stroke={i === 5 ? '#10b981' : '#cbd5e1'} strokeWidth="1.5" />
            <text x="16" y="20" fill="#334155" fontSize="12" fontWeight="800">{step}</text>
            <text x="234" y="20" textAnchor="middle" fill="#0284c7" fontSize="13" fontWeight="900">{num}</text>
            <text x="452" y="20" textAnchor="end" fill="#0f766e" fontSize="13" fontWeight="900">{sym}</text>
          </g>
        ))}
      </g>
      <StatusPill x={320} y={42} text={`p. 190 Magic Trick — Starting With ${x} Still Lands on 8!`} tone="emerald" width={360} />
      <NoteFooter text="Algebra proves +x and −x cancel identically for EVERY number in existence!" y={346} />
    </LabCanvas>
  );
}
