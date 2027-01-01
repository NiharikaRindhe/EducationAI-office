// CH05-S28 through CH05-S37: Weathering, Soil, Erosion, Deposition, Landslides, Lemon Ink, Yeast, Chameleon, Venn Diagram.
import { useState } from 'react';
import { LabCanvas, Beaker, StatusPill, NoteFooter, FizzBubbles } from './ChangePrimitives';
import ScenePhoto from '../../shared/ScenePhoto';
import { SCENE_PHOTOS } from '../../shared/scenePhotos';

export function Sim28PhysicalWeathering({ preset = 'roots' }) {
  const m = {
    roots: 'Tree roots grow inside cracks and pry rocks apart',
    ice: 'Water freezes & expands inside cracks → wedges rock open',
    temp: 'Repeated heating & cooling slowly fractures outer rock',
  }[preset];
  return (
    <LabCanvas showBench={false}>
      <rect x="24" y="18" width="592" height="300" rx="18" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
      <ScenePhoto src={SCENE_PHOTOS.weatheredRock} x={150} y={68} w={340} h={196} />
      <path d="M 320 112 L 306 164 L 332 204 L 316 254" fill="none" stroke={preset === 'ice' ? '#38bdf8' : preset === 'roots' ? '#15803d' : '#f97316'} strokeWidth="8" strokeLinecap="round" />
      <StatusPill x="320" y="42" text={`Physical Weathering (${preset.toUpperCase()})`} tone="teal" width={264} />
      <text x="320" y="286" textAnchor="middle" fill="#334155" fontSize="12" fontWeight="700">{m}</text>
      <NoteFooter text="Breaks rock into smaller pieces without changing rock composition • NCERT p. 67" />
    </LabCanvas>
  );
}

export function Sim29ChemicalWeathering({ preset = 'weathered' }) {
  const w = preset === 'weathered';
  return (
    <LabCanvas showBench={false}>
      <rect x="24" y="18" width="592" height="300" rx="18" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
      <ScenePhoto src={SCENE_PHOTOS.weatheredRock} x={150} y={68} w={340} h={196} opacity={w ? 1 : 0.82} />
      <text x="320" y="278" textAnchor="middle" fill="#0f172a" fontSize="14" fontWeight="800">Dark Basalt Rock</text>
      {w && <text x="320" y="78" textAnchor="middle" fill="#9a3412" fontSize="12" fontWeight="800">Reddish Iron Oxide Layer</text>}
      <StatusPill x="320" y="42" text={w ? 'Moist Air Alters Minerals → Chemical Weathering' : 'Fresh Unweathered Basalt'} tone={w ? 'amber' : 'slate'} width={334} />
      <NoteFooter text="New mineral substances form slowly at the surface • NCERT p. 67" />
    </LabCanvas>
  );
}

export function Sim30RocksToSoil({ preset = 'soil' }) {
  const stage = preset === 'bedrock' ? 0 : preset === 'cracked' ? 1 : 2;
  return (
    <LabCanvas showBench={false}>
      <rect x="24" y="18" width="592" height="300" rx="18" fill="#f0f9ff" stroke="#cbd5e1" strokeWidth="1.5" />
      <rect x="24" y="220" width="592" height="98" rx="10" fill="#64748b" />
      {stage >= 1 && <rect x="24" y="172" width="592" height="52" fill="#a8a29e" />}
      {stage >= 2 && <rect x="24" y="128" width="592" height="48" fill="#78350f" />}
      {stage >= 2 && <rect x="24" y="116" width="592" height="16" fill="#22c55e" />}
      <StatusPill x="320" y="42" text={stage === 0 ? 'Stage 1: Solid Bedrock' : stage === 1 ? 'Stage 2: Weathered Rock Fragments' : 'Stage 3: Soil (+ Organic Matter, Air & Water)'} tone="emerald" width={348} />
      <NoteFooter text="Soil forms slowly from weathered rock + humus, water, air & organisms • NCERT pp. 67–68" />
    </LabCanvas>
  );
}

