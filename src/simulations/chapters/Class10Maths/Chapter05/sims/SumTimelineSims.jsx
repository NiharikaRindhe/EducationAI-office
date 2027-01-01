import {
  apRunningSums,
  apSequence,
  apSum,
  apTerm,
  compoundAmount,
  formatFrac,
  formatSigned,
  makeFrac,
  simpleInterest,
  solveTargetSumN,
  span,
} from '../apMath';
import { Caption, DiscreteApPlot, Stage } from './apKit';

function cleanRound(val, decimals = 2) {
  if (!Number.isFinite(val)) return 0;
  const factor = 10 ** decimals;
  const rounded = Math.round(val * factor) / factor;
  return Object.is(rounded, -0) ? 0 : rounded;
}

function formatRupees(val, showDecimals = false) {
  if (!Number.isFinite(val)) return '₹0';
  const rounded = showDecimals ? cleanRound(val, 2) : Math.round(val);
  const absVal = Math.abs(rounded);
  const formatted = showDecimals && !Number.isInteger(absVal)
    ? absVal.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
    : absVal.toLocaleString('en-IN');
  return rounded < 0 ? `−₹${formatted}` : `₹${formatted}`;
}

function niceStep(spanVal, maxTicks = 5) {
  const safeSpan = Math.max(1, spanVal);
  const raw = safeSpan / Math.max(2, maxTicks);
  const mag = 10 ** Math.floor(Math.log10(raw));
  const norm = raw / mag;
  if (norm <= 1) return mag;
  if (norm <= 2) return 2 * mag;
  if (norm <= 2.5) return 2.5 * mag;
  if (norm <= 5) return 5 * mag;
  return 10 * mag;
}

function niceXStep(count) {
  if (count <= 8) return 1;
  if (count <= 16) return 2;
  if (count <= 26) return 5;
  return 5;
}

function timelineMilestones(totalYears, focusYear) {
  const raw = [1, Math.round(totalYears / 2), totalYears];
  const unique = [];
  raw.forEach((yr) => {
    if (yr >= 1 && yr <= totalYears && !unique.includes(yr)) unique.push(yr);
  });
  if (focusYear >= 1 && focusYear <= totalYears && !unique.includes(focusYear)) {
    unique.push(focusYear);
  }
  return unique.sort((x, y) => x - y);
}

