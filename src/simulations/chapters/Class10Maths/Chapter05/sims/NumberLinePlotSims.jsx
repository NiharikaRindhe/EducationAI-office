import { useId } from 'react';
import {
  analyzeDifferences,
  apMeetingIndex,
  apSequence,
  apTerm,
  formatFrac,
  formatRatio,
  formatSigned,
  lerp,
  paren,
  reconstructAp,
  span,
} from '../apMath';
import { Caption, DiscreteApPlot, NumberLineJumps, Stage } from './apKit';

function clampNum(val, min, max) {
  return Math.min(max, Math.max(min, val));
}

const PATTERN_PRESETS = {
  salary: {
    terms: [8000, 8500, 9000, 9500],
    title: 'Salary Steps: ₹8000, ₹8500, ₹9000, ₹9500',
    prefix: '₹',
    verdict: 'AP verified: constant d = +500 (next: ₹10000)',
    caption: 'Every year adds an equal +₹500 step, so the salaries form an AP.',
  },
  squares: {
    terms: [1, 4, 9, 16],
    title: 'Square Tiles: 1, 4, 9, 16',
    prefix: '',
    verdict: 'Not an AP: first unequal gap at a₃ − a₂ (+5 ≠ +3)',
    caption: 'Each new L-shaped tile layer adds 2 more tiles than before (3, 5, 7).',
  },
  doubles: {
    terms: [2, 4, 8, 16],
    title: 'Doubling Blocks: 2, 4, 8, 16',
    prefix: '',
    verdict: 'Not an AP: first unequal gap at a₃ − a₂ (+4 ≠ +2)',
    caption: 'Doubling multiplies by 2, so the additive gaps grow (2, 4, 8) — not an AP.',
  },
  step6: {
    terms: [4, 10, 16, 22],
    title: 'Stepped Rungs: 4, 10, 16, 22',
    prefix: '',
    verdict: 'AP verified: constant d = +6 (next term a₅ = 28)',
    caption: 'Every rung rises by the exact same +6 step, giving a₅ = 22 + 6 = 28.',
  },
};

function renderPatternVisual(preset, cx, k, baseY, progress) {
  const gapHighlight = span(progress, 24, 52);

  if (preset === 'salary') {
    const barW = 68;
    const baseH = 60;
    const stepH = 22;
    const totalH = baseH + k * stepH;
    const topY = baseY - totalH;
    return (
      <g>
        <rect
          x={cx - barW / 2}
          y={baseY - baseH}
          width={barW}
          height={baseH}
          rx="4"
          fill="#e2e8f0"
          stroke="#64748b"
          strokeWidth="1.5"
        />
        <text x={cx} y={baseY - baseH / 2 + 4} textAnchor="middle" className="fill-slate-700 text-[10px] font-bold">
          ₹8000
        </text>
        {Array.from({ length: k }, (_, stepIdx) => {
          const sy = baseY - baseH - (stepIdx + 1) * stepH;
          return (
            <g key={`sal-step-${stepIdx}`}>
              <rect
                x={cx - barW / 2}
                y={sy}
                width={barW}
                height={stepH - 1.5}
                rx="3"
                fill="#ccfbf1"
                stroke="#0f766e"
                strokeWidth="1.5"
              />
              <text x={cx} y={sy + 14} textAnchor="middle" className="fill-teal-900 text-[9px] font-bold">
                +500
              </text>
            </g>
          );
        })}
        <line x1={cx - barW / 2 - 4} y1={topY} x2={cx + barW / 2 + 4} y2={topY} stroke="#0f766e" strokeWidth="2" />
      </g>
    );
  }

  if (preset === 'squares') {
    const side = k + 1;
    const tile = 20;
    const gap = 2;
    const step = tile + gap;
    const gridSize = side * step - gap;
    const startX = cx - gridSize / 2;
    const startY = baseY - gridSize - 4;
    const isMismatchStep = k === 2 && gapHighlight > 0.35;

    return (
      <g>
        {Array.from({ length: side }, (_, r) =>
          Array.from({ length: side }, (__, c) => {
            const isAdded = k > 0 && (r === side - 1 || c === side - 1);
            const fill = !isAdded
              ? '#ccfbf1'
              : isMismatchStep
                ? '#ffe4e6'
                : k === 1
                  ? '#fef3c7'
                  : '#fde68a';
            const stroke = !isAdded
              ? '#0f766e'
              : isMismatchStep
                ? '#e11d48'
                : '#b45309';
            return (
              <rect
                key={`sq-${r}-${c}`}
                x={startX + c * step}
                y={startY + r * step}
                width={tile}
                height={tile}
                rx="3"
                fill={fill}
                stroke={stroke}
                strokeWidth="1.5"
              />
            );
          }),
        )}
        <text x={cx} y={startY - 7} textAnchor="middle" className="fill-slate-600 text-[10px] font-bold">
          {side}×{side}
        </text>
      </g>
    );
  }

  if (preset === 'doubles') {
    const barW = 64;
    const blockCount = Math.pow(2, k + 1);
    const blockH = 8;
    const totalH = blockCount * blockH;
    const prevCount = k === 0 ? 0 : Math.pow(2, k);
    const isMismatchStep = k === 2 && gapHighlight > 0.35;

    return (
      <g>
        {Array.from({ length: blockCount }, (_, idx) => {
          const isExtra = k > 0 && idx >= prevCount;
          const by = baseY - (idx + 1) * blockH;
          const fill = !isExtra ? '#ccfbf1' : isMismatchStep ? '#ffe4e6' : '#fef3c7';
          const stroke = !isExtra ? '#0f766e' : isMismatchStep ? '#e11d48' : '#b45309';
          return (
            <rect
              key={`dbl-${idx}`}
              x={cx - barW / 2}
              y={by}
              width={barW}
              height={blockH - 1.2}
              rx="2"
              fill={fill}
              stroke={stroke}
              strokeWidth="1.2"
            />
          );
        })}
        <text x={cx} y={baseY - totalH - 6} textAnchor="middle" className="fill-slate-600 text-[10px] font-bold">
          {blockCount} blocks
        </text>
      </g>
    );
  }

  // step6: stepped rungs / bars (4, 10, 16, 22)
  const barW = 66;
  const baseH = 24;
  const rungH = 34;
  const topY = baseY - baseH - k * rungH;
  return (
    <g>
      <rect
        x={cx - barW / 2}
        y={baseY - baseH}
        width={barW}
        height={baseH}
        rx="4"
        fill="#e2e8f0"
        stroke="#64748b"
        strokeWidth="1.5"
      />
      <text x={cx} y={baseY - 8} textAnchor="middle" className="fill-slate-700 text-[9px] font-bold">
        base 4
      </text>
      {Array.from({ length: k }, (_, rungIdx) => {
        const ry = baseY - baseH - (rungIdx + 1) * rungH;
        return (
          <g key={`rung-${rungIdx}`}>
            <rect
              x={cx - barW / 2 + 4}
              y={ry}
              width={barW - 8}
              height={rungH - 2}
              rx="3"
              fill="#ccfbf1"
              stroke="#0f766e"
              strokeWidth="1.5"
            />
            <line
              x1={cx - barW / 2 - 2}
              y1={ry + 2}
              x2={cx + barW / 2 + 2}
              y2={ry + 2}
              stroke="#0f766e"
              strokeWidth="3"
              strokeLinecap="round"
            />
            <text x={cx} y={ry + 21} textAnchor="middle" className="fill-teal-900 text-[9px] font-bold">
              +6
            </text>
          </g>
        );
      })}
      <line x1={cx - barW / 2 - 4} y1={topY} x2={cx + barW / 2 + 4} y2={topY} stroke="#0f766e" strokeWidth="1.6" />
    </g>
  );
}

