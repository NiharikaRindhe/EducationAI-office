import { useMemo, useState } from 'react';
import { LabShell, Scene } from '../../Class6Maths/Chapter01/sims/MathUI';
import { ActionBtn, Chip, HintCard, TabRow } from '../Chapter03/Ch03Art';
import {
  BIG_PRESETS,
  BORROW_PRESETS,
  CARRY_PRESETS,
  FACT_TRIANGLES,
  PLACE_NAMES,
  digitsRight,
  fmtIndian,
} from './ch04Configs';

const TABS = [
  { id: 'carry', label: 'Carry +' },
  { id: 'borrow', label: 'Borrow −' },
  { id: 'big', label: 'Big Columns' },
  { id: 'fact', label: 'Fact Triangle' },
];

function columnWidth(a, b) {
  return Math.max(String(a).length, String(b).length, String(a + b).length, String(Math.abs(a - b)).length);
}

function PlaceMat({ cols, labels, highlight }) {
  return (
    <div className="flex flex-row-reverse items-end justify-center gap-2">
      {cols.map((val, i) => (
        <div
          key={labels[i] || i}
          className={`flex min-w-[3.4rem] flex-col items-center rounded-xl border px-2 py-2 ${
            highlight === i ? 'border-amber-400 bg-amber-50' : 'border-slate-200 bg-white'
          }`}
        >
          <span className="text-[10px] font-bold text-slate-500">{labels[i]}</span>
          <span className="font-mono text-xl font-black text-teal-800">{val}</span>
        </div>
      ))}
    </div>
  );
}

