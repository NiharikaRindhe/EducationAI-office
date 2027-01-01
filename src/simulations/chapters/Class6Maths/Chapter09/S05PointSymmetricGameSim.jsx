import { useMemo, useState } from 'react';
import { LabShell, Pill, Scene } from '../Chapter01/sims/MathUI';

const SIZE = 6;

function findLegalMove(occupiedSet) {
  for (let r = 0; r < SIZE; r += 1) {
    for (let c = 0; c < SIZE; c += 1) {
      if (occupiedSet.has(`${r},${c}`)) continue;
      if (c + 1 < SIZE && !occupiedSet.has(`${r},${c + 1}`)) {
        return { r1: r, c1: c, r2: r, c2: c + 1 };
      }
      if (r + 1 < SIZE && !occupiedSet.has(`${r + 1},${c}`)) {
        return { r1: r, c1: c, r2: r + 1, c2: c };
      }
    }
  }
  return null;
}

export default function S05PointSymmetricGameSim() {
  const [aiFirst, setAiFirst] = useState(false);
  const [showTwin, setShowTwin] = useState(true);
  const [anchor, setAnchor] = useState(null);
  const [dominoes, setDominoes] = useState([]);
  const [winner, setWinner] = useState(null); // null | 'YOU' | 'AI'

  const occupied = useMemo(() => {
    const map = new Map();
    dominoes.forEach((d, idx) => {
      map.set(`${d.r1},${d.c1}`, { owner: d.owner, idx });
      map.set(`${d.r2},${d.c2}`, { owner: d.owner, idx });
    });
    return map;
  }, [dominoes]);

  const handleReset = (nextAiFirst = aiFirst) => {
    setAiFirst(nextAiFirst);
    setAnchor(null);
    setWinner(null);
    if (nextAiFirst) {
      // AI opens with a sample horizontal domino (0,0)-(0,1)
      setDominoes([{ r1: 0, c1: 0, r2: 0, c2: 1, owner: 'AI' }]);
    } else {
      setDominoes([]);
    }
  };

  const handleCellClick = (r, c) => {
    if (winner || occupied.has(`${r},${c}`)) return;
    if (!anchor) {
      setAnchor([r, c]);
      return;
    }

    const [ar, ac] = anchor;
    if (ar === r && ac === c) {
      setAnchor(null);
      return;
    }

    const isAdjacent = Math.abs(ar - r) + Math.abs(ac - c) === 1;
    if (!isAdjacent) {
      setAnchor([r, c]);
      return;
    }

    // Place human domino
    const humanMove = { r1: ar, c1: ac, r2: r, c2: c, owner: 'YOU' };
    const nextOcc = new Map(occupied);
    nextOcc.set(`${ar},${ac}`, { owner: 'YOU' });
    nextOcc.set(`${r},${c}`, { owner: 'YOU' });

    // AI reply: 180-degree symmetric twin if both cells are free, else first legal move
    const symR1 = SIZE - 1 - ar;
    const symC1 = SIZE - 1 - ac;
    const symR2 = SIZE - 1 - r;
    const symC2 = SIZE - 1 - c;
    const canMirror = !nextOcc.has(`${symR1},${symC1}`) && !nextOcc.has(`${symR2},${symC2}`);

    const aiReply = canMirror
      ? { r1: symR1, c1: symC1, r2: symR2, c2: symC2, owner: 'AI' }
      : findLegalMove(nextOcc);

    setAnchor(null);
    if (!aiReply) {
      setDominoes((prev) => [...prev, humanMove]);
      setWinner('YOU');
      return;
    }

    nextOcc.set(`${aiReply.r1},${aiReply.c1}`, { owner: 'AI' });
    nextOcc.set(`${aiReply.r2},${aiReply.c2}`, { owner: 'AI' });
    setDominoes((prev) => [...prev, humanMove, { ...aiReply, owner: 'AI' }]);
    if (!findLegalMove(nextOcc)) {
      setWinner('AI');
    }
  };

  const lastDomino = dominoes[dominoes.length - 1];
  const twinHint = useMemo(() => {
    if (winner) return [];
    if (anchor) {
      const symKey = `${SIZE - 1 - anchor[0]},${SIZE - 1 - anchor[1]}`;
      return occupied.has(symKey) ? [] : [symKey];
    }
    if (lastDomino) {
      const k1 = `${SIZE - 1 - lastDomino.r1},${SIZE - 1 - lastDomino.c1}`;
      const k2 = `${SIZE - 1 - lastDomino.r2},${SIZE - 1 - lastDomino.c2}`;
      return !occupied.has(k1) && !occupied.has(k2) ? [k1, k2] : [];
    }
    return [];
  }, [anchor, lastDomino, occupied, winner]);

  return (
    <LabShell
      question="Why does the second player ALWAYS have a guaranteed winning strategy on a 6×6 grid?"
      note={
        winner === 'YOU'
          ? 'You win! AI had no legal adjacent pair left — you mastered the 180° symmetry pairing!'
          : winner === 'AI'
            ? aiFirst
              ? 'AI wins! No legal adjacent pairs left — next time mirror every AI move across the centre to guarantee a win.'
              : 'AI wins! AI copied every move across the 180° centre, forcing Player 1 to run out first.'
            : aiFirst
              ? 'You are Player 2! Tap any highlighted 180°-symmetric twin of AI’s move (dashed purple) to guarantee a win!'
              : 'You are Player 1: tap 2 adjacent squares. Notice AI always plays the exact 180° symmetric partner!'
      }
    >
      {/* Single Clean Control Row */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-1.5">
          <Pill active={!aiFirst} onClick={() => handleReset(false)}>
            Play First (vs Mirror AI)
          </Pill>
          <Pill active={aiFirst} onClick={() => handleReset(true)}>
            Play Second (Use 180° Strategy!)
          </Pill>
        </div>
        <Pill active={showTwin} onClick={() => setShowTwin((v) => !v)}>
          180° Twin Guide
        </Pill>
      </div>

      <Scene>
        <div className="flex flex-col items-center gap-3">
          <div className="relative p-2">
            {/* Underlying 6×6 clickable grid */}
            <div className="grid grid-cols-6 gap-1">
              {Array.from({ length: SIZE }, (_, r) =>
                Array.from({ length: SIZE }, (_, c) => {
                  const key = `${r},${c}`;
                  const cell = occupied.get(key);
                  const isAnchor = anchor && anchor[0] === r && anchor[1] === c;
                  const isValidNeighbor =
                    anchor && !cell && Math.abs(anchor[0] - r) + Math.abs(anchor[1] - c) === 1;
                  const isTwinGuide = showTwin && !cell && twinHint.includes(key);

                  let cls = 'border border-slate-200/80 bg-slate-50/70 hover:bg-slate-100';
                  if (cell) cls = 'border-transparent bg-transparent';
                  else if (isAnchor) cls = 'border border-teal-600 bg-teal-100 ring-2 ring-teal-400';
                  else if (isValidNeighbor) cls = 'border border-teal-400 bg-teal-50';
                  else if (isTwinGuide) cls = 'border-2 border-dashed border-purple-500 bg-purple-50';

                  return (
                    <button
                      key={key}
                      type="button"
                      disabled={Boolean(cell || winner)}
                      onClick={() => handleCellClick(r, c)}
                      className={`flex h-9 w-9 items-center justify-center rounded font-mono text-[10px] font-bold transition ${
                        cell || winner ? 'cursor-default' : 'cursor-pointer'
                      } ${cls}`}
                    />
                  );
                })
              )}
            </div>

            {/* Joined 2×1 domino pill overlay (no inner seam!) */}
            <div
              className="pointer-events-none absolute inset-2 z-10 grid grid-cols-6 grid-rows-6 gap-1"
              aria-hidden="true"
            >
              {dominoes.map((d, idx) => {
                const rStart = Math.min(d.r1, d.r2) + 1;
                const rEnd = Math.max(d.r1, d.r2) + 2;
                const cStart = Math.min(d.c1, d.c2) + 1;
                const cEnd = Math.max(d.c1, d.c2) + 2;
                const isYou = d.owner === 'YOU';
                return (
                  <div
                    key={idx}
                    style={{ gridRow: `${rStart} / ${rEnd}`, gridColumn: `${cStart} / ${cEnd}` }}
                    className={`flex items-center justify-center rounded-lg border-2 font-mono text-[10px] font-extrabold tracking-wide ${
                      isYou
                        ? 'border-teal-700 bg-teal-500 text-white'
                        : 'border-amber-600 bg-amber-400 text-slate-900'
                    }`}
                  >
                    {isYou ? 'YOU' : 'AI'}
                  </div>
                );
              })}
            </div>

            {/* Centre Point Marker (between 3rd & 4th cols/rows) */}
            <div className="pointer-events-none absolute top-1/2 left-1/2 z-20 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-purple-600 ring-2 ring-white" />
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4 text-xs font-medium text-slate-600">
            <span className="inline-flex items-center gap-1.5">
              <span className="h-3 w-3 rounded bg-teal-500" /> You ({dominoes.filter((d) => d.owner === 'YOU').length})
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-3 w-3 rounded bg-amber-400" /> AI ({dominoes.filter((d) => d.owner === 'AI').length})
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-purple-600" /> 180° Symmetry Centre
            </span>
          </div>
        </div>
      </Scene>
    </LabShell>
  );
}
