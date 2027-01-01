import { useMemo, useState } from 'react';
import {
  CheckCircle2,
  Circle,
  RotateCw,
  Shuffle,
  Sparkles,
  Check,
  AlertCircle,
  Layers,
  Box,
} from 'lucide-react';
import { LabShell, Pill, Scene, SliderControl } from '../../Class6Maths/Chapter01/sims/MathUI';
import { CoachTip, ShapeGlyph } from './Ch07Art';
import {
  MISSING_CUBE_FRAMES,
  LINEUP_PIECES,
  LINEUP_SOLUTION_IDS,
  checkLineupClues,
} from './ch07Configs';

// ---------- Shared 3D Math Helpers ----------

function isoProject(x, y, z, cx, cy, scale) {
  const cos30 = 0.8660254;
  const sin30 = 0.5;
  return {
    x: cx + (x - y) * cos30 * scale,
    y: cy + (x + y) * sin30 * scale - z * scale,
  };
}

function ptsToStr(pts) {
  return pts.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ');
}

function cubeFaces(x, y, z, size, cx, cy, scale) {
  const s = size;
  const p = (dx, dy, dz) => isoProject(x + dx * s, y + dy * s, z + dz * s, cx, cy, scale);
  return {
    top: ptsToStr([p(0, 0, 1), p(1, 0, 1), p(1, 1, 1), p(0, 1, 1)]),
    left: ptsToStr([p(0, 1, 0), p(1, 1, 0), p(1, 1, 1), p(0, 1, 1)]),
    right: ptsToStr([p(1, 0, 0), p(1, 1, 0), p(1, 1, 1), p(1, 0, 1)]),
  };
}

// ---------- Platonic Solid Exact Geometry ----------

function normalizeVec(v) {
  const len = Math.hypot(v[0], v[1], v[2]) || 1;
  return [v[0] / len, v[1] / len, v[2] / len];
}

function subVec(a, b) {
  return [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
}

function crossVec(a, b) {
  return [
    a[1] * b[2] - a[2] * b[1],
    a[2] * b[0] - a[0] * b[2],
    a[0] * b[1] - a[1] * b[0],
  ];
}

function dotVec(a, b) {
  return a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
}

function distVec(a, b) {
  return Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
}

function ensureOutward(verts, faceIndices) {
  return faceIndices.map((idx) => {
    const a = verts[idx[0]];
    const b = verts[idx[1]];
    const c = verts[idx[2]];
    const n = crossVec(subVec(b, a), subVec(c, a));
    const center = idx.reduce(
      (acc, i) => [acc[0] + verts[i][0], acc[1] + verts[i][1], acc[2] + verts[i][2]],
      [0, 0, 0]
    );
    return dotVec(n, center) < 0 ? [...idx].reverse() : idx;
  });
}

function buildIcosahedron() {
  const phi = (1 + Math.sqrt(5)) / 2;
  const raw = [
    [0, 1, phi], [0, -1, phi], [0, 1, -phi], [0, -1, -phi],
    [1, phi, 0], [-1, phi, 0], [1, -phi, 0], [-1, -phi, 0],
    [phi, 0, 1], [-phi, 0, 1], [phi, 0, -1], [-phi, 0, -1],
  ];
  const verts = raw.map(normalizeVec);
  const targetEdge = distVec(verts[0], verts[1]);
  const faces = [];
  for (let i = 0; i < verts.length; i++) {
    for (let j = i + 1; j < verts.length; j++) {
      if (Math.abs(distVec(verts[i], verts[j]) - targetEdge) > 0.05) continue;
      for (let k = j + 1; k < verts.length; k++) {
        if (
          Math.abs(distVec(verts[i], verts[k]) - targetEdge) <= 0.05 &&
          Math.abs(distVec(verts[j], verts[k]) - targetEdge) <= 0.05
        ) {
          faces.push([i, j, k]);
        }
      }
    }
  }
  return { verts, faces: ensureOutward(verts, faces) };
}

function buildDodecahedron() {
  const ico = buildIcosahedron();
  const verts = ico.faces.map((f) => {
    const sum = f.reduce(
      (acc, i) => [acc[0] + ico.verts[i][0], acc[1] + ico.verts[i][1], acc[2] + ico.verts[i][2]],
      [0, 0, 0]
    );
    return normalizeVec(sum);
  });
  const faces = ico.verts.map((v, vi) => {
    const adj = ico.faces
      .map((f, fi) => ({ f, fi }))
      .filter(({ f }) => f.includes(vi))
      .map(({ fi }) => fi);
    const ref = Math.abs(v[0]) < 0.8 ? [1, 0, 0] : [0, 1, 0];
    const t1 = normalizeVec(crossVec(v, ref));
    const t2 = crossVec(v, t1);
    adj.sort((a, b) => {
      const aa = Math.atan2(dotVec(verts[a], t2), dotVec(verts[a], t1));
      const bb = Math.atan2(dotVec(verts[b], t2), dotVec(verts[b], t1));
      return aa - bb;
    });
    return adj;
  });
  return { verts, faces: ensureOutward(verts, faces) };
}

function buildSolidGeometry(id) {
  if (id === 'icosahedron') return buildIcosahedron();
  if (id === 'dodecahedron') return buildDodecahedron();
  if (id === 'tetrahedron') {
    const verts = [[1, 1, 1], [1, -1, -1], [-1, 1, -1], [-1, -1, 1]].map(normalizeVec);
    const faces = ensureOutward(verts, [
      [0, 1, 2], [0, 3, 1], [0, 2, 3], [1, 3, 2],
    ]);
    return { verts, faces };
  }
  if (id === 'octahedron') {
    const verts = [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]];
    const faces = ensureOutward(verts, [
      [0, 2, 4], [2, 1, 4], [1, 3, 4], [3, 0, 4],
      [2, 0, 5], [1, 2, 5], [3, 1, 5], [0, 3, 5],
    ]);
    return { verts, faces };
  }
  // Cube
  const verts = [
    [-1, -1, -1], [1, -1, -1], [1, 1, -1], [-1, 1, -1],
    [-1, -1, 1], [1, -1, 1], [1, 1, 1], [-1, 1, 1],
  ].map(normalizeVec);
  const faces = ensureOutward(verts, [
    [4, 5, 6, 7], [0, 3, 2, 1], [0, 1, 5, 4],
    [1, 2, 6, 5], [2, 3, 7, 6], [3, 0, 4, 7],
  ]);
  return { verts, faces };
}

