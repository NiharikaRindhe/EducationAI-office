// CH05-S11 through CH05-S20: Rusting, Mg burning, Combustible materials, Candle O2/CO2, Firefly, Ignition temp, Lens, Fire triangle, Extinguish.
import { useState } from 'react';
import { LabCanvas, Beaker, StatusPill, NoteFooter, CandleGlyph } from './ChangePrimitives';
import ScenePhoto from '../../shared/ScenePhoto';
import { SCENE_PHOTOS } from '../../shared/scenePhotos';

export function Sim11Rusting({ preset = 'moist' }) {
  const rust = preset === 'moist';
  return (
    <LabCanvas showBench={false}>
      <rect x="24" y="18" width="592" height="300" rx="18" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
      <ScenePhoto src={SCENE_PHOTOS.nailsRust} x={170} y={78} w={300} h={186} />
      <rect x={rust ? 318 : 178} y={86} width="144" height="168" rx="12" fill="none" stroke={rust ? '#be123c' : '#059669'} strokeWidth="3" />
      <StatusPill x="320" y="42" text={rust ? 'Moist Air: New Brown Substance (Rust) Forms' : 'Dry Air: Iron Nail Remains Clean'} tone={rust ? 'rose' : 'emerald'} width={334} />
      <text x="320" y="288" textAnchor="middle" fill="#334155" fontSize="11.5" fontWeight="700">
        {rust ? 'Chemical change — rust cannot simply be wiped back into shiny iron' : 'No moisture present'}
      </text>
      <NoteFooter text="Rust is a new brown substance formed from iron, air and moisture • NCERT p. 62" />
    </LabCanvas>
  );
}

export function Sim12MgBurn({ preset = 'burn' }) {
  return (
    <LabCanvas showBench={false}>
      <rect x="24" y="18" width="592" height="300" rx="18" fill={preset === 'burn' ? '#1e293b' : '#f8fafc'} stroke="#cbd5e1" strokeWidth="1.5" />
      {(preset === 'ribbon' || preset === 'burn') && <ScenePhoto src={SCENE_PHOTOS.magnesiumRibbon} x={170} y={78} w={300} h={176} />}
      {preset === 'burn' && <g transform="translate(320, 174)"><circle r="64" fill="#fff" opacity="0.28" className="c7s5-glow" /><circle r="34" fill="#fff" /></g>}
      {preset === 'powder' && (
        <g>
          <ellipse cx="320" cy="208" rx="88" ry="26" fill="#fff" stroke="#94a3b8" strokeWidth="2" />
          <text x="320" y="214" textAnchor="middle" fill="#334155" fontSize="12" fontWeight="800">White Powder (MgO)</text>
        </g>
      )}
      <StatusPill x="320" y="42" text="Magnesium + Oxygen → Magnesium Oxide (Chemical Change)" tone="amber" width={368} />
      <NoteFooter text="Virtual schematic only — avoid intense flashing or real ignition • NCERT p. 62" />
    </LabCanvas>
  );
}

export function Sim13Combustible({ preset = 'wood' }) {
  const yes = preset !== 'glass';
  return (
    <LabCanvas showBench={false}>
      <rect x="24" y="18" width="592" height="300" rx="18" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
      <rect x="195" y="114" width="250" height="128" rx="16" fill={yes ? '#fff7ed' : '#f1f5f9'} stroke={yes ? '#ea580c' : '#64748b'} strokeWidth="2.4" />
      <text x="320" y="168" textAnchor="middle" fill="#0f172a" fontSize="22" fontWeight="800">{preset.toUpperCase()}</text>
      <text x="320" y="204" textAnchor="middle" fill={yes ? '#c2410c' : '#475569'} fontSize="13" fontWeight="800">
        {yes ? 'Combustible Material (Fuel)' : 'Non-combustible (Does Not Burn)'}
      </text>
      <StatusPill x="320" y="42" text="Combustibility Classification" tone={yes ? 'amber' : 'slate'} width={236} />
      <NoteFooter text="No real ignition instructions — conditions matter • NCERT p. 62" />
    </LabCanvas>
  );
}

export function Sim14CandleCover({ preset = 'covered' }) {
  const cov = preset === 'covered';
  return (
    <LabCanvas showBench={false}>
      <rect x="24" y="18" width="592" height="300" rx="18" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
      <CandleGlyph x="195" y="266" lit />
      <text x="195" y="294" textAnchor="middle" fill="#15803d" fontSize="11.5" fontWeight="700">Uncovered: Oxygen Supplied → Burns</text>
      <CandleGlyph x="445" y="266" lit={!cov} />
      {cov && <path d="M 388 266 L 388 124 Q 445 110 502 124 L 502 266 Z" fill="#bae6fd" fillOpacity="0.32" stroke="#475569" strokeWidth="2.4" />}
      <text x="445" y="294" textAnchor="middle" fill={cov ? '#be123c' : '#15803d'} fontSize="11.5" fontWeight="700">
        {cov ? 'Covered: Limited O₂ → Flame Goes Out' : 'Uncovered: Burns'}
      </text>
      <StatusPill x="320" y="42" text="Combustion Requires Continuous Oxygen Supply" tone="amber" width={316} />
      <NoteFooter text="Flame extinguishes before 100% of oxygen is used up • NCERT pp. 62–63" />
    </LabCanvas>
  );
}

