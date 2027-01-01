// Class 7 Science Chapter 11 — Straight-Line Propagation & Materials (S07–S12)
import {
  LabCanvas,
  OpticalDefs,
  BenchSurface,
  LightRay,
  TorchGlyph,
  OpticalScreen,
  EyeGlyph,
  CandleObject,
  StatusPill,
  NoteFooter,
} from './LightPrimitives';

/* S07 — Three Matchbox Light Experiment (Activity 11.1) */
export function Sim07ThreeMatchboxes({ preset = 'aligned', values = {} }) {
  const offset = values.offset ?? (preset === 'up' ? -36 : preset === 'down' ? 36 : 0);
  const aligned = Math.abs(offset) <= 8;
  const beamY = 186;
  const holeR = 11;
  const boxX = [212, 314, 416];

  return (
    <LabCanvas showBench={false}>
      <OpticalDefs />
      <rect x="20" y="20" width="600" height="312" rx="16" fill="#0f172a" />
      <BenchSurface y={272} />

      <TorchGlyph x={110} y={beamY} on />

      {/* Three matchbox screens with holes */}
      {boxX.map((bx, i) => {
        const dy = i === 1 ? offset : 0;
        const holeY = beamY + dy;
        const topH = Math.max(8, holeY - holeR - 110);
        const botY = holeY + holeR;
        const botH = Math.max(8, 272 - botY);
        return (
          <g key={bx}>
            {/* Top card part */}
            <rect x={bx - 8} y={110} width="16" height={topH} rx="3" fill={i === 1 ? '#f59e0b' : '#d97706'} stroke="#78350f" strokeWidth="1.4" />
            {/* Bottom card part */}
            <rect x={bx - 8} y={botY} width="16" height={botH} rx="3" fill={i === 1 ? '#f59e0b' : '#d97706'} stroke="#78350f" strokeWidth="1.4" />
            {/* Bright hole opening */}
            <ellipse cx={bx} cy={holeY} rx="3" ry={holeR} fill="#0f172a" stroke="#fef08a" strokeWidth="1.4" />
            <text x={bx} y={295} textAnchor="middle" fill="#cbd5e1" fontSize="10" fontWeight="700">
              Box {i + 1}
            </text>
          </g>
        );
      })}

      {/* Right white screen */}
      <OpticalScreen x={526} y1={108} y2={268} tint="#f8fafc" label="Screen" />

      {/* Ray path */}
      {aligned ? (
        <>
          <polygon points={`120,${beamY - 6} 520,${beamY - 9} 520,${beamY + 9} 120,${beamY + 6}`} fill="#fef08a" opacity="0.28" />
          <LightRay x1={120} y1={beamY} x2={520} y2={beamY} color="#fef08a" width={3} animated midArrow />
          {/* Bright spot on screen */}
          <ellipse cx={520} cy={beamY} rx="4.5" ry="15" fill="#fef08a" filter="url(#c11-blur-soft)" />
          <ellipse cx={520} cy={beamY} rx="3" ry="10" fill="#fef9c3" />
        </>
      ) : (
        <>
          <polygon points={`120,${beamY - 6} 306,${beamY - 7} 306,${beamY + 7} 120,${beamY + 6}`} fill="#fef08a" opacity="0.28" />
          <LightRay x1={120} y1={beamY} x2={305} y2={beamY} color="#fef08a" width={3} animated />
          {/* Blocked bright dot on middle matchbox */}
          <circle cx={306} cy={beamY} r="7" fill="#fef08a" filter="url(#c11-blur-soft)" />
          <circle cx={306} cy={beamY} r="3.5" fill="#ffffff" />
          <text x={314} y={88} textAnchor="middle" fill="#fda4af" fontSize="11" fontWeight="700">
            Blocked by Middle Card!
          </text>
        </>
      )}

      <StatusPill
        x={320}
        y={42}
        text={aligned ? 'Straight Path Clear → Bright Spot on Screen!' : 'Middle Hole Shifted → Light Cannot Bend Around'}
        tone={aligned ? 'emerald' : 'rose'}
        width={aligned ? 310 : 330}
      />
      <NoteFooter text="Activity 11.1: Light travels in a straight line — all three holes must line up." y={346} />
    </LabCanvas>
  );
}

