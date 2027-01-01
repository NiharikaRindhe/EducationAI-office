// Class 7 Maths Part 1 — Chapter 4 Sims 31–40 (Applications & Growing Patterns)
import { LabCanvas, LetBackdrop, StatusPill, NoteFooter } from './AlgLetPrimitives';

// S31: Snail Day & Night (Q3: 10(u - d))
export function Sim31SnailCycles({ preset }) {
  const cfg = {
    neg: { u: 5, d: 7, net: -2, total: -20, label: 'Slips lower every cycle!' },
    eq: { u: 6, d: 6, net: 0, total: 0, label: 'Back at starting mark!' },
    pos: { u: 7, d: 5, net: 2, total: 20, label: 'Climbs higher every cycle!' },
  }[preset] || { u: 5, d: 7, net: -2, total: -20, label: 'Slips lower every cycle!' };

  const zeroY = 186;
  const endY = zeroY - cfg.total * 3.1;

  return (
    <LabCanvas showBench={false}>
      <LetBackdrop fill="#f0f9ff" stroke="#bae6fd" />
      <StatusPill x={320} y={42} w={450} text={`10(u − d) = 10(${cfg.u} − ${cfg.d}) = ${cfg.total > 0 ? '+' : ''}${cfg.total} cm`} color={cfg.total < 0 ? '#be123c' : cfg.total === 0 ? '#475569' : '#047857'} />

      {/* Vertical wall axis */}
      <g transform="translate(175, 0)">
        <line x1="0" y1="88" x2="0" y2="286" stroke="#334155" strokeWidth="4" />
        {[20, 0, -20].map((v) => {
          const y = zeroY - v * 3.1;
          return (
            <g key={v}>
              <line x1="-8" y1={y} x2="8" y2={y} stroke="#334155" strokeWidth="2.5" />
              <text x="-16" y={y + 4} textAnchor="end" fontSize="12" fontWeight="800" fill="#475569">{v > 0 ? `+${v}` : v} cm</text>
            </g>
          );
        })}

        {/* Arrow from 0 to end */}
        {cfg.total !== 0 && (
          <line x1="28" y1={zeroY} x2="28" y2={endY} stroke={cfg.total > 0 ? '#10b981' : '#e11d48'} strokeWidth="5" strokeLinecap="round" />
        )}
        {/* Snail badge */}
        <circle cx="28" cy={endY} r="14" fill={cfg.total > 0 ? '#10b981' : cfg.total < 0 ? '#e11d48' : '#64748b'} />
        <text x="52" y={endY + 5} fontSize="14" fontWeight="900" fill="#0f172a">
          After 10 cycles: {cfg.total > 0 ? '+' : ''}{cfg.total} cm
        </text>
      </g>

      <g transform="translate(360, 102)">
        <rect x="0" y="0" width="218" height="162" rx="14" fill="#ffffff" stroke="#94a3b8" strokeWidth="2" />
        <text x="109" y="30" textAnchor="middle" fontSize="12" fontWeight="800" fill="#0369a1">1 CYCLE</text>
        <text x="109" y="58" textAnchor="middle" fontSize="14" fontWeight="800" fill="#047857">Day: +{cfg.u} cm</text>
        <text x="109" y="82" textAnchor="middle" fontSize="14" fontWeight="800" fill="#be123c">Night: −{cfg.d} cm</text>
        <text x="109" y="112" textAnchor="middle" fontSize="15" fontWeight="900" fill="#0f172a">Net: {cfg.net > 0 ? '+' : ''}{cfg.net} cm</text>
        <text x="109" y="140" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#475569">{cfg.label}</text>
      </g>

      <NoteFooter text="Displacement after 10 full day/night cycles is 10 × (u − d)." y={346} />
    </LabCanvas>
  );
}