export function Sim31Erosion({ preset = 'river_fast' }) {
  const fast = preset !== 'river_slow';
  const wind = preset === 'wind';
  return (
    <LabCanvas showBench={false}>
      <rect x="24" y="18" width="592" height="300" rx="18" fill={wind ? '#fffbeb' : '#e0f2fe'} stroke="#cbd5e1" strokeWidth="1.5" />
      <ScenePhoto src={SCENE_PHOTOS.riverErosion} x={78} y={68} w={484} h={196} />
      <path d="M 48 246 L 592 246" stroke={wind ? '#d97706' : '#0284c7'} strokeWidth={fast ? '8' : '4'} className="c7s5-flow" />
      <StatusPill x="320" y="42" text={wind ? 'Wind Erosion: Carries Fine Sand & Dust' : fast ? 'Fast River: Erodes & Carries Sediments' : 'Slow River: Deposits Sediments on Bed'} tone="teal" width={320} />
      <NoteFooter text="Weathering breaks rocks; erosion transports fragments elsewhere • NCERT p. 68" />
    </LabCanvas>
  );
}

export function Sim32SedimentsRock({ preset = 'rock' }) {
  return (
    <LabCanvas showBench={false}>
      <rect x="24" y="18" width="592" height="300" rx="18" fill="#e0f2fe" stroke="#cbd5e1" strokeWidth="1.5" />
      <rect x="96" y="218" width="448" height="36" fill="#92400e" />
      {(preset === 'burial' || preset === 'rock') && <rect x="96" y="178" width="448" height="40" fill="#b45309" />}
      {preset === 'rock' && <rect x="96" y="142" width="448" height="36" fill="#78716c" />}
      <StatusPill x="320" y="42" text={preset === 'deposit' ? '1. Sediments Settle in Layers' : preset === 'burial' ? '2. Burial Adds Weight & Pressure' : '3. Compaction & Cementation → Sedimentary Rock'} tone="amber" width={352} />
      <NoteFooter text="Long-term geological process — time greatly compressed • NCERT p. 68" />
    </LabCanvas>
  );
}

export function Sim33Landslide({ preset = 'trees' }) {
  const trees = preset === 'trees';
  return (
    <LabCanvas showBench={false}>
      <rect x="24" y="18" width="592" height="300" rx="18" fill="#f0f9ff" stroke="#cbd5e1" strokeWidth="1.5" />
      <polygon points="48,284 48,118 548,284" fill="#92400e" stroke="#451a03" strokeWidth="2" />
      {trees ? (
        [120, 210, 300, 390].map((tx, i) => (
          <g key={tx} transform={`translate(${tx}, ${142 + i * 30})`}>
            <rect x="-4" y="-26" width="8" height="26" fill="#713f12" />
            <circle cx="0" cy="-34" r="18" fill="#16a34a" />
          </g>
        ))
      ) : (
        <g fill="#78716c">
          <circle cx="380" cy="242" r="11" />
          <circle cx="426" cy="260" r="13" />
          <circle cx="478" cy="274" r="10" />
        </g>
      )}
      <StatusPill x="320" y="42" text={trees ? 'Vegetation Roots Hold Soil & Reduce Erosion' : 'Bare Slope: Rain Washes Soil & Stones Downhill'} tone={trees ? 'emerald' : 'rose'} width={348} />
      <NoteFooter text="Illustrative slope comparison — not an engineering landslide model • NCERT pp. 68, 71" />
    </LabCanvas>
  );
}

export function Sim34LemonInk({ preset = 'warmed' }) {
  const col = preset === 'wet' ? '#fef08a' : preset === 'dry' ? '#f8fafc' : '#78350f';
  return (
    <LabCanvas showBench={false}>
      <rect x="24" y="18" width="592" height="300" rx="18" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
      <rect x="165" y="106" width="310" height="156" rx="12" fill="#ffffff" stroke="#94a3b8" strokeWidth="2" />
      <text x="320" y="192" textAnchor="middle" fill={col} fontSize="28" fontWeight="800" letterSpacing="2">SCIENCE!</text>
      <StatusPill x="320" y="42" text={preset === 'wet' ? 'Wet Lemon Ink (Physical Drying Next)' : preset === 'dry' ? 'Dried: Looks Invisible' : 'Warmed: Browns via Chemical Change!'} tone={preset === 'warmed' ? 'amber' : 'slate'} width={316} />
      <NoteFooter text="Virtual demo only — no real heating instructions • NCERT p. 71" />
    </LabCanvas>
  );
}

