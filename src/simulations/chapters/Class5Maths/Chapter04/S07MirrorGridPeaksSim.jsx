import { useMemo, useState } from 'react';
import { LabShell, Scene } from '../../Class6Maths/Chapter01/sims/MathUI';
import { ActionBtn, Chip, HintCard, TabRow } from '../Chapter03/Ch03Art';
import { GRID_PRESETS, PALINDROMES_100_200, PEAKS, fmtIndian, isPalindromeNumber } from './ch04Configs';

const TABS = [
  { id: 'mirror', label: 'Mirror Fold' },
  { id: 'grid', label: '3×3 Arrow Grid' },
  { id: 'peaks', label: 'Peak Bars' },
  { id: 'year', label: 'Year Timeline' },
];

function MirrorTab() {
  const [text, setText] = useState('363');
  const [folded, setFolded] = useState(false);
  const [shelf, setShelf] = useState(false);
  const check = isPalindromeNumber(text);
  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap justify-center gap-2">
        {['22', '363', '404', '8558', '100'].map((n) => (
          <ActionBtn key={n} tone={text === n ? 'teal' : 'white'} onClick={() => { setText(n); setFolded(false); }}>{n}</ActionBtn>
        ))}
      </div>
      <Scene>
        <div className="flex items-center justify-center gap-2 p-6">
          {text.split('').map((d, i) => (
            <div key={`${d}-${i}`} className="flex h-14 w-12 items-center justify-center rounded-lg bg-white text-2xl font-black shadow-sm border border-slate-200">
              {folded ? text.split('').reverse()[i] : d}
            </div>
          ))}
        </div>
      </Scene>
      <div className="flex flex-wrap justify-center gap-2">
        <ActionBtn onClick={() => setFolded(true)}>Fold</ActionBtn>
        <ActionBtn tone="amber" onClick={() => setShelf((s) => !s)}>100–200 mirror shelf</ActionBtn>
        <ActionBtn tone="white" onClick={() => { setText('010'); setFolded(false); }}>Try 010</ActionBtn>
      </div>
      {folded ? <Chip>{check.ok ? 'MATCH!' : 'No match'} · {check.reason}</Chip> : null}
      {shelf ? <HintCard>Palindromes from 100 to 200: {PALINDROMES_100_200.join(', ')}.</HintCard> : null}
      <HintCard>A mirror number reads the same forwards and backwards. Ordinary whole numbers do not start with 0.</HintCard>
    </div>
  );
}

