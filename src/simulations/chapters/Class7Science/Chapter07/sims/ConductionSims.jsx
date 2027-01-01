// Class 7 Science Chapter 7 — Conduction & Insulation Sims (S01–S08)
import {
  LabCanvas,
  StatusPill,
  NoteFooter,
  HeatArrow,
  WavyRay,
  CandleGlyph,
  SimpleSun,
  TempLegend,
} from './HeatPrimitives';
import ScenePhoto from '../../shared/ScenePhoto';
import { SCENE_PHOTOS } from '../../shared/scenePhotos';

/* S01 — Heat Around Us */
export function Sim01HeatAroundUs({ preset = 'sun' }) {
  return (
    <LabCanvas showBench={preset !== 'sun'}>
      {preset === 'sun' && (
        <g>
          <rect x="30" y="20" width="580" height="298" rx="16" fill="#eff6ff" stroke="#bfdbfe" />
          <SimpleSun x={125} y={96} r={34} />
          <text x="125" y="156" textAnchor="middle" fill="#b45309" fontSize="12" fontWeight="700">Heat Source: Sun</text>
          <WavyRay x1={174} y1={110} x2={410} y2={198} color="#ea580c" amp={5} cycles={6} strokeWidth={2.6} />
          <WavyRay x1={170} y1={126} x2={398} y2={228} color="#f97316" amp={4} cycles={6} strokeWidth={2.2} />
          <WavyRay x1={182} y1={94} x2={428} y2={174} color="#f59e0b" amp={4} cycles={6} strokeWidth={2.2} />
          {/* Earth + plant/ground */}
          <rect x="392" y="220" width="180" height="72" rx="14" fill="#d9f99d" stroke="#65a30d" strokeWidth="1.5" />
          <circle cx="480" cy="184" r="36" fill="#38bdf8" stroke="#0284c7" strokeWidth="1.5" />
          <path d="M 462 174 Q 478 160 492 172 Q 500 186 484 196 Q 466 194 462 174 Z" fill="#22c55e" />
          <text x="480" y="256" textAnchor="middle" fill="#166534" fontSize="12" fontWeight="700">Receiver: Earth</text>
          <text x="480" y="274" textAnchor="middle" fill="#3f6212" fontSize="10.5">Warms land, air &amp; water</text>
          <StatusPill x={320} y={44} text="Warm Source → Cooler Receiver" tone="orange" width={240} />
        </g>
      )}

      {preset === 'fireplace' && (
        <g>
          <ScenePhoto src={SCENE_PHOTOS.fireplace} x={48} y={136} w={184} h={184} />
          <text x="140" y="122" textAnchor="middle" fill="#b45309" fontSize="12" fontWeight="700">Heat Source: Fireplace</text>
          {/* Rays */}
          <WavyRay x1={236} y1={222} x2={394} y2={206} color="#ea580c" amp={4} cycles={5} />
          <WavyRay x1={238} y1={246} x2={392} y2={240} color="#f97316" amp={4} cycles={5} />
          <WavyRay x1={236} y1={270} x2={392} y2={268} color="#f59e0b" amp={3.5} cycles={5} />
          {/* Seated person */}
          <circle cx="458" cy="176" r="22" fill="#fed7aa" stroke="#9a3412" strokeWidth="1.4" />
          <path d="M 432 204 Q 458 196 484 204 L 490 264 L 426 264 Z" fill="#0f766e" stroke="#115e59" strokeWidth="1.4" />
          <line x1="432" y1="224" x2="404" y2="238" stroke="#0f766e" strokeWidth="10" strokeLinecap="round" />
          <circle cx="400" cy="240" r="6" fill="#fed7aa" />
          <rect x="424" y="264" width="68" height="14" rx="5" fill="#78350f" />
          <line x1="436" y1="278" x2="436" y2="322" stroke="#78350f" strokeWidth="6" />
          <line x1="480" y1="278" x2="480" y2="322" stroke="#78350f" strokeWidth="6" />
          <text x="458" y="138" textAnchor="middle" fill="#0f766e" fontSize="12" fontWeight="700">Receiver: Person</text>
          <StatusPill x={320} y={44} text="Warm Fireplace → Cooler Hands & Body" tone="orange" width={264} />
        </g>
      )}

      {preset === 'pan' && (
        <g>
          {/* Stove flame */}
          <rect x="210" y="286" width="170" height="36" rx="8" fill="#475569" stroke="#334155" strokeWidth="1.5" />
          <rect x="242" y="274" width="106" height="12" rx="4" fill="#1e293b" />
          {[258, 278, 295, 312, 330].map((fx) => (
            <path key={fx} d={`M ${fx - 6} 274 Q ${fx} 246 ${fx + 6} 274 Z`} fill="#3b82f6" className="c7s7-pulse" />
          ))}
          <text x="295" y="309" textAnchor="middle" fill="#f8fafc" fontSize="11.5" fontWeight="700">Heat Source: Stove Flame</text>
          {/* Pan + water */}
          <path d="M 218 202 L 228 250 Q 295 256 362 250 L 372 202 Z" fill="#64748b" stroke="#334155" strokeWidth="2" />
          <rect x="228" y="218" width="134" height="28" rx="4" fill="#38bdf8" opacity="0.82" />
          <rect x="370" y="206" width="104" height="12" rx="6" fill="#78350f" stroke="#451a03" strokeWidth="1.5" />
          <HeatArrow x1={265} y1={268} x2={265} y2={228} color="#ea580c" strokeWidth={2.8} />
          <HeatArrow x1={295} y1={268} x2={295} y2={224} color="#ea580c" strokeWidth={2.8} />
          <HeatArrow x1={325} y1={268} x2={325} y2={228} color="#ea580c" strokeWidth={2.8} />
          <text x="295" y="180" textAnchor="middle" fill="#0369a1" fontSize="12" fontWeight="700">Receiver: Pan &amp; Water</text>
          {/* Rising steam */}
          <path d="M 268 196 Q 260 176 268 158" fill="none" stroke="#94a3b8" strokeWidth="2" className="c7s7-rise-1" />
          <path d="M 322 196 Q 330 174 322 156" fill="none" stroke="#94a3b8" strokeWidth="2" className="c7s7-rise-2" />
          <StatusPill x={320} y={44} text="Hot Flame → Pan Base → Water" tone="orange" width={236} />
        </g>
      )}
      <NoteFooter text="Heat always flows naturally from a warmer region to a cooler region." />
    </LabCanvas>
  );
}

