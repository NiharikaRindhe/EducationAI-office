// CH01-S01 through CH01-S05: Scale, Flight, Nature->Invention, Scientific Process, Fair Comparison.
import {
  LabCanvas,
  StatusPill,
  NoteFooter,
  PaperPlaneIcon,
  WideGliderIcon,
  SunDisc,
  CloudGlyph,
  IceCubeShape,
  FlowArrowMarker,
} from './ScenePrimitives';
import ScenePhoto from '../../shared/ScenePhoto';
import { SCENE_PHOTOS } from '../../shared/scenePhotos';

/* ── CH01-S01: Explore the World of Science ──────────────────────────────── */
export function Sim01ExploreScale({ preset = 'leaf', values = {} }) {
  const zoom = values.zoom ?? 20;
  const z = zoom / 100;
  const scaleTag =
    preset === 'leaf'
      ? z > 0.55
        ? 'Microscopic • Plant Cells'
        : 'Macroscopic • Leaf Surface'
      : preset === 'home'
        ? 'Everyday • Home Materials'
        : preset === 'landscape'
          ? 'Earth • Land & Groundwater'
          : 'Cosmic • Sun, Moon & Stars';

  return (
    <LabCanvas showBench={false}>
      <FlowArrowMarker />
      <rect x="24" y="18" width="592" height="300" rx="18" fill={preset === 'sky' ? '#0f172a' : '#f8fafc'} stroke="#cbd5e1" strokeWidth="1.5" />

      {preset === 'leaf' && (
        <g>
          {/* Macroscopic leaf */}
          <g transform={`translate(185, 170) scale(${1 + z * 0.25})`}>
            <ScenePhoto src={SCENE_PHOTOS.greenLeaf} x={-118} y={-92} w={220} h={176} />
            {/* Magnifier target ring */}
            <circle cx="10" cy="-12" r="24" fill="rgba(255,255,255,0.22)" stroke="#0f766e" strokeWidth="2.2" strokeDasharray="4 3" />
          </g>
          {/* Leader lines to cell zoom circle */}
          <line x1={195 + 24 * (1 + z * 0.25)} y1={158 - 22 * (1 + z * 0.25)} x2="404" y2="92" stroke="#0f766e" strokeWidth="1.6" strokeDasharray="5 4" />
          <line x1={195 + 24 * (1 + z * 0.25)} y1={158 + 22 * (1 + z * 0.25)} x2="404" y2="246" stroke="#0f766e" strokeWidth="1.6" strokeDasharray="5 4" />

          {/* Microscopic plant cell inset */}
          <g transform="translate(465, 168)">
            <circle cx="0" cy="0" r={92} fill="#ecfdf5" stroke="#0f766e" strokeWidth="3" />
            <clipPath id="c7s1-cell-clip">
              <circle cx="0" cy="0" r="89" />
            </clipPath>
            <g clipPath="url(#c7s1-cell-clip)" transform={`scale(${0.78 + z * 0.52})`} opacity={0.4 + z * 0.6}>
              {[-68, -22, 24, 70].map((cy, rIdx) =>
                [-68, -22, 24, 70].map((cx, cIdx) => {
                  const ox = cx + (rIdx % 2 === 0 ? 0 : 12);
                  return (
                    <g key={`${rIdx}-${cIdx}`} transform={`translate(${ox}, ${cy})`}>
                      <rect x="-20" y="-19" width="40" height="38" rx="7" fill="#dcfce7" stroke="#15803d" strokeWidth="2.4" />
                      <rect x="-15" y="-14" width="30" height="28" rx="5" fill="#bbf7d0" opacity="0.7" />
                      {/* Nucleus */}
                      <circle cx="6" cy="-4" r="4.8" fill="#0f766e" opacity="0.85" />
                      {/* Chloroplasts */}
                      <ellipse cx="-8" cy="-6" rx="4" ry="2.2" fill="#16a34a" />
                      <ellipse cx="-6" cy="7" rx="4" ry="2.2" fill="#16a34a" />
                      <ellipse cx="7" cy="7" rx="3.5" ry="2" fill="#16a34a" />
                    </g>
                  );
                }),
              )}
            </g>
            <text x="0" y="112" textAnchor="middle" fill="#115e59" fontSize="11.5" fontWeight="700">
              Schematic Plant Cells (Zoomed)
            </text>
            <g transform="translate(-78, 128)">
              <rect x="0" y="-8" width="14" height="12" rx="2" fill="#dcfce7" stroke="#15803d" strokeWidth="1.4" />
              <text x="18" y="2" fill="#115e59" fontSize="9.5" fontWeight="700">Cell wall</text>
              <circle cx="78" cy="-2" r="4.2" fill="#0f766e" />
              <text x="86" y="2" fill="#115e59" fontSize="9.5" fontWeight="700">Nucleus</text>
              <ellipse cx="148" cy="-2" rx="5" ry="2.6" fill="#16a34a" />
              <text x="156" y="2" fill="#115e59" fontSize="9.5" fontWeight="700">Chloroplast</text>
            </g>
          </g>
          <text x="180" y="282" textAnchor="middle" fill="#166534" fontSize="11.5" fontWeight="700">
            Garden Leaf (Macro)
          </text>
        </g>
      )}

      {preset === 'home' && (
        <g transform={`translate(320, 168) scale(${0.9 + z * 0.24}) translate(-320, -168)`}>
          {/* Kitchen / study shelf */}
          <rect x="75" y="236" width="490" height="12" rx="4" fill="#b45309" opacity="0.85" />
          {/* Steel spoon & battery circuit preview */}
          <g transform="translate(150, 178)">
            <rect x="-32" y="8" width="42" height="20" rx="4" fill="#ef4444" stroke="#991b1b" strokeWidth="1.6" />
            <rect x="10" y="13" width="6" height="10" rx="1.5" fill="#94a3b8" />
            <circle cx="-2" cy="40" r="10" fill="#fef08a" stroke="#ca8a04" strokeWidth="1.5" />
            <text x="-2" y="80" textAnchor="middle" fill="#334155" fontSize="11" fontWeight="700">Cell &amp; Bulb</text>
          </g>
          {/* Sour fruits bowl */}
          <g transform="translate(275, 200)">
            <path d="M -42 0 Q -36 34 0 34 Q 36 34 42 0 Z" fill="#fef3c7" stroke="#b45309" strokeWidth="2" />
            <circle cx="-18" cy="-8" r="15" fill="#fb923c" stroke="#c2410c" strokeWidth="1.4" />
            <circle cx="8" cy="-12" r="13" fill="#facc15" stroke="#ca8a04" strokeWidth="1.4" />
            <circle cx="24" cy="-3" r="12" fill="#ef4444" stroke="#991b1b" strokeWidth="1.4" />
            <text x="0" y="58" textAnchor="middle" fill="#334155" fontSize="11" fontWeight="700">Sour Fruits</text>
          </g>
          {/* Haldi-stained shirt */}
          <g transform="translate(405, 176)">
            <path d="M -28 -26 L -12 -38 L 12 -38 L 28 -26 L 42 -6 L 28 4 L 22 -8 L 22 44 L -22 44 L -22 -8 L -28 4 L -42 -6 Z" fill="#f8fafc" stroke="#64748b" strokeWidth="2" strokeLinejoin="round" />
            <ellipse cx="4" cy="12" rx="11" ry="9" fill="#facc15" opacity="0.88" />
            <text x="0" y="82" textAnchor="middle" fill="#334155" fontSize="11" fontWeight="700">Haldi Stain</text>
          </g>
          {/* Glass with ice */}
          <g transform="translate(515, 184)">
            <path d="M -24 -26 L -19 42 L 19 42 L 24 -26 Z" fill="#e0f2fe" fillOpacity="0.65" stroke="#0284c7" strokeWidth="2" />
            <rect x="-18" y="2" width="36" height="36" fill="#7dd3fc" fillOpacity="0.45" />
            <IceCubeShape x="0" y="10" size={20} />
            <text x="0" y="74" textAnchor="middle" fill="#334155" fontSize="11" fontWeight="700">Melting Ice</text>
          </g>
        </g>
      )}

      {preset === 'landscape' && (
        <g transform={`translate(320, 168) scale(${0.92 + z * 0.16}) translate(-320, -168)`}>
          <rect x="25" y="19" width="590" height="190" rx="16" fill="#e0f2fe" />
          <SunDisc x="530" y="72" r={22} />
          <CloudGlyph x="220" y="76" scale={1.1} />
          <CloudGlyph x="380" y="68" scale={0.9} fill="#cbd5e1" />
          {/* Mountains */}
          <polygon points="40,210 155,95 270,210" fill="#64748b" />
          <polygon points="155,95 188,128 155,120 128,132" fill="#f8fafc" />
          <polygon points="175,210 295,112 415,210" fill="#475569" />
          {/* Grass & soil cutaway */}
          <rect x="25" y="206" width="590" height="22" fill="#22c55e" />
          <rect x="25" y="228" width="590" height="89" rx="12" fill="#92400e" />
          <rect x="25" y="268" width="590" height="49" rx="12" fill="#78350f" />
          {/* Underground water table */}
          <path d="M 35 282 Q 180 272 340 286 T 605 280 L 605 312 L 35 312 Z" fill="#0ea5e9" fillOpacity="0.65" />
          {/* River & trees */}
          <path d="M 210 206 Q 280 218 390 214 T 615 212 L 615 232 L 195 228 Z" fill="#38bdf8" />
          {[95, 132, 465].map((tx) => (
            <g key={tx} transform={`translate(${tx}, 206)`}>
              <rect x="-4" y="-22" width="8" height="22" fill="#713f12" />
              <circle cx="0" cy="-32" r="16" fill="#16a34a" />
            </g>
          ))}
          {/* Seeping water arrows */}
          <path d="M 120 218 L 120 274" stroke="#bae6fd" strokeWidth="2.4" className="c7s1-flow" markerEnd="url(#c7-arrow-sky)" />
          <path d="M 300 226 L 300 278" stroke="#bae6fd" strokeWidth="2.4" className="c7s1-flow" markerEnd="url(#c7-arrow-sky)" />
          <text x="195" y="299" fill="#e0f2fe" fontSize="11.5" fontWeight="700">Groundwater Flowing Underground</text>
        </g>
      )}

      {preset === 'sky' && (
        <g>
          {/* Stars */}
          {[
            [62, 54], [118, 92], [176, 48], [244, 114], [308, 42], [380, 96], [442, 52],
            [505, 108], [568, 62], [88, 178], [160, 212], [295, 224], [492, 198], [575, 228],
            [212, 68], [344, 168], [412, 238], [534, 148],
          ].map(([sx, sy], i) => (
            <circle key={i} cx={sx} cy={sy} r={i % 3 === 0 ? 2.6 : 1.7} fill="#f8fafc" className={i % 2 === 0 ? 'c7s1-pulse' : undefined} />
          ))}
          {/* Sun & Earth & Moon */}
          <g transform={`translate(320, 168) scale(${0.86 + z * 0.28}) translate(-320, -168)`}>
            <SunDisc x="128" y="168" r={38} />
            <ellipse cx="422" cy="168" rx="140" ry="62" fill="none" stroke="#475569" strokeWidth="1.2" strokeDasharray="5 5" />
            <g transform="translate(422, 168)">
              <circle cx="0" cy="0" r="26" fill="#0284c7" stroke="#7dd3fc" strokeWidth="1.5" />
              <path d="M -14 -8 Q -2 -16 8 -6 Q 14 2 4 12 Q -10 14 -16 2 Z" fill="#22c55e" />
              <circle cx="52" cy="-16" r="8" fill="#cbd5e1" stroke="#f8fafc" strokeWidth="1" />
              <text x="0" y="45" textAnchor="middle" fill="#e2e8f0" fontSize="11" fontWeight="700">Earth &amp; Moon</text>
            </g>
            <text x="128" y="226" textAnchor="middle" fill="#fde68a" fontSize="11.5" fontWeight="700">Sun (Star)</text>
          </g>
          <path d="M 24 272 Q 180 248 340 270 T 616 264 L 616 318 L 24 318 Z" fill="#1e293b" />
        </g>
      )}

      <StatusPill x="320" y="38" text={scaleTag} tone={preset === 'sky' ? 'sky' : 'teal'} width={260} />
      <NoteFooter text="Illustrative zoom (not a calibrated microscope or astronomical scale) • NCERT p. 1" />
    </LabCanvas>
  );
}