// S32: Cycling Training Calendar (Q4: 105 + 21z)
export function Sim32Cycling({ values }) {
  const z = values?.z ?? 2;
  const w1 = 35;
  const w2 = 35 + 7 * z;
  const w3 = 35 + 14 * z;
  const total = w1 + w2 + w3;

  const weeks = [
    { label: 'Week 1', daily: '5', sum: w1, fill: '#0ea5e9', h: (w1 / 110) * 145 },
    { label: 'Week 2', daily: `5 + ${z}`, sum: w2, fill: '#10b981', h: (w2 / 110) * 145 },
    { label: 'Week 3', daily: `5 + ${2 * z}`, sum: w3, fill: '#f59e0b', h: (w3 / 110) * 145 },
  ];

  return (
    <LabCanvas showBench={false}>
      <LetBackdrop fill="#ecfdf5" stroke="#a7f3d0" />
      <StatusPill x={320} y={42} w={450} text={`105 + 21z  =  105 + 21(${z})  =  ${total} km`} color="#047857" />

      <g transform="translate(105, 250)">
        {weeks.map((wk, i) => (
          <g key={wk.label} transform={`translate(${i * 150}, 0)`}>
            <rect x="20" y={-wk.h} width="96" height={wk.h} rx="10" fill={wk.fill} />
            <text x="68" y={-wk.h - 10} textAnchor="middle" fontSize="16" fontWeight="900" fill="#0f172a">{wk.sum} km</text>
            <text x="68" y="22" textAnchor="middle" fontSize="13" fontWeight="800" fill="#0f172a">{wk.label}</text>
            <text x="68" y="40" textAnchor="middle" fontSize="11" fontWeight="700" fill="#475569">7 × ({wk.daily})</text>
          </g>
        ))}
        <line x1="0" y1="0" x2="430" y2="0" stroke="#334155" strokeWidth="2.5" />
      </g>

      <NoteFooter text="7(5) + 7(5 + z) + 7(5 + 2z) = 35 + (35 + 7z) + (35 + 14z) = 105 + 21z km." y={346} />
    </LabCanvas>
  );
}

// S33: Expression Path Machine (Q5)
export function Sim33PathMachine({ preset }) {
  const isP2 = preset === 'p2';
  const steps = isP2
    ? [
        { label: 'Start', expr: 'w + 2', bg: '#e0f2fe', bd: '#0284c7' },
        { label: '− 4', expr: '(w + 2) − 4 = w − 2', bg: '#fef3c7', bd: '#d97706' },
        { label: '× 3', expr: '3(w − 2) = 3w − 6', bg: '#d1fae5', bd: '#059669' },
      ]
    : [
        { label: 'Start', expr: 'w + 2', bg: '#e0f2fe', bd: '#0284c7' },
        { label: '+ 3', expr: '(w + 2) + 3 = w + 5', bg: '#fef3c7', bd: '#d97706' },
        { label: '× 4', expr: '4(w + 5) = 4w + 20', bg: '#d1fae5', bd: '#059669' },
      ];

  return (
    <LabCanvas showBench={false}>
      <LetBackdrop fill="#f8fafc" stroke="#cbd5e1" />
      <StatusPill x={320} y={42} w={440} text={isP2 ? 'Path 2:  w + 2 → 3w − 6' : 'Path 1:  w + 2 → 4w + 20'} color={isP2 ? '#0f766e' : '#0369a1'} />

      <g transform="translate(88, 96)">
        {steps.map((st, i) => (
          <g key={st.label} transform={`translate(0, ${i * 76})`}>
            <rect x="0" y="0" width="464" height="52" rx="12" fill={st.bg} stroke={st.bd} strokeWidth="2.5" />
            <rect x="12" y="10" width="76" height="32" rx="8" fill={st.bd} />
            <text x="50" y="31" textAnchor="middle" fontSize="13" fontWeight="900" fill="#ffffff">{st.label}</text>
            <text x="275" y="32" textAnchor="middle" fontSize="18" fontWeight="900" fill="#0f172a">{st.expr}</text>
            {i < 2 && <text x="232" y="69" textAnchor="middle" fontSize="18" fontWeight="900" fill="#64748b">↓</text>}
          </g>
        ))}
      </g>

      <NoteFooter text="Every arrow acts on the ENTIRE current expression — use brackets when multiplying!" y={346} />
    </LabCanvas>
  );
}