/* S08 — Straight vs Bent Pipe (Activity 11.2) */
export function Sim08StraightBentPipe({ preset = 'straight', values = {} }) {
  const bend = values.bend ?? (preset === 'bent' ? 42 : 0);
  const canSee = bend <= 8;

  const renderPipeScene = (cy, localBend, title) => {
    const rad = (localBend * Math.PI) / 180;
    const midX = 330;
    const rightLen = 118;
    const endX = midX + Math.cos(rad) * rightLen;
    const endY = cy - Math.sin(rad) * rightLen;
    const ok = localBend <= 8;
    return (
      <g>
        {title && (
          <text x="58" y={cy - 44} fill="#334155" fontSize="11" fontWeight="800">{title}</text>
        )}
        <CandleObject x={136} y={cy + 40} h={42} lit scale={0.92} />
        {/* Left straight half of pipe */}
        <line x1={212} y1={cy} x2={midX} y2={cy} stroke="#334155" strokeWidth="26" strokeLinecap="round" />
        <line x1={212} y1={cy} x2={midX} y2={cy} stroke="#0f172a" strokeWidth="18" strokeLinecap="round" />
        {/* Right bendable half of pipe */}
        <line x1={midX} y1={cy} x2={endX} y2={endY} stroke="#475569" strokeWidth="26" strokeLinecap="round" />
        <line x1={midX} y1={cy} x2={endX} y2={endY} stroke="#0f172a" strokeWidth="18" strokeLinecap="round" />
        {/* Joint collar */}
        <circle cx={midX} cy={cy} r="13" fill="#64748b" stroke="#0f172a" strokeWidth="1.5" />
        {/* Straight ray */}
        {ok ? (
          <LightRay x1={148} y1={cy - 20} x2={endX + 18} y2={endY - 2} color="#fef08a" width={2.6} animated midArrow />
        ) : (
          <>
            <LightRay x1={148} y1={cy - 18} x2={midX + 6} y2={cy} color="#fef08a" width={2.4} animated />
            <circle cx={midX + 6} cy={cy} r="5" fill="#fb7185" />
            <text x={midX + 6} y={cy + 28} textAnchor="middle" fill="#be123c" fontSize="10" fontWeight="700">Hits inner wall</text>
          </>
        )}
        <EyeGlyph x={endX + 34} y={endY} facing="left" scale={1.05} />
        <StatusPill
          x={526}
          y={cy + 36}
          text={ok ? 'Flame Visible' : 'Not Visible'}
          tone={ok ? 'emerald' : 'rose'}
          width={106}
        />
      </g>
    );
  };

  return (
    <LabCanvas showBench={false}>
      <OpticalDefs />
      <rect x="20" y="20" width="600" height="312" rx="16" fill="#f8fafc" stroke="#cbd5e1" />

      {preset === 'compare' ? (
        <>
          {renderPipeScene(126, 0, 'STRAIGHT PIPE (0°)')}
          <line x1="48" y1="186" x2="592" y2="186" stroke="#cbd5e1" strokeDasharray="6 6" />
          {renderPipeScene(262, 34, 'BENT PIPE (34°)')}
        </>
      ) : (
        <>
          <BenchSurface y={256} />
          {renderPipeScene(214, bend, null)}
          <StatusPill
            x={320}
            y={46}
            text={canSee ? `Bend ${bend}°: Straight Line of Sight — Flame Visible!` : `Bend ${bend}°: Opaque Wall Blocks Straight Rays`}
            tone={canSee ? 'emerald' : 'rose'}
            width={346}
          />
        </>
      )}
      <NoteFooter text="Activity 11.2: Light cannot bend around corners inside an opaque bent pipe." y={346} />
    </LabCanvas>
  );
}

