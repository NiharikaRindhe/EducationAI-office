// CH04-S01 through CH04-S08: Forging, Appearance, Malleability, Foil, Exceptions, Ductility, Wire Rope, Sonority.
import { CH04_MATERIALS } from '../ch04Configs';
import { LabCanvas, StatusPill, NoteFooter, HammerGlyph } from './MetalPrimitives';

/* ── CH04-S01: Virtual Ironsmith Workshop ────────────────────────────────── */
export function Sim01Ironsmith({ preset = 'heated' }) {
  const isHot = preset === 'heated' || preset === 'forged';
  const isForged = preset === 'forged';
  return (
    <LabCanvas showBench={false}>
      <rect x="24" y="18" width="592" height="300" rx="18" fill={isHot ? '#fff7ed' : '#f8fafc'} stroke="#cbd5e1" strokeWidth="1.5" />
      {/* Anvil */}
      <path d="M 168 232 L 456 232 L 430 258 L 388 258 L 412 288 L 218 288 L 242 258 L 195 258 Z" fill="#334155" stroke="#0f172a" strokeWidth="2" />
      {/* Iron piece */}
      {isForged ? (
        <path d="M 248 214 L 382 188 L 392 232 L 248 232 Z" fill="#ea580c" stroke="#7c2d12" strokeWidth="2" className="c7s4-glow" />
      ) : (
        <rect x="262" y="190" width="120" height="42" rx="6" fill={isHot ? '#f97316' : '#64748b'} stroke="#1e293b" strokeWidth="2" className={isHot ? 'c7s4-glow' : undefined} />
      )}
      {isHot && <HammerGlyph x="235" y="138" animated={preset === 'heated'} />}
      <StatusPill
        x="320"
        y="42"
        text={isForged ? 'Shaped into an Axe Blade (Malleable Iron)' : isHot ? 'Heated Red-Hot → Easier to Hammer & Shape' : 'Cold Iron Block — Very Hard to Reshape'}
        tone={isForged ? 'emerald' : isHot ? 'amber' : 'slate'}
        width={316}
      />
      <NoteFooter text="Qualitative forging illustration — no furnace instructions • NCERT pp. 41–42" />
    </LabCanvas>
  );
}

/* ── CH04-S02: Material Appearance Explorer ──────────────────────────────── */
export function Sim02Appearance({ preset = 'copper' }) {
  const m = CH04_MATERIALS[preset] || CH04_MATERIALS.copper;
  return (
    <LabCanvas showBench={false}>
      <rect x="24" y="18" width="592" height="300" rx="18" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
      <g transform="translate(195, 174)">
        <rect x="-78" y="-62" width="156" height="124" rx="18" fill={m.color} stroke="#334155" strokeWidth="2.4" />
        {m.lustre.startsWith('Lustrous') && (
          <line x1="-54" y1="-44" x2="-12" y2="42" stroke="#ffffff" strokeWidth="10" strokeLinecap="round" opacity="0.48" />
        )}
        <text x="0" y="88" textAnchor="middle" fill="#0f172a" fontSize="13" fontWeight="800">{m.name}</text>
      </g>
      <g transform="translate(450, 170)">
        <rect x="-132" y="-78" width="264" height="156" rx="14" fill="#fff" stroke="#cbd5e1" strokeWidth="1.5" />
        <StatusPill x="0" y="-48" text={m.kind} tone={m.malleable ? 'teal' : 'amber'} width={186} />
        <text x="-110" y="-12" fill="#64748b" fontSize="10.5" fontWeight="700">Appearance (Lustre)</text>
        <text x="-110" y="6" fill="#0f172a" fontSize="13" fontWeight="800">{m.lustre}</text>
        <text x="-110" y="34" fill="#64748b" fontSize="10.5" fontWeight="700">Relative Hardness</text>
        <text x="-110" y="52" fill="#0f172a" fontSize="13" fontWeight="800">{m.hardness}</text>
      </g>
      <NoteFooter text={`${m.note} • NCERT pp. 42–43`} />
    </LabCanvas>
  );
}