/* S02 — Falling Pins Experiment (Activity 7.1) */
export function Sim02FallingPins({ preset = 'start' }) {
  const stageMap = { start: 0, s1: 1, s2: 2, s3: 3, s4: 4 };
  const stage = stageMap[preset] ?? 0;
  const pins = [
    { label: 'I', x: 245, step: 1 },
    { label: 'II', x: 315, step: 2 },
    { label: 'III', x: 385, step: 3 },
    { label: 'IV', x: 455, step: 4 },
  ];
  const heatReach = stage === 0 ? 0 : 120 + stage * 92;

  return (
    <LabCanvas>
      <defs>
        <linearGradient id="c7s7-strip-heat" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor={stage > 0 ? '#ef4444' : '#94a3b8'} />
          <stop offset={`${Math.min(100, (heatReach / 380) * 100)}%`} stopColor={stage > 0 ? '#fb923c' : '#94a3b8'} />
          <stop offset={`${Math.min(100, (heatReach / 380) * 100 + 18)}%`} stopColor="#94a3b8" />
          <stop offset="100%" stopColor="#94a3b8" />
        </linearGradient>
      </defs>
      <TempLegend x={516} y={24} />
      {/* Clamp stand */}
      <rect x="498" y="302" width="84" height="20" rx="4" fill="#334155" />
      <rect x="534" y="102" width="12" height="202" fill="#475569" />
      <rect x="512" y="148" width="38" height="20" rx="3" fill="#1e293b" />
      {/* Metal strip */}
      <rect x="130" y="150" width="390" height="16" rx="3" fill="url(#c7s7-strip-heat)" stroke="#475569" strokeWidth="1.5" />
      <text x="325" y="138" textAnchor="middle" fill="#334155" fontSize="11.5" fontWeight="700">Metal strip (e.g. aluminium or iron)</text>

      {stage > 0 && (
        <HeatArrow x1={155} y1={118} x2={Math.min(480, 155 + stage * 78)} y2={118} color="#ea580c" label="Heat travels along strip" />
      )}

      {/* Candle */}
      <CandleGlyph x={160} y={322} h={124} lit={stage > 0} scale={0.9} />
      <text x="160" y="337" textAnchor="middle" fill="#92400e" fontSize="10.5" fontWeight="700">Candle</text>

      {/* Wax & Pins */}
      {pins.map((p) => {
        const fallen = stage >= p.step;
        return (
          <g key={p.label}>
            {/* Wax blob */}
            <ellipse
              cx={p.x}
              cy={167}
              rx={fallen ? 9 : 7}
              ry={fallen ? 2.5 : 5}
              fill={fallen ? '#fcd34d' : '#fef3c7'}
              stroke="#d97706"
              strokeWidth="1"
            />
            {!fallen ? (
              <g transform={`translate(${p.x}, 171)`}>
                <line x1="0" y1="0" x2="0" y2="34" stroke="#1e293b" strokeWidth="2.5" />
                <circle cx="0" cy="36" r="4" fill="#e11d48" />
                <text x="0" y="54" textAnchor="middle" fill="#1e293b" fontSize="11.5" fontWeight="700">{p.label}</text>
              </g>
            ) : (
              <g transform={`translate(${p.x}, 316) rotate(82)`}>
                <line x1="0" y1="-16" x2="0" y2="16" stroke="#1e293b" strokeWidth="2.5" />
                <circle cx="0" cy="18" r="4" fill="#e11d48" />
              </g>
            )}
            {fallen && (
              <text x={p.x} y="302" textAnchor="middle" fill="#64748b" fontSize="10.5" fontWeight="700">Pin {p.label} fell</text>
            )}
          </g>
        );
      })}

      <StatusPill
        x={280}
        y={44}
        text={
          stage === 0
            ? 'Ready: Candle Off'
            : stage === 4
              ? 'Order: I → II → III → IV'
              : `Heating: Pin ${pins[stage - 1].label} Wax Melts`
        }
        tone={stage === 0 ? 'slate' : 'orange'}
        width={220}
      />
      <NoteFooter text="Activity 7.1: Wax melts nearest the flame first, so pins fall in order (illustrative timing)." />
    </LabCanvas>
  );
}

