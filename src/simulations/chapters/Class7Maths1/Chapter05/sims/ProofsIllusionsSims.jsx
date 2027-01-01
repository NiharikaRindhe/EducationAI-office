// Class 7 Maths Part 1 — Chapter 5 Sims 28–36 (Worked Examples, Review Puzzles & Illusions)
import { LabCanvas, GeomBackdrop, StatusPill, NoteFooter, AngleSector, RightAngleSquare, ParallelMark } from './GeomPrimitives';

// S28: Eight Angle Solver (Example 1, Fig. 5.26: ∠6 = 135°)
export function Sim28EightSolver({ preset }) {
  const mode = preset || 'given';
  const show135 = mode === 'f135' || mode === 'all';
  const show45 = mode === 'all';

  return (
    <LabCanvas showBench={false}>
      <GeomBackdrop fill="#f0f9ff" stroke="#bae6fd" />
      <StatusPill
        x={320}
        y={42}
        w={470}
        text={mode === 'all' ? 'Solved: ∠2,4,6,8 = 135°   &   ∠1,3,5,7 = 45°' : mode === 'f135' ? 'Equal 135° Family: ∠2 = ∠4 = ∠6 = ∠8 = 135°' : 'Given ∠6 = 135° (l ∥ m) — Find All Other 7!'}
        color="#0369a1"
      />

      <g transform="translate(115, 76)">
        {/* Two rising parallel lines l & m crossed by falling transversal t */}
        <line x1="20" y1="120" x2="290" y2="20" stroke="#0f172a" strokeWidth="3.5" />
        <line x1="90" y1="210" x2="360" y2="110" stroke="#0f172a" strokeWidth="3.5" />
        <line x1="20" y1="44" x2="360" y2="196" stroke="#7c3aed" strokeWidth="3.5" />
        <ParallelMark x="190" y="57" angleDeg={-20} color="#059669" />
        <ParallelMark x="260" y="147" angleDeg={-20} color="#059669" />

        {/* Labels around top crossing (~142, 74) and bottom crossing (~238, 155) */}
        {[
          { lbl: '1', x: 112, y: 80, val: '45°', is135: false },
          { lbl: '2', x: 146, y: 54, val: '135°', is135: true },
          { lbl: '3', x: 174, y: 74, val: '45°', is135: false },
          { lbl: '4', x: 140, y: 102, val: '135°', is135: true },
          { lbl: '5', x: 208, y: 162, val: '45°', is135: false },
          { lbl: '6', x: 242, y: 136, val: '135°', is135: true, given: true },
          { lbl: '7', x: 270, y: 156, val: '45°', is135: false },
          { lbl: '8', x: 236, y: 184, val: '135°', is135: true },
        ].map((a) => {
          const reveal = a.given || (a.is135 && show135) || (!a.is135 && show45);
          return (
            <g key={a.lbl}>
              <rect x={a.x - 22} y={a.y - 12} width="44" height="22" rx="6" fill={a.given ? '#0369a1' : reveal ? (a.is135 ? '#dbeafe' : '#fef3c7') : '#f1f5f9'} stroke={a.is135 ? '#2563eb' : '#d97706'} strokeWidth={reveal ? 1.8 : 1} />
              <text x={a.x} y={a.y + 3} textAnchor="middle" fontSize="10.5" fontWeight="900" fill={a.given ? '#ffffff' : reveal ? '#0f172a' : '#64748b'}>
                {reveal ? a.val : `∠${a.lbl}`}
              </text>
            </g>
          );
        })}
      </g>

      <NoteFooter text="Linear pair gives 180° − 135° = 45°; corresponding & opposite fill all 8 angles!" y={346} />
    </LabCanvas>
  );
}

