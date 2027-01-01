// Class 7 Science Chapter 11 — Pinhole Camera, Periscope, Kaleidoscope & Speed of Light (S31–S41)
import {
  LabCanvas,
  OpticalDefs,
  BenchSurface,
  LightRay,
  PlaneMirror,
  OpticalScreen,
  CandleObject,
  TreeGlyph,
  EyeGlyph,
  SimpleSun,
  StatusPill,
  NoteFooter,
} from './LightPrimitives';
import ScenePhoto from '../../shared/ScenePhoto';
import { SCENE_PHOTOS } from '../../shared/scenePhotos';

/* S31 — Candle Pinhole Experiment (Activity 11.9) */
export function Sim31CandlePinhole({ preset = 'withRays' }) {
  const showRays = preset === 'withRays';
  const wide = preset === 'wideHole';
  const cardX = 320;
  const screenX = 486;

  return (
    <LabCanvas showBench={false}>
      <OpticalDefs />
      <rect x="20" y="20" width="600" height="312" rx="16" fill="#0f172a" />
      <BenchSurface y={278} />

      <CandleObject x={144} y={248} h={58} lit />

      {/* Pinhole barrier */}
      <rect x={cardX - 6} y={92} width="12" height={wide ? 62 : 82} rx="2" fill="#92400e" stroke="#f59e0b" strokeWidth="1" />
      <rect x={cardX - 6} y={wide ? 214 : 194} width="12" height={wide ? 64 : 84} rx="2" fill="#92400e" stroke="#f59e0b" strokeWidth="1" />
      <text x={cardX} y={82} textAnchor="middle" fill="#fde68a" fontSize="10.5" fontWeight="700">{wide ? 'Wide Hole' : 'Tiny Pinhole'}</text>

      {/* Crossing straight rays */}
      {showRays && (
        <>
          {/* Top flame ray goes straight through pinhole to BOTTOM on screen */}
          <LightRay x1={144} y1={164} x2={screenX - 4} y2={204} color="#fef08a" width={2.1} animated midArrow />
          {/* Base of candle ray goes straight through pinhole to TOP on screen */}
          <LightRay x1={144} y1={244} x2={screenX - 4} y2={122} color="#38bdf8" width={2.1} animated midArrow />
        </>
      )}

      {/* Translucent screen */}
      <OpticalScreen x={screenX} y1={90} y2={274} tint="#f8fafc" label="Tracing Screen" />
      {/* Inverted candle image on right display box */}
      <rect x={516} y={108} width="82" height="148" rx="8" fill="#1e293b" stroke="#94a3b8" strokeWidth="1.5" />
      <text x={557} y={100} textAnchor="middle" fill="#e2e8f0" fontSize="9.5" fontWeight="700">Image</text>
      <g transform="translate(557, 178) scale(0.92, -0.92)" filter={wide ? 'url(#c11-blur-soft)' : undefined} opacity={wide ? 0.65 : 1}>
        <rect x="-8" y="-42" width="16" height="44" rx="3" fill="#fef3c7" />
        <path d="M 0 -44 C -8 -54 -7 -64 0 -72 C 7 -64 8 -54 0 -44 Z" fill="url(#c11-flame)" />
      </g>

      <StatusPill
        x={320}
        y={42}
        text={wide ? 'Too-Wide Hole → Overlapping Rays Make Blurry Image!' : 'Straight Crossing Rays Flip the Flame Upside Down!'}
        tone={wide ? 'rose' : 'amber'}
        width={356}
      />
      <NoteFooter text="Activity 11.9: Because light travels straight through the pinhole, top goes to bottom and bottom goes to top." y={346} />
    </LabCanvas>
  );
}

