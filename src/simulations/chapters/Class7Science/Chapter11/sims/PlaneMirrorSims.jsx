// Class 7 Science Chapter 11 — Plane Mirror Images & Lateral Inversion (S25–S30)
import {
  LabCanvas,
  OpticalDefs,
  BenchSurface,
  LightRay,
  PlaneMirror,
  OpticalScreen,
  EyeGlyph,
  ChildGlyph,
  StatusPill,
  NoteFooter,
} from './LightPrimitives';

/* S25 — Plane Mirror Image Explorer (Activity 11.7) */
export function Sim25PlaneMirrorPen({ preset = 'mid', values = {} }) {
  const mirrorX = 320;
  const dist = values.dist ?? (preset === 'close' ? 50 : preset === 'far' ? 165 : 108);
  const objX = mirrorX - dist;
  const imgX = mirrorX + dist;

  const drawPen = (x, opacity = 1, label = 'Object (Pen)') => (
    <g transform={`translate(${x}, 244)`} opacity={opacity}>
      {/* Pen body */}
      <rect x="-7" y="-88" width="14" height="72" rx="3" fill="#e11d48" stroke="#0f172a" strokeWidth="1.4" />
      {/* Gold band */}
      <rect x="-7" y="-56" width="14" height="6" fill="#fde047" />
      {/* Pocket clip */}
      <rect x="6" y="-82" width="4" height="28" rx="2" fill="#94a3b8" />
      {/* Nib cone */}
      <polygon points="-7,-16 7,-16 0,2" fill="#cbd5e1" stroke="#0f172a" strokeWidth="1.2" />
      <circle cx="0" cy="2" r="2" fill="#0f172a" />
      {/* Cap */}
      <rect x="-8" y="-100" width="16" height="14" rx="4" fill="#be123c" stroke="#0f172a" strokeWidth="1.3" />
      <text x="0" y="24" textAnchor="middle" fill={opacity < 1 ? '#0369a1' : '#0f172a'} fontSize="10" fontWeight="700">{label}</text>
    </g>
  );

  return (
    <LabCanvas showBench={false}>
      <OpticalDefs />
      <rect x="20" y="20" width="600" height="312" rx="16" fill="#f8fafc" stroke="#cbd5e1" />
      {/* Virtual region subtle tint behind mirror */}
      <rect x={mirrorX} y="64" width="286" height="214" rx="8" fill="#e0f2fe" opacity="0.45" />
      <text x={465} y="82" textAnchor="middle" fill="#0369a1" fontSize="10" fontWeight="700">Behind Mirror (Virtual Space)</text>
      <BenchSurface y={276} />

      <PlaneMirror x={mirrorX} y1={72} y2={276} hatchSide="right" />

      {/* Distance markers */}
      <line x1={objX} y1={164} x2={mirrorX} y2={164} stroke="#0f766e" strokeWidth="1.5" strokeDasharray="4 4" />
      <line x1={mirrorX} y1={164} x2={imgX} y2={164} stroke="#0284c7" strokeWidth="1.5" strokeDasharray="4 4" />

      {drawPen(objX, 1, 'Real Pen')}
      {drawPen(imgX, 0.72, 'Virtual Image')}

      {/* Upright same-size guide lines */}
      <line x1={objX} y1={144} x2={imgX} y2={144} stroke="#94a3b8" strokeWidth="1.2" strokeDasharray="3 4" />

      <StatusPill x={320} y={42} text="Plane Mirror Image: Upright, Same Size, Virtual" tone="sky" width={316} />
      <NoteFooter text="Activity 11.7: A flat mirror forms an erect (upright), same-size virtual image behind the glass." y={346} />
    </LabCanvas>
  );
}

