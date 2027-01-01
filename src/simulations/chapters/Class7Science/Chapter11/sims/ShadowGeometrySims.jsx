// Class 7 Science Chapter 11 — Shadow Geometry (S13–S19)
import {
  LabCanvas,
  OpticalDefs,
  BenchSurface,
  LightRay,
  TorchGlyph,
  OpticalScreen,
  StatusPill,
  NoteFooter,
} from './LightPrimitives';

/* S13 — Change the Shadow Size (move object between fixed torch & screen) */
export function Sim13ShadowSize({ preset = 'middle', values = {} }) {
  const torchX = 104;
  const screenX = 508;
  const cy = 186;
  const ballR = 24;
  const objX = values.objX ?? (preset === 'nearTorch' ? 185 : preset === 'nearScreen' ? 405 : 285);
  const ratio = (screenX - torchX) / Math.max(40, objX - torchX);
  const shadowR = Math.min(84, Math.max(ballR, ballR * ratio));

  return (
    <LabCanvas showBench={false}>
      <OpticalDefs />
      <rect x="20" y="20" width="600" height="312" rx="16" fill="#0f172a" />
      <BenchSurface y={278} />

      <TorchGlyph x={torchX - 6} y={cy} on />
      {/* Light cone */}
      <polygon points={`${torchX},${cy - 10} ${screenX},${cy - 92} ${screenX},${cy + 92} ${torchX},${cy + 10}`} fill="#fef08a" opacity="0.16" />
      {/* Shadow cone from ball to screen */}
      <polygon points={`${objX},${cy - ballR} ${screenX},${cy - shadowR} ${screenX},${cy + shadowR} ${objX},${cy + ballR}`} fill="#020617" opacity="0.75" />

      {/* Straight tangent rays */}
      <LightRay x1={torchX} y1={cy} x2={screenX} y2={cy - shadowR} color="#fde047" width={1.9} dashed />
      <LightRay x1={torchX} y1={cy} x2={screenX} y2={cy + shadowR} color="#fde047" width={1.9} dashed />

      {/* Ball on stand */}
      <rect x={objX - 5} y={cy + ballR} width="10" height={278 - (cy + ballR)} rx="2" fill="#64748b" />
      <circle cx={objX} cy={cy} r={ballR} fill="#0ea5e9" stroke="#f8fafc" strokeWidth="1.4" />
      <circle cx={objX - 8} cy={cy - 8} r="6" fill="#bae6fd" opacity="0.65" />

      {/* Screen & shadow */}
      <OpticalScreen x={screenX + 6} y1={86} y2={276} tint="#fef9c3" label="Screen" />
      <rect x={screenX} y={cy - shadowR} width="12" height={shadowR * 2} rx="3" fill="#020617" />

      {/* Live shadow size bar */}
      <text x={558} y={cy - 6} textAnchor="middle" fill="#fde047" fontSize="11" fontWeight="800">
        {ratio.toFixed(1)}×
      </text>
      <text x={558} y={cy + 10} textAnchor="middle" fill="#94a3b8" fontSize="9.5" fontWeight="700">
        ball size
      </text>

      <StatusPill
        x={320}
        y={42}
        text={
          objX < 230
            ? 'Near Torch → Rays Diverge Wide → BIG Shadow!'
            : objX > 360
              ? 'Near Screen → Little Divergence → SMALL Shadow'
              : 'Midway Between Torch & Screen → Medium Shadow'
        }
        tone={objX < 230 ? 'amber' : objX > 360 ? 'sky' : 'teal'}
        width={334}
      />
      <NoteFooter text="Closer to the light source, the ball blocks a wider angle of straight rays, making a larger shadow." y={346} />
    </LabCanvas>
  );
}

