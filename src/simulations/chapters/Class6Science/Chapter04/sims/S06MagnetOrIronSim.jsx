import { useState } from 'react';
import { RefreshCw } from 'lucide-react';
import { BarMagnetSVG, LabShell, Pill, Scene } from './LabUI';

const MYSTERIES = [
  { magnetBar: 'A', magnetNorthRight: false },
  { magnetBar: 'B', magnetNorthRight: true },
  { magnetBar: 'A', magnetNorthRight: true },
  { magnetBar: 'B', magnetNorthRight: false },
];

export function S06MagnetOrIronSim() {
  const [mysteryIdx, setMysteryIdx] = useState(0);
  const [testTarget, setTestTarget] = useState('A');
  const [testEnd, setTestEnd] = useState('left');
  const [probeNorthRight, setProbeNorthRight] = useState(false);
  const [approached, setApproached] = useState(false);
  const [guessMagnet, setGuessMagnet] = useState(null);
  const [guessLeftPole, setGuessLeftPole] = useState('N');
  const [sawRepulsion, setSawRepulsion] = useState(false);

  const mystery = MYSTERIES[mysteryIdx];
  const isTargetMagnet = testTarget === mystery.magnetBar;
  const targetLeftPole = mystery.magnetNorthRight ? 'S' : 'N';
  const targetRightPole = mystery.magnetNorthRight ? 'N' : 'S';
  const testedBarPole = !isTargetMagnet ? 'IRON' : testEnd === 'left' ? targetLeftPole : targetRightPole;

  const probeFacingPole =
    testEnd === 'left'
      ? probeNorthRight ? 'N' : 'S'
      : probeNorthRight ? 'S' : 'N';

  const isRepelling = approached && isTargetMagnet && testedBarPole === probeFacingPole;
  const isAttracting = approached && !isRepelling;

  function testEndSpot(target, end) {
    setTestTarget(target);
    setTestEnd(end);
    setApproached(true);
    const targetIsMag = target === mystery.magnetBar;
    const endPole = !targetIsMag ? 'IRON' : end === 'left' ? targetLeftPole : targetRightPole;
    const pPole = end === 'left' ? (probeNorthRight ? 'N' : 'S') : probeNorthRight ? 'S' : 'N';
    if (targetIsMag && endPole === pPole) setSawRepulsion(true);
  }

  function flipProbe() {
    const nextNR = !probeNorthRight;
    setProbeNorthRight(nextNR);
    if (approached && isTargetMagnet) {
      const pPole = testEnd === 'left' ? (nextNR ? 'N' : 'S') : nextNR ? 'S' : 'N';
      if (testedBarPole === pPole) setSawRepulsion(true);
    }
  }

  function nextMystery() {
    setMysteryIdx((i) => (i + 1) % MYSTERIES.length);
    setApproached(false);
    setGuessMagnet(null);
    setSawRepulsion(false);
  }

  const solved =
    guessMagnet === mystery.magnetBar &&
    ((guessLeftPole === 'N' && !mystery.magnetNorthRight) || (guessLeftPole === 'S' && mystery.magnetNorthRight));

  const barYMap = { A: 92, B: 192 };
  const activeY = barYMap[testTarget];
  const barSlideOffset = isRepelling ? (testEnd === 'left' ? 28 : -28) : isAttracting ? (testEnd === 'left' ? -14 : 14) : 0;
  const probeX = testEnd === 'left' ? (approached ? 130 : 86) : approached ? 510 : 554;

  const noteText = solved
    ? `Correct! Bar ${mystery.magnetBar} repelled a like pole — repulsion proves it is a magnet and reveals its N and S poles.`
    : guessMagnet && guessMagnet !== mystery.magnetBar
      ? `Check Bar ${guessMagnet} again by flipping the test magnet — did it ever repel? Only a magnet repels!`
      : guessMagnet === mystery.magnetBar
        ? `Bar ${guessMagnet} is the magnet! Check which end repelled N or S and click Mark Poles if needed.`
        : !approached
          ? 'Click any end (1 or 2) of Bar A or Bar B to bring the test magnet near, then flip poles to look for repulsion.'
          : isRepelling
            ? `REPULSION! Bar ${testTarget}'s ${testEnd} end pushed away from ${probeFacingPole}, so that end is ${probeFacingPole}.`
            : `Attracted to ${probeFacingPole}. Flip the test magnet — iron attracts both poles, while a magnet repels its like pole.`;

  return (
    <LabShell question="How can repulsion distinguish a magnet from a magnetic material?" note={noteText} completed={solved}>
      <Scene>
        <svg viewBox="0 0 640 265" className="h-[250px] w-full bg-slate-50 sm:h-[300px]">
          {(['A', 'B']).map((barId) => {
            const y = barYMap[barId];
            const isMarkedGuess = guessMagnet === barId;
            const slide = testTarget === barId ? barSlideOffset : 0;
            const showPoles = solved && mystery.magnetBar === barId;
            return (
              <g key={barId}>
                <rect x="200" y={y - 34} width="240" height="68" rx="12" fill="#ffffff" stroke="#e2e8f0" strokeWidth="1.5" />
                <g transform={`translate(${slide} 0)`} style={{ transition: 'transform 320ms ease' }}>
                  <BarMagnetSVG
                    x={320}
                    y={y}
                    w={164}
                    h={36}
                    hiddenPoles={!showPoles}
                    northRight={showPoles ? mystery.magnetNorthRight : guessLeftPole === 'S'}
                    customLeftLabel={showPoles ? undefined : isMarkedGuess ? guessLeftPole : '1'}
                    customRightLabel={showPoles ? undefined : isMarkedGuess ? (guessLeftPole === 'N' ? 'S' : 'N') : '2'}
                    label={`Bar ${barId}`}
                    highlight={testTarget === barId}
                  />
                  {/* Direct clickable end hitboxes */}
                  <rect
                    x="236"
                    y={y - 20}
                    width="82"
                    height="40"
                    fill="transparent"
                    style={{ cursor: 'pointer' }}
                    onClick={() => testEndSpot(barId, 'left')}
                  />
                  <rect
                    x="322"
                    y={y - 20}
                    width="82"
                    height="40"
                    fill="transparent"
                    style={{ cursor: 'pointer' }}
                    onClick={() => testEndSpot(barId, 'right')}
                  />
                </g>
              </g>
            );
          })}

          <g transform={`translate(${probeX} ${activeY})`} style={{ transition: 'transform 320ms ease' }}>
            <BarMagnetSVG x={0} y={0} w={106} h={32} northRight={probeNorthRight} label="Test Magnet" />
          </g>

          {approached && (
            <g transform={`translate(${testEnd === 'left' ? 195 : 445} ${activeY - 38})`}>
              <rect x="-52" y="-12" width="104" height="22" rx="11" fill={isRepelling ? '#fef3c7' : '#ccfbf1'} stroke={isRepelling ? '#f59e0b' : '#0d9488'} />
              <text y="3" textAnchor="middle" fontSize="11" fontWeight="800" fill={isRepelling ? '#92400e' : '#115e59'}>
                {isRepelling ? 'REPELS!' : 'Attracts'}
              </text>
            </g>
          )}
        </svg>
      </Scene>

      <div className="flex flex-wrap items-center justify-center gap-1.5">
        <Pill active={false} onClick={flipProbe}>
          <span className="inline-flex items-center gap-1.5">
            <RefreshCw className="h-3.5 w-3.5" /> Flip Test Magnet
          </span>
        </Pill>
        <Pill active={guessMagnet === 'A'} onClick={() => setGuessMagnet('A')}>
          Bar A is Magnet
        </Pill>
        <Pill active={guessMagnet === 'B'} onClick={() => setGuessMagnet('B')}>
          Bar B is Magnet
        </Pill>
        {guessMagnet && (
          <Pill active={false} onClick={() => setGuessLeftPole((p) => (p === 'N' ? 'S' : 'N'))}>
            Mark Poles: {guessLeftPole} – {guessLeftPole === 'N' ? 'S' : 'N'}
          </Pill>
        )}
        <Pill active={false} onClick={nextMystery}>
          {sawRepulsion ? 'Next Mystery' : 'New Mystery'}
        </Pill>
      </div>
    </LabShell>
  );
}
