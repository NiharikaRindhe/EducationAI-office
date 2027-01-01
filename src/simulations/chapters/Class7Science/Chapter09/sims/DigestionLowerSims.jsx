// Class 7 Science Chapter 9 — Lower Digestion, Absorption & Egestion (S09–S16)
import { LabCanvas, StatusPill, NoteFooter, TokenBadge } from './BioPrimitives';
import ScenePhoto from '../../shared/ScenePhoto';
import { SCENE_PHOTOS } from '../../shared/scenePhotos';

/* S09 — Unfold the Alimentary Canal */
export function Sim09UnfoldCanal({ preset = 'stretched' }) {
  return (
    <LabCanvas showBench={false}>
      {preset === 'stretched' ? (
        <g>
          <text x="320" y="54" textAnchor="middle" fill="#334155" fontSize="13.5" fontWeight="700">Stretched Comparison (Schematic Lengths)</text>
          {/* Small intestine ~6 m, narrow */}
          <rect x="64" y="114" width="512" height="24" rx="12" fill="#f59e0b" stroke="#92400e" strokeWidth="2" />
          <text x="320" y="102" textAnchor="middle" fill="#92400e" fontSize="12" fontWeight="700">Small Intestine (~6 m long, narrower)</text>
          {/* Large intestine ~1.5 m, wider */}
          <rect x="64" y="208" width="128" height="48" rx="14" fill="#0f766e" stroke="#115e59" strokeWidth="2" />
          <text x="208" y="236" fill="#0f766e" fontSize="12" fontWeight="700">Large Intestine (~1.5 m long, wider)</text>
        </g>
      ) : (
        <g>
          <text x="320" y="48" textAnchor="middle" fill="#334155" fontSize="13.5" fontWeight="700">Folded Inside Abdomen</text>
          <rect x="206" y="88" width="228" height="178" rx="34" fill="none" stroke="#0f766e" strokeWidth="26" />
          <path d="M 248 134 Q 320 112 392 140 Q 320 166 248 176 Q 320 198 392 214 Q 320 238 258 232" fill="none" stroke="#f59e0b" strokeWidth="14" strokeLinecap="round" />
          <StatusPill x={132} y={178} text="Large Intestine" tone="teal" width={124} />
          <StatusPill x={508} y={178} text="Small Intestine" tone="amber" width={124} />
        </g>
      )}
      <NoteFooter text="The small intestine is much longer than the large intestine—it is called ‘small’ because it is narrower." />
    </LabCanvas>
  );
}

/* S10 — Bile and Fat Droplets */
export function Sim10BileFats({ preset = 'after' }) {
  const after = preset === 'after';
  return (
    <LabCanvas showBench={false}>
      <rect x="64" y="72" width="512" height="206" rx="18" fill={after ? '#ecfdf5' : '#fef3c7'} stroke={after ? '#10b981' : '#f59e0b'} strokeWidth="2" />
      {!after ? (
        <g>
          <circle cx="220" cy="176" r="46" fill="#eab308" stroke="#a16207" strokeWidth="2" />
          <circle cx="400" cy="176" r="42" fill="#eab308" stroke="#a16207" strokeWidth="2" />
          <StatusPill x={320} y={42} text="Large Fat Drops + Acidic Contents" tone="amber" width={256} />
        </g>
      ) : (
        <g>
          {Array.from({ length: 18 }).map((_, i) => (
            <circle key={i} cx={126 + (i % 6) * 76} cy={126 + Math.floor(i / 6) * 52} r="13" fill="#eab308" stroke="#a16207" strokeWidth="1.5" />
          ))}
          <StatusPill x={320} y={42} text="Bile Breaks Fat Into Tiny Drops & Reduces Acidity" tone="emerald" width={332} />
        </g>
      )}
      <NoteFooter text="Bile (from the liver) emulsifies fats into smaller droplets—enzymes complete fat digestion later." />
    </LabCanvas>
  );
}

/* S11 — Pancreatic and Intestinal Juices */
export function Sim11DigestiveJuices({ preset = 'after' }) {
  const after = preset === 'after';
  const rows = [
    { from: 'Carbohydrates', to: 'Simpler Sugars (Glucose)', y: 112, c: '#d97706' },
    { from: 'Proteins', to: 'Amino Acids', y: 182, c: '#7c3aed' },
    { from: 'Fats', to: 'Fatty Acids + Glycerol', y: 252, c: '#0f766e' },
  ];
  return (
    <LabCanvas showBench={false}>
      <StatusPill x={320} y={44} text={after ? 'Juices Complete Digestion in Small Intestine' : 'Complex Nutrients Entering Small Intestine'} tone="teal" width={296} />
      {rows.map((r) => (
        <g key={r.from}>
          <rect x="78" y={r.y - 22} width="184" height="44" rx="12" fill={r.c} opacity={after ? 0.35 : 0.9} />
          <text x="170" y={r.y + 5} textAnchor="middle" fill={after ? r.c : '#fff'} fontSize="13" fontWeight="700">{r.from}</text>
          <text x="320" y={r.y + 6} textAnchor="middle" fill={r.c} fontSize="22" fontWeight="700">→</text>
          <rect x="378" y={r.y - 22} width="194" height="44" rx="12" fill={after ? r.c : '#f1f5f9'} opacity={after ? 0.95 : 0.7} />
          <text x="475" y={r.y + 5} textAnchor="middle" fill={after ? '#fff' : '#64748b'} fontSize="11.5" fontWeight="700">{r.to}</text>
        </g>
      ))}
      <NoteFooter text="Pancreatic juice and intestinal juice break food into simple soluble units." />
    </LabCanvas>
  );
}