/* S14 — Move the Torch (fixed ball & screen) */
export function Sim14MoveTorch({ preset = 'mid', values = {} }) {
  const objX = 330;
  const screenX = 508;
  const cy = 186;
  const ballR = 24;
  const torchDist = values.torchX ?? (preset === 'close' ? 115 : preset === 'far' ? 245 : 175);
  const torchX = objX - torchDist;
  const ratio = (screenX - torchX) / torchDist;
  const shadowR = Math.min(88, Math.max(ballR + 2, ballR * ratio));

  return (
    <LabCanvas showBench={false}>
      <OpticalDefs />
      <rect x="20" y="20" width="600" height="312" rx="16" fill="#0f172a" />
      <BenchSurface y={278} />

      <TorchGlyph x={torchX - 6} y={cy} on />
      <polygon points={`${torchX},${cy - 10} ${screenX},${cy - 92} ${screenX},${cy + 92} ${torchX},${cy + 10}`} fill="#fef08a" opacity="0.16" />
      <polygon points={`${objX},${cy - ballR} ${screenX},${cy - shadowR} ${screenX},${cy + shadowR} ${objX},${cy + ballR}`} fill="#020617" opacity="0.76" />

      <LightRay x1={torchX} y1={cy} x2={screenX} y2={cy - shadowR} color="#fde047" width={1.9} dashed />
      <LightRay x1={torchX} y1={cy} x2={screenX} y2={cy + shadowR} color="#fde047" width={1.9} dashed />

      {/* Distance bracket */}
      <line x1={torchX} y1={262} x2={objX} y2={262} stroke="#38bdf8" strokeWidth="1.6" />
      <text x={(torchX + objX) / 2} y={256} textAnchor="middle" fill="#38bdf8" fontSize="10" fontWeight="700">
        {torchDist} px
      </text>

      {/* Fixed ball */}
      <rect x={objX - 5} y={cy + ballR} width="10" height={278 - (cy + ballR)} rx="2" fill="#64748b" />
      <circle cx={objX} cy={cy} r={ballR} fill="#a855f7" stroke="#f8fafc" strokeWidth="1.4" />
      <text x={objX} y={148} textAnchor="middle" fill="#e2e8f0" fontSize="10" fontWeight="700">Fixed Ball</text>

      <OpticalScreen x={screenX + 6} y1={86} y2={276} tint="#fef9c3" label="Screen" />
      <rect x={screenX} y={cy - shadowR} width="12" height={shadowR * 2} rx="3" fill="#020617" />

      <text x={558} y={cy - 4} textAnchor="middle" fill="#fde047" fontSize="11.5" fontWeight="800">{ratio.toFixed(1)}×</text>
      <text x={558} y={cy + 12} textAnchor="middle" fill="#94a3b8" fontSize="9.5" fontWeight="700">shadow</text>

      <StatusPill
        x={320}
        y={42}
        text={`Torch Distance ${torchDist} px → Shadow ${shadowR > 54 ? 'Enlarged' : shadowR < 40 ? 'Smaller' : 'Medium'} (${ratio.toFixed(1)}×)`}
        tone="teal"
        width={334}
      />
      <NoteFooter text="Moving the torch closer to a fixed ball makes the shadow larger; moving it farther makes it smaller." y={346} />
    </LabCanvas>
  );
}

/* S15 — Rotate the Object (Shadow Shape) */
export function Sim15RotateObject({ preset = 'upright', values = {} }) {
  const angle = values.angle ?? (preset === 'end' ? 90 : preset === 'tilted' ? 45 : 0);
  const rad = (angle * Math.PI) / 180;
  const rx = 24 + Math.sin(rad) * 2;
  const ry = 48 * Math.cos(rad) + 24 * Math.sin(rad);
  const shapeLabel = angle < 22 ? 'Rectangle' : angle > 68 ? 'Circle' : 'Rounded Oval / Pill';

  return (
    <LabCanvas showBench={false}>
      <OpticalDefs />
      <rect x="20" y="20" width="600" height="312" rx="16" fill="#0f172a" />
      <BenchSurface y={278} />

      <TorchGlyph x={106} y={184} on />
      <polygon points="116,170 470,104 470,264 116,198" fill="#fef08a" opacity="0.18" />

      {/* Rotating cylinder preview */}
      <g transform="translate(290, 184)">
        <g transform={`rotate(${angle})`}>
          <rect x="-24" y="-48" width="48" height="96" rx={6 + Math.sin(rad) * 18} fill="#14b8a6" stroke="#f8fafc" strokeWidth="1.6" />
          <ellipse cx="0" cy="-48" rx="24" ry={Math.max(5, 22 * Math.sin(rad))} fill="#5eead4" stroke="#0f766e" strokeWidth="1.2" />
          <ellipse cx="0" cy="48" rx="24" ry={Math.max(5, 22 * Math.sin(rad))} fill="#0d9488" stroke="#0f766e" strokeWidth="1.2" />
        </g>
        <text x="0" y="76" textAnchor="middle" fill="#cbd5e1" fontSize="10.5" fontWeight="700">Cylinder ({angle}°)</text>
      </g>

      {/* Screen + 2D shadow silhouette panel on right */}
      <rect x="466" y="96" width="124" height="172" rx="10" fill="#fef9c3" stroke="#ca8a04" strokeWidth="2" />
      <text x="528" y="88" textAnchor="middle" fill="#e2e8f0" fontSize="10.5" fontWeight="700">Shadow Seen on Screen</text>
      <rect
        x={528 - rx}
        y={184 - ry}
        width={rx * 2}
        height={ry * 2}
        rx={angle < 18 ? 3 : Math.min(rx, ry * 0.96)}
        fill="#0f172a"
      />
      <text x="528" y="258" textAnchor="middle" fill="#1e293b" fontSize="10.5" fontWeight="800">{shapeLabel}</text>

      <StatusPill x={320} y={42} text={`Rotated ${angle}° → Silhouette: ${shapeLabel}`} tone="teal" width={290} />
      <NoteFooter text="A single cylinder casts a rectangle from the side and a circle from the end!" y={346} />
    </LabCanvas>
  );
}