/* S09 — Light Beam in Milky Water (Straight-line propagation via scattering) */
export function Sim09MilkyWater({ preset = 'milky', values = {} }) {
  const beamOn = preset !== 'off';
  const milk = values.milk ?? (preset === 'clear' ? 0 : preset === 'milky' ? 70 : 40);
  const k = milk / 100;

  // Deterministic suspended milk droplets
  const drops = Array.from({ length: 42 }, (_, i) => ({
    x: 204 + ((i * 53) % 256),
    y: 120 + ((i * 37) % 136),
    r: 1.4 + (i % 3) * 0.7,
  }));

  return (
    <LabCanvas showBench={false}>
      <OpticalDefs />
      <rect x="20" y="20" width="600" height="312" rx="16" fill="#0b1220" />
      <BenchSurface y={272} />

      <TorchGlyph x={118} y={190} on={beamOn} beamColor="#fef08a" />

      {/* Water tank */}
      <rect x="190" y="106" width="286" height="164" rx="8" fill="#bae6fd" fillOpacity={0.28 + k * 0.2} stroke="#93c5fd" strokeWidth="2.4" />
      {/* Water surface */}
      <path d="M 192 114 Q 260 108 333 114 T 474 114 L 474 268 L 192 268 Z" fill="#e0f2fe" fillOpacity={0.18 + k * 0.48} />

      {/* Milk droplets */}
      {k > 0.04 &&
        drops.map((d, idx) => (
          <circle key={idx} cx={d.x} cy={d.y} r={d.r} fill="#ffffff" opacity={0.15 + k * 0.55} />
        ))}

      {/* Beam through tank */}
      {beamOn && (
        <g>
          {/* Faint gap before tank */}
          <polygon points="128,176 192,179 192,201 128,204" fill="#fef08a" opacity="0.22" />
          {/* Beam inside tank: nearly invisible in pure water, glowing crisp straight shaft in milky water */}
          <polygon
            points="192,178 474,174 474,206 192,202"
            fill="#fef08a"
            opacity={0.05 + k * 0.72}
          />
          {k > 0.15 && (
            <LightRay x1={194} y1={190} x2={470} y2={190} color="#fef9c3" width={2.8} opacity={0.2 + k * 0.8} animated midArrow />
          )}
          {/* Scattered tiny spark dots along beam */}
          {k > 0.2 &&
            Array.from({ length: 14 }, (_, i) => (
              <circle key={`s${i}`} cx={208 + i * 19} cy={190 + ((i % 3) - 1) * 7} r={1.8} fill="#fef9c3" opacity={k * 0.9} className="c7s11-twinkle" />
            ))}
          {/* Exit spot on right screen */}
          <OpticalScreen x={540} y1={110} y2={268} tint="#f8fafc" label="Screen" />
          <ellipse cx={534} cy={190} rx="4" ry="18" fill="#fef08a" opacity={0.95} filter="url(#c11-blur-soft)" />
          <ellipse cx={534} cy={190} rx="2.5" ry="12" fill="#fef9c3" />
        </g>
      )}
      {!beamOn && <OpticalScreen x={540} y1={110} y2={268} tint="#e2e8f0" label="Screen" />}

      <StatusPill
        x={320}
        y={44}
        text={
          !beamOn
            ? 'Light Source OFF — No Beam in Tank'
            : k < 0.12
              ? 'Clear Water: Few Particles, Straight Path Barely Visible'
              : `Milky Water (${milk}%): Scattered Light Reveals Straight Beam!`
        }
        tone={!beamOn ? 'slate' : k < 0.12 ? 'sky' : 'amber'}
        width={376}
      />
      <NoteFooter text="Virtual scattering demo (no real laser): tiny droplets scatter light so we see its straight path." y={346} />
    </LabCanvas>
  );
}

/* S10 — Light Through Different Materials (Activity 11.3) */
const MATERIALS_S10 = {
  glass: { name: 'Clear Glass', kind: 'Transparent', pass: 'Most light passes clearly', alpha: 0.92, spread: 0, fill: '#bae6fd', fillOp: 0.35, tone: 'sky' },
  tracing: { name: 'Tracing Paper', kind: 'Translucent', pass: 'Some light passes, blurred', alpha: 0.45, spread: 24, fill: '#f1f5f9', fillOp: 0.72, tone: 'amber' },
  paper: { name: 'White Paper', kind: 'Translucent / Thin', pass: 'Weak diffused glow', alpha: 0.25, spread: 34, fill: '#ffffff', fillOp: 0.9, tone: 'amber' },
  cardboard: { name: 'Cardboard', kind: 'Opaque', pass: 'No light passes through', alpha: 0, spread: 0, fill: '#92400e', fillOp: 1, tone: 'rose' },
  cloth: { name: 'Thick Cloth', kind: 'Opaque', pass: 'Blocks almost all light', alpha: 0.04, spread: 14, fill: '#334155', fillOp: 0.96, tone: 'rose' },
};

