import { useState } from 'react';
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  RotateCcw,
  RotateCw,
  Trash2,
} from 'lucide-react';
import { LabShell, Pill, Scene } from '../../Class6Maths/Chapter01/sims/MathUI';
import { CoachTip, CompassRose } from './Ch14Art';
import { HEADINGS, HEADING_NAMES } from './ch14Configs';

const CARDINAL_BADGE_POS = {
  N: { x: 280, y: 62 },
  E: { x: 378, y: 160 },
  S: { x: 280, y: 258 },
  W: { x: 182, y: 160 },
};

const ROLE_STYLES = {
  Front: { fill: '#0f766e', text: '#ffffff', chip: 'border-teal-300 bg-teal-50 text-teal-900' },
  Left: { fill: '#0369a1', text: '#ffffff', chip: 'border-sky-300 bg-sky-50 text-sky-900' },
  Right: { fill: '#7c3aed', text: '#ffffff', chip: 'border-violet-300 bg-violet-50 text-violet-900' },
  Behind: { fill: '#475569', text: '#ffffff', chip: 'border-slate-300 bg-slate-100 text-slate-800' },
};

const GRID_MIN = -3;
const GRID_MAX = 3;
const GRID_SIZE = 7;
const CELL = 36;
const GRID_CX = 280;
const GRID_CY = 160;
const GRID_LEFT = GRID_CX - (GRID_SIZE * CELL) / 2;
const GRID_TOP = GRID_CY - (GRID_SIZE * CELL) / 2;

const DIR_DELTAS = {
  N: { dx: 0, dy: 1, rot: -90 },
  E: { dx: 1, dy: 0, rot: 0 },
  S: { dx: 0, dy: -1, rot: 90 },
  W: { dx: -1, dy: 0, rot: 180 },
};

function gridToSvg(gx, gy) {
  return { x: GRID_CX + gx * CELL, y: GRID_CY - gy * CELL };
}

function formatOffset(x, y) {
  if (x === 0 && y === 0) return '0, 0';
  const parts = [];
  if (x !== 0) parts.push(`${Math.abs(x)} ${x > 0 ? 'E' : 'W'}`);
  if (y !== 0) parts.push(`${Math.abs(y)} ${y > 0 ? 'N' : 'S'}`);
  return parts.join(', ');
}

