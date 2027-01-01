import { useMemo, useState } from 'react';
import { Expand, GitCompareArrows, RotateCcw, Shrink } from 'lucide-react';
import { LabShell, Pill, Scene } from '../../Class6Maths/Chapter01/sims/MathUI';
import { SHOP_DATA, TRAFFIC_DATA } from './ch15Configs';
import { CoachTip } from './Ch15Art';

const DATASETS = {
  shop: SHOP_DATA,
  traffic: TRAFFIC_DATA,
};

function unitWord(count, unit) {
  if (count !== 1) return unit;
  return unit.endsWith('s') ? unit.slice(0, -1) : unit;
}

function getGridLayout(maxIcons) {
  if (maxIcons <= 6) return { perRow: 6, size: 36, gapX: 12, gapY: 0 };
  if (maxIcons <= 9) return { perRow: 9, size: 34, gapX: 8, gapY: 0 };
  if (maxIcons <= 12) return { perRow: 12, size: 32, gapX: 6, gapY: 0 };
  if (maxIcons <= 18) return { perRow: 12, size: 27, gapX: 6, gapY: 6 };
  if (maxIcons <= 30) return { perRow: 15, size: 24, gapX: 6, gapY: 6 };
  if (maxIcons <= 36) return { perRow: 18, size: 21, gapX: 4, gapY: 8 };
  return { perRow: 20, size: 19, gapX: 4, gapY: 4 };
}

function getDotOffsets(scale) {
  // Normalized positions within [-1, 1] x [-1, 1]
  if (scale === 1) return [[0, 0]];
  if (scale === 2) return [[-0.42, 0], [0.42, 0]];
  if (scale === 3) return [[0, -0.42], [-0.44, 0.36], [0.44, 0.36]];
  if (scale === 4) {
    return [
      [-0.4, -0.38],
      [0.4, -0.38],
      [-0.4, 0.38],
      [0.4, 0.38],
    ];
  }
  if (scale === 5) {
    return [
      [-0.44, -0.42],
      [0.44, -0.42],
      [0, 0],
      [-0.44, 0.42],
      [0.44, 0.42],
    ];
  }
  if (scale === 6) {
    return [
      [-0.5, -0.35],
      [0, -0.35],
      [0.5, -0.35],
      [-0.5, 0.35],
      [0, 0.35],
      [0.5, 0.35],
    ];
  }
  // scale === 10 (5 x 2)
  const pts = [];
  for (let r = 0; r < 2; r += 1) {
    for (let c = 0; c < 5; c += 1) {
      pts.push([-0.68 + c * 0.34, r === 0 ? -0.3 : 0.3]);
    }
  }
  return pts;
}

