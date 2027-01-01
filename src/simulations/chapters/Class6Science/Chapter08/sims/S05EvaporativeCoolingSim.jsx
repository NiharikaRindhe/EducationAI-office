import { useState } from 'react';
import { useTick } from './labHooks';
import { LabShell, Pill, Scene } from './LabUI';

export function S05EvaporativeCoolingSim() {
  const t = useTick(true);
  const [tab, setTab] = useState('hand'); // 'hand' | 'pots'
  const [handWet, setHandWet] = useState(false);
  const [fanOn, setFanOn] = useState(false);
  const [potsWaited, setPotsWaited] = useState(false);
  const [potInPot, setPotInPot] = useState(false);
  const [didHand, setDidHand] = useState(false);
  const [didPots, setDidPots] = useState(false);

  const handTemp = handWet ? (fanOn ? 26 : 29) : 32;
  const matkaTemp = potsWaited ? 21 : 28;
  const steelTemp = potsWaited ? 27 : 28;

  function wetHand() {
    setHandWet(true);
    setDidHand(true);
  }

  function runPotsWait() {
    setPotsWaited(true);
    setDidPots(true);
  }

  const completed = didHand && didPots;

  const noteText =
    tab === 'hand'
      ? handWet
        ? `Evaporating water absorbs heat from your skin! (${fanOn ? 'Fan blows vapour away, cooling faster to ~26 °C example' : 'Cool sensation ~29 °C example'})`
        : 'Wet your hand (or use fan) to feel why evaporation cools a warm surface.'
      : potInPot
        ? 'Pot-in-pot cooler: Water added to moist sand between two clay pots evaporates, keeping the inner vegetables/fruits cool!'
        : potsWaited
          ? 'Water seeps through the porous clay Matka and evaporates (cooling to ~21 °C example); sealed Steel cannot seep (~27 °C).'
          : 'Pour identical 28 °C water into Earthen Matka and Steel Pot, then Wait to compare cooling.';

  return (
    <LabShell
      question="Why does evaporating water cool a surface or a pot?"
      note={noteText}
      completed={completed}
    >
      <div className="flex flex-wrap justify-center gap-1.5">
        <Pill active={tab === 'hand'} onClick={() => setTab('hand')}>
          1. Wet Hand &amp; Fan {didHand ? '✓' : ''}
        </Pill>
        <Pill active={tab === 'pots'} onClick={() => setTab('pots')}>
          2. Earthen vs Steel Pot {didPots ? '✓' : ''}
        </Pill>
      </div>

      <Scene>
        {tab === 'hand' ? (
          <svg viewBox="0 0 640 245" className="h-[230px] w-full bg-slate-50 sm:h-[275px]">
            {/* Left Dry Hand */}
            <g transform="translate(185 135)">
              <rect x="-26" y="-36" width="52" height="72" rx="18" fill="#fdba74" stroke="#9a3412" strokeWidth="2" />
              <text y="62" textAnchor="middle" fontSize="12" fontWeight="800" fill="#9a3412">
                Dry Hand (~32 °C)
              </text>
            </g>

            {/* Right Wet Hand */}
            <g transform="translate(455 135)">
              <rect x="-26" y="-36" width="52" height="72" rx="18" fill={handWet ? '#bae6fd' : '#fdba74'} stroke={handWet ? '#0284c7' : '#9a3412'} strokeWidth="2" />
              {handWet && (
                <g>
                  <path d="M -14 -50 V -72 M 0 -54 V -76 M 14 -50 V -72" stroke="#0284c7" strokeWidth="2" strokeDasharray="3 3" opacity="0.8" />
                  <text y="-82" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0f766e">
                    Evaporation takes heat!
                  </text>
                </g>
              )}
              <text y="62" textAnchor="middle" fontSize="12" fontWeight="800" fill={handWet ? '#0369a1' : '#9a3412'}>
                {handWet ? `Wet Hand (~${handTemp} °C · Cooler!)` : 'Test Hand (~32 °C)'}
              </text>
            </g>

            {/* Optional Fan Breeze */}
            {fanOn && (
              <g transform="translate(320 116)">
                <path d="M 10 -12 H 72 M 18 6 H 80" stroke="#0d9488" strokeWidth="2.5" strokeDasharray="6 4" />
                <circle cx="-12" cy="0" r="18" fill="#e2e8f0" stroke="#475569" strokeWidth="2" />
                <line x1="-22" y1="0" x2="-2" y2="0" stroke="#0f766e" strokeWidth="3" transform={`rotate(${t * 360} -12 0)`} />
              </g>
            )}
          </svg>
        ) : potInPot ? (
          <svg viewBox="0 0 640 245" className="h-[230px] w-full bg-slate-50 sm:h-[275px]">
            <g transform="translate(320 140)">
              {/* Outer Large Clay Pot */}
              <path d="M -94 -52 L -74 74 H 74 L 94 -52 Z" fill="#c2410c" stroke="#7c2d12" strokeWidth="2.5" />
              {/* Wet Sand Layer */}
              <path d="M -86 -36 H 86 L 70 68 H -70 Z" fill="#fde68a" stroke="#d97706" strokeWidth="1.5" />
              {/* Inner Smaller Clay Pot */}
              <path d="M -46 -42 L -34 42 H 34 L 46 -42 Z" fill="#ea580c" stroke="#7c2d12" strokeWidth="2" />
              {/* Lid / Wet Jute Cover */}
              <rect x="-54" y="-52" width="108" height="10" rx="4" fill="#92400e" />
              {/* Cool vegetables inside */}
              <circle cx="-12" cy="14" r="10" fill="#22c55e" />
              <circle cx="12" cy="16" r="11" fill="#ef4444" />
              {/* Seeping evaporation arrows outside outer pot */}
              <path d="M -104 26 L -126 10 M 104 26 L 126 10" stroke="#0284c7" strokeWidth="2.5" strokeDasharray="3 3" />
              <text y="-72" textAnchor="middle" fontSize="12" fontWeight="800" fill="#0f766e">
                Pot-in-Pot Cooler: Wet sand evaporates → Inner chamber ~19 °C (example)
              </text>
            </g>
          </svg>
        ) : (
          <svg viewBox="0 0 640 245" className="h-[230px] w-full bg-slate-50 sm:h-[275px]">
            {/* Earthen Matka */}
            <g transform="translate(185 132)">
              <ellipse cx="0" cy="6" rx="52" ry="48" fill="#c2410c" stroke="#7c2d12" strokeWidth="2.5" />
              <ellipse cx="0" cy="-42" rx="28" ry="8" fill="#ea580c" stroke="#7c2d12" strokeWidth="2" />
              {potsWaited && (
                <g>
                  <circle cx="-54" cy="4" r="3" fill="#38bdf8" />
                  <circle cx="54" cy="-4" r="3" fill="#38bdf8" />
                  <path d="M -60 -10 L -78 -24 M 60 -10 L 78 -24" stroke="#0284c7" strokeWidth="2" strokeDasharray="3 2" />
                </g>
              )}
              <text y="74" textAnchor="middle" fontSize="12" fontWeight="800" fill="#9a3412">
                Earthen Matka: {matkaTemp} °C
              </text>
            </g>

            {/* Steel Pot */}
            <g transform="translate(455 132)">
              <rect x="-46" y="-40" width="92" height="90" rx="8" fill="#cbd5e1" stroke="#475569" strokeWidth="2.5" />
              <line x1="-26" y1="-26" x2="-26" y2="34" stroke="#ffffff" strokeWidth="4" opacity="0.6" />
              <text y="74" textAnchor="middle" fontSize="12" fontWeight="800" fill="#334155">
                Steel Pot: {steelTemp} °C
              </text>
            </g>
          </svg>
        )}
      </Scene>

      {tab === 'hand' ? (
        <div className="flex flex-wrap justify-center gap-2">
          <Pill active={handWet} onClick={wetHand}>
            Wet Right Hand
          </Pill>
          <Pill active={fanOn} onClick={() => setFanOn((v) => !v)}>
            Fan: {fanOn ? 'ON' : 'OFF'}
          </Pill>
        </div>
      ) : (
        <div className="flex flex-wrap justify-center gap-2">
          {!potInPot && (
            <Pill active={potsWaited} onClick={runPotsWait}>
              {potsWaited ? 'Cooled After Waiting ✓' : 'Wait & Measure Pots'}
            </Pill>
          )}
          <Pill active={potInPot} onClick={() => { setPotInPot((v) => !v); setDidPots(true); }}>
            {potInPot ? 'Back to Matka vs Steel' : 'Pot-in-Pot Cooler'}
          </Pill>
        </div>
      )}
    </LabShell>
  );
}
