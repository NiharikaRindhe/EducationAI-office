import { useId, useMemo, useState } from 'react';
import { LabShell, Pill, Scene, SliderRow } from '../../Chapter09/sims/LabUI';

function makeBackgroundStars(count) {
  const stars = [];
  let s = 4219;
  const rand = () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
  for (let i = 0; i < count; i += 1) {
    const x = 14 + rand() * 612;
    const y = 12 + rand() * 260;
    const mag = 1.2 + rand() * 4.3; // 1.2 bright, 5.5 very faint
    const tintPick = rand();
    const color = tintPick < 0.25 ? '#bfdbfe' : tintPick < 0.45 ? '#fde68a' : '#f8fafc';
    stars.push({ id: i, x, y, mag, r: Math.max(0.75, 2.3 - mag * 0.28), color });
  }
  return stars;
}

const ORION_STARS = [
  { id: 'betelgeuse', name: 'Betelgeuse (Ardra)', x: 310, y: 74, r: 6.2, color: '#fb923c', mag: 0.5, info: 'Red supergiant marking Orion’s shoulder (Ardra nakshatra).' },
  { id: 'bellatrix', name: 'Bellatrix', x: 402, y: 84, r: 4.4, color: '#bae6fd', mag: 1.6, info: 'Bright blue-white star at Orion’s other shoulder.' },
  { id: 'meissa', name: 'Meissa', x: 358, y: 52, r: 3.1, color: '#e0f2fe', mag: 3.4, info: 'Fainter star marking the hunter’s head.' },
  { id: 'mintaka', name: 'Mintaka', x: 366, y: 142, r: 4.0, color: '#e0f2fe', mag: 2.2, info: 'Upper-right star of Orion’s famous 3-star belt.' },
  { id: 'alnilam', name: 'Alnilam', x: 348, y: 150, r: 4.5, color: '#f0f9ff', mag: 1.7, info: 'Middle star of Orion’s belt — brightest of the three.' },
  { id: 'alnitak', name: 'Alnitak', x: 330, y: 158, r: 4.2, color: '#e0f2fe', mag: 1.8, info: 'Lower-left belt star — follow the line through the belt to Sirius!' },
  { id: 'saiph', name: 'Saiph', x: 314, y: 222, r: 3.9, color: '#dbeafe', mag: 2.1, info: 'Blue-white star marking Orion’s left knee/foot.' },
  { id: 'rigel', name: 'Rigel', x: 396, y: 214, r: 5.7, color: '#bae6fd', mag: 0.1, info: 'Hot blue-white supergiant at Orion’s foot.' },
  { id: 'sirius', name: 'Sirius (Vyadha)', x: 132, y: 246, r: 7.0, color: '#e0f2fe', mag: -1.4, info: 'Brightest star in Earth’s night sky! Found by following Orion’s belt.' },
];

const ORION_LINES = [
  ['betelgeuse', 'meissa'],
  ['bellatrix', 'meissa'],
  ['betelgeuse', 'bellatrix'],
  ['betelgeuse', 'alnitak'],
  ['bellatrix', 'mintaka'],
  ['mintaka', 'alnilam'],
  ['alnilam', 'alnitak'],
  ['alnitak', 'saiph'],
  ['mintaka', 'rigel'],
  ['saiph', 'rigel'],
];

// Coordinates relative to the single fixed Polaris at (320, 146).
// Dubhe (30, 45) and Merak (48, 72) are EXACTLY collinear with origin (0, 0) (slope = 1.5).
const BIG_DIPPER = [
  { id: 'dubhe', name: 'Dubhe', x: 30, y: 45, r: 4.8, color: '#fde68a', info: 'Front bowl pointer star of Saptarishi — aims straight at Polaris.' },
  { id: 'merak', name: 'Merak', x: 48, y: 72, r: 4.4, color: '#e0f2fe', info: 'Lower front bowl pointer star — join Merak → Dubhe to find the Pole Star.' },
  { id: 'phecda', name: 'Phecda', x: 82, y: 60, r: 4.2, color: '#f8fafc', info: 'Rear bottom corner of the Big Dipper bowl.' },
  { id: 'megrez', name: 'Megrez', x: 66, y: 35, r: 3.6, color: '#e2e8f0', info: 'Links the bowl to the handle of Saptarishi.' },
  { id: 'alioth', name: 'Alioth', x: 84, y: 18, r: 4.6, color: '#f8fafc', info: 'Brightest star in the Big Dipper (first star of the handle).' },
  { id: 'mizar', name: 'Mizar (Vashishtha)', x: 100, y: 6, r: 4.3, color: '#f8fafc', info: 'Famous visual double star with faint companion Alcor (Arundhati).' },
  { id: 'alkaid', name: 'Alkaid', x: 116, y: -12, r: 4.5, color: '#bae6fd', info: 'Tip of the Big Dipper’s handle.' },
];

