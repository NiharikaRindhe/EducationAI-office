// CH02-S07 through CH02-S12: Red Rose Lab, Natural Indicators Matrix, Turmeric Prep/Test/Limitation/Stain.
import { useState } from 'react';
import { SAMPLES_DB, getIndicatorResponse, natureTone } from '../ch02Configs';
import {
  LabCanvas,
  TestTube,
  DropperGlyph,
  StatusPill,
  NoteFooter,
} from './IndicatorPrimitives';
import ScenePhoto from '../../shared/ScenePhoto';
import { SCENE_PHOTOS } from '../../shared/scenePhotos';

/* ── CH02-S07: Red Rose Colour Change Lab ────────────────────────────────── */
export function Sim07RoseLab({ preset = 'compare' }) {
  const showCompare = preset === 'compare';
  const s = SAMPLES_DB[showCompare ? 'lemon' : preset] || SAMPLES_DB.lemon;
  const res = getIndicatorResponse(s.nature, 'rose');

  return (
    <LabCanvas benchY={292}>
      <rect x="24" y="18" width="592" height="296" rx="18" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />

      {showCompare ? (
        <>
          <TestTube x="165" y="110" w={56} h={168} fillRatio={0.62} liquidColor="#db2777" label="Reference" />
          <TestTube x="292" y="110" w={56} h={168} fillRatio={0.62} liquidColor="#e11d48" label="+ Lemon (Acid)" />
          <TestTube x="418" y="110" w={56} h={168} fillRatio={0.62} liquidColor="#16a34a" label="+ Soap (Base)" />
          <StatusPill x="320" y="42" text="Acid → Red Shade • Base → Green Shade • Neutral → Original" tone="teal" width={380} />
        </>
      ) : (
        <>
          <TestTube x="210" y="112" w={64} h={168} fillRatio={0.6} liquidColor="#db2777" label="Pure Rose Extract" />
          <DropperGlyph x="394" y="76" liquid={s.liquid} dripping />
          <TestTube x="362" y="112" w={64} h={168} fillRatio={0.66} liquidColor={res.color} label={`+ ${s.short}`} />
          <StatusPill x="320" y="42" text={`${s.name}: ${res.label}`} tone={natureTone(s.nature)} width={286} />
        </>
      )}

      <NoteFooter text="Representative calibrated palette — real plant extracts vary in shade • NCERT pp. 12–13" />
    </LabCanvas>
  );
}

/* ── CH02-S08: Natural Indicator Comparison Station ──────────────────────── */
const MATRIX_ROWS = [
  { name: 'Red Rose', acid: ['#e11d48', 'Red'], base: ['#16a34a', 'Green'], neutral: ['#db2777', 'Rose (unchanged)'] },
  { name: 'Turmeric', acid: ['#facc15', 'Yellow (no change)'], base: ['#991b1b', 'Reddish-brown'], neutral: ['#facc15', 'Yellow (no change)'] },
  { name: 'Purple Cabbage*', acid: ['#ec4899', 'Pink-red'], base: ['#14b8a6', 'Blue-green'], neutral: ['#7e22ce', 'Purple (unchanged)'] },
  { name: 'Red Hibiscus*', acid: ['#f43f5e', 'Bright magenta'], base: ['#15803d', 'Green'], neutral: ['#9d174d', 'Dark pink'] },
];

