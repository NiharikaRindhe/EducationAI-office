// CH05-S21 through CH05-S27: Burning candle anatomy, Reversibility, Sorting, Curd, Ripening/Decay, Compost, Air Pollution.
import { useState } from 'react';
import { LabCanvas, StatusPill, NoteFooter } from './ChangePrimitives';
import ScenePhoto from '../../shared/ScenePhoto';
import { SCENE_PHOTOS } from '../../shared/scenePhotos';

export function Sim21CandleAnatomy({ preset = 'overview' }) {
  return (
    <LabCanvas showBench={false}>
      <rect x="24" y="18" width="592" height="300" rx="18" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
      <ScenePhoto src={SCENE_PHOTOS.candleLit} x={56} y={68} w={196} h={216} />
      <g fontSize="11.5" fontWeight="700">
        <line x1="252" y1="108" x2="292" y2="108" stroke="#be123c" strokeWidth="2" opacity={preset === 'melt' ? 0.25 : 1} />
        <text x="300" y="112" fill="#be123c" opacity={preset === 'melt' ? 0.25 : 1}>Wax vapour burns → Chemical Change!</text>
        <line x1="252" y1="162" x2="292" y2="162" stroke="#0284c7" strokeWidth="2" opacity={preset === 'burn' ? 0.25 : 1} />
        <text x="300" y="166" fill="#0284c7" opacity={preset === 'burn' ? 0.25 : 1}>Solid wax melts → Physical Change!</text>
        <line x1="252" y1="216" x2="292" y2="216" stroke="#0f766e" strokeWidth="2" opacity={preset === 'burn' ? 0.25 : 1} />
        <text x="300" y="220" fill="#0f766e" opacity={preset === 'burn' ? 0.25 : 1}>Dripped wax solidifies → Physical Change!</text>
      </g>
      <StatusPill x="320" y="42" text="A Burning Candle Shows BOTH Physical & Chemical Changes!" tone="teal" width={368} />
      <NoteFooter text="Activity 5.7: wax vapour actually burns in the flame • NCERT p. 65" />
    </LabCanvas>
  );
}

export function Sim22Reversible({ preset = 'ice' }) {
  const m = {
    ice: { t: 'Melting Ice → Water', rev: true, kind: 'Physical • Reversible (freeze again)' },
    mat: { t: 'Rolling a Straw Mat', rev: true, kind: 'Physical • Reversible (unroll again)' },
    wheat: { t: 'Grinding Wheat to Flour', rev: false, kind: 'Physical • Irreversible' },
    chop: { t: 'Chopping Vegetables', rev: false, kind: 'Physical • Irreversible' },
    popcorn: { t: 'Popping Corn', rev: false, kind: 'Irreversible Change' },
  }[preset];
  return (
    <LabCanvas showBench={false}>
      <rect x="24" y="18" width="592" height="300" rx="18" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
      {(preset === 'ice' || preset === 'popcorn') && (
        <ScenePhoto src={preset === 'popcorn' ? SCENE_PHOTOS.popcorn : SCENE_PHOTOS.iceMelt} x={196} y={68} w={248} h={148} />
      )}
      {preset !== 'ice' && preset !== 'popcorn' && (
        <rect x="145" y="114" width="350" height="132" rx="16" fill="#fff" stroke={m.rev ? '#059669' : '#d97706'} strokeWidth="2.4" />
      )}
      <text x="320" y={preset === 'ice' || preset === 'popcorn' ? 236 : 166} textAnchor="middle" fill="#0f172a" fontSize="18" fontWeight="800">{m.t}</text>
      <StatusPill x="320" y={preset === 'ice' || preset === 'popcorn' ? 266 : 206} text={m.kind} tone={m.rev ? 'emerald' : 'amber'} width={260} />
      <NoteFooter text="Reversibility and chemical/physical classification are separate questions • NCERT pp. 66, 69" />
    </LabCanvas>
  );
}

const SORT_CHANGES = [
  { id: 'ice', label: 'Melting ice', type: 'physical' },
  { id: 'tear', label: 'Tearing paper', type: 'physical' },
  { id: 'rust', label: 'Iron rusting', type: 'chemical' },
  { id: 'curd', label: 'Milk to curd', type: 'chemical' },
  { id: 'burn', label: 'Burning wood', type: 'chemical' },
  { id: 'fold', label: 'Folding cloth', type: 'physical' },
];

