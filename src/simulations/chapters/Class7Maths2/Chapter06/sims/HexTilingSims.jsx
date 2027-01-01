// Class 7 Maths Part 2 Chapter 6 — Hexagons, Stars, Tangram, Dominoes & Tessellations (S21–S30)
import { LabCanvas, DraftBackdrop, StatusPill, NoteFooter, RightAngleMark, PointDot } from './EuclidPrimitives';
import { regularPolygon, canRegularTessellate, boardColorCounts } from '../euclidEngine';

/* S21 — Regular Hexagon from 6 Equilateral Triangles (Fig. 6.12) */
export function Sim21HexFromTri({ preset = 'hex' }) {
  const cx = 320, cy = 186, r = 92;
  const pts = regularPolygon(cx, cy, r, 6, 0);
  const cols = ['#ccfbf1', '#e0f2fe', '#fef3c7', '#fce7f3', '#ede9fe', '#dcfce7'];
  return (
    <LabCanvas showBench={false}>
      <DraftBackdrop />
      {pts.map((p, i) => {
        const next = pts[(i + 1) % 6];
        return <polygon key={i} points={`${cx},${cy} ${p.x},${p.y} ${next.x},${next.y}`} fill={cols[i]} stroke="#0f172a" strokeWidth="2" />;
      })}
      {preset === 'diam' && <line x1={pts[0].x} y1={pts[0].y} x2={pts[3].x} y2={pts[3].y} stroke="#e11d48" strokeWidth="3.5" />}
      <PointDot x={cx} y={cy} label="O (360°)" dy={-10} color="#0f172a" />
      <text x="320" y="308" textAnchor="middle" fill="#0f172a" fontSize="13" fontWeight="900">
        {preset === 'diam' ? 'AOD = 3 × 60° = 180° (Straight Diameter!)' : '6 × 60° = 360° around O  •  Each Corner = 60° + 60° = 120°'}
      </text>
      <StatusPill x={320} y={42} text="Fig. 6.12 — 6 Congruent Equilateral △s Build a Hexagon!" tone="teal" width={368} />
      <NoteFooter text="Adjacent triangles combine to 120° corners; opposite triples form 180° straight lines." y={346} />
    </LabCanvas>
  );
}

/* S22 — 60°, 120°, 30°, 15° Angles & 6-Chord Hexagon */
export function Sim22SpecialAngles({ preset = 'hex' }) {
  const cx = 320, cy = 190, r = 90;
  if (preset === 'hex') {
    const pts = regularPolygon(cx, cy, r, 6, -90);
    return (
      <LabCanvas showBench={false}>
        <DraftBackdrop />
        <circle cx={cx} cy={cy} r={r} fill="none" stroke="#94a3b8" strokeWidth="1.8" strokeDasharray="5 4" />
        <polygon points={pts.map((p) => `${p.x},${p.y}`).join(' ')} fill="#ccfbf1" fillOpacity="0.55" stroke="#0f766e" strokeWidth="3" />
        {pts.map((p, i) => <PointDot key={i} x={p.x} y={p.y} label={String.fromCharCode(65 + i)} dy={p.y < cy ? -10 : 18} color="#0f766e" />)}
        <StatusPill x={320} y={42} text="Stepping Radius r Six Times Closes an Exact Regular Hexagon!" tone="emerald" width={380} />
        <NoteFooter text="Each chord equals radius r, cutting six exact 60° central arcs (perimeter = 6r)." y={346} />
      </LabCanvas>
    );
  }
  const ang = { a60: 60, a120: 120, a30: 30, a15: 15 }[preset] ?? 60;
  const rad = (ang * Math.PI) / 180;
  const O = { x: 240, y: 244 };
  return (
    <LabCanvas showBench={false}>
      <DraftBackdrop />
      <line x1={O.x - 40} y1={O.y} x2={O.x + 220} y2={O.y} stroke="#0f172a" strokeWidth="2.8" />
      <line x1={O.x} y1={O.y} x2={O.x + 190 * Math.cos(rad)} y2={O.y - 190 * Math.sin(rad)} stroke="#0284c7" strokeWidth="3.2" />
      <path d={`M ${O.x + 70} ${O.y} A 70 70 0 0 0 ${O.x + 70 * Math.cos(rad)} ${O.y - 70 * Math.sin(rad)}`} fill="none" stroke="#e11d48" strokeWidth="2.4" />
      <text x={O.x + 92} y={O.y - 26} fill="#be123c" fontSize="18" fontWeight="900">{ang}°</text>
      <StatusPill x={320} y={42} text={`Compass-Constructed ${ang}° Angle (from Equilateral 60°)`} tone="sky" width={356} />
      <NoteFooter text="60° from equilateral arcs → 120° linear pair (or double) → bisect to 30° → bisect to 15°!" y={346} />
    </LabCanvas>
  );
}