/* S03 — Heat Transfer Between Particles */
export function Sim03ParticleConduction({ preset = 'off' }) {
  const cols = 10;
  const rows = 3;
  const heatedCols = preset === 'off' ? 0 : preset === 'heating' ? 4 : 10;

  return (
    <LabCanvas>
      <rect x="78" y="114" width="484" height="146" rx="14" fill="#f8fafc" stroke="#94a3b8" strokeWidth="2" />
      <text x="320" y="96" textAnchor="middle" fill="#334155" fontSize="12" fontWeight="700">Zoomed View: Solid Rod Particles (Fixed Positions)</text>

      {/* Heater coil on left */}
      <rect x="34" y="128" width="42" height="118" rx="8" fill={preset === 'off' ? '#64748b' : '#ef4444'} stroke="#334155" strokeWidth="1.5" />
      <text x="55" y="191" textAnchor="middle" fill="#fff" fontSize="10" fontWeight="700" transform="rotate(-90 55 191)">
        {preset === 'off' ? 'OFF' : 'HEATER'}
      </text>

      {/* Grid of vibrating particles */}
      {Array.from({ length: rows }).map((_, r) =>
        Array.from({ length: cols }).map((__, c) => {
          const cx = 112 + c * 46;
          const cy = 148 + r * 40;
          const warmFactor = heatedCols === 0 ? 0 : Math.max(0, 1 - c / heatedCols);
          const fill = warmFactor > 0.66 ? '#ef4444' : warmFactor > 0.33 ? '#f97316' : warmFactor > 0 ? '#fbbf24' : '#38bdf8';
          const cls = warmFactor > 0.66 ? 'c7s7-vib-fast' : warmFactor > 0.33 ? 'c7s7-vib-med' : warmFactor > 0 ? 'c7s7-vib-slow' : '';
          return (
            <g key={`${r}-${c}`}>
              <circle cx={cx} cy={cy} r="13" fill={fill} opacity="0.16" />
              <circle cx={cx} cy={cy} r="10.5" fill={fill} stroke="#1e293b" strokeWidth="1.2" className={cls} />
            </g>
          );
        }),
      )}

      {preset !== 'off' && (
        <HeatArrow
          x1={108}
          y1={286}
          x2={preset === 'heating' ? 310 : 532}
          y2={286}
          color="#ea580c"
          label="Energy passes neighbour to neighbour"
        />
      )}

      <StatusPill
        x={320}
        y={42}
        text={preset === 'off' ? 'All Particles Cool & Steady' : preset === 'heating' ? 'Left Particles Vibrate Faster' : 'Vibration Passes Across Solid'}
        tone={preset === 'off' ? 'sky' : 'orange'}
        width={248}
      />
      <NoteFooter text="Schematic model: particles vibrate around fixed spots and do NOT travel along the solid." />
    </LabCanvas>
  );
}

