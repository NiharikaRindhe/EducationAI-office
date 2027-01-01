// CH03-S20 through CH03-S26: Two lamps/switches, Faults, Cell tester A-F, Solar fan, Cell choice, Power cut.
import { useState } from 'react';
import {
  LabCanvas,
  DryCell,
  IncandescentLamp,
  LedComponent,
  SafetyPinSwitch,
  StatusPill,
  NoteFooter,
} from './CircuitPrimitives';

/* ── CH03-S20: Two Lamps in One Loop (Fig. 3.17) ─────────────────────────── */
export function Sim20TwoLamps({ preset = 'both_ok' }) {
  const b1 = preset === 'l1_broken';
  const b2 = preset === 'l2_broken';
  const glows = !b1 && !b2;
  return (
    <LabCanvas showBench={false}>
      <rect x="24" y="18" width="592" height="300" rx="18" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
      <path d="M 140 184 L 140 104 L 500 104 L 500 256 L 140 256 Z" fill="none" stroke={glows ? '#eab308' : '#64748b'} strokeWidth="4" />
      {glows && <path d="M 140 184 L 140 104 L 500 104 L 500 256 L 140 256 Z" fill="none" stroke="#fef08a" strokeWidth="2.4" className="c7s3-flow" />}
      <DryCell x="140" y="184" scale={0.96} />
      <IncandescentLamp x="320" y="104" scale={0.92} lit={glows} broken={b1} label={b1 ? 'Lamp 1 (Fused)' : 'Lamp 1'} />
      <IncandescentLamp x="500" y="184" scale={0.92} lit={glows} broken={b2} label={b2 ? 'Lamp 2 (Fused)' : 'Lamp 2'} />
      <StatusPill x="320" y="42" text={glows ? 'Both Filaments Intact → BOTH Glow' : 'One Break Stops Current → BOTH Go Out!'} tone={glows ? 'emerald' : 'rose'} width={300} />
      <NoteFooter text="Series single-loop circuit (Fig. 3.17) — current stops everywhere if one lamp fuses • NCERT p. 38" />
    </LabCanvas>
  );
}

/* ── CH03-S21: Two Switches and Two Lamps (Fig. 3.18) ────────────────────── */
export function Sim21TwoSwitches() {
  const [s1, setS1] = useState(true);
  const [s2, setS2] = useState(false);
  const glows = s1 && s2;
  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-2 p-1">
      <div className="flex gap-2">
        <button type="button" onClick={() => setS1((v) => !v)} className={`rounded-lg px-3 py-1 text-xs font-bold text-white ${s1 ? 'bg-emerald-600' : 'bg-rose-600'}`}>
          S1: {s1 ? 'CLOSED' : 'OPEN'}
        </button>
        <button type="button" onClick={() => setS2((v) => !v)} className={`rounded-lg px-3 py-1 text-xs font-bold text-white ${s2 ? 'bg-emerald-600' : 'bg-rose-600'}`}>
          S2: {s2 ? 'CLOSED' : 'OPEN'}
        </button>
      </div>
      <LabCanvas showBench={false} viewBox="0 0 640 278">
        <rect x="24" y="12" width="592" height="256" rx="18" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
        <path d="M 128 144 L 128 68 L 512 68 L 512 216 L 128 216 Z" fill="none" stroke={glows ? '#eab308' : '#64748b'} strokeWidth="4" />
        <DryCell x="128" y="144" scale={0.9} />
        <IncandescentLamp x="320" y="68" scale={0.86} lit={glows} label="Lamp 1" />
        <IncandescentLamp x="512" y="144" scale={0.86} lit={glows} label="Lamp 2" />
        <SafetyPinSwitch x="235" y="216" closed={s1} label="S1" />
        <SafetyPinSwitch x="405" y="216" closed={s2} label="S2" />
        <StatusPill x="320" y="252" text={glows ? 'BOTH Closed → BOTH Lamps ON' : 'At least one switch open → BOTH Lamps OFF'} tone={glows ? 'emerald' : 'rose'} width={310} />
      </LabCanvas>
    </div>
  );
}