/* ── CH01-S02: Paper Plane Flight Explorer ──────────────────────────────── */
export function Sim02PaperPlane({ preset = 'both', values = {} }) {
  const t = (values.progress ?? 0) / 100;
  const showDart = preset === 'both' || preset === 'dart';
  const showGlider = preset === 'both' || preset === 'glider';

  // Classic Dart: faster, straighter, farther illustrative reach
  const dartX = 95 + t * 445;
  const dartY = 178 - Math.sin(t * Math.PI) * 58 + t * 102;
  const dartAngle = -20 + t * 40;

  // Wide Glider: gentle float, shorter reach, smoother arc
  const gliderX = 95 + t * 335;
  const gliderY = 165 - Math.sin(t * Math.PI * 0.92) * 86 + t * 115;
  const gliderAngle = -24 + t * 36;

  return (
    <LabCanvas showBench={false}>
      <rect x="24" y="18" width="592" height="296" rx="18" fill="#f0f9ff" stroke="#cbd5e1" strokeWidth="1.5" />
      <CloudGlyph x="180" y="64" scale={0.78} fill="#ffffff" stroke="#cbd5e1" />
      <CloudGlyph x="470" y="56" scale={0.92} fill="#ffffff" stroke="#cbd5e1" />
      {/* Field ground & marked distance zones */}
      <rect x="24" y="274" width="592" height="40" rx="12" fill="#86efac" stroke="#22c55e" strokeWidth="1" />
      {[0, 1, 2, 3, 4].map((i) => {
        const mx = 95 + i * 112;
        return (
          <g key={i}>
            <line x1={mx} y1="274" x2={mx} y2="288" stroke="#15803d" strokeWidth="2" />
            <text x={mx} y="302" textAnchor="middle" fill="#14532d" fontSize="10" fontWeight="700">
              {i === 0 ? 'Launch' : `Zone ${i}`}
            </text>
          </g>
        );
      })}
      {/* Launch stand */}
      <rect x="74" y="176" width="18" height="98" rx="4" fill="#475569" />
      <circle cx="83" cy="172" r="9" fill="#0f766e" />

      {/* Dashed full reference arcs */}
      {showDart && (
        <path
          d="M 95 178 Q 315 88 540 280"
          fill="none"
          stroke="#0284c7"
          strokeWidth="2.4"
          strokeDasharray="6 5"
          opacity="0.35"
        />
      )}
      {showGlider && (
        <path
          d="M 95 165 Q 250 48 430 280"
          fill="none"
          stroke="#d97706"
          strokeWidth="2.4"
          strokeDasharray="6 5"
          opacity="0.35"
        />
      )}

      {/* Traced flight paths */}
      {showDart && t > 0.01 && (
        <g>
          <path
            d={`M 95 178 Q ${(95 + dartX) / 2} ${Math.min(178, dartY) - 48 * t} ${dartX} ${dartY}`}
            fill="none"
            stroke="#0284c7"
            strokeWidth="3"
          />
          <PaperPlaneIcon x={dartX} y={dartY} angle={dartAngle} scale={0.95} />
          {t >= 0.98 && <StatusPill x={dartX - 24} y={248} text="Dart: Farther" tone="sky" width={104} />}
        </g>
      )}
      {showGlider && t > 0.01 && (
        <g>
          <path
            d={`M 95 165 Q ${(95 + gliderX) / 2} ${Math.min(165, gliderY) - 70 * t} ${gliderX} ${gliderY}`}
            fill="none"
            stroke="#d97706"
            strokeWidth="3"
          />
          <WideGliderIcon x={gliderX} y={gliderY} angle={gliderAngle} scale={0.95} />
          {t >= 0.98 && <StatusPill x={gliderX - 36} y={216} text="Glider: Higher Float" tone="amber" width={128} />}
        </g>
      )}
      {t <= 0.01 && (
        <g>
          {showDart && <PaperPlaneIcon x={95} y={178} angle={-16} scale={0.95} />}
          {showGlider && <WideGliderIcon x={95} y={156} angle={-20} scale={0.95} />}
        </g>
      )}

      <StatusPill x="165" y="42" text="Identical Launch Conditions" tone="teal" width={196} />
      <NoteFooter text="Qualitative flight model (illustrative zones, not guaranteed real-world distance) • NCERT p. 1" />
    </LabCanvas>
  );
}

