import { useState } from 'react';
import { Minus, Plus } from 'lucide-react';
import { LabShell, Pill, Scene, SliderControl } from '../../Class6Maths/Chapter01/sims/MathUI';
import { fmtIndian } from './ch01Configs';

const PRESETS = [
  { label: '2,346', value: 2346, scale: 10 },
  { label: '2,345 Tie', value: 2345, scale: 10 },
  { label: '5,789', value: 5789, scale: 100 },
  { label: '3,176', value: 3176, scale: 1000 },
  { label: '6,999', value: 6999, scale: 100 },
  { label: '7,030', value: 7030, scale: 100 },
  { label: '99,950', value: 99950, scale: 100 },
];

const TRACK_LEFT = 92;
const TRACK_RIGHT = 548;
const TRACK_SPAN = TRACK_RIGHT - TRACK_LEFT;
const TRACK_Y = 198;

function CarrotPost({ x, value, isWinner, hopped, isLakh }) {
  return (
    <g transform={`translate(${x}, 116)`}>
      {/* Happy green winner glow ring */}
      {isWinner && (
        <>
          <circle
            cx="0"
            cy="24"
            r={hopped ? 33 : 27}
            fill="#86efac"
            opacity={hopped ? 0.55 : 0.25}
          />
          {hopped && (
            <circle
              cx="0"
              cy="24"
              r="38"
              fill="none"
              stroke="#10b981"
              strokeWidth="2.5"
              strokeDasharray="6 4"
            />
          )}
        </>
      )}

      {/* Wooden stake planted in soil */}
      <rect x="-3.5" y="34" width="7" height="50" rx="2" fill="#78350f" />
      <ellipse cx="0" cy="83" rx="14" ry="4.5" fill="#15803d" opacity="0.28" />

      {/* Leafy carrot top */}
      <path d="M -2 6 Q -14 -14 -6 -16 Q -1 -6 0 6" fill="#16a34a" />
      <path d="M 0 6 Q -2 -18 4 -19 Q 6 -7 1 6" fill="#22c55e" />
      <path d="M 2 6 Q 13 -12 10 -15 Q 5 -5 1 6" fill="#15803d" />

      {/* Plump orange carrot */}
      <path
        d="M -11 10 C -11 3 11 3 11 10 L 3 43 C 1.5 47 -1.5 47 -3 43 Z"
        fill={isWinner && hopped ? '#ea580c' : '#fb923c'}
        stroke="#9a3412"
        strokeWidth="1.8"
      />
      <line x1="-6" x2="2" y1="18" y2="18" stroke="#fed7aa" strokeWidth="1.8" strokeLinecap="round" />
      <line x1="-3" x2="5" y1="27" y2="27" stroke="#fed7aa" strokeWidth="1.8" strokeLinecap="round" />
      <line x1="-2" x2="2" y1="35" y2="35" stroke="#fed7aa" strokeWidth="1.5" strokeLinecap="round" />

      {/* Tiny Lakh ribbon when rounded signpost is 1,00,000 */}
      {isLakh && (
        <g transform="translate(0, -28)">
          <rect x="-24" y="-8" width="48" height="16" rx="8" fill="#fef08a" stroke="#ca8a04" strokeWidth="1.5" />
          <text x="0" y="3.5" textAnchor="middle" fontSize="9" fontWeight="900" fill="#854d0e">
            1 Lakh!
          </text>
        </g>
      )}

      {/* Wooden number signboard */}
      <rect
        x="-48"
        y="92"
        width="96"
        height="30"
        rx="10"
        fill={isWinner ? '#0f766e' : '#ffffff'}
        stroke={isWinner ? '#115e59' : '#94a3b8'}
        strokeWidth="2.2"
      />
      <text
        x="0"
        y="112"
        textAnchor="middle"
        fontSize="13"
        fontFamily="monospace"
        fontWeight="900"
        fill={isWinner ? '#ffffff' : '#0f172a'}
      >
        {fmtIndian(value)}
      </text>
    </g>
  );
}