export function Sim10Timeline({ preset = 'salary25', values = {} }) {
  const isInterestMode = preset === 'siVsCi' || preset === 'explore';
  const progress = values.progress ?? 100;

  const P = values.P ?? 1000;
  const r = values.r ?? 8;
  const years = Math.max(2, Math.round(values.years ?? (preset === 'salary11' ? 11 : preset === 'siVsCi' ? 30 : preset === 'explore' ? 15 : 25)));

  const salaryA = preset === 'salary11' ? (values.a ?? 5000) : (values.a ?? 8000);
  const salaryD = preset === 'salary11' ? (values.d ?? 200) : (values.d ?? 500);
  const annualSi = cleanRound((P * r) / 100, 2);

  const revealRatio = span(progress, 0, 100);
  const activeYear = Math.max(1, Math.min(years, Math.round(1 + (years - 1) * revealRatio)));

  const allYears = Array.from({ length: years }, (_, idx) => idx + 1);
  const primarySeries = allYears
    .filter((yr) => yr <= activeYear)
    .map((yr) => {
      const val = isInterestMode ? simpleInterest(P, r, yr) : apTerm(salaryA, salaryD, yr);
      return {
        n: yr,
        y: val,
        label: yr === 1 ? formatRupees(val) : undefined,
      };
    });

  const secondarySeries = isInterestMode
    ? allYears
      .filter((yr) => yr <= activeYear)
      .map((yr) => ({
        n: yr,
        y: cleanRound(compoundAmount(P, r, yr) - P, 2),
      }))
    : [];

  const fullMaxPrimary = isInterestMode ? simpleInterest(P, r, years) : apTerm(salaryA, salaryD, years);
  const fullMaxSecondary = isInterestMode ? cleanRound(compoundAmount(P, r, years) - P, 2) : 0;
  const maxVal = Math.max(100, fullMaxPrimary, fullMaxSecondary);
  const yMax = Math.ceil(maxVal * 1.24);
  const yStep = niceStep(yMax, 4);

  const currentPrimary = isInterestMode
    ? simpleInterest(P, r, activeYear)
    : apTerm(salaryA, salaryD, activeYear);
  const currentSecondary = isInterestMode
    ? cleanRound(compoundAmount(P, r, activeYear) - P, 2)
    : null;
  const prevPrimary = activeYear > 1
    ? (isInterestMode ? simpleInterest(P, r, activeYear - 1) : apTerm(salaryA, salaryD, activeYear - 1))
    : null;
  const prevCi = isInterestMode && activeYear > 1
    ? cleanRound(compoundAmount(P, r, activeYear - 1) - P, 2)
    : null;
  const ciLastStep = prevCi !== null ? cleanRound(currentSecondary - prevCi, 2) : annualSi;

  const trackLeft = 56;
  const trackRight = 408;
  const yearX = (yr) => trackLeft + ((yr - 1) / Math.max(1, years - 1)) * (trackRight - trackLeft);
  const milestones = timelineMilestones(years, activeYear);

  const stageTitle = isInterestMode
    ? `Simple Interest (+${formatRupees(annualSi)}/yr AP) vs Compound Growth (${r}%)`
    : `Year ${activeYear} Monthly Salary = ${formatRupees(currentPrimary)}  (Start ${formatRupees(salaryA)}, +${formatRupees(salaryD)}/yr)`;

  return (
    <Stage title={stageTitle}>
      {/* Top Year Timeline Track */}
      <g transform="translate(0, 40)">
        <text x="24" y="12" className="fill-slate-500 text-[9px] font-bold">
          YEAR TIMELINE (n = 1 to {years})
        </text>
        <line x1={trackLeft} y1="26" x2={trackRight} y2="26" stroke="#cbd5e1" strokeWidth="3" strokeLinecap="round" />
        <line
          x1={trackLeft}
          y1="26"
          x2={yearX(activeYear)}
          y2="26"
          stroke="#0f766e"
          strokeWidth="3.5"
          strokeLinecap="round"
        />
        {milestones.map((yr) => {
          const px = yearX(yr);
          const isCurrent = yr === activeYear;
          return (
            <g key={`tl-${yr}`}>
              <circle
                cx={px}
                cy="26"
                r={isCurrent ? 5.5 : 3.5}
                fill={isCurrent ? '#0f766e' : yr < activeYear ? '#14b8a6' : '#94a3b8'}
                stroke="#ffffff"
                strokeWidth="1.5"
              />
              <text
                x={px}
                y="39"
                textAnchor="middle"
                className={isCurrent ? 'fill-teal-800 text-[9px] font-bold' : 'fill-slate-500 text-[8.5px] font-medium'}
              >
                Yr {yr}
              </text>
            </g>
          );
        })}
      </g>

      {/* Main Plot */}
      <DiscreteApPlot
        terms={primarySeries}
        secondaryTerms={secondarySeries}
        mode="points"
        secondaryMode="line"
        connectPrimary
        primaryColor="#0f766e"
        secondaryColor="#b45309"
        primaryLabel={isInterestMode ? 'Cumulative SI Iₙ (AP)' : 'Per-year monthly salary aₙ (AP)'}
        secondaryLabel={isInterestMode ? 'Compound interest CIₙ (not AP)' : ''}
        highlightIndices={[activeYear]}
        xMin={0.4}
        xMax={years + 0.8}
        yMin={0}
        yMax={yMax}
        xStep={niceXStep(years)}
        yStep={yStep}
        left={66}
        right={426}
        top={94}
        bottom={296}
        xLabel="Year n"
        yLabel="₹"
      />

      {/* Right Side Comparison Readouts */}
      <text x="442" y="54" className="fill-teal-800 text-[10px] font-bold">
        {isInterestMode ? 'CUMULATIVE SIMPLE INTEREST' : 'PER-YEAR MONTHLY SALARY'}
      </text>
      <text x="442" y="74" className="fill-teal-900 text-[13px] font-bold">
        {isInterestMode ? `I_${activeYear} = ${formatRupees(currentPrimary)}` : `a_${activeYear} = ${formatRupees(currentPrimary)}`}
      </text>
      <text x="442" y="92" className="fill-slate-700 text-[10px] font-semibold">
        {isInterestMode
          ? `Iₙ = (${P} × ${r} × ${activeYear}) / 100`
          : `aₙ = ${formatRupees(salaryA)} + (${activeYear} − 1) × ${formatRupees(salaryD)}`}
      </text>
      <text x="442" y="110" className="fill-teal-800 text-[10px] font-bold">
        {isInterestMode
          ? `Fixed step: +${formatRupees(annualSi)}/yr (AP)`
          : `Annual increment: +${formatRupees(salaryD)}/yr`}
      </text>

      <line x1="442" y1="126" x2="624" y2="126" stroke="#e2e8f0" strokeWidth="1" />

      <text x="442" y="144" className={isInterestMode ? 'fill-amber-800 text-[10px] font-bold' : 'fill-slate-600 text-[10px] font-bold'}>
        {isInterestMode ? 'COMPOUND INTEREST (NOT AP)' : 'WHY THIS IS AN AP'}
      </text>
      {isInterestMode ? (
        <>
          <text x="442" y="164" className="fill-amber-900 text-[13px] font-bold">
            CI_{activeYear} = {formatRupees(currentSecondary, true)}
          </text>
          <text x="442" y="182" className="fill-slate-700 text-[9.5px] font-semibold">
            Balance = {formatRupees(P)}(1 + {r}/100)^{activeYear}
          </text>
          <text x="442" y="198" className="fill-amber-800 text-[10px] font-bold">
            Yr {activeYear} gain: +{formatRupees(ciLastStep, true)}
          </text>
          <text x="442" y="214" className="fill-slate-600 text-[9px] font-medium">
            Gain grows each yr → not AP
          </text>
        </>
      ) : (
        <>
          <text x="442" y="164" className="fill-slate-800 text-[10.5px] font-bold">
            Constant jump d = +{formatRupees(salaryD)}
          </text>
          <text x="442" y="182" className="fill-slate-600 text-[9.5px] font-medium">
            {prevPrimary !== null
              ? `a_${activeYear} − a_${activeYear - 1} = ${formatRupees(currentPrimary - prevPrimary)}`
              : `Year 1 starts at a₁ = ${formatRupees(salaryA)}`}
          </text>
          <text x="442" y="200" className="fill-slate-600 text-[9.5px] font-medium">
            Monthly salary ≠ cumulative total
          </text>
          <text x="442" y="215" className="fill-teal-700 text-[9.5px] font-bold">
            Linear graph → equal steps per year
          </text>
        </>
      )}

      <line x1="442" y1="230" x2="624" y2="230" stroke="#e2e8f0" strokeWidth="1" />

      <text x="442" y="248" className="fill-slate-600 text-[10px] font-bold">
        {isInterestMode ? 'GAP AT YEAR n' : 'YEAR 1 vs YEAR n'}
      </text>
      {isInterestMode ? (
        <>
          <text x="442" y="268" className="fill-slate-900 text-[11px] font-bold">
            CI − SI = {formatRupees(cleanRound(currentSecondary - currentPrimary, 2), true)}
          </text>
          <text x="442" y="284" className="fill-slate-600 text-[9px] font-medium">
            Principal {formatRupees(P)} not included
          </text>
        </>
      ) : (
        <>
          <text x="442" y="268" className="fill-slate-900 text-[11px] font-bold">
            +{formatRupees(currentPrimary - salaryA)} over {activeYear - 1} steps
          </text>
          <text x="442" y="284" className="fill-slate-600 text-[9px] font-medium">
            ({activeYear - 1}) × {formatRupees(salaryD)} added to Year 1
          </text>
        </>
      )}

      {/* Bottom Summary Strip */}
      <Caption x={320} y={336} tone={isInterestMode ? 'amber' : 'teal'}>
        {isInterestMode
          ? `SI adds a fixed ${formatRupees(annualSi)} every year (straight line); CI multiplies by ${(1 + r / 100).toFixed(2)} (curves upward)`
          : `Per-year monthly salary a_${activeYear} = ${formatRupees(currentPrimary)} follows a straight AP line with d = +${formatRupees(salaryD)}`}
      </Caption>
    </Stage>
  );
}