/* S04 — Thermal Conductivity Testing Lab */
export function Sim04ConductivityLab({ preset = 'metal' }) {
  const mats = [
    { id: 'metal', name: 'Metal', color: '#94a3b8', heatColor: '#ef4444', reach: 330, speed: 'Fast (Good Conductor)', wax: 'Melts quickly' },
    { id: 'glass', name: 'Glass', color: '#bae6fd', heatColor: '#fb923c', reach: 130, speed: 'Slow (Poor Conductor)', wax: 'Softens slowly' },
    { id: 'wood', name: 'Wood', color: '#d6a477', heatColor: '#fbbf24', reach: 68, speed: 'Very Slow (Insulator)', wax: 'Barely warms' },
  ];
  const shown = preset === 'compare' ? mats : mats.filter((m) => m.id === preset);

  return (
    <LabCanvas>
      <text x="320" y="34" textAnchor="middle" fill="#334155" fontSize="13" fontWeight="700">
        Equal Heat Applied at Left End (Illustrative Comparison)
      </text>
      {shown.map((m, i) => {
        const y = shown.length === 1 ? 156 : 92 + i * 82;
        return (
          <g key={m.id}>
            {/* Heat source block */}
            <rect x="74" y={y - 16} width="32" height="54" rx="6" fill="#ef4444" stroke="#991b1b" strokeWidth="1.5" />
            <text x="90" y={y + 15} textAnchor="middle" fill="#fff" fontSize="9.5" fontWeight="700">HOT</text>
            {/* Strip */}
            <rect x="108" y={y} width="360" height="22" rx="4" fill={m.color} stroke="#475569" strokeWidth="1.5" />
            {/* Heat spread overlay */}
            <rect x="108" y={y + 1} width={m.reach} height="20" rx="3" fill={m.heatColor} opacity="0.62" />
            <HeatArrow x1={122} y1={y - 12} x2={122 + m.reach - 26} y2={y - 12} color={m.heatColor} strokeWidth={2.5} />
            {/* Wax marker at far end */}
            <circle cx="446" cy={y + 24} r={m.id === 'metal' ? 4 : 6.5} fill="#fef08a" stroke="#ca8a04" strokeWidth="1.2" />
            {/* Label */}
            <text x="486" y={y + 8} fill="#0f172a" fontSize="12" fontWeight="700">{m.name}</text>
            <text x="486" y={y + 24} fill="#475569" fontSize="10">{m.wax}</text>
            <text x="288" y={y + 42} textAnchor="middle" fill="#334155" fontSize="10.5" fontWeight="600">{m.speed}</text>
          </g>
        );
      })}
      <NoteFooter text="Insulators do not stop heat completely—they conduct heat much more slowly than metals." />
    </LabCanvas>
  );
}

