// Class 7 Science Chapter 9 — Gas Exchange, Respiration & Circulation (S25–S32)
import ScenePhoto from '../../shared/ScenePhoto';
import { SCENE_PHOTOS } from '../../shared/scenePhotos';
import { LabCanvas, StatusPill, NoteFooter, TokenBadge, DigitalBox } from './BioPrimitives';

/* S25 — Gas Exchange in Alveoli (Fig. 9.12) */
export function Sim25AlveoliExchange({ preset = 'both' }) {
  const showO2 = preset === 'both' || preset === 'o2';
  const showCO2 = preset === 'both' || preset === 'co2';
  return (
    <LabCanvas showBench={false}>
      {/* Detailed open-source alveoli diagram */}
      <g>
        <rect x="26" y="70" width="204" height="176" rx="12" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.5" />
        <ScenePhoto src={SCENE_PHOTOS.alveolusDiagram} x={32} y={76} w={192} h={146} />
        <text x="128" y="236" textAnchor="middle" fill="#334155" fontSize="10" fontWeight="700">Alveolar Sacs (Public domain)</text>
      </g>

      <circle cx="322" cy="176" r="70" fill="#e0f2fe" stroke="#0284c7" strokeWidth="3" />
      <text x="322" y="136" textAnchor="middle" fill="#0369a1" fontSize="11" fontWeight="700">Alveolus</text>
      <text x="322" y="151" textAnchor="middle" fill="#475569" fontSize="9.8">Thin wall</text>

      {/* Blood vessel beside alveolus */}
      <rect x="422" y="76" width="94" height="204" rx="34" fill="#fecaca" stroke="#b91c1c" strokeWidth="2.8" />
      <text x="469" y="114" textAnchor="middle" fill="#7f1d1d" fontSize="11" fontWeight="700">Blood</text>
      <text x="469" y="129" textAnchor="middle" fill="#7f1d1d" fontSize="9.8">Capillary</text>

      {showO2 && (
        <g>
          <line x1="354" y1="176" x2="442" y2="176" stroke="#059669" strokeWidth="3.2" className="c7s9-flow" />
          <TokenBadge x={407} y={176} text="O₂" fill="#059669" r={14} />
          <StatusPill x={568} y={176} text="O₂ → Blood" tone="emerald" width={98} />
        </g>
      )}
      {showCO2 && (
        <g>
          <line x1="442" y1="220" x2="354" y2="220" stroke="#64748b" strokeWidth="3.2" className="c7s9-flow" />
          <TokenBadge x={407} y={220} text="CO₂" fill="#475569" r={15} />
          <StatusPill x={128} y={276} text="CO₂ → Air Sac" tone="slate" width={128} />
        </g>
      )}
      <StatusPill x={320} y={36} text="Fig. 9.12: Gas Exchange Across Thin Walls" tone="teal" width={274} />
      <NoteFooter text="Oxygen moves into blood; carbon dioxide moves out into alveolar air (blood is never blue)." />
    </LabCanvas>
  );
}

