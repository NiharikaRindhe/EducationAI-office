import { lerp, span } from '../leMath';
import { Caption, Chip, Stage } from './leKit';

const WHEEL_ANGLES = [0, 45, 90, 135, 180, 225, 270, 315];

function formatHalf(x) {
  return Number.isInteger(x / 2) ? String(x / 2) : (x / 2).toFixed(1);
}

function piecewiseTime(progress, tPast, tFuture) {
  if (progress <= 15) return tPast;
  if (progress <= 45) return lerp(tPast, 0, span(progress, 15, 45));
  if (progress <= 60) return 0;
  if (progress <= 90) return lerp(0, tFuture, span(progress, 60, 90));
  return tFuture;
}

function FerrisWheel({ cx, cy, angleDeg, activeCount, totalSlots = 8 }) {
  const rOuter = 74;
  const rInner = 56;
  return (
    <g>
      {/* Ground and A-frame supports */}
      <line x1={cx - 88} y1={cy + 104} x2={cx + 88} y2={cy + 104} stroke="#cbd5e1" strokeWidth="2.5" strokeLinecap="round" />
      <line x1={cx} y1={cy} x2={cx - 46} y2={cy + 104} stroke="#475569" strokeWidth="5.5" strokeLinecap="round" />
      <line x1={cx} y1={cy} x2={cx + 46} y2={cy + 104} stroke="#475569" strokeWidth="5.5" strokeLinecap="round" />
      <line x1={cx - 26} y1={cy + 60} x2={cx + 26} y2={cy + 60} stroke="#64748b" strokeWidth="3.5" strokeLinecap="round" />
      <rect x={cx - 56} y={cy + 98} width="112" height="8" rx="4" fill="#334155" />

      {/* Outer and inner rims */}
      <circle cx={cx} cy={cy} r={rOuter} fill="none" stroke="#0f766e" strokeWidth="4.5" />
      <circle cx={cx} cy={cy} r={rInner} fill="none" stroke="#99f6e4" strokeWidth="2.5" />

      {/* Spokes & hanging gondolas */}
      {WHEEL_ANGLES.map((baseDeg, index) => {
        const rad = ((baseDeg + angleDeg) * Math.PI) / 180;
        const gx = cx + Math.cos(rad) * rOuter;
        const gy = cy + Math.sin(rad) * rOuter;
        const lit = index < Math.min(activeCount, totalSlots);
        return (
          <g key={baseDeg}>
            <line x1={cx} y1={cy} x2={gx} y2={gy} stroke="#64748b" strokeWidth="2" />
            <circle cx={gx} cy={gy} r="3" fill="#0f172a" />
            <g transform={`translate(${gx}, ${gy})`}>
              <line x1="0" y1="0" x2="0" y2="8" stroke="#334155" strokeWidth="1.5" />
              <rect
                x="-9"
                y="8"
                width="18"
                height="12"
                rx="3.5"
                fill={lit ? '#0f766e' : '#f8fafc'}
                stroke={lit ? '#115e59' : '#475569'}
                strokeWidth="1.6"
              />
              <line x1="-6" y1="12" x2="6" y2="12" stroke={lit ? '#99f6e4' : '#cbd5e1'} strokeWidth="1.5" />
            </g>
          </g>
        );
      })}

      {/* Center hub */}
      <circle cx={cx} cy={cy} r="10" fill="#f59e0b" stroke="#0f172a" strokeWidth="2.2" />
      <circle cx={cx} cy={cy} r="3.5" fill="#0f172a" />
    </g>
  );
}

