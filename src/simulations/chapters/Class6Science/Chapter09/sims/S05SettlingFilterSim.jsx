import { useId, useState } from 'react';
import { clamp, easeOutCubic, useTick } from './labHooks';
import { LabDefs, LabShell, Pill, Scene } from './LabUI';

const DECANT_MIXTURES = {
  tea: { id: 'tea', label: 'Tea Leaves in Tea', liqGrad: 'tea', liqColor: '#b45309', solidColor: '#451a03', type: 'settle' },
  mud: { id: 'mud', label: 'Muddy Water', liqGrad: 'mud', liqColor: '#a16207', solidColor: '#78350f', type: 'settle' },
  oil: { id: 'oil', label: 'Oil & Water (Layers)', liqGrad: 'water', liqColor: '#38bdf8', solidColor: '#eab308', type: 'layer' },
};

const FILTERS = {
  strainer: { id: 'strainer', label: 'Tea Strainer', trapMud: false, note: 'Tea strainer mesh is too wide — tea leaves stop, but fine mud slips right through!' },
  cloth: { id: 'cloth', label: 'Folded Cloth', trapMud: false, note: 'Cloth pores catch coarser grit, though ultra-fine mud still clouds the water slightly.' },
  paper: { id: 'paper', label: 'Filter Paper Cone', trapMud: true, note: 'Filter paper has microscopic pores! Mud remains as residue in the cone while clear filtrate drips below.' },
};

