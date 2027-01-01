// CH04-S17 through CH04-S23: Mg burning, MgO litmus, Sodium in kerosene, Sulfur burning, SO2 litmus, Sulfur+water, Compare oxides.
import { LabCanvas, Beaker, LitmusStrip, StatusPill, NoteFooter } from './MetalPrimitives';
import ScenePhoto from '../../shared/ScenePhoto';
import { SCENE_PHOTOS } from '../../shared/scenePhotos';

/* ── CH04-S17: Burning Magnesium Ribbon (Activity 4.6) ───────────────────── */
export function Sim17BurnMg({ preset = 'burning' }) {
  return (
    <LabCanvas showBench={false}>
      <rect x="24" y="18" width="592" height="300" rx="18" fill={preset === 'burning' ? '#1e293b' : '#f8fafc'} stroke="#cbd5e1" strokeWidth="1.5" />
      {preset === 'before' && (
        <g>
          <ScenePhoto src={SCENE_PHOTOS.magnesiumRibbon} x={170} y={78} w={300} h={168} />
          <text x="320" y="268" textAnchor="middle" fill="#334155" fontSize="12" fontWeight="700">Shiny silvery magnesium (Mg) ribbon</text>
        </g>
      )}
      {preset === 'burning' && (
        <g>
          <ScenePhoto src={SCENE_PHOTOS.magnesiumRibbon} x={170} y={78} w={300} h={168} />
          <circle cx="320" cy="162" r="72" fill="#f8fafc" opacity="0.28" className="c7s4-glow" />
          <circle cx="320" cy="162" r="40" fill="#ffffff" />
          <text x="320" y="268" textAnchor="middle" fill="#e2e8f0" fontSize="12" fontWeight="700">Burns with bright white light → Magnesium + Oxygen → Magnesium oxide</text>
        </g>
      )}
      {preset === 'ash' && (
        <g transform="translate(320, 200)">
          <ellipse cx="0" cy="14" rx="92" ry="26" fill="#f8fafc" stroke="#94a3b8" strokeWidth="2" />
          <text x="0" y="18" textAnchor="middle" fill="#334155" fontSize="12" fontWeight="800">White Powder: Magnesium Oxide (MgO)</text>
        </g>
      )}
      <StatusPill x="320" y="42" text="Metal + Oxygen → Metal Oxide (Magnesium Oxide)" tone="amber" width={334} />
      <NoteFooter text="Conceptual virtual demo only — no bright flashing or ignition steps • NCERT p. 51" />
    </LabCanvas>
  );
}

/* ── CH04-S18: Test Magnesium Oxide ──────────────────────────────────────── */
export function Sim18TestMgO({ preset = 'test' }) {
  const tested = preset === 'test';
  return (
    <LabCanvas benchY={292}>
      <rect x="24" y="18" width="592" height="296" rx="18" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
      <Beaker x="148" y="132" w={122} h={148} fillRatio={0.62} liquidColor="#e2e8f0" label="MgO + Warm Water" />
      <LitmusStrip x="372" y="134" baseColor="#ef4444" tipColor={tested ? '#3b82f6' : '#ef4444'} label="Red Litmus" subLabel={tested ? 'Turns Blue!' : 'Fresh'} />
      <LitmusStrip x="478" y="134" baseColor="#3b82f6" tipColor="#3b82f6" label="Blue Litmus" subLabel="Stays Blue" />
      <StatusPill x="320" y="42" text="MgO Solution (Basic): Red Litmus Turns Blue" tone="sky" width={316} />
      <NoteFooter text="MgO is sparingly soluble, forming basic magnesium hydroxide in water • NCERT p. 51" />
    </LabCanvas>
  );
}

/* ── CH04-S19: Why Sodium Is Stored in Kerosene ──────────────────────────── */
export function Sim19SodiumKerosene({ preset = 'stored' }) {
  const safe = preset === 'stored';
  return (
    <LabCanvas showBench={false}>
      <rect x="24" y="18" width="592" height="300" rx="18" fill={safe ? '#f8fafc' : '#fff1f2'} stroke="#cbd5e1" strokeWidth="1.5" />
      <g transform="translate(320, 184)">
        <rect x="-86" y="-82" width="172" height="162" rx="14" fill="#fff" stroke="#475569" strokeWidth="2.4" />
        {safe ? (
          <>
            <rect x="-82" y="-22" width="164" height="98" rx="8" fill="#fef08a" fillOpacity="0.65" />
            <rect x="-32" y="24" width="64" height="42" rx="6" fill="#94a3b8" stroke="#1e293b" strokeWidth="2" />
            <text x="0" y="-42" textAnchor="middle" fill="#854d0e" fontSize="11" fontWeight="800">Kerosene Barrier Blocks Air &amp; H₂O</text>
          </>
        ) : (
          <>
            <rect x="-32" y="16" width="64" height="42" rx="6" fill="#94a3b8" stroke="#1e293b" strokeWidth="2" />
            <circle cx="0" cy="-16" r="24" fill="#f97316" className="c7s4-glow" />
            <text x="0" y="-12" textAnchor="middle" fill="#fff" fontSize="18" fontWeight="800">!</text>
            <text x="0" y="-50" textAnchor="middle" fill="#be123c" fontSize="11" fontWeight="800">Vigorous Reaction + Heat Hazard</text>
          </>
        )}
      </g>
      <StatusPill x="320" y="42" text={safe ? 'Sodium Stored Under Kerosene (Protected)' : 'Exposed Sodium Reacts Vigorously w/ Air & Water'} tone={safe ? 'emerald' : 'rose'} width={348} />
      <NoteFooter text="Conceptual safety diagram only — no operational handling steps • NCERT p. 52" />
    </LabCanvas>
  );
}

