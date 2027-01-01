import { useMemo, useState } from 'react';
import { Check, X } from 'lucide-react';
import { LabShell, Pill, Scene } from '../../Class6Maths/Chapter01/sims/MathUI';
import { CoachTip } from './Ch15Art';
import { P187_CHILDREN, P187_STATEMENTS } from './ch15Configs';

const MODES = [
  { id: 'and', label: 'AND / All-Some-None' },
  { id: 'half', label: 'More Than Half' },
  { id: 'tf', label: 'True / False' },
];

const ATTRS = [
  { key: 'cap', label: 'Cap', short: 'Cap', lit: 'border-amber-400 bg-amber-100 text-amber-900' },
  { key: 'glasses', label: 'Glasses', short: 'Gl', lit: 'border-indigo-400 bg-indigo-100 text-indigo-900' },
  { key: 'book', label: 'Book', short: 'Bk', lit: 'border-emerald-400 bg-emerald-100 text-emerald-900' },
  { key: 'backpack', label: 'Backpack', short: 'Bag', lit: 'border-orange-400 bg-orange-100 text-orange-900' },
];

const ATTR_BY_KEY = Object.fromEntries(ATTRS.map((a) => [a.key, a]));

const BACK_ROW = P187_CHILDREN.filter((c) => c.row === 'Back');
const FRONT_ROW = P187_CHILDREN.filter((c) => c.row === 'Front');

function TokenCard({ child, state }) {
  const isGirl = child.group === 'G';
  const wrapClass =
    state === 'match'
      ? 'border-emerald-600 bg-emerald-50/80 ring-2 ring-emerald-500/35 shadow-xs opacity-100'
      : state === 'dim'
      ? 'border-slate-200 bg-white opacity-35'
      : state === 'excluded'
      ? 'border-dashed border-slate-300 bg-slate-50 opacity-25'
      : 'border-slate-200 bg-white opacity-100';

  return (
    <div
      className={`flex flex-col gap-1 rounded-xl border p-1.5 transition-[opacity,border-color,background-color,box-shadow] duration-150 ${wrapClass}`}
      aria-label={`${child.id} ${isGirl ? 'Girl' : 'Boy'}`}
    >
      <div className="flex items-center justify-between gap-1">
        <span className="font-mono text-[10px] font-bold leading-none text-slate-800">
          {child.id}
        </span>
        <span
          className={`inline-flex h-4 min-w-[1.25rem] items-center justify-center rounded-full border px-1 text-[9px] font-bold leading-none ${
            state === 'excluded'
              ? 'border-slate-300 bg-slate-100 text-slate-500'
              : isGirl
              ? 'border-rose-200 bg-rose-50 text-rose-800'
              : 'border-sky-200 bg-sky-50 text-sky-800'
          }`}
        >
          {state === 'excluded' ? 'out' : child.group}
        </span>
      </div>
      <div className="grid grid-cols-2 gap-0.5">
        {ATTRS.map((attr) => {
          const on = Boolean(child[attr.key]);
          return (
            <span
              key={attr.key}
              title={on ? attr.label : `No ${attr.label}`}
              className={`flex h-[18px] items-center justify-center rounded border text-[9px] font-bold leading-none ${
                on
                  ? attr.lit
                  : 'border-slate-100 bg-slate-50 text-slate-300'
              }`}
            >
              {on ? attr.short : '–'}
            </span>
          );
        })}
      </div>
    </div>
  );
}

