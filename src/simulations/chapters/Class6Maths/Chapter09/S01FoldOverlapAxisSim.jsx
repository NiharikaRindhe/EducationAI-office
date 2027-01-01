import { useMemo, useState } from 'react';
import { LabShell, Pill, Scene, SliderControl } from '../Chapter01/sims/MathUI';
import { reflectPointAcrossLine } from './ch09Configs';

const EQUI_Y_A = 180 - 75 * Math.sqrt(3);

function extendAxis([x1, y1], [x2, y2], padStart, padEnd = padStart) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy) || 1;
  return {
    p1: [x1 - (dx / len) * padStart, y1 - (dy / len) * padStart],
    p2: [x2 + (dx / len) * padEnd, y2 + (dy / len) * padEnd],
  };
}

const EQUI_MID_AC = [(190 + 115) / 2, (EQUI_Y_A + 180) / 2];
const EQUI_MID_AB = [(190 + 265) / 2, (EQUI_Y_A + 180) / 2];
const EQUI_ALT_B = extendAxis([265, 180], EQUI_MID_AC, 22, 26);
const EQUI_ALT_C = extendAxis([115, 180], EQUI_MID_AB, 22, 26);

const SHAPES = {
  rectangle: {
    label: 'Rectangle',
    pts: [
      { id: 'A', x: 100, y: 65 },
      { id: 'B', x: 280, y: 65 },
      { id: 'C', x: 280, y: 185 },
      { id: 'D', x: 100, y: 185 },
    ],
    axes: {
      vert: { label: 'Vertical Midline', p1: [190, 30], p2: [190, 220], valid: true },
      horiz: { label: 'Horizontal Midline', p1: [65, 125], p2: [315, 125], valid: true },
      diag1: { label: 'Diagonal AC', p1: [76, 49], p2: [304, 201], valid: false },
    },
  },
  square: {
    label: 'Square',
    pts: [
      { id: 'A', x: 125, y: 60 },
      { id: 'B', x: 255, y: 60 },
      { id: 'C', x: 255, y: 190 },
      { id: 'D', x: 125, y: 190 },
    ],
    axes: {
      vert: { label: 'Vertical Midline', p1: [190, 30], p2: [190, 220], valid: true },
      horiz: { label: 'Horizontal Midline', p1: [95, 125], p2: [285, 125], valid: true },
      diag1: { label: 'Diagonal AC', p1: [105, 40], p2: [275, 210], valid: true },
      diag2: { label: 'Diagonal BD', p1: [275, 40], p2: [105, 210], valid: true },
    },
  },
  equiTri: {
    label: 'Equilateral Δ',
    pts: [
      { id: 'A', x: 190, y: EQUI_Y_A },
      { id: 'B', x: 265, y: 180 },
      { id: 'C', x: 115, y: 180 },
    ],
    axes: {
      altA: { label: 'Axis through A', p1: [190, 28], p2: [190, 206], valid: true },
      altB: { label: 'Axis through B', p1: EQUI_ALT_B.p1, p2: EQUI_ALT_B.p2, valid: true },
      altC: { label: 'Axis through C', p1: EQUI_ALT_C.p1, p2: EQUI_ALT_C.p2, valid: true },
    },
  },
  isoTri: {
    label: 'Isosceles Δ',
    pts: [
      { id: 'A', x: 190, y: 46 },
      { id: 'B', x: 250, y: 190 },
      { id: 'C', x: 130, y: 190 },
    ],
    axes: {
      symA: { label: 'Midline through A', p1: [190, 28], p2: [190, 206], valid: true },
      slantB: { label: 'Midline through B', p1: [270, 206], p2: [140, 102], valid: false },
    },
  },
  circle: {
    label: 'Circle',
    isCircle: true,
    axes: {
      diam: { label: 'Diameter', p1: [190, 35], p2: [190, 215], valid: true, cxOff: 0 },
      chord: { label: 'Off-Centre Chord', p1: [225, 42], p2: [225, 208], valid: false, cxOff: 35 },
    },
  },
};

