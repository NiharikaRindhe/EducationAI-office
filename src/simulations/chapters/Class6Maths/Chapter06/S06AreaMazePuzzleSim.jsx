import { useState } from 'react';
import { LabShell, Pill, Scene } from '../Chapter01/sims/MathUI';
import { CH06_S06_MAZES } from './ch06Configs';

function MazeDiagram({ mazeId, solved, showHint }) {
  if (mazeId === 'a') {
    return (
      <svg viewBox="0 0 280 185" className="mx-auto h-auto w-full max-w-[270px] select-none">
        <rect x="30" y="20" width="80" height="65" fill="#ffffff" stroke="#334155" strokeWidth="2" />
        <rect x="110" y="20" width="140" height="65" fill="#ffffff" stroke="#334155" strokeWidth="2" />
        <rect x="30" y="85" width="80" height="80" fill="#ffffff" stroke="#334155" strokeWidth="2" />
        <rect
          x="110"
          y="85"
          width="140"
          height="80"
          fill={solved ? '#d1fae5' : '#ffe4e6'}
          stroke="#334155"
          strokeWidth="2"
        />
        <text x="70" y="57" textAnchor="middle" className="fill-slate-900 font-mono text-xs font-bold">13 sq cm</text>
        <text x="180" y="57" textAnchor="middle" className="fill-slate-900 font-mono text-xs font-bold">26 sq cm</text>
        <text x="70" y="130" textAnchor="middle" className="fill-slate-900 font-mono text-xs font-bold">15 sq cm</text>
        <text x="180" y="130" textAnchor="middle" className={`${solved ? 'fill-emerald-800' : 'fill-rose-800'} font-mono text-sm font-bold`}>
          {solved ? '30 sq cm' : '? sq cm'}
        </text>
      </svg>
    );
  }

  if (mazeId === 'b') {
    return (
      <svg viewBox="-8 0 278 210" className="mx-auto h-auto w-full max-w-[268px] select-none">
        {/* Bottom rect 5x2 = 10 */}
        <rect x="35" y="145" width="110" height="45" fill="#ffffff" stroke="#334155" strokeWidth="2" />
        {/* Middle vertical rect 2x5 = 10 */}
        <rect x="100" y="30" width="45" height="115" fill="#ffffff" stroke="#334155" strokeWidth="2" />
        {/* Top-right target rect 3x3 = 9 */}
        <rect
          x="145"
          y="30"
          width="75"
          height="70"
          fill={solved ? '#d1fae5' : '#ffe4e6'}
          stroke="#334155"
          strokeWidth="2"
        />
        <text x="90" y="172" textAnchor="middle" className="fill-slate-900 font-mono text-xs font-bold">10 sq cm</text>
        <text x="122" y="90" textAnchor="middle" className="fill-slate-900 font-mono text-[11px] font-bold">10</text>
        <text x="182" y="70" textAnchor="middle" className={`${solved ? 'fill-emerald-800' : 'fill-rose-800'} font-mono text-xs font-bold`}>
          {solved ? '9 sq cm' : '? sq cm'}
        </text>

        {/* Left vertical bracket for 2 cm */}
        <path d="M 32 145 H 28 V 190 H 32" fill="none" stroke="#64748b" strokeWidth="1.2" />
        <text x="11" y="172" textAnchor="middle" className="fill-slate-700 font-mono text-[11px] font-bold">2 cm</text>
        <text x="67" y="137" textAnchor="middle" className="fill-slate-700 font-mono text-[11px] font-bold">3 cm</text>
        <text x="182" y="21" textAnchor="middle" className="fill-slate-700 font-mono text-[11px] font-bold">3 cm</text>
        {/* Right vertical bracket for 2 cm step */}
        <path d="M 148 100 H 152 V 145 H 148" fill="none" stroke="#64748b" strokeWidth="1.2" />
        <text x="171" y="126" textAnchor="middle" className="fill-slate-700 font-mono text-[11px] font-bold">2 cm</text>
        {showHint && (
          <text x="122" y="24" textAnchor="middle" className="fill-sky-700 font-mono text-[10px] font-bold">w=2, h=5</text>
        )}
      </svg>
    );
  }

  if (mazeId === 'c') {
    return (
      <svg viewBox="0 0 270 210" className="mx-auto h-auto w-full max-w-[260px] select-none">
        {/* Top rect 4x4 = 16 */}
        <rect
          x="55"
          y="20"
          width="65"
          height="52"
          fill={solved ? '#d1fae5' : '#ffe4e6'}
          stroke="#334155"
          strokeWidth="2"
        />
        {/* Middle rect 7x6 = 42 */}
        <rect x="55" y="72" width="112" height="68" fill="#ffffff" stroke="#334155" strokeWidth="2" />
        {/* Bottom rect 12x5 = 60 */}
        <rect x="55" y="140" width="190" height="55" fill="#ffffff" stroke="#334155" strokeWidth="2" />

        <text x="88" y="50" textAnchor="middle" className={`${solved ? 'fill-emerald-800' : 'fill-rose-800'} font-mono text-xs font-bold`}>
          {solved ? '16 sq cm' : '? sq cm'}
        </text>
        <text x="111" y="110" textAnchor="middle" className="fill-slate-900 font-mono text-xs font-bold">42 sq cm</text>
        <text x="150" y="172" textAnchor="middle" className="fill-slate-900 font-mono text-xs font-bold">60 sq cm</text>

        {/* Left vertical bracket spanning full 15 cm height */}
        <path d="M 51 20 H 46 V 195 H 51" fill="none" stroke="#64748b" strokeWidth="1.2" />
        <text x="23" y="112" textAnchor="middle" className="fill-slate-700 font-mono text-[11px] font-bold">15 cm</text>
        <text x="145" y="65" textAnchor="middle" className="fill-slate-700 font-mono text-[11px] font-bold">3 cm</text>
        <text x="184" y="110" textAnchor="middle" className="fill-slate-700 font-mono text-[11px] font-bold">6 cm</text>
        <text x="210" y="133" textAnchor="middle" className="fill-slate-700 font-mono text-[11px] font-bold">5 cm</text>
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 280 195" className="mx-auto h-auto w-full max-w-[276px] select-none">
      {/* Left rect 38 sq cm */}
      <rect x="40" y="38" width="90" height="140" fill="#ffffff" stroke="#334155" strokeWidth="2" />
      {/* Right bottom rect 18 sq cm */}
      <rect x="130" y="102" width="90" height="76" fill="#ffffff" stroke="#334155" strokeWidth="2" />
      {/* Ghost extension on hint */}
      {showHint && (
        <>
          <rect
            x="130"
            y="38"
            width="90"
            height="64"
            fill="#dbeafe"
            stroke="#2563eb"
            strokeWidth="1.8"
            strokeDasharray="4,3"
          />
          <text x="175" y="74" textAnchor="middle" className="fill-blue-800 font-mono text-xs font-bold">
            4×5 = 20
          </text>
        </>
      )}

      <rect
        x="62"
        y="12"
        width="46"
        height="20"
        rx="4"
        fill={solved ? '#d1fae5' : '#ffe4e6'}
        stroke="#334155"
        strokeWidth="1.2"
      />
      <text x="85" y="26" textAnchor="middle" className={`${solved ? 'fill-emerald-900' : 'fill-rose-900'} font-mono text-xs font-bold`}>
        {solved ? '5 cm' : '? cm'}
      </text>

      <text x="85" y="112" textAnchor="middle" className="fill-slate-900 font-mono text-xs font-bold">38 sq cm</text>
      <text x="175" y="144" textAnchor="middle" className="fill-slate-900 font-mono text-xs font-bold">18 sq cm</text>
      {/* Right vertical bracket for 4 cm step height */}
      <path d="M 224 38 H 229 V 102 H 224" fill="none" stroke="#64748b" strokeWidth="1.2" />
      <text x="238" y="74" textAnchor="start" className="fill-slate-700 font-mono text-[11px] font-bold">4 cm</text>
      <text x="175" y="96" textAnchor="middle" className="fill-slate-700 font-mono text-[11px] font-bold">5 cm</text>
    </svg>
  );
}

export default function S06AreaMazePuzzleSim() {
  const [mazeId, setMazeId] = useState('a');
  const [picked, setPicked] = useState(null);
  const [showHint, setShowHint] = useState(false);

  const maze = CH06_S06_MAZES.find((m) => m.id === mazeId) || CH06_S06_MAZES[0];
  const isSolved = picked === maze.answer;

  const handleSelectMaze = (id) => {
    setMazeId(id);
    setPicked(null);
    setShowHint(false);
  };

  return (
    <LabShell
      question={maze.question}
      note={
        isSolved
          ? `Solved ${maze.label}! ${maze.stepHint}`
          : picked !== null
            ? `Not quite — try again!${showHint ? ` ${maze.stepHint}` : ''}`
            : showHint
              ? maze.stepHint
              : 'Use shared edge ratios or extend blocks cleanly with integers — no awkward fractions needed.'
      }
    >
      {/* Single Clean Control Row */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-1.5">
          {CH06_S06_MAZES.map((m) => (
            <Pill key={m.id} active={mazeId === m.id} onClick={() => handleSelectMaze(m.id)}>
              {m.label}
            </Pill>
          ))}
        </div>
        <Pill active={showHint} onClick={() => setShowHint((h) => !h)}>
          {mazeId === 'd' ? 'Extend 4×5 Block' : 'Logic Step'}
        </Pill>
      </div>

      <Scene>
        <div className="grid gap-4 md:grid-cols-[1.2fr_1fr] md:items-center">
          <MazeDiagram mazeId={maze.id} solved={isSolved} showHint={showHint || isSolved} />

          <div className="space-y-2.5 text-center">
            <div className="text-xs font-semibold text-slate-600">Select the missing value:</div>
            <div className="grid grid-cols-2 gap-2">
              {maze.options.map((opt) => {
                const chosen = picked === opt;
                const correct = opt === maze.answer;
                let cls = 'bg-slate-100 text-slate-800 hover:bg-amber-50 hover:text-amber-900';
                if (chosen && correct) cls = 'bg-emerald-500 text-white';
                else if (chosen) cls = 'bg-rose-50 text-rose-700 ring-1 ring-rose-300';

                return (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => setPicked(opt)}
                    className={`cursor-pointer rounded-xl py-2.5 font-mono text-sm font-bold transition ${cls}`}
                  >
                    {opt} {maze.unit}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </Scene>
    </LabShell>
  );
}