/* S32 — Build a Sliding Pinhole Camera (Activity 11.10) */
export function Sim32SlidingPinhole({ preset = 'assemble' }) {
  return (
    <LabCanvas showBench={false}>
      <OpticalDefs />
      <rect x="20" y="20" width="600" height="312" rx="16" fill="#f8fafc" stroke="#cbd5e1" />

      {preset === 'parts' && (
        <g>
          {/* Outer box */}
          <rect x="108" y="128" width="162" height="106" rx="6" fill="#92400e" stroke="#451a03" strokeWidth="2" />
          <circle cx="108" cy="181" r="6" fill="#fef08a" stroke="#0f172a" strokeWidth="1.5" />
          <text x="189" y="256" textAnchor="middle" fill="#451a03" fontSize="11" fontWeight="700">1. Larger Box + Pinhole</text>

          {/* Inner sliding box */}
          <rect x="316" y="138" width="140" height="86" rx="6" fill="#d97706" stroke="#78350f" strokeWidth="2" />
          <rect x="444" y="140" width="12" height="82" fill="#f8fafc" fillOpacity="0.85" stroke="#94a3b8" />
          <text x="386" y="256" textAnchor="middle" fill="#78350f" fontSize="11" fontWeight="700">2. Smaller Box + Tracing Paper</text>

          <EyeGlyph x={534} y={181} facing="left" scale={1.1} />
          <text x="534" y="218" textAnchor="middle" fill="#334155" fontSize="10" fontWeight="700">Viewing End</text>
        </g>
      )}

      {preset === 'assemble' && (
        <g>
          <TreeGlyph x={118} y={248} scale={0.95} />
          {/* Nested sliding pinhole camera */}
          <rect x="220" y="126" width="180" height="108" rx="6" fill="#78350f" stroke="#451a03" strokeWidth="2" />
          <circle cx="220" cy="180" r="5" fill="#fef08a" stroke="#0f172a" strokeWidth="1.4" />
          {/* Inner box sliding out right */}
          <rect x="348" y="134" width="150" height="92" rx="6" fill="#d97706" stroke="#451a03" strokeWidth="2" />
          <rect x="352" y="138" width="12" height="84" fill="#f8fafc" fillOpacity="0.88" stroke="#64748b" />
          {/* Inverted ray cross */}
          <LightRay x1={120} y1={174} x2={358} y2={208} color="#f59e0b" width={1.8} dashed />
          <LightRay x1={120} y1={244} x2={358} y2={150} color="#0284c7" width={1.8} dashed />
          {/* Inverted tiny tree on screen */}
          <text x="425" y="185" textAnchor="middle" fill="#fffbeb" fontSize="10.5" fontWeight="700">Slide to Focus ↔</text>
          <EyeGlyph x={542} y={180} facing="left" scale={1.1} />
        </g>
      )}

      {preset === 'view' && (
        <g>
          {/* Dark tube viewer looking onto tracing paper */}
          <circle cx="320" cy="182" r="106" fill="#0f172a" stroke="#78350f" strokeWidth="14" />
          <circle cx="320" cy="182" r="88" fill="#fef3c7" opacity="0.92" />
          <TreeGlyph x={320} y={124} scale={0.95} inverted />
          <text x="320" y="294" textAnchor="middle" fill="#451a03" fontSize="11" fontWeight="800">
            Inverted Coloured Outdoor Image on Tracing Paper!
          </text>
        </g>
      )}

      <StatusPill
        x={320}
        y={42}
        text={preset === 'parts' ? 'Step 1: Two Cardboard Boxes + Pinhole + Tracing Paper' : preset === 'assemble' ? 'Step 2: Slide Inner Box to Adjust Image Size' : 'Step 3: Coloured Scene Appears Upside Down!'}
        tone="amber"
        width={356}
      />
      <NoteFooter text="Activity 11.10: Never look directly at the Sun through a pinhole camera — point at sunlit trees or buildings." y={346} />
    </LabCanvas>
  );
}

/* S33 — Pinhole Image Size Explorer (Camera Geometry) */
export function Sim33PinholeSize({ preset = 'mid', values = {} }) {
  const pinholeX = 286;
  const screenDist = values.screenDist ?? (preset === 'close' ? 75 : preset === 'far' ? 175 : 120);
  const screenX = pinholeX + screenDist;
  const objX = 116;
  const cy = 186;
  const objHalf = 54;
  const scale = screenDist / (pinholeX - objX);
  const imgHalf = Math.min(76, objHalf * scale);
  const brightness = Math.max(0.32, Math.min(1, 0.95 - (screenDist - 65) / 190));

  return (
    <LabCanvas showBench={false}>
      <OpticalDefs />
      <rect x="20" y="20" width="600" height="312" rx="16" fill="#0f172a" />
      <BenchSurface y={280} />

      <TreeGlyph x={objX} y={cy + objHalf} scale={1.15} />

      {/* Camera dark box body */}
      <rect x={pinholeX} y={102} width={screenDist + 10} height={168} rx="5" fill="#1e293b" stroke="#92400e" strokeWidth="3" />
      {/* Pinhole */}
      <circle cx={pinholeX} cy={cy} r="4.5" fill="#fef08a" />

      {/* Crossing rays */}
      <LightRay x1={objX} y1={cy - objHalf} x2={screenX} y2={cy + imgHalf} color="#fde047" width={1.9} animated />
      <LightRay x1={objX} y1={cy + objHalf} x2={screenX} y2={cy - imgHalf} color="#38bdf8" width={1.9} animated />

      {/* Screen inside box */}
      <line x1={screenX} y1={108} x2={screenX} y2={264} stroke="#f8fafc" strokeWidth="6" />
      <TreeGlyph x={screenX + 38} y={cy - imgHalf * 0.72} scale={0.62 * (imgHalf / 40)} inverted opacity={brightness} />

      <StatusPill
        x={320}
        y={42}
        text={`Screen Distance: ${screenDist} px → ${screenDist > 140 ? 'Larger but Slightly Dimmer Image' : screenDist < 95 ? 'Smaller, Brighter Image' : 'Balanced Size & Brightness'}`}
        tone="teal"
        width={376}
      />
      <NoteFooter text="Sliding the screen farther spreads the same pinhole light over a bigger area: larger but dimmer." y={346} />
    </LabCanvas>
  );
}

