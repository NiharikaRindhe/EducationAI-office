import { useState } from 'react';
import { ArrowLeftRight, AlertTriangle, CheckCircle2, RotateCcw, Sparkles } from 'lucide-react';
import { LabShell, Pill, Scene } from '../../Class6Maths/Chapter01/sims/MathUI';
import { compareFrac, reduceFrac } from './ch02Configs';
import { FracStack } from './Ch02Art';

const UNIT_W = 32; // Strict shared square unit width (1 square = 32 SVG px)
const BAR_H = 54;
const START_X = 96;
const MAX_UNITS = 12;

function ChocolateBarSvg({
  barId,
  x,
  y,
  totalSquares,
  shareSquares,
  barName,
  fracN,
  fracD,
  accentColor,
  accentLight,
  accentDark,
  snapped,
  slideOffsetY = 0,
  showCounts = true,
}) {
  const fullW = totalSquares * UNIT_W;
  const shareW = shareSquares * UNIT_W;
  const restW = fullW - shareW;
  const foilStartX = x + shareW;

  // Zigzag torn foil edge along the break line
  const zigPoints = Array.from({ length: 7 }, (_, i) => {
    const zy = y + (i * BAR_H) / 6;
    const zx = foilStartX + (i % 2 === 0 ? -3 : 4);
    return `${zx},${zy}`;
  }).join(' ');

  return (
    <g>
      {/* Left bar label */}
      <g opacity={snapped ? 0.35 : 1} style={{ transition: 'opacity 380ms ease' }}>
        <text
          x={x - 14}
          y={y + 20}
          textAnchor="end"
          fontSize="13"
          fontWeight="800"
          fill="#451a03"
        >
          {barName}
        </text>
        <text
          x={x - 14}
          y={y + 38}
          textAnchor="end"
          fontSize="11"
          fontWeight="700"
          fill="#92400e"
        >
          {fracN}/{fracD} of {totalSquares}
        </text>
      </g>

      {/* Remaining foil-wrapped portion of bar */}
      <g
        opacity={snapped ? 0.25 : 1}
        style={{ transition: 'opacity 450ms ease' }}
      >
        {/* Base dark chocolate tray behind foil */}
        <rect
          x={x}
          y={y}
          width={fullW}
          height={BAR_H}
          rx="8"
          fill="#5c2d16"
          stroke="#451a03"
          strokeWidth="2"
        />

        {/* Faint square divisions under foil */}
        {Array.from({ length: totalSquares - shareSquares }, (_, idx) => {
          const i = shareSquares + idx;
          const sx = x + i * UNIT_W;
          return (
            <g key={i}>
              <rect
                x={sx + 2}
                y={y + 3}
                width={UNIT_W - 4}
                height={BAR_H - 6}
                rx="4"
                fill="#78350f"
                stroke="#451a03"
                strokeWidth="1"
              />
            </g>
          );
        })}

        {/* Crinkled metallic foil wrapper */}
        <rect
          x={foilStartX}
          y={y - 2}
          width={restW + 4}
          height={BAR_H + 4}
          rx="6"
          fill={`url(#foil-${barId})`}
          stroke="#64748b"
          strokeWidth="1.5"
        />
        {/* Foil diagonal sheen stripes */}
        <g clipPath={`url(#clip-foil-${barId})`} opacity="0.48">
          <polygon
            points={`${foilStartX + 18},${y - 2} ${foilStartX + 42},${y - 2} ${foilStartX + 12},${y + BAR_H + 2} ${foilStartX - 12},${y + BAR_H + 2}`}
            fill="#ffffff"
          />
          <polygon
            points={`${foilStartX + 86},${y - 2} ${foilStartX + 102},${y - 2} ${foilStartX + 72},${y + BAR_H + 2} ${foilStartX + 56},${y + BAR_H + 2}`}
            fill="#ffffff"
          />
          <polygon
            points={`${foilStartX + 165},${y - 2} ${foilStartX + 190},${y - 2} ${foilStartX + 160},${y + BAR_H + 2} ${foilStartX + 135},${y + BAR_H + 2}`}
            fill="#e2e8f0"
          />
        </g>
        {/* Torn foil zigzag edge */}
        <polyline
          points={zigPoints}
          fill="none"
          stroke="#f8fafc"
          strokeWidth="3.5"
          strokeLinejoin="round"
        />
        <polyline
          points={zigPoints}
          fill="none"
          stroke="#94a3b8"
          strokeWidth="1"
          strokeLinejoin="round"
        />
        {/* Cute foil wrapper badge */}
        {restW >= 96 && (
          <g transform={`translate(${foilStartX + restW / 2}, ${y + BAR_H / 2})`}>
            <rect
              x="-34"
              y="-11"
              width="68"
              height="22"
              rx="11"
              fill={accentDark}
              opacity="0.9"
            />
            <text
              x="0"
              y="4"
              textAnchor="middle"
              fontSize="10"
              fontWeight="800"
              fill="#fef3c7"
              letterSpacing="0.5"
            >
              {totalSquares} sq bar
            </text>
          </g>
        )}
      </g>

      {/* Highlighted broken chocolate share chunk — slides down when snapped! */}
      <g
        style={{
          transform: snapped ? `translate(0px, ${slideOffsetY}px)` : 'translate(0px, 0px)',
          transition: 'transform 600ms cubic-bezier(0.22, 1, 0.36, 1)',
        }}
      >
        {/* Soft drop shadow */}
        <rect
          x={x + 2}
          y={y + 3}
          width={shareW}
          height={BAR_H}
          rx="8"
          fill="#451a03"
          opacity={snapped ? 0.28 : 0.16}
        />
        {/* Rich glowing chocolate chunk frame */}
        <rect
          x={x}
          y={y}
          width={shareW}
          height={BAR_H}
          rx="8"
          fill={accentDark}
          stroke={snapped ? '#ffffff' : '#451a03'}
          strokeWidth={snapped ? 2.4 : 2}
        />
        {/* Individual beveled cocoa/gold squares */}
        {Array.from({ length: shareSquares }, (_, i) => {
          const sx = x + i * UNIT_W;
          return (
            <g key={i}>
              <rect
                x={sx + 2.5}
                y={y + 3}
                width={UNIT_W - 5}
                height={BAR_H - 6}
                rx="5"
                fill={accentColor}
                stroke={accentDark}
                strokeWidth="1.2"
              />
              {/* Glossy top bevel */}
              <rect
                x={sx + 4.5}
                y={y + 5}
                width={UNIT_W - 9}
                height={10}
                rx="3"
                fill={accentLight}
                opacity="0.55"
              />
              {/* Inner square stamp */}
              <rect
                x={sx + 6}
                y={y + 18}
                width={UNIT_W - 12}
                height={BAR_H - 28}
                rx="3"
                fill="none"
                stroke={accentDark}
                strokeWidth="1"
                opacity="0.45"
              />
              {showCounts && (
                <text
                  x={sx + UNIT_W / 2}
                  y={y + BAR_H / 2 + 8}
                  textAnchor="middle"
                  fontSize="12"
                  fontWeight="800"
                  fill="#ffffff"
                  style={{ paintOrder: 'stroke', stroke: accentDark, strokeWidth: '2.5px' }}
                >
                  {i + 1}
                </text>
              )}
            </g>
          );
        })}

        {/* Floating chip label when snapped side-by-side */}
        {snapped && (
          <g>
            <rect
              x={x + shareW + 8}
              y={y + BAR_H / 2 - 12}
              width="98"
              height="24"
              rx="12"
              fill={accentLight}
              stroke={accentColor}
              strokeWidth="1.5"
            />
            <text
              x={x + shareW + 57}
              y={y + BAR_H / 2 + 4}
              textAnchor="middle"
              fontSize="11"
              fontWeight="800"
              fill={accentDark}
            >
              {barName}: {shareSquares} sq
            </text>
          </g>
        )}
      </g>
    </g>
  );
}