export function Sim12RunningSum({ preset = 'negSum', values = {} }) {
  const defaults = preset === 'evenDown'
    ? { a: 34, d: -2, n: 13 }
    : preset === 'zeroCross'
      ? { a: 12, d: -4, n: 10 }
      : preset === 'explore'
        ? { a: 8, d: -3, n: 8 }
        : { a: 8, d: -5, n: 22 };

  const a = values.a ?? defaults.a;
  const d = values.d ?? defaults.d;
  const n = Math.max(1, Math.round(values.n ?? defaults.n));
  const progress = values.progress ?? 100;

  const terms = apSequence(a, d, n);
  const sums = apRunningSums(a, d, n);
  const lastTerm = apTerm(a, d, n);
  const totalSum = apSum(a, d, n);

  const visibleSumCount = progress < 15
    ? 1
    : Math.max(1, Math.min(n, Math.round(1 + (n - 1) * span(progress, 15, 85))));

  const primarySeries = terms.map((val, idx) => ({
    n: idx + 1,
    y: val,
    label: idx === 0 || idx === n - 1 ? formatSigned(val) : undefined,
  }));

  const secondarySeries = sums.slice(0, visibleSumCount).map((val, idx) => ({
    n: idx + 1,
    y: val,
    label: idx === visibleSumCount - 1 ? `S${idx + 1}=${formatSigned(val)}` : undefined,
  }));

  const allVals = [...terms, ...sums, 0];
  const rawMin = Math.min(...allVals);
  const rawMax = Math.max(...allVals);
  const spanRaw = Math.max(10, rawMax - rawMin);
  const yMin = rawMin < 0 ? Math.floor(rawMin - spanRaw * 0.14) : 0;
  const yMax = rawMax > 0 ? Math.ceil(rawMax + spanRaw * 0.16) : Math.ceil(spanRaw * 0.12);
  const yStep = niceStep(yMax - yMin, 5);

  const firstNegIdx = terms.findIndex((val) => val < 0);
  const hasNegTerms = firstNegIdx !== -1;
  const peakSum = Math.max(...sums);
  const peakIdx = sums.indexOf(peakSum) + 1;

  const ledgerStart = Math.max(0, visibleSumCount - 4);
  const ledgerIndices = Array.from(
    { length: visibleSumCount - ledgerStart },
    (_, offset) => ledgerStart + offset,
  );

  const stageTitle = `AP: a = ${formatSigned(a)}, d = ${formatSigned(d)}, n = ${n}  →  a_${n} = ${formatSigned(lastTerm)}, S_${n} = ${formatSigned(totalSum)}`;

  return (
    <Stage title={stageTitle}>
      <DiscreteApPlot
        terms={primarySeries}
        secondaryTerms={secondarySeries}
        mode="bars"
        secondaryMode="line"
        primaryColor="#0f766e"
        negativeColor="#e11d48"
        secondaryColor="#b45309"
        primaryLabel="Term aₖ (rose = negative)"
        secondaryLabel="Running sum Sₖ"
        highlightIndices={[visibleSumCount]}
        xMin={0.3}
        xMax={n + 0.7}
        yMin={yMin}
        yMax={yMax}
        xStep={niceXStep(n)}
        yStep={yStep}
        left={64}
        right={430}
        top={44}
        bottom={284}
        xLabel="k"
        yLabel="Value"
      />

      {/* Right Column: Term vs Sum Distinction & Formulas */}
      <text x="444" y="56" className="fill-teal-800 text-[10px] font-bold">TERM aₙ vs SUM Sₙ</text>
      <text x="444" y="75" className="fill-teal-900 text-[11.5px] font-bold">
        Last term a_{n} = {formatSigned(lastTerm)}
      </text>
      <text x="444" y="93" className="fill-amber-800 text-[11.5px] font-bold">
        Total sum S_{n} = {formatSigned(totalSum)}
      </text>
      <text x="444" y="108" className="fill-slate-600 text-[9px] font-medium">
        S₀ = 0; each bar aₖ adds to Sₖ₋₁
      </text>

      <line x1="444" y1="120" x2="624" y2="120" stroke="#e2e8f0" strokeWidth="1" />

      <text x="444" y="138" className="fill-amber-800 text-[10px] font-bold">BOTH SUM FORMULAS</text>
      <text x="444" y="156" className="fill-slate-800 text-[9.5px] font-bold">
        1. n/2 [2a + (n − 1)d]
      </text>
      <text x="444" y="170" className="fill-amber-900 text-[9.5px] font-semibold">
        = {n}/2 [{2 * a} + ({n - 1})({formatSigned(d)})] = {formatSigned(totalSum)}
      </text>
      <text x="444" y="186" className="fill-slate-800 text-[9.5px] font-bold">
        2. n(a + aₙ)/2
      </text>
      <text x="444" y="200" className="fill-amber-900 text-[9.5px] font-semibold">
        = {n}({formatSigned(a)} + {formatSigned(lastTerm)})/2 = {formatSigned(totalSum)}
      </text>

      <line x1="444" y1="212" x2="624" y2="212" stroke="#e2e8f0" strokeWidth="1" />

      <text x="444" y="230" className={hasNegTerms ? 'fill-rose-700 text-[10px] font-bold' : 'fill-slate-600 text-[10px] font-bold'}>
        RUNNING LEDGER (Sₖ = Sₖ₋₁ + aₖ)
      </text>
      {ledgerIndices.map((idx, row) => {
        const yPos = 248 + row * 14;
        const ak = terms[idx];
        const sk = sums[idx];
        return (
          <text key={`led-${idx}`} x="444" y={yPos} className="fill-slate-800 text-[9.5px] font-semibold">
            k={idx + 1}: a={formatSigned(ak)} → S={formatSigned(sk)}
          </text>
        );
      })}

      {/* Bottom Pedagogical Note */}
      <Caption x={320} y={334} tone={hasNegTerms ? 'amber' : 'teal'}>
        {hasNegTerms
          ? `Terms turn negative at k = ${firstNegIdx + 1} (rose bars below 0), pulling running sum Sₖ down after peak ${formatSigned(peakSum)} at k = ${peakIdx}`
          : `All terms a₁..a_${n} are ≥ 0, so running sum Sₖ climbs steadily to ${formatSigned(totalSum)}`}
      </Caption>
    </Stage>
  );
}