/* ── CH04-S20: Virtual Sulfur Burning Experiment (Activity 4.7) ──────────── */
export function Sim20BurnSulfur({ preset = 'gas' }) {
  return (
    <LabCanvas showBench={false}>
      <rect x="24" y="18" width="592" height="300" rx="18" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
      <Beaker x="255" y="132" w={130} h={150} fillRatio={preset === 'gas' ? 0.1 : 0.05} liquidColor="#e2e8f0" label="Covered Gas Jar" />
      <rect x="245" y="122" width="150" height="10" rx="4" fill="#334155" />
      {preset === 'before' && <circle cx="320" cy="244" r="18" fill="#facc15" stroke="#ca8a04" strokeWidth="2" />}
      {preset === 'burning' && <circle cx="320" cy="222" r="24" fill="#60a5fa" className="c7s4-glow" />}
      {preset === 'gas' && (
        <g>
          <rect x="262" y="136" width="116" height="138" rx="6" fill="#cbd5e1" fillOpacity="0.45" />
          <text x="320" y="210" textAnchor="middle" fill="#334155" fontSize="13" fontWeight="800">SO₂ Gas</text>
        </g>
      )}
      <StatusPill x="320" y="42" text="Sulfur + Oxygen → Sulfur Dioxide Gas (SO₂)" tone="amber" width={316} />
      <NoteFooter text="SO₂ gas is harmful — shown virtually in a sealed conceptual jar • NCERT pp. 52–53" />
    </LabCanvas>
  );
}

/* ── CH04-S21: Test Sulfur Oxide in Water ────────────────────────────────── */
export function Sim21TestSO2({ preset = 'test' }) {
  const tested = preset === 'test';
  return (
    <LabCanvas benchY={292}>
      <rect x="24" y="18" width="592" height="296" rx="18" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
      <Beaker x="148" y="132" w={122} h={148} fillRatio={0.62} liquidColor="#e0f2fe" label="Sulfurous Acid" />
      <LitmusStrip x="372" y="134" baseColor="#3b82f6" tipColor={tested ? '#ef4444' : '#3b82f6'} label="Blue Litmus" subLabel={tested ? 'Turns Red!' : 'Fresh'} />
      <LitmusStrip x="478" y="134" baseColor="#ef4444" tipColor="#ef4444" label="Red Litmus" subLabel="Stays Red" />
      <StatusPill x="320" y="42" text="SO₂ + Water → Sulfurous Acid (Blue → Red)" tone="rose" width={316} />
      <NoteFooter text="Sealed conceptual representation — no real gas handling instructions • NCERT pp. 52–53" />
    </LabCanvas>
  );
}

/* ── CH04-S22: Sulfur and Water Experiment (Activity 4.8) ────────────────── */
export function Sim22SulfurWater({ preset = 'mixed' }) {
  return (
    <LabCanvas benchY={292}>
      <rect x="24" y="18" width="592" height="296" rx="18" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
      <Beaker x="245" y="128" w={150} h={154} fillRatio={0.62} liquidColor="#bae6fd" label="Plain Water Tumbler" />
      {preset === 'mixed' && (
        <g fill="#facc15" stroke="#ca8a04" strokeWidth="1.5">
          <circle cx="290" cy="264" r="9" />
          <circle cx="322" cy="268" r="10" />
          <circle cx="352" cy="262" r="8" />
        </g>
      )}
      <StatusPill x="320" y="42" text={preset === 'mixed' ? 'No Visible Chemical Reaction (Mixture Only)' : 'Ready: Add Yellow Sulfur to Water'} tone="slate" width={320} />
      <NoteFooter text="Activity 4.8 distinguishes simple mixing from chemical reaction • NCERT p. 53" />
    </LabCanvas>
  );
}

/* ── CH04-S23: Compare Metal & Non-metal Oxides ──────────────────────────── */
export function Sim23CompareOxides({ preset = 'both' }) {
  return (
    <div className="flex h-full w-full flex-col justify-center gap-3 p-3">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div className="rounded-2xl border border-sky-200 bg-sky-50/70 p-4 text-center">
          <div className="text-sm font-extrabold text-sky-900">Metal Oxide: MgO + Water</div>
          <div className="mt-2 inline-block rounded-full bg-sky-600 px-3 py-0.5 text-xs font-bold text-white">Basic</div>
          <p className="mt-2 text-xs text-slate-700">Red litmus → <strong>Blue</strong> • Blue litmus unchanged</p>
        </div>
        <div className="rounded-2xl border border-rose-200 bg-rose-50/70 p-4 text-center">
          <div className="text-sm font-extrabold text-rose-900">Non-metal Oxide: SO₂ + Water</div>
          <div className="mt-2 inline-block rounded-full bg-rose-600 px-3 py-0.5 text-xs font-bold text-white">Acidic</div>
          <p className="mt-2 text-xs text-slate-700">Blue litmus → <strong>Red</strong> • Red litmus unchanged</p>
        </div>
      </div>
      {preset === 'summary' && (
        <div className="rounded-xl border border-teal-200 bg-teal-50 p-3 text-center text-xs font-bold text-teal-900">
          General textbook pattern: Many metal oxides are basic; many non-metal oxides are acidic (exceptions exist!).
        </div>
      )}
    </div>
  );
}