// S29: Parallel or Not by Angles (Example 2, Fig. 5.27)
export function Sim29ParOrNot({ preset }) {
  const isPar = preset === 'par';
  const f = isPar ? 60 : 70;

  return (
    <LabCanvas showBench={false}>
      <GeomBackdrop fill={isPar ? '#ecfdf5' : '#fef2f2'} stroke={isPar ? '#6ee7b7' : '#fca5a5'} />
      <StatusPill
        x={320}
        y={42}
        w={480}
        text={isPar ? '∠b = 60° and ∠f = 60° (Equal!)  ⇒  l ∥ m' : '∠a = 120° ⇒ ∠b = 60°  vs  ∠f = 70°  ⇒  NOT Parallel!'}
        color={isPar ? '#047857' : '#be123c'}
      />

      <g transform="translate(150, 82)">
        <line x1="20" y1="62" x2="320" y2="62" stroke="#0f172a" strokeWidth="3.5" />
        <line x1="20" y1={isPar ? 168 : 158} x2="320" y2={isPar ? 168 : 178} stroke={isPar ? '#059669' : '#e11d48'} strokeWidth="3.5" />
        <line x1="220" y1="6" x2="105" y2="216" stroke="#334155" strokeWidth="3.5" />

        <text x="160" y="50" textAnchor="end" fontSize="13" fontWeight="900" fill="#0f172a">a = 120°</text>
        <rect x="195" y="34" width="66" height="24" rx="6" fill="#dbeafe" stroke="#2563eb" strokeWidth="2" />
        <text x="228" y="50" textAnchor="middle" fontSize="12" fontWeight="900" fill="#1e3a8a">b = 60°</text>

        <rect x="148" y="140" width="66" height="24" rx="6" fill={isPar ? '#d1fae5' : '#ffe4e6'} stroke={isPar ? '#059669' : '#e11d48'} strokeWidth="2" />
        <text x="181" y="156" textAnchor="middle" fontSize="12" fontWeight="900" fill={isPar ? '#065f46' : '#9f1239'}>f = {f}°</text>
      </g>

      <NoteFooter text="Always compare a true CORRESPONDING pair (here ∠b and ∠f) before deciding parallelism." y={346} />
    </LabCanvas>
  );
}

// S30: Same Side Interior Angles (Example 3, Fig. 5.28)
export function Sim30SameSideInt({ values }) {
  const a3 = values?.a3 ?? 50;
  const a6 = 180 - a3;
  const cx1 = 290;
  const cy1 = 132;
  const cx2 = 344;
  const cy2 = 248;

  return (
    <LabCanvas showBench={false}>
      <GeomBackdrop fill="#f0fdfa" stroke="#99f6e4" />
      <StatusPill x={320} y={42} w={460} text={`Same-Side Interior:  ∠3 (${a3}°) + ∠6 (${a6}°) = 180°`} color="#0f766e" />

      <AngleSector cx={cx1} cy={cy1} r={42} startDeg={0} endDeg={65} fill="#bfdbfe" stroke="#2563eb" label={`${a3}°`} textColor="#1e3a8a" />
      <AngleSector cx={cx2} cy={cy2} r={42} startDeg={245} endDeg={360} fill="#fef08a" stroke="#ca8a04" label={`${a6}°`} textColor="#854d0e" />

      <line x1="120" y1={cy1} x2="520" y2={cy1} stroke="#0f172a" strokeWidth="3.5" />
      <line x1="120" y1={cy2} x2="520" y2={cy2} stroke="#0f172a" strokeWidth="3.5" />
      <line x1={cx1 - 24} y1="76" x2={cx2 + 24} y2="304" stroke="#0f766e" strokeWidth="3.5" />
      <ParallelMark x="160" y={cy1} color="#059669" />
      <ParallelMark x="160" y={cy2} color="#059669" />

      <NoteFooter text="On parallel lines, same-side interior angles ALWAYS add up to 180° (supplementary)." y={346} />
    </LabCanvas>
  );
}

