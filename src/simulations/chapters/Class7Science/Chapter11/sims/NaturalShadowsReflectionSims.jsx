// Class 7 Science Chapter 11 — Natural Shadows, Puppetry & Reflection (S20–S24)
import {
  LabCanvas,
  OpticalDefs,
  BenchSurface,
  LightRay,
  TorchGlyph,
  PlaneMirror,
  SimpleSun,
  BirdGlyph,
  StatusPill,
  NoteFooter,
} from './LightPrimitives';
import ScenePhoto from '../../shared/ScenePhoto';
import { SCENE_PHOTOS } from '../../shared/scenePhotos';

/* S20 — Shadows Throughout the Day */
export function Sim20DayShadows({ preset = 'morning', values = {} }) {
  const hour = values.hour ?? (preset === 'noon' ? 12 : preset === 'evening' ? 16 : 9);
  // Normalize 7..17.5 -> 0..1 across sky arc
  const t = Math.max(0.04, Math.min(0.96, (hour - 6) / 12));
  const arcAngle = Math.PI * (1 - t); // pi (left/east) to 0 (right/west)
  const sunX = 320 + Math.cos(arcAngle) * 238;
  const sunY = 238 - Math.sin(arcAngle) * 165;
  const poleX = 320;
  const poleBaseY = 246;
  const poleTopY = 178;
  const poleH = poleBaseY - poleTopY;

  // Shadow tip projected along ground
  const dx = poleX - sunX;
  const dy = Math.max(24, poleBaseY - sunY);
  const rawLen = (dx / dy) * poleH;
  const shadowLen = Math.max(-210, Math.min(210, rawLen));
  const tipX = poleX + shadowLen;
  const timeLabel = `${Math.floor(hour)}:${hour % 1 >= 0.5 ? '30' : '00'} ${hour >= 12 ? 'PM' : 'AM'}`;

  return (
    <LabCanvas showBench={false}>
      <OpticalDefs />
      <rect x="20" y="20" width="600" height="312" rx="16" fill="url(#c11-day-sky)" stroke="#bae6fd" />
      {/* Sun arc */}
      <path d="M 82 238 A 238 165 0 0 1 558 238" fill="none" stroke="#f59e0b" strokeWidth="1.8" strokeDasharray="6 6" opacity="0.65" />
      <SimpleSun x={sunX} y={sunY} r={20} />

      {/* Ground */}
      <rect x="20" y="244" width="600" height="88" rx="0" fill="#86efac" />
      <rect x="20" y="244" width="600" height="6" fill="#4ade80" />
      {/* Compass labels */}
      <text x="54" y="268" fill="#166534" fontSize="11" fontWeight="800">EAST</text>
      <text x="586" y="268" textAnchor="end" fill="#166534" fontSize="11" fontWeight="800">WEST</text>

      {/* Ray from sun over pole top to ground shadow tip */}
      <LightRay x1={sunX} y1={sunY} x2={tipX} y2={poleBaseY} color="#f59e0b" width={1.8} dashed opacity={0.8} />

      {/* Ground shadow */}
      <line x1={poleX} y1={poleBaseY} x2={tipX} y2={poleBaseY} stroke="#14532d" strokeWidth="11" strokeLinecap="round" opacity="0.65" />
      <text x={(poleX + tipX) / 2} y={288} textAnchor="middle" fill="#14532d" fontSize="10.5" fontWeight="800">
        {Math.abs(shadowLen) < 22 ? 'Shortest Shadow' : shadowLen > 0 ? 'Shadow Points East →' : '← Shadow Points West'}
      </text>

      {/* Pole */}
      <line x1={poleX} y1={poleBaseY} x2={poleX} y2={poleTopY} stroke="#334155" strokeWidth="7" strokeLinecap="round" />
      <circle cx={poleX} cy={poleTopY} r="5" fill="#e11d48" />

      {/* Sundial thumbnail corner */}
      <g opacity="0.92">
        <rect x="44" y="42" width="76" height="54" rx="8" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.2" />
        <clipPath id="c11-s20-clip"><rect x="46" y="44" width="72" height="50" rx="6" /></clipPath>
        <g clipPath="url(#c11-s20-clip)">
          <ScenePhoto src={SCENE_PHOTOS.sundial} x={46} y={44} w={72} h={50} />
        </g>
      </g>

      <StatusPill
        x={330}
        y={42}
        text={`${timeLabel} — Sun ${hour < 11 ? 'Low (East)' : hour > 13.5 ? 'Low (West)' : 'High Overhead'} | Shadow ${Math.abs(shadowLen) < 28 ? 'Short' : 'Long'}`}
        tone="amber"
        width={318}
      />
      <NoteFooter text="Illustrative sky path: shadow is longest in morning/evening and shortest around midday." y={346} />
    </LabCanvas>
  );
}

