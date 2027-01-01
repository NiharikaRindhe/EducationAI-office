import { useState } from 'react';
import { useTick } from './labHooks';
import { LabShell, Pill, Scene } from './LabUI';

const SAMPLES = [
  { id: 'salt', name: 'Salt', soluble: true, kind: 'solid', color: '#f8fafc', particleColor: '#0284c7', note: 'Salt dissolves completely — tiny invisible salt particles remain mixed in the water.' },
  { id: 'sugar', name: 'Sugar', soluble: true, kind: 'solid', color: '#fef9c3', particleColor: '#d97706', note: 'Sugar dissolves cleanly on stirring — dissolving is mixing at a tiny scale.' },
  { id: 'sand', name: 'Sand', soluble: false, kind: 'solid', color: '#b45309', particleColor: '#b45309', note: 'Sand sinks and settles to the bottom without dissolving → Insoluble.' },
  { id: 'chalk', name: 'Chalk powder', soluble: false, kind: 'solid', color: '#f1f5f9', particleColor: '#cbd5e1', note: 'Chalk clouds the water during stirring and settles at the bottom after waiting → Insoluble.' },
  { id: 'oil', name: 'Mustard oil', soluble: false, kind: 'liquid', color: '#eab308', particleColor: '#eab308', note: 'Oil breaks into droplets while stirred, then floats as a separate top layer → Insoluble.' },
  { id: 'lemon', name: 'Lemon juice', soluble: true, kind: 'liquid', color: '#fef08a', particleColor: '#ca8a04', note: 'Lemon juice mixes uniformly throughout the water → Soluble liquid.' },
];

