// CH03-S15 through CH03-S19: Circuit Symbols (Table 3.2), Diagram Builder, Conduction Tester, Table 3.3 Materials, Insulation.
import { useState } from 'react';
import { MATERIAL_SAMPLES } from '../ch03Configs';
import {
  LabCanvas,
  DryCell,
  IncandescentLamp,
  LedComponent,
  SafetyPinSwitch,
  StatusPill,
  NoteFooter,
} from './CircuitPrimitives';

/* ── CH03-S15: Circuit Symbol Explorer (Table 3.2) ───────────────────────── */
const SYMBOL_CARDS = [
  { id: 'cell', group: 'cell', name: 'Electric Cell', draw: () => (<g><line x1="-28" y1="0" x2="-4" y2="0" stroke="#0f172a" strokeWidth="2.5" /><line x1="-4" y1="-22" x2="-4" y2="22" stroke="#0f172a" strokeWidth="2.5" /><line x1="6" y1="-10" x2="6" y2="10" stroke="#0f172a" strokeWidth="5" /><line x1="6" y1="0" x2="28" y2="0" stroke="#0f172a" strokeWidth="2.5" /><text x="-12" y="-14" fontSize="11" fontWeight="800" fill="#dc2626">+</text><text x="14" y="-14" fontSize="11" fontWeight="800" fill="#0f172a">−</text></g>) },
  { id: 'battery', group: 'cell', name: 'Battery (2 Cells)', draw: () => (<g><line x1="-38" y1="0" x2="-16" y2="0" stroke="#0f172a" strokeWidth="2.5" /><line x1="-16" y1="-20" x2="-16" y2="20" stroke="#0f172a" strokeWidth="2.5" /><line x1="-6" y1="-9" x2="-6" y2="9" stroke="#0f172a" strokeWidth="4.5" /><line x1="-6" y1="0" x2="8" y2="0" stroke="#0f172a" strokeWidth="2" strokeDasharray="3 2" /><line x1="8" y1="-20" x2="8" y2="20" stroke="#0f172a" strokeWidth="2.5" /><line x1="18" y1="-9" x2="18" y2="9" stroke="#0f172a" strokeWidth="4.5" /><line x1="18" y1="0" x2="38" y2="0" stroke="#0f172a" strokeWidth="2.5" /></g>) },
  { id: 'lamp', group: 'lamp', name: 'Incandescent Lamp', draw: () => (<g><line x1="-34" y1="0" x2="-16" y2="0" stroke="#0f172a" strokeWidth="2.5" /><circle cx="0" cy="0" r="16" fill="#fff" stroke="#0f172a" strokeWidth="2.5" /><path d="M -8 6 Q -4 -10 0 0 Q 4 -10 8 6" fill="none" stroke="#0f172a" strokeWidth="2" /><line x1="16" y1="0" x2="34" y2="0" stroke="#0f172a" strokeWidth="2.5" /></g>) },
  { id: 'led', group: 'lamp', name: 'LED (Light Arrows)', draw: () => (<g><line x1="-34" y1="0" x2="-10" y2="0" stroke="#0f172a" strokeWidth="2.5" /><polygon points="-10,-12 10,0 -10,12" fill="#0f766e" /><line x1="10" y1="-12" x2="10" y2="12" stroke="#0f172a" strokeWidth="3" /><line x1="10" y1="0" x2="34" y2="0" stroke="#0f172a" strokeWidth="2.5" /><line x1="-2" y1="-18" x2="8" y2="-28" stroke="#dc2626" strokeWidth="2" /><line x1="8" y1="-14" x2="18" y2="-24" stroke="#dc2626" strokeWidth="2" /></g>) },
  { id: 'sw_off', group: 'switch', name: 'Switch (Open / OFF)', draw: () => (<g><line x1="-34" y1="0" x2="-16" y2="0" stroke="#0f172a" strokeWidth="2.5" /><circle cx="-16" cy="0" r="4" fill="#fff" stroke="#0f172a" strokeWidth="2" /><line x1="-13" y1="-2" x2="12" y2="-18" stroke="#dc2626" strokeWidth="2.5" /><circle cx="16" cy="0" r="4" fill="#fff" stroke="#0f172a" strokeWidth="2" /><line x1="16" y1="0" x2="34" y2="0" stroke="#0f172a" strokeWidth="2.5" /></g>) },
  { id: 'sw_on', group: 'switch', name: 'Switch (Closed / ON)', draw: () => (<g><line x1="-34" y1="0" x2="-16" y2="0" stroke="#0f172a" strokeWidth="2.5" /><circle cx="-16" cy="0" r="4" fill="#0f766e" /><line x1="-16" y1="0" x2="16" y2="0" stroke="#0f766e" strokeWidth="3" /><circle cx="16" cy="0" r="4" fill="#0f766e" /><line x1="16" y1="0" x2="34" y2="0" stroke="#0f172a" strokeWidth="2.5" /></g>) },
  { id: 'wire', group: 'switch', name: 'Connecting Wire', draw: () => (<g><line x1="-34" y1="0" x2="34" y2="0" stroke="#0f172a" strokeWidth="2.5" /></g>) },
];

