import { useMemo, useState } from 'react';
import { LabShell, Scene } from '../../Class6Maths/Chapter01/sims/MathUI';
import { ActionBtn, Chip, HintCard, TabRow } from '../Chapter03/Ch03Art';
import { coinValue } from './ch04Configs';

const TABS = [
  { id: 'buddy', label: 'Buddy Trays' },
  { id: 'smash', label: 'Smash Two Trays' },
  { id: 'torch', label: 'Torch Switch' },
  { id: 'coins', label: 'Piggy Bank ₹38' },
];

function PairGrid({ n }) {
  const pairs = Math.floor(n / 2);
  const lonely = n % 2;
  return (
    <div className="flex flex-wrap justify-center gap-2 p-3">
      {Array.from({ length: pairs }, (_, i) => (
        <div key={i} className="flex gap-1 rounded-lg bg-amber-100 px-2 py-1">
          <span className="h-4 w-4 rounded-full bg-amber-500" />
          <span className="h-4 w-4 rounded-full bg-amber-500" />
        </div>
      ))}
      {lonely ? (
        <div className="rounded-lg border-2 border-dashed border-rose-400 px-2 py-1 text-xs font-bold text-rose-700">1 lonely buddy</div>
      ) : (
        <div className="rounded-lg bg-teal-50 px-2 py-1 text-xs font-bold text-teal-800">0 left</div>
      )}
    </div>
  );
}

function BuddyTab() {
  const [n, setN] = useState(18);
  const [lens, setLens] = useState(false);
  const [oops, setOops] = useState('');
  const odd = n % 2 === 1;
  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap justify-center gap-1.5">
        {[18, 20, 23, 25, 297].map((v) => (
          <ActionBtn key={v} tone={n === v ? 'teal' : 'white'} onClick={() => { setN(v); setOops(''); setLens(false); }}>{v}</ActionBtn>
        ))}
      </div>
      <Scene>
        {n === 297 && !lens ? (
          <p className="p-6 text-center text-sm font-bold">297 laddoos — too many to draw. Open the last-digit lens.</p>
        ) : (
          <PairGrid n={n === 297 ? 7 : n} />
        )}
      </Scene>
      <div className="flex flex-wrap justify-center gap-2">
        <ActionBtn onClick={() => setN((v) => v + 2)}>Add 2</ActionBtn>
        <ActionBtn tone="amber" onClick={() => setLens(true)}>Last-Digit Lens</ActionBtn>
        <ActionBtn tone="white" onClick={() => setOops('Oops, Look! 297 starts with 2, but the ones digit is 7, so one buddy is lonely. 297 is odd.')}>Is 297 even because it starts with 2?</ActionBtn>
      </div>
      <Chip>{n} is {odd ? 'odd · 1 left' : 'even · 0 left'}</Chip>
      {lens && n === 297 ? <HintCard>290 laddoos make full pairs. The last digit 7 leaves 1 lonely buddy.</HintCard> : null}
      <HintCard tone={oops ? 'rose' : 'slate'}>{oops || 'Adding 2 always drops in one new pair, so even stays even and odd stays odd.'}</HintCard>
    </div>
  );
}

function SmashTab() {
  const [a, setA] = useState(13);
  const [b, setB] = useState(9);
  const [smashed, setSmashed] = useState(false);
  const sum = a + b;
  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap justify-center gap-2">
        <ActionBtn tone="white" onClick={() => { setA(12); setB(6); setSmashed(false); }}>12 + 6 even+even</ActionBtn>
        <ActionBtn tone="white" onClick={() => { setA(13); setB(9); setSmashed(false); }}>13 + 9 odd+odd</ActionBtn>
        <ActionBtn tone="white" onClick={() => { setA(7); setB(12); setSmashed(false); }}>7 + 12 odd+even</ActionBtn>
      </div>
      <Scene>
        <div className="grid gap-2 p-3 sm:grid-cols-2">
          <PairGrid n={smashed ? sum : a} />
          {!smashed ? <PairGrid n={b} /> : null}
        </div>
      </Scene>
      <ActionBtn onClick={() => setSmashed(true)}>Smash trays together</ActionBtn>
      <Chip>{a} + {b} = {sum} · {sum % 2 === 0 ? 'even' : 'odd'}</Chip>
      <HintCard>
        {a % 2 && b % 2
          ? 'Two lonely buddies high-five into a new pair, so odd + odd = even.'
          : 'The leftover buddies decide whether the smash is even or odd.'}
      </HintCard>
    </div>
  );
}

