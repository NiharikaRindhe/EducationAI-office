import { useState } from 'react';
import { LabShell, Pill, Scene, SliderControl } from '../../Class6Maths/Chapter01/sims/MathUI';
import { CoachTip } from './Ch13Art';
import {
  getFactors,
  getCommonFactors,
  ARRAY_TOTALS,
  MACHINE_OUTPUTS,
} from './ch13Configs';

const MACHINE_CANDIDATES = [1, 2, 3, 4, 6, 7, 8, 9, 12];
const COMMON_MULTIPLIERS = MACHINE_OUTPUTS.reduce(
  (acc, value) => acc.filter((d) => value % d === 0),
  getCommonFactors(MACHINE_OUTPUTS[0], MACHINE_OUTPUTS[1]),
);

function classifyNumber(total, factors) {
  if (total === 1) return { label: 'Neither', tone: 'amber', detail: '1 factor' };
  if (factors.length === 2) return { label: 'Prime', tone: 'emerald', detail: '2 factors' };
  return { label: 'Composite', tone: 'teal', detail: `${factors.length} factors` };
}

export default function S01FactorArraysPrimesSim() {
  const [mode, setMode] = useState('array');
  const [total, setTotal] = useState(12);
  const [rows, setRows] = useState(3);
  const [multiplier, setMultiplier] = useState(4);
  const [tip, setTip] = useState(null);

  const factors = getFactors(total);
  const classification = classifyNumber(total, factors);
  const fullCols = Math.floor(total / rows);
  const rem = total % rows;

  function switchMode(nextMode) {
    setMode(nextMode);
    setTip(null);
  }

  function handleSelectTotal(nextTotal) {
    setTotal(nextTotal);
    const nextRows = Math.min(rows, nextTotal);
    setRows(nextRows);
    const nextFactors = getFactors(nextTotal);
    if (nextTotal === 1) {
      setTip({
        tone: 'oops',
        title: 'Neither',
        text: '1 has only 1 factor (1), so it is neither prime nor composite.',
      });
    } else if (nextFactors.length === 2) {
      setTip({
        tone: 'aha',
        title: 'Prime',
        text: `${nextTotal} has exact 2 factors (1 and ${nextTotal}) — only 1×${nextTotal} and ${nextTotal}×1 fit cleanly.`,
      });
    } else {
      const nextRem = nextTotal % nextRows;
      setTip(
        nextRem === 0
          ? {
              tone: 'aha',
              title: 'Exact',
              text: `${nextRows} × ${nextTotal / nextRows} = ${nextTotal} with 0 left over.`,
            }
          : {
              tone: 'oops',
              title: 'Leftover',
              text: `${nextRows} rows leave ${nextRem} amber leftover dot${nextRem === 1 ? '' : 's'}.`,
            },
      );
    }
  }

  function handleRowsChange(nextRows) {
    setRows(nextRows);
    const nextRem = total % nextRows;
    if (nextRem === 0) {
      setTip({
        tone: 'aha',
        title: 'Exact',
        text: `${nextRows} × ${total / nextRows} = ${total} — ${nextRows} is a factor of ${total}.`,
      });
    } else {
      setTip({
        tone: 'oops',
        title: 'Leftover',
        text: `${nextRows} rows leave ${nextRem} extra dot${nextRem === 1 ? '' : 's'} — try a factor of ${total}.`,
      });
    }
  }

  function handlePickMultiplier(candidate) {
    setMultiplier(candidate);
    const hits = MACHINE_OUTPUTS.filter((out) => out % candidate === 0);
    if (hits.length === MACHINE_OUTPUTS.length) {
      const inputs = MACHINE_OUTPUTS.map((out) => out / candidate).join(', ');
      setTip({
        tone: 'aha',
        title: 'Common',
        text: `×${candidate} divides all 4 outputs cleanly (inputs: ${inputs}).`,
      });
    } else {
      const miss = MACHINE_OUTPUTS.filter((out) => out % candidate !== 0);
      setTip({
        tone: 'oops',
        title: 'Remainder',
        text: `×${candidate} leaves remainders on ${miss.join(', ')} (${hits.length}/4 exact).`,
      });
    }
  }

  // SVG array geometry inside viewBox 0 0 760 290
  const gx = 36;
  const gy = 54;
  const gw = 688;
  const gh = 186;
  const visualCols = fullCols + (rem > 0 ? 1 : 0);
  const cellW = gw / Math.max(visualCols, 1);
  const cellH = gh / Math.max(rows, 1);
  const step = Math.min(cellW, cellH, 34);
  const radius = Math.max(1.4, Math.min(step * 0.37, 12.5));
  const usedW = visualCols * step;
  const usedH = rows * step;
  const startX = gx + (gw - usedW) / 2;
  const startY = gy + (gh - usedH) / 2;
  const showStroke = radius >= 4;

  const badgePalette =
    classification.tone === 'emerald'
      ? { bg: '#d1fae5', stroke: '#6ee7b7', text: '#065f46' }
      : classification.tone === 'amber'
      ? { bg: '#fef3c7', stroke: '#fcd34d', text: '#92400e' }
      : { bg: '#ccfbf1', stroke: '#5eead4', text: '#115e59' };

  const allExact = MACHINE_OUTPUTS.every((out) => out % multiplier === 0);

  return (
    <LabShell>
      <div className="flex flex-wrap items-center justify-center gap-1.5">
        <Pill active={mode === 'array'} onClick={() => switchMode('array')}>
          Array &amp; Primes
        </Pill>
        <Pill active={mode === 'machine'} onClick={() => switchMode('machine')}>
          Factor Machine
        </Pill>
      </div>

      <Scene>
        <svg
          viewBox="0 0 760 290"
          className="block h-auto w-full select-none"
          role="img"
          aria-label={
            mode === 'array'
              ? `Array of ${total} dots arranged in ${rows} rows`
              : `Factor machine testing multiplier ${multiplier}`
          }
        >
          {mode === 'array' ? (
            <g>
              {/* Header strip */}
              <rect x="20" y="14" width="720" height="30" rx="8" fill="#f1f5f9" />
              <text
                x="34"
                y="34"
                fontSize="13"
                fontWeight="700"
                fill="#0f172a"
                fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
              >
                {`${total} = ${rows} × ${fullCols}${rem > 0 ? ` + ${rem}` : ''}`}
              </text>
              <text
                x="230"
                y="34"
                fontSize="11.5"
                fontWeight="600"
                fill={rem === 0 ? '#047857' : '#b45309'}
              >
                {rem === 0 ? 'Equal rows' : `${rem} leftover`}
              </text>

              {/* Classification pill */}
              <rect
                x="560"
                y="19"
                width="166"
                height="20"
                rx="10"
                fill={badgePalette.bg}
                stroke={badgePalette.stroke}
                strokeWidth="1"
              />
              <text
                x="643"
                y="33"
                textAnchor="middle"
                fontSize="11"
                fontWeight="700"
                fill={badgePalette.text}
              >
                {`${classification.label} · ${classification.detail}`}
              </text>

              {/* Canvas backdrop */}
              <rect
                x="20"
                y="50"
                width="720"
                height="194"
                rx="12"
                fill="#ffffff"
                stroke="#e2e8f0"
                strokeWidth="1.2"
              />

              {/* Highlight equal-rectangle box */}
              <rect
                x={startX - 3}
                y={startY - 3}
                width={fullCols * step + 6}
                height={rows * step + 6}
                rx="6"
                fill="#f0fdfa"
                stroke="#99f6e4"
                strokeWidth="1"
              />

              {/* Highlight leftover column when present */}
              {rem > 0 && (
                <rect
                  x={startX + fullCols * step - 1}
                  y={startY - 3}
                  width={step + 4}
                  height={rem * step + 6}
                  rx="6"
                  fill="#fffbeb"
                  stroke="#fcd34d"
                  strokeWidth="1.2"
                  strokeDasharray="3 2"
                />
              )}

              {/* Full rectangle dots */}
              {Array.from({ length: rows }, (_, rIdx) =>
                Array.from({ length: fullCols }, (_, cIdx) => (
                  <circle
                    key={`f-${rIdx}-${cIdx}`}
                    cx={startX + cIdx * step + step / 2}
                    cy={startY + rIdx * step + step / 2}
                    r={radius}
                    fill="#0d9488"
                    stroke={showStroke ? '#0f766e' : 'none'}
                    strokeWidth={showStroke ? 1 : 0}
                  />
                )),
              )}

              {/* Remainder leftover dots */}
              {rem > 0 &&
                Array.from({ length: rem }, (_, rIdx) => (
                  <circle
                    key={`r-${rIdx}`}
                    cx={startX + fullCols * step + step / 2}
                    cy={startY + rIdx * step + step / 2}
                    r={radius}
                    fill="#f59e0b"
                    stroke={showStroke ? '#b45309' : 'none'}
                    strokeWidth={showStroke ? 1 : 0}
                  />
                ))}

              {/* Factor readout footer */}
              <rect x="20" y="252" width="720" height="28" rx="8" fill="#f8fafc" stroke="#e2e8f0" />
              <text
                x="34"
                y="270"
                fontSize="11.5"
                fontWeight="700"
                fill="#475569"
              >
                {`Factors of ${total}:`}
              </text>
              <text
                x="140"
                y="270"
                fontSize="12"
                fontWeight="700"
                fill="#0f766e"
                fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
              >
                {factors.join(', ')}
              </text>
              <text
                x="726"
                y="270"
                textAnchor="end"
                fontSize="11"
                fontWeight="600"
                fill="#64748b"
              >
                {total === 1
                  ? 'Neither prime nor composite'
                  : factors.length === 2
                  ? 'Exact 2 divisors'
                  : 'More than 2 divisors'}
              </text>
            </g>
          ) : (
            <g>
              {/* Machine box at top center */}
              <rect
                x="284"
                y="18"
                width="192"
                height="50"
                rx="14"
                fill={allExact ? '#065f46' : '#334155'}
              />
              <text
                x="380"
                y="38"
                textAnchor="middle"
                fontSize="10.5"
                fontWeight="600"
                fill="#cbd5e1"
              >
                TEST MULTIPLIER
              </text>
              <text
                x="380"
                y="58"
                textAnchor="middle"
                fontSize="18"
                fontWeight="800"
                fill="#ffffff"
                fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
              >
                {`× ${multiplier}`}
              </text>

              {/* Connecting manifold pipes */}
              <line x1="125" y1="86" x2="635" y2="86" stroke="#cbd5e1" strokeWidth="3" />
              <line x1="380" y1="68" x2="380" y2="86" stroke={allExact ? '#10b981' : '#94a3b8'} strokeWidth="3" />

              {/* 4 output slots */}
              {MACHINE_OUTPUTS.map((out, idx) => {
                const cx = 125 + idx * 170;
                const remVal = out % multiplier;
                const exact = remVal === 0;
                const q = Math.floor(out / multiplier);
                return (
                  <g key={out}>
                    <line
                      x1={cx}
                      y1="86"
                      x2={cx}
                      y2="108"
                      stroke={exact ? '#10b981' : '#f59e0b'}
                      strokeWidth="3"
                    />
                    <polygon
                      points={`${cx - 5},105 ${cx + 5},105 ${cx},113`}
                      fill={exact ? '#10b981' : '#f59e0b'}
                    />

                    {/* Slot card */}
                    <rect
                      x={cx - 66}
                      y="114"
                      width="132"
                      height="122"
                      rx="14"
                      fill={exact ? '#ecfdf5' : '#fffbeb'}
                      stroke={exact ? '#6ee7b7' : '#fcd34d'}
                      strokeWidth="1.5"
                    />
                    <text
                      x={cx}
                      y="134"
                      textAnchor="middle"
                      fontSize="10"
                      fontWeight="700"
                      fill="#64748b"
                    >
                      OUTPUT
                    </text>
                    <text
                      x={cx}
                      y="162"
                      textAnchor="middle"
                      fontSize="26"
                      fontWeight="800"
                      fill="#0f172a"
                      fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
                    >
                      {out}
                    </text>
                    <line
                      x1={cx - 46}
                      y1="174"
                      x2={cx + 46}
                      y2="174"
                      stroke={exact ? '#a7f3d0' : '#fde68a'}
                      strokeWidth="1"
                    />

                    {/* Input result pill */}
                    <rect
                      x={cx - 50}
                      y="184"
                      width="100"
                      height="26"
                      rx="8"
                      fill={exact ? '#059669' : '#d97706'}
                    />
                    <text
                      x={cx}
                      y="201"
                      textAnchor="middle"
                      fontSize="12.5"
                      fontWeight="700"
                      fill="#ffffff"
                      fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
                    >
                      {exact ? `✓ ${q}` : `rem ${remVal}`}
                    </text>

                    <text
                      x={cx}
                      y="226"
                      textAnchor="middle"
                      fontSize="10.5"
                      fontWeight="600"
                      fill={exact ? '#047857' : '#b45309'}
                      fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
                    >
                      {exact ? `${q} × ${multiplier} = ${out}` : `${q}×${multiplier}+${remVal}`}
                    </text>
                  </g>
                );
              })}

              {/* Footer showing common multipliers */}
              <rect x="20" y="252" width="720" height="28" rx="8" fill="#f8fafc" stroke="#e2e8f0" />
              <text x="34" y="270" fontSize="11.5" fontWeight="700" fill="#475569">
                Common multipliers (28, 36, 48, 72):
              </text>
              {COMMON_MULTIPLIERS.map((cm, idx) => {
                const bx = 314 + idx * 44;
                const active = cm === multiplier;
                return (
                  <g key={cm}>
                    <rect
                      x={bx}
                      y="256"
                      width="34"
                      height="20"
                      rx="10"
                      fill={active ? '#059669' : '#d1fae5'}
                      stroke="#10b981"
                      strokeWidth="1"
                    />
                    <text
                      x={bx + 17}
                      y="270"
                      textAnchor="middle"
                      fontSize="11.5"
                      fontWeight="800"
                      fill={active ? '#ffffff' : '#065f46'}
                      fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
                    >
                      {cm}
                    </text>
                  </g>
                );
              })}
              <text
                x="726"
                y="270"
                textAnchor="end"
                fontSize="11"
                fontWeight="600"
                fill={allExact ? '#047857' : '#b45309'}
              >
                {allExact ? 'All 4 exact ✓' : 'Not common to all 4'}
              </text>
            </g>
          )}
        </svg>
      </Scene>

      <div className="flex min-h-[2.25rem] items-center justify-center">
        {tip ? (
          <CoachTip tone={tip.tone} title={tip.title}>
            {tip.text}
          </CoachTip>
        ) : null}
      </div>

      {mode === 'array' ? (
        <div className="flex flex-col gap-2">
          <div className="flex flex-wrap items-center justify-center gap-1">
            {ARRAY_TOTALS.map((n) => (
              <button
                key={n}
                type="button"
                onClick={() => handleSelectTotal(n)}
                className={`cursor-pointer rounded-lg border px-2.5 py-1 font-mono text-xs font-bold tabular-nums transition-colors duration-150 ${
                  total === n
                    ? 'border-teal-700 bg-teal-700 text-white'
                    : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50'
                }`}
              >
                {n}
              </button>
            ))}
          </div>
          <SliderControl
            label="Rows"
            value={rows}
            min={1}
            max={total}
            onChange={handleRowsChange}
            displayValue={`${rows} / ${total}`}
          />
        </div>
      ) : (
        <div className="flex flex-wrap items-center justify-center gap-1.5">
          {MACHINE_CANDIDATES.map((candidate) => (
            <Pill
              key={candidate}
              active={multiplier === candidate}
              onClick={() => handlePickMultiplier(candidate)}
            >
              {`×${candidate}`}
            </Pill>
          ))}
        </div>
      )}
    </LabShell>
  );
}
