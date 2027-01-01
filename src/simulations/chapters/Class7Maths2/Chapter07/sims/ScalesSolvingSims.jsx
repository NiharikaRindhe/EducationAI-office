// Class 7 Maths Part 2 Chapter 7 — Balance Scales, Matchsticks & Systematic Solving (S01–S10)
import { LabCanvas, AlgBackdrop, StatusPill, NoteFooter, ScaleBeam } from './AlgPrimitives';

/* S01 — Simple Balance Scale Puzzles (Figs. 7.1–7.8) */
export function Sim01SimpleScales({ preset = 'f76' }) {
  const cfg = {
    f76: { l: '3 breads (2 ea) = 6', r: '2 eggs = 2e', ans: 'egg = 6 ÷ 2 = 3!', note: 'Fig. 7.6: Removing/grouping evenly yields 1 egg = 3 units.' },
    f74: { l: 'cloud + sun(5) = 9', r: '3 bolts = 9', ans: 'cloud = 4, bolt = 3!', note: 'Fig. 7.4: Total 18 splits 9 | 9 across the two hanging sides.' },
    f75: { l: 'crown + 4 oct = 20', r: '4 crowns = 20', ans: 'crown = 5, oct = 3.75!', note: 'Fig. 7.5: Total 40 splits 20 | 20 across the two hanging sides.' },
  }[preset] || {};
  return (
    <LabCanvas showBench={false}>
      <AlgBackdrop />
      <ScaleBeam leftLabel={cfg.l} rightLabel={cfg.r} tilt={0} />
      <StatusPill x={320} y={42} text={`Balanced! → ${cfg.ans}`} tone="emerald" width={344} />
      <NoteFooter text={cfg.note} y={346} />
    </LabCanvas>
  );
}

/* S02 — Sack Removal Balance Scale (Figs. 7.9–7.12) */
export function Sim02SackScales({ preset = 'f79' }) {
  const is79 = preset === 'f79';
  return (
    <LabCanvas showBench={false}>
      <AlgBackdrop />
      <ScaleBeam leftLabel={is79 ? '1 sack + 2 kg' : '2 sacks'} rightLabel={is79 ? '10 kg + 2 kg' : '1 sack + 10 + 4 kg'} tilt={0} />
      <text x="320" y="302" textAnchor="middle" fill="#0f766e" fontSize="14.5" fontWeight="900">
        {is79 ? 'Remove 2 kg from both sides → 1 sack = 10 kg!' : 'Remove 1 sack from both sides → 1 sack = 14 kg!'}
      </text>
      <StatusPill x={320} y={42} text={is79 ? 'Fig. 7.9: Subtract Known Weight Equally' : 'Fig. 7.10: Remove Matching Unknown Sack!'} tone="teal" width={348} />
      <NoteFooter text="Removing matching sacks works identically to subtracting x from both sides." y={346} />
    </LabCanvas>
  );
}

/* S03 — Matchstick Sequence (2n + 1 = 99) */
export function Sim03Matchsticks({ preset = 'n5', values = {} }) {
  const n = preset === 'n49' ? 49 : values.n ?? 5;
  const sticks = 2 * n + 1;
  const shown = Math.min(n, 10);
  return (
    <LabCanvas showBench={false}>
      <AlgBackdrop />
      <g transform={`translate(${320 - shown * 22}, 136)`}>
        {Array.from({ length: shown }, (_, i) => (
          <g key={i} transform={`translate(${i * 44}, 0)`}>
            <line x1="0" y1="0" x2="40" y2="0" stroke="#b45309" strokeWidth="5" strokeLinecap="round" />
            <line x1="0" y1="40" x2="40" y2="40" stroke="#b45309" strokeWidth="5" strokeLinecap="round" />
            <line x1="0" y1="0" x2="0" y2="40" stroke="#dc2626" strokeWidth="5" strokeLinecap="round" />
          </g>
        ))}
        <line x1={shown * 44} y1="0" x2={shown * 44} y2="40" stroke="#0f766e" strokeWidth="5" strokeLinecap="round" />
      </g>
      <text x="320" y="240" textAnchor="middle" fill="#0f172a" fontSize="22" fontWeight="900">
        2({n}) + 1 = {sticks} sticks
      </text>
      <text x="320" y="276" textAnchor="middle" fill={sticks === 99 ? '#059669' : '#be123c'} fontSize="14.5" fontWeight="900">
        {preset === 't200' ? 'Target 200 is EVEN — 2n + 1 is ALWAYS odd (NO whole step n!)' : sticks === 99 ? '✓ EXACT MATCH: Step n = 49 hits 99 sticks!' : `Gap to 99: ${99 - sticks} sticks`}
      </text>
      <StatusPill x={320} y={42} text="pp. 166–167 — Matchstick Sequence 2n + 1" tone="amber" width={332} />
      <NoteFooter text="Every new step adds 2 sticks; starting with 1 extra closing stick yields 2n + 1." y={346} />
    </LabCanvas>
  );
}