/* S23 — 6-Pointed Star & Rotational Symmetry */
export function Sim23HexStar({ preset = 'proof', values = {} }) {
  const cx = 320, cy = 186;
  const outer = regularPolygon(cx, cy, 108, 6, -90);
  const inner = regularPolygon(cx, cy, 62, 6, -60);
  const starPts = outer.flatMap((p, i) => [p, inner[i]]);
  const rot = values.rot ?? 0;
  return (
    <LabCanvas showBench={false}>
      <DraftBackdrop />
      <g transform={`rotate(${rot} ${cx} ${cy})`}>
        <polygon points={starPts.map((p) => `${p.x},${p.y}`).join(' ')} fill="#fef3c7" stroke="#d97706" strokeWidth="2.8" />
        <polygon points={inner.map((p) => `${p.x},${p.y}`).join(' ')} fill="#ffffff" stroke="#0f766e" strokeWidth="2" />
      </g>
      <StatusPill x={320} y={42} text={`6-Pointed Star — 6-Fold Symmetry (Rotated ${rot}°)`} tone="amber" width={344} />
      <NoteFooter text={preset === 'proof' ? 'Each outer tip has base angles 180° − 120° = 60° → all 6 tips are equilateral!' : 'Slide Rotation Angle in 60° steps — every 60° turn matches the original star!'} y={346} />
    </LabCanvas>
  );
}

/* S24 — Inflexed Arc & Compass-Only Studio */
export function Sim24CompassOnly({ preset = 'inflex' }) {
  return (
    <LabCanvas showBench={false}>
      <DraftBackdrop />
      {preset === 'inflex' && (
        <g>
          <circle cx="240" cy="186" r="80" fill="none" stroke="#bae6fd" strokeWidth="1.5" strokeDasharray="4 4" />
          <circle cx="400" cy="186" r="80" fill="none" stroke="#bae6fd" strokeWidth="1.5" strokeDasharray="4 4" />
          <path d="M 160 186 A 80 80 0 0 1 320 186 A 80 80 0 0 0 480 186" fill="none" stroke="#0f766e" strokeWidth="4" />
        </g>
      )}
      {preset === 'seed' && (
        <g fill="#ccfbf1" fillOpacity="0.28" stroke="#0f766e" strokeWidth="2">
          <circle cx="320" cy="186" r="64" />
          {regularPolygon(320, 186, 64, 6, 0).map((p, i) => <circle key={i} cx={p.x} cy={p.y} r="64" />)}
        </g>
      )}
      {preset === 'rings' && (
        <g fill="none" stroke="#0284c7" strokeWidth="2.4">
          {[28, 56, 84, 112].map((r) => <circle key={r} cx="320" cy="186" r={r} />)}
        </g>
      )}
      <StatusPill x={320} y={42} text="pp. 154–155 Q1 — Compass-Only Curves & Rosettes" tone="teal" width={344} />
      <NoteFooter text="Intersecting equal circles locate exact tangent reversal points without any straightedge." y={346} />
    </LabCanvas>
  );
}

/* S25 — Optical Illusion & Verification Overlay */
export function Sim25Illusion({ preset = 'illusion' }) {
  return (
    <LabCanvas showBench={false}>
      <DraftBackdrop />
      {[120, 186, 252].map((y, i) => (
        <g key={y}>
          <line x1="120" y1={y} x2="520" y2={y} stroke="#0f172a" strokeWidth="3.5" />
          {preset === 'illusion' &&
            Array.from({ length: 8 }, (_, k) => (
              <line key={k} x1={140 + k * 50} y1={y - 16} x2={140 + k * 50 + (i % 2 ? -18 : 18)} y2={y + 16} stroke="#94a3b8" strokeWidth="2" />
            ))}
          {preset === 'verify' && <line x1="120" y1={y} x2="520" y2={y} stroke="#10b981" strokeWidth="4" strokeDasharray="8 6" />}
        </g>
      ))}
      <StatusPill x={320} y={42} text={preset === 'verify' ? 'Exact Guides Prove All 3 Lines Are Strictly Parallel!' : 'p. 155 Q2 — Do These 3 Horizontal Lines Look Tilted?'} tone={preset === 'verify' ? 'emerald' : 'amber'} width={356} />
      <NoteFooter text="Hatching lines trick visual estimation — geometric verification exposes exact parallelism." y={346} />
    </LabCanvas>
  );
}

