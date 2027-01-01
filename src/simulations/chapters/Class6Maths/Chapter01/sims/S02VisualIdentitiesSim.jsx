import { useMemo, useState } from 'react';
import { LabShell, Pill, Scene, SliderControl, StepperControl } from './MathUI';

const PROOFS = [
  { id: 'odds', label: 'Odd Sums → n²', minN: 2, maxN: 6, defN: 4 },
  { id: 'twin', label: 'Twin Triangles → n²', minN: 2, maxN: 6, defN: 4 },
  { id: 'pyramid', label: 'Pyramid → n²', minN: 2, maxN: 6, defN: 4 },
  { id: 'hexcube', label: 'Hex Shells → n³', minN: 2, maxN: 4, defN: 4 },
];

const GNOMON_COLORS = ['#0f766e', '#0ea5e9', '#f59e0b', '#e11d48', '#8b5cf6', '#10b981'];
const PYRAMID_BAND_COLORS = [
  '#0f766e',
  '#0284c7',
  '#4f46e5',
  '#9333ea',
  '#db2777',
  '#e11d48',
  '#ea580c',
  '#d97706',
  '#65a30d',
  '#16a34a',
  '#0891b2',
];
const SUB_DIGITS = ['₀', '₁', '₂', '₃', '₄', '₅', '₆', '₇', '₈', '₉'];
const sub = (k) => String(k).split('').map((d) => SUB_DIGITS[Number(d)]).join('');
const SHELL_COLORS = [
  { top: '#fde047', left: '#eab308', right: '#ca8a04', dot: '#eab308', label: '1' },
  { top: '#7dd3fc', left: '#0284c7', right: '#0369a1', dot: '#0284c7', label: '7' },
  { top: '#fda4af', left: '#e11d48', right: '#be123c', dot: '#e11d48', label: '19' },
  { top: '#5eead4', left: '#0d9488', right: '#0f766e', dot: '#0d9488', label: '37' },
];

const ISO_DX = Math.cos(Math.PI / 6);
const ISO_DY = Math.sin(Math.PI / 6);

function isoPoint(x, y, z, s, cx, cy) {
  return {
    px: cx + (x - y) * ISO_DX * s,
    py: cy + (x + y) * ISO_DY * s - z * s,
  };
}

function isoCubeFaces(x, y, z, s, cx, cy) {
  const p001 = isoPoint(x, y, z + 1, s, cx, cy);
  const p101 = isoPoint(x + 1, y, z + 1, s, cx, cy);
  const p111 = isoPoint(x + 1, y + 1, z + 1, s, cx, cy);
  const p011 = isoPoint(x, y + 1, z + 1, s, cx, cy);
  const p110 = isoPoint(x + 1, y + 1, z, s, cx, cy);
  const p100 = isoPoint(x + 1, y, z, s, cx, cy);
  const p010 = isoPoint(x, y + 1, z, s, cx, cy);
  const pts = (arr) => arr.map((p) => `${p.px.toFixed(1)},${p.py.toFixed(1)}`).join(' ');
  return {
    top: pts([p001, p101, p111, p011]),
    right: pts([p101, p111, p110, p100]),
    left: pts([p011, p111, p110, p010]),
  };
}

function lerp(a, b, t) {
  return a + (b - a) * t;
}

