// CH02-S13, S14, S15, S22, S23, S24: Art Studio, Onion Olfactory, Mystery Lab, Water Samples, Carbonate Fizz, Hydrangea.
import { useState } from 'react';
import { SAMPLES_DB, getIndicatorResponse } from '../ch02Configs';
import {
  LabCanvas,
  Beaker,
  StatusPill,
  NoteFooter,
} from './IndicatorPrimitives';
import ScenePhoto from '../../shared/ScenePhoto';
import { SCENE_PHOTOS } from '../../shared/scenePhotos';

/* ── CH02-S13: Indicator Art Studio: Greeting Cards & Rangoli ────────────── */
const STAMPS = [
  { id: 'dot', label: 'Dot' },
  { id: 'star', label: 'Star' },
  { id: 'heart', label: 'Heart' },
  { id: 'flower', label: 'Rangoli Petal' },
];

export function Sim13ArtStudio({ preset = 'turmeric_soap' }) {
  const isTurmeric = preset === 'turmeric_soap';
  const paperBg = isTurmeric ? '#fef08a' : '#f9a8d4';
  const ink = isTurmeric ? '#991b1b' : '#be123c';
  const inkLabel = isTurmeric ? 'Basic Soap → Reddish-brown' : 'Lemon Juice → Deep Red';

  const [stamp, setStamp] = useState('flower');
  const [marks, setMarks] = useState([
    { x: 320, y: 155, type: 'flower' },
    { x: 250, y: 155, type: 'star' },
    { x: 390, y: 155, type: 'star' },
  ]);

  function handleCanvasClick(e) {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = Math.round(((e.clientX - rect.left) / rect.width) * 640);
    const y = Math.round(((e.clientY - rect.top) / rect.height) * 280);
    setMarks((prev) => [...prev.slice(-39), { x, y, type: stamp }]);
  }

  return (
    <div className="flex h-full w-full flex-col gap-2 p-1">
      <div className="flex flex-wrap items-center justify-between gap-2 px-1">
        <div className="flex flex-wrap gap-1">
          {STAMPS.map((st) => (
            <button
              key={st.id}
              type="button"
              onClick={() => setStamp(st.id)}
              className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                stamp === st.id ? 'bg-teal-700 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {st.label}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-2 text-[11px] font-semibold text-slate-600">
          <span className="inline-block h-3 w-3 rounded-full border border-slate-300" style={{ backgroundColor: ink }} />
          <span>{inkLabel}</span>
          <button type="button" onClick={() => setMarks([])} className="rounded-md border border-slate-200 px-2 py-0.5 text-slate-500 hover:bg-slate-50">
            Clear
          </button>
        </div>
      </div>

      <svg
        viewBox="0 0 640 280"
        onClick={handleCanvasClick}
        className="min-h-0 w-full flex-1 cursor-crosshair rounded-2xl border-2 border-dashed border-slate-300"
        style={{ backgroundColor: paperBg }}
      >
        <text x="320" y="34" textAnchor="middle" fill={isTurmeric ? '#854d0e' : '#831843'} fontSize="13" fontWeight="700" opacity="0.75">
          Tap anywhere on this {isTurmeric ? 'turmeric' : 'rose-indicator'} card to stamp patterns!
        </text>
        {marks.map((m, i) => (
          <g key={i} transform={`translate(${m.x}, ${m.y})`}>
            {m.type === 'dot' && <circle r="11" fill={ink} opacity="0.88" />}
            {m.type === 'star' && <polygon points="0,-16 4.5,-5 16,-5 7,3 10,14 0,7 -10,14 -7,3 -16,-5 -4.5,-5" fill={ink} opacity="0.9" />}
            {m.type === 'heart' && <path d="M 0 12 C -18 0 -16 -16 0 -6 C 16 -16 18 0 0 12 Z" fill={ink} opacity="0.9" />}
            {m.type === 'flower' && (
              <g>
                {[0, 60, 120, 180, 240, 300].map((a) => (
                  <ellipse key={a} cx="0" cy="-14" rx="6" ry="11" fill={ink} opacity="0.85" transform={`rotate(${a})`} />
                ))}
                <circle r="6" fill={isTurmeric ? '#fef08a' : '#fce7f3'} />
              </g>
            )}
          </g>
        ))}
      </svg>
    </div>
  );
}

/* ── CH02-S14: Onion as an Olfactory Indicator ───────────────────────────── */
export function Sim14OnionOlfactory({ preset = 'test' }) {
  return (
    <LabCanvas showBench={false}>
      <rect x="24" y="18" width="592" height="300" rx="18" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />

      {preset === 'prep' ? (
        <g transform="translate(320, 174)">
          <rect x="-118" y="-76" width="236" height="148" rx="14" fill="#f1f5f9" stroke="#475569" strokeWidth="2.4" />
          <rect x="-126" y="-88" width="252" height="16" rx="4" fill="#334155" />
          {/* Onion rings */}
          <circle cx="-48" cy="14" r="24" fill="#f3e8ff" stroke="#9333ea" strokeWidth="2" />
          <circle cx="-48" cy="14" r="14" fill="none" stroke="#c084fc" strokeWidth="1.6" />
          <circle cx="-4" cy="30" r="20" fill="#f3e8ff" stroke="#9333ea" strokeWidth="2" />
          {/* Cotton cloth strips absorbing scent */}
          <rect x="42" y="-36" width="22" height="86" rx="4" fill="#ffffff" stroke="#64748b" strokeWidth="1.5" />
          <rect x="74" y="-30" width="22" height="80" rx="4" fill="#ffffff" stroke="#64748b" strokeWidth="1.5" />
          <StatusPill x="0" y="-128" text="Sealed Overnight with Finely Chopped Onion" tone="violet" width={296} />
          <text x="0" y="102" textAnchor="middle" fill="#334155" fontSize="11.5" fontWeight="700">Cloth strips absorb characteristic onion odour</text>
        </g>
      ) : (
        <>
          <g transform="translate(185, 168)">
            <rect x="-112" y="-92" width="224" height="196" rx="14" fill="#ffffff" stroke="#e11d48" strokeWidth="1.8" />
            <StatusPill x="0" y="-66" text="+ Tamarind (Acidic)" tone="rose" width={156} />
            <rect x="-24" y="-26" width="48" height="84" rx="5" fill="#fef3c7" stroke="#64748b" strokeWidth="1.5" />
            {/* Strong scent wave lines */}
            {[-12, 0, 12].map((dx) => (
              <path key={dx} d={`M ${dx} -34 Q ${dx - 6} -48 ${dx} -58`} fill="none" stroke="#7c3aed" strokeWidth="2.5" strokeLinecap="round" className="c7s2-heat" />
            ))}
            <text x="0" y="80" textAnchor="middle" fill="#5b21b6" fontSize="11.5" fontWeight="800">Onion Odour RETAINED</text>
          </g>

          <g transform="translate(455, 168)">
            <rect x="-112" y="-92" width="224" height="196" rx="14" fill="#ffffff" stroke="#0284c7" strokeWidth="1.8" />
            <StatusPill x="0" y="-66" text="+ Baking Soda (Basic)" tone="sky" width={162} />
            <rect x="-24" y="-26" width="48" height="84" rx="5" fill="#e0f2fe" stroke="#64748b" strokeWidth="1.5" />
            <path d="M -8 -34 L 8 -50 M 8 -34 L -8 -50" stroke="#94a3b8" strokeWidth="2.5" strokeLinecap="round" />
            <text x="0" y="80" textAnchor="middle" fill="#075985" fontSize="11.5" fontWeight="800">Onion Odour REDUCED</text>
          </g>
        </>
      )}

      <NoteFooter text="Screens cannot produce smell — icons represent reported observations • NCERT p. 16" />
    </LabCanvas>
  );
}

/* ── CH02-S15: Multi-Indicator Mystery Lab ───────────────────────────────── */
const MYSTERY = [
  { id: 'X', sample: SAMPLES_DB.lemon },
  { id: 'Y', sample: SAMPLES_DB.soap },
  { id: 'Z', sample: SAMPLES_DB.salt },
];
const TESTS = [
  { id: 'blue_litmus', label: 'Blue Litmus' },
  { id: 'red_litmus', label: 'Red Litmus' },
  { id: 'rose', label: 'Rose Extract' },
  { id: 'turmeric', label: 'Turmeric' },
  { id: 'onion', label: 'Onion Odour' },
];

export function Sim15MysteryLab() {
  const [done, setDone] = useState({});
  const [revealed, setRevealed] = useState(false);

  function runTest(sampleKey, testId) {
    setDone((prev) => ({ ...prev, [`${sampleKey}:${testId}`]: true }));
  }

  return (
    <div className="flex h-full w-full flex-col gap-2 overflow-y-auto p-1">
      <div className="flex flex-wrap items-center justify-between gap-2 px-1">
        <span className="text-[11px] font-semibold text-slate-600">
          Click cells to test Unknowns X, Y, Z across indicators
        </span>
        <div className="flex gap-1.5">
          <button type="button" onClick={() => setRevealed((r) => !r)} className="rounded-lg bg-teal-700 px-2.5 py-1 text-[11px] font-bold text-white hover:bg-teal-800">
            {revealed ? 'Hide Identities' : 'Reveal Identities'}
          </button>
          <button type="button" onClick={() => { setDone({}); setRevealed(false); }} className="rounded-lg border border-slate-200 px-2.5 py-1 text-[11px] font-semibold text-slate-600 hover:bg-slate-50">
            Reset
          </button>
        </div>
      </div>

      <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
        <table className="w-full text-left text-[11px]">
          <thead className="bg-slate-100 text-slate-600">
            <tr>
              <th className="px-2.5 py-2">Indicator</th>
              {MYSTERY.map((m) => (
                <th key={m.id} className="px-2.5 py-2 text-center">
                  Unknown {m.id}
                  {revealed && (
                    <div className="text-[10px] font-bold text-teal-700">
                      {m.sample.short} ({m.sample.nature})
                    </div>
                  )}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {TESTS.map((t) => (
              <tr key={t.id} className="border-t border-slate-100">
                <td className="px-2.5 py-2 font-bold text-slate-800">{t.label}</td>
                {MYSTERY.map((m) => {
                  const key = `${m.id}:${t.id}`;
                  const tested = Boolean(done[key]);
                  const res = tested ? getIndicatorResponse(m.sample.nature, t.id) : null;
                  return (
                    <td key={m.id} className="px-2.5 py-2 text-center">
                      {tested ? (
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-2 py-0.5 text-[10.5px] font-semibold">
                          <span className="h-3 w-3 rounded-full border border-slate-300" style={{ backgroundColor: res.color }} />
                          <span>{res.label}</span>
                        </span>
                      ) : (
                        <button
                          type="button"
                          onClick={() => runTest(m.id, t.id)}
                          className="rounded-md border border-dashed border-slate-300 px-2.5 py-0.5 text-[10.5px] font-semibold text-slate-500 hover:border-teal-600 hover:text-teal-700"
                        >
                          Run test
                        </button>
                      )}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

/* ── CH02-S22: Water Sample Investigation ────────────────────────────────── */
const WATER_SCENARIOS = {
  scenarioA: [
    { name: 'Reference Pure Water', nature: 'neutral', note: 'Baseline neutral comparison' },
    { name: 'Representative Tap Water', nature: 'neutral', note: 'Often near neutral' },
    { name: 'Rainwater (Clean Air)', nature: 'acidic', displayNature: 'slightly acidic', note: 'Dissolved carbon dioxide makes it slightly acidic' },
    { name: 'River Water (Mineral)', nature: 'basic', note: 'Dissolved minerals can shift mildly basic' },
  ],
  scenarioB: [
    { name: 'Reference Pure Water', nature: 'neutral', note: 'Baseline neutral comparison' },
    { name: 'Representative Tap Water', nature: 'basic', note: 'Water treatment can raise slightly basic' },
    { name: 'City Rainwater (Polluted)', nature: 'acidic', note: 'Acidic gases dissolve in raindrops' },
    { name: 'River Near Runoff', nature: 'acidic', note: 'Local runoff changes nature' },
  ],
};

export function Sim22WaterSamples({ preset = 'scenarioA' }) {
  const rows = WATER_SCENARIOS[preset] || WATER_SCENARIOS.scenarioA;
  return (
    <div className="flex h-full w-full flex-col justify-center gap-3 px-4 py-2">
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
        {rows.map((r) => {
          const b = getIndicatorResponse(r.nature, 'blue_litmus');
          const rd = getIndicatorResponse(r.nature, 'red_litmus');
          return (
            <div key={r.name} className="rounded-xl border border-slate-200 bg-white p-3 shadow-xs">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-extrabold text-slate-900">{r.name}</span>
                <span className={`rounded-full px-2 py-0.5 text-[10px] font-bold uppercase ${
                  r.nature === 'acidic' ? 'bg-rose-100 text-rose-800' : r.nature === 'basic' ? 'bg-sky-100 text-sky-800' : 'bg-emerald-100 text-emerald-800'
                }`}>
                  {r.displayNature || r.nature}
                </span>
              </div>
              <div className="mt-2 flex gap-3 text-[11px] font-medium text-slate-600">
                <span>Blue litmus: <strong>{b.changed ? 'Red' : 'Blue'}</strong></span>
                <span>Red litmus: <strong>{rd.changed ? 'Blue' : 'Red'}</strong></span>
              </div>
              <p className="mt-1 text-[10.5px] text-slate-500">{r.note}</p>
            </div>
          );
        })}
      </div>
      <p className="text-center text-[11px] font-semibold text-amber-800">
        Illustrative example presets (not measured data) — neutral water is NOT guaranteed safe to drink • NCERT p. 22
      </p>
    </div>
  );
}

/* ── CH02-S23: Vinegar on Eggshell or Marble ─────────────────────────────── */
export function Sim23CarbonateFizz({ preset = 'eggshell' }) {
  const mat = preset === 'marble' ? 'Marble Chip' : 'Eggshell Piece';
  const pieceFill = preset === 'marble' ? '#e2e8f0' : '#fef3c7';

  return (
    <LabCanvas benchY={290}>
      <rect x="24" y="18" width="592" height="296" rx="18" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />

      {/* Left: + Vinegar (bubbles!) */}
      <g transform="translate(185, 0)">
        <StatusPill x="0" y="48" text="+ Vinegar (Acidic)" tone="rose" width={144} />
        <Beaker x="-64" y="114" w={128} h={148} fillRatio={0.56} liquidColor="#fde68a" liquidOpacity={0.62} label={mat} />
        <ellipse cx="0" cy="240" rx="28" ry="12" fill={pieceFill} stroke="#64748b" strokeWidth="1.6" />
        {/* CO2 fizzing bubbles */}
        <circle cx="-14" cy="222" r="4.5" fill="#ffffff" stroke="#0284c7" strokeWidth="1.2" className="c7s2-fizz-1" />
        <circle cx="0" cy="216" r="5" fill="#ffffff" stroke="#0284c7" strokeWidth="1.2" className="c7s2-fizz-2" />
        <circle cx="14" cy="224" r="4" fill="#ffffff" stroke="#0284c7" strokeWidth="1.2" className="c7s2-fizz-3" />
        <text x="0" y="102" textAnchor="middle" fill="#be123c" fontSize="11" fontWeight="800">CO₂ Bubbles Rise!</text>
      </g>

      {/* Right: + Soap (no bubbles) */}
      <g transform="translate(455, 0)">
        <StatusPill x="0" y="48" text="+ Soap Solution (Basic)" tone="sky" width={162} />
        <Beaker x="-64" y="114" w={128} h={148} fillRatio={0.56} liquidColor="#e2e8f0" liquidOpacity={0.62} label={mat} />
        <ellipse cx="0" cy="240" rx="28" ry="12" fill={pieceFill} stroke="#64748b" strokeWidth="1.6" />
        <text x="0" y="102" textAnchor="middle" fill="#475569" fontSize="11" fontWeight="700">No Fizz / No Bubbles</text>
      </g>

      <NoteFooter text="Acid + calcium carbonate produces CO₂ bubbles (preview of Chapter 5) • NCERT p. 22" />
    </LabCanvas>
  );
}

/* ── CH02-S24: Hydrangea Colour & Soil Conditions ────────────────────────── */
function HydrangeaPot({ x, petalColor, label, soilLabel, tone }) {
  return (
    <g transform={`translate(${x}, 212)`}>
      <StatusPill x="0" y="-154" text={label} tone={tone} width={156} />
      {/* Leaves & stems */}
      <line x1="0" y1="0" x2="0" y2="-76" stroke="#15803d" strokeWidth="6" />
      <path d="M -2 -26 Q -44 -54 -48 -18 Q -24 -4 -2 -20 Z" fill="#22c55e" stroke="#15803d" strokeWidth="1.6" />
      <path d="M 2 -32 Q 44 -60 48 -24 Q 24 -8 2 -24 Z" fill="#22c55e" stroke="#15803d" strokeWidth="1.6" />
      {/* Hydrangea flower cluster */}
      {[[-24, -84], [24, -84], [0, -104], [-14, -68], [16, -68], [0, -82]].map(([fx, fy], i) => (
        <circle key={i} cx={fx} cy={fy} r="17" fill={petalColor} stroke="#334155" strokeWidth="1" opacity="0.92" />
      ))}
      {/* Terracotta pot */}
      <polygon points="-42,0 42,0 30,58 -30,58" fill="#c2410c" stroke="#7c2d12" strokeWidth="1.8" />
      <rect x="-46" y="-8" width="92" height="12" rx="3" fill="#ea580c" stroke="#7c2d12" strokeWidth="1.5" />
      <text x="0" y="80" textAnchor="middle" fill="#334155" fontSize="11" fontWeight="700">{soilLabel}</text>
    </g>
  );
}

export function Sim24Hydrangea({ preset = 'compare' }) {
  return (
    <LabCanvas showBench={false}>
      <rect x="24" y="18" width="592" height="300" rx="18" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
      {preset === 'compare' && (
        <>
          <HydrangeaPot x="114" petalColor="#3b82f6" label="Acidic Soil" soilLabel="→ Blue" tone="sky" />
          <g>
            <rect x="210" y="88" width="220" height="178" rx="12" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.5" />
            <ScenePhoto src={SCENE_PHOTOS.hydrangea} x={218} y={96} w={204} h={150} />
            <text x="320" y="259" textAnchor="middle" fill="#334155" fontSize="9.8" fontWeight="700">Blue &amp; Pink Hydrangeas (CC0)</text>
          </g>
          <HydrangeaPot x="526" petalColor="#ec4899" label="Less Acidic" soilLabel="→ Pink" tone="rose" />
        </>
      )}
      {preset === 'acidic' && <HydrangeaPot x="320" petalColor="#3b82f6" label="Acidic Soil Example" soilLabel="Blue-tinted blooms in suitable cultivars" tone="sky" />}
      {preset === 'alkaline' && <HydrangeaPot x="320" petalColor="#ec4899" label="Less Acidic / Basic Example" soilLabel="Pink-tinted blooms in suitable cultivars" tone="rose" />}
      <NoteFooter text="Extension only — cultivar & aluminium availability matter; not a universal soil test • NCERT p. 14" />
    </LabCanvas>
  );
}