export function Sim15CandleCO2({ preset = 'exposed' }) {
  const exp = preset === 'exposed';
  return (
    <LabCanvas benchY={292}>
      <rect x="24" y="18" width="592" height="296" rx="18" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
      <Beaker x="155" y="130" w={118} h={148} fillRatio={0.62} liquidColor="#bae6fd" liquidOpacity={0.55} label="Fresh Lime Water" />
      <Beaker x="365" y="130" w={118} h={148} fillRatio={0.62} liquidColor={exp ? '#f1f5f9' : '#bae6fd'} liquidOpacity={exp ? 0.94 : 0.55} label={exp ? 'Candle Gas → Milky!' : 'Not Exposed'} />
      <StatusPill x="320" y="42" text={exp ? 'Burning Candle Releases Carbon Dioxide (CO₂)' : 'Compare Fresh vs Exposed Lime Water'} tone={exp ? 'emerald' : 'slate'} width={334} />
      <NoteFooter text="Complete candle combustion produces CO₂ and water vapour • NCERT p. 63" />
    </LabCanvas>
  );
}

export function Sim16Firefly({ preset = 'glow' }) {
  const glow = preset === 'glow';
  return (
    <LabCanvas showBench={false}>
      <rect x="24" y="18" width="592" height="300" rx="18" fill="#0f172a" stroke="#334155" strokeWidth="1.5" />
      <ScenePhoto src={SCENE_PHOTOS.fireflyGlow} x={196} y={68} w={248} h={196} opacity={glow ? 1 : 0.55} />
      {glow && <circle cx="368" cy="176" r="56" fill="#bef264" opacity="0.22" className="c7s5-glow" />}
      <StatusPill x="320" y="42" text={glow ? 'Bioluminescence: Chemical Light in a Living Insect!' : 'Firefly Rest State'} tone="emerald" width={348} />
      <NoteFooter text="Efficient biological light with very little heat (not literally zero) • NCERT p. 63" />
    </LabCanvas>
  );
}

export function Sim17IgnitionTemp({ preset = 'ignition' }) {
  const color = preset === 'cool' ? '#f8fafc' : preset === 'warming' ? '#fed7aa' : '#fdba74';
  return (
    <LabCanvas showBench={false}>
      <rect x="24" y="18" width="592" height="300" rx="18" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
      <rect x="210" y="138" width="220" height="106" rx="10" fill={color} stroke="#9a3412" strokeWidth="2" />
      {preset === 'ignition' && <path d="M 300 138 Q 312 88 320 68 Q 328 88 340 138 Z" fill="#f97316" className="c7s5-flame" />}
      <StatusPill
        x="320"
        y="42"
        text={preset === 'ignition' ? 'Ignition Temperature Reached → Ignites!' : preset === 'warming' ? 'Heating Up (Below Ignition Threshold)' : 'Cool Fuel — Does Not Ignite Yet'}
        tone={preset === 'ignition' ? 'rose' : 'amber'}
        width={334}
      />
      <NoteFooter text="Qualitative threshold — no exact numbers or ignition steps • NCERT pp. 63–64" />
    </LabCanvas>
  );
}

