// CH03-S08 through CH03-S14: Wires, Table 3.1 (6 cases), Conventional Current, Fused Lamp, LED Polarity, Switch, Open/Closed.
import { TABLE_3_1_CASES } from '../ch03Configs';
import {
  LabCanvas,
  DryCell,
  IncandescentLamp,
  LedComponent,
  SafetyPinSwitch,
  StatusPill,
  NoteFooter,
} from './CircuitPrimitives';

/* ── CH03-S08: Prepare Wires and Holders ─────────────────────────────────── */
export function Sim08WiresHolders({ preset = 'attached' }) {
  const exposed = preset === 'exposed' || preset === 'attached';
  return (
    <LabCanvas showBench={false}>
      <rect x="24" y="18" width="592" height="300" rx="18" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
      <g transform="translate(320, 128)">
        {exposed && (
          <>
            <line x1="-155" y1="0" x2="-115" y2="0" stroke="#ea580c" strokeWidth="8" strokeLinecap="round" />
            <line x1="115" y1="0" x2="155" y2="0" stroke="#ea580c" strokeWidth="8" strokeLinecap="round" />
          </>
        )}
        <rect x="-118" y="-9" width="236" height="18" rx="6" fill="#0284c7" stroke="#0369a1" strokeWidth="1.5" />
        <text x="0" y="-18" textAnchor="middle" fill="#075985" fontSize="11.5" fontWeight="700">
          Plastic Insulation Sleeve (protects &amp; prevents accidental shorts)
        </text>
        {exposed && (
          <text x="0" y="34" textAnchor="middle" fill="#c2410c" fontSize="11" fontWeight="700">
            Bare copper ends (~1 cm) touch metal holder terminals
          </text>
        )}
      </g>
      {preset === 'attached' && (
        <g>
          <path d="M 195 232 L 290 232" stroke="#0284c7" strokeWidth="5" />
          <path d="M 350 232 L 445 232" stroke="#0284c7" strokeWidth="5" />
          <DryCell x="175" y="232" angle={90} scale={0.78} label="Cell Holder" />
          <IncandescentLamp x="468" y="232" scale={0.85} lit label="Lamp Holder" />
        </g>
      )}
      <StatusPill x="320" y="42" text={exposed ? 'Exposed Metal Ends Allow Electrical Contact' : 'Plastic Covers Entire Wire — No Contact Yet'} tone={exposed ? 'emerald' : 'amber'} width={316} />
      <NoteFooter text="Virtual preparation only — no cutting instructions required • NCERT pp. 27–28" />
    </LabCanvas>
  );
}

/* ── CH03-S09: Make the Lamp Glow (Table 3.1 — ALL 6 textbook cases) ────── */
export function Sim09Table31({ preset = 'a1' }) {
  const c = TABLE_3_1_CASES.find((x) => x.id === preset) || TABLE_3_1_CASES[0];
  const cellTop = { x: 185, y: 128 };
  const cellBot = { x: 185, y: 242 };
  const lampSide = { x: 422, y: 206 };
  const lampBase = { x: 455, y: 222 };

  const wirePath = (spec) => {
    if (spec === 'cap-base') return `M ${cellTop.x} ${cellTop.y} L 455 128 L ${lampBase.x} ${lampBase.y}`;
    if (spec === 'cap-side') return `M ${cellTop.x} ${cellTop.y} L 422 128 L ${lampSide.x} ${lampSide.y}`;
    if (spec === 'disc-side') return `M ${cellBot.x} ${cellBot.y} L 422 242 L ${lampSide.x} ${lampSide.y}`;
    if (spec === 'disc-base') return `M ${cellBot.x} ${cellBot.y} L 455 242 L ${lampBase.x} ${lampBase.y}`;
    return null;
  };

  const p1 = wirePath(c.wireTop);
  const p2 = wirePath(c.wireBot);

  return (
    <LabCanvas showBench={false}>
      <rect x="24" y="18" width="592" height="300" rx="18" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
      {p1 ? (
        <path d={p1} fill="none" stroke={c.glows ? '#eab308' : '#334155'} strokeWidth="4.5" strokeLinejoin="round" />
      ) : (
        <path d={`M ${cellTop.x} ${cellTop.y} L 310 128`} fill="none" stroke="#dc2626" strokeWidth="4" strokeDasharray="5 4" />
      )}
      {p2 ? (
        <path d={p2} fill="none" stroke={c.glows ? '#eab308' : '#334155'} strokeWidth="4.5" strokeLinejoin="round" />
      ) : (
        <path d={`M ${cellBot.x} ${cellBot.y} L 310 242`} fill="none" stroke="#dc2626" strokeWidth="4" strokeDasharray="5 4" />
      )}
      {c.glows && p1 && <path d={p1} fill="none" stroke="#fef08a" strokeWidth="2.5" className="c7s3-flow" />}
      {c.glows && p2 && <path d={p2} fill="none" stroke="#fef08a" strokeWidth="2.5" className="c7s3-flow-rev" />}

      <DryCell x="185" y="186" scale={1.12} />
      <IncandescentLamp x="455" y="186" scale={1.18} lit={c.glows} />

      <StatusPill x="320" y="42" text={`${c.label}: ${c.glows ? 'LAMP GLOWS ✓' : 'LAMP OFF ✗'}`} tone={c.glows ? 'emerald' : 'rose'} width={286} />
      <text x="320" y="294" textAnchor="middle" fill="#334155" fontSize="11.2" fontWeight="700">{c.reason}</text>
      <NoteFooter text="Table 3.1: Arrangements 1 and 6 complete the loop across both terminals • NCERT pp. 28–30" />
    </LabCanvas>
  );
}