/* ── CH03-S22: Find the Circuit Fault ────────────────────────────────────── */
export function Sim22FindFault({ preset = 'loose_wire' }) {
  const [fixed, setFixed] = useState(false);
  const info = {
    loose_wire: { fault: 'Loose Wire at Top', fix: 'Tighten Wire Connection' },
    fused_bulb: { fault: 'Fused Lamp Filament', fix: 'Replace Lamp' },
    bad_cell: { fault: 'Opposing Cells (+/+)', fix: 'Flip Cell 2 to +/−' },
  }[preset] || { fault: 'Loose Wire', fix: 'Fix Fault' };

  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-2 p-1">
      <button type="button" onClick={() => setFixed((f) => !f)} className={`rounded-lg px-3.5 py-1.5 text-xs font-bold text-white ${fixed ? 'bg-slate-600' : 'bg-teal-700 hover:bg-teal-800'}`}>
        {fixed ? 'Re-introduce Fault' : `Repair: ${info.fix}`}
      </button>
      <LabCanvas showBench={false} viewBox="0 0 640 272">
        <rect x="24" y="12" width="592" height="250" rx="18" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
        <path
          d={preset === 'loose_wire' && !fixed ? 'M 155 148 L 155 76 L 285 76' : 'M 155 148 L 155 76 L 475 76 L 475 212 L 155 212 Z'}
          fill="none"
          stroke={fixed ? '#eab308' : '#64748b'}
          strokeWidth="4"
        />
        {preset === 'loose_wire' && !fixed && <path d="M 335 76 L 475 76 L 475 212 L 155 212 L 155 148" fill="none" stroke="#64748b" strokeWidth="4" />}
        <DryCell x="155" y="148" scale={0.92} />
        {preset === 'bad_cell' && <DryCell x="315" y="212" angle={fixed ? 90 : -90} scale={0.78} label="Cell 2" />}
        <IncandescentLamp x="475" y="148" scale={0.98} lit={fixed} broken={preset === 'fused_bulb' && !fixed} />
        <StatusPill x="320" y="38" text={fixed ? 'Fault Repaired → Circuit Works!' : `Fault Found: ${info.fault}`} tone={fixed ? 'emerald' : 'rose'} width={274} />
      </LabCanvas>
    </div>
  );
}

/* ── CH03-S23: Test Working and Exhausted Cells (A–F) ────────────────────── */
const CELLS_AF = [
  { id: 'A', status: 'working', polarity: 'normal' },
  { id: 'B', status: 'exhausted', polarity: 'normal' },
  { id: 'C', status: 'working', polarity: 'flipped' },
  { id: 'D', status: 'working', polarity: 'normal' },
  { id: 'E', status: 'exhausted', polarity: 'flipped' },
  { id: 'F', status: 'working', polarity: 'flipped' },
];

export function Sim23TestCells() {
  const [cellId, setCellId] = useState('A');
  const [flippedTester, setFlippedTester] = useState(false);
  const cell = CELLS_AF.find((c) => c.id === cellId);
  const sameDir = (cell.polarity === 'normal' && !flippedTester) || (cell.polarity === 'flipped' && flippedTester);
  const ledGlows = cell.status === 'working' && sameDir;

  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-2 p-1">
      <div className="flex flex-wrap justify-center gap-1.5">
        {CELLS_AF.map((c) => (
          <button key={c.id} type="button" onClick={() => setCellId(c.id)} className={`rounded-lg border px-3 py-1 text-xs font-bold ${cellId === c.id ? 'border-teal-700 bg-teal-700 text-white' : 'border-slate-200 bg-white text-slate-700'}`}>
            Cell {c.id}
          </button>
        ))}
        <button type="button" onClick={() => setFlippedTester((f) => !f)} className="rounded-lg border border-amber-300 bg-amber-50 px-3 py-1 text-xs font-bold text-amber-800">
          Flip LED Tester Leads
        </button>
      </div>
      <LabCanvas showBench={false} viewBox="0 0 640 250">
        <rect x="24" y="12" width="592" height="226" rx="18" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
        <path d="M 180 78 L 460 78 L 460 168 L 180 168 Z" fill="none" stroke={ledGlows ? '#10b981' : '#64748b'} strokeWidth="4" />
        <DryCell x="180" y="124" scale={0.95} angle={cell.polarity === 'flipped' ? 180 : 0} exhausted={cell.status === 'exhausted'} />
        <text x="128" y="128" textAnchor="end" fill="#334155" fontSize="11" fontWeight="700">
          Cell {cell.id}{cell.polarity === 'flipped' ? ' (flipped)' : ''}
        </text>
        <LedComponent x="460" y="108" scale={1.15} color="#ef4444" lit={ledGlows} reversed={flippedTester} label="LED tester" />
        <StatusPill
          x="320"
          y="36"
          text={ledGlows ? 'LED GLOWS → Working Cell, Matched Polarity' : 'LED OFF → Exhausted or Reversed Polarity'}
          tone={ledGlows ? 'emerald' : 'slate'}
          width={340}
        />
        <text x="320" y="222" textAnchor="middle" fill="#475569" fontSize="11" fontWeight="700">
          Flip the LED leads before deciding a cell is exhausted.
        </text>
      </LabCanvas>
    </div>
  );
}