function TorchTab() {
  const [presses, setPresses] = useState(0);
  const on = presses % 2 === 1;
  return (
    <div className="flex flex-col gap-3">
      <Scene>
        <div className={`flex flex-col items-center gap-2 p-8 ${on ? 'bg-amber-100' : 'bg-slate-800'}`}>
          <div className={`h-16 w-16 rounded-full ${on ? 'bg-yellow-300 shadow-[0_0_40px_#fde047]' : 'bg-slate-600'}`} />
          <p className={`text-lg font-black ${on ? 'text-amber-900' : 'text-white'}`}>{on ? 'ON' : 'OFF'}</p>
          <p className={`text-sm font-bold ${on ? 'text-amber-800' : 'text-slate-300'}`}>Presses: {presses}</p>
        </div>
      </Scene>
      <div className="flex flex-wrap justify-center gap-2">
        <ActionBtn onClick={() => setPresses((p) => p + 1)}>Press switch</ActionBtn>
        <ActionBtn tone="amber" onClick={() => setPresses(23)}>Jump to 23</ActionBtn>
        <ActionBtn tone="white" onClick={() => setPresses(24)}>Jump to 24</ActionBtn>
        <ActionBtn tone="white" onClick={() => setPresses(0)}>Reset</ActionBtn>
      </div>
      <HintCard>Odd presses turn the torch ON. Even presses turn it OFF. 23 presses matches 1 press: ON.</HintCard>
    </div>
  );
}

function CoinsTab() {
  const [c1, setC1] = useState(0);
  const [c2, setC2] = useState(0);
  const [c5, setC5] = useState(0);
  const [oops, setOops] = useState('');
  const total = coinValue(c1, c2, c5);

  function add(kind) {
    setOops('');
    if (kind === 1) {
      if (c1 >= 8) setOops('Only 8 one-rupee coins are in the bank.');
      else setC1((n) => n + 1);
    }
    if (kind === 2) {
      if (c2 >= 9) setOops('Only 9 two-rupee coins are in the bank.');
      else setC2((n) => n + 1);
    }
    if (kind === 5) {
      if (c5 >= 5) setOops('Your piggy bank only has 5 five-rupee coins — try swapping in ₹2 or ₹1 coins!');
      else setC5((n) => n + 1);
    }
  }

  return (
    <div className="flex flex-col gap-3">
      <Scene>
        <div className="p-4 text-center">
          <p className="text-sm font-bold">Pay exactly ₹38</p>
          <p className="mt-2 font-mono text-3xl font-black text-teal-800">₹{total}</p>
          <p className="text-xs font-bold text-slate-500">₹1 × {c1}/8 · ₹2 × {c2}/9 · ₹5 × {c5}/5</p>
        </div>
      </Scene>
      <div className="flex flex-wrap justify-center gap-2">
        <ActionBtn onClick={() => add(1)}>Add ₹1</ActionBtn>
        <ActionBtn onClick={() => add(2)}>Add ₹2</ActionBtn>
        <ActionBtn onClick={() => add(5)}>Add ₹5</ActionBtn>
        <ActionBtn tone="white" onClick={() => { setC1(0); setC2(0); setC5(0); setOops(''); }}>Reset coins</ActionBtn>
      </div>
      {total === 38 ? <Chip>Exact ₹38 — this combination works!</Chip> : null}
      <HintCard tone={oops ? 'rose' : total > 38 ? 'amber' : 'slate'}>
        {oops || (total > 38 ? 'That is more than ₹38. Reset and try another mix.' : 'Any mix within the coin limits that totals 38 is accepted.')}
      </HintCard>
    </div>
  );
}

export default function S06EvenOddSim() {
  const [tab, setTab] = useState('buddy');
  const question = useMemo(() => {
    if (tab === 'smash') return 'When two odd trays smash together, do the lonely buddies stay lonely?';
    if (tab === 'torch') return 'After 23 presses, is the torch ON or OFF?';
    if (tab === 'coins') return 'Which coins from the piggy bank make exactly ₹38?';
    return 'If every laddoo finds a buddy, is the number even or odd?';
  }, [tab]);

  return (
    <LabShell question={question} note="Even means 0 lonely buddies. Odd means 1 lonely buddy. The last digit tells the same story.">
      <TabRow tabs={TABS} value={tab} onChange={setTab} />
      {tab === 'buddy' ? <BuddyTab /> : null}
      {tab === 'smash' ? <SmashTab /> : null}
      {tab === 'torch' ? <TorchTab /> : null}
      {tab === 'coins' ? <CoinsTab /> : null}
    </LabShell>
  );
}
