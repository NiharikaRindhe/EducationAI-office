import { useMemo, useState } from 'react';
import { FastForward, Play, RotateCcw, X } from 'lucide-react';
import { LabShell, Pill, Scene } from '../../Class6Maths/Chapter01/sims/MathUI';
import { TV_CARDS, TV_CATEGORIES, TV_QUERIES } from './ch15Configs';
import { CoachTip } from './Ch15Art';

const TOTAL_CARDS = TV_CARDS.length;
const MAX_COUNT = Math.max(...TV_CATEGORIES.map((c) => c.count));
const CAT_MAP = Object.fromEntries(TV_CATEGORIES.map((c) => [c.id, c]));

const CARD_COLS = 7;
const CARD_W = 92;
const CARD_H = 24;
const CARD_GAP_X = 8;
const CARD_GAP_Y = 6;
const CARD_START_X = 34;
const CARD_START_Y = 44;

function TallyMarks({ count, x, y, color }) {
  const groups = Math.floor(count / 5);
  const rem = count % 5;
  const elements = [];

  for (let g = 0; g < groups; g += 1) {
    const gx = x + g * 34;
    for (let i = 0; i < 4; i += 1) {
      elements.push(
        <line
          key={`g${g}-${i}`}
          x1={gx + i * 6.5}
          y1={y}
          x2={gx + i * 6.5}
          y2={y + 16}
          stroke={color}
          strokeWidth={2.1}
          strokeLinecap="round"
        />,
      );
    }
    elements.push(
      <line
        key={`g${g}-slash`}
        x1={gx - 2.5}
        y1={y + 14}
        x2={gx + 22}
        y2={y + 2}
        stroke="#0f172a"
        strokeWidth={2.1}
        strokeLinecap="round"
      />,
    );
  }

  const rx = x + groups * 34;
  for (let i = 0; i < rem; i += 1) {
    elements.push(
      <line
        key={`r-${i}`}
        x1={rx + i * 6.5}
        y1={y}
        x2={rx + i * 6.5}
        y2={y + 16}
        stroke={color}
        strokeWidth={2.1}
        strokeLinecap="round"
      />,
    );
  }

  return <g>{elements}</g>;
}