/* ── CH04-S03: Hammer and Flatten Materials (Activity 4.1) ───────────────── */
export function Sim03Malleability({ preset = 'iron' }) {
  const m = CH04_MATERIALS[preset] || CH04_MATERIALS.iron;
  return (
    <LabCanvas showBench={false}>
      <rect x="24" y="18" width="592" height="300" rx="18" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
      <rect x="115" y="232" width="410" height="24" rx="6" fill="#475569" />
      <HammerGlyph x="230" y="128" animated />
      {m.malleable ? (
        <rect x="220" y="216" width="200" height="16" rx="5" fill={m.color} stroke="#1e293b" strokeWidth="1.8" />
      ) : preset === 'wood' ? (
        <g>
          <rect x="256" y="198" width="128" height="34" rx="4" fill={m.color} stroke="#451a03" strokeWidth="1.8" />
          <line x1="316" y1="198" x2="328" y2="232" stroke="#451a03" strokeWidth="2.2" />
        </g>
      ) : (
        <g fill={m.color} stroke="#334155" strokeWidth="1.2">
          <polygon points="245,232 258,214 274,232" />
          <polygon points="282,232 296,208 314,232" />
          <polygon points="328,232 344,218 360,232" />
          <circle cx="378" cy="224" r="6" />
          <circle cx="228" cy="226" r="5" />
        </g>
      )}
      <StatusPill
        x="320"
        y="42"
        text={m.malleable ? `${m.name}: FLATTENS into a sheet (Malleable!)` : preset === 'wood' ? 'Wood: Does NOT flatten into a thin sheet' : `${m.name}: SHATTERS into pieces (Brittle!)`}
        tone={m.malleable ? 'emerald' : 'rose'}
        width={334}
      />
      <NoteFooter text="Activity 4.1 outcomes — wood may split in reality • NCERT pp. 42–44" />
    </LabCanvas>
  );
}

/* ── CH04-S04: Metal Foil Factory ────────────────────────────────────────── */
export function Sim04FoilFactory({ preset = 'aluminium' }) {
  const isAl = preset === 'aluminium';
  const fill = isAl ? '#e2e8f0' : '#f1f5f9';
  return (
    <LabCanvas showBench={false}>
      <rect x="24" y="18" width="592" height="300" rx="18" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
      <rect x="76" y="148" width="160" height="58" rx="4" fill={fill} stroke="#475569" strokeWidth="2" />
      <text x="156" y="138" textAnchor="middle" fill="#334155" fontSize="11" fontWeight="700">Thick Metal Slab</text>
      {/* Rollers */}
      <circle cx="300" cy="140" r="32" fill="#64748b" stroke="#0f172a" strokeWidth="2" />
      <circle cx="300" cy="216" r="32" fill="#64748b" stroke="#0f172a" strokeWidth="2" />
      {/* Ultra-thin foil sheet */}
      <rect x="330" y="174" width="234" height="8" rx="2" fill={fill} stroke="#475569" strokeWidth="1.5" />
      <text x="448" y="160" textAnchor="middle" fill="#0f766e" fontSize="11.5" fontWeight="800">
        {isAl ? 'Thin Aluminium Foil (Food Wrap)' : 'Ultra-Thin Silver Foil (Varak)'}
      </text>
      <StatusPill x="320" y="42" text="High Malleability Lets Metals Roll into Thin Foils" tone="teal" width={340} />
      <NoteFooter text="Qualitative thickness comparison — no quantitative manufacturing model • NCERT p. 43" />
    </LabCanvas>
  );
}

/* ── CH04-S05: Metal Property Exceptions ─────────────────────────────────── */
const EX_DATA = {
  iron: { title: 'Iron (Typical Metal)', state: 'Hard Solid', note: 'Hard, strong, difficult to cut with a knife', tone: 'teal', fill: '#64748b' },
  sodium: { title: 'Sodium (Exception)', state: 'Soft Solid', note: 'So soft it can be sliced with a knife (reactive!)', tone: 'amber', fill: '#cbd5e1' },
  potassium: { title: 'Potassium (Exception)', state: 'Soft Solid', note: 'Very soft metal; reacts vigorously with air/water', tone: 'amber', fill: '#d6d3d1' },
  mercury: { title: 'Mercury (Exception)', state: 'Liquid at Room Temp', note: 'Only common metal that is liquid at room temperature', tone: 'sky', fill: '#94a3b8' },
};