/* S12 — Finger-like Projections and Absorption */
export function Sim12Villi({ preset = 'folded' }) {
  const folded = preset === 'folded';
  return (
    <LabCanvas showBench={false}>
      {folded ? (
        <g>
          <rect x="34" y="64" width="318" height="236" rx="16" fill="#fef3c7" stroke="#f59e0b" strokeWidth="1.5" />
          <text x="193" y="90" textAnchor="middle" fill="#92400e" fontSize="11" fontWeight="700">Digested Nutrients Inside Lumen</text>
          <path
            d="M 34 246 L 50 246 Q 66 132 82 246 L 102 246 Q 118 132 134 246 L 154 246 Q 170 132 186 246 L 206 246 Q 222 132 238 246 L 258 246 Q 274 132 290 246 L 310 246 Q 326 132 342 246 L 352 246 L 352 300 L 34 300 Z"
            fill="#fca5a5"
            stroke="#e11d48"
            strokeWidth="2.2"
          />
          <text x="193" y="280" textAnchor="middle" fill="#7f1d1d" fontSize="10.8" fontWeight="700">Blood Vessels Absorb Nutrients</text>
          <g>
            <rect x="366" y="76" width="242" height="202" rx="12" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.5" />
            <ScenePhoto src={SCENE_PHOTOS.intestinalVilli} x={374} y={84} w={226} h={168} />
            <text x="487" y="268" textAnchor="middle" fill="#334155" fontSize="10.2" fontWeight="700">Villus Cross-Section (CC BY-SA 3.0)</text>
          </g>
        </g>
      ) : (
        <g>
          <rect x="52" y="64" width="536" height="236" rx="16" fill="#fef3c7" stroke="#f59e0b" strokeWidth="1.5" />
          <text x="320" y="92" textAnchor="middle" fill="#92400e" fontSize="12" fontWeight="700">Digested Nutrients Inside Small Intestine</text>
          <rect x="52" y="226" width="536" height="74" fill="#fca5a5" stroke="#e11d48" strokeWidth="2.5" />
          <text x="320" y="280" textAnchor="middle" fill="#7f1d1d" fontSize="12" fontWeight="700">Blood Vessels (Transport Absorbed Nutrients)</text>
        </g>
      )}
      <StatusPill x={320} y={36} text={folded ? 'Finger-like Projections → Large Surface Area' : 'Flat Wall → Much Smaller Surface Area'} tone={folded ? 'emerald' : 'amber'} width={298} />
      <NoteFooter text="Simplified view: some absorbed fats enter lymph before joining blood circulation." />
    </LabCanvas>
  );
}

/* S13 — Celiac Disease Awareness */
export function Sim13Celiac({ preset = 'healthy' }) {
  return (
    <LabCanvas showBench={false}>
      {preset !== 'millets' ? (
        <g>
          <rect x="64" y="64" width="512" height="224" rx="16" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
          <path
            d={
              preset === 'healthy'
                ? 'M 64 236 L 96 236 Q 114 126 132 236 L 166 236 Q 184 126 202 236 L 236 236 Q 254 126 272 236 L 306 236 Q 324 126 342 236 L 376 236 Q 394 126 412 236 L 446 236 Q 464 126 482 236 L 576 236 L 576 288 L 64 288 Z'
                : 'M 64 236 Q 140 206 216 236 Q 292 214 368 236 Q 444 210 520 236 L 576 236 L 576 288 L 64 288 Z'
            }
            fill={preset === 'healthy' ? '#86efac' : '#fdba74'}
            stroke={preset === 'healthy' ? '#16a34a' : '#ea580c'}
            strokeWidth="2.5"
          />
          <StatusPill
            x={320}
            y={38}
            text={preset === 'healthy' ? 'Healthy Lining: Strong Absorption' : 'Damaged Lining: Reduced Absorption'}
            tone={preset === 'healthy' ? 'emerald' : 'orange'}
            width={266}
          />
        </g>
      ) : (
        <g>
          <text x="320" y="54" textAnchor="middle" fill="#0f766e" fontSize="14" fontWeight="700">Naturally Gluten-Free Millet Examples</text>
          {['Jowar (Sorghum)', 'Bajra (Pearl Millet)', 'Ragi (Finger Millet)'].map((m, i) => (
            <g key={m} transform={`translate(${120 + (i % 2) * 212}, ${112 + Math.floor(i / 2) * 84})`}>
              <rect x="0" y="0" width="188" height="58" rx="14" fill="#ecfdf5" stroke="#059669" strokeWidth="2" />
              <text x="94" y="34" textAnchor="middle" fill="#065f46" fontSize="12.5" fontWeight="700">{m}</text>
            </g>
          ))}
        </g>
      )}
      <NoteFooter text="Educational awareness only—not medical advice or a diagnostic tool." />
    </LabCanvas>
  );
}