/* S16 — Object Colour vs Shadow Colour */
const BALL_COLOURS = {
  red: { name: 'Red', fill: '#ef4444', hi: '#fca5a5' },
  blue: { name: 'Blue', fill: '#3b82f6', hi: '#93c5fd' },
  yellow: { name: 'Yellow', fill: '#eab308', hi: '#fef08a' },
  green: { name: 'Green', fill: '#22c55e', hi: '#86efac' },
};

export function Sim16ObjectColourShadow({ preset = 'red' }) {
  const c = BALL_COLOURS[preset] || BALL_COLOURS.red;
  return (
    <LabCanvas showBench={false}>
      <OpticalDefs />
      <rect x="20" y="20" width="600" height="312" rx="16" fill="#0f172a" />
      <BenchSurface y={278} />

      <TorchGlyph x={108} y={184} on beamColor="#ffffff" />
      <polygon points="118,170 468,104 468,264 118,198" fill="#ffffff" opacity="0.22" />
      <polygon points="294,154 468,128 468,240 294,214" fill="#020617" opacity="0.72" />

      <rect x="289" y="214" width="10" height="64" rx="2" fill="#64748b" />
      <circle cx="294" cy="184" r="30" fill={c.fill} stroke="#f8fafc" strokeWidth="1.6" />
      <circle cx="284" cy="172" r="8" fill={c.hi} opacity="0.65" />
      <text x="294" y="142" textAnchor="middle" fill="#f8fafc" fontSize="11" fontWeight="700">{c.name} Opaque Ball</text>

      {/* Screen facing us */}
      <rect x="466" y="96" width="124" height="172" rx="10" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="2" />
      <text x="528" y="88" textAnchor="middle" fill="#e2e8f0" fontSize="10.5" fontWeight="700">Screen View</text>
      <circle cx="528" cy="182" r="46" fill="#1e293b" />
      <text x="528" y="254" textAnchor="middle" fill="#334155" fontSize="10" fontWeight="800">Always Dark!</text>

      <StatusPill x={320} y={42} text={`${c.name} Ball → Shadow Still Dark Grey/Black`} tone="slate" width={314} />
      <NoteFooter text="A shadow is just the absence of blocked light — its colour does not depend on the object’s paint." y={346} />
    </LabCanvas>
  );
}

/* S17 — Coloured Light and Shadows */
const FILTERS = {
  white: { name: 'No Filter (White)', beam: '#f8fafc', filter: null, screen: '#f8fafc', shadow: '#0f172a', tone: 'slate' },
  red: { name: 'Red Filter', beam: '#fca5a5', filter: '#ef4444', screen: '#fca5a5', shadow: '#2d0a0a', tone: 'rose' },
  blue: { name: 'Blue Filter', beam: '#93c5fd', filter: '#3b82f6', screen: '#93c5fd', shadow: '#0a162d', tone: 'sky' },
  green: { name: 'Green Filter', beam: '#86efac', filter: '#22c55e', screen: '#86efac', shadow: '#062612', tone: 'emerald' },
  amber: { name: 'Yellow Filter', beam: '#fef08a', filter: '#eab308', screen: '#fef08a', shadow: '#291f05', tone: 'amber' },
};