/* ── CH03-S10: Trace Electric Current ────────────────────────────────────── */
export function Sim10TraceCurrent({ preset = 'normal' }) {
  const open = preset === 'open';
  const reversed = preset === 'reversed';
  return (
    <LabCanvas showBench={false}>
      <rect x="24" y="18" width="592" height="300" rx="18" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
      <path d={open ? 'M 175 184 L 175 96 L 285 96' : 'M 175 184 L 175 96 L 465 96 L 465 184'} fill="none" stroke={open ? '#dc2626' : '#eab308'} strokeWidth="4.5" />
      <path d="M 175 184 L 175 262 L 465 262 L 465 184" fill="none" stroke={open ? '#334155' : '#eab308'} strokeWidth="4.5" />
      {!open && (
        <>
          <path d="M 175 184 L 175 96 L 465 96 L 465 184" fill="none" stroke="#fef08a" strokeWidth="2.8" className={reversed ? 'c7s3-flow-rev' : 'c7s3-flow'} />
          <path d="M 465 184 L 465 262 L 175 262 L 175 184" fill="none" stroke="#fef08a" strokeWidth="2.8" className={reversed ? 'c7s3-flow-rev' : 'c7s3-flow'} />
        </>
      )}
      <DryCell x="175" y="184" angle={reversed ? 180 : 0} scale={1.08} />
      <IncandescentLamp x="465" y="184" scale={1.08} lit={!open} />
      <StatusPill
        x="320"
        y="42"
        text={open ? 'Open Wire → Zero Current' : reversed ? 'Conventional Current: Counter-Clockwise (+ → −)' : 'Conventional Current: Clockwise (+ → −)'}
        tone={open ? 'rose' : 'amber'}
        width={334}
      />
      <NoteFooter text="Arrows show conventional current direction (+ to − externally), not electron drift • NCERT p. 30" />
    </LabCanvas>
  );
}

/* ── CH03-S11: Fused Lamp Explorer ───────────────────────────────────────── */
export function Sim11FusedLamp({ preset = 'fused' }) {
  const fused = preset === 'fused';
  return (
    <LabCanvas showBench={false}>
      <rect x="24" y="18" width="592" height="300" rx="18" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
      <path d="M 175 186 L 175 102 L 455 102 L 455 186 L 455 258 L 175 258 Z" fill="none" stroke={fused ? '#64748b' : '#eab308'} strokeWidth="4" />
      <DryCell x="175" y="186" scale={1.02} />
      <IncandescentLamp x="455" y="186" scale={1.45} lit={!fused} broken={fused} label={fused ? 'Broken Filament!' : 'Intact Filament'} />
      <StatusPill x="320" y="42" text={fused ? 'Fused Lamp Breaks the Loop → OFF' : 'Intact Filament Completes the Loop → ON'} tone={fused ? 'rose' : 'emerald'} width={300} />
      <NoteFooter text="Even with good wires and a fresh cell, a broken filament stops current • NCERT p. 30" />
    </LabCanvas>
  );
}

