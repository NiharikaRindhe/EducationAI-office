import { useState } from 'react';
import { Bot, Check, RotateCcw, Sparkles, Trophy, Undo2, Users } from 'lucide-react';
import { LabShell, Pill, Scene } from '../../Class6Maths/Chapter01/sims/MathUI';
import { HorseIcon, RiverItemIcon } from './Ch01Art';
import { buildReverseChain } from './ch01Configs';

const ITEMS = [
  { id: 'lion', label: 'Lion' },
  { id: 'sheep', label: 'Sheep' },
  { id: 'grass', label: 'Grass' },
];

function isUnsafeBank(bank) {
  return (bank.includes('lion') && bank.includes('sheep')) || (bank.includes('sheep') && bank.includes('grass'));
}

// 8 stalls clockwise around the castle courtyard:
// 0(TL) 1(T) 2(TR) / 7(L) · 3(R) / 6(BL) 5(B) 4(BR)
const STABLE_LAYOUT = [
  { idx: 0, label: 'TL', isCorner: true, r: 0, c: 0 },
  { idx: 1, label: 'T', isCorner: false, r: 0, c: 1 },
  { idx: 2, label: 'TR', isCorner: true, r: 0, c: 2 },
  { idx: 3, label: 'R', isCorner: false, r: 1, c: 2 },
  { idx: 4, label: 'BR', isCorner: true, r: 2, c: 2 },
  { idx: 5, label: 'B', isCorner: false, r: 2, c: 1 },
  { idx: 6, label: 'BL', isCorner: true, r: 2, c: 0 },
  { idx: 7, label: 'L', isCorner: false, r: 1, c: 0 },
];

const STABLE_PRESETS = [
  { id: 'p19', label: '19', rooms: [1, 4, 0, 5, 0, 4, 0, 5], rule: 'one' },
  { id: 'p18', label: '18', rooms: [1, 4, 1, 4, 0, 4, 0, 4], rule: 'one' },
  { id: 'p16', label: '16', rooms: [1, 3, 1, 3, 1, 3, 1, 3], rule: 'one' },
  { id: 'p10', label: '10', rooms: [5, 0, 0, 0, 5, 0, 0, 0], rule: 'many' },
];

function WallBanner({ label, sum }) {
  const ok = sum === 5;
  return (
    <div
      className={`inline-flex items-center gap-1 rounded-full border-2 px-3 py-1 font-mono text-xs font-extrabold shadow-2xs transition ${
        ok
          ? 'border-emerald-500 bg-emerald-50 text-emerald-800'
          : 'border-amber-400 bg-amber-50 text-amber-900'
      }`}
    >
      <span>{label}: {sum}</span>
      {ok && <Check className="h-3.5 w-3.5 stroke-[3]" />}
    </div>
  );
}

