import { useState } from 'react';
import { CheckCircle2, Sparkles, XCircle } from 'lucide-react';
import { LabShell, Pill, Scene } from '../../Class6Maths/Chapter01/sims/MathUI';
import { CoachTip } from './Ch09Art';
import { SEESAW_TF, SEESAW_BLANKS } from './ch09Configs';

const TABS = [
  { id: 'seesaw', label: 'See-Saw (=)' },
  { id: 'parity', label: 'Odd / Even Buddies' },
  { id: 'asn', label: 'Always / Sometimes / Never' },
];

const BLANK_OPTIONS = {
  b1: [17, 25, 42, 59],
  b2: [2, 3, 6, 93],
  b3: [7, 11, 70, 137],
  b4: [8, 16, 63, 72],
};

function evalBlank(item, val) {
  if (val === null) return { leftText: '', leftVal: null, rightText: '', rightVal: null, leftSub: '?', rightSub: '?' };
  if (item.id === 'b1') {
    const r = val + 17;
    return { leftText: '7 × 6', leftVal: 42, rightText: `${val} + 17`, rightVal: r, leftSub: '42', rightSub: String(r) };
  }
  if (item.id === 'b2') {
    const r = val * 31;
    return { leftText: '87 + 6', leftVal: 93, rightText: `${val} × 31`, rightVal: r, leftSub: '93', rightSub: String(r) };
  }
  if (item.id === 'b3') {
    const l = 63 + val;
    return { leftText: `63 + ${val}`, leftVal: l, rightText: '74 − 4', rightVal: 70, leftSub: String(l), rightSub: '70' };
  }
  const q = Math.floor(val / 9);
  const rem = val % 9;
  return {
    leftText: `${val} ÷ 9`,
    leftVal: val / 9,
    rightText: '16 ÷ 2',
    rightVal: 8,
    leftSub: rem === 0 ? String(q) : `${q} R${rem}`,
    rightSub: '8',
  };
}

const ASN_STATEMENTS = [
  {
    id: 's1',
    text: 'Adding 10 to a whole number gives a multiple of 10.',
    verdict: 'sometimes',
    tests: [
      { id: '0', label: '0', ok: true, detail: '0 + 10 = 10 (multiple of 10 ✓)' },
      { id: '20', label: '20', ok: true, detail: '20 + 10 = 30 (multiple of 10 ✓)' },
      { id: '23', label: '23', ok: false, detail: '23 + 10 = 33 (NOT a multiple of 10 ✗)' },
      { id: '35', label: '35', ok: false, detail: '35 + 10 = 45 (NOT a multiple of 10 ✗)' },
    ],
    explanation: 'It works only when you start with a multiple of 10. One counterexample like 23 + 10 = 33 disproves "Always"!',
  },
  {
    id: 's2',
    text: 'Swapping subtraction (a − b = b − a) makes no difference.',
    verdict: 'sometimes',
    tests: [
      { id: '5-5', label: '5, 5', ok: true, detail: '5 − 5 = 0 and 5 − 5 = 0 (equal ✓)' },
      { id: '0-0', label: '0, 0', ok: true, detail: '0 − 0 = 0 and 0 − 0 = 0 (equal ✓)' },
      { id: '7-3', label: '7, 3', ok: false, detail: '7 − 3 = 4, but 3 − 7 is NOT a whole number (✗)' },
      { id: '10-4', label: '10, 4', ok: false, detail: '10 − 4 = 6, but 4 − 10 is NOT a whole number (✗)' },
    ],
    explanation: 'It is TRUE when a = b (like 5 − 5 = 5 − 5), and FALSE whenever a ≠ b!',
  },
  {
    id: 's3',
    text: 'Doubling one factor & halving the other keeps the product the same (when the halved factor is even).',
    verdict: 'always',
    tests: [
      { id: '5-8', label: '5 × 8', ok: true, detail: '5 × 8 = 40 and 10 × 4 = 40 ✓' },
      { id: '3-12', label: '3 × 12', ok: true, detail: '3 × 12 = 36 and 6 × 6 = 36 ✓' },
      { id: '7-4', label: '7 × 4', ok: true, detail: '7 × 4 = 28 and 14 × 2 = 28 ✓' },
      { id: '15-0', label: '15 × 0', ok: true, detail: '15 × 0 = 0 and 30 × 0 = 0 ✓' },
    ],
    explanation: 'Because 2 × ½ = 1, (2a) × (b ÷ 2) ALWAYS equals a × b whenever b is an even whole number!',
  },
  {
    id: 's4',
    text: 'Multiplying a whole number by an odd number gives an even number.',
    verdict: 'sometimes',
    tests: [
      { id: '4-3', label: '4 × 3', ok: true, detail: '4 × 3 = 12 (even ✓)' },
      { id: '0-5', label: '0 × 5', ok: true, detail: '0 × 5 = 0 (even ✓)' },
      { id: '3-5', label: '3 × 5', ok: false, detail: '3 × 5 = 15 (odd ✗)' },
      { id: '7-3', label: '7 × 3', ok: false, detail: '7 × 3 = 21 (odd ✗)' },
    ],
    explanation: 'Even × odd = even, but odd × odd = odd (like 3 × 5 = 15). Both happen!',
  },
  {
    id: 's5',
    text: 'Multiplying a whole number by 5 ends in 0.',
    verdict: 'sometimes',
    tests: [
      { id: '0', label: '0 × 5', ok: true, detail: '0 × 5 = 0 (ends in 0 ✓)' },
      { id: '4', label: '4 × 5', ok: true, detail: '4 × 5 = 20 (ends in 0 ✓)' },
      { id: '3', label: '3 × 5', ok: false, detail: '3 × 5 = 15 (ends in 5 ✗)' },
      { id: '7', label: '7 × 5', ok: false, detail: '7 × 5 = 35 (ends in 5 ✗)' },
    ],
    explanation: 'Even × 5 ends in 0, while odd × 5 ends in 5!',
  },
];