/* S26 — Perpendicular from an External Point P (Q4) */
export function Sim26ExtPerp({ preset = 's3' }) {
  const P = { x: 320, y: 112 };
  const X = { x: 224, y: 218 };
  const Y = { x: 416, y: 218 };
  const Q = { x: 320, y: 294 };
  return (
    <LabCanvas showBench={false}>
      <DraftBackdrop />
      <line x1="110" y1="218" x2="530" y2="218" stroke="#0f172a" strokeWidth="2.8" />
      <circle cx={P.x} cy={P.y} r="143" fill="none" stroke="#99f6e4" strokeWidth="1.5" strokeDasharray="4 4" />
      {preset !== 's1' && (
        <>
          <circle cx={X.x} cy={X.y} r="122" fill="none" stroke="#bae6fd" strokeWidth="1.4" strokeDasharray="4 4" />
          <circle cx={Y.x} cy={Y.y} r="122" fill="none" stroke="#bae6fd" strokeWidth="1.4" strokeDasharray="4 4" />
          <PointDot x={Q.x} y={Q.y} label="Q" dx={14} dy={6} color="#0284c7" />
        </>
      )}
      {preset === 's3' && (
        <>
          <line x1={P.x} y1={P.y} x2={Q.x} y2={Q.y} stroke="#e11d48" strokeWidth="3" />
          <RightAngleMark x={320} y={218} size={14} />
        </>
      )}
      <PointDot x={P.x} y={P.y} label="P" dy={-12} color="#e11d48" r={5.5} />
      <PointDot x={X.x} y={X.y} label="X" dx={-10} dy={18} color="#0f766e" />
      <PointDot x={Y.x} y={Y.y} label="Y" dx={10} dy={18} color="#0f766e" />
      <StatusPill x={320} y={42} text="p. 155 Q4 — Perpendicular from External Point P to Line l" tone="teal" width={368} />
      <NoteFooter text="Both P and Q are equidistant from X and Y, forcing PQ ⊥ XY at exactly 90°." y={346} />
    </LabCanvas>
  );
}

/* S27 — 7-Piece Tangram Puzzle Board */
export function Sim27Tangram({ preset = 'square' }) {
  return (
    <LabCanvas showBench={false}>
      <DraftBackdrop />
      {preset === 'square' ? (
        <g transform="translate(220, 86)">
          <polygon points="0,0 200,0 100,100" fill="#0f766e" stroke="#ffffff" strokeWidth="2" />
          <polygon points="0,0 100,100 0,200" fill="#0284c7" stroke="#ffffff" strokeWidth="2" />
          <polygon points="200,100 200,200 100,200" fill="#d97706" stroke="#ffffff" strokeWidth="2" />
          <polygon points="100,100 150,50 150,150" fill="#db2777" stroke="#ffffff" strokeWidth="2" />
          <polygon points="100,100 150,150 100,200 50,150" fill="#7c3aed" stroke="#ffffff" strokeWidth="2" />
          <polygon points="0,200 50,150 100,200" fill="#10b981" stroke="#ffffff" strokeWidth="2" />
          <polygon points="150,50 200,0 200,100 150,150" fill="#f59e0b" stroke="#ffffff" strokeWidth="2" />
          <text x="100" y="42" textAnchor="middle" fill="#ffffff" fontSize="11" fontWeight="900">1/4</text>
          <text x="38" y="104" textAnchor="middle" fill="#ffffff" fontSize="11" fontWeight="900">1/4</text>
          <text x="166" y="176" textAnchor="middle" fill="#ffffff" fontSize="10" fontWeight="900">1/8</text>
          <text x="100" y="154" textAnchor="middle" fill="#ffffff" fontSize="10" fontWeight="900">1/8</text>
          <text x="176" y="88" textAnchor="middle" fill="#ffffff" fontSize="10" fontWeight="900">1/8</text>
          <text x="136" y="104" textAnchor="middle" fill="#ffffff" fontSize="8.5" fontWeight="900">1/16</text>
          <text x="50" y="190" textAnchor="middle" fill="#ffffff" fontSize="8.5" fontWeight="900">1/16</text>
        </g>
      ) : (
        <g transform="translate(190, 96)">
          <polygon points="130,0 250,100 190,100 190,190 70,190 70,100 10,100" fill="#ccfbf1" stroke="#0f766e" strokeWidth="3.5" />
          <text x="130" y="128" textAnchor="middle" fill="#0f766e" fontSize="15" fontWeight="900">Total Area = 1</text>
          <text x="130" y="150" textAnchor="middle" fill="#334155" fontSize="11" fontWeight="800">(All 7 Tangram Pieces Fit!)</text>
        </g>
      )}
      <StatusPill x={320} y={42} text="pp. 155–156 — 7-Piece Tangram Area Conservation (= 1)" tone="teal" width={356} />
      <NoteFooter text="1/4 + 1/4 + 1/8 + 1/8 + 1/8 + 1/16 + 1/16 = 16/16 = 1 unit square!" y={346} />
    </LabCanvas>
  );
}

