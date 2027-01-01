import { useMemo, useState } from 'react';
import { LabShell, Scene } from '../../Class6Maths/Chapter01/sims/MathUI';
import { ActionBtn, Chip, HintCard, TabRow } from '../Chapter03/Ch03Art';
import { LEVEL_PRESETS, PAIR_PRESETS, fmtIndian } from './ch04Configs';

const TABS = [
  { id: 'train', label: 'Slide Train' },
  { id: 'level', label: 'Level Towers' },
  { id: 'pair', label: 'Pair the Ends' },
];

function sumRange(start, len) {
  let s = 0;
  for (let i = 0; i < len; i += 1) s += start + i;
  return s;
}

function TrainTab() {
  const [len, setLen] = useState(3);
  const [start, setStart] = useState(1);
  const [oops, setOops] = useState('');
  const cars = Array.from({ length: len }, (_, i) => start + i);
  const sum = sumRange(start, len);
  const history = Array.from({ length: Math.min(start, 8) }, (_, i) => sumRange(Math.max(1, start - Math.min(start, 8) + 1) + i, len));
  const maxHist = Math.max(...history, 1);

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap justify-center gap-1.5">
        {[2, 3, 4, 5, 6].map((n) => (
          <ActionBtn key={n} tone={len === n ? 'teal' : 'white'} onClick={() => { setLen(n); setStart(1); setOops(''); }}>
            Window {n}
          </ActionBtn>
        ))}
      </div>
      <Scene>
        <div className="flex flex-col gap-3 p-4">
          <div className="flex flex-wrap items-center justify-center gap-2">
            {cars.map((n) => (
              <div key={n} className="flex h-14 w-14 items-center justify-center rounded-xl bg-sky-600 text-lg font-black text-white shadow-sm">
                {n}
              </div>
            ))}
          </div>
          <div className="flex items-end justify-center gap-2">
            {history.map((h, i) => (
              <div key={i} className="flex w-8 flex-col items-center">
                <div className="w-full rounded-t bg-amber-400" style={{ height: `${Math.max(12, (h / maxHist) * 96)}px` }} />
                <span className="text-[10px] font-bold text-slate-500">{h}</span>
              </div>
            ))}
          </div>
        </div>
      </Scene>
      <div className="flex flex-wrap justify-center gap-2">
        <ActionBtn disabled={start >= 12} onClick={() => { setStart((s) => s + 1); setOops(''); }}>Slide</ActionBtn>
        <ActionBtn tone="white" onClick={() => setOops(`Oops, Look! Every car grew by 1 — ${len} cars means +${len}!`)}>I think it grows by +1</ActionBtn>
        <ActionBtn tone="white" onClick={() => { setStart(1); setOops(''); }}>Replay</ActionBtn>
      </div>
      <div className="flex flex-wrap justify-center gap-2">
        <Chip>Sum: {sum}</Chip>
        <Chip color="#9a3412" bg="#ffedd5">Each slide adds +{len}</Chip>
      </div>
      <HintCard tone={oops ? 'rose' : 'slate'}>{oops || `Length ${len} starts at ${sumRange(1, len)}. Sliding once raises every carriage by 1, so the sum grows by ${len}.`}</HintCard>
    </div>
  );
}

function LevelTab() {
  const [pid, setPid] = useState('lv67');
  const preset = LEVEL_PRESETS.find((p) => p.id === pid) || LEVEL_PRESETS[0];
  const [towers, setTowers] = useState(preset.nums);
  const mid = preset.nums[Math.floor(preset.nums.length / 2)];
  const total = preset.nums.reduce((a, b) => a + b, 0);
  const live = towers.reduce((a, b) => a + b, 0);
  const flat = towers.every((t) => t === mid);

  function balance() {
    setTowers(preset.nums.map(() => mid));
  }

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap justify-center gap-2">
        {LEVEL_PRESETS.map((p) => (
          <ActionBtn key={p.id} tone={pid === p.id ? 'teal' : 'white'} onClick={() => { setPid(p.id); setTowers(p.nums); }}>
            {p.nums.join(', ')}
          </ActionBtn>
        ))}
      </div>
      <Scene>
        <div className="flex items-end justify-center gap-3 p-4">
          {towers.map((h, i) => (
            <div key={i} className="flex flex-col items-center">
              <div className="w-12 rounded-t-lg bg-teal-600" style={{ height: `${40 + (h - Math.min(...preset.nums)) * 18}px` }} />
              <span className="mt-1 text-sm font-black">{h}</span>
            </div>
          ))}
        </div>
      </Scene>
      <div className="flex flex-wrap justify-center gap-2">
        <ActionBtn onClick={balance}>Balance</ActionBtn>
        <ActionBtn tone="white" onClick={() => setTowers(preset.nums)}>Replay</ActionBtn>
      </div>
      <Chip>Total stays {fmtIndian(live)} {flat ? `= ${preset.nums.length} × ${mid}` : ''}</Chip>
      <HintCard>{flat ? `All towers match ${mid}, so the sum is ${preset.nums.length} × ${mid} = ${fmtIndian(total)}.` : 'Move extra blocks from the tall towers onto the short ones. No block is created or lost.'}</HintCard>
    </div>
  );
}