/* S04 — Scale-to-Equation Symbol Translator */
export function Sim04ScaleTranslator({ preset = 'e' }) {
  const map = {
    e: { scale: 'e + e  =  2 + 2 + 2', eq: '2e = 6', sol: 'e = 3' },
    s1: { scale: 's + 2  =  10 + 2', eq: 's + 2 = 12', sol: 's = 10' },
    s2: { scale: 's + s  =  s + 10 + 4', eq: '2s = s + 14', sol: 's = 14' },
  };
  const c = map[preset] || map.e;
  return (
    <LabCanvas showBench={false}>
      <AlgBackdrop />
      <rect x="76" y="102" width="488" height="172" rx="16" fill="#ffffff" stroke="#0f766e" strokeWidth="2.4" />
      <text x="320" y="144" textAnchor="middle" fill="#64748b" fontSize="14" fontWeight="800">Pan Objects: {c.scale}</text>
      <text x="320" y="192" textAnchor="middle" fill="#0f766e" fontSize="28" fontWeight="900" fontFamily="ui-monospace, monospace">{c.eq}</text>
      <text x="320" y="238" textAnchor="middle" fill="#059669" fontSize="22" fontWeight="900">Solution → {c.sol}</text>
      <StatusPill x={320} y={42} text="p. 168 — Translating Physical Pans to Symbolic Equations" tone="teal" width={368} />
      <NoteFooter text="Repeated identical unknowns become compact algebraic coefficients (e + e = 2e)." y={346} />
    </LabCanvas>
  );
}

/* S05 — Trial-and-Error vs Exact Solution */
export function Sim05TrialSlider({ preset = 'hit', values = {} }) {
  const x = preset === 'hit' ? 2.2 : preset === 'over' ? 3 : values.x ?? 2;
  const lhs = 5 * x - 4;
  const diff = lhs - 7;
  const tilt = Math.max(-14, Math.min(14, diff * 2.2));
  return (
    <LabCanvas showBench={false}>
      <AlgBackdrop />
      <ScaleBeam leftLabel={`5(${x.toFixed(1)}) − 4 = ${lhs.toFixed(1)}`} rightLabel="Target RHS = 7" tilt={tilt} />
      <StatusPill x={320} y={42} text={Math.abs(diff) < 1e-6 ? 'EXACT! x = 2.2 (11/5) Balances 5x − 4 = 7!' : `Off by ${diff > 0 ? '+' : ''}${diff.toFixed(1)} — Integer Guessing Skips 11/5!`} tone={Math.abs(diff) < 1e-6 ? 'emerald' : 'amber'} width={376} />
      <NoteFooter text="x = 2 gives 6, x = 3 gives 11 — systematic algebra finds x = 11/5 directly!" y={346} />
    </LabCanvas>
  );
}

/* S06 — Inverse-Operation Expression Strip (Ex 1–4) */
export function Sim06InverseStrip({ preset = 'ex1' }) {
  const map = {
    ex1: { eq: '(… ) + 88 = 100', inv: 'Subtract 88 from both sides', ans: '(… ) = 12' },
    ex2: { eq: '(… ) × 7 = 84', inv: 'Divide both sides by 7', ans: '(… ) = 12' },
    ex3: { eq: '7091 − (−67) = …', inv: 'Note p. 170 prints 135→132 typo!', ans: 'Consistent value: 7091 − 67 = 7024' },
    ex4: { eq: '(… ) × (8/9) = 10453.3…', inv: 'Multiply by reciprocal (9/8)', ans: 'Exact fraction: 11760 / 113' },
  };
  const c = map[preset] || map.ex1;
  return (
    <LabCanvas showBench={false}>
      <AlgBackdrop />
      <rect x="76" y="102" width="488" height="172" rx="16" fill="#f0fdfa" stroke="#0f766e" strokeWidth="2.4" />
      <text x="320" y="148" textAnchor="middle" fill="#0f172a" fontSize="20" fontWeight="900">{c.eq}</text>
      <text x="320" y="192" textAnchor="middle" fill="#0284c7" fontSize="15" fontWeight="800">Inverse Operation: {c.inv}</text>
      <text x="320" y="236" textAnchor="middle" fill="#059669" fontSize="18" fontWeight="900">{c.ans}</text>
      <StatusPill x={320} y={42} text="pp. 169–170 — Peel Off Trailing Operations With Inverses" tone="teal" width={368} />
      <NoteFooter text="Discloses NCERT p. 170 Ex 3 printed shift (135→132) transparently." y={346} />
    </LabCanvas>
  );
}

