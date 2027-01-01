import { useState } from 'react';
import { ArrowLeftRight } from 'lucide-react';
import { LabShell, Pill, Scene, SliderControl } from '../Chapter01/sims/MathUI';
import { fmtParen, fmtSigned } from './ch10Configs';

const CONTEXTS = [
  { id: 'lift', label: 'Vertical Lift', unit: 'Floor', min: -5, max: 5, step: 1, defaultStart: -2, defaultMove: 5 },
  { id: 'mine', label: 'Deep Mine (m)', unit: 'm', min: -120, max: 120, step: 10, defaultStart: -120, defaultMove: 200 },
  { id: 'line', label: 'Horizontal Line', unit: '', min: -8, max: 8, step: 1, defaultStart: 5, defaultMove: -8 },
  { id: 'temp', label: 'Thermometer (°C)', unit: '°C', min: -15, max: 15, step: 1, defaultStart: -4, defaultMove: 9 },
  { id: 'unmarked', label: 'Unmarked Jumps', unit: '', min: -100, max: 100, step: 10, defaultStart: -40, defaultMove: 70 },
];

export default function S01LiftNumberLineSim() {
  const [contextId, setContextId] = useState('lift');
  const [start, setStart] = useState(-2);
  const [move, setMove] = useState(5);
  const [showInverse, setShowInverse] = useState(false);

  const ctx = CONTEXTS.find((c) => c.id === contextId) || CONTEXTS[0];
  const target = start + move;
  const minMove = ctx.min - start;
  const maxMove = ctx.max - start;

  function handleContext(id) {
    const next = CONTEXTS.find((c) => c.id === id);
    if (!next) return;
    setContextId(id);
    setStart(next.defaultStart);
    setMove(next.defaultMove);
    setShowInverse(false);
  }

  function handleStartChange(val) {
    const clampedStart = Math.max(ctx.min, Math.min(ctx.max, val));
    setStart(clampedStart);
    if (clampedStart + move > ctx.max) setMove(ctx.max - clampedStart);
    if (clampedStart + move < ctx.min) setMove(ctx.min - clampedStart);
  }

  function handleSwap() {
    const oldStart = start;
    const oldTarget = target;
    setStart(oldTarget);
    setMove(oldStart - oldTarget);
  }

  const unitSuffix = ctx.unit && ctx.unit !== 'Floor' ? ` ${ctx.unit}` : '';
  const fmtPos = (v) =>
    ctx.id === 'lift' ? `Floor ${fmtSigned(v)}` : `${fmtSigned(v)}${unitSuffix}`;

  const eqStandard = `${fmtParen(start)} + ${fmtParen(move)} = ${fmtParen(target)}`;
  const eqSubtract = `${fmtParen(target)} − ${fmtParen(start)} = ${fmtParen(move)}`;
  const eqInverse = `${fmtParen(target)} − ${fmtParen(start)} = ${fmtParen(target)} + ${fmtParen(-start)} = ${fmtParen(move)}`;

  const mapVertY = (val, topY = 48, botY = 268) =>
    botY - ((val - ctx.min) / (ctx.max - ctx.min)) * (botY - topY);

  const mapHorizX = (val, leftX = 56, rightX = 584) =>
    leftX + ((val - ctx.min) / (ctx.max - ctx.min)) * (rightX - leftX);

  const isVertical = ctx.id === 'lift' || ctx.id === 'mine' || ctx.id === 'temp';

  // Generate ticks cleanly
  const ticks = [];
  if (ctx.id === 'lift') {
    for (let i = -5; i <= 5; i += 1) ticks.push(i);
  } else if (ctx.id === 'line') {
    for (let i = -8; i <= 8; i += 1) ticks.push(i);
  } else if (ctx.id === 'mine') {
    for (let i = -120; i <= 120; i += 40) ticks.push(i);
  } else if (ctx.id === 'temp') {
    for (let i = -15; i <= 15; i += 5) ticks.push(i);
  } else {
    ticks.push(0);
    if (start !== 0) ticks.push(start);
    if (target !== 0 && target !== start) ticks.push(target);
  }

  // Prevent tick label collisions on unmarked horizontal mode
  const horizTickLayouts = [];
  if (!isVertical) {
    const sorted = [...ticks].sort((a, b) => a - b);
    sorted.forEach((val, idx) => {
      const x = mapHorizX(val);
      let row = 0;
      for (let j = idx - 1; j >= 0; j -= 1) {
        const prev = horizTickLayouts[j];
        if (Math.abs(x - prev.x) < 38 && prev.row === row) {
          row = 1;
        }
      }
      horizTickLayouts.push({ val, x, row });
    });
  }

  const startX = mapHorizX(start);
  const targetX = mapHorizX(target);
  const samePos = start === target;
  const closeHoriz = !samePos && Math.abs(targetX - startX) < 46;

  return (
    <LabShell
      question="How is a signed Position different from a Displacement — and why does swapping Start and Target flip the sign of the move?"
      note={
        showInverse
          ? `Inverse Check: ${eqInverse}`
          : samePos
            ? `Zero displacement: Start and Target are both ${fmtPos(start)}.`
            : `Target − Start = Move  →  ${eqSubtract}`
      }
    >
      {/* Band 1: Compact Context Pills */}
      <div className="flex flex-wrap items-center justify-center gap-1.5">
        {CONTEXTS.map((c) => (
          <Pill key={c.id} active={contextId === c.id} onClick={() => handleContext(c.id)}>
            {c.label}
          </Pill>
        ))}
      </div>

      {/* Band 2: Crisp Scene with Integrated Equation Badge & Sleek Actions */}
      <Scene>
        <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-2">
          <div className="inline-flex flex-wrap items-center gap-1.5 px-1 py-0.5 font-mono text-xs font-bold text-slate-800 sm:text-sm">
            <span className="text-sky-700">{fmtParen(start)}</span>
            <span className="text-slate-400">+</span>
            <span className={move > 0 ? 'text-emerald-700' : move < 0 ? 'text-rose-700' : 'text-slate-600'}>
              {fmtParen(move)}
            </span>
            <span className="text-slate-400">=</span>
            <span className="text-teal-800">{fmtParen(target)}</span>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={handleSwap}
              className="inline-flex cursor-pointer items-center gap-1 rounded-full bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-700 transition hover:bg-slate-200/80"
            >
              <ArrowLeftRight className="h-3.5 w-3.5" /> Swap
            </button>
            <Pill active={showInverse} onClick={() => setShowInverse((v) => !v)} className="px-2.5 py-1 text-xs">
              Show Inverse
            </Pill>
          </div>
        </div>

        <svg
          viewBox="0 0 640 310"
          className="h-auto max-h-[325px] w-full"
          role="img"
          aria-label={`${ctx.label} displacement diagram`}
        >
          <defs>
            <marker id="ch10-arr-pos" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
              <path d="M0,1 L7,4 L0,7 Z" fill="#059669" />
            </marker>
            <marker id="ch10-arr-neg" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
              <path d="M0,1 L7,4 L0,7 Z" fill="#e11d48" />
            </marker>
          </defs>

          {isVertical ? (
            <g>
              {/* Background zones above/below 0 */}
              <rect
                x="122"
                y="30"
                width="168"
                height={Math.max(0, mapVertY(0) - 30)}
                fill={ctx.id === 'temp' ? '#fef3c7' : '#e0f2fe'}
                opacity="0.45"
                rx="8"
              />
              <rect
                x="122"
                y={mapVertY(0)}
                width="168"
                height={Math.max(0, 286 - mapVertY(0))}
                fill={ctx.id === 'temp' ? '#dbeafe' : ctx.id === 'mine' ? '#e2e8f0' : '#f1f5f9'}
                opacity="0.65"
                rx="8"
              />

              {/* Ground / Sea-level / 0°C datum */}
              <line
                x1="98"
                x2="332"
                y1={mapVertY(0)}
                y2={mapVertY(0)}
                stroke="#0f766e"
                strokeWidth="2.5"
                strokeDasharray="6 4"
              />
              <text
                x="92"
                y={mapVertY(0) + 4}
                textAnchor="end"
                fontSize="11"
                fontWeight="700"
                fill="#0f766e"
              >
                {ctx.id === 'lift' ? (
                  'Ground (0)'
                ) : ctx.id === 'mine' ? (
                  <>
                    <tspan x="92" dy="-4">Sea Level</tspan>
                    <tspan x="92" dy="13">(0 m)</tspan>
                  </>
                ) : (
                  '0 °C'
                )}
              </text>

              {/* Vertical Shaft / Thermometer Glass */}
              {ctx.id === 'temp' ? (
                <rect x="185" y="34" width="36" height="246" fill="#ffffff" stroke="#94a3b8" strokeWidth="2" rx="18" />
              ) : (
                <rect x="176" y="32" width="54" height="254" fill="#ffffff" stroke="#94a3b8" strokeWidth="2" rx="8" />
              )}

              {/* Ticks */}
              {ticks.map((t) => {
                const y = mapVertY(t);
                const tickRight = ctx.id === 'temp' ? 185 : 176;
                return (
                  <g key={t}>
                    <line
                      x1={tickRight - 8}
                      x2={tickRight}
                      y1={y}
                      y2={y}
                      stroke={t === 0 ? '#0f766e' : '#64748b'}
                      strokeWidth={t === 0 ? 2 : 1.2}
                    />
                    <text
                      x={tickRight - 14}
                      y={y + 4}
                      textAnchor="end"
                      fontSize="11"
                      fontFamily="monospace"
                      fontWeight={t === start || t === target ? '700' : '500'}
                      fill={t === target ? '#0f766e' : t === start ? '#0369a1' : '#475569'}
                    >
                      {fmtSigned(t, { showPlus: true })}
                    </text>
                  </g>
                );
              })}

              {/* Thermometer OR Lift Cabin */}
              {ctx.id === 'temp' ? (
                <>
                  {/* Liquid column & sign-matched bulb */}
                  <rect
                    x="195"
                    y={mapVertY(target)}
                    width="16"
                    height={Math.max(4, 282 - mapVertY(target))}
                    fill={target >= 0 ? '#ef4444' : '#3b82f6'}
                    rx="6"
                  />
                  <circle
                    cx="203"
                    cy="284"
                    r="14"
                    fill={target >= 0 ? '#ef4444' : '#3b82f6'}
                    stroke={target >= 0 ? '#991b1b' : '#1d4ed8'}
                    strokeWidth="2"
                  />
                  {/* Dashed Start tick line on thermometer */}
                  <line
                    x1="181"
                    x2="236"
                    y1={mapVertY(start)}
                    y2={mapVertY(start)}
                    stroke="#0284c7"
                    strokeWidth="2"
                    strokeDasharray="4 3"
                  />
                  <circle
                    cx="203"
                    cy={mapVertY(start)}
                    r={samePos ? 10 : 4.5}
                    fill={samePos ? 'none' : '#0284c7'}
                    stroke={samePos ? '#0284c7' : '#ffffff'}
                    strokeWidth={samePos ? 2.2 : 1.5}
                  />
                </>
              ) : (
                <>
                  {/* Ghost Start Cabin (stays visible as halo when start === target) */}
                  <rect
                    x={samePos ? 175 : 183}
                    y={mapVertY(start) - (samePos ? 14 : 10)}
                    width={samePos ? 56 : 40}
                    height={samePos ? 28 : 20}
                    fill={samePos ? 'none' : '#e0f2fe'}
                    stroke="#0284c7"
                    strokeWidth={samePos ? 2.2 : 1.5}
                    strokeDasharray="3 2"
                    rx={samePos ? 6 : 4}
                  />
                  {/* Solid Target Cabin */}
                  <rect
                    x="181"
                    y={mapVertY(target) - 11}
                    width="44"
                    height="22"
                    fill="#0f766e"
                    stroke="#115e59"
                    strokeWidth="2"
                    rx="4"
                  />
                  <text
                    x="203"
                    y={mapVertY(target) + 4}
                    textAnchor="middle"
                    fontSize="11"
                    fontWeight="700"
                    fill="#ffffff"
                    fontFamily="monospace"
                  >
                    {fmtSigned(target)}
                  </text>
                </>
              )}

              {/* Vertical Displacement Arrow */}
              {move !== 0 && (
                <g>
                  <line
                    x1="254"
                    y1={mapVertY(start)}
                    x2="254"
                    y2={mapVertY(target) + (move > 0 ? 5 : -5)}
                    stroke={move > 0 ? '#059669' : '#e11d48'}
                    strokeWidth="3.5"
                    markerEnd={move > 0 ? 'url(#ch10-arr-pos)' : 'url(#ch10-arr-neg)'}
                  />
                  <rect
                    x="264"
                    y={(mapVertY(start) + mapVertY(target)) / 2 - 12}
                    width="78"
                    height="24"
                    rx="12"
                    fill={move > 0 ? '#ecfdf5' : '#fff1f2'}
                    stroke={move > 0 ? '#059669' : '#e11d48'}
                  />
                  <text
                    x="303"
                    y={(mapVertY(start) + mapVertY(target)) / 2 + 4}
                    textAnchor="middle"
                    fontSize="11"
                    fontWeight="700"
                    fontFamily="monospace"
                    fill={move > 0 ? '#065f46' : '#9f1239'}
                  >
                    {fmtSigned(move)}{unitSuffix}
                  </text>
                </g>
              )}

              {/* Right-side Synchronized Mini Horizontal Number Line */}
              <g transform="translate(370, 52)">
                <text x="123" y="24" textAnchor="middle" fontSize="11" fontWeight="700" fill="#334155">
                  Rotated 90° → Number Line
                </text>
                <line x1="20" x2="226" y1="115" y2="115" stroke="#334155" strokeWidth="2" />
                {[ctx.min, 0, ctx.max].map((val) => {
                  const mx = 26 + ((val - ctx.min) / (ctx.max - ctx.min)) * 194;
                  return (
                    <g key={val}>
                      <line x1={mx} x2={mx} y1="109" y2="121" stroke="#334155" strokeWidth="1.5" />
                      <text x={mx} y="137" textAnchor="middle" fontSize="10" fontFamily="monospace" fill="#475569">
                        {fmtSigned(val)}
                      </text>
                    </g>
                  );
                })}
                {(() => {
                  const sx = 26 + ((start - ctx.min) / (ctx.max - ctx.min)) * 194;
                  const tx = 26 + ((target - ctx.min) / (ctx.max - ctx.min)) * 194;
                  const midX = (sx + tx) / 2;
                  const arcH = Math.min(48, Math.max(20, Math.abs(tx - sx) * 0.45));
                  return (
                    <>
                      {move !== 0 && (
                        <path
                          d={`M ${sx} 112 Q ${midX} ${112 - arcH} ${tx} 112`}
                          fill="none"
                          stroke={move > 0 ? '#059669' : '#e11d48'}
                          strokeWidth="2.5"
                          markerEnd={move > 0 ? 'url(#ch10-arr-pos)' : 'url(#ch10-arr-neg)'}
                        />
                      )}
                      {samePos && (
                        <circle cx={sx} cy="115" r="10.5" fill="none" stroke="#0284c7" strokeWidth="2.2" />
                      )}
                      <circle cx={sx} cy="115" r="5.5" fill="#0284c7" stroke="#ffffff" strokeWidth="1.8" />
                      <circle cx={tx} cy="115" r="5.5" fill="#0f766e" stroke="#ffffff" strokeWidth="1.8" />
                    </>
                  );
                })()}
                <text x="123" y="168" textAnchor="middle" fontSize="10.5" fontFamily="monospace" fill="#0f172a" fontWeight="700">
                  {eqStandard}
                </text>
                <text x="123" y="186" textAnchor="middle" fontSize="10" fill="#64748b">
                  Up = Right (+) · Down = Left (−)
                </text>
              </g>
            </g>
          ) : (
            /* Horizontal Number Line & Unmarked Proportional Jumps */
            <g>
              <text x="320" y="60" textAnchor="middle" fontSize="12" fontWeight="700" fill="#334155">
                {ctx.id === 'unmarked'
                  ? 'Unmarked Proportional Number Line (Scale-Free Jumps)'
                  : 'Horizontal Number Line (Negative Left · Positive Right)'}
              </text>

              {/* Main Axis */}
              <line x1="42" x2="598" y1="185" y2="185" stroke="#1e293b" strokeWidth="2.5" />
              <polygon points="42,185 52,180 52,190" fill="#1e293b" />
              <polygon points="598,185 588,180 588,190" fill="#1e293b" />

              {/* Ticks (staggered when close to prevent overlap) */}
              {horizTickLayouts.map(({ val, x, row }) => {
                const isZero = val === 0;
                const isKey = val === start || val === target;
                return (
                  <g key={val}>
                    <line
                      x1={x}
                      x2={x}
                      y1={isZero ? 171 : 177}
                      y2={isZero ? 199 : 193}
                      stroke={isZero ? '#0f766e' : isKey ? '#0f172a' : '#64748b'}
                      strokeWidth={isZero || isKey ? 2.5 : 1.5}
                    />
                    <text
                      x={x}
                      y={row === 0 ? 214 : 228}
                      textAnchor="middle"
                      fontSize={isKey || isZero ? '12' : '11'}
                      fontFamily="monospace"
                      fontWeight={isKey || isZero ? '700' : '500'}
                      fill={isZero ? '#0f766e' : isKey ? '#0f172a' : '#64748b'}
                    >
                      {fmtSigned(val, { showPlus: val !== 0 })}
                    </text>
                  </g>
                );
              })}

              {/* Jump Arc */}
              {move !== 0 && (() => {
                const midX = (startX + targetX) / 2;
                const arcY = 180 - Math.min(82, Math.max(42, Math.abs(targetX - startX) * 0.35));
                return (
                  <g>
                    <path
                      d={`M ${startX} 179 Q ${midX} ${arcY} ${targetX} 175`}
                      fill="none"
                      stroke={move > 0 ? '#059669' : '#e11d48'}
                      strokeWidth="3.5"
                      markerEnd={move > 0 ? 'url(#ch10-arr-pos)' : 'url(#ch10-arr-neg)'}
                    />
                    <rect
                      x={midX - 38}
                      y={arcY - 12}
                      width="76"
                      height="24"
                      rx="12"
                      fill={move > 0 ? '#ecfdf5' : '#fff1f2'}
                      stroke={move > 0 ? '#059669' : '#e11d48'}
                      strokeWidth="1.5"
                    />
                    <text
                      x={midX}
                      y={arcY + 4}
                      textAnchor="middle"
                      fontSize="12"
                      fontWeight="700"
                      fontFamily="monospace"
                      fill={move > 0 ? '#065f46' : '#9f1239'}
                    >
                      {fmtSigned(move)}
                    </text>
                  </g>
                );
              })()}

              {/* Start & Target Pins (keep Start halo visible when equal) */}
              {samePos ? (
                <g>
                  <circle cx={startX} cy="185" r="12" fill="none" stroke="#0284c7" strokeWidth="2.5" />
                  <circle cx={targetX} cy="185" r="7" fill="#0f766e" stroke="#ffffff" strokeWidth="2" />
                  <text x={startX} y="250" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#0f766e">
                    Start = Target
                  </text>
                </g>
              ) : (
                <>
                  <g>
                    <circle cx={startX} cy="185" r="8" fill="#0284c7" stroke="#ffffff" strokeWidth="2.5" />
                    <text x={startX} y="246" textAnchor="middle" fontSize="10" fontWeight="700" fill="#0369a1">
                      Start
                    </text>
                  </g>
                  <g>
                    <circle cx={targetX} cy="185" r="8" fill="#0f766e" stroke="#ffffff" strokeWidth="2.5" />
                    <text
                      x={targetX}
                      y={closeHoriz ? 260 : 246}
                      textAnchor="middle"
                      fontSize="10"
                      fontWeight="700"
                      fill="#0f766e"
                    >
                      Target
                    </text>
                  </g>
                </>
              )}
            </g>
          )}
        </svg>
      </Scene>

      {/* Band 3: Two Clean Sliders */}
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
        <SliderControl
          label="Start Position"
          value={start}
          min={ctx.min}
          max={ctx.max}
          step={ctx.step}
          onChange={handleStartChange}
          displayValue={fmtPos(start)}
        />
        <SliderControl
          label="Move (Δ)"
          value={move}
          min={minMove}
          max={maxMove}
          step={ctx.step}
          onChange={setMove}
          displayValue={`${fmtSigned(move)}${unitSuffix}`}
        />
      </div>
    </LabShell>
  );
}