export function Sim01Pattern({ preset = 'salary', values = {} }) {
  const rawId = useId();
  const safeId = rawId.replace(/[^a-zA-Z0-9_-]/g, '');
  const tealArrow = `p1-teal-${safeId}`;
  const roseArrow = `p1-rose-${safeId}`;
  const slateArrow = `p1-slate-${safeId}`;

  const cfg = PATTERN_PRESETS[preset] || PATTERN_PRESETS.salary;
  const progress = values.progress ?? 100;
  const { terms } = cfg;
  const analysis = analyzeDifferences(terms);
  const verdictFade = span(progress, 70, 96);

  const colX = [104, 248, 392, 536];
  const baseY = 240;

  return (
    <Stage title={cfg.title}>
      <defs>
        <marker id={tealArrow} markerWidth="7" markerHeight="7" refX="5.5" refY="3.5" orient="auto">
          <path d="M 0 0.5 L 6 3.5 L 0 6.5 Z" fill="#0f766e" />
        </marker>
        <marker id={roseArrow} markerWidth="7" markerHeight="7" refX="5.5" refY="3.5" orient="auto">
          <path d="M 0 0.5 L 6 3.5 L 0 6.5 Z" fill="#e11d48" />
        </marker>
        <marker id={slateArrow} markerWidth="7" markerHeight="7" refX="5.5" refY="3.5" orient="auto">
          <path d="M 0 0.5 L 6 3.5 L 0 6.5 Z" fill="#64748b" />
        </marker>
      </defs>

      <line x1="48" y1={baseY} x2="592" y2={baseY} stroke="#cbd5e1" strokeWidth="1.5" />

      {analysis.diffs.map((diff, idx) => {
        const arrowFade = span(progress, 12 + idx * 13, 28 + idx * 13);
        if (arrowFade <= 0) return null;

        const x1 = colX[idx] + 18;
        const x2 = colX[idx + 1] - 18;
        const midX = (x1 + x2) / 2;
        const isFirstMismatch = !analysis.isAp && idx === analysis.firstMismatchIndex;
        const isAfterMismatch = !analysis.isAp && idx > analysis.firstMismatchIndex;

        const stroke = isFirstMismatch ? '#e11d48' : isAfterMismatch ? '#64748b' : '#0f766e';
        const markerId = isFirstMismatch ? roseArrow : isAfterMismatch ? slateArrow : tealArrow;
        const diffLabel = `${diff >= 0 ? '+' : ''}${formatSigned(diff)}`;
        const tag = isFirstMismatch ? `${diffLabel} ≠ +${formatSigned(analysis.diffs[0])}` : diffLabel;

        return (
          <g key={`diff-arc-${idx}`} opacity={arrowFade}>
            <path
              d={`M ${x1} 86 Q ${midX} 48 ${x2} 86`}
              fill="none"
              stroke={stroke}
              strokeWidth={isFirstMismatch ? 2.6 : 2}
              markerEnd={`url(#${markerId})`}
            />
            <text
              x={midX}
              y={54}
              textAnchor="middle"
              fill={isFirstMismatch ? '#9f1239' : isAfterMismatch ? '#334155' : '#0f766e'}
              className="text-[10.5px] font-bold"
              style={{ paintOrder: 'stroke', stroke: '#ffffff', strokeWidth: 3 }}
            >
              {tag}
            </text>
          </g>
        );
      })}

      {terms.map((val, idx) => {
        const cx = colX[idx];
        const isMismatchTerm = !analysis.isAp && idx === analysis.firstMismatchIndex + 1 && progress >= 50;
        return (
          <g key={`term-col-${idx}`}>
            {renderPatternVisual(preset, cx, idx, baseY, progress)}
            <text x={cx} y={260} textAnchor="middle" className="fill-slate-500 text-[9.5px] font-bold">
              a{idx + 1}
            </text>
            <text
              x={cx}
              y={276}
              textAnchor="middle"
              className={isMismatchTerm ? 'fill-rose-700 text-[12px] font-bold' : 'fill-slate-900 text-[12px] font-bold'}
            >
              {cfg.prefix}{formatSigned(val)}
            </text>
          </g>
        );
      })}

      <line x1="64" y1="289" x2="576" y2="289" stroke="#e2e8f0" strokeWidth="1" />
      <text
        x={320}
        y={311}
        textAnchor="middle"
        opacity={verdictFade}
        className={analysis.isAp ? 'fill-teal-800 text-[11.5px] font-bold' : 'fill-rose-700 text-[11.5px] font-bold'}
      >
        {cfg.verdict}
      </text>

      <Caption x={320} y={338} tone={analysis.isAp ? 'teal' : 'amber'}>
        {cfg.caption}
      </Caption>
    </Stage>
  );
}