/* S14 — Large Intestine and Water Absorption */
export function Sim14LargeIntestine({ preset = 'absorb' }) {
  const water = { enter: 1, absorb: 0.55, semi: 0.2 }[preset] ?? 0.55;
  return (
    <LabCanvas showBench={false}>
      <rect x="74" y="114" width="492" height="92" rx="44" fill="#99f6e4" stroke="#0f766e" strokeWidth="3.5" />
      <text x="320" y="108" textAnchor="middle" fill="#0f766e" fontSize="12" fontWeight="700">Large intestine</text>
      <rect x="92" y="132" width={preset === 'semi' ? 280 : 420} height="56" rx="28" fill="#b45309" opacity={1 - water * 0.4} />
      {preset !== 'enter' && (
        <>
          <TokenBadge x={200} y={248} text="H₂O" fill="#0284c7" r={16} />
          <TokenBadge x={320} y={248} text="Salts" fill="#0284c7" r={16} />
          <TokenBadge x={440} y={248} text="H₂O" fill="#0284c7" r={16} />
          <text x="320" y="286" textAnchor="middle" fill="#0369a1" fontSize="11.5" fontWeight="700">Water &amp; salts absorbed back into body</text>
        </>
      )}
      <StatusPill
        x={320}
        y={46}
        text={preset === 'enter' ? 'Watery Undigested Material Enters' : preset === 'absorb' ? 'Water & Salts Reabsorbed' : 'Waste Becomes Semi-Solid'}
        tone="teal"
        width={262}
      />
      <NoteFooter text="The large intestine absorbs most remaining water and some salts from undigested food." />
    </LabCanvas>
  );
}

/* S15 — Rectum and Egestion */
export function Sim15RectumEgestion({ preset = 'rectum' }) {
  const stage = { colon: 0, rectum: 1, egest: 2 }[preset] ?? 1;
  return (
    <LabCanvas showBench={false}>
      <path d="M 180 62 Q 320 62 320 132 L 320 256" fill="none" stroke="#0f766e" strokeWidth="52" strokeLinecap="round" opacity="0.28" />
      <text x="168" y="58" fill="#0f766e" fontSize="12" fontWeight="700">Large intestine (colon)</text>
      <ellipse cx="320" cy="202" rx="44" ry="32" fill="#99f6e4" stroke="#0f766e" strokeWidth="2.5" />
      <text x="416" y="206" fill="#0f766e" fontSize="12" fontWeight="700">Rectum</text>
      <circle cx="320" cy={stage === 0 ? 96 : stage === 1 ? 202 : 284} r="18" fill="#92400e" />
      <text x="416" y="282" fill="#334155" fontSize="12" fontWeight="700">Anus (Exit)</text>
      <StatusPill
        x={320}
        y={38}
        text={stage === 0 ? 'Undigested Waste Travels from Colon' : stage === 1 ? 'Stored Briefly in Rectum' : 'Egestion Removes Solid Waste'}
        tone="teal"
        width={266}
      />
      <NoteFooter text="Egestion removes undigested solid waste through the anus." />
    </LabCanvas>
  );
}

/* S16 — Fibre and Digestive Health */
export function Sim16FibreHealth({ preset = 'fibre' }) {
  const items =
    preset === 'fibre'
      ? ['Whole Grains', 'Fresh Fruits', 'Leafy Vegetables', 'Pulses & Lentils']
      : ['Curd (Dahi)', 'Buttermilk (Chaas)', 'Idli / Dosa Batter', 'Pickled Veg (Sample)'];

  return (
    <LabCanvas showBench={false}>
      <StatusPill
        x={320}
        y={48}
        text={preset === 'fibre' ? 'Fibre Helps Smooth Waste Movement' : 'Fermented Foods Support Helpful Gut Bacteria'}
        tone={preset === 'fibre' ? 'emerald' : 'amber'}
        width={306}
      />
      {items.map((item, i) => (
        <g key={item} transform={`translate(${108 + (i % 2) * 224}, ${106 + Math.floor(i / 2) * 86})`}>
          <rect x="0" y="0" width="200" height="60" rx="14" fill={preset === 'fibre' ? '#ecfdf5' : '#fffbeb'} stroke={preset === 'fibre' ? '#059669' : '#d97706'} strokeWidth="2" />
          <text x="100" y="35" textAnchor="middle" fill="#0f172a" fontSize="12.5" fontWeight="700">{item}</text>
        </g>
      ))}
      <NoteFooter text="Eating fibre-rich foods, fermented foods, and drinking clean water supports gut health." />
    </LabCanvas>
  );
}
