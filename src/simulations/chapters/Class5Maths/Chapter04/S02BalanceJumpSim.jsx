import { useMemo, useState } from 'react';
import { LabShell, Scene } from '../../Class6Maths/Chapter01/sims/MathUI';
import { ActionBtn, Chip, HintCard, TabRow } from '../Chapter03/Ch03Art';
import { JUMP_PRESETS, ROUND_PRESETS, SPLIT_PRESETS, SWAP_PRESETS, fmtIndian } from './ch04Configs';

const TABS = [
  { id: 'swap', label: 'Swap Beam' },
  { id: 'jump', label: 'Jump ±99' },
  { id: 'round', label: 'Make 100 & Split' },
];

function groupSum(cards) {
  return cards.reduce((s, n) => s + n, 0);
}

function SwapTab() {
  const [pid, setPid] = useState('a');
  const preset = SWAP_PRESETS.find((p) => p.id === pid) || SWAP_PRESETS[0];
  const [left, setLeft] = useState(preset.left);
  const [right, setRight] = useState(preset.right);
  const [pickL, setPickL] = useState(null);
  const [pickR, setPickR] = useState(null);
  const [swaps, setSwaps] = useState(0);
  const [oops, setOops] = useState('');
  const leftSum = groupSum(left);
  const rightSum = groupSum(right);
  const total = leftSum + rightSum;
  const balanced = leftSum === rightSum;

  function load(id) {
    const p = SWAP_PRESETS.find((x) => x.id === id) || SWAP_PRESETS[0];
    setPid(id);
    setLeft([...p.left]);
    setRight([...p.right]);
    setPickL(null);
    setPickR(null);
    setSwaps(0);
    setOops('');
  }

  function tap(side, idx) {
    setOops('');
    if (side === 'L') setPickL(idx);
    else setPickR(idx);
  }

  function swapPicked() {
    if (pickL == null || pickR == null) {
      setOops('Tap one card on the left and one card on the right, then swap.');
      return;
    }
    const nextL = [...left];
    const nextR = [...right];
    const tmp = nextL[pickL];
    nextL[pickL] = nextR[pickR];
    nextR[pickR] = tmp;
    setLeft(nextL);
    setRight(nextR);
    setPickL(null);
    setPickR(null);
    setSwaps((n) => n + 1);
  }

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap justify-center gap-2">
        {SWAP_PRESETS.map((p) => (
          <ActionBtn key={p.id} tone={pid === p.id ? 'teal' : 'white'} onClick={() => load(p.id)}>{p.label}</ActionBtn>
        ))}
      </div>
      <Scene>
        <div className="grid gap-4 p-4 sm:grid-cols-2">
          {[{ side: 'L', cards: left, pick: pickL, sum: leftSum, tone: 'bg-violet-100' }, { side: 'R', cards: right, pick: pickR, sum: rightSum, tone: 'bg-amber-100' }].map((g) => (
            <div key={g.side} className={`rounded-2xl ${g.tone} p-3`}>
              <div className="flex flex-col items-center gap-2">
                {g.cards.map((n, i) => (
                  <button
                    key={`${g.side}-${i}-${n}`}
                    type="button"
                    onClick={() => tap(g.side, i)}
                    className={`h-11 w-16 rounded-xl text-lg font-black shadow-sm ${g.pick === i ? 'bg-teal-700 text-white' : 'bg-white text-slate-800'}`}
                  >
                    {n}
                  </button>
                ))}
                <p className="text-sm font-black">Sum {g.sum}</p>
              </div>
            </div>
          ))}
        </div>
        <p className="pb-3 text-center text-xs font-bold text-slate-600">Both groups together stay {total}</p>
      </Scene>
      <div className="flex flex-wrap justify-center gap-2">
        <ActionBtn onClick={swapPicked}>Swap the two picked cards</ActionBtn>
        <ActionBtn tone="white" onClick={() => load(pid)}>Reset</ActionBtn>
      </div>
      <div className="flex flex-wrap justify-center gap-2">
        <Chip>Swaps: {swaps}</Chip>
        <Chip>{leftSum} and {rightSum}</Chip>
        {balanced ? <Chip color="#115e59" bg="#ccfbf1">Sums match!</Chip> : null}
      </div>
      <HintCard tone={oops ? 'rose' : balanced ? 'teal' : 'slate'}>
        {oops || (balanced ? 'The two sums match, and the combined total never changed.' : preset.hint)}
      </HintCard>
    </div>
  );
}