function CuteRabbit({ x, y, facingRight, happy }) {
  const dir = facingRight ? 1 : -1;
  return (
    <g transform={`translate(${x}, ${y})`}>
      {/* Soft ground shadow */}
      <ellipse cx="0" cy="24" rx="16" ry="4.5" fill="#78350f" opacity="0.2" />

      {/* Flip body smoothly toward target carrot */}
      <g transform={`scale(${dir}, 1) translate(0, ${happy ? -4 : 0})`}>
        {/* Ears */}
        <ellipse cx="-6" cy="-31" rx="4.5" ry="13.5" transform="rotate(-10 -6 -31)" fill="#ffffff" stroke="#64748b" strokeWidth="1.6" />
        <ellipse cx="5" cy="-32" rx="4.5" ry="13.5" transform="rotate(8 5 -32)" fill="#ffffff" stroke="#64748b" strokeWidth="1.6" />
        <ellipse cx="-6" cy="-31" rx="2" ry="7.5" transform="rotate(-10 -6 -31)" fill="#fda4af" />
        <ellipse cx="5" cy="-32" rx="2" ry="7.5" transform="rotate(8 5 -32)" fill="#fda4af" />

        {/* Fluffy tail */}
        <circle cx="-15" cy="12" r="6" fill="#ffffff" stroke="#94a3b8" strokeWidth="1.3" />

        {/* Body & paws */}
        <ellipse cx="-2" cy="10" rx="14" ry="12" fill="#ffffff" stroke="#64748b" strokeWidth="1.8" />
        <ellipse cx="9" cy="20" rx="6" ry="3.2" fill="#ffffff" stroke="#64748b" strokeWidth="1.4" />
        <ellipse cx="-7" cy="20" rx="5.5" ry="3.2" fill="#ffffff" stroke="#64748b" strokeWidth="1.4" />

        {/* Head */}
        <circle cx="3" cy="-10" r="12.5" fill="#ffffff" stroke="#64748b" strokeWidth="1.8" />

        {/* Cheeks */}
        <circle cx="-2" cy="-6" r="2.8" fill="#fecdd3" opacity="0.7" />
        <circle cx="9.5" cy="-6" r="2.4" fill="#fecdd3" opacity="0.7" />

        {/* Eyes (happy curved arcs when hopped!) */}
        {happy ? (
          <>
            <path d="M -2 -12 Q 0.5 -15 3 -12" fill="none" stroke="#0f172a" strokeWidth="1.8" strokeLinecap="round" />
            <path d="M 6.5 -12 Q 8.5 -15 10.5 -12" fill="none" stroke="#0f172a" strokeWidth="1.8" strokeLinecap="round" />
          </>
        ) : (
          <>
            <circle cx="1" cy="-12" r="2.1" fill="#0f172a" />
            <circle cx="9" cy="-12" r="2.1" fill="#0f172a" />
            <circle cx="1.6" cy="-12.8" r="0.7" fill="#ffffff" />
            <circle cx="9.6" cy="-12.8" r="0.7" fill="#ffffff" />
          </>
        )}

        {/* Nose & cheerful smile */}
        <circle cx="6" cy="-7.5" r="2" fill="#fb7185" />
        <path
          d={happy ? 'M 2.5 -4 Q 6 -0.5 9.5 -4' : 'M 4 -4.5 Q 6 -3 8 -4.5'}
          fill="none"
          stroke="#475569"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
      </g>

      {/* Joyful sparkles when arrived at carrot */}
      {happy && (
        <g fill="#facc15" stroke="#ca8a04" strokeWidth="0.7">
          <path d="M -22 -24 L -20 -29 L -18 -24 L -13 -22 L -18 -20 L -20 -15 L -22 -20 L -27 -22 Z" />
          <path d="M 21 -28 L 22.5 -32 L 24 -28 L 28 -26.5 L 24 -25 L 22.5 -21 L 21 -25 L 17 -26.5 Z" />
        </g>
      )}
    </g>
  );
}