export function Sim02NumberLine({ preset = 'dec', values = {} }) {
  const a = values.a ?? (preset === 'const' ? 2 : preset === 'half' ? -1 : 6);
  const d = values.d ?? (preset === 'const' ? 0 : preset === 'half' ? 0.5 : -3);
  const count = clampNum(Math.round(values.count ?? 4), 2, 6);
  const progress = values.progress ?? 100;

  const terms = apSequence(a, d, count);
  const totalJumps = count - 1;
  const visibleJumps = totalJumps * span(progress, 10, 88);
  const revealedCount = 1 + Math.floor(visibleJumps + 1e-6);

  const isZero = Math.abs(d) <= 1e-9;
  const isPos = d > 1e-9;
  const minT = Math.min(...terms);
  const maxT = Math.max(...terms);

  let customXMin;
  let customXMax;
  if (isZero) {
    customXMin = Math.min(0, Math.floor(a)) - 2;
    customXMax = Math.max(0, Math.ceil(a)) + 3;
  } else if (Math.abs(d) <= 1) {
    if (minT >= -1.5 && maxT <= 1.5) {
      customXMin = -2;
      customXMax = 2;
    } else {
      const pad = Math.max(1.2, (maxT - minT) * 0.25);
      customXMin = Math.floor(minT - pad);
      customXMax = Math.ceil(maxT + pad);
    }
  }

  const dLabel = `${d > 0 ? '+' : ''}${formatRatio(d)}`;
  const dirText = isZero ? 'Zero ●' : isPos ? 'Right →' : 'Left ←';
  const dirClass = isZero ? 'fill-indigo-700' : isPos ? 'fill-teal-800' : 'fill-rose-700';

  const cardW = 78;
  const cardGap = 12;
  const stripW = count * cardW + (count - 1) * cardGap;
  const stripLeft = 320 - stripW / 2;

  const lastVal = terms[terms.length - 1];
  const detailNote = isZero
    ? `d = 0 (jump size |d| = 0) → all ${count} terms stay at ${formatRatio(a)}`
    : `Direction: ${isPos ? 'forward (+)' : 'backward (−)'} · Step size |d| = ${formatRatio(Math.abs(d))} · Stops at a${count} = ${formatRatio(lastVal)}`;

  return (
    <Stage title="AP Number Line Builder: a, a + d, a + 2d, ...">
      <text x={120} y={56} textAnchor="middle" className="fill-teal-800 text-[11px] font-bold">
        Start: a₁ = {formatRatio(a)}
      </text>
      <text x={320} y={56} textAnchor="middle" className={`${dirClass} text-[11px] font-bold`}>
        d = {dLabel} ({dirText})
      </text>
      <text x={520} y={56} textAnchor="middle" className="fill-slate-700 text-[11px] font-bold">
        Finite AP: n = {count}
      </text>
      <line x1="52" y1="68" x2="588" y2="68" stroke="#e2e8f0" strokeWidth="1" />

      <NumberLineJumps
        a={a}
        d={d}
        count={count}
        visibleJumps={visibleJumps}
        xMin={customXMin}
        xMax={customXMax}
        y={170}
        arcHeight={42}
        formatValue={formatRatio}
      />

      {terms.map((val, idx) => {
        const cx = stripLeft + idx * (cardW + cardGap) + cardW / 2;
        const shown = idx < revealedCount;
        return (
          <g key={`seq-card-${idx}`} opacity={shown ? 1 : 0.35}>
            <text
              x={cx}
              y={254}
              textAnchor="middle"
              className={shown && idx === 0 ? 'fill-teal-700 text-[9.5px] font-bold' : 'fill-slate-500 text-[9.5px] font-bold'}
            >
              a{idx + 1}
            </text>
            <text
              x={cx}
              y={272}
              textAnchor="middle"
              className={shown && idx === 0 ? 'fill-teal-900 text-[12px] font-bold' : 'fill-slate-900 text-[12px] font-bold'}
            >
              {shown ? formatRatio(val) : '?'}
            </text>
          </g>
        );
      })}

      <line x1="52" y1="286" x2="588" y2="286" stroke="#e2e8f0" strokeWidth="1" />
      <text
        x={320}
        y={308}
        textAnchor="middle"
        opacity={span(progress, 30, 95)}
        className="fill-slate-700 text-[10.5px] font-semibold"
      >
        {detailNote}
      </text>

      <Caption x={320} y={338} tone={isZero ? 'slate' : isPos ? 'teal' : 'amber'}>
        Signed d sets jump direction (+ right, − left, 0 stay); |d| sets jump length.
      </Caption>
    </Stage>
  );
}

