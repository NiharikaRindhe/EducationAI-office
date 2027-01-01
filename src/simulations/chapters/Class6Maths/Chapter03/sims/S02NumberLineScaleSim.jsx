import { useRef, useState } from 'react';
import { LabShell, Pill, Scene } from '../../Chapter01/sims/MathUI';
import { clamp, toSvgPoint } from '../../Chapter02/sims/geomUtils';

const PLACE_CARDS = [2180, 2754, 5030, 8400, 9590];

const TICK_LINES = [
  { id: 'a', label: 'Line A (2010–2020)', idx1: 4, v1: 2010, idx2: 6, v2: 2020 }, // step = 5
  { id: 'b', label: 'Line B (9996–9997)', idx1: 3, v1: 9996, idx2: 4, v2: 9997 }, // step = 1
  { id: 'c', label: 'Line C (15,077–15,083)', idx1: 0, v1: 15077, idx2: 6, v2: 15083 }, // step = 1
  { id: 'd', label: 'Line D (86,705–87,705)', idx1: 3, v1: 86705, idx2: 4, v2: 87705 }, // step = 1000
];

export function S02NumberLineScaleSim() {
  const svgRef = useRef(null);
  const [mode, setMode] = useState('place'); // 'place' | 'ticks'
  const [cardVal, setCardVal] = useState(2180);
  const [guessVal, setGuessVal] = useState(2500);
  const [checked, setChecked] = useState(false);
  const [dragging, setDragging] = useState(false);

  const [tickId, setTickId] = useState('a');
  const [revealed, setRevealed] = useState(false);

  const xLeft = 56;
  const xRight = 624;
  const minDomain = 1000;
  const maxDomain = 10000;

  function valToX(v) {
    return xLeft + ((v - minDomain) / (maxDomain - minDomain)) * (xRight - xLeft);
  }

  function updateGuessFromPointer(clientX, clientY) {
    const p = toSvgPoint(svgRef.current, clientX, clientY);
    const ratio = clamp((p.x - xLeft) / (xRight - xLeft), 0, 1);
    const raw = minDomain + ratio * (maxDomain - minDomain);
    setGuessVal(Math.round(raw));
    setChecked(false);
  }

  function handlePointerMove(e) {
    if (!dragging || mode !== 'place') return;
    updateGuessFromPointer(e.clientX, e.clientY);
  }

  function handleTrackPointerDown(e) {
    if (mode !== 'place') return;
    svgRef.current?.setPointerCapture?.(e.pointerId);
    updateGuessFromPointer(e.clientX, e.clientY);
    setDragging(true);
  }

  const lineMeta = TICK_LINES.find((l) => l.id === tickId);
  const stepSize = (lineMeta.v2 - lineMeta.v1) / (lineMeta.idx2 - lineMeta.idx1);
  const stepLabel = stepSize.toLocaleString('en-IN');
  const tickValues = Array.from({ length: 10 }, (_, i) => lineMeta.v1 + (i - lineMeta.idx1) * stepSize);
  const diffError = Math.abs(guessVal - cardVal);
  const baseThousand = Math.floor(cardVal / 1000) * 1000;
  const pctPastBase = Math.round(((cardVal - baseThousand) / 1000) * 100);
  const userX = valToX(guessVal);
  const targetX = valToX(cardVal);
  const userBadgeX = clamp(userX - 34, 8, 604);
  const targetBadgeX = clamp(targetX - 32, 8, 608);

  const noteText =
    mode === 'place'
      ? checked
        ? `Target ${cardVal.toLocaleString('en-IN')}: your marker sits at ${guessVal.toLocaleString('en-IN')} (offset ${diffError.toLocaleString('en-IN')} units). Notice ${cardVal.toLocaleString('en-IN')} is ${pctPastBase}% past ${baseThousand.toLocaleString('en-IN')} toward ${(baseThousand + 1000).toLocaleString('en-IN')}!`
        : `Click anywhere on the line or drag the orange pin onto ${cardVal.toLocaleString('en-IN')} along the linear 1,000–10,000 scale, then click Check Position.`
      : revealed
        ? `Gap count = ${lineMeta.idx2 - lineMeta.idx1}, difference = ${(lineMeta.v2 - lineMeta.v1).toLocaleString('en-IN')}, so each interval step = +${stepLabel}. Smallest = ${tickValues[0].toLocaleString('en-IN')}, largest = ${tickValues[9].toLocaleString('en-IN')}.`
        : `Two ticks are anchored at index #${lineMeta.idx1 + 1} (${lineMeta.v1.toLocaleString('en-IN')}) and #${lineMeta.idx2 + 1} (${lineMeta.v2.toLocaleString('en-IN')}). Click Reveal Equal Steps to fill all ticks.`;

  return (
    <LabShell
      question="How do linear scale positions and equal tick spacing determine missing values?"
      note={noteText}
    >
      <div className="flex flex-wrap items-center justify-center gap-2">
        <Pill active={mode === 'place'} onClick={() => setMode('place')}>
          Place on 1,000–10,000 Line
        </Pill>
        <Pill active={mode === 'ticks'} onClick={() => setMode('ticks')}>
          Missing Tick Detective (p. 59)
        </Pill>
      </div>

      {mode === 'place' ? (
        <div className="flex flex-wrap items-center justify-center gap-1.5">
          {PLACE_CARDS.map((v) => (
            <Pill
              key={v}
              active={cardVal === v}
              onClick={() => {
                setCardVal(v);
                setChecked(false);
              }}
            >
              {v.toLocaleString('en-IN')}
            </Pill>
          ))}
          <Pill active={checked} onClick={() => setChecked(true)}>
            Check Position
          </Pill>
        </div>
      ) : (
        <div className="flex flex-wrap items-center justify-center gap-1.5">
          {TICK_LINES.map((l) => (
            <Pill
              key={l.id}
              active={tickId === l.id}
              onClick={() => {
                setTickId(l.id);
                setRevealed(false);
              }}
            >
              {l.label}
            </Pill>
          ))}
          <Pill active={revealed} onClick={() => setRevealed((v) => !v)}>
            {revealed ? 'Hide Derived Ticks' : 'Reveal Equal Steps (+Δ)'}
          </Pill>
        </div>
      )}

      <Scene>
        <svg
          ref={svgRef}
          viewBox="0 0 680 230"
          onPointerMove={handlePointerMove}
          onPointerUp={() => setDragging(false)}
          onPointerCancel={() => setDragging(false)}
          className="mx-auto block h-auto max-h-[230px] w-full touch-none"
        >
          {mode === 'place' ? (
            <g>
              {/* Wide click-anywhere hit track */}
              <rect
                x={xLeft}
                y={104}
                width={xRight - xLeft}
                height={52}
                fill="transparent"
                className="cursor-pointer"
                onPointerDown={handleTrackPointerDown}
              />
              <line x1={xLeft} y1={134} x2={xRight} y2={134} stroke="#0f172a" strokeWidth={2.5} pointerEvents="none" />
              {Array.from({ length: 10 }, (_, i) => {
                const v = 1000 + i * 1000;
                const x = valToX(v);
                return (
                  <g key={v} pointerEvents="none">
                    <line x1={x} y1={122} x2={x} y2={146} stroke="#0f172a" strokeWidth={2} />
                    <text x={x} y={168} textAnchor="middle" className="fill-slate-600 font-mono text-[11px] font-bold">
                      {v === 10000 ? '10,000' : v.toLocaleString('en-IN')}
                    </text>
                  </g>
                );
              })}

              {/* Highlighted Target Exact Pin after Check (upper tier, never crosses tick labels) */}
              {checked && (
                <g pointerEvents="none">
                  <line x1={targetX} y1={48} x2={targetX} y2={134} stroke="#0f766e" strokeWidth={2.5} strokeDasharray="4 2" />
                  <circle cx={targetX} cy={134} r={5.5} fill="#0f766e" stroke="#ffffff" strokeWidth={2} />
                  <rect x={targetBadgeX} y={24} width={64} height={24} rx={8} fill="#0f766e" />
                  <text x={targetBadgeX + 32} y={40} textAnchor="middle" className="fill-white font-mono text-[12px] font-bold">
                    {cardVal.toLocaleString('en-IN')}
                  </text>
                </g>
              )}

              {/* User Draggable Pin (mid tier above line, never crosses tick labels) */}
              <g
                onPointerDown={(e) => {
                  svgRef.current?.setPointerCapture?.(e.pointerId);
                  setDragging(true);
                }}
                className="cursor-grab active:cursor-grabbing"
              >
                <line x1={userX} y1={96} x2={userX} y2={134} stroke="#d97706" strokeWidth={2.5} />
                <circle cx={userX} cy={134} r={8.5} fill="#d97706" fillOpacity="0.9" stroke="#ffffff" strokeWidth={2} />
                <rect x={userBadgeX} y={72} width={68} height={24} rx={8} fill="#fef3c7" stroke="#d97706" strokeWidth={1.5} />
                <text x={userBadgeX + 34} y={88} textAnchor="middle" className="fill-amber-900 font-mono text-[12px] font-bold">
                  {guessVal.toLocaleString('en-IN')}
                </text>
              </g>
            </g>
          ) : (
            <g>
              <line x1={xLeft} y1={120} x2={xRight} y2={120} stroke="#0f172a" strokeWidth={2.5} />
              {tickValues.map((val, idx) => {
                const x = xLeft + (idx / 9) * (xRight - xLeft);
                const isAnchor = idx === lineMeta.idx1 || idx === lineMeta.idx2;
                const isEdge = revealed && (idx === 0 || idx === 9);
                return (
                  <g key={idx}>
                    <line
                      x1={x}
                      y1={108}
                      x2={x}
                      y2={132}
                      stroke={isAnchor ? '#0f766e' : '#64748b'}
                      strokeWidth={isAnchor ? 3 : 1.5}
                    />
                    {idx < 9 && revealed && (
                      <text
                        x={x + (xRight - xLeft) / 18}
                        y={96}
                        textAnchor="middle"
                        className="fill-amber-700 font-mono text-[10px] font-bold"
                      >
                        +{stepLabel}
                      </text>
                    )}
                    {(isAnchor || revealed) && (
                      <text
                        x={x}
                        y={idx % 2 === 0 ? 156 : 176}
                        textAnchor="middle"
                        className={`font-mono text-[11px] font-bold ${
                          isAnchor ? 'fill-teal-800' : isEdge ? 'fill-indigo-700' : 'fill-slate-600'
                        }`}
                      >
                        {val.toLocaleString('en-IN')}
                      </text>
                    )}
                    {!isAnchor && !revealed && (
                      <text x={x} y={156} textAnchor="middle" className="fill-slate-400 font-mono text-[12px] font-bold">
                        ?
                      </text>
                    )}
                  </g>
                );
              })}

              <rect x={165} y={24} width={350} height={32} rx={16} fill="#ffffff" stroke="#e2e8f0" />
              <text x={340} y={44} textAnchor="middle" className="fill-slate-700 font-mono text-[12px] font-bold">
                Step Δ = ({lineMeta.v2.toLocaleString('en-IN')} − {lineMeta.v1.toLocaleString('en-IN')}) ÷ {lineMeta.idx2 - lineMeta.idx1} = {revealed ? stepLabel : '?'}
              </text>
            </g>
          )}
        </svg>
      </Scene>
    </LabShell>
  );
}