/* S34 — Mirror Image vs Pinhole Image */
export function Sim34MirrorVsPinhole({ preset = 'compare' }) {
  const showMirror = preset === 'compare' || preset === 'mirror';
  const showPinhole = preset === 'compare' || preset === 'pinhole';

  return (
    <LabCanvas showBench={false}>
      <OpticalDefs />
      <rect x="20" y="20" width="600" height="312" rx="16" fill="#f8fafc" stroke="#cbd5e1" />

      {showMirror && (
        <g transform={`translate(${preset === 'compare' ? 182 : 320}, 178)`}>
          <rect x="-126" y="-108" width="252" height="218" rx="14" fill="#e0f2fe" stroke="#0284c7" strokeWidth="2.5" />
          <text x="0" y="-86" textAnchor="middle" fill="#0369a1" fontSize="11.5" fontWeight="800">Plane Mirror Image</text>
          <TreeGlyph x={0} y={24} scale={1.1} />
          <text x="0" y="54" textAnchor="middle" fill="#0f766e" fontSize="10.5" fontWeight="700">✓ Upright (Erect)</text>
          <text x="0" y="70" textAnchor="middle" fill="#0f766e" fontSize="10.5" fontWeight="700">✓ Same Size • Virtual</text>
          <text x="0" y="86" textAnchor="middle" fill="#0369a1" fontSize="10" fontWeight="600">Laterally Inverted (L ↔ R)</text>
        </g>
      )}

      {showPinhole && (
        <g transform={`translate(${preset === 'compare' ? 458 : 320}, 178)`}>
          <rect x="-126" y="-108" width="252" height="218" rx="14" fill="#fef3c7" stroke="#d97706" strokeWidth="2.5" />
          <text x="0" y="-86" textAnchor="middle" fill="#92400e" fontSize="11.5" fontWeight="800">Pinhole Camera Image</text>
          <TreeGlyph x={0} y={-56} scale={0.95} inverted />
          <text x="0" y="54" textAnchor="middle" fill="#b45309" fontSize="10.5" fontWeight="700">↺ Upside Down (Inverted)</text>
          <text x="0" y="70" textAnchor="middle" fill="#b45309" fontSize="10.5" fontWeight="700">✓ Projected on Screen (Real)</text>
          <text x="0" y="86" textAnchor="middle" fill="#92400e" fontSize="10" fontWeight="600">Size changes with screen distance</text>
        </g>
      )}

      <StatusPill x={320} y={42} text="Same Tree: Plane Mirror (Upright Virtual) vs Pinhole (Inverted Real)" tone="teal" width={400} />
      <NoteFooter text="Plane mirrors reflect light to form erect virtual images; pinholes let straight rays cross to invert real images." y={346} />
    </LabCanvas>
  );
}