function HooplaStall({ x, y, rings, expectedRings }) {
  const pegs = [
    [x + 36, y + 72],
    [x + 76, y + 72],
    [x + 116, y + 72],
    [x + 156, y + 72],
    [x + 36, y + 122],
    [x + 76, y + 122],
    [x + 116, y + 122],
    [x + 156, y + 122],
  ];
  const ringColors = ['#0f766e', '#0284c7', '#d97706', '#e11d48', '#7c3aed', '#0d9488', '#ea580c', '#be123c'];

  return (
    <g>
      {/* Stall backboard and counter */}
      <rect x={x + 8} y={y + 20} width="176" height="148" rx="6" fill="#fffbeb" stroke="#d97706" strokeWidth="1.8" />
      <rect x={x + 4} y={y + 162} width="184" height="32" rx="5" fill="#fef3c7" stroke="#b45309" strokeWidth="1.8" />

      {/* Carnival striped canopy */}
      <path d={`M ${x} ${y + 22} L ${x + 12} ${y} L ${x + 180} ${y} L ${x + 192} ${y + 22} Z`} fill="#f59e0b" stroke="#b45309" strokeWidth="1.6" />
      {[0, 1, 2, 3, 4].map((stripe) => (
        <rect
          key={stripe}
          x={x + 16 + stripe * 34}
          y={y + 2}
          width="17"
          height="18"
          rx="2"
          fill="#fef3c7"
          opacity="0.85"
        />
      ))}

      {/* Pegs and landed Hoopla rings */}
      {pegs.map(([px, py], idx) => {
        const hasRing = idx < rings;
        const isExcess = hasRing && idx >= expectedRings;
        const ringStroke = isExcess ? '#e11d48' : ringColors[idx % ringColors.length];
        return (
          <g key={`${px}-${py}`}>
            <ellipse cx={px} cy={py + 12} rx="12" ry="4.5" fill="#fde68a" stroke="#b45309" strokeWidth="1.2" />
            <rect x={px - 2.5} y={py - 10} width="5" height="22" rx="2.5" fill="#92400e" />
            {hasRing && (
              <g>
                <ellipse
                  cx={px}
                  cy={py + 6}
                  rx="15"
                  ry="6"
                  fill="none"
                  stroke={ringStroke}
                  strokeWidth="4"
                />
                <ellipse
                  cx={px}
                  cy={py + 5}
                  rx="15"
                  ry="6"
                  fill="none"
                  stroke="#ffffff"
                  strokeWidth="1"
                  opacity="0.45"
                />
              </g>
            )}
          </g>
        );
      })}

      {/* Counter label */}
      <text x={x + 96} y={y + 182} textAnchor="middle" className="fill-amber-900 text-[11px] font-bold">
        Hoopla Booth · ₹4 / game
      </text>
    </g>
  );
}