/* S26 — Can a Mirror Image Appear on a Screen? (Activity 11.7) */
export function Sim26MirrorScreen({ preset = 'behind' }) {
  const mirrorX = 320;
  const objX = 165;
  const showBehind = preset === 'behind';
  const showFront = preset === 'front';

  return (
    <LabCanvas showBench={false}>
      <OpticalDefs />
      <rect x="20" y="20" width="600" height="312" rx="16" fill="#f8fafc" stroke="#cbd5e1" />
      <rect x={mirrorX} y="66" width="280" height="210" rx="8" fill="#e0f2fe" opacity="0.4" />
      <BenchSurface y={276} />

      <PlaneMirror x={mirrorX} y1={76} y2={276} hatchSide="right" />

      {/* Real candle object */}
      <g transform={`translate(${objX}, 244)`}>
        <rect x="-10" y="-62" width="20" height="62" rx="4" fill="#fef3c7" stroke="#d97706" strokeWidth="1.4" />
        <path d="M 0 -64 C -8 -74 -7 -86 0 -94 C 7 -86 8 -74 0 -64 Z" fill="url(#c11-flame)" />
        <text x="0" y="20" textAnchor="middle" fill="#0f172a" fontSize="10" fontWeight="700">Lit Candle</text>
      </g>

      {/* Light ray reflecting to eye */}
      {!showFront && (
        <>
          <LightRay x1={objX + 4} y1={164} x2={mirrorX} y2={140} color="#f59e0b" width={2} animated />
          <LightRay x1={mirrorX} y1={140} x2={212} y2={106} color="#f59e0b" width={2} animated />
          <LightRay x1={mirrorX} y1={140} x2={475} y2={164} color="#38bdf8" width={1.6} dashed arrow={false} />
          <EyeGlyph x={196} y={98} facing="right" />
        </>
      )}

      {/* White screen placement */}
      {showBehind && (
        <g>
          <OpticalScreen x={476} y1={108} y2={268} tint="#ffffff" label="White Screen" />
          <text x={476} y={196} textAnchor="middle" fill="#be123c" fontSize="10" fontWeight="800">Blank!</text>
          <text x={476} y={210} textAnchor="middle" fill="#64748b" fontSize="8.5" fontWeight="700">No light</text>
          <text x={476} y={221} textAnchor="middle" fill="#64748b" fontSize="8.5" fontWeight="700">passes behind</text>
        </g>
      )}
      {showFront && (
        <g>
          <OpticalScreen x={248} y1={108} y2={268} tint="#ffffff" label="White Screen" />
          <text x={248} y={196} textAnchor="middle" fill="#be123c" fontSize="9.5" fontWeight="800">No image</text>
          <text x={248} y={210} textAnchor="middle" fill="#64748b" fontSize="8.5" fontWeight="700">only glow</text>
        </g>
      )}
      {preset === 'remove' && (
        <g transform="translate(475, 244)" opacity="0.55">
          <rect x="-10" y="-62" width="20" height="62" rx="4" fill="#fef3c7" stroke="#0284c7" strokeWidth="1.4" strokeDasharray="3 2" />
          <path d="M 0 -64 C -8 -74 -7 -86 0 -94 C 7 -86 8 -74 0 -64 Z" fill="url(#c11-flame)" />
          <text x="0" y="20" textAnchor="middle" fill="#0369a1" fontSize="10" fontWeight="700">Virtual Image</text>
        </g>
      )}

      <StatusPill
        x={320}
        y={42}
        text={
          showBehind
            ? 'Behind Mirror: Blank! Rays Never Reach Here'
            : showFront
              ? 'In Front: Only Blocks Reflected Rays — No Crisp Image'
              : 'Direct View: Eye Sees Virtual Image Behind Mirror'
        }
        tone={preset === 'remove' ? 'sky' : 'rose'}
        width={356}
      />
      <NoteFooter text="A plane mirror forms a virtual image — you can see it by looking in the mirror, not on a screen." y={346} />
    </LabCanvas>
  );
}