export function S03SolubilitySim() {
  const t = useTick(true);
  const [sampleId, setSampleId] = useState('salt');
  const [stage, setStage] = useState('idle'); // 'idle' | 'added' | 'stirred' | 'waited'
  const [compareMode, setCompareMode] = useState(false);
  const [tested, setTested] = useState({});

  const sample = SAMPLES.find((s) => s.id === sampleId) || SAMPLES[0];

  function selectSample(id) {
    setCompareMode(false);
    setSampleId(id);
    setStage('idle');
  }

  function advance(nextStage) {
    setCompareMode(false);
    setStage(nextStage);
    if (nextStage === 'waited') {
      setTested((prev) => ({ ...prev, [sample.id]: sample.soluble }));
    }
  }

  const testedEntries = SAMPLES.filter((s) => tested[s.id] !== undefined);
  const solCount = Object.values(tested).filter(Boolean).length;
  const insolCount = Object.values(tested).filter((v) => !v).length;
  const completed = solCount >= 2 && insolCount >= 2;

  const waterFill =
    (stage === 'stirred' || stage === 'waited') && sample.id === 'chalk'
      ? stage === 'stirred'
        ? '#f1f5f9'
        : '#e2e8f0'
      : (stage === 'stirred' || stage === 'waited') && sample.id === 'lemon'
        ? '#fef9c3'
        : '#bae6fd';

  const noteText = compareMode
    ? 'Compare view: Soluble substances disperse uniformly; insoluble solids settle and oil floats on top.'
    : stage === 'idle'
      ? `Follow the lab steps: Add ${sample.name.toLowerCase()} → Stir → Wait (${solCount}/2 soluble · ${insolCount}/2 insoluble).`
      : stage === 'added'
        ? `${sample.name} is added to water. Now click "Stir" with the glass rod.`
        : stage === 'stirred'
          ? `Stirring ${sample.name.toLowerCase()}! Now click "Wait" to observe the final mixture.`
          : `${sample.note} (Note: Oxygen gas also dissolves in water for fish!)`;

  return (
    <LabShell question="Which substances dissolve in water?" note={noteText} completed={completed}>
      <div className="flex flex-wrap justify-center gap-1.5">
        {SAMPLES.map((s) => (
          <Pill key={s.id} active={!compareMode && sampleId === s.id} onClick={() => selectSample(s.id)}>
            {s.name} {tested[s.id] !== undefined ? '✓' : ''}
          </Pill>
        ))}
        <Pill
          active={compareMode}
          disabled={testedEntries.length < 2}
          onClick={() => setCompareMode((v) => !v)}
        >
          Compare ({testedEntries.length})
        </Pill>
      </div>

      <Scene>
        {compareMode ? (
          <svg viewBox="0 0 640 245" className="h-[230px] w-full bg-slate-50 sm:h-[275px]">
            {testedEntries.map((s, idx) => {
              const cx = (640 / (testedEntries.length + 1)) * (idx + 1);
              return (
                <g key={s.id} transform={`translate(${cx} 126)`}>
                  <path d="M -34 -50 L -28 52 Q 0 60 28 52 L 34 -50" fill="#ffffff" stroke="#475569" strokeWidth="2.2" />
                  <path
                    d="M -31 -18 H 31 L 27 50 Q 0 57 -27 50 Z"
                    fill={s.id === 'lemon' ? '#fef9c3' : s.id === 'chalk' ? '#e2e8f0' : '#bae6fd'}
                  />
                  {s.id === 'oil' && <path d="M -32 -26 H 32 L 31 -18 H -31 Z" fill="#eab308" />}
                  {!s.soluble && s.kind === 'solid' && (
                    <ellipse cx="0" cy="46" rx="22" ry="5" fill={s.color} stroke="#64748b" strokeWidth="1" />
                  )}
                  <text y="76" textAnchor="middle" fontSize="11" fontWeight="800" fill="#0f172a">
                    {s.name}
                  </text>
                  <text y="92" textAnchor="middle" fontSize="10" fontWeight="700" fill={s.soluble ? '#059669' : '#b45309'}>
                    {s.soluble ? 'Soluble' : 'Insoluble'}
                  </text>
                </g>
              );
            })}
          </svg>
        ) : (
          <svg viewBox="0 0 640 245" className="h-[230px] w-full bg-slate-50 sm:h-[275px]">
            <g transform="translate(320 128)">
              {/* Beaker */}
              <path d="M -82 -82 L -70 84 Q 0 96 70 84 L 82 -82" fill="#ffffff" stroke="#475569" strokeWidth="3" />
              <path d="M -76 -30 H 76 L 68 80 Q 0 91 -68 80 Z" fill={waterFill} opacity="0.82" style={{ transition: 'fill 400ms ease' }} />
              <ellipse cx="0" cy="-30" rx="76" ry="7" fill="#7dd3fc" opacity="0.5" />

              {/* Added but not yet stirred */}
              {stage === 'added' && sample.kind === 'solid' && (
                <ellipse cx="0" cy="74" rx="28" ry="8" fill={sample.color} stroke="#64748b" strokeWidth="1.4" />
              )}
              {stage === 'added' && sample.id === 'oil' && (
                <ellipse cx="0" cy="-33" rx="36" ry="5" fill="#eab308" />
              )}
              {stage === 'added' && sample.id === 'lemon' && (
                <ellipse cx="0" cy="12" rx="24" ry="16" fill="#fef08a" opacity="0.7" />
              )}

              {/* Oil droplets when stirred -> Separate floating layer after Wait */}
              {stage === 'stirred' && sample.id === 'oil' &&
                [-34, -12, 16, 38, -22, 6].map((ox, idx) => (
                  <circle key={idx} cx={ox + Math.sin(t * 4 + idx) * 8} cy={-8 + idx * 11} r="6" fill="#eab308" />
                ))}
              {stage === 'waited' && sample.id === 'oil' && (
                <path d="M -77 -42 H 77 L 75 -30 H -75 Z" fill="#eab308" opacity="0.9" />
              )}

              {/* Insoluble solids swirling or settled */}
              {stage === 'stirred' && !sample.soluble && sample.kind === 'solid' &&
                [-32, -16, 0, 18, 34, -8, 12].map((sx, idx) => (
                  <circle key={idx} cx={sx + Math.sin(t * 5 + idx) * 14} cy={12 + ((idx * 13) % 52)} r="3.5" fill={sample.color} stroke="#64748b" strokeWidth="0.8" />
                ))}
              {stage === 'waited' && !sample.soluble && sample.kind === 'solid' && (
                <ellipse cx="0" cy="76" rx="54" ry="9" fill={sample.color} stroke="#64748b" strokeWidth="1" />
              )}

              {/* Stirring Glass Rod */}
              <line
                x1={stage === 'stirred' ? Math.sin(t * 6) * 26 : 44}
                y1="-102"
                x2={stage === 'stirred' ? -Math.sin(t * 6) * 18 : 18}
                y2="66"
                stroke="#94a3b8"
                strokeWidth="4.5"
                strokeLinecap="round"
              />

              {/* Small-scale zoom lens showing dissolved substance is still present! */}
              {stage === 'waited' && sample.soluble && (
                <g transform="translate(154 -8)">
                  <line x1="-108" y1="22" x2="-40" y2="6" stroke="#0f766e" strokeWidth="1.5" strokeDasharray="3 2" />
                  <circle r="38" fill="#e0f2fe" stroke="#0f766e" strokeWidth="2.5" />
                  {[-18, 0, 18, -10, 12, -20, 6].map((px, idx) => (
                    <g key={idx}>
                      <circle cx={px} cy={-16 + idx * 6} r="3.2" fill="#0284c7" opacity="0.5" />
                      <circle cx={px + 6} cy={-12 + idx * 5} r="2.2" fill={sample.particleColor} />
                    </g>
                  ))}
                  <text y="52" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#0f766e">
                    Still present (tiny scale!)
                  </text>
                </g>
              )}
            </g>

            <text x="320" y="24" textAnchor="middle" fontSize="13" fontWeight="800" fill="#0f766e">
              {stage === 'waited'
                ? `${sample.name}: ${sample.soluble ? 'Soluble (dissolves)' : 'Insoluble (does not dissolve)'}`
                : `${sample.name} + Water`}
            </text>
          </svg>
        )}
      </Scene>

      {!compareMode && (
        <div className="flex flex-wrap justify-center gap-1.5">
          <Pill active={stage === 'added'} onClick={() => advance('added')}>
            1. Add {sample.name}
          </Pill>
          <Pill active={stage === 'stirred'} disabled={stage === 'idle'} onClick={() => advance('stirred')}>
            2. Stir
          </Pill>
          <Pill active={stage === 'waited'} disabled={stage === 'idle' || stage === 'added'} onClick={() => advance('waited')}>
            3. Wait &amp; Observe
          </Pill>
        </div>
      )}
    </LabShell>
  );
}