export function Sim01Fairground({ preset = 'akhila20', values = {} }) {
  const isExplore = preset === 'explore';
  const progress = values.progress ?? 0;

  const targetMap = {
    akhila20: { x: 4, y: 2, budget: 20 },
    budget30: { x: 6, y: 3, budget: 30 },
    try24: { x: 2, y: 4, budget: 20 },
  };
  const cfg = targetMap[preset] || targetMap.akhila20;

  const animX = Math.round(lerp(0, cfg.x, span(progress, 4, 72)));
  const animY = Math.round(lerp(0, cfg.y, span(progress, 12, 80)));

  const x = isExplore ? (values.x ?? 4) : animX;
  const y = isExplore ? (values.y ?? 2) : animY;
  const budget = isExplore ? 20 : cfg.budget;

  const costX = 3 * x;
  const costY = 4 * y;
  const totalCost = costX + costY;
  const ratioOk = 2 * y === x;
  const budgetOk = totalCost === budget;
  const bothOk = ratioOk && budgetOk;

  const wheelAngle = isExplore
    ? x * 45
    : lerp(0, cfg.x * 65, span(progress, 0, 82));

  const maxBarCost = Math.max(budget + 10, totalCost, 36);
  const barW = 152;
  const targetTickX = 454 + (budget / maxBarCost) * barW;
  const width3x = (costX / maxBarCost) * barW;
  const width4y = (costY / maxBarCost) * barW;

  const stageTitle = bothOk
    ? `Both rules fit: ${x} rides and ${y} games`
    : `${x} rides and ${y} games cost ₹${totalCost}`;

  const unitX = 7.5;
  const stepX = 8.5;
  const barStartX = 480;

  return (
    <Stage title={stageTitle}>
      {/* Festive carnival bunting */}
      <path d="M 24 44 Q 124 58 224 44 Q 324 58 424 44" fill="none" stroke="#94a3b8" strokeWidth="1.5" />
      {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => {
        const fx = 36 + i * 42;
        const fy = i % 2 === 0 ? 48 : 50;
        const flagColor = i % 3 === 0 ? '#0f766e' : i % 3 === 1 ? '#f59e0b' : '#e11d48';
        return <polygon key={fx} points={`${fx - 7},${fy} ${fx + 7},${fy} ${fx},${fy + 11}`} fill={flagColor} opacity="0.85" />;
      })}

      {/* Left Zone: Ferris Wheel */}
      <FerrisWheel cx={124} cy={156} angleDeg={wheelAngle} activeCount={x} />
      <text x="124" y="72" textAnchor="middle" className="fill-teal-800 text-[10.5px] font-bold">
        Giant Wheel · ₹3 / ride
      </text>

      {/* Ride ticket strip */}
      <g>
        {Array.from({ length: 10 }, (_, idx) => {
          const active = idx < x;
          const tx = 30 + idx * 19;
          return (
            <rect
              key={idx}
              x={tx}
              y={274}
              width="16"
              height="20"
              rx="3.5"
              fill={active ? '#0f766e' : '#f1f5f9'}
              stroke={active ? '#115e59' : '#cbd5e1'}
              strokeWidth="1.3"
            />
          );
        })}
        <text x="124" y="313" textAnchor="middle" className="fill-slate-800 text-[11px] font-bold">
          {`Rides (x) = ${x}  →  ₹${costX}`}
        </text>
      </g>

      {/* Center Zone: Hoopla Stall */}
      <HooplaStall x={234} y={66} rings={y} expectedRings={x / 2} />

      {/* Hoopla ring counter strip */}
      <g>
        {Array.from({ length: 8 }, (_, idx) => {
          const active = idx < y;
          const isExtra = active && idx >= x / 2;
          const rx = 250 + idx * 20;
          return (
            <circle
              key={idx}
              cx={rx + 8}
              cy={284}
              r="7.5"
              fill={active ? (isExtra ? '#ffe4e6' : '#fef3c7') : '#f8fafc'}
              stroke={active ? (isExtra ? '#e11d48' : '#d97706') : '#cbd5e1'}
              strokeWidth={active ? '2.5' : '1.3'}
            />
          );
        })}
        <text x="330" y="313" textAnchor="middle" className="fill-slate-800 text-[11px] font-bold">
          {`Hoopla (y) = ${y}  →  ₹${costY}`}
        </text>
      </g>

      {/* Right Zone: Visual Ratio & Budget Gauges */}
      <line x1="432" y1="44" x2="432" y2="326" stroke="#e2e8f0" strokeWidth="1" />

      {/* 1. Ratio (y = x/2) */}
      <text x="532" y="56" textAnchor="middle" className="fill-slate-800 text-[11px] font-bold">
        Clue 1: Half as many Hoopla (y = x/2)
      </text>

      {/* Visual paired blocks: x units (1x width) vs y units (2x width) */}
      <text x="452" y="81" className="fill-teal-800 text-[10px] font-bold">x</text>
      {Array.from({ length: x }, (_, idx) => (
        <rect
          key={`rx-${idx}`}
          x={barStartX + idx * stepX}
          y={71}
          width={unitX}
          height="13"
          rx="2"
          fill="#0f766e"
        />
      ))}
      {x === 0 && <text x={barStartX} y="81" className="fill-slate-400 text-[10px]">0 rides</text>}

      <text x="452" y="104" className="fill-amber-800 text-[10px] font-bold">2y</text>
      {Array.from({ length: y }, (_, idx) => (
        <rect
          key={`ry-${idx}`}
          x={barStartX + idx * (stepX * 2)}
          y={94}
          width={stepX * 2 - 1}
          height="13"
          rx="2"
          fill={ratioOk ? '#f59e0b' : '#e11d48'}
        />
      ))}
      {y === 0 && <text x={barStartX} y="104" className="fill-slate-400 text-[10px]">0 games</text>}

      {/* Alignment guide showing x length */}
      {x > 0 && (
        <line
          x1={barStartX + x * stepX - 0.5}
          y1="68"
          x2={barStartX + x * stepX - 0.5}
          y2="112"
          stroke="#334155"
          strokeWidth="1.5"
          strokeDasharray="3 2"
        />
      )}

      <text x="532" y="134" textAnchor="middle" className={`text-[10.5px] font-bold ${ratioOk ? 'fill-teal-800' : 'fill-rose-700'}`}>
        {ratioOk ? `✓ y = ${y} equals x/2 = ${formatHalf(x)}` : `✗ y = ${y} ≠ x/2 (${formatHalf(x)})`}
      </text>

      <line x1="444" y1="148" x2="620" y2="148" stroke="#e2e8f0" strokeWidth="1" />

      {/* 2. Budget (3x + 4y = budget) */}
      <text x="532" y="170" textAnchor="middle" className="fill-slate-800 text-[11px] font-bold">
        {`Clue 2: Spend ₹${budget} (3x + 4y)`}
      </text>

      {/* Budget meter track */}
      <rect x="454" y="198" width={barW} height="20" rx="5" fill="#e2e8f0" />
      <rect x="454" y="198" width={Math.min(barW, width3x)} height="20" rx="4" fill="#0f766e" />
      <rect
        x={454 + Math.min(barW, width3x)}
        y="198"
        width={Math.max(0, Math.min(barW - width3x, width4y))}
        height="20"
        rx="3"
        fill={totalCost > budget ? '#e11d48' : '#f59e0b'}
      />
      {/* Target tick line */}
      <line x1={targetTickX} y1="191" x2={targetTickX} y2="224" stroke="#0f172a" strokeWidth="2.2" />
      <text x={targetTickX} y="189" textAnchor="middle" className="fill-slate-900 text-[9px] font-bold">{`₹${budget}`}</text>

      <text x="532" y="241" textAnchor="middle" className="fill-slate-700 text-[10px] font-bold">
        {`3(${x}) + 4(${y}) = ₹${costX} + ₹${costY} = ₹${totalCost}`}
      </text>

      <text x="532" y="264" textAnchor="middle" className={`text-[10.5px] font-bold ${budgetOk ? 'fill-teal-800' : 'fill-rose-700'}`}>
        {budgetOk ? `✓ Exact ₹${budget} spent` : totalCost > budget ? `✗ Over by ₹${totalCost - budget}` : `✗ Short by ₹${budget - totalCost}`}
      </text>

      {/* 3. Dual-condition badge */}
      <Chip
        x={532}
        y={302}
        w={176}
        h={28}
        label={bothOk ? `(${x}, ${y}) Valid Solution ✓` : `(${x}, ${y}) Not Both Met`}
        tone={bothOk ? 'teal' : 'rose'}
      />

      <Caption x={320} y={346} tone={bothOk ? 'teal' : 'slate'}>
        {`Pair: (${x}, ${y})   |   y = x/2 (${ratioOk ? '✓' : '✗'})   |   3x + 4y = ₹${totalCost} vs ₹${budget} (${budgetOk ? '✓' : '✗'})`}
      </Caption>
    </Stage>
  );
}