export function Sim35YeastBalloon({ preset = 'inflated' }) {
  const big = preset !== 'start';
  return (
    <LabCanvas benchY={292}>
      <rect x="24" y="18" width="592" height="296" rx="18" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
      <Beaker x="165" y="148" w={104} h={132} fillRatio={0.58} liquidColor="#fde68a" label="Sugar + Yeast" />
      <ellipse cx="217" cy={big ? 104 : 138} rx={big ? 38 : 16} ry={big ? 44 : 14} fill="#fb7185" stroke="#be123c" strokeWidth="2" />
      {big && <FizzBubbles cx={217} cy={200} />}
      {preset === 'lime' && <Beaker x="395" y="148" w={104} h={132} fillRatio={0.62} liquidColor="#f1f5f9" liquidOpacity={0.95} label="Milky! (CO₂)" />}
      <StatusPill x="320" y="42" text="Yeast Fermentation Releases CO₂ → Inflates Balloon" tone="emerald" width={348} />
      <NoteFooter text="Balloon stretching = physical; CO₂ fermentation = chemical • NCERT p. 72" />
    </LabCanvas>
  );
}

export function Sim36Chameleon({ preset = 'alert' }) {
  return (
    <LabCanvas showBench={false}>
      <rect x="24" y="18" width="592" height="300" rx="18" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
      <ScenePhoto src={preset === 'calm' ? SCENE_PHOTOS.chameleonGreen : SCENE_PHOTOS.chameleonOrange} x={170} y={68} w={300} h={196} />
      <StatusPill x="320" y="42" text={`Chameleon Skin State: ${preset.toUpperCase()} (Reversible)`} tone="teal" width={320} />
      <NoteFooter text="Biological colour change also relates to temperature & signalling • NCERT p. 72" />
    </LabCanvas>
  );
}

const VENN_ITEMS = [
  { id: 'tear', label: 'Tearing paper', region: 'physical' },
  { id: 'ice', label: 'Melting ice', region: 'physical' },
  { id: 'fold', label: 'Folding clothes', region: 'physical' },
  { id: 'ripe', label: 'Ripening of fruit', region: 'chemical' },
  { id: 'rust', label: 'Rusting iron', region: 'chemical' },
  { id: 'curd', label: 'Milk → curd', region: 'chemical' },
  { id: 'mag', label: 'Burning magnesium', region: 'chemical' },
  { id: 'soda', label: 'Vinegar + baking soda', region: 'chemical' },
  { id: 'candle', label: 'Burning candle', region: 'both' },
];

export function Sim37VennDiagram() {
  const [placed, setPlaced] = useState({});
  const [sel, setSel] = useState('candle');
  function put(region) {
    setPlaced((p) => ({ ...p, [sel]: region }));
    const nxt = VENN_ITEMS.find((i) => i.id !== sel && !placed[i.id]);
    if (nxt) setSel(nxt.id);
  }
  return (
    <div className="flex h-full w-full flex-col gap-2.5 p-2">
      <div className="flex flex-wrap justify-center gap-1.5">
        {VENN_ITEMS.map((i) => (
          <button key={i.id} type="button" onClick={() => setSel(i.id)} className={`rounded-full border px-2.5 py-0.5 text-xs font-bold ${sel === i.id ? 'border-teal-700 bg-teal-700 text-white' : 'border-slate-200 bg-white text-slate-700'}`}>{i.label}</button>
        ))}
      </div>
      <div className="grid flex-1 grid-cols-1 gap-2 sm:grid-cols-3">
        {[{ k: 'physical', t: 'Physical Only', cls: 'border-sky-200 bg-sky-50/70', b: 'bg-sky-600' }, { k: 'both', t: 'BOTH (Overlap)', cls: 'border-teal-300 bg-teal-50', b: 'bg-teal-700' }, { k: 'chemical', t: 'Chemical Only', cls: 'border-rose-200 bg-rose-50/70', b: 'bg-rose-600' }].map((r) => (
          <div key={r.k} className={`rounded-xl border p-2.5 ${r.cls}`}>
            <div className="text-xs font-extrabold text-slate-900">{r.t}</div>
            <button type="button" onClick={() => put(r.k)} className={`mt-2 w-full rounded-lg px-2 py-1 text-[11px] font-bold text-white ${r.b}`}>
              Place “{VENN_ITEMS.find((i) => i.id === sel)?.label}”
            </button>
            <div className="mt-2 flex flex-wrap gap-1">
              {VENN_ITEMS.filter((i) => placed[i.id] === r.k).map((i) => (
                <span key={i.id} className={`rounded-full px-2 py-0.5 text-[10.5px] font-bold ${i.region === r.k ? 'bg-white text-emerald-700 ring-1 ring-emerald-300' : 'bg-amber-100 text-amber-800'}`}>
                  {i.label} {i.region === r.k ? '✓' : '↺'}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