// --- Tilting See-Saw SVG ---

function SeeSawGraphic({ leftText, leftSub, rightText, rightSub, leftVal, rightVal, revealed }) {
  const isUnknown = !revealed || leftVal === null || rightVal === null;
  const balanced = !isUnknown && leftVal === rightVal;
  // Positive SVG rotation is clockwise: right side goes down.
  const angle = isUnknown || balanced ? 0 : rightVal > leftVal ? 10 : -10;
  const symbol = isUnknown ? '?' : balanced ? '=' : leftVal > rightVal ? '>' : '<';
  const stroke = isUnknown ? '#94a3b8' : balanced ? '#0d9488' : '#d97706';
  const badgeBg = isUnknown ? '#e2e8f0' : balanced ? '#0d9488' : '#f59e0b';
  const badgeFg = isUnknown ? '#334155' : '#ffffff';

  return (
    <svg
      viewBox="0 0 640 205"
      className="mx-auto h-auto w-full max-w-[640px]"
      role="img"
      aria-label={`Balance see-saw comparing ${leftText} and ${rightText}`}
    >
      {/* Ground line */}
      <line x1="90" y1="184" x2="550" y2="184" stroke="#cbd5e1" strokeWidth="4" strokeLinecap="round" />

      {/* Fulcrum triangle */}
      <polygon points="320,126 286,184 354,184" fill="#0f172a" />
      <circle cx="320" cy="126" r="19" fill={badgeBg} stroke="#ffffff" strokeWidth="3" />
      <text x="320" y="133" textAnchor="middle" fontSize="20" fontWeight="800" fill={badgeFg}>
        {symbol}
      </text>

      {/* Rotating beam */}
      <g
        style={{
          transformOrigin: '320px 126px',
          transform: `rotate(${angle}deg)`,
          transition: 'transform 450ms cubic-bezier(0.22, 1, 0.36, 1)',
        }}
      >
        <rect x="92" y="119" width="456" height="14" rx="7" fill={stroke} />

        {/* Left pan box */}
        <g
          style={{
            transformOrigin: '148px 119px',
            transform: `rotate(${-angle}deg)`,
            transition: 'transform 450ms cubic-bezier(0.22, 1, 0.36, 1)',
          }}
        >
          <rect
            x="64"
            y="42"
            width="168"
            height="72"
            rx="14"
            fill={balanced ? '#ecfdf5' : '#f8fafc'}
            stroke={stroke}
            strokeWidth="2.5"
          />
          <text x="148" y="72" textAnchor="middle" fontSize="18" fontWeight="800" fill="#0f172a">
            {leftText}
          </text>
          <text x="148" y="99" textAnchor="middle" fontSize="15" fontWeight="800" fill={isUnknown ? '#64748b' : balanced ? '#047857' : '#b45309'}>
            {isUnknown ? '= ?' : `= ${leftSub}`}
          </text>
        </g>

        {/* Right pan box */}
        <g
          style={{
            transformOrigin: '492px 119px',
            transform: `rotate(${-angle}deg)`,
            transition: 'transform 450ms cubic-bezier(0.22, 1, 0.36, 1)',
          }}
        >
          <rect
            x="408"
            y="42"
            width="168"
            height="72"
            rx="14"
            fill={balanced ? '#ecfdf5' : '#f8fafc'}
            stroke={stroke}
            strokeWidth="2.5"
          />
          <text x="492" y="72" textAnchor="middle" fontSize="18" fontWeight="800" fill="#0f172a">
            {rightText}
          </text>
          <text x="492" y="99" textAnchor="middle" fontSize="15" fontWeight="800" fill={isUnknown ? '#64748b' : balanced ? '#047857' : '#b45309'}>
            {isUnknown ? '= ?' : `= ${rightSub}`}
          </text>
        </g>
      </g>
    </svg>
  );
}

