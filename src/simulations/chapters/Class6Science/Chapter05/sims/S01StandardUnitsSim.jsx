import { useState } from 'react';
import { clamp, useTick } from './labHooks';
import { LabShell, Pill, Scene, SliderRow } from './LabUI';

const TABLE_X0 = 80;
const TABLE_W = 480; // Represents exact 200 cm (2.00 m) tabletop

const TOOLS = {
  handA: {
    id: 'handA',
    label: 'Handspan A (Small)',
    spanCount: 14,
    spanCm: '14.3 cm',
    unitLabel: '14 handspans',
    color: '#d97706',
    fill: '#fef3c7',
  },
  handB: {
    id: 'handB',
    label: 'Handspan B (Larger)',
    spanCount: 12,
    spanCm: '16.7 cm',
    unitLabel: '12 handspans',
    color: '#2563eb',
    fill: '#dbeafe',
  },
  scale: {
    id: 'scale',
    label: 'Metre Scale (Standard)',
    spanCount: 2,
    spanCm: '100 cm (1 m)',
    unitLabel: '2.0 m (200 cm)',
    color: '#0f766e',
    fill: '#ccfbf1',
  },
};

function HandspanIcon({ x, y, width, color, fill }) {
  // Stylized open stretched hand matching span width exactly from thumb tip (-width/2) to pinky tip (+width/2)
  const hw = width / 2;
  return (
    <g transform={`translate(${x} ${y})`}>
      <path
        d={`M ${-hw} 0 L ${-hw * 0.45} -16 L ${-hw * 0.25} -34 L ${-hw * 0.05} -18 L 0 -38 L ${hw * 0.1} -18 L ${hw * 0.35} -35 L ${hw * 0.4} -16 L ${hw} 0 L ${hw * 0.35} 8 H ${-hw * 0.35} Z`}
        fill={fill}
        stroke={color}
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <line x1={-hw} y1="6" x2={-hw} y2="16" stroke={color} strokeWidth="2" />
      <line x1={hw} y1="6" x2={hw} y2="16" stroke={color} strokeWidth="2" />
    </g>
  );
}

export function S01StandardUnitsSim() {
  const t = useTick(true);
  const [toolId, setToolId] = useState('handA');
  const [animStart, setAnimStart] = useState(0);
  const [manualPct, setManualPct] = useState(null);
  const [seen, setSeen] = useState({ handA: true });

  const tool = TOOLS[toolId];
  const progress = manualPct !== null ? manualPct / 100 : clamp((t - animStart) / 1.35, 0, 1);
  const shownSteps = Math.max(1, Math.round(progress * tool.spanCount));
  const stepWidth = TABLE_W / tool.spanCount;

  function chooseTool(id) {
    setToolId(id);
    setManualPct(null);
    setAnimStart(t);
    setSeen((prev) => ({ ...prev, [id]: true }));
  }

  const completed = Boolean(seen.handA && seen.handB && seen.scale);
  const noteText =
    toolId === 'scale'
      ? `Metre Scale: Everyone measures the exact same length — ${tool.unitLabel}.`
      : `${tool.label}: Same table measures ${shownSteps}/${tool.spanCount} spans (${tool.unitLabel}). Compare with another handspan and the metre scale!`;

  return (
    <LabShell
      question="Why do handspans give different lengths for the same table?"
      note={noteText}
      completed={completed}
    >
      <div className="flex flex-wrap justify-center gap-1.5">
        {Object.values(TOOLS).map((item) => (
          <Pill key={item.id} active={toolId === item.id} onClick={() => chooseTool(item.id)}>
            {item.label} {seen[item.id] ? '✓' : ''}
          </Pill>
        ))}
      </div>

      <Scene>
        <svg viewBox="0 0 640 265" className="h-[245px] w-full bg-slate-50 sm:h-[295px]">
          {/* Classroom wooden table (exact 480 px = 200 cm) */}
          <rect x={TABLE_X0} y="148" width={TABLE_W} height="22" rx="4" fill="#c89b6d" stroke="#7c5228" strokeWidth="2" />
          <rect x={TABLE_X0 + 22} y="170" width="16" height="68" fill="#a47148" stroke="#7c5228" strokeWidth="1.5" />
          <rect x={TABLE_X0 + TABLE_W - 38} y="170" width="16" height="68" fill="#a47148" stroke="#7c5228" strokeWidth="1.5" />

          {/* Exact measurement segments along the tabletop */}
          {Array.from({ length: shownSteps }, (_, idx) => {
            const segX = TABLE_X0 + idx * stepWidth;
            const isLast = idx === shownSteps - 1;
            return (
              <g key={idx}>
                {toolId === 'scale' ? (
                  <g>
                    <rect
                      x={segX + 1}
                      y="122"
                      width={stepWidth - 2}
                      height="24"
                      rx="3"
                      fill="#fef3c7"
                      stroke="#0f766e"
                      strokeWidth="1.8"
                    />
                    {Array.from({ length: 11 }, (_, k) => (
                      <line
                        key={k}
                        x1={segX + 2 + k * ((stepWidth - 4) / 10)}
                        y1="146"
                        x2={segX + 2 + k * ((stepWidth - 4) / 10)}
                        y2={k % 5 === 0 ? 133 : 139}
                        stroke="#134e4a"
                        strokeWidth="1.2"
                      />
                    ))}
                    <text x={segX + stepWidth / 2} y="114" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#0f766e">
                      1 m ({idx + 1})
                    </text>
                  </g>
                ) : (
                  <g>
                    <line
                      x1={segX + 1}
                      y1="144"
                      x2={segX + stepWidth - 1}
                      y2="144"
                      stroke={tool.color}
                      strokeWidth="3"
                    />
                    <line x1={segX} y1="138" x2={segX} y2="152" stroke={tool.color} strokeWidth="1.5" />
                    <line x1={segX + stepWidth} y1="138" x2={segX + stepWidth} y2="152" stroke={tool.color} strokeWidth="1.5" />
                    <text x={segX + stepWidth / 2} y="164" textAnchor="middle" fontSize="10" fontWeight="700" fill="#ffffff">
                      {idx + 1}
                    </text>
                    {isLast && (
                      <HandspanIcon
                        x={segX + stepWidth / 2}
                        y={130}
                        width={stepWidth}
                        color={tool.color}
                        fill={tool.fill}
                      />
                    )}
                  </g>
                )}
              </g>
            );
          })}

          {/* Summary Comparison Chips inside SVG */}
          <g transform="translate(320 34)">
            <rect x="-240" y="-18" width="480" height="32" rx="16" fill="#ffffff" stroke="#cbd5e1" />
            <text y="3" textAnchor="middle" fontSize="12" fontWeight="700" fill="#334155">
              {`Handspan A: ${seen.handA ? '14 spans' : '?'}  ·  Handspan B: ${seen.handB ? '12 spans' : '?'}  ·  Metre Scale: ${
                seen.scale ? '2.0 m' : '?'
              }`}
            </text>
          </g>
        </svg>
      </Scene>

      <SliderRow
        label="Measure progress"
        value={Math.round(progress * 100)}
        min={0}
        max={100}
        onChange={(v) => setManualPct(v)}
        displayValue={`${shownSteps} ${toolId === 'scale' ? 'm' : 'spans'}`}
      />
    </LabShell>
  );
}