// S34: Train Journey Timer (Q6: 4t + 6)
export function Sim34TrainTimer({ preset }) {
  const t = preset === 't6' ? 6 : 4;
  const total = 4 * t + 6;

  return (
    <LabCanvas showBench={false}>
      <LetBackdrop fill="#eff6ff" stroke="#bfdbfe" />
      <StatusPill x={320} y={42} w={450} text={`Total Time = 4t + 6 = 4(${t}) + 6 = ${total} min`} color="#1d4ed8" />

      <g transform="translate(65, 134)">
        {[0, 1, 2, 3].map((i) => {
          const x = i * 130;
          return (
            <g key={i}>
              {/* Leg bar */}
              <rect x={x} y="14" width="96" height="28" rx="8" fill="#2563eb" />
              <text x={x + 48} y="33" textAnchor="middle" fontSize="12" fontWeight="900" fill="#ffffff">{t} min</text>
              {/* Intermediate stop */}
              {i < 3 && (
                <>
                  <circle cx={x + 113} cy="28" r="14" fill="#f59e0b" stroke="#b45309" strokeWidth="2" />
                  <text x={x + 113} y="32" textAnchor="middle" fontSize="10" fontWeight="900" fill="#ffffff">2m</text>
                  <text x={x + 113} y="62" textAnchor="middle" fontSize="10" fontWeight="700" fill="#b45309">Stop {i + 1}</text>
                </>
              )}
              <text x={x + 48} y="-2" textAnchor="middle" fontSize="10" fontWeight="800" fill="#1e40af">Leg {i + 1} (t)</text>
            </g>
          );
        })}
        {/* Start & End station flags */}
        <text x="0" y="62" textAnchor="middle" fontSize="11" fontWeight="800" fill="#0f172a">Start</text>
        <text x="486" y="62" textAnchor="middle" fontSize="11" fontWeight="800" fill="#0f172a">End</text>
      </g>

      <g transform="translate(100, 240)">
        <rect x="0" y="0" width="440" height="54" rx="14" fill="#ffffff" stroke="#3b82f6" strokeWidth="2" />
        <text x="220" y="24" textAnchor="middle" fontSize="13" fontWeight="800" fill="#1e40af">4 travel legs ({4 * t} min) + 3 stops (6 min)</text>
        <text x="220" y="44" textAnchor="middle" fontSize="15" fontWeight="900" fill="#0f172a">4t + 3(2) = 4t + 6 = {total} min</text>
      </g>

      <NoteFooter text="3 intermediate stops split a journey into 4 equal travel legs." y={346} />
    </LabCanvas>
  );
}