export function Sim23SortChanges() {
  const [placed, setPlaced] = useState({});
  const [selected, setSelected] = useState('ice');
  function assign(t) {
    setPlaced((p) => ({ ...p, [selected]: t }));
    const next = SORT_CHANGES.find((c) => c.id !== selected && !placed[c.id]);
    if (next) setSelected(next.id);
  }
  return (
    <div className="flex h-full w-full flex-col gap-3 p-2">
      <div className="flex flex-wrap justify-center gap-1.5">
        {SORT_CHANGES.map((c) => (
          <button key={c.id} type="button" onClick={() => setSelected(c.id)} className={`rounded-full border px-2.5 py-0.5 text-xs font-bold ${selected === c.id ? 'border-teal-700 bg-teal-700 text-white' : 'border-slate-200 bg-white text-slate-700'}`}>{c.label}</button>
        ))}
      </div>
      <div className="grid flex-1 grid-cols-1 gap-3 sm:grid-cols-2">
        {[{ k: 'physical', t: 'Physical Change (No New Substance)', cls: 'border-sky-200 bg-sky-50/70', btn: 'bg-sky-600' }, { k: 'chemical', t: 'Chemical Change (New Substance Forms)', cls: 'border-rose-200 bg-rose-50/70', btn: 'bg-rose-600' }].map((g) => (
          <div key={g.k} className={`rounded-xl border p-3 ${g.cls}`}>
            <div className="text-xs font-extrabold text-slate-900">{g.t}</div>
            <button type="button" onClick={() => assign(g.k)} className={`mt-2 rounded-lg px-3 py-1 text-xs font-bold text-white ${g.btn}`}>
              Place “{SORT_CHANGES.find((c) => c.id === selected)?.label}”
            </button>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {SORT_CHANGES.filter((c) => placed[c.id] === g.k).map((c) => (
                <span key={c.id} className={`rounded-full px-2.5 py-0.5 text-xs font-bold ${c.type === g.k ? 'bg-white text-emerald-700 ring-1 ring-emerald-300' : 'bg-amber-100 text-amber-800'}`}>
                  {c.label} {c.type === g.k ? '✓' : '↺'}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function Sim24MilkCurd({ preset = 'curd' }) {
  const curd = preset === 'curd';
  return (
    <LabCanvas showBench={false}>
      <rect x="24" y="18" width="592" height="300" rx="18" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
      <ScenePhoto src={SCENE_PHOTOS.milkCurd} x={196} y={68} w={248} h={168} opacity={curd ? 1 : 0.78} />
      <text x="320" y="256" textAnchor="middle" fill="#0f172a" fontSize="16" fontWeight="800">{curd ? 'Set Curd (Semi-solid)' : 'Warm Milk + Starter'}</text>
      <text x="320" y="276" textAnchor="middle" fill="#475569" fontSize="11.5" fontWeight="700">{curd ? 'A new substance forms — this change cannot be reversed' : 'Useful bacteria begin fermentation'}</text>
      <StatusPill x="320" y="42" text="Milk → Curd: Useful Chemical Change" tone={curd ? 'emerald' : 'slate'} width={274} />
      <NoteFooter text="Qualitative fermentation overview — no food-safety timing claims • NCERT pp. 66, 70" />
    </LabCanvas>
  );
}

export function Sim25RipenDecay({ preset = 'ripe' }) {
  const m = {
    unripe: { fill: '#84cc16', label: 'Unripe Fruit', note: 'Hard & sour — still maturing', tone: 'slate' },
    ripe: { fill: '#facc15', label: 'Ripe Fruit (Desirable)', note: 'Sweet, soft, ready to eat!', tone: 'emerald' },
    spoiled: { fill: '#78350f', label: 'Spoiled Fruit (Undesirable)', note: 'Decayed — unsafe to eat', tone: 'rose' },
  }[preset];
  return (
    <LabCanvas showBench={false}>
      <rect x="24" y="18" width="592" height="300" rx="18" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
      <ScenePhoto src={SCENE_PHOTOS.bananas} x={196} y={68} w={248} h={176} />
      <text x="320" y="274" textAnchor="middle" fill="#0f172a" fontSize="12.5" fontWeight="800">{m.note}</text>
      <StatusPill x="320" y="42" text={m.label} tone={m.tone} width={250} />
      <NoteFooter text="Same natural chemical processes can be desirable or undesirable • NCERT pp. 57, 66–67" />
    </LabCanvas>
  );
}

export function Sim26Compost({ preset = 'compost' }) {
  const m = {
    scraps: { fill: '#86efac', t: '1. Plant & Kitchen Scraps', d: 'Peels, dry leaves, vegetable waste' },
    decay: { fill: '#a16207', t: '2. Microbes Break Waste Down', d: 'Chemical/biological decomposition' },
    compost: { fill: '#451a03', t: '3. Nutrient-Rich Dark Compost', d: 'Useful manure returned to garden soil!' },
  }[preset];
  return (
    <LabCanvas showBench={false}>
      <rect x="24" y="18" width="592" height="300" rx="18" fill="#f0fdf4" stroke="#86efac" strokeWidth="1.5" />
      <ScenePhoto src={SCENE_PHOTOS.compost} x={196} y={68} w={248} h={176} />
      <text x="320" y="262" textAnchor="middle" fill="#14532d" fontSize="14" fontWeight="800">{m.t}</text>
      <text x="320" y="286" textAnchor="middle" fill="#166534" fontSize="12" fontWeight="700">{m.d}</text>
      <StatusPill x="320" y="42" text="Useful Decomposition: Waste → Compost" tone="emerald" width={290} />
      <NoteFooter text="Compressed qualitative timeline — not a composting recipe • NCERT pp. 67, 70" />
    </LabCanvas>
  );
}

export function Sim27AirPollution({ preset = 'traffic' }) {
  const traf = preset === 'traffic';
  return (
    <LabCanvas showBench={false}>
      <rect x="24" y="18" width="592" height="300" rx="18" fill="#f1f5f9" stroke="#cbd5e1" strokeWidth="1.5" />
      <rect x="135" y="114" width="370" height="136" rx="16" fill="#ffffff" stroke={traf ? '#dc2626' : '#d97706'} strokeWidth="2.2" />
      <text x="320" y="164" textAnchor="middle" fill="#0f172a" fontSize="17" fontWeight="800">{traf ? 'Fuel Combustion (Vehicles)' : 'Fresh Paint Evaporation'}</text>
      <text x="320" y="198" textAnchor="middle" fill={traf ? '#be123c' : '#92400e'} fontSize="12.5" fontWeight="700">{traf ? 'Chemical change → carbon dioxide and smoke released' : 'Drying paint releases substances by evaporation'}</text>
      <StatusPill x="320" y="42" text="Both Physical & Chemical Processes Can Affect Air" tone="amber" width={348} />
      <NoteFooter text="No invented emission numbers • NCERT p. 67" />
    </LabCanvas>
  );
}