/* ── CH03-S24: Solar-Powered Toy Fan (Fig. 3.22) ─────────────────────────── */
export function Sim24SolarFan({ preset = 'sun' }) {
  const spinning = preset === 'sun';
  const connected = preset !== 'disconnected';
  return (
    <LabCanvas showBench={false}>
      <rect x="24" y="18" width="592" height="300" rx="18" fill={spinning ? '#f0f9ff' : '#e2e8f0'} stroke="#cbd5e1" strokeWidth="1.5" />
      {spinning && <circle cx="98" cy="76" r="28" fill="#fbbf24" stroke="#f59e0b" strokeWidth="2" />}
      {/* Solar panel */}
      <g transform="translate(175, 196)">
        <polygon points="-64,-28 64,-28 48,32 -48,32" fill="#1d4ed8" stroke="#0f172a" strokeWidth="2" />
        <line x1="-22" y1="-28" x2="-16" y2="32" stroke="#93c5fd" strokeWidth="1.5" />
        <line x1="22" y1="-28" x2="16" y2="32" stroke="#93c5fd" strokeWidth="1.5" />
        <line x1="-56" y1="2" x2="56" y2="2" stroke="#93c5fd" strokeWidth="1.5" />
        <text x="0" y="54" textAnchor="middle" fill="#1e293b" fontSize="11.5" fontWeight="700">Solar Panel</text>
      </g>
      {connected && (
        <>
          <path d="M 232 184 L 412 184" stroke={spinning ? '#eab308' : '#64748b'} strokeWidth="4" />
          <path d="M 232 204 L 412 204" stroke={spinning ? '#eab308' : '#64748b'} strokeWidth="4" />
        </>
      )}
      {/* Toy fan */}
      <g transform="translate(465, 196)">
        <rect x="-12" y="20" width="24" height="44" rx="4" fill="#475569" />
        <g className={spinning ? 'c7s3-spin' : undefined}>
          {[0, 120, 240].map((a) => (
            <ellipse key={a} cx="0" cy="-24" rx="10" ry="22" fill="#0f766e" stroke="#134e4a" strokeWidth="1.5" transform={`rotate(${a})`} />
          ))}
          <circle cx="0" cy="0" r="9" fill="#cbd5e1" stroke="#334155" strokeWidth="1.5" />
        </g>
        <text x="0" y="82" textAnchor="middle" fill="#1e293b" fontSize="11.5" fontWeight="700">
          {spinning ? 'Fan Spinning!' : 'Fan Stopped'}
        </text>
      </g>
      <StatusPill x="320" y="42" text={spinning ? 'Sunlight → Solar Panel Powers Toy Fan' : !connected ? 'Open Wire → Fan Off' : 'Shade → Not Enough Light Energy'} tone={spinning ? 'emerald' : 'slate'} width={290} />
      <NoteFooter text="Qualitative solar-energy model — output depends on sunlight & motor needs • NCERT p. 40" />
    </LabCanvas>
  );
}