export function Sim15Symbols({ preset = 'all' }) {
  const list = preset === 'all' ? SYMBOL_CARDS : SYMBOL_CARDS.filter((c) => c.group === preset);
  return (
    <div className="flex h-full w-full flex-col justify-center gap-3 p-2">
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {list.map((c) => (
          <div key={c.id} className="flex flex-col items-center rounded-xl border border-slate-200 bg-slate-50 p-3">
            <svg viewBox="-46 -34 92 64" className="h-20 w-full">
              {c.draw()}
            </svg>
            <span className="mt-1 text-center text-xs font-bold text-slate-800">{c.name}</span>
          </div>
        ))}
      </div>
      <p className="text-center text-[11px] text-slate-500">Standard NCERT Table 3.2 symbols (long line = +, short thick = −) • pp. 33–34</p>
    </div>
  );
}

/* ── CH03-S16: Build a Circuit Diagram ───────────────────────────────────── */
export function Sim16DiagramSync({ preset = 'lamp_on' }) {
  const isLed = preset === 'led_on';
  const closed = preset !== 'lamp_off';
  return (
    <LabCanvas showBench={false}>
      <rect x="24" y="18" width="592" height="300" rx="18" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
      <StatusPill x="175" y="42" text="Physical Circuit" tone="teal" width={140} />
      <StatusPill x="465" y="42" text="Circuit Symbol Diagram" tone="sky" width={186} />

      {/* Left: physical */}
      <rect x="44" y="64" width="262" height="232" rx="12" fill="#fff" stroke="#cbd5e1" />
      <path d="M 96 184 L 96 112 L 254 112 L 254 252 L 96 252 Z" fill="none" stroke={closed ? '#eab308' : '#64748b'} strokeWidth="3.5" />
      <DryCell x="96" y="184" scale={0.74} />
      <SafetyPinSwitch x="175" y="252" closed={closed} />
      {isLed ? (
        <LedComponent x="254" y="168" scale={0.92} color="#ef4444" lit={closed} />
      ) : (
        <IncandescentLamp x="254" y="182" scale={0.78} lit={closed} />
      )}
      <text x="175" y="286" textAnchor="middle" fill="#475569" fontSize="10.5" fontWeight="700">{closed ? 'Switch CLOSED → ON' : 'Switch OPEN → OFF'}</text>

      {/* Right: standard schematic */}
      <rect x="334" y="64" width="262" height="232" rx="12" fill="#fff" stroke="#cbd5e1" />
      <path d="M 384 180 L 384 112 L 546 112 L 546 252 L 384 252 Z" fill="none" stroke="#0f172a" strokeWidth="2.5" />
      {/* Cell symbol */}
      <rect x="372" y="166" width="24" height="24" fill="#fff" />
      <line x1="366" y1="170" x2="402" y2="170" stroke="#0f172a" strokeWidth="2.5" />
      <line x1="374" y1="184" x2="394" y2="184" stroke="#0f172a" strokeWidth="5" />
      {/* Lamp / LED symbol */}
      {isLed ? (
        <g>
          <rect x="528" y="164" width="36" height="36" fill="#fff" />
          <polygon points="538,174 556,182 538,190" fill={closed ? '#0f766e' : '#94a3b8'} />
          <line x1="556" y1="174" x2="556" y2="190" stroke="#0f172a" strokeWidth="2.4" />
          <line x1="548" y1="166" x2="558" y2="156" stroke="#dc2626" strokeWidth="1.8" />
          <line x1="556" y1="164" x2="566" y2="154" stroke="#dc2626" strokeWidth="1.8" />
        </g>
      ) : (
        <g>
          <circle cx="546" cy="182" r="16" fill={closed ? '#fef08a' : '#fff'} stroke="#0f172a" strokeWidth="2.4" />
          <path d="M 538 188 Q 542 172 546 182 Q 550 172 554 188" fill="none" stroke="#0f172a" strokeWidth="2" />
        </g>
      )}
      {/* Switch symbol on bottom */}
      <rect x="444" y="242" width="44" height="20" fill="#fff" />
      <circle cx="448" cy="252" r="4" fill={closed ? '#0f766e' : '#fff'} stroke="#0f172a" strokeWidth="2" />
      <circle cx="484" cy="252" r="4" fill={closed ? '#0f766e' : '#fff'} stroke="#0f172a" strokeWidth="2" />
      <line x1="448" y1="252" x2={closed ? '484' : '476'} y2={closed ? '252' : '236'} stroke={closed ? '#0f766e' : '#dc2626'} strokeWidth="2.8" />
      <text x="465" y="280" textAnchor="middle" fill="#475569" fontSize="10.5" fontWeight="700">Same connectivity, clean symbols</text>
      <NoteFooter text="Circuit diagrams show connections, not physical wire shapes • NCERT p. 34" />
    </LabCanvas>
  );
}