/* S35 — Build a Periscope (Two Reflections) */
export function Sim35BuildPeriscope({ preset = 'built' }) {
  const topOk = true;
  const botPresent = preset !== 'oneMirror';
  const botAligned = preset === 'built';

  return (
    <LabCanvas showBench={false}>
      <OpticalDefs />
      <rect x="20" y="20" width="600" height="312" rx="16" fill="#e0f2fe" stroke="#bae6fd" />

      {/* Tall brick wall obstacle */}
      <rect x="190" y="136" width="56" height="148" rx="4" fill="#b91c1c" stroke="#7f1d1d" strokeWidth="2" />
      <text x="218" y="214" textAnchor="middle" fill="#fef2f2" fontSize="9.5" fontWeight="800" transform="rotate(-90 218 214)">TALL WALL</text>

      {/* Distant tree / flower on left */}
      <TreeGlyph x={118} y={248} scale={1.08} />

      {/* Z-shaped periscope tube */}
      <path d="M 270 96 L 354 96 L 354 256 L 430 256 L 430 220 L 390 220 L 390 132 L 270 132 Z" fill="#fef3c7" stroke="#92400e" strokeWidth="2.5" opacity="0.92" />

      {/* Top 45° mirror */}
      {topOk && (
        <g transform="translate(370, 114) rotate(45)">
          <rect x="-24" y="-4" width="48" height="8" rx="2" fill="url(#c11-mirror-glass)" stroke="#0284c7" strokeWidth="2" />
        </g>
      )}
      <text x="374" y="84" textAnchor="middle" fill="#0369a1" fontSize="9.5" fontWeight="700">Top Mirror (45°)</text>

      {/* Bottom mirror */}
      {botPresent && (
        <g transform={`translate(370, 238) rotate(${botAligned ? 45 : 15})`}>
          <rect x="-24" y="-4" width="48" height="8" rx="2" fill="url(#c11-mirror-glass)" stroke={botAligned ? '#0284c7' : '#e11d48'} strokeWidth="2" />
        </g>
      )}
      <text x="370" y="278" textAnchor="middle" fill={botAligned ? '#0369a1' : '#be123c'} fontSize="9.5" fontWeight="700">
        {!botPresent ? 'Missing Mirror!' : botAligned ? 'Bottom Mirror (45°)' : 'Misaligned (15°)'}
      </text>

      {/* Light ray path */}
      <LightRay x1={128} y1={114} x2={370} y2={114} color="#f59e0b" width={2.8} animated midArrow />
      <LightRay x1={370} y1={114} x2={370} y2={238} color="#f59e0b" width={2.8} animated midArrow />
      {botAligned ? (
        <LightRay x1={370} y1={238} x2={474} y2={238} color="#0284c7" width={2.8} animated midArrow />
      ) : preset === 'wrongAngle' ? (
        <LightRay x1={370} y1={238} x2={446} y2={192} color="#e11d48" width={2.4} dashed />
      ) : (
        <LightRay x1={370} y1={238} x2={370} y2={278} color="#e11d48" width={2.4} dashed />
      )}

      <EyeGlyph x={496} y={238} facing="left" scale={1.15} />

      <StatusPill
        x={320}
        y={42}
        text={botAligned ? 'Two Parallel 45° Mirrors → Clear View Over Wall!' : !botPresent ? 'Only One Mirror → Light Hits Bottom of Tube!' : 'Wrong Mirror Angle → Ray Misses the Eye!'}
        tone={botAligned ? 'emerald' : 'rose'}
        width={344}
      />
      <NoteFooter text="A periscope uses two flat mirrors angled at 45° inside a Z-tube to reflect light twice." y={346} />
    </LabCanvas>
  );
}

/* S36 — Periscope in Everyday Situations */
export function Sim36PeriscopeSituations({ preset = 'submarine' }) {
  return (
    <LabCanvas showBench={false}>
      <OpticalDefs />
      {preset === 'submarine' ? (
        <>
          <rect x="20" y="20" width="600" height="148" rx="14" fill="url(#c11-day-sky)" />
          <rect x="20" y="160" width="600" height="172" rx="0" fill="#0369a1" />
          <path d="M 20 160 Q 90 150 160 160 T 300 160 T 440 160 T 580 160 L 620 160" fill="none" stroke="#bae6fd" strokeWidth="3" />
          {/* Sailboat */}
          <polygon points="118,154 176,154 166,166 128,166" fill="#7c2d12" />
          <polygon points="146,154 146,104 174,148" fill="#ffffff" stroke="#cbd5e1" />
          {/* Submarine */}
          <ellipse cx="426" cy="248" rx="108" ry="34" fill="#334155" stroke="#0f172a" strokeWidth="2" />
          <rect x="380" y="196" width="54" height="32" rx="8" fill="#475569" stroke="#0f172a" strokeWidth="2" />
          {/* Periscope mast */}
          <path d="M 380 116 L 414 116 L 414 248 L 438 248 L 438 232 L 424 232 L 424 128 L 380 128 Z" fill="#94a3b8" stroke="#0f172a" strokeWidth="1.5" />
          <LightRay x1={164} y1={122} x2={418} y2={122} color="#fef08a" width={2.4} animated midArrow />
          <LightRay x1={418} y1={122} x2={418} y2={240} color="#fef08a" width={2.4} animated />
          <LightRay x1={418} y1={240} x2={466} y2={240} color="#38bdf8" width={2.4} animated />
          <StatusPill x={320} y={42} text="Submarine Periscope: Spots Ships While Underwater" tone="sky" width={334} />
        </>
      ) : preset === 'crowd' ? (
        <>
          <rect x="20" y="20" width="600" height="312" rx="16" fill="#fef3c7" stroke="#fde68a" />
          {/* Stage on left */}
          <rect x="44" y="110" width="90" height="140" rx="10" fill="#ef4444" stroke="#991b1b" strokeWidth="2" />
          <text x="89" y="168" textAnchor="middle" fill="#fef08a" fontSize="13" fontWeight="900">STAGE</text>
          {/* Crowd silhouettes */}
          {[196, 240, 284, 328, 372].map((cx, i) => (
            <g key={cx}>
              <circle cx={cx} cy={176 - (i % 2) * 8} r="15" fill="#334155" />
              <rect x={cx - 16} y={192 - (i % 2) * 8} width="32" height="90" rx="10" fill="#475569" />
            </g>
          ))}
          {/* Tall periscope held by shorter viewer */}
          <path d="M 412 120 L 456 120 L 456 232 L 486 232 L 486 220 L 466 220 L 466 132 L 412 132 Z" fill="#0f766e" stroke="#0f172a" strokeWidth="1.5" />
          <LightRay x1={134} y1={126} x2={460} y2={126} color="#f59e0b" width={2.4} animated midArrow />
          <LightRay x1={460} y1={126} x2={460} y2={226} color="#f59e0b" width={2.4} animated />
          <EyeGlyph x={508} y={226} facing="left" />
          <StatusPill x={320} y={42} text="Seeing Over a Crowd at a Parade or Event" tone="amber" width={300} />
        </>
      ) : (
        <>
          <rect x="20" y="20" width="600" height="312" rx="16" fill="#e0f2fe" stroke="#bae6fd" />
          <rect x="224" y="128" width="48" height="156" rx="4" fill="#b45309" stroke="#78350f" strokeWidth="2" />
          <TreeGlyph x={118} y={252} scale={1.1} />
          <path d="M 320 110 L 380 110 L 380 242 L 424 242 L 424 228 L 394 228 L 394 124 L 320 124 Z" fill="#fef3c7" stroke="#92400e" strokeWidth="2" />
          <LightRay x1={130} y1={117} x2={387} y2={117} color="#f59e0b" width={2.5} animated midArrow />
          <LightRay x1={387} y1={117} x2={387} y2={235} color="#f59e0b" width={2.5} animated />
          <EyeGlyph x={448} y={235} facing="left" />
          <StatusPill x={320} y={42} text="Seeing Safely Over a High Wall or Bunker" tone="emerald" width={306} />
        </>
      )}
      <NoteFooter text="Whenever a direct straight path is blocked, a periscope bends the view using two flat mirrors." y={346} />
    </LabCanvas>
  );
}