function GridTab() {
  const [pid, setPid] = useState('inc');
  const preset = GRID_PRESETS.find((p) => p.id === pid) || GRID_PRESETS[0];
  const [grid, setGrid] = useState(Array.from({ length: 3 }, () => [null, null, null]));
  const [pick, setPick] = useState(1);
  const [oops, setOops] = useState('');
  const used = new Set(grid.flat().filter(Boolean));

  function breaksRule(a, b, rule) {
    if (!a || !b) return false;
    return rule === 'inc' ? !(a < b) : !(a > b);
  }

  function place(r, c) {
    if (used.has(pick) && grid[r][c] !== pick) {
      setOops('That tile is already on the board.');
      return;
    }
    const next = grid.map((row) => [...row]);
    next[r][c] = pick;
    if (c > 0 && breaksRule(next[r][c - 1], pick, preset.h[r][c - 1])) {
      setOops(`Oops, Look! This row arrow is ${preset.h[r][c - 1]}. Try a ${preset.h[r][c - 1] === 'inc' ? 'larger' : 'smaller'} tile.`);
      return;
    }
    if (c < 2 && breaksRule(pick, next[r][c + 1], preset.h[r][c])) {
      setOops(`Oops, Look! This row arrow is ${preset.h[r][c]}. Try a ${preset.h[r][c] === 'inc' ? 'smaller' : 'larger'} tile.`);
      return;
    }
    if (r > 0 && breaksRule(next[r - 1][c], pick, preset.v[r - 1][c])) {
      setOops(`Oops, Look! This column arrow is ${preset.v[r - 1][c]}. Try a ${preset.v[r - 1][c] === 'inc' ? 'larger' : 'smaller'} tile.`);
      return;
    }
    if (r < 2 && breaksRule(pick, next[r + 1][c], preset.v[r][c])) {
      setOops(`Oops, Look! This column arrow is ${preset.v[r][c]}. Try a ${preset.v[r][c] === 'inc' ? 'smaller' : 'larger'} tile.`);
      return;
    }
    setGrid(next);
    setOops('');
  }

  function checkAll() {
    for (let r = 0; r < 3; r += 1) {
      for (let c = 0; c < 2; c += 1) {
        const a = grid[r][c];
        const b = grid[r][c + 1];
        if (!a || !b) return false;
        if (preset.h[r][c] === 'inc' && !(a < b)) return false;
        if (preset.h[r][c] === 'dec' && !(a > b)) return false;
      }
    }
    for (let r = 0; r < 2; r += 1) {
      for (let c = 0; c < 3; c += 1) {
        const a = grid[r][c];
        const b = grid[r + 1][c];
        if (!a || !b) return false;
        if (preset.v[r][c] === 'inc' && !(a < b)) return false;
        if (preset.v[r][c] === 'dec' && !(a > b)) return false;
      }
    }
    return used.size === 9;
  }

  const solved = checkAll();

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap justify-center gap-2">
        {GRID_PRESETS.map((p) => (
          <ActionBtn key={p.id} tone={pid === p.id ? 'teal' : 'white'} onClick={() => { setPid(p.id); setGrid(Array.from({ length: 3 }, () => [null, null, null])); setOops(''); }}>
            {p.label}
          </ActionBtn>
        ))}
      </div>
      <div className="flex flex-wrap justify-center gap-1">
        {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => (
          <ActionBtn key={n} tone={pick === n ? 'amber' : 'white'} disabled={used.has(n)} onClick={() => setPick(n)}>{n}</ActionBtn>
        ))}
      </div>
      <Scene>
        <div className="flex flex-col items-center gap-1 p-4">
          {grid.map((row, r) => (
            <div key={r} className="flex items-center gap-1">
              {row.map((cell, c) => (
                <div key={`${r}-${c}`} className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => place(r, c)}
                    className="flex h-14 w-14 items-center justify-center rounded-xl border border-slate-300 bg-white text-xl font-black"
                  >
                    {cell || ''}
                  </button>
                  {c < 2 ? <span className="w-8 text-center text-[10px] font-black uppercase text-teal-800">{preset.h[r][c]}</span> : null}
                </div>
              ))}
            </div>
          ))}
          <div className="mt-1 flex gap-8 text-[10px] font-black uppercase text-amber-800">
            {preset.v[0].map((rule, c) => <span key={c}>col {c + 1}: {preset.v[0][c]} then {preset.v[1][c]}</span>)}
          </div>
        </div>
      </Scene>
      <div className="flex flex-wrap justify-center gap-2">
        <ActionBtn tone="white" onClick={() => setGrid(preset.solution)}>Show one solution</ActionBtn>
        <ActionBtn tone="white" onClick={() => setGrid(Array.from({ length: 3 }, () => [null, null, null]))}>Clear</ActionBtn>
      </div>
      {solved ? <Chip>Every neighbouring arrow is happy!</Chip> : null}
      <HintCard tone={oops ? 'rose' : 'slate'}>{oops || 'Use 1–9 once each. Check every neighbouring arrow, not just the row ends.'}</HintCard>
    </div>
  );
}