/* S21 — Flying Bird Shadow */
export function Sim21FlyingBird({ preset = 'low', values = {} }) {
  const alt = values.altitude ?? (preset === 'high' ? 92 : preset === 'mid' ? 56 : 20);
  const k = (alt - 15) / 85; // 0 (low) .. 1 (high)
  const birdY = 212 - k * 116;
  const shadowRx = 26 + k * 42;
  const shadowOp = Math.max(0.06, 0.78 - k * 0.7);
  const shadowBlur = k > 0.25 ? 'url(#c11-blur-med)' : k > 0.1 ? 'url(#c11-blur-soft)' : undefined;

  return (
    <LabCanvas showBench={false}>
      <OpticalDefs />
      <rect x="20" y="20" width="600" height="312" rx="16" fill="url(#c11-day-sky)" stroke="#bae6fd" />
      <SimpleSun x={526} y={66} r={22} />

      {/* Extended sunlight rays */}
      <polygon points="498,68 180,264 388,264 548,80" fill="#fef08a" opacity="0.16" />

      {/* Ground */}
      <rect x="20" y="246" width="600" height="86" fill="#86efac" />
      <line x1="20" y1="246" x2="620" y2="246" stroke="#22c55e" strokeWidth="2.5" />

      {/* Ground altitude ruler */}
      <line x1="88" y1="92" x2="88" y2="246" stroke="#0369a1" strokeWidth="1.6" strokeDasharray="4 4" />
      <text x="80" y={birdY + 4} textAnchor="end" fill="#0369a1" fontSize="10" fontWeight="700">{alt}%</text>

      {/* Bird */}
      <BirdGlyph x={312} y={birdY} scale={1.15 - k * 0.28} fill="#1e293b" />

      {/* Shadow on ground */}
      <ellipse
        cx={276}
        cy={270}
        rx={shadowRx}
        ry={10 + k * 10}
        fill="#14532d"
        opacity={shadowOp}
        filter={shadowBlur}
      />

      {/* Bird photo badge */}
      <g opacity="0.92">
        <rect x="44" y="42" width="76" height="54" rx="8" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.2" />
        <clipPath id="c11-s21-clip"><rect x="46" y="44" width="72" height="50" rx="6" /></clipPath>
        <g clipPath="url(#c11-s21-clip)">
          <ScenePhoto src={SCENE_PHOTOS.glidingBird} x={46} y={44} w={72} h={50} />
        </g>
      </g>

      <text x="276" y="302" textAnchor="middle" fill="#14532d" fontSize="11" fontWeight="800">
        {k < 0.35 ? 'Clear Dark Shadow!' : k < 0.7 ? 'Faint, Fuzzy Shadow' : 'Spread-Out Penumbra — Barely Visible!'}
      </text>

      <StatusPill
        x={320}
        y={42}
        text={k < 0.35 ? 'Low Altitude: Bird Close to Ground → Sharp Shadow' : k < 0.7 ? 'Higher Up: Sun’s Extended Light Blurs Shadow' : 'Very High: Sunlight Fills Around Tiny Umbra'}
        tone={k < 0.35 ? 'emerald' : 'sky'}
        width={338}
      />
      <NoteFooter text="High birds still block some sunlight, but the Sun is a wide source so the shadow fades into a faint blur." y={346} />
    </LabCanvas>
  );
}