/* ── CH03-S12: Make an LED Glow ──────────────────────────────────────────── */
export function Sim12LedPolarity({ preset = 'forward' }) {
  const fwd = preset === 'forward';
  return (
    <LabCanvas showBench={false}>
      <rect x="24" y="18" width="592" height="300" rx="18" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
      <path d="M 132 128 L 460 128 L 460 220" fill="none" stroke={fwd ? '#10b981' : '#64748b'} strokeWidth="4" />
      <path d="M 132 150 L 132 128" fill="none" stroke={fwd ? '#10b981' : '#64748b'} strokeWidth="4" />
      <path d="M 188 222 L 188 242 L 460 242" fill="none" stroke={fwd ? '#10b981' : '#64748b'} strokeWidth="4" />
      <path d="M 132 222 L 188 150" fill="none" stroke={fwd ? '#10b981' : '#64748b'} strokeWidth="3" />
      {fwd && <path d="M 132 128 L 460 128 L 460 242 L 188 242" fill="none" stroke="#86efac" strokeWidth="2.5" className="c7s3-flow" />}
      <DryCell x="132" y="186" scale={0.82} label="Cell 1" />
      <DryCell x="188" y="186" scale={0.82} label="Cell 2" />
      <LedComponent x="460" y="176" scale={1.25} color="#ef4444" lit={fwd} reversed={!fwd} />
      <StatusPill
        x="320"
        y="42"
        text={fwd ? 'Forward Connected (+ to Long Lead) → GLOWS!' : 'Reversed (+ to Short Lead) → NO GLOW'}
        tone={fwd ? 'emerald' : 'rose'}
        width={334}
      />
      <NoteFooter text="LEDs allow current in one direction only; model assumes suitable low-voltage source • NCERT pp. 30–31" />
    </LabCanvas>
  );
}

/* ── CH03-S13: Build a Safety-Pin Switch ─────────────────────────────────── */
export function Sim13SafetyPinSwitch({ preset = 'closed' }) {
  return (
    <LabCanvas showBench={false}>
      <rect x="24" y="18" width="592" height="300" rx="18" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
      <rect x="175" y="114" width="290" height="148" rx="16" fill="#fef3c7" stroke="#b45309" strokeWidth="2" />
      <text x="320" y="138" textAnchor="middle" fill="#92400e" fontSize="11.5" fontWeight="700">Cardboard Base</text>
      {preset === 'parts' ? (
        <g transform="translate(320, 194)">
          <circle cx="-74" cy="0" r="9" fill="#94a3b8" stroke="#334155" strokeWidth="1.8" />
          <circle cx="74" cy="0" r="9" fill="#94a3b8" stroke="#334155" strokeWidth="1.8" />
          <line x1="-26" y1="22" x2="26" y2="-18" stroke="#d97706" strokeWidth="5" strokeLinecap="round" />
          <text x="0" y="48" textAnchor="middle" fill="#475569" fontSize="11" fontWeight="700">2 drawing pins + 1 metal safety pin</text>
        </g>
      ) : (
        <SafetyPinSwitch x="320" y="196" closed={preset === 'closed'} label={preset === 'closed' ? 'Safety Pin Touches Both Pins (ON)' : 'Safety Pin Lifted Away (OFF)'} />
      )}
      <StatusPill x="320" y="42" text="Simple Virtual Safety-Pin Switch" tone="teal" width={250} />
      <NoteFooter text="Virtual assembly using snap points — metal safety pin bridges the gap • NCERT p. 32" />
    </LabCanvas>
  );
}

/* ── CH03-S14: Open and Closed Circuits ──────────────────────────────────── */
export function Sim14OpenClosed({ preset = 'closed_right' }) {
  const closed = preset.startsWith('closed');
  const onLeft = preset.endsWith('left');
  return (
    <LabCanvas showBench={false}>
      <rect x="24" y="18" width="592" height="300" rx="18" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
      <path d="M 135 186 L 135 104 L 505 104 L 505 262 L 135 262 Z" fill="none" stroke={closed ? '#eab308' : '#64748b'} strokeWidth="4" />
      {closed && <path d="M 135 186 L 135 104 L 505 104 L 505 262 L 135 262 Z" fill="none" stroke="#fef08a" strokeWidth="2.4" className="c7s3-flow" />}
      <DryCell x="135" y="186" scale={0.96} />
      <IncandescentLamp x="505" y="186" scale={1.0} lit={closed} />
      <SafetyPinSwitch x={onLeft ? 265 : 375} y={262} closed={closed} label={onLeft ? 'Switch (Left)' : 'Switch (Right)'} />
      <StatusPill x="320" y="42" text={closed ? 'Closed Loop → Lamp ON' : 'Open Loop → Lamp OFF (Regardless of Switch Position!)'} tone={closed ? 'emerald' : 'rose'} width={368} />
      <NoteFooter text="Placing a switch anywhere in the single loop stops current throughout • NCERT p. 32" />
    </LabCanvas>
  );
}