/* S26 — Air Composition Comparison (Fig. 9.13 exact textbook values) */
export function Sim26AirComposition({ preset = 'compare' }) {
  return (
    <LabCanvas showBench={false}>
      <text x="320" y="38" textAnchor="middle" fill="#334155" fontSize="13.5" fontWeight="700">Fig. 9.13: Inhaled vs Exhaled Air</text>
      {(preset === 'compare' || preset === 'inhaled') && (
        <g transform="translate(84, 86)">
          <rect x="0" y="0" width={preset === 'compare' ? 216 : 472} height="186" rx="16" fill="#ecfdf5" stroke="#059669" strokeWidth="2" />
          <text x={preset === 'compare' ? 108 : 236} y="34" textAnchor="middle" fill="#065f46" fontSize="13" fontWeight="700">Inhaled Air</text>
          <text x={preset === 'compare' ? 108 : 236} y="92" textAnchor="middle" fill="#059669" fontSize="22" fontWeight="700">O₂: ~21%</text>
          <text x={preset === 'compare' ? 108 : 236} y="140" textAnchor="middle" fill="#475569" fontSize="18" fontWeight="700">CO₂: ~0.04%</text>
        </g>
      )}
      {(preset === 'compare' || preset === 'exhaled') && (
        <g transform={`translate(${preset === 'compare' ? 340 : 84}, 86)`}>
          <rect x="0" y="0" width={preset === 'compare' ? 216 : 472} height="186" rx="16" fill="#fffbeb" stroke="#d97706" strokeWidth="2" />
          <text x={preset === 'compare' ? 108 : 236} y="34" textAnchor="middle" fill="#92400e" fontSize="13" fontWeight="700">Exhaled Air</text>
          <text x={preset === 'compare' ? 108 : 236} y="92" textAnchor="middle" fill="#d97706" fontSize="22" fontWeight="700">O₂: ~16–17%</text>
          <text x={preset === 'compare' ? 108 : 236} y="140" textAnchor="middle" fill="#475569" fontSize="18" fontWeight="700">CO₂: ~4–5%</text>
        </g>
      )}
      <NoteFooter text="Notice: exhaled air still contains plenty of oxygen (~16–17%), just less than inhaled air." />
    </LabCanvas>
  );
}

/* S27 — Food and Oxygen to Energy */
export function Sim27CellRespiration({ preset = 'react' }) {
  const react = preset === 'react';
  return (
    <LabCanvas showBench={false}>
      <rect x="64" y="64" width="512" height="218" rx="28" fill="#f0fdfa" stroke="#0f766e" strokeWidth="3" />
      <text x="320" y="96" textAnchor="middle" fill="#0f766e" fontSize="13" fontWeight="700">Inside Body Cell (Cellular Respiration)</text>
      <DigitalBox x={176} y={168} w={172} label="INPUTS" value="Glucose + O₂" accent="#0284c7" />
      <text x="300" y="174" textAnchor="middle" fill="#0f766e" fontSize="24" fontWeight="700">→</text>
      <DigitalBox x={442} y={168} w={218} label="PRODUCTS" value={react ? 'CO₂ + Water + Energy' : 'Waiting...'} accent={react ? '#d97706' : '#94a3b8'} />
      {react && <StatusPill x={320} y={244} text="Usable Energy Released for Life Processes" tone="amber" width={286} />}
      <NoteFooter text="Word equation: Glucose + Oxygen → Carbon dioxide + Water + Energy." />
    </LabCanvas>
  );
}

/* S28 — Breathing vs Respiration */
export function Sim28BreathingVsResp({ preset = 'both' }) {
  return (
    <LabCanvas showBench={false}>
      {(preset === 'both' || preset === 'breathing') && (
        <g transform={`translate(${preset === 'both' ? 48 : 164}, 64)`}>
          <rect x="0" y="0" width={preset === 'both' ? 256 : 312} height="224" rx="18" fill="#f0f9ff" stroke="#0284c7" strokeWidth="2.5" />
          <text x={preset === 'both' ? 128 : 156} y="38" textAnchor="middle" fill="#0369a1" fontSize="14" fontWeight="700">Breathing (Physical)</text>
          <text x={preset === 'both' ? 128 : 156} y="88" textAnchor="middle" fill="#334155" fontSize="11.5">• Moving air in &amp; out of lungs</text>
          <text x={preset === 'both' ? 128 : 156} y="122" textAnchor="middle" fill="#334155" fontSize="11.5">• Uses nose, windpipe, ribs, diaphragm</text>
          <text x={preset === 'both' ? 128 : 156} y="156" textAnchor="middle" fill="#334155" fontSize="11.5">• No energy released directly</text>
        </g>
      )}
      {(preset === 'both' || preset === 'respiration') && (
        <g transform={`translate(${preset === 'both' ? 336 : 164}, 64)`}>
          <rect x="0" y="0" width={preset === 'both' ? 256 : 312} height="224" rx="18" fill="#fffbeb" stroke="#d97706" strokeWidth="2.5" />
          <text x={preset === 'both' ? 128 : 156} y="38" textAnchor="middle" fill="#92400e" fontSize="14" fontWeight="700">Respiration (Chemical)</text>
          <text x={preset === 'both' ? 128 : 156} y="88" textAnchor="middle" fill="#334155" fontSize="11.5">• Breaks down glucose inside cells</text>
          <text x={preset === 'both' ? 128 : 156} y="122" textAnchor="middle" fill="#334155" fontSize="11.5">• Uses oxygen</text>
          <text x={preset === 'both' ? 128 : 156} y="156" textAnchor="middle" fill="#334155" fontSize="11.5">• Releases usable energy</text>
        </g>
      )}
      <NoteFooter text="Breathing supplies oxygen; cellular respiration uses oxygen to release energy from food." />
    </LabCanvas>
  );
}