function PencilIcon({ x, y, scale = 1 }) {
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      {/* Eraser */}
      <rect x="-5" y="-20" width="10" height="6" rx="2" fill="#fb7185" stroke="#be123c" strokeWidth="1" />
      {/* Ferrule */}
      <rect x="-5" y="-14" width="10" height="4" fill="#cbd5e1" stroke="#64748b" strokeWidth="0.9" />
      {/* Body */}
      <rect x="-5" y="-10" width="10" height="22" fill="#facc15" stroke="#b45309" strokeWidth="1" />
      <line x1="-1.5" y1="-10" x2="-1.5" y2="12" stroke="#eab308" strokeWidth="1" />
      <line x1="1.5" y1="-10" x2="1.5" y2="12" stroke="#ca8a04" strokeWidth="1" />
      {/* Tip */}
      <polygon points="-5,12 5,12 0,21" fill="#fde68a" stroke="#b45309" strokeWidth="0.9" />
      <polygon points="-1.8,17.5 1.8,17.5 0,21" fill="#1e293b" />
    </g>
  );
}

function PenIcon({ x, y, scale = 1 }) {
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      {/* Cap & clip */}
      <rect x="-5" y="-20" width="10" height="12" rx="3" fill="#0f766e" stroke="#115e59" strokeWidth="1" />
      <line x1="5.5" y1="-17" x2="5.5" y2="-6" stroke="#94a3b8" strokeWidth="2" strokeLinecap="round" />
      {/* Barrel */}
      <rect x="-5" y="-8" width="10" height="20" fill="#14b8a6" stroke="#0f766e" strokeWidth="1" />
      {/* Metallic grip & nib */}
      <rect x="-4" y="12" width="8" height="3" fill="#cbd5e1" />
      <polygon points="-4,15 4,15 0,22" fill="#475569" stroke="#1e293b" strokeWidth="0.9" />
    </g>
  );
}