export function Sim18MagnifyingLens({ preset = 'focused' }) {
  const foc = preset === 'focused';
  return (
    <LabCanvas showBench={false}>
      <rect x="24" y="18" width="592" height="300" rx="18" fill="#f0f9ff" stroke="#cbd5e1" strokeWidth="1.5" />
      <line x1="72" y1="126" x2="265" y2="126" stroke="#f59e0b" strokeWidth="3" />
      <line x1="72" y1="176" x2="265" y2="176" stroke="#f59e0b" strokeWidth="3" />
      <line x1="72" y1="226" x2="265" y2="226" stroke="#f59e0b" strokeWidth="3" />
      <ellipse cx="265" cy="176" rx="14" ry="72" fill="#bae6fd" fillOpacity="0.65" stroke="#0284c7" strokeWidth="2.4" />
      {foc ? (
        <>
          <line x1="265" y1="126" x2="455" y2="176" stroke="#f59e0b" strokeWidth="3" />
          <line x1="265" y1="176" x2="455" y2="176" stroke="#f59e0b" strokeWidth="3" />
          <line x1="265" y1="226" x2="455" y2="176" stroke="#f59e0b" strokeWidth="3" />
          <circle cx="455" cy="176" r="14" fill="#f97316" className="c7s5-glow" />
        </>
      ) : (
        <>
          <line x1="265" y1="126" x2="455" y2="136" stroke="#f59e0b" strokeWidth="2.5" opacity="0.6" />
          <line x1="265" y1="176" x2="455" y2="176" stroke="#f59e0b" strokeWidth="2.5" opacity="0.6" />
          <line x1="265" y1="226" x2="455" y2="216" stroke="#f59e0b" strokeWidth="2.5" opacity="0.6" />
        </>
      )}
      <rect x="455" y="106" width="18" height="140" rx="4" fill="#fef3c7" stroke="#b45309" strokeWidth="2" />
      <StatusPill x="320" y="42" text={foc ? 'Focused Sunlight Concentrates Heat at One Spot' : 'Spread-Out Light Heats Mildly'} tone={foc ? 'amber' : 'sky'} width={334} />
      <NoteFooter text="Virtual ray illustration only — never aim sunlight at flammable items • NCERT p. 64" />
    </LabCanvas>
  );
}

export function Sim19FireTriangle() {
  const [fuel, setFuel] = useState(true);
  const [oxygen, setOxygen] = useState(true);
  const [heat, setHeat] = useState(true);
  const burning = fuel && oxygen && heat;
  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-2 p-1">
      <div className="flex gap-2">
        <button type="button" onClick={() => setFuel((v) => !v)} className={`rounded-lg px-3 py-1 text-xs font-bold text-white ${fuel ? 'bg-amber-600' : 'bg-slate-400'}`}>Fuel: {fuel ? 'ON' : 'OFF'}</button>
        <button type="button" onClick={() => setOxygen((v) => !v)} className={`rounded-lg px-3 py-1 text-xs font-bold text-white ${oxygen ? 'bg-sky-600' : 'bg-slate-400'}`}>Oxygen: {oxygen ? 'ON' : 'OFF'}</button>
        <button type="button" onClick={() => setHeat((v) => !v)} className={`rounded-lg px-3 py-1 text-xs font-bold text-white ${heat ? 'bg-rose-600' : 'bg-slate-400'}`}>Heat: {heat ? 'ON' : 'OFF'}</button>
      </div>
      <LabCanvas showBench={false} viewBox="0 0 640 265">
        <rect x="24" y="10" width="592" height="245" rx="18" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
        <polygon points="320,46 196,216 444,216" fill={burning ? '#fef3c7' : '#f1f5f9'} stroke={burning ? '#f97316' : '#94a3b8'} strokeWidth="4" />
        <text x="234" y="128" fill={fuel ? '#b45309' : '#94a3b8'} fontSize="13" fontWeight="800" textAnchor="end">FUEL</text>
        <text x="406" y="128" fill={oxygen ? '#0369a1' : '#94a3b8'} fontSize="13" fontWeight="800" textAnchor="start">OXYGEN</text>
        <text x="320" y="238" fill={heat ? '#be123c' : '#94a3b8'} fontSize="13" fontWeight="800" textAnchor="middle">HEAT</text>
        <text x="320" y="164" textAnchor="middle" fill={burning ? '#ea580c' : '#475569'} fontSize="16" fontWeight="800">{burning ? '🔥 FIRE ON' : 'NO FIRE'}</text>
      </LabCanvas>
    </div>
  );
}

export function Sim20Extinguish({ preset = 'oxygen' }) {
  const m = {
    oxygen: { t: 'Block Oxygen Supply', d: 'Removing air interrupts combustion (blanket / CO₂ concept)' },
    heat: { t: 'Cool Below Ignition Temp', d: 'Removing heat stops flame (water cooling concept)' },
    fuel: { t: 'Remove Fuel Source', d: 'Separating combustible material starves the fire' },
  }[preset];
  return (
    <LabCanvas showBench={false}>
      <rect x="24" y="18" width="592" height="300" rx="18" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
      <rect x="135" y="114" width="370" height="132" rx="16" fill="#f0fdfa" stroke="#0f766e" strokeWidth="2.2" />
      <text x="320" y="168" textAnchor="middle" fill="#115e59" fontSize="18" fontWeight="800">{m.t}</text>
      <text x="320" y="204" textAnchor="middle" fill="#334155" fontSize="12.5" fontWeight="600">{m.d}</text>
      <StatusPill x="320" y="42" text="Break Any One Side of the Fire Triangle → Fire Stops" tone="teal" width={348} />
      <NoteFooter text="Conceptual only — not emergency training; different fires need different methods • NCERT pp. 63–64" />
    </LabCanvas>
  );
}