/* S05 — Design a Cooking Pan */
export function Sim05CookingPan({ preset = 'mw' }) {
  const configs = {
    mw: { body: 'metal', handle: 'wood', bodyColor: '#64748b', handleColor: '#b45309', bodyTemp: 'Hot (Good!)', handleTemp: 'Cool (Safe!)', tone: 'emerald', pill: 'Best Design: Heats Food, Safe Handle' },
    mm: { body: 'metal', handle: 'metal', bodyColor: '#64748b', handleColor: '#94a3b8', bodyTemp: 'Hot (Good!)', handleTemp: 'Gets Hot (Unsafe)', tone: 'rose', pill: 'Caution: Metal Handle Gets Hot' },
    ww: { body: 'wood', handle: 'wood', bodyColor: '#b45309', handleColor: '#b45309', bodyTemp: 'Slow Heating', handleTemp: 'Cool (Safe)', tone: 'amber', pill: 'Poor Choice: Wood Conducts Heat Poorly' },
  };
  const cfg = configs[preset] || configs.mw;

  return (
    <LabCanvas>
      {/* Burner */}
      <rect x="170" y="274" width="210" height="48" rx="8" fill="#334155" />
      {[210, 240, 275, 310, 340].map((fx) => (
        <path key={fx} d={`M ${fx - 8} 274 Q ${fx} 240 ${fx + 8} 274 Z`} fill="#f97316" className="c7s7-pulse" />
      ))}

      {/* Pan body */}
      <path d="M 164 176 L 178 248 Q 275 256 372 248 L 386 176 Z" fill={cfg.bodyColor} stroke="#1e293b" strokeWidth="2.2" />
      {/* Food / water */}
      <rect x="178" y="198" width="194" height="42" rx="6" fill={cfg.body === 'metal' ? '#38bdf8' : '#cbd5e1'} opacity="0.88" />
      {cfg.body === 'metal' && (
        <>
          <HeatArrow x1={230} y1={256} x2={230} y2={208} color="#ea580c" strokeWidth={2.6} />
          <HeatArrow x1={275} y1={256} x2={275} y2={204} color="#ea580c" strokeWidth={2.6} />
          <HeatArrow x1={320} y1={256} x2={320} y2={208} color="#ea580c" strokeWidth={2.6} />
        </>
      )}

      {/* Handle */}
      <rect x="384" y="182" width="150" height="20" rx="10" fill={cfg.handleColor} stroke="#1e293b" strokeWidth="2" />
      {cfg.handle === 'metal' && (
        <HeatArrow x1={392} y1={192} x2={514} y2={192} color="#ef4444" strokeWidth={3} label="Heat conducts to hand" ly={172} />
      )}
      {cfg.handle === 'wood' && (
        <text x="459" y="170" textAnchor="middle" fill="#166534" fontSize="11" fontWeight="700">Wood slows heat</text>
      )}

      {/* Labels */}
      <StatusPill x={275} y={132} text={`Body: ${cfg.bodyTemp}`} tone={cfg.body === 'metal' ? 'orange' : 'amber'} width={156} />
      <StatusPill x={464} y={232} text={`Handle: ${cfg.handleTemp}`} tone={cfg.handle === 'wood' ? 'emerald' : 'rose'} width={174} />
      <StatusPill x={320} y={44} text={cfg.pill} tone={cfg.tone} width={274} />
      <NoteFooter text="Good cooking pans use a conducting metal body and an insulating wooden or plastic handle." />
    </LabCanvas>
  );
}

/* S06 — Keep Your Tea Warm */
export function Sim06TeaWarm({ preset = 'compare' }) {
  const cups = [
    { id: 'metal', label: 'Metal Cup', fill: '#cbd5e1', stroke: '#475569', note: 'Cools fastest', curve: 'M 140 120 Q 220 205 500 254', color: '#0284c7' },
    { id: 'porcelain', label: 'Porcelain Cup', fill: '#f8fafc', stroke: '#94a3b8', note: 'Poor conductor — tea stays warm longer', curve: 'M 140 120 Q 305 152 500 194', color: '#d97706' },
    { id: 'clay', label: 'Clay Cup', fill: '#d6a477', stroke: '#92400e', note: 'Poor conductor — tea stays warm longer', curve: 'M 140 120 Q 305 152 500 194', color: '#059669' },
  ];
  const single = cups.find((c) => c.id === preset);

  return (
    <LabCanvas showBench={preset !== 'compare'}>
      {preset !== 'compare' && single && (
        <g>
          {/* Large single cup */}
          <path d="M 236 146 L 250 282 Q 320 296 390 282 L 404 146 Z" fill={single.fill} stroke={single.stroke} strokeWidth="2.5" />
          <ellipse cx="320" cy="146" rx="84" ry="18" fill="#78350f" stroke={single.stroke} strokeWidth="2" />
          <path d="M 400 178 Q 444 182 436 232 Q 428 260 392 254" fill="none" stroke={single.stroke} strokeWidth="10" strokeLinecap="round" />
          {/* Heat loss arrows */}
          <HeatArrow x1={230} y1={214} x2={166} y2={214} color={single.id === 'metal' ? '#ef4444' : '#f59e0b'} strokeWidth={single.id === 'metal' ? 3.5 : 2} />
          <HeatArrow x1={414} y1={214} x2={478} y2={214} color={single.id === 'metal' ? '#ef4444' : '#f59e0b'} strokeWidth={single.id === 'metal' ? 3.5 : 2} />
          <path d="M 294 128 Q 286 104 294 84" fill="none" stroke="#94a3b8" strokeWidth="2.4" className="c7s7-rise-1" />
          <path d="M 326 124 Q 334 100 326 80" fill="none" stroke="#94a3b8" strokeWidth="2.4" className="c7s7-rise-2" />
          <StatusPill x={320} y={44} text={`${single.label}: ${single.note}`} tone={single.id === 'clay' ? 'emerald' : single.id === 'metal' ? 'sky' : 'amber'} width={250} />
        </g>
      )}

      {preset === 'compare' && (
        <g>
          <text x="320" y="38" textAnchor="middle" fill="#334155" fontSize="13" fontWeight="700">Illustrative Qualitative Cooling Curves</text>
          {/* Axes */}
          <line x1="140" y1="86" x2="140" y2="278" stroke="#334155" strokeWidth="2" />
          <line x1="140" y1="278" x2="520" y2="278" stroke="#334155" strokeWidth="2" />
          <text x="122" y="102" textAnchor="end" fill="#dc2626" fontSize="10.5" fontWeight="700">Hot</text>
          <text x="122" y="274" textAnchor="end" fill="#0284c7" fontSize="10.5" fontWeight="700">Cool</text>
          <text x="330" y="302" textAnchor="middle" fill="#334155" fontSize="11" fontWeight="700">Time → (Illustrative)</text>
          {cups.map((c) => (
            <g key={c.id}>
              <path d={c.curve} fill="none" stroke={c.color} strokeWidth="3.2" strokeLinecap="round" />
              <text x="508" y={c.id === 'metal' ? 258 : c.id === 'porcelain' ? 186 : 208} fill={c.color} fontSize="10.5" fontWeight="700">
                {c.label}
              </text>
            </g>
          ))}
        </g>
      )}
      <NoteFooter text="Illustrative matched cups; real cooling also depends on cup shape, thickness, and air flow." />
    </LabCanvas>
  );
}