function PeaksTab() {
  const [picked, setPicked] = useState(['Everest', 'Elbrus']);
  const [sorted, setSorted] = useState(false);
  const list = sorted ? [...PEAKS].sort((a, b) => b.height - a.height) : PEAKS;
  const a = PEAKS.find((p) => p.name === picked[0]);
  const b = PEAKS.find((p) => p.name === picked[1]);
  const gap = a && b ? Math.abs(a.height - b.height) : null;
  const max = 8848;

  function tap(name) {
    setPicked((prev) => {
      if (prev.includes(name)) return prev.filter((n) => n !== name);
      if (prev.length >= 2) return [name];
      return [...prev, name];
    });
  }

  return (
    <div className="flex flex-col gap-3">
      <Scene>
        <div className="flex items-end justify-center gap-2 p-4">
          {list.map((p) => (
            <button key={p.name} type="button" onClick={() => tap(p.name)} className="flex w-12 flex-col items-center">
              <div
                className={`w-8 rounded-t ${picked.includes(p.name) ? 'bg-teal-700' : 'bg-slate-400'}`}
                style={{ height: `${(p.height / max) * 160}px` }}
              />
              <span className="mt-1 text-[9px] font-bold leading-tight">{p.name}</span>
            </button>
          ))}
        </div>
        <p className="pb-2 text-center text-[11px] font-bold text-slate-500">All bars start at 0 m. Textbook heights, not live rankings.</p>
      </Scene>
      <ActionBtn tone="white" onClick={() => setSorted((s) => !s)}>{sorted ? 'Book order' : 'Sort tall to short'}</ActionBtn>
      {gap != null ? <Chip>{picked[0]} vs {picked[1]} = {fmtIndian(gap)} m</Chip> : <Chip>Tap two peaks</Chip>}
      <HintCard>Everest 8,848 m − Elbrus 5,642 m = 3,206 m. Elbrus vs Kanchenjunga = 2,944 m.</HintCard>
    </div>
  );
}

function YearTab() {
  const [year, setYear] = useState(2013);
  return (
    <div className="flex flex-col gap-3">
      <Scene>
        <div className="p-6 text-center">
          <p className="text-sm font-bold text-slate-500">Simplified year model</p>
          <p className="font-mono text-4xl font-black text-teal-800">{year}</p>
        </div>
      </Scene>
      <div className="flex flex-wrap justify-center gap-2">
        <ActionBtn onClick={() => setYear((y) => y - 1)}>Back 1 year</ActionBtn>
        <ActionBtn tone="amber" onClick={() => setYear(2013 - 20)}>Jump back 20 years from 2013</ActionBtn>
        <ActionBtn tone="white" onClick={() => setYear(2022)}>Go to 2022</ActionBtn>
        <ActionBtn tone="white" onClick={() => setYear(2013)}>Reset to 2013</ActionBtn>
      </div>
      <Chip>2013 vs 2022 = 9 years</Chip>
      <HintCard>2013 − 20 = 1993 is quick year maths. A real birth year depends on whether the birthday already passed.</HintCard>
    </div>
  );
}

export default function S07MirrorGridPeaksSim() {
  const [tab, setTab] = useState('mirror');
  const question = useMemo(() => {
    if (tab === 'grid') return 'Can you place 1–9 so every arrow’s increasing or decreasing rule stays true?';
    if (tab === 'peaks') return 'From the same 0 m ground, how much taller is Everest than Elbrus?';
    if (tab === 'year') return 'If someone was 20 in 2013, which year does the simple year model give?';
    return 'Does this number read the same after you fold it like a butterfly?';
  }, [tab]);

  return (
    <LabShell question={question} note="Mirror numbers fold cleanly, grids obey every arrow, and mountain bars share one zero baseline.">
      <TabRow tabs={TABS} value={tab} onChange={setTab} />
      {tab === 'mirror' ? <MirrorTab /> : null}
      {tab === 'grid' ? <GridTab /> : null}
      {tab === 'peaks' ? <PeaksTab /> : null}
      {tab === 'year' ? <YearTab /> : null}
    </LabShell>
  );
}