export function Sim10MaterialsTest({ preset = 'glass' }) {
  const m = MATERIALS_S10[preset] || MATERIALS_S10.glass;

  return (
    <LabCanvas showBench={false}>
      <OpticalDefs />
      <rect x="20" y="20" width="600" height="312" rx="16" fill="#0f172a" />
      <BenchSurface y={248} />

      <TorchGlyph x={112} y={176} on beamColor="#fef08a" />

      {/* Incoming beam */}
      <polygon points="122,162 296,154 296,198 122,190" fill="#fef08a" opacity="0.34" />
      <LightRay x1={122} y1={176} x2={294} y2={176} color="#fef08a" width={2.8} animated midArrow />

      {/* Sample slab */}
      <rect x="296" y="102" width="18" height="146" rx="3" fill={m.fill} fillOpacity={m.fillOp} stroke="#e2e8f0" strokeWidth="1.6" />
      <text x="305" y="92" textAnchor="middle" fill="#e2e8f0" fontSize="11" fontWeight="700">{m.name}</text>

      {/* Outgoing beam */}
      {m.alpha > 0.02 && (
        <g>
          <polygon
            points={`314,154 514,${154 - m.spread} 514,${198 + m.spread} 314,198`}
            fill="#fef08a"
            opacity={m.alpha * 0.42}
          />
          {m.spread === 0 ? (
            <LightRay x1={314} y1={176} x2={514} y2={176} color="#fef08a" width={2.6} opacity={m.alpha} animated midArrow />
          ) : (
            <>
              <LightRay x1={314} y1={164} x2={512} y2={146 - m.spread * 0.4} color="#fef08a" width={1.8} opacity={m.alpha} dashed />
              <LightRay x1={314} y1={176} x2={512} y2={176} color="#fef08a" width={2.2} opacity={m.alpha} dashed />
              <LightRay x1={314} y1={188} x2={512} y2={206 + m.spread * 0.4} color="#fef08a" width={1.8} opacity={m.alpha} dashed />
            </>
          )}
        </g>
      )}

      {/* Screen */}
      <OpticalScreen x={520} y1={98} y2={244} tint="#f8fafc" label="Screen" />
      {m.alpha > 0.02 ? (
        <ellipse
          cx={514}
          cy={176}
          rx="4"
          ry={22 + m.spread * 0.75}
          fill="#fef08a"
          opacity={Math.min(0.95, m.alpha + 0.1)}
          filter="url(#c11-blur-soft)"
        />
      ) : (
        <rect x={511} y={142} width="6" height="68" rx="2" fill="#0f172a" />
      )}

      {/* Observation Table inside bottom strip */}
      <g transform="translate(56, 268)">
        <rect x="0" y="0" width="528" height="48" rx="8" fill="#1e293b" stroke="#334155" />
        <text x="16" y="18" fill="#94a3b8" fontSize="9.5" fontWeight="700">MATERIAL</text>
        <text x="16" y="36" fill="#f8fafc" fontSize="11.5" fontWeight="700">{m.name}</text>
        <line x1="156" y1="6" x2="156" y2="42" stroke="#334155" />
        <text x="172" y="18" fill="#94a3b8" fontSize="9.5" fontWeight="700">TYPE</text>
        <text x="172" y="36" fill="#38bdf8" fontSize="11.5" fontWeight="700">{m.kind}</text>
        <line x1="306" y1="6" x2="306" y2="42" stroke="#334155" />
        <text x="322" y="18" fill="#94a3b8" fontSize="9.5" fontWeight="700">OBSERVATION</text>
        <text x="322" y="36" fill="#fde047" fontSize="11.5" fontWeight="700">{m.pass}</text>
      </g>

      <StatusPill x={320} y={42} text={`${m.name} → ${m.kind}`} tone={m.tone} width={250} />
      <NoteFooter text="Activity 11.3: Even clear glass reflects a tiny bit of light — it does not transmit 100%." y={346} />
    </LabCanvas>
  );
}