// S35: Expression Add & Subtract (Q7–Q9)
export function Sim35AddSubQ9({ preset }) {
  const isZero = preset === 'zero';

  return (
    <LabCanvas showBench={false}>
      <LetBackdrop fill="#faf5ff" stroke="#e9d5ff" />
      <StatusPill
        x={320}
        y={42}
        w={490}
        text={isZero ? 'Q8e:  (13m − 12n) + (12n − 13m) = 0' : 'Q9a:  (6a + 9b − 18) − (9a − 6b + 14) = −3a + 15b − 32'}
        color={isZero ? '#047857' : '#6d28d9'}
      />

      {!isZero ? (
        <g transform="translate(75, 92)">
          <rect x="0" y="0" width="490" height="48" rx="10" fill="#ffffff" stroke="#a78bfa" strokeWidth="2" />
          <text x="245" y="30" textAnchor="middle" fontSize="17" fontWeight="800" fill="#0f172a">6a + 9b − 18 − (9a − 6b + 14)</text>

          <rect x="0" y="64" width="490" height="48" rx="10" fill="#ffe4e6" stroke="#e11d48" strokeWidth="2" />
          <text x="245" y="94" textAnchor="middle" fontSize="17" fontWeight="800" fill="#9f1239">= 6a + 9b − 18 − 9a + 6b − 14</text>

          <rect x="0" y="128" width="490" height="48" rx="10" fill="#ede9fe" stroke="#7c3aed" strokeWidth="2" />
          <text x="245" y="158" textAnchor="middle" fontSize="14" fontWeight="800" fill="#4c1d95">a: 6−9 = −3a   •   b: 9+6 = +15b   •   c: −18−14 = −32</text>

          <rect x="95" y="190" width="300" height="42" rx="12" fill="#6d28d9" />
          <text x="245" y="216" textAnchor="middle" fontSize="19" fontWeight="900" fill="#ffffff">−3a + 15b − 32</text>
        </g>
      ) : (
        <g transform="translate(95, 112)">
          <rect x="0" y="0" width="450" height="168" rx="16" fill="#ecfdf5" stroke="#10b981" strokeWidth="2.5" />
          <text x="225" y="42" textAnchor="middle" fontSize="18" fontWeight="900" fill="#065f46">13m − 13m = 0</text>
          <text x="225" y="76" textAnchor="middle" fontSize="18" fontWeight="900" fill="#065f46">−12n + 12n = 0</text>
          <rect x="145" y="102" width="160" height="46" rx="12" fill="#059669" />
          <text x="225" y="132" textAnchor="middle" fontSize="24" fontWeight="900" fill="#ffffff">Sum = 0</text>
        </g>
      )}

      <NoteFooter text="Subtracting flips the sign of EVERY term inside the second expression." y={346} />
    </LabCanvas>
  );
}

// S36: Rope Fold & Cut (Q11: r + 2)
export function Sim36RopeFold({ values }) {
  const r = values?.r ?? 2;
  const pieces = r + 2;
  const segs = r + 1;
  const ropeW = 460;
  const segW = ropeW / segs;

  return (
    <LabCanvas showBench={false}>
      <LetBackdrop fill="#fffbeb" stroke="#fde68a" />
      <StatusPill x={320} y={42} w={440} text={`r = ${r} folds  ⇒  ${r} + 2 = ${pieces} pieces`} color="#b45309" />

      <g transform="translate(90, 112)">
        {/* Zig-zag rope line */}
        {Array.from({ length: segs }).map((_, i) => {
          const y = 34 + i * 10;
          return <line key={i} x1="0" y1={y} x2={ropeW} y2={y} stroke="#b45309" strokeWidth="6" strokeLinecap="round" />;
        })}
        {/* Alternating fold arcs */}
        {Array.from({ length: r }).map((_, i) => {
          const y1 = 34 + i * 10;
          const y2 = y1 + 10;
          const onRight = i % 2 === 0;
          return (
            <path
              key={i}
              d={onRight ? `M ${ropeW} ${y1} A 5 5 0 0 1 ${ropeW} ${y2}` : `M 0 ${y1} A 5 5 0 0 0 0 ${y2}`}
              fill="none"
              stroke="#d97706"
              strokeWidth="6"
            />
          );
        })}

        {/* Vertical single cut line */}
        <line x1={ropeW / 2} y1="10" x2={ropeW / 2} y2={58 + segs * 10} stroke="#dc2626" strokeWidth="3.5" strokeDasharray="7 5" />
        <text x={ropeW / 2} y="4" textAnchor="middle" fontSize="12" fontWeight="900" fill="#dc2626">1 straight cut</text>
      </g>

      <g transform="translate(105, 272)">
        <rect x="0" y="0" width="430" height="42" rx="10" fill="#ffffff" stroke="#f59e0b" strokeWidth="2" />
        <text x="215" y="26" textAnchor="middle" fontSize="13" fontWeight="800" fill="#78350f">
          {r} folds → {segs} cut points → {pieces} pieces (r + 2, NOT 2^{r}!)
        </text>
      </g>

      <NoteFooter text={`Textbook zig-zag fold creates r + 1 strands, giving r + 2 pieces (${segW ? '1 cut' : ''}).`} y={346} />
    </LabCanvas>
  );
}

