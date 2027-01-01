import { useMemo, useState } from 'react';
import { LabShell, Pill, Scene } from '../Chapter01/sims/MathUI';
import { sectorRotationalOrder } from './ch09Configs';

const CLASSIFY_SHAPES = {
  equiTri: {
    label: 'Equilateral Δ (Both)',
    refl: '3 Axes',
    rot: 'Order 3 (120°, 240°, 360°)',
    pts: '140,28 211.01,151 68.99,151',
    hasRefl: true,
    rotStep: 120,
  },
  kite: {
    label: 'Kite (Refl Only)',
    refl: '1 Axis',
    rot: 'Order 1 (360° only)',
    pts: '140,28 205,95 140,192 75,95',
    hasRefl: true,
    rotStep: 180,
  },
  parallelogram: {
    label: 'Parallelogram (Rot Only)',
    refl: '0 Axes',
    rot: 'Order 2 (180°, 360°)',
    pts: '95,55 230,55 185,165 50,165',
    hasRefl: false,
    rotStep: 180,
  },
  windmill: {
    label: 'Chiral Pinwheel (Rot Only)',
    refl: '0 Axes',
    rot: 'Order 4 (90°, 180°, 270°, 360°)',
    isWindmill: true,
    hasRefl: false,
    rotStep: 90,
  },
  scalene: {
    label: 'Scalene Strip (Neither)',
    refl: '0 Axes',
    rot: 'Order 1 (360° only)',
    pts: '60,65 180,45 220,175 85,155',
    hasRefl: false,
    rotStep: 180,
  },
};

const PALETTE = [
  { hex: '#0d9488', name: 'Teal' },
  { hex: '#f59e0b', name: 'Amber' },
  { hex: '#e2e8f0', name: 'Slate' },
];

const WHEEL_PRESETS = [
  { period: 1, label: 'Order 1' },
  { period: 2, label: 'Order 2' },
  { period: 3, label: 'Order 3' },
  { period: 4, label: 'Order 4' },
  { period: 6, label: 'Order 6' },
  { period: 12, label: 'Solid (∞)' },
];

function sectorPath(cx, cy, r, idx, total) {
  const a1 = (idx / total) * Math.PI * 2 - Math.PI / 2;
  const a2 = ((idx + 1) / total) * Math.PI * 2 - Math.PI / 2;
  return `M ${cx} ${cy} L ${cx + r * Math.cos(a1)} ${cy + r * Math.sin(a1)} A ${r} ${r} 0 0 1 ${cx + r * Math.cos(a2)} ${cy + r * Math.sin(a2)} Z`;
}