/* S28 — Domino Tiling Lab (m × n Grids) */
export function Sim28DominoGrids({ preset = 'g46' }) {
  const cfg = { g46: [4, 6, true], g47: [4, 7, true], g57: [5, 7, false] }[preset] || [4, 6, true];
  const [rows, cols, ok] = cfg;
  const s = 32;
  const ox = 320 - (cols * s) / 2;
  const oy = 186 - (rows * s) / 2;
  return (
    <LabCanvas showBench={false}>
      <DraftBackdrop />
      {Array.from({ length: rows }, (_, r) =>
        Array.from({ length: cols }, (_, c) => {
          const isLeftover = !ok && r === rows - 1 && c === cols - 1;
          const color = isLeftover ? '#fee2e2' : (Math.floor(r / 2) + c) % 2 === 0 ? '#ccfbf1' : '#e0f2fe';
          return <rect key={`${r}-${c}`} x={ox + c * s} y={oy + r * s} width={s - 1} height={s - 1} rx="4" fill={color} stroke={isLeftover ? '#e11d48' : '#0f766e'} strokeWidth={isLeftover ? 2.5 : 1} />;
        }),
      )}
      <StatusPill x={320} y={42} text={`${rows} × ${cols} = ${rows * cols} Squares → ${ok ? 'TILEABLE (Even Rows/Cols!)' : 'IMPOSSIBLE (35 is Odd — 1 Left!)'}`} tone={ok ? 'emerald' : 'rose'} width={376} />
      <NoteFooter text="Each 2×1 domino covers strictly 2 cells — so odd × odd grids always leave 1 lone square!" y={346} />
    </LabCanvas>
  );
}

/* S29 — Black-and-White Colouring Proof (Figs. 6.13–6.14 & Q1–Q2) */
export function Sim29ColorProof({ preset = 'bw' }) {
  if (preset === 'q1q2') {
    return (
      <LabCanvas showBench={false}>
        <DraftBackdrop />
        <g transform="translate(80, 108)">
          <rect x="0" y="0" width="224" height="154" rx="14" fill="#ecfdf5" stroke="#10b981" strokeWidth="2.4" />
          <text x="112" y="38" textAnchor="middle" fill="#065f46" fontSize="14" fontWeight="900">p. 160 Q1 (L-Region)</text>
          <text x="112" y="76" textAnchor="middle" fill="#0f172a" fontSize="13" fontWeight="800">12 cells ÷ 3-cell L-tile</text>
          <text x="112" y="114" textAnchor="middle" fill="#059669" fontSize="16" fontWeight="900">POSSIBLE (4 tiles!)</text>

          <rect x="256" y="0" width="224" height="154" rx="14" fill="#fff1f2" stroke="#e11d48" strokeWidth="2.4" />
          <text x="368" y="38" textAnchor="middle" fill="#9f1239" fontSize="14" fontWeight="900">p. 160 Q2 (8×7 − 1)</text>
          <text x="368" y="76" textAnchor="middle" fill="#0f172a" fontSize="13" fontWeight="800">55 unit squares (ODD!)</text>
          <text x="368" y="114" textAnchor="middle" fill="#be123c" fontSize="16" fontWeight="900">IMPOSSIBLE with 2×1!</text>
        </g>
        <StatusPill x={320} y={42} text="p. 160 — Applying Area & Parity Checks to Q1 and Q2" tone="teal" width={356} />
        <NoteFooter text="Check parity and divisibility first before trying millions of tile placements!" y={346} />
      </LabCanvas>
    );
  }
  const counts = boardColorCounts(5, 3, [[0, 1]]);
  const isBw = preset === 'bw';
  const s = 38, ox = 263, oy = 96;
  return (
    <LabCanvas showBench={false}>
      <DraftBackdrop />
      {Array.from({ length: 5 }, (_, r) =>
        Array.from({ length: 3 }, (_, c) => {
          if (r === 0 && c === 1) return null;
          const isWhite = (r + c) % 2 === 0;
          return (
            <rect
              key={`${r}-${c}`}
              x={ox + c * s}
              y={oy + r * s}
              width={s - 2}
              height={s - 2}
              rx="4"
              fill={isBw ? (isWhite ? '#ffffff' : '#0f172a') : '#e2e8f0'}
              stroke="#0f172a"
              strokeWidth="1.6"
            />
          );
        }),
      )}
      <text x="320" y="314" textAnchor="middle" fill="#0f172a" fontSize="13" fontWeight="900">
        {isBw ? `White: ${counts.white}  vs  Black: ${counts.black}  →  8 ≠ 6 ⇒ IMPOSSIBLE!` : `14 Unit Squares (Even!) — Yet Can It Be Tiled?`}
      </text>
      <StatusPill x={320} y={42} text={isBw ? 'Fig. 6.14 Proof — Every Domino Covers 1 White + 1 Black!' : 'Fig. 6.13 — 5×3 Board With Top-Middle Cell Removed'} tone={isBw ? 'rose' : 'amber'} width={376} />
      <NoteFooter text="Removing a black square leaves 8 white vs 6 black — 2 white squares can never be paired!" y={346} />
    </LabCanvas>
  );
}