function StationeryTray({ x, y, title, pencils, pens, total, fillRatio }) {
  const maxTotal = 50;
  const barW = 244;
  const pencilCost = pencils * 3;
  const penCost = pens * 5;
  const wPencils = (pencilCost / maxTotal) * barW * fillRatio;
  const wPens = (penCost / maxTotal) * barW * fillRatio;

  return (
    <g>
      <text x={x + 143} y={y + 18} textAnchor="middle" className="fill-slate-800 text-[11px] font-bold">
        {title}
      </text>
      <line x1={x + 12} y1={y + 26} x2={x + 274} y2={y + 26} stroke="#e2e8f0" strokeWidth="1" />

      {/* Pencils row */}
      <text x={x + 20} y={y + 52} className="fill-amber-800 text-[9.5px] font-bold">{`${pencils} Pencils`}</text>
      {Array.from({ length: pencils }, (_, i) => (
        <PencilIcon key={`p-${i}`} x={x + 86 + i * 26} y={y + 60} scale={0.85} />
      ))}

      {/* Pens row */}
      <text x={x + 20} y={y + 106} className="fill-teal-800 text-[9.5px] font-bold">{`${pens} Pens`}</text>
      {Array.from({ length: pens }, (_, i) => (
        <PenIcon key={`n-${i}`} x={x + 86 + i * 26} y={y + 114} scale={0.85} />
      ))}

      {/* Receipt bar */}
      <text x={x + 20} y={y + 155} className="fill-slate-700 text-[10px] font-bold">
        {`Receipt: ${pencils}x + ${pens}y = ₹${total}`}
      </text>
      <rect x={x + 20} y={y + 163} width={barW} height="16" rx="4" fill="#e2e8f0" />
      <rect x={x + 20} y={y + 163} width={wPencils} height="16" rx="3" fill="#f59e0b" />
      <rect x={x + 20 + wPencils} y={y + 163} width={wPens} height="16" rx="3" fill="#0f766e" />
      <text x={x + 143} y={y + 194} textAnchor="middle" className="fill-slate-600 text-[10px] font-semibold">
        {fillRatio > 0.45 ? `${pencils}(₹3) + ${pens}(₹5) = ₹${pencilCost} + ₹${penCost} = ₹${total}` : 'Calculating unit prices…'}
      </text>
    </g>
  );
}

function NoteStack({ x, y, count, denom }) {
  const isFifty = denom === 50;
  const fillMain = isFifty ? '#ccfbf1' : '#e0e7ff';
  const strokeMain = isFifty ? '#0f766e' : '#4338ca';
  const badgeFill = isFifty ? '#0f766e' : '#4338ca';

  const leftCount = Math.min(count, 13);
  const rightCount = Math.max(0, count - 13);

  const renderBundle = (bx, n) => Array.from({ length: n }, (_, idx) => {
    const ny = y + 108 - idx * 6;
    return (
      <g key={`${bx}-${idx}`}>
        <rect x={bx} y={ny} width="72" height="34" rx="4" fill={fillMain} stroke={strokeMain} strokeWidth="1.4" />
        <rect x={bx + 4} y={ny + 4} width="64" height="26" rx="2.5" fill="none" stroke={strokeMain} strokeWidth="0.7" opacity="0.55" />
        {idx === n - 1 && (
          <g>
            <circle cx={bx + 36} cy={ny + 17} r="10" fill={badgeFill} />
            <text x={bx + 36} y={ny + 20.5} textAnchor="middle" className="fill-white text-[9px] font-bold">
              {`₹${denom}`}
            </text>
          </g>
        )}
      </g>
    );
  });

  return (
    <g>
      <text x={x + 88} y={y + 16} textAnchor="middle" className="fill-slate-800 text-[11px] font-bold">
        {`₹${denom} Notes (${isFifty ? 'x' : 'y'} = ${count})`}
      </text>
      {count === 0 && (
        <text x={x + 88} y={y + 92} textAnchor="middle" className="fill-slate-400 text-[11px] font-semibold">
          0 notes
        </text>
      )}
      {leftCount > 0 && renderBundle(rightCount > 0 ? x + 12 : x + 52, leftCount)}
      {rightCount > 0 && renderBundle(x + 92, rightCount)}
      <text x={x + 88} y={y + 164} textAnchor="middle" className={`text-[11px] font-bold ${isFifty ? 'fill-teal-800' : 'fill-indigo-800'}`}>
        {`${count} × ₹${denom} = ₹${count * denom}`}
      </text>
    </g>
  );
}