/* ── CH03-S25: Choose a Cell for a Device ────────────────────────────────── */
const CELL_TYPES = {
  cylindrical: { title: 'Cylindrical Dry Cell (AA / D)', examples: 'Torches, wall clocks, TV remotes, toys', color: '#dc2626', shape: 'rect' },
  button: { title: 'Button / Coin Cell', examples: 'Wristwatches, calculators, hearing aids', color: '#94a3b8', shape: 'circle' },
  rechargeable: { title: 'Rechargeable Battery Pack', examples: 'Laptops, phones, cordless drills, EVs', color: '#0f766e', shape: 'pack' },
};

export function Sim25CellTypes({ preset = 'cylindrical' }) {
  const c = CELL_TYPES[preset] || CELL_TYPES.cylindrical;
  return (
    <LabCanvas showBench={false}>
      <rect x="24" y="18" width="592" height="300" rx="18" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
      <g transform="translate(200, 174)">
        {c.shape === 'rect' && <DryCell x="0" y="0" scale={1.35} />}
        {c.shape === 'circle' && <g><circle r="48" fill="#cbd5e1" stroke="#334155" strokeWidth="2.5" /><circle r="34" fill="#e2e8f0" stroke="#64748b" strokeWidth="1.5" /><text y="7" textAnchor="middle" fill="#0f172a" fontSize="24" fontWeight="800">+</text></g>}
        {c.shape === 'pack' && <g><rect x="-56" y="-44" width="112" height="88" rx="12" fill="#0f766e" stroke="#134e4a" strokeWidth="2.5" /><text y="6" textAnchor="middle" fill="#ffffff" fontSize="13" fontWeight="800">LI-ION PACK</text></g>}
      </g>
      <g transform="translate(455, 174)">
        <rect x="-132" y="-72" width="264" height="144" rx="14" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.5" />
        <StatusPill x="0" y="-40" text={c.title} tone="teal" width={236} />
        <text x="0" y="-4" textAnchor="middle" fill="#64748b" fontSize="10.5" fontWeight="700">COMMON EXAMPLE DEVICES</text>
        <text x="0" y="20" textAnchor="middle" fill="#0f172a" fontSize="12" fontWeight="700">{c.examples}</text>
        <text x="0" y="48" textAnchor="middle" fill="#475569" fontSize="10">Check voltage &amp; polarity — fit alone isn’t enough!</text>
      </g>
      <NoteFooter text="Representative examples — physical size alone does not ensure compatibility • NCERT p. 40" />
    </LabCanvas>
  );
}

/* ── CH03-S26: Life During a Power Cut ───────────────────────────────────── */
export function Sim26PowerCut({ preset = 'power_cut' }) {
  const gridOn = preset === 'grid_on';
  const devices = [
    { name: 'Ceiling Fan', source: 'Grid Mains', active: gridOn },
    { name: 'Tube Light', source: 'Grid Mains', active: gridOn },
    { name: 'Torchlight', source: 'Dry Cells (Backup)', active: true },
    { name: 'Wall Clock', source: 'AA Cell (Backup)', active: true },
  ];
  return (
    <div className="flex h-full w-full flex-col justify-center gap-3 p-3">
      <div className={`mx-auto rounded-full px-4 py-1 text-xs font-extrabold ${gridOn ? 'bg-emerald-600 text-white' : 'bg-rose-600 text-white'}`}>
        {gridOn ? 'Grid Supply: ON' : 'Power Cut: Grid Supply OFF'}
      </div>
      <div className="grid grid-cols-2 gap-3">
        {devices.map((d) => (
          <div key={d.name} className={`rounded-xl border p-3 ${d.active ? 'border-emerald-200 bg-emerald-50/70' : 'border-slate-200 bg-slate-100 opacity-70'}`}>
            <div className="text-sm font-extrabold text-slate-900">{d.name}</div>
            <div className="text-[11px] font-medium text-slate-600">{d.source}</div>
            <div className={`mt-2 text-xs font-bold ${d.active ? 'text-emerald-700' : 'text-slate-500'}`}>
              {d.active ? '● Working' : '○ Off during power cut'}
            </div>
          </div>
        ))}
      </div>
      <p className="text-center text-[11px] text-slate-500">Scenario assumes portable cells are charged — exploratory project • NCERT p. 39</p>
    </div>
  );
}
