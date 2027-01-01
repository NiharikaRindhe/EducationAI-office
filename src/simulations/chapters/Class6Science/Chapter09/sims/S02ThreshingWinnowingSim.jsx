import { useId, useState } from 'react';
import { clamp, easeOutCubic, useTick } from './labHooks';
import { LabDefs, LabShell, Pill, Scene, SliderRow } from './LabUI';

const WINNOW_MIXTURES = {
  wheat: { id: 'wheat', label: 'Grain & Husk', heavy: 'Wheat grain', light: 'Light husk', hColor: '#d97706', lColor: '#fef08a' },
  puffed: { id: 'puffed', label: 'Chana Dal & Puffed Rice', heavy: 'Chana dal', light: 'Puffed rice', hColor: '#ca8a04', lColor: '#ffffff' },
  peanut: { id: 'peanut', label: 'Peanuts & Skins (Blow)', heavy: 'Peanuts', light: 'Light skins', hColor: '#d97706', lColor: '#b91c1c' },
};

const THRESH_PARTICLES = Array.from({ length: 14 }, (_, i) => ({
  id: i,
  vx: -85 + (i % 7) * 28,
  peak: 36 + (i % 3) * 16,
  isHusk: i % 3 === 0,
}));

export function S02ThreshingWinnowingSim() {
  const uid = useId();
  const t = useTick(true);
  const [tab, setTab] = useState('thresh'); // 'thresh' | 'winnow'
  const [threshStart, setThreshStart] = useState(null);
  const [mixId, setMixId] = useState('wheat');
  const [windPct, setWindPct] = useState(72);
  const [pourStart, setPourStart] = useState(null);
  const [didThresh, setDidThresh] = useState(false);
  const [didWinnow, setDidWinnow] = useState(false);

  const mix = WINNOW_MIXTURES[mixId];

  // Smooth multi-beat threshing curve over 2.0s
  const threshT = threshStart !== null ? clamp((t - threshStart) / 2.0, 0, 1) : 0;
  const activeThresh = threshStart !== null;
  const beatAngle = activeThresh && threshT < 0.72
    ? -24 * Math.abs(Math.sin(threshT * Math.PI * 3.5)) * (1 - threshT * 0.4)
    : 0;
  const strikeStarted = threshT > 0.14;
  const settleU = easeOutCubic(clamp((threshT - 0.14) / 0.72, 0, 1));

  // Continuous smooth winnowing stream + accumulating piles
  const pourT = pourStart !== null ? clamp((t - pourStart) / 2.6, 0, 1) : 0;
  const pouring = pourStart !== null;
  const windPush = (windPct / 100) * 198;
  const windEnough = windPct >= 45;
  const pileScale = pouring ? easeOutCubic(clamp(pourT * 1.15, 0, 1)) : 0;

  function doThresh() {
    setThreshStart(t);
    setDidThresh(true);
  }

  function doWinnow() {
    setPourStart(t);
    if (windEnough) setDidWinnow(true);
  }

  function handleWind(v) {
    setWindPct(v);
    if (pouring && v >= 45) setDidWinnow(true);
  }

  const completed = didThresh && didWinnow;

  const noteText =
    tab === 'thresh'
      ? didThresh
        ? 'Beating frees golden wheat grains (plus some husk) from the harvested stalks onto the ground cloth!'
        : 'Click "Beat Stalks" to thresh grains free from harvested wheat stalks.'
      : !windEnough
        ? 'Wind is too gentle (closed room)! Raise Wind speed above 45% and Pour to blow lighter pieces farther.'
        : pouring
          ? `${mix.heavy} falls straight down near the tray while wind carries lighter ${mix.light.toLowerCase()} downwind.`
          : `Textbook example (${mix.label}): Adjust Wind and click "Pour Mixture" to watch separation.`;

  return (
    <LabShell
      question="How do beating and wind separate grain from stalks and husk?"
      note={noteText}
      completed={completed}
    >
      <div className="flex flex-wrap justify-center gap-1.5">
        <Pill active={tab === 'thresh'} onClick={() => setTab('thresh')}>
          1. Threshing (Stalks) {didThresh ? '✓' : ''}
        </Pill>
        <Pill active={tab === 'winnow'} onClick={() => setTab('winnow')}>
          2. Winnowing (Wind) {didWinnow ? '✓' : ''}
        </Pill>
      </div>

      <Scene>
        {tab === 'thresh' ? (
          <svg viewBox="0 0 640 250" className="h-[235px] w-full sm:h-[280px]">
            <LabDefs prefix={uid} />
            <rect width="640" height="250" fill="#fffbeb" />
            <rect y="196" width="640" height="54" fill="#fef3c7" />
            {/* Cloth Sheet */}
            <ellipse cx="320" cy="214" rx="190" ry="20" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.5" />

            {/* Shaded Wooden Beating Log */}
            <g transform="translate(320 186)">
              <rect x="-86" y="0" width="172" height="26" rx="8" fill="#78350f" stroke="#451a03" strokeWidth="2" />
              <ellipse cx="0" cy="0" rx="86" ry="12" fill="#b45309" stroke="#451a03" strokeWidth="2" />
              <ellipse cx="0" cy="0" rx="56" ry="7" fill="none" stroke="#92400e" strokeWidth="1.2" />
            </g>

            {/* Tied Sheaf of Harvested Wheat Stalks with Golden Ears */}
            <g transform={`translate(320 158) rotate(${beatAngle})`} style={{ transition: 'transform 70ms linear' }}>
              {[-20, -10, 0, 10, 20].map((sx, idx) => (
                <g key={sx}>
                  <line x1={sx} y1="-94" x2={sx * 1.3} y2="20" stroke="#ca8a04" strokeWidth="4" strokeLinecap="round" />
                  {/* Detailed grain spike ear */}
                  <ellipse cx={sx} cy={-96 + (idx % 2) * 8} rx="5" ry="13" fill="#f59e0b" stroke="#b45309" strokeWidth="1" />
                </g>
              ))}
              <rect x="-26" y="-42" width="52" height="10" rx="4" fill="#7c2d12" />
            </g>

            {/* Radial Parabolic Grain & Chaff Scatter */}
            {strikeStarted &&
              THRESH_PARTICLES.map((p) => {
                const gx = 320 + p.vx * settleU;
                const arcY = Math.sin(settleU * Math.PI) * p.peak;
                const gy = 178 + settleU * 34 - arcY;
                return (
                  <ellipse
                    key={p.id}
                    cx={gx}
                    cy={Math.min(220, gy)}
                    rx={p.isHusk ? 6 : 4.5}
                    ry="2.5"
                    transform={`rotate(${p.id * 35} ${gx} ${Math.min(220, gy)})`}
                    fill={p.isHusk ? '#fef08a' : '#d97706'}
                    stroke="#854d0e"
                    strokeWidth="0.7"
                  />
                );
              })}

            {strikeStarted && (
              <text x="320" y="34" textAnchor="middle" fontSize="12.5" fontWeight="800" fill="#0f766e">
                Harvested grains separated from stalks!
              </text>
            )}
          </svg>
        ) : (
          <svg viewBox="0 0 640 250" className="h-[235px] w-full sm:h-[280px]">
            <LabDefs prefix={uid} />
            <rect width="640" height="250" fill="#f8fafc" />
            <rect y="210" width="640" height="40" fill="#f1f5f9" />

            {/* Moving Wind Streamlines */}
            {windPct > 8 &&
              [56, 98, 140].map((wy, i) => {
                const offset = (t * (50 + windPct * 1.3) + i * 48) % 120;
                return (
                  <g key={wy} opacity={0.28 + (windPct / 100) * 0.65}>
                    <line x1={26 + offset} y1={wy} x2={120 + offset} y2={wy} stroke="#0284c7" strokeWidth="2.4" strokeLinecap="round" strokeDasharray="8 6" />
                    <polygon points={`${124 + offset},${wy} ${116 + offset},${wy - 4} ${116 + offset},${wy + 4}`} fill="#0284c7" />
                  </g>
                );
              })}
            <text x="86" y="34" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#0284c7">
              Wind: {windPct}%
            </text>

            {/* Bamboo Soop Basket with Woven Detail */}
            <g transform={`translate(216 58) rotate(${pouring ? 34 : 10})`} style={{ transition: 'transform 350ms ease' }}>
              <path d="M -42 -14 H 42 L 32 18 H -32 Z" fill="#fde68a" stroke="#92400e" strokeWidth="2.2" />
              <line x1="-30" y1="0" x2="30" y2="0" stroke="#d97706" strokeWidth="1.2" opacity="0.65" />
              <line x1="-18" y1="-12" x2="-12" y2="16" stroke="#d97706" strokeWidth="1.2" opacity="0.55" />
              <line x1="18" y1="-12" x2="12" y2="16" stroke="#d97706" strokeWidth="1.2" opacity="0.55" />
            </g>

            {/* Continuous Aerodynamic Falling Streams */}
            {pouring &&
              Array.from({ length: 12 }, (_, i) => {
                const streamTau = ((t * 1.15 + i * 0.083) % 1);
                const y = 70 + streamTau * streamTau * 136;
                const hx = 246 + streamTau * (windPct * 0.2);
                const lx = 246 + streamTau * streamTau * (24 + windPush);
                return (
                  <g key={i}>
                    <circle cx={hx + (i % 3) * 3 - 3} cy={y} r="3.4" fill={mix.hColor} stroke="#78350f" strokeWidth="0.6" />
                    <ellipse
                      cx={lx}
                      cy={y - 2}
                      rx="5.2"
                      ry="2.6"
                      transform={`rotate(${streamTau * 160 + i * 25} ${lx} ${y - 2})`}
                      fill={mix.lColor}
                      stroke="#64748b"
                      strokeWidth="0.7"
                    />
                  </g>
                );
              })}

            {/* Growing Ground Piles */}
            <g transform={`translate(256 212) scale(${0.4 + 0.6 * pileScale} ${pileScale})`}>
              <path d="M -52 0 Q 0 -42 52 0 Z" fill={mix.hColor} stroke="#92400e" strokeWidth="1.2" />
            </g>
            <text x="256" y="232" textAnchor="middle" fontSize="11" fontWeight="800" fill="#854d0e">
              {mix.heavy}
            </text>

            <g transform={`translate(${268 + windPush} 212) scale(${0.4 + 0.6 * pileScale} ${pileScale})`}>
              <path d="M -44 0 Q 0 -30 44 0 Z" fill={mix.lColor} stroke="#94a3b8" strokeWidth="1.2" />
            </g>
            <text x={268 + windPush} y="232" textAnchor="middle" fontSize="11" fontWeight="800" fill="#475569">
              {mix.light}
            </text>
          </svg>
        )}
      </Scene>

      {tab === 'thresh' ? (
        <div className="flex justify-center">
          <Pill active={didThresh} onClick={doThresh}>
            Beat Stalks to Thresh
          </Pill>
        </div>
      ) : (
        <div className="flex flex-col gap-1.5">
          <SliderRow label="Wind speed" value={windPct} min={0} max={100} onChange={handleWind} suffix="%" />
          <div className="flex flex-wrap justify-center gap-1.5">
            {Object.values(WINNOW_MIXTURES).map((m) => (
              <Pill key={m.id} active={mixId === m.id} onClick={() => { setMixId(m.id); setPourStart(null); }}>
                {m.label}
              </Pill>
            ))}
            <Pill active={pouring} onClick={doWinnow}>
              Pour Mixture
            </Pill>
          </div>
        </div>
      )}
    </LabShell>
  );
}
