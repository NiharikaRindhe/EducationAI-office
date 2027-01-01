import { useMemo, useState } from 'react';
import { LabShell, Pill, Scene, SequenceStrip, StepperControl } from './MathUI';

const FAMILIES = [
  { id: 'triangular', label: 'Triangular', maxN: 6 },
  { id: 'square', label: 'Square', maxN: 6 },
  { id: 'cube', label: 'Cube', maxN: 5 },
  { id: 'hexagonal', label: 'Centred Hexagonal', maxN: 5 },
];

const WEDGE_COLORS = ['#0f766e', '#0284c7', '#2563eb', '#0d9488', '#0369a1', '#4f46e5'];
const SUB_DIGITS = ['₀', '₁', '₂', '₃', '₄', '₅', '₆', '₇', '₈', '₉'];
const sub = (k) => String(k).split('').map((d) => SUB_DIGITS[Number(d)]).join('');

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

export function S01FigurativeLatticeSim() {
  const [family, setFamily] = useState('triangular');
  const [n, setN] = useState(4);
  const [highlightNew, setHighlightNew] = useState(true);

  const meta = FAMILIES.find((f) => f.id === family);
  const clampedN = Math.min(n, meta.maxN);

  const sequence = useMemo(() => {
    const out = [];
    for (let k = 1; k <= meta.maxN; k += 1) {
      if (family === 'triangular') out.push((k * (k + 1)) / 2);
      else if (family === 'square') out.push(k * k);
      else if (family === 'cube') out.push(k * k * k);
      else out.push(1 + 3 * k * (k - 1));
    }
    return out;
  }, [family, meta.maxN]);

  const currentVal = sequence[clampedN - 1];
  const prevVal = clampedN > 1 ? sequence[clampedN - 2] : 0;
  const deltaVal = currentVal - prevVal;

  const noteText = useMemo(() => {
    if (family === 'triangular') {
      if (clampedN === 1) return 'Stage 1: Base unit = 1 dot (T₁).';
      const terms = Array.from({ length: clampedN }, (_, i) => i + 1).join(' + ');
      return `Stage ${clampedN}: ${terms} = ${currentVal}. Adding row ${clampedN} (+${clampedN} dots) creates the next triangular number.`;
    }
    if (family === 'square') {
      if (clampedN === 1) return 'Stage 1: 1 × 1 = 1. Base unit = 1 tile.';
      return `Stage ${clampedN}: ${clampedN} × ${clampedN} = ${currentVal}. Each outer L-gnomon adds 2(${clampedN}) − 1 = ${deltaVal} ${deltaVal === 1 ? 'tile' : 'tiles'}.`;
    }
    if (family === 'cube') {
      if (clampedN === 1) return 'Stage 1: 1 × 1 × 1 = 1 unit cube. Base unit = 1.';
      return `Stage ${clampedN}: ${clampedN} × ${clampedN} × ${clampedN} = ${currentVal} unit cubes (outer layer adds +${deltaVal}).`;
    }
    if (clampedN === 1) return 'Stage 1: 1 centre + 6 × T₀ (0) = 1. Base unit = 1 dot.';
    const tPrev = ((clampedN - 1) * clampedN) / 2;
    return `Stage ${clampedN}: 1 centre + 6 × T${sub(clampedN - 1)} (${tPrev}) = ${currentVal}. Outer ring adds +${deltaVal} dots.`;
  }, [family, clampedN, currentVal, deltaVal]);

  function handleFamilyChange(nextId) {
    const nextMeta = FAMILIES.find((f) => f.id === nextId);
    setFamily(nextId);
    if (n > nextMeta.maxN) setN(nextMeta.maxN);
  }

  return (
    <LabShell
      question="Why do numbers form triangular, square, cubic, and hexagonal shapes?"
      note={noteText}
    >
      <div className="flex flex-wrap items-center justify-center gap-2">
        {FAMILIES.map((f) => (
          <Pill key={f.id} active={family === f.id} onClick={() => handleFamilyChange(f.id)}>
            {f.label}
          </Pill>
        ))}
        <StepperControl label="n" value={clampedN} min={1} max={meta.maxN} onChange={setN} />
        <Pill active={highlightNew} onClick={() => setHighlightNew((v) => !v)}>
          {family === 'hexagonal' ? 'Show 6 Wedges / Ring' : 'Highlight New Layer'}
        </Pill>
      </div>

      <Scene>
        <svg viewBox="0 0 680 300" className="mx-auto block h-auto max-h-[300px] w-full">
          {family === 'triangular' && (
            <g>
              {Array.from({ length: clampedN }, (_, rIdx) => {
                const row = rIdx + 1;
                const y = 150 - ((clampedN - 1) * 34) / 2 + rIdx * 34;
                const isNew = highlightNew && row === clampedN && clampedN > 1;
                return (
                  <g key={row}>
                    {isNew && (
                      <rect
                        x={245 - ((row - 1) * 38) / 2 - 20}
                        y={y - 16}
                        width={(row - 1) * 38 + 40}
                        height={32}
                        rx={16}
                        fill="#fef3c7"
                        stroke="#f59e0b"
                        strokeDasharray="4 3"
                      />
                    )}
                    {Array.from({ length: row }, (_, cIdx) => {
                      const x = 245 - ((row - 1) * 38) / 2 + cIdx * 38;
                      return (
                        <circle
                          key={cIdx}
                          cx={x}
                          cy={y}
                          r={11}
                          fill={isNew ? '#d97706' : '#0f766e'}
                        />
                      );
                    })}
                    <text
                      x={245 + (clampedN * 38) / 2 + 24}
                      y={y + 4}
                      className="fill-slate-500 font-mono text-[12px] font-bold"
                    >
                      +{row}
                    </text>
                  </g>
                );
              })}
            </g>
          )}

          {family === 'square' && (
            <g>
              {Array.from({ length: clampedN }, (_, r) =>
                Array.from({ length: clampedN }, (_, c) => {
                  const tile = 32;
                  const gap = 5;
                  const span = clampedN * tile + (clampedN - 1) * gap;
                  const x = 245 - span / 2 + c * (tile + gap);
                  const y = 150 - span / 2 + r * (tile + gap);
                  const isNew = highlightNew && clampedN > 1 && (r === clampedN - 1 || c === clampedN - 1);
                  return (
                    <rect
                      key={`${r}-${c}`}
                      x={x}
                      y={y}
                      width={tile}
                      height={tile}
                      rx={7}
                      fill={isNew ? '#f59e0b' : '#0f766e'}
                      stroke={isNew ? '#b45309' : '#115e59'}
                      strokeWidth={1.5}
                    />
                  );
                })
              )}
            </g>
          )}

          {family === 'cube' && (
            <g>
              {(() => {
                const cubes = [];
                const s = clampedN <= 3 ? 34 : clampedN === 4 ? 27 : 22;
                const cy = 150;
                for (let x = 0; x < clampedN; x += 1) {
                  for (let y = 0; y < clampedN; y += 1) {
                    for (let z = 0; z < clampedN; z += 1) {
                      const isShell =
                        highlightNew &&
                        clampedN > 1 &&
                        (x === clampedN - 1 || y === clampedN - 1 || z === clampedN - 1);
                      const off = 0.14;
                      const ox = isShell && x === clampedN - 1 ? x + off : x;
                      const oy = isShell && y === clampedN - 1 ? y + off : y;
                      const oz = isShell && z === clampedN - 1 ? z + off : z;
                      const faces = isoCubeFaces(ox, oy, oz, s, 245, cy);
                      cubes.push(
                        <g key={`${x}-${y}-${z}`}>
                          <polygon
                            points={faces.top}
                            fill={isShell ? '#fde68a' : '#5eead4'}
                            fillOpacity={isShell ? 0.62 : 1}
                            stroke={isShell ? '#b45309' : '#0f172a'}
                            strokeOpacity={isShell ? 0.85 : 0.35}
                            strokeWidth={isShell ? 1.1 : 1}
                          />
                          <polygon
                            points={faces.left}
                            fill={isShell ? '#fbbf24' : '#14b8a6'}
                            fillOpacity={isShell ? 0.62 : 1}
                            stroke={isShell ? '#b45309' : '#0f172a'}
                            strokeOpacity={isShell ? 0.85 : 0.35}
                            strokeWidth={isShell ? 1.1 : 1}
                          />
                          <polygon
                            points={faces.right}
                            fill={isShell ? '#f59e0b' : '#0f766e'}
                            fillOpacity={isShell ? 0.62 : 1}
                            stroke={isShell ? '#92400e' : '#0f172a'}
                            strokeOpacity={isShell ? 0.85 : 0.35}
                            strokeWidth={isShell ? 1.1 : 1}
                          />
                        </g>
                      );
                    }
                  }
                }
                return cubes;
              })()}
            </g>
          )}

          {family === 'hexagonal' && (
            <g>
              {(() => {
                const dots = [];
                const spacing = clampedN <= 3 ? 32 : clampedN === 4 ? 25 : 21;
                const R = clampedN - 1;
                const rDot = clampedN <= 3 ? 11 : clampedN === 4 ? 9 : 7.5;
                for (let q = -R; q <= R; q += 1) {
                  for (let r = -R; r <= R; r += 1) {
                    const sCoord = -q - r;
                    const ring = Math.max(Math.abs(q), Math.abs(r), Math.abs(sCoord));
                    if (ring > R) continue;
                    const px = 245 + spacing * (q + r / 2);
                    const py = 150 + spacing * (Math.sqrt(3) / 2) * r;
                    let fill = '#0f766e';
                    let stroke = '#ffffff';
                    let strokeWidth = 1.5;
                    if (ring === 0) {
                      fill = '#f59e0b';
                    } else if (highlightNew && clampedN > 1) {
                      const angle = Math.atan2(py - 150, px - 245);
                      const sector = Math.floor(((angle + Math.PI + 0.01) / (Math.PI / 3))) % 6;
                      fill = WEDGE_COLORS[sector];
                      if (ring === R) {
                        stroke = '#f59e0b';
                        strokeWidth = 2.8;
                      }
                    }
                    dots.push(
                      <circle
                        key={`${q}-${r}`}
                        cx={px}
                        cy={py}
                        r={rDot}
                        fill={fill}
                        stroke={stroke}
                        strokeWidth={strokeWidth}
                      />
                    );
                  }
                }
                return dots;
              })()}
            </g>
          )}

          {/* Clean Equation & Layer Summary Card */}
          <g transform="translate(435, 58)">
            <rect x={0} y={0} width={220} height={184} rx={16} fill="#ffffff" stroke="#e2e8f0" />
            <text x={18} y={32} className="fill-slate-400 text-[11px] font-bold uppercase tracking-wider">
              {meta.label} · n = {clampedN}
            </text>
            <text x={18} y={82} className="fill-teal-800 font-mono text-[42px] font-extrabold">
              {currentVal}
            </text>
            <line x1={18} y1={102} x2={202} y2={102} stroke="#e2e8f0" />
            <text x={18} y={128} className="fill-slate-700 font-mono text-[13px] font-bold">
              {clampedN === 1
                ? 'Base unit = 1'
                : `${prevVal} + ${deltaVal} = ${currentVal}`}
            </text>
            <text x={18} y={154} className="fill-slate-500 text-[12px] font-medium">
              {family === 'triangular' &&
                (clampedN === 1 ? 'Base: 1 dot (T₁)' : `Sum 1..${clampedN} = ${clampedN}(${clampedN}+1)/2`)}
              {family === 'square' &&
                (clampedN === 1 ? 'Base: 1 tile (1²)' : `${clampedN}² (add odd layer +${deltaVal})`)}
              {family === 'cube' &&
                (clampedN === 1 ? 'Base: 1 unit cube (1³)' : `${clampedN}³ (outer 3 faces +${deltaVal})`)}
              {family === 'hexagonal' && `1 + 6 × T${sub(clampedN - 1)} (${((clampedN - 1) * clampedN) / 2})`}
            </text>
          </g>
        </svg>
      </Scene>

      <SequenceStrip terms={sequence} activeIndex={clampedN - 1} />
    </LabShell>
  );
}