function CarryTab() {
  const [pid, setPid] = useState('c49');
  const preset = CARRY_PRESETS.find((p) => p.id === pid) || CARRY_PRESETS[0];
  const width = columnWidth(preset.a, preset.b);
  const aDigits = digitsRight(preset.a, width).reverse();
  const bDigits = digitsRight(preset.b, width).reverse();
  const total = preset.a + preset.b;
  const [col, setCol] = useState(0);
  const [carry, setCarry] = useState(0);
  const [written, setWritten] = useState(() => Array(width).fill(null));
  const [oops, setOops] = useState('');
  const done = col >= width;
  const raw = done ? 0 : (aDigits[col] || 0) + (bDigits[col] || 0) + carry;
  const crowded = !done && raw >= 10;

  function load(id) {
    const p = CARRY_PRESETS.find((x) => x.id === id) || CARRY_PRESETS[0];
    setPid(id);
    setCol(0);
    setCarry(0);
    setWritten(Array(columnWidth(p.a, p.b)).fill(null));
    setOops('');
  }

  function snap() {
    if (done) return;
    if (!crowded) {
      setOops(`${PLACE_NAMES[col]} already fits. Tap Do next step to write ${raw}.`);
      return;
    }
    const nextWritten = [...written];
    nextWritten[col] = raw % 10;
    setWritten(nextWritten);
    setCarry(Math.floor(raw / 10));
    setCol((c) => c + 1);
    setOops('');
  }

  function next() {
    if (done) return;
    if (crowded) {
      setOops(`Oops, Look! The ${PLACE_NAMES[col]} mat is too crowded. Snap 10 → 1 first.`);
      return;
    }
    const nextWritten = [...written];
    nextWritten[col] = raw;
    setWritten(nextWritten);
    setCarry(0);
    setCol((c) => c + 1);
    setOops('');
  }

  const shown = written.map((v, i) => (v == null ? (i === col && !done ? raw : '·') : v));

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap justify-center gap-1.5">
        {CARRY_PRESETS.map((p) => (
          <ActionBtn key={p.id} tone={pid === p.id ? 'teal' : 'white'} onClick={() => load(p.id)}>
            {p.label}
          </ActionBtn>
        ))}
      </div>
      <Scene>
        <div className="flex flex-col gap-3 p-4">
          <p className="text-center text-sm font-bold text-slate-700">{preset.story}</p>
          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <p className="mb-1 text-center text-xs font-bold text-slate-500">{fmtIndian(preset.a)}</p>
              <PlaceMat cols={aDigits} labels={PLACE_NAMES} />
            </div>
            <div>
              <p className="mb-1 text-center text-xs font-bold text-slate-500">{fmtIndian(preset.b)}</p>
              <PlaceMat cols={bDigits} labels={PLACE_NAMES} />
            </div>
          </div>
          {!done && carry ? (
            <p className="text-center text-xs font-bold text-amber-800">Carried {carry} into {PLACE_NAMES[col]}</p>
          ) : null}
          <PlaceMat cols={shown} labels={PLACE_NAMES} highlight={crowded ? col : -1} />
          {preset.tankMax ? (
            <div className="mx-auto w-full max-w-md">
              <div className="mb-1 flex justify-between text-xs font-bold text-slate-600">
                <span>Tank gauge · max {preset.tankMax} L</span>
                <span>{done ? total : preset.a} / {preset.tankMax} L</span>
              </div>
              <div className="h-4 overflow-hidden rounded-full bg-slate-200">
                <div className="h-full bg-teal-600" style={{ width: `${((done ? total : preset.a) / preset.tankMax) * 100}%` }} />
              </div>
            </div>
          ) : null}
        </div>
      </Scene>
      <div className="flex flex-wrap justify-center gap-2">
        <ActionBtn onClick={snap}>Snap 10 → 1</ActionBtn>
        <ActionBtn tone="amber" onClick={next}>Do next step</ActionBtn>
        <ActionBtn tone="white" onClick={() => load(pid)}>Replay</ActionBtn>
      </div>
      <div className="flex flex-wrap justify-center gap-2">
        {!done ? <Chip>{PLACE_NAMES[col]} now: {raw}</Chip> : null}
        {carry && !done ? <Chip color="#9a3412" bg="#ffedd5">Carried {carry}</Chip> : null}
        {done ? <Chip>{fmtIndian(preset.a)} + {fmtIndian(preset.b)} = {fmtIndian(total)}{preset.unit ? ` ${preset.unit}` : ''}</Chip> : null}
      </div>
      <HintCard tone={oops ? 'rose' : done ? 'teal' : 'slate'}>
        {oops || (done ? `Trading 10 smaller pieces for 1 bigger bundle kept the total ${fmtIndian(total)}.` : 'Work from Ones to the left. If a mat has 10 or more, snap 10 into 1 before you write that column.')}
      </HintCard>
    </div>
  );
}