/* S07 — Why Woollen Clothes Keep Us Warm */
export function Sim07WoollenClothes({ preset = 'bare' }) {
  return (
    <LabCanvas showBench={false}>
      {preset !== 'zoom' ? (
        <g>
          {preset === 'wool' ? (
            <ScenePhoto src={SCENE_PHOTOS.woolSweater} x={214} y={68} w={212} h={196} />
          ) : (
            <>
              <circle cx="320" cy="96" r="28" fill="#fed7aa" stroke="#9a3412" strokeWidth="1.6" />
              <rect x="272" y="132" width="96" height="148" rx="34" fill="#fdba74" stroke="#9a3412" strokeWidth="1.6" />
              <text x="320" y="210" textAnchor="middle" fill="#7c2d12" fontSize="12" fontWeight="700">Warm Body</text>
            </>
          )}

          {preset === 'wool' && (
            <g>
              <rect x="256" y="124" width="128" height="164" rx="40" fill="none" stroke="#0f766e" strokeWidth="18" strokeDasharray="8 4" />
              {/* Trapped air dots */}
              {[260, 282, 358, 380].map((ax, i) => (
                <circle key={ax} cx={ax} cy={166 + (i % 2) * 44} r="4.5" fill="#bae6fd" stroke="#0284c7" strokeWidth="1" />
              ))}
              <text x="456" y="162" fill="#0f766e" fontSize="11.5" fontWeight="700">Wool fibres</text>
              <text x="456" y="178" fill="#0284c7" fontSize="11" fontWeight="600">+ Trapped air</text>
            </g>
          )}

          {/* Heat loss arrows */}
          <HeatArrow x1={256} y1={182} x2={preset === 'wool' ? 212 : 164} y2={182} color="#ef4444" strokeWidth={preset === 'wool' ? 1.8 : 3.2} />
          <HeatArrow x1={256} y1={226} x2={preset === 'wool' ? 212 : 164} y2={226} color="#ef4444" strokeWidth={preset === 'wool' ? 1.8 : 3.2} />
          <HeatArrow x1={384} y1={182} x2={preset === 'wool' ? 428 : 476} y2={182} color="#ef4444" strokeWidth={preset === 'wool' ? 1.8 : 3.2} />
          <StatusPill
            x={320}
            y={38}
            text={preset === 'wool' ? 'Trapped Air Slows Body Heat Loss' : 'Body Heat Escapes Quickly'}
            tone={preset === 'wool' ? 'teal' : 'rose'}
            width={256}
          />
        </g>
      ) : (
        <g>
          <text x="320" y="38" textAnchor="middle" fill="#0f766e" fontSize="13" fontWeight="700">Zoomed View: Air Trapped Between Wool Fibres</text>
          <rect x="90" y="66" width="460" height="238" rx="18" fill="#f0f9ff" stroke="#0284c7" strokeWidth="1.8" />
          {/* Warm skin bar */}
          <rect x="90" y="256" width="460" height="48" rx="0" fill="#fed7aa" />
          <text x="320" y="285" textAnchor="middle" fill="#9a3412" fontSize="12" fontWeight="700">Warm Skin</text>
          {/* Wool fibres criss-cross */}
          {[
            'M 100 130 Q 220 96 340 142 Q 460 184 540 120',
            'M 100 182 Q 240 218 360 162 Q 460 122 540 188',
            'M 100 226 Q 210 174 330 222 Q 450 250 540 206',
          ].map((d, i) => (
            <path key={i} d={d} fill="none" stroke="#0f766e" strokeWidth="8" strokeLinecap="round" opacity="0.88" />
          ))}
          {/* Air pockets */}
          {[[180, 152], [280, 178], [390, 154], [470, 198], [220, 210], [340, 206]].map(([cx, cy], i) => (
            <g key={i}>
              <circle cx={cx} cy={cy} r="14" fill="#e0f2fe" stroke="#0284c7" strokeDasharray="3 2" />
              <text x={cx} y={cy + 4} textAnchor="middle" fill="#0369a1" fontSize="8.5" fontWeight="700">air</text>
            </g>
          ))}
          <text x="320" y="88" textAnchor="middle" fill="#334155" fontSize="11" fontWeight="700">Cool Outside Air</text>
        </g>
      )}
      <NoteFooter text="Wool does NOT generate heat—it traps air, which is a poor conductor of heat." />
    </LabCanvas>
  );
}