/* S07 — Dual-Pan Same-Operation Solver */
export function Sim07DualSolver({ preset = 'p1' }) {
  const steps = {
    p1: ['5x − 4 = 7', '5x = 11  (+4 both sides)', 'x = 11/5 = 2.2  (÷5 both sides)', 'Check: 5(11/5) − 4 = 7 ✓'],
    p2: ['11y − 5 = 61', '11y = 66  (+5 both sides)', 'y = 6  (÷11 both sides)', 'Check: 11(6) − 5 = 61 ✓'],
    p3: ['6y + 7 = 4y + 21', '2y + 7 = 21  (−4y both sides)', '2y = 14  (−7 both sides)', 'y = 7 ✓'],
  }[preset] || [];
  return (
    <LabCanvas showBench={false}>
      <AlgBackdrop />
      <g transform="translate(86, 92)">
        {steps.map((line, i) => (
          <g key={i} transform={`translate(0, ${i * 54})`}>
            <rect x="0" y="0" width="468" height="42" rx="10" fill={i === 3 ? '#ecfdf5' : '#ffffff'} stroke={i === 3 ? '#10b981' : '#cbd5e1'} strokeWidth="2" />
            <text x="234" y="26" textAnchor="middle" fill={i === 3 ? '#065f46' : '#0f172a'} fontSize="14.5" fontWeight="900">{line}</text>
          </g>
        ))}
      </g>
      <StatusPill x={320} y={42} text="pp. 170–172 — Same Invertible Operation on Both Sides" tone="emerald" width={360} />
      <NoteFooter text="Never multiply or divide both sides by 0 — substitute back to verify every root!" y={346} />
    </LabCanvas>
  );
}

/* S08 — No-Solution & Identity Lab */
export function Sim08Degenerate({ preset = 'none' }) {
  const cfg = {
    unique: { eq: '5s = 3s', after: '2s = 0  ⇒  s = 0', verdict: '1 UNIQUE SOLUTION (s = 0!)', tone: 'emerald' },
    none: { eq: 'x + 4 = x + 5', after: 'Cancel x → 4 = 5 (FALSE!)', verdict: '0 SOLUTIONS (Contradiction)', tone: 'rose' },
    inf: { eq: '2x + 4 = 2(x + 2)', after: 'Cancel 2x → 4 = 4 (ALWAYS TRUE!)', verdict: 'INFINITE SOLUTIONS (Identity)', tone: 'sky' },
  }[preset] || {};
  return (
    <LabCanvas showBench={false}>
      <AlgBackdrop />
      <rect x="86" y="102" width="468" height="172" rx="16" fill="#ffffff" stroke={cfg.tone === 'rose' ? '#e11d48' : cfg.tone === 'sky' ? '#0284c7' : '#10b981'} strokeWidth="2.5" />
      <text x="320" y="148" textAnchor="middle" fill="#0f172a" fontSize="24" fontWeight="900">{cfg.eq}</text>
      <text x="320" y="192" textAnchor="middle" fill="#475569" fontSize="16" fontWeight="800">{cfg.after}</text>
      <text x="320" y="238" textAnchor="middle" fill={cfg.tone === 'rose' ? '#be123c' : cfg.tone === 'sky' ? '#0369a1' : '#059669'} fontSize="18" fontWeight="900">{cfg.verdict}</text>
      <StatusPill x={320} y={42} text="p. 172 Q2 — Classifying 0, 1, and Infinite Solutions" tone={cfg.tone} width={344} />
      <NoteFooter text="Note 5s = 3s is NOT no-solution — s = 0 satisfies both sides cleanly!" y={346} />
    </LabCanvas>
  );
}