/* ── CH01-S03: From Bird Wings to Aircraft ──────────────────────────────── */
export function Sim03BirdToAircraft({ preset = 'all' }) {
  const isSlow = preset === 'slow';
  const focus = isSlow ? 'all' : preset;
  const animCls = isSlow ? 'c7s1-flow-slow' : 'c7s1-flow';

  const alpha = (key) => (focus === 'all' || focus === key ? 1 : 0.25);

  return (
    <LabCanvas showBench={false}>
      <FlowArrowMarker />
      <rect x="24" y="18" width="592" height="300" rx="18" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />

      {/* 1. Gliding Bird */}
      <g transform="translate(128, 162)" opacity={alpha('bird')}>
        {/* Airflow lines */}
        <path d="M -82 -26 Q 0 -46 82 -18" fill="none" stroke="#0284c7" strokeWidth="2" className={animCls} markerEnd="url(#c7-arrow-sky)" />
        <path d="M -82 14 Q 0 18 82 22" fill="none" stroke="#0284c7" strokeWidth="1.6" opacity="0.65" className={animCls} />
        <ScenePhoto src={SCENE_PHOTOS.glidingBird} x={-78} y={-58} w={156} h={92} />
        <text x="0" y="96" textAnchor="middle" fill="#1e293b" fontSize="12" fontWeight="700">1. Gliding Bird</text>
        <text x="0" y="112" textAnchor="middle" fill="#64748b" fontSize="10">Shaped wings (nature)</text>
      </g>

      {/* Connector arrows */}
      <path d="M 214 162 L 238 162" stroke="#0f766e" strokeWidth="2.5" markerEnd="url(#c7-arrow-teal)" />
      <path d="M 402 162 L 426 162" stroke="#0f766e" strokeWidth="2.5" markerEnd="url(#c7-arrow-teal)" />

      {/* 2. Paper Plane */}
      <g transform="translate(320, 162)" opacity={alpha('plane')}>
        <path d="M -82 -26 Q 0 -42 82 -16" fill="none" stroke="#0284c7" strokeWidth="2" className={animCls} markerEnd="url(#c7-arrow-sky)" />
        <path d="M -82 16 Q 0 18 82 24" fill="none" stroke="#0284c7" strokeWidth="1.6" opacity="0.65" className={animCls} />
        <ScenePhoto src={SCENE_PHOTOS.paperPlane} x={-78} y={-52} w={156} h={88} />
        <text x="0" y="96" textAnchor="middle" fill="#1e293b" fontSize="12" fontWeight="700">2. Paper Plane</text>
        <text x="0" y="112" textAnchor="middle" fill="#64748b" fontSize="10">Simple wing model</text>
      </g>

      {/* 3. Modern Aircraft */}
      <g transform="translate(514, 162)" opacity={alpha('aircraft')}>
        <path d="M -84 -28 Q 0 -46 84 -18" fill="none" stroke="#0284c7" strokeWidth="2" className={animCls} markerEnd="url(#c7-arrow-sky)" />
        <path d="M -84 14 Q 0 18 84 22" fill="none" stroke="#0284c7" strokeWidth="1.6" opacity="0.65" className={animCls} />
        <ScenePhoto src={SCENE_PHOTOS.passengerAircraft} x={-82} y={-58} w={164} h={96} />
        <text x="0" y="96" textAnchor="middle" fill="#1e293b" fontSize="12" fontWeight="700">3. Aircraft</text>
        <text x="0" y="112" textAnchor="middle" fill="#64748b" fontSize="10">Fixed wings + engine thrust</text>
      </g>

      <StatusPill x="320" y="42" text={isSlow ? 'Slow Motion: Wing Airflow Comparison' : 'Observing Nature Inspires Design'} tone="teal" width={270} />
      <NoteFooter text="Birds flap/glide naturally while aircraft use engines for thrust; qualitative overview • NCERT p. 1" />
    </LabCanvas>
  );
}