/* S27 — Object and Image Distance (Activity 11.8) */
export function Sim27ObjectImageDist({ preset = 'mid', values = {} }) {
  const mirrorX = 320;
  const cm = values.cm ?? (preset === 'near' ? 4 : preset === 'far' ? 12 : 8);
  const pxPerCm = 14;
  const objX = mirrorX - cm * pxPerCm;
  const imgX = mirrorX + cm * pxPerCm;

  return (
    <LabCanvas showBench={false}>
      <OpticalDefs />
      <rect x="20" y="20" width="600" height="312" rx="16" fill="#f8fafc" stroke="#cbd5e1" />
      <rect x={mirrorX} y="64" width="286" height="206" rx="8" fill="#e0f2fe" opacity="0.4" />
      <BenchSurface y={270} />

      {/* Ruler ticks along bench */}
      <line x1={mirrorX - 15 * pxPerCm} y1={270} x2={mirrorX + 15 * pxPerCm} y2={270} stroke="#0f172a" strokeWidth="1.5" />
      {Array.from({ length: 15 }, (_, i) => i + 1).map((tick) => (
        <g key={tick}>
          <line x1={mirrorX - tick * pxPerCm} y1={266} x2={mirrorX - tick * pxPerCm} y2={275} stroke="#334155" strokeWidth={tick % 2 === 0 ? 1.5 : 1} />
          <line x1={mirrorX + tick * pxPerCm} y1={266} x2={mirrorX + tick * pxPerCm} y2={275} stroke="#0369a1" strokeWidth={tick % 2 === 0 ? 1.5 : 1} />
          {tick % 4 === 0 && (
            <>
              <text x={mirrorX - tick * pxPerCm} y={290} textAnchor="middle" fill="#334155" fontSize="9.5" fontWeight="700">{tick}</text>
              <text x={mirrorX + tick * pxPerCm} y={290} textAnchor="middle" fill="#0369a1" fontSize="9.5" fontWeight="700">{tick}</text>
            </>
          )}
        </g>
      ))}
      <text x={mirrorX} y={292} textAnchor="middle" fill="#0f172a" fontSize="10" fontWeight="800">0 cm</text>

      <PlaneMirror x={mirrorX} y1={72} y2={270} hatchSide="right" />

      {/* Object pawn */}
      <g transform={`translate(${objX}, 266)`}>
        <rect x="-12" y="-12" width="24" height="12" rx="4" fill="#0f766e" />
        <polygon points="-9,-12 9,-12 5,-56 -5,-56" fill="#14b8a6" stroke="#0f172a" strokeWidth="1.4" />
        <circle cx="0" cy="-68" r="14" fill="#2dd4bf" stroke="#0f172a" strokeWidth="1.4" />
      </g>

      {/* Virtual image pawn */}
      <g transform={`translate(${imgX}, 266)`} opacity="0.65">
        <rect x="-12" y="-12" width="24" height="12" rx="4" fill="#0284c7" />
        <polygon points="-9,-12 9,-12 5,-56 -5,-56" fill="#38bdf8" stroke="#0369a1" strokeWidth="1.4" />
        <circle cx="0" cy="-68" r="14" fill="#7dd3fc" stroke="#0369a1" strokeWidth="1.4" />
      </g>

      {/* Distance arrows */}
      <line x1={objX} y1={142} x2={mirrorX} y2={142} stroke="#0f766e" strokeWidth="2.5" />
      <text x={(objX + mirrorX) / 2} y={132} textAnchor="middle" fill="#0f766e" fontSize="12" fontWeight="800">{cm} cm</text>

      <line x1={mirrorX} y1={142} x2={imgX} y2={142} stroke="#0284c7" strokeWidth="2.5" strokeDasharray="5 4" />
      <text x={(mirrorX + imgX) / 2} y={132} textAnchor="middle" fill="#0284c7" fontSize="12" fontWeight="800">{cm} cm</text>

      <StatusPill x={320} y={42} text={`Object Distance = ${cm} cm   |   Image Distance = ${cm} cm`} tone="emerald" width={332} />
      <NoteFooter text="Activity 11.8: The image appears the exact same perpendicular distance behind the mirror as the object in front." y={346} />
    </LabCanvas>
  );
}

