import { useState } from 'react';
import { ArrowDown, ArrowUp, CheckCircle2, AlertTriangle, Sparkles } from 'lucide-react';
import { LabShell, Pill, Scene, SliderControl } from '../../Class6Maths/Chapter01/sims/MathUI';
import { OVERLAY_PAIRS, TWIN_ARROW_PRESETS, compareFrac, reduceFrac } from './ch02Configs';
import { FracStack } from './Ch02Art';

const TABS = [
  { id: 'slide', label: 'Slide & Match' },
  { id: 'split', label: 'Split Grid' },
  { id: 'arrows', label: 'Twin Arrows' },
];

const SPLIT_BASES = [
  { n: 1, d: 3, label: '1/3' },
  { n: 2, d: 5, label: '2/5' },
  { n: 3, d: 4, label: '3/4' },
];

const MULTIPLIERS = [1, 2, 3, 4, 5];

function SlideMatchTab() {
  const [pairId, setPairId] = useState(OVERLAY_PAIRS[0].id);
  const [slidePct, setSlidePct] = useState(0);

  const pair = OVERLAY_PAIRS.find((p) => p.id === pairId) || OVERLAY_PAIRS[0];
  const cmp = compareFrac(pair.a, pair.b);
  const isEqual = cmp === 0;
  const isOverlapped = slidePct >= 95;

  // SVG strip geometry
  const x0 = 112;
  const barW = 468;
  const stripH = 48;
  const yA = 38;
  const yB = 114;
  const dy = -((yB - yA) * (slidePct / 100));

  const fillWA = (pair.a.n / pair.a.d) * barW;
  const fillWB = (pair.b.n / pair.b.d) * barW;
  const minW = Math.min(fillWA, fillWB);
  const maxW = Math.max(fillWA, fillWB);
  const redA = reduceFrac(pair.a.n, pair.a.d);

  function pickPair(id) {
    setPairId(id);
    setSlidePct(0);
  }

  function toggleSlide() {
    setSlidePct((prev) => (prev >= 95 ? 0 : 100));
  }

  const statusNote = !isOverlapped
    ? 'Slide Strip B right up onto Strip A to check if their colored edges match!'
    : isEqual
      ? `EXACT MATCH! Edges line up perfectly — ${pair.a.n}/${pair.a.d} = ${pair.b.n}/${pair.b.d} (both mean ${redA.n}/${redA.d})!`
      : `Oops, Look! The edges do NOT match — ${cmp > 0 ? `Strip A (${pair.a.n}/${pair.a.d})` : `Strip B (${pair.b.n}/${pair.b.d})`} sticks out past the other!`;

  return (
    <LabShell
      question="Slide see-through Gold Strip B straight onto Mint Strip A. Do the colored edges line up?"
      note={statusNote}
    >
      <div className="flex flex-wrap items-center justify-center gap-2">
        {OVERLAY_PAIRS.map((p) => (
          <Pill key={p.id} active={p.id === pairId} onClick={() => pickPair(p.id)}>
            {p.label}
          </Pill>
        ))}
      </div>

      <Scene className="p-3 sm:p-4">
        <svg viewBox="0 0 640 190" className="h-auto w-full select-none" aria-label={`Compare ${pair.a.n}/${pair.a.d} and ${pair.b.n}/${pair.b.d}`}>
          <defs>
            <linearGradient id="mintCandy" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#34d399" stopOpacity="0.92" />
              <stop offset="50%" stopColor="#10b981" stopOpacity="0.88" />
              <stop offset="100%" stopColor="#059669" stopOpacity="0.92" />
            </linearGradient>
            <linearGradient id="goldCandy" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#fcd34d" stopOpacity="0.88" />
              <stop offset="50%" stopColor="#f59e0b" stopOpacity="0.82" />
              <stop offset="100%" stopColor="#d97706" stopOpacity="0.88" />
            </linearGradient>
            <linearGradient id="glassShine" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0.55" />
              <stop offset="100%" stopColor="#ffffff" stopOpacity="0.02" />
            </linearGradient>
          </defs>

          {/* Reference 0 and 1-whole rail guides */}
          <line x1={x0} y1="18" x2={x0} y2="176" stroke="#64748b" strokeWidth="2" strokeDasharray="4 3" />
          <line x1={x0 + barW} y1="18" x2={x0 + barW} y2="176" stroke="#64748b" strokeWidth="2" strokeDasharray="4 3" />
          <text x={x0} y="14" textAnchor="middle" fontSize="11" fontWeight="700" fill="#475569">0</text>
          <text x={x0 + barW} y="14" textAnchor="middle" fontSize="11" fontWeight="700" fill="#475569">1 Whole</text>

          {/* Upper & lower rail shadows */}
          <rect x={x0 - 4} y={yA - 4} width={barW + 8} height={stripH + 8} rx="13" fill="#e2e8f0" opacity="0.42" />
          <rect x={x0 - 4} y={yB - 4} width={barW + 8} height={stripH + 8} rx="13" fill="#e2e8f0" opacity="0.42" />

          {/* Left side label A */}
          <text x="54" y={yA + 19} textAnchor="middle" fontSize="11" fontWeight="700" fill="#047857">Strip A</text>
          <text x="54" y={yA + 37} textAnchor="middle" fontSize="16" fontWeight="800" fill="#065f46" fontFamily="monospace">
            {pair.a.n}/{pair.a.d}
          </text>

          {/* Strip A: Mint Green candy glass */}
          <g>
            <rect
              x={x0}
              y={yA}
              width={barW}
              height={stripH}
              rx="10"
              fill="#ecfdf5"
              stroke="#059669"
              strokeWidth="2"
            />
            <rect
              x={x0}
              y={yA}
              width={fillWA}
              height={stripH}
              rx="9"
              fill="url(#mintCandy)"
            />
            {/* Glossy top sheen */}
            <rect
              x={x0 + 4}
              y={yA + 4}
              width={Math.max(0, fillWA - 8)}
              height={stripH * 0.36}
              rx="6"
              fill="url(#glassShine)"
              pointerEvents="none"
            />
            {/* Equal cut dividers for A */}
            {Array.from({ length: pair.a.d - 1 }, (_, i) => {
              const lx = x0 + ((i + 1) / pair.a.d) * barW;
              return (
                <line
                  key={`a-${i}`}
                  x1={lx}
                  y1={yA + 1}
                  x2={lx}
                  y2={yA + stripH - 1}
                  stroke={i + 1 <= pair.a.n ? '#ecfdf5' : '#a7f3d0'}
                  strokeWidth="2"
                />
              );
            })}
            {/* End edge marker for A */}
            <line
              x1={x0 + fillWA}
              y1={yA - 4}
              x2={x0 + fillWA}
              y2={yA + stripH + 4}
              stroke="#047857"
              strokeWidth="3"
              strokeLinecap="round"
            />
          </g>

          {/* Left side label B */}
          <text x="54" y={yB + 19} textAnchor="middle" fontSize="11" fontWeight="700" fill="#b45309">Strip B</text>
          <text x="54" y={yB + 37} textAnchor="middle" fontSize="16" fontWeight="800" fill="#92400e" fontFamily="monospace">
            {pair.b.n}/{pair.b.d}
          </text>

          {/* Strip B: See-through Gold candy glass (slides straight onto Strip A!) */}
          <g
            style={{
              transform: `translateY(${dy}px)`,
            }}
            className="transition-all duration-700 ease-in-out"
          >
            <rect
              x={x0}
              y={yB}
              width={barW}
              height={stripH}
              rx="10"
              fill="#fffbeb"
              fillOpacity={isOverlapped ? 0.25 : 0.9}
              stroke="#d97706"
              strokeWidth="2.2"
              strokeDasharray={isOverlapped ? '6 3' : undefined}
            />
            <rect
              x={x0}
              y={yB}
              width={fillWB}
              height={stripH}
              rx="9"
              fill="url(#goldCandy)"
              fillOpacity={isOverlapped ? 0.56 : 0.92}
            />
            {/* Glossy top sheen */}
            <rect
              x={x0 + 4}
              y={yB + 4}
              width={Math.max(0, fillWB - 8)}
              height={stripH * 0.34}
              rx="6"
              fill="url(#glassShine)"
              pointerEvents="none"
            />
            {/* Equal cut dividers for B */}
            {Array.from({ length: pair.b.d - 1 }, (_, i) => {
              const lx = x0 + ((i + 1) / pair.b.d) * barW;
              return (
                <line
                  key={`b-${i}`}
                  x1={lx}
                  y1={yB + 1}
                  x2={lx}
                  y2={yB + stripH - 1}
                  stroke={i + 1 <= pair.b.n ? '#fef3c7' : '#fde68a'}
                  strokeWidth="1.6"
                  strokeOpacity={isOverlapped ? 0.9 : 1}
                />
              );
            })}
            {/* End edge marker for B */}
            <line
              x1={x0 + fillWB}
              y1={yB - 4}
              x2={x0 + fillWB}
              y2={yB + stripH + 4}
              stroke="#b45309"
              strokeWidth="3"
              strokeLinecap="round"
            />
          </g>

          {/* Overlap verdict overlay */}
          {isOverlapped && isEqual && (
            <g className="transition-all duration-500">
              <rect
                x={x0 - 2}
                y={yA - 3}
                width={fillWA + 4}
                height={stripH + 6}
                rx="11"
                fill="none"
                stroke="#059669"
                strokeWidth="4"
              />
              <line
                x1={x0 + fillWA}
                y1={yA - 8}
                x2={x0 + fillWA}
                y2={yA + stripH + 8}
                stroke="#10b981"
                strokeWidth="4"
                strokeLinecap="round"
              />
              <rect x={x0 + barW / 2 - 122} y="122" width="244" height="36" rx="18" fill="#059669" />
              <text x={x0 + barW / 2} y="145" textAnchor="middle" fontSize="13.5" fontWeight="800" fill="#ffffff">
                EXACT MATCH! Edges line up!
              </text>
            </g>
          )}

          {isOverlapped && !isEqual && (
            <g className="transition-all duration-500">
              {/* Warm rose overhang highlight showing the exact extra tail */}
              <rect
                x={x0 + minW}
                y={yA - 4}
                width={maxW - minW}
                height={stripH + 8}
                rx="6"
                fill="#f43f5e"
                fillOpacity="0.32"
                stroke="#e11d48"
                strokeWidth="3"
                strokeDasharray="5 3"
              />
              <line
                x1={x0 + minW}
                y1={yA + stripH + 14}
                x2={x0 + maxW}
                y2={yA + stripH + 14}
                stroke="#e11d48"
                strokeWidth="2.5"
              />
              <text
                x={x0 + (minW + maxW) / 2}
                y={yA + stripH + 30}
                textAnchor="middle"
                fontSize="11.5"
                fontWeight="800"
                fill="#be123c"
              >
                Extra tail!
              </text>
              <rect x={x0 + barW / 2 - 126} y="130" width="252" height="34" rx="17" fill="#e11d48" />
              <text x={x0 + barW / 2} y="151" textAnchor="middle" fontSize="13" fontWeight="800" fill="#ffffff">
                Not Equal! {pair.a.n}/{pair.a.d} ≠ {pair.b.n}/{pair.b.d}
              </text>
            </g>
          )}
        </svg>
      </Scene>

      <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
        <button
          type="button"
          onClick={toggleSlide}
          className={`inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-extrabold text-white shadow-sm transition-all duration-200 ${
            isOverlapped
              ? 'bg-slate-700 hover:bg-slate-800'
              : 'bg-teal-700 hover:bg-teal-800'
          }`}
        >
          {isOverlapped ? <ArrowDown className="h-4 w-4" /> : <ArrowUp className="h-4 w-4" />}
          {isOverlapped ? 'Separate Strips' : 'Slide Strip B onto A'}
        </button>

        <div className="min-w-0 flex-1">
          <SliderControl
            label="Slide Height"
            value={slidePct}
            min={0}
            max={100}
            onChange={setSlidePct}
            displayValue={slidePct >= 95 ? 'Stacked!' : `${slidePct}%`}
          />
        </div>
      </div>

      {isOverlapped && (
        <div
          className={`flex flex-wrap items-center justify-center gap-3 rounded-xl border-2 px-4 py-2.5 text-sm font-bold ${
            isEqual
              ? 'border-emerald-300 bg-emerald-50 text-emerald-900'
              : 'border-rose-300 bg-rose-50 text-rose-900'
          }`}
        >
          {isEqual ? <CheckCircle2 className="h-5 w-5 text-emerald-600" /> : <AlertTriangle className="h-5 w-5 text-rose-600" />}
          <FracStack n={pair.a.n} d={pair.a.d} colorClass={isEqual ? 'text-emerald-900' : 'text-rose-900'} />
          <span className="text-xl font-extrabold">{isEqual ? '=' : cmp > 0 ? '>' : '<'}</span>
          <FracStack n={pair.b.n} d={pair.b.d} colorClass={isEqual ? 'text-emerald-900' : 'text-rose-900'} />
          <span>{isEqual ? 'Same amount!' : 'Different amounts!'}</span>
        </div>
      )}
    </LabShell>
  );
}