/* ── CH01-S04: Think Like a Scientist ────────────────────────────────────── */
export function Sim04ThinkScientist({ preset = 'test', values = {} }) {
  const t = (values.progress ?? 0) / 100;
  const warmMelt = Math.min(1, t * 1.15);
  const coolMelt = Math.min(1, t * 0.4);

  const steps = [
    { id: 'observe', title: '1. Observe', desc: 'Ice melts in both spots' },
    { id: 'question', title: '2. Question', desc: 'Where does it melt faster?' },
    { id: 'test', title: '3. Test', desc: 'Same cube size, 2 locations' },
    { id: 'evidence', title: '4. Evidence', desc: 'Sunny desk forms bigger puddle' },
    { id: 'explain', title: '5. Explain', desc: 'More warmth speeds melting' },
  ];

  return (
    <LabCanvas showBench={false}>
      <rect x="24" y="18" width="592" height="300" rx="18" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />

      {/* Warm Sunny Window */}
      <g transform="translate(175, 162)">
        <rect x="-125" y="-110" width="250" height="175" rx="14" fill="#fffbeb" stroke="#f59e0b" strokeWidth="1.8" />
        <SunDisc x="82" y="-76" r={18} />
        <rect x="-112" y="34" width="224" height="16" rx="4" fill="#d97706" opacity="0.6" />
        {/* Puddle grows */}
        <ellipse cx="0" cy="34" rx={22 + warmMelt * 62} ry={5 + warmMelt * 6} fill="#38bdf8" fillOpacity="0.65" />
        {/* Shrinking ice cube */}
        <IceCubeShape x="0" y={10 + warmMelt * 22} size={Math.max(12, 48 - warmMelt * 34)} opacity={Math.max(0.25, 1 - warmMelt * 0.72)} />
        <StatusPill x="0" y="-82" text="Warm Sunny Desk" tone="amber" width={128} />
        <text x="0" y="76" textAnchor="middle" fill="#92400e" fontSize="11" fontWeight="700">
          {warmMelt > 0.75 ? 'Almost all melted!' : warmMelt > 0.2 ? 'Melting quickly' : 'Equal ice cube'}
        </text>
      </g>

      {/* Cool Shady Desk */}
      <g transform="translate(465, 162)">
        <rect x="-125" y="-110" width="250" height="175" rx="14" fill="#f0f9ff" stroke="#38bdf8" strokeWidth="1.8" />
        <CloudGlyph x="82" y="-76" scale={0.58} fill="#e2e8f0" stroke="#94a3b8" />
        <rect x="-112" y="34" width="224" height="16" rx="4" fill="#64748b" opacity="0.55" />
        <ellipse cx="0" cy="34" rx={22 + coolMelt * 42} ry={5 + coolMelt * 4} fill="#38bdf8" fillOpacity="0.5" />
        <IceCubeShape x="0" y={10 + coolMelt * 16} size={Math.max(24, 48 - coolMelt * 20)} />
        <StatusPill x="0" y="-82" text="Cool Shady Desk" tone="sky" width={126} />
        <text x="0" y="76" textAnchor="middle" fill="#075985" fontSize="11" fontWeight="700">
          {coolMelt > 0.25 ? 'Melting slowly' : 'Equal ice cube'}
        </text>
      </g>

      {/* Process cards strip */}
      {steps.map((st, idx) => {
        const cx = 82 + idx * 119;
        const active = st.id === preset;
        return (
          <g key={st.id} transform={`translate(${cx}, 272)`}>
            <rect
              x="-55"
              y="-22"
              width="110"
              height="52"
              rx="10"
              fill={active ? '#0f766e' : '#ffffff'}
              stroke={active ? '#0f766e' : '#cbd5e1'}
              strokeWidth="1.5"
            />
            <text x="0" y="-4" textAnchor="middle" fill={active ? '#ffffff' : '#0f172a'} fontSize="10.5" fontWeight="700">
              {st.title}
            </text>
            <text x="0" y="12" textAnchor="middle" fill={active ? '#ccfbf1' : '#64748b'} fontSize="8.8">
              {st.desc}
            </text>
          </g>
        );
      })}

      <NoteFooter text="Scientific investigation is iterative — not one rigid fixed sequence • NCERT pp. 2, 5" />
    </LabCanvas>
  );
}