/* S28 — Left and Right in a Mirror (Lateral Inversion) */
export function Sim28LeftRightMirror({ preset = 'leftArm' }) {
  const mirrorX = 320;
  // Remember: Real child faces mirror (viewer looks from behind? Or side-by-side front view for crystal clarity!)
  // Side-by-side front view lets students see face, hands, and badge flip unambiguously:
  const isLeftArm = preset === 'leftArm';
  const isRightArm = preset === 'rightArm';
  const isLeftEar = preset === 'leftEar';
  const isRightEar = preset === 'rightEar';

  return (
    <LabCanvas showBench={false}>
      <OpticalDefs />
      <rect x="20" y="20" width="600" height="312" rx="16" fill="#f8fafc" stroke="#cbd5e1" />
      <rect x={mirrorX} y="64" width="286" height="218" rx="8" fill="#e0f2fe" opacity="0.45" />
      <BenchSurface y={272} />

      <PlaneMirror x={mirrorX} y1={72} y2={272} hatchSide="right" />

      {/* Real Child (viewer-right side of their body = child's LEFT? Keep labeled clearly as viewer's facing child!) */}
      <ChildGlyph
        x={190}
        y={268}
        shirt="#0f766e"
        leftArmUp={isRightArm}
        rightArmUp={isLeftArm}
        touchLeftEar={isRightEar}
        touchRightEar={isLeftEar}
        badge
      />
      <text x={190} y={296} textAnchor="middle" fill="#0f766e" fontSize="11" fontWeight="800">YOU (Real)</text>

      {/* Mirror Image (horizontally flipped!) */}
      <g opacity="0.82">
        <ChildGlyph
          x={450}
          y={268}
          shirt="#0284c7"
          leftArmUp={isRightArm}
          rightArmUp={isLeftArm}
          touchLeftEar={isRightEar}
          touchRightEar={isLeftEar}
          flip
          badge
        />
      </g>
      <text x={450} y={296} textAnchor="middle" fill="#0284c7" fontSize="11" fontWeight="800">MIRROR IMAGE</text>

      <text x={190} y={96} textAnchor="middle" fill="#0f766e" fontSize="10" fontWeight="700">
        {isLeftArm ? 'Raises LEFT arm' : isRightArm ? 'Raises RIGHT arm' : isLeftEar ? 'Touches LEFT ear' : 'Touches RIGHT ear'}
      </text>
      <text x={450} y={96} textAnchor="middle" fill="#0284c7" fontSize="10" fontWeight="700">
        {isLeftArm ? 'Appears to raise RIGHT arm' : isRightArm ? 'Appears to raise LEFT arm' : isLeftEar ? 'Appears to touch RIGHT ear' : 'Appears to touch LEFT ear'}
      </text>

      <StatusPill x={320} y={42} text="Lateral Inversion: Left and Right Appear Swapped!" tone="amber" width={320} />
      <NoteFooter text="A mirror actually flips front-to-back (depth), which makes left and right appear reversed." y={346} />
    </LabCanvas>
  );
}