// S31: Parallel Sided Quadrilateral (Example 4, Fig. 5.29)
export function Sim31ParQuad({ preset }) {
  const mode = preset || 'cab';

  return (
    <LabCanvas showBench={false}>
      <GeomBackdrop fill="#eef2ff" stroke="#c7d2fe" />
      <StatusPill
        x={320}
        y={42}
        w={490}
        text={mode === 'cab' ? 'AB ∥ CD ⇒ ∠DAB = 120° ⇒ ∠CAB = 120° − 65° = 55°' : mode === 'bcd' ? 'AD ∥ BC ⇒ ∠BCD = 180° − 60° = 120°' : 'Solved: ∠CAB = 55°, ∠ABC = 60°, ∠BCD = 120°'}
        color="#4338ca"
      />

      {/* Parallelogram ABCD */}
      <g transform="translate(155, 102)">
        <polygon points="85,18 305,18 235,168 15,168" fill="#e0e7ff" stroke="#312e81" strokeWidth="3.5" />
        <line x1="85" y1="18" x2="235" y2="168" stroke="#e11d48" strokeWidth="2.5" strokeDasharray="6 4" />
        <ParallelMark x="195" y="18" count={1} color="#312e81" />
        <ParallelMark x="125" y="168" count={1} color="#312e81" />
        <ParallelMark x="50" y="93" angleDeg={-65} count={2} color="#0f766e" />
        <ParallelMark x="270" y="93" angleDeg={-65} count={2} color="#0f766e" />

        <text x="80" y="8" textAnchor="middle" fontSize="14" fontWeight="900" fill="#1e1b4b">A</text>
        <text x="315" y="8" textAnchor="middle" fontSize="14" fontWeight="900" fill="#1e1b4b">B</text>
        <text x="242" y="188" textAnchor="middle" fontSize="14" fontWeight="900" fill="#1e1b4b">C</text>
        <text x="8" y="188" textAnchor="middle" fontSize="14" fontWeight="900" fill="#1e1b4b">D</text>

        <text x="58" y="154" fontSize="12" fontWeight="900" fill="#0369a1">60°</text>
        <text x="82" y="54" fontSize="12" fontWeight="900" fill="#b91c1c">65°</text>
        <text x="128" y="36" fontSize="12" fontWeight="900" fill="#047857">{mode === 'cab' || mode === 'all' ? '55°' : '?'}</text>
        <text x="270" y="38" textAnchor="end" fontSize="12" fontWeight="900" fill="#047857">{mode === 'all' ? '60°' : '?'}</text>
        <text x="208" y="156" textAnchor="end" fontSize="12" fontWeight="900" fill="#047857">{mode === 'bcd' || mode === 'all' ? '120°' : '?'}</text>
      </g>

      <NoteFooter text="Use both pairs of opposite parallel sides with co-interior sums (180°)." y={346} />
    </LabCanvas>
  );
}

// S32: Missing Angle Workshop (Fig. 5.30 — all 10 verified NCERT answers)
export function Sim32Fig530({ preset }) {
  const data = {
    a: { ans: '48°', rule: 'Alternate interior angle to 48°', give: '48°' },
    b: { ans: '52°', rule: 'Alternate interior angle to 52°', give: '52°' },
    c: { ans: '81°', rule: 'Alternate interior angle to 81° (99° + 81° = 180°)', give: '81°, 99°' },
    d: { ans: '99°', rule: 'Corresponding angle to 99°', give: '81°, 99°' },
    e: { ans: '69°', rule: 'Corresponding angle to 69°', give: '69°, 83°, 97°' },
    f: { ans: '48°', rule: 'Linear pair: 180° − 132° = 48° (corresponding)', give: '132°' },
    g: { ans: '122°', rule: 'Corresponding angle to 122°', give: '58°, 122°' },
    h: { ans: '75°', rule: 'Alternate interior angle to 75°', give: '75°, 120°' },
    i: { ans: '54°', rule: 'Corresponding angle to 54° (70+54+56 = 180°)', give: '70°, 54°, 56°' },
    j: { ans: '97°', rule: 'Corresponding angle to 97°', give: '97°, 27°, 124°' },
  }[preset] || { ans: '48°', rule: 'Alternate interior angle to 48°', give: '48°' };

  return (
    <LabCanvas showBench={false}>
      <GeomBackdrop fill="#f8fafc" stroke="#cbd5e1" />
      <StatusPill x={320} y={42} w={460} text={`Fig. 5.30 — ∠${preset || 'a'} = ${data.ans}`} color="#0f766e" />

      <g transform="translate(105, 96)">
        <rect x="0" y="0" width="430" height="190" rx="16" fill="#ffffff" stroke="#0f766e" strokeWidth="2.5" />
        <text x="215" y="34" textAnchor="middle" fontSize="13" fontWeight="800" fill="#475569">Given in Textbook Diagram: {data.give}</text>
        <rect x="135" y="54" width="160" height="62" rx="14" fill="#0f766e" />
        <text x="215" y="95" textAnchor="middle" fontSize="28" fontWeight="900" fill="#ffffff">∠{preset || 'a'} = {data.ans}</text>
        <text x="215" y="152" textAnchor="middle" fontSize="13.5" fontWeight="800" fill="#0369a1">{data.rule}</text>
      </g>

      <NoteFooter text="All 10 answers match NCERT Ganita Prakash p. 123 (Fig. 5.30) verbatim." y={346} />
    </LabCanvas>
  );
}