export function Sim12ShopBank({ preset = 'stationery', values = {} }) {
  const progress = values.progress ?? 0;

  if (preset === 'stationery') {
    const fillRatio = span(progress, 12, 85);
    const solved = progress >= 75;
    return (
      <Stage title={solved ? 'Pencil ₹3 and pen ₹5' : 'Two bills, two unknown prices'}>
        <StationeryTray
          x={22}
          y={42}
          title="Receipt 1: 5 Pencils + 7 Pens = ₹50"
          pencils={5}
          pens={7}
          total={50}
          fillRatio={fillRatio}
        />
        <StationeryTray
          x={332}
          y={42}
          title="Receipt 2: 7 Pencils + 5 Pens = ₹46"
          pencils={7}
          pens={5}
          total={46}
          fillRatio={fillRatio}
        />

        <line x1="320" y1="44" x2="320" y2="238" stroke="#e2e8f0" strokeWidth="1" />
        <line x1="24" y1="248" x2="616" y2="248" stroke="#e2e8f0" strokeWidth="1" />

        {/* Unit price summary */}
        <PencilIcon x={58} y={292} scale={1.1} />
        <text x="132" y="286" textAnchor="middle" className="fill-amber-900 text-[11px] font-bold">1 Pencil (x)</text>
        <text x="132" y="308" textAnchor="middle" className="fill-slate-900 text-[15px] font-bold">
          {progress >= 45 ? '₹3' : '₹ ?'}
        </text>

        <Chip
          x={320}
          y={292}
          w={196}
          h={38}
          label={solved ? '(x, y) = (3, 5) Verified ✓' : 'Solve 5x+7y=50 & 7x+5y=46'}
          tone={solved ? 'teal' : 'slate'}
        />

        <PenIcon x={472} y={292} scale={1.1} />
        <text x="546" y="286" textAnchor="middle" className="fill-teal-900 text-[11px] font-bold">1 Pen (y)</text>
        <text x="546" y="308" textAnchor="middle" className="fill-slate-900 text-[15px] font-bold">
          {progress >= 45 ? '₹5' : '₹ ?'}
        </text>

        <Caption x={320} y={348} tone={solved ? 'teal' : 'slate'}>
          {solved ? '5(3) + 7(5) = 50 and 7(3) + 5(5) = 46' : 'Compare both receipts to isolate x and y'}
        </Caption>
      </Stage>
    );
  }

  const isCashier = preset === 'cashier';
  const cfg = preset === 'bank750'
    ? { totalNotes: 10, targetAmt: 750, xTarget: 5, yTarget: 5, maxAmt: 1000 }
    : { totalNotes: 25, targetAmt: 2000, xTarget: 10, yTarget: 15, maxAmt: 2500 };

  const x = isCashier
    ? Math.min(cfg.totalNotes, Math.max(0, values.notes50 ?? 8))
    : Math.round(lerp(0, cfg.xTarget, span(progress, 5, 78)));
  const y = isCashier
    ? cfg.totalNotes - x
    : Math.round(lerp(0, cfg.yTarget, span(progress, 12, 82)));

  const noteCount = x + y;
  const amt50 = 50 * x;
  const amt100 = 100 * y;
  const totalAmt = amt50 + amt100;
  const countOk = noteCount === cfg.totalNotes;
  const amtOk = totalAmt === cfg.targetAmt;
  const bothOk = countOk && amtOk;

  const barW = 154;
  const countW50 = (x / cfg.totalNotes) * barW;
  const countW100 = (y / cfg.totalNotes) * barW;
  const amtW50 = (amt50 / cfg.maxAmt) * barW;
  const amtW100 = (amt100 / cfg.maxAmt) * barW;
  const targetAmtTick = 450 + (cfg.targetAmt / cfg.maxAmt) * barW;

  const title = bothOk
    ? `${x} notes of ₹50 and ${y} notes of ₹100`
    : `${noteCount} notes make ₹${totalAmt}`;

  return (
    <Stage title={title}>
      {/* Bank Counter Area */}
      <text x="221" y="58" textAnchor="middle" className="fill-slate-800 text-[11px] font-bold">
        Bank Teller Cash Tray
      </text>

      <NoteStack x={38} y={72} count={x} denom={50} />
      <NoteStack x={228} y={72} count={y} denom={100} />

      <line x1="38" y1="258" x2="404" y2="258" stroke="#e2e8f0" strokeWidth="1" />
      <text x="221" y="282" textAnchor="middle" className="fill-slate-800 text-[11px] font-bold">
        {`Count: ${x} + ${y} = ${noteCount} notes   |   Target: ${cfg.totalNotes} notes`}
      </text>
      <text x="221" y="302" textAnchor="middle" className="fill-teal-800 text-[11px] font-bold">
        {`Value: ₹${amt50} + ₹${amt100} = ₹${totalAmt}`}
      </text>

      <line x1="424" y1="44" x2="424" y2="326" stroke="#e2e8f0" strokeWidth="1" />

      {/* Right Gauges */}
      {/* 1. Count Gauge */}
      <text x="527" y="60" textAnchor="middle" className="fill-slate-800 text-[11px] font-bold">
        {`Condition 1: x + y = ${cfg.totalNotes}`}
      </text>
      <rect x="450" y="76" width={barW} height="18" rx="4" fill="#e2e8f0" />
      <rect x="450" y="76" width={countW50} height="18" rx="3" fill="#0f766e" />
      <rect x={450 + countW50} y="76" width={countW100} height="18" rx="3" fill="#4338ca" />
      <text x="527" y="114" textAnchor="middle" className="fill-slate-700 text-[10px] font-bold">
        {`${x} (₹50) + ${y} (₹100) = ${noteCount} notes`}
      </text>
      <text x="527" y="138" textAnchor="middle" className={`text-[10.5px] font-bold ${countOk ? 'fill-teal-800' : 'fill-amber-800'}`}>
        {countOk ? `✓ ${cfg.totalNotes} notes` : `${noteCount} / ${cfg.totalNotes} notes`}
      </text>

      <line x1="436" y1="156" x2="618" y2="156" stroke="#e2e8f0" strokeWidth="1" />

      {/* 2. Value Gauge */}
      <text x="527" y="178" textAnchor="middle" className="fill-slate-800 text-[11px] font-bold">
        {`Condition 2: 50x + 100y = ₹${cfg.targetAmt}`}
      </text>
      <rect x="450" y="204" width={barW} height="18" rx="4" fill="#e2e8f0" />
      <rect x="450" y="204" width={Math.min(barW, amtW50)} height="18" rx="3" fill="#0f766e" />
      <rect x={450 + Math.min(barW, amtW50)} y="204" width={Math.max(0, Math.min(barW - amtW50, amtW100))} height="18" rx="3" fill="#4338ca" />
      <line x1={targetAmtTick} y1="196" x2={targetAmtTick} y2="229" stroke="#0f172a" strokeWidth="2.2" />
      <text x={targetAmtTick} y="194" textAnchor="middle" className="fill-slate-900 text-[9px] font-bold">
        {`₹${cfg.targetAmt}`}
      </text>
      <text x="527" y="245" textAnchor="middle" className="fill-slate-700 text-[10px] font-bold">
        {`₹${amt50} + ₹${amt100} = ₹${totalAmt}`}
      </text>
      <text x="527" y="268" textAnchor="middle" className={`text-[10.5px] font-bold ${amtOk ? 'fill-teal-800' : 'fill-rose-700'}`}>
        {amtOk ? `✓ Exact ₹${cfg.targetAmt}` : totalAmt > cfg.targetAmt ? `Over by ₹${totalAmt - cfg.targetAmt}` : `Short by ₹${cfg.targetAmt - totalAmt}`}
      </text>

      <Chip
        x={527}
        y={308}
        w={178}
        h={28}
        label={bothOk ? `(${x}, ${y}) Solution Met ✓` : `(${x}, ${y}) Adjust Notes`}
        tone={bothOk ? 'teal' : 'amber'}
      />

      <Caption x={320} y={348} tone={bothOk ? 'teal' : 'slate'}>
        {`x + y = ${noteCount}   |   50(${x}) + 100(${y}) = ₹${totalAmt} (target ₹${cfg.targetAmt})`}
      </Caption>
    </Stage>
  );
}