/* Helper to render a vibrant 6-fold kaleidoscope mandala */
function KaleidoscopeMandala({ cx = 320, cy = 180, r = 98, turn = 0 }) {
  const colors = ['#f43f5e', '#38bdf8', '#facc15', '#22c55e', '#a855f7', '#fb923c'];
  return (
    <g transform={`translate(${cx}, ${cy})`}>
      <circle cx="0" cy="0" r={r + 12} fill="#1e293b" stroke="#fbbf24" strokeWidth="4" />
      <clipPath id={`c11-kal-clip-${Math.round(cx)}`}>
        <circle cx="0" cy="0" r={r} />
      </clipPath>
      <g clipPath={`url(#c11-kal-clip-${Math.round(cx)})`}>
        <circle cx="0" cy="0" r={r} fill="#090d16" />
        {[0, 60, 120, 180, 240, 300].map((deg) => (
          <g key={deg} transform={`rotate(${deg + turn})`}>
            {/* Mirror symmetry pair inside each 60° wedge */}
            {[1, -1].map((flip) => (
              <g key={flip} transform={`scale(1, ${flip})`}>
                <polygon points="0,0 82,-4 60,-34" fill={colors[0]} opacity="0.26" />
                <circle cx="34" cy="-8" r="10" fill={colors[2]} opacity="0.88" />
                <polygon points="50,-16 74,-8 62,-28" fill={colors[1]} opacity="0.92" />
                <circle cx="72" cy="-22" r="7" fill={colors[3]} opacity="0.9" />
                <ellipse cx="20" cy="-3" rx="6" ry="3.5" fill={colors[4]} opacity="0.92" />
                <polygon points="10,-2 22,-8 18,-14" fill={colors[5]} opacity="0.9" />
                <circle cx="52" cy="-4" r="5" fill="#ffffff" opacity="0.85" />
              </g>
            ))}
          </g>
        ))}
        {/* Mirror seam lines */}
        {[0, 60, 120, 180, 240, 300].map((deg) => (
          <line key={`l${deg}`} x1="0" y1="0" x2={Math.cos((deg * Math.PI) / 180) * r} y2={Math.sin((deg * Math.PI) / 180) * r} stroke="#e2e8f0" strokeWidth="0.6" opacity="0.3" />
        ))}
      </g>
    </g>
  );
}