function BorrowTab() {
  const [pid, setPid] = useState('b82');
  const preset = BORROW_PRESETS.find((p) => p.id === pid) || BORROW_PRESETS[0];
  const width = columnWidth(preset.a, preset.b);
  const [cols, setCols] = useState(() => digitsRight(preset.a, width).reverse());
  const [step, setStep] = useState(0);
  const [oops, setOops] = useState('');
  const bDigits = digitsRight(preset.b, width).reverse();
  const result = preset.a - preset.b;

  function load(id) {
    const p = BORROW_PRESETS.find((x) => x.id === id) || BORROW_PRESETS[0];
    setPid(id);
    setCols(digitsRight(p.a, columnWidth(p.a, p.b)).reverse());
    setStep(0);
    setOops('');
  }

  function crack(i) {
    if (i <= 0) return;
    setCols((prev) => {
      if (prev[i] <= 0) {
        setOops('That bundle is empty. Crack a bigger bundle first.');
        return prev;
      }
      const next = [...prev];
      next[i] -= 1;
      next[i - 1] += 10;
      setOops('');
      return next;
    });
  }

  function takeAway() {
    const next = [...cols];
    for (let i = 0; i < width; i += 1) {
      if (next[i] < bDigits[i]) {
        setOops(`Oops, Look! Not enough in the ${PLACE_NAMES[i]} column. Crack 1 → 10 first.`);
        return;
      }
    }
    for (let i = 0; i < width; i += 1) next[i] -= bDigits[i];
    setCols(next);
    setStep(1);
    setOops('');
  }

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap justify-center gap-1.5">
        {BORROW_PRESETS.map((p) => (
          <ActionBtn key={p.id} tone={pid === p.id ? 'teal' : 'white'} onClick={() => load(p.id)}>{p.label}</ActionBtn>
        ))}
      </div>
      <Scene>
        <div className="flex flex-col gap-3 p-4">
          <p className="text-center text-sm font-bold text-slate-700">{preset.story}</p>
          <PlaceMat cols={cols} labels={PLACE_NAMES} highlight={cols[0] < bDigits[0] ? 0 : -1} />
          <p className="text-center text-xs font-bold text-slate-500">Taking away {fmtIndian(preset.b)}{preset.unit ? ` ${preset.unit}` : ''}</p>
          {preset.tankMax ? (
            <div className="mx-auto w-full max-w-md">
              <div className="mb-1 flex justify-between text-xs font-bold text-slate-600">
                <span>Minibus gauge (fixed scale)</span>
                <span>{step ? 'Meter now 65 L' : 'Meter starts at 18 L'} · tank max {preset.tankMax} L</span>
              </div>
              <div className="h-4 overflow-hidden rounded-full bg-slate-200">
                <div className="h-full bg-sky-600" style={{ width: `${((step ? 65 : 18) / preset.tankMax) * 100}%` }} />
              </div>
            </div>
          ) : null}
          {preset.id === 'ship' ? (
            <p className="text-center text-xs font-bold text-sky-800">
              Sailed {fmtIndian(preset.b)} km · remaining {step ? fmtIndian(result) : '—'} km · total {fmtIndian(preset.a)} km
            </p>
          ) : null}
        </div>
      </Scene>
      <div className="flex flex-wrap justify-center gap-2">
        <ActionBtn onClick={() => crack(1)}>Crack 1 ten → 10 ones</ActionBtn>
        <ActionBtn tone="white" onClick={() => crack(2)}>Crack 1 hundred</ActionBtn>
        {width > 3 ? <ActionBtn tone="white" onClick={() => crack(3)}>Crack 1 thousand</ActionBtn> : null}
        <ActionBtn tone="amber" onClick={takeAway}>Take away</ActionBtn>
        <ActionBtn tone="white" onClick={() => load(pid)}>Replay</ActionBtn>
      </div>
      {step ? <Chip>{fmtIndian(preset.a)} − {fmtIndian(preset.b)} = {fmtIndian(result)}{preset.unit ? ` ${preset.unit}` : ''}</Chip> : null}
      {preset.id === 'mini' && step ? <Chip color="#1e40af" bg="#dbeafe">Check: 18 + 47 = 65</Chip> : null}
      {preset.id === 'ship' && step ? <Chip>1,083 + 1,617 = 2,700</Chip> : null}
      <HintCard tone={oops ? 'rose' : 'slate'}>
        {oops || 'You cannot yank cubes that are not there. Crack a bigger bundle, even across zeros.'}
      </HintCard>
    </div>
  );
}