function PairTab() {
  const [pid, setPid] = useState('p24');
  const preset = PAIR_PRESETS.find((p) => p.id === pid) || PAIR_PRESETS[0];
  const [paired, setPaired] = useState(false);
  const [oops, setOops] = useState('');
  const nums = preset.nums;
  const pairs = [];
  for (let i = 0; i < nums.length / 2; i += 1) pairs.push([nums[i], nums[nums.length - 1 - i]]);
  const pairSum = pairs[0][0] + pairs[0][1];
  const total = nums.reduce((a, b) => a + b, 0);

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap justify-center gap-2">
        {PAIR_PRESETS.map((p) => (
          <ActionBtn key={p.id} tone={pid === p.id ? 'teal' : 'white'} onClick={() => { setPid(p.id); setPaired(false); setOops(''); }}>
            {p.nums[0]}–{p.nums[p.nums.length - 1]}
          </ActionBtn>
        ))}
      </div>
      <Scene>
        <div className="flex flex-wrap justify-center gap-2 p-4">
          {nums.map((n) => (
            <div key={n} className={`rounded-xl px-3 py-2 text-lg font-black ${paired ? 'bg-violet-600 text-white' : 'bg-white border border-slate-200'}`}>{n}</div>
          ))}
        </div>
      </Scene>
      <div className="flex flex-wrap justify-center gap-2">
        <ActionBtn onClick={() => { setPaired(true); setOops(''); }}>Pair the ends</ActionBtn>
        <ActionBtn tone="white" onClick={() => setOops(`Oops, Look! Neighbours ${nums[0]}+${nums[1]}=${nums[0] + nums[1]} and ${nums[nums.length - 2]}+${nums[nums.length - 1]}=${nums[nums.length - 2] + nums[nums.length - 1]} do not match. Pair the outer ends.`)}>Pair neighbours instead</ActionBtn>
      </div>
      {paired ? (
        <div className="flex flex-wrap justify-center gap-2">
          {pairs.map((pr) => <Chip key={pr.join('-')}>{pr[0]} + {pr[1]} = {pairSum}</Chip>)}
          <Chip>{pairSum} × {pairs.length} = {fmtIndian(total)}</Chip>
        </div>
      ) : null}
      <HintCard tone={oops ? 'rose' : 'slate'}>{oops || 'Each card is used once. Outer pairs make matching sums.'}</HintCard>
    </div>
  );
}

export default function S03ConsecutiveTrainSim() {
  const [tab, setTab] = useState('train');
  const question = useMemo(() => {
    if (tab === 'level') return 'If you flatten neighbour towers, why is the sum just middle × count?';
    if (tab === 'pair') return 'Why do the outside pairs of 24, 25, 26, 27 both make 51?';
    return 'When a length-3 train slides once, does the sum grow by +1 or by +3?';
  }, [tab]);

  return (
    <LabShell question={question} note="Neighbour numbers differ by 1. Sliding, flattening, and pairing are three shortcuts for the same row.">
      <TabRow tabs={TABS} value={tab} onChange={setTab} />
      {tab === 'train' ? <TrainTab /> : null}
      {tab === 'level' ? <LevelTab /> : null}
      {tab === 'pair' ? <PairTab /> : null}
    </LabShell>
  );
}