// Little Dipper handle terminates directly at the single fixed Polaris at (0, 0).
const LITTLE_DIPPER_OTHERS = [
  { id: 'yildun', name: 'Yildun', x: -16, y: -15, r: 2.8, color: '#e2e8f0', info: 'First star on the Little Dipper handle next to Polaris.' },
  { id: 'epsilon-umi', name: 'Epsilon UMi', x: -34, y: -21, r: 3.0, color: '#fef08a', info: 'Middle star of the Little Dipper handle.' },
  { id: 'zeta-umi', name: 'Zeta UMi', x: -50, y: -17, r: 2.9, color: '#f8fafc', info: 'Joins the handle to the Little Dipper bowl.' },
  { id: 'kochab', name: 'Kochab', x: -68, y: -28, r: 4.4, color: '#fdba74', info: 'Bright orange-gold star at the far rim of the Little Dipper bowl.' },
  { id: 'pherkad', name: 'Pherkad', x: -58, y: -46, r: 3.5, color: '#e0f2fe', info: 'Forms the outer rim of the Little Dipper bowl with Kochab.' },
  { id: 'eta-umi', name: 'Eta UMi', x: -40, y: -33, r: 2.6, color: '#cbd5e1', info: 'Faint star completing the Little Dipper bowl.' },
];

const TAURUS_STARS = [
  { id: 'aldebaran', name: 'Aldebaran (Rohini)', x: 382, y: 168, r: 6.4, color: '#fb923c', mag: 0.9, info: 'Bright orange giant marking the eye of Taurus (Rohini).' },
  { id: 'ain', name: 'Ain', x: 368, y: 148, r: 3.4, color: '#fde68a', mag: 3.5, info: 'Second eye of the bull in the V-shaped Hyades cluster.' },
  { id: 'gamma-tau', name: 'Gamma Tauri', x: 326, y: 186, r: 3.5, color: '#fef08a', mag: 3.6, info: 'Vertex of the V-shaped Hyades star cluster.' },
  { id: 'delta-tau', name: 'Delta Tauri', x: 348, y: 164, r: 3.2, color: '#fde68a', mag: 3.8, info: 'Upper arm of Taurus’s V-shaped face.' },
  { id: 'theta-tau', name: 'Theta Tauri', x: 356, y: 180, r: 3.4, color: '#f8fafc', mag: 3.4, info: 'Lower arm of Taurus’s V-shaped face.' },
  { id: 'elnath', name: 'Elnath', x: 242, y: 74, r: 4.9, color: '#bae6fd', mag: 1.7, info: 'Bright blue-white tip of Taurus’s upper horn.' },
  { id: 'tianguan', name: 'Tianguan', x: 236, y: 132, r: 4.0, color: '#e0f2fe', mag: 3.0, info: 'Tip of Taurus’s lower horn.' },
];

const TAURUS_LINES = [
  ['elnath', 'ain'],
  ['ain', 'delta-tau'],
  ['delta-tau', 'gamma-tau'],
  ['gamma-tau', 'theta-tau'],
  ['theta-tau', 'aldebaran'],
  ['aldebaran', 'tianguan'],
];