/* S22 — Shadow Puppet Theatre */
export function Sim22PuppetTheatre({ preset = 'bird', values = {} }) {
  const dist = values.puppetX ?? 20; // 0 = close to screen, 100 = close to lamp
  const tilt = values.tilt ?? 0;
  const k = dist / 100;
  const scale = 0.95 + k * 0.68;

  const renderPuppet = (kind, fill = '#1c1917', opacity = 1) => {
    if (kind === 'deer') {
      return (
        <g fill={fill} opacity={opacity}>
          <ellipse cx="0" cy="0" rx="34" ry="18" />
          <path d="M 24 -8 L 36 -38 L 52 -42 L 42 -28 L 36 -4 Z" />
          {/* Antlers */}
          <path d="M 38 -40 L 32 -60 M 35 -52 L 24 -56 M 44 -42 L 50 -62 M 47 -52 L 58 -54" stroke={fill} strokeWidth="3.5" strokeLinecap="round" fill="none" />
          {/* Legs */}
          <path d="M -22 14 L -32 48 M -10 16 L -12 52 M 14 14 L 22 48 M 24 12 L 38 44" stroke={fill} strokeWidth="5.5" strokeLinecap="round" />
          {/* Tail */}
          <ellipse cx="-38" cy="-4" rx="8" ry="5" />
        </g>
      );
    }
    if (kind === 'hand') {
      return (
        <g fill={fill} opacity={opacity}>
          {/* Hand shadow dog */}
          <path d="M -42 22 L -16 -2 L 8 -20 L 28 -18 L 46 -6 L 44 6 L 20 8 L 8 28 L -10 28 L -18 46 L -34 46 L -38 26 Z" />
          {/* Perky ears */}
          <ellipse cx="10" cy="-34" rx="7" ry="18" transform="rotate(-14 10 -34)" />
          <ellipse cx="22" cy="-30" rx="6" ry="15" transform="rotate(10 22 -30)" />
        </g>
      );
    }
    return (
      <g fill={fill} opacity={opacity}>
        {/* Graceful bird puppet */}
        <path d="M -62 -10 Q -28 -54 0 -6 Q 28 -54 62 -10 Q 26 -14 0 12 Q -26 -14 -62 -10 Z" />
        <circle cx="0" cy="-2" r="11" />
        <polygon points="8,-4 22,0 8,4" />
        <polygon points="-8,8 -28,26 0,20" />
      </g>
    );
  };

  return (
    <LabCanvas showBench={false}>
      <OpticalDefs />
      {/* Warm theatre frame */}
      <rect x="20" y="20" width="600" height="312" rx="16" fill="#450a0a" stroke="#7f1d1d" strokeWidth="2" />
      {/* Translucent glowing amber cotton screen */}
      <radialGradient id="c11-puppet-screen" cx="50%" cy="52%" r="55%">
        <stop offset="0%" stopColor="#fef08a" />
        <stop offset="55%" stopColor="#fbbf24" />
        <stop offset="100%" stopColor="#d97706" />
      </radialGradient>
      <rect x="54" y="54" width="532" height="232" rx="12" fill="url(#c11-puppet-screen)" stroke="#92400e" strokeWidth="4" />

      {/* Stage side curtains */}
      <path d="M 20 20 L 76 20 Q 52 120 72 288 L 20 288 Z" fill="#7f1d1d" />
      <path d="M 620 20 L 564 20 Q 588 120 568 288 L 620 288 Z" fill="#7f1d1d" />

      {/* Puppet silhouettes */}
      {preset === 'stage' ? (
        <g>
          <g transform="translate(185, 165) scale(0.85) rotate(-10)">{renderPuppet('bird', '#1c1917', 0.92)}</g>
          <g transform="translate(345, 198) scale(0.95)">{renderPuppet('deer', '#1c1917', 0.94)}</g>
          <g transform="translate(470, 212) scale(0.72) rotate(6)">{renderPuppet('hand', '#1c1917', 0.9)}</g>
          <text x="320" y="274" textAnchor="middle" fill="#450a0a" fontSize="11" fontWeight="800">
            Indian Shadow Puppet Traditions: Tholu Bommalata (AP), Togalu Gombeatta (KA), Chamadyache Bahulya (MH)
          </text>
        </g>
      ) : (
        <g>
          <g transform={`translate(320, 174) scale(${scale}) rotate(${tilt})`}>
            {renderPuppet(preset, '#1c1917', Math.max(0.55, 0.96 - k * 0.3))}
          </g>
          {/* Thin wooden puppet stick */}
          <line x1={320} y1={212} x2={320} y2={286} stroke="#451a03" strokeWidth="3.5" opacity="0.7" />
        </g>
      )}

      {/* Decorative brass bulbs at top */}
      {[120, 220, 320, 420, 520].map((bx) => (
        <circle key={bx} cx={bx} cy="40" r="6" fill="#fef08a" stroke="#b45309" strokeWidth="1.5" className="c7s11-glow" />
      ))}

      <StatusPill
        x={320}
        y={310}
        text={preset === 'stage' ? 'Heritage Shadow Puppet Theatre' : `Puppet Size ${scale.toFixed(1)}× | Move Closer to Lamp for Giant Shadow!`}
        tone="amber"
        width={346}
      />
      <NoteFooter text="Shadow puppeteers move flat cutouts closer or farther from the lamp to grow and animate silhouettes." y={346} />
    </LabCanvas>
  );
}