export default function S01SurveyTableSim() {
  const [mode, setMode] = useState('sort');
  const [sortedIds, setSortedIds] = useState([]);
  const [sortTip, setSortTip] = useState(null);
  const [activeQueryId, setActiveQueryId] = useState(null);

  const sortedSet = useMemo(() => new Set(sortedIds), [sortedIds]);

  const liveCounts = useMemo(() => {
    const counts = Object.fromEntries(TV_CATEGORIES.map((c) => [c.id, 0]));
    for (const card of TV_CARDS) {
      if (sortedSet.has(card.id)) counts[card.cat] += 1;
    }
    return counts;
  }, [sortedSet]);

  const sortedTotal = sortedIds.length;
  const remainingCount = TOTAL_CARDS - sortedTotal;
  const activeQuery = useMemo(
    () => TV_QUERIES.find((q) => q.id === activeQueryId) || null,
    [activeQueryId],
  );

  const matchedTotal = useMemo(() => {
    if (!activeQuery) return TOTAL_CARDS;
    const matchSet = new Set(activeQuery.matchIds);
    return TV_CATEGORIES.reduce(
      (sum, cat) => sum + (matchSet.has(cat.id) ? cat.count : 0),
      0,
    );
  }, [activeQuery]);

  function makeCompleteTip() {
    const expr = TV_CATEGORIES.map((c) => c.count).join(' + ');
    return {
      tone: 'aha',
      title: 'Exact',
      text: `All 35 sorted: ${expr} = 35.`,
    };
  }

  function sortCard(card) {
    if (sortedSet.has(card.id)) return;
    const next = [...sortedIds, card.id];
    setSortedIds(next);
    if (next.length === TOTAL_CARDS) {
      setSortTip(makeCompleteTip());
    } else {
      const cat = CAT_MAP[card.cat];
      const nextCatCount = liveCounts[card.cat] + 1;
      setSortTip({
        tone: 'info',
        title: 'Sorted',
        text: `Added 1 card to ${cat.label} (now ${nextCatCount}).`,
      });
    }
  }

  function handleNextCard() {
    const nextCard = TV_CARDS.find((c) => !sortedSet.has(c.id));
    if (nextCard) sortCard(nextCard);
  }

  function handleAutoSortAll() {
    if (remainingCount === 0) return;
    setSortedIds(TV_CARDS.map((c) => c.id));
    setSortTip(makeCompleteTip());
  }

  function handleResetSort() {
    setSortedIds([]);
    setSortTip(null);
  }

  function switchMode(nextMode) {
    setMode(nextMode);
  }

  const activeTip =
    mode === 'sort'
      ? sortTip
      : activeQuery
        ? {
            tone: activeQuery.boundary ? 'info' : 'aha',
            title: `${matchedTotal} / ${TOTAL_CARDS}`,
            text: activeQuery.note,
          }
        : null;

  const cmpGap =
    activeQuery && activeQuery.id === 'cmp_2_half'
      ? CAT_MAP['0.5'].count - CAT_MAP['2'].count
      : null;

  return (
    <LabShell>
      <div className="flex flex-wrap items-center justify-center gap-2">
        <Pill active={mode === 'sort'} onClick={() => switchMode('sort')}>
          Sort 35 Cards
        </Pill>
        <Pill active={mode === 'filter'} onClick={() => switchMode('filter')}>
          Filter Queries
        </Pill>
      </div>

      <Scene>
        <svg
          viewBox="0 0 760 400"
          className="block h-auto w-full select-none"
          role="img"
          aria-label={
            mode === 'sort'
              ? 'Interactive survey card sorting board and live frequency table'
              : 'Sorted TV survey frequency table and horizontal bar chart'
          }
        >
          <rect x="0" y="0" width="760" height="400" fill="#ffffff" />

          {mode === 'sort' ? (
            <g>
              <rect x="0" y="0" width="760" height="36" fill="#f8fafc" />
              <line x1="0" y1="36" x2="760" y2="36" stroke="#e2e8f0" strokeWidth="1" />
              <text
                x="24"
                y="23"
                fill="#0f172a"
                fontSize="13.5"
                fontWeight="700"
              >
                Survey Response Cards
              </text>

              <g transform="translate(592, 7)">
                <rect
                  x="0"
                  y="0"
                  width="144"
                  height="22"
                  rx="11"
                  fill={remainingCount === 0 ? '#d1fae5' : '#f1f5f9'}
                  stroke={remainingCount === 0 ? '#6ee7b7' : '#cbd5e1'}
                  strokeWidth="1"
                />
                <text
                  x="72"
                  y="14.8"
                  textAnchor="middle"
                  fill={remainingCount === 0 ? '#065f46' : '#334155'}
                  fontSize="11.5"
                  fontWeight="700"
                  style={{ fontVariantNumeric: 'tabular-nums' }}
                >
                  Unsorted: {remainingCount} / {TOTAL_CARDS}
                </text>
              </g>

              {/* Top Zone: 35 Anonymous Cards (7 x 5 fixed grid) */}
              {TV_CARDS.map((card, idx) => {
                const col = idx % CARD_COLS;
                const row = Math.floor(idx / CARD_COLS);
                const x = CARD_START_X + col * (CARD_W + CARD_GAP_X);
                const y = CARD_START_Y + row * (CARD_H + CARD_GAP_Y);
                const cat = CAT_MAP[card.cat];
                const isSorted = sortedSet.has(card.id);

                if (isSorted) {
                  return (
                    <rect
                      key={card.id}
                      x={x}
                      y={y}
                      width={CARD_W}
                      height={CARD_H}
                      rx="6"
                      fill="#f8fafc"
                      stroke="#e2e8f0"
                      strokeWidth="1"
                      strokeDasharray="3 3"
                    />
                  );
                }

                return (
                  <g
                    key={card.id}
                    role="button"
                    tabIndex={0}
                    aria-label={`Sort card ${card.id}: ${cat.label}`}
                    onClick={() => sortCard(card)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        sortCard(card);
                      }
                    }}
                    className="cursor-pointer focus:outline-none"
                  >
                    <rect
                      x={x}
                      y={y}
                      width={CARD_W}
                      height={CARD_H}
                      rx="6"
                      fill={cat.tint}
                      stroke={cat.color}
                      strokeWidth="1.25"
                    />
                    <circle cx={x + 14} cy={y + CARD_H / 2} r="4" fill={cat.color} />
                    <text
                      x={x + 52}
                      y={y + 16}
                      textAnchor="middle"
                      fill="#0f172a"
                      fontSize="11.5"
                      fontWeight="700"
                    >
                      {cat.label}
                    </text>
                  </g>
                );
              })}

              {/* Divider */}
              <line x1="20" y1="196" x2="740" y2="196" stroke="#e2e8f0" strokeWidth="1" />

              {/* Bottom Zone: Live Frequency Table */}
              <text x="64" y="213" textAnchor="middle" fill="#64748b" fontSize="10.5" fontWeight="700">
                TIME
              </text>
              <text x="122" y="213" fill="#64748b" fontSize="10.5" fontWeight="700">
                TALLY (GROUPS OF 5)
              </text>
              <text x="314" y="213" textAnchor="middle" fill="#64748b" fontSize="10.5" fontWeight="700">
                COUNT
              </text>
              <text x="364" y="213" fill="#64748b" fontSize="10.5" fontWeight="700">
                FREQUENCY BAR (MAX 13)
              </text>

              {/* Zero-baseline & guide ticks */}
              {[0, 5, 10, 13].map((tick) => {
                const tx = 364 + (tick / MAX_COUNT) * 340;
                return (
                  <g key={tick}>
                    <line
                      x1={tx}
                      y1="219"
                      x2={tx}
                      y2="368"
                      stroke={tick === 0 ? '#64748b' : '#e2e8f0'}
                      strokeWidth={tick === 0 ? 1.4 : 1}
                      strokeDasharray={tick === 0 ? undefined : '2 3'}
                    />
                  </g>
                );
              })}

              {TV_CATEGORIES.map((cat, idx) => {
                const rowY = 221 + idx * 29.5;
                const count = liveCounts[cat.id];
                const barW = (count / MAX_COUNT) * 340;
                return (
                  <g key={cat.id}>
                    <rect
                      x="22"
                      y={rowY}
                      width="716"
                      height="26"
                      rx="6"
                      fill={idx % 2 === 0 ? '#f8fafc' : '#ffffff'}
                    />
                    <rect
                      x="28"
                      y={rowY + 3}
                      width="72"
                      height="20"
                      rx="10"
                      fill={cat.tint}
                      stroke={cat.color}
                      strokeWidth="1.2"
                    />
                    <circle cx="40" cy={rowY + 13} r="3.5" fill={cat.color} />
                    <text
                      x="69"
                      y={rowY + 16.5}
                      textAnchor="middle"
                      fill="#0f172a"
                      fontSize="11.5"
                      fontWeight="700"
                    >
                      {cat.label}
                    </text>

                    <TallyMarks count={count} x={122} y={rowY + 5} color={cat.color} />

                    <text
                      x="314"
                      y={rowY + 17.5}
                      textAnchor="middle"
                      fill="#0f172a"
                      fontSize="13"
                      fontWeight="800"
                      style={{ fontVariantNumeric: 'tabular-nums' }}
                    >
                      {count}
                    </text>

                    <rect
                      x="364"
                      y={rowY + 5}
                      width={Math.max(0, barW)}
                      height="16"
                      rx="4"
                      fill={cat.color}
                      opacity={count > 0 ? 0.92 : 0}
                    />
                    {count > 0 && (
                      <text
                        x={364 + barW + 6}
                        y={rowY + 16.5}
                        fill="#334155"
                        fontSize="11"
                        fontWeight="700"
                        style={{ fontVariantNumeric: 'tabular-nums' }}
                      >
                        {count}
                      </text>
                    )}
                  </g>
                );
              })}

              {/* Total Row */}
              <line x1="22" y1="370" x2="738" y2="370" stroke="#cbd5e1" strokeWidth="1" />
              <text
                x="28"
                y="388"
                fill="#0f172a"
                fontSize="12.5"
                fontWeight="800"
                style={{ fontVariantNumeric: 'tabular-nums' }}
              >
                Total = {sortedTotal} / {TOTAL_CARDS}
              </text>
              <rect x="364" y="378" width="340" height="10" rx="5" fill="#e2e8f0" />
              <rect
                x="364"
                y="378"
                width={(sortedTotal / TOTAL_CARDS) * 340}
                height="10"
                rx="5"
                fill={sortedTotal === TOTAL_CARDS ? '#059669' : '#0d9488'}
              />
              <text
                x="712"
                y="387"
                fill={sortedTotal === TOTAL_CARDS ? '#065f46' : '#0f766e'}
                fontSize="10.5"
                fontWeight="700"
                style={{ fontVariantNumeric: 'tabular-nums' }}
              >
                {Math.round((sortedTotal / TOTAL_CARDS) * 100)}%
              </text>
            </g>
          ) : (
            <g>
              <rect x="0" y="0" width="760" height="40" fill="#f8fafc" />
              <line x1="0" y1="40" x2="760" y2="40" stroke="#e2e8f0" strokeWidth="1" />
              <text x="24" y="25" fill="#0f172a" fontSize="14" fontWeight="700">
                Frequency Table &amp; Bar Chart
              </text>

              <g transform="translate(572, 9)">
                <rect
                  x="0"
                  y="0"
                  width="164"
                  height="22"
                  rx="11"
                  fill={activeQuery ? '#ccfbf1' : '#f1f5f9'}
                  stroke={activeQuery ? '#14b8a6' : '#cbd5e1'}
                  strokeWidth="1"
                />
                <text
                  x="82"
                  y="14.8"
                  textAnchor="middle"
                  fill={activeQuery ? '#115e59' : '#334155'}
                  fontSize="11.5"
                  fontWeight="700"
                  style={{ fontVariantNumeric: 'tabular-nums' }}
                >
                  {activeQuery ? `Matched: ${matchedTotal} / ${TOTAL_CARDS}` : `Total: ${TOTAL_CARDS} / ${TOTAL_CARDS}`}
                </text>
              </g>

              {/* Column Headers */}
              <text x="72" y="62" textAnchor="middle" fill="#64748b" fontSize="10.5" fontWeight="700">
                TIME
              </text>
              <text x="132" y="62" fill="#64748b" fontSize="10.5" fontWeight="700">
                TALLY (5-GROUP)
              </text>
              <text x="288" y="62" textAnchor="middle" fill="#64748b" fontSize="10.5" fontWeight="700">
                COUNT
              </text>
              <text x="334" y="62" fill="#64748b" fontSize="10.5" fontWeight="700">
                FRIENDS (ZERO-BASELINE)
              </text>
              <text x="692" y="62" textAnchor="middle" fill="#64748b" fontSize="10.5" fontWeight="700">
                FILTER
              </text>

              {/* Axis ticks & vertical gridlines */}
              {[0, 2, 4, 6, 8, 10, 12, 13].map((tick) => {
                const tx = 334 + (tick / MAX_COUNT) * 282;
                return (
                  <g key={tick}>
                    <line
                      x1={tx}
                      y1="70"
                      x2={tx}
                      y2="328"
                      stroke={tick === 0 ? '#334155' : '#e2e8f0'}
                      strokeWidth={tick === 0 ? 1.5 : 1}
                      strokeDasharray={tick === 0 ? undefined : '2 3'}
                    />
                    <text
                      x={tx}
                      y="343"
                      textAnchor="middle"
                      fill={tick === 0 ? '#0f172a' : '#64748b'}
                      fontSize="10.5"
                      fontWeight={tick === 0 ? '800' : '600'}
                      style={{ fontVariantNumeric: 'tabular-nums' }}
                    >
                      {tick}
                    </text>
                  </g>
                );
              })}

              {TV_CATEGORIES.map((cat, idx) => {
                const rowY = 74 + idx * 50;
                const isMatched = activeQuery ? activeQuery.matchIds.includes(cat.id) : true;
                const isBoundary = Boolean(activeQuery && activeQuery.boundary === cat.id);
                const dimmed = Boolean(activeQuery && !isMatched && !isBoundary);
                const barW = (cat.count / MAX_COUNT) * 282;

                const rowFill = isBoundary
                  ? '#fffbeb'
                  : activeQuery && isMatched
                    ? '#f0fdfa'
                    : idx % 2 === 0
                      ? '#f8fafc'
                      : '#ffffff';
                const rowStroke = isBoundary
                  ? '#d97706'
                  : activeQuery && isMatched
                    ? '#0d9488'
                    : '#e2e8f0';

                return (
                  <g key={cat.id} opacity={dimmed ? 0.42 : 1}>
                    <rect
                      x="22"
                      y={rowY}
                      width="716"
                      height="42"
                      rx="8"
                      fill={rowFill}
                      stroke={rowStroke}
                      strokeWidth={isBoundary || (activeQuery && isMatched) ? 1.75 : 1}
                      strokeDasharray={isBoundary ? '6 4' : undefined}
                    />

                    <rect
                      x="32"
                      y={rowY + 9}
                      width="80"
                      height="24"
                      rx="12"
                      fill={cat.tint}
                      stroke={isBoundary ? '#d97706' : cat.color}
                      strokeWidth="1.25"
                    />
                    <circle cx="46" cy={rowY + 21} r="4" fill={cat.color} />
                    <text
                      x="78"
                      y={rowY + 25}
                      textAnchor="middle"
                      fill="#0f172a"
                      fontSize="12"
                      fontWeight="700"
                    >
                      {cat.label}
                    </text>

                    <TallyMarks
                      count={cat.count}
                      x={132}
                      y={rowY + 13}
                      color={activeQuery && isMatched ? '#0f766e' : cat.color}
                    />

                    <text
                      x="288"
                      y={rowY + 26}
                      textAnchor="middle"
                      fill={isBoundary ? '#92400e' : activeQuery && isMatched ? '#0f766e' : '#0f172a'}
                      fontSize="15"
                      fontWeight="800"
                      style={{ fontVariantNumeric: 'tabular-nums' }}
                    >
                      {cat.count}
                    </text>

                    <rect
                      x="334"
                      y={rowY + 9}
                      width={barW}
                      height="24"
                      rx="5"
                      fill={
                        isBoundary
                          ? '#fde68a'
                          : activeQuery && isMatched
                            ? '#0d9488'
                            : cat.color
                      }
                      stroke={isBoundary ? '#d97706' : 'none'}
                      strokeWidth={isBoundary ? 1.25 : 0}
                      strokeDasharray={isBoundary ? '4 2' : undefined}
                    />
                    <text
                      x={334 + barW + 7}
                      y={rowY + 25.5}
                      fill={isBoundary ? '#92400e' : '#0f172a'}
                      fontSize="12"
                      fontWeight="700"
                      style={{ fontVariantNumeric: 'tabular-nums' }}
                    >
                      {cat.count}
                    </text>

                    {/* Status Badge */}
                    {activeQuery && isMatched && (
                      <g transform={`translate(648, ${rowY + 10})`}>
                        <rect
                          x="0"
                          y="0"
                          width="80"
                          height="22"
                          rx="11"
                          fill="#d1fae5"
                          stroke="#10b981"
                          strokeWidth="1"
                        />
                        <text
                          x="40"
                          y="14.8"
                          textAnchor="middle"
                          fill="#065f46"
                          fontSize="10.5"
                          fontWeight="700"
                        >
                          ✓ Included
                        </text>
                      </g>
                    )}
                    {isBoundary && (
                      <g transform={`translate(648, ${rowY + 10})`}>
                        <rect
                          x="0"
                          y="0"
                          width="80"
                          height="22"
                          rx="11"
                          fill="#fef3c7"
                          stroke="#d97706"
                          strokeWidth="1.2"
                          strokeDasharray="3 2"
                        />
                        <text
                          x="40"
                          y="14.8"
                          textAnchor="middle"
                          fill="#92400e"
                          fontSize="10.5"
                          fontWeight="800"
                        >
                          Excluded
                        </text>
                      </g>
                    )}
                    {dimmed && (
                      <text
                        x="688"
                        y={rowY + 25}
                        textAnchor="middle"
                        fill="#94a3b8"
                        fontSize="12"
                        fontWeight="700"
                      >
                        —
                      </text>
                    )}
                    {!activeQuery && (
                      <text
                        x="688"
                        y={rowY + 25}
                        textAnchor="middle"
                        fill="#94a3b8"
                        fontSize="11"
                        fontWeight="600"
                      >
                        All
                      </text>
                    )}
                  </g>
                );
              })}

              {/* Summary Footer Strip */}
              <rect
                x="22"
                y="354"
                width="716"
                height="32"
                rx="8"
                fill="#f8fafc"
                stroke="#e2e8f0"
                strokeWidth="1"
              />
              <text
                x="36"
                y="374.5"
                fill="#0f172a"
                fontSize="12.5"
                fontWeight="800"
                style={{ fontVariantNumeric: 'tabular-nums' }}
              >
                Total = {TOTAL_CARDS} / {TOTAL_CARDS}
              </text>
              <text
                x="724"
                y="374.5"
                textAnchor="end"
                fill={activeQuery ? '#0f766e' : '#64748b'}
                fontSize="12"
                fontWeight="700"
                style={{ fontVariantNumeric: 'tabular-nums' }}
              >
                {activeQuery
                  ? cmpGap !== null
                    ? `½ hr (9) − 2 hr (3) = ${cmpGap} more`
                    : `${TV_CATEGORIES.filter((c) => activeQuery.matchIds.includes(c.id))
                        .map((c) => c.count)
                        .join(' + ')} = ${matchedTotal} friends`
                  : '9 + 13 + 7 + 3 + 3 = 35 friends'}
              </text>
            </g>
          )}
        </svg>
      </Scene>

      {/* Controls Row (consistent min-height across modes for zero layout shift) */}
      <div className="flex min-h-[2.25rem] flex-wrap items-center justify-center gap-2">
        {mode === 'sort' ? (
          <>
            <Pill onClick={handleNextCard} disabled={remainingCount === 0}>
              <span className="inline-flex items-center gap-1.5">
                <Play className="h-3 w-3" aria-hidden="true" />
                +1 Next Card
              </span>
            </Pill>
            <Pill active={remainingCount > 0} onClick={handleAutoSortAll} disabled={remainingCount === 0}>
              <span className="inline-flex items-center gap-1.5">
                <FastForward className="h-3 w-3" aria-hidden="true" />
                Auto-Sort All
              </span>
            </Pill>
            <Pill onClick={handleResetSort} disabled={sortedTotal === 0}>
              <span className="inline-flex items-center gap-1.5">
                <RotateCcw className="h-3 w-3" aria-hidden="true" />
                Reset
              </span>
            </Pill>
          </>
        ) : (
          <>
            {TV_QUERIES.map((q) => (
              <Pill
                key={q.id}
                active={activeQueryId === q.id}
                onClick={() => setActiveQueryId(q.id)}
              >
                {q.label}
              </Pill>
            ))}
            <Pill onClick={() => setActiveQueryId(null)} disabled={!activeQueryId}>
              <span className="inline-flex items-center gap-1">
                <X className="h-3 w-3" aria-hidden="true" />
                Clear
              </span>
            </Pill>
          </>
        )}
      </div>

      {/* Reserved Feedback Slot (zero layout shift) */}
      <div className="mt-2 flex min-h-[2.25rem] items-center justify-center">
        {activeTip && (
          <CoachTip tone={activeTip.tone} title={activeTip.title}>
            {activeTip.text}
          </CoachTip>
        )}
      </div>
    </LabShell>
  );
}