function PictIcon({ kind, x, y, size, color, tint, expanded = false, scale = 1 }) {
  const s = size / 24;
  const dotOffsets = expanded ? getDotOffsets(scale) : null;
  const dotR = scale >= 10 ? 1.8 : scale >= 6 ? 2.2 : scale >= 4 ? 2.5 : scale >= 2 ? 3.1 : 4.2;

  return (
    <g transform={`translate(${x}, ${y}) scale(${s})`}>
      <rect
        x="0.75"
        y="0.75"
        width="22.5"
        height="22.5"
        rx="5"
        fill={tint}
        stroke={color}
        strokeWidth={expanded ? 1.7 : 1.15}
      />

      <g opacity={expanded ? 0.16 : 1}>
        {kind === 'train' && (
          <g fill={color}>
            <rect x="4.5" y="10" width="15" height="6.8" rx="1.6" />
            <rect x="12" y="5.5" width="7" height="5.5" rx="1.4" />
            <rect x="6.5" y="6.8" width="2.5" height="3.6" rx="0.6" />
            <rect x="13.5" y="6.9" width="4" height="2.6" rx="0.6" fill="#ffffff" />
            <circle cx="8" cy="17.8" r="2.1" fill="#0f172a" />
            <circle cx="16" cy="17.8" r="2.1" fill="#0f172a" />
          </g>
        )}

        {kind === 'board' && (
          <g>
            <rect x="4.5" y="4.5" width="15" height="15" rx="2.6" fill={color} />
            <circle cx="8.5" cy="8.5" r="1.4" fill="#ffffff" />
            <circle cx="15.5" cy="8.5" r="1.4" fill="#ffffff" />
            <circle cx="12" cy="12" r="1.4" fill="#ffffff" />
            <circle cx="8.5" cy="15.5" r="1.4" fill="#ffffff" />
            <circle cx="15.5" cy="15.5" r="1.4" fill="#ffffff" />
          </g>
        )}

        {kind === 'racket' && (
          <g>
            <ellipse
              cx="14"
              cy="9.2"
              rx="5.2"
              ry="4.8"
              transform="rotate(-40 14 9.2)"
              fill="#ffffff"
              stroke={color}
              strokeWidth="1.9"
            />
            <line x1="10.2" y1="12.8" x2="6" y2="17" stroke={color} strokeWidth="2.4" strokeLinecap="round" />
            <line x1="11.2" y1="7.2" x2="16.8" y2="11.2" stroke={color} strokeWidth="0.9" opacity="0.7" />
            <line x1="12.2" y1="11.6" x2="16" y2="6.8" stroke={color} strokeWidth="0.9" opacity="0.7" />
            <circle cx="6.2" cy="17.8" r="1.1" fill="#0f172a" />
          </g>
        )}

        {kind === 'scooter' && (
          <g>
            <path
              d="M5.5 15.5h8.2l2.1-4.8h2.6"
              fill="none"
              stroke={color}
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path d="M5.8 12.2h4.2" stroke="#0f172a" strokeWidth="2" strokeLinecap="round" />
            <path d="M14.8 7.5h2.4l-1.4 3.2" fill="none" stroke={color} strokeWidth="1.9" strokeLinecap="round" />
            <circle cx="7.4" cy="16.8" r="2.3" fill="#0f172a" />
            <circle cx="16.6" cy="16.8" r="2.3" fill="#0f172a" />
            <circle cx="7.4" cy="16.8" r="0.8" fill="#ffffff" />
            <circle cx="16.6" cy="16.8" r="0.8" fill="#ffffff" />
          </g>
        )}
      </g>

      {expanded &&
        dotOffsets.map(([dx, dy], i) => (
          <circle
            key={i}
            cx={12 + dx * 7.6}
            cy={12 + dy * 7.6}
            r={dotR}
            fill={color}
            stroke="#ffffff"
            strokeWidth="0.7"
          />
        ))}
    </g>
  );
}

