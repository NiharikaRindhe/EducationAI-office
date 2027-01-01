import { useId, useState } from 'react';
import { clamp, easeOutCubic, useTick } from './labHooks';
import { LabDefs, LabShell, Pill, Scene } from './LabUI';

const CHALLENGES = {
  ironSawdust: {
    id: 'ironSawdust',
    label: '1. Iron Filings + Sawdust',
    steps: [
      {
        prompt: 'Pick the best method to pull iron filings out of sawdust:',
        expected: 'Magnetic separation',
        options: ['Magnetic separation', 'Sieving', 'Evaporation'],
        result: 'Magnet pulls magnetic iron away cleanly into Dish 1, leaving golden sawdust!',
      },
    ],
  },
  saltSand: {
    id: 'saltSand',
    label: '2. Salt + Sand (Multi-step)',
    steps: [
      {
        prompt: 'Step 1 — How do we free salt while sand stays solid?',
        expected: 'Dissolve in water',
        options: ['Dissolve in water', 'Handpicking', 'Winnowing'],
        result: 'Salt dissolves in water; insoluble sand settles in the beaker!',
      },
      {
        prompt: 'Step 2 — Separate insoluble sand from salt water:',
        expected: 'Filtration',
        options: ['Filtration', 'Magnetic separation', 'Churning'],
        result: 'Sand stays trapped on filter paper while clear salt solution passes into the flask!',
      },
      {
        prompt: 'Step 3 — Recover solid salt from the salt solution:',
        expected: 'Evaporation',
        options: ['Evaporation', 'Sieving', 'Threshing'],
        result: 'Water evaporates cleanly, leaving bright white salt crystals in Dish 2!',
      },
    ],
  },
  potatoSaltSawdust: {
    id: 'potatoSaltSawdust',
    label: '3. Potatoes + Salt + Sawdust',
    steps: [
      {
        prompt: 'Step 1 — Remove whole potatoes quickly:',
        expected: 'Handpicking',
        options: ['Handpicking', 'Evaporation', 'Churning'],
        result: 'Large potatoes are handpicked out cleanly into Basket 1!',
      },
      {
        prompt: 'Step 2 — Dissolve salt and filter floating sawdust:',
        expected: 'Dissolve & Filter',
        options: ['Dissolve & Filter', 'Threshing', 'Winnowing'],
        result: 'Filter paper retains sawdust cleanly while salt filtrate passes through!',
      },
      {
        prompt: 'Step 3 — Recover salt from the remaining filtrate:',
        expected: 'Evaporation',
        options: ['Evaporation', 'Magnetic separation', 'Sieving'],
        result: 'Evaporation recovers solid salt — all three components separated!',
      },
    ],
  },
};