export function Sim17ColouredLightShadows({ preset = 'red' }) {
  const f = FILTERS[preset] || FILTERS.red;
  return (
    <LabCanvas showBench={false}>
      <OpticalDefs />
      <rect x="20" y="20" width="600" height="312" rx="16" fill="#0f172a" />
      <BenchSurface y={278} />

      <TorchGlyph x={106} y={184} on beamColor="#fef9c3" filterColor={f.filter} />
      <polygon points="124,168 468,100 468,268 124,200" fill={f.beam} opacity="0.34" />
      <polygon points="294,154 468,128 468,240 294,214" fill="#020617" opacity="0.78" />

      <rect x="289" y="214" width="10" height="64" rx="2" fill="#64748b" />
      <circle cx="294" cy="184" r="28" fill="#cbd5e1" stroke="#f8fafc" strokeWidth="1.5" />
      <text x="294" y="146" textAnchor="middle" fill="#e2e8f0" fontSize="10.5" fontWeight="700">Grey Ball</text>

      <rect x="466" y="96" width="124" height="172" rx="10" fill={f.screen} stroke="#cbd5e1" strokeWidth="2" />
      <text x="528" y="88" textAnchor="middle" fill="#e2e8f0" fontSize="10.5" fontWeight="700">Screen View</text>
      <circle cx="528" cy="182" r="44" fill={f.shadow} />
      <text x="528" y="254" textAnchor="middle" fill="#1e293b" fontSize="10" fontWeight="800">Dark Shadow</text>

      <StatusPill x={320} y={42} text={`${f.name}: Lit Area Coloured, Blocked Region Dark`} tone={f.tone} width={346} />
      <NoteFooter text="A coloured filter tints the lit background on the screen while the blocked shadow stays dark." y={346} />
    </LabCanvas>
  );
}

/* S18 — Two Torches Two Shadows */
export function Sim18TwoTorches({ preset = 'both' }) {
  const topOn = preset === 'both' || preset === 'top';
  const botOn = preset === 'both' || preset === 'bottom';
  const ballX = 316;
  const ballY = 186;
  const ballR = 24;
  const screenX = 486;

  // Approximate vertical shadow spans
  const sTop1 = 198, sTop2 = 264; // from top torch (y=120)
  const sBot1 = 108, sBot2 = 174; // from bottom torch (y=252)

  return (
    <LabCanvas showBench={false}>
      <OpticalDefs />
      <rect x="20" y="20" width="600" height="312" rx="16" fill="#0f172a" />

      <TorchGlyph x={108} y={120} angle={18} on={topOn} scale={0.86} />
      <TorchGlyph x={108} y={252} angle={-18} on={botOn} scale={0.86} />

      {topOn && (
        <>
          <polygon points={`116,120 ${screenX},84 ${screenX},278 116,128`} fill="#fef08a" opacity="0.13" />
          <LightRay x1={116} y1={122} x2={screenX} y2={sTop1} color="#fde047" width={1.4} dashed opacity={0.75} />
          <LightRay x1={116} y1={122} x2={screenX} y2={sTop2} color="#fde047" width={1.4} dashed opacity={0.75} />
        </>
      )}
      {botOn && (
        <>
          <polygon points={`116,252 ${screenX},94 ${screenX},288 116,244`} fill="#38bdf8" opacity="0.13" />
          <LightRay x1={116} y1={250} x2={screenX} y2={sBot1} color="#7dd3fc" width={1.4} dashed opacity={0.75} />
          <LightRay x1={116} y1={250} x2={screenX} y2={sBot2} color="#7dd3fc" width={1.4} dashed opacity={0.75} />
        </>
      )}

      <circle cx={ballX} cy={ballY} r={ballR} fill="#f97316" stroke="#f8fafc" strokeWidth="1.5" />
      <text x={ballX} y={ballY - 34} textAnchor="middle" fill="#e2e8f0" fontSize="10.5" fontWeight="700">Opaque Ball</text>

      {/* Screen */}
      <rect x={screenX} y={84} width="104" height="204" rx="8" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="2" />
      <text x={screenX + 52} y={76} textAnchor="middle" fill="#e2e8f0" fontSize="10" fontWeight="700">Screen</text>

      {/* Top torch casts lower shadow */}
      {topOn && (
        <ellipse cx={screenX + 52} cy={(sTop1 + sTop2) / 2} rx="32" ry={(sTop2 - sTop1) / 2} fill="#0f172a" opacity={botOn ? 0.45 : 0.9} />
      )}
      {/* Bottom torch casts upper shadow */}
      {botOn && (
        <ellipse cx={screenX + 52} cy={(sBot1 + sBot2) / 2} rx="32" ry={(sBot2 - sBot1) / 2} fill="#0f172a" opacity={topOn ? 0.45 : 0.9} />
      )}
      {/* Labels */}
      {topOn && <text x={screenX + 52} y={240} textAnchor="middle" fill="#f8fafc" fontSize="9" fontWeight="700">Shadow 1</text>}
      {botOn && <text x={screenX + 52} y={142} textAnchor="middle" fill="#f8fafc" fontSize="9" fontWeight="700">Shadow 2</text>}

      <StatusPill
        x={320}
        y={42}
        text={preset === 'both' ? 'Two Separated Torches → Two Partial Shadows!' : preset === 'top' ? 'Top Torch Only → One Lower Shadow' : 'Bottom Torch Only → One Upper Shadow'}
        tone="teal"
        width={334}
      />
      <NoteFooter text="Each separate light source casts its own shadow; where another torch shines, the shadow looks lighter." y={346} />
    </LabCanvas>
  );
}