// S33: Multi Intersection Angle Paths (Figs. 5.31–5.33)
export function Sim33MultiPaths({ preset }) {
  const items = {
    q2i: { title: 'Q2(i) — Fig. 5.31', ans: 'a = 138°', steps: ['Transversal meets parallel pair at 42°', 'Linear pair: a = 180° − 42° = 138°'] },
    q2ii: { title: 'Q2(ii) — Fig. 5.31', ans: 'a = 118°', steps: ['Co-interior angle to 62°', 'a = 180° − 62° = 118°'] },
    q2iii: { title: 'Q2(iii) — Fig. 5.31', ans: 'a = 105°', steps: ['Split middle angle: 110° − 35° = 75°', 'Same-side interior: a = 180° − 75° = 105°'] },
    q2iv: { title: 'Q2(iv) — Fig. 5.31', ans: 'a = 23°', steps: ['Right-angle corner = 90°', 'Complement: a = 90° − 67° = 23°'] },
    q3i: { title: 'Q3(i) — Fig. 5.32', ans: 'x = 25°, y = 155°', steps: ['Right angle gives x = 90° − 65° = 25°', 'Co-interior gives y = 180° − 25° = 155°'] },
    q3ii: { title: 'Q3(ii) — Fig. 5.32', ans: 'x = 25°', steps: ['Corresponding angles give 53° + x = 78°', 'x = 78° − 53° = 25°'] },
    q4: { title: 'Q4 — Fig. 5.33', ans: '45°, 57°, 78°', steps: ['∠GEH = ∠ABC = 45° (alternate) • ∠FED = ∠IKJ = 78°', 'Straight line: ∠HEF = 180° − 45° − 78° = 57°'] },
  };
  const d = items[preset] || items.q2i;

  return (
    <LabCanvas showBench={false}>
      <GeomBackdrop fill="#faf5ff" stroke="#e9d5ff" />
      <StatusPill x={320} y={42} w={460} text={`${d.title}:  ${d.ans}`} color="#6d28d9" />

      <g transform="translate(85, 96)">
        <rect x="0" y="0" width="470" height="190" rx="16" fill="#ffffff" stroke="#7c3aed" strokeWidth="2.5" />
        <rect x="105" y="22" width="260" height="48" rx="12" fill="#6d28d9" />
        <text x="235" y="53" textAnchor="middle" fontSize="22" fontWeight="900" fill="#ffffff">{d.ans}</text>
        {d.steps.map((st, i) => (
          <text key={st} x="235" y={108 + i * 36} textAnchor="middle" fontSize="14" fontWeight="800" fill="#1e293b">
            {i + 1}.  {st}
          </text>
        ))}
      </g>

      <NoteFooter text="Do not assume unmarked lines are parallel — follow only marked arrow families." y={346} />
    </LabCanvas>
  );
}