/* S37 — Build a Kaleidoscope */
export function Sim37BuildKaleidoscope({ preset = 'view' }) {
  return (
    <LabCanvas showBench={false}>
      <OpticalDefs />
      <rect x="20" y="20" width="600" height="312" rx="16" fill="#0f172a" />

      {preset === 'strips' && (
        <g transform="translate(320, 186)">
          {/* Equilateral triangle of 3 mirror strips */}
          <polygon points="0,-78 68,40 -68,40" fill="#1e293b" stroke="#38bdf8" strokeWidth="6" strokeLinejoin="round" />
          <text x="0" y="-92" textAnchor="middle" fill="#7dd3fc" fontSize="11" fontWeight="700">60° Triangular Mirror Prism</text>
          <text x="0" y="-8" textAnchor="middle" fill="#e2e8f0" fontSize="10" fontWeight="700">Shiny faces</text>
          <text x="0" y="8" textAnchor="middle" fill="#fde047" fontSize="10" fontWeight="700">pointing INWARD</text>
          <text x="0" y="68" textAnchor="middle" fill="#cbd5e1" fontSize="10.5" fontWeight="700">3 equal mirror strips taped in a triangle</text>
        </g>
      )}
      {preset === 'beads' && (
        <g transform="translate(320, 186)">
          <polygon points="0,-78 68,40 -68,40" fill="#1e293b" stroke="#38bdf8" strokeWidth="6" strokeLinejoin="round" />
          {/* Coloured glass beads dropped inside */}
          {[
            { x: -16, y: 12, r: 9, c: '#f43f5e' },
            { x: 14, y: 16, r: 10, c: '#38bdf8' },
            { x: 0, y: -12, r: 8, c: '#facc15' },
            { x: -24, y: 26, r: 7, c: '#22c55e' },
            { x: 26, y: 24, r: 8, c: '#a855f7' },
            { x: 2, y: 24, r: 6, c: '#fb923c' },
          ].map((b, i) => (
            <circle key={i} cx={b.x} cy={b.y} r={b.r} fill={b.c} stroke="#ffffff" strokeWidth="1.2" />
          ))}
          <text x="0" y="72" textAnchor="middle" fill="#fde047" fontSize="10.5" fontWeight="700">Add colourful glass beads & cover end with tracing paper</text>
        </g>
      )}
      {preset === 'view' && <KaleidoscopeMandala cx={320} cy={182} r={100} turn={15} />}

      <StatusPill
        x={320}
        y={42}
        text={preset === 'strips' ? 'Step 1: Arrange 3 Plane Mirrors at 60°' : preset === 'beads' ? 'Step 2: Loose Coloured Beads Inside Tube' : 'Step 3: Multiple Reflections Form Symmetrical Mandala!'}
        tone="teal"
        width={356}
      />
      <NoteFooter text="Three tilted mirrors bounce bead images back and forth, filling the whole circle with symmetry." y={346} />
    </LabCanvas>
  );
}

/* S38 — Rotate the Kaleidoscope */
export function Sim38RotateKaleidoscope({ preset = 'p1', values = {} }) {
  const turn = values.turn ?? (preset === 'p2' ? 60 : preset === 'p3' ? 140 : 0);
  const usePhoto = preset === 'photo';
  return (
    <LabCanvas showBench={false}>
      <OpticalDefs />
      <rect x="20" y="20" width="600" height="312" rx="16" fill="#0f172a" />
      <KaleidoscopeMandala cx={320} cy={182} r={102} turn={turn} />
      {usePhoto && (
        <text x="320" y="308" textAnchor="middle" fill="#94a3b8" fontSize="9.5" fontWeight="700">
          Simulated optical view — each twist tumbles beads into a brand-new symmetric pattern!
        </text>
      )}
      <StatusPill x={320} y={42} text={`Tube Rotated ${turn}° — Every Turn Creates a New Pattern!`} tone="amber" width={344} />
      <NoteFooter text="Because loose beads fall into new positions as you turn, the reflected pattern never repeats exactly." y={346} />
    </LabCanvas>
  );
}