export default function S01FoldOverlapAxisSim() {
  const [shapeKey, setShapeKey] = useState('rectangle');
  const [axisKey, setAxisKey] = useState('diag1');
  const [foldProgress, setFoldProgress] = useState(1); // 0 = flat, 1 = full 180-degree fold

  const shape = SHAPES[shapeKey];
  const axisEntries = Object.entries(shape.axes);
  const activeAxis = shape.axes[axisKey] || axisEntries[0][1];

  const handleSelectShape = (k) => {
    setShapeKey(k);
    const firstKey = Object.keys(SHAPES[k].axes)[0];
    setAxisKey(k === 'rectangle' ? 'diag1' : firstKey);
    setFoldProgress(1);
  };

  // Reflected polygon coordinates interpolated cleanly from flat (0) -> 180 deg folded (1)
  const foldedPts = useMemo(() => {
    if (shape.isCircle) return [];
    return shape.pts.map((pt) => {
      const [rx, ry] = reflectPointAcrossLine([pt.x, pt.y], activeAxis.p1, activeAxis.p2);
      return {
        id: `${pt.id}'`,
        x: pt.x + (rx - pt.x) * foldProgress,
        y: pt.y + (ry - pt.y) * foldProgress,
      };
    });
  }, [shape, activeAxis, foldProgress]);

  return (
    <LabShell
      question="Why is a rectangle's diagonal NOT a line of symmetry, whereas a square has 4 axes and every circle diameter overlaps?"
      note={
        activeAxis.valid
          ? foldProgress > 0.9
            ? `Exact overlap! Folding across "${activeAxis.label}" maps every point onto the shape cleanly.`
            : `Valid line of symmetry ("${activeAxis.label}"). Slide fold to 180° to verify exact overlap.`
          : foldProgress > 0.9
            ? `Mismatch overhang! "${activeAxis.label}" is NOT a line of symmetry — corners jut out past the original boundary!`
            : `"${activeAxis.label}" looks symmetric by area, yet folding reveals corners miss.`
      }
    >
      {/* Single Clean Control Row */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-1.5">
          {Object.entries(SHAPES).map(([k, s]) => (
            <Pill key={k} active={shapeKey === k} onClick={() => handleSelectShape(k)}>
              {s.label}
            </Pill>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {axisEntries.map(([k, a]) => (
            <Pill key={k} active={axisKey === k} onClick={() => setAxisKey(k)}>
              {a.label}
            </Pill>
          ))}
        </div>
      </div>

      <div className="py-1">
        <SliderControl
          label="Paper Fold Angle"
          value={foldProgress}
          min={0}
          max={1}
          step={0.05}
          displayValue={`${Math.round(foldProgress * 180)}°`}
          onChange={setFoldProgress}
        />
      </div>

      <Scene>
        <svg viewBox="0 0 380 245" className="mx-auto h-auto w-full max-w-[380px] select-none">
          {shape.isCircle ? (
            <>
              <circle cx="190" cy="125" r="76" fill="#0ea5e9" fillOpacity="0.16" stroke="#0284c7" strokeWidth="2.5" />
              {/* Folded reflected circle */}
              {foldProgress > 0 && (
                <circle
                  cx={190 + 2 * activeAxis.cxOff * foldProgress}
                  cy="125"
                  r="76"
                  fill={activeAxis.valid ? '#10b981' : '#f43f5e'}
                  fillOpacity="0.22"
                  stroke={activeAxis.valid ? '#059669' : '#e11d48'}
                  strokeWidth="2.2"
                  strokeDasharray="4,3"
                />
              )}
              <circle cx="190" cy="125" r="3.5" fill="#0f172a" />
            </>
          ) : (
            <>
              {/* Original Polygon */}
              <polygon
                points={shape.pts.map((p) => `${p.x},${p.y}`).join(' ')}
                fill="#0ea5e9"
                fillOpacity="0.16"
                stroke="#0284c7"
                strokeWidth="2.5"
                strokeLinejoin="round"
              />

              {/* Folded Polygon */}
              {foldProgress > 0 && (
                <polygon
                  points={foldedPts.map((p) => `${p.x},${p.y}`).join(' ')}
                  fill={activeAxis.valid ? '#10b981' : '#f43f5e'}
                  fillOpacity="0.25"
                  stroke={activeAxis.valid ? '#059669' : '#e11d48'}
                  strokeWidth="2.2"
                  strokeDasharray="4,3"
                />
              )}

              {/* Corner Labels */}
              {shape.pts.map((p) => {
                const isTopApex = p.x === 190 && p.y < 125;
                return (
                  <text
                    key={p.id}
                    x={isTopApex ? p.x : p.x + (p.x >= 190 ? 8 : -8)}
                    y={isTopApex ? p.y - 10 : p.y + (p.y >= 125 ? 14 : -6)}
                    textAnchor={isTopApex ? 'middle' : p.x >= 190 ? 'start' : 'end'}
                    className="fill-slate-800 font-mono text-xs font-bold"
                  >
                    {p.id}
                  </text>
                );
              })}
            </>
          )}

          {/* Candidate Fold Axis */}
          <line
            x1={activeAxis.p1[0]}
            y1={activeAxis.p1[1]}
            x2={activeAxis.p2[0]}
            y2={activeAxis.p2[1]}
            stroke="#d97706"
            strokeWidth="2.4"
            strokeDasharray="6,4"
          />
        </svg>
      </Scene>
    </LabShell>
  );
}