/* ── CH03-S17: Build a Conduction Tester ─────────────────────────────────── */
export function Sim17ConductionTester({ preset = 'touch' }) {
  const touched = preset === 'touch';
  return (
    <LabCanvas showBench={false}>
      <rect x="24" y="18" width="592" height="300" rx="18" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
      <path d="M 155 180 L 155 104 L 465 104 L 465 180" fill="none" stroke={touched ? '#eab308' : '#334155'} strokeWidth="4" />
      <path d="M 155 180 L 155 242 L 285 242" fill="none" stroke={touched ? '#eab308' : '#334155'} strokeWidth="4" />
      <path d="M 465 180 L 465 242 L 335 242" fill="none" stroke={touched ? '#eab308' : '#334155'} strokeWidth="4" />
      <DryCell x="155" y="180" scale={0.96} />
      <IncandescentLamp x="465" y="180" scale={1.0} lit={touched} label="Series Lamp" />
      <circle cx={touched ? 310 : 285} cy="242" r="8" fill="#ea580c" stroke="#7c2d12" strokeWidth="1.5" />
      <circle cx={touched ? 310 : 335} cy="242" r="8" fill="#ea580c" stroke="#7c2d12" strokeWidth="1.5" />
      <StatusPill x="320" y="42" text={touched ? 'Probes Touch → Lamp Lights! Tester Ready' : 'Probes Apart → Open Gap Ready for Sample'} tone={touched ? 'emerald' : 'slate'} width={316} />
      <NoteFooter text="Always keep the lamp in series — never short a cell directly • NCERT p. 35" />
    </LabCanvas>
  );
}