/* S19 — Shadow Sharpness Explorer (Extended Light Source: Umbra & Penumbra) */
export function Sim19ShadowSharpness({ preset = 'extended', values = {} }) {
  const srcX = 96;
  const screenX = 508;
  const cy = 186;
  const ballR = 26;
  const srcW = values.sourceSize ?? (preset === 'point' ? 6 : preset === 'close' ? 36 : 38);
  const objX = values.objX ?? (preset === 'close' ? 420 : 280);

  const sHalf = srcW / 2;
  const t = (screenX - srcX) / (objX - srcX);
  const innerTop = cy - ballR * t + sHalf * (t - 1);
  const innerBot = cy + ballR * t - sHalf * (t - 1);
  const outerTop = cy - ballR * t - sHalf * (t - 1);
  const outerBot = cy + ballR * t + sHalf * (t - 1);
  const hasUmbra = innerBot > innerTop;

  return (
    <LabCanvas showBench={false}>
      <OpticalDefs />
      <rect x="20" y="20" width="600" height="312" rx="16" fill="#0f172a" />
      <BenchSurface y={282} />

      {/* Extended light bar */}
      <rect x={srcX - 10} y={cy - sHalf} width="16" height={srcW} rx="5" fill="#fef08a" stroke="#ca8a04" strokeWidth="1.5" />
      <text x={srcX} y={cy - sHalf - 10} textAnchor="middle" fill="#fde047" fontSize="9.5" fontWeight="700">
        {srcW <= 8 ? 'Point' : 'Wide Lamp'}
      </text>

      {/* Outer tangent rays (penumbra) */}
      <polygon
        points={`${objX},${cy - ballR} ${screenX},${Math.max(82, outerTop)} ${screenX},${Math.min(280, outerBot)} ${objX},${cy + ballR}`}
        fill="#475569"
        opacity="0.45"
      />
      {/* Inner tangent rays (umbra) */}
      {hasUmbra && (
        <polygon
          points={`${objX},${cy - ballR} ${screenX},${innerTop} ${screenX},${innerBot} ${objX},${cy + ballR}`}
          fill="#020617"
          opacity="0.88"
        />
      )}

      <LightRay x1={srcX + 6} y1={cy - sHalf} x2={screenX} y2={Math.min(280, outerBot)} color="#fde047" width={1.3} dashed opacity={0.7} />
      <LightRay x1={srcX + 6} y1={cy + sHalf} x2={screenX} y2={Math.max(82, outerTop)} color="#fde047" width={1.3} dashed opacity={0.7} />

      <circle cx={objX} cy={cy} r={ballR} fill="#06b6d4" stroke="#f8fafc" strokeWidth="1.4" />

      {/* Screen */}
      <OpticalScreen x={screenX + 8} y1={82} y2={280} tint="#fef9c3" label="Screen" />
      {/* Penumbra band */}
      <rect x={screenX} y={Math.max(82, outerTop)} width="14" height={Math.min(280, outerBot) - Math.max(82, outerTop)} rx="2" fill="#64748b" opacity="0.65" />
      {/* Umbra band */}
      {hasUmbra && (
        <rect x={screenX} y={innerTop} width="14" height={innerBot - innerTop} rx="2" fill="#020617" />
      )}

      {/* Legend */}
      <g transform="translate(534, 150)">
        <rect x="0" y="0" width="12" height="12" rx="2" fill="#020617" stroke="#94a3b8" />
        <text x="18" y="10" fill="#f8fafc" fontSize="9.5" fontWeight="700">Umbra</text>
        <text x="18" y="21" fill="#94a3b8" fontSize="8.5">(dark core)</text>
        <rect x="0" y="34" width="12" height="12" rx="2" fill="#64748b" />
        <text x="18" y="44" fill="#f8fafc" fontSize="9.5" fontWeight="700">Penumbra</text>
        <text x="18" y="55" fill="#94a3b8" fontSize="8.5">(fuzzy edge)</text>
      </g>

      <StatusPill
        x={320}
        y={42}
        text={srcW <= 10 ? 'Small Source → Sharp Edge Shadow' : hasUmbra ? 'Extended Lamp → Dark Umbra + Soft Penumbra' : 'Very Wide Source / Far Screen → Only Fuzzy Penumbra!'}
        tone="amber"
        width={356}
      />
      <NoteFooter text="Wider light sources and larger gaps from the screen create softer, fuzzier shadow edges (penumbra)." y={346} />
    </LabCanvas>
  );
}
