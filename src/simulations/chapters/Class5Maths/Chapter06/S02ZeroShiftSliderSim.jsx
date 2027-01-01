import { useState } from 'react';
import { ArrowLeft, Maximize2, RotateCcw, Sparkles } from 'lucide-react';
import { LabShell, Pill, Scene } from '../../Class6Maths/Chapter01/sims/MathUI';
import { CoachTip } from './Ch06Art';
import { fmtIN } from './ch06Configs';

const TABS = [
  { id: 'shift', label: 'Slide Left (×10 / ×100)' },
  { id: 'tens', label: 'Tens & Thousands' },
  { id: 'stretch', label: 'Stretch Rectangle' },
];

const HOUSE_COLS = [
  { key: 'TTh', label: 'TTh', sub: '10,000s', tint: '#e0e7ff', border: '#4338ca' },
  { key: 'Th', label: 'Th', sub: '1,000s', tint: '#dbeafe', border: '#1d4ed8' },
  { key: 'H', label: 'H', sub: '100s', tint: '#ccfbf1', border: '#0f766e' },
  { key: 'T', label: 'T', sub: '10s', tint: '#fef3c7', border: '#b45309' },
  { key: 'O', label: 'O', sub: '1s', tint: '#fce7f3', border: '#be185d' },
];