function ageLabel(value) {
  const rounded = Math.round(value * 10) / 10;
  return Number.isInteger(rounded) ? String(rounded) : rounded.toFixed(1);
}

function PersonFigure({ x, groundY, age, name, color, skin = '#fdba74' }) {
  const h = Math.min(128, Math.max(62, 42 + age * 1.35));
  const headR = Math.min(15, Math.max(9, h * 0.125));
  const torsoH = h * 0.36;
  const legH = h * 0.36;
  const headY = groundY - legH - torsoH - headR;
  const torsoY = headY + headR + 1;
  const legY = torsoY + torsoH;

  return (
    <g>
      <text x={x} y={headY - headR - 8} textAnchor="middle" fill={color} fontSize="26" fontWeight="700">{ageLabel(age)}</text>
      <ellipse cx={x} cy={groundY + 3} rx="20" ry="4.5" fill="#e2e8f0" />
      <line x1={x - 6} y1={legY} x2={x - 8} y2={groundY} stroke="#334155" strokeWidth="5" strokeLinecap="round" />
      <line x1={x + 6} y1={legY} x2={x + 8} y2={groundY} stroke="#334155" strokeWidth="5" strokeLinecap="round" />
      <rect x={x - 13} y={torsoY} width="26" height={torsoH} rx="8" fill={color} />
      <line x1={x - 13} y1={torsoY + 8} x2={x - 24} y2={torsoY + torsoH * 0.72} stroke={color} strokeWidth="5" strokeLinecap="round" />
      <line x1={x + 13} y1={torsoY + 8} x2={x + 24} y2={torsoY + torsoH * 0.72} stroke={color} strokeWidth="5" strokeLinecap="round" />
      <circle cx={x} cy={headY} r={headR} fill={skin} />
      <path d={`M ${x - headR + 1} ${headY - 2} Q ${x} ${headY - headR - 3} ${x + headR - 1} ${headY - 2}`} fill="#0f172a" />
      <circle cx={x - headR * 0.32} cy={headY + 0.5} r="1.3" fill="#0f172a" />
      <circle cx={x + headR * 0.32} cy={headY + 0.5} r="1.3" fill="#0f172a" />
      <text x={x} y={groundY + 20} textAnchor="middle" fill="#475569" fontSize="14" fontWeight="700">{name}</text>
    </g>
  );
}