// --- Tab 1: See-Saw (=) ---

function SeeSawTab() {
  const [mode, setMode] = useState('tf'); // 'tf' | 'blank'
  const [tfIdx, setTfIdx] = useState(0);
  const [tfGuess, setTfGuess] = useState({});
  const [bIdx, setBIdx] = useState(0);
  const [bPick, setBPick] = useState({});

  const tfItem = SEESAW_TF[tfIdx];
  const guess = tfGuess[tfItem.id] ?? null; // true | false | null
  const tfRight = guess !== null && guess === tfItem.isTrue;

  const bItem = SEESAW_BLANKS[bIdx];
  const pickedVal = bPick[bItem.id] ?? null;
  const bEval = evalBlank(bItem, pickedVal);
  const bCorrect = pickedVal === bItem.blank;
  const bTrap = pickedVal === bItem.trap;

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center justify-center gap-2">
        <Pill active={mode === 'tf'} onClick={() => setMode('tf')}>True / False (5)</Pill>
        <Pill active={mode === 'blank'} onClick={() => setMode('blank')}>Fill the Blank (4)</Pill>
      </div>

      {mode === 'tf' ? (
        <>
          <div className="flex flex-wrap items-center justify-center gap-1.5">
            {SEESAW_TF.map((item, i) => (
              <Pill key={item.id} active={tfIdx === i} onClick={() => setTfIdx(i)}>
                #{i + 1}: {item.leftText} = {item.rightText}
              </Pill>
            ))}
          </div>

          <Scene className="p-3 sm:p-4">
            <SeeSawGraphic
              leftText={tfItem.leftText}
              leftSub={String(tfItem.leftVal)}
              rightText={tfItem.rightText}
              rightSub={String(tfItem.rightVal)}
              leftVal={tfItem.leftVal}
              rightVal={tfItem.rightVal}
              revealed={guess !== null}
            />

            <div className="mt-2 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => setTfGuess((p) => ({ ...p, [tfItem.id]: true }))}
                className={`inline-flex cursor-pointer items-center gap-1.5 rounded-xl border-2 px-5 py-2 text-sm font-extrabold transition-all ${
                  guess === true
                    ? 'border-emerald-600 bg-emerald-100 text-emerald-950'
                    : 'border-emerald-300 bg-emerald-50 text-emerald-900 hover:bg-emerald-100'
                }`}
              >
                <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                True (=)
              </button>
              <button
                type="button"
                onClick={() => setTfGuess((p) => ({ ...p, [tfItem.id]: false }))}
                className={`inline-flex cursor-pointer items-center gap-1.5 rounded-xl border-2 px-5 py-2 text-sm font-extrabold transition-all ${
                  guess === false
                    ? 'border-amber-600 bg-amber-100 text-amber-950'
                    : 'border-amber-300 bg-amber-50 text-amber-900 hover:bg-amber-100'
                }`}
              >
                <XCircle className="h-4 w-4" aria-hidden="true" />
                False (≠)
              </button>
            </div>
          </Scene>

          {guess !== null && (
            <CoachTip tone={tfRight ? 'aha' : 'oops'} title={tfRight ? 'Right' : 'Tilt'}>
              {tfItem.leftVal} {tfItem.isTrue ? '=' : '≠'} {tfItem.rightVal} ({tfItem.isTrue ? 'True' : 'False'}).
            </CoachTip>
          )}
        </>
      ) : (
        <>
          <div className="flex flex-wrap items-center justify-center gap-1.5">
            {SEESAW_BLANKS.map((item, i) => (
              <Pill key={item.id} active={bIdx === i} onClick={() => setBIdx(i)}>
                #{i + 1}: {item.template}
              </Pill>
            ))}
          </div>

          <Scene className="p-3 sm:p-4">
            <SeeSawGraphic
              leftText={pickedVal === null ? bItem.template.split(' = ')[0] : bEval.leftText}
              leftSub={bEval.leftSub}
              rightText={pickedVal === null ? bItem.template.split(' = ')[1] : bEval.rightText}
              rightSub={bEval.rightSub}
              leftVal={bEval.leftVal}
              rightVal={bEval.rightVal}
              revealed={pickedVal !== null}
            />

            <div className="mt-2 flex flex-wrap items-center justify-center gap-2">
              <span className="text-xs font-bold text-slate-500">Pick a number for __ :</span>
              {BLANK_OPTIONS[bItem.id].map((val) => {
                const active = pickedVal === val;
                return (
                  <button
                    key={val}
                    type="button"
                    onClick={() => setBPick((p) => ({ ...p, [bItem.id]: val }))}
                    className={`cursor-pointer rounded-xl border-2 px-4 py-1.5 font-mono text-sm font-extrabold tabular-nums transition-all ${
                      active && val === bItem.blank
                        ? 'border-emerald-600 bg-emerald-600 text-white'
                        : active
                        ? 'border-amber-500 bg-amber-100 text-amber-950'
                        : 'border-slate-200 bg-white text-slate-800 hover:border-teal-400 hover:bg-teal-50'
                    }`}
                  >
                    {val}
                  </button>
                );
              })}
            </div>
          </Scene>

          {pickedVal === null ? null : bCorrect ? (
            <CoachTip tone="aha" title="Balanced">
              Both sides = <strong>{bItem.target}</strong>.
            </CoachTip>
          ) : bTrap ? (
            <CoachTip tone="oops" title="Trap">
              {bItem.trapNote}
            </CoachTip>
          ) : (
            <CoachTip tone="oops" title="Unbalanced">
              Target is <strong>{bItem.target}</strong>.
            </CoachTip>
          )}
        </>
      )}
    </div>
  );
}