function PebbleBowl({ side, count, disabled, onTake }) {
  // Neat nested coordinates inside bowl SVG (viewBox 0 0 180 96)
  const slots = [
    [54, 48], [80, 48], [106, 48], [130, 48],
    [66, 36], [92, 36], [118, 36],
  ];
  const pebbleColors = ['#94a3b8', '#78716c', '#a8a29e', '#64748b'];

  return (
    <div className="flex flex-col items-center gap-2 rounded-2xl border border-amber-200 bg-amber-50/40 p-3">
      <div className="flex items-center gap-1.5 text-xs font-extrabold text-amber-950">
        <span>Bowl {side + 1}</span>
        <span className="rounded-full bg-amber-900 px-2 py-0.5 font-mono text-[11px] text-amber-50">
          {count}
        </span>
      </div>

      {/* Warm wooden bowl filled with shaded pebbles */}
      <svg viewBox="0 0 180 94" className="h-auto w-40 sm:w-44" role="img" aria-label={`Bowl ${side + 1} with ${count} pebbles`}>
        {/* Soft table shadow */}
        <ellipse cx="90" cy="84" rx="58" ry="7" fill="#cbd5e1" opacity="0.6" />

        {/* Back rim of wooden bowl */}
        <ellipse cx="90" cy="48" rx="68" ry="18" fill="#78350f" />
        <ellipse cx="90" cy="49" rx="60" ry="13" fill="#451a03" />

        {/* Shaded pebbles sitting inside */}
        {Array.from({ length: Math.min(count, slots.length) }, (_, k) => {
          const [cx, cy] = slots[k];
          const fill = pebbleColors[k % pebbleColors.length];
          return (
            <g key={k}>
              <ellipse cx={cx} cy={cy} rx="12" ry="9" fill={fill} stroke="#334155" strokeWidth="1.5" />
              <ellipse cx={cx - 3.5} cy={cy - 3} rx="4" ry="2.2" fill="#f1f5f9" opacity="0.7" />
            </g>
          );
        })}

        {/* Front wooden bowl body */}
        <path
          d="M 22 48 C 24 76, 48 84, 90 84 C 132 84, 156 76, 158 48 Q 90 65 22 48 Z"
          fill="#b45309"
          stroke="#78350f"
          strokeWidth="2.5"
        />
        {/* Wood grain sheen */}
        <path d="M 38 66 Q 90 77 142 66" fill="none" stroke="#d97706" strokeWidth="3" strokeLinecap="round" opacity="0.7" />
        <path d="M 22 48 Q 90 65 158 48" fill="none" stroke="#fde68a" strokeWidth="2" opacity="0.45" />
      </svg>

      {/* Big friendly take buttons */}
      <div className="flex flex-wrap items-center justify-center gap-1.5">
        {[1, 2, 3].map((amt) => (
          <button
            key={amt}
            type="button"
            disabled={disabled || count < amt}
            onClick={() => onTake(side, amt)}
            className="cursor-pointer rounded-full bg-teal-700 px-3 py-1.5 text-xs font-extrabold text-white shadow-2xs transition hover:bg-teal-800 disabled:cursor-not-allowed disabled:opacity-35"
          >
            Take {amt}
          </button>
        ))}
        {count > 3 && (
          <button
            type="button"
            disabled={disabled}
            onClick={() => onTake(side, count)}
            className="cursor-pointer rounded-full border-2 border-teal-700 bg-white px-2.5 py-1 text-xs font-extrabold text-teal-800 transition hover:bg-teal-50 disabled:cursor-not-allowed disabled:opacity-35"
          >
            All ({count})
          </button>
        )}
      </div>
    </div>
  );
}

function NineBar({ idx }) {
  return (
    <div
      className="flex h-6 w-14 items-center justify-center gap-0.5 rounded-md border border-teal-400 bg-teal-600 px-1 shadow-[0_0_8px_rgba(20,184,166,0.3)]"
      aria-label={`9 block ${idx + 1}`}
    >
      <div className="flex gap-[1.5px]">
        {Array.from({ length: 4 }, (_, k) => (
          <span key={`a-${k}`} className="h-3 w-[3px] rounded-[1px] bg-teal-200/75" />
        ))}
      </div>
      <span className="px-0.5 font-mono text-[10px] font-black text-white">9</span>
      <div className="flex gap-[1.5px]">
        {Array.from({ length: 4 }, (_, k) => (
          <span key={`b-${k}`} className="h-3 w-[3px] rounded-[1px] bg-teal-200/75" />
        ))}
      </div>
    </div>
  );
}