export function Sim13Ages({ preset = 'aftab', values = {} }) {
  const isNuri = preset === 'nuri';
  const isTimeline = preset === 'timeline';
  const progress = values.progress ?? 0;

  const cfg = isNuri
    ? { name1: 'Nuri', name2: 'Sonu', x0: 50, y0: 20, tPast: -5, kPast: 3, tFuture: 10, kFuture: 2 }
    : { name1: 'Aftab', name2: 'Daughter', x0: 42, y0: 12, tPast: -7, kPast: 7, tFuture: 3, kFuture: 3 };

  const rawT = isTimeline ? (values.offset ?? 0) : piecewiseTime(progress, cfg.tPast, cfg.tFuture);
  const t = Math.round(rawT * 10) / 10;
  const age1 = cfg.x0 + t;
  const age2 = cfg.y0 + t;
  const atPast = Math.abs(t - cfg.tPast) < 0.12;
  const atFuture = Math.abs(t - cfg.tFuture) < 0.12;
  const atPresent = Math.abs(t) < 0.12;
  const gap = cfg.x0 - cfg.y0;

  const title = atPast
    ? `${Math.abs(cfg.tPast)} years ago`
    : atFuture
      ? `In ${cfg.tFuture} years`
      : atPresent
        ? 'Today'
        : t > 0
          ? `${ageLabel(t)} years later`
          : `${ageLabel(Math.abs(t))} years ago`;

  const equation = atPast
    ? `${ageLabel(age1)} = ${cfg.kPast} × ${ageLabel(age2)}`
    : atFuture
      ? `${ageLabel(age1)} = ${cfg.kFuture} × ${ageLabel(age2)}`
      : `The gap stays ${gap} years`;

  const meaning = atPast
    ? `${cfg.name1} was ${cfg.kPast} times as old as ${cfg.name2}.`
    : atFuture
      ? `${cfg.name1} is ${cfg.kFuture} times as old as ${cfg.name2}.`
      : 'Both ages change by the same number of years.';

  return (
    <Stage title={title}>
      <line x1="120" y1="262" x2="520" y2="262" stroke="#e2e8f0" strokeWidth="2" strokeLinecap="round" />
      <PersonFigure x={210} groundY={258} age={age1} name={cfg.name1} color="#0f766e" />
      <PersonFigure x={430} groundY={258} age={age2} name={cfg.name2} color="#4338ca" skin="#fcd9b6" />
      <text x="320" y="308" textAnchor="middle" fill="#0f172a" fontSize="20" fontWeight="700">{equation}</text>
      <text x="320" y="330" textAnchor="middle" fill="#64748b" fontSize="13" fontWeight="600">{meaning}</text>
    </Stage>
  );
}