/* S09 — Balance Steps vs Transposition Side-by-Side */
export function Sim09Transpose({ preset = 't1' }) {
  const cfg = {
    t1: { left: ['11y − 5 = 61', '11y − 5 + 5 = 61 + 5', '11y = 66', 'y = 6'], right: ['11y − 5 = 61', '11y = 61 + 5', 'y = 66 / 11', 'y = 6'] },
    t2: { left: ['6y + 7 = 4y + 21', '6y − 4y = 21 − 7', '2y = 14', 'y = 7'], right: ['6y + 7 = 4y + 21', '2y = 21 − 7', 'y = 14 / 2', 'y = 7'] },
    t3: { left: ['u / 15 = 6', '(u / 15) × 15 = 6 × 15', 'u = 90', 'Check: 90/15 = 6 ✓'], right: ['u / 15 = 6', 'u = 6 × 15', 'u = 90', '✓'] },
  }[preset] || {};
  return (
    <LabCanvas showBench={false}>
      <AlgBackdrop />
      <rect x="64" y="88" width="244" height="206" rx="12" fill="#f0fdfa" stroke="#0f766e" strokeWidth="2" />
      <text x="186" y="114" textAnchor="middle" fill="#0f766e" fontSize="12.5" fontWeight="900">Explicit Both Sides</text>
      {cfg.left.map((l, i) => <text key={i} x="186" y={152 + i * 38} textAnchor="middle" fill="#0f172a" fontSize="13.5" fontWeight="800">{l}</text>)}

      <rect x="332" y="88" width="244" height="206" rx="12" fill="#fffbeb" stroke="#d97706" strokeWidth="2" />
      <text x="454" y="114" textAnchor="middle" fill="#b45309" fontSize="12.5" fontWeight="900">Transposition Shortcut</text>
      {cfg.right.map((r, i) => <text key={i} x="454" y={152 + i * 38} textAnchor="middle" fill="#0f172a" fontSize="13.5" fontWeight="800">{r}</text>)}

      <StatusPill x={320} y={42} text="pp. 172–173 — Transposition Is Shorthand for Balancing!" tone="teal" width={368} />
      <NoteFooter text="Moving a term across = with opposite sign hides the cancelling step on the original side." y={346} />
    </LabCanvas>
  );
}

/* S10 — Ranjana's Tile Pattern Builder (3k + 1 = 100) */
export function Sim10TilePattern({ preset = 'm1', values = {} }) {
  const k = values.k ?? 4;
  const s = 18;
  const ox = 320, oy = 216;
  return (
    <LabCanvas showBench={false}>
      <AlgBackdrop />
      {/* Center corner tile */}
      <rect x={ox - s / 2} y={oy - s / 2} width={s} height={s} fill="#e11d48" stroke="#ffffff" strokeWidth="1.5" rx="3" />
      {/* Left arm (k), right arm (k), top arm (k) */}
      {Array.from({ length: k }, (_, i) => (
        <g key={i}>
          <rect x={ox - s / 2 - (i + 1) * s} y={oy - s / 2} width={s} height={s} fill={preset === 'm1' ? '#0f766e' : '#0284c7'} stroke="#ffffff" strokeWidth="1.5" rx="3" />
          <rect x={ox - s / 2 + (i + 1) * s} y={oy - s / 2} width={s} height={s} fill={preset === 'm1' ? '#f59e0b' : '#0284c7'} stroke="#ffffff" strokeWidth="1.5" rx="3" />
          <rect x={ox - s / 2} y={oy - s / 2 - (i + 1) * s} width={s} height={s} fill="#7c3aed" stroke="#ffffff" strokeWidth="1.5" rx="3" />
        </g>
      ))}
      <text x="320" y="280" textAnchor="middle" fill="#0f172a" fontSize="15" fontWeight="900">
        {preset === 'm1' ? `${k} + ${k} + ${k} + 1` : `${k} + (2×${k} + 1)`} = {3 * k + 1} tiles
      </text>
      <text x="320" y="306" textAnchor="middle" fill="#059669" fontSize="12.5" fontWeight="900">
        Target 100 tiles: 3k + 1 = 100 → 3k = 99 → k = 33!
      </text>
      <StatusPill x={320} y={42} text={`Ex 7 — Step k = ${k} (${3 * k + 1} Tiles)`} tone="teal" width={300} />
      <NoteFooter text="Two different colourings give algebraically identical 3k + 1 formulas." y={346} />
    </LabCanvas>
  );
}