/* S39 — Two-Mirror Image Explorer */
export function Sim39TwoMirrorAngles({ preset = 'a90', values = {} }) {
  const isParallel = preset === 'parallel';
  const angle = isParallel ? 0 : values.angle ?? (preset === 'a60' ? 60 : preset === 'a45' ? 45 : 90);
  const imgCount = isParallel ? 'Many (∞)' : `${Math.max(1, Math.round(360 / angle - 1))}`;
  const numDots = isParallel ? 8 : Math.min(11, Math.max(1, Math.round(360 / angle - 1)));
  const cx = 320, cy = 228;
  const r = 118;

  return (
    <LabCanvas showBench={false}>
      <OpticalDefs />
      <rect x="20" y="20" width="600" height="312" rx="16" fill="#0f172a" />

      {isParallel ? (
        <>
          {/* Two facing parallel mirrors */}
          <rect x="190" y="88" width="12" height="176" rx="2" fill="url(#c11-mirror-glass)" stroke="#38bdf8" strokeWidth="2" />
          <rect x="438" y="88" width="12" height="176" rx="2" fill="url(#c11-mirror-glass)" stroke="#38bdf8" strokeWidth="2" />
          {/* Infinite receding reflection dots */}
          {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
            <circle key={i} cx={224 + i * 28} cy={176} r={Math.max(4, 10 - i * 0.6)} fill={i === 3 ? '#facc15' : '#38bdf8'} opacity={Math.max(0.25, 1 - i * 0.1)} />
          ))}
          <text x="320" y="294" textAnchor="middle" fill="#7dd3fc" fontSize="11" fontWeight="700">Parallel Mirrors → Endless Receding Corridor of Images!</text>
        </>
      ) : (
        <>
          {/* Hinge vertex & two angled mirrors */}
          <line x1={cx} y1={cy} x2={cx + r} y2={cy} stroke="#38bdf8" strokeWidth="6" strokeLinecap="round" />
          <line
            x1={cx}
            y1={cy}
            x2={cx + Math.cos((-angle * Math.PI) / 180) * r}
            y2={cy + Math.sin((-angle * Math.PI) / 180) * r}
            stroke="#38bdf8"
            strokeWidth="6"
            strokeLinecap="round"
          />
          <circle cx={cx} cy={cy} r="6" fill="#facc15" />

          {/* Real object dot */}
          <circle
            cx={cx + Math.cos((-angle / 2) * (Math.PI / 180)) * 78}
            cy={cy + Math.sin((-angle / 2) * (Math.PI / 180)) * 78}
            r="11"
            fill="#f43f5e"
            stroke="#ffffff"
            strokeWidth="2"
          />

          {/* Multiple reflected image dots around circle */}
          {Array.from({ length: numDots }, (_, i) => {
            const deg = ((i + 1) * (360 / (numDots + 1))) - angle / 2;
            const px = cx + Math.cos((deg * Math.PI) / 180) * 78;
            const py = cy + Math.sin((deg * Math.PI) / 180) * 78;
            return <circle key={i} cx={px} cy={py} r="9" fill="#38bdf8" opacity="0.78" stroke="#e0f2fe" strokeWidth="1.2" />;
          })}

          <text x={cx + 28} y={cy - 10} fill="#fde047" fontSize="11" fontWeight="800">{angle}°</text>
        </>
      )}

      <StatusPill x={320} y={42} text={isParallel ? 'Parallel Mirrors → Endless Images (Finite Render Depth)' : `Angle ${angle}° → ${imgCount} Reflected Images!`} tone="sky" width={360} />
      <NoteFooter text="Smaller angle between two flat mirrors = more reflections (formula: 360°/θ − 1 when it divides evenly)." y={346} />
    </LabCanvas>
  );
}

/* S40 — Small Mirror Large Object (Field of View) */
export function Sim40SmallMirrorLargeTree({ preset = 'mid', values = {} }) {
  const eyeDist = values.eyeDist ?? (preset === 'close' ? 50 : preset === 'far' ? 160 : 95);
  const mirrorX = 320;
  const eyeX = mirrorX + eyeDist;
  const eyeY = 176;
  const mTop = 148, mBot = 204;
  // Rays reflecting from top & bottom of mirror toward tree plane (left)
  const treeX = 112;
  const span = ((mirrorX - treeX) / eyeDist) * 28;
  const topY = Math.max(58, eyeY - span);
  const botY = Math.min(278, eyeY + span);

  return (
    <LabCanvas showBench={false}>
      <OpticalDefs />
      <rect x="20" y="20" width="600" height="312" rx="16" fill="#e0f2fe" stroke="#bae6fd" />
      <rect x="20" y="266" width="600" height="66" fill="#86efac" />

      {/* Tall tree */}
      <TreeGlyph x={treeX} y={266} scale={1.85} />

      {/* Highlight visible field-of-view band on tree */}
      <line x1={treeX + 58} y1={topY} x2={treeX + 58} y2={botY} stroke="#0f766e" strokeWidth="4" />
      <text x={treeX + 66} y={(topY + botY) / 2 + 4} fill="#0f766e" fontSize="10" fontWeight="800">Visible</text>

      {/* Small mirror */}
      <PlaneMirror x={mirrorX} y1={mTop} y2={mBot} hatchSide="right" label="Small Mirror" />

      {/* Cone of reflected sight rays */}
      <LightRay x1={eyeX} y1={eyeY} x2={mirrorX} y2={mTop} color="#f59e0b" width={1.8} />
      <LightRay x1={mirrorX} y1={mTop} x2={treeX} y2={topY} color="#f59e0b" width={1.8} dashed />
      <LightRay x1={eyeX} y1={eyeY} x2={mirrorX} y2={mBot} color="#f59e0b" width={1.8} />
      <LightRay x1={mirrorX} y1={mBot} x2={treeX} y2={botY} color="#f59e0b" width={1.8} dashed />

      <EyeGlyph x={eyeX + 12} y={eyeY} facing="left" scale={1.15} />

      <StatusPill
        x={320}
        y={42}
        text={`Distance ${eyeDist} px: Plane Mirror Still Forms Same-Size Virtual Image!`}
        tone="teal"
        width={388}
      />
      <NoteFooter text="A small mirror can show a big distant tree due to wide sight-ray angles — not because it shrinks the image." y={346} />
    </LabCanvas>
  );
}

