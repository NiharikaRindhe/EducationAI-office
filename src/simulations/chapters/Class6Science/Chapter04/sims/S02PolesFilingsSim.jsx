import { useMemo, useState } from 'react';
import { buildIronFilings, halton, lerp } from './magnetPhysics';
import { useTick } from './labHooks';
import { BarMagnetSVG, LabShell, Pill, Scene, SliderRow } from './LabUI';

const DISH_PINS = Array.from({ length: 22 }, (_, i) => ({
  id: i,
  x: 155 + halton(i + 1, 2) * 330,
  y: 228 + (halton(i + 1, 3) - 0.5) * 16,
  rot: (halton(i + 1, 5) - 0.5) * 70,
  zone: i < 10 ? 'A' : i === 10 ? 'B' : 'C',
}));

export function S02PolesFilingsSim() {
  const t = useTick(true);
  const [tab, setTab] = useState('filings'); // 'filings' | 'pins' | 'break'
  const [shape, setShape] = useState('bar'); // 'bar' | 'horseshoe' | 'ring'
  const [sprinkled, setSprinkled] = useState(false);
  const [taps, setTaps] = useState(0);
  const [markedPoles, setMarkedPoles] = useState({ N: false, S: false });
  const [dipDepth, setDipDepth] = useState(0);
  const [hasDipped, setHasDipped] = useState(false);
  const [pieces, setPieces] = useState(1);

  const filings = useMemo(() => buildIronFilings(shape, 195), [shape]);
  const tapProgress = taps / 3;
  const patternShown = sprinkled && taps >= 2;
  const completed = patternShown && markedPoles.N && markedPoles.S;

  const poleCoords =
    shape === 'bar'
      ? { N: { x: 234, y: 154 }, S: { x: 406, y: 154 } }
      : shape === 'horseshoe'
        ? { N: { x: 266, y: 210 }, S: { x: 374, y: 210 } }
        : { N: { x: 320, y: 114 }, S: { x: 320, y: 194 } };

  const pinsMagnetY = 78 + (dipDepth / 100) * 114;

  const noteText =
    tab === 'filings'
      ? !sprinkled
        ? 'Sprinkle iron filings onto the sheet, then tap the paper and click both ? ends to mark N and S poles.'
        : !patternShown
          ? 'Tap the paper to align the filings — watch them pack densest at the two poles.'
          : !markedPoles.N || !markedPoles.S
            ? 'Click both ? spots where the filings gather thickest to mark the North and South poles.'
            : 'Filings cluster heaviest at the poles — magnetic strength is greatest near the ends.'
      : tab === 'pins'
        ? hasDipped
          ? 'Most pins cling at the North and South ends (A and C), with almost none in the centre (B).'
          : 'Lower the magnet into the dish of pins, then lift it up to compare pole strength.'
        : 'Model: Breaking a magnet creates smaller magnets — every piece still has both N and S poles.';

  return (
    <LabShell question="Where is a magnet strongest?" note={noteText} completed={completed}>
      <div className="flex flex-wrap justify-center gap-1.5">
        <Pill active={tab === 'filings'} onClick={() => setTab('filings')}>
          Iron Filings
        </Pill>
        <Pill active={tab === 'pins'} onClick={() => setTab('pins')}>
          Dish of Pins
        </Pill>
        <Pill active={tab === 'break'} onClick={() => setTab('break')}>
          Break Magnet (Model)
        </Pill>
      </div>

      <Scene>
        {tab === 'filings' && (
          <svg viewBox="0 0 640 290" className="h-[270px] w-full bg-slate-100 sm:h-[320px]">
            <rect x="86" y="28" width="468" height="236" rx="12" fill="#ffffff" stroke="#cbd5e1" strokeWidth="2" />

            <g opacity={sprinkled ? 0.5 : 0.92}>
              {shape === 'bar' && <BarMagnetSVG x={320} y={154} w={210} h={42} customLeftLabel="?" customRightLabel="?" />}
              {shape === 'horseshoe' && (
                <g transform="translate(320 150)">
                  <path d="M -54 62 V -26 A 54 54 0 0 1 0 -80" fill="none" stroke="#dc2626" strokeWidth="30" />
                  <path d="M 54 62 V -26 A 54 54 0 0 0 0 -80" fill="none" stroke="#2563eb" strokeWidth="30" />
                </g>
              )}
              {shape === 'ring' && (
                <g transform="translate(320 154)">
                  <path d="M -56 0 A 56 56 0 0 1 56 0 Z" fill="#dc2626" stroke="#1e293b" strokeWidth="1.5" />
                  <path d="M -56 0 A 56 56 0 0 0 56 0 Z" fill="#2563eb" stroke="#1e293b" strokeWidth="1.5" />
                  <circle r="21" fill="#ffffff" stroke="#334155" strokeWidth="1.5" />
                </g>
              )}
            </g>

            {sprinkled &&
              filings.map((f) => {
                const fx = lerp(f.x0, f.x1, tapProgress);
                const fy = lerp(f.y0, f.y1, tapProgress) - 4;
                const ang = lerp(f.angle0, f.angle1, tapProgress);
                return (
                  <line
                    key={f.id}
                    x1={-f.len / 2}
                    y1="0"
                    x2={f.len / 2}
                    y2="0"
                    stroke="#334155"
                    strokeWidth="2.1"
                    strokeLinecap="round"
                    transform={`translate(${fx} ${fy}) rotate(${ang})`}
                    style={{ transition: 'transform 480ms cubic-bezier(0.22, 1, 0.36, 1)' }}
                  />
                );
              })}

            {(['N', 'S']).map((poleKey) => {
              const pt = poleCoords[poleKey];
              const isMarked = markedPoles[poleKey];
              return (
                <g
                  key={poleKey}
                  transform={`translate(${pt.x} ${pt.y})`}
                  role="button"
                  tabIndex={0}
                  onClick={() => setMarkedPoles((prev) => ({ ...prev, [poleKey]: !prev[poleKey] }))}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setMarkedPoles((prev) => ({ ...prev, [poleKey]: !prev[poleKey] }));
                    }
                  }}
                  style={{ cursor: 'pointer' }}
                  aria-label={`Mark ${poleKey === 'N' ? 'North' : 'South'} pole`}
                >
                  <circle
                    r="18"
                    fill={isMarked ? (poleKey === 'N' ? '#dc2626' : '#2563eb') : '#ffffff'}
                    fillOpacity={isMarked ? 0.95 : 0.85}
                    stroke={isMarked ? '#ffffff' : '#0f766e'}
                    strokeWidth="2.2"
                    strokeDasharray={isMarked ? undefined : '4 3'}
                  />
                  <text y="4" textAnchor="middle" fontSize="12" fontWeight="800" fill={isMarked ? '#ffffff' : '#0f172a'}>
                    {isMarked ? poleKey : '?'}
                  </text>
                </g>
              );
            })}
          </svg>
        )}

        {tab === 'pins' && (
          <svg viewBox="0 0 640 290" className="h-[270px] w-full bg-slate-50 sm:h-[320px]">
            <rect x="0" y="242" width="640" height="48" fill="#d6b88e" />
            <path d="M 110 214 L 130 252 H 510 L 530 214 Z" fill="#e0f2fe" stroke="#64748b" strokeWidth="2.5" />

            <g transform={`translate(0 ${pinsMagnetY - 150})`}>
              {hasDipped &&
                DISH_PINS.map((pin, idx) => {
                  const isLeft = pin.zone === 'A';
                  const isMid = pin.zone === 'B';
                  const anchorX = isLeft ? 202 + (idx % 5) * 9 : isMid ? 320 : 400 + (idx % 5) * 9;
                  const chainRow = isLeft ? Math.floor(idx / 5) : isMid ? 0 : Math.floor((idx - 11) / 5);
                  const anchorY = 169 + chainRow * 16 + Math.sin(t * 2 + idx) * (dipDepth < 60 ? 0.6 : 0);
                  return (
                    <g key={pin.id} transform={`translate(${anchorX} ${anchorY}) rotate(${isMid ? 8 : idx % 2 === 0 ? -12 : 12})`}>
                      <line x1="0" y1="0" x2="0" y2="20" stroke="#475569" strokeWidth="2.6" strokeLinecap="round" />
                      <circle cx="0" cy="0" r="2.6" fill="#94a3b8" />
                    </g>
                  );
                })}
              <BarMagnetSVG x={320} y={150} w={260} h={38} />
              <text x="220" y="122" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#dc2626">Pos A</text>
              <text x="320" y="122" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#64748b">Pos B</text>
              <text x="420" y="122" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#2563eb">Pos C</text>
            </g>

            {!hasDipped &&
              DISH_PINS.map((pin) => (
                <g key={pin.id} transform={`translate(${pin.x} ${pin.y}) rotate(${pin.rot})`}>
                  <line x1="-12" y1="0" x2="12" y2="0" stroke="#475569" strokeWidth="2.6" strokeLinecap="round" />
                  <circle cx="-12" cy="0" r="2.5" fill="#94a3b8" />
                </g>
              ))}

            {hasDipped && (
              <text x="320" y="28" textAnchor="middle" fontSize="12" fontWeight="700" fill="#0f766e">
                Clinging pins (illustrative): Pos A: 10 · Pos B: 1 · Pos C: 11
              </text>
            )}
          </svg>
        )}

        {tab === 'break' && (
          <svg viewBox="0 0 640 290" className="h-[270px] w-full bg-slate-50 sm:h-[320px]">
            <text x="320" y="34" textAnchor="middle" fontSize="12" fontWeight="700" fill="#475569">
              Model: Poles always exist in pairs
            </text>
            {Array.from({ length: pieces }, (_, idx) => {
              const totalSpan = 460;
              const gap = pieces === 1 ? 0 : pieces === 2 ? 42 : 22;
              const w = (totalSpan - gap * (pieces - 1)) / pieces;
              const startX = 320 - totalSpan / 2 + w / 2;
              const px = startX + idx * (w + gap);
              return (
                <BarMagnetSVG
                  key={idx}
                  x={px}
                  y={150}
                  w={w}
                  h={46}
                  label={pieces === 1 ? 'Whole' : `Piece ${idx + 1}`}
                />
              );
            })}
          </svg>
        )}
      </Scene>

      {tab === 'filings' && (
        <div className="flex flex-wrap justify-center gap-1.5">
          {[
            ['bar', 'Bar'],
            ['horseshoe', 'U-shaped'],
            ['ring', 'Ring'],
          ].map(([id, label]) => (
            <Pill
              key={id}
              active={shape === id}
              onClick={() => {
                setShape(id);
                setSprinkled(false);
                setTaps(0);
                setMarkedPoles({ N: false, S: false });
              }}
            >
              {label}
            </Pill>
          ))}
          <Pill active={sprinkled} onClick={() => setSprinkled(true)}>
            Sprinkle Filings
          </Pill>
          <Pill active={taps > 0} onClick={() => setTaps((v) => Math.min(3, v + 1))} disabled={!sprinkled || taps >= 3}>
            Tap Paper ({taps}/3)
          </Pill>
        </div>
      )}

      {tab === 'pins' && (
        <SliderRow
          label="Dip / Lift magnet"
          value={dipDepth}
          min={0}
          max={100}
          onChange={(v) => {
            setDipDepth(v);
            if (v >= 80) setHasDipped(true);
          }}
          suffix="%"
        />
      )}

      {tab === 'break' && (
        <div className="flex justify-center gap-1.5">
          <Pill active={pieces === 1} onClick={() => setPieces(1)}>Whole</Pill>
          <Pill active={pieces === 2} onClick={() => setPieces(2)}>2 Pieces</Pill>
          <Pill active={pieces === 4} onClick={() => setPieces(4)}>4 Pieces</Pill>
        </div>
      )}
    </LabShell>
  );
}
