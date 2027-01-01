import { useState } from 'react';
import { useTick } from './labHooks';
import { BarMagnetSVG, LabShell, Pill, Scene, SliderRow } from './LabUI';

export function S08UseAndStorageSim() {
  const t = useTick(true);
  const [mode, setMode] = useState('pencilbox'); // 'pencilbox' | 'crane' | 'storage' | 'cars'
  const [boxOpen, setBoxOpen] = useState(true);
  const [craneX, setCraneX] = useState(195);
  const [craneLift, setCraneLift] = useState(false);
  const [oppositePoles, setOppositePoles] = useState(false);
  const [woodSpacer, setWoodSpacer] = useState(false);
  const [ironKeepers, setIronKeepers] = useState(false);
  const [carFlip, setCarFlip] = useState(true);
  const [carsReleased, setCarsReleased] = useState(false);
  const [usedOnce, setUsedOnce] = useState(false);

  const craneOverHeap = craneX < 340;
  const craneOverBin = craneX >= 420;
  const scrapHeld = craneLift && craneOverHeap;

  const storageCorrect = oppositePoles && woodSpacer && ironKeepers;
  const completed = usedOnce && storageCorrect;

  const noteText =
    mode === 'pencilbox'
      ? boxOpen
        ? 'Close the pencil box to see the hidden magnet hold the lid shut.'
        : 'Magnetic clasp engaged! Now check Safe Storage to complete the lab.'
      : mode === 'crane'
        ? 'Move the crane and lift — it pulls only iron scrap and leaves plastic and wood behind.'
        : mode === 'storage'
          ? storageCorrect
            ? 'Stored safely: opposite poles aligned, wood spacer between, and soft iron keepers across both ends. Avoid heat or dropping!'
            : 'Store magnets in pairs with opposite poles aligned, wood between, and soft iron keepers across ends.'
          : carFlip
            ? 'Like poles facing push the toy cars apart.'
            : 'Unlike poles facing pull the toy cars together.';

  return (
    <LabShell question="How are magnets used, and how should they be stored?" note={noteText} completed={completed}>
      <div className="flex flex-wrap justify-center gap-1.5">
        <Pill active={mode === 'pencilbox'} onClick={() => setMode('pencilbox')}>Pencil Box</Pill>
        <Pill active={mode === 'crane'} onClick={() => setMode('crane')}>Scrap Crane</Pill>
        <Pill active={mode === 'storage'} onClick={() => setMode('storage')}>Safe Storage</Pill>
        <Pill active={mode === 'cars'} onClick={() => setMode('cars')}>Toy Cars (Example)</Pill>
      </div>

      <Scene>
        {mode === 'pencilbox' && (
          <svg viewBox="0 0 640 265" className="h-[245px] w-full bg-slate-50 sm:h-[295px]">
            <rect x="0" y="214" width="640" height="51" fill="#e2e8f0" />
            <g transform="translate(320 172)">
              <rect x="-135" y="-22" width="270" height="56" rx="12" fill="#0d9488" stroke="#115e59" strokeWidth="2.5" />
              {boxOpen && (
                <g>
                  <rect x="-105" y="-12" width="160" height="10" rx="3" fill="#fbbf24" stroke="#92400e" strokeWidth="1" />
                  <rect x="-90" y="4" width="150" height="10" rx="3" fill="#38bdf8" stroke="#0369a1" strokeWidth="1" />
                </g>
              )}
              <rect x="-24" y="-25" width="48" height="10" rx="3" fill="#94a3b8" stroke="#334155" strokeWidth="1.5" />
              <g
                transform={`translate(0 -22) rotate(${boxOpen ? -38 : 0}, -135, 0)`}
                style={{ transition: 'transform 420ms cubic-bezier(0.22, 1, 0.36, 1)' }}
              >
                <rect x="-135" y="-36" width="270" height="36" rx="10" fill="#5eead4" stroke="#0f766e" strokeWidth="2.5" />
                <rect x="-20" y="-10" width="40" height="10" rx="3" fill="#dc2626" stroke="#7f1d1d" strokeWidth="1.2" />
                <text x="0" y="-17" textAnchor="middle" fontSize="11" fontWeight="700" fill="#134e4a">Magnet</text>
              </g>
              {!boxOpen && (
                <circle cx="0" cy="-22" r={16 + Math.sin(t * 4) * 2} fill="none" stroke="#f59e0b" strokeWidth="2.5" opacity="0.8" />
              )}
            </g>
          </svg>
        )}

        {mode === 'crane' && (
          <svg viewBox="0 0 640 265" className="h-[245px] w-full bg-slate-50 sm:h-[295px]">
            <rect x="0" y="214" width="640" height="51" fill="#cbd5e1" />
            <rect x="70" y="24" width="500" height="14" rx="4" fill="#f59e0b" stroke="#92400e" strokeWidth="2" />
            <rect x="70" y="24" width="16" height="190" fill="#d97706" />

            <g transform={`translate(${craneX} 38)`} style={{ transition: 'transform 180ms ease-out' }}>
              <rect x="-24" y="-16" width="48" height="22" rx="5" fill="#334155" />
              <line x1="0" y1="6" x2="0" y2={craneLift ? 52 : 122} stroke="#475569" strokeWidth="3.5" style={{ transition: 'all 320ms ease' }} />
              <g transform={`translate(0 ${craneLift ? 58 : 128})`} style={{ transition: 'transform 320ms ease' }}>
                <rect x="-42" y="-10" width="84" height="24" rx="6" fill="#dc2626" stroke="#7f1d1d" strokeWidth="2" />
                <text y="6" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#ffffff">MAGNET</text>
                {(scrapHeld || (craneLift && craneOverBin)) && (
                  <g transform="translate(0 18)">
                    <rect x="-26" y="0" width="20" height="8" rx="2" fill="#64748b" stroke="#1e293b" />
                    <rect x="4" y="2" width="22" height="7" rx="2" fill="#475569" stroke="#1e293b" />
                  </g>
                )}
              </g>
            </g>

            <g transform="translate(185 210)">
              <text x="0" y="34" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#334155">Mixed Scrap</text>
              <rect x="-78" y="-16" width="38" height="16" rx="4" fill="#38bdf8" stroke="#0284c7" />
              <rect x="34" y="-14" width="42" height="14" rx="3" fill="#d97706" stroke="#78350f" />
              {!scrapHeld && !(craneLift && craneOverBin) && (
                <>
                  <rect x="-32" y="-26" width="24" height="8" rx="2" fill="#64748b" stroke="#1e293b" />
                  <rect x="4" y="-24" width="26" height="8" rx="2" fill="#475569" stroke="#1e293b" />
                </>
              )}
            </g>

            <g transform="translate(490 210)">
              <path d="M -56 -48 H 56 L 46 4 H -46 Z" fill="#e0f2fe" stroke="#0284c7" strokeWidth="2.5" />
              <text y="-20" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0369a1">Iron Bin</text>
            </g>
          </svg>
        )}

        {mode === 'storage' && (
          <svg viewBox="0 0 640 265" className="h-[245px] w-full bg-slate-50 sm:h-[295px]">
            <g transform="translate(320 132)">
              <BarMagnetSVG x={0} y={oppositePoles ? -36 : -48} w={220} h={36} northRight={false} />
              {woodSpacer && (
                <g>
                  <rect x="-106" y="-17" width="212" height="34" rx="3" fill="#e6c79c" stroke="#a47148" strokeWidth="2" />
                  <text y="4" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#582f0e">Wood Spacer</text>
                </g>
              )}
              <BarMagnetSVG x={0} y={oppositePoles ? 36 : 48} w={220} h={36} northRight={oppositePoles} />
              {ironKeepers && (
                <>
                  <rect x="-136" y="-56" width="24" height="112" rx="4" fill="#64748b" stroke="#1e293b" strokeWidth="2" />
                  <rect x="112" y="-56" width="24" height="112" rx="4" fill="#64748b" stroke="#1e293b" strokeWidth="2" />
                  <text x="-150" y="4" textAnchor="end" fontSize="11" fontWeight="700" fill="#334155">Iron keeper</text>
                  <text x="150" y="4" textAnchor="start" fontSize="11" fontWeight="700" fill="#334155">Iron keeper</text>
                </>
              )}
              {!oppositePoles && (
                <text y="98" textAnchor="middle" fontSize="12" fontWeight="700" fill="#dc2626">
                  Like poles on same side weaken — align opposite poles!
                </text>
              )}
            </g>
          </svg>
        )}

        {mode === 'cars' && (
          <svg viewBox="0 0 640 265" className="h-[245px] w-full bg-slate-50 sm:h-[295px]">
            <rect x="0" y="206" width="640" height="59" fill="#e2e8f0" />
            <line x1="0" y1="206" x2="640" y2="206" stroke="#94a3b8" strokeWidth="2" />
            <g transform={`translate(${carsReleased ? (carFlip ? 115 : 238) : 210} 180)`} style={{ transition: 'transform 600ms cubic-bezier(0.22, 1, 0.36, 1)' }}>
              <rect x="-56" y="-22" width="112" height="28" rx="6" fill="#0ea5e9" stroke="#0369a1" strokeWidth="2" />
              <circle cx="-34" cy="14" r="12" fill="#1e293b" />
              <circle cx="34" cy="14" r="12" fill="#1e293b" />
              <BarMagnetSVG x={0} y={-36} w={104} h={24} northRight={false} />
            </g>
            <g transform={`translate(${carsReleased ? (carFlip ? 525 : 402) : 430} 180)`} style={{ transition: 'transform 600ms cubic-bezier(0.22, 1, 0.36, 1)' }}>
              <rect x="-56" y="-22" width="112" height="28" rx="6" fill="#10b981" stroke="#047857" strokeWidth="2" />
              <circle cx="-34" cy="14" r="12" fill="#1e293b" />
              <circle cx="34" cy="14" r="12" fill="#1e293b" />
              <BarMagnetSVG x={0} y={-36} w={104} h={24} northRight={carFlip} />
            </g>
          </svg>
        )}
      </Scene>

      {mode === 'pencilbox' && (
        <div className="flex justify-center">
          <Pill active={!boxOpen} onClick={() => { setBoxOpen((v) => !v); setUsedOnce(true); }}>
            {boxOpen ? 'Close Box' : 'Open Box'}
          </Pill>
        </div>
      )}

      {mode === 'crane' && (
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
          <div className="flex-1">
            <SliderRow label="Move crane" value={craneX} min={130} max={500} onChange={setCraneX} suffix=" px" />
          </div>
          <Pill active={craneLift} onClick={() => { setCraneLift((v) => !v); setUsedOnce(true); }}>
            {craneLift ? 'Drop Scrap' : 'Lift Iron'}
          </Pill>
        </div>
      )}

      {mode === 'storage' && (
        <div className="flex flex-wrap justify-center gap-1.5">
          <Pill active={oppositePoles} onClick={() => setOppositePoles((v) => !v)}>1. Opposite Poles</Pill>
          <Pill active={woodSpacer} onClick={() => setWoodSpacer((v) => !v)}>2. Wood Spacer</Pill>
          <Pill active={ironKeepers} onClick={() => setIronKeepers((v) => !v)}>3. Iron Keepers</Pill>
        </div>
      )}

      {mode === 'cars' && (
        <div className="flex justify-center gap-2">
          <Pill active={false} onClick={() => { setCarFlip((v) => !v); setCarsReleased(false); }}>
            Flip Magnet
          </Pill>
          <Pill active={carsReleased} onClick={() => setCarsReleased((v) => !v)}>
            {carsReleased ? 'Reset Cars' : 'Release Cars'}
          </Pill>
        </div>
      )}
    </LabShell>
  );
}