function SlideLeftTab() {
  const [base, setBase] = useState(45);
  const [shift, setShift] = useState(0); // 0 -> x1, 1 -> x10, 2 -> x100

  const mult = shift === 0 ? 1 : shift === 1 ? 10 : 100;
  const result = base * mult;
  const digits = String(base).split(''); // e.g. ['4','5'] or ['3']

  const roomX = 92;
  const roomW = 99;
  const colCenter = (idx) => roomX + idx * roomW + roomW / 2;

  // Assign each base digit to its house column index (0=TTh .. 4=O)
  const placedDigits = digits.map((ch, i) => {
    const startCol = 5 - digits.length + i;
    const endCol = startCol - shift;
    return { ch, startCol, endCol, key: `d-${i}` };
  });

  const emptyCols = Array.from({ length: shift }, (_, k) => 4 - k).sort((a, b) => a - b);

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center justify-center gap-2">
        <Pill active={base === 45} onClick={() => setBase(45)}>
          Start: 45
        </Pill>
        <Pill active={base === 3} onClick={() => setBase(3)}>
          Start: 3
        </Pill>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-2">
        <button
          type="button"
          onClick={() => setShift(0)}
          className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-4 py-1.5 text-xs font-bold transition ${
            shift === 0
              ? 'border-slate-700 bg-slate-800 text-white'
              : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
          }`}
        >
          <RotateCcw className="h-3.5 w-3.5" />
          ×1 (Reset)
        </button>
        <button
          type="button"
          onClick={() => setShift(1)}
          className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-4 py-1.5 text-xs font-bold transition ${
            shift === 1
              ? 'border-teal-700 bg-teal-700 text-white shadow-xs'
              : 'border-teal-300 bg-teal-50 text-teal-900 hover:bg-teal-100'
          }`}
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          ×10 (Shift 1 left)
        </button>
        <button
          type="button"
          onClick={() => setShift(2)}
          className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-4 py-1.5 text-xs font-bold transition ${
            shift === 2
              ? 'border-amber-600 bg-amber-600 text-white shadow-xs'
              : 'border-amber-300 bg-amber-50 text-amber-950 hover:bg-amber-100'
          }`}
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          ×100 (Shift 2 left)
        </button>
      </div>

      <Scene className="bg-gradient-to-b from-amber-50/50 via-white to-orange-50/30 p-2 sm:p-3">
        <svg viewBox="0 0 680 285" className="h-auto w-full select-none" role="img" aria-label={`Place value house showing ${base} times ${mult} equals ${fmtIN(result)}`}>
          {/* Wooden roof */}
          <polygon points="62,82 340,22 618,82" fill="#b45309" stroke="#78350f" strokeWidth="2.5" strokeLinejoin="round" />
          <polygon points="82,82 340,32 598,82" fill="#d97706" opacity="0.55" />
          <text x="340" y="68" textAnchor="middle" className="fill-amber-50 text-[13px] font-extrabold tracking-wide">
            LOCKED PLACE-VALUE HOUSE (House Never Moves!)
          </text>

          {/* Outer wooden walls */}
          <rect x="86" y="82" width="508" height="162" rx="4" fill="#fef3c7" stroke="#78350f" strokeWidth="3" />

          {/* 5 fixed columns */}
          {HOUSE_COLS.map((col, idx) => {
            const x = roomX + idx * roomW;
            return (
              <g key={col.key}>
                <rect x={x} y="88" width={roomW - 2} height="46" rx="4" fill={col.tint} stroke={col.border} strokeWidth="1.4" />
                <text x={x + (roomW - 2) / 2} y="108" textAnchor="middle" className="fill-slate-900 text-[14px] font-extrabold">
                  {col.label}
                </text>
                <text x={x + (roomW - 2) / 2} y="124" textAnchor="middle" className="fill-slate-600 text-[10px] font-semibold">
                  {col.sub}
                </text>
                {/* Room interior */}
                <rect x={x} y="138" width={roomW - 2} height="100" rx="4" fill="#ffffff" stroke="#d6d3d1" strokeWidth="1.2" />
              </g>
            );
          })}

          {/* Shift arrow banner when shifted */}
          {shift > 0 && (
            <g>
              {(() => {
                const fromX = colCenter(4);
                const toX = colCenter(4 - shift);
                const midX = (fromX + toX) / 2;
                return (
                  <>
                    <path
                      d={`M ${fromX} 152 Q ${midX} 130 ${toX + 8} 152`}
                      fill="none"
                      stroke={shift === 2 ? '#d97706' : '#0f766e'}
                      strokeWidth="2.4"
                      strokeDasharray="5 3"
                    />
                    <polygon
                      points={`${toX + 10},146 ${toX},154 ${toX + 12},156`}
                      fill={shift === 2 ? '#d97706' : '#0f766e'}
                    />
                    <rect x={midX - 50} y="132" width="100" height="17" rx="8" fill={shift === 2 ? '#fef3c7' : '#ccfbf1'} stroke={shift === 2 ? '#d97706' : '#0f766e'} strokeWidth="1" />
                    <text x={midX} y="144" textAnchor="middle" className="fill-slate-900 text-[9.5px] font-bold">
                      ← {shift} {shift === 1 ? 'room' : 'rooms'} (×{mult})
                    </text>
                  </>
                );
              })()}
            </g>
          )}

          {/* Sliding digit tiles */}
          {placedDigits.map((d) => {
            const dx = (d.endCol - d.startCol) * roomW;
            return (
              <g
                key={d.key}
                style={{
                  transform: `translateX(${dx}px)`,
                  transition: 'transform 450ms cubic-bezier(0.22, 1, 0.36, 1)',
                }}
              >
                <rect
                  x={colCenter(d.startCol) - 29}
                  y="162"
                  width="58"
                  height="58"
                  rx="12"
                  fill="#0f766e"
                  stroke="#134e4a"
                  strokeWidth="2"
                />
                <text x={colCenter(d.startCol)} y="201" textAnchor="middle" className="fill-white text-[30px] font-extrabold">
                  {d.ch}
                </text>
              </g>
            );
          })}

          {/* Dotted 0 cushions for empty Ones/Tens rooms */}
          {emptyCols.map((cIdx) => (
            <g key={`zero-${cIdx}`}>
              <rect
                x={colCenter(cIdx) - 29}
                y="162"
                width="58"
                height="58"
                rx="12"
                fill="#fef9c3"
                stroke="#d97706"
                strokeWidth="2.2"
                strokeDasharray="6 4"
              />
              <text x={colCenter(cIdx)} y="201" textAnchor="middle" className="fill-amber-900 text-[30px] font-extrabold">
                0
              </text>
              <text x={colCenter(cIdx)} y="232" textAnchor="middle" className="fill-amber-800 text-[9px] font-bold">
                empty seat
              </text>
            </g>
          ))}

          {/* Wooden foundation */}
          <rect x="74" y="244" width="532" height="14" rx="4" fill="#78350f" />
          <text x="340" y="276" textAnchor="middle" className="fill-slate-800 text-[15px] font-extrabold">
            {base} × {mult} = {fmtIN(result)}
          </text>
        </svg>
      </Scene>

      {shift > 0 && (
        <CoachTip tone="aha" title="Shifted">
          Moved <strong>{shift}</strong> left (<strong>×{mult}</strong>); 0 holds empty seats.
        </CoachTip>
      )}
    </div>
  );
}

function TensAndThousandsTab() {
  const [preset, setPreset] = useState('30x20');
  const [trap, setTrap] = useState(false);

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center justify-center gap-2">
        <Pill
          active={preset === '30x20'}
          onClick={() => {
            setPreset('30x20');
            setTrap(false);
          }}
        >
          30 × 20 = 600
        </Pill>
        <Pill
          active={preset === '5x7000'}
          onClick={() => {
            setPreset('5x7000');
            setTrap(false);
          }}
        >
          5 × 7,000 = 35,000
        </Pill>
        <button
          type="button"
          onClick={() => {
            setPreset('30x20');
            setTrap(true);
          }}
          className={`cursor-pointer rounded-full border px-3.5 py-1.5 text-xs font-bold transition ${
            trap
              ? 'border-amber-500 bg-amber-200 text-amber-950'
              : 'border-amber-300 bg-amber-50 text-amber-900 hover:bg-amber-100'
          }`}
        >
          Is 30 × 20 = 60?
        </button>
      </div>

      {/* Explicit factors of ten */}
      <div className="flex flex-wrap items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 font-mono text-xs font-bold text-slate-800 sm:text-[13px]">
        {preset === '30x20' ? (
          <>
            <span className="rounded bg-teal-50 px-2 py-0.5 text-teal-900">3 × 10</span>
            <span>×</span>
            <span className="rounded bg-sky-50 px-2 py-0.5 text-sky-900">2 × 10</span>
            <span>=</span>
            <span className="rounded bg-amber-50 px-2 py-0.5 text-amber-900">(3 × 2) × (10 × 10)</span>
            <span>=</span>
            <span className="rounded bg-emerald-100 px-2 py-0.5 text-emerald-950">6 × 100 = 600</span>
          </>
        ) : (
          <>
            <span className="rounded bg-teal-50 px-2 py-0.5 text-teal-900">5</span>
            <span>×</span>
            <span className="rounded bg-sky-50 px-2 py-0.5 text-sky-900">7 × 1,000</span>
            <span>=</span>
            <span className="rounded bg-amber-50 px-2 py-0.5 text-amber-900">(5 × 7) × 1,000</span>
            <span>=</span>
            <span className="rounded bg-emerald-100 px-2 py-0.5 text-emerald-950">35 × 1,000 = 35,000</span>
          </>
        )}
      </div>

      <Scene className="bg-gradient-to-b from-slate-50 to-white p-2 sm:p-3">
        {preset === '30x20' ? (
          <svg viewBox="0 0 680 280" className="h-auto w-full select-none" role="img" aria-label="3 tens times 2 tens equals 6 hundred-mats equals 600">
            <text x="340" y="26" textAnchor="middle" className="fill-slate-800 text-[14px] font-bold">
              3 tens × 2 tens = 6 hundreds = 600
            </text>
            <text x="208" y="160" textAnchor="end" className="fill-teal-800 text-[13px] font-extrabold">
              30
            </text>
            <text x="208" y="176" textAnchor="end" className="fill-teal-700 text-[10px] font-semibold">
              (3 tens)
            </text>
            <text x="340" y="48" textAnchor="middle" className="fill-sky-800 text-[12px] font-extrabold">
              20 (2 tens)
            </text>

            {/* 3 rows x 2 cols of hundred-mats */}
            {[0, 1, 2].map((r) =>
              [0, 1].map((c) => {
                const mx = 224 + c * 122;
                const my = 60 + r * 68;
                return (
                  <g key={`${r}-${c}`}>
                    <rect x={mx} y={my} width="110" height="58" rx="8" fill="#ccfbf1" stroke="#0f766e" strokeWidth="2" />
                    {/* Subtle 10x10 grid hint lines */}
                    {[1, 2, 3, 4].map((k) => (
                      <line key={`v-${k}`} x1={mx + k * 22} y1={my + 4} x2={mx + k * 22} y2={my + 54} stroke="#0f766e" strokeWidth="0.6" opacity="0.2" />
                    ))}
                    {[1, 2].map((k) => (
                      <line key={`h-${k}`} x1={mx + 4} y1={my + k * 19.3} x2={mx + 106} y2={my + k * 19.3} stroke="#0f766e" strokeWidth="0.6" opacity="0.2" />
                    ))}
                    <rect x={mx + 29} y={my + 16} width="52" height="26" rx="6" fill="#ffffff" opacity="0.92" />
                    <text x={mx + 55} y={my + 34} textAnchor="middle" className="fill-teal-950 text-[15px] font-extrabold">
                      100
                    </text>
                  </g>
                );
              })
            )}

            <text x="486" y="160" className="fill-emerald-900 text-[16px] font-extrabold">
              = 600
            </text>
            <text x="486" y="178" className="fill-emerald-700 text-[11px] font-semibold">
              (6 hundred-mats)
            </text>
          </svg>
        ) : (
          <svg viewBox="0 0 680 280" className="h-auto w-full select-none" role="img" aria-label="5 rows of 7 thousand-crates equals 35,000">
            <text x="340" y="26" textAnchor="middle" className="fill-slate-800 text-[14px] font-bold">
              5 × 7 thousands = 35 thousands = 35,000
            </text>
            <text x="66" y="158" textAnchor="end" className="fill-teal-800 text-[13px] font-extrabold">
              5 rows
            </text>

            {/* 5 rows x 7 thousand-crates */}
            {[0, 1, 2, 3, 4].map((r) => (
              <g key={r}>
                {[0, 1, 2, 3, 4, 5, 6].map((c) => {
                  const cx = 82 + c * 68;
                  const cy = 48 + r * 43;
                  return (
                    <g key={c}>
                      <rect x={cx} y={cy} width="58" height="33" rx="6" fill={r % 2 === 0 ? '#fef3c7' : '#fde68a'} stroke="#b45309" strokeWidth="1.6" />
                      <line x1={cx + 6} y1={cy + 6} x2={cx + 52} y2={cy + 6} stroke="#92400e" strokeWidth="1" opacity="0.35" />
                      <text x={cx + 29} y={cy + 23} textAnchor="middle" className="fill-amber-950 text-[12px] font-extrabold">
                        1k
                      </text>
                    </g>
                  );
                })}
                <text x="568" y={48 + r * 43 + 22} className="fill-slate-700 text-[12px] font-bold">
                  = 7,000
                </text>
              </g>
            ))}

            <text x="340" y="271" textAnchor="middle" className="fill-emerald-900 text-[14px] font-extrabold">
              35 crates × 1,000 = 35,000
            </text>
          </svg>
        )}
      </Scene>

      {trap ? (
        <CoachTip tone="oops" title="Oops">
          10 × 10 = 100 → <strong>3 × 2 × 100 = 600</strong> (not 60).
        </CoachTip>
      ) : (
        <CoachTip tone="aha" title="Total">
          {preset === '30x20' ? (
            <>6 × 100 = <strong>600</strong></>
          ) : (
            <>35 × 1,000 = <strong>35,000</strong></>
          )}
        </CoachTip>
      )}
    </div>
  );
}

function StretchRectangleTab() {
  // mode: 'base' (16x44=704), 'halveBoth' (8x22=176), 'keep' (8x88=704), 'doubleBoth' (32x88=2816), 'trap'
  const [mode, setMode] = useState('base');

  const isTrap = mode === 'trap';
  const showMode = isTrap ? 'halveBoth' : mode;

  // Uniform scale: 6 px per unit (max width 88 * 6 = 528, max height 32 * 6 = 192)
  const s = 6;
  const cx = 340;
  const cy = 152;
  const baseW = 44 * s; // 264
  const baseH = 16 * s; // 96
  const baseX = cx - baseW / 2;
  const baseY = cy - baseH / 2;

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center justify-center gap-2">
        <Pill active={mode === 'base'} onClick={() => setMode('base')}>
          Reset (16 × 44 = 704)
        </Pill>
        <Pill active={mode === 'halveBoth'} onClick={() => setMode('halveBoth')}>
          Halve BOTH (8 × 22 = 176)
        </Pill>
        <Pill active={mode === 'keep'} onClick={() => setMode('keep')}>
          Halve One, Double One (8 × 88 = 704)
        </Pill>
        <Pill active={mode === 'doubleBoth'} onClick={() => setMode('doubleBoth')}>
          Double Both (32 × 88 = 2,816)
        </Pill>
      </div>

      <div className="flex justify-center">
        <button
          type="button"
          onClick={() => setMode('trap')}
          className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-bold transition ${
            isTrap
              ? 'border-amber-500 bg-amber-200 text-amber-950'
              : 'border-amber-300 bg-amber-50 text-amber-900 hover:bg-amber-100'
          }`}
        >
          <Sparkles className="h-3.5 w-3.5" />
          Oops: Half (352)?
        </button>
      </div>

      <Scene className="bg-gradient-to-b from-slate-50 to-white p-2 sm:p-3">
        <svg viewBox="0 0 680 300" className="h-auto w-full select-none" role="img" aria-label="Stretch rectangle scaling comparison from 16 times 44 equals 704">
          <text x="340" y="26" textAnchor="middle" className="fill-slate-800 text-[14px] font-bold">
            {showMode === 'base' && 'Start rectangle: 16 × 44 = 704 (1×)'}
            {showMode === 'halveBoth' && 'Halve BOTH sides: 8 × 22 = 176 (one-fourth of 704!)'}
            {showMode === 'keep' && 'Halve 16 → 8, Double 44 → 88: still 704 (exact same size!)'}
            {showMode === 'doubleBoth' && 'Double BOTH sides: 32 × 88 = 2,816 (4× as big!)'}
          </text>

          {/* BASE 16 x 44 */}
          {showMode === 'base' && (
            <g>
              <rect x={baseX} y={baseY} width={baseW} height={baseH} rx="8" fill="#ccfbf1" stroke="#0f766e" strokeWidth="2.5" />
              <text x={cx} y={cy - 4} textAnchor="middle" className="fill-teal-950 text-[22px] font-extrabold">
                704
              </text>
              <text x={cx} y={cy + 16} textAnchor="middle" className="fill-teal-800 text-[12px] font-semibold">
                16 × 44
              </text>
              <text x={cx} y={baseY - 10} textAnchor="middle" className="fill-sky-800 text-[12px] font-bold">
                44 wide
              </text>
              <text x={baseX - 10} y={cy + 4} textAnchor="end" className="fill-teal-800 text-[12px] font-bold">
                16 tall
              </text>
            </g>
          )}

          {/* HALVE BOTH: 4 tiled 8x22 quarters inside dashed 16x44 */}
          {showMode === 'halveBoth' && (
            <g>
              {/* Dashed original 16 x 44 outline */}
              <rect x={baseX - 3} y={baseY - 3} width={baseW + 6} height={baseH + 6} rx="10" fill="none" stroke="#334155" strokeWidth="2.2" strokeDasharray="6 4" />
              {/* 4 identical 8x22 quarters */}
              {[0, 1].map((r) =>
                [0, 1].map((c) => {
                  const qx = baseX + c * (baseW / 2);
                  const qy = baseY + r * (baseH / 2);
                  const kept = r === 0 && c === 0;
                  return (
                    <g key={`${r}-${c}`}>
                      <rect
                        x={qx + 1}
                        y={qy + 1}
                        width={baseW / 2 - 2}
                        height={baseH / 2 - 2}
                        rx="6"
                        fill={kept ? '#0f766e' : '#fef3c7'}
                        stroke={kept ? '#134e4a' : '#d97706'}
                        strokeWidth={kept ? 2.2 : 1.4}
                        strokeDasharray={kept ? 'none' : '4 3'}
                      />
                      <text
                        x={qx + baseW / 4}
                        y={qy + baseH / 4 + 1}
                        textAnchor="middle"
                        className={`text-[13px] font-extrabold ${kept ? 'fill-white' : 'fill-amber-900'}`}
                      >
                        176
                      </text>
                      <text
                        x={qx + baseW / 4}
                        y={qy + baseH / 4 + 15}
                        textAnchor="middle"
                        className={`text-[9.5px] font-bold ${kept ? 'fill-teal-100' : 'fill-amber-800'}`}
                      >
                        {kept ? '8 × 22 (kept!)' : 'cut away'}
                      </text>
                    </g>
                  );
                })
              )}
              <text x={cx} y={baseY - 14} textAnchor="middle" className="fill-slate-700 text-[11px] font-bold">
                Dashed outline = original 16 × 44 = 704 (holds FOUR 8 × 22 quarters!)
              </text>
              <text x={cx} y={baseY + baseH + 26} textAnchor="middle" className="fill-emerald-900 text-[13px] font-extrabold">
                176 + 176 + 176 + 176 = 704  →  176 is ¼ of 704
              </text>
            </g>
          )}

          {/* HALVE ONE, DOUBLE ONE: 8 x 88 = 704 */}
          {showMode === 'keep' && (
            <g>
              {/* Faint original outline */}
              <rect x={baseX} y={baseY} width={baseW} height={baseH} rx="6" fill="none" stroke="#94a3b8" strokeWidth="1.8" strokeDasharray="5 4" />
              <text x={cx} y={baseY - 10} textAnchor="middle" className="fill-slate-500 text-[11px] font-bold">
                Original dashed: 16 × 44 = 704
              </text>

              {/* Stretched 8 x 88 */}
              <rect x={cx - (88 * s) / 2} y={cy - (8 * s) / 2} width={88 * s} height={8 * s} rx="7" fill="#ccfbf1" stroke="#0f766e" strokeWidth="2.4" />
              <line x1={cx} y1={cy - (8 * s) / 2} x2={cx} y2={cy + (8 * s) / 2} stroke="#0f766e" strokeWidth="1.6" strokeDasharray="4 3" />
              <text x={cx - 132} y={cy + 5} textAnchor="middle" className="fill-teal-950 text-[14px] font-extrabold">
                8 × 44 = 352
              </text>
              <text x={cx + 132} y={cy + 5} textAnchor="middle" className="fill-teal-950 text-[14px] font-extrabold">
                8 × 44 = 352
              </text>
              <text x={cx} y={cy + 68} textAnchor="middle" className="fill-emerald-900 text-[13px] font-extrabold">
                8 tall × 88 wide = 704 (same size as 16 × 44!)
              </text>
            </g>
          )}

          {/* DOUBLE BOTH: 32 x 88 = 2,816 (four 16x44 blocks) */}
          {showMode === 'doubleBoth' && (
            <g>
              {[0, 1].map((r) =>
                [0, 1].map((c) => {
                  const bx = cx - baseW + c * baseW;
                  const by = cy - baseH + r * baseH;
                  const isOrig = r === 0 && c === 0;
                  return (
                    <g key={`${r}-${c}`}>
                      <rect
                        x={bx + 1}
                        y={by + 1}
                        width={baseW - 2}
                        height={baseH - 2}
                        rx="7"
                        fill={isOrig ? '#0f766e' : '#bae6fd'}
                        stroke={isOrig ? '#134e4a' : '#0284c7'}
                        strokeWidth="2"
                      />
                      <text
                        x={bx + baseW / 2}
                        y={by + baseH / 2 + 2}
                        textAnchor="middle"
                        className={`text-[18px] font-extrabold ${isOrig ? 'fill-white' : 'fill-sky-950'}`}
                      >
                        704
                      </text>
                      <text
                        x={bx + baseW / 2}
                        y={by + baseH / 2 + 19}
                        textAnchor="middle"
                        className={`text-[10.5px] font-bold ${isOrig ? 'fill-teal-100' : 'fill-sky-800'}`}
                      >
                        {isOrig ? 'original 16 × 44' : 'extra copy'}
                      </text>
                    </g>
                  );
                })
              )}
              <text x={cx} y={cy + baseH + 26} textAnchor="middle" className="fill-sky-950 text-[13px] font-extrabold">
                32 × 88 = 4 × 704 = 2,816!
              </text>
            </g>
          )}
        </svg>
      </Scene>

      {isTrap ? (
        <CoachTip tone="oops" title="Oops">
          Halving both sides = ¼ → <strong>176</strong> (not 352).
        </CoachTip>
      ) : showMode !== 'base' ? (
        <CoachTip tone="aha" title={showMode === 'keep' ? 'Balanced' : 'Scaled'}>
          {showMode === 'halveBoth' && <>4 × 176 = 704 (¼ of original)</>}
          {showMode === 'keep' && <>8 × 88 = 16 × 44 = <strong>704</strong></>}
          {showMode === 'doubleBoth' && (
            <>
              <Maximize2 className="mr-1 inline h-3.5 w-3.5" />
              4 × 704 = <strong>2,816</strong>
            </>
          )}
        </CoachTip>
      ) : null}
    </div>
  );
}

export default function S02ZeroShiftSliderSim() {
  const [tab, setTab] = useState('shift');

  return (
    <LabShell>
      <div className="flex flex-wrap items-center justify-center gap-2">
        {TABS.map((t) => (
          <Pill key={t.id} active={tab === t.id} onClick={() => setTab(t.id)}>
            {t.label}
          </Pill>
        ))}
      </div>

      {tab === 'shift' && <SlideLeftTab />}
      {tab === 'tens' && <TensAndThousandsTab />}
      {tab === 'stretch' && <StretchRectangleTab />}
    </LabShell>
  );
}