export function S02VisualIdentitiesSim() {
  const [proofId, setProofId] = useState('odds');
  const [n, setN] = useState(4);
  const [progress, setProgress] = useState(100);

  const meta = PROOFS.find((p) => p.id === proofId);
  const clampedN = Math.max(meta.minN, Math.min(n, meta.maxN));
  const t = progress / 100;

  function selectProof(id) {
    const nextMeta = PROOFS.find((p) => p.id === id);
    setProofId(id);
    setN(nextMeta.defN);
    setProgress(id === 'hexcube' ? 50 : 100);
  }

  const noteText = useMemo(() => {
    if (proofId === 'odds') {
      const odds = Array.from({ length: clampedN }, (_, i) => 2 * i + 1).join(' + ');
      return `${odds} = ${clampedN}² = ${clampedN * clampedN}. Folding each odd strip into an L-gnomon fills the square exactly.`;
    }
    if (proofId === 'twin') {
      const tPrev = ((clampedN - 1) * clampedN) / 2;
      const tCurr = (clampedN * (clampedN + 1)) / 2;
      return `T${sub(clampedN - 1)} (${tPrev}) + T${sub(clampedN)} (${tCurr}) = ${clampedN}² = ${clampedN * clampedN}. Rearranging the smaller staircase locks cleanly onto the larger one.`;
    }
    if (proofId === 'pyramid') {
      const up = Array.from({ length: clampedN }, (_, i) => i + 1);
      const down = Array.from({ length: clampedN - 1 }, (_, i) => clampedN - 1 - i);
      return `${[...up, ...down].join(' + ')} = ${clampedN}² = ${clampedN * clampedN}. Each pyramid column maps 1-to-1 onto a diagonal band of the square.`;
    }
    const hexTerms = Array.from({ length: clampedN }, (_, i) => 1 + 3 * i * (i + 1)).join(' + ');
    return `${hexTerms} = ${clampedN}³ = ${clampedN ** 3}. Peeling each outer 3-face cubic shell exposes an exact centred hexagonal array of unit cubes.`;
  }, [proofId, clampedN]);

  const sliderLabel =
    proofId === 'hexcube' ? 'Peel Shells' : proofId === 'odds' ? 'Wrap L-Strips' : 'Combine';

  return (
    <LabShell
      question="How can pictures prove why odd sums, twin triangles, pyramids, and hex shells form squares and cubes?"
      note={noteText}
    >
      <div className="flex flex-wrap items-center justify-center gap-2">
        {PROOFS.map((p) => (
          <Pill key={p.id} active={proofId === p.id} onClick={() => selectProof(p.id)}>
            {p.label}
          </Pill>
        ))}
        <StepperControl label="n" value={clampedN} min={meta.minN} max={meta.maxN} onChange={setN} />
      </div>

      <div className="grid grid-cols-1 gap-2 sm:grid-cols-[1fr_auto] sm:items-center">
        <SliderControl
          label={sliderLabel}
          value={progress}
          min={0}
          max={100}
          onChange={setProgress}
          displayValue={`${progress}%`}
        />
        <div className="flex justify-center gap-1.5">
          <Pill active={progress === 0} onClick={() => setProgress(0)}>
            {proofId === 'hexcube' ? 'Assembled' : 'Split'}
          </Pill>
          <Pill active={progress === 100} onClick={() => setProgress(100)}>
            {proofId === 'hexcube' ? 'Peel Full' : 'Prove Square'}
          </Pill>
        </div>
      </div>

      <Scene>
        <svg viewBox="0 0 680 310" className="mx-auto block h-auto max-h-[310px] w-full">
          {proofId === 'odds' && (
            <g>
              {(() => {
                const cell = 28;
                const gap = 4;
                const step = cell + gap;
                const totalSq = clampedN * step - gap;
                const sqLeft = 340 - totalSq / 2;
                const sqTop = 155 - totalSq / 2;
                const tiles = [];

                let unitCounter = 0;
                for (let k = 0; k < clampedN; k += 1) {
                  const len = 2 * k + 1;
                  const stripLeft = 340 - (len * step - gap) / 2;
                  const stripY = 48 + k * 34;
                  const color = GNOMON_COLORS[k % GNOMON_COLORS.length];

                  for (let idx = 0; idx < len; idx += 1) {
                    const startX = stripLeft + idx * step;
                    const startY = stripY;
                    let r;
                    let c;
                    if (idx < k) {
                      r = idx;
                      c = k;
                    } else if (idx === k) {
                      r = k;
                      c = k;
                    } else {
                      r = k;
                      c = 2 * k - idx;
                    }
                    const targetX = sqLeft + c * step;
                    const targetY = sqTop + (clampedN - 1 - r) * step;
                    unitCounter += 1;
                    tiles.push(
                      <rect
                        key={unitCounter}
                        x={lerp(startX, targetX, t)}
                        y={lerp(startY, targetY, t)}
                        width={cell}
                        height={cell}
                        rx={6}
                        fill={color}
                        stroke="#ffffff"
                        strokeWidth={1.5}
                      />
                    );
                  }
                }
                return tiles;
              })()}
            </g>
          )}

          {proofId === 'twin' && (
            <g>
              {(() => {
                const cell = 28;
                const gap = 4;
                const step = cell + gap;
                const sqSpan = clampedN * step - gap;
                const leftOriginX = 340 - sqSpan / 2;
                const leftOriginY = 155 - sqSpan / 2;
                const elems = [];

                // Triangle T_n anchored on the left-bottom staircase
                for (let r = 0; r < clampedN; r += 1) {
                  for (let c = 0; c <= r; c += 1) {
                    const x0 = 135 + c * step;
                    const x1 = leftOriginX + c * step;
                    const y = leftOriginY + r * step;
                    elems.push(
                      <rect
                        key={`tn-${r}-${c}`}
                        x={lerp(x0, x1, t)}
                        y={y}
                        width={cell}
                        height={cell}
                        rx={6}
                        fill="#0f766e"
                        stroke="#ffffff"
                        strokeWidth={1.5}
                      />
                    );
                  }
                }

                // Triangle T_{n-1}: separated on right, rotates & slides into upper-right complement
                for (let r = 0; r < clampedN - 1; r += 1) {
                  for (let c = r + 1; c < clampedN; c += 1) {
                    const sepR = r;
                    const sepC = c - r - 1;
                    const xSep = 415 + sepC * step;
                    const ySep = leftOriginY + (clampedN - 1 - sepR) * step;
                    const xTarget = leftOriginX + c * step;
                    const yTarget = leftOriginY + r * step;
                    elems.push(
                      <rect
                        key={`tm-${r}-${c}`}
                        x={lerp(xSep, xTarget, t)}
                        y={lerp(ySep, yTarget, t)}
                        width={cell}
                        height={cell}
                        rx={6}
                        fill="#f59e0b"
                        stroke="#ffffff"
                        strokeWidth={1.5}
                      />
                    );
                  }
                }

                const tnMidSep = 135 + sqSpan / 2;
                const tmSpan = (clampedN - 2) * step + cell;
                const tmMidSep = 415 + tmSpan / 2;

                return (
                  <g>
                    {elems}
                    <text
                      x={lerp(tnMidSep, 272, t)}
                      y={278}
                      textAnchor="middle"
                      className="fill-teal-800 font-mono text-[13px] font-bold"
                    >
                      T{sub(clampedN)} = {(clampedN * (clampedN + 1)) / 2}
                    </text>
                    <text
                      x={lerp(tmMidSep, 408, t)}
                      y={278}
                      textAnchor="middle"
                      className="fill-amber-700 font-mono text-[13px] font-bold"
                    >
                      T{sub(clampedN - 1)} = {((clampedN - 1) * clampedN) / 2}
                    </text>
                  </g>
                );
              })()}
            </g>
          )}

          {proofId === 'pyramid' && (
            <g>
              {(() => {
                const cell = 26;
                const gap = 5;
                const step = cell + gap;
                const sqSpan = clampedN * step - gap;
                const sqLeft = 340 - sqSpan / 2;
                const sqTop = 155 - sqSpan / 2;
                const pyrGapX = 32;
                const pyrCenter = 340;
                const pyrBottom = 238;
                const nodes = [];

                for (let r = 0; r < clampedN; r += 1) {
                  for (let c = 0; c < clampedN; c += 1) {
                    const diag = r + c; // 0 .. 2n-2
                    const posInDiag = diag < clampedN ? r : clampedN - 1 - c;
                    const diagColOffset = diag - (clampedN - 1);
                    const startX = pyrCenter + diagColOffset * pyrGapX;
                    const startY = pyrBottom - posInDiag * 26;
                    const targetX = sqLeft + c * step + cell / 2;
                    const targetY = sqTop + r * step + cell / 2;
                    const bandColor = PYRAMID_BAND_COLORS[diag % PYRAMID_BAND_COLORS.length];

                    nodes.push(
                      <circle
                        key={`p-${r}-${c}`}
                        cx={lerp(startX, targetX, t)}
                        cy={lerp(startY, targetY, t)}
                        r={10}
                        fill={bandColor}
                        stroke="#ffffff"
                        strokeWidth={1.5}
                      />
                    );
                  }
                }
                const colLabels = [];
                const colLabelOpacity = Math.max(0, 1 - t / 0.4);
                if (colLabelOpacity > 0.02) {
                  for (let diag = 0; diag <= 2 * clampedN - 2; diag += 1) {
                    const count = diag < clampedN ? diag + 1 : 2 * clampedN - 1 - diag;
                    const colX = pyrCenter + (diag - (clampedN - 1)) * pyrGapX;
                    colLabels.push(
                      <text
                        key={`plbl-${diag}`}
                        x={colX}
                        y={268}
                        textAnchor="middle"
                        fill={PYRAMID_BAND_COLORS[diag % PYRAMID_BAND_COLORS.length]}
                        fillOpacity={colLabelOpacity}
                        className="font-mono text-[12px] font-bold"
                      >
                        {count}
                      </text>
                    );
                  }
                }
                return (
                  <g>
                    {nodes}
                    {colLabels}
                  </g>
                );
              })()}
            </g>
          )}

          {proofId === 'hexcube' && (
            <g>
              {(() => {
                const cubesList = [];
                const s = clampedN === 2 ? 27 : clampedN === 3 ? 22 : 18;
                const baseCy = 186;
                const baseCx = 232;
                const sepTargets =
                  clampedN === 2
                    ? [145, 290]
                    : clampedN === 3
                      ? [100, 195, 315]
                      : [74, 152, 248, 368];

                for (let x = 0; x < clampedN; x += 1) {
                  for (let y = 0; y < clampedN; y += 1) {
                    for (let z = 0; z < clampedN; z += 1) {
                      const shellIdx = Math.max(
                        clampedN - 1 - x,
                        clampedN - 1 - y,
                        clampedN - 1 - z
                      );
                      cubesList.push({ x, y, z, shellIdx, depth: x + y + z });
                    }
                  }
                }

                // When assembled (t close to 0), sort strictly back-to-front by x+y+z;
                // once shells slide apart horizontally, keep outer shells first (highest shellIdx -> 0).
                cubesList.sort((a, b) => {
                  if (t > 0.25 && a.shellIdx !== b.shellIdx) {
                    return b.shellIdx - a.shellIdx;
                  }
                  return a.depth - b.depth || a.x - b.x || a.y - b.y;
                });

                const cubeNodes = cubesList.map(({ x, y, z, shellIdx }) => {
                  const style = SHELL_COLORS[shellIdx];
                  const cx = lerp(baseCx, sepTargets[shellIdx], t);
                  const faces = isoCubeFaces(x, y, z, s, cx, baseCy);
                  return (
                    <g key={`${x}-${y}-${z}`}>
                      <polygon
                        points={faces.top}
                        fill={style.top}
                        stroke="#0f172a"
                        strokeOpacity={0.35}
                        strokeWidth={1}
                      />
                      <polygon
                        points={faces.left}
                        fill={style.left}
                        stroke="#0f172a"
                        strokeOpacity={0.35}
                        strokeWidth={1}
                      />
                      <polygon
                        points={faces.right}
                        fill={style.right}
                        stroke="#0f172a"
                        strokeOpacity={0.35}
                        strokeWidth={1}
                      />
                    </g>
                  );
                });

                // Right panel: matching concentric Hexagonal dot array
                const hexDots = [];
                const R = clampedN - 1;
                const spacing = clampedN <= 3 ? 23 : 17;
                const hx0 = 562;
                const hy0 = 148;
                for (let q = -R; q <= R; q += 1) {
                  for (let r = -R; r <= R; r += 1) {
                    const sc = -q - r;
                    const ring = Math.max(Math.abs(q), Math.abs(r), Math.abs(sc));
                    if (ring > R) continue;
                    const px = hx0 + spacing * (q + r / 2);
                    const py = hy0 + spacing * (Math.sqrt(3) / 2) * r;
                    hexDots.push(
                      <circle
                        key={`h-${q}-${r}`}
                        cx={px}
                        cy={py}
                        r={clampedN <= 3 ? 8 : 6}
                        fill={SHELL_COLORS[ring].dot}
                        stroke="#ffffff"
                        strokeWidth={1.3}
                      />
                    );
                  }
                }

                const shellLabelOpacity = Math.max(0, (t - 0.35) / 0.65);

                return (
                  <g>
                    {cubeNodes}
                    {shellLabelOpacity > 0.02 &&
                      Array.from({ length: clampedN }, (_, shellIdx) => (
                        <text
                          key={`sc-${shellIdx}`}
                          x={sepTargets[shellIdx]}
                          y={269}
                          textAnchor="middle"
                          fill={SHELL_COLORS[shellIdx].right}
                          fillOpacity={shellLabelOpacity}
                          className="font-mono text-[12px] font-extrabold"
                        >
                          {SHELL_COLORS[shellIdx].label}
                        </text>
                      ))}
                    {hexDots}
                    <text
                      x={220}
                      y={292}
                      textAnchor="middle"
                      className="fill-slate-700 font-mono text-[13px] font-bold"
                    >
                      {clampedN}³ = {clampedN ** 3} unit cubes (1 + 7{clampedN >= 3 ? ' + 19' : ''}{clampedN >= 4 ? ' + 37' : ''})
                    </text>
                    <text
                      x={562}
                      y={292}
                      textAnchor="middle"
                      className="fill-slate-700 font-mono text-[12.5px] font-bold"
                    >
                      H{sub(clampedN)} = {1 + 3 * clampedN * (clampedN - 1)} (cumulative dots)
                    </text>
                  </g>
                );
              })()}
            </g>
          )}
        </svg>
      </Scene>
    </LabShell>
  );
}