// S37: Shared Square Matchsticks (Q12: 3w + 1)
export function Sim37SharedSquares({ values }) {
  const w = values?.w ?? 3;
  const sticks = 3 * w + 1;
  const sq = Math.min(48, 480 / w);
  const ox = 320 - (w * sq) / 2;

  return (
    <LabCanvas showBench={false}>
      <LetBackdrop fill="#f0fdfa" stroke="#99f6e4" />
      <StatusPill x={320} y={42} w={450} text={`w = ${w} squares  ⇒  3(${w}) + 1 = ${sticks} matchsticks`} color="#0f766e" />

      <g transform={`translate(${ox}, 126)`}>
        {/* Leftmost closing vertical stick */}
        <line x1="0" y1="0" x2="0" y2={sq} stroke="#0f766e" strokeWidth="6" strokeLinecap="round" />
        {Array.from({ length: w }).map((_, i) => {
          const x = i * sq;
          return (
            <g key={i}>
              <line x1={x} y1="0" x2={x + sq} y2="0" stroke="#c2410c" strokeWidth="6" strokeLinecap="round" />
              <line x1={x} y1={sq} x2={x + sq} y2={sq} stroke="#c2410c" strokeWidth="6" strokeLinecap="round" />
              <line x1={x + sq} y1="0" x2={x + sq} y2={sq} stroke="#ea580c" strokeWidth="6" strokeLinecap="round" />
              <text x={x + sq / 2} y={sq / 2 + 5} textAnchor="middle" fontSize={sq > 34 ? 12 : 9} fontWeight="900" fill="#0f766e">+3</text>
            </g>
          );
        })}
        <text x="-8" y={sq / 2 + 4} textAnchor="end" fontSize="11" fontWeight="900" fill="#0f766e">+1</text>
      </g>

      <g transform="translate(105, 232)">
        <rect x="0" y="0" width="430" height="58" rx="12" fill="#ffffff" stroke="#5eead4" strokeWidth="2" />
        <text x="215" y="24" textAnchor="middle" fontSize="13" fontWeight="800" fill="#334155">1st square = 4 sticks   •   Each extra square = +3 sticks</text>
        <text x="215" y="46" textAnchor="middle" fontSize="15" fontWeight="900" fill="#0f766e">4 + 3(w − 1)  =  3w + 1  =  {sticks}</text>
      </g>

      <NoteFooter text="Each shared vertical edge is counted once, saving 1 stick per extra square." y={346} />
    </LabCanvas>
  );
}