function SplitGridTab() {
  const [baseIdx, setBaseIdx] = useState(0);
  const [k, setK] = useState(1);
  const [oopsTopOnly, setOopsTopOnly] = useState(false);

  const base = SPLIT_BASES[baseIdx];
  const fairN = base.n * k;
  const fairD = base.d * k;
  const wrongN = base.n * k;
  const overflows = oopsTopOnly && wrongN > base.d;

  const x0 = 64;
  const barW = 468;
  const barY = 34;
  const barH = 88;
  const colW = barW / base.d;
  const rowH = barH / k;

  function selectBase(idx) {
    setBaseIdx(idx);
    setOopsTopOnly(false);
  }

  function selectK(nextK) {
    setK(nextK);
    if (nextK === 1) setOopsTopOnly(false);
  }

  function toggleOops() {
    if (!oopsTopOnly) {
      if (k === 1) setK(2);
      setOopsTopOnly(true);
    } else {
      setOopsTopOnly(false);
    }
  }

  const note = oopsTopOnly
    ? 'Oops, Look! Fair cuts multiply BOTH top and bottom by the same number!'
    : k === 1
      ? `Tap ×2, ×3, ×4, or ×5 to slice straight across every box. Same chocolate, just smaller equal pieces!`
      : `Every single box got sliced into ${k} equal strips — ${base.n}/${base.d} = ${fairN}/${fairD}!`;

  return (
    <LabShell
      question="Slice horizontally across EVERY box so the shaded amount never changes!"
      note={note}
    >
      <div className="flex flex-wrap items-center justify-center gap-2">
        <span className="text-xs font-bold uppercase tracking-wide text-slate-500">Start bar:</span>
        {SPLIT_BASES.map((b, i) => (
          <Pill key={b.label} active={i === baseIdx} onClick={() => selectBase(i)}>
            {b.label}
          </Pill>
        ))}

        <span className="mx-1 hidden h-5 w-px bg-slate-200 sm:inline-block" />

        <button
          type="button"
          onClick={toggleOops}
          className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border-2 px-3.5 py-1.5 text-xs font-extrabold transition-all ${
            oopsTopOnly
              ? 'border-rose-500 bg-rose-600 text-white shadow-sm'
              : 'border-amber-300 bg-amber-50 text-amber-900 hover:bg-amber-100'
          }`}
        >
          <AlertTriangle className="h-3.5 w-3.5" />
          Oops: Top Only?
        </button>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-2">
        {MULTIPLIERS.map((m) => (
          <Pill
            key={m}
            active={k === m}
            onClick={() => selectK(m)}
            className="min-w-[3.4rem] font-mono text-sm font-extrabold"
          >
            ×{m}
          </Pill>
        ))}
      </div>

      <Scene className="p-3 sm:p-4">
        <svg
          viewBox={overflows ? '0 0 700 168' : '0 0 600 168'}
          className="h-auto w-full select-none"
          aria-label={oopsTopOnly ? `Unfair cut ${wrongN}/${base.d}` : `Fair cut ${fairN}/${fairD}`}
        >
          <defs>
            <linearGradient id="splitFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#14b8a6" />
              <stop offset="100%" stopColor="#0f766e" />
            </linearGradient>
            <linearGradient id="oopsFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#fb7185" />
              <stop offset="100%" stopColor="#e11d48" />
            </linearGradient>
          </defs>

          {/* 0 and 1 Whole labels */}
          <text x={x0} y="20" textAnchor="middle" fontSize="11" fontWeight="700" fill="#475569">0</text>
          <text x={x0 + barW} y="20" textAnchor="middle" fontSize="11" fontWeight="700" fill={overflows ? '#be123c' : '#475569'}>
            1 Whole
          </text>

          {/* Base whole frame */}
          <rect
            x={x0}
            y={barY}
            width={barW}
            height={barH}
            rx="10"
            fill="#f1f5f9"
            stroke="#334155"
            strokeWidth="2.5"
          />

          {!oopsTopOnly ? (
            <g>
              {/* Shaded base columns */}
              <rect
                x={x0 + 1}
                y={barY + 1}
                width={base.n * colW - 1}
                height={barH - 2}
                rx="8"
                fill="url(#splitFill)"
                className="transition-all duration-300"
              />
              {/* Vertical base cuts */}
              {Array.from({ length: base.d - 1 }, (_, i) => {
                const lx = x0 + (i + 1) * colW;
                return (
                  <line
                    key={`vc-${i}`}
                    x1={lx}
                    y1={barY}
                    x2={lx}
                    y2={barY + barH}
                    stroke="#ffffff"
                    strokeWidth="3"
                  />
                );
              })}
              {/* Horizontal fair slice lines cutting across EVERY box! */}
              {Array.from({ length: k - 1 }, (_, r) => {
                const ly = barY + (r + 1) * rowH;
                return (
                  <line
                    key={`hr-${r}`}
                    x1={x0}
                    y1={ly}
                    x2={x0 + barW}
                    y2={ly}
                    stroke="#ffffff"
                    strokeWidth="3"
                    className="transition-all duration-300"
                  />
                );
              })}
              {/* Tiny box numbers inside shaded cells so kids can count them! */}
              {Array.from({ length: k }, (_, r) =>
                Array.from({ length: base.n }, (_, c) => {
                  const boxNum = r * base.n + c + 1;
                  return (
                    <text
                      key={`num-${r}-${c}`}
                      x={x0 + (c + 0.5) * colW}
                      y={barY + (r + 0.5) * rowH + 4}
                      textAnchor="middle"
                      fontSize={k >= 4 ? '10' : '12'}
                      fontWeight="800"
                      fill="#ecfdf5"
                    >
                      {boxNum}
                    </text>
                  );
                }),
              )}
            </g>
          ) : (
            <g>
              {/* Draw wrong oversized bar bursting right out of the original share! */}
              {(() => {
                const shownBoxes = Math.min(wrongN, base.d + 1);
                const burstW = shownBoxes * colW;
                const extraLabel = wrongN > base.d + 1 ? `+${wrongN - base.d} past 1!` : 'BURST!';
                return (
                  <>
                    <rect
                      x={x0 + 1}
                      y={barY + 1}
                      width={burstW - 1}
                      height={barH - 2}
                      rx="8"
                      fill="url(#oopsFill)"
                      fillOpacity="0.9"
                      stroke="#be123c"
                      strokeWidth="2.5"
                    />
                    {/* Vertical cuts inside burst */}
                    {Array.from({ length: shownBoxes - 1 }, (_, i) => (
                      <line
                        key={`oc-${i}`}
                        x1={x0 + (i + 1) * colW}
                        y1={barY}
                        x2={x0 + (i + 1) * colW}
                        y2={barY + barH}
                        stroke="#ffe4e6"
                        strokeWidth="2.5"
                      />
                    ))}
                    {/* Ghost dashed frame showing the TRUE base.n / base.d size */}
                    <rect
                      x={x0}
                      y={barY - 4}
                      width={base.n * colW}
                      height={barH + 8}
                      rx="10"
                      fill="none"
                      stroke="#0f766e"
                      strokeWidth="3.5"
                      strokeDasharray="6 4"
                    />
                    <text
                      x={x0 + (base.n * colW) / 2}
                      y={barY + barH + 22}
                      textAnchor="middle"
                      fontSize="11.5"
                      fontWeight="800"
                      fill="#0f766e"
                    >
                      True {base.n}/{base.d}
                    </text>
                    {/* Right edge warning badge */}
                    {overflows && (
                      <g>
                        <line x1={x0 + barW} y1={barY - 8} x2={x0 + barW} y2={barY + barH + 8} stroke="#881337" strokeWidth="3" strokeDasharray="4 3" />
                        <rect x={x0 + burstW - 76} y={barY + 26} width="70" height="34" rx="10" fill="#881337" />
                        <text x={x0 + burstW - 41} y={barY + 47} textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#fff">
                          {extraLabel}
                        </text>
                      </g>
                    )}
                    <text
                      x={x0 + Math.min(burstW, barW + 40) / 2}
                      y={barY + barH + 38}
                      textAnchor="middle"
                      fontSize="11.5"
                      fontWeight="800"
                      fill="#be123c"
                    >
                      Top only = {wrongN}/{base.d} (Too BIG!)
                    </text>
                  </>
                );
              })()}
            </g>
          )}
        </svg>

        {/* Equation & Ladder strip */}
        <div className="mt-2 flex flex-wrap items-center justify-center gap-3 rounded-xl bg-slate-50 px-4 py-2.5">
          <FracStack n={base.n} d={base.d} size="lg" colorClass="text-teal-900" />
          <span className="rounded-full bg-white px-2.5 py-1 font-mono text-xs font-extrabold text-slate-600 shadow-2xs">
            {oopsTopOnly ? `×${k} top only!` : `×${k} top & ×${k} bottom`}
          </span>
          <span className={`text-xl font-extrabold ${oopsTopOnly ? 'text-rose-600' : 'text-teal-700'}`}>
            {oopsTopOnly ? '≠' : '='}
          </span>
          <FracStack
            n={oopsTopOnly ? wrongN : fairN}
            d={oopsTopOnly ? base.d : fairD}
            size="lg"
            colorClass={oopsTopOnly ? 'text-rose-700' : 'text-emerald-700'}
          />
        </div>

        {/* Equivalence ladder */}
        <div className="mt-2.5 flex flex-wrap items-center justify-center gap-1.5">
          {MULTIPLIERS.map((m) => (
            <button
              key={`lad-${m}`}
              type="button"
              onClick={() => selectK(m)}
              className={`inline-flex cursor-pointer items-center gap-1 rounded-xl border px-2.5 py-1.5 font-mono text-xs font-bold transition-all ${
                !oopsTopOnly && k === m
                  ? 'border-teal-600 bg-teal-50 text-teal-900 shadow-xs'
                  : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
              }`}
            >
              {base.n * m}/{base.d * m}
            </button>
          ))}
        </div>
      </Scene>
    </LabShell>
  );
}

function TwinArrowsTab() {
  const [presetId, setPresetId] = useState(TWIN_ARROW_PRESETS[0].id);
  const [revealed, setRevealed] = useState(false);

  const preset = TWIN_ARROW_PRESETS.find((p) => p.id === presetId) || TWIN_ARROW_PRESETS[0];
  const ansN = preset.a.n * preset.k;
  const ansD = preset.a.d * preset.k;

  function pickPreset(id) {
    setPresetId(id);
    setRevealed(false);
  }

  const miniW = 420;
  const miniX0 = 40;
  const miniFillW = (preset.a.n / preset.a.d) * miniW;
  const denseCuts = ansD > 20;

  return (
    <LabShell
      question="Use Twin Arrows! Multiply BOTH top and bottom by the exact same jump number."
      note={
        revealed
          ? `Twin arrows match! ${preset.a.n} × ${preset.k} = ${ansN} on top AND ${preset.a.d} × ${preset.k} = ${ansD} on bottom — same exact size!`
          : 'Can you spot the jump number (×?) before pressing Reveal Twin Arrows?'
      }
    >
      {/* Preset cards */}
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
        {TWIN_ARROW_PRESETS.map((p) => (
          <button
            key={p.id}
            type="button"
            onClick={() => pickPreset(p.id)}
            className={`cursor-pointer rounded-xl border-2 px-3 py-2 font-mono text-sm font-extrabold transition-all ${
              p.id === presetId
                ? 'border-teal-700 bg-teal-700 text-white shadow-sm'
                : 'border-slate-200 bg-white text-slate-700 hover:border-teal-300 hover:bg-teal-50/40'
            }`}
          >
            {p.label}
          </button>
        ))}
      </div>

      {/* Main animated twin arrow stage */}
      <Scene className="p-3 sm:p-5">
        <div className="mx-auto flex max-w-md flex-col items-center">
          <svg viewBox="0 0 360 156" className="h-auto w-full select-none" aria-label={preset.label}>
            <defs>
              <marker id="twinArrowHead" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="#0d9488" />
              </marker>
            </defs>

            {/* Left fraction */}
            <text x="86" y="64" textAnchor="middle" fontSize="34" fontWeight="900" fill="#0f172a" fontFamily="monospace">
              {preset.a.n}
            </text>
            <line x1="52" y1="78" x2="120" y2="78" stroke="#0f172a" strokeWidth="4.5" strokeLinecap="round" />
            <text x="86" y="114" textAnchor="middle" fontSize="34" fontWeight="900" fill="#0f172a" fontFamily="monospace">
              {preset.a.d}
            </text>

            {/* Equals sign */}
            <text x="180" y="90" textAnchor="middle" fontSize="32" fontWeight="900" fill="#0f766e">=</text>

            {/* Right fraction */}
            {preset.blank === 'n' && !revealed ? (
              <rect x="236" y="28" width="76" height="42" rx="10" fill="#fef3c7" stroke="#d97706" strokeWidth="2.5" strokeDasharray="5 3" />
            ) : null}
            <text
              x="274"
              y="64"
              textAnchor="middle"
              fontSize="34"
              fontWeight="900"
              fill={preset.blank === 'n' ? (revealed ? '#059669' : '#b45309') : '#0f172a'}
              fontFamily="monospace"
            >
              {preset.blank === 'n' && !revealed ? '?' : ansN}
            </text>

            <line x1="236" y1="78" x2="312" y2="78" stroke="#0f172a" strokeWidth="4.5" strokeLinecap="round" />

            {preset.blank === 'd' && !revealed ? (
              <rect x="236" y="86" width="76" height="42" rx="10" fill="#fef3c7" stroke="#d97706" strokeWidth="2.5" strokeDasharray="5 3" />
            ) : null}
            <text
              x="274"
              y="114"
              textAnchor="middle"
              fontSize="34"
              fontWeight="900"
              fill={preset.blank === 'd' ? (revealed ? '#059669' : '#b45309') : '#0f172a'}
              fontFamily="monospace"
            >
              {preset.blank === 'd' && !revealed ? '?' : ansD}
            </text>

            {/* Top curved glowing teal arrow */}
            <g
              className="transition-all duration-700"
              style={{ opacity: revealed ? 1 : 0.12 }}
            >
              <path
                d="M 106 32 Q 180 4 254 32"
                fill="none"
                stroke="#0d9488"
                strokeWidth="4"
                strokeLinecap="round"
                markerEnd="url(#twinArrowHead)"
              />
              <rect x="150" y="3" width="60" height="24" rx="12" fill="#0d9488" />
              <text x="180" y="19" textAnchor="middle" fontSize="13" fontWeight="900" fill="#ffffff" fontFamily="monospace">
                ×{preset.k}
              </text>
            </g>

            {/* Bottom curved glowing teal arrow */}
            <g
              className="transition-all duration-700"
              style={{ opacity: revealed ? 1 : 0.12 }}
            >
              <path
                d="M 106 124 Q 180 152 254 124"
                fill="none"
                stroke="#0d9488"
                strokeWidth="4"
                strokeLinecap="round"
                markerEnd="url(#twinArrowHead)"
              />
              <rect x="150" y="129" width="60" height="24" rx="12" fill="#0d9488" />
              <text x="180" y="145" textAnchor="middle" fontSize="13" fontWeight="900" fill="#ffffff" fontFamily="monospace">
                ×{preset.k}
              </text>
            </g>
          </svg>

          <button
            type="button"
            onClick={() => setRevealed((r) => !r)}
            className={`mt-1 inline-flex cursor-pointer items-center gap-2 rounded-full px-6 py-2.5 text-sm font-extrabold text-white shadow-sm transition-all ${
              revealed ? 'bg-slate-700 hover:bg-slate-800' : 'bg-teal-700 hover:bg-teal-800'
            }`}
          >
            <Sparkles className="h-4 w-4" />
            {revealed ? 'Hide Arrows' : 'Reveal Twin Arrows'}
          </button>

          {revealed && (
            <div className="mt-3 flex flex-wrap items-center justify-center gap-2 text-xs font-extrabold">
              <span className="rounded-full bg-emerald-100 px-3 py-1 font-mono text-emerald-900">
                Top: {preset.a.n} × {preset.k} = {ansN}
              </span>
              <span className="rounded-full bg-teal-100 px-3 py-1 font-mono text-teal-900">
                Bottom: {preset.a.d} × {preset.k} = {ansD}
              </span>
            </div>
          )}
        </div>

        {/* Proportional mini strip proving equality */}
        <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50/80 p-3">
          <svg viewBox="0 0 500 72" className="h-auto w-full select-none" aria-label="Equal length proof strip">
            {/* Top base bar */}
            <text x="18" y="25" textAnchor="middle" fontSize="11" fontWeight="800" fill="#0f766e" fontFamily="monospace">
              {preset.a.n}/{preset.a.d}
            </text>
            <rect x={miniX0} y="10" width={miniW} height="22" rx="6" fill="#e2e8f0" stroke="#0f766e" strokeWidth="1.5" />
            <rect x={miniX0} y="10" width={miniFillW} height="22" rx="6" fill="#14b8a6" />
            {Array.from({ length: preset.a.d - 1 }, (_, i) => (
              <line
                key={`mb-${i}`}
                x1={miniX0 + ((i + 1) / preset.a.d) * miniW}
                y1="10"
                x2={miniX0 + ((i + 1) / preset.a.d) * miniW}
                y2="32"
                stroke="#ffffff"
                strokeWidth="2"
              />
            ))}

            {/* Bottom equivalent bar */}
            <text x="18" y="57" textAnchor="middle" fontSize="11" fontWeight="800" fill="#047857" fontFamily="monospace">
              {revealed ? `${ansN}/${ansD}` : '?'}
            </text>
            <rect x={miniX0} y="42" width={miniW} height="22" rx="6" fill="#e2e8f0" stroke="#059669" strokeWidth="1.5" />
            <rect x={miniX0} y="42" width={miniFillW} height="22" rx="6" fill="#10b981" />
            {!denseCuts
              ? Array.from({ length: ansD - 1 }, (_, i) => (
                  <line
                    key={`me-${i}`}
                    x1={miniX0 + ((i + 1) / ansD) * miniW}
                    y1="42"
                    x2={miniX0 + ((i + 1) / ansD) * miniW}
                    y2="64"
                    stroke="#ffffff"
                    strokeWidth="1.2"
                  />
                ))
              : Array.from({ length: preset.a.d - 1 }, (_, i) => (
                  <line
                    key={`md-${i}`}
                    x1={miniX0 + ((i + 1) / preset.a.d) * miniW}
                    y1="42"
                    x2={miniX0 + ((i + 1) / preset.a.d) * miniW}
                    y2="64"
                    stroke="#ffffff"
                    strokeWidth="2"
                  />
                ))}
            {/* Alignment dashed line */}
            <line
              x1={miniX0 + miniFillW}
              y1="5"
              x2={miniX0 + miniFillW}
              y2="69"
              stroke="#047857"
              strokeWidth="2.5"
              strokeDasharray="3 2"
            />
          </svg>
        </div>

        {/* Bonus mini ladder strip: 1/3 = 8/24 = 12/36 */}
        <div className="mt-3 flex flex-wrap items-center justify-center gap-2 rounded-xl border border-amber-200 bg-amber-50/80 px-3 py-2 text-xs font-bold text-amber-900">
          <span className="text-[11px] uppercase tracking-wide text-amber-700">Mini Ladder:</span>
          <FracStack n={1} d={3} size="sm" colorClass="text-amber-900" />
          <span className="rounded bg-white px-1.5 py-0.5 font-mono text-[10px] text-teal-700">×8</span>
          <span>=</span>
          <FracStack n={8} d={24} size="sm" colorClass="text-amber-900" />
          <span className="text-slate-400">|</span>
          <FracStack n={1} d={3} size="sm" colorClass="text-amber-900" />
          <span className="rounded bg-white px-1.5 py-0.5 font-mono text-[10px] text-teal-700">×12</span>
          <span>=</span>
          <FracStack n={12} d={36} size="sm" colorClass="text-amber-900" />
        </div>
      </Scene>
    </LabShell>
  );
}

export default function S03StripMatcherSim() {
  const [tab, setTab] = useState('slide');

  return (
    <div className="mx-auto flex w-full max-w-4xl flex-col gap-3">
      <div className="flex flex-wrap items-center justify-center gap-2">
        {TABS.map((t) => (
          <Pill key={t.id} active={tab === t.id} onClick={() => setTab(t.id)}>
            {t.label}
          </Pill>
        ))}
      </div>

      {tab === 'slide' && <SlideMatchTab />}
      {tab === 'split' && <SplitGridTab />}
      {tab === 'arrows' && <TwinArrowsTab />}
    </div>
  );
}