function JumpTab() {
  const [pid, setPid] = useState('j187');
  const preset = JUMP_PRESETS.find((p) => p.id === pid) || JUMP_PRESETS[0];
  const [pos, setPos] = useState(preset.start);
  const [phase, setPhase] = useState('start');
  const [oops, setOops] = useState('');

  function load(id) {
    const p = JUMP_PRESETS.find((x) => x.id === id) || JUMP_PRESETS[0];
    setPid(id);
    setPos(p.start);
    setPhase('start');
    setOops('');
  }

  function bigJump() {
    const next = preset.op === '+' ? preset.start + preset.jump : preset.start - preset.jump;
    setPos(next);
    setPhase('jumped');
    setOops('');
  }

  function tinyFix(dir) {
    if (phase !== 'jumped') {
      setOops('Make the big jump first, then fix the tiny extra.');
      return;
    }
    if (dir !== Math.sign(preset.fix)) {
      setOops(
        preset.op === '-'
          ? 'Oops, Look! You jumped back 100 when you only owed 99 — that is 1 extra taken away. Hop forward +1 to give that 1 back.'
          : 'Oops, Look! You added 100 when you only needed 99. Hop back −1.',
      );
      setPos(pos + dir);
      return;
    }
    setPos(preset.answer);
    setPhase('done');
    setOops('');
  }

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap justify-center gap-1.5">
        {JUMP_PRESETS.map((p) => (
          <ActionBtn key={p.id} tone={pid === p.id ? 'teal' : 'white'} onClick={() => load(p.id)}>{p.label}</ActionBtn>
        ))}
      </div>
      <Scene>
        <div className="flex flex-col items-center gap-2 p-6">
          <p className="text-sm font-bold text-slate-600">Kangaroo track</p>
          <p className="font-mono text-4xl font-black text-teal-800">{fmtIndian(pos)}</p>
          <p className="text-xs font-bold text-slate-500">
            {preset.op === '+' ? `${preset.start} + ${preset.near} = ${preset.start} + ${preset.jump} − 1` : `${preset.start} − ${preset.near} = ${preset.start} − ${preset.jump} + 1`}
          </p>
        </div>
      </Scene>
      <div className="flex flex-wrap justify-center gap-2">
        <ActionBtn onClick={bigJump}>Big Jump ({preset.op === '+' ? `+${preset.jump}` : `−${preset.jump}`})</ActionBtn>
        <ActionBtn tone="amber" onClick={() => tinyFix(1)}>Tiny Fix +1</ActionBtn>
        <ActionBtn tone="white" onClick={() => tinyFix(-1)}>Tiny Fix −1</ActionBtn>
        <ActionBtn tone="white" onClick={() => load(pid)}>Replay</ActionBtn>
      </div>
      {phase === 'done' ? <Chip>{preset.label} = {preset.answer}</Chip> : null}
      <HintCard tone={oops ? 'rose' : 'slate'}>{oops || 'Make one friendly jump to 10, 90, or 100, then fix the tiny extra.'}</HintCard>
    </div>
  );
}

function RoundTab() {
  const [mode, setMode] = useState('round');
  const [rid, setRid] = useState('r32');
  const [filled, setFilled] = useState(false);
  const round = ROUND_PRESETS.find((p) => p.id === rid) || ROUND_PRESETS[0];
  const [sid, setSid] = useState('sp877');
  const [flipped, setFlipped] = useState(false);
  const split = SPLIT_PRESETS.find((p) => p.id === sid) || SPLIT_PRESETS[0];

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap justify-center gap-2">
        <ActionBtn tone={mode === 'round' ? 'teal' : 'white'} onClick={() => setMode('round')}>Make a round total</ActionBtn>
        <ActionBtn tone={mode === 'split' ? 'teal' : 'white'} onClick={() => setMode('split')}>Split the missing take-away</ActionBtn>
      </div>
      {mode === 'round' ? (
        <>
          <div className="flex flex-wrap justify-center gap-2">
            {ROUND_PRESETS.map((p) => (
              <ActionBtn key={p.id} tone={rid === p.id ? 'amber' : 'white'} onClick={() => { setRid(p.id); setFilled(false); }}>{p.label}</ActionBtn>
            ))}
          </div>
          <Scene>
            <div className="p-6 text-center">
              <p className="font-mono text-2xl font-black">{round.a} + {filled ? round.b + round.need : round.b} = {filled ? round.round : round.a + round.b}</p>
            </div>
          </Scene>
          <ActionBtn onClick={() => setFilled(true)}>{round.need ? 'Add the tiny +1 magnet' : 'Already round'}</ActionBtn>
          <HintCard>{filled ? `${round.a} + ${round.b + round.need} = ${round.round}` : `${round.a} + ${round.b} = ${round.a + round.b}. A tiny extra can finish the round number.`}</HintCard>
        </>
      ) : (
        <>
          <div className="flex flex-wrap justify-center gap-2">
            {SPLIT_PRESETS.map((p) => (
              <ActionBtn key={p.id} tone={sid === p.id ? 'amber' : 'white'} onClick={() => { setSid(p.id); setFlipped(false); }}>
                {p.whole} − __ = {p.part}
              </ActionBtn>
            ))}
          </div>
          <Scene>
            <div className="flex h-16 overflow-hidden rounded-xl border border-slate-200">
              <div className="flex items-center justify-center bg-amber-200 font-bold" style={{ width: `${(split.part / split.whole) * 100}%` }}>{split.part}</div>
              <div className="flex flex-1 items-center justify-center bg-teal-200 font-bold">{split.missing}</div>
            </div>
          </Scene>
          <ActionBtn onClick={() => setFlipped(true)}>Flip to addition check</ActionBtn>
          <HintCard>
            {flipped
              ? `${split.missing} + ${split.part} = ${split.whole}`
              : `${split.whole} − ${split.missing} = ${split.part}. The leftover piece is the missing take-away.`}
          </HintCard>
        </>
      )}
    </div>
  );
}

export default function S02BalanceJumpSim() {
  const [tab, setTab] = useState('swap');
  const question = useMemo(() => {
    if (tab === 'jump') return 'Can you jump to 100 and then fix the tiny extra, instead of counting 99 steps?';
    if (tab === 'round') return 'What tiny piece turns 99 into 100, and what leftover makes 877 − __ = 99?';
    return 'Can you swap cards between two groups so both sums match?';
  }, [tab]);

  return (
    <LabShell question={question} note="Friendly tens and hundreds make hard sums shorter. Always fix the tiny overshoot.">
      <TabRow tabs={TABS} value={tab} onChange={setTab} />
      {tab === 'swap' ? <SwapTab /> : null}
      {tab === 'jump' ? <JumpTab /> : null}
      {tab === 'round' ? <RoundTab /> : null}
    </LabShell>
  );
}