const SOLIDS_DATA = [
  {
    id: 'icosahedron',
    label: 'Icosahedron',
    badge: 'p. 103',
    faceShape: 'Triangles',
    F: 20,
    E: 30,
    V: 12,
    facesPerVertex: 5,
    hue: '#0d9488',
  },
  {
    id: 'dodecahedron',
    label: 'Dodecahedron',
    badge: 'p. 103',
    faceShape: 'Pentagons',
    F: 12,
    E: 30,
    V: 20,
    facesPerVertex: 3,
    hue: '#7c3aed',
  },
  {
    id: 'cube',
    label: 'Cube',
    badge: 'p. 103',
    faceShape: 'Squares',
    F: 6,
    E: 12,
    V: 8,
    facesPerVertex: 3,
    hue: '#2563eb',
  },
  {
    id: 'tetrahedron',
    label: 'Tetrahedron',
    badge: 'Extension',
    faceShape: 'Triangles',
    F: 4,
    E: 6,
    V: 4,
    facesPerVertex: 3,
    hue: '#d97706',
  },
  {
    id: 'octahedron',
    label: 'Octahedron',
    badge: 'Extension',
    faceShape: 'Triangles',
    F: 8,
    E: 12,
    V: 6,
    facesPerVertex: 4,
    hue: '#db2777',
  },
];

// ---------- Marked Cube Net Sticker Helpers ----------

const NET_FACES = [
  { id: 'back', label: 'Back', col: 1, row: 0 },
  { id: 'left', label: 'Left', col: 0, row: 1 },
  { id: 'top', label: 'Top', col: 1, row: 1 },
  { id: 'right', label: 'Right', col: 2, row: 1 },
  { id: 'front', label: 'Front', col: 1, row: 2 },
  { id: 'bottom', label: 'Bottom', col: 1, row: 3 },
];

const STICKER_TYPES = [
  { id: 'circle', label: 'Yellow Circle' },
  { id: 'plus', label: 'Red Plus' },
  { id: 'star', label: 'Pink Star' },
  { id: 'blank', label: 'Blank' },
];

// Local sticker geometry in [-1, 1]^2 (upright points to -y)
function localStarPoints(rOuter = 0.62, rInner = 0.27) {
  const pts = [];
  for (let i = 0; i < 10; i++) {
    const a = (-90 + i * 36) * (Math.PI / 180);
    const r = i % 2 === 0 ? rOuter : rInner;
    pts.push([Math.cos(a) * r, Math.sin(a) * r]);
  }
  return pts;
}

function localPlusPoints(arm = 0.56, half = 0.19) {
  return [
    [-half, -arm], [half, -arm], [half, -half], [arm, -half],
    [arm, half], [half, half], [half, arm], [-half, arm],
    [-half, half], [-arm, half], [-arm, -half], [-half, -half],
  ];
}

function localCirclePoints(r = 0.46, n = 20) {
  return Array.from({ length: n }, (_, i) => {
    const a = (i / n) * Math.PI * 2;
    return [Math.cos(a) * r, Math.sin(a) * r];
  });
}

function rotate2D(pt, degCW) {
  const rad = (degCW * Math.PI) / 180;
  const c = Math.cos(rad);
  const s = Math.sin(rad);
  return [pt[0] * c - pt[1] * s, pt[0] * s + pt[1] * c];
}

// Map face-local (lx, ly) to 3D cube point (x, y, z) on [0,1]^3
// Verified seams: Front's top edge touches Top's south edge; Right's left edge touches Top's east edge
function mapFaceLocalTo3D(faceId, lx, ly) {
  if (faceId === 'top') return [0.5 + 0.5 * lx, 0.5 + 0.5 * ly, 1];
  if (faceId === 'front') return [0.5 + 0.5 * lx, 1, 0.5 - 0.5 * ly];
  if (faceId === 'right') return [1, 0.5 + 0.5 * ly, 0.5 - 0.5 * lx];
  if (faceId === 'left') return [0, 0.5 + 0.5 * ly, 0.5 + 0.5 * lx];
  if (faceId === 'back') return [0.5 + 0.5 * lx, 0, 0.5 + 0.5 * ly];
  return [0.5 + 0.5 * lx, 0.5 - 0.5 * ly, 0];
}

const TARGET_SOLUTION = {
  top: { type: 'circle', rot: 0 },
  front: { type: 'plus', rot: 0 },
  right: { type: 'star', rot: 270 }, // rot 270° puts star top point along lx=-1 -> UP (+z) on 3D cube!
  left: { type: 'blank', rot: 0 },
  back: { type: 'blank', rot: 0 },
  bottom: { type: 'blank', rot: 0 },
};

const INITIAL_NET = {
  top: { type: 'circle', rot: 0 },
  front: { type: 'blank', rot: 0 },
  right: { type: 'star', rot: 0 },
  left: { type: 'plus', rot: 0 },
  back: { type: 'blank', rot: 0 },
  bottom: { type: 'blank', rot: 0 },
};

function stickerMatchesTarget(actual, target) {
  if (actual.type !== target.type) return false;
  if (target.type === 'star') {
    return ((actual.rot % 360) + 360) % 360 === target.rot;
  }
  return true;
}

function FlatSticker({ type, rot, size = 44 }) {
  const c = size / 2;
  const r = size * 0.42;
  return (
    <g transform={`translate(${c}, ${c}) rotate(${rot})`}>
      {type === 'circle' && (
        <circle cx="0" cy="0" r={r * 0.85} fill="#fde047" stroke="#a16207" strokeWidth="2.2" />
      )}
      {type === 'plus' && (
        <polygon
          points={localPlusPoints(r * 0.92, r * 0.31)
            .map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`)
            .join(' ')}
          fill="#ef4444"
          stroke="#991b1b"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
      )}
      {type === 'star' && (
        <g>
          <polygon
            points={localStarPoints(r * 1.0, r * 0.44)
              .map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`)
              .join(' ')}
            fill="#f472b6"
            stroke="#9d174d"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <circle cx="0" cy={-r * 0.72} r="2.2" fill="#831843" />
        </g>
      )}
    </g>
  );
}