export function Sim04NthTerm({ preset = 'inc', values = {} }) {
  const rawId = useId();
  const safeId = rawId.replace(/[^a-zA-Z0-9_-]/g, '');
  const contArrowId = `nth-cont-${safeId}`;

  const a = values.a ?? (preset === 'dec' ? 10 : preset === 'first' ? 4 : 2);
  const d = values.d ?? (preset === 'dec' ? -3 : preset === 'first' ? 3 : 5);
  const n = clampNum(Math.round(values.n ?? (preset === 'dec' ? 30 : preset === 'first' ? 1 : 10)), 1, 30);
  const progress = values.progress ?? 100;

  const an = apTerm(a, d, n);
  const totalJumps = n - 1;
  const jumpsShownFloat = totalJumps * span(progress, 10, 82);
  const landReveal = span(progress, 82, 100);
  const showAllMarkersInline = n <= 6 && Math.abs(d) > 0;

  const lineCount = Math.min(n, 10);
  const lineTerms = apSequence(a, d, lineCount);
  const minAll = Math.min(a, an, ...lineTerms);
  const maxAll = Math.max(a, an, ...lineTerms);
  const spanAll = Math.max(1, maxAll - minAll);
  const pad = Math.max(2, Math.abs(d) * 0.8, spanAll * 0.12);

  let xMin;
  let xMax;
  if (n === 1) {
    xMin = a - 4;
    xMax = a + 4;
  } else if (n > 10 || minAll > 4 || maxAll < -4) {
    xMin = Math.floor(minAll - pad);
    xMax = Math.ceil(maxAll + pad);
  } else {
    xMin = Math.floor(Math.min(0, minAll) - pad);
    xMax = Math.ceil(Math.max(0, maxAll) + pad);
  }

  const safeDomainSpan = Math.max(1, xMax - xMin);
  const pxPerStep = (536 * Math.abs(d)) / safeDomainSpan;
  const useBuiltInMarkers = showAllMarkersInline && pxPerStep >= 34;

  const isNeg = d < 0;
  const isZeroDiff = Math.abs(d) <= 1e-9;
  const jumpColor = isZeroDiff ? '#4338ca' : isNeg ? '#e11d48' : '#0f766e';
  const counterLabel = `Jump counter: n − 1 = ${totalJumps} ${totalJumps === 1 ? 'jump' : 'jumps'}`;
  const formulaLine = `a${n} = ${formatSigned(a)} + (${n} − 1) × ${paren(d)} = ${formatSigned(a)} + ${paren(totalJumps * d)} = ${formatSigned(an)}`;

  return (
    <Stage title="Nth-Term Jump Machine: aₙ = a + (n − 1)d">
      <defs>
        <marker id={contArrowId} markerWidth="7" markerHeight="7" refX="5.5" refY="3.5" orient="auto">
          <path d="M 0 0.5 L 6 3.5 L 0 6.5 Z" fill={jumpColor} />
        </marker>
      </defs>

      <text x={115} y={56} textAnchor="middle" className="fill-teal-800 text-[11px] font-bold">
        Start: a₁ = {formatSigned(a)}
      </text>
      <text
        x={320}
        y={56}
        textAnchor="middle"
        className={totalJumps === 0 ? 'fill-indigo-700 text-[11px] font-bold' : 'fill-amber-800 text-[11px] font-bold'}
      >
        {counterLabel}
      </text>
      <text x={525} y={56} textAnchor="middle" className="fill-amber-800 text-[11px] font-bold">
        a{n} = {landReveal > 0.25 || totalJumps === 0 ? formatSigned(an) : '?'}
      </text>
      <line x1="48" y1="68" x2="592" y2="68" stroke="#e2e8f0" strokeWidth="1" />

      {n === 1 && (
        <text x={320} y={92} textAnchor="middle" className="fill-indigo-700 text-[10.5px] font-bold">
          n = 1 → (1 − 1) = 0 jumps: stay right at a₁ = {formatSigned(a)}
        </text>
      )}

      {n > 10 && (
        <text
          x={320}
          y={92}
          textAnchor="middle"
          opacity={span(progress, 25, 85)}
          className={isNeg ? 'fill-rose-700 text-[10.5px] font-bold' : 'fill-teal-800 text-[10.5px] font-bold'}
        >
          Direct jump: {totalJumps} × {paren(d)} = {formatSigned(totalJumps * d)} from a₁
        </text>
      )}

      <NumberLineJumps
        a={a}
        d={d}
        count={lineCount}
        visibleJumps={Math.min(lineCount - 1, jumpsShownFloat)}
        xMin={xMin}
        xMax={xMax}
        y={178}
        arcHeight={n > 10 ? 30 : 40}
        showJumpLabels={useBuiltInMarkers || (n <= 10 && pxPerStep >= 32)}
        showTermMarkers={useBuiltInMarkers}
        highlightIndex={landReveal > 0.4 || n === 1 ? n : null}
      >
        {({ X, y, terms }) => {
          if (useBuiltInMarkers) return null;

          const startX = X(a);
          const endX = X(an);
          const midTermIndex = n <= 10 ? Math.floor(n / 2) : 9;
          const midVal = terms[midTermIndex] ?? apTerm(a, d, midTermIndex + 1);
          const midX = X(midVal);

          const contProgress = n > 10 ? span(jumpsShownFloat, 9, totalJumps) : 0;
          const tailStartVal = terms[terms.length - 1];
          const tailStartX = X(tailStartVal);
          const curEndX = lerp(tailStartX, endX, contProgress);
          const contMidX = (tailStartX + curEndX) / 2;
          const remainingJumps = n - 10;

          const closeEnds = Math.abs(endX - startX) < 76;
          const showMidLabel =
            !isZeroDiff &&
            n > 2 &&
            Math.abs(midX - startX) > 68 &&
            Math.abs(midX - endX) > 68 &&
            jumpsShownFloat >= midTermIndex;

          const targetVisible = n === 1 || jumpsShownFloat >= totalJumps - 0.15;

          return (
            <g>
              {n > 10 && contProgress > 0.05 && (
                <g opacity={0.3 + 0.7 * contProgress}>
                  <path
                    d={`M ${tailStartX} ${y - 4} Q ${contMidX} ${y - 44} ${curEndX} ${y - 5}`}
                    fill="none"
                    stroke={jumpColor}
                    strokeWidth="2.2"
                    strokeDasharray="6 4"
                    markerEnd={contProgress > 0.75 ? `url(#${contArrowId})` : undefined}
                  />
                  {contProgress > 0.55 && Math.abs(curEndX - tailStartX) > 48 && (
                    <text x={contMidX} y={y - 31} textAnchor="middle" fill={jumpColor} className="text-[10px] font-bold">
                      +{remainingJumps}×{paren(d)}
                    </text>
                  )}
                </g>
              )}

              {terms.map((val, idx) => {
                const visible = idx === 0 || idx <= Math.ceil(jumpsShownFloat);
                if (!visible) return null;
                const isLast = n <= 10 && idx === n - 1;
                return (
                  <circle
                    key={`nth-dot-${idx}`}
                    cx={X(val)}
                    cy={y}
                    r={idx === 0 || isLast ? 5.2 : 3.6}
                    fill={isLast ? '#b45309' : idx === 0 ? '#0f766e' : '#475569'}
                    stroke="#ffffff"
                    strokeWidth="1.5"
                  />
                );
              })}

              <text x={startX} y={y + 35} textAnchor="middle" className="fill-teal-800 text-[10px] font-bold">
                a₁ = {formatSigned(a)}
              </text>

              {showMidLabel && (
                <text x={midX} y={y + 49} textAnchor="middle" className="fill-slate-700 text-[10px] font-bold">
                  a{midTermIndex + 1} = {formatSigned(midVal)}
                </text>
              )}

              {n > 1 && targetVisible && (
                <g>
                  <circle cx={endX} cy={y} r="9" fill="none" stroke="#b45309" strokeWidth="2" />
                  <circle cx={endX} cy={y} r="5.5" fill="#b45309" stroke="#ffffff" strokeWidth="1.6" />
                  <text
                    x={clampNum(endX, 66, 574)}
                    y={y + (closeEnds ? 50 : 35)}
                    textAnchor="middle"
                    className="fill-amber-800 text-[10px] font-bold"
                  >
                    a{n} = {formatSigned(an)}
                  </text>
                </g>
              )}
            </g>
          );
        }}
      </NumberLineJumps>

      <line x1="56" y1="250" x2="584" y2="250" stroke="#e2e8f0" strokeWidth="1" />
      <text x="320" y="272" textAnchor="middle" className="fill-slate-500 text-[10.5px] font-bold">
        General Term Formula:  aₙ = a + (n − 1)d
      </text>
      <text x="320" y="297" textAnchor="middle" className="fill-slate-900 text-[13px] font-bold">
        {formulaLine}
      </text>

      <Caption x={320} y={338} tone={n === 1 ? 'slate' : 'teal'}>
        {n === 1
          ? 'At n = 1, (n − 1) = 0 jumps — the first term needs zero steps of d.'
          : 'Count n − 1 steps of d from a₁, or jump directly with a + (n − 1)d.'}
      </Caption>
    </Stage>
  );
}

