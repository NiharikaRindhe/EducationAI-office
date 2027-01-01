// CH04-S09 through CH04-S16: Heat spoons, Cooking Pan, Activity 4.4 Electrical Lab, Safety Toolkit, Rusting, Corrosion, Coatings, Iron Pillar.
import { useState } from 'react';
import { CH04_MATERIALS } from '../ch04Configs';
import { LabCanvas, Beaker, HeatWave, DryCell, IncandescentLamp, StatusPill, NoteFooter } from './MetalPrimitives';
import ScenePhoto from '../../shared/ScenePhoto';
import { SCENE_PHOTOS } from '../../shared/scenePhotos';

/* ── CH04-S09: Metal & Wooden Spoon Experiment (Activity 4.3) ────────────── */
export function Sim09SpoonsHeat({ preset = 'later' }) {
  const hot = preset === 'later';
  return (
    <LabCanvas benchY={292}>
      <rect x="24" y="18" width="592" height="296" rx="18" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
      <Beaker x="235" y="156" w={170} h={130} fillRatio={0.68} liquidColor="#fda4af" liquidOpacity={0.65} label="Hot Water" />
      {/* Metal spoon */}
      <rect x="278" y="88" width="14" height="148" rx="6" fill={hot ? '#f97316' : '#94a3b8'} stroke="#334155" strokeWidth="1.8" />
      <text x="235" y="96" textAnchor="end" fill={hot ? '#c2410c' : '#334155'} fontSize="11.5" fontWeight="800">
        Metal Spoon {hot ? '(Hot!)' : ''}
      </text>
      {/* Wooden spoon */}
      <rect x="348" y="88" width="14" height="148" rx="6" fill="#a16207" stroke="#451a03" strokeWidth="1.8" />
      <text x="405" y="96" textAnchor="start" fill="#451a03" fontSize="11.5" fontWeight="800">
        Wooden Spoon {hot ? '(Still Cool)' : ''}
      </text>
      {hot && <HeatWave x="285" y="82" width={40} height={30} intensity={0.85} color="#ea580c" count={2} />}
      <StatusPill x="320" y="42" text={hot ? 'Heat Travels Quickly Up Metal — Barely Through Wood' : 'Both Spoons Placed in Hot Water'} tone={hot ? 'amber' : 'slate'} width={340} />
      <NoteFooter text="Qualitative heat-conduction comparison — no invented temperatures • NCERT pp. 46–47" />
    </LabCanvas>
  );
}

/* ── CH04-S10: Design a Cooking Pan ──────────────────────────────────────── */
export function Sim10CookingPan({ preset = 'metal_wood' }) {
  const panMetal = preset !== 'wood_wood';
  const handleWood = preset !== 'metal_metal';
  return (
    <LabCanvas showBench={false}>
      <rect x="24" y="18" width="592" height="300" rx="18" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
      <HeatWave x="255" y="218" width={140} height={36} intensity={0.9} color="#f97316" count={4} />
      {/* Pan body */}
      <rect x="175" y="162" width="165" height="58" rx="12" fill={panMetal ? '#64748b' : '#a16207'} stroke="#0f172a" strokeWidth="2" />
      {/* Handle */}
      <rect x="340" y="176" width="150" height="20" rx="8" fill={handleWood ? '#a16207' : '#f97316'} stroke="#0f172a" strokeWidth="2" />
      <text x="258" y="196" textAnchor="middle" fill="#fff" fontSize="12" fontWeight="800">
        {panMetal ? 'Metal (Heats Food)' : 'Wood (Won’t Cook Well)'}
      </text>
      <text x="415" y="166" textAnchor="middle" fill={handleWood ? '#15803d' : '#be123c'} fontSize="11.5" fontWeight="800">
        {handleWood ? 'Cool Handle ✓' : 'Handle Gets Hot! ✗'}
      </text>
      <StatusPill
        x="320"
        y="42"
        text={panMetal && handleWood ? 'Ideal Pair: Conducting Pan + Insulating Handle!' : 'Suboptimal Material Pairing'}
        tone={panMetal && handleWood ? 'emerald' : 'rose'}
        width={334}
      />
      <NoteFooter text="Combines thermal conductors & insulators for safe cooking • NCERT pp. 47, 56" />
    </LabCanvas>
  );
}

/* ── CH04-S11: Electrical Conductivity Testing Lab (Activity 4.4) ────────── */
const ACT44_IDS = ['aluminium', 'iron', 'sulfur', 'copper', 'coal', 'wood', 'stone', 'rubber', 'nylon'];