function BigTab() {
  const [pid, setPid] = useState('align');
  const [aligned, setAligned] = useState(false);
  const [oops, setOops] = useState('');
  const preset = BIG_PRESETS.find((p) => p.id === pid) || BIG_PRESETS[0];
  const sum = preset.a + preset.b;

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap justify-center gap-1.5">
        {BIG_PRESETS.map((p) => (
          <ActionBtn key={p.id} tone={pid === p.id ? 'teal' : 'white'} onClick={() => { setPid(p.id); setAligned(false); setOops(''); }}>
            {p.label}
          </ActionBtn>
        ))}
      </div>
      <Scene>
        <div className="p-4 font-mono text-2xl font-black text-slate-800">
          <div className={`text-right ${aligned ? '' : 'pr-8'}`}>{fmtIndian(preset.a)}</div>
          <div className="text-right">+ {fmtIndian(preset.b)}</div>
          <div className="mt-1 border-t-2 border-slate-800 pt-1 text-right text-teal-800">{aligned ? fmtIndian(sum) : '?'}</div>
        </div>
      </Scene>
      <div className="flex flex-wrap justify-center gap-2">
        <ActionBtn onClick={() => { setAligned(true); setOops(''); }}>Align Ones on the right</ActionBtn>
        <ActionBtn tone="amber" onClick={() => { if (!aligned) setOops('Oops, Look! Line up the Ones towers first, right side together!'); }}>Add</ActionBtn>
      </div>
      <HintCard tone={oops ? 'rose' : aligned ? 'teal' : 'slate'}>
        {oops || (aligned ? `${fmtIndian(preset.a)} + ${fmtIndian(preset.b)} = ${fmtIndian(sum)}` : preset.story)}
      </HintCard>
    </div>
  );
}

function FactTab() {
  const [idx, setIdx] = useState(0);
  const [mode, setMode] = useState('add');
  const tri = FACT_TRIANGLES[idx];
  const [p, q] = tri.parts;

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap justify-center gap-1.5">
        {FACT_TRIANGLES.map((t, i) => (
          <ActionBtn key={t.whole} tone={idx === i ? 'teal' : 'white'} onClick={() => setIdx(i)}>
            {t.parts[0]}, {t.parts[1]}, {t.whole}
          </ActionBtn>
        ))}
      </div>
      <Scene>
        <svg viewBox="0 0 640 260" className="h-auto w-full" role="img" aria-label="Fact family triangle">
          <rect width="640" height="260" fill="#f0fdfa" />
          <polygon points="320,36 120,220 520,220" fill="#ccfbf1" stroke="#0f766e" strokeWidth="4" />
          <text x="320" y="78" textAnchor="middle" fontSize="22" fontWeight="900" fill="#115e59">{tri.whole}</text>
          <text x="150" y="210" textAnchor="middle" fontSize="22" fontWeight="900" fill="#0f766e">{p}</text>
          <text x="490" y="210" textAnchor="middle" fontSize="22" fontWeight="900" fill="#0f766e">{q}</text>
        </svg>
      </Scene>
      <div className="flex flex-wrap justify-center gap-2">
        <ActionBtn tone={mode === 'add' ? 'teal' : 'white'} onClick={() => setMode('add')}>Show +</ActionBtn>
        <ActionBtn tone={mode === 'sub' ? 'teal' : 'white'} onClick={() => setMode('sub')}>Show −</ActionBtn>
      </div>
      <HintCard tone="teal">
        {mode === 'add' ? `${p} + ${q} = ${tri.whole}` : `${tri.whole} − ${q} = ${p} and ${tri.whole} − ${p} = ${q}`}
        {' '}Adding and taking away are two directions of the same bridge.
      </HintCard>
    </div>
  );
}

export default function S01CarryBorrowSim() {
  const [tab, setTab] = useState('carry');
  const question = useMemo(() => {
    if (tab === 'borrow') return 'When a column is too small, how do you crack one bigger bundle into 10?';
    if (tab === 'big') return 'Why must 1,234 sit with its Ones under the Ones of 12,345?';
    if (tab === 'fact') return 'How do the same three numbers make both an addition and a subtraction fact?';
    return 'When Ones is too crowded, how does snapping 10 cubes into 1 ten keep the total the same?';
  }, [tab]);

  return (
    <LabShell question={question} note="10 ones = 1 ten. Trading never changes the total — it only makes the columns easier.">
      <TabRow tabs={TABS} value={tab} onChange={setTab} />
      {tab === 'carry' ? <CarryTab /> : null}
      {tab === 'borrow' ? <BorrowTab /> : null}
      {tab === 'big' ? <BigTab /> : null}
      {tab === 'fact' ? <FactTab /> : null}
    </LabShell>
  );
}
