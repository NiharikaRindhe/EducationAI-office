import { useId, useState } from 'react';
import { clamp, easeOutCubic, useTick } from './labHooks';
import { LabDefs, LabShell, Pill, Scene } from './LabUI';

const MIXTURES = {
  flour: {
    id: 'flour',
    label: 'Flour + Bran',
    idealSieve: 'fine',
    smallLabel: 'Fine flour',
    largeLabel: 'Bran flakes',
    smallColor: '#fef9c3',
    largeColor: '#d97706',
  },
  sand: {
    id: 'sand',
    label: 'Sand + Pebbles',
    idealSieve: 'coarse',
    smallLabel: 'Fine sand',
    largeLabel: 'Pebbles',
    smallColor: '#fcd34d',
    largeColor: '#64748b',
  },
};

export function S03SievingSim() {
  const uid = useId();
  const t = useTick(true);
  const [mixId, setMixId] = useState('flour');
  const [sieveId, setSieveId] = useState('fine'); // 'fine' | 'coarse'
  const [shakeStart, setShakeStart] = useState(null);
  const [doneFlour, setDoneFlour] = useState(false);
  const [doneSand, setDoneSand] = useState(false);

  const mix = MIXTURES[mixId];
  const rawU = shakeStart !== null ? clamp((t - shakeStart) / 1.9, 0, 1) : 0;
  const active = shakeStart !== null;
  // Damped lateral shake so motion glides smoothly to a stop
  const envelope = active && rawU < 0.92 ? Math.sin(rawU * Math.PI) : 0;
  const shakeX = Math.sin(t * 26) * 16 * envelope;
  const heapGrow = easeOutCubic(rawU);

  const bothPass = mixId === 'flour' && sieveId === 'coarse';
  const bothBlocked = mixId === 'sand' && sieveId === 'fine';
  const idealMatch = mix.idealSieve === sieveId;

  function selectMix(id) {
    setMixId(id);
    setShakeStart(null);
  }

  function selectSieve(id) {
    setSieveId(id);
    setShakeStart(null);
  }

  function runShake() {
    setShakeStart(t);
    if (idealMatch) {
      if (mixId === 'flour') setDoneFlour(true);
      if (mixId === 'sand') setDoneSand(true);
    }
  }

  const completed = doneFlour && doneSand;

  const noteText = active
    ? bothPass
      ? 'Holes are too big! Both fine flour AND larger bran fell straight through — choose the Fine Sieve!'
      : bothBlocked
        ? 'Holes are too narrow! Even fine sand cannot pass through the flour sieve — choose the Coarse Sieve!'
        : `Success! ${mix.smallLabel} passes through the ${sieveId} mesh while larger ${mix.largeLabel.toLowerCase()} remain atop the sieve.`
    : `Textbook example (${mix.label}): Pick the right sieve hole size and click "Shake Sieve".`;

  return (
    <LabShell
      question="How does hole size decide what passes through a sieve?"
      note={noteText}
      completed={completed}
    >
      <div className="flex flex-wrap justify-center gap-1.5">
        {Object.values(MIXTURES).map((m) => (
          <Pill key={m.id} active={mixId === m.id} onClick={() => selectMix(m.id)}>
            {m.label} {(m.id === 'flour' ? doneFlour : doneSand) ? '✓' : ''}
          </Pill>
        ))}
        <Pill active={sieveId === 'fine'} onClick={() => selectSieve('fine')}>
          Fine Mesh (Small holes)
        </Pill>
        <Pill active={sieveId === 'coarse'} onClick={() => selectSieve('coarse')}>
          Coarse Mesh (Medium holes)
        </Pill>
      </div>

      <Scene>
        <svg viewBox="0 0 640 250" className="h-[235px] w-full sm:h-[280px]">
          <LabDefs prefix={uid} />
          <rect width="640" height="250" fill="#f8fafc" />

          {/* Collector Plate Below */}
          <ellipse cx="320" cy="212" rx="138" ry="18" fill="#0f172a" opacity="0.07" />
          <g transform="translate(320 202)">
            <ellipse cx="0" cy="0" rx="134" ry="22" fill={`url(#${uid}-steel)`} stroke="#475569" strokeWidth="2.2" />
            <ellipse cx="0" cy="-2" rx="116" ry="15" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1" />

            {/* Accumulating Conical Heap */}
            {active && (idealMatch || bothPass) && (
              <g transform={`translate(0 6) scale(${0.35 + 0.65 * heapGrow} ${heapGrow})`}>
                <path d="M -82 0 Q 0 -34 82 0 Z" fill={mix.smallColor} stroke="#ca8a04" strokeWidth="1" />
                {bothPass && (
                  <g>
                    <circle cx="-22" cy="-8" r="5" fill={mix.largeColor} />
                    <circle cx="18" cy="-10" r="5" fill={mix.largeColor} />
                    <circle cx="4" cy="-16" r="4.5" fill={mix.largeColor} />
                  </g>
                )}
              </g>
            )}
          </g>

          {/* Falling Shower During Active Shake */}
          {active && (idealMatch || bothPass) && rawU < 0.96 &&
            [-46, -24, -4, 18, 42, -14, 28].map((fx, i) => {
              const dropTau = (t * 2.2 + i * 0.14) % 1;
              return (
                <circle
                  key={i}
                  cx={320 + fx + shakeX * 0.4}
                  cy={112 + dropTau * 78}
                  r={bothPass && i % 3 === 0 ? 4.5 : 2.5}
                  fill={bothPass && i % 3 === 0 ? mix.largeColor : mix.smallColor}
                  stroke="#a16207"
                  strokeWidth="0.4"
                />
              );
            })}

          {/* Shaking Cylindrical Sieve with Visible Mesh Density */}
          <g transform={`translate(${320 + shakeX} 92)`}>
            {/* Mesh Base Ellipse */}
            <ellipse cx="0" cy="14" rx="110" ry="16" fill="#ffffff" fillOpacity="0.88" stroke="#64748b" strokeWidth="1.5" />
            {Array.from({ length: sieveId === 'fine' ? 19 : 9 }, (_, i) => {
              const step = sieveId === 'fine' ? 11 : 23;
              const mx = -98 + i * step;
              return (
                <line key={mx} x1={mx} y1="2" x2={mx} y2="26" stroke="#64748b" strokeWidth={sieveId === 'fine' ? 0.9 : 1.5} opacity="0.6" />
              );
            })}
            <line x1="-104" y1="14" x2="104" y2="14" stroke="#475569" strokeWidth="1.4" strokeDasharray={sieveId === 'fine' ? '2 2' : '6 6'} />

            {/* Outer Steel Rim */}
            <path d="M -112 -24 L -110 14 A 110 16 0 0 0 110 14 L 112 -24" fill="none" stroke="#475569" strokeWidth="3.5" />
            <ellipse cx="0" cy="-24" rx="112" ry="16" fill="none" stroke="#64748b" strokeWidth="3" />

            {/* Particles Sitting Above Mesh */}
            {(!active || idealMatch || bothBlocked) &&
              [-66, -28, 12, 54, -44, 34].map((px, idx) => (
                <g key={px} transform={`translate(${px} ${4 + (idx % 2) * 5})`}>
                  {mixId === 'sand' ? (
                    <polygon points="-7,-3 1,-7 8,1 2,6 -6,4" fill={mix.largeColor} stroke="#1e293b" strokeWidth="1.2" />
                  ) : (
                    <ellipse rx="7" ry="3" fill={mix.largeColor} stroke="#854d0e" strokeWidth="0.8" />
                  )}
                </g>
              ))}

            {(!active || bothBlocked) &&
              [-52, -14, 24, 64, -32, 4].map((px, idx) => (
                <circle key={`s-${px}`} cx={px} cy={10 + (idx % 2) * 3} r="2.8" fill={mix.smallColor} stroke="#a16207" strokeWidth="0.5" />
              ))}
          </g>

          <text x="320" y="238" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#1e293b">
            {active && idealMatch
              ? `Separated: ${mix.largeLabel} trapped on top · ${mix.smallLabel} in bowl`
              : active && bothPass
                ? `Unseparated! Hole size too large for ${mix.smallLabel.toLowerCase()}`
                : active && bothBlocked
                  ? `Blocked! Fine mesh holes too tiny for ${mix.smallLabel.toLowerCase()}`
                  : 'Choose mesh size above & click "Shake Sieve"'}
          </text>
        </svg>
      </Scene>

      <div className="flex justify-center">
        <Pill active={active} onClick={runShake}>
          Shake Sieve
        </Pill>
      </div>
    </LabShell>
  );
}