export function Sim06Reconstruct({ preset = 'worked', values = {} }) {
  const i = Math.round(values.i ?? (preset === 'ex31' ? 11 : preset === 'sameIdx' ? 4 : 3));
  const j = Math.round(values.j ?? (preset === 'ex31' ? 16 : preset === 'sameIdx' ? 4 : 7));
  const ai = values.ai ?? (preset === 'ex31' ? 38 : preset === 'sameIdx' ? 7 : 5);
  const aj = values.aj ?? (preset === 'ex31' ? 73 : preset === 'sameIdx' ? 12 : preset === 'explore' ? 13 : 9);
  const progress = values.progress ?? 100;

  const res = reconstructAp(i, ai, j, aj);
  const diffReveal = span(progress, 20, 60);
  const seqReveal = span(progress, 65, 100);

  const maxPlotN = res.valid ? Math.max(i, j, preset === 'ex31' ? 16 : 8) + 1 : Math.max(8, i + 3);
  const fullSeq = res.valid ? apSequence(res.a, res.d, maxPlotN) : [];
  const yPool = res.valid ? [...fullSeq, ai, aj] : [ai, aj, 0];
  const yPad = Math.max(2, (Math.max(...yPool) - Math.min(...yPool)) * 0.18);
  const domainYMin = Math.floor(Math.min(...yPool) - yPad);
  const domainYMax = Math.ceil(Math.max(...yPool) + (res.duplicate ? Math.max(4, yPad * 2.2) : yPad));

  const plotTerms = res.valid
    ? seqReveal > 0.45
      ? fullSeq
      : [
          { n: i, y: ai },
          { n: j, y: aj },
        ]
    : [{ n: i, y: ai }];

  const secondaryTerms = res.duplicate && res.conflict ? [{ n: j, y: aj }] : [];

  return (
    <Stage title="Reconstruct the AP: d = (aⱼ − aᵢ) / (j − i)">
      <DiscreteApPlot
        terms={plotTerms}
        secondaryTerms={secondaryTerms}
        connectPrimary={res.valid && seqReveal > 0.45}
        highlightIndices={res.valid ? [i, j] : [i]}
        xMin={0.2}
        xMax={maxPlotN + 0.6}
        yMin={domainYMin}
        yMax={domainYMax}
        left={56}
        right={416}
        top={52}
        bottom={296}
        xLabel="index n"
        yLabel="term aₙ"
      >
        {({ X, Y, frame, clipId }) => {
          const xi = X(i);
          const yi = Y(ai);
          const xj = X(j);
          const yj = Y(aj);

          if (res.duplicate) {
            const fanColor = '#94a3b8';
            return (
              <g clipPath={`url(#${clipId})`}>
                <line
                  x1={xi}
                  y1={frame.top + 8}
                  x2={xi}
                  y2={frame.bottom - 8}
                  stroke="#e11d48"
                  strokeWidth="2"
                  strokeDasharray="5 4"
                />
                {!res.conflict && (
                  <g opacity="0.65">
                    <line x1={frame.left} y1={Y(ai - (i - 1) * 2)} x2={frame.right} y2={Y(ai + (maxPlotN - i) * 2)} stroke={fanColor} strokeWidth="1.5" strokeDasharray="4 4" />
                    <line x1={frame.left} y1={Y(ai + (i - 1) * 1.5)} x2={frame.right} y2={Y(ai - (maxPlotN - i) * 1.5)} stroke={fanColor} strokeWidth="1.5" strokeDasharray="4 4" />
                  </g>
                )}
                <circle cx={xi} cy={yi} r="9" fill="none" stroke="#e11d48" strokeWidth="2.2" />
                {res.conflict && <circle cx={xj} cy={yj} r="9" fill="none" stroke="#e11d48" strokeWidth="2.2" />}
                <text
                  x={(frame.left + frame.right) / 2}
                  y={frame.top + 22}
                  textAnchor="middle"
                  className="fill-rose-700 text-[10.5px] font-bold"
                  style={{ paintOrder: 'stroke', stroke: '#ffffff', strokeWidth: 3 }}
                >
                  {res.conflict ? `Conflict at n = ${i}: ${formatSigned(ai)} vs ${formatSigned(aj)}` : `Same index i = j = ${i}: d is not fixed`}
                </text>
              </g>
            );
          }

          const cornerX = xj;
          const cornerY = yi;
          const sameY = Math.abs(yi - yj) < 4;
          const horizLabelY = yi >= yj ? yi + 14 : yi - 8;
          const vertLabelX = cornerX + 8 <= frame.right - 68 ? cornerX + 8 : cornerX - 8;
          const vertAnchor = cornerX + 8 <= frame.right - 68 ? 'start' : 'end';

          return (
            <g>
              {diffReveal > 0.05 && (
                <g opacity={diffReveal}>
                  <line x1={xi} y1={yi} x2={xj} y2={yj} stroke="#64748b" strokeWidth="1.4" strokeDasharray="4 3" />
                  <line x1={xi} y1={yi} x2={cornerX} y2={cornerY} stroke="#0f766e" strokeWidth="2.4" />
                  <line x1={cornerX} y1={yi - 4} x2={cornerX} y2={yi + 4} stroke="#0f766e" strokeWidth="2" />
                  <text
                    x={clampNum((xi + cornerX) / 2, frame.left + 40, frame.right - 40)}
                    y={clampNum(horizLabelY, frame.top + 16, frame.bottom - 8)}
                    textAnchor="middle"
                    className="fill-teal-800 text-[10px] font-bold"
                  >
                    j − i = {res.indexDiff}
                  </text>

                  {!sameY && (
                    <line x1={cornerX} y1={cornerY} x2={xj} y2={yj} stroke="#b45309" strokeWidth="2.4" />
                  )}
                  <text
                    x={clampNum(vertLabelX, frame.left + 12, frame.right - 12)}
                    y={clampNum((cornerY + yj) / 2 + (sameY ? -12 : 3), frame.top + 16, frame.bottom - 10)}
                    textAnchor={vertAnchor}
                    className="fill-amber-800 text-[10px] font-bold"
                  >
                    a{j} − a{i} = {formatSigned(res.valueDiff)}
                  </text>
                </g>
              )}

              <circle cx={xi} cy={yi} r="8.5" fill="none" stroke="#0f766e" strokeWidth="2" />
              <circle cx={xj} cy={yj} r="8.5" fill="none" stroke="#b45309" strokeWidth="2" />

              <text
                x={clampNum(xi, frame.left + 32, frame.right - 32)}
                y={clampNum(yi - 13, frame.top + 14, frame.bottom - 12)}
                textAnchor="middle"
                className="fill-teal-900 text-[10px] font-bold"
              >
                ({i}, {formatSigned(ai)})
              </text>
              <text
                x={clampNum(xj, frame.left + 34, frame.right - 34)}
                y={clampNum(yj - 13, frame.top + 14, frame.bottom - 12)}
                textAnchor="middle"
                className="fill-amber-900 text-[10px] font-bold"
              >
                ({j}, {formatSigned(aj)})
              </text>

              {seqReveal > 0.5 && (
                <text
                  x={clampNum(X(1) + 6, frame.left + 36, frame.right - 44)}
                  y={clampNum(Y(res.a) - 12, frame.top + 14, frame.bottom - 10)}
                  textAnchor="middle"
                  className="fill-indigo-800 text-[10px] font-bold"
                >
                  a₁ = {formatFrac(res.aFrac)}
                </text>
              )}
            </g>
          );
        }}
      </DiscreteApPlot>

      {/* Right-hand algebraic reconstruction readouts */}
      <text x="434" y="64" className="fill-slate-500 text-[10px] font-bold">1. CLUE EQUATIONS</text>
      <text x="434" y="84" className="fill-teal-900 text-[11px] font-bold">
        a{i} = a + {i - 1}d = {formatSigned(ai)}
      </text>
      <text x="434" y="103" className="fill-amber-900 text-[11px] font-bold">
        a{j} = a + {j - 1}d = {formatSigned(aj)}
      </text>

      <line x1="434" y1="120" x2="622" y2="120" stroke="#e2e8f0" strokeWidth="1" />

      <g opacity={res.duplicate || diffReveal > 0.05 ? 1 : 0.4}>
        <text x="434" y="140" className={res.duplicate ? 'fill-rose-700 text-[10px] font-bold' : 'fill-teal-800 text-[10px] font-bold'}>
          2. SUBTRACT TO FIND d
        </text>
        {res.valid ? (
          <>
            <text x="434" y="160" className="fill-slate-800 text-[11px] font-bold">
              ({j} − {i})d = {formatSigned(aj)} − {paren(ai)} = {formatSigned(res.valueDiff)}
            </text>
            <text x="434" y="180" className="fill-teal-900 text-[12px] font-bold">
              d = {formatSigned(res.valueDiff)} / {res.indexDiff} = {formatFrac(res.dFrac)}
            </text>
          </>
        ) : (
          <>
            <text x="434" y="160" className="fill-rose-900 text-[11px] font-bold">
              j − i = {j} − {i} = 0
            </text>
            <text x="434" y="180" className="fill-rose-700 text-[10px] font-bold">
              Cannot divide by 0 (need i ≠ j)
            </text>
          </>
        )}
      </g>

      <line x1="434" y1="198" x2="622" y2="198" stroke="#e2e8f0" strokeWidth="1" />

      <g opacity={res.duplicate || seqReveal > 0.15 ? 1 : 0.4}>
        <text x="434" y="218" className={res.duplicate ? 'fill-slate-500 text-[10px] font-bold' : 'fill-indigo-800 text-[10px] font-bold'}>
          3. RECOVER FIRST TERM a
        </text>
        {res.valid ? (
          <>
            <text x="434" y="238" className="fill-slate-800 text-[11px] font-bold">
              a = a{i} − ({i - 1})d
            </text>
            <text x="434" y="258" className="fill-indigo-900 text-[12px] font-bold">
              a = {formatFrac(res.aFrac)}
            </text>
            <text x="434" y="278" className="fill-slate-700 text-[10px] font-bold">
              {preset === 'ex31'
                ? `a₃₁ = −32 + 30(7) = ${formatSigned(apTerm(res.a, res.d, 31))}`
                : `Verify a${j} = ${formatSigned(apTerm(res.a, res.d, j))} ✓`}
            </text>
          </>
        ) : (
          <>
            <text x="434" y="242" className="fill-slate-700 text-[10px] font-bold">
              {res.conflict
                ? 'One index cannot hold two values.'
                : 'One clue leaves d completely free.'}
            </text>
            <text x="434" y="262" className="fill-slate-600 text-[10px] font-bold">
              Pick i ≠ j to fix a and d.
            </text>
          </>
        )}
      </g>

      <Caption x={320} y={338} tone={res.duplicate ? 'amber' : 'teal'}>
        {res.duplicate
          ? 'Duplicate index gives j − i = 0; two distinct term indices are required.'
          : 'Index gap (j − i) and value gap (aⱼ − aᵢ) fix d, then back-substitute for a.'}
      </Caption>
    </Stage>
  );
}