/* S29 — Mirror Writing Studio */
export function Sim29MirrorWriting({ preset = 'ambulance' }) {
  const words = {
    ambulance: { real: 'AMBULANCE', note: 'Drivers read AMBULANCE correctly in their rear-view mirror!' },
    symmetric: { real: 'T  O  M  A  H', note: 'Vertically symmetric letters look identical in a plane mirror!' },
    asymmetric: { real: 'B  P  R  L  E', note: 'Asymmetric letters clearly flip horizontally in a mirror!' },
    light: { real: 'LIGHT', note: 'Most words look backwards unless flipped before viewing.' },
  };
  const w = words[preset] || words.ambulance;

  return (
    <LabCanvas showBench={false}>
      <OpticalDefs />
      <rect x="20" y="20" width="600" height="312" rx="16" fill="#0f172a" />

      {/* Top card: Written on Card (or front of ambulance) */}
      <rect x="52" y="84" width="234" height="162" rx="14" fill="#ffffff" stroke="#e2e8f0" strokeWidth="2" />
      <text x="169" y="112" textAnchor="middle" fill="#475569" fontSize="10.5" fontWeight="800">
        {preset === 'ambulance' ? 'PAINTED ON FRONT HOOD' : 'WRITTEN ON CARD'}
      </text>
      <g transform="translate(169, 174) scale(-1, 1)">
        <text
          x="0"
          y="0"
          textAnchor="middle"
          fill={preset === 'ambulance' ? '#dc2626' : '#0f766e'}
          fontSize={preset === 'ambulance' ? '26' : '28'}
          fontWeight="900"
          fontFamily="ui-sans-serif, system-ui, sans-serif"
        >
          {preset === 'ambulance' ? 'AMBULANCE' : w.real}
        </text>
      </g>
      <text x="169" y="222" textAnchor="middle" fill="#64748b" fontSize="9.5" fontWeight="600">
        {preset === 'ambulance' ? '(Printed laterally inverted)' : '(Flipped copy facing mirror)'}
      </text>

      {/* Center Plane Mirror divider */}
      <rect x="314" y="72" width="12" height="186" rx="3" fill="url(#c11-mirror-glass)" stroke="#38bdf8" strokeWidth="2" />
      <text x="320" y="62" textAnchor="middle" fill="#7dd3fc" fontSize="10" fontWeight="700">Mirror</text>

      {/* Right card: Seen in Rear-view / Plane Mirror */}
      <rect x="354" y="84" width="234" height="162" rx="14" fill="#e0f2fe" stroke="#38bdf8" strokeWidth="2" />
      <text x="471" y="112" textAnchor="middle" fill="#0369a1" fontSize="10.5" fontWeight="800">
        {preset === 'ambulance' ? 'SEEN IN REAR-VIEW MIRROR' : 'REFLECTED IN MIRROR'}
      </text>
      <text
        x="471"
        y="174"
        textAnchor="middle"
        fill={preset === 'ambulance' ? '#dc2626' : '#0369a1'}
        fontSize={preset === 'ambulance' ? '26' : '28'}
        fontWeight="900"
        fontFamily="ui-sans-serif, system-ui, sans-serif"
      >
        {w.real}
      </text>
      <text x="471" y="222" textAnchor="middle" fill="#0369a1" fontSize="9.5" fontWeight="700">
        {preset === 'symmetric' ? 'Unchanged symmetry!' : 'Readable left-to-right!'}
      </text>

      <StatusPill x={320} y={40} text={w.note} tone={preset === 'ambulance' ? 'rose' : 'sky'} width={410} />
      <NoteFooter text="Symmetric letters (like A, H, M, O, T, U, V, W, X, Y) keep the same shape when laterally inverted." y={346} />
    </LabCanvas>
  );
}