function ChocolateTrapTab() {
  const [equalBars, setEqualBars] = useState(false);
  const [snapped, setSnapped] = useState(false);

  const barASquares = equalBars ? 12 : 6;
  const barBSquares = 12;
  const shareA = barASquares / 2; // 3 (unequal) or 6 (equal)
  const shareB = barBSquares / 3; // 4 in both modes

  const fracCmp = compareFrac({ n: 1, d: 2 }, { n: 1, d: 3 }); // Always +1 (1/2 > 1/3)
  const physDiff = Math.abs(shareB - shareA);
  const barBWinsPhysically = shareB > shareA;

  // Target Y positions on the shared measuring bench when snapped
  const barAY = 46;
  const barBY = 124;
  const snappedAY = 216;
  const snappedBY = 278;

  const longerSquares = Math.max(shareA, shareB);
  const shorterSquares = Math.min(shareA, shareB);
  const shorterEndX = START_X + shorterSquares * UNIT_W;
  const longerEndX = START_X + longerSquares * UNIT_W;

  function handleModeChange(nextEqual) {
    setEqualBars(nextEqual);
    setSnapped(false);
  }

  return (
    <div className="flex flex-col gap-3">
      {/* Clean top controls */}
      <div className="flex flex-wrap items-center justify-center gap-2">
        <Pill active={!equalBars} onClick={() => handleModeChange(false)}>
          Unequal Bars (6 vs 12)
        </Pill>
        <Pill active={equalBars} onClick={() => handleModeChange(true)}>
          Equal Bars (12 vs 12)
        </Pill>
        <button
          type="button"
          onClick={() => setSnapped((v) => !v)}
          className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border-2 px-4 py-1.5 text-xs font-extrabold shadow-sm transition-all ${
            snapped
              ? 'border-amber-700 bg-amber-600 text-white hover:bg-amber-700'
              : 'border-teal-700 bg-teal-600 text-white hover:bg-teal-700'
          }`}
        >
          <ArrowLeftRight className="h-3.5 w-3.5" />
          {snapped ? 'Put Back in Foil' : 'Snap Shares Side-by-Side'}
        </button>
      </div>

      {/* Warm picnic napkin scene */}
      <Scene className="border-amber-200/90 bg-gradient-to-b from-amber-50/90 to-orange-50/50 p-2 sm:p-4">
        <svg
          viewBox="0 0 540 364"
          className="mx-auto h-auto w-full max-w-[600px] select-none"
          role="img"
          aria-label={
            equalBars
              ? 'Two equal 12-square chocolate bars comparing 1/2 (6 squares) and 1/3 (4 squares)'
              : 'Unequal chocolate bars comparing 1/2 of a 6-square snack bar (3 squares) and 1/3 of a 12-square family bar (4 squares)'
          }
        >
          <defs>
            {/* Subtle picnic napkin check pattern */}
            <pattern id="napkin-check" width="24" height="24" patternUnits="userSpaceOnUse">
              <rect width="24" height="24" fill="#fffbeb" />
              <rect width="12" height="12" fill="#fde68a" opacity="0.28" />
              <rect x="12" y="12" width="12" height="12" fill="#fde68a" opacity="0.28" />
            </pattern>
            {/* Metallic foil gradients */}
            <linearGradient id="foil-bar-a" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#e2e8f0" />
              <stop offset="50%" stopColor="#cbd5e1" />
              <stop offset="100%" stopColor="#94a3b8" />
            </linearGradient>
            <linearGradient id="foil-bar-b" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#fef08a" />
              <stop offset="50%" stopColor="#fde047" />
              <stop offset="100%" stopColor="#eab308" />
            </linearGradient>
            <clipPath id="clip-foil-bar-a">
              <rect
                x={START_X + shareA * UNIT_W}
                y={barAY - 2}
                width={(barASquares - shareA) * UNIT_W + 4}
                height={BAR_H + 4}
                rx="6"
              />
            </clipPath>
            <clipPath id="clip-foil-bar-b">
              <rect
                x={START_X + shareB * UNIT_W}
                y={barBY - 2}
                width={(barBSquares - shareB) * UNIT_W + 4}
                height={BAR_H + 4}
                rx="6"
              />
            </clipPath>
          </defs>

          {/* Warm picnic napkin */}
          <rect
            x="10"
            y="8"
            width="520"
            height="348"
            rx="22"
            fill="url(#napkin-check)"
            stroke="#f59e0b"
            strokeWidth="2.5"
          />
          <rect
            x="18"
            y="16"
            width="504"
            height="332"
            rx="16"
            fill="none"
            stroke="#d97706"
            strokeWidth="1.5"
            strokeDasharray="6 5"
            opacity="0.55"
          />

          {/* Top picnic banner */}
          <text
            x="270"
            y="34"
            textAnchor="middle"
            fontSize="12"
            fontWeight="800"
            fill="#92400e"
          >
            Every square is the EXACT same size (1 unit = 1 square)
          </text>

          {/* Shared measuring bench at bottom */}
          <rect
            x="28"
            y="196"
            width="484"
            height="148"
            rx="14"
            fill={snapped ? '#ffffff' : '#fef3c7'}
            fillOpacity={snapped ? 0.94 : 0.45}
            stroke={snapped ? '#0f766e' : '#f59e0b'}
            strokeWidth={snapped ? 2 : 1.5}
            strokeDasharray={snapped ? 'none' : '5 5'}
            style={{ transition: 'all 350ms ease' }}
          />
          <text
            x="270"
            y="211"
            textAnchor="middle"
            fontSize="11"
            fontWeight="800"
            fill={snapped ? '#0f766e' : '#b45309'}
          >
            {snapped
              ? 'Side-by-Side Measuring Line'
              : 'Tap "Snap Shares Side-by-Side" to line them up!'}
          </text>

          {/* Ruler ticks every 1 square unit when snapped */}
          {snapped && (
            <g>
              {/* Start alignment wall */}
              <line
                x1={START_X}
                y1={snappedAY - 2}
                x2={START_X}
                y2={snappedBY + BAR_H + 6}
                stroke="#0f766e"
                strokeWidth="2.5"
              />
              {Array.from({ length: Math.min(MAX_UNITS, 8) + 1 }, (_, u) => {
                const ux = START_X + u * UNIT_W;
                return (
                  <g key={u}>
                    <line
                      x1={ux}
                      y1={snappedAY - 2}
                      x2={ux}
                      y2={snappedBY + BAR_H + 5}
                      stroke="#cbd5e1"
                      strokeWidth="1"
                      strokeDasharray={u === 0 ? 'none' : '3 3'}
                    />
                    <text
                      x={ux}
                      y={snappedBY + BAR_H + 17}
                      textAnchor="middle"
                      fontSize="10"
                      fontWeight="700"
                      fill="#64748b"
                    >
                      {u}
                    </text>
                  </g>
                );
              })}

              {/* Highlighted extra squares difference zone */}
              <rect
                x={shorterEndX}
                y={snappedAY - 2}
                width={longerEndX - shorterEndX}
                height={snappedBY - snappedAY + BAR_H + 4}
                fill="#10b981"
                fillOpacity="0.14"
                stroke="#059669"
                strokeWidth="1.5"
                strokeDasharray="4 3"
              />
              <g transform={`translate(${(shorterEndX + longerEndX) / 2}, ${snappedAY - 10})`}>
                <rect
                  x="-36"
                  y="-9"
                  width="72"
                  height="16"
                  rx="8"
                  fill="#059669"
                />
                <text
                  x="0"
                  y="2.5"
                  textAnchor="middle"
                  fontSize="9.5"
                  fontWeight="800"
                  fill="#ffffff"
                >
                  +{physDiff} sq longer!
                </text>
              </g>
            </g>
          )}

          {/* Bar A (1/2) */}
          <ChocolateBarSvg
            barId="bar-a"
            x={START_X}
            y={barAY}
            totalSquares={barASquares}
            shareSquares={shareA}
            barName="Bar A"
            fracN={1}
            fracD={2}
            accentColor="#d97706"
            accentLight="#fde68a"
            accentDark="#78350f"
            snapped={snapped}
            slideOffsetY={snappedAY - barAY}
          />

          {/* Bar B (1/3) */}
          <ChocolateBarSvg
            barId="bar-b"
            x={START_X}
            y={barBY}
            totalSquares={barBSquares}
            shareSquares={shareB}
            barName="Bar B"
            fracN={1}
            fracD={3}
            accentColor="#b45309"
            accentLight="#fed7aa"
            accentDark="#5c2d16"
            snapped={snapped}
            slideOffsetY={snappedBY - barBY}
          />
        </svg>
      </Scene>

      {/* Dual comparison cards: explicitly separate Fraction Rule vs Physical Bar-Size! */}
      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
        {/* Card 1: Fraction Comparison */}
        <div className="flex items-center justify-between gap-3 rounded-xl border border-indigo-200 bg-indigo-50/75 px-3.5 py-2.5">
          <div className="flex flex-col">
            <span className="text-[11px] font-extrabold uppercase tracking-wide text-indigo-700">
              Fraction Comparison
            </span>
            <span className="text-xs font-medium text-indigo-900">
              Same-size whole rule:
            </span>
          </div>
          <div className="flex items-center gap-2 rounded-lg bg-white px-3 py-1.5 shadow-2xs">
            <FracStack n={1} d={2} size="sm" colorClass="text-indigo-800" />
            <span className="text-lg font-extrabold text-indigo-600">
              {fracCmp > 0 ? '>' : fracCmp < 0 ? '<' : '='}
            </span>
            <FracStack n={1} d={3} size="sm" colorClass="text-indigo-800" />
          </div>
        </div>

        {/* Card 2: Physical Bar-Size Comparison */}
        <div
          className={`flex items-center justify-between gap-3 rounded-xl border px-3.5 py-2.5 ${
            barBWinsPhysically
              ? 'border-amber-300 bg-amber-50'
              : 'border-emerald-300 bg-emerald-50'
          }`}
        >
          <div className="flex flex-col">
            <span
              className={`inline-flex items-center gap-1 text-[11px] font-extrabold uppercase tracking-wide ${
                barBWinsPhysically ? 'text-amber-800' : 'text-emerald-800'
              }`}
            >
              {barBWinsPhysically ? (
                <AlertTriangle className="h-3.5 w-3.5" />
              ) : (
                <CheckCircle2 className="h-3.5 w-3.5" />
              )}
              {barBWinsPhysically ? 'Oops, Look! (Bar Size)' : 'Fair Match! (Bar Size)'}
            </span>
            <span
              className={`text-xs font-medium ${
                barBWinsPhysically ? 'text-amber-900' : 'text-emerald-900'
              }`}
            >
              {barBWinsPhysically
                ? 'Unequal bars trick our eyes!'
                : 'Same-size bars tell the truth!'}
            </span>
          </div>
          <div className="flex items-center gap-1.5 rounded-lg bg-white px-3 py-1.5 font-mono text-sm font-extrabold shadow-2xs">
            <span className="text-amber-800">{shareA} sq</span>
            <span className={barBWinsPhysically ? 'text-amber-600' : 'text-emerald-600'}>
              {barBWinsPhysically ? '<' : '>'}
            </span>
            <span className="text-amber-900">{shareB} sq</span>
          </div>
        </div>
      </div>

      {/* Warm child-friendly takeaway */}
      <div
        className={`rounded-xl border px-4 py-2 text-center text-xs font-semibold leading-relaxed sm:text-[13px] ${
          barBWinsPhysically
            ? 'border-amber-200 bg-amber-50/80 text-amber-950'
            : 'border-emerald-200 bg-emerald-50/80 text-emerald-950'
        }`}
      >
        {barBWinsPhysically ? (
          <>
            <strong>Oops, Look!</strong> Even though <strong className="font-mono">1/2 &gt; 1/3</strong> as fractions,{' '}
            <strong>Bar B</strong> is a giant 12-square bar! Its <strong className="font-mono">1/3</strong> (4 squares) is{' '}
            <strong>longer</strong> than <strong className="font-mono">1/2</strong> of the tiny 6-square bar (3 squares).
          </>
        ) : (
          <>
            <strong>Fair Match!</strong> Both bars are now <strong>12-square bars</strong>, so the wholes match!{' '}
            <strong className="font-mono">1/2</strong> (6 squares) cleanly beats{' '}
            <strong className="font-mono">1/3</strong> (4 squares).
          </>
        )}
      </div>
    </div>
  );
}

const TRAY_LAYOUTS = {
  6: { rows: 2, cols: 3, label: '6 cells (2×3)' },
  8: { rows: 2, cols: 4, label: '8 cells (2×4)' },
  12: { rows: 3, cols: 4, label: '12 cells (3×4)' },
};

function ChocolateCell({ glazed, onClick, index, total, size = 'lg' }) {
  const padClass = size === 'sm' ? 'h-12 w-12 sm:h-14 sm:w-14' : 'h-16 w-16 sm:h-20 sm:w-20';
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={glazed}
      aria-label={`Cell ${index + 1} of ${total}: ${glazed ? 'glazed with cocoa' : 'empty'}`}
      className={`group relative cursor-pointer rounded-xl border-2 p-1.5 transition-all duration-150 ${padClass} ${
        glazed
          ? 'border-amber-950 bg-gradient-to-br from-amber-700 via-amber-800 to-amber-950 shadow-inner'
          : 'border-amber-200 bg-gradient-to-b from-amber-50 to-orange-50/70 hover:border-amber-400 hover:bg-amber-50'
      }`}
    >
      {/* Inner candy-cup crinkle border */}
      <span
        className={`flex h-full w-full items-center justify-center rounded-lg border border-dashed ${
          glazed ? 'border-amber-500/40' : 'border-amber-300/80'
        }`}
      >
        {glazed ? (
          <svg viewBox="0 0 40 40" className="h-full w-full" aria-hidden="true">
            {/* Glossy cocoa puddle highlight */}
            <path
              d="M9 14 C11 8, 22 7, 29 11"
              fill="none"
              stroke="#fef3c7"
              strokeWidth="3.2"
              strokeLinecap="round"
              opacity="0.55"
            />
            <circle cx="13" cy="22" r="2.2" fill="#fde68a" opacity="0.45" />
            <circle cx="28" cy="26" r="1.6" fill="#fde68a" opacity="0.35" />
          </svg>
        ) : (
          <span className="h-2.5 w-2.5 rounded-full bg-amber-200/80 transition-transform group-hover:scale-125" />
        )}
      </span>
    </button>
  );
}

function MatchTraySvg({ cols, rows, glazedCols, title, rawN, rawD }) {
  const W = 216;
  const H = 144;
  const cellW = W / cols;
  const cellH = H / rows;

  return (
    <div className="flex flex-col items-center gap-2">
      <span className="text-xs font-extrabold text-amber-950">{title}</span>
      <div className="rounded-2xl border-2 border-amber-700/40 bg-amber-100/90 p-2.5 shadow-sm">
        <svg viewBox={`0 0 ${W} ${H}`} className="h-auto w-[196px] sm:w-[228px]" role="img" aria-label={`${rawN}/${rawD} shaded cocoa tray`}>
          <rect x="0" y="0" width={W} height={H} rx="10" fill="#fffbeb" stroke="#78350f" strokeWidth="2.5" />
          {Array.from({ length: rows }, (_, r) =>
            Array.from({ length: cols }, (_, c) => {
              const isGlazed = c < glazedCols;
              const x = c * cellW;
              const y = r * cellH;
              return (
                <g key={`${r}-${c}`}>
                  <rect
                    x={x + 2}
                    y={y + 2}
                    width={cellW - 4}
                    height={cellH - 4}
                    rx="6"
                    fill={isGlazed ? '#78350f' : '#fef3c7'}
                    stroke={isGlazed ? '#451a03' : '#f59e0b'}
                    strokeWidth="1.5"
                  />
                  {isGlazed && (
                    <>
                      <rect
                        x={x + 6}
                        y={y + 5}
                        width={cellW - 12}
                        height={Math.max(5, cellH * 0.22)}
                        rx="3"
                        fill="#d97706"
                        opacity="0.65"
                      />
                      <circle cx={x + 13} cy={y + cellH * 0.65} r="2" fill="#fde68a" opacity="0.55" />
                    </>
                  )}
                </g>
              );
            }),
          )}
          {/* Crisp dashed proof line highlighting exact 1/3 strip width */}
          <line
            x1={glazedCols * cellW}
            y1="0"
            x2={glazedCols * cellW}
            y2={H}
            stroke="#059669"
            strokeWidth="3"
            strokeDasharray="6 4"
          />
        </svg>
      </div>
      <div className="flex items-center gap-2 rounded-full border border-emerald-200 bg-white px-3 py-1 shadow-2xs">
        <FracStack n={rawN} d={rawD} size="sm" colorClass="text-amber-900" />
        <span className="text-sm font-extrabold text-emerald-700">=</span>
        <FracStack n={1} d={3} size="sm" colorClass="text-emerald-700" />
      </div>
    </div>
  );
}

function PaintTrayTab() {
  const [traySize, setTraySize] = useState(6);
  const [paintedMap, setPaintedMap] = useState({
    6: [true, true, false, false, false, false],
    8: [true, true, false, false, false, false, false, false],
    12: [true, true, true, true, false, false, false, false, false, false, false, false],
  });
  const [showMatch, setShowMatch] = useState(false);

  const cells = paintedMap[traySize];
  const paintedCount = cells.filter(Boolean).length;
  const reduced = reduceFrac(paintedCount, traySize);
  const canReduce = paintedCount > 0 && reduced.d !== traySize;
  const isWhole = paintedCount === traySize;
  const layout = TRAY_LAYOUTS[traySize];

  function toggleCell(idx) {
    setPaintedMap((prev) => {
      const next = [...prev[traySize]];
      next[idx] = !next[idx];
      return { ...prev, [traySize]: next };
    });
  }

  function clearTray() {
    setPaintedMap((prev) => ({
      ...prev,
      [traySize]: Array(traySize).fill(false),
    }));
  }

  return (
    <div className="flex flex-col gap-3">
      {/* Clean controls */}
      <div className="flex flex-wrap items-center justify-center gap-2">
        {[6, 8, 12].map((size) => (
          <Pill
            key={size}
            active={!showMatch && traySize === size}
            onClick={() => {
              setShowMatch(false);
              setTraySize(size);
            }}
          >
            {size} Cells
          </Pill>
        ))}
        <button
          type="button"
          onClick={() => setShowMatch((v) => !v)}
          className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border-2 px-4 py-1.5 text-xs font-extrabold shadow-sm transition-all ${
            showMatch
              ? 'border-emerald-700 bg-emerald-600 text-white hover:bg-emerald-700'
              : 'border-amber-600 bg-amber-500 text-white hover:bg-amber-600'
          }`}
        >
          <Sparkles className="h-3.5 w-3.5" />
          {showMatch ? 'Back to Painting' : 'Show 1/3 Match (2/6 = 4/12)'}
        </button>
      </div>

      <Scene className="border-amber-200/90 bg-gradient-to-b from-amber-50/80 to-white p-4 sm:p-5">
        {showMatch ? (
          <div className="flex flex-col items-center gap-4">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-3.5 py-1 text-xs font-extrabold text-emerald-800">
              <CheckCircle2 className="h-4 w-4" />
              Same-Size Boxes · Identical Cocoa Area!
            </div>
            <div className="flex flex-wrap items-center justify-center gap-6">
              <MatchTraySvg
                cols={3}
                rows={2}
                glazedCols={1}
                title="6-Cell Box (2 glazed)"
                rawN={2}
                rawD={6}
              />
              <span className="text-3xl font-black text-emerald-600">=</span>
              <MatchTraySvg
                cols={3}
                rows={4}
                glazedCols={1}
                title="12-Cell Box (4 glazed)"
                rawN={4}
                rawD={12}
              />
            </div>
            <p className="max-w-lg text-center text-xs font-semibold leading-relaxed text-amber-950">
              Look at the green dashed line! Both boxes are the exact same size. Cutting each glazed square in half turns{' '}
              <strong className="font-mono">2/6</strong> into <strong className="font-mono">4/12</strong> — exact same cocoa area (<strong className="font-mono">1/3</strong>)!
            </p>
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center gap-5 sm:flex-row sm:gap-8">
            {/* Chocolate-box tray */}
            <div className="flex flex-col items-center gap-2">
              <div className="flex w-full items-center justify-between gap-3 px-1">
                <span className="text-xs font-extrabold text-amber-900">{layout.label}</span>
                <button
                  type="button"
                  onClick={clearTray}
                  disabled={paintedCount === 0}
                  className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-slate-200 bg-white px-2.5 py-0.5 text-[11px] font-bold text-slate-600 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <RotateCcw className="h-3 w-3" /> Clear
                </button>
              </div>

              <div
                className="grid gap-2 rounded-2xl border-[3px] border-amber-800/35 bg-gradient-to-b from-amber-100 to-orange-100/80 p-3 shadow-md"
                style={{ gridTemplateColumns: `repeat(${layout.cols}, minmax(0, 1fr))` }}
              >
                {cells.map((glazed, idx) => (
                  <ChocolateCell
                    key={idx}
                    glazed={glazed}
                    index={idx}
                    total={traySize}
                    onClick={() => toggleCell(idx)}
                  />
                ))}
              </div>
              <span className="text-[11px] font-semibold text-amber-800/90">
                Tap any cup to glaze with cocoa (tap again to clear)
              </span>
            </div>

            {/* Crisp side fraction badge */}
            <div className="flex min-w-[175px] flex-col items-center gap-2.5 rounded-2xl border-2 border-amber-200 bg-white px-5 py-4 shadow-sm">
              <span className="text-[11px] font-extrabold uppercase tracking-wider text-amber-700">
                Glazed Cocoa
              </span>
              <div className="flex items-center gap-3">
                <FracStack n={paintedCount} d={traySize} size="lg" colorClass="text-amber-900" />
                {canReduce && (
                  <>
                    <span className="text-2xl font-extrabold text-emerald-600">=</span>
                    <FracStack n={reduced.n} d={reduced.d} size="lg" colorClass="text-emerald-700" />
                  </>
                )}
              </div>

              {isWhole ? (
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-3 py-1 text-xs font-extrabold text-emerald-800">
                  <CheckCircle2 className="h-3.5 w-3.5" /> 1 Whole Box!
                </span>
              ) : canReduce ? (
                <span className="rounded-full bg-emerald-50 px-3 py-1 text-center text-[11px] font-bold text-emerald-800">
                  Same area as {reduced.n}/{reduced.d}!
                </span>
              ) : paintedCount === 0 ? (
                <span className="rounded-full bg-amber-50 px-3 py-1 text-center text-[11px] font-bold text-amber-800">
                  Tap a cup to begin!
                </span>
              ) : (
                <span className="rounded-full bg-slate-100 px-3 py-1 text-center text-[11px] font-bold text-slate-700">
                  {paintedCount} of {traySize} glazed
                </span>
              )}
            </div>
          </div>
        )}
      </Scene>
    </div>
  );
}

export default function S01WholeChocolateTrapSim() {
  const [tab, setTab] = useState('trap');

  return (
    <LabShell
      question={
        tab === 'trap'
          ? 'Can 1/3 ever look longer than 1/2? Snap the broken chocolate chunks side-by-side to check!'
          : 'Glaze equal-area chocolate cups to see how different fractions cover the exact same tray area.'
      }
      note={
        tab === 'trap'
          ? 'Tip: Fraction comparison (1/2 > 1/3) only works when BOTH bars start as the exact same size whole.'
          : 'Try glazing 2 of 6, then 4 of 12 — both reduce to 1/3!'
      }
    >
      {/* Two super-clean tabs */}
      <div className="flex items-center justify-center gap-2">
        <Pill active={tab === 'trap'} onClick={() => setTab('trap')}>
          Chocolate Trap
        </Pill>
        <Pill active={tab === 'tray'} onClick={() => setTab('tray')}>
          Paint Tray
        </Pill>
      </div>

      {tab === 'trap' ? <ChocolateTrapTab /> : <PaintTrayTab />}
    </LabShell>
  );
}