export function S05SettlingFilterSim() {
  const uid = useId();
  const clipId = useId();
  const t = useTick(true);

  const [tab, setTab] = useState('decant'); // 'decant' | 'filter'
  const [mixId, setMixId] = useState('tea');
  const [decantStep, setDecantStep] = useState('mixed'); // 'mixed' | 'settled' | 'poured'
  const [stepStart, setStepStart] = useState(0);

  const [filterId, setFilterId] = useState('strainer');
  const [filterStart, setFilterStart] = useState(null);

  const [didDecant, setDidDecant] = useState(false);
  const [didFilterMud, setDidFilterMud] = useState(false);

  const mix = DECANT_MIXTURES[mixId];
  const filter = FILTERS[filterId];

  // Smooth transition progress for settling & pouring
  const settleU = decantStep === 'mixed' ? 0 : easeOutCubic(clamp((t - stepStart) / 0.9, 0, 1));
  const pourU = decantStep === 'poured' ? easeOutCubic(clamp((t - stepStart) / 0.85, 0, 1)) : 0;

  // Source beaker geometry centered at (215, 142) rotated clockwise by tiltDeg
  const tiltDeg = pourU * 48;
  const rad = (tiltDeg * Math.PI) / 180;
  // Exact world coordinates of upper-right beaker rim lip (local +52, -58)
  const lipX = 215 + 52 * Math.cos(rad) + 58 * Math.sin(rad);
  const lipY = 142 + 52 * Math.sin(rad) - 58 * Math.cos(rad);
  // World-space horizontal liquid level lowers smoothly as water decants out
  const srcWaterWorldY = 122 + pourU * 44;

  // Filter animation progress
  const filtering = filterStart !== null;
  const filterU = filtering ? easeOutCubic(clamp((t - filterStart) / 1.8, 0, 1)) : 0;

  function chooseDecantMix(id) {
    setMixId(id);
    setDecantStep('mixed');
    setStepStart(t);
  }

  function handleSettle() {
    setDecantStep('settled');
    setStepStart(t);
  }

  function handlePour() {
    setDecantStep('poured');
    setStepStart(t);
    setDidDecant(true);
  }

  function runFilter() {
    setFilterStart(t);
    if (filterId === 'paper') setDidFilterMud(true);
  }

  const completed = didDecant && didFilterMud;

  const noteText =
    tab === 'decant'
      ? decantStep === 'mixed'
        ? `Textbook example (${mix.label}): Wait to let insoluble solids settle (sedimentation), then tilt gently to decant.`
        : decantStep === 'settled'
          ? mix.type === 'layer'
            ? 'Oil formed a distinct floating top layer! Click "Decant (Pour)" to pour off the top layer.'
            : 'Heavier particles settled cleanly at the bottom! Click "Decant (Pour)" to pour off upper liquid.'
          : mix.type === 'layer'
            ? 'Decanted top oil layer cleanly away from denser water (a few traces can remain without a funnel).'
            : 'Decanted clearer liquid while settled solids stayed behind — fine suspended bits may need filtration!'
      : filtering
        ? `${filter.note} (Note: Clear filtrate is not guaranteed germ-free.)`
        : 'Pour Muddy Water through Tea Strainer, Cloth, and Filter Paper Cone to compare pore size!';

  return (
    <LabShell
      question="How do we separate insoluble solids from a liquid?"
      note={noteText}
      completed={completed}
    >
      <div className="flex flex-wrap justify-center gap-1.5">
        <Pill active={tab === 'decant'} onClick={() => setTab('decant')}>
          1. Settle &amp; Decant {didDecant ? '✓' : ''}
        </Pill>
        <Pill active={tab === 'filter'} onClick={() => setTab('filter')}>
          2. Filter Muddy Water {didFilterMud ? '✓' : ''}
        </Pill>
      </div>

      <Scene>
        {tab === 'decant' ? (
          <svg viewBox="0 0 640 250" className="h-[235px] w-full sm:h-[280px]">
            <LabDefs prefix={uid} />
            <defs>
              <clipPath id={clipId}>
                <polygon
                  points="-50,-58 50,-58 40,54 -40,54"
                  transform={`translate(215 142) rotate(${tiltDeg})`}
                />
              </clipPath>
            </defs>
            <rect width="640" height="250" fill="#f8fafc" />

            {/* World-space Horizontal Water Clipped Inside Tilting Source Beaker */}
            <g clipPath={`url(#${clipId})`}>
              <rect x="100" y={srcWaterWorldY} width="240" height="120" fill={`url(#${uid}-${mix.liqGrad})`} />
              {mix.type === 'layer' && pourU < 0.7 && (
                <rect x="100" y={srcWaterWorldY - 12} width="240" height="14" fill="#eab308" opacity="0.92" />
              )}
            </g>

            {/* Source Beaker Glass Outline + Smooth Settling Particles */}
            <g transform={`translate(215 142) rotate(${tiltDeg})`}>
              <path d="M -52 -58 L -42 54 H 42 L 52 -58" fill={`url(#${uid}-glass)`} stroke="#475569" strokeWidth="2.4" />
              {mix.type === 'settle' &&
                [-24, -10, 4, 18, -16, 10, -2].map((px, i) => {
                  const y0 = -6 + (i % 3) * 16;
                  const yEnd = 45 + (i % 2) * 3;
                  const curY = y0 + (yEnd - y0) * settleU;
                  return <circle key={i} cx={px} cy={curY} r="3.8" fill={mix.solidColor} />;
                })}
            </g>

            {/* Exact Lip Pour Stream -> Receiving Cup */}
            {pourU > 0.25 && (
              <path
                d={`M ${lipX} ${lipY} Q ${(lipX + 425) / 2} ${lipY + 8} 425 186`}
                fill="none"
                stroke={mix.type === 'layer' ? mix.solidColor : mix.liqColor}
                strokeWidth="6.5"
                strokeLinecap="round"
                opacity="0.85"
              />
            )}

            {/* Receiving Cup */}
            <g transform="translate(425 178)">
              <path d="M -44 -28 L -35 36 H 35 L 44 -28" fill={`url(#${uid}-glass)`} stroke="#0f766e" strokeWidth="2.4" />
              {pourU > 0.2 && (
                <path
                  d={`M -39 ${32 - pourU * 36} H 39 L 33 33 H -33 Z`}
                  fill={mix.type === 'layer' ? mix.solidColor : `url(#${uid}-${mix.liqGrad})`}
                />
              )}
              <text y="54" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#0f766e">
                {decantStep === 'poured' ? 'Decanted Liquid' : 'Clean Cup'}
              </text>
            </g>
          </svg>
        ) : (
          <svg viewBox="0 0 640 250" className="h-[235px] w-full sm:h-[280px]">
            <LabDefs prefix={uid} />
            <rect width="640" height="250" fill="#f8fafc" />

            {/* Left Mini Diagram: Folding a Filter Paper Cone (Fig. 9.10) */}
            <g transform="translate(96 118)">
              <rect x="-74" y="-76" width="148" height="148" rx="12" fill="#ffffff" stroke="#e2e8f0" strokeWidth="1.5" />
              <text y="-54" textAnchor="middle" fontSize="10" fontWeight="800" fill="#0f766e">
                Filter Paper Folding
              </text>
              <circle cx="-38" cy="-24" r="14" fill="#f8fafc" stroke="#64748b" strokeWidth="1.4" />
              <path d="M -4 -24 H 20 A 12 12 0 0 1 -4 -24 Z" fill="#f8fafc" stroke="#64748b" strokeWidth="1.4" />
              <path d="M 32 -32 L 54 -20 L 34 -8 Z" fill="#f8fafc" stroke="#0f766e" strokeWidth="1.5" />
              <text x="-38" y="4" textAnchor="middle" fontSize="8.5" fill="#475569">Disc</text>
              <text x="8" y="4" textAnchor="middle" fontSize="8.5" fill="#475569">Half</text>
              <text x="44" y="4" textAnchor="middle" fontSize="8.5" fill="#0f766e">Cone</text>
              <polygon points="-24,18 24,18 0,56" fill="#f1f5f9" stroke="#0f766e" strokeWidth="1.6" />
              <text y="68" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#475569">Fits inside funnel</text>
            </g>

            {/* Ring Clamp Stand + Glass Funnel + Conical Flask (Fig. 9.11) */}
            <g transform="translate(340 88)">
              {/* Retort Stand */}
              <rect x="-118" y="132" width="134" height="10" rx="3" fill="#334155" />
              <line x1="-94" y1="-64" x2="-94" y2="132" stroke="#475569" strokeWidth="6" strokeLinecap="round" />
              <line x1="-94" y1="24" x2="48" y2="24" stroke="#334155" strokeWidth="4" />

              {/* Funnel */}
              <polygon points="-48,-28 48,-28 8,28 -8,28" fill={`url(#${uid}-glass)`} stroke="#475569" strokeWidth="2.2" />
              <rect x="-6" y="28" width="12" height="32" fill={`url(#${uid}-glass)`} stroke="#475569" strokeWidth="2" />

              {/* Active Filter Barrier */}
              <polygon
                points="-41,-22 41,-22 6,22 -6,22"
                fill={filterId === 'paper' ? '#ffffff' : filterId === 'cloth' ? '#e2e8f0' : 'none'}
                stroke={filterId === 'strainer' ? '#475569' : '#0f766e'}
                strokeWidth="2"
                strokeDasharray={filterId === 'strainer' ? '5 5' : filterId === 'cloth' ? '3 2' : 'none'}
              />

              {/* Mud Residue Cake trapped inside cone */}
              {filtering && (
                <ellipse
                  cx="0"
                  cy="-4"
                  rx={24 * clamp(filterU * 1.4, 0, 1)}
                  ry={9 * clamp(filterU * 1.4, 0, 1)}
                  fill="#78350f"
                  opacity={filter.trapMud ? 0.92 : 0.42}
                />
              )}

              {/* Filtrate Dripping cleanly from exact stem bottom (y=60) */}
              {filtering && filterU < 0.96 &&
                [0, 1, 2].map((d) => (
                  <circle
                    key={d}
                    cx="0"
                    cy={62 + ((t * 56 + d * 16) % 44)}
                    r="3.5"
                    fill={filter.trapMud ? '#0284c7' : '#a16207'}
                  />
                ))}

              {/* Conical Flask (Erlenmeyer) below Funnel */}
              <path d="M -18 76 H 18 L 48 134 H -48 Z" fill={`url(#${uid}-glass)`} stroke="#475569" strokeWidth="2.4" />
              {filtering && (
                <path
                  d={`M ${-26 - filterU * 16} ${130 - filterU * 30} H ${26 + filterU * 16} L 45 131 H -45 Z`}
                  fill={filter.trapMud ? `url(#${uid}-water)` : `url(#${uid}-mud)`}
                />
              )}

              <text x="122" y="-6" fontSize="11" fontWeight="700" fill="#78350f">
                {filtering ? (filter.trapMud ? 'Residue trapped in cone' : 'Fine mud slips through!') : 'Muddy water poured'}
              </text>
              <text x="122" y="114" fontSize="11" fontWeight="700" fill={filter.trapMud ? '#0f766e' : '#a16207'}>
                {filtering ? (filter.trapMud ? 'Clear filtrate collected!' : 'Still muddy filtrate') : 'Conical flask'}
              </text>
            </g>
          </svg>
        )}
      </Scene>

      {tab === 'decant' ? (
        <div className="flex flex-wrap justify-center gap-1.5">
          {Object.values(DECANT_MIXTURES).map((m) => (
            <Pill key={m.id} active={mixId === m.id} onClick={() => chooseDecantMix(m.id)}>
              {m.label}
            </Pill>
          ))}
          <Pill active={decantStep === 'settled'} onClick={handleSettle}>
            Wait (Settle)
          </Pill>
          <Pill active={decantStep === 'poured'} disabled={decantStep === 'mixed'} onClick={handlePour}>
            Decant (Pour)
          </Pill>
        </div>
      ) : (
        <div className="flex flex-wrap justify-center gap-1.5">
          {Object.values(FILTERS).map((f) => (
            <Pill key={f.id} active={filterId === f.id} onClick={() => { setFilterId(f.id); setFilterStart(null); }}>
              {f.label}
            </Pill>
          ))}
          <Pill active={filtering} onClick={runFilter}>
            Filter Muddy Water
          </Pill>
        </div>
      )}
    </LabShell>
  );
}