/* S30 — Traditional Metal Mirror Explorer (Aranmula Kannadi) */
export function Sim30AranmulaKannadi({ preset = 'aranmula' }) {
  const showAranmula = preset === 'aranmula' || preset === 'compare';
  const showGlass = preset === 'glass' || preset === 'compare';

  return (
    <LabCanvas showBench={false}>
      <OpticalDefs />
      <rect x="20" y="20" width="600" height="312" rx="16" fill="#fffbeb" stroke="#fde68a" />

      {showAranmula && (
        <g transform={`translate(${preset === 'compare' ? 185 : 320}, 172)`}>
          {/* Ornate brass stand & lotus handle */}
          <ellipse cx="0" cy="84" rx="52" ry="12" fill="#b45309" stroke="#78350f" strokeWidth="1.6" />
          <rect x="-12" y="48" width="24" height="36" rx="5" fill="#d97706" stroke="#78350f" strokeWidth="1.4" />
          {/* Decorative brass ring */}
          <circle cx="0" cy="-6" r="66" fill="#d97706" stroke="#78350f" strokeWidth="2.5" />
          <circle cx="0" cy="-6" r="56" fill="#fbbf24" stroke="#92400e" strokeWidth="1.8" />
          {/* Lotus petals around frame */}
          {Array.from({ length: 12 }, (_, i) => {
            const a = (i * 30 * Math.PI) / 180;
            return <circle key={i} cx={Math.cos(a) * 61} cy={-6 + Math.sin(a) * 61} r="4.5" fill="#fef3c7" stroke="#92400e" strokeWidth="1" />;
          })}
          {/* Gleaming front-surface bronze-tin metal mirror */}
          <circle cx="0" cy="-6" r="46" fill="url(#c11-mirror-glass)" stroke="#92400e" strokeWidth="2" />
          <path d="M -28 -30 L 10 -48 L 28 -32 L -16 14 Z" fill="#ffffff" opacity="0.52" />
          <text x="0" y="-8" textAnchor="middle" fill="#1e293b" fontSize="9.5" fontWeight="800">Front-Surface</text>
          <text x="0" y="6" textAnchor="middle" fill="#0369a1" fontSize="9" fontWeight="700">Copper-Tin Alloy</text>
          <text x="0" y="114" textAnchor="middle" fill="#78350f" fontSize="11.5" fontWeight="800">Aranmula Kannadi (Kerala)</text>
          <text x="0" y="129" textAnchor="middle" fill="#92400e" fontSize="9.5" fontWeight="600">No glass layer — zero double reflection!</text>
        </g>
      )}

      {showGlass && (
        <g transform={`translate(${preset === 'compare' ? 455 : 320}, 172)`}>
          {/* Cross-section of glass mirror */}
          <rect x="-82" y="-58" width="164" height="106" rx="10" fill="#f8fafc" stroke="#94a3b8" strokeWidth="1.6" />
          {/* Transparent glass slab */}
          <rect x="-12" y="-44" width="24" height="78" fill="#bae6fd" stroke="#0284c7" strokeWidth="1.5" />
          {/* Back silver coating */}
          <rect x="12" y="-44" width="8" height="78" fill="#475569" />
          <LightRay x1="-68" y1="-26" x2="-12" y2="-4" color="#f59e0b" width={2} arrow={false} />
          <LightRay x1="-12" y1="-4" x2="12" y2="6" color="#f59e0b" width={2} arrow={false} />
          <LightRay x1="12" y1="6" x2="-68" y2="28" color="#0ea5e9" width={2} />
          <text x="0" y="-66" textAnchor="middle" fill="#334155" fontSize="10" fontWeight="700">Back-Coated Glass</text>
          <text x="0" y="68" textAnchor="middle" fill="#0f172a" fontSize="11.5" fontWeight="800">Modern Glass Mirror</text>
          <text x="0" y="83" textAnchor="middle" fill="#475569" fontSize="9.5" fontWeight="600">Light passes through glass to back coating</text>
        </g>
      )}

      <StatusPill
        x={320}
        y={42}
        text={preset === 'compare' ? 'Metal Front-Surface vs Back-Coated Glass Mirror' : preset === 'aranmula' ? 'Handmade Heritage Metal Mirror from Aranmula, Kerala' : 'Everyday Silvered Glass Mirror'}
        tone="amber"
        width={356}
      />
      <NoteFooter text="Long before glass mirrors, cultures polished bronze/copper-tin alloys like the GI-tagged Aranmula Kannadi." y={346} />
    </LabCanvas>
  );
}