// --- Tab 2: Odd / Even Buddies ---

function OddEvenBuddiesTab() {
  const [test, setTest] = useState('odd-odd'); // 'odd-odd' | 'double' | 'halve'
  const [oddA, setOddA] = useState(5);
  const [oddB, setOddB] = useState(3);
  const [joined, setJoined] = useState(true);
  const [dblN, setDblN] = useState(4);
  const [halfN, setHalfN] = useState(6);

  const oddPairsA = Math.floor(oddA / 2);
  const oddPairsB = Math.floor(oddB / 2);
  const lonelyAx = 58 + oddPairsA * 38;
  const lonelyBx = 348 + oddPairsB * 38;

  const halved = halfN / 2;
  const halvedIsEven = halved % 2 === 0;

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center justify-center gap-2">
        <Pill active={test === 'odd-odd'} onClick={() => setTest('odd-odd')}>Odd + Odd</Pill>
        <Pill active={test === 'double'} onClick={() => setTest('double')}>Double (×2)</Pill>
        <Pill active={test === 'halve'} onClick={() => setTest('halve')}>Halve Even (÷2)</Pill>
      </div>

      {test === 'odd-odd' && (
        <>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <div className="flex items-center gap-1.5">
              <span className="text-xs font-bold text-teal-800">A:</span>
              {[3, 5, 7, 9].map((v) => (
                <Pill key={v} active={oddA === v} onClick={() => setOddA(v)}>{v}</Pill>
              ))}
            </div>
            <div className="flex items-center gap-1.5">
              <span className="text-xs font-bold text-amber-800">B:</span>
              {[3, 5, 7, 9].map((v) => (
                <Pill key={v} active={oddB === v} onClick={() => setOddB(v)}>{v}</Pill>
              ))}
            </div>
            <Pill active={joined} onClick={() => setJoined((j) => !j)}>
              {joined ? 'Lonely Dots Paired ✓' : 'Pair Lonely Dots!'}
            </Pill>
          </div>

          <Scene className="p-3 sm:p-4">
            <svg viewBox="0 0 640 160" className="mx-auto h-auto w-full max-w-[640px]" role="img" aria-label={`Pairing ${oddA} dots and ${oddB} dots gives ${oddA + oddB} which is always even`}>
              <text x="150" y="24" textAnchor="middle" fontSize="13" fontWeight="800" fill="#0f766e">
                Odd A = {oddA}
              </text>
              <text x="455" y="24" textAnchor="middle" fontSize="13" fontWeight="800" fill="#92400e">
                Odd B = {oddB}
              </text>

              {/* Group A pairs */}
              {Array.from({ length: oddPairsA }).map((_, i) => (
                <g key={`a-${i}`}>
                  <rect x={44 + i * 38} y="38" width="28" height="62" rx="14" fill="#ccfbf1" stroke="#0d9488" strokeWidth="1.5" />
                  <circle cx={58 + i * 38} cy="54" r="9" fill="#0d9488" />
                  <circle cx={58 + i * 38} cy="84" r="9" fill="#0d9488" />
                </g>
              ))}
              {/* Lonely A dot */}
              <circle cx={lonelyAx} cy="69" r="10" fill="#0d9488" stroke={joined ? '#10b981' : '#e11d48'} strokeWidth="3" />

              {/* Group B pairs */}
              {Array.from({ length: oddPairsB }).map((_, i) => (
                <g key={`b-${i}`}>
                  <rect x={334 + i * 38} y="38" width="28" height="62" rx="14" fill="#fef3c7" stroke="#d97706" strokeWidth="1.5" />
                  <circle cx={348 + i * 38} cy="54" r="9" fill="#f59e0b" />
                  <circle cx={348 + i * 38} cy="84" r="9" fill="#f59e0b" />
                </g>
              ))}
              {/* Lonely B dot */}
              <circle cx={lonelyBx} cy="69" r="10" fill="#f59e0b" stroke={joined ? '#10b981' : '#e11d48'} strokeWidth="3" />

              {/* Bridge connecting the two lonely dots */}
              {joined && (
                <path
                  d={`M ${lonelyAx} 79 Q ${(lonelyAx + lonelyBx) / 2} 126 ${lonelyBx} 79`}
                  fill="none"
                  stroke="#10b981"
                  strokeWidth="3.5"
                  strokeDasharray="6 4"
                />
              )}

              <text x="320" y="144" textAnchor="middle" fontSize="14" fontWeight="800" fill="#065f46">
                {oddA} + {oddB} = {oddA + oddB}  →  {(oddA + oddB) / 2} complete pairs, 0 lonely dots!  (Always EVEN)
              </text>
            </svg>
          </Scene>

          <CoachTip tone="aha">
            2 lonely dots pair up → <strong>always even</strong>.
          </CoachTip>
        </>
      )}

      {test === 'double' && (
        <>
          <div className="flex flex-wrap items-center justify-center gap-1.5">
            <span className="text-xs font-bold text-slate-600">Pick whole number n:</span>
            {[0, 1, 2, 3, 4, 5, 6, 7].map((v) => (
              <Pill key={v} active={dblN === v} onClick={() => setDblN(v)}>{v}</Pill>
            ))}
          </div>

          <Scene className="p-3 sm:p-4">
            <svg viewBox="0 0 640 150" className="mx-auto h-auto w-full max-w-[640px]" role="img" aria-label={`Doubling ${dblN} gives ${dblN * 2} which is never odd`}>
              {dblN === 0 ? (
                <text x="320" y="75" textAnchor="middle" fontSize="15" fontWeight="700" fill="#64748b">
                  0 dots doubled = 0 dots (0 is even — 0 lonely dots!)
                </text>
              ) : (
                Array.from({ length: dblN }).map((_, i) => {
                  const startX = 320 - ((dblN - 1) * 58) / 2;
                  const cx = startX + i * 58;
                  return (
                    <g key={i}>
                      <rect x={cx - 18} y="22" width="36" height="74" rx="18" fill="#e0f2fe" stroke="#0284c7" strokeWidth="1.6" />
                      <circle cx={cx} cy="42" r="10" fill="#0284c7" />
                      <circle cx={cx} cy="76" r="10" fill="#0d9488" />
                    </g>
                  );
                })
              )}
              <text x="320" y="130" textAnchor="middle" fontSize="14" fontWeight="800" fill="#0f766e">
                {dblN} × 2 = {dblN * 2}  →  {dblN} twin pairs, 0 lonely dots!  (NEVER odd)
              </text>
            </svg>
          </Scene>

          <CoachTip tone="aha">
            2 × n makes pairs → <strong>never odd</strong>.
          </CoachTip>
        </>
      )}

      {test === 'halve' && (
        <>
          <div className="flex flex-wrap items-center justify-center gap-1.5">
            <span className="text-xs font-bold text-slate-600">Pick even number:</span>
            {[0, 2, 4, 6, 8, 10, 12].map((v) => (
              <Pill key={v} active={halfN === v} onClick={() => setHalfN(v)}>{v}</Pill>
            ))}
          </div>

          <Scene className="p-3 sm:p-4">
            <svg viewBox="0 0 640 155" className="mx-auto h-auto w-full max-w-[640px]" role="img" aria-label={`Halving ${halfN} gives ${halved} which is ${halvedIsEven ? 'even' : 'odd'}`}>
              {/* Left half box (check pairing inside this half!) */}
              <rect x="40" y="20" width="260" height="90" rx="14" fill={halvedIsEven ? '#ecfdf5' : '#fffbeb'} stroke={halvedIsEven ? '#10b981' : '#f59e0b'} strokeWidth="2" />
              <text x="170" y="42" textAnchor="middle" fontSize="12.5" fontWeight="800" fill={halvedIsEven ? '#065f46' : '#92400e'}>
                Half 1: {halved} dots ({halvedIsEven ? 'EVEN ✓' : 'ODD — 1 lonely!'})
              </text>
              {halved > 0 &&
                Array.from({ length: Math.floor(halved / 2) }).map((_, i) => (
                  <g key={`h1-${i}`}>
                    <rect x={85 + i * 50} y="54" width="38" height="36" rx="18" fill="#ccfbf1" stroke="#0d9488" strokeWidth="1.4" />
                    <circle cx={96 + i * 50} cy="72" r="7" fill="#0d9488" />
                    <circle cx={112 + i * 50} cy="72" r="7" fill="#0d9488" />
                  </g>
                ))}
              {!halvedIsEven && (
                <circle
                  cx={85 + Math.floor(halved / 2) * 50 + 18}
                  cy="72"
                  r="9"
                  fill="#f59e0b"
                  stroke="#e11d48"
                  strokeWidth="2.5"
                />
              )}

              {/* Right half box */}
              <rect x="340" y="20" width="260" height="90" rx="14" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="2" />
              <text x="470" y="42" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="#475569">
                Half 2: {halved} dots
              </text>
              {Array.from({ length: halved }).map((_, i) => (
                <circle key={`h2-${i}`} cx={380 + i * 32} cy="72" r="7.5" fill="#94a3b8" />
              ))}

              <text x="320" y="138" textAnchor="middle" fontSize="14" fontWeight="800" fill={halvedIsEven ? '#065f46' : '#92400e'}>
                {halfN} ÷ 2 = {halved}  →  {halvedIsEven ? 'EVEN!' : 'ODD!'}  (So halving an even number is SOMETIMES even!)
              </text>
            </svg>
          </Scene>

          <CoachTip tone={halvedIsEven ? 'info' : 'aha'}>
            8÷2 = 4 (even), 6÷2 = 3 (odd) → <strong>sometimes even</strong>.
          </CoachTip>
        </>
      )}
    </div>
  );
}

