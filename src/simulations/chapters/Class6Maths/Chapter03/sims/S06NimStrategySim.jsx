import { useEffect, useMemo, useRef, useState } from 'react';
import { LabShell, Pill, Scene } from '../../Chapter01/sims/MathUI';

const GAMES = [
  { id: 'g21', label: 'Reach 21 (+1..3)', target: 21, maxAdd: 3 },
  { id: 'g22', label: 'Reach 22 (+1..3)', target: 22, maxAdd: 3 },
  { id: 'g99', label: 'Reach 99 (+1..10)', target: 99, maxAdd: 10 },
];

export function S06NimStrategySim() {
  const [gameId, setGameId] = useState('g21');
  const [humanFirst, setHumanFirst] = useState(true);
  const [showCheckpoints, setShowCheckpoints] = useState(true);

  const meta = GAMES.find((g) => g.id === gameId);
  const period = meta.maxAdd + 1;
  const firstMod = meta.target % period; // >0 => first player wins; 0 => second player wins

  const checkpoints = useMemo(() => {
    const start = firstMod === 0 ? period : firstMod;
    const list = [];
    for (let v = start; v <= meta.target; v += period) list.push(v);
    return list;
  }, [meta.target, period, firstMod]);

  // Game state initialized cleanly when toggling rules or starter
  const [total, setTotal] = useState(0);
  const [history, setHistory] = useState([]);
  const [winner, setWinner] = useState(null); // 'You' | 'Computer' | null
  const logRef = useRef(null);

  useEffect(() => {
    if (logRef.current) {
      logRef.current.scrollTop = logRef.current.scrollHeight;
    }
  }, [history.length]);

  function chooseAiAdd(currTotal) {
    const remToNext = checkpoints.find((c) => c > currTotal) - currTotal;
    if (remToNext >= 1 && remToNext <= meta.maxAdd) return remToNext;
    // Human holds winning checkpoint; pick valid non-overshoot move
    return Math.min(1, meta.target - currTotal);
  }

  function resetGame(nextGameId = gameId, nextHumanFirst = humanFirst) {
    const nextMeta = GAMES.find((g) => g.id === nextGameId);
    const nextPeriod = nextMeta.maxAdd + 1;
    const nextFirstMod = nextMeta.target % nextPeriod;
    const nextCheck = [];
    for (let v = nextFirstMod === 0 ? nextPeriod : nextFirstMod; v <= nextMeta.target; v += nextPeriod) {
      nextCheck.push(v);
    }

    if (!nextHumanFirst) {
      // Computer makes opening move
      const aiFirst = nextCheck[0] <= nextMeta.maxAdd ? nextCheck[0] : 1;
      setTotal(aiFirst);
      setHistory([{ actor: 'Computer', add: aiFirst, to: aiFirst }]);
    } else {
      setTotal(0);
      setHistory([]);
    }
    setWinner(null);
  }

  function handleSelectGame(nextId) {
    setGameId(nextId);
    resetGame(nextId, humanFirst);
  }

  function handleToggleStarter(isFirst) {
    setHumanFirst(isFirst);
    resetGame(gameId, isFirst);
  }

  function handleHumanMove(add) {
    if (winner || total + add > meta.target) return;
    const afterHuman = total + add;
    const nextHist = [...history, { actor: 'You', add, to: afterHuman }];

    if (afterHuman === meta.target) {
      setTotal(afterHuman);
      setHistory(nextHist);
      setWinner('You');
      return;
    }

    const aiAdd = chooseAiAdd(afterHuman);
    const afterAi = afterHuman + aiAdd;
    nextHist.push({ actor: 'Computer', add: aiAdd, to: afterAi });
    setTotal(afterAi);
    setHistory(nextHist);
    if (afterAi === meta.target) setWinner('Computer');
  }

  const moveOptions = Array.from({ length: meta.maxAdd }, (_, i) => i + 1);

  const noteText = winner
    ? `${winner === 'You' ? 'You reached' : 'Computer reached'} ${meta.target} first! Checkpoints (${checkpoints.join(', ')}) force victory when your opponent's +x is complemented to ${period}.`
    : showCheckpoints
      ? `${firstMod === 0 ? 'Second Player holds the winning edge' : `First Player wins by claiming ${firstMod} then stepping by +${period}`} (complement every opponent +x with +(${period} − x)).`
      : `Take turns adding 1 to ${meta.maxAdd}. Whoever reaches ${meta.target} exactly wins — toggle Checkpoints to reveal the winning positions.`;

  return (
    <LabShell
      question="How do checkpoint residues let one player force victory in Reach 21, 22, or 99?"
      note={noteText}
    >
      <div className="flex flex-wrap items-center justify-center gap-2">
        {GAMES.map((g) => (
          <Pill key={g.id} active={gameId === g.id} onClick={() => handleSelectGame(g.id)}>
            {g.label}
          </Pill>
        ))}
        <Pill active={!humanFirst} onClick={() => handleToggleStarter(!humanFirst)}>
          {humanFirst ? 'Start: You First' : 'Start: AI First'}
        </Pill>
        <Pill active={showCheckpoints} onClick={() => setShowCheckpoints((v) => !v)}>
          Checkpoints
        </Pill>
        <Pill active={false} onClick={() => resetGame(gameId, humanFirst)}>
          Restart Match
        </Pill>
      </div>

      <Scene className="py-2">
        <div className="flex flex-col items-center gap-4">
          {/* Score & Checkpoints Progress */}
          <div className="w-full max-w-xl">
            <div className="mb-1.5 flex flex-wrap items-center justify-between gap-2 text-xs font-bold text-slate-600">
              <span>Running Total: <strong className="font-mono text-lg text-teal-800">{total}</strong> / {meta.target}</span>
              {showCheckpoints && (
                <span className="font-mono text-[11px] text-amber-800">
                  Traps: {checkpoints.join(', ')}
                </span>
              )}
            </div>
            <div className="relative h-5 w-full overflow-hidden rounded-full bg-slate-200">
              <div
                className={`h-full rounded-full transition-all duration-200 ${winner === 'You' ? 'bg-emerald-600' : winner === 'Computer' ? 'bg-amber-600' : 'bg-teal-700'}`}
                style={{ width: `${(total / meta.target) * 100}%` }}
              />
              {showCheckpoints &&
                checkpoints.slice(0, -1).map((cp) => (
                  <div
                    key={cp}
                    title={`Checkpoint ${cp}`}
                    className="absolute top-0 bottom-0 w-0.5 bg-amber-600 ring-1 ring-white/50"
                    style={{ left: `${(cp / meta.target) * 100}%` }}
                  />
                ))}
            </div>
            {showCheckpoints && (
              <div className="relative mt-1 h-4 w-full">
                {checkpoints.slice(0, -1).map((cp) => (
                  <span
                    key={`lbl-${cp}`}
                    className="absolute -translate-x-1/2 font-mono text-[9px] font-bold text-amber-800"
                    style={{ left: `${(cp / meta.target) * 100}%` }}
                  >
                    {cp}
                  </span>
                ))}
              </div>
            )}
          </div>

          {/* Legal Add Buttons */}
          <div className="flex flex-wrap items-center justify-center gap-1.5">
            {moveOptions.map((m) => {
              const landsCheckpoint = showCheckpoints && checkpoints.includes(total + m);
              const disabled = Boolean(winner) || total + m > meta.target;
              return (
                <button
                  key={m}
                  type="button"
                  disabled={disabled}
                  onClick={() => handleHumanMove(m)}
                  className={`min-w-[2.6rem] cursor-pointer rounded-xl px-3 py-2 font-mono text-xs font-extrabold transition active:scale-95 disabled:cursor-not-allowed disabled:opacity-35 ${
                    landsCheckpoint && !disabled
                      ? 'bg-amber-100 text-amber-900 ring-1 ring-amber-400/70 hover:bg-amber-200/80'
                      : 'bg-slate-100 text-slate-800 hover:bg-teal-50 hover:text-teal-900'
                  }`}
                >
                  +{m}
                </button>
              );
            })}
          </div>

          {/* Turn Log */}
          {history.length > 0 && (
            <div
              ref={logRef}
              className="flex max-h-24 w-full max-w-xl flex-wrap justify-center gap-1.5 overflow-y-auto pt-1"
            >
              {history.map((h, i) => (
                <span
                  key={i}
                  className={`rounded-lg px-2 py-1 font-mono text-[11px] font-bold ${
                    h.actor === 'You'
                      ? 'bg-teal-100 text-teal-900'
                      : 'bg-slate-100 text-slate-700'
                  }`}
                >
                  {h.actor} +{h.add} → {h.to}
                </span>
              ))}
            </div>
          )}
        </div>
      </Scene>
    </LabShell>
  );
}