export function Sim05Exceptions({ preset = 'mercury' }) {
  const e = EX_DATA[preset] || EX_DATA.mercury;
  return (
    <LabCanvas showBench={false}>
      <rect x="24" y="18" width="592" height="300" rx="18" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
      {/* Sealed display jar */}
      <g transform="translate(195, 178)">
        <rect x="-66" y="-82" width="132" height="164" rx="14" fill="#e0f2fe" fillOpacity="0.45" stroke="#475569" strokeWidth="2.4" />
        <rect x="-54" y="-94" width="108" height="16" rx="4" fill="#334155" />
        {preset === 'mercury' ? (
          <path d="M -56 26 Q -20 10 18 26 T 56 22 L 56 72 L -56 72 Z" fill={e.fill} stroke="#334155" strokeWidth="1.5" />
        ) : (
          <rect x="-38" y="8" width="76" height="62" rx="6" fill={e.fill} stroke="#334155" strokeWidth="2" />
        )}
        <text x="0" y="102" textAnchor="middle" fill="#475569" fontSize="10.5" fontWeight="700">Sealed Virtual Display</text>
      </g>
      <g transform="translate(450, 174)">
        <rect x="-132" y="-68" width="264" height="136" rx="14" fill="#fff" stroke="#cbd5e1" strokeWidth="1.5" />
        <StatusPill x="0" y="-36" text={e.title} tone={e.tone} width={220} />
        <text x="0" y="4" textAnchor="middle" fill="#0f172a" fontSize="16" fontWeight="800">{e.state}</text>
        <text x="0" y="34" textAnchor="middle" fill="#475569" fontSize="10.5">{e.note}</text>
      </g>
      <NoteFooter text="Hazardous metals (Na, K, Hg) are shown virtually only — never handle directly • NCERT p. 43" />
    </LabCanvas>
  );
}

/* ── CH04-S06: Metal Wire Drawing Factory ────────────────────────────────── */
export function Sim06Ductility({ preset = 'copper' }) {
  const ductile = preset !== 'sulfur';
  const color = preset === 'copper' ? '#ea580c' : preset === 'gold' ? '#eab308' : preset === 'aluminium' ? '#94a3b8' : '#facc15';
  return (
    <LabCanvas showBench={false}>
      <rect x="24" y="18" width="592" height="300" rx="18" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
      <rect x="76" y="156" width="136" height="44" rx="5" fill={color} stroke="#1e293b" strokeWidth="2" />
      {/* Drawing die */}
      <polygon points="222,102 276,102 276,170 222,148" fill="#334155" />
      <polygon points="222,254 276,254 276,186 222,208" fill="#334155" />
      {ductile ? (
        <line x1="276" y1="178" x2="564" y2="178" stroke={color} strokeWidth="9" strokeLinecap="round" />
      ) : (
        <g fill={color} stroke="#475569" strokeWidth="1.2">
          <circle cx="310" cy="196" r="8" />
          <circle cx="336" cy="212" r="7" />
          <circle cx="294" cy="222" r="6" />
          <text x="412" y="182" textAnchor="middle" fill="#be123c" fontSize="13" fontWeight="800">Crumbles — Not Ductile!</text>
        </g>
      )}
      <StatusPill x="320" y="42" text={ductile ? `${preset.toUpperCase()}: Drawn into Thin Wire (Ductile!)` : 'Sulfur (Non-metal): Cannot Be Drawn into Wire'} tone={ductile ? 'emerald' : 'rose'} width={334} />
      <NoteFooter text="Qualitative ductility model — no exact drawing forces • NCERT pp. 44–45" />
    </LabCanvas>
  );
}