export default function S04SymmetryClassifySectorSim() {
  const [mode, setMode] = useState('classify'); // 'classify' | 'wheel'
  const [shapeKey, setShapeKey] = useState('parallelogram');
  const [testRot, setTestRot] = useState(0);
  const [showFold, setShowFold] = useState(false);

  const [paintColor, setPaintColor] = useState('#0d9488');
  const [wheelRot, setWheelRot] = useState(0);
  const [sectors, setSectors] = useState(() =>
    Array.from({ length: 12 }, (_, i) => (i % 4 === 0 ? '#0d9488' : '#e2e8f0'))
  );

  const shape = CLASSIFY_SHAPES[shapeKey];
  const wheelOrder = useMemo(() => sectorRotationalOrder(sectors), [sectors]);
  const wheelStep = wheelOrder === Infinity ? 45 : 360 / wheelOrder;

  const applyWheelPreset = (period) => {
    setWheelRot(0);
    setSectors(
      Array.from({ length: 12 }, (_, i) => {
        if (period === 12) return '#0d9488';
        if (period === 1) return i === 0 ? '#0d9488' : '#e2e8f0';
        const block = 12 / period;
        if (block === 2) return i % 2 === 0 ? '#0d9488' : '#f59e0b';
        return i % block === 0 ? '#0d9488' : i % block === 1 ? '#f59e0b' : '#e2e8f0';
      })
    );
  };

  return (
    <LabShell
      question="Can a shape have rotational symmetry with NO line of symmetry — or reflection symmetry with NO rotational symmetry?"
      note={
        mode === 'classify'
          ? `${shape.label}: Reflection = ${shape.refl}; Rotation = ${shape.rot}. Tap Rotate/Reflect to see why the two symmetries are independent!`
          : wheelOrder === Infinity
            ? 'All 12 sectors identical → solid wheel matches at every angle (Infinite order)!'
            : `12-sector colouring rotational symmetry = Order ${wheelOrder} (smallest match = ${360 / wheelOrder}°). Tap Rotate to test the pattern!`
      }
    >
      {/* Single Clean Control Row */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-1.5">
          <Pill active={mode === 'classify'} onClick={() => setMode('classify')}>
            Symmetry Classifier (p. 238)
          </Pill>
          <Pill active={mode === 'wheel'} onClick={() => setMode('wheel')}>
            12-Sector Wheel (p. 238)
          </Pill>
        </div>

        {mode === 'classify' ? (
          <div className="flex flex-wrap items-center gap-1.5">
            {Object.entries(CLASSIFY_SHAPES).map(([k, s]) => (
              <Pill
                key={k}
                active={shapeKey === k}
                onClick={() => {
                  setShapeKey(k);
                  setTestRot(0);
                  setShowFold(false);
                }}
              >
                {s.label}
              </Pill>
            ))}
          </div>
        ) : (
          <div className="flex flex-wrap items-center gap-1.5">
            {WHEEL_PRESETS.map((preset) => {
              const active = preset.period === 12 ? wheelOrder === Infinity : wheelOrder === preset.period;
              return (
                <Pill key={preset.period} active={active} onClick={() => applyWheelPreset(preset.period)}>
                  {preset.label}
                </Pill>
              );
            })}
          </div>
        )}
      </div>

      <Scene>
        {mode === 'classify' ? (
          <div className="grid gap-4 md:grid-cols-[280px_1fr] md:items-center">
            <div className="space-y-2 text-center">
              <svg viewBox="0 0 280 220" className="mx-auto h-auto w-full max-w-[260px] select-none">
                {/* Original Ghost */}
                {shape.isWindmill ? (
                  [0, 90, 180, 270].map((a) => (
                    <path
                      key={a}
                      d="M 140 110 L 140 42 L 168 68 Z"
                      transform={`rotate(${a} 140 110)`}
                      fill="#cbd5e1"
                      fillOpacity="0.4"
                    />
                  ))
                ) : (
                  <polygon points={shape.pts} fill="#cbd5e1" fillOpacity="0.35" stroke="#94a3b8" strokeDasharray="3,3" />
                )}

                {/* Active / Rotated Shape */}
                <g transform={`rotate(${testRot} 140 110)`} style={{ transition: 'transform 300ms ease' }}>
                  {shape.isWindmill ? (
                    [0, 90, 180, 270].map((a) => (
                      <path
                        key={a}
                        d="M 140 110 L 140 42 L 168 68 Z"
                        transform={`rotate(${a} 140 110)`}
                        fill="#0d9488"
                        fillOpacity="0.72"
                        stroke="#0f766e"
                        strokeWidth="1.5"
                      />
                    ))
                  ) : (
                    <polygon points={shape.pts} fill="#0d9488" fillOpacity="0.45" stroke="#0f766e" strokeWidth="2.5" />
                  )}
                </g>

                {showFold && (
                  <line
                    x1="140"
                    y1="16"
                    x2="140"
                    y2="204"
                    stroke={shape.hasRefl ? '#059669' : '#e11d48'}
                    strokeWidth="2.5"
                    strokeDasharray="5,4"
                  />
                )}
              </svg>

              <div className="flex justify-center gap-2">
                <Pill active={testRot > 0} onClick={() => setTestRot((r) => (r === 0 ? shape.rotStep : 0))}>
                  Rotate {shape.rotStep}°
                </Pill>
                <Pill active={showFold} onClick={() => setShowFold((v) => !v)}>
                  Test Fold Line
                </Pill>
              </div>
            </div>

            <div className="grid grid-cols-2 divide-x divide-slate-100 border-t border-slate-100 pt-3 text-center text-xs md:border-t-0 md:border-l md:pt-0 md:pl-4">
              <div className="px-2 py-1">
                <div className="text-[11px] font-semibold text-slate-500">Reflection Symmetry</div>
                <div className="mt-1 font-mono text-sm font-bold text-slate-900">{shape.refl}</div>
              </div>
              <div className="px-2 py-1">
                <div className="text-[11px] font-semibold text-slate-500">Rotational Symmetry</div>
                <div className="mt-1 font-mono text-sm font-bold text-slate-900">{shape.rot}</div>
              </div>
            </div>
          </div>
        ) : (
          <div className="grid gap-4 md:grid-cols-[260px_1fr] md:items-center">
            <div className="space-y-2 text-center">
              <svg viewBox="0 0 240 240" className="mx-auto h-auto w-full max-w-[230px] select-none">
                <g transform={`rotate(${wheelRot} 120 120)`} style={{ transition: 'transform 350ms ease' }}>
                  {sectors.map((fillCol, i) => (
                    <path
                      key={i}
                      d={sectorPath(120, 120, 96, i, 12)}
                      fill={fillCol}
                      stroke={wheelOrder === Infinity ? fillCol : '#ffffff'}
                      strokeWidth={wheelOrder === Infinity ? 1 : 2}
                      className="cursor-pointer transition hover:opacity-85"
                      onClick={() => {
                        setWheelRot(0);
                        setSectors((prev) => prev.map((c, idx) => (idx === i ? paintColor : c)));
                      }}
                    />
                  ))}
                  {wheelOrder !== Infinity && (
                    <circle cx="120" cy="14" r="4" fill="#0f172a" />
                  )}
                </g>
                <circle cx="120" cy="120" r="96" fill="none" stroke="#334155" strokeWidth="2" />
              </svg>

              <div className="flex justify-center">
                <Pill active={wheelRot % 360 !== 0} onClick={() => setWheelRot((r) => r + wheelStep)}>
                  {wheelOrder === Infinity ? 'Rotate 45°' : `Rotate ${wheelStep}°`}
                </Pill>
              </div>
            </div>

            <div className="space-y-3 text-xs">
              <div className="flex items-center gap-2">
                <span className="font-semibold text-slate-600">Brush colour:</span>
                {PALETTE.map((col) => (
                  <button
                    key={col.hex}
                    type="button"
                    aria-label={`Select colour ${col.name}`}
                    onClick={() => setPaintColor(col.hex)}
                    className={`h-7 w-7 cursor-pointer rounded-full border-2 ${
                      paintColor === col.hex ? 'scale-110 border-slate-900' : 'border-slate-300'
                    }`}
                    style={{ backgroundColor: col.hex }}
                  />
                ))}
              </div>
              <div className="border-t border-slate-100 pt-2.5">
                <div className="text-[11px] font-semibold text-slate-500">Wheel Order (must divide 12)</div>
                <div className="mt-1 font-mono text-lg font-bold text-slate-900">
                  {wheelOrder === Infinity ? '∞ (Solid circle)' : `Order ${wheelOrder} (${360 / wheelOrder}°)`}
                </div>
              </div>
            </div>
          </div>
        )}
      </Scene>
    </LabShell>
  );
}