/* S23 — Redirect Sunlight with a Mirror (Activity 11.5) */
export function Sim23RedirectSunlight({ preset = 'mirror', values = {} }) {
  const tilt = values.tilt ?? 0;
  const hitX = 290;
  const hitY = 236;
  // Incoming sunlight from upper-left to (hitX, hitY)
  const sunX = 110;
  const sunY = 82;
  const incAngle = Math.atan2(hitY - sunY, hitX - sunX); // rad from +x
  // Mirror normal points mostly up (-90deg) + tilt
  const normalDeg = -90 + tilt;
  const normalRad = (normalDeg * Math.PI) / 180;
  const nx = Math.cos(normalRad);
  const ny = Math.sin(normalRad);
  const dx = Math.cos(incAngle);
  const dy = Math.sin(incAngle);
  const dot = dx * nx + dy * ny;
  const rx = dx - 2 * dot * nx;
  const ry = dy - 2 * dot * ny;
  // Project reflected ray to wall at x = 528 (or ceiling y = 40)
  const wallX = 528;
  const tWall = rx > 0.05 ? (wallX - hitX) / rx : 260;
  const spotX = Math.min(wallX, hitX + rx * tWall);
  const spotY = Math.max(46, Math.min(260, hitY + ry * tWall));

  const isMirror = preset === 'mirror';
  const isSteel = preset === 'steel';
  const isMatte = preset === 'matte';

  return (
    <LabCanvas showBench={false}>
      <OpticalDefs />
      <rect x="20" y="20" width="600" height="312" rx="16" fill="#0f172a" />
      <BenchSurface y={266} />

      <SimpleSun x={sunX} y={sunY} r={22} />

      {/* Wall on right */}
      <rect x="528" y="42" width="64" height="224" rx="4" fill="#e2e8f0" stroke="#94a3b8" strokeWidth="1.6" />
      <text x="560" y="36" textAnchor="middle" fill="#cbd5e1" fontSize="10" fontWeight="700">Wall</text>

      {/* Incoming sunbeam */}
      <polygon points={`${sunX + 10},${sunY + 14} ${hitX - 16},${hitY} ${hitX + 16},${hitY} ${sunX + 20},${sunY}`} fill="#fef08a" opacity="0.22" />
      <LightRay x1={sunX + 14} y1={sunY + 12} x2={hitX} y2={hitY} color="#fef08a" width={3} animated midArrow />

      {/* Tilting surface */}
      <g transform={`translate(${hitX}, ${hitY}) rotate(${tilt})`}>
        <rect
          x="-46"
          y="-6"
          width="92"
          height="12"
          rx="3"
          fill={isMirror ? 'url(#c11-mirror-glass)' : isSteel ? '#cbd5e1' : '#92400e'}
          stroke={isMirror ? '#0ea5e9' : isSteel ? '#64748b' : '#78350f'}
          strokeWidth="2"
        />
        <text x="0" y="28" textAnchor="middle" fill="#e2e8f0" fontSize="10.5" fontWeight="700">
          {isMirror ? 'Plane Mirror' : isSteel ? 'Polished Steel Plate' : 'Matte Cardboard'}
        </text>
      </g>

      {/* Reflection */}
      {isMatte ? (
        <>
          {[-55, -20, 15, 45, 72].map((deg) => {
            const rad = ((-90 + deg) * Math.PI) / 180;
            return <LightRay key={deg} x1={hitX} y1={hitY} x2={hitX + Math.cos(rad) * 76} y2={hitY + Math.sin(rad) * 76} color="#fef08a" width={1.5} dashed opacity={0.45} />;
          })}
          <text x="415" y="128" textAnchor="middle" fill="#fda4af" fontSize="11" fontWeight="700">Diffuse Scatter — No Bright Patch!</text>
        </>
      ) : (
        <>
          <polygon points={`${hitX - 10},${hitY} ${spotX},${spotY - 20} ${spotX},${spotY + 20} ${hitX + 10},${hitY}`} fill="#fef08a" opacity={isMirror ? 0.28 : 0.16} />
          <LightRay x1={hitX} y1={hitY} x2={spotX} y2={spotY} color="#fef08a" width={isMirror ? 3 : 2.2} animated midArrow />
          {/* Reflected patch on wall */}
          <ellipse cx={spotX} cy={spotY} rx="6" ry={isMirror ? 22 : 28} fill="#fef08a" opacity={isMirror ? 0.95 : 0.62} filter="url(#c11-blur-soft)" />
          <ellipse cx={spotX} cy={spotY} rx="3.5" ry={isMirror ? 13 : 16} fill="#fef9c3" opacity={isMirror ? 1 : 0.65} />
        </>
      )}

      <StatusPill
        x={320}
        y={42}
        text={isMatte ? 'Rough Surface Scatters Light Every Direction' : `Tilt ${tilt}° → Bright Reflected Spot Moves on Wall!`}
        tone={isMatte ? 'rose' : 'amber'}
        width={334}
      />
      <NoteFooter text="Activity 11.5: Shiny flat surfaces redirect sunlight into a bright patch (regular reflection)." y={346} />
    </LabCanvas>
  );
}