export function Sim14TargetSum({ preset = 'twoRoots', values = {} }) {
  const a = preset === 'unknownD'
    ? (values.a ?? 5)
    : preset === 'constD0'
      ? (values.a ?? 6)
      : (values.a ?? 24);
  const d = preset === 'unknownD'
    ? (values.d ?? 8 / 3)
    : preset === 'constD0'
      ? (values.d ?? 0)
      : (values.d ?? -3);
  const S = preset === 'unknownD'
    ? (values.S ?? 400)
    : preset === 'constD0'
      ? (values.S ?? 30)
      : (values.S ?? 78);
  const progress = values.progress ?? 100;

  const solved = solveTargetSumN(a, d, S);
  const maxValidN = solved.validN.length > 0 ? Math.max(...solved.validN) : 0;
  const maxPlotN = preset === 'unknownD'
    ? 18
    : preset === 'constD0'
      ? 8
      : Math.min(20, Math.max(14, maxValidN > 0 && maxValidN <= 18 ? maxValidN + 2 : 15));

  const sums = apRunningSums(a, d, maxPlotN);
  const revealCount = progress < 15
    ? 1
    : Math.max(1, Math.min(maxPlotN, Math.round(1 + (maxPlotN - 1) * span(progress, 15, 75))));

  const validSet = new Set(solved.validN);
  const series = sums.slice(0, revealCount).map((val, idx) => {
    const k = idx + 1;
    const isHit = validSet.has(k);
    return {
      n: k,
      y: val,
      color: isHit ? '#b45309' : val < 0 ? '#e11d48' : '#0f766e',
      label: isHit ? `n=${k}` : undefined,
    };
  });

  const allVals = [...sums, S, 0];
  const rawMin = Math.min(...allVals);
  const rawMax = Math.max(...allVals);
  const spanRaw = Math.max(12, rawMax - rawMin);
  const yMin = rawMin < 0 ? Math.floor(rawMin - spanRaw * 0.14) : 0;
  const yMax = Math.ceil(rawMax + spanRaw * 0.24);
  const yStep = niceStep(yMax - yMin, 5);

  const dLabel = Number.isInteger(d) ? formatSigned(d) : formatFrac(makeFrac(d));
  const eqText = solved.isLinear
    ? `${formatSigned(a)}n = ${formatSigned(S)}`
    : `${dLabel}n² + (${formatSigned(cleanRound(2 * a - d, 2))})n − ${formatSigned(2 * S)} = 0`;

  const showFilter = progress >= 70;
  const highlightList = showFilter ? solved.validN.filter((v) => v <= maxPlotN) : [];

  const stageTitle = preset === 'unknownD'
    ? `a = 5, l = 45, S = 400  →  n = 16, d = 8/3`
    : preset === 'constD0'
      ? `d = 0 linear case: 6n = 30  →  n = 5`
      : solved.validN.length === 2
        ? `Target S = ${formatSigned(S)} hit twice: n = ${solved.validN[0]} and n = ${solved.validN[1]}`
        : solved.validN.length === 1
          ? `Target S = ${formatSigned(S)} hit at n = ${solved.validN[0]}`
          : `No positive integer n gives Sₙ = ${formatSigned(S)} for a = ${formatSigned(a)}, d = ${dLabel}`;

  return (
    <Stage title={stageTitle}>
      <DiscreteApPlot
        terms={series}
        mode="points"
        connectPrimary
        primaryColor="#0f766e"
        negativeColor="#e11d48"
        primaryLabel="Running sum Sₙ"
        targetY={S}
        targetLabel={`Target S = ${formatSigned(S)}`}
        highlightIndices={highlightList}
        xMin={0.3}
        xMax={maxPlotN + 0.7}
        yMin={yMin}
        yMax={yMax}
        xStep={niceXStep(maxPlotN)}
        yStep={yStep}
        left={62}
        right={426}
        top={44}
        bottom={284}
        xLabel="n"
        yLabel="Sₙ"
      />

      {/* Right Side Equation & Root Filtering Readouts */}
      <text x="440" y="56" className="fill-teal-800 text-[10px] font-bold">1. EQUATION FROM Sₙ</text>
      <text x="440" y="75" className="fill-slate-800 text-[9.5px] font-bold">
        a = {formatSigned(a)}, d = {dLabel}, S = {formatSigned(S)}
      </text>
      <text x="440" y="92" className="fill-teal-900 text-[10px] font-bold">
        {eqText}
      </text>
      <text x="440" y="108" className="fill-slate-600 text-[9px] font-medium">
        {solved.isLinear
          ? 'd = 0 reduces quadratic to linear'
          : `Δ = b² − 4ac = ${formatSigned(solved.discriminant)}`}
      </text>

      <line x1="440" y1="120" x2="624" y2="120" stroke="#e2e8f0" strokeWidth="1" />

      <text x="440" y="138" className={solved.validN.length > 0 ? 'fill-amber-800 text-[10px] font-bold' : 'fill-rose-700 text-[10px] font-bold'}>
        2. VALID ROOTS (n ∈ ℕ)
      </text>
      {solved.validN.length > 0 ? (
        <>
          <text x="440" y="158" className="fill-amber-900 text-[12px] font-bold">
            Valid: n = {solved.validN.join(' and n = ')}
          </text>
          {preset === 'unknownD' ? (
            <>
              <text x="440" y="176" className="fill-slate-700 text-[9.5px] font-semibold">
                n(5 + 45)/2 = 400 → n = 16
              </text>
              <text x="440" y="192" className="fill-teal-800 text-[9.5px] font-bold">
                45 = 5 + 15d → d = 8/3
              </text>
            </>
          ) : solved.validN.length === 2 ? (
            <>
              <text x="440" y="176" className="fill-slate-700 text-[9.5px] font-semibold">
                Terms n={solved.validN[0] + 1}..{solved.validN[1]} cancel to 0!
              </text>
              <text x="440" y="192" className="fill-amber-800 text-[9.5px] font-bold">
                Both positive integers are valid
              </text>
            </>
          ) : (
            <>
              <text x="440" y="176" className="fill-slate-700 text-[9.5px] font-semibold">
                S_{solved.validN[0]} = {formatSigned(apSum(a, d, solved.validN[0]))}
              </text>
              <text x="440" y="192" className="fill-teal-800 text-[9.5px] font-bold">
                Matches target S = {formatSigned(S)}
              </text>
            </>
          )}
        </>
      ) : (
        <>
          <text x="440" y="158" className="fill-rose-800 text-[11px] font-bold">
            No valid n ∈ {'{1, 2, 3, ...}'}
          </text>
          <text x="440" y="176" className="fill-slate-700 text-[9.5px] font-medium">
            {solved.status === 'no-real-roots'
              ? 'Δ < 0: Sₙ curve never reaches S'
              : 'Line crosses between integers'}
          </text>
          <text x="440" y="192" className="fill-rose-700 text-[9.5px] font-bold">
            Term count n must be ∈ ℕ
          </text>
        </>
      )}

      <line x1="440" y1="210" x2="624" y2="210" stroke="#e2e8f0" strokeWidth="1" />

      <text x="440" y="228" className={solved.rejectedRoots.length > 0 || solved.status === 'no-real-roots' ? 'fill-rose-700 text-[10px] font-bold' : 'fill-slate-600 text-[10px] font-bold'}>
        3. REJECTED CANDIDATES
      </text>
      {solved.status === 'no-real-roots' ? (
        <>
          <text x="440" y="248" className="fill-rose-800 text-[10px] font-bold">
            No real roots (Δ &lt; 0)
          </text>
          <text x="440" y="264" className="fill-slate-600 text-[9px] font-medium">
            Max Sₙ = {formatSigned(Math.max(...sums))} &lt; {formatSigned(S)}
          </text>
        </>
      ) : solved.rejectedRoots.length > 0 ? (
        solved.rejectedRoots.slice(0, 2).map((rej, idx) => (
          <g key={`rej-${idx}`} transform={`translate(440, ${248 + idx * 25})`}>
            <text x="0" y="0" className="fill-rose-800 text-[10px] font-bold">
              n = {rej.frac ? formatFrac(rej.frac) : cleanRound(rej.value, 2)} rejected
            </text>
            <text x="0" y="12" className="fill-slate-600 text-[8.8px] font-medium">
              {rej.reason === 'non-positive' ? 'Need positive count (n ≥ 1)' : 'Fractional term count invalid'}
            </text>
          </g>
        ))
      ) : (
        <>
          <text x="440" y="248" className="fill-teal-800 text-[10px] font-bold">
            None rejected
          </text>
          <text x="440" y="264" className="fill-slate-600 text-[9px] font-medium">
            All real roots are integers ≥ 1
          </text>
        </>
      )}

      <Caption x={320} y={334} tone={solved.validN.length > 0 ? 'teal' : 'amber'}>
        {preset === 'unknownD'
          ? 'Unknown d needs n > 1 (n = 1 gives no step info); negative root −75/4 is rejected'
          : preset === 'constD0'
            ? 'When d = 0, every term equals a, so Sₙ = a·n (linear equation, not quadratic)'
            : solved.validN.length === 2
              ? `Negative terms cancel positive gains between n = ${solved.validN[0]} and n = ${solved.validN[1]}, hitting S = ${formatSigned(S)} twice`
              : 'Only positive integer roots n ∈ {1, 2, 3, ...} correspond to real AP term counts'}
      </Caption>
    </Stage>
  );
}

