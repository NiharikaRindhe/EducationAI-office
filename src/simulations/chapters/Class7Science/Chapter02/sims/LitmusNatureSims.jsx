// CH02-S01 through CH02-S06: Science Fair Mystery, Litmus Lab, Sorting, Lichen, Everyday Acids/Bases, Red Rose Prep.
import { useState } from 'react';
import { SAMPLES_DB, getIndicatorResponse, natureTone } from '../ch02Configs';
import {
  LabCanvas,
  Beaker,
  DropperGlyph,
  LitmusStrip,
  StatusPill,
  NoteFooter,
  FlowArrowDefs,
} from './IndicatorPrimitives';
import ScenePhoto from '../../shared/ScenePhoto';
import { SCENE_PHOTOS } from '../../shared/scenePhotos';

/* ── CH02-S01: Science Fair: Reveal the Secret Message ───────────────────── */
export function Sim01SecretMessage({ preset = 'before' }) {
  const isSprayed = preset === 'sprayed' || preset === 'compare';
  const showControl = preset === 'compare';

  return (
    <LabCanvas showBench={false}>
      <rect x="24" y="18" width="592" height="300" rx="18" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />

      {/* Main prepared sheet (invisible soap writing) */}
      <g transform={`translate(${showControl ? 190 : 320}, 168)`}>
        <rect x="-126" y="-92" width="252" height="178" rx="12" fill={isSprayed ? '#fef08a' : '#ffffff'} stroke="#94a3b8" strokeWidth="1.8" />
        <text x="0" y="-66" textAnchor="middle" fill={isSprayed ? '#854d0e' : '#94a3b8'} fontSize="11" fontWeight="700">
          {isSprayed ? 'Turmeric Background (Yellow)' : 'White Sheet (Dried Soap Writing)'}
        </text>
        <text
          x="0"
          y="4"
          textAnchor="middle"
          fill={isSprayed ? '#991b1b' : '#f1f5f9'}
          fontSize="15"
          fontWeight="800"
        >
          Welcome to the
        </text>
        <text
          x="0"
          y="24"
          textAnchor="middle"
          fill={isSprayed ? '#991b1b' : '#f1f5f9'}
          fontSize="15"
          fontWeight="800"
        >
          Wonderful World
        </text>
        <text
          x="0"
          y="44"
          textAnchor="middle"
          fill={isSprayed ? '#b91c1c' : '#f1f5f9'}
          fontSize="15"
          fontWeight="800"
        >
          of Science
        </text>
        <text x="0" y="70" textAnchor="middle" fill="#475569" fontSize="10" fontWeight="600">
          {isSprayed ? 'Basic soap letters turn reddish-brown' : 'Invisible until sprayed with indicator'}
        </text>
      </g>

      {/* Spray bottle when spraying */}
      {preset === 'sprayed' && (
        <g transform="translate(106, 178)">
          <rect x="-16" y="-12" width="32" height="58" rx="6" fill="#eab308" stroke="#854d0e" strokeWidth="1.6" />
          <path d="M -8 -12 L -8 -26 L 12 -26 L 18 -18 L 10 -12 Z" fill="#334155" />
          <circle cx="30" cy="-22" r="5" fill="#facc15" className="c7s2-mist" />
          <circle cx="44" cy="-30" r="6" fill="#facc15" className="c7s2-mist" />
          <circle cx="46" cy="-12" r="5" fill="#facc15" className="c7s2-mist" />
          <text x="0" y="64" textAnchor="middle" fill="#854d0e" fontSize="10" fontWeight="700">Turmeric Spray</text>
        </g>
      )}

      {/* Unwritten control sheet */}
      {showControl && (
        <g transform="translate(458, 168)">
          <rect x="-118" y="-92" width="236" height="178" rx="12" fill="#fef08a" stroke="#94a3b8" strokeWidth="1.8" />
          <text x="0" y="-66" textAnchor="middle" fill="#854d0e" fontSize="11" fontWeight="700">Control Sheet (No Soap Writing)</text>
          <text x="0" y="10" textAnchor="middle" fill="#a16207" fontSize="13" fontWeight="700">All Yellow — No Letters</text>
          <text x="0" y="70" textAnchor="middle" fill="#475569" fontSize="10" fontWeight="600">Plain paper has no basic liquid</text>
        </g>
      )}

      <StatusPill
        x="320"
        y="40"
        text={isSprayed ? 'Basic Soap + Turmeric Indicator → Reddish-Brown Letters' : 'Prepared Paper: Secret Message Hidden'}
        tone={isSprayed ? 'rose' : 'slate'}
        width={346}
      />
      <NoteFooter text="One possible textbook explanation — colour varies with concentration & paper • NCERT pp. 7, 19" />
    </LabCanvas>
  );
}