// --- Tab 3: Always / Sometimes / Never ---

function AlwaysSometimesNeverTab() {
  const [stmtIdx, setStmtIdx] = useState(0);
  const [tested, setTested] = useState({});
  const [verdictPick, setVerdictPick] = useState({});

  const stmt = ASN_STATEMENTS[stmtIdx];
  const firedIds = tested[stmt.id] || [];
  const firedResults = stmt.tests.filter((t) => firedIds.includes(t.id));
  const hasOk = firedResults.some((t) => t.ok);
  const hasFail = firedResults.some((t) => !t.ok);
  const picked = verdictPick[stmt.id] ?? null;
  const isRight = picked === stmt.verdict;

  function fireTest(tid) {
    setTested((prev) => {
      const cur = prev[stmt.id] || [];
      if (cur.includes(tid)) return prev;
      return { ...prev, [stmt.id]: [...cur, tid] };
    });
  }

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center justify-center gap-1.5">
        {ASN_STATEMENTS.map((s, idx) => (
          <Pill key={s.id} active={stmtIdx === idx} onClick={() => setStmtIdx(idx)}>
            Statement {idx + 1}
          </Pill>
        ))}
      </div>

      <Scene className="p-3 sm:p-4">
        <div className="mb-2 flex justify-center">
          <span className="rounded-full border border-sky-200 bg-sky-50 px-3 py-0.5 text-[11px] font-bold text-sky-900">
            Whole numbers (0, 1, 2…) · 1 counterexample breaks Always/Never
          </span>
        </div>

        <p className="mb-3 text-center text-sm font-extrabold text-slate-900 sm:text-base">
          “{stmt.text}”
        </p>

        {/* Counterexample Launcher */}
        <div className="mb-3 flex flex-wrap items-center justify-center gap-2">
          <span className="text-xs font-bold text-slate-500">Test value:</span>
          {stmt.tests.map((t) => {
            const done = firedIds.includes(t.id);
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => fireTest(t.id)}
                className={`cursor-pointer rounded-full border-2 px-3 py-1 font-mono text-xs font-bold transition-all ${
                  done && t.ok
                    ? 'border-emerald-500 bg-emerald-50 text-emerald-900'
                    : done && !t.ok
                    ? 'border-rose-500 bg-rose-50 text-rose-900'
                    : 'border-slate-200 bg-white text-slate-700 hover:border-teal-400 hover:bg-teal-50'
                }`}
              >
                {t.label} {done ? (t.ok ? '✓' : '✗') : '→'}
              </button>
            );
          })}
        </div>

        {/* Fired evidence tray */}
        {firedResults.length > 0 && (
          <div className="mb-3 grid gap-1.5 sm:grid-cols-2">
            {firedResults.map((t) => (
              <div
                key={t.id}
                className={`flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-semibold ${
                  t.ok
                    ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                    : 'border-rose-200 bg-rose-50 text-rose-900'
                }`}
              >
                {t.ok ? (
                  <CheckCircle2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                ) : (
                  <XCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                )}
                <span>{t.detail}</span>
              </div>
            ))}
          </div>
        )}

        {/* Verdict buttons */}
        <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
          {['always', 'sometimes', 'never'].map((v) => (
            <button
              key={v}
              type="button"
              onClick={() => setVerdictPick((p) => ({ ...p, [stmt.id]: v }))}
              className={`cursor-pointer rounded-xl border-2 px-4 py-1.5 text-xs font-extrabold capitalize transition-all sm:text-sm ${
                picked === v && v === stmt.verdict
                  ? 'border-emerald-600 bg-emerald-600 text-white'
                  : picked === v
                  ? 'border-amber-500 bg-amber-100 text-amber-950'
                  : 'border-slate-200 bg-white text-slate-800 hover:border-teal-400'
              }`}
            >
              {v}
            </button>
          ))}
        </div>
      </Scene>

      {picked ? (
        <CoachTip tone={isRight ? 'aha' : 'oops'} title={isRight ? stmt.verdict.toUpperCase() : 'Check'}>
          {stmt.explanation}
        </CoachTip>
      ) : hasOk && hasFail ? (
        <CoachTip tone="aha" title="Both ✓ and ✗">
          <Sparkles className="mr-1 inline h-3.5 w-3.5" aria-hidden="true" />
          Counterexample found → <strong>Sometimes</strong>.
        </CoachTip>
      ) : null}
    </div>
  );
}

// --- Main Component ---

export default function S06SeeSawStatementsSim() {
  const [tab, setTab] = useState('seesaw');

  return (
    <LabShell>
      <div className="flex flex-wrap items-center justify-center gap-2">
        {TABS.map((t) => (
          <Pill key={t.id} active={tab === t.id} onClick={() => setTab(t.id)}>
            {t.label}
          </Pill>
        ))}
      </div>

      {tab === 'seesaw' && <SeeSawTab />}
      {tab === 'parity' && <OddEvenBuddiesTab />}
      {tab === 'asn' && <AlwaysSometimesNeverTab />}
    </LabShell>
  );
}