export function Sim11ConductivityLab() {
  const [selectedId, setSelectedId] = useState('copper');
  const [tested, setTested] = useState({});
  const m = CH04_MATERIALS[selectedId];
  const isDone = Boolean(tested[selectedId]);

  return (
    <div className="flex h-full w-full flex-col gap-2 overflow-hidden p-1">
      <div className="flex flex-wrap justify-center gap-1">
        {ACT44_IDS.map((id) => {
          const item = CH04_MATERIALS[id];
          return (
            <button key={id} type="button" onClick={() => setSelectedId(id)} className={`rounded-full border px-2 py-0.5 text-[10.5px] font-semibold ${selectedId === id ? 'border-teal-700 bg-teal-700 text-white' : tested[id] ? 'border-emerald-300 bg-emerald-50 text-emerald-800' : 'border-slate-200 bg-slate-50 text-slate-600'}`}>
              {item.name}{tested[id] ? ' ✓' : ''}
            </button>
          );
        })}
      </div>
      <div className="grid min-h-0 flex-1 grid-cols-1 gap-2 md:grid-cols-12">
        <div className="flex flex-col items-center justify-center gap-2 md:col-span-7">
          <LabCanvas showBench={false} viewBox="0 0 420 205">
            <rect x="8" y="8" width="404" height="189" rx="14" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
            <path d="M 88 102 L 88 52 L 330 52 L 330 144 L 258 144" fill="none" stroke={isDone && m.conducts ? '#eab308' : '#334155'} strokeWidth="3.5" />
            <path d="M 88 102 L 88 144 L 160 144" fill="none" stroke={isDone && m.conducts ? '#eab308' : '#334155'} strokeWidth="3.5" />
            <DryCell x="88" y="102" scale={0.7} />
            <IncandescentLamp x="330" y="96" scale={0.76} lit={isDone && m.conducts} />
            <rect x="160" y="132" width="98" height="24" rx="6" fill={m.color} stroke="#334155" strokeWidth="1.6" />
            <text x="209" y="176" textAnchor="middle" fill="#1e293b" fontSize="11" fontWeight="700">
              {isDone ? (m.conducts ? `${m.name}: Good Conductor` : `${m.name}: Poor Conductor`) : 'Click Test Sample'}
            </text>
          </LabCanvas>
          <button type="button" onClick={() => setTested((p) => ({ ...p, [selectedId]: true }))} className="rounded-lg bg-teal-700 px-3 py-1 text-xs font-bold text-white hover:bg-teal-800">
            Test {m.name}
          </button>
        </div>
        <div className="min-h-0 overflow-y-auto rounded-xl border border-slate-200 bg-white md:col-span-5">
          <table className="w-full text-left text-[10.5px]">
            <thead className="sticky top-0 bg-slate-100 text-slate-600"><tr><th className="px-2 py-1">Sample</th><th className="px-2 py-1">Bulb</th></tr></thead>
            <tbody>
              {Object.keys(tested).length === 0 ? (
                <tr><td colSpan={2} className="px-2 py-4 text-center text-slate-400">Activity 4.4 Table logs here</td></tr>
              ) : Object.keys(tested).map((id) => {
                const it = CH04_MATERIALS[id];
                return <tr key={id} className="border-t border-slate-100"><td className="px-2 py-1 font-semibold">{it.name}</td><td className="px-2 py-1">{it.conducts ? 'Glows ✓' : 'Off'}</td></tr>;
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

/* ── CH04-S12: Electrician's Safety Toolkit ──────────────────────────────── */
export function Sim12SafetyToolkit({ preset = 'screwdriver' }) {
  return (
    <LabCanvas showBench={false}>
      <rect x="24" y="18" width="592" height="300" rx="18" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
      {preset === 'screwdriver' && (
        <g transform="translate(320, 174)">
          <rect x="-150" y="-26" width="132" height="52" rx="16" fill="#f97316" stroke="#9a3412" strokeWidth="2.2" />
          <rect x="-18" y="-8" width="170" height="16" rx="4" fill="#94a3b8" stroke="#334155" strokeWidth="2" />
          <text x="-84" y="-42" textAnchor="middle" fill="#c2410c" fontSize="11.5" fontWeight="800">Plastic Handle (Insulator)</text>
          <text x="68" y="-24" textAnchor="middle" fill="#334155" fontSize="11.5" fontWeight="800">Steel Shaft (Conductor)</text>
        </g>
      )}
      {preset === 'wire' && (
        <g transform="translate(320, 174)">
          <rect x="-140" y="-22" width="210" height="44" rx="10" fill="#0284c7" stroke="#0369a1" strokeWidth="2" />
          <line x1="70" y1="0" x2="156" y2="0" stroke="#ea580c" strokeWidth="16" strokeLinecap="round" />
          <text x="-35" y="-36" textAnchor="middle" fill="#075985" fontSize="11.5" fontWeight="800">Plastic Coating (Insulator)</text>
          <text x="115" y="-24" textAnchor="middle" fill="#c2410c" fontSize="11.5" fontWeight="800">Copper Core</text>
        </g>
      )}
      {preset === 'gloves' && (
        <g transform="translate(320, 174)">
          <rect x="-64" y="-54" width="128" height="108" rx="28" fill="#eab308" stroke="#854d0e" strokeWidth="2.4" />
          <text x="0" y="6" textAnchor="middle" fill="#422006" fontSize="13" fontWeight="800">Insulating Rubber</text>
        </g>
      )}
      <StatusPill x="320" y="42" text="Metal Conducts Inside • Insulators Protect Outside" tone="teal" width={316} />
      <NoteFooter text="Educational awareness only — ordinary gloves do NOT protect against mains voltage • NCERT pp. 47–48" />
    </LabCanvas>
  );
}

/* ── CH04-S13: Three-Bottle Rusting Experiment (Activity 4.5) ────────────── */
export function Sim13ThreeBottles({ preset = 'day10' }) {
  const later = preset === 'day10';
  const bottles = [
    { x: 135, title: 'Bottle A: Dry Air', sub: 'Silica gel absorbs moisture', nail: '#64748b', res: 'No Rust', liq: null },
    { x: 320, title: 'Bottle B: Water Only', sub: 'Boiled water + oil layer (no O₂)', nail: '#64748b', res: 'No Rust', liq: '#bae6fd' },
    { x: 505, title: 'Bottle C: Air + Water', sub: 'Open to air, partly in water', nail: later ? '#b45309' : '#64748b', res: later ? 'RUSTED!' : 'Clean Nail', liq: '#7dd3fc' },
  ];
  return (
    <LabCanvas showBench={false}>
      <rect x="24" y="18" width="592" height="300" rx="18" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
      {bottles.map((b) => (
        <g key={b.title} transform={`translate(${b.x}, 182)`}>
          <rect x="-52" y="-76" width="104" height="148" rx="14" fill="#ffffff" stroke="#475569" strokeWidth="2.2" />
          {b.liq && <rect x="-48" y="4" width="96" height="64" rx="8" fill={b.liq} fillOpacity="0.65" />}
          {b.title.includes('Bottle B') && <rect x="-48" y="-2" width="96" height="8" fill="#fde047" />}
          {b.title.includes('Bottle A') && <circle cx="-22" cy="54" r="6" fill="#cbd5e1" />}
          {b.title.includes('Bottle A') && <circle cx="22" cy="54" r="6" fill="#cbd5e1" />}
          <rect
            x="-6"
            y={b.title.includes('Bottle B') ? 8 : b.title.includes('Bottle C') ? -28 : -36}
            width="12"
            height={b.title.includes('Bottle B') ? 56 : b.title.includes('Bottle C') ? 88 : 96}
            rx="4"
            fill={b.nail}
            stroke="#1e293b"
            strokeWidth="1.4"
          />
          <text x="0" y="-92" textAnchor="middle" fill="#0f172a" fontSize="11" fontWeight="800">{b.title}</text>
          <text x="0" y="92" textAnchor="middle" fill="#475569" fontSize="9.8" fontWeight="700">{b.sub}</text>
          <StatusPill x="0" y="114" text={b.res} tone={b.res === 'RUSTED!' ? 'rose' : 'emerald'} width={96} />
        </g>
      ))}
      <StatusPill x="320" y="40" text="Iron Needs BOTH Water AND Oxygen to Rust" tone="amber" width={296} />
      <NoteFooter text="Activity 4.5 idealised conditions — no exact rust rate implied • NCERT pp. 48–50" />
    </LabCanvas>
  );
}

/* ── CH04-S14: Metal Corrosion Time-Lapse ────────────────────────────────── */
export function Sim14Corrosion({ preset = 'iron' }) {
  const map = {
    iron: { title: 'Iron Corrosion (Rusting)', base: '#64748b', coat: '#b45309', label: 'Flaky reddish-brown rust' },
    copper: { title: 'Copper Corrosion', base: '#ea580c', coat: '#10b981', label: 'Greenish coating over time' },
    silver: { title: 'Silver Tarnish', base: '#e2e8f0', coat: '#334155', label: 'Dark tarnish (often sulfur compounds)' },
  }[preset];
  return (
    <LabCanvas showBench={false}>
      <rect x="24" y="18" width="592" height="300" rx="18" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
      {preset === 'iron' ? (
        <ScenePhoto src={SCENE_PHOTOS.nailsRust} x={120} y={78} w={400} h={176} />
      ) : (
        <>
          <circle cx="200" cy="178" r="56" fill={map.base} stroke="#334155" strokeWidth="2.4" />
          <text x="320" y="186" textAnchor="middle" fill="#0f766e" fontSize="28" fontWeight="800">→</text>
          <circle cx="440" cy="178" r="56" fill={map.coat} stroke="#334155" strokeWidth="2.4" />
        </>
      )}
      <text x="200" y="274" textAnchor="middle" fill="#334155" fontSize="11.5" fontWeight="700">Fresh Clean Surface</text>
      <text x="440" y="274" textAnchor="middle" fill="#0f172a" fontSize="11.5" fontWeight="700">{map.label}</text>
      <StatusPill x="320" y="42" text={map.title} tone="teal" width={250} />
      <NoteFooter text="Rusting specifically refers to iron; other metals also corrode differently • NCERT p. 50" />
    </LabCanvas>
  );
}

/* ── CH04-S15: Protect Iron from Rusting ─────────────────────────────────── */
export function Sim15ProtectIron({ preset = 'zinc' }) {
  const data = {
    bare: { title: 'Bare Iron (Unprotected)', coat: null, rust: true, note: 'Air & moisture contact iron directly → rusts readily' },
    paint: { title: 'Painted Iron', coat: '#0284c7', rust: false, note: 'Paint barrier blocks air and water' },
    oil: { title: 'Oiled / Greased Iron', coat: '#facc15', rust: false, note: 'Oil/grease coat keeps moisture off the surface' },
    zinc: { title: 'Galvanised Iron (Zinc Layer)', coat: '#cbd5e1', rust: false, note: 'Zinc shields iron (barrier + sacrificial protection)' },
  }[preset];
  return (
    <LabCanvas showBench={false}>
      <rect x="24" y="18" width="592" height="300" rx="18" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
      <rect x="170" y="148" width="300" height="68" rx="8" fill={data.rust ? '#b45309' : '#64748b'} stroke="#1e293b" strokeWidth="2" />
      {data.coat && <rect x="164" y="142" width="312" height="80" rx="10" fill="none" stroke={data.coat} strokeWidth="9" />}
      <text x="320" y="188" textAnchor="middle" fill="#fff" fontSize="14" fontWeight="800">{data.rust ? 'IRON RUSTING' : 'IRON PROTECTED'}</text>
      <text x="320" y="256" textAnchor="middle" fill="#334155" fontSize="11.5" fontWeight="700">{data.note}</text>
      <StatusPill x="320" y="42" text={data.title} tone={data.rust ? 'rose' : 'emerald'} width={264} />
      <NoteFooter text="Coatings slow corrosion but wear over time • NCERT pp. 50, 56" />
    </LabCanvas>
  );
}

/* ── CH04-S16: Iron Pillar of Delhi Explorer ─────────────────────────────── */
export function Sim16IronPillar({ preset = 'compare' }) {
  return (
    <LabCanvas showBench={false}>
      <rect x="24" y="18" width="592" height="300" rx="18" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
      <g>
        <rect x="108" y="60" width="214" height="214" rx="12" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.5" />
        <ScenePhoto src={SCENE_PHOTOS.ironPillar} x={116} y={68} w={198} h={184} />
        <text x="215" y="266" textAnchor="middle" fill="#0f766e" fontSize="11" fontWeight="800">Iron Pillar of Delhi</text>
      </g>
      {preset === 'compare' ? (
        <g transform="translate(455, 180)">
          <rect x="-24" y="-86" width="48" height="162" rx="10" fill="#b45309" stroke="#7c2d12" strokeWidth="2" />
          <text x="0" y="96" textAnchor="middle" fill="#be123c" fontSize="11.5" fontWeight="800">Ordinary Outdoor Iron</text>
        </g>
      ) : (
        <g transform="translate(455, 178)">
          <rect x="-120" y="-66" width="240" height="132" rx="14" fill="#fff" stroke="#0f766e" strokeWidth="1.8" />
          <text x="0" y="-22" textAnchor="middle" fill="#0f766e" fontSize="12.5" fontWeight="800">Protective Surface Film</text>
          <text x="0" y="6" textAnchor="middle" fill="#334155" fontSize="11">Skilled ancient metallurgy created</text>
          <text x="0" y="24" textAnchor="middle" fill="#334155" fontSize="11">a thin resistant outer layer</text>
          <text x="0" y="42" textAnchor="middle" fill="#334155" fontSize="11">slowing corrosion dramatically.</text>
        </g>
      )}
      <StatusPill x="320" y="42" text="High Corrosion Resistance Through Metallurgy" tone="teal" width={310} />
      <NoteFooter text="Historical context — highly resistant, not claimed to have zero rust (photo: CC BY-SA 4.0) • NCERT p. 50" />
    </LabCanvas>
  );
}