function rotateZTurns(pt, yawTurns) {
  const cx = pt[0] - 0.5;
  const cy = pt[1] - 0.5;
  const cz = pt[2] - 0.5;
  if (yawTurns === 1) return [cy, -cx, cz];
  if (yawTurns === -1) return [-cy, cx, cz];
  return [cx, cy, cz];
}

function IsoMarkedCube({ state, viewLabel, yawTurns = 0, cx = 66, cy = 62, scale = 38 }) {
  const viewFaces =
    yawTurns === 1
      ? [
          { slot: 'top', id: 'top', fill: '#fffbeb' },
          { slot: 'left', id: 'left', fill: '#f1f5f9' },
          { slot: 'right', id: 'front', fill: '#e2e8f0' },
        ]
      : yawTurns === -1
      ? [
          { slot: 'top', id: 'top', fill: '#fffbeb' },
          { slot: 'left', id: 'right', fill: '#f1f5f9' },
          { slot: 'right', id: 'back', fill: '#e2e8f0' },
        ]
      : [
          { slot: 'top', id: 'top', fill: '#fffbeb' },
          { slot: 'left', id: 'front', fill: '#f1f5f9' },
          { slot: 'right', id: 'right', fill: '#e2e8f0' },
        ];

  function projectFacePt(faceId, lx, ly) {
    const p3 = rotateZTurns(mapFaceLocalTo3D(faceId, lx, ly), yawTurns);
    return isoProject(p3[0], p3[1], p3[2], cx, cy, scale);
  }

  return (
    <div className="flex flex-col items-center">
      <svg viewBox="0 0 132 124" className="w-[104px] sm:w-[118px]" aria-label={viewLabel}>
        {viewFaces.map(({ slot, id, fill }) => {
          const faceData = state[id];
          const cornerPts = [
            projectFacePt(id, -1, -1),
            projectFacePt(id, 1, -1),
            projectFacePt(id, 1, 1),
            projectFacePt(id, -1, 1),
          ];
          let stickerPts = null;
          let dotPt = null;
          let stickerStyle = {};
          if (faceData.type !== 'blank') {
            const base =
              faceData.type === 'circle'
                ? localCirclePoints(0.46, 20)
                : faceData.type === 'plus'
                ? localPlusPoints(0.56, 0.2)
                : localStarPoints(0.62, 0.27);
            stickerPts = base
              .map((pt) => rotate2D(pt, faceData.rot))
              .map(([lx, ly]) => projectFacePt(id, lx, ly));
            if (faceData.type === 'star') {
              const [dx, dy] = rotate2D([0, -0.44], faceData.rot);
              dotPt = projectFacePt(id, dx, dy);
            }
            stickerStyle =
              faceData.type === 'circle'
                ? { fill: '#fde047', stroke: '#a16207' }
                : faceData.type === 'plus'
                ? { fill: '#ef4444', stroke: '#991b1b' }
                : { fill: '#f472b6', stroke: '#9d174d' };
          }
          return (
            <g key={slot}>
              <polygon
                points={ptsToStr(cornerPts)}
                fill={fill}
                stroke="#475569"
                strokeWidth="1.5"
                strokeLinejoin="round"
              />
              {stickerPts && (
                <polygon
                  points={ptsToStr(stickerPts)}
                  fill={stickerStyle.fill}
                  stroke={stickerStyle.stroke}
                  strokeWidth="1.3"
                  strokeLinejoin="round"
                />
              )}
              {dotPt && <circle cx={dotPt.x} cy={dotPt.y} r="2.2" fill="#831843" />}
            </g>
          );
        })}
      </svg>
      <span className="mt-0.5 text-[10px] font-bold text-slate-600">{viewLabel}</span>
    </div>
  );
}

// ---------- Straw & Clay Data ----------

const STRAW_MODELS = {
  cube: {
    label: 'Cube',
    vertices: [
      [0, 0, 0], [1, 0, 0], [1, 1, 0], [0, 1, 0],
      [0, 0, 1], [1, 0, 1], [1, 1, 1], [0, 1, 1],
    ],
    edges: [
      [0, 1], [1, 2], [2, 3], [3, 0],
      [4, 5], [5, 6], [6, 7], [7, 4],
      [0, 4], [1, 5], [2, 6], [3, 7],
    ],
    cx: 185,
    cy: 175,
    scale: 92,
  },
  pyramid: {
    label: 'Triangular Pyramid',
    vertices: [
      [0, 0, 0], [1.15, 0, 0], [0.55, 1.05, 0], [0.55, 0.38, 1.15],
    ],
    edges: [
      [0, 1], [1, 2], [2, 0],
      [0, 3], [1, 3], [2, 3],
    ],
    cx: 185,
    cy: 182,
    scale: 108,
  },
};

const INITIAL_SCRAMBLE = ['H', 'T2', 'S1', 'C', 'T1', 'R', 'S2'];

// ---------- Main Component ----------