export default function S06CleverPuzzleCornerSim() {
  const [tab, setTab] = useState('horses'); // 'horses' | 'river' | 'pebbles' | 'rev9'

  // ── King's Stable State ──
  const [presetId, setPresetId] = useState('p19');
  const [cornerRule, setCornerRule] = useState('one'); // 'one' | 'many'
  const [rooms, setRooms] = useState([...STABLE_PRESETS[0].rooms]);
  const [showDoubleGlow, setShowDoubleGlow] = useState(true);
  const [selectedRoom, setSelectedRoom] = useState(null);
  const [horseMsg, setHorseMsg] = useState('');

  // ── River Boat State ──
  const [leftBank, setLeftBank] = useState(['lion', 'sheep', 'grass']);
  const [rightBank, setRightBank] = useState([]);
  const [boatSide, setBoatSide] = useState('left'); // 'left' | 'right'
  const [passenger, setPassenger] = useState(null);
  const [trips, setTrips] = useState(0);
  const [riverHistory, setRiverHistory] = useState([]);
  const [riverMsg, setRiverMsg] = useState('');
  const [riverAlert, setRiverAlert] = useState(null); // null | { pair: [id, id], text: string }

  // ── Copycat Pebbles State ──
  const [pMode, setPMode] = useState('bot'); // 'bot' | 'pvp'
  const [pStart, setPStart] = useState([3, 3]);
  const [piles, setPiles] = useState([3, 3]);
  const [pTurn, setPTurn] = useState(1); // 1 | 2
  const [pMsg, setPMsg] = useState('');
  const [pWinner, setPWinner] = useState(null);

  // ── Reverse-to-9 State ──
  const [d1, setD1] = useState(3);
  const [d2, setD2] = useState(7);
  const [showBars, setShowBars] = useState(true);
  const chain = buildReverseChain(d1, d2);

  // ── King's Horses Derived ──
  const topSum = rooms[0] + rooms[1] + rooms[2];
  const rightSum = rooms[2] + rooms[3] + rooms[4];
  const bottomSum = rooms[4] + rooms[5] + rooms[6];
  const leftSum = rooms[6] + rooms[7] + rooms[0];
  const sideTotal = topSum + rightSum + bottomSum + leftSum;
  const cornerTotal = rooms[0] + rooms[2] + rooms[4] + rooms[6];
  const uniqueTotal = rooms.reduce((a, b) => a + b, 0);
  const allWallsFive = topSum === 5 && rightSum === 5 && bottomSum === 5 && leftSum === 5;

  function loadStable(preset) {
    setPresetId(preset.id);
    setCornerRule(preset.rule);
    setRooms([...preset.rooms]);
    setSelectedRoom(null);
    setHorseMsg(`Loaded ${preset.label} horses! Check all 4 walls.`);
  }

  function handleRuleSwitch(rule) {
    setCornerRule(rule);
    setSelectedRoom(null);
    setPresetId(null);
    setHorseMsg(
      rule === 'one'
        ? 'Rule: at most 1 horse per corner stall.'
        : 'Rule: stack many horses inside a corner stall!',
    );
  }

  function handleRoomTap(idx) {
    if (selectedRoom === null) {
      if (rooms[idx] === 0) return;
      setSelectedRoom(idx);
      setHorseMsg('Tap another stall to move 1 horse there!');
      return;
    }
    if (selectedRoom === idx) {
      setSelectedRoom(null);
      setHorseMsg('');
      return;
    }
    const targetMeta = STABLE_LAYOUT.find((m) => m.idx === idx);
    if (cornerRule === 'one' && targetMeta?.isCorner && rooms[idx] >= 1) {
      setHorseMsg('Max 1 horse in a corner! Switch to "Many Allowed" to stack them.');
      setSelectedRoom(null);
      return;
    }
    setRooms((prev) => {
      const next = [...prev];
      next[selectedRoom] -= 1;
      next[idx] += 1;
      return next;
    });
    setPresetId(null);
    setSelectedRoom(null);
    setHorseMsg('');
  }

  // ── River Actions ──
  function pickPassenger(id) {
    setRiverAlert(null);
    setPassenger((prev) => (prev === id ? null : id));
  }

  function handleCross() {
    const src = boatSide === 'left' ? leftBank : rightBank;
    const dst = boatSide === 'left' ? rightBank : leftBank;
    const newSrc = passenger ? src.filter((x) => x !== passenger) : [...src];
    const newDst = passenger ? [...dst, passenger] : [...dst];
    if (isUnsafeBank(newSrc)) {
      const lionSheep = newSrc.includes('lion') && newSrc.includes('sheep');
      setRiverAlert(
        lionSheep
          ? { pair: ['lion', 'sheep'], text: "Lion & Sheep can't stay alone!" }
          : { pair: ['sheep', 'grass'], text: "Sheep & Grass can't stay alone!" },
      );
      setRiverMsg('Pick a different friend for the boat so everyone stays safe!');
      return;
    }
    setRiverAlert(null);
    setRiverHistory((h) => [...h, { leftBank, rightBank, boatSide, trips }]);
    const nextRight = boatSide === 'left' ? newDst : newSrc;
    if (boatSide === 'left') {
      setLeftBank(newSrc);
      setRightBank(newDst);
      setBoatSide('right');
    } else {
      setRightBank(newSrc);
      setLeftBank(newDst);
      setBoatSide('left');
    }
    setPassenger(null);
    setTrips((t) => t + 1);
    setRiverMsg(
      nextRight.length === 3
        ? `All 3 crossed safely in ${trips + 1} trips! (Shortest: 7)`
        : 'Safe crossing! Pick who rides next.',
    );
  }

  function undoRiver() {
    if (riverHistory.length === 0) return;
    const last = riverHistory[riverHistory.length - 1];
    setLeftBank(last.leftBank);
    setRightBank(last.rightBank);
    setBoatSide(last.boatSide);
    setTrips(last.trips);
    setPassenger(null);
    setRiverAlert(null);
    setRiverHistory((h) => h.slice(0, -1));
    setRiverMsg('');
  }

  function resetRiver() {
    setLeftBank(['lion', 'sheep', 'grass']);
    setRightBank([]);
    setBoatSide('left');
    setPassenger(null);
    setTrips(0);
    setRiverAlert(null);
    setRiverHistory([]);
    setRiverMsg('');
  }

  const riverWon = rightBank.length === 3;

  // ── Pebbles Actions ──
  function resetPebbles(a, b, nextMode = pMode) {
    setPMode(nextMode);
    setPStart([a, b]);
    setPiles([a, b]);
    setPTurn(1);
    setPMsg('');
    setPWinner(null);
  }

  function takePebbles(side, amount) {
    if (pWinner || piles[side] < amount) return;
    const next = [...piles];
    next[side] -= amount;

    if (pMode === 'pvp') {
      setPiles(next);
      if (next[0] === 0 && next[1] === 0) {
        setPWinner(`Player ${pTurn}`);
        setPMsg(`Player ${pTurn} took the last pebble and won!`);
      } else {
        const nextPlayer = pTurn === 1 ? 2 : 1;
        setPTurn(nextPlayer);
        setPMsg(`Player ${pTurn} took ${amount} from Bowl ${side + 1} → Player ${nextPlayer}'s turn!`);
      }
      return;
    }

    // vs Copycat Bot
    if (next[0] === 0 && next[1] === 0) {
      setPiles(next);
      setPWinner('You');
      setPMsg('You took the last pebble — YOU WIN!');
      return;
    }
    const botTake = next[0] === next[1] ? 1 : Math.abs(next[0] - next[1]);
    const botSide = next[0] === next[1] ? (next[0] > 0 ? 0 : 1) : next[0] > next[1] ? 0 : 1;
    const actualBotTake = Math.min(botTake, next[botSide]);
    const afterBot = [...next];
    afterBot[botSide] -= actualBotTake;
    setPiles(afterBot);
    if (afterBot[0] === 0 && afterBot[1] === 0) {
      setPWinner('Copycat');
      setPMsg(`You took ${amount}; Copycat took ${actualBotTake} from Bowl ${botSide + 1} and won!`);
    } else {
      setPMsg(`You took ${amount} from Bowl ${side + 1}. Copycat took ${actualBotTake} from Bowl ${botSide + 1} → ${afterBot[0]} vs ${afterBot[1]}!`);
    }
  }

  const note =
    tab === 'horses'
      ? horseMsg ||
        `${sideTotal} wall marks − ${cornerTotal} shared corner horse${cornerTotal === 1 ? '' : 's'} = ${uniqueTotal} real horses.`
      : tab === 'river'
        ? riverMsg || 'Tap a friend on the boat’s side to board, then cross the river safely.'
        : tab === 'pebbles'
          ? pMsg ||
            (pMode === 'pvp'
              ? 'Take 1, 2, 3, or a whole bowl. The player who takes the last pebble wins!'
              : pStart[0] === pStart[1]
                ? 'Equal bowls! Copycat copies your moves — can you spot the trick?'
                : 'Unequal start (3 vs 5)! Try making both bowls equal first!')
          : chain.length
            ? 'Every jump breaks into neat blocks of 9 — and always lands on 9!'
            : 'Pick two different digits (1–9)!';

  return (
    <LabShell
      question="Can smart pictures, copycat moves, and glowing corners solve tricky puzzles?"
      note={note}
    >
      <div className="flex flex-wrap items-center justify-center gap-2">
        <Pill active={tab === 'horses'} onClick={() => setTab('horses')}>
          King&apos;s Stable
        </Pill>
        <Pill active={tab === 'river'} onClick={() => setTab('river')}>
          River Boat
        </Pill>
        <Pill active={tab === 'pebbles'} onClick={() => setTab('pebbles')}>
          Copycat Pebbles
        </Pill>
        <Pill active={tab === 'rev9'} onClick={() => setTab('rev9')}>
          Reverse-to-9
        </Pill>
      </div>

      <Scene className="bg-white p-3 sm:p-4">
        {/* ── TAB 1: KING'S STABLE ── */}
        {tab === 'horses' && (
          <div className="flex flex-col items-center gap-3">
            <div className="flex flex-wrap items-center justify-center gap-1.5">
              {STABLE_PRESETS.map((p) => (
                <Pill key={p.id} active={presetId === p.id} onClick={() => loadStable(p)}>
                  {p.label} Horses
                </Pill>
              ))}
              <Pill active={showDoubleGlow} onClick={() => setShowDoubleGlow((v) => !v)}>
                {showDoubleGlow ? 'Corner Glow: ON' : 'Corner Glow: OFF'}
              </Pill>
            </div>

            {/* Castle Courtyard framed by 4 wall-count banners */}
            <div className="flex flex-col items-center gap-2">
              <WallBanner label="Top" sum={topSum} />

              <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3">
                <WallBanner label="Left" sum={leftSum} />

                <div
                  className={`grid grid-cols-3 gap-2 rounded-2xl border-4 p-2.5 shadow-inner transition ${
                    allWallsFive
                      ? 'border-amber-700/50 bg-stone-200'
                      : 'border-stone-400 bg-stone-100'
                  }`}
                >
                  {[0, 1, 2].map((r) =>
                    [0, 1, 2].map((c) => {
                      if (r === 1 && c === 1) {
                        return (
                          <div
                            key="center"
                            className={`flex h-20 w-20 flex-col items-center justify-center rounded-xl border-2 text-center sm:h-24 sm:w-24 ${
                              allWallsFive
                                ? 'border-emerald-400 bg-emerald-100'
                                : 'border-emerald-200 bg-emerald-50'
                            }`}
                          >
                            <span className="text-[9px] font-bold uppercase text-emerald-800">
                              Real Total
                            </span>
                            <span className="font-mono text-3xl font-extrabold leading-none text-emerald-950">
                              {uniqueTotal}
                            </span>
                            <span className="mt-1 rounded-full bg-white/80 px-1.5 py-0.5 font-mono text-[9px] font-extrabold text-emerald-900">
                              {sideTotal}−{cornerTotal}={uniqueTotal}
                            </span>
                          </div>
                        );
                      }

                      const room = STABLE_LAYOUT.find((m) => m.r === r && m.c === c);
                      const count = rooms[room.idx];
                      const selected = selectedRoom === room.idx;
                      const isCornerGlow = showDoubleGlow && room.isCorner && count > 0;
                      return (
                        <button
                          key={room.idx}
                          type="button"
                          onClick={() => handleRoomTap(room.idx)}
                          aria-label={`${room.isCorner ? 'Corner' : 'Side'} stall ${room.label} with ${count} horses`}
                          className={`relative flex h-20 w-20 cursor-pointer flex-col items-center justify-between rounded-xl border-2 p-1.5 transition sm:h-24 sm:w-24 ${
                            selected
                              ? 'border-sky-600 bg-sky-100 ring-2 ring-sky-400'
                              : isCornerGlow
                                ? 'border-amber-500 bg-gradient-to-b from-amber-200 to-amber-100 shadow-[0_0_12px_rgba(245,158,11,0.45)]'
                                : 'border-amber-300/90 bg-white hover:bg-amber-50'
                          }`}
                        >
                          <div className="flex w-full items-center justify-between gap-0.5">
                            <span
                              className={`whitespace-nowrap rounded px-1 text-[7.5px] font-black uppercase sm:text-[8px] ${
                                isCornerGlow
                                  ? 'bg-amber-500 text-white'
                                  : 'text-amber-800'
                              }`}
                            >
                              {isCornerGlow ? 'Counted ×2!' : room.label}
                            </span>
                            <span className="rounded-full bg-slate-900/85 px-1.5 font-mono text-[10px] font-extrabold text-white">
                              {count}
                            </span>
                          </div>

                          {/* Neat 2-row cluster of actual HorseIcon sprites */}
                          <div className="flex flex-1 flex-wrap content-center items-center justify-center gap-0.5">
                            {count === 0 ? (
                              <span className="text-[10px] font-bold text-stone-300">empty</span>
                            ) : (
                              Array.from({ length: Math.min(count, 5) }, (_, hIdx) => (
                                <HorseIcon key={hIdx} size={count >= 4 ? 20 : 24} gold={isCornerGlow} />
                              ))
                            )}
                            {count > 5 && (
                              <span className="rounded bg-amber-200 px-1 font-mono text-[9px] font-extrabold text-amber-950">
                                +{count - 5}
                              </span>
                            )}
                          </div>
                        </button>
                      );
                    }),
                  )}
                </div>

                <WallBanner label="Right" sum={rightSum} />
              </div>

              <WallBanner label="Bottom" sum={bottomSum} />
            </div>

            <div className="flex flex-wrap items-center justify-center gap-2">
              <span className="rounded-full bg-amber-100 px-3 py-1 font-mono text-xs font-extrabold text-amber-950">
                {sideTotal} − {cornerTotal} shared = {uniqueTotal}
              </span>
              <Pill active={cornerRule === 'one'} onClick={() => handleRuleSwitch('one')}>
                1 Max · min 16
              </Pill>
              <Pill active={cornerRule === 'many'} onClick={() => handleRuleSwitch('many')}>
                Many Allowed · min 10
              </Pill>
            </div>
          </div>
        )}

        {/* ── TAB 2: RIVER BOAT ── */}
        {tab === 'river' && (
          <div className="flex flex-col items-center gap-3">
            {/* Animated illustrated river scene */}
            <div className="relative h-56 w-full max-w-2xl overflow-hidden rounded-2xl border-2 border-sky-300 bg-sky-100 shadow-inner sm:h-60">
              {/* Scenic SVG background: grass banks + wavy blue water */}
              <svg
                viewBox="0 0 640 240"
                preserveAspectRatio="none"
                className="pointer-events-none absolute inset-0 h-full w-full"
                aria-hidden="true"
              >
                {/* Sky strip */}
                <rect x="0" y="0" width="640" height="58" fill="#bae6fd" />
                <circle cx="320" cy="28" r="16" fill="#fde047" opacity="0.9" />
                {/* Left grass bank */}
                <path d="M0 52 H172 Q196 120 176 240 H0 Z" fill="#4ade80" />
                <path d="M0 52 H164 Q188 120 168 240 H0 Z" fill="#22c55e" />
                {/* Right grass bank */}
                <path d="M468 52 H640 V240 H464 Q444 120 468 52 Z" fill="#4ade80" />
                <path d="M476 52 H640 V240 H472 Q452 120 476 52 Z" fill="#22c55e" />
                {/* River water */}
                <path d="M172 52 H468 Q444 120 464 240 H176 Q196 120 172 52 Z" fill="#0ea5e9" />
                {/* Wavy water shimmer lines */}
                <path d="M210 92 Q235 84 260 92 T310 92 T360 92 T410 92" stroke="#bae6fd" strokeWidth="3" fill="none" strokeLinecap="round" opacity="0.7" />
                <path d="M200 134 Q225 126 250 134 T300 134 T350 134 T420 134" stroke="#e0f2fe" strokeWidth="3" fill="none" strokeLinecap="round" opacity="0.75" />
                <path d="M215 178 Q240 170 265 178 T315 178 T365 178 T415 178" stroke="#bae6fd" strokeWidth="3" fill="none" strokeLinecap="round" opacity="0.65" />
                <path d="M205 214 Q235 206 265 214 T325 214 T385 214 T435 214" stroke="#e0f2fe" strokeWidth="2.5" fill="none" strokeLinecap="round" opacity="0.55" />
              </svg>

              {/* Soft cartoon warning cloud when leaving unsafe bank */}
              {riverAlert && (
                <div className="absolute top-3 left-1/2 z-30 flex -translate-x-1/2 items-center gap-2 rounded-full border-2 border-amber-400 bg-white/95 px-3.5 py-1.5 text-xs font-extrabold text-amber-900 shadow-md">
                  <div className="flex items-center -space-x-1">
                    <RiverItemIcon id={riverAlert.pair[0]} size={24} />
                    <RiverItemIcon id={riverAlert.pair[1]} size={24} />
                  </div>
                  <span className="whitespace-nowrap">{riverAlert.text}</span>
                </div>
              )}

              {/* Hooray badge when all 3 arrive */}
              {riverWon && (
                <div className="absolute top-3 left-1/2 z-30 flex -translate-x-1/2 items-center gap-1.5 rounded-full border-2 border-emerald-500 bg-emerald-50 px-3.5 py-1 text-xs font-extrabold text-emerald-900 shadow-md">
                  <Sparkles className="h-4 w-4 text-emerald-600" />
                  <span>All Safe in {trips} Trips!</span>
                  <span className="rounded-full bg-emerald-600 px-2 py-0.5 text-[10px] text-white">
                    Shortest: 7
                  </span>
                </div>
              )}

              {/* Left bank passenger buttons */}
              <div className="absolute inset-y-0 left-0 z-10 flex w-[27%] flex-col items-center justify-center gap-2 px-1.5 pt-8">
                <span className="rounded-full bg-emerald-900/75 px-2 py-0.5 text-[10px] font-bold uppercase text-white">
                  Left
                </span>
                {ITEMS.filter((it) => leftBank.includes(it.id) && !(boatSide === 'left' && passenger === it.id)).map((it) => (
                  <button
                    key={it.id}
                    type="button"
                    disabled={boatSide !== 'left'}
                    onClick={() => pickPassenger(it.id)}
                    className="flex cursor-pointer items-center gap-1 rounded-xl border-2 border-white bg-white/95 px-2 py-1 text-[11px] font-extrabold text-slate-800 shadow-sm transition hover:scale-105 disabled:cursor-default disabled:opacity-80"
                  >
                    <RiverItemIcon id={it.id} size={26} />
                    <span className="hidden sm:inline">{it.label}</span>
                  </button>
                ))}
              </div>

              {/* Right bank passenger buttons */}
              <div className="absolute inset-y-0 right-0 z-10 flex w-[27%] flex-col items-center justify-center gap-2 px-1.5 pt-8">
                <span className="rounded-full bg-emerald-900/75 px-2 py-0.5 text-[10px] font-bold uppercase text-white">
                  Right
                </span>
                {ITEMS.filter((it) => rightBank.includes(it.id) && !(boatSide === 'right' && passenger === it.id)).map((it) => (
                  <button
                    key={it.id}
                    type="button"
                    disabled={boatSide !== 'right'}
                    onClick={() => pickPassenger(it.id)}
                    className="flex cursor-pointer items-center gap-1 rounded-xl border-2 border-white bg-white/95 px-2 py-1 text-[11px] font-extrabold text-slate-800 shadow-sm transition hover:scale-105 disabled:cursor-default disabled:opacity-80"
                  >
                    <RiverItemIcon id={it.id} size={26} />
                    <span className="hidden sm:inline">{it.label}</span>
                  </button>
                ))}
              </div>

              {/* Moving wooden boat docked cleanly on Left or Right */}
              <div
                style={{
                  left: boatSide === 'left' ? '27%' : 'calc(73% - 96px)',
                }}
                className="absolute bottom-10 z-20 flex w-24 flex-col items-center transition-all duration-700 ease-in-out motion-reduce:transition-none"
              >
                <div className="flex items-end gap-1 pb-0.5">
                  {/* Friendly SVG boatman */}
                  <svg width="26" height="32" viewBox="0 0 26 32" aria-hidden="true">
                    <circle cx="13" cy="9" r="5.5" fill="#fde68a" stroke="#92400e" strokeWidth="1.3" />
                    <path d="M6 7 Q13 1 20 7 Z" fill="#0f766e" />
                    <rect x="8" y="15" width="10" height="14" rx="3" fill="#0284c7" />
                    <line x1="17" y1="20" x2="25" y2="28" stroke="#78350f" strokeWidth="2.5" strokeLinecap="round" />
                  </svg>

                  {passenger ? (
                    <button
                      type="button"
                      onClick={() => setPassenger(null)}
                      title={`Tap to step ${passenger} off boat`}
                      className="cursor-pointer rounded-full border-2 border-amber-400 bg-white/95 p-0.5 shadow-sm transition hover:scale-105"
                    >
                      <RiverItemIcon id={passenger} size={30} />
                    </button>
                  ) : (
                    <div className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-dashed border-amber-200 bg-white/30 text-[9px] font-bold text-white">
                      empty
                    </div>
                  )}
                </div>

                {/* Boat hull */}
                <svg width="96" height="26" viewBox="0 0 96 26" aria-hidden="true">
                  <polygon points="4,4 92,4 78,22 18,22" fill="#b45309" stroke="#78350f" strokeWidth="2.5" strokeLinejoin="round" />
                  <line x1="14" y1="11" x2="82" y2="11" stroke="#d97706" strokeWidth="2.2" />
                </svg>
              </div>
            </div>

            {/* River controls */}
            <div className="flex flex-wrap items-center justify-center gap-2">
              <span className="rounded-full bg-sky-100 px-3 py-1.5 font-mono text-xs font-extrabold text-sky-900">
                Trips: {trips}
              </span>

              <button
                type="button"
                disabled={riverWon}
                onClick={handleCross}
                className="cursor-pointer rounded-full bg-teal-700 px-4 py-2 text-xs font-extrabold text-white shadow-xs transition hover:bg-teal-800 disabled:cursor-not-allowed disabled:opacity-40"
              >
                {boatSide === 'left' ? 'Cross Right →' : '← Cross Left'}
              </button>

              <button
                type="button"
                disabled={riverHistory.length === 0}
                onClick={undoRiver}
                className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-50 disabled:opacity-40"
              >
                <Undo2 className="h-3.5 w-3.5" /> Undo
              </button>
              <button
                type="button"
                onClick={resetRiver}
                className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-50"
              >
                <RotateCcw className="h-3.5 w-3.5" /> Restart
              </button>
            </div>
          </div>
        )}

        {/* ── TAB 3: COPYCAT PEBBLES ── */}
        {tab === 'pebbles' && (
          <div className="flex flex-col items-center gap-3">
            <div className="flex flex-wrap items-center justify-center gap-2">
              <Pill active={pMode === 'bot'} onClick={() => resetPebbles(pStart[0], pStart[1], 'bot')}>
                <span className="inline-flex items-center gap-1">
                  <Bot className="h-3.5 w-3.5" /> vs Copycat
                </span>
              </Pill>
              <Pill active={pMode === 'pvp'} onClick={() => resetPebbles(pStart[0], pStart[1], 'pvp')}>
                <span className="inline-flex items-center gap-1">
                  <Users className="h-3.5 w-3.5" /> 2-Player
                </span>
              </Pill>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-1.5">
              {[[3, 3], [5, 5], [7, 7], [3, 5]].map(([a, b]) => (
                <Pill
                  key={`${a}-${b}`}
                  active={pStart[0] === a && pStart[1] === b}
                  onClick={() => resetPebbles(a, b)}
                >
                  {a} vs {b}
                </Pill>
              ))}
            </div>

            {/* Turn or Winner banner */}
            {pWinner ? (
              <div className="flex flex-wrap items-center justify-center gap-2 rounded-2xl border-2 border-emerald-500 bg-emerald-50 px-5 py-2 text-sm font-extrabold text-emerald-900 shadow-xs">
                <Trophy className="h-4 w-4 text-amber-500" />
                <span>{pWinner === 'You' ? 'You Win!' : `${pWinner} Wins!`}</span>
                <button
                  type="button"
                  onClick={() => resetPebbles(pStart[0], pStart[1])}
                  className="ml-1 inline-flex cursor-pointer items-center gap-1 rounded-full bg-emerald-600 px-3 py-1 text-xs font-bold text-white hover:bg-emerald-700"
                >
                  <RotateCcw className="h-3 w-3" /> Play Again
                </button>
              </div>
            ) : (
              <span
                className={`rounded-full px-3.5 py-1 text-xs font-extrabold ${
                  pMode === 'pvp' && pTurn === 2
                    ? 'bg-violet-600 text-white'
                    : 'bg-teal-700 text-white'
                }`}
              >
                {pMode === 'bot' ? 'Your Turn' : `Player ${pTurn}'s Turn`}
              </span>
            )}

            <div className="grid w-full max-w-xl grid-cols-1 gap-3 sm:grid-cols-2">
              <PebbleBowl side={0} count={piles[0]} disabled={Boolean(pWinner)} onTake={takePebbles} />
              <PebbleBowl side={1} count={piles[1]} disabled={Boolean(pWinner)} onTake={takePebbles} />
            </div>
          </div>
        )}

        {/* ── TAB 4: REVERSE-TO-9 ── */}
        {tab === 'rev9' && (
          <div className="flex flex-col items-center gap-3">
            <div className="flex flex-wrap items-center justify-center gap-1.5">
              {[[3, 7], [1, 9], [2, 8], [4, 5], [2, 5]].map(([a, b]) => (
                <Pill
                  key={`${a}-${b}`}
                  active={d1 === a && d2 === b}
                  onClick={() => { setD1(a); setD2(b); }}
                >
                  ({a}, {b})
                </Pill>
              ))}
              <Pill active={showBars} onClick={() => setShowBars((v) => !v)}>
                {showBars ? 'Show ×9 Bars: ON' : 'Show ×9 Bars'}
              </Pill>
            </div>

            <div className="flex w-full max-w-2xl flex-col gap-2">
              {chain.map((step, i) => {
                const count9 = step.diff / 9;
                const isNine = step.diff === 9;
                return (
                  <div
                    key={i}
                    className={`flex flex-wrap items-center justify-between gap-2.5 rounded-2xl border-2 px-4 py-2.5 ${
                      isNine
                        ? 'border-emerald-500 bg-emerald-50'
                        : 'border-slate-200 bg-slate-50'
                    }`}
                  >
                    <div className="font-mono text-base font-extrabold text-slate-800">
                      {step.big} − {step.small} ={' '}
                      <span
                        className={`rounded-lg px-2 py-0.5 ${
                          isNine ? 'bg-emerald-600 text-white' : 'bg-teal-100 text-teal-900'
                        }`}
                      >
                        {step.diff}
                      </span>
                    </div>

                    {showBars && (
                      <div className="flex flex-wrap items-center gap-2">
                        <div className="flex max-w-[260px] flex-wrap items-center gap-1">
                          {Array.from({ length: count9 }, (_, k) => (
                            <NineBar key={k} idx={k} />
                          ))}
                        </div>
                        <span
                          className={`rounded-full px-2.5 py-0.5 font-mono text-[11px] font-extrabold ${
                            isNine
                              ? 'bg-emerald-200 text-emerald-950'
                              : 'bg-amber-100 text-amber-950'
                          }`}
                        >
                          {count9} × 9 = {step.diff}
                        </span>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </Scene>
    </LabShell>
  );
}