/* ── CH03-S18: Test Everyday Materials (Table 3.3) ───────────────────────── */
export function Sim18MaterialTester() {
  const [selectedId, setSelectedId] = useState('metal_spoon');
  const [tested, setTested] = useState({});
  const item = MATERIAL_SAMPLES.find((m) => m.id === selectedId) || MATERIAL_SAMPLES[0];
  const isDone = Boolean(tested[selectedId]);

  return (
    <div className="flex h-full w-full flex-col gap-2 overflow-hidden p-1">
      <div className="flex flex-wrap justify-center gap-1">
        {MATERIAL_SAMPLES.map((m) => (
          <button
            key={m.id}
            type="button"
            onClick={() => setSelectedId(m.id)}
            className={`rounded-full border px-2 py-0.5 text-[10.5px] font-semibold ${
              selectedId === m.id ? 'border-teal-700 bg-teal-700 text-white' : tested[m.id] ? 'border-emerald-300 bg-emerald-50 text-emerald-800' : 'border-slate-200 bg-slate-50 text-slate-600'
            }`}
          >
            {m.name}{tested[m.id] ? ' ✓' : ''}
          </button>
        ))}
      </div>

      <div className="grid min-h-0 flex-1 grid-cols-1 gap-2 md:grid-cols-12">
        <div className="flex flex-col items-center justify-center gap-2 md:col-span-7">
          <LabCanvas showBench={false} viewBox="0 0 420 205">
            <rect x="8" y="8" width="404" height="189" rx="14" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
            <path d="M 88 102 L 88 52 L 330 52 L 330 144 L 258 144" fill="none" stroke={isDone && item.conducts ? '#eab308' : '#334155'} strokeWidth="3.5" />
            <path d="M 88 102 L 88 144 L 160 144" fill="none" stroke={isDone && item.conducts ? '#eab308' : '#334155'} strokeWidth="3.5" />
            <DryCell x="88" y="102" scale={0.7} />
            <IncandescentLamp x="330" y="96" scale={0.76} lit={isDone && item.conducts} />
            <rect x="160" y="132" width="98" height="24" rx="6" fill={item.color} stroke="#334155" strokeWidth="1.6" />
            <text x="209" y="176" textAnchor="middle" fill="#1e293b" fontSize="11" fontWeight="700">
              {isDone ? `${item.name} → ${item.category}` : `${item.name} (Click Test)`}
            </text>
          </LabCanvas>
          <button
            type="button"
            onClick={() => setTested((p) => ({ ...p, [selectedId]: true }))}
            className="rounded-lg bg-teal-700 px-3 py-1 text-xs font-bold text-white hover:bg-teal-800"
          >
            Test {item.name}
          </button>
        </div>

        <div className="min-h-0 overflow-y-auto rounded-xl border border-slate-200 bg-white md:col-span-5">
          <table className="w-full text-left text-[10.5px]">
            <thead className="sticky top-0 bg-slate-100 text-slate-600">
              <tr><th className="px-2 py-1">Dry Sample</th><th className="px-2 py-1">Result</th></tr>
            </thead>
            <tbody>
              {Object.keys(tested).length === 0 ? (
                <tr><td colSpan={2} className="px-2 py-4 text-center text-slate-400">Table 3.3 results appear here</td></tr>
              ) : (
                Object.keys(tested).map((id) => {
                  const m = MATERIAL_SAMPLES.find((x) => x.id === id);
                  return (
                    <tr key={id} className="border-t border-slate-100">
                      <td className="px-2 py-1 font-semibold">{m.name}</td>
                      <td className={`px-2 py-1 font-bold ${m.conducts ? 'text-emerald-700' : 'text-slate-500'}`}>
                        {m.conducts ? 'Conductor' : 'Insulator'}
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

/* ── CH03-S19: Why Wires Have Insulation ─────────────────────────────────── */
export function Sim19WireInsulation({ preset = 'exposed' }) {
  const exposed = preset === 'exposed';
  return (
    <LabCanvas showBench={false}>
      <rect x="24" y="18" width="592" height="300" rx="18" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
      <path d="M 155 186 L 155 104 L 465 104 L 465 256 L 155 256 Z" fill="none" stroke="#eab308" strokeWidth="4" />
      {!exposed && (
        <path d="M 155 186 L 155 104 L 465 104 L 465 256 L 155 256 Z" fill="none" stroke="#0284c7" strokeWidth="9" strokeLinecap="round" opacity="0.55" />
      )}
      <DryCell x="155" y="186" scale={0.95} />
      <IncandescentLamp x="465" y="186" scale={1.0} lit />
      {/* Contact point */}
      <rect x="250" y="244" width="120" height="24" rx="6" fill={exposed ? '#ea580c' : '#0284c7'} stroke="#0f172a" strokeWidth="1.6" />
      <text x="310" y="260" textAnchor="middle" fill="#fff" fontSize="10.5" fontWeight="800">
        {exposed ? 'Bare Copper' : 'Plastic Cover'}
      </text>
      <StatusPill x="320" y="42" text={exposed ? 'Lamp ON — Bare Metal Can Shock' : 'Lamp Still ON — Plastic Stops Touching Metal'} tone={exposed ? 'amber' : 'sky'} width={318} />
      <NoteFooter text="Insulation covers the metal so you do not touch it; the circuit can still work • NCERT pp. 34–38" />
    </LabCanvas>
  );
}