/* S29 — Heart and Blood Transport (reuses human_heart.jpg) */
export function Sim29HeartTransport({ preset = 'all' }) {
  return (
    <LabCanvas showBench={false}>
      <rect x="24" y="18" width="592" height="302" rx="16" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.5" />
      <image href={SCENE_PHOTOS.humanHeart} x="86" y="32" width="188" height="188" preserveAspectRatio="xMidYMid meet" />
      <text x="36" y="78" fill="#334155" fontSize="10" fontWeight="700">Blood vessels</text>
      <line x1="104" y1="74" x2="128" y2="96" stroke="#334155" strokeWidth="1.2" />
      <text x="180" y="236" textAnchor="middle" fill="#9f1239" fontSize="11" fontWeight="700">Heart</text>
      <text x="180" y="258" textAnchor="middle" fill="#1d4ed8" fontSize="10" fontWeight="700">Blue: blood low in O₂</text>
      <text x="180" y="272" textAnchor="middle" fill="#b91c1c" fontSize="10" fontWeight="700">Red: blood rich in O₂</text>
      <text x="180" y="308" textAnchor="middle" fill="#9f1239" fontSize="11" fontWeight="700">Human heart</text>
      <g transform="translate(316, 62)">
        <rect x="0" y="0" width="276" height="214" rx="14" fill="#fff1f2" stroke="#fecdd3" />
        <text x="138" y="32" textAnchor="middle" fill="#9f1239" fontSize="13.5" fontWeight="700">Transport Loop</text>
        {(preset === 'all' || preset === 'o2') && (
          <StatusPill x={138} y={84} text="Lungs + Gut → O₂ & Nutrients → Cells" tone="emerald" width={246} />
        )}
        {(preset === 'all' || preset === 'co2') && (
          <StatusPill x={138} y={136} text="Cells → CO₂ & Wastes → Lungs / Excretion" tone="slate" width={246} />
        )}
        <text x="138" y="186" textAnchor="middle" fill="#7f1d1d" fontSize="11" fontWeight="600">Heart pumps blood through vessels</text>
      </g>
      <NoteFooter text="Circulation links digestion, breathing, and every cell of the body (schematic)." />
    </LabCanvas>
  );
}

/* S30 — Resting and Running Breathing Rates */
export function Sim30BreathingRates({ preset = 'rest' }) {
  const cls = preset === 'run' ? 'c7s9-breathe-fast' : 'c7s9-breathe-slow';
  const label = preset === 'rest' ? 'At Rest: Slow, Steady Breaths' : preset === 'run' ? 'Running: Faster, Deeper Breaths' : 'Recovering: Gradually Slowing';
  return (
    <LabCanvas showBench={false}>
      <g transform="translate(320, 166)">
        <ellipse cx="-48" cy="0" rx="44" ry="62" fill="#fda4af" stroke="#e11d48" strokeWidth="2.5" className={cls} />
        <ellipse cx="48" cy="0" rx="44" ry="62" fill="#fda4af" stroke="#e11d48" strokeWidth="2.5" className={cls} />
      </g>
      <StatusPill x={320} y={44} text={label} tone={preset === 'run' ? 'rose' : 'teal'} width={274} />
      <NoteFooter text="Active muscles need more oxygen & energy—individual breathing rates vary naturally." />
    </LabCanvas>
  );
}