export default function S04HungryRabbitRoundSim() {
  const [num, setNum] = useState(2346);
  const [scale, setScale] = useState(10); // 10 | 100 | 1000
  const [anchorBase, setAnchorBase] = useState(2340);
  const [hopped, setHopped] = useState(false);
  const [showHome, setShowHome] = useState(false);

  const nudgeStep = scale === 10 ? 1 : scale === 100 ? 10 : 100;
  const sliderMin = Math.max(0, anchorBase - scale);
  const sliderMax = Math.min(99999, anchorBase + 2 * scale);

  const lower = Math.floor(num / scale) * scale;
  const upper = lower + scale;
  const mid = lower + scale / 2;
  const leftDist = num - lower;
  const rightDist = upper - num;
  const isExact = leftDist === 0;
  const isTie = leftDist === rightDist && !isExact;
  // Tie always hops forward to the bigger carrot (upper)
  const rounded = isExact ? num : leftDist < rightDist ? lower : upper;

  const mapX = (v) => TRACK_LEFT + ((v - lower) / scale) * TRACK_SPAN;
  const startX = mapX(num);
  const endX = mapX(rounded);
  const rabbitX = hopped ? endX : startX;
  const midX = mapX(mid);

  const r10 = Math.round(num / 10) * 10;
  const r100 = Math.round(num / 100) * 100;
  const r1000 = Math.round(num / 1000) * 1000;

  // Rounding Home bounds (clipped strictly to 5-digit numbers 0..99,999)
  const rawHoodLow = rounded - scale / 2;
  const rawHoodHigh = rounded + scale / 2 - 1;
  const hoodLow = Math.max(0, rawHoodLow);
  const hoodHigh = Math.min(99999, rawHoodHigh);
  const hitsLakhCap = rawHoodHigh > 99999;

  // Coloured grass band spanning the active winning half inside [lower, upper]
  const bandStart = rounded === lower ? TRACK_LEFT : midX;
  const bandEnd = rounded === lower ? midX : TRACK_RIGHT;

  // Non-overlapping hop-arc coordinates
  const arcPeakY = Math.min(114, 148 - Math.abs(endX - startX) * 0.14);

  function changeScale(nextScale) {
    setScale(nextScale);
    setAnchorBase(Math.floor(num / nextScale) * nextScale);
    setHopped(false);
  }

  function loadPreset(p) {
    setNum(p.value);
    setScale(p.scale);
    setAnchorBase(Math.floor(p.value / p.scale) * p.scale);
    setHopped(false);
  }

  function nudge(dir) {
    const next = Math.max(0, Math.min(99999, num + dir * nudgeStep));
    setNum(next);
    setHopped(false);
    if (next < sliderMin || next > sliderMax) {
      setAnchorBase(Math.floor(next / scale) * scale);
    }
  }

  const note = isExact
    ? `${fmtIndian(num)} is already sitting right on the carrot! No hop needed.`
    : isTie
      ? `Exact tie! Both carrots are ${fmtIndian(leftDist)} steps away. Ties hop forward to ${fmtIndian(upper)}!`
      : `${fmtIndian(leftDist)} step${leftDist === 1 ? '' : 's'} left to ${fmtIndian(lower)} vs ${fmtIndian(rightDist)} step${rightDist === 1 ? '' : 's'} right to ${fmtIndian(upper)}. Nearest ${fmtIndian(scale)} is ${fmtIndian(rounded)}!`;

  return (
    <LabShell
      question="Which carrot is closer for the hungry rabbit to hop to — left or right?"
      note={note}
    >
      {/* Minimal Scale Pills + Rounding Home Toggle */}
      <div className="flex flex-wrap items-center justify-center gap-2">
        {[10, 100, 1000].map((s) => (
          <Pill key={s} active={scale === s} onClick={() => changeScale(s)}>
            Nearest {fmtIndian(s)}
          </Pill>
        ))}
        <Pill active={showHome} onClick={() => setShowHome((v) => !v)}>
          {showHome ? 'Hide Home' : 'Show Home'}
        </Pill>
      </div>

      {/* Charming Storybook Meadow Rounding Scene */}
      <Scene className="bg-[#f0fdf4]">
        <svg
          viewBox="0 0 640 288"
          className="h-auto w-full select-none"
          role="img"
          aria-label={`Hungry rabbit at ${fmtIndian(num)} rounding to nearest ${fmtIndian(scale)}`}
        >
          <defs>
            <linearGradient id="s04Sky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#bae6fd" />
              <stop offset="65%" stopColor="#e0f2fe" />
              <stop offset="100%" stopColor="#fef9c3" />
            </linearGradient>
          </defs>

          {/* Sky, Sun & Fluffy Clouds */}
          <rect x="0" y="0" width="640" height="165" fill="url(#s04Sky)" />
          <g transform="translate(566, 46)">
            <circle cx="0" cy="0" r="31" fill="#fde047" opacity="0.28" />
            <circle cx="0" cy="0" r="21" fill="#fde047" />
          </g>
          <g fill="#ffffff" opacity="0.82">
            <ellipse cx="104" cy="48" rx="30" ry="12" />
            <ellipse cx="126" cy="40" rx="20" ry="11" />
            <ellipse cx="388" cy="36" rx="24" ry="9" />
            <ellipse cx="406" cy="30" rx="15" ry="8" />
          </g>

          {/* Rolling Meadow Hills */}
          <path d="M 0 158 Q 160 118 340 156 T 640 146 L 640 288 L 0 288 Z" fill="#86efac" opacity="0.58" />
          <path d="M 0 178 Q 320 152 640 178 L 640 288 L 0 288 Z" fill="#bbf7d0" />

          {/* Tiny wildflowers */}
          {[
            [44, 212, '#fb7185'],
            [56, 224, '#facc15'],
            [584, 222, '#fb7185'],
            [598, 210, '#ffffff'],
            [178, 258, '#facc15'],
            [466, 260, '#ffffff'],
          ].map(([fx, fy, fc], i) => (
            <g key={i} transform={`translate(${fx}, ${fy})`}>
              <circle cx="0" cy="0" r="3.5" fill={fc} />
              <circle cx="0" cy="0" r="1.4" fill="#fef08a" />
            </g>
          ))}

          {/* Dirt Hop-Track */}
          <line
            x1={TRACK_LEFT - 10}
            x2={TRACK_RIGHT + 10}
            y1={TRACK_Y}
            y2={TRACK_Y}
            stroke="#d97706"
            strokeWidth="16"
            strokeLinecap="round"
            opacity="0.22"
          />

          {/* Shaded Rounding-Home Grass Band right along the track */}
          {showHome && (
            <g>
              <rect
                x={bandStart}
                y={TRACK_Y - 12}
                width={Math.max(4, bandEnd - bandStart)}
                height="24"
                rx="12"
                fill="#10b981"
                opacity="0.34"
                stroke="#047857"
                strokeWidth="2"
                strokeDasharray="6 3"
              />
              {/* Crisp Home Banner floating in sky */}
              <rect
                x="110"
                y="16"
                width="420"
                height={hitsLakhCap ? 56 : 44}
                rx="14"
                fill="#ffffff"
                stroke="#0f766e"
                strokeWidth="2"
                opacity="0.96"
              />
              <text x="320" y="34" textAnchor="middle" fontSize="11.5" fontWeight="900" fill="#0f766e">
                Rounding Home for {fmtIndian(rounded)} (nearest {fmtIndian(scale)}):
              </text>
              <text
                x="320"
                y="50"
                textAnchor="middle"
                fontSize="11.5"
                fontFamily="monospace"
                fontWeight="800"
                fill="#1e293b"
              >
                {hitsLakhCap
                  ? `${fmtIndian(hoodLow)}–99,999 (5-digit numbers)`
                  : `${fmtIndian(hoodLow)}–${fmtIndian(hoodHigh)} all hop to ${fmtIndian(rounded)}!`}
              </text>
              {hitsLakhCap && (
                <text x="320" y="64" textAnchor="middle" fontSize="10" fontWeight="700" fill="#047857">
                  {fmtIndian(rounded)} is the nearest-{fmtIndian(scale)} rounded carrot!
                </text>
              )}
            </g>
          )}

          {/* Main Track Line & 10 Counting Ticks */}
          <line
            x1={TRACK_LEFT}
            x2={TRACK_RIGHT}
            y1={TRACK_Y}
            y2={TRACK_Y}
            stroke="#92400e"
            strokeWidth="3"
            strokeLinecap="round"
          />
          {Array.from({ length: 11 }, (_, i) => {
            const tx = TRACK_LEFT + (i / 10) * TRACK_SPAN;
            const isHalf = i === 5;
            return (
              <line
                key={i}
                x1={tx}
                x2={tx}
                y1={isHalf ? TRACK_Y - 7 : TRACK_Y - 4}
                y2={isHalf ? TRACK_Y + 7 : TRACK_Y + 4}
                stroke={isHalf ? '#b45309' : '#78350f'}
                strokeWidth={isHalf ? 2.5 : 1.5}
              />
            );
          })}

          {/* Halfway Tie Flag */}
          <g transform={`translate(${midX}, 128)`}>
            {isTie && <circle cx="0" cy="70" r="14" fill="#fde047" opacity="0.55" />}
            <line x1="0" y1="2" x2="0" y2="70" stroke="#b45309" strokeWidth="2.5" strokeDasharray="4 3" />
            <polygon points="0,2 26,11 0,20" fill="#f59e0b" stroke="#b45309" strokeWidth="1" />
            <rect
              x="-44"
              y="76"
              width="88"
              height="20"
              rx="10"
              fill={isTie ? '#fef08a' : '#fffbeb'}
              stroke="#d97706"
              strokeWidth="1.5"
            />
            <text
              x="0"
              y="89.5"
              textAnchor="middle"
              fontSize="10"
              fontFamily="monospace"
              fontWeight="800"
              fill="#92400e"
            >
              Tie {fmtIndian(mid)}
            </text>
          </g>

          {/* Left & Right Carrot Signposts */}
          <CarrotPost
            x={TRACK_LEFT}
            value={lower}
            isWinner={rounded === lower}
            hopped={hopped}
            isLakh={lower === 100000}
          />
          <CarrotPost
            x={TRACK_RIGHT}
            value={upper}
            isWinner={rounded === upper}
            hopped={hopped}
            isLakh={upper === 100000}
          />

          {/* Distance Ribbons */}
          {!isExact && (
            <g>
              <line
                x1={TRACK_LEFT}
                x2={startX}
                y1={TRACK_Y - 17}
                y2={TRACK_Y - 17}
                stroke={rounded === lower ? '#059669' : '#94a3b8'}
                strokeWidth={rounded === lower ? 4.5 : 2.5}
                strokeLinecap="round"
              />
              <line
                x1={startX}
                x2={TRACK_RIGHT}
                y1={TRACK_Y - 17}
                y2={TRACK_Y - 17}
                stroke={rounded === upper ? '#059669' : '#94a3b8'}
                strokeWidth={rounded === upper ? 4.5 : 2.5}
                strokeLinecap="round"
              />

              {/* Left distance pill (zero-overlap sky lane) */}
              <g transform="translate(248, 94)">
                <rect
                  x="-62"
                  y="-11"
                  width="124"
                  height="22"
                  rx="11"
                  fill={rounded === lower ? '#ecfdf5' : '#ffffff'}
                  stroke={rounded === lower ? '#059669' : '#cbd5e1'}
                  strokeWidth="1.8"
                />
                <text
                  x="0"
                  y="3.5"
                  textAnchor="middle"
                  fontSize="10.5"
                  fontWeight="800"
                  fill={rounded === lower ? '#065f46' : '#64748b'}
                >
                  {fmtIndian(leftDist)} step{leftDist === 1 ? '' : 's'} ←
                </text>
              </g>

              {/* Right distance pill (zero-overlap sky lane) */}
              <g transform="translate(392, 94)">
                <rect
                  x="-62"
                  y="-11"
                  width="124"
                  height="22"
                  rx="11"
                  fill={rounded === upper ? '#ecfdf5' : '#ffffff'}
                  stroke={rounded === upper ? '#059669' : '#cbd5e1'}
                  strokeWidth="1.8"
                />
                <text
                  x="0"
                  y="3.5"
                  textAnchor="middle"
                  fontSize="10.5"
                  fontWeight="800"
                  fill={rounded === upper ? '#065f46' : '#64748b'}
                >
                  → {fmtIndian(rightDist)} step{rightDist === 1 ? '' : 's'}
                </text>
              </g>
            </g>
          )}

          {/* Bouncy Dashed Hop-Arc when hopped */}
          {hopped && !isExact && (
            <g>
              <path
                d={`M ${startX} 166 Q ${(startX + endX) / 2} ${arcPeakY} ${endX} 160`}
                fill="none"
                stroke="#059669"
                strokeWidth="3.5"
                strokeDasharray="7 5"
                strokeLinecap="round"
              />
              <circle cx={startX} cy="166" r="4.5" fill="#0284c7" stroke="#ffffff" strokeWidth="1.5" />
            </g>
          )}

          {/* Start Pin Marker */}
          <g transform={`translate(${startX}, 256)`}>
            <line x1="0" y1="-56" x2="0" y2="-10" stroke="#0284c7" strokeWidth="2" strokeDasharray="3 2" />
            <rect x="-36" y="-8" width="72" height="22" rx="11" fill="#0284c7" />
            <text
              x="0"
              y="7"
              textAnchor="middle"
              fontSize="11"
              fontFamily="monospace"
              fontWeight="900"
              fill="#ffffff"
            >
              {fmtIndian(num)}
            </text>
          </g>

          {/* Charming Rabbit Character */}
          <CuteRabbit
            x={rabbitX}
            y={173}
            facingRight={rounded >= num}
            happy={hopped || isExact}
          />
        </svg>
      </Scene>

      {/* Big Hop Button + Live Mini Rounding Badge */}
      <div className="flex flex-wrap items-center justify-center gap-2.5">
        <button
          type="button"
          onClick={() => setHopped((v) => !v)}
          className="cursor-pointer rounded-full bg-teal-700 px-6 py-2.5 text-xs font-extrabold text-white shadow-xs transition hover:bg-teal-800"
        >
          {hopped ? 'Back to Start' : 'Hop to Carrot!'}
        </button>

        <span className="rounded-full border border-slate-200 bg-white px-3.5 py-1.5 font-mono text-[11px] font-bold text-slate-600">
          10s: {fmtIndian(r10)} · 100s: {fmtIndian(r100)} · 1,000s: {fmtIndian(r1000)}
        </span>
      </div>

      {/* Smooth Slider with Step Nudge Buttons (−1/+1, −10/+10, −100/+100) */}
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
        <button
          type="button"
          disabled={num <= 0}
          onClick={() => nudge(-1)}
          className="inline-flex shrink-0 cursor-pointer items-center justify-center gap-1 rounded-xl border border-slate-200 bg-white px-3 py-2 font-mono text-xs font-extrabold text-slate-700 transition hover:bg-teal-50 disabled:cursor-not-allowed disabled:opacity-40"
        >
          <Minus className="h-3.5 w-3.5" />
          {nudgeStep}
        </button>

        <div className="flex-1">
          <SliderControl
            label="Move Rabbit"
            value={Math.min(sliderMax, Math.max(sliderMin, num))}
            min={sliderMin}
            max={sliderMax}
            step={1}
            onChange={(v) => { setNum(v); setHopped(false); }}
            displayValue={fmtIndian(num)}
          />
        </div>

        <button
          type="button"
          disabled={num >= 99999}
          onClick={() => nudge(1)}
          className="inline-flex shrink-0 cursor-pointer items-center justify-center gap-1 rounded-xl border border-slate-200 bg-white px-3 py-2 font-mono text-xs font-extrabold text-slate-700 transition hover:bg-teal-50 disabled:cursor-not-allowed disabled:opacity-40"
        >
          <Plus className="h-3.5 w-3.5" />
          {nudgeStep}
        </button>
      </div>

      {/* Compact Preset Chips */}
      <div className="flex flex-wrap items-center justify-center gap-1.5">
        {PRESETS.map((p) => (
          <button
            key={p.label}
            type="button"
            onClick={() => loadPreset(p)}
            className={`cursor-pointer rounded-full border px-3 py-1 font-mono text-[11px] font-bold transition ${
              num === p.value && scale === p.scale
                ? 'border-teal-700 bg-teal-700 text-white'
                : 'border-slate-200 bg-white text-slate-700 hover:bg-teal-50'
            }`}
          >
            {p.label}
          </button>
        ))}
      </div>
    </LabShell>
  );
}