/* ── CH01-S05: Change One Thing at a Time ────────────────────────────────── */
export function Sim05FairTest({ preset = 'angle', values = {} }) {
  const t = (values.progress ?? 0) / 100;
  const changed =
    preset === 'same'
      ? 'Nothing changed (Control vs Control)'
      : preset === 'angle'
        ? 'Changed ONLY: Launch Angle'
        : preset === 'force'
          ? 'Changed ONLY: Throw Force'
          : 'Changed ONLY: Nose Fold Weight';

  // Plane A (Control) always level medium throw
  const ax = 98 + t * 320;
  const ay = 148 - Math.sin(t * Math.PI) * 38 + t * 44;

  // Plane B varies one condition
  const bxReach = preset === 'same' ? 320 : preset === 'angle' ? 275 : preset === 'force' ? 430 : 385;
  const bxPeak = preset === 'same' ? 38 : preset === 'angle' ? 88 : preset === 'force' ? 56 : 18;
  const bx = 98 + t * bxReach;
  const by = 248 - Math.sin(t * Math.PI) * bxPeak + t * 36;

  return (
    <LabCanvas showBench={false}>
      <rect x="24" y="18" width="592" height="298" rx="18" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />

      {/* Lane A */}
      <rect x="44" y="74" width="552" height="106" rx="12" fill="#f0f9ff" stroke="#bae6fd" strokeWidth="1.5" />
      <text x="60" y="96" fill="#075985" fontSize="11.5" fontWeight="700">Plane A (Control): Level • Medium Force • Standard Fold</text>
      <line x1="98" y1="168" x2="565" y2="168" stroke="#cbd5e1" strokeWidth="1.5" strokeDasharray="4 4" />
      <path d="M 98 148 Q 258 90 418 192" fill="none" stroke="#0284c7" strokeWidth="2.2" strokeDasharray="5 4" opacity="0.45" />
      <PaperPlaneIcon x={ax} y={Math.min(168, ay)} angle={-12 + t * 24} scale={0.85} />

      {/* Lane B */}
      <rect x="44" y="194" width="552" height="106" rx="12" fill={preset === 'same' ? '#f0fdf4' : '#fffbeb'} stroke={preset === 'same' ? '#86efac' : '#fcd34d'} strokeWidth="1.5" />
      <text x="60" y="216" fill={preset === 'same' ? '#166534' : '#92400e'} fontSize="11.5" fontWeight="700">
        Plane B (Test):{' '}
        {preset === 'same'
          ? 'Level • Medium Force • Standard Fold'
          : preset === 'angle'
            ? 'UPWARD ANGLE • Medium Force • Standard Fold'
            : preset === 'force'
              ? 'Level • STRONGER FORCE • Standard Fold'
              : 'Level • Medium Force • EXTRA NOSE FOLD'}
      </text>
      <line x1="98" y1="286" x2="565" y2="286" stroke="#cbd5e1" strokeWidth="1.5" strokeDasharray="4 4" />
      <path d={`M 98 248 Q ${98 + bxReach / 2} ${248 - bxPeak * 1.4} ${98 + bxReach} 284`} fill="none" stroke={preset === 'same' ? '#16a34a' : '#d97706'} strokeWidth="2.2" strokeDasharray="5 4" opacity="0.45" />
      <PaperPlaneIcon
        x={bx}
        y={Math.min(286, by)}
        angle={(preset === 'angle' ? -26 : -10) + t * 28}
        scale={0.85}
        fill={preset === 'same' ? '#dcfce7' : '#fef3c7'}
        stroke={preset === 'same' ? '#15803d' : '#b45309'}
      />

      <StatusPill x="320" y="42" text={changed} tone={preset === 'same' ? 'emerald' : 'amber'} width={290} />
      <NoteFooter text="Keep every other factor identical so you know what caused the difference • NCERT pp. 1–2, 5" />
    </LabCanvas>
  );
}