export default function S06SolidsCubeClueSim() {
  const [tab, setTab] = useState('cubes');

  // Tab 1: Painted & Missing Cubes
  const [cubeMode, setCubeMode] = useState('painted');
  const [explode, setExplode] = useState(32);
  const [paintFilter, setPaintFilter] = useState('all');
  const [frameId, setFrameId] = useState('a');
  const [showHoles, setShowHoles] = useState(true);

  // Tab 2: Marked Cube Net
  const [netState, setNetState] = useState(INITIAL_NET);
  const [selectedFace, setSelectedFace] = useState('right');
  const [netChecked, setNetChecked] = useState(false);

  // Tab 3: Fold-Up Solids & Straws
  const [solidMode, setSolidMode] = useState('gallery');
  const [solidId, setSolidId] = useState('icosahedron');
  const [spinDeg, setSpinDeg] = useState(28);
  const [strawModelId, setStrawModelId] = useState('cube');
  const [activeEdges, setActiveEdges] = useState([0, 1, 2, 3, 8]);

  // Tab 4: 7-Shape Clue Lineup
  const [lineupOrder, setLineupOrder] = useState(INITIAL_SCRAMBLE);
  const [pickedIndex, setPickedIndex] = useState(null);

  // ---------- Painted 3x3x3 data ----------
  const paintedCubes = useMemo(() => {
    const arr = [];
    for (let z = 0; z < 3; z++) {
      for (let y = 0; y < 3; y++) {
        for (let x = 0; x < 3; x++) {
          const paintedCount =
            (x === 0 || x === 2 ? 1 : 0) +
            (y === 0 || y === 2 ? 1 : 0) +
            (z === 0 || z === 2 ? 1 : 0);
          arr.push({ x, y, z, paintedCount });
        }
      }
    }
    arr.sort((a, b) => a.x + a.y + a.z - (b.x + b.y + b.z));
    return arr;
  }, []);

  const currentFrame = MISSING_CUBE_FRAMES.find((f) => f.id === frameId) || MISSING_CUBE_FRAMES[0];

  const frameCubes = useMemo(() => {
    const n = currentFrame.n;
    const arr = [];
    for (let z = 0; z < n; z++) {
      for (let y = 0; y < n; y++) {
        for (let x = 0; x < n; x++) {
          const onBoundary =
            (x === 0 || x === n - 1 ? 1 : 0) +
            (y === 0 || y === n - 1 ? 1 : 0) +
            (z === 0 || z === n - 1 ? 1 : 0);
          arr.push({ x, y, z, kept: onBoundary >= 2 });
        }
      }
    }
    arr.sort((a, b) => a.x + a.y + a.z - (b.x + b.y + b.z));
    return arr;
  }, [currentFrame]);

  // ---------- Marked Net check ----------
  const netAllMatch = useMemo(
    () =>
      NET_FACES.every((f) => stickerMatchesTarget(netState[f.id], TARGET_SOLUTION[f.id])),
    [netState]
  );

  // ---------- Solid Gallery geometry ----------
  const solidInfo = SOLIDS_DATA.find((s) => s.id === solidId) || SOLIDS_DATA[0];
  const solidGeom = useMemo(() => buildSolidGeometry(solidId), [solidId]);

  const projectedSolid = useMemo(() => {
    const yaw = (spinDeg * Math.PI) / 180;
    const pitch = 0.42;
    const cy = Math.cos(yaw);
    const sy = Math.sin(yaw);
    const cp = Math.cos(pitch);
    const sp = Math.sin(pitch);

    const rot = solidGeom.verts.map(([x, y, z]) => {
      const rx = x * cy + z * sy;
      const rz = -x * sy + z * cy;
      const ry = y * cp - rz * sp;
      const rz2 = y * sp + rz * cp;
      return [rx, ry, rz2];
    });

    const scale = 96;
    const cx = 180;
    const centerY = 128;

    const faces = solidGeom.faces
      .map((indices, fi) => {
        const pts3 = indices.map((i) => rot[i]);
        const avgZ = pts3.reduce((s, p) => s + p[2], 0) / pts3.length;
        const n = crossVec(subVec(pts3[1], pts3[0]), subVec(pts3[2], pts3[0]));
        const light = Math.max(0.18, Math.min(1, 0.55 + dotVec(normalizeVec(n), [0.35, -0.45, 0.8])));
        const pts2 = pts3.map(([x, y]) => ({ x: cx + x * scale, y: centerY + y * scale }));
        return { fi, pts2, avgZ, light, frontFacing: n[2] > -0.05 };
      })
      .sort((a, b) => a.avgZ - b.avgZ);

    return { faces, rot };
  }, [solidGeom, spinDeg]);

  // ---------- Lineup Clues ----------
  const clues = useMemo(() => checkLineupClues(lineupOrder), [lineupOrder]);
  const allCluesPass = clues.every((c) => c.ok);

  function handleSwapTap(index) {
    if (pickedIndex === null) {
      setPickedIndex(index);
      return;
    }
    if (pickedIndex === index) {
      setPickedIndex(null);
      return;
    }
    setLineupOrder((prev) => {
      const next = [...prev];
      const temp = next[pickedIndex];
      next[pickedIndex] = next[index];
      next[index] = temp;
      return next;
    });
    setPickedIndex(null);
  }

  // ---------- Straw & Clay helpers ----------
  const strawModel = STRAW_MODELS[strawModelId];
  const connectedVerts = useMemo(() => {
    const s = new Set();
    activeEdges.forEach((ei) => {
      const e = strawModel.edges[ei];
      if (e) {
        s.add(e[0]);
        s.add(e[1]);
      }
    });
    return s;
  }, [activeEdges, strawModel]);

  function toggleStrawEdge(ei) {
    setActiveEdges((prev) =>
      prev.includes(ei) ? prev.filter((x) => x !== ei) : [...prev, ei]
    );
  }

  return (
    <LabShell>
      <div className="flex flex-wrap items-center justify-center gap-1.5">
        <Pill active={tab === 'cubes'} onClick={() => setTab('cubes')}>
          Painted & Missing Cubes
        </Pill>
        <Pill active={tab === 'net'} onClick={() => setTab('net')}>
          Marked Cube Net
        </Pill>
        <Pill active={tab === 'solids'} onClick={() => setTab('solids')}>
          Fold-Up Solids & Straws
        </Pill>
        <Pill active={tab === 'lineup'} onClick={() => setTab('lineup')}>
          7-Shape Clue Lineup
        </Pill>
      </div>

      {/* ==================== TAB 1: PAINTED & MISSING CUBES ==================== */}
      {tab === 'cubes' && (
        <div className="flex flex-col gap-3">
          <div className="flex flex-wrap items-center justify-center gap-2">
            <Pill active={cubeMode === 'painted'} onClick={() => setCubeMode('painted')}>
              <span className="inline-flex items-center gap-1">
                <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                Painted 3×3×3 Cube
              </span>
            </Pill>
            <Pill active={cubeMode === 'missing'} onClick={() => setCubeMode('missing')}>
              <span className="inline-flex items-center gap-1">
                <Box className="h-3.5 w-3.5" aria-hidden="true" />
                Missing Cube Frames
              </span>
            </Pill>
          </div>

          {cubeMode === 'painted' ? (
            <>
              <div className="flex flex-wrap items-center justify-center gap-1.5">
                {[
                  { id: 'all', label: 'All (27)' },
                  { id: '3', label: '3 Faces: Corners (8)' },
                  { id: '2', label: '2 Faces: Edges (12)' },
                  { id: '1', label: '1 Face: Centres (6)' },
                  { id: '0', label: '0 Faces: Hidden Core (1)' },
                ].map((f) => (
                  <Pill
                    key={f.id}
                    active={paintFilter === f.id}
                    onClick={() => {
                      setPaintFilter(f.id);
                      if (f.id === '0' && explode < 55) setExplode(72);
                    }}
                  >
                    {f.label}
                  </Pill>
                ))}
              </div>

              <Scene className="p-3 sm:p-4">
                <svg
                  viewBox="0 0 420 296"
                  className="mx-auto block w-full max-w-[440px]"
                  role="img"
                  aria-label="Exploded isometric 3 by 3 by 3 painted red cube"
                >
                  {(() => {
                    const t = explode / 100;
                    const xyGap = 1 + t * 0.28;
                    const zGap = 1 + t * 0.85;
                    const scale = 30 - t * 6;
                    const cx = 210;
                    const cy = 158 + t * 28;
                    return paintedCubes.map((c) => {
                      const matches =
                        paintFilter === 'all' || String(c.paintedCount) === paintFilter;
                      const px = (c.x - 1) * xyGap;
                      const py = (c.y - 1) * xyGap;
                      const pz = (c.z - 1) * zGap;
                      const faces = cubeFaces(px - 0.5, py - 0.5, pz - 0.5, 1, cx, cy, scale);
                      const isCore = c.paintedCount === 0;
                      const topRed = c.z === 2;
                      const leftRed = c.y === 2;
                      const rightRed = c.x === 2;

                      const topFill = topRed ? '#ef4444' : isCore ? '#fde68a' : '#fef3c7';
                      const leftFill = leftRed ? '#b91c1c' : isCore ? '#f59e0b' : '#f3d5a5';
                      const rightFill = rightRed ? '#dc2626' : isCore ? '#fbbf24' : '#fae0b8';

                      return (
                        <g
                          key={`${c.x}-${c.y}-${c.z}`}
                          opacity={matches ? 1 : 0.14}
                          style={{ transition: 'opacity 180ms ease' }}
                        >
                          <polygon
                            points={faces.top}
                            fill={topFill}
                            stroke={isCore && paintFilter === '0' ? '#78350f' : '#7f1d1d'}
                            strokeWidth={isCore && paintFilter === '0' ? '1.9' : '1'}
                            strokeLinejoin="round"
                          />
                          <polygon
                            points={faces.left}
                            fill={leftFill}
                            stroke={isCore && paintFilter === '0' ? '#78350f' : '#7f1d1d'}
                            strokeWidth={isCore && paintFilter === '0' ? '1.9' : '1'}
                            strokeLinejoin="round"
                          />
                          <polygon
                            points={faces.right}
                            fill={rightFill}
                            stroke={isCore && paintFilter === '0' ? '#78350f' : '#7f1d1d'}
                            strokeWidth={isCore && paintFilter === '0' ? '1.9' : '1'}
                            strokeLinejoin="round"
                          />
                        </g>
                      );
                    });
                  })()}
                </svg>

                <div className="mt-2 flex flex-wrap items-center justify-center gap-1.5 text-xs font-bold tabular-nums">
                  <span className={`rounded-lg px-2 py-1 ${paintFilter === '3' ? 'bg-teal-700 text-white' : 'bg-slate-100 text-slate-700'}`}>
                    8 corners
                  </span>
                  <span className="text-slate-400">+</span>
                  <span className={`rounded-lg px-2 py-1 ${paintFilter === '2' ? 'bg-teal-700 text-white' : 'bg-slate-100 text-slate-700'}`}>
                    12 edges
                  </span>
                  <span className="text-slate-400">+</span>
                  <span className={`rounded-lg px-2 py-1 ${paintFilter === '1' ? 'bg-teal-700 text-white' : 'bg-slate-100 text-slate-700'}`}>
                    6 centres
                  </span>
                  <span className="text-slate-400">+</span>
                  <span className={`rounded-lg px-2 py-1 ${paintFilter === '0' ? 'bg-amber-500 text-white' : 'bg-amber-50 text-amber-900'}`}>
                    1 hidden core
                  </span>
                  <span className="text-slate-400">=</span>
                  <span className="rounded-lg bg-slate-900 px-2.5 py-1 font-mono text-white">27</span>
                </div>
              </Scene>

              <SliderControl
                label="Explode Layers"
                value={explode}
                min={0}
                max={100}
                step={2}
                displayValue={`${explode}%`}
                onChange={setExplode}
              />

              {paintFilter === '0' && (
                <CoachTip tone="aha" title="Core">
                  1 hidden core cube — 0 red faces.
                </CoachTip>
              )}
            </>
          ) : (
            <>
              <div className="flex flex-wrap items-center justify-center gap-2">
                {MISSING_CUBE_FRAMES.map((f) => (
                  <Pill
                    key={f.id}
                    active={frameId === f.id}
                    onClick={() => setFrameId(f.id)}
                  >
                    {f.label}
                  </Pill>
                ))}
                <Pill active={showHoles} onClick={() => setShowHoles((v) => !v)}>
                  {showHoles ? 'Showing Removed Holes' : 'Show Removed Holes'}
                </Pill>
              </div>

              <Scene className="p-3 sm:p-4">
                <svg
                  viewBox="0 0 400 284"
                  className="mx-auto block w-full max-w-[400px]"
                  role="img"
                  aria-label={`Hollow ${currentFrame.label}`}
                >
                  {(() => {
                    const n = currentFrame.n;
                    const scale = n === 3 ? 37 : n === 4 ? 29 : 23;
                    const cx = 200;
                    const cy = 152 + n * 2;
                    return frameCubes.map((c) => {
                      if (!c.kept && !showHoles) return null;
                      const faces = cubeFaces(
                        c.x - n / 2,
                        c.y - n / 2,
                        c.z - n / 2,
                        1,
                        cx,
                        cy,
                        scale
                      );
                      if (!c.kept) {
                        return (
                          <g key={`${c.x}-${c.y}-${c.z}`} opacity="0.14">
                            <polygon
                              points={faces.top}
                              fill="#fda4af"
                              stroke="#be123c"
                              strokeWidth="0.7"
                              strokeDasharray="2 2"
                            />
                            <polygon
                              points={faces.left}
                              fill="#fb7185"
                              stroke="#be123c"
                              strokeWidth="0.7"
                              strokeDasharray="2 2"
                            />
                            <polygon
                              points={faces.right}
                              fill="#f43f5e"
                              stroke="#be123c"
                              strokeWidth="0.7"
                              strokeDasharray="2 2"
                            />
                          </g>
                        );
                      }
                      return (
                        <g key={`${c.x}-${c.y}-${c.z}`}>
                          <polygon
                            points={faces.top}
                            fill="#5eead4"
                            stroke="#115e59"
                            strokeWidth="1.1"
                            strokeLinejoin="round"
                          />
                          <polygon
                            points={faces.left}
                            fill="#0d9488"
                            stroke="#115e59"
                            strokeWidth="1.1"
                            strokeLinejoin="round"
                          />
                          <polygon
                            points={faces.right}
                            fill="#14b8a6"
                            stroke="#115e59"
                            strokeWidth="1.1"
                            strokeLinejoin="round"
                          />
                        </g>
                      );
                    });
                  })()}
                </svg>

                <div className="mt-2 flex flex-wrap items-center justify-center gap-2 text-xs font-bold tabular-nums">
                  <span className="rounded-lg bg-slate-100 px-2.5 py-1 text-slate-700">
                    Total: {currentFrame.total}
                  </span>
                  <span className="text-slate-400">−</span>
                  <span className="rounded-lg bg-teal-50 px-2.5 py-1 text-teal-900">
                    Kept: {currentFrame.kept}
                  </span>
                  <span className="text-slate-400">=</span>
                  <span className="rounded-lg bg-rose-100 px-2.5 py-1 text-rose-900">
                    Removed: {currentFrame.removed}
                  </span>
                </div>
              </Scene>

              <CoachTip tone="info" title={currentFrame.label}>
                {currentFrame.note}
              </CoachTip>
            </>
          )}
        </div>
      )}

      {/* ==================== TAB 2: MARKED CUBE NET ==================== */}
      {tab === 'net' && (
        <div className="flex flex-col gap-3">
          <Scene className="p-3 sm:p-4">
            <div className="grid items-center gap-4 md:grid-cols-[1fr_auto]">
              {/* Interactive cross-shaped flat net */}
              <div className="flex flex-col items-center">
                <span className="mb-2 text-xs font-bold text-slate-600">
                  Flat net
                </span>
                <div className="grid grid-cols-3 gap-1.5" style={{ width: 'fit-content' }}>
                  {[0, 1, 2, 3].map((row) =>
                    [0, 1, 2].map((col) => {
                      const face = NET_FACES.find((f) => f.row === row && f.col === col);
                      if (!face) {
                        return <div key={`${row}-${col}`} className="h-[72px] w-[72px]" />;
                      }
                      const data = netState[face.id];
                      const isSelected = selectedFace === face.id;
                      const ok = stickerMatchesTarget(data, TARGET_SOLUTION[face.id]);
                      return (
                        <button
                          key={face.id}
                          type="button"
                          onClick={() => {
                            setSelectedFace(face.id);
                            setNetChecked(false);
                          }}
                          className={`relative flex h-[72px] w-[72px] cursor-pointer flex-col items-center justify-center rounded-xl border-2 bg-white transition-all ${
                            isSelected
                              ? 'border-teal-700 ring-2 ring-teal-200'
                              : netChecked
                              ? ok
                                ? 'border-emerald-400'
                                : 'border-amber-400'
                              : 'border-slate-300 hover:border-slate-400'
                          }`}
                          aria-label={`${face.label} face, ${data.type}`}
                        >
                          <svg width="46" height="46" viewBox="0 0 46 46">
                            <FlatSticker type={data.type} rot={data.rot} size={46} />
                          </svg>
                          <span className="text-[10px] font-bold leading-none text-slate-600">
                            {face.label}
                          </span>
                          {data.type === 'star' && (
                            <span className="absolute top-0.5 right-1 font-mono text-[9px] font-bold text-pink-800">
                              {data.rot}°
                            </span>
                          )}
                        </button>
                      );
                    })
                  )}
                </div>
              </div>

              {/* 3-view isometric comparison */}
              <div className="flex flex-col items-center gap-2 rounded-xl border border-slate-200 bg-slate-50/80 p-3">
                <span className="text-xs font-bold text-slate-700">
                  Target Cube vs Your Folded Net (3 Views)
                </span>
                <div className="flex flex-wrap items-center justify-center gap-2">
                  <div className="rounded-lg border border-emerald-200 bg-emerald-50/50 p-1.5">
                    <IsoMarkedCube state={TARGET_SOLUTION} viewLabel="Target: Front/Right/Top" yawTurns={0} />
                  </div>
                  <div className="rounded-lg border border-teal-200 bg-white p-1.5">
                    <IsoMarkedCube state={netState} viewLabel="Yours: Front/Right/Top" yawTurns={0} />
                  </div>
                </div>
                <div className="flex flex-wrap items-center justify-center gap-2 border-t border-slate-200/70 pt-2">
                  <IsoMarkedCube state={netState} viewLabel="Yours: Left/Front/Top" yawTurns={1} />
                  <IsoMarkedCube state={netState} viewLabel="Yours: Right/Back/Top" yawTurns={-1} />
                </div>
                <span className="text-[11px] font-medium text-slate-500">
                  Dot marks star top
                </span>
              </div>
            </div>

            {/* Sticker toolbar */}
            <div className="mt-4 flex flex-wrap items-center justify-center gap-1.5 border-t border-slate-200/80 pt-3">
              <span className="mr-1 text-xs font-bold text-slate-600">
                {NET_FACES.find((f) => f.id === selectedFace)?.label}:
              </span>
              {STICKER_TYPES.map((st) => (
                <Pill
                  key={st.id}
                  active={netState[selectedFace].type === st.id}
                  onClick={() => {
                    setNetChecked(false);
                    setNetState((prev) => ({
                      ...prev,
                      [selectedFace]: { ...prev[selectedFace], type: st.id },
                    }));
                  }}
                >
                  {st.label}
                </Pill>
              ))}
              <Pill
                onClick={() => {
                  setNetChecked(false);
                  setNetState((prev) => ({
                    ...prev,
                    [selectedFace]: {
                      ...prev[selectedFace],
                      rot: (prev[selectedFace].rot + 90) % 360,
                    },
                  }));
                }}
              >
                <span className="inline-flex items-center gap-1">
                  <RotateCw className="h-3.5 w-3.5" aria-hidden="true" />
                  Rotate Sticker 90°
                </span>
              </Pill>
            </div>

            <div className="mt-2.5 flex flex-wrap items-center justify-center gap-2">
              <Pill active={netChecked && netAllMatch} onClick={() => setNetChecked(true)}>
                <span className="inline-flex items-center gap-1">
                  <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  Check Net
                </span>
              </Pill>
              <Pill
                onClick={() => {
                  setNetState(TARGET_SOLUTION);
                  setNetChecked(true);
                }}
              >
                Load Textbook Solution
              </Pill>
              <Pill
                onClick={() => {
                  setNetState(INITIAL_NET);
                  setNetChecked(false);
                }}
              >
                Reset Puzzle
              </Pill>
            </div>
          </Scene>

          {netChecked && (
            <CoachTip tone={netAllMatch ? 'aha' : 'oops'} title={netAllMatch ? 'Match!' : 'Check Net'}>
              {netAllMatch
                ? 'All 6 faces + star direction match.'
                : 'Check amber faces (star = 270°).'}
            </CoachTip>
          )}
        </div>
      )}

      {/* ==================== TAB 3: FOLD-UP SOLIDS & STRAWS ==================== */}
      {tab === 'solids' && (
        <div className="flex flex-col gap-3">
          <div className="flex flex-wrap items-center justify-center gap-2">
            <Pill active={solidMode === 'gallery'} onClick={() => setSolidMode('gallery')}>
              Solid Gallery (F, E, V)
            </Pill>
            <Pill active={solidMode === 'straws'} onClick={() => setSolidMode('straws')}>
              Straw & Clay Builder
            </Pill>
          </div>

          {solidMode === 'gallery' ? (
            <>
              <div className="flex flex-wrap items-center justify-center gap-1.5">
                {SOLIDS_DATA.map((s) => (
                  <Pill
                    key={s.id}
                    active={solidId === s.id}
                    onClick={() => setSolidId(s.id)}
                  >
                    {s.label} <span className="ml-0.5 opacity-75">({s.badge})</span>
                  </Pill>
                ))}
              </div>

              <Scene className="p-3 sm:p-4">
                <div className="grid items-center gap-4 md:grid-cols-[1.1fr_1fr]">
                  <svg
                    viewBox="0 0 360 256"
                    className="mx-auto block w-full max-w-[360px]"
                    role="img"
                    aria-label={`Rotating 3D ${solidInfo.label}`}
                  >
                    {projectedSolid.faces.map((f) => {
                      const fillAlpha = f.frontFacing ? 0.25 + f.light * 0.55 : 0.1;
                      return (
                        <polygon
                          key={f.fi}
                          points={ptsToStr(f.pts2)}
                          fill={solidInfo.hue}
                          fillOpacity={fillAlpha.toFixed(2)}
                          stroke="#0f172a"
                          strokeOpacity={f.frontFacing ? 0.72 : 0.18}
                          strokeWidth={f.frontFacing ? 1.5 : 0.9}
                          strokeLinejoin="round"
                        />
                      );
                    })}
                  </svg>

                  <div className="flex flex-col gap-2">
                    <div className="grid grid-cols-2 gap-2">
                      <div className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-center">
                        <div className="text-[11px] font-semibold text-slate-500">Faces (F)</div>
                        <div className="font-mono text-2xl font-extrabold text-teal-800">{solidInfo.F}</div>
                        <div className="text-[10px] font-semibold text-slate-500">{solidInfo.faceShape}</div>
                      </div>
                      <div className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-center">
                        <div className="text-[11px] font-semibold text-slate-500">Edges (E)</div>
                        <div className="font-mono text-2xl font-extrabold text-amber-700">{solidInfo.E}</div>
                        <div className="text-[10px] font-semibold text-slate-500">straight creases</div>
                      </div>
                      <div className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-center">
                        <div className="text-[11px] font-semibold text-slate-500">Vertices (V)</div>
                        <div className="font-mono text-2xl font-extrabold text-violet-800">{solidInfo.V}</div>
                        <div className="text-[10px] font-semibold text-slate-500">sharp corners</div>
                      </div>
                      <div className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-center">
                        <div className="text-[11px] font-semibold text-slate-500">Per Vertex</div>
                        <div className="font-mono text-2xl font-extrabold text-slate-800">
                          {solidInfo.facesPerVertex}
                        </div>
                        <div className="text-[10px] font-semibold text-slate-500">faces meet</div>
                      </div>
                    </div>

                    <div className="rounded-xl border border-emerald-200 bg-emerald-50 px-3 py-2 text-center font-mono text-xs font-bold text-emerald-900">
                      F + V − E = {solidInfo.F} + {solidInfo.V} − {solidInfo.E} ={' '}
                      {solidInfo.F + solidInfo.V - solidInfo.E}
                    </div>
                  </div>
                </div>
              </Scene>

              <SliderControl
                label="Spin Solid"
                value={spinDeg}
                min={0}
                max={360}
                step={2}
                displayValue={`${spinDeg}°`}
                onChange={setSpinDeg}
              />

              {(solidId === 'icosahedron' || solidId === 'dodecahedron') && (
                <CoachTip tone="aha" title="Twins">
                  Both E = 30 · F &amp; V swap (20/12 ↔ 12/20).
                </CoachTip>
              )}
            </>
          ) : (
            <>
              <div className="flex flex-wrap items-center justify-center gap-2">
                <Pill
                  active={strawModelId === 'cube'}
                  onClick={() => {
                    setStrawModelId('cube');
                    setActiveEdges([0, 1, 2, 3, 8]);
                  }}
                >
                  Cube (8 clay, 12 straws)
                </Pill>
                <Pill
                  active={strawModelId === 'pyramid'}
                  onClick={() => {
                    setStrawModelId('pyramid');
                    setActiveEdges([0, 1, 2]);
                  }}
                >
                  Triangular Pyramid (4 clay, 6 straws)
                </Pill>
              </div>

              <Scene className="p-3 sm:p-4">
                <div className="mb-2 flex flex-wrap items-center justify-center gap-2 text-xs font-bold">
                  <span className="rounded-full border border-amber-200 bg-amber-50 px-3 py-1 text-amber-900">
                    Clay balls (vertices):{' '}
                    <span className="font-mono">
                      {connectedVerts.size} / {strawModel.vertices.length}
                    </span>
                  </span>
                  <span className="rounded-full border border-teal-200 bg-teal-50 px-3 py-1 text-teal-900">
                    Straws (edges):{' '}
                    <span className="font-mono">
                      {activeEdges.length} / {strawModel.edges.length}
                    </span>
                  </span>
                </div>

                <svg
                  viewBox="0 0 370 250"
                  className="mx-auto block w-full max-w-[380px]"
                  role="img"
                  aria-label={`Interactive straw and clay ${strawModel.label} builder`}
                >
                  {(() => {
                    const pVerts = strawModel.vertices.map(([x, y, z]) =>
                      isoProject(x - 0.5, y - 0.5, z - 0.5, strawModel.cx, strawModel.cy, strawModel.scale)
                    );
                    return (
                      <>
                        {strawModel.edges.map(([a, b], ei) => {
                          const on = activeEdges.includes(ei);
                          return (
                            <g
                              key={ei}
                              className="cursor-pointer"
                              onClick={() => toggleStrawEdge(ei)}
                            >
                              {/* Big touch target */}
                              <line
                                x1={pVerts[a].x}
                                y1={pVerts[a].y}
                                x2={pVerts[b].x}
                                y2={pVerts[b].y}
                                stroke="transparent"
                                strokeWidth="20"
                              />
                              <line
                                x1={pVerts[a].x}
                                y1={pVerts[a].y}
                                x2={pVerts[b].x}
                                y2={pVerts[b].y}
                                stroke={on ? '#0d9488' : '#cbd5e1'}
                                strokeWidth={on ? 6 : 3}
                                strokeDasharray={on ? undefined : '6 5'}
                                strokeLinecap="round"
                              />
                            </g>
                          );
                        })}

                        {pVerts.map((pv, vi) => {
                          const lit = connectedVerts.has(vi);
                          return (
                            <circle
                              key={vi}
                              cx={pv.x}
                              cy={pv.y}
                              r={lit ? 9.5 : 7}
                              fill={lit ? '#f59e0b' : '#f1f5f9'}
                              stroke={lit ? '#92400e' : '#94a3b8'}
                              strokeWidth="2.2"
                            />
                          );
                        })}
                      </>
                    );
                  })()}
                </svg>

                <div className="mt-2 flex flex-wrap items-center justify-center gap-2">
                  <Pill
                    disabled={activeEdges.length >= strawModel.edges.length}
                    onClick={() => {
                      const nextIdx = strawModel.edges.findIndex((_, i) => !activeEdges.includes(i));
                      if (nextIdx >= 0) setActiveEdges((prev) => [...prev, nextIdx]);
                    }}
                  >
                    Add Next Straw
                  </Pill>
                  <Pill
                    onClick={() => setActiveEdges(strawModel.edges.map((_, i) => i))}
                  >
                    Build All
                  </Pill>
                  <Pill disabled={activeEdges.length === 0} onClick={() => setActiveEdges([])}>
                    Clear Straws
                  </Pill>
                </div>
              </Scene>

              <CoachTip tone="oops" title="Rule">
                Open windows ≠ faces (skeleton only).
              </CoachTip>
            </>
          )}
        </div>
      )}

      {/* ==================== TAB 4: 7-SHAPE CLUE LINEUP ==================== */}
      {tab === 'lineup' && (
        <div className="flex flex-col gap-3">
          <CoachTip tone="info" title="Rule">
            &ldquo;Between&rdquo; = <strong>immediately between</strong>
          </CoachTip>

          <Scene className="p-3 sm:p-4">

            <div className="flex flex-wrap items-center justify-center gap-2">
              {lineupOrder.map((id, idx) => {
                const piece = LINEUP_PIECES.find((p) => p.id === id);
                const selected = pickedIndex === idx;
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => handleSwapTap(idx)}
                    className={`flex w-[86px] cursor-pointer flex-col items-center gap-1 rounded-2xl border-2 px-2 py-2.5 transition-all sm:w-[94px] ${
                      selected
                        ? 'border-teal-700 bg-teal-50 shadow-sm ring-2 ring-teal-200'
                        : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50'
                    }`}
                    aria-pressed={selected}
                    aria-label={`${piece.label} at spot ${idx + 1}`}
                  >
                    <ShapeGlyph type={piece.type} size={40} active={selected} />
                    <span className="text-[11px] font-bold text-slate-800">{piece.label}</span>
                    <span className="rounded-full bg-slate-100 px-2 py-0.5 font-mono text-[10px] font-bold text-slate-600">
                      {selected ? 'Selected' : `#${idx + 1}`}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="mt-4 grid gap-2 sm:grid-cols-1">
              {clues.map((clue) => (
                <div
                  key={clue.id}
                  className={`flex items-center gap-2.5 rounded-xl border px-3 py-2 text-xs font-semibold sm:text-[13px] ${
                    clue.ok
                      ? 'border-emerald-300 bg-emerald-50 text-emerald-950'
                      : 'border-amber-200 bg-amber-50/70 text-amber-950'
                  }`}
                >
                  {clue.ok ? (
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-700" aria-hidden="true" />
                  ) : (
                    <AlertCircle className="h-4 w-4 shrink-0 text-amber-700" aria-hidden="true" />
                  )}
                  <span className="flex-1">{clue.text}</span>
                  <span
                    className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-bold ${
                      clue.ok
                        ? 'bg-emerald-200/80 text-emerald-900'
                        : 'bg-amber-200/80 text-amber-900'
                    }`}
                  >
                    {clue.ok ? 'Pass' : 'Try'}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-3 flex flex-wrap items-center justify-center gap-2">
              <Pill
                onClick={() => {
                  setLineupOrder(INITIAL_SCRAMBLE);
                  setPickedIndex(null);
                }}
              >
                <span className="inline-flex items-center gap-1">
                  <Shuffle className="h-3.5 w-3.5" aria-hidden="true" />
                  Scramble
                </span>
              </Pill>
              <Pill
                active={allCluesPass}
                onClick={() => {
                  setLineupOrder(LINEUP_SOLUTION_IDS);
                  setPickedIndex(null);
                }}
              >
                <span className="inline-flex items-center gap-1">
                  {allCluesPass ? (
                    <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                  ) : (
                    <Circle className="h-3.5 w-3.5" aria-hidden="true" />
                  )}
                  Show Valid Order
                </span>
              </Pill>
            </div>
          </Scene>

          {allCluesPass && (
            <CoachTip tone="aha" title="Solved!">
              All 5 clues pass (multiple valid orders).
            </CoachTip>
          )}
        </div>
      )}
    </LabShell>
  );
}