// S34: Three Parallel Lines & Right Angle (Fig. 5.34)
export function Sim34ThreePar({ preset }) {
  const step = preset === 's2' ? 2 : 1;

  return (
    <LabCanvas showBench={false}>
      <GeomBackdrop fill="#f0f9ff" stroke="#bae6fd" />
      <StatusPill x={320} y={42} w={470} text={step === 1 ? 'Step 1: CD ∥ EF ⇒ y = 180° − 55° = 125°' : 'Step 2: AB ∥ CD ⇒ x = y = 125° (Corresponding!)'} color="#0369a1" />

      <g transform="translate(175, 86)">
        {/* Horizontal top line ACE */}
        <line x1="15" y1="40" x2="275" y2="40" stroke="#0f172a" strokeWidth="3.5" />
        {/* Vertical parallel lines AB, CD, EF */}
        <line x1="45" y1="20" x2="45" y2="196" stroke="#059669" strokeWidth="3.5" />
        <line x1="145" y1="20" x2="145" y2="196" stroke="#059669" strokeWidth="3.5" />
        <line x1="245" y1="20" x2="245" y2="196" stroke="#059669" strokeWidth="3.5" />
        <RightAngleSquare x={45} y={40} size={14} dx={1} dy={1} />
        <ParallelMark x="45" y="96" angleDeg={-90} color="#047857" />
        <ParallelMark x="145" y="96" angleDeg={-90} color="#047857" />
        <ParallelMark x="245" y="96" angleDeg={-90} color="#047857" />
        {/* Slanted transversal BE */}
        <line x1="20" y1="184" x2="265" y2="26" stroke="#dc2626" strokeWidth="3.5" />

        <text x="34" y="34" textAnchor="end" fontSize="12" fontWeight="900">A</text>
        <text x="34" y="176" textAnchor="end" fontSize="12" fontWeight="900">B</text>
        <text x="134" y="34" textAnchor="end" fontSize="12" fontWeight="900">C</text>
        <text x="134" y="100" textAnchor="end" fontSize="12" fontWeight="900">D</text>
        <text x="234" y="34" textAnchor="end" fontSize="12" fontWeight="900">E</text>
        <text x="256" y="190" fontSize="12" fontWeight="900">F</text>

        <text x="220" y="72" fontSize="12" fontWeight="900" fill="#be123c">55°</text>
        <text x="155" y="128" fontSize="13" fontWeight="900" fill="#0369a1">y = 125°</text>
        <text x="55" y="182" fontSize="13" fontWeight="900" fill={step === 2 ? '#047857' : '#64748b'}>{step === 2 ? 'x = 125°' : 'x = ?'}</text>
      </g>

      <NoteFooter text="Textbook Fig. 5.34: AB ∥ CD ∥ EF with ∠BEF = 55° gives x = y = 125°." y={346} />
    </LabCanvas>
  );
}