/* S24 — Thin Beam Reflection Lab (Activity 11.6) */
export function Sim24ThinBeamReflection({ preset = 'withMirror', values = {} }) {
  const angle = values.angle ?? 42; // degrees from normal
  const hasMirror = preset !== 'noMirror';
  const showNormal = preset === 'normal';
  const hitX = 320;
  const hitY = 236;
  const rad = (angle * Math.PI) / 180;
  const rayLen = 178;
  const sx = hitX - Math.sin(rad) * rayLen;
  const sy = hitY - Math.cos(rad) * rayLen;
  const ex = hitX + Math.sin(rad) * rayLen;
  const ey = hitY - Math.cos(rad) * rayLen;

  return (
    <LabCanvas showBench={false}>
      <OpticalDefs />
      <rect x="20" y="20" width="600" height="312" rx="16" fill="#0f172a" />
      <BenchSurface y={266} />

      {/* Tabletop comb slit & torch */}
      <TorchGlyph x={sx} y={sy} angle={90 - angle} on scale={0.78} />

      {/* Incoming ray */}
      <LightRay x1={sx} y1={sy} x2={hitX} y2={hitY} color="#fef08a" width={2.8} animated midArrow />
      <text x={(sx + hitX) / 2 - 30} y={(sy + hitY) / 2 - 6} textAnchor="middle" fill="#fde047" fontSize="10" fontWeight="700">
        Incident Ray
      </text>

      {hasMirror ? (
        <>
          {/* Horizontal plane mirror */}
          <rect x="220" y={hitY} width="200" height="10" rx="2" fill="url(#c11-mirror-glass)" stroke="#0ea5e9" strokeWidth="1.8" />
          <line x1="220" y1={hitY} x2="420" y2={hitY} stroke="#38bdf8" strokeWidth="2.6" />
          {Array.from({ length: 14 }, (_, i) => (
            <line key={i} x1={226 + i * 14} y1={hitY + 10} x2={220 + i * 14} y2={hitY + 18} stroke="#64748b" strokeWidth="1.5" />
          ))}
          {/* Reflected ray */}
          <LightRay x1={hitX} y1={hitY} x2={ex} y2={ey} color="#38bdf8" width={2.8} animated midArrow />
          <text x={(ex + hitX) / 2 + 34} y={(ey + hitY) / 2 - 6} textAnchor="middle" fill="#7dd3fc" fontSize="10" fontWeight="700">
            Reflected Ray
          </text>
          {/* Normal line & angles */}
          {showNormal && (
            <g>
              <line x1={hitX} y1={hitY} x2={hitX} y2={82} stroke="#94a3b8" strokeWidth="1.8" strokeDasharray="5 5" />
              <text x={hitX} y={74} textAnchor="middle" fill="#cbd5e1" fontSize="10" fontWeight="700">Normal (90°)</text>
              <text x={hitX - 30} y={hitY - 56} textAnchor="middle" fill="#fde047" fontSize="11.5" fontWeight="800">i = {angle}°</text>
              <text x={hitX + 30} y={hitY - 56} textAnchor="middle" fill="#7dd3fc" fontSize="11.5" fontWeight="800">r = {angle}°</text>
            </g>
          )}
        </>
      ) : (
        <>
          <LightRay x1={hitX} y1={hitY} x2={hitX + Math.sin(rad) * 80} y2={hitY + Math.cos(rad) * 80} color="#fef08a" width={2.4} dashed />
          <text x={hitX} y={hitY + 26} textAnchor="middle" fill="#94a3b8" fontSize="11" fontWeight="700">(No Mirror — Beam Continues Straight!)</text>
        </>
      )}

      <StatusPill
        x={320}
        y={42}
        text={!hasMirror ? 'No Mirror: Beam Travels Straight Ahead' : showNormal ? `Equal Angles: Incoming ${angle}° = Reflected ${angle}°` : 'Thin Straight Beam Bounces Off Flat Mirror'}
        tone="sky"
        width={332}
      />
      <NoteFooter text="Activity 11.6: Reflection changes the direction of a thin straight ray of light." y={346} />
    </LabCanvas>
  );
}