// S38: Traffic Signal Sequence (Q13: R-Y-G-Y)
export function Sim38TrafficSignal({ preset }) {
  const posMap = { p90: 90, p190: 190, p343: 343, p101: 101 };
  const pos = posMap[preset] || 90;
  const rem = pos % 4;
  const color = rem === 1 ? 'Red' : rem === 3 ? 'Green' : 'Yellow';
  const fill = color === 'Red' ? '#ef4444' : color === 'Green' ? '#22c55e' : '#eab308';

  return (
    <LabCanvas showBench={false}>
      <LetBackdrop fill="#f8fafc" stroke="#cbd5e1" />
      <StatusPill x={320} y={42} w={450} text={`Position ${pos}:  ${pos} mod 4 = ${rem}  ⇒  ${color}`} color={color === 'Yellow' ? '#a16207' : color === 'Red' ? '#b91c1c' : '#15803d'} />

      {/* Traffic light housing */}
      <g transform="translate(105, 86)">
        <rect x="0" y="0" width="94" height="214" rx="22" fill="#1e293b" stroke="#0f172a" strokeWidth="3" />
        <circle cx="47" cy="46" r="24" fill="#ef4444" opacity={color === 'Red' ? 1 : 0.22} />
        <circle cx="47" cy="107" r="24" fill="#eab308" opacity={color === 'Yellow' ? 1 : 0.22} />
        <circle cx="47" cy="168" r="24" fill="#22c55e" opacity={color === 'Green' ? 1 : 0.22} />
      </g>

      {/* Formula table */}
      <g transform="translate(245, 96)">
        <rect x="0" y="0" width="320" height="192" rx="14" fill="#ffffff" stroke="#cbd5e1" strokeWidth="2" />
        <text x="160" y="28" textAnchor="middle" fontSize="13" fontWeight="900" fill="#0f172a">4-STEP CYCLE:  R, Y, G, Y, ...</text>

        {[
          { lbl: 'Red (4n − 3)', rem: 'rem 1', active: rem === 1, c: '#ef4444', y: 48 },
          { lbl: 'Yellow (2n)', rem: 'rem 0 or 2', active: rem === 0 || rem === 2, c: '#ca8a04', y: 96 },
          { lbl: 'Green (4n − 1)', rem: 'rem 3', active: rem === 3, c: '#16a34a', y: 144 },
        ].map((row) => (
          <g key={row.lbl} transform={`translate(18, ${row.y})`}>
            <rect x="0" y="0" width="284" height="36" rx="8" fill={row.active ? row.c : '#f1f5f9'} />
            <text x="14" y="23" fontSize="13" fontWeight="900" fill={row.active ? '#ffffff' : '#334155'}>{row.lbl}</text>
            <text x="270" y="23" textAnchor="end" fontSize="12" fontWeight="800" fill={row.active ? '#ffffff' : '#64748b'}>{row.rem}</text>
          </g>
        ))}
      </g>

      <circle cx="536" cy="42" r="10" fill={fill} stroke="#0f172a" strokeWidth="1.5" />
      <NoteFooter text="Every even position is Yellow; odd positions alternate Red (4n−3) and Green (4n−1)." y={346} />
    </LabCanvas>
  );
}

// S39: Growing Square Pattern (Q14: 4n + 1 squares)
export function Sim39GrowingSquares({ preset }) {
  const stepMap = { s4: 4, s10: 10, s50: 50 };
  const n = stepMap[preset] || 4;
  const squares = 4 * n + 1;
  const vertices = 4 * squares;
  const drawN = Math.min(n, 4);
  const sz = 18;
  const cx = 190;
  const cy = 190;

  return (
    <LabCanvas showBench={false}>
      <LetBackdrop fill="#eef2ff" stroke="#c7d2fe" />
      <StatusPill x={320} y={42} w={460} text={`Step ${n}:  4(${n}) + 1 = ${squares} squares`} color="#4338ca" />

      {/* Cross arms visual */}
      <g>
        <rect x={cx - sz / 2} y={cy - sz / 2} width={sz} height={sz} fill="#4338ca" stroke="#ffffff" strokeWidth="1.5" />
        {Array.from({ length: drawN }).map((_, i) => {
          const d = (i + 1) * sz;
          return (
            <g key={i}>
              <rect x={cx - sz / 2} y={cy - sz / 2 - d} width={sz} height={sz} fill="#6366f1" stroke="#ffffff" strokeWidth="1.5" />
              <rect x={cx - sz / 2} y={cy - sz / 2 + d} width={sz} height={sz} fill="#6366f1" stroke="#ffffff" strokeWidth="1.5" />
              <rect x={cx - sz / 2 - d} y={cy - sz / 2} width={sz} height={sz} fill="#6366f1" stroke="#ffffff" strokeWidth="1.5" />
              <rect x={cx - sz / 2 + d} y={cy - sz / 2} width={sz} height={sz} fill="#6366f1" stroke="#ffffff" strokeWidth="1.5" />
            </g>
          );
        })}
        {n > 4 && (
          <text x={cx} y="294" textAnchor="middle" fontSize="11" fontWeight="800" fill="#4338ca">
            (Arm preview: 4 of {n} squares each side)
          </text>
        )}
      </g>

      <g transform="translate(335, 98)">
        <rect x="0" y="0" width="248" height="178" rx="14" fill="#ffffff" stroke="#a5b4fc" strokeWidth="2" />
        <text x="124" y="30" textAnchor="middle" fontSize="12" fontWeight="900" fill="#4338ca">FORMULA AT STEP n = {n}</text>
        <text x="124" y="68" textAnchor="middle" fontSize="14" fontWeight="700" fill="#334155">1 centre + 4 arms of length {n}</text>
        <text x="124" y="102" textAnchor="middle" fontSize="22" fontWeight="900" fill="#312e81">4n + 1 = {squares}</text>
        <line x1="24" y1="122" x2="224" y2="122" stroke="#e2e8f0" strokeWidth="1.5" />
        <text x="124" y="146" textAnchor="middle" fontSize="12" fontWeight="700" fill="#475569">Vertex incidences (4 per sq):</text>
        <text x="124" y="166" textAnchor="middle" fontSize="15" fontWeight="900" fill="#0f766e">16n + 4 = {vertices}</text>
      </g>

      <NoteFooter text="Each step adds 4 new squares (1 to each arm), so squares = 4n + 1." y={346} />
    </LabCanvas>
  );
}

