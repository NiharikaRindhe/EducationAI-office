import { useMemo, useRef, useState } from 'react';
import { LabShell, Pill, Scene } from '../Chapter01/sims/MathUI';
import { CH04_DATASETS } from './ch04Configs';

const PRESET_IDS = ['sweets', 'shoeSizes', 'transport'];

function buildInitialStream(datasetId) {
  const ds = CH04_DATASETS[datasetId];
  const entries = [];
  const maxCount = Math.max(...ds.items.map((it) => it.count));
  // Interleave categories cleanly so raw list looks unordered like real survey notes
  for (let round = 0; round < maxCount; round += 1) {
    ds.items.forEach((item) => {
      if (round < item.count) {
        entries.push({ uid: `${item.id}-${round}`, catId: item.id, label: item.label, color: item.color });
      }
    });
  }
  return entries;
}

function TallyMarks({ count }) {
  if (count === 0) {
    return <span className="text-xs font-medium text-slate-400 italic">0 (none)</span>;
  }
  const bundles = Math.floor(count / 5);
  const rem = count % 5;
  const totalWidth = bundles * 38 + (rem > 0 ? rem * 7 + 4 : 0);

  return (
    <svg
      width={Math.max(24, totalWidth)}
      height={26}
      viewBox={`0 0 ${Math.max(24, totalWidth)} 26`}
      aria-label={`${count} tally marks`}
      className="shrink-0 overflow-visible"
    >
      {Array.from({ length: bundles }, (_, bIdx) => {
        const bx = bIdx * 38;
        return (
          <g key={bIdx} transform={`translate(${bx}, 3)`}>
            {[0, 7, 14, 21].map((lx) => (
              <line key={lx} x1={lx + 2} y1={1} x2={lx + 2} y2={19} stroke="#0f172a" strokeWidth="2.1" strokeLinecap="round" />
            ))}
            <line x1={0} y1={17} x2={26} y2={3} stroke="#d97706" strokeWidth="2.3" strokeLinecap="round" />
          </g>
        );
      })}
      {rem > 0 && (
        <g transform={`translate(${bundles * 38}, 3)`}>
          {Array.from({ length: rem }, (_, rIdx) => (
            <line
              key={rIdx}
              x1={rIdx * 7 + 2}
              y1={1}
              x2={rIdx * 7 + 2}
              y2={19}
              stroke="#0f172a"
              strokeWidth="2.1"
              strokeLinecap="round"
            />
          ))}
        </g>
      )}
    </svg>
  );
}