// S35: Auxiliary Parallel Line Builder (Fig. 5.35: ∠NOP = 108°)
export function Sim35AuxParallel({ preset }) {
  const showAux = preset === 'aux' || preset === 'solve';
  const showSol = preset === 'solve';

  return (
    <LabCanvas showBench={false}>
      <GeomBackdrop fill="#fffbeb" stroke="#fde68a" />
      <StatusPill x={320} y={42} w={480} text={showSol ? '∠NOP = 56° + 52° = 108° (Solved with Auxiliary Guides!)' : showAux ? 'Auxiliary Parallels Split 96° into 40° + 56°' : 'Fig. 5.35: Given LM ∥ PQ — Find a = ∠NOP'} color="#b45309" />

      <g transform="translate(115, 86)">
        {/* LM and PQ parallel slanted lines */}
        <line x1="25" y1="20" x2="40" y2="185" stroke="#0f172a" strokeWidth="3.5" />
        <line x1="365" y1="15" x2="380" y2="180" stroke="#0f172a" strokeWidth="3.5" />
        <ParallelMark x="32" y="100" angleDeg={-95} color="#0f766e" />
        <ParallelMark x="372" y="100" angleDeg={-95} color="#0f766e" />

        {/* Zig-zag M-N-O-P */}
        <polyline points="40,185 118,62 246,144 365,15" fill="none" stroke="#1d4ed8" strokeWidth="3.5" />

        {showAux && (
          <>
            <line x1="110" y1="12" x2="128" y2="195" stroke="#e11d48" strokeWidth="2.5" strokeDasharray="6 4" />
            <line x1="236" y1="12" x2="256" y2="195" stroke="#e11d48" strokeWidth="2.5" strokeDasharray="6 4" />
          </>
        )}

        <text x="16" y="24" fontSize="13" fontWeight="900">L</text>
        <text x="32" y="204" fontSize="13" fontWeight="900">M</text>
        <text x="120" y="52" textAnchor="middle" fontSize="13" fontWeight="900">N</text>
        <text x="248" y="168" textAnchor="middle" fontSize="13" fontWeight="900">O</text>
        <text x="374" y="14" fontSize="13" fontWeight="900">P</text>
        <text x="388" y="182" fontSize="13" fontWeight="900">Q</text>

        <text x="58" y="152" fontSize="12" fontWeight="900" fill="#0369a1">40°</text>
        <text x="118" y="96" textAnchor="middle" fontSize="12" fontWeight="900" fill="#0369a1">{showAux ? '40° | 56°' : '96°'}</text>
        <text x="248" y="124" textAnchor="middle" fontSize="13" fontWeight="900" fill={showSol ? '#047857' : '#be123c'}>{showSol ? '56°+52°=108°' : 'a = ?'}</text>
        <text x="342" y="54" textAnchor="end" fontSize="12" fontWeight="900" fill="#0369a1">52°</text>
      </g>

      <NoteFooter text="Adding parallel guides through bends converts a hard polygon into easy alternate angles." y={346} />
    </LabCanvas>
  );
}

// S36: Parallel Illusion Revealer (5.9)
export function Sim36ParallelIllusion({ preset }) {
  const showDist = preset !== 'off';
  const showRuler = preset === 'ruler';
  const rows = [116, 162, 208, 254];

  return (
    <LabCanvas showBench={false}>
      <GeomBackdrop fill="#ffffff" stroke="#cbd5e1" />
      <StatusPill
        x={320}
        y={42}
        w={470}
        text={showRuler ? 'Ruler Overlay Proves ALL 4 Lines Are Perfectly Straight & Parallel!' : showDist ? 'Cross-Hatching Makes Parallel Lines Look Tilted!' : 'Distractors Removed: Underlying Lines Never Moved!'}
        color={showRuler ? '#047857' : showDist ? '#0f172a' : '#0369a1'}
      />

      {/* Distracting Zöllner diagonal hatching */}
      {showDist &&
        rows.map((y, ri) => {
          const dir = ri % 2 === 0 ? 1 : -1;
          return Array.from({ length: 18 }).map((_, i) => {
            const x = 96 + i * 26;
            return <line key={`${ri}-${i}`} x1={x - 10 * dir} y1={y - 14} x2={x + 10 * dir} y2={y + 14} stroke="#94a3b8" strokeWidth="2" />;
          });
        })}

      {/* EXACT horizontal parallel lines (never changed across presets) */}
      {rows.map((y) => (
        <line key={y} x1="80" y1={y} x2="560" y2={y} stroke="#0f172a" strokeWidth="4" />
      ))}

      {/* Optional transparent green reference ruler */}
      {showRuler && (
        <g>
          <rect x="75" y="112" width="490" height="54" fill="#10b981" fillOpacity="0.18" stroke="#059669" strokeWidth="2.5" strokeDasharray="6 4" />
          <text x="320" y="144" textAnchor="middle" fontSize="13" fontWeight="900" fill="#065f46">CONSTANT 46 px GAP</text>
        </g>
      )}

      <NoteFooter text="Visual perception can mislead — always verify parallelism with straightedge guides or angles." y={346} />
    </LabCanvas>
  );
}