/* S08 — One Blanket vs Two Blankets */
export function Sim08Blankets({ preset = 'one' }) {
  return (
    <LabCanvas showBench={false}>
      <text x="320" y="38" textAnchor="middle" fill="#334155" fontSize="13" fontWeight="700">
        {preset === 'one' ? 'Single Thick Blanket' : 'Two Thin Blankets + Trapped Air Layer'}
      </text>
      {/* Cool outside */}
      <rect x="64" y="64" width="512" height="236" rx="16" fill="#eff6ff" stroke="#cbd5e1" />
      <text x="320" y="88" textAnchor="middle" fill="#0369a1" fontSize="11.5" fontWeight="700">Cool Room Air</text>

      {/* Blanket layer(s) */}
      {preset === 'one' ? (
        <rect x="112" y="160" width="416" height="58" rx="12" fill="#0f766e" opacity="0.86" stroke="#115e59" strokeWidth="2" />
      ) : (
        <g>
          <rect x="112" y="132" width="416" height="32" rx="10" fill="#0f766e" opacity="0.86" stroke="#115e59" strokeWidth="2" />
          <rect x="112" y="168" width="416" height="34" rx="4" fill="#e0f2fe" stroke="#0284c7" strokeWidth="1.4" strokeDasharray="5 3" />
          <text x="320" y="189" textAnchor="middle" fill="#0369a1" fontSize="11.5" fontWeight="700">Extra Layer of Trapped Air (Insulator)</text>
          <rect x="112" y="206" width="416" height="32" rx="10" fill="#0f766e" opacity="0.86" stroke="#115e59" strokeWidth="2" />
        </g>
      )}

      {/* Warm body underneath */}
      <rect x="112" y="248" width="416" height="44" rx="10" fill="#fed7aa" stroke="#ea580c" strokeWidth="1.5" />
      <text x="320" y="275" textAnchor="middle" fill="#9a3412" fontSize="12" fontWeight="700">Warm Body</text>

      {/* Heat loss arrows */}
      {[200, 320, 440].map((ax) => (
        <HeatArrow
          key={ax}
          x1={ax}
          y1={244}
          x2={ax}
          y2={preset === 'one' ? 104 : 118}
          color="#ef4444"
          strokeWidth={preset === 'one' ? 3 : 1.6}
        />
      ))}

      <StatusPill
        x={320}
        y={316}
        text={preset === 'one' ? 'Single Layer: Greater Heat Loss' : 'Extra Air Gap: Slower Heat Loss'}
        tone={preset === 'one' ? 'amber' : 'teal'}
        width={256}
      />
      <NoteFooter text="Illustrative matched materials: air trapped between thin blankets slows heat loss further." />
    </LabCanvas>
  );
}