export function S07ChooseMethodSim() {
  const uid = useId();
  const t = useTick(true);
  const [challengeId, setChallengeId] = useState('saltSand');
  const [stepIndex, setStepIndex] = useState(0);
  const [stepAnimT, setStepAnimT] = useState(-10);
  const [solved, setSolved] = useState({});
  const [hint, setHint] = useState(null);

  const ch = CHALLENGES[challengeId];
  const isSolved = Boolean(solved[challengeId]);
  const activeStep = ch.steps[Math.min(stepIndex, ch.steps.length - 1)];
  const stepU = easeOutCubic(clamp((t - stepAnimT) / 0.8, 0, 1));

  function selectChallenge(id) {
    setChallengeId(id);
    setStepIndex(0);
    setStepAnimT(-10);
    setHint(null);
  }

  function pickOption(opt) {
    if (isSolved) return;
    if (opt === activeStep.expected) {
      setHint(activeStep.result);
      setStepAnimT(t);
      if (stepIndex + 1 >= ch.steps.length) {
        setSolved((prev) => ({ ...prev, [challengeId]: true }));
      } else {
        setStepIndex((i) => i + 1);
      }
    } else {
      setHint(`"${opt}" does not match those properties — think about size, solubility, or magnetism.`);
    }
  }

  const solvedCount = Object.keys(solved).length;
  const solvedMulti = Boolean(solved.saltSand || solved.potatoSaltSawdust);
  const completed = solvedCount >= 2 && solvedMulti;
  const noteText = hint || (isSolved ? `${ch.label} completely separated!` : activeStep.prompt);

  // Separated outputs visible on right bench trays
  const donePotatoes = challengeId === 'potatoSaltSawdust' && (stepIndex >= 1 || isSolved);
  const doneSolidResidue =
    (challengeId === 'ironSawdust' && isSolved) ||
    (challengeId === 'saltSand' && (stepIndex >= 2 || isSolved)) ||
    (challengeId === 'potatoSaltSawdust' && (stepIndex >= 2 || isSolved));
  const doneSalt = challengeId !== 'ironSawdust' && isSolved;

  return (
    <LabShell
      question="Which method fits a given mixture, and when do we need more than one step?"
      note={noteText}
      completed={completed}
    >
      <div className="flex flex-wrap justify-center gap-1.5">
        {Object.values(CHALLENGES).map((c) => (
          <Pill key={c.id} active={challengeId === c.id} onClick={() => selectChallenge(c.id)}>
            {c.label} {solved[c.id] ? '✓' : ''}
          </Pill>
        ))}
      </div>

      <Scene>
        <svg viewBox="0 0 640 245" className="h-[230px] w-full sm:h-[275px]">
          <LabDefs prefix={uid} />
          <rect width="640" height="245" fill="#f8fafc" />

          {/* Active Workbench Beaker / Dish on Left */}
          <g transform="translate(152 136)">
            <path d="M -64 -52 L -54 54 H 54 L 64 -52" fill={`url(#${uid}-glass)`} stroke="#475569" strokeWidth="2.4" />
            {/* Liquid inside once water is added and before evaporation completes */}
            {((challengeId === 'saltSand' && stepIndex >= 1) || (challengeId === 'potatoSaltSawdust' && stepIndex >= 2)) && !isSolved && (
              <path d="M -58 -16 H 58 L 51 51 H -51 Z" fill={`url(#${uid}-water)`} />
            )}

            {/* Animated Action Visual (Magnet / Flame) */}
            {challengeId === 'ironSawdust' && isSolved && (
              <g transform={`translate(${-10 + stepU * 30} -68)`}>
                <rect x="-26" y="-8" width="26" height="16" rx="2" fill="#dc2626" />
                <rect x="0" y="-8" width="26" height="16" rx="2" fill="#2563eb" />
              </g>
            )}
            {challengeId !== 'ironSawdust' && isSolved && (
              <path d="M -12 72 Q 0 50 12 72 Z" fill={`url(#${uid}-flame)`} />
            )}

            {/* Mixture Contents remaining inside */}
            {challengeId === 'ironSawdust' && (
              <g>
                <path d="M -46 51 Q 0 26 46 51 Z" fill="#fde68a" stroke="#d97706" strokeWidth="1" />
                {!isSolved &&
                  [-20, -6, 10, 24].map((ix) => (
                    <circle key={ix} cx={ix} cy="42" r="3.5" fill="#334155" />
                  ))}
              </g>
            )}

            {challengeId === 'saltSand' && !doneSolidResidue && (
              <g>
                <path d="M -44 51 Q 0 30 44 51 Z" fill="#d97706" opacity="0.82" />
                {stepIndex === 0 &&
                  [-16, -2, 12, 24].map((sx) => (
                    <rect key={sx} x={sx} y="38" width="5" height="5" fill="#ffffff" stroke="#64748b" strokeWidth="0.8" />
                  ))}
              </g>
            )}

            {challengeId === 'potatoSaltSawdust' && (
              <g>
                {!donePotatoes && (
                  <>
                    <ellipse cx="-18" cy="36" rx="14" ry="10" fill="#a16207" stroke="#78350f" strokeWidth="1.2" />
                    <ellipse cx="16" cy="38" rx="13" ry="9" fill="#b45309" stroke="#78350f" strokeWidth="1.2" />
                  </>
                )}
                {stepIndex < 2 &&
                  [-16, -2, 12].map((sx) => (
                    <rect key={sx} x={sx} y="42" width="5" height="5" fill="#ffffff" stroke="#64748b" strokeWidth="0.8" />
                  ))}
                {!doneSolidResidue && (
                  <rect x="-38" y={stepIndex >= 2 ? -14 : 26} width="76" height="9" rx="3" fill="#fde68a" />
                )}
              </g>
            )}

            <text y="76" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#334155">
              {isSolved ? (challengeId === 'ironSawdust' ? 'Clean Sawdust Left' : 'Mixture Separated ✓') : 'Working Mixture Vessel'}
            </text>
          </g>

          {/* Flow Arrow */}
          <path d="M 232 132 H 286 M 278 126 L 288 132 L 278 138" fill="none" stroke="#0f766e" strokeWidth="2.5" strokeLinecap="round" />

          {/* Right Output Separation Trays */}
          <g transform="translate(320 44)">
            <text x="145" y="-10" textAnchor="middle" fontSize="12" fontWeight="800" fill="#0f766e">
              Separated Output Bowls
            </text>

            {/* Bowl 1 (Iron Filings / Sand / Potatoes) */}
            <g transform="translate(68 68)">
              <ellipse cx="0" cy="0" rx="64" ry="28" fill="#ffffff" stroke={donePotatoes || (challengeId === 'ironSawdust' && isSolved) || (challengeId === 'saltSand' && doneSolidResidue) ? '#059669' : '#cbd5e1'} strokeWidth="2" />
              {challengeId === 'ironSawdust' && isSolved && (
                <path d="M -28 4 Q 0 -18 28 4 Z" fill="#334155" />
              )}
              {challengeId === 'saltSand' && doneSolidResidue && (
                <path d="M -28 4 Q 0 -18 28 4 Z" fill="#d97706" />
              )}
              {challengeId === 'potatoSaltSawdust' && donePotatoes && (
                <g>
                  <ellipse cx="-14" cy="-2" rx="12" ry="8" fill="#a16207" />
                  <ellipse cx="12" cy="0" rx="11" ry="8" fill="#b45309" />
                </g>
              )}
              <text y="44" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#334155">
                {challengeId === 'ironSawdust' ? 'Iron Filings' : challengeId === 'saltSand' ? 'Sand Residue' : 'Potatoes'}
              </text>
            </g>

            {/* Bowl 2 (Sawdust if 3-component OR Pure Salt Crystals) */}
            <g transform="translate(222 68)">
              <ellipse cx="0" cy="0" rx="64" ry="28" fill="#ffffff" stroke={(challengeId === 'potatoSaltSawdust' ? doneSolidResidue : doneSalt || (challengeId === 'ironSawdust' && isSolved)) ? '#059669' : '#cbd5e1'} strokeWidth="2" />
              {challengeId === 'ironSawdust' && isSolved && (
                <path d="M -30 4 Q 0 -16 30 4 Z" fill="#fde68a" stroke="#d97706" strokeWidth="1" />
              )}
              {challengeId === 'saltSand' && doneSalt && (
                <g>
                  {[-16, -4, 8, 20].map((sx) => (
                    <rect key={sx} x={sx - 3} y="-6" width="7" height="7" fill="#ffffff" stroke="#475569" strokeWidth="1" />
                  ))}
                </g>
              )}
              {challengeId === 'potatoSaltSawdust' && doneSolidResidue && (
                <path d="M -28 4 Q 0 -16 28 4 Z" fill="#fde68a" stroke="#ca8a04" strokeWidth="1" />
              )}
              <text y="44" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#334155">
                {challengeId === 'ironSawdust' ? 'Clean Sawdust' : challengeId === 'saltSand' ? 'Salt Crystals' : 'Sawdust Residue'}
              </text>
            </g>

            {/* Bowl 3 for 3-component Salt */}
            {challengeId === 'potatoSaltSawdust' && (
              <g transform="translate(145 148)">
                <ellipse cx="0" cy="0" rx="68" ry="24" fill="#ffffff" stroke={doneSalt ? '#059669' : '#cbd5e1'} strokeWidth="2" />
                {doneSalt &&
                  [-16, -4, 8, 20].map((sx) => (
                    <rect key={sx} x={sx - 3} y="-6" width="7" height="7" fill="#ffffff" stroke="#475569" strokeWidth="1" />
                  ))}
                <text y="38" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#334155">
                  Recovered Salt Crystals
                </text>
              </g>
            )}
          </g>
        </svg>
      </Scene>

      {!isSolved && (
        <div className="flex flex-wrap justify-center gap-1.5">
          {activeStep.options.map((opt) => (
            <Pill key={opt} active={false} onClick={() => pickOption(opt)}>
              {opt}
            </Pill>
          ))}
        </div>
      )}
    </LabShell>
  );
}