/* S41 — Sunlight Travel Time (Finite Speed of Light) */
export function Sim41SunlightTravelTime({ preset = 'mid', values = {} }) {
  const isAnim = preset === 'animate';
  const progress = values.progress ?? (preset === 'start' ? 0 : preset === 'arrive' ? 100 : 50);
  const startX = 132;
  const endX = 488;
  const px = startX + ((endX - startX) * progress) / 100;
  const totalSec = 500; // 8 min 20 s = 500 s
  const elapsed = Math.round((totalSec * progress) / 100);
  const mins = Math.floor(elapsed / 60);
  const secs = String(elapsed % 60).padStart(2, '0');

  return (
    <LabCanvas showBench={false}>
      <OpticalDefs />
      <rect x="20" y="20" width="600" height="312" rx="16" fill="url(#c11-night-sky)" />

      {/* Background stars */}
      {[
        [210, 82], [284, 118], [390, 74], [440, 128], [244, 248], [362, 260], [560, 88], [186, 286],
      ].map(([sx, sy], i) => (
        <circle key={i} cx={sx} cy={sy} r={i % 2 === 0 ? 1.8 : 1.2} fill="#e2e8f0" opacity="0.7" />
      ))}

      {/* Sun */}
      <SimpleSun x={92} y={182} r={42} />
      <text x={92} y={248} textAnchor="middle" fill="#fde047" fontSize="11.5" fontWeight="800">Sun</text>

      {/* Space travel line */}
      <line x1={startX} y1={182} x2={endX} y2={182} stroke="#475569" strokeWidth="2.5" strokeDasharray="8 6" />
      <text x="310" y="218" textAnchor="middle" fill="#94a3b8" fontSize="10" fontWeight="700">≈ 150 million km across space</text>

      {/* Travelling light packet */}
      {isAnim ? (
        <g style={{ animation: 'c7s11-photon-pulse 3.6s linear infinite' }}>
          <circle cx={startX} cy={182} r="14" fill="url(#c11-glow-warm)" />
          <circle cx={startX} cy={182} r="7" fill="#fef08a" stroke="#ffffff" strokeWidth="1.5" />
        </g>
      ) : (
        <g>
          <line x1={startX} y1={182} x2={px} y2={182} stroke="#fef08a" strokeWidth="4" />
          <circle cx={px} cy={182} r="15" fill="url(#c11-glow-warm)" />
          <circle cx={px} cy={182} r="7" fill="#fef08a" stroke="#ffffff" strokeWidth="1.5" />
        </g>
      )}

      {/* Earth */}
      <g>
        <clipPath id="c11-s41-earth"><circle cx={524} cy={182} r={34} /></clipPath>
        <g clipPath="url(#c11-s41-earth)">
          <ScenePhoto src={SCENE_PHOTOS.earthDayNight} x={490} y={148} w={68} h={68} />
        </g>
        <circle cx={524} cy={182} r={34} fill="none" stroke="#38bdf8" strokeWidth="2" />
      </g>
      <text x={524} y={240} textAnchor="middle" fill="#7dd3fc" fontSize="11.5" fontWeight="800">Earth</text>

      {/* Stopwatch pill */}
      <rect x="232" y="256" width="176" height="44" rx="12" fill="#0f172a" stroke="#facc15" strokeWidth="2" />
      <text x="320" y="274" textAnchor="middle" fill="#94a3b8" fontSize="9.5" fontWeight="700">ELAPSED TRAVEL TIME</text>
      <text x="320" y="292" textAnchor="middle" fill="#fef08a" fontSize="15" fontWeight="900" fontFamily="ui-monospace, monospace">
        {isAnim ? '0:00 → 8:20' : `${mins}:${secs} / 8:20`}
      </text>

      <StatusPill x={320} y={42} text="Light Travels Fast — ~8 min 20 s from Sun to Earth!" tone="amber" width={344} />
      <NoteFooter text="Light moves at ≈ 300,000 km/s in space — still fast, yet sunlight takes 8 min 20 s to reach us." y={346} />
    </LabCanvas>
  );
}