export function Sim08NaturalMatrix({ preset = 'grid' }) {
  const showCol = (c) => preset === 'grid' || preset === c;
  return (
    <div className="flex h-full w-full flex-col justify-center gap-3 px-4 py-2">
      <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-xs">
        <table className="w-full text-left text-xs">
          <thead className="bg-slate-100 text-[11px] font-bold text-slate-600">
            <tr>
              <th className="px-3 py-2.5">Natural Indicator</th>
              {showCol('acidic') && <th className="px-3 py-2.5 text-rose-700">Acidic (e.g. Lemon)</th>}
              {showCol('basic') && <th className="px-3 py-2.5 text-sky-700">Basic (e.g. Soap)</th>}
              {showCol('neutral') && <th className="px-3 py-2.5 text-emerald-700">Neutral (e.g. Sugar)</th>}
            </tr>
          </thead>
          <tbody>
            {MATRIX_ROWS.map((row) => (
              <tr key={row.name} className="border-t border-slate-100">
                <td className="px-3 py-2.5 font-bold text-slate-800">{row.name}</td>
                {showCol('acidic') && (
                  <td className="px-3 py-2.5">
                    <span className="inline-flex items-center gap-2">
                      <span className="h-4 w-4 rounded-full border border-slate-300" style={{ backgroundColor: row.acid[0] }} />
                      <span className="font-medium text-slate-700">{row.acid[1]}</span>
                    </span>
                  </td>
                )}
                {showCol('basic') && (
                  <td className="px-3 py-2.5">
                    <span className="inline-flex items-center gap-2">
                      <span className="h-4 w-4 rounded-full border border-slate-300" style={{ backgroundColor: row.base[0] }} />
                      <span className="font-medium text-slate-700">{row.base[1]}</span>
                    </span>
                  </td>
                )}
                {showCol('neutral') && (
                  <td className="px-3 py-2.5">
                    <span className="inline-flex items-center gap-2">
                      <span className="h-4 w-4 rounded-full border border-slate-300" style={{ backgroundColor: row.neutral[0] }} />
                      <span className="font-medium text-slate-700">{row.neutral[1]}</span>
                    </span>
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="text-center text-[11px] text-slate-500">
        *Extension botanical extracts — real colours depend on concentration &amp; plant variety • NCERT pp. 13–15, 19
      </p>
    </div>
  );
}

/* ── CH02-S09: Make Turmeric Paper ───────────────────────────────────────── */
export function Sim09MakeTurmeric({ preset = 'paste' }) {
  const steps = [
    { id: 'paste', label: '1. Mix Paste' },
    { id: 'dip', label: '2. Dip Paper' },
    { id: 'dry', label: '3. Dry on Rack' },
    { id: 'cut', label: '4. Cut Strips' },
  ];
  const idx = steps.findIndex((s) => s.id === preset);

  return (
    <LabCanvas showBench={false}>
      <rect x="24" y="18" width="592" height="300" rx="18" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
      {steps.map((s, i) => (
        <g key={s.id} transform={`translate(${115 + i * 136}, 50)`}>
          <rect x="-56" y="-16" width="112" height="32" rx="8" fill={i === idx ? '#ca8a04' : i < idx ? '#fef08a' : '#fff'} stroke="#ca8a04" strokeWidth="1.5" />
          <text x="0" y="4" textAnchor="middle" fill={i === idx ? '#fff' : '#854d0e'} fontSize="10.5" fontWeight="700">{s.label}</text>
        </g>
      ))}

      {preset === 'paste' && (
        <g>
          <ScenePhoto src={SCENE_PHOTOS.turmeric} x={196} y={92} w={248} h={168} />
          <text x="320" y="286" textAnchor="middle" fill="#334155" fontSize="12" fontWeight="700">Petri dish: turmeric powder + a little water → smooth yellow paste</text>
        </g>
      )}
      {preset === 'dip' && (
        <g transform="translate(320, 194)">
          <ellipse cx="0" cy="36" rx="92" ry="20" fill="#e2e8f0" stroke="#64748b" strokeWidth="2" />
          <ellipse cx="0" cy="32" rx="74" ry="14" fill="#facc15" />
          <rect x="-52" y="-76" width="104" height="106" rx="4" fill="#fde047" stroke="#ca8a04" strokeWidth="2" />
          <text x="0" y="80" textAnchor="middle" fill="#334155" fontSize="12" fontWeight="700">Coat filter paper evenly on both sides</text>
        </g>
      )}
      {preset === 'dry' && (
        <g transform="translate(320, 184)">
          <line x1="-150" y1="-56" x2="150" y2="-56" stroke="#475569" strokeWidth="5" strokeLinecap="round" />
          <rect x="-72" y="-50" width="144" height="102" rx="4" fill="#facc15" stroke="#ca8a04" strokeWidth="2" />
          <rect x="-46" y="-64" width="14" height="20" rx="2" fill="#94a3b8" />
          <rect x="32" y="-64" width="14" height="20" rx="2" fill="#94a3b8" />
          <text x="0" y="88" textAnchor="middle" fill="#334155" fontSize="12" fontWeight="700">Air-dry until crisp yellow paper is ready</text>
        </g>
      )}
      {preset === 'cut' && (
        <g transform="translate(320, 186)">
          {[-105, -35, 35, 105].map((sx) => (
            <rect key={sx} x={sx - 20} y="-62" width="40" height="122" rx="4" fill="#facc15" stroke="#ca8a04" strokeWidth="2" />
          ))}
          <text x="0" y="92" textAnchor="middle" fill="#334155" fontSize="12" fontWeight="700">Ready-to-use fresh yellow turmeric test strips</text>
        </g>
      )}
      <NoteFooter text="Virtual preparation only — actual drying time varies • NCERT p. 14" />
    </LabCanvas>
  );
}

/* ── CH02-S10: Test Liquids with Turmeric Paper ──────────────────────────── */
const TURM_LIST = ['soap', 'lemon', 'sugar', 'vinegar', 'lime_water', 'baking_soda', 'salt', 'washing_powder'];

export function Sim10TurmericTest() {
  const [sampleId, setSampleId] = useState('soap');
  const [tested, setTested] = useState({});
  const s = SAMPLES_DB[sampleId];
  const isDone = Boolean(tested[sampleId]);
  const res = isDone ? getIndicatorResponse(s.nature, 'turmeric', { weakTurmeric: s.weakTurmeric }) : { color: '#facc15', label: 'Fresh Yellow Strip' };

  return (
    <div className="flex h-full w-full flex-col gap-2 overflow-hidden p-1">
      <div className="flex flex-wrap items-center justify-center gap-1">
        {TURM_LIST.map((id) => {
          const item = SAMPLES_DB[id];
          return (
            <button
              key={id}
              type="button"
              onClick={() => setSampleId(id)}
              className={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${
                sampleId === id ? 'border-amber-600 bg-amber-600 text-white' : tested[id] ? 'border-emerald-300 bg-emerald-50 text-emerald-800' : 'border-slate-200 bg-slate-50 text-slate-600'
              }`}
            >
              {item.short}{tested[id] ? ' ✓' : ''}
            </button>
          );
        })}
      </div>

      <div className="grid min-h-0 flex-1 grid-cols-1 gap-2 md:grid-cols-12">
        <div className="flex items-center justify-center md:col-span-7">
          <LabCanvas showBench={false} viewBox="0 0 420 225">
            <rect x="8" y="8" width="404" height="209" rx="14" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
            <DropperGlyph x="210" y="42" liquid={s.liquid} dripping={isDone} />
            <rect x="132" y="96" width="156" height="44" rx="5" fill="#facc15" stroke="#ca8a04" strokeWidth="2" />
            <circle cx="210" cy="118" r="18" fill={res.color} stroke={isDone && res.changed ? '#7f1d1d' : '#ca8a04'} strokeWidth="1.4" />
            <text x="210" y="160" textAnchor="middle" fill="#334155" fontSize="11.5" fontWeight="700">{res.label}</text>
            <StatusPill
              x="210"
              y="194"
              text={isDone ? (res.changed ? 'Changed → Basic!' : 'No Change (Acid OR Neutral)') : 'Click Apply Drop to Test'}
              tone={isDone ? (res.changed ? 'rose' : 'amber') : 'slate'}
              width={240}
            />
          </LabCanvas>
        </div>

        <div className="flex min-h-0 flex-col gap-2 md:col-span-5">
          <button
            type="button"
            onClick={() => setTested((p) => ({ ...p, [sampleId]: true }))}
            className="rounded-lg bg-amber-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-amber-700"
          >
            Apply {s.short} Drop
          </button>
          <div className="min-h-0 flex-1 overflow-y-auto rounded-xl border border-slate-200 bg-white">
            <table className="w-full text-left text-[10.5px]">
              <thead className="sticky top-0 bg-slate-100 text-slate-600">
                <tr><th className="px-2 py-1">Sample</th><th className="px-2 py-1">Turmeric Result</th></tr>
              </thead>
              <tbody>
                {Object.keys(tested).length === 0 ? (
                  <tr><td colSpan={2} className="px-2 py-4 text-center text-slate-400">Table 2.4 log builds here</td></tr>
                ) : (
                  Object.keys(tested).map((id) => {
                    const item = SAMPLES_DB[id];
                    const r = getIndicatorResponse(item.nature, 'turmeric', { weakTurmeric: item.weakTurmeric });
                    return (
                      <tr key={id} className="border-t border-slate-100">
                        <td className="px-2 py-1 font-semibold">{item.short}</td>
                        <td className="px-2 py-1">{r.changed ? 'Reddish-brown' : 'Yellow (no change)'}</td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ── CH02-S11: Why Turmeric Alone Is Not Enough ──────────────────────────── */
const CODED = [
  { key: 'A', sample: SAMPLES_DB.vinegar },
  { key: 'B', sample: SAMPLES_DB.baking_soda },
  { key: 'C', sample: SAMPLES_DB.sugar },
];

export function Sim11TurmericLimit() {
  const [mode, setMode] = useState({ turm: false, litmus: false, reveal: false });

  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-3 p-2">
      <div className="flex flex-wrap justify-center gap-2">
        <button type="button" onClick={() => setMode((m) => ({ ...m, turm: true }))} className="rounded-lg bg-amber-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-amber-700">
          1. Test All with Turmeric
        </button>
        <button type="button" onClick={() => setMode((m) => ({ ...m, litmus: true }))} className="rounded-lg bg-teal-700 px-3 py-1.5 text-xs font-bold text-white hover:bg-teal-800">
          2. Follow Up with Litmus
        </button>
        <button type="button" onClick={() => setMode((m) => ({ ...m, reveal: true }))} className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-50">
          3. Reveal Labels
        </button>
      </div>

      <div className="grid w-full max-w-3xl grid-cols-3 gap-3">
        {CODED.map(({ key, sample }) => {
          const tRes = getIndicatorResponse(sample.nature, 'turmeric', { weakTurmeric: sample.weakTurmeric });
          const bRes = getIndicatorResponse(sample.nature, 'blue_litmus');
          const rRes = getIndicatorResponse(sample.nature, 'red_litmus');
          const ambiguous = mode.turm && !tRes.changed && !mode.litmus;
          return (
            <div key={key} className={`rounded-2xl border p-3 text-center ${ambiguous ? 'border-amber-400 bg-amber-50' : 'border-slate-200 bg-white'}`}>
              <div className="text-sm font-extrabold text-slate-900">Bottle {key}</div>
              {mode.turm && (
                <div className="mt-2 rounded-lg border border-slate-200 p-2 text-[11px]">
                  <span className="inline-block h-3 w-3 rounded-full align-middle mr-1.5 border border-slate-300" style={{ backgroundColor: tRes.color }} />
                  <span className="font-semibold">{tRes.changed ? 'Red-brown (Basic!)' : 'Yellow (Ambiguous)'}</span>
                </div>
              )}
              {mode.litmus && (
                <div className="mt-2 space-y-1 rounded-lg border border-slate-200 bg-slate-50 p-2 text-[10.5px]">
                  <div>Blue → <strong style={{ color: bRes.color }}>{bRes.changed ? 'RED' : 'Blue'}</strong></div>
                  <div>Red → <strong style={{ color: rRes.color }}>{rRes.changed ? 'BLUE' : 'Red'}</strong></div>
                </div>
              )}
              {mode.reveal && (
                <div className="mt-2 rounded-full bg-teal-700 px-2 py-0.5 text-[11px] font-bold text-white">
                  {sample.name} ({sample.nature})
                </div>
              )}
            </div>
          );
        })}
      </div>

      <p className="text-center text-xs text-slate-600">
        {mode.litmus
          ? 'Litmus breaks the tie! Bottle A turns blue litmus red (Acidic); Bottle C leaves both unchanged (Neutral).'
          : mode.turm
            ? 'Turmeric identifies Bottle B as basic, but Bottles A & C BOTH stay yellow — never assume unchanged means neutral!'
            : 'Click step 1 to test all three coded bottles with yellow turmeric paper.'}
      </p>
    </div>
  );
}

/* ── CH02-S12: Turmeric Stain on a School Shirt ──────────────────────────── */
function StainCard({ x, title, tone, stainFill, caption }) {
  return (
    <g transform={`translate(${x}, 162)`}>
      <rect x="-118" y="-106" width="236" height="222" rx="14" fill="#fff" stroke="#cbd5e1" strokeWidth="1.5" />
      <StatusPill x="0" y="-80" text={title} tone={tone} width={156} />
      <path d="M -40 -42 L -14 -54 L 0 -44 L 14 -54 L 40 -42 L 66 -12 L 46 4 L 36 -10 L 36 62 L -36 62 L -36 -10 L -46 4 L -66 -12 Z" fill="#f8fafc" stroke="#475569" strokeWidth="1.8" />
      <path d="M -18 12 Q -22 -4 -2 -4 Q 16 -4 18 14 Q 20 30 2 34 Q -16 34 -18 12 Z" fill={stainFill} />
      <text x="0" y="92" textAnchor="middle" fill="#334155" fontSize="11" fontWeight="700">{caption}</text>
    </g>
  );
}

export function Sim12TurmericStain({ preset = 'compare' }) {
  return (
    <LabCanvas showBench={false}>
      <rect x="24" y="18" width="592" height="300" rx="18" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
      {preset === 'compare' && (
        <>
          <StainCard x="178" title="Water Rinse" tone="sky" stainFill="#facc15" caption="Stays yellow (neutral)" />
          <StainCard x="462" title="Basic Soap Solution" tone="rose" stainFill="#991b1b" caption="Reddish-brown (indicator effect)" />
        </>
      )}
      {preset === 'water' && <StainCard x="320" title="Water Rinse" tone="sky" stainFill="#facc15" caption="Yellow turmeric stain stays unchanged with water" />}
      {preset === 'soap' && <StainCard x="320" title="Basic Soap Solution" tone="rose" stainFill="#991b1b" caption="Turns reddish-brown — colour change ≠ stain removal!" />}
      <NoteFooter text="Colour change does not prove removal; soap formulations & stains differ • NCERT p. 15" />
    </LabCanvas>
  );
}