export default function S01TallyFrequencySim() {
  const [datasetId, setDatasetId] = useState('sweets');
  const [stream, setStream] = useState(() => buildInitialStream('sweets'));
  const [sortByFreq, setSortByFreq] = useState(false);
  const uidCounterRef = useRef(0);

  const dataset = CH04_DATASETS[datasetId];

  const handleSelectDataset = (nextId) => {
    setDatasetId(nextId);
    setStream(buildInitialStream(nextId));
  };

  const handleAddObservation = (item) => {
    uidCounterRef.current += 1;
    const nextUid = `${item.id}-u${uidCounterRef.current}`;
    setStream((prev) => [
      ...prev,
      { uid: nextUid, catId: item.id, label: item.label, color: item.color },
    ]);
  };

  const handleRemoveLastOfCategory = (catId) => {
    setStream((prev) => {
      const idx = [...prev].reverse().findIndex((entry) => entry.catId === catId);
      if (idx === -1) return prev;
      const targetIndex = prev.length - 1 - idx;
      return prev.filter((_, i) => i !== targetIndex);
    });
  };

  const handleRemoveAt = (uid) => {
    setStream((prev) => prev.filter((entry) => entry.uid !== uid));
  };

  const rows = useMemo(() => {
    const counts = new Map(dataset.items.map((it) => [it.id, 0]));
    stream.forEach((entry) => {
      counts.set(entry.catId, (counts.get(entry.catId) || 0) + 1);
    });
    const list = dataset.items.map((it) => ({
      ...it,
      count: counts.get(it.id) || 0,
    }));
    if (sortByFreq) {
      return [...list].sort((a, b) => b.count - a.count || a.label.localeCompare(b.label));
    }
    return list;
  }, [dataset.items, stream, sortByFreq]);

  const maxFreq = Math.max(1, ...rows.map((r) => r.count));
  const winners = rows.filter((r) => r.count === maxFreq && maxFreq > 0);
  const totalCount = stream.length;

  return (
    <LabShell
      question="How does organizing unordered observations into 5-stroke tally bundles reveal frequencies and totals immediately?"
      note={
        winners.length > 1
          ? `Tie for highest frequency: ${winners.map((w) => w.label).join(' & ')} (${maxFreq} each). Total observations N = ${totalCount}.`
          : `Most common: ${winners[0]?.label ?? 'None'} (${winners[0]?.count ?? 0}). Sum of all frequencies strictly equals raw observation count (Total = ${totalCount}).`
      }
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2">
          {PRESET_IDS.map((id) => (
            <Pill key={id} active={datasetId === id} onClick={() => handleSelectDataset(id)}>
              {CH04_DATASETS[id].label}
            </Pill>
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Pill active={sortByFreq} onClick={() => setSortByFreq((s) => !s)}>
            {sortByFreq ? 'Sorted: Highest First' : 'Sort by Frequency'}
          </Pill>
        </div>
      </div>

      {/* Compact Unordered Raw Observation Stream */}
      <div className="border-y border-slate-100 py-2.5">
        <div className="mb-2 flex items-center justify-between gap-2 text-xs font-semibold text-slate-600">
          <span>Unordered Raw Observations (N = {totalCount}) — tap any entry to remove it</span>
          <span className="font-mono text-amber-700">Total = {totalCount}</span>
        </div>
        {stream.length === 0 ? (
          <div className="py-2 text-center text-xs text-slate-400">
            No observations left. Tap + in the table below to record data.
          </div>
        ) : (
          <div className="flex max-h-24 flex-wrap gap-1.5 overflow-y-auto pr-1">
            {stream.map((entry) => (
              <button
                key={entry.uid}
                type="button"
                onClick={() => handleRemoveAt(entry.uid)}
                title="Remove this observation"
                className="inline-flex cursor-pointer items-center gap-1 rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-700 transition hover:bg-rose-50 hover:text-rose-700"
              >
                <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: entry.color }} />
                {entry.label}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Organised Tally & Frequency Table */}
      <Scene className="py-1">
        <table className="w-full min-w-[460px] border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-slate-200 text-xs uppercase tracking-wider text-slate-500">
              <th className="pb-2 font-semibold">Category</th>
              <th className="pb-2 font-semibold">Tally Marks (Groups of 5)</th>
              <th className="pb-2 font-semibold text-right">Frequency</th>
              <th className="pb-2 pl-4 font-semibold text-right">Record</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {rows.map((row) => {
              const isWinner = row.count === maxFreq && maxFreq > 0;
              return (
                <tr key={row.id} className={isWinner ? 'bg-amber-50/60' : ''}>
                  <td className="py-2.5 pr-3">
                    <div className="flex items-center gap-2 font-semibold text-slate-800">
                      <span className="h-2.5 w-2.5 shrink-0 rounded-full" style={{ backgroundColor: row.color }} />
                      <span>{row.label}</span>
                      {isWinner && (
                        <span className="rounded bg-amber-100 px-1.5 py-0.5 text-[10px] font-bold text-amber-800">
                          {winners.length > 1 ? 'TIE MAX' : 'MAX'}
                        </span>
                      )}
                    </div>
                  </td>
                  <td className="py-2.5 pr-3">
                    <TallyMarks count={row.count} />
                  </td>
                  <td className="py-2.5 text-right font-mono text-base font-bold text-slate-900">
                    {row.count}
                  </td>
                  <td className="py-2.5 pl-4 text-right">
                    <div className="inline-flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => handleRemoveLastOfCategory(row.id)}
                        disabled={row.count === 0}
                        aria-label={`Remove one ${row.label}`}
                        className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-lg bg-slate-100 text-sm font-bold text-slate-700 hover:bg-slate-200 disabled:opacity-35"
                      >
                        −
                      </button>
                      <button
                        type="button"
                        onClick={() => handleAddObservation(row)}
                        aria-label={`Add one ${row.label}`}
                        className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-lg bg-slate-100 text-sm font-bold text-slate-700 hover:bg-amber-100 hover:text-amber-900"
                      >
                        +
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
          <tfoot>
            <tr className="border-t-2 border-slate-200 bg-slate-50/80 font-bold text-slate-900">
              <td className="py-2.5 pl-1">Total ({dataset.unit})</td>
              <td className="py-2.5 text-xs font-medium text-slate-500">
                5-stroke bundles make counting instant
              </td>
              <td className="py-2.5 text-right font-mono text-base text-amber-700">{totalCount}</td>
              <td className="py-2.5" />
            </tr>
          </tfoot>
        </table>
      </Scene>
    </LabShell>
  );
}
