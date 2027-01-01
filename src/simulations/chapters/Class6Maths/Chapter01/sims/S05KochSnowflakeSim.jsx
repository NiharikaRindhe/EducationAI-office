import { useMemo, useState } from 'react';
import { LabShell, Pill, Scene, SequenceStrip, StepperControl } from './MathUI';

const SUP_DIGITS = ['⁰', '¹', '²', '³', '⁴', '⁵', '⁶', '⁷', '⁸', '⁹'];
const sup = (k) => String(k).split('').map((d) => SUP_DIGITS[Number(d)]).join('');

const STAGES = [0, 1, 2, 3, 4];
const ZOOMS = [
  { id: 1, label: '1× Full' },
  { id: 2, label: '2× Edge' },
  { id: 4, label: '4× Detail' },
];

function subdivideKochSegment(a, b) {
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const len = Math.hypot(dx, dy);
  const nx = dy / len;
  const ny = -dx / len;
  const p1 = { x: a.x + dx / 3, y: a.y + dy / 3 };
  const p2 = { x: a.x + (2 * dx) / 3, y: a.y + (2 * dy) / 3 };
  const mid = { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };
  const apex = {
    x: mid.x + (nx * len * Math.sqrt(3)) / 6,
    y: mid.y + (ny * len * Math.sqrt(3)) / 6,
  };
  return [p1, apex, p2];
}

function buildKochPoints(stage) {
  const cx = 235;
  const cy = 162;
  const R = 108;
  // Clockwise base triangle in SVG coords so outward normals point cleanly outside
  let pts = [-Math.PI / 2, Math.PI / 6, (5 * Math.PI) / 6].map((ang) => ({
    x: cx + R * Math.cos(ang),
    y: cy + R * Math.sin(ang),
  }));

  for (let s = 0; s < stage; s += 1) {
    const next = [];
    for (let i = 0; i < pts.length; i += 1) {
      const a = pts[i];
      const b = pts[(i + 1) % pts.length];
      const [p1, apex, p2] = subdivideKochSegment(a, b);
      next.push(a, p1, apex, p2);
    }
    pts = next;
  }
  return pts;
}

export function S05KochSnowflakeSim() {
  const [stage, setStage] = useState(2);
  const [zoom, setZoom] = useState(1);
  const [highlightRule, setHighlightRule] = useState(true);

  const points = useMemo(() => buildKochPoints(stage), [stage]);

  // First third of perimeter represents original side #1 (top -> bottom-right)
  const firstEdgeLen = points.length / 3;
  const highlightedEdgePoints = useMemo(
    () => points.slice(0, firstEdgeLen + 1),
    [points, firstEdgeLen]
  );

  const polyStr = useMemo(
    () => points.map((p) => `${p.x.toFixed(2)},${p.y.toFixed(2)}`).join(' '),
    [points]
  );
  const highlightStr = useMemo(
    () => highlightedEdgePoints.map((p) => `${p.x.toFixed(2)},${p.y.toFixed(2)}`).join(' '),
    [highlightedEdgePoints]
  );

  const segCounts = useMemo(() => STAGES.map((k) => 3 * 4 ** k), []);
  const segCount = 3 * 4 ** stage;
  const segLength = 81 / 3 ** stage;
  const perimeter = segCount * segLength;

  // Focus zoom midway between Side 1 midpoint (281.8, 135) and Stage 1 apex (328.5, 108),
  // mapped onto the clip-rect center (226, 152).
  const zoomTransform =
    zoom === 1
      ? undefined
      : `translate(226, 152) scale(${zoom}) translate(-305.15, -121.5)`;

  return (
    <LabShell
      question="What happens to segment count and perimeter when every edge splits into four smaller segments?"
      note={`Stage ${stage}: ${segCount} segments (3 × 4${sup(stage)}) of length ${segLength} unit${segLength === 1 ? '' : 's'} = perimeter ${perimeter}. Each stage multiplies edges by 4 and scales perimeter by 4/3.`}
    >
      <div className="flex flex-wrap items-center justify-center gap-2">
        <StepperControl label="Stage" value={stage} min={0} max={4} onChange={setStage} />
        <div className="flex items-center gap-1">
          {ZOOMS.map((z) => (
            <Pill key={z.id} active={zoom === z.id} onClick={() => setZoom(z.id)}>
              {z.label}
            </Pill>
          ))}
        </div>
        <Pill active={highlightRule} onClick={() => setHighlightRule((v) => !v)}>
          Highlight Side 1 (1 → 4)
        </Pill>
      </div>

      <Scene>
        <svg viewBox="0 0 680 305" className="mx-auto block h-auto max-h-[305px] w-full">
          <defs>
            <clipPath id="ch01-koch-clip">
              <rect x={16} y={14} width={420} height={276} rx={14} />
            </clipPath>
          </defs>

          <rect x={16} y={14} width={420} height={276} rx={14} fill="#f8fafc" stroke="#e2e8f0" />

          <g clipPath="url(#ch01-koch-clip)">
            <g transform={zoomTransform}>
              <polygon
                points={polyStr}
                fill="#ccfbf1"
                fillOpacity={0.55}
                stroke="#0f766e"
                strokeWidth={Math.max(0.45, 2 / zoom)}
                strokeLinejoin="round"
              />
              {highlightRule && (
                <polyline
                  points={highlightStr}
                  fill="none"
                  stroke="#d97706"
                  strokeWidth={Math.max(0.8, 3.2 / zoom)}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              )}
            </g>
          </g>

          {/* Metrics Card */}
          <g transform="translate(454, 34)">
            <rect x={0} y={0} width={206} height={238} rx={16} fill="#ffffff" stroke="#e2e8f0" />
            <text x={18} y={30} className="fill-slate-400 text-[11px] font-bold uppercase tracking-wider">
              Stage {stage} Metrics
            </text>

            <text x={18} y={58} className="fill-slate-500 text-[11px] font-semibold">
              Total Segments (3 × 4{sup(stage)})
            </text>
            <text x={18} y={88} className="fill-teal-800 font-mono text-[28px] font-extrabold">
              {segCount}
            </text>

            <line x1={18} y1={104} x2={188} y2={104} stroke="#e2e8f0" />

            <text x={18} y={128} className="fill-slate-500 text-[11px] font-semibold">
              Segment Length (81 ÷ 3{sup(stage)})
            </text>
            <text x={18} y={154} className="fill-slate-800 font-mono text-[22px] font-bold">
              {segLength} units
            </text>

            <line x1={18} y1={170} x2={188} y2={170} stroke="#e2e8f0" />

            <text x={18} y={194} className="fill-slate-500 text-[11px] font-semibold">
              Total Perimeter
            </text>
            <text x={18} y={222} className="fill-amber-700 font-mono text-[24px] font-extrabold">
              {perimeter} units
            </text>
          </g>
        </svg>
      </Scene>

      <SequenceStrip terms={segCounts} activeIndex={stage} prefix="S" startIndex={0} />
    </LabShell>
  );
}