function HalfBalanceSvg({ count, total, doubled, isMoreThanHalf, labelName }) {
  const trackX = 24;
  const trackY = 24;
  const trackW = 436;
  const trackH = 22;
  const halfMark = total / 2;
  const fillW = Math.max(0, Math.min(trackW, (count / total) * trackW));
  const halfX = trackX + (halfMark / total) * trackW;
  const fillColor = isMoreThanHalf ? '#059669' : '#d97706';
  const symbol = doubled > total ? '>' : doubled === total ? '=' : '<';
  const halfText = Number.isInteger(halfMark) ? `${halfMark}` : `${halfMark}`;

  return (
    <svg
      viewBox="0 0 640 68"
      className="h-[64px] w-full max-w-[640px] select-none"
      role="img"
      aria-label={`${labelName}: ${count} of ${total}. 2 times ${count} equals ${doubled}, ${isMoreThanHalf ? 'greater than' : 'not greater than'} ${total}.`}
    >
      <text
        x={halfX}
        y={14}
        textAnchor="middle"
        className="fill-slate-700 font-mono text-[11px] font-bold"
      >
        Half = {halfText}
      </text>

      <rect
        x={trackX}
        y={trackY}
        width={trackW}
        height={trackH}
        rx={11}
        fill="#e2e8f0"
      />
      <rect
        x={trackX}
        y={trackY}
        width={fillW}
        height={trackH}
        rx={11}
        fill={fillColor}
      />

      <line
        x1={halfX}
        y1={trackY - 5}
        x2={halfX}
        y2={trackY + trackH + 5}
        stroke="#0f172a"
        strokeWidth="2.5"
        strokeDasharray="5 3"
      />

      <text x={trackX} y={60} textAnchor="start" className="fill-slate-500 font-mono text-[10px] font-semibold">
        0
      </text>
      <text
        x={trackX + Math.max(22, Math.min(trackW - 22, fillW))}
        y={60}
        textAnchor="middle"
        fill={fillColor}
        className="font-mono text-[10px] font-bold"
      >
        {labelName}: {count}
      </text>
      <text
        x={trackX + trackW}
        y={60}
        textAnchor="end"
        className="fill-slate-500 font-mono text-[10px] font-semibold"
      >
        {total}
      </text>

      <rect
        x={476}
        y={12}
        width={148}
        height={44}
        rx={12}
        fill={isMoreThanHalf ? '#ecfdf5' : '#fffbeb'}
        stroke={isMoreThanHalf ? '#10b981' : '#f59e0b'}
        strokeWidth="1.5"
      />
      <text
        x={550}
        y={31}
        textAnchor="middle"
        className="fill-slate-800 font-mono text-[11px] font-bold"
      >
        2×{count} = {doubled} {symbol} {total}
      </text>
      <text
        x={550}
        y={47}
        textAnchor="middle"
        fill={isMoreThanHalf ? '#047857' : '#b45309'}
        className="font-sans text-[11px] font-extrabold tracking-wide"
      >
        {isMoreThanHalf ? 'TRUE (> half)' : doubled === total ? 'FALSE (exact half)' : 'FALSE (≤ half)'}
      </text>
    </svg>
  );
}