/* S31 — Smoking and Passive Smoke */
export function Sim31Smoking({ preset = 'smoke' }) {
  const smoke = preset === 'smoke';
  return (
    <LabCanvas showBench={false}>
      <rect x="44" y="42" width="552" height="252" rx="18" fill={smoke ? '#e2e8f0' : '#f0fdf4'} stroke={smoke ? '#64748b' : '#86efac'} strokeWidth="2" />
      <g transform="translate(216, 174)">
        <ellipse cx="-32" cy="0" rx="30" ry="48" fill={smoke ? '#94a3b8' : '#fda4af'} stroke="#334155" strokeWidth="2" />
        <ellipse cx="32" cy="0" rx="30" ry="48" fill={smoke ? '#94a3b8' : '#fda4af'} stroke="#334155" strokeWidth="2" />
        <text x="0" y="76" textAnchor="middle" fill="#1e293b" fontSize="11.5" fontWeight="700">{smoke ? 'Smoke-Exposed Lungs' : 'Healthy Lungs'}</text>
      </g>
      <g transform="translate(446, 174)">
        <circle cx="0" cy="-24" r="20" fill="#fed7aa" stroke="#9a3412" />
        <rect x="-24" y="0" width="48" height="44" rx="14" fill="#0f766e" />
        <text x="0" y="76" textAnchor="middle" fill="#1e293b" fontSize="11.5" fontWeight="700">{smoke ? 'Nearby Person (Passive)' : 'Clean Air Environment'}</text>
      </g>
      {smoke && <line x1="286" y1="154" x2="416" y2="154" stroke="#475569" strokeWidth="5" className="c7s9-flow" />}
      <StatusPill x={320} y={66} text={smoke ? 'Smoking Harms Both Smoker & Bystanders' : 'Clean Air Keeps Lungs Healthier'} tone={smoke ? 'rose' : 'emerald'} width={296} />
      <NoteFooter text="Passive (second-hand) smoke also irritates and harms nearby people’s lungs." />
    </LabCanvas>
  );
}

/* S32 — Air Quality Explorer */
export function Sim32AirQuality({ preset = 'clean' }) {
  const cfg = {
    clean: { bg: '#ecfdf5', count: 3, tone: 'emerald', label: 'Clean Air (Low AQI) — Few Particles' },
    dusty: { bg: '#fffbeb', count: 14, tone: 'amber', label: 'Dusty Air (Moderate AQI) — More Particles' },
    polluted: { bg: '#f1f5f9', count: 28, tone: 'rose', label: 'Polluted Air (High AQI) — Many Harmful Particles' },
  }[preset] || { bg: '#ecfdf5', count: 3, tone: 'emerald', label: '' };

  return (
    <LabCanvas showBench={false}>
      <rect x="64" y="54" width="512" height="236" rx="18" fill={cfg.bg} stroke="#cbd5e1" strokeWidth="2" />
      {Array.from({ length: cfg.count }).map((_, i) => (
        <circle key={i} cx={96 + ((i * 73) % 448)} cy={96 + ((i * 41) % 162)} r="5" fill={preset === 'clean' ? '#10b981' : preset === 'dusty' ? '#b45309' : '#334155'} opacity="0.7" />
      ))}
      <StatusPill x={320} y={40} text={cfg.label} tone={cfg.tone} width={332} />
      <NoteFooter text="AQI (Air Quality Index) is an indicator used to communicate how clean or polluted outdoor air is." />
    </LabCanvas>
  );
}