/* S11 — Shadow Formation Explorer (Activity 11.4) */
export function Sim11ShadowFormation({ preset = 'all' }) {
  const hasTorch = preset !== 'noTorch';
  const hasObject = preset !== 'noObject';
  const hasScreen = preset !== 'noScreen';

  return (
    <LabCanvas showBench={false}>
      <OpticalDefs />
      <rect x="20" y="20" width="600" height="312" rx="16" fill={hasTorch ? '#1e293b' : '#020617'} />
      <BenchSurface y={272} />

      <TorchGlyph x={112} y={190} on={hasTorch} beamColor="#fef08a" />

      {/* Light cone when torch ON */}
      {hasTorch && (
        hasObject ? (
          <g>
            {/* Full lit cone up to screen or right edge */}
            <polygon points={`122,175 ${hasScreen ? 496 : 600},${hasScreen ? 90 : 72} ${hasScreen ? 496 : 600},${hasScreen ? 268 : 292} 122,205`} fill="#fef08a" opacity="0.16" />
            {/* Dark shadow cone behind ball */}
            <polygon points={`300,162 ${hasScreen ? 496 : 600},${hasScreen ? 136 : 124} ${hasScreen ? 496 : 600},${hasScreen ? 244 : 258} 300,218`} fill="#020617" opacity="0.72" />
            <LightRay x1={122} y1={182} x2={hasScreen ? 496 : 596} y2={hasScreen ? 136 : 124} color="#fde047" width={1.8} dashed />
            <LightRay x1={122} y1={198} x2={hasScreen ? 496 : 596} y2={hasScreen ? 244 : 258} color="#fde047" width={1.8} dashed />
          </g>
        ) : (
          <polygon points={`122,175 ${hasScreen ? 496 : 600},92 ${hasScreen ? 496 : 600},268 122,205`} fill="#fef08a" opacity="0.28" />
        )
      )}

      {/* Opaque ball */}
      {hasObject ? (
        <g>
          <rect x="294" y="218" width="12" height="54" rx="2" fill="#64748b" />
          <circle cx="300" cy="190" r="28" fill="#ea580c" stroke="#0f172a" strokeWidth="1.6" />
          <circle cx="290" cy="180" r="7" fill="#fdba74" opacity="0.55" />
          <text x="300" y="150" textAnchor="middle" fill="#e2e8f0" fontSize="10.5" fontWeight="700">Opaque Ball</text>
        </g>
      ) : (
        <text x="300" y="196" textAnchor="middle" fill="#64748b" fontSize="11" fontWeight="700" fontStyle="italic">(No object)</text>
      )}

      {/* Screen */}
      {hasScreen ? (
        <g>
          <OpticalScreen x={502} y1={90} y2={268} tint={hasTorch ? '#fef9c3' : '#334155'} label="Screen" />
          {hasTorch && hasObject && (
            <rect x={496} y={136} width="12" height="108" rx="3" fill="#0f172a" />
          )}
        </g>
      ) : (
        <text x="502" y="182" textAnchor="middle" fill="#64748b" fontSize="11" fontWeight="700" fontStyle="italic">(No screen)</text>
      )}

      {/* 3 checklist badges */}
      <g transform="translate(88, 294)">
        {[
          { label: '1. Light Source', ok: hasTorch, x: 0 },
          { label: '2. Opaque Object', ok: hasObject, x: 162 },
          { label: '3. Screen', ok: hasScreen, x: 332 },
        ].map((item) => (
          <g key={item.label} transform={`translate(${item.x}, 0)`}>
            <rect x="0" y="0" width="136" height="24" rx="12" fill={item.ok ? '#064e3b' : '#4c0519'} stroke={item.ok ? '#10b981' : '#f43f5e'} />
            <text x="68" y="16" textAnchor="middle" fill="#f8fafc" fontSize="10.5" fontWeight="700">
              {item.ok ? '✓ ' : '✗ '}{item.label}
            </text>
          </g>
        ))}
      </g>

      <StatusPill
        x={320}
        y={42}
        text={
          preset === 'all'
            ? 'All 3 Present → Dark Shadow Forms on Screen!'
            : preset === 'noTorch'
              ? 'No Light → Everything Is Dark, No Shadow'
              : preset === 'noObject'
                ? 'Nothing Blocks Light → Entire Screen Lit'
                : 'No Screen → Shadow Cannot Be Caught Clearly'
        }
        tone={preset === 'all' ? 'emerald' : 'amber'}
        width={340}
      />
      <NoteFooter text="Activity 11.4: A shadow needs a light source, an object to block it, and a surface (screen)." y={346} />
    </LabCanvas>
  );
}