export default function S05AttributeLogicSim() {
  const [mode, setMode] = useState('and');

  // Mode 1: AND / All-Some-None
  const [groupFilter, setGroupFilter] = useState(null); // null | 'G' | 'B'
  const [attrFilters, setAttrFilters] = useState([]); // keys from ATTRS

  // Mode 2: More Than Half
  const [halfAttr, setHalfAttr] = useState('glasses');
  const [groupMode, setGroupMode] = useState('full17'); // 'full17' | 'even16' | 'exactHalf16'

  // Mode 3: True / False
  const [stmtIndex, setStmtIndex] = useState(0);
  const [answers, setAnswers] = useState({}); // { [id]: { picked, correct, result } }

  const toggleGroup = (g) => {
    setGroupFilter((prev) => (prev === g ? null : g));
  };

  const toggleAttr = (key) => {
    setAttrFilters((prev) =>
      prev.includes(key) ? prev.filter((k) => k !== key) : [...prev, key]
    );
  };

  const clearFilters = () => {
    setGroupFilter(null);
    setAttrFilters([]);
  };

  // Mode 1 calculations
  const andCalc = useMemo(() => {
    const scopeList = groupFilter
      ? P187_CHILDREN.filter((c) => c.group === groupFilter)
      : P187_CHILDREN;
    const matched = scopeList.filter((c) => attrFilters.every((k) => c[k]));
    const matchIds = new Set(matched.map((c) => c.id));
    const scopeTotal = scopeList.length;
    const matchCount = matched.length;
    const quantifier =
      matchCount === 0
        ? 'None'
        : matchCount === scopeTotal && scopeTotal > 0
        ? 'All'
        : 'Some';
    const individualCounts = attrFilters.map((k) => ({
      key: k,
      label: ATTR_BY_KEY[k].label,
      count: scopeList.filter((c) => c[k]).length,
    }));
    const hasFilter = Boolean(groupFilter) || attrFilters.length > 0;
    return { scopeTotal, matchCount, matchIds, quantifier, individualCounts, hasFilter };
  }, [groupFilter, attrFilters]);

  // Mode 2 calculations
  const halfCalc = useMemo(() => {
    const isFull = groupMode === 'full17';
    const isExactDemo = groupMode === 'exactHalf16';
    const pool = isFull ? P187_CHILDREN : P187_CHILDREN.slice(0, 16);
    const poolIds = new Set(pool.map((c) => c.id));
    const matched = isExactDemo
      ? pool.filter((c) => c.group === 'G')
      : pool.filter((c) => c[halfAttr]);
    const matchIds = new Set(matched.map((c) => c.id));
    const total = pool.length;
    const count = matched.length;
    const doubled = 2 * count;
    const isMoreThanHalf = doubled > total;
    const labelName = isExactDemo ? 'Girls' : ATTR_BY_KEY[halfAttr].label;
    return { poolIds, matchIds, total, count, doubled, isMoreThanHalf, labelName, isExactDemo };
  }, [groupMode, halfAttr]);

  // Mode 3 calculations
  const activeStmt = P187_STATEMENTS[stmtIndex];
  const activeAnswer = answers[activeStmt.id] || null;
  const tfScore = useMemo(
    () => Object.values(answers).filter((a) => a.correct).length,
    [answers]
  );

  const handleJudge = (picked) => {
    const result = activeStmt.evaluate(P187_CHILDREN);
    setAnswers((prev) => ({
      ...prev,
      [activeStmt.id]: {
        picked,
        correct: picked === result.answer,
        result,
      },
    }));
  };

  // Token visual state
  const getTokenState = (child) => {
    if (mode === 'and') {
      if (!andCalc.hasFilter) return 'neutral';
      return andCalc.matchIds.has(child.id) ? 'match' : 'dim';
    }
    if (mode === 'half') {
      if (!halfCalc.poolIds.has(child.id)) return 'excluded';
      return halfCalc.matchIds.has(child.id) ? 'match' : 'dim';
    }
    // Mode 3: True / False
    if (!activeAnswer) return 'neutral';
    return activeAnswer.result.highlightIds.includes(child.id) ? 'match' : 'dim';
  };

  // Reserved CoachTip below <Scene>
  const tip = useMemo(() => {
    if (mode === 'and') {
      if (!andCalc.hasFilter) return null;
      const scopeWord =
        groupFilter === 'G' ? 'girls' : groupFilter === 'B' ? 'boys' : 'children';
      if (attrFilters.length >= 2) {
        const expr = andCalc.individualCounts.map((i) => i.label).join(' AND ');
        const sumParts = andCalc.individualCounts
          .map((i) => `${i.label} ${i.count}`)
          .join(' + ');
        const prefix = groupFilter ? `${groupFilter === 'G' ? 'Girls' : 'Boys'} · ` : '';
        return {
          tone: andCalc.matchCount === 0 ? 'oops' : 'aha',
          title: andCalc.quantifier,
          text: `${prefix}${expr} = ${andCalc.matchCount} (overlap ≠ ${sumParts}).`,
        };
      }
      if (attrFilters.length === 1) {
        const label = ATTR_BY_KEY[attrFilters[0]].label;
        return {
          tone: andCalc.quantifier === 'None' ? 'oops' : 'info',
          title: andCalc.quantifier,
          text: `${andCalc.matchCount} of ${andCalc.scopeTotal} ${scopeWord} have ${label}.`,
        };
      }
      return {
        tone: 'info',
        title: 'All',
        text: `Showing all ${andCalc.scopeTotal} ${scopeWord} (of 17).`,
      };
    }

    if (mode === 'half') {
      const { labelName, count, total, doubled, isMoreThanHalf } = halfCalc;
      if (isMoreThanHalf) {
        return {
          tone: 'aha',
          title: 'TRUE',
          text: `${labelName}: ${count} of ${total} → 2 × ${count} = ${doubled} > ${total}.`,
        };
      }
      if (doubled === total) {
        return {
          tone: 'oops',
          title: 'FALSE',
          text: `${labelName}: ${count} of ${total} → 2 × ${count} = ${doubled} = ${total} (exact half, NOT > ${total}).`,
        };
      }
      const needMore = total / 2;
      return {
        tone: 'oops',
        title: 'FALSE',
        text: `${labelName}: ${count} of ${total} → 2 × ${count} = ${doubled} ≤ ${total} (need > ${needMore}).`,
      };
    }

    if (mode === 'tf') {
      if (!activeAnswer) return null;
      const actualText = activeAnswer.result.answer ? 'TRUE' : 'FALSE';
      return activeAnswer.correct
        ? {
            tone: 'aha',
            title: 'Correct!',
            text: `${actualText} — ${activeAnswer.result.proof}`,
          }
        : {
            tone: 'oops',
            title: `Actually ${actualText}`,
            text: activeAnswer.result.proof,
          };
    }

    return null;
  }, [mode, andCalc, groupFilter, attrFilters, halfCalc, activeAnswer]);

  const quantifierTone =
    andCalc.quantifier === 'All'
      ? 'border-emerald-300 bg-emerald-50 text-emerald-900'
      : andCalc.quantifier === 'None'
      ? 'border-amber-300 bg-amber-50 text-amber-900'
      : 'border-teal-300 bg-teal-50 text-teal-900';

  return (
    <LabShell>
      {/* Mode Switcher */}
      <div className="flex flex-wrap items-center justify-center gap-1.5">
        {MODES.map((m) => (
          <Pill key={m.id} active={mode === m.id} onClick={() => setMode(m.id)}>
            {m.label}
          </Pill>
        ))}
      </div>

      {/* Reserved-height Mode Controls */}
      <div className="flex min-h-[2.75rem] flex-wrap items-center justify-center gap-1.5">
        {mode === 'and' && (
          <>
            <Pill active={groupFilter === 'G'} onClick={() => toggleGroup('G')}>
              Girl
            </Pill>
            <Pill active={groupFilter === 'B'} onClick={() => toggleGroup('B')}>
              Boy
            </Pill>
            <span className="mx-0.5 h-5 w-px bg-slate-200" aria-hidden="true" />
            {ATTRS.map((attr) => (
              <Pill
                key={attr.key}
                active={attrFilters.includes(attr.key)}
                onClick={() => toggleAttr(attr.key)}
              >
                {attr.label}
              </Pill>
            ))}
            <span className="mx-0.5 h-5 w-px bg-slate-200" aria-hidden="true" />
            <Pill onClick={clearFilters} disabled={!andCalc.hasFilter}>
              Clear
            </Pill>
          </>
        )}

        {mode === 'half' && (
          <>
            {ATTRS.map((attr) => (
              <Pill
                key={attr.key}
                active={groupMode !== 'exactHalf16' && halfAttr === attr.key}
                onClick={() => {
                  setHalfAttr(attr.key);
                  if (groupMode === 'exactHalf16') setGroupMode('even16');
                }}
              >
                {attr.label}
              </Pill>
            ))}
            <span className="mx-0.5 h-5 w-px bg-slate-200" aria-hidden="true" />
            <Pill
              active={groupMode === 'full17'}
              onClick={() => setGroupMode('full17')}
            >
              All 17
            </Pill>
            <Pill
              active={groupMode === 'even16'}
              onClick={() => setGroupMode('even16')}
            >
              First 16
            </Pill>
            <Pill
              active={groupMode === 'exactHalf16'}
              onClick={() => setGroupMode('exactHalf16')}
            >
              Exact 8 of 16
            </Pill>
          </>
        )}

        {mode === 'tf' && (
          <>
            <div className="flex flex-wrap items-center justify-center gap-1">
              {P187_STATEMENTS.map((stmt, i) => {
                const ans = answers[stmt.id];
                const isActive = i === stmtIndex;
                return (
                  <button
                    key={stmt.id}
                    type="button"
                    aria-label={`Statement ${i + 1}`}
                    onClick={() => setStmtIndex(i)}
                    className={`relative flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border font-mono text-xs font-bold transition-colors duration-150 ${
                      isActive
                        ? 'border-teal-700 bg-teal-700 text-white shadow-xs'
                        : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50'
                    }`}
                  >
                    {i + 1}
                    {ans && (
                      <span
                        className={`absolute -right-0.5 -top-0.5 flex h-3.5 w-3.5 items-center justify-center rounded-full border border-white ${
                          ans.correct ? 'bg-emerald-500' : 'bg-amber-500'
                        }`}
                      >
                        {ans.correct ? (
                          <Check className="h-2.5 w-2.5 text-white" strokeWidth={3} />
                        ) : (
                          <X className="h-2.5 w-2.5 text-white" strokeWidth={3} />
                        )}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
            <span className="mx-0.5 h-5 w-px bg-slate-200" aria-hidden="true" />
            <button
              type="button"
              onClick={() => handleJudge(true)}
              className={`cursor-pointer rounded-full border px-4 py-1.5 text-xs font-bold transition-colors duration-150 ${
                activeAnswer?.picked === true
                  ? activeAnswer.correct
                    ? 'border-emerald-700 bg-emerald-600 text-white'
                    : 'border-rose-700 bg-rose-600 text-white'
                  : 'border-emerald-300 bg-emerald-50 text-emerald-900 hover:bg-emerald-100'
              }`}
            >
              TRUE
            </button>
            <button
              type="button"
              onClick={() => handleJudge(false)}
              className={`cursor-pointer rounded-full border px-4 py-1.5 text-xs font-bold transition-colors duration-150 ${
                activeAnswer?.picked === false
                  ? activeAnswer.correct
                    ? 'border-emerald-700 bg-emerald-600 text-white'
                    : 'border-rose-700 bg-rose-600 text-white'
                  : 'border-rose-300 bg-rose-50 text-rose-900 hover:bg-rose-100'
              }`}
            >
              FALSE
            </button>
          </>
        )}
      </div>

      {/* Main Scene */}
      <Scene>
        {/* Top Live Stats & Legend Bar */}
        <div className="flex min-h-[2.5rem] flex-wrap items-center justify-between gap-2 border-b border-slate-200/80 bg-slate-50/75 px-3 py-1.5">
          <div className="flex flex-wrap items-center gap-1.5">
            {mode === 'and' && (
              <>
                <span className="rounded-full border border-slate-200 bg-white px-2.5 py-0.5 font-mono text-xs font-bold tabular-nums text-slate-800">
                  Match: {andCalc.matchCount} / {andCalc.scopeTotal}
                  {groupFilter ? ' (of 17)' : ''}
                </span>
                <span
                  className={`rounded-full border px-2.5 py-0.5 text-xs font-bold ${quantifierTone}`}
                >
                  {andCalc.quantifier}
                </span>
              </>
            )}

            {mode === 'half' && (
              <>
                <span className="rounded-full border border-slate-200 bg-white px-2.5 py-0.5 font-mono text-xs font-bold tabular-nums text-slate-800">
                  {halfCalc.labelName}: {halfCalc.count} / {halfCalc.total}
                </span>
                <span
                  className={`rounded-full border px-2.5 py-0.5 text-xs font-bold ${
                    halfCalc.isMoreThanHalf
                      ? 'border-emerald-300 bg-emerald-50 text-emerald-900'
                      : 'border-amber-300 bg-amber-50 text-amber-900'
                  }`}
                >
                  {halfCalc.isMoreThanHalf ? 'More than half' : 'Not more than half'}
                </span>
              </>
            )}

            {mode === 'tf' && (
              <>
                <span className="rounded-full border border-slate-200 bg-white px-2.5 py-0.5 font-mono text-xs font-bold tabular-nums text-slate-800">
                  Statement {stmtIndex + 1} / {P187_STATEMENTS.length}
                </span>
                <span className="rounded-full border border-teal-200 bg-teal-50 px-2.5 py-0.5 font-mono text-xs font-bold tabular-nums text-teal-900">
                  Score: {tfScore} / {P187_STATEMENTS.length}
                </span>
              </>
            )}
          </div>

          <span className="text-[11px] font-medium text-slate-500">
            G=Girl · B=Boy · Gl=Glasses · Bk=Book · Bag=Backpack
          </span>
        </div>

        {/* Fixed-Height Stage Strip inside Scene */}
        <div className="flex h-[76px] items-center justify-center border-b border-slate-100 bg-white px-3">
          {mode === 'and' && (
            <div className="flex flex-wrap items-center justify-center gap-1.5">
              {groupFilter && (
                <span
                  className={`rounded-full border px-2.5 py-1 text-xs font-bold ${
                    groupFilter === 'G'
                      ? 'border-rose-200 bg-rose-50 text-rose-800'
                      : 'border-sky-200 bg-sky-50 text-sky-800'
                  }`}
                >
                  {groupFilter === 'G' ? 'Girl (8)' : 'Boy (9)'}
                </span>
              )}
              {attrFilters.map((k, idx) => (
                <span key={k} className="inline-flex items-center gap-1.5">
                  {(idx > 0 || groupFilter) && (
                    <span className="text-[10px] font-extrabold tracking-wide text-slate-400">
                      AND
                    </span>
                  )}
                  <span className={`rounded-full border px-2.5 py-1 text-xs font-bold ${ATTR_BY_KEY[k].lit}`}>
                    {ATTR_BY_KEY[k].label} ({andCalc.individualCounts[idx].count})
                  </span>
                </span>
              ))}
              {!andCalc.hasFilter && (
                <span className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 font-mono text-xs font-semibold text-slate-600">
                  G: 8 · B: 9 · Cap: 10 · Gl: 7 · Bk: 14 · Bag: 4
                </span>
              )}
              {andCalc.hasFilter && (
                <span className="ml-1 font-mono text-xs font-extrabold text-teal-800">
                  = {andCalc.matchCount}
                </span>
              )}
            </div>
          )}

          {mode === 'half' && (
            <HalfBalanceSvg
              count={halfCalc.count}
              total={halfCalc.total}
              doubled={halfCalc.doubled}
              isMoreThanHalf={halfCalc.isMoreThanHalf}
              labelName={halfCalc.labelName}
            />
          )}

          {mode === 'tf' && (
            <div className="flex min-h-[3rem] w-full max-w-2xl items-center justify-center rounded-xl border border-slate-200 bg-slate-50/80 px-4 py-1.5 text-center text-xs font-semibold leading-snug text-slate-800 sm:text-sm">
              “{activeStmt.text}”
            </div>
          )}
        </div>

        {/* Fixed 17-Child Token Grid (B1–B9 Back, F1–F8 Front) */}
        <div className="flex flex-col gap-2.5 p-3">
          <div className="flex flex-col gap-1">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
              Back Row (9)
            </span>
            <div className="grid grid-cols-3 gap-1.5 sm:grid-cols-9">
              {BACK_ROW.map((child) => (
                <TokenCard key={child.id} child={child} state={getTokenState(child)} />
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-1">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
              Front Row (8)
            </span>
            <div className="mx-auto grid w-full grid-cols-3 gap-1.5 sm:w-[88.9%] sm:grid-cols-8">
              {FRONT_ROW.map((child) => (
                <TokenCard key={child.id} child={child} state={getTokenState(child)} />
              ))}
            </div>
          </div>
        </div>
      </Scene>

      {/* Reserved Feedback Slot (zero layout shift) */}
      <div className="min-h-[2.25rem] mt-2 flex items-center justify-center">
        {tip && (
          <CoachTip tone={tip.tone} title={tip.title}>
            {tip.text}
          </CoachTip>
        )}
      </div>
    </LabShell>
  );
}