/* S30 — Plane Tessellation Lab (exact regular n-gons meeting at vertex O) */
function ngonAtVertex(vx, vy, side, n, startAngleDeg) {
  const pts = [{ x: vx, y: vy }];
  let x = vx;
  let y = vy;
  let dir = startAngleDeg;
  const turn = 360 / n;
  for (let i = 0; i < n - 1; i++) {
    const rad = (dir * Math.PI) / 180;
    x += side * Math.cos(rad);
    y += side * Math.sin(rad);
    pts.push({ x, y });
    dir -= turn;
  }
  return pts;
}

export function Sim30Tessellation({ preset = 'hex' }) {
  const n = { tri: 3, sq: 4, hex: 6, pent: 5 }[preset] ?? 6;
  const info = canRegularTessellate(n);
  const k = Math.floor(360 / info.interior);
  const gap = 360 - k * info.interior;
  const cx = 320, cy = 192;
  const side = { 3: 72, 4: 66, 5: 56, 6: 48 }[n];
  const palette = ['#ccfbf1', '#e0f2fe', '#fef3c7', '#fce7f3', '#ede9fe', '#dcfce7'];
  const gapStartRad = ((k * info.interior - 90) * Math.PI) / 180;
  const gapEndRad = ((360 - 90) * Math.PI) / 180;
  return (
    <LabCanvas showBench={false}>
      <DraftBackdrop />
      {Array.from({ length: k }, (_, i) => {
        const start = i * info.interior - 90;
        const pts = ngonAtVertex(cx, cy, side, n, start);
        return (
          <polygon
            key={i}
            points={pts.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ')}
            fill={palette[i % palette.length]}
            stroke="#0f766e"
            strokeWidth="2.2"
          />
        );
      })}
      {!info.ok && (
        <path
          d={`M ${cx} ${cy} L ${cx + side * Math.cos(gapStartRad)} ${cy + side * Math.sin(gapStartRad)} A ${side} ${side} 0 0 1 ${cx + side * Math.cos(gapEndRad)} ${cy + side * Math.sin(gapEndRad)} Z`}
          fill="#fecdd3"
          fillOpacity="0.85"
          stroke="#e11d48"
          strokeWidth="2"
          strokeDasharray="4 3"
        />
      )}
      <circle cx={cx} cy={cy} r="5" fill="#e11d48" />
      <text x="320" y="312" textAnchor="middle" fill={info.ok ? '#065f46' : '#be123c'} fontSize="13.5" fontWeight="900">
        {k} × {info.interior}° = {k * info.interior}° {info.ok ? '✓ TILES THE PLANE!' : `— LEAVES A ${gap}° GAP!`}
      </text>
      <StatusPill x={320} y={42} text={`Regular ${n}-gon — Interior Angle = ${info.interior}°`} tone={info.ok ? 'emerald' : 'rose'} width={332} />
      <NoteFooter text="Only regular triangles (3), squares (4), and hexagons (6) divide 360° evenly!" y={346} />
    </LabCanvas>
  );
}