export default function S02PictographScaleSim() {
  const [datasetId, setDatasetId] = useState('shop');
  const [scale, setScale] = useState(SHOP_DATA.defaultScale);
  const [expanded, setExpanded] = useState(false);
  const [compareIds, setCompareIds] = useState([]);
  const [compareArmed, setCompareArmed] = useState(false);

  const dataset = DATASETS[datasetId];
  const maxIcons = useMemo(
    () => Math.max(...dataset.rows.map((r) => r.value / scale)),
    [dataset, scale],
  );
  const layout = useMemo(() => getGridLayout(maxIcons), [maxIcons]);

  const totalValue = useMemo(
    () => dataset.rows.reduce((sum, r) => sum + r.value, 0),
    [dataset],
  );
  const totalIcons = totalValue / scale;

  function switchDataset(nextId) {
    const nextData = DATASETS[nextId];
    setDatasetId(nextId);
    setScale(nextData.defaultScale);
    setExpanded(false);
    setCompareIds([]);
    setCompareArmed(false);
  }

  function handleReset() {
    setScale(dataset.defaultScale);
    setExpanded(false);
    setCompareIds([]);
    setCompareArmed(false);
  }

  function toggleRowCompare(rowId) {
    setCompareArmed(true);
    setCompareIds((prev) => {
      if (prev.includes(rowId)) {
        return prev.filter((id) => id !== rowId);
      }
      if (prev.length >= 2) {
        return [prev[1], rowId];
      }
      return [...prev, rowId];
    });
  }

  function handleCompareButton() {
    if (compareIds.length === 2 || (compareArmed && compareIds.length === 0)) {
      setCompareIds([]);
      setCompareArmed(false);
      return;
    }
    setCompareArmed(true);
  }

  const compareTip = useMemo(() => {
    if (compareIds.length === 2) {
      const a = dataset.rows.find((r) => r.id === compareIds[0]);
      const b = dataset.rows.find((r) => r.id === compareIds[1]);
      if (a && b) {
        const hi = a.value >= b.value ? a : b;
        const lo = a.value >= b.value ? b : a;
        const valDiff = hi.value - lo.value;
        const hiIcons = hi.value / scale;
        const loIcons = lo.value / scale;
        const iconDiff = hiIcons - loIcons;
        const text =
          scale === 1
            ? `${hi.value} − ${lo.value} = ${valDiff} ${unitWord(valDiff, dataset.unit)} (${hi.label} vs ${lo.label}).`
            : `${hi.value} − ${lo.value} = ${valDiff} ${unitWord(valDiff, dataset.unit)} (not ${hiIcons} − ${loIcons} = ${iconDiff} ${iconDiff === 1 ? 'icon' : 'icons'}!)`;
        return { tone: 'aha', title: 'Real Diff', text };
      }
    }
    if (compareArmed) {
      return {
        tone: 'info',
        title: `Compare (${compareIds.length}/2)`,
        text: `Click ${2 - compareIds.length} ${compareIds.length === 1 ? 'more row' : 'rows'} on the pictograph.`,
      };
    }
    if (expanded) {
      const sample = dataset.rows[0];
      const sIcons = sample.value / scale;
      return {
        tone: 'info',
        title: 'Expanded',
        text: `Each icon = ${scale} ${unitWord(scale, dataset.unit)}. ${sample.label}: ${sIcons} × ${scale} = ${sample.value}.`,
      };
    }
    return null;
  }, [compareIds, compareArmed, dataset, expanded, scale]);

  const calloutDots = getDotOffsets(scale);
  const sampleRow = compareIds.length >= 1
    ? dataset.rows.find((r) => r.id === compareIds[compareIds.length - 1]) || dataset.rows[0]
    : dataset.rows[0];

  return (
    <LabShell>
      <div className="flex flex-wrap items-center justify-center gap-2">
        <Pill active={datasetId === 'shop'} onClick={() => switchDataset('shop')}>
          {SHOP_DATA.label}
        </Pill>
        <Pill active={datasetId === 'traffic'} onClick={() => switchDataset('traffic')}>
          {TRAFFIC_DATA.label}
        </Pill>
      </div>

      <Scene>
        <svg
          viewBox="0 0 760 400"
          className="block h-auto w-full select-none"
          role="img"
          aria-label={`${dataset.label} pictograph with scale 1 icon equals ${scale} ${dataset.unit}`}
        >
          <rect x="0" y="0" width="760" height="400" fill="#ffffff" />

          {/* Header Bar */}
          <rect x="0" y="0" width="760" height="46" fill="#f8fafc" />
          <line x1="0" y1="46" x2="760" y2="46" stroke="#e2e8f0" strokeWidth="1" />

          <text x="24" y="29" fill="#0f172a" fontSize="15" fontWeight="800">
            {datasetId === 'shop' ? 'Toy Shop Sales' : 'Scooters Passing'}
          </text>

          {datasetId === 'traffic' && (
            <g transform="translate(158, 12)">
              <rect
                x="0"
                y="0"
                width="112"
                height="22"
                rx="11"
                fill="#e0f2fe"
                stroke="#7dd3fc"
                strokeWidth="1"
              />
              <text
                x="56"
                y="14.8"
                textAnchor="middle"
                fill="#0369a1"
                fontSize="10.5"
                fontWeight="700"
              >
                Equal 1-h window
              </text>
            </g>
          )}

          {/* Prominent Uniform Key Badge */}
          <g transform="translate(534, 7)">
            <rect
              x="0"
              y="0"
              width="206"
              height="32"
              rx="10"
              fill="#f0fdfa"
              stroke="#0d9488"
              strokeWidth="1.5"
            />
            <text x="14" y="20" fill="#0f766e" fontSize="11" fontWeight="800">
              KEY:
            </text>
            <PictIcon
              kind={dataset.rows[0].icon}
              x={48}
              y={4}
              size={24}
              color="#0f766e"
              tint="#ccfbf1"
              expanded={expanded}
              scale={scale}
            />
            <text
              x="80"
              y="20.5"
              fill="#0f172a"
              fontSize="13"
              fontWeight="800"
              style={{ fontVariantNumeric: 'tabular-nums' }}
            >
              = {scale} {unitWord(scale, dataset.unit)}
            </text>
          </g>

          {/* 3 Pictograph Rows (fixed geometry) */}
          {dataset.rows.map((row, rIdx) => {
            const rowY = 58 + rIdx * 94;
            const rowH = 84;
            const iconCount = row.value / scale;
            const isSelected = compareIds.includes(row.id);

            const numSubRows = Math.ceil(iconCount / layout.perRow);
            const gridH = numSubRows * layout.size + Math.max(0, numSubRows - 1) * layout.gapY;
            const gridTopY = rowY + (rowH - gridH) / 2;

            return (
              <g
                key={row.id}
                role="button"
                tabIndex={0}
                aria-label={`${row.label}: ${row.value} ${dataset.unit}, ${iconCount} icons`}
                aria-pressed={isSelected}
                onClick={() => toggleRowCompare(row.id)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    toggleRowCompare(row.id);
                  }
                }}
                className="cursor-pointer focus:outline-none"
              >
                <rect
                  x="20"
                  y={rowY}
                  width="720"
                  height={rowH}
                  rx="12"
                  fill={isSelected ? '#f0fdfa' : rIdx % 2 === 0 ? '#f8fafc' : '#ffffff'}
                  stroke={
                    isSelected
                      ? '#0d9488'
                      : compareArmed && compareIds.length < 2
                        ? '#94a3b8'
                        : '#e2e8f0'
                  }
                  strokeWidth={isSelected ? 2.2 : 1.1}
                  strokeDasharray={!isSelected && compareArmed && compareIds.length < 2 ? '5 3' : undefined}
                />

                {/* Left Row Label */}
                <line
                  x1="158"
                  y1={rowY + 12}
                  x2="158"
                  y2={rowY + rowH - 12}
                  stroke="#e2e8f0"
                  strokeWidth="1"
                />
                <circle cx="38" cy={rowY + rowH / 2 - 8} r="5" fill={row.color} />
                <text x="50" y={rowY + rowH / 2 - 4} fill="#0f172a" fontSize="13.5" fontWeight="800">
                  {row.label}
                </text>
                <text
                  x="50"
                  y={rowY + rowH / 2 + 14}
                  fill="#64748b"
                  fontSize="11"
                  fontWeight="700"
                  style={{ fontVariantNumeric: 'tabular-nums' }}
                >
                  {iconCount} {iconCount === 1 ? 'icon' : 'icons'} × {scale}
                </text>

                {isSelected && (
                  <g transform={`translate(34, ${rowY + 6})`}>
                    <rect x="0" y="0" width="54" height="15" rx="7.5" fill="#0d9488" />
                    <text
                      x="27"
                      y="10.8"
                      textAnchor="middle"
                      fill="#ffffff"
                      fontSize="9"
                      fontWeight="800"
                    >
                      SELECTED
                    </text>
                  </g>
                )}

                {/* Uniform Icon Field */}
                <g>
                  {Array.from({ length: iconCount }).map((_, i) => {
                    const col = i % layout.perRow;
                    const subRow = Math.floor(i / layout.perRow);
                    const ix = 172 + col * (layout.size + layout.gapX);
                    const iy = gridTopY + subRow * (layout.size + layout.gapY);
                    return (
                      <PictIcon
                        key={i}
                        kind={row.icon}
                        x={ix}
                        y={iy}
                        size={layout.size}
                        color={row.color}
                        tint={row.tint}
                        expanded={expanded}
                        scale={scale}
                      />
                    );
                  })}
                </g>

                {/* Right Fixed-Value Summary */}
                <line
                  x1="642"
                  y1={rowY + 12}
                  x2="642"
                  y2={rowY + rowH - 12}
                  stroke="#e2e8f0"
                  strokeWidth="1"
                />
                <text
                  x="691"
                  y={rowY + rowH / 2 + 2}
                  textAnchor="middle"
                  fill="#0f172a"
                  fontSize="20"
                  fontWeight="900"
                  style={{ fontVariantNumeric: 'tabular-nums' }}
                >
                  {row.value}
                </text>
                <text
                  x="691"
                  y={rowY + rowH / 2 + 19}
                  textAnchor="middle"
                  fill="#64748b"
                  fontSize="10.5"
                  fontWeight="700"
                >
                  {dataset.unit}
                </text>
              </g>
            );
          })}

          {/* Bottom Reserved Info / Magnified Callout Strip (fixed height = 46) */}
          <rect
            x="20"
            y="344"
            width="720"
            height="46"
            rx="10"
            fill={expanded ? '#f0fdfa' : '#f8fafc'}
            stroke={expanded ? '#0d9488' : '#e2e8f0'}
            strokeWidth={expanded ? 1.4 : 1}
          />

          {expanded ? (
            <g transform="translate(36, 349)">
              <PictIcon
                kind={sampleRow.icon}
                x={0}
                y={1}
                size={34}
                color={sampleRow.color}
                tint={sampleRow.tint}
                expanded
                scale={scale}
              />
              <text x="46" y="23" fill="#0f766e" fontSize="15" fontWeight="900">
                =
              </text>
              <g transform="translate(66, 3)">
                <rect
                  x="0"
                  y="0"
                  width="30"
                  height="30"
                  rx="7"
                  fill="#ffffff"
                  stroke={sampleRow.color}
                  strokeWidth="1.2"
                />
                {calloutDots.map(([dx, dy], i) => (
                  <circle
                    key={i}
                    cx={15 + dx * 10}
                    cy={15 + dy * 10}
                    r={scale >= 10 ? 2.1 : scale >= 6 ? 2.5 : 3.2}
                    fill={sampleRow.color}
                  />
                ))}
              </g>
              <text
                x="108"
                y="22.5"
                fill="#0f172a"
                fontSize="12.5"
                fontWeight="800"
                style={{ fontVariantNumeric: 'tabular-nums' }}
              >
                {scale} {unitWord(scale, dataset.unit)}
              </text>

              <text
                x="686"
                y="22.5"
                textAnchor="end"
                fill="#115e59"
                fontSize="12"
                fontWeight="700"
                style={{ fontVariantNumeric: 'tabular-nums' }}
              >
                {dataset.rows
                  .map((r) => `${r.value / scale}×${scale}=${r.value}`)
                  .join('   ·   ')}
              </text>
            </g>
          ) : (
            <g>
              <text
                x="36"
                y="371.5"
                fill="#334155"
                fontSize="12"
                fontWeight="700"
                style={{ fontVariantNumeric: 'tabular-nums' }}
              >
                Uniform scale: 1 icon = {scale} {unitWord(scale, dataset.unit)}
              </text>
              <text
                x="724"
                y="371.5"
                textAnchor="end"
                fill="#0f172a"
                fontSize="12"
                fontWeight="800"
                style={{ fontVariantNumeric: 'tabular-nums' }}
              >
                Total = {totalValue} {dataset.unit} ({totalIcons} {totalIcons === 1 ? 'icon' : 'icons'})
              </text>
            </g>
          )}
        </svg>
      </Scene>

      {/* Compact Controls Row */}
      <div className="flex min-h-[2.25rem] flex-wrap items-center justify-center gap-2">
        <div className="inline-flex flex-wrap items-center gap-1 rounded-full border border-slate-200 bg-white px-2.5 py-1">
          <span className="px-1 text-[11px] font-bold text-slate-500">
            1 icon =
          </span>
          {dataset.scales.map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setScale(s)}
              className={`min-w-[1.9rem] cursor-pointer rounded-full px-2 py-0.5 text-xs font-bold tabular-nums transition-colors ${
                scale === s
                  ? 'bg-teal-700 text-white'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              {s}
            </button>
          ))}
        </div>

        <Pill active={expanded} onClick={() => setExpanded((v) => !v)}>
          <span className="inline-flex items-center gap-1.5">
            {expanded ? (
              <Shrink className="h-3.5 w-3.5" aria-hidden="true" />
            ) : (
              <Expand className="h-3.5 w-3.5" aria-hidden="true" />
            )}
            Expand Icon
          </span>
        </Pill>

        <Pill active={compareArmed || compareIds.length === 2} onClick={handleCompareButton}>
          <span className="inline-flex items-center gap-1.5">
            <GitCompareArrows className="h-3.5 w-3.5" aria-hidden="true" />
            Compare 2 Rows
          </span>
        </Pill>

        <Pill onClick={handleReset}>
          <span className="inline-flex items-center gap-1.5">
            <RotateCcw className="h-3 w-3" aria-hidden="true" />
            Reset
          </span>
        </Pill>
      </div>

      {/* Reserved Feedback Slot (zero layout shift) */}
      <div className="mt-2 flex min-h-[2.25rem] items-center justify-center">
        {compareTip && (
          <CoachTip tone={compareTip.tone} title={compareTip.title}>
            {compareTip.text}
          </CoachTip>
        )}
      </div>
    </LabShell>
  );
}