const PLEIADES = [
  { id: 'alcyone', name: 'Alcyone (Krittika)', x: 486, y: 108, r: 3.8, mag: 2.9 },
  { id: 'atlas', name: 'Atlas', x: 500, y: 112, r: 3.1, mag: 3.6 },
  { id: 'pleione', name: 'Pleione', x: 502, y: 104, r: 2.2, mag: 5.0 },
  { id: 'electra', name: 'Electra', x: 472, y: 109, r: 3.1, mag: 3.7 },
  { id: 'maia', name: 'Maia', x: 477, y: 97, r: 3.0, mag: 3.9 },
  { id: 'merope', name: 'Merope', x: 480, y: 118, r: 2.8, mag: 4.1 },
  { id: 'taygeta', name: 'Taygeta', x: 474, y: 90, r: 2.7, mag: 4.3 },
];

const POLARIS = { x: 320, y: 146 };

export function S01ConstellationsPoleStarSim() {
  const uid = useId();
  const [view, setView] = useState('dippers');
  const [drawLines, setDrawLines] = useState(true);
  const [pollution, setPollution] = useState(12);
  const [angle, setAngle] = useState(0);
  const [visited, setVisited] = useState({ dippers: true });
  const [selectedStar, setSelectedStar] = useState(null);

  const bgStars = useMemo(() => makeBackgroundStars(125), []);

  // Visible magnitude limit drops from 5.6 (dark sky / Hanle) down to 2.0 (bright city).
  const magLimit = 5.6 - (pollution / 100) * 3.6;

  function starOpacity(mag) {
    const margin = magLimit - mag;
    if (margin <= -0.35) return 0;
    if (margin >= 0.8) return 1;
    return Math.max(0, Math.min(1, (margin + 0.35) / 1.15));
  }

  function skyLabel() {
    if (pollution < 22) return 'Dark Sky · Hanle HCT';
    if (pollution < 55) return 'Village / Town Sky';
    return 'Bright City Sky';
  }

  function switchView(next) {
    setView(next);
    setSelectedStar(null);
    setVisited((prev) => ({ ...prev, [next]: true }));
  }

  const orionById = useMemo(() => Object.fromEntries(ORION_STARS.map((s) => [s.id, s])), []);
  const taurusById = useMemo(() => Object.fromEntries(TAURUS_STARS.map((s) => [s.id, s])), []);
  const visibleBgCount = bgStars.filter((s) => starOpacity(s.mag) > 0.2).length;
  const completed = Boolean(visited.orion && visited.dippers && visited.taurus && pollution >= 50);

  const note =
    selectedStar?.info ||
    (view === 'dippers'
      ? 'Both front bowl stars of Saptarishi (Merak → Dubhe) always point to the ONE fixed Pole Star (Polaris). Spin the night sky slider!'
      : view === 'orion'
        ? 'Follow the 3 aligned stars of Orion’s belt diagonally down-left to locate Sirius — the brightest star in the night sky.'
        : 'Look closely at Krittika (Pleiades) as you raise light pollution: faint cluster stars vanish in bright city glow while bright Aldebaran remains!');

  const skyTop = pollution < 30 ? '#020617' : pollution < 65 ? '#0f172a' : '#283549';
  const skyMid = pollution < 30 ? '#0b1633' : pollution < 65 ? '#1e293b' : '#475569';
  const horizonGlowOpacity = 0.08 + (pollution / 100) * 0.62;

  return (
    <LabShell
      question="How do star patterns like Orion and Saptarishi help us find Sirius and the Pole Star?"
      note={note}
      completed={completed}
    >
      <div className="flex flex-wrap justify-center gap-1.5">
        <Pill active={view === 'orion'} onClick={() => switchView('orion')}>
          Orion (Hunter)
        </Pill>
        <Pill active={view === 'dippers'} onClick={() => switchView('dippers')}>
          Big &amp; Little Dipper
        </Pill>
        <Pill active={view === 'taurus'} onClick={() => switchView('taurus')}>
          Taurus / Pleiades
        </Pill>
        <Pill active={drawLines} onClick={() => setDrawLines((v) => !v)}>
          {drawLines ? 'Hide Lines' : 'Draw Lines'}
        </Pill>
      </div>

      <Scene className="border-slate-800 bg-slate-950">
        <svg viewBox="0 0 640 320" className="block h-[270px] w-full sm:h-[325px]">
          <defs>
            <linearGradient id={`${uid}-sky`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={skyTop} />
              <stop offset="72%" stopColor={skyMid} />
              <stop offset="100%" stopColor="#334155" />
            </linearGradient>
            <linearGradient id={`${uid}-glow`} x1="0" y1="1" x2="0" y2="0">
              <stop offset="0%" stopColor="#f59e0b" stopOpacity={horizonGlowOpacity} />
              <stop offset="45%" stopColor="#fbbf24" stopOpacity={horizonGlowOpacity * 0.35} />
              <stop offset="100%" stopColor="#fbbf24" stopOpacity="0" />
            </linearGradient>
            <radialGradient id={`${uid}-star-glow`}>
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
              <stop offset="35%" stopColor="#bae6fd" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#bae6fd" stopOpacity="0" />
            </radialGradient>
            <radialGradient id={`${uid}-pleiades-mist`}>
              <stop offset="0%" stopColor="#93c5fd" stopOpacity="0.42" />
              <stop offset="65%" stopColor="#60a5fa" stopOpacity="0.14" />
              <stop offset="100%" stopColor="#60a5fa" stopOpacity="0" />
            </radialGradient>
            <radialGradient id={`${uid}-orion-neb`}>
              <stop offset="0%" stopColor="#f472b6" stopOpacity="0.6" />
              <stop offset="60%" stopColor="#818cf8" stopOpacity="0.22" />
              <stop offset="100%" stopColor="#818cf8" stopOpacity="0" />
            </radialGradient>
          </defs>

          <rect width="640" height="320" fill={`url(#${uid}-sky)`} />
          <rect x="0" y="160" width="640" height="135" fill={`url(#${uid}-glow)`} />

          {/* Background starfield fading with light pollution */}
          {bgStars.map((s) => {
            const op = starOpacity(s.mag);
            if (op <= 0.01) return null;
            return (
              <circle
                key={s.id}
                cx={s.x}
                cy={s.y}
                r={s.r}
                fill={s.color}
                opacity={op * 0.85}
              />
            );
          })}

          {/* Sky quality chip */}
          <g transform="translate(14 14)">
            <rect width="174" height="26" rx="13" fill="#0f172a" fillOpacity="0.72" stroke="#475569" strokeWidth="1" />
            <text x="12" y="17" fontSize="11" fontWeight="700" fill="#e2e8f0">
              {skyLabel()}
            </text>
          </g>
          <g transform="translate(502 14)">
            <rect width="124" height="26" rx="13" fill="#0f172a" fillOpacity="0.72" stroke="#475569" strokeWidth="1" />
            <text x="62" y="17" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="#cbd5e1">
              ~{visibleBgCount + 12} stars visible
            </text>
          </g>

          {/* ORION VIEW */}
          {view === 'orion' && (
            <g>
              {drawLines && (
                <>
                  {ORION_LINES.map(([a, b]) => {
                    const sa = orionById[a];
                    const sb = orionById[b];
                    return (
                      <line
                        key={`${a}-${b}`}
                        x1={sa.x}
                        y1={sa.y}
                        x2={sb.x}
                        y2={sb.y}
                        stroke="#7dd3fc"
                        strokeOpacity="0.65"
                        strokeWidth="1.6"
                      />
                    );
                  })}
                  {/* Dashed pointer straight through the 3 belt stars to Sirius */}
                  <line
                    x1={366}
                    y1={142}
                    x2={148}
                    y2={239}
                    stroke="#fbbf24"
                    strokeWidth="1.8"
                    strokeDasharray="6 5"
                  />
                  <polygon points="140,242 153,232 151,243" fill="#fbbf24" />
                  <text x="228" y="196" transform="rotate(-24 228 196)" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#fde68a">
                    Belt points to Sirius
                  </text>
                </>
              )}

              {/* Subtle Orion Nebula beneath belt */}
              <circle cx="342" cy="184" r="14" fill={`url(#${uid}-orion-neb)`} opacity={starOpacity(4.0)} />

              {ORION_STARS.map((s) => {
                const op = Math.max(s.mag < 2.2 ? 0.92 : 0, starOpacity(s.mag));
                if (op <= 0.02) return null;
                const active = selectedStar?.id === s.id;
                return (
                  <g
                    key={s.id}
                    transform={`translate(${s.x} ${s.y})`}
                    opacity={op}
                    style={{ cursor: 'pointer' }}
                    onClick={() => setSelectedStar(s)}
                  >
                    <circle r={s.r * 3.1} fill={`url(#${uid}-star-glow)`} />
                    {s.id === 'sirius' && (
                      <g stroke="#e0f2fe" strokeWidth="1.3" opacity="0.85">
                        <line x1="-14" y1="0" x2="14" y2="0" />
                        <line x1="0" y1="-14" x2="0" y2="14" />
                      </g>
                    )}
                    <circle
                      r={s.r}
                      fill={s.color}
                      stroke={active ? '#fde047' : 'none'}
                      strokeWidth={active ? 2 : 0}
                    />
                    {['betelgeuse', 'rigel', 'sirius', 'bellatrix', 'saiph'].includes(s.id) && (
                      <text
                        x={s.id === 'betelgeuse' || s.id === 'saiph' ? -10 : s.id === 'sirius' ? 0 : 10}
                        y={s.id === 'sirius' ? 20 : 4}
                        textAnchor={s.id === 'betelgeuse' || s.id === 'saiph' ? 'end' : s.id === 'sirius' ? 'middle' : 'start'}
                        fontSize={s.id === 'sirius' ? '12' : '11'}
                        fontWeight={s.id === 'sirius' || s.id === 'betelgeuse' ? '800' : '600'}
                        fill={s.id === 'betelgeuse' ? '#fdba74' : s.id === 'sirius' ? '#fef08a' : '#e2e8f0'}
                      >
                        {s.id === 'betelgeuse' ? 'Betelgeuse (Ardra)' : s.id === 'sirius' ? 'Sirius ★ Brightest' : s.name}
                      </text>
                    )}
                  </g>
                );
              })}

              <text x="415" y="156" fontSize="10.5" fontWeight="700" fill="#bae6fd">
                Orion’s Belt (3 stars)
              </text>
            </g>
          )}

          {/* BIG & LITTLE DIPPER VIEW (SINGLE FIXED POLARIS!) */}
          {view === 'dippers' && (
            <g>
              {/* Faint circumpolar star-trail arcs */}
              <g fill="none" stroke="#94a3b8" strokeOpacity="0.18" strokeWidth="1" strokeDasharray="3 5">
                <circle cx={POLARIS.x} cy={POLARIS.y} r="54" />
                <circle cx={POLARIS.x} cy={POLARIS.y} r="87" />
                <circle cx={POLARIS.x} cy={POLARIS.y} r="117" />
              </g>

              {/* Rotating sky group centered exactly on Polaris (320, 146) */}
              <g transform={`translate(${POLARIS.x} ${POLARIS.y}) rotate(${angle})`}>
                {drawLines && (
                  <>
                    {/* Big Dipper (Saptarishi) bowl & handle */}
                    <path
                      d="M 30 45 L 48 72 L 82 60 L 66 35 L 30 45 M 66 35 L 84 18 L 100 6 L 116 -12"
                      fill="none"
                      stroke="#7dd3fc"
                      strokeOpacity="0.72"
                      strokeWidth="1.7"
                      strokeLinejoin="round"
                    />
                    {/* Little Dipper handle joining directly to the SINGLE Polaris at (0, 0) */}
                    <path
                      d="M 0 0 L -16 -15 L -34 -21 L -50 -17 L -68 -28 L -58 -46 L -40 -33 L -50 -17"
                      fill="none"
                      stroke="#a5b4fc"
                      strokeOpacity="0.75"
                      strokeWidth="1.5"
                      strokeLinejoin="round"
                    />
                    {/* Pointer line from Merak (48, 72) through Dubhe (30, 45) straight to Polaris (0, 0) */}
                    <line
                      x1="48"
                      y1="72"
                      x2="6"
                      y2="9"
                      stroke="#fbbf24"
                      strokeWidth="1.8"
                      strokeDasharray="5 4"
                    />
                    <polygon points="3,4 11,9 4,13" fill="#fbbf24" />
                  </>
                )}

                {/* Big Dipper stars */}
                {BIG_DIPPER.map((s) => {
                  const active = selectedStar?.id === s.id;
                  return (
                    <g
                      key={s.id}
                      transform={`translate(${s.x} ${s.y})`}
                      style={{ cursor: 'pointer' }}
                      onClick={() => setSelectedStar(s)}
                    >
                      <circle r={s.r * 2.8} fill={`url(#${uid}-star-glow)`} />
                      <circle
                        r={s.r}
                        fill={s.color}
                        stroke={active ? '#fde047' : 'none'}
                        strokeWidth={active ? 2 : 0}
                      />
                    </g>
                  );
                })}

                {/* Little Dipper non-Polaris stars */}
                {LITTLE_DIPPER_OTHERS.map((s) => {
                  const op = Math.max(s.id === 'kochab' ? 0.85 : 0.25, starOpacity(3.5));
                  const active = selectedStar?.id === s.id;
                  return (
                    <g
                      key={s.id}
                      transform={`translate(${s.x} ${s.y})`}
                      opacity={op}
                      style={{ cursor: 'pointer' }}
                      onClick={() => setSelectedStar(s)}
                    >
                      <circle r={s.r * 2.4} fill={`url(#${uid}-star-glow)`} />
                      <circle
                        r={s.r}
                        fill={s.color}
                        stroke={active ? '#fde047' : 'none'}
                        strokeWidth={active ? 2 : 0}
                      />
                    </g>
                  );
                })}

                {/* Rotating constellation name tags */}
                <g transform={`translate(76 84) rotate(${-angle})`}>
                  <text textAnchor="middle" fontSize="11" fontWeight="700" fill="#7dd3fc">
                    Big Dipper (Saptarishi)
                  </text>
                </g>
                <g transform={`translate(-58 -58) rotate(${-angle})`}>
                  <text textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#c7d2fe">
                    Little Dipper
                  </text>
                </g>
              </g>

              {/* ONE SINGLE FIXED POLARIS (outside rotating group!) */}
              <g
                transform={`translate(${POLARIS.x} ${POLARIS.y})`}
                style={{ cursor: 'pointer' }}
                onClick={() =>
                  setSelectedStar({
                    id: 'polaris',
                    name: 'Polaris (Pole Star)',
                    info: 'Polaris sits almost straight above Earth’s North Pole! As Earth rotates, Saptarishi swings around it while Polaris stays fixed.',
                  })
                }
              >
                <circle r="22" fill={`url(#${uid}-star-glow)`} />
                <g stroke="#fde047" strokeWidth="1.2" opacity="0.85">
                  <line x1="-11" y1="0" x2="11" y2="0" />
                  <line x1="0" y1="-11" x2="0" y2="11" />
                </g>
                <circle r="5.6" fill="#fef9c3" stroke="#fde047" strokeWidth="1.5" />
                <text x="14" y="-12" fontSize="11.5" fontWeight="800" fill="#fef08a">
                  Polaris (Pole Star)
                </text>
                <text x="14" y="1" fontSize="9.5" fontWeight="600" fill="#fde68a">
                  Fixed North
                </text>
              </g>

              {/* Vertical guide to North horizon */}
              <line x1={POLARIS.x} y1={POLARIS.y + 16} x2={POLARIS.x} y2="282" stroke="#fde047" strokeOpacity="0.25" strokeDasharray="3 5" />
            </g>
          )}

          {/* TAURUS / PLEIADES VIEW */}
          {view === 'taurus' && (
            <g>
              {drawLines && (
                <>
                  {TAURUS_LINES.map(([a, b]) => {
                    const sa = taurusById[a];
                    const sb = taurusById[b];
                    return (
                      <line
                        key={`${a}-${b}`}
                        x1={sa.x}
                        y1={sa.y}
                        x2={sb.x}
                        y2={sb.y}
                        stroke="#fda4af"
                        strokeOpacity="0.62"
                        strokeWidth="1.6"
                      />
                    );
                  })}
                  <circle cx="486" cy="106" r="28" fill="none" stroke="#93c5fd" strokeWidth="1.2" strokeDasharray="4 4" strokeOpacity="0.7" />
                </>
              )}

              {/* Pleiades misty blue reflection nebula */}
              <circle cx="486" cy="106" r="32" fill={`url(#${uid}-pleiades-mist)`} opacity={starOpacity(3.5)} />

              {TAURUS_STARS.map((s) => {
                const op = Math.max(s.mag < 2 ? 0.92 : 0, starOpacity(s.mag));
                if (op <= 0.02) return null;
                const active = selectedStar?.id === s.id;
                return (
                  <g
                    key={s.id}
                    transform={`translate(${s.x} ${s.y})`}
                    opacity={op}
                    style={{ cursor: 'pointer' }}
                    onClick={() => setSelectedStar(s)}
                  >
                    <circle r={s.r * 3} fill={`url(#${uid}-star-glow)`} />
                    <circle r={s.r} fill={s.color} stroke={active ? '#fde047' : 'none'} strokeWidth={active ? 2 : 0} />
                    {(s.id === 'aldebaran' || s.id === 'elnath') && (
                      <text
                        x={s.id === 'aldebaran' ? 12 : 0}
                        y={s.id === 'aldebaran' ? 5 : -11}
                        textAnchor={s.id === 'aldebaran' ? 'start' : 'middle'}
                        fontSize="11"
                        fontWeight="800"
                        fill={s.id === 'aldebaran' ? '#fdba74' : '#e0f2fe'}
                      >
                        {s.id === 'aldebaran' ? 'Aldebaran (Rohini)' : 'Elnath'}
                      </text>
                    )}
                  </g>
                );
              })}

              {/* Pleiades (Krittika) tight star cluster */}
              <g
                style={{ cursor: 'pointer' }}
                onClick={() =>
                  setSelectedStar({
                    id: 'pleiades',
                    name: 'Pleiades (Krittika)',
                    info: 'Krittika (Seven Sisters) is a tight young open star cluster in Taurus — notice how its fainter stars disappear in city light pollution!',
                  })
                }
              >
                {PLEIADES.map((s) => {
                  const op = starOpacity(s.mag);
                  if (op <= 0.02) return null;
                  return (
                    <g key={s.id} transform={`translate(${s.x} ${s.y})`} opacity={op}>
                      <circle r={s.r * 2.5} fill={`url(#${uid}-star-glow)`} />
                      <circle r={s.r} fill="#bfdbfe" />
                    </g>
                  );
                })}
                <text x="486" y="152" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#93c5fd">
                  Pleiades (Krittika)
                </text>
                <text x="486" y="166" textAnchor="middle" fontSize="9.5" fontWeight="600" fill="#cbd5e1">
                  Open Star Cluster
                </text>
              </g>

              <text x="330" y="216" textAnchor="middle" fontSize="11" fontWeight="700" fill="#fde68a">
                Taurus · Hyades V-Shape
              </text>
            </g>
          )}

          {/* Horizon silhouette with subtle trees & city lights */}
          <path
            d="M 0 294 Q 90 278 190 290 T 380 286 T 540 288 L 640 278 L 640 320 L 0 320 Z"
            fill="#020617"
          />
          {pollution > 25 && (
            <g opacity={(pollution - 25) / 75}>
              {[42, 68, 95, 134, 490, 520, 558, 594].map((x, idx) => (
                <rect key={x} x={x} y={288 - (idx % 3) * 4} width="4" height="4" rx="1" fill="#fbbf24" />
              ))}
            </g>
          )}
          <text x="320" y="310" textAnchor="middle" fontSize="11" fontWeight="800" fill={view === 'dippers' ? '#fde047' : '#94a3b8'}>
            {view === 'dippers' ? 'NORTH (N)' : view === 'orion' ? 'SOUTH-EAST SKY' : 'WINTER SKY · TAURUS'}
          </text>
        </svg>
      </Scene>

      <div className="grid gap-2 sm:grid-cols-2">
        <SliderRow
          label="Light Pollution"
          value={pollution}
          min={0}
          max={100}
          onChange={setPollution}
          displayValue={pollution < 22 ? 'Dark Sky' : pollution < 55 ? 'Moderate' : 'City Glow'}
        />
        {view === 'dippers' ? (
          <SliderRow
            label="Sky Rotation"
            value={angle}
            min={0}
            max={360}
            step={5}
            onChange={setAngle}
            displayValue={`${angle}°`}
          />
        ) : (
          <div className="flex items-center justify-center px-2 py-1 text-center text-xs font-medium text-slate-500">
            Click any bright star to inspect it. Try raising Light Pollution above 50%!
          </div>
        )}
      </div>
    </LabShell>
  );
}