export function Sim15SavingsPrizes({ preset = 'birthday', values = {} }) {
  const defaults = preset === 'prizes'
    ? { a: 160, d: -20, n: 7 }
    : preset === 'negative'
      ? { a: 80, d: -20, n: 7 }
      : preset === 'explore'
        ? { a: 100, d: 50, n: 7 }
        : { a: 100, d: 50, n: 21 };

  const a = values.a ?? defaults.a;
  const d = values.d ?? defaults.d;
  const n = Math.max(1, Math.round(values.n ?? defaults.n));
  const progress = values.progress ?? 100;

  const isPrizeMode = preset === 'prizes' || preset === 'negative' || d < 0;
  const terms = apSequence(a, d, n);
  const totalSum = apSum(a, d, n);
  const lastTerm = apTerm(a, d, n);
  const invalidTerms = terms.filter((val) => val <= 0);
  const hasInvalid = invalidTerms.length > 0;

  const visibleCount = progress < 15
    ? 1
    : Math.max(1, Math.min(n, Math.round(1 + (n - 1) * span(progress, 15, 85))));
  const visibleSum = apSum(a, d, visibleCount);
  const signedStep = d > 0 ? `+${formatSigned(d)}` : formatSigned(d);

  const stageTitle = isPrizeMode
    ? hasInvalid
      ? `Invalid prize plan: term drops to ${formatRupees(lastTerm)} (prizes must be > ₹0)`
      : `${n} cash prizes totaling ${formatRupees(totalSum)}: ${formatRupees(a)} down to ${formatRupees(lastTerm)}`
    : `Savings Box: ${formatRupees(a)} first, +${formatRupees(d)}/yr for ${n} yrs → Total ${formatRupees(totalSum)}`;

  // Layout coordinates for left visual stage (x: 20..436, y: 42..298)
  const maxAbs = Math.max(100, ...terms.map((v) => Math.abs(v)));

  return (
    <Stage title={stageTitle}>
      {!isPrizeMode ? (
        /* Piggy Bank + Stacked Coin Columns Mode */
        <g>
          {/* Piggy Bank */}
          <g transform="translate(22, 48)">
            <text x="64" y="18" textAnchor="middle" className="fill-teal-900 text-[10px] font-bold">
              SAVINGS BOX
            </text>

            {/* Coin dropping into slot */}
            <circle cx="64" cy="48" r="10" fill="#fbbf24" stroke="#b45309" strokeWidth="1.8" />
            <text x="64" y="52" textAnchor="middle" className="fill-amber-950 text-[10px] font-bold">₹</text>

            {/* Piggy Bank Illustration */}
            <rect x="44" y="66" width="40" height="5" rx="2.5" fill="#0f172a" />
            <ellipse cx="64" cy="108" rx="40" ry="30" fill="#fda4af" stroke="#be123c" strokeWidth="2" />
            {/* Ear & Snout & Legs */}
            <polygon points="34,84 42,72 48,84" fill="#fb7185" stroke="#be123c" strokeWidth="1.6" />
            <ellipse cx="22" cy="108" rx="8" ry="11" fill="#fb7185" stroke="#be123c" strokeWidth="1.8" />
            <circle cx="42" cy="100" r="2.6" fill="#0f172a" />
            <rect x="40" y="133" width="10" height="12" rx="3" fill="#fb7185" stroke="#be123c" strokeWidth="1.6" />
            <rect x="78" y="133" width="10" height="12" rx="3" fill="#fb7185" stroke="#be123c" strokeWidth="1.6" />
            <path d="M 103 102 Q 114 96 111 108" fill="none" stroke="#be123c" strokeWidth="2" strokeLinecap="round" />

            {/* Cumulative S_n label inside Piggy card */}
            <text x="64" y="166" textAnchor="middle" className="fill-slate-600 text-[9.5px] font-bold">
              Cumulative Total S_{visibleCount}
            </text>
            <text x="64" y="188" textAnchor="middle" className="fill-teal-800 text-[15px] font-bold">
              {formatRupees(visibleSum)}
            </text>
            <text x="64" y="208" textAnchor="middle" className="fill-slate-600 text-[9px] font-medium">
              Year {visibleCount} deposit:
            </text>
            <text x="64" y="222" textAnchor="middle" className="fill-amber-800 text-[10.5px] font-bold">
              a_{visibleCount} = {formatRupees(terms[visibleCount - 1])}
            </text>
          </g>

          {/* Stacked Coin Columns Area */}
          <line x1="154" y1="54" x2="154" y2="280" stroke="#e2e8f0" strokeWidth="1" />
          <g transform="translate(160, 48)">
            <text x="12" y="18" className="fill-slate-700 text-[10px] font-bold">
              DEPOSIT PER YEAR aₖ (Stacked Coins)
            </text>
            <line x1="12" y1="204" x2="260" y2="204" stroke="#334155" strokeWidth="1.5" />

            {terms.map((val, idx) => {
              const colAreaW = 242;
              const colStep = colAreaW / n;
              const colW = Math.min(20, Math.max(7, colStep * 0.68));
              const cx = 15 + colStep * (idx + 0.5);
              const isVisible = idx < visibleCount;
              const barH = Math.max(8, (val / maxAbs) * 144);
              const topY = 204 - barH;
              const coinCount = Math.max(2, Math.min(14, Math.round(barH / 10)));
              const isEdge = idx === 0 || idx === n - 1 || idx === visibleCount - 1;
              const showXTick = n <= 12 || idx === 0 || idx === n - 1 || (idx + 1) % 5 === 0;

              return (
                <g key={`coin-col-${idx}`} opacity={isVisible ? 1 : 0.18}>
                  <rect
                    x={cx - colW / 2}
                    y={topY}
                    width={colW}
                    height={barH}
                    rx="3"
                    fill={idx === visibleCount - 1 ? '#0f766e' : '#f59e0b'}
                    stroke={idx === visibleCount - 1 ? '#115e59' : '#b45309'}
                    strokeWidth="1"
                  />
                  {/* Coin stack horizontal ridges */}
                  {Array.from({ length: coinCount - 1 }, (_, cIdx) => {
                    const lineY = 204 - ((cIdx + 1) / coinCount) * barH;
                    return (
                      <line
                        key={`rg-${idx}-${cIdx}`}
                        x1={cx - colW / 2 + 1}
                        y1={lineY}
                        x2={cx + colW / 2 - 1}
                        y2={lineY}
                        stroke="#fef3c7"
                        strokeWidth="0.9"
                        opacity="0.7"
                      />
                    );
                  })}
                  {isVisible && isEdge && (
                    <text
                      x={Math.min(246, Math.max(24, cx))}
                      y={topY - 5}
                      textAnchor="middle"
                      className="fill-slate-800 text-[8.5px] font-bold"
                    >
                      {formatRupees(val)}
                    </text>
                  )}
                  {showXTick && (
                    <text x={cx} y="218" textAnchor="middle" className="fill-slate-600 text-[8.5px] font-semibold">
                      {idx + 1}
                    </text>
                  )}
                </g>
              );
            })}
            <text x="136" y="230" textAnchor="middle" className="fill-slate-500 text-[8.5px] font-medium">
              Year / Period k (each step +{formatRupees(d)})
            </text>
          </g>
        </g>
      ) : (
        /* Prize Podium / Envelope Stack Mode */
        <g transform="translate(22, 48)">
          <text x="14" y="18" className={hasInvalid ? 'fill-rose-800 text-[10px] font-bold' : 'fill-slate-700 text-[10px] font-bold'}>
            {hasInvalid
              ? `CASH PRIZES (STEP ${signedStep}): NEGATIVE TERMS INVALID`
              : `CASH PRIZES PODIUM (EACH STEP ${signedStep})`}
          </text>
          {hasInvalid && (
            <text x="404" y="18" textAnchor="end" className="fill-rose-700 text-[10px] font-bold">
              Rejected: prize ≤ ₹0
            </text>
          )}

          {/* Zero Baseline */}
          {(() => {
            const baseY = hasInvalid ? 168 : 204;
            const maxPosScale = hasInvalid ? 116 : 148;
            const maxNegScale = 44;
            const areaW = 374;
            const colStep = areaW / n;
            const colW = Math.min(34, Math.max(16, colStep * 0.66));

            return (
              <g>
                <line x1="16" y1={baseY} x2="394" y2={baseY} stroke="#334155" strokeWidth="1.8" />
                <text x="14" y={baseY + 3} textAnchor="end" className="fill-slate-600 text-[8.5px] font-bold">
                  0
                </text>

                {terms.map((val, idx) => {
                  const cx = 18 + colStep * (idx + 0.5);
                  const isVisible = idx < visibleCount;
                  const isNeg = val < 0;
                  const isZero = val === 0;
                  const barH = isZero
                    ? 4
                    : Math.max(10, (Math.abs(val) / maxAbs) * (isNeg ? maxNegScale : maxPosScale));
                  const topY = isNeg ? baseY : baseY - barH;
                  const fill = isNeg ? '#e11d48' : isZero ? '#f59e0b' : idx === 0 ? '#0f766e' : '#14b8a6';
                  const stroke = isNeg ? '#9f1239' : isZero ? '#b45309' : '#0f766e';

                  return (
                    <g key={`prize-${idx}`} opacity={isVisible ? 1 : 0.2}>
                      <rect
                        x={cx - colW / 2}
                        y={topY}
                        width={colW}
                        height={barH}
                        rx="4"
                        fill={fill}
                        stroke={stroke}
                        strokeWidth="1.3"
                      />
                      {/* Envelope flap detail on positive prizes */}
                      {!isNeg && !isZero && barH > 16 && (
                        <path
                          d={`M ${cx - colW / 2 + 2} ${topY + 2} L ${cx} ${topY + 10} L ${cx + colW / 2 - 2} ${topY + 2}`}
                          fill="none"
                          stroke="#ffffff"
                          strokeWidth="1.2"
                          opacity="0.75"
                        />
                      )}
                      {/* Value label */}
                      <text
                        x={cx}
                        y={isNeg ? topY + barH + 11 : topY - 5}
                        textAnchor="middle"
                        className={isNeg || isZero ? 'fill-rose-800 text-[8.5px] font-bold' : 'fill-slate-800 text-[8.5px] font-bold'}
                      >
                        {formatRupees(val)}
                      </text>
                      {/* Prize rank # */}
                      <text
                        x={cx}
                        y={isNeg ? baseY - 6 : baseY + 14}
                        textAnchor="middle"
                        className="fill-slate-600 text-[8.5px] font-bold"
                      >
                        #{idx + 1}
                      </text>
                    </g>
                  );
                })}

              </g>
            );
          })()}
        </g>
      )}

      {/* Right Side Formula & Physical Validity Readouts */}
      <text x="446" y="62" className="fill-teal-800 text-[10px] font-bold">PER-PERIOD vs TOTAL</text>
      <text x="446" y="80" className="fill-slate-800 text-[10px] font-bold">
        First: a = {formatRupees(a)}, Step: d = {signedStep}
      </text>
      <text x="446" y="97" className="fill-teal-900 text-[10.5px] font-bold">
        Last a_{n} = {formatRupees(lastTerm)}
      </text>
      <text x="446" y="113" className="fill-amber-800 text-[10.5px] font-bold">
        Total S_{n} = {formatRupees(totalSum)}
      </text>

      <line x1="446" y1="126" x2="624" y2="126" stroke="#e2e8f0" strokeWidth="1" />

      <text x="446" y="144" className="fill-amber-800 text-[10px] font-bold">SUM FORMULA CHECK</text>
      <text x="446" y="162" className="fill-slate-800 text-[9.5px] font-bold">
        S_{n} = {n}/2 [{formatRupees(a)} + {formatRupees(lastTerm)}]
      </text>
      <text x="446" y="178" className="fill-amber-900 text-[10px] font-bold">
        = {formatRupees(totalSum)}
      </text>
      <text x="446" y="194" className="fill-slate-600 text-[9px] font-medium">
        Count n = {visibleCount}/{n} shown ({formatRupees(visibleSum)})
      </text>

      <line x1="446" y1="208" x2="624" y2="208" stroke="#e2e8f0" strokeWidth="1" />

      <text x="446" y="226" className={hasInvalid ? 'fill-rose-700 text-[10px] font-bold' : 'fill-teal-800 text-[10px] font-bold'}>
        CONTEXT CHECK
      </text>
      {hasInvalid ? (
        <>
          <text x="446" y="244" className="fill-rose-800 text-[10px] font-bold">
            Invalid: {invalidTerms.length} term(s) ≤ ₹0
          </text>
          <text x="446" y="260" className="fill-slate-700 text-[9px] font-medium">
            Need a &gt; {formatRupees(Math.abs((n - 1) * d))} so every
          </text>
          <text x="446" y="272" className="fill-slate-700 text-[9px] font-medium">
            cash prize stays positive
          </text>
        </>
      ) : (
        <>
          <text x="446" y="244" className="fill-teal-800 text-[10px] font-bold">
            Valid: all {n} terms &gt; ₹0
          </text>
          <text x="446" y="261" className="fill-slate-600 text-[9px] font-medium">
            Smallest term = {formatRupees(Math.min(...terms))}
          </text>
        </>
      )}

      <Caption x={320} y={330} tone={hasInvalid ? 'amber' : 'teal'}>
        {hasInvalid
          ? `Algebra gives S_${n} = ${formatRupees(totalSum)}, but negative/zero awards below the ₹0 line cannot be paid`
          : isPrizeMode
            ? `Solve a from S_${n} = n/2[2a + (n−1)d] → a = ${formatRupees(a)}, giving ${formatRupees(a)} down to ${formatRupees(lastTerm)}`
            : `Deposit grows linearly by ${formatRupees(d)}/yr; piggy bank sums all ${n} deposits to ${formatRupees(totalSum)}`}
      </Caption>
    </Stage>
  );
}