/* ── CH04-S07: Steel Wire Rope Explorer ──────────────────────────────────── */
export function Sim07WireRope({ preset = 'crane' }) {
  const isCrane = preset === 'crane';
  return (
    <LabCanvas showBench={false}>
      <rect x="24" y="18" width="592" height="300" rx="18" fill="#f0f9ff" stroke="#cbd5e1" strokeWidth="1.5" />
      {isCrane ? (
        <g>
          <path d="M 105 268 L 105 92 L 420 92" fill="none" stroke="#d97706" strokeWidth="16" strokeLinecap="round" />
          <line x1="365" y1="92" x2="365" y2="212" stroke="#334155" strokeWidth="6" />
          <rect x="315" y="212" width="100" height="54" rx="6" fill="#64748b" stroke="#0f172a" strokeWidth="2" />
          <text x="365" y="244" textAnchor="middle" fill="#fff" fontSize="11.5" fontWeight="800">Heavy Load</text>
        </g>
      ) : (
        <g>
          <rect x="135" y="94" width="22" height="176" fill="#475569" />
          <rect x="483" y="94" width="22" height="176" fill="#475569" />
          <rect x="65" y="218" width="510" height="18" fill="#64748b" />
          <path d="M 146 98 Q 320 206 494 98" fill="none" stroke="#1e293b" strokeWidth="6" />
          {[200, 240, 280, 320, 360, 400, 440].map((sx) => (
            <line key={sx} x1={sx} y1={154} x2={sx} y2="218" stroke="#334155" strokeWidth="2.5" />
          ))}
        </g>
      )}
      <StatusPill x="320" y="42" text={isCrane ? 'Crane: Stranded Steel Wire Rope Lifts Loads' : 'Suspension Bridge: Steel Cables Hold Deck'} tone="teal" width={334} />
      <NoteFooter text="Steel is an alloy of iron — no engineering load ratings implied • NCERT p. 45" />
    </LabCanvas>
  );
}

/* ── CH04-S08: Drop and Listen (Activity 4.2 — Sonority) ─────────────────── */
export function Sim08Sonority({ preset = 'spoon' }) {
  const sonorous = preset === 'spoon' || preset === 'coin';
  return (
    <LabCanvas showBench={false}>
      <rect x="24" y="18" width="592" height="300" rx="18" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
      <rect x="105" y="256" width="430" height="22" rx="4" fill="#475569" />
      <g transform="translate(320, 232)">
        {sonorous && (
          <>
            <circle cx="0" cy="0" r="34" fill="none" stroke="#0f766e" strokeWidth="2.5" className="c7s4-ring" />
            <circle cx="0" cy="0" r="54" fill="none" stroke="#0284c7" strokeWidth="2" className="c7s4-ring" />
          </>
        )}
        {preset === 'spoon' ? (
          <g>
            <ellipse cx="0" cy="-18" rx="16" ry="22" fill="#cbd5e1" stroke="#334155" strokeWidth="2" />
            <rect x="-5" y="2" width="10" height="36" rx="4" fill="#94a3b8" stroke="#334155" strokeWidth="1.6" />
          </g>
        ) : preset === 'coin' ? (
          <g>
            <circle cx="0" cy="-6" r="24" fill="#eab308" stroke="#854d0e" strokeWidth="2.2" />
            <circle cx="0" cy="-6" r="16" fill="none" stroke="#a16207" strokeWidth="1.6" />
          </g>
        ) : (
          <circle cx="0" cy="-6" r="24" fill={preset === 'coal' ? '#1e293b' : '#a16207'} stroke="#334155" strokeWidth="2" />
        )}
      </g>
      <StatusPill
        x="320"
        y="42"
        text={sonorous ? `${preset.toUpperCase()}: Clear RINGING Sound (Sonorous!)` : `${preset.toUpperCase()}: DULL Thud (Not Sonorous)`}
        tone={sonorous ? 'emerald' : 'slate'}
        width={330}
      />
      <NoteFooter text="Sound captions represent typical ringing vs dull sounds (depends on geometry & support) • NCERT pp. 45–46" />
    </LabCanvas>
  );
}