// S40: Endless 4-Column Grid (Q15: 4(r-1) + c)
export function Sim40FourColGrid({ preset }) {
  const numMap = { n124: 124, n147: 147, n201: 201 };
  const target = numMap[preset] || 124;
  const r = Math.ceil(target / 4);
  const c = ((target - 1) % 4) + 1;
  const startRow = Math.max(1, r - 1);

  return (
    <LabCanvas showBench={false}>
      <LetBackdrop fill="#f8fafc" stroke="#cbd5e1" />
      <StatusPill x={320} y={42} w={450} text={`Number ${target}  ⇒  Row ${r}, Column ${c}`} color="#0f766e" />

      <g transform="translate(105, 86)">
        {/* Column headers */}
        {[1, 2, 3, 4].map((ci) => (
          <text key={ci} x={85 + (ci - 1) * 90 + 40} y="16" textAnchor="middle" fontSize="12" fontWeight="900" fill="#0f766e">Col {ci}</text>
        ))}
        {/* 3 rows around target */}
        {[0, 1, 2].map((ri) => {
          const row = startRow + ri;
          return (
            <g key={row} transform={`translate(0, ${28 + ri * 54})`}>
              <text x="36" y="31" textAnchor="middle" fontSize="12" fontWeight="800" fill="#475569">R{row}</text>
              {[1, 2, 3, 4].map((ci) => {
                const val = 4 * (row - 1) + ci;
                const hit = val === target;
                return (
                  <g key={ci} transform={`translate(${85 + (ci - 1) * 90}, 0)`}>
                    <rect x="0" y="0" width="80" height="46" rx="10" fill={hit ? '#0f766e' : '#ffffff'} stroke={hit ? '#115e59' : '#cbd5e1'} strokeWidth={hit ? 3 : 1.5} />
                    <text x="40" y="29" textAnchor="middle" fontSize="16" fontWeight="900" fill={hit ? '#ffffff' : '#0f172a'}>{val}</text>
                  </g>
                );
              })}
            </g>
          );
        })}
      </g>

      <g transform="translate(105, 272)">
        <rect x="0" y="0" width="430" height="40" rx="10" fill="#ecfdf5" stroke="#10b981" strokeWidth="2" />
        <text x="215" y="25" textAnchor="middle" fontSize="13.5" fontWeight="900" fill="#065f46">
          Check: 4({r} − 1) + {c} = {4 * (r - 1)} + {c} = {target}
        </text>
      </g>

      <NoteFooter text="Row r, Col c always contains 4(r − 1) + c (multiples of 4 land in Column 4!)." y={346} />
    </LabCanvas>
  );
}