export default function S01CompassDirectionsSim() {
  const [mode, setMode] = useState('compass');

  // Mode 1: Compass & Turns (default facing East = 90°)
  const [turnDeg, setTurnDeg] = useState(90);
  const [compassTip, setCompassTip] = useState(null);

  // Mode 2: Chick Grid (steps from nest at (0, 0))
  const [steps, setSteps] = useState([]);
  const [chickTip, setChickTip] = useState(null);

  const headingIdx = ((Math.round(turnDeg / 90) % 4) + 4) % 4;
  const frontDir = HEADINGS[headingIdx];
  const rightDir = HEADINGS[(headingIdx + 1) % 4];
  const behindDir = HEADINGS[(headingIdx + 2) % 4];
  const leftDir = HEADINGS[(headingIdx + 3) % 4];

  const roleEntries = [
    { role: 'Front', dir: frontDir },
    { role: 'Left', dir: leftDir },
    { role: 'Right', dir: rightDir },
    { role: 'Behind', dir: behindDir },
  ];

  // Derived chick state
  const trail = steps.reduce(
    (acc, step) => {
      const prev = acc[acc.length - 1];
      acc.push({ x: prev.x + step.dx, y: prev.y + step.dy });
      return acc;
    },
    [{ x: 0, y: 0 }]
  );
  const chickPos = trail[trail.length - 1];
  const lastDir = steps.length > 0 ? steps[steps.length - 1].dir : 'E';
  const chickSvg = gridToSvg(chickPos.x, chickPos.y);
  const activeTip = mode === 'compass' ? compassTip : chickTip;

  function handleTurn(deltaDeg) {
    const nextDeg = turnDeg + deltaDeg;
    const nextIdx = ((Math.round(nextDeg / 90) % 4) + 4) % 4;
    const nextF = HEADINGS[nextIdx];
    const nextR = HEADINGS[(nextIdx + 1) % 4];
    const nextL = HEADINGS[(nextIdx + 3) % 4];
    setTurnDeg(nextDeg);
    if (nextF === 'E') {
      setCompassTip({
        tone: 'aha',
        title: 'Sunrise',
        text: 'Facing East: Left = North, Right = South — compass stayed fixed.',
      });
    } else {
      setCompassTip({
        tone: 'info',
        title: `Facing ${HEADING_NAMES[nextF]}`,
        text: `Left is ${HEADING_NAMES[nextL]} and Right is ${HEADING_NAMES[nextR]}.`,
      });
    }
  }

  function handleStep(dir) {
    const { dx, dy } = DIR_DELTAS[dir];
    const nx = chickPos.x + dx;
    const ny = chickPos.y + dy;
    if (nx < GRID_MIN || nx > GRID_MAX || ny < GRID_MIN || ny > GRID_MAX) {
      return;
    }
    const nextSteps = [...steps, { dx, dy, dir }];
    setSteps(nextSteps);
    if (nx === 0 && ny === 0) {
      setChickTip({
        tone: 'aha',
        title: 'Back at nest',
        text: `Equal opposite moves returned to (0, 0) in ${nextSteps.length} steps!`,
      });
    } else {
      setChickTip({
        tone: 'info',
        title: `(${nx}, ${ny})`,
        text: `Net offset from nest: ${formatOffset(nx, ny)}.`,
      });
    }
  }

  function handleClearTrail() {
    setSteps([]);
    setChickTip(null);
  }

  return (
    <LabShell>
      {/* Mode pill bar */}
      <div className="flex flex-wrap items-center justify-center gap-2">
        <Pill active={mode === 'compass'} onClick={() => setMode('compass')}>
          Compass &amp; Turns
        </Pill>
        <Pill active={mode === 'chick'} onClick={() => setMode('chick')}>
          Chick Grid
        </Pill>
      </div>

      {/* Fixed-viewBox SVG Scene */}
      <Scene>
        <svg
          viewBox="0 0 560 320"
          className="block h-auto w-full select-none"
          role="img"
          aria-label={mode === 'compass' ? 'Compass directions and character turns' : '7 by 7 chick movement grid'}
        >
          {mode === 'compass' ? (
            <g>
              {/* Subtle outdoor meadow & eastern glow */}
              <defs>
                <radialGradient id="ch14SunriseGlow" cx="92%" cy="50%" r="48%">
                  <stop offset="0%" stopColor="#fde68a" stopOpacity="0.65" />
                  <stop offset="55%" stopColor="#fef3c7" stopOpacity="0.22" />
                  <stop offset="100%" stopColor="#f8fafc" stopOpacity="0" />
                </radialGradient>
              </defs>
              <rect x="0" y="0" width="560" height="320" fill="#f8fafc" />
              <rect x="0" y="0" width="560" height="320" fill="url(#ch14SunriseGlow)" />

              {/* Fixed CompassRose */}
              <CompassRose cx={56} cy={56} r={24} />

              {/* Cardinal dashed guide axes & outer ring */}
              <circle
                cx="280"
                cy="160"
                r="98"
                fill="#ffffff"
                fillOpacity="0.82"
                stroke="#cbd5e1"
                strokeWidth="1.5"
                strokeDasharray="5 5"
              />
              <line x1="158" y1="160" x2="402" y2="160" stroke="#e2e8f0" strokeWidth="1.5" />
              <line x1="280" y1="38" x2="280" y2="282" stroke="#e2e8f0" strokeWidth="1.5" />

              {/* Fixed cardinal anchors */}
              <text x="280" y="28" textAnchor="middle" fontSize="13" fontWeight="800" fill="#b91c1c">N</text>
              <text x="280" y="302" textAnchor="middle" fontSize="13" fontWeight="800" fill="#334155">S</text>
              <text x="418" y="165" textAnchor="middle" fontSize="13" fontWeight="800" fill="#334155">E</text>
              <text x="142" y="165" textAnchor="middle" fontSize="13" fontWeight="800" fill="#334155">W</text>

              {/* Idealised sunrise on East side */}
              <g transform="translate(494, 154)" aria-label="Idealised sunrise in the East">
                {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => (
                  <line
                    key={a}
                    x1="0"
                    y1="-25"
                    x2="0"
                    y2="-33"
                    stroke="#f59e0b"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    transform={`rotate(${a})`}
                  />
                ))}
                <circle cx="0" cy="0" r="19" fill="#fbbf24" stroke="#d97706" strokeWidth="2" />
                <path d="M -32 14 Q 0 4 32 14 L 32 24 L -32 24 Z" fill="#86efac" stroke="#16a34a" strokeWidth="1.2" />
                <rect x="-42" y="28" width="84" height="20" rx="10" fill="#fef3c7" stroke="#f59e0b" strokeWidth="1" />
                <text x="0" y="41.5" textAnchor="middle" fontSize="10" fontWeight="800" fill="#92400e">
                  Sunrise = E
                </text>
              </g>

              {/* Dynamic relative-direction badges on the fixed ring */}
              {roleEntries.map(({ role, dir }) => {
                const pos = CARDINAL_BADGE_POS[dir];
                const st = ROLE_STYLES[role];
                return (
                  <g key={role} transform={`translate(${pos.x}, ${pos.y})`}>
                    <rect
                      x="-31"
                      y="-13"
                      width="62"
                      height="26"
                      rx="13"
                      fill={st.fill}
                      stroke="#ffffff"
                      strokeWidth="2"
                    />
                    <text
                      x="0"
                      y="3.8"
                      textAnchor="middle"
                      fontSize="10.5"
                      fontWeight="700"
                      fill={st.text}
                    >
                      {role}
                    </text>
                  </g>
                );
              })}

              {/* Rotatable character at centre (compass stays fixed!) */}
              <g transform="translate(280, 160)">
                <g
                  style={{
                    transform: `rotate(${turnDeg}deg)`,
                    transformOrigin: '0px 0px',
                    transition: 'transform 260ms ease',
                  }}
                >
                  {/* Forward sight wedge */}
                  <polygon points="0,-58 -15,-22 15,-22" fill="#0f766e" fillOpacity="0.18" />
                  <line x1="0" y1="-26" x2="0" y2="-52" stroke="#0f766e" strokeWidth="3" strokeLinecap="round" />
                  <polygon points="0,-60 -6.5,-47 6.5,-47" fill="#0f766e" />

                  {/* Left / Right hands */}
                  <circle cx="-24" cy="-2" r="8" fill="#0369a1" stroke="#ffffff" strokeWidth="1.5" />
                  <text x="-24" y="1.5" textAnchor="middle" fontSize="8.5" fontWeight="800" fill="#ffffff">L</text>
                  <circle cx="24" cy="-2" r="8" fill="#7c3aed" stroke="#ffffff" strokeWidth="1.5" />
                  <text x="24" y="1.5" textAnchor="middle" fontSize="8.5" fontWeight="800" fill="#ffffff">R</text>

                  {/* Shoulders & body */}
                  <ellipse cx="0" cy="2" rx="20" ry="13" fill="#0d9488" stroke="#115e59" strokeWidth="1.8" />

                  {/* Head & forward cap visor */}
                  <circle cx="0" cy="-2" r="12.5" fill="#fed7aa" stroke="#9a3412" strokeWidth="1.4" />
                  <path d="M -11 -4 A 11 11 0 0 1 11 -4 Z" fill="#1e293b" />
                  <ellipse cx="0" cy="-12" rx="8.5" ry="4" fill="#0f766e" />
                </g>
              </g>
            </g>
          ) : (
            <g>
              <rect x="0" y="0" width="560" height="320" fill="#f8fafc" />
              <CompassRose cx={56} cy={56} r={24} />

              {/* 7x7 square grid */}
              <rect
                x={GRID_LEFT}
                y={GRID_TOP}
                width={GRID_SIZE * CELL}
                height={GRID_SIZE * CELL}
                rx="8"
                fill="#ffffff"
                stroke="#94a3b8"
                strokeWidth="1.6"
              />
              {Array.from({ length: GRID_SIZE - 1 }, (_, i) => {
                const pos = (i + 1) * CELL;
                return (
                  <g key={i}>
                    <line
                      x1={GRID_LEFT + pos}
                      y1={GRID_TOP}
                      x2={GRID_LEFT + pos}
                      y2={GRID_TOP + GRID_SIZE * CELL}
                      stroke="#e2e8f0"
                      strokeWidth="1"
                    />
                    <line
                      x1={GRID_LEFT}
                      y1={GRID_TOP + pos}
                      x2={GRID_LEFT + GRID_SIZE * CELL}
                      y2={GRID_TOP + pos}
                      stroke="#e2e8f0"
                      strokeWidth="1"
                    />
                  </g>
                );
              })}

              {/* Highlight centre axes subtly */}
              <line
                x1={GRID_LEFT}
                y1={GRID_CY}
                x2={GRID_LEFT + GRID_SIZE * CELL}
                y2={GRID_CY}
                stroke="#cbd5e1"
                strokeWidth="1.4"
                strokeDasharray="4 4"
              />
              <line
                x1={GRID_CX}
                y1={GRID_TOP}
                x2={GRID_CX}
                y2={GRID_TOP + GRID_SIZE * CELL}
                stroke="#cbd5e1"
                strokeWidth="1.4"
                strokeDasharray="4 4"
              />

              {/* Axis numeric labels */}
              {[-3, -2, -1, 0, 1, 2, 3].map((v) => (
                <g key={v}>
                  <text
                    x={GRID_CX + v * CELL}
                    y={GRID_TOP + GRID_SIZE * CELL + 16}
                    textAnchor="middle"
                    fontSize="10"
                    fontWeight="700"
                    fill="#64748b"
                  >
                    {v}
                  </text>
                  <text
                    x={GRID_LEFT - 12}
                    y={GRID_CY - v * CELL + 3.5}
                    textAnchor="middle"
                    fontSize="10"
                    fontWeight="700"
                    fill="#64748b"
                  >
                    {v}
                  </text>
                </g>
              ))}

              {/* Grid cardinal indicators */}
              <text x={GRID_CX} y={GRID_TOP - 11} textAnchor="middle" fontSize="11" fontWeight="800" fill="#b91c1c">N (+y)</text>
              <text x={GRID_LEFT + GRID_SIZE * CELL + 24} y={GRID_CY + 4} textAnchor="middle" fontSize="11" fontWeight="800" fill="#334155">E (+x)</text>

              {/* Nest at centre (0, 0) */}
              <g transform={`translate(${GRID_CX}, ${GRID_CY})`}>
                <ellipse cx="0" cy="3" rx="14" ry="10" fill="#fef3c7" stroke="#b45309" strokeWidth="2.2" />
                <ellipse cx="0" cy="3" rx="9" ry="5.5" fill="#fde68a" stroke="#92400e" strokeWidth="1" />
                <text x="0" y="16" textAnchor="middle" fontSize="8" fontWeight="800" fill="#92400e">
                  Nest
                </text>
              </g>

              {/* Trail polyline */}
              {trail.length > 1 && (
                <polyline
                  fill="none"
                  stroke="#0f766e"
                  strokeWidth="3.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeDasharray="6 4"
                  opacity="0.78"
                  points={trail.map((p) => {
                    const s = gridToSvg(p.x, p.y);
                    return `${s.x},${s.y}`;
                  }).join(' ')}
                />
              )}

              {/* Trail breadcrumb dots */}
              {trail.slice(0, -1).map((p, idx) => {
                const s = gridToSvg(p.x, p.y);
                return (
                  <circle
                    key={`${idx}-${p.x}-${p.y}`}
                    cx={s.x}
                    cy={s.y}
                    r="3.2"
                    fill="#0f766e"
                    opacity="0.55"
                  />
                );
              })}

              {/* Chick marker */}
              <g
                style={{
                  transform: `translate(${chickSvg.x}px, ${chickSvg.y}px)`,
                  transition: 'transform 180ms ease',
                }}
              >
                <ellipse cx="0" cy="9" rx="10" ry="3.5" fill="#0f172a" fillOpacity="0.12" />
                <circle cx="0" cy="0" r="11" fill="#facc15" stroke="#a16207" strokeWidth="1.6" />
                <ellipse
                  cx={lastDir === 'W' ? 4 : -4}
                  cy="2"
                  rx="4.5"
                  ry="3"
                  fill="#eab308"
                />
                {/* Beak pointing in step direction */}
                <g transform={`rotate(${DIR_DELTAS[lastDir].rot})`}>
                  <polygon points="10,-3 16,0 10,3" fill="#ea580c" stroke="#9a3412" strokeWidth="0.6" />
                </g>
                <circle cx={lastDir === 'W' ? -4 : 4} cy="-3" r="1.8" fill="#0f172a" />
              </g>

              {/* Compact net-offset readout card */}
              <g transform="translate(494, 58)">
                <rect x="-48" y="-26" width="96" height="58" rx="12" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.2" />
                <text x="0" y="-9" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#64748b">
                  NET OFFSET
                </text>
                <text
                  x="0"
                  y="11"
                  textAnchor="middle"
                  fontSize="16"
                  fontWeight="800"
                  fontFamily="ui-monospace, SFMono-Regular, monospace"
                  fill={chickPos.x === 0 && chickPos.y === 0 && steps.length > 0 ? '#047857' : '#0f766e'}
                >
                  ({chickPos.x}, {chickPos.y})
                </text>
                <text x="0" y="25" textAnchor="middle" fontSize="9.5" fontWeight="600" fill="#64748b">
                  {steps.length} {steps.length === 1 ? 'step' : 'steps'}
                </text>
              </g>
            </g>
          )}
        </svg>
      </Scene>

      {/* Compact control row */}
      <div className="flex min-h-[2.5rem] flex-wrap items-center justify-center gap-2">
        {mode === 'compass' ? (
          <>
            <button
              type="button"
              onClick={() => handleTurn(-90)}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:border-teal-300 hover:bg-teal-50 hover:text-teal-900"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              Left 90°
            </button>
            <button
              type="button"
              onClick={() => handleTurn(90)}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:border-teal-300 hover:bg-teal-50 hover:text-teal-900"
            >
              Right 90°
              <RotateCw className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
            <div className="flex flex-wrap items-center justify-center gap-1.5">
              {roleEntries.map(({ role, dir }) => (
                <span
                  key={role}
                  className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-xs font-bold tabular-nums ${ROLE_STYLES[role].chip}`}
                >
                  <span className="font-semibold opacity-75">{role}</span>
                  <span>{dir}</span>
                </span>
              ))}
            </div>
          </>
        ) : (
          <>
            {[
              { dir: 'N', Icon: ArrowUp, disabled: chickPos.y >= GRID_MAX },
              { dir: 'E', Icon: ArrowRight, disabled: chickPos.x >= GRID_MAX },
              { dir: 'S', Icon: ArrowDown, disabled: chickPos.y <= GRID_MIN },
              { dir: 'W', Icon: ArrowLeft, disabled: chickPos.x <= GRID_MIN },
            ].map(({ dir, Icon, disabled }) => (
              <button
                key={dir}
                type="button"
                disabled={disabled}
                onClick={() => handleStep(dir)}
                className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-bold text-slate-700 transition-colors hover:border-teal-400 hover:bg-teal-50 hover:text-teal-900 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                {dir}
              </button>
            ))}
            <button
              type="button"
              disabled={steps.length === 0}
              onClick={handleClearTrail}
              className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-slate-600 transition-colors hover:border-rose-300 hover:bg-rose-50 hover:text-rose-800 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
              Clear Trail
            </button>
          </>
        )}
      </div>

      {/* Reserved slot for triggered 1-line CoachTip (zero layout shift) */}
      <div className="flex min-h-[2.25rem] items-center justify-center">
        {activeTip ? (
          <CoachTip tone={activeTip.tone} title={activeTip.title}>
            {activeTip.text}
          </CoachTip>
        ) : null}
      </div>
    </LabShell>
  );
}