export function Sim09Race({ preset = 'meet13', values = {} }) {
  const a1 = values.a1 ?? (preset === 'sameD' ? 120 : preset === 'nonInt' ? 10 : preset === 'explore' ? 20 : 63);
  const d1 = values.d1 ?? (preset === 'sameD' ? 5 : 2);
  const a2 = values.a2 ?? (preset === 'sameD' ? 20 : preset === 'explore' ? 4 : 3);
  const d2 = values.d2 ?? (preset === 'sameD' ? 5 : preset === 'nonInt' ? 5 : preset === 'explore' ? 4 : 7);
  const baseNMax = values.nMax ?? (preset === 'nonInt' ? 10 : preset === 'meet13' ? 16 : 14);
  const progress = values.progress ?? 100;

  const meeting = apMeetingIndex(a1, d1, a2, d2);
  const targetN = meeting.meets && meeting.n <= 24 ? Math.max(baseNMax, meeting.n + 2) : baseNMax;
  const visibleCount = Math.max(2, Math.round(lerp(2, targetN, span(progress, 0, 80))));
  const matchReveal = span(progress, 80, 100);

  const fullSeq1 = apSequence(a1, d1, targetN);
  const fullSeq2 = apSequence(a2, d2, targetN);
  const allY = [...fullSeq1, ...fullSeq2];
  const yPad = Math.max(4, (Math.max(...allY) - Math.min(...allY)) * 0.14);
  const domainYMin = Math.floor(Math.min(...allY) - yPad);
  const domainYMax = Math.ceil(Math.max(...allY) + yPad);

  const seq1 = apSequence(a1, d1, visibleCount);
  const seq2 = apSequence(a2, d2, visibleCount);

  const highlightIndices =
    meeting.status === 'meet' && matchReveal > 0.35 && meeting.n <= visibleCount
      ? [meeting.n]
      : [];

  const nFloor = meeting.nExact !== null ? Math.floor(meeting.nExact) : null;
  const nCeil = meeting.nExact !== null ? Math.ceil(meeting.nExact) : null;

  let statusTitle = 'Two Progressions Race: a₁ + (n − 1)d₁ = a₂ + (n − 1)d₂';
  if (preset === 'meet13') statusTitle = 'Two Progressions Meet at n = 13 (Term 87)';
  else if (preset === 'sameD') statusTitle = 'Equal Common Difference (d₁ = d₂ = 5): Constant Gap 100';
  else if (preset === 'nonInt') statusTitle = 'Non-Integer Crossing: Lines Cross, Discrete Terms Never Match';

  return (
    <Stage title={statusTitle}>
      <DiscreteApPlot
        terms={seq1}
        secondaryTerms={seq2}
        connectPrimary
        secondaryMode="line"
        primaryColor="#0f766e"
        secondaryColor="#b45309"
        primaryLabel="AP₁"
        secondaryLabel="AP₂"
        highlightIndices={highlightIndices}
        xMin={0.4}
        xMax={targetN + 0.6}
        yMin={domainYMin}
        yMax={domainYMax}
        left={58}
        right={416}
        top={52}
        bottom={296}
        xLabel="index n"
        yLabel="value"
      >
        {({ X, Y, frame, clipId }) => (
          <g clipPath={`url(#${clipId})`}>
            {meeting.status === 'meet' && matchReveal > 0.35 && meeting.n <= visibleCount && (() => {
              const badgeX = clampNum(X(meeting.n) - 52, frame.left + 8, frame.right - 112);
              const badgeY = clampNum(Y(meeting.term) - 34, frame.top + 10, frame.bottom - 34);
              return (
                <g opacity={matchReveal}>
                  <line
                    x1={X(meeting.n)}
                    y1={frame.top + 8}
                    x2={X(meeting.n)}
                    y2={frame.bottom - 4}
                    stroke="#0f766e"
                    strokeWidth="1.5"
                    strokeDasharray="4 3"
                  />
                  <circle cx={X(meeting.n)} cy={Y(meeting.term)} r="10" fill="none" stroke="#0f766e" strokeWidth="2.4" />
                  <text
                    x={badgeX + 52}
                    y={badgeY + 14}
                    textAnchor="middle"
                    className="fill-teal-900 text-[10.5px] font-bold"
                    style={{ paintOrder: 'stroke', stroke: '#ffffff', strokeWidth: 3 }}
                  >
                    n = {meeting.n} ({formatSigned(meeting.term)})
                  </text>
                </g>
              );
            })()}

            {meeting.status === 'parallel' && (() => {
              const secondSample = Math.min(visibleCount, targetN - 1);
              const samples = secondSample >= 6 ? [2, secondSample] : [2];
              return (
                <g>
                  {samples.map((sampleN) => {
                    const sx = X(sampleN);
                    const yTop = Y(apTerm(a1, d1, sampleN));
                    const yBot = Y(apTerm(a2, d2, sampleN));
                    const midY = (yTop + yBot) / 2;
                    return (
                      <g key={`gap-${sampleN}`}>
                        <line x1={sx} y1={yTop + 4} x2={sx} y2={yBot - 4} stroke="#4338ca" strokeWidth="1.8" strokeDasharray="3 3" />
                        <text
                          x={Math.min(frame.right - 28, sx + 8)}
                          y={midY + 3.5}
                          textAnchor="start"
                          className="fill-indigo-900 text-[9.5px] font-bold"
                          style={{ paintOrder: 'stroke', stroke: '#ffffff', strokeWidth: 3 }}
                        >
                          Δ = {Math.abs(meeting.separation)}
                        </text>
                      </g>
                    );
                  })}
                </g>
              );
            })()}

            {meeting.status === 'non-integer' && matchReveal > 0.25 && meeting.nExact >= 1 && meeting.nExact <= visibleCount && (() => {
              const badgeX = clampNum(X(meeting.nExact) + 12, frame.left + 10, frame.right - 134);
              const badgeY = clampNum(Y(meeting.term) - 12, frame.top + 12, frame.bottom - 28);
              return (
                <g opacity={matchReveal}>
                  {[nFloor, nCeil].map((idxN) => (
                    <line
                      key={`near-${idxN}`}
                      x1={X(idxN)}
                      y1={frame.top + 14}
                      x2={X(idxN)}
                      y2={frame.bottom - 6}
                      stroke="#94a3b8"
                      strokeWidth="1.2"
                      strokeDasharray="3 3"
                    />
                  ))}
                  <circle cx={X(meeting.nExact)} cy={Y(meeting.term)} r="8" fill="#ffe4e6" stroke="#e11d48" strokeWidth="2" />
                  <line x1={X(meeting.nExact) - 4} y1={Y(meeting.term) - 4} x2={X(meeting.nExact) + 4} y2={Y(meeting.term) + 4} stroke="#e11d48" strokeWidth="2" />
                  <line x1={X(meeting.nExact) + 4} y1={Y(meeting.term) - 4} x2={X(meeting.nExact) - 4} y2={Y(meeting.term) + 4} stroke="#e11d48" strokeWidth="2" />
                  <text
                    x={badgeX + 62}
                    y={badgeY + 14}
                    textAnchor="middle"
                    className="fill-rose-800 text-[10px] font-bold"
                    style={{ paintOrder: 'stroke', stroke: '#ffffff', strokeWidth: 3 }}
                  >
                    n = {formatFrac(meeting.nFrac)} ∉ ℕ
                  </text>
                </g>
              );
            })()}
          </g>
        )}
      </DiscreteApPlot>

      {/* Right-hand comparison readouts */}
      <text x="434" y="64" className="fill-slate-500 text-[10px] font-bold">1. TWO PROGRESSIONS</text>
      <circle cx="440" cy="81" r="4" fill="#0f766e" />
      <text x="450" y="84" className="fill-teal-900 text-[11px] font-bold">
        AP₁: a₁ = {formatSigned(a1)}, d₁ = {formatSigned(d1)}
      </text>
      <circle cx="440" cy="101" r="4" fill="#b45309" />
      <text x="450" y="104" className="fill-amber-900 text-[11px] font-bold">
        AP₂: a₂ = {formatSigned(a2)}, d₂ = {formatSigned(d2)}
      </text>

      <line x1="434" y1="120" x2="622" y2="120" stroke="#e2e8f0" strokeWidth="1" />

      <text x="434" y="140" className="fill-slate-600 text-[10px] font-bold">2. SOLVE aₙ = bₙ</text>
      {meeting.status === 'meet' && (
        <>
          <text x="434" y="160" className="fill-slate-800 text-[11px] font-bold">
            n = 1 + ({formatSigned(a2 - a1)}) / ({formatSigned(d1 - d2)}) = {meeting.n}
          </text>
          <text x="434" y="180" className="fill-teal-900 text-[12px] font-bold">
            a{meeting.n} = b{meeting.n} = {formatSigned(meeting.term)}
          </text>
          <text x="434" y="197" className="fill-teal-700 text-[9.5px] font-bold">
            Exact positive integer index ✓
          </text>
        </>
      )}
      {meeting.status === 'parallel' && (
        <>
          <text x="434" y="160" className="fill-indigo-900 text-[11px] font-bold">
            d₁ = d₂ = {formatSigned(d1)} (same step)
          </text>
          <text x="434" y="180" className="fill-slate-800 text-[11px] font-bold">
            Gap = {formatSigned(Math.abs(meeting.separation))} forever
          </text>
          <text x="434" y="197" className="fill-indigo-700 text-[9.5px] font-bold">
            Parallel sequences never meet
          </text>
        </>
      )}
      {meeting.status === 'identical' && (
        <>
          <text x="434" y="162" className="fill-teal-900 text-[11px] font-bold">
            a₁ = a₂ and d₁ = d₂
          </text>
          <text x="434" y="184" className="fill-teal-800 text-[10px] font-bold">
            Identical at every index n ≥ 1
          </text>
        </>
      )}
      {meeting.status === 'non-integer' && (
        <>
          <text x="434" y="160" className="fill-rose-900 text-[11px] font-bold">
            n = {formatFrac(meeting.nFrac)} ≈ {meeting.nExact.toFixed(2)}
          </text>
          <text x="434" y="180" className="fill-rose-800 text-[10px] font-bold">
            Fractional crossing ∉ ℕ
          </text>
          <text x="434" y="197" className="fill-slate-700 text-[9.5px] font-bold">
            Lines cross, terms never match!
          </text>
        </>
      )}
      {meeting.status === 'before-start' && (
        <>
          <text x="434" y="160" className="fill-rose-900 text-[11px] font-bold">
            n = {formatFrac(meeting.nFrac)} &lt; 1
          </text>
          <text x="434" y="180" className="fill-slate-700 text-[10px] font-bold">
            No meeting for n ≥ 1
          </text>
        </>
      )}

      <line x1="434" y1="214" x2="622" y2="214" stroke="#e2e8f0" strokeWidth="1" />

      <text x="434" y="234" className="fill-slate-500 text-[10px] font-bold">3. DISCRETE INDEX CHECK</text>
      {meeting.status === 'parallel' && (
        <>
          <text x="434" y="254" className="fill-slate-800 text-[11px] font-bold">
            At n = 100: gap = {Math.abs(meeting.separation)}
          </text>
          <text x="434" y="274" className="fill-slate-800 text-[11px] font-bold">
            At n = 1000: gap = {Math.abs(meeting.separation)}
          </text>
        </>
      )}
      {meeting.status === 'non-integer' && nFloor !== null && nCeil !== null && (
        <>
          <text x="434" y="254" className="fill-slate-800 text-[10px] font-bold">
            n = {nFloor}: AP₁ = {formatSigned(apTerm(a1, d1, nFloor))}, AP₂ = {formatSigned(apTerm(a2, d2, nFloor))}
          </text>
          <text x="434" y="274" className="fill-slate-800 text-[10px] font-bold">
            n = {nCeil}: AP₁ = {formatSigned(apTerm(a1, d1, nCeil))}, AP₂ = {formatSigned(apTerm(a2, d2, nCeil))}
          </text>
        </>
      )}
      {meeting.status === 'meet' && (
        <>
          <text x="434" y="254" className="fill-slate-800 text-[10px] font-bold">
            Gap {formatSigned(a1 - a2)} closes by {formatSigned(Math.abs(d2 - d1))}/step
          </text>
          <text x="434" y="274" className="fill-teal-800 text-[10px] font-bold">
            Verified at n = {meeting.n} ✓
          </text>
        </>
      )}
      {(meeting.status === 'identical' || meeting.status === 'before-start') && (
        <text x="434" y="260" className="fill-slate-700 text-[10px] font-bold">
          {meeting.status === 'identical' ? 'All integer indices match.' : 'Gap widens for all n ≥ 1.'}
        </text>
      )}

      <Caption x={320} y={338} tone={meeting.status === 'meet' ? 'teal' : 'amber'}>
        {meeting.status === 'non-integer'
          ? 'A crossing between integers is NOT a matching term — AP indices must be positive integers.'
          : meeting.status === 'parallel'
            ? 'Equal common differences keep the separation constant at every index.'
            : 'Terms match only when a₁ + (n − 1)d₁ = a₂ + (n − 1)d₂ solves to an integer n ≥ 1.'}
      </Caption>
    </Stage>
  );
}
