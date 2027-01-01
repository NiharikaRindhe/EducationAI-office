import { useId, useState } from 'react';
import { clamp } from './labHooks';
import { LabShell, Pill, Scene, SliderRow } from './LabUI';

const CUPS = {
  sawdust: { id: 'sawdust', label: 'Sawdust', massG: 45, fill: '#f59e0b' },
  water: { id: 'water', label: 'Water', massG: 100, fill: '#38bdf8' },
  sand: { id: 'sand', label: 'Sand', massG: 160, fill: '#d97706' },
  pebbles: { id: 'pebbles', label: 'Pebbles', massG: 210, fill: '#64748b' },
};

const STONES = {
  pebble: { id: 'pebble', label: 'Small Pebble', volMl: 20, rx: 14 },
  stone: { id: 'stone', label: 'Heavy Stone', volMl: 35, rx: 20 },
};

export function S04MassVolumeSim() {
  const clipId = useId();
  const [tab, setTab] = useState('mass'); // 'mass' | 'volume'
  const [leftId, setLeftId] = useState('water');
  const [rightId, setRightId] = useState('sand');
  const [stoneId, setStoneId] = useState('stone');
  const [immersedPct, setImmersedPct] = useState(0); // 0..100
  const [didMass, setDidMass] = useState(false);
  const [didVolume, setDidVolume] = useState(false);

  const leftCup = CUPS[leftId];
  const rightCup = CUPS[rightId];
  const tiltDeg = clamp((rightCup.massG - leftCup.massG) * 0.11, -13, 13);

  const stone = STONES[stoneId];
  // Cylinder interior: y from 60 (200 mL) to 220 (0 mL) => 0.8 px per mL
  const stoneY = 50 + (immersedPct / 100) * 144;
  // Submersion begins near y=132 (110 mL down to 100 mL) and reaches full submersion around y=166
  const submergedFrac = clamp((stoneY - 126) / 38, 0, 1);
  const volumeMl = Math.round(100 + submergedFrac * stone.volMl);
  const waterTopY = 220 - volumeMl * 0.8;
  const baseWaterY = 220 - 100 * 0.8;

  function chooseLeft(id) {
    setLeftId(id);
    if (id !== rightId) setDidMass(true);
  }

  function chooseRight(id) {
    setRightId(id);
    if (leftId !== id) setDidMass(true);
  }

  function handleImmerse(val) {
    setImmersedPct(val);
    if (val >= 85) setDidVolume(true);
  }

  const completed = didMass && didVolume;
  const noteText =
    tab === 'mass'
      ? `Example readings (identical half-filled cups): ${leftCup.label} = ${leftCup.massG} g vs. ${rightCup.label} = ${rightCup.massG} g (1000 g = 1 kg).`
      : `Example reading: Initial level V₁ = 100 mL → Final V₂ = ${volumeMl} mL (occupied space = ${volumeMl - 100} mL).`;

  return (
    <LabShell
      question="How do we compare mass, and how does an object occupy space?"
      note={noteText}
      completed={completed}
    >
      <div className="flex justify-center gap-1.5">
        <Pill active={tab === 'mass'} onClick={() => setTab('mass')}>
          Compare Mass (g) {didMass ? '✓' : ''}
        </Pill>
        <Pill active={tab === 'volume'} onClick={() => setTab('volume')}>
          Volume &amp; Space (mL) {didVolume ? '✓' : ''}
        </Pill>
      </div>

      <Scene>
        {tab === 'mass' ? (
          <svg viewBox="0 0 640 245" className="h-[230px] w-full bg-slate-50 sm:h-[275px]">
            <rect x="260" y="214" width="120" height="14" rx="4" fill="#334155" />
            <line x1="320" y1="84" x2="320" y2="214" stroke="#475569" strokeWidth="8" strokeLinecap="round" />

            {/* Reference zero line + moving balance pointer */}
            <line x1="320" y1="42" x2="320" y2="76" stroke="#94a3b8" strokeWidth="1.5" strokeDasharray="3 2" />
            <g transform={`translate(320 84) rotate(${tiltDeg})`} style={{ transition: 'transform 350ms ease' }}>
              <polygon points="0,-36 -4,-8 4,-8" fill="#0f766e" />
              <line x1="-155" y1="0" x2="155" y2="0" stroke="#1e293b" strokeWidth="6" strokeLinecap="round" />
              <circle r="7" fill="#0f766e" />

              <g transform={`translate(-155 0) rotate(${-tiltDeg})`} style={{ transition: 'transform 350ms ease' }}>
                <line x1="0" y1="0" x2="-24" y2="62" stroke="#64748b" strokeWidth="1.5" />
                <line x1="0" y1="0" x2="24" y2="62" stroke="#64748b" strokeWidth="1.5" />
                <rect x="-42" y="62" width="84" height="8" rx="4" fill="#475569" />
                <path d="M -22 14 L -16 62 H 16 L 22 14 Z" fill="#ffffff" stroke="#334155" strokeWidth="2" />
                <path d="M -19 36 H 19 L 15 60 H -15 Z" fill={leftCup.fill} opacity="0.88" />
                <text y="88" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#1e293b">
                  {leftCup.label} ({leftCup.massG} g)
                </text>
              </g>

              <g transform={`translate(155 0) rotate(${-tiltDeg})`} style={{ transition: 'transform 350ms ease' }}>
                <line x1="0" y1="0" x2="-24" y2="62" stroke="#64748b" strokeWidth="1.5" />
                <line x1="0" y1="0" x2="24" y2="62" stroke="#64748b" strokeWidth="1.5" />
                <rect x="-42" y="62" width="84" height="8" rx="4" fill="#475569" />
                <path d="M -22 14 L -16 62 H 16 L 22 14 Z" fill="#ffffff" stroke="#334155" strokeWidth="2" />
                <path d="M -19 36 H 19 L 15 60 H -15 Z" fill={rightCup.fill} opacity="0.88" />
                <text y="88" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#1e293b">
                  {rightCup.label} ({rightCup.massG} g)
                </text>
              </g>
            </g>
            <text x="320" y="26" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#0f766e">
              Example balance comparison (half-filled equal cups)
            </text>
          </svg>
        ) : (
          <svg viewBox="0 0 640 245" className="h-[230px] w-full bg-slate-50 sm:h-[275px]">
            <defs>
              <clipPath id={clipId}>
                <rect x="277" y="54" width="86" height="166" rx="4" />
              </clipPath>
            </defs>

            {/* Graduated Cylinder */}
            <rect x="275" y="52" width="90" height="170" rx="6" fill="#ffffff" stroke="#475569" strokeWidth="2.5" />

            {/* Thread & Stone inside clip */}
            <g clipPath={`url(#${clipId})`}>
              <line x1="320" y1="0" x2="320" y2={stoneY} stroke="#475569" strokeWidth="1.5" strokeDasharray="3 2" />
              <polygon
                points={`${-stone.rx},2 ${-stone.rx * 0.4},-12 ${stone.rx * 0.85},-5 ${stone.rx * 0.75},14 ${-stone.rx * 0.65},16`}
                transform={`translate(320 ${stoneY})`}
                fill="#64748b"
                stroke="#1e293b"
                strokeWidth="1.8"
              />
              {/* Translucent Water Layer over stone */}
              <rect x="277" y={waterTopY} width="86" height={220 - waterTopY} fill="#38bdf8" opacity="0.5" />
              <line x1="277" y1={waterTopY} x2="363" y2={waterTopY} stroke="#0284c7" strokeWidth="2.2" />
            </g>

            {/* Fine 10 mL & Major 50 mL Ticks */}
            {Array.from({ length: 20 }, (_, i) => {
              const ml = (i + 1) * 10;
              const ty = 220 - ml * 0.8;
              const isMajor = ml % 50 === 0;
              return (
                <g key={ml}>
                  <line x1="275" y1={ty} x2={isMajor ? 295 : 286} y2={ty} stroke="#334155" strokeWidth={isMajor ? 1.6 : 1} />
                  {isMajor && (
                    <text x="267" y={ty + 4} textAnchor="end" fontSize="10.5" fontWeight="700" fill="#334155">
                      {ml} mL
                    </text>
                  )}
                </g>
              );
            })}

            {/* V1 and V2 indicator lines */}
            <line x1="366" y1={baseWaterY} x2="412" y2={baseWaterY} stroke="#64748b" strokeWidth="1.5" strokeDasharray="3 2" />
            <text x="418" y={baseWaterY + 4} fontSize="11" fontWeight="700" fill="#64748b">
              Initial V₁ = 100 mL
            </text>

            <line x1="366" y1={waterTopY} x2="412" y2={waterTopY} stroke="#0f766e" strokeWidth="2" />
            <text x="418" y={waterTopY + 4} fontSize="12" fontWeight="800" fill="#0f766e">
              V₂ = {volumeMl} mL (+{volumeMl - 100} mL)
            </text>
          </svg>
        )}
      </Scene>

      {tab === 'mass' ? (
        <div className="flex flex-wrap items-center justify-center gap-1.5">
          <span className="text-xs font-semibold text-slate-500">Left:</span>
          {Object.values(CUPS).map((c) => (
            <Pill key={`l-${c.id}`} active={leftId === c.id} onClick={() => chooseLeft(c.id)}>
              {c.label}
            </Pill>
          ))}
          <span className="mx-1 h-4 w-px bg-slate-200" />
          <span className="text-xs font-semibold text-slate-500">Right:</span>
          {Object.values(CUPS).map((c) => (
            <Pill key={`r-${c.id}`} active={rightId === c.id} onClick={() => chooseRight(c.id)}>
              {c.label}
            </Pill>
          ))}
        </div>
      ) : (
        <div className="flex flex-col gap-1.5">
          <div className="flex justify-center gap-1.5">
            {Object.values(STONES).map((st) => (
              <Pill key={st.id} active={stoneId === st.id} onClick={() => setStoneId(st.id)}>
                {st.label} (+{st.volMl} mL)
              </Pill>
            ))}
          </div>
          <SliderRow
            label="Lower object"
            value={immersedPct}
            min={0}
            max={100}
            onChange={handleImmerse}
            displayValue={`${volumeMl} mL`}
          />
        </div>
      )}
    </LabShell>
  );
}