/* S12 — Dark and Faint Shadows */
export function Sim12DarkFaintShadows({ preset = 'opaque' }) {
  const samples = {
    opaque: { title: 'Opaque (Cardboard)', matFill: '#92400e', matOp: 1, shadowOp: 0.94, label: 'Dark Sharp Shadow', tone: 'rose' },
    translucent: { title: 'Translucent (Tracing Paper)', matFill: '#cbd5e1', matOp: 0.65, shadowOp: 0.42, label: 'Faint Soft Shadow', tone: 'amber' },
    transparent: { title: 'Transparent (Clear Glass)', matFill: '#bae6fd', matOp: 0.35, shadowOp: 0.14, label: 'Very Faint Edge Shadow', tone: 'sky' },
  };

  const renderRow = (cy, cfg) => (
    <g>
      <TorchGlyph x={108} y={cy} on scale={0.72} />
      <polygon points={`116,${cy - 10} 494,${cy - 32} 494,${cy + 32} 116,${cy + 10}`} fill="#fef08a" opacity="0.18" />
      <rect x="284" y={cy - 28} width="14" height="56" rx="3" fill={cfg.matFill} fillOpacity={cfg.matOp} stroke="#e2e8f0" strokeWidth="1.2" />
      <OpticalScreen x={500} y1={cy - 36} y2={cy + 36} tint="#fef9c3" label={null} />
      {/* Shadow band */}
      <rect x={494} y={cy - 24} width="12" height="48" rx="2" fill="#0f172a" opacity={cfg.shadowOp} />
      <text x="320" y={cy - 38} textAnchor="middle" fill="#e2e8f0" fontSize="10.5" fontWeight="700">{cfg.title}</text>
      <text x="556" y={cy + 4} textAnchor="middle" fill="#fde047" fontSize="9.5" fontWeight="700">{cfg.label.split(' ')[0]}</text>
    </g>
  );

  return (
    <LabCanvas showBench={false}>
      <OpticalDefs />
      <rect x="20" y="20" width="600" height="312" rx="16" fill="#0f172a" />

      {preset === 'compare' ? (
        <>
          {renderRow(106, samples.opaque)}
          {renderRow(196, samples.translucent)}
          {renderRow(284, samples.transparent)}
          <StatusPill x={320} y={40} text="Comparing Shadow Darkness Across Materials" tone="teal" width={296} />
        </>
      ) : (() => {
        const s = samples[preset] || samples.opaque;
        return (
          <>
            <BenchSurface y={272} />
            <TorchGlyph x={118} y={188} on />
            <polygon points="128,172 496,102 496,266 128,204" fill="#fef08a" opacity="0.24" />
            <rect x="292" y="138" width="22" height="100" rx="4" fill={s.matFill} fillOpacity={s.matOp} stroke="#e2e8f0" strokeWidth="1.8" />
            <text x="303" y="126" textAnchor="middle" fill="#f8fafc" fontSize="11" fontWeight="700">{s.title}</text>
            <OpticalScreen x={502} y1={96} y2={266} tint="#fef9c3" label="Screen" />
            <rect x={496} y={128} width="12" height="120" rx="2" fill="#0f172a" opacity={s.shadowOp} />
            <StatusPill x={320} y={44} text={`${s.title} → ${s.label}`} tone={s.tone} width={340} />
          </>
        );
      })()}
      <NoteFooter text="Opaque objects form dark shadows; translucent form faint shadows; clear glass can still cast a very faint shadow." y={346} />
    </LabCanvas>
  );
}