/* ── CH02-S02: Blue and Red Litmus Testing Lab ───────────────────────────── */
const LITMUS_LIST = ['lemon', 'soap', 'amla', 'tamarind', 'vinegar', 'baking_soda', 'lime_water', 'tap_water', 'washing_powder', 'sugar', 'salt'];

export function Sim02LitmusLab() {
  const [sampleId, setSampleId] = useState('lemon');
  const [records, setRecords] = useState({});
  const sample = SAMPLES_DB[sampleId];
  const tested = Boolean(records[sampleId]);
  const blueRes = tested ? getIndicatorResponse(sample.nature, 'blue_litmus') : { color: '#3b82f6', label: 'Fresh Blue' };
  const redRes = tested ? getIndicatorResponse(sample.nature, 'red_litmus') : { color: '#ef4444', label: 'Fresh Red' };

  function runTest() {
    setRecords((prev) => ({ ...prev, [sampleId]: true }));
  }

  return (
    <div className="flex h-full w-full flex-col gap-2 overflow-hidden p-1">
      <div className="flex flex-wrap items-center justify-center gap-1">
        {LITMUS_LIST.map((id) => {
          const s = SAMPLES_DB[id];
          const active = sampleId === id;
          const done = Boolean(records[id]);
          return (
            <button
              key={id}
              type="button"
              onClick={() => setSampleId(id)}
              className={`rounded-full border px-2 py-0.5 text-[11px] font-semibold transition ${
                active
                  ? 'border-teal-700 bg-teal-700 text-white'
                  : done
                    ? 'border-emerald-300 bg-emerald-50 text-emerald-800'
                    : 'border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100'
              }`}
            >
              {s.short}
              {done ? ' ✓' : ''}
            </button>
          );
        })}
      </div>

      <div className="grid min-h-0 flex-1 grid-cols-1 gap-2 md:grid-cols-12">
        <div className="flex items-center justify-center md:col-span-7">
          <LabCanvas showBench={false} viewBox="0 0 420 230">
            <rect x="8" y="8" width="404" height="214" rx="14" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
            <DropperGlyph x="148" y="42" liquid={sample.liquid} dripping={tested} />
            <DropperGlyph x="272" y="42" liquid={sample.liquid} dripping={tested} />
            <LitmusStrip x="148" y="84" baseColor="#3b82f6" tipColor={blueRes.color} label="Blue Litmus" subLabel={blueRes.label} />
            <LitmusStrip x="272" y="84" baseColor="#ef4444" tipColor={redRes.color} label="Red Litmus" subLabel={redRes.label} />
            {tested && (
              <StatusPill
                x="210"
                y="206"
                text={`${sample.name}: ${sample.nature.toUpperCase()}`}
                tone={natureTone(sample.nature)}
                width={210}
              />
            )}
          </LabCanvas>
        </div>

        <div className="flex min-h-0 flex-col gap-2 md:col-span-5">
          <button
            type="button"
            onClick={runTest}
            className="rounded-lg bg-teal-700 px-3 py-1.5 text-xs font-bold text-white hover:bg-teal-800"
          >
            {tested ? `Re-test ${sample.short}` : `Apply ${sample.short} Drop to Both Strips`}
          </button>
          <div className="min-h-0 flex-1 overflow-y-auto rounded-xl border border-slate-200 bg-white">
            <table className="w-full text-left text-[10.5px]">
              <thead className="sticky top-0 bg-slate-100 text-slate-600">
                <tr>
                  <th className="px-2 py-1">Sample</th>
                  <th className="px-2 py-1">Blue</th>
                  <th className="px-2 py-1">Red</th>
                </tr>
              </thead>
              <tbody>
                {Object.keys(records).length === 0 ? (
                  <tr>
                    <td colSpan={3} className="px-2 py-4 text-center text-slate-400">
                      Test samples to build Table 2.1 log
                    </td>
                  </tr>
                ) : (
                  Object.keys(records).map((id) => {
                    const s = SAMPLES_DB[id];
                    return (
                      <tr key={id} className="border-t border-slate-100">
                        <td className="px-2 py-1 font-semibold text-slate-700">{s.short}</td>
                        <td className="px-2 py-1">{getIndicatorResponse(s.nature, 'blue_litmus').changed ? '→ Red' : 'Blue'}</td>
                        <td className="px-2 py-1">{getIndicatorResponse(s.nature, 'red_litmus').changed ? '→ Blue' : 'Red'}</td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
          {Object.keys(records).length > 0 && (
            <button
              type="button"
              onClick={() => setRecords({})}
              className="rounded-lg border border-slate-200 py-1 text-[10.5px] font-semibold text-slate-500 hover:bg-slate-50"
            >
              Clear Observation Log
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

/* ── CH02-S03: Sort Substances by Their Nature ───────────────────────────── */
const SORT_SAMPLES = ['lemon', 'soap', 'sugar', 'vinegar', 'lime_water', 'salt'];

export function Sim03SortNature() {
  const [placed, setPlaced] = useState({});
  const [selected, setSelected] = useState('lemon');

  function assign(group) {
    if (!selected) return;
    setPlaced((prev) => ({ ...prev, [selected]: group }));
    const next = SORT_SAMPLES.find((id) => id !== selected && !placed[id]);
    if (next) setSelected(next);
  }

  return (
    <div className="flex h-full w-full flex-col gap-3 overflow-y-auto p-2">
      <div className="flex flex-wrap items-center justify-center gap-1.5">
        {SORT_SAMPLES.map((id) => {
          const s = SAMPLES_DB[id];
          const b = getIndicatorResponse(s.nature, 'blue_litmus').changed ? 'Blue→Red' : 'Blue stays';
          const r = getIndicatorResponse(s.nature, 'red_litmus').changed ? 'Red→Blue' : 'Red stays';
          const active = selected === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() => setSelected(id)}
              className={`rounded-xl border px-2.5 py-1.5 text-left text-[11px] transition ${
                active ? 'border-teal-700 bg-teal-50 ring-2 ring-teal-200' : 'border-slate-200 bg-white hover:bg-slate-50'
              }`}
            >
              <div className="font-bold text-slate-800">{s.short}</div>
              <div className="text-[9.5px] text-slate-500">
                {b} • {r}
              </div>
            </button>
          );
        })}
      </div>

      <div className="grid flex-1 grid-cols-1 gap-2.5 sm:grid-cols-3">
        {[
          { key: 'acidic', title: 'Group A: Acidic', hint: 'Turns blue litmus red', cls: 'border-rose-200 bg-rose-50/70', btn: 'bg-rose-600 hover:bg-rose-700' },
          { key: 'basic', title: 'Group B: Basic', hint: 'Turns red litmus blue', cls: 'border-sky-200 bg-sky-50/70', btn: 'bg-sky-600 hover:bg-sky-700' },
          { key: 'neutral', title: 'Group C: Neutral', hint: 'No change in either strip', cls: 'border-emerald-200 bg-emerald-50/70', btn: 'bg-emerald-600 hover:bg-emerald-700' },
        ].map((tray) => {
          const items = SORT_SAMPLES.filter((id) => placed[id] === tray.key);
          return (
            <div key={tray.key} className={`flex flex-col rounded-xl border p-2.5 ${tray.cls}`}>
              <div className="text-xs font-extrabold text-slate-900">{tray.title}</div>
              <div className="text-[10px] text-slate-600">{tray.hint}</div>
              <button
                type="button"
                onClick={() => assign(tray.key)}
                className={`mt-2 rounded-lg px-2 py-1 text-[11px] font-bold text-white ${tray.btn}`}
              >
                Place {SAMPLES_DB[selected]?.short} here
              </button>
              <div className="mt-2 flex flex-wrap gap-1">
                {items.map((id) => {
                  const s = SAMPLES_DB[id];
                  const match = s.nature === tray.key;
                  return (
                    <span
                      key={id}
                      className={`rounded-full px-2 py-0.5 text-[10.5px] font-bold ${
                        match ? 'bg-white text-emerald-700 ring-1 ring-emerald-300' : 'bg-amber-100 text-amber-800 ring-1 ring-amber-300'
                      }`}
                    >
                      {s.short} {match ? '✓' : '↺ try again'}
                    </span>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>

      <div className="flex items-center justify-between text-[11px] text-slate-500">
        <span>Evidence-based grouping (not taste or colour guessing) • NCERT pp. 9–10</span>
        <button type="button" onClick={() => setPlaced({})} className="font-semibold text-teal-700 hover:underline">
          Reset Trays
        </button>
      </div>
    </div>
  );
}

/* ── CH02-S04: From Lichen to Litmus ─────────────────────────────────────── */
export function Sim04LichenToLitmus({ preset = 'rock' }) {
  return (
    <LabCanvas showBench={false}>
      <FlowArrowDefs />
      <rect x="24" y="18" width="592" height="300" rx="18" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />

      {preset === 'rock' && (
        <g>
          <rect x="132" y="60" width="376" height="216" rx="14" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.5" />
          <ScenePhoto src={SCENE_PHOTOS.lichen} x={140} y={68} w={360} h={200} />
          <StatusPill x="320" y="42" text="Lichens grow on rocks & trees in clean air" tone="emerald" width={290} />
          <text x="320" y="294" textAnchor="middle" fill="#334155" fontSize="11.5" fontWeight="700">
            Natural biological source of litmus dye (Parmelia saxatilis, CC0)
          </text>
        </g>
      )}

      {preset === 'symbiosis' && (
        <g transform="translate(320, 168)">
          <circle cx="0" cy="0" r="96" fill="#ecfdf5" stroke="#0f766e" strokeWidth="2.5" />
          {/* Fungal network filaments */}
          {[-48, -18, 14, 44].map((y) => (
            <path key={y} d={`M -72 ${y} Q -18 ${y - 16} 22 ${y + 10} T 72 ${y - 6}`} fill="none" stroke="#92400e" strokeWidth="4" strokeLinecap="round" opacity="0.8" />
          ))}
          {/* Green algal cells */}
          {[[-36, -24], [12, -32], [-12, 18], [34, 8], [-42, 32], [18, 42]].map(([ax, ay], i) => (
            <circle key={i} cx={ax} cy={ay} r="11" fill="#22c55e" stroke="#15803d" strokeWidth="1.6" />
          ))}
          <StatusPill x="-175" y="-26" text="Fungus: Shelter & Water" tone="amber" width={162} />
          <StatusPill x="175" y="24" text="Alga: Makes Food (Sunlight)" tone="emerald" width={174} />
          <StatusPill x="0" y="-124" text="Symbiotic Partnership Inside Lichen" tone="teal" width={250} />
        </g>
      )}

      {preset === 'strips' && (
        <g>
          <StatusPill x="320" y="42" text="Processed into Purple Solution & Red/Blue Strips" tone="violet" width={316} />
          <Beaker x="108" y="138" w={106} h={132} fillRatio={0.62} liquidColor="#a855f7" liquidOpacity={0.78} label="Litmus Solution" />
          <path d="M 232 204 L 308 204" stroke="#0f766e" strokeWidth="3" markerEnd="url(#c7s2-arrow-teal)" />
          <LitmusStrip x="372" y="128" baseColor="#3b82f6" tipColor="#3b82f6" label="Blue Litmus" subLabel="Tests Acids (→Red)" />
          <LitmusStrip x="488" y="128" baseColor="#ef4444" tipColor="#ef4444" label="Red Litmus" subLabel="Tests Bases (→Blue)" />
        </g>
      )}

      <NoteFooter text="Conceptual overview — do not collect lichens or extract dyes at home • NCERT p. 10" />
    </LabCanvas>
  );
}

/* ── CH02-S05: Everyday Acids and Bases Explorer ─────────────────────────── */
const EVERYDAY_MAP = {
  lemon: { name: 'Lemon', group: 'Acidic', acid: 'Citric acid', taste: 'Sour', blue: 'Turns Red', red: 'Stays Red', note: 'Edible citrus acid', tone: 'rose', fill: '#fde047' },
  amla: { name: 'Amla', group: 'Acidic', acid: 'Ascorbic acid (Vit. C) and citric acid', taste: 'Sour', blue: 'Turns Red', red: 'Stays Red', note: 'Sour taste from natural acids', tone: 'rose', fill: '#a3e635' },
  tamarind: { name: 'Tamarind', group: 'Acidic', acid: 'Tartaric acid', taste: 'Sour', blue: 'Turns Red', red: 'Stays Red', note: 'Common kitchen souring fruit', tone: 'rose', fill: '#d97706' },
  curd: { name: 'Curd', group: 'Acidic', acid: 'Lactic acid', taste: 'Mildly sour', blue: 'Turns Red', red: 'Stays Red', note: 'Formed by fermentation of milk', tone: 'rose', fill: '#f8fafc' },
  vinegar: { name: 'Vinegar', group: 'Acidic', acid: 'Acetic acid', taste: 'Sour', blue: 'Turns Red', red: 'Stays Red', note: 'Common dilute kitchen acid', tone: 'rose', fill: '#fde68a' },
  soap: { name: 'Soap Solution', group: 'Basic', acid: 'Basic household solution', taste: 'Never taste!', blue: 'Stays Blue', red: 'Turns Blue', note: 'Soapy feel — test only with indicators', tone: 'sky', fill: '#cbd5e1' },
  baking_soda: { name: 'Baking Soda Soln', group: 'Basic', acid: 'Mild base', taste: 'Never rely on taste', blue: 'Stays Blue', red: 'Turns Blue', note: 'Kitchen base preset', tone: 'sky', fill: '#e2e8f0' },
  bitter_gourd: { name: 'Bitter Gourd', group: 'Counterexample', acid: 'Bitter ≠ Basic!', taste: 'Bitter', blue: 'Check w/ indicator', red: 'Check w/ indicator', note: 'Taste alone cannot classify substances!', tone: 'amber', fill: '#15803d' },
};

export function Sim05EverydayExplorer({ preset = 'lemon' }) {
  const item = EVERYDAY_MAP[preset] || EVERYDAY_MAP.lemon;
  return (
    <LabCanvas showBench={false}>
      <rect x="24" y="18" width="592" height="300" rx="18" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
      <ScenePhoto src={{ lemon: SCENE_PHOTOS.sourFruits, amla: SCENE_PHOTOS.amla, tamarind: SCENE_PHOTOS.sourFruits, curd: SCENE_PHOTOS.milkCurd, vinegar: SCENE_PHOTOS.litmusPapers, soap: SCENE_PHOTOS.litmusPapers, baking_soda: SCENE_PHOTOS.litmusPapers, bitter_gourd: SCENE_PHOTOS.greenLeaf }[preset] || SCENE_PHOTOS.sourFruits} x={78} y={78} w={214} h={176} />
      <text x="185" y="274" textAnchor="middle" fill="#0f172a" fontSize="13" fontWeight="800">{item.name}</text>
      <g transform="translate(432, 168)">
        <rect x="-148" y="-92" width="296" height="184" rx="16" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.6" />
        <StatusPill x="0" y="-62" text={`${item.name} • ${item.group}`} tone={item.tone} width={220} />
        <text x="-126" y="-20" fill="#64748b" fontSize="11" fontWeight="700">Representative Acid / Type</text>
        <text x="-126" y="-2" fill="#0f172a" fontSize="14" fontWeight="800">{item.acid}</text>
        <text x="-126" y="28" fill="#64748b" fontSize="11" fontWeight="700">Litmus Evidence</text>
        <text x="-126" y="46" fill="#0f172a" fontSize="12.5" fontWeight="700">Blue: {item.blue}  •  Red: {item.red}</text>
        <text x="-126" y="74" fill="#0f766e" fontSize="11" fontWeight="700">{item.note}</text>
      </g>
      <NoteFooter text="Never taste or touch unknown chemicals as a test • Foods contain mixtures • NCERT p. 11" />
    </LabCanvas>
  );
}

/* ── CH02-S06: Prepare Red Rose Indicator ────────────────────────────────── */
export function Sim06PrepRose({ preset = 'petals' }) {
  const steps = [
    { id: 'petals', x: 105, title: '1. Fallen Petals', sub: 'Collect gently' },
    { id: 'wash', x: 248, title: '2. Wash & Crush', sub: 'Mortar & pestle' },
    { id: 'steep', x: 392, title: '3. Hot Water', sub: 'Wait 5–10 min' },
    { id: 'filter', x: 535, title: '4. Filter Extract', sub: 'Clear rose liquid' },
  ];
  const idx = steps.findIndex((s) => s.id === preset);

  return (
    <LabCanvas showBench={false}>
      <FlowArrowDefs />
      <rect x="24" y="18" width="592" height="300" rx="18" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />

      {/* Top step bar */}
      {steps.map((s, i) => (
        <g key={s.id} transform={`translate(${s.x}, 54)`}>
          <rect
            x="-60"
            y="-20"
            width="120"
            height="40"
            rx="10"
            fill={i === idx ? '#be123c' : i < idx ? '#ffe4e6' : '#ffffff'}
            stroke={i <= idx ? '#be123c' : '#cbd5e1'}
            strokeWidth="1.6"
          />
          <text x="0" y="-2" textAnchor="middle" fill={i === idx ? '#ffffff' : '#881337'} fontSize="10.2" fontWeight="700">{s.title}</text>
          <text x="0" y="12" textAnchor="middle" fill={i === idx ? '#fecdd3' : '#64748b'} fontSize="9">{s.sub}</text>
        </g>
      ))}

      {preset === 'petals' && (
        <g>
          <ScenePhoto src={SCENE_PHOTOS.redRosePetals} x={196} y={92} w={248} h={176} />
          <text x="320" y="286" textAnchor="middle" fill="#334155" fontSize="12" fontWeight="700">Fallen red rose petals gathered cleanly</text>
        </g>
      )}

      {preset === 'wash' && (
        <g transform="translate(320, 200)">
          <path d="M -72 -10 Q -68 52 0 54 Q 68 52 72 -10 Z" fill="#e2e8f0" stroke="#475569" strokeWidth="2.4" />
          <ellipse cx="0" cy="-10" rx="72" ry="12" fill="#cbd5e1" stroke="#475569" strokeWidth="2" />
          <ellipse cx="0" cy="-6" rx="46" ry="9" fill="#be123c" />
          <line x1="12" y1="-68" x2="-4" y2="-6" stroke="#64748b" strokeWidth="16" strokeLinecap="round" />
          <text x="0" y="82" textAnchor="middle" fill="#334155" fontSize="12" fontWeight="700">Washed with clean water &amp; crushed to release colour</text>
        </g>
      )}

      {preset === 'steep' && (
        <g>
          <Beaker x="256" y="132" w={128} h={146} fillRatio={0.68} liquidColor="#db2777" liquidOpacity={0.65} label="Covered Tumbler" />
          <rect x="248" y="124" width="144" height="10" rx="4" fill="#64748b" />
          <text x="320" y="298" textAnchor="middle" fill="#334155" fontSize="11.5" fontWeight="700">Virtual hot water extracts pink-magenta dye (5–10 min)</text>
        </g>
      )}

      {preset === 'filter' && (
        <g>
          <Beaker x="148" y="152" w={110} h={124} fillRatio={0.48} liquidColor="#9f1239" liquidOpacity={0.55} label="Petal Residue" />
          <path d="M 278 214 L 352 214" stroke="#0f766e" strokeWidth="3" markerEnd="url(#c7s2-arrow-teal)" />
          <Beaker x="378" y="142" w={118} h={134} fillRatio={0.62} liquidColor="#db2777" liquidOpacity={0.8} label="Filtered Rose Extract" />
          <polygon points="396,120 478,120 444,162 430,162" fill="#f8fafc" stroke="#64748b" strokeWidth="1.8" />
          <text x="320" y="298" textAnchor="middle" fill="#334155" fontSize="11.5" fontWeight="700">Funnel separates solid petals from clear rose indicator</text>
        </g>
      )}

      <NoteFooter text="Virtual hot water only — extract shade varies with flower & preparation • NCERT p. 12" />
    </LabCanvas>
  );
}
