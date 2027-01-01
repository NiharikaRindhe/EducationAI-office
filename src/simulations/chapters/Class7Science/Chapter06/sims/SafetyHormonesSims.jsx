// CH06-S25 through CH06-S34: Social/digital safety, Refusal skills, Lungs vs smoke, Support, Hormones, Neck anatomy, Routine, Safe growth.
import { useState } from 'react';
import { LabCanvas, StatusPill, NoteFooter } from './GrowthPrimitives';

export function Sim25Social({ preset = 'listen' }) {
  const m = {
    listen: { t: 'Active Listening', d: 'Let teammates finish speaking before replying.' },
    coop: { t: 'Cooperation', d: 'Share tasks fairly and celebrate group efforts.' },
    disagree: { t: 'Respectful Disagreement', d: 'Discuss ideas kindly without mocking anyone.' },
  }[preset];
  return (
    <LabCanvas showBench={false}>
      <rect x="24" y="18" width="592" height="300" rx="18" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
      <rect x="135" y="114" width="370" height="132" rx="16" fill="#fff" stroke="#0f766e" strokeWidth="2.2" />
      <text x="320" y="168" textAnchor="middle" fill="#0f766e" fontSize="20" fontWeight="800">{m.t}</text>
      <text x="320" y="206" textAnchor="middle" fill="#334155" fontSize="12.5" fontWeight="600">{m.d}</text>
      <StatusPill x="320" y="42" text="Healthy Respectful Social Interactions" tone="teal" width={296} />
      <NoteFooter text="Fictional classroom examples — respect every classmate • NCERT p. 82" />
    </LabCanvas>
  );
}

export function Sim26OnlinePost({ preset = 'consent' }) {
  const m = {
    consent: { t: 'Ask Consent First', d: 'Never share photos or posts about others without permission.' },
    privacy: { t: 'Protect Private Details', d: 'Avoid posting phone numbers, school schedules or home addresses.' },
    kind: { t: 'Kind & Honest Tone', d: 'Words online affect real people — think before clicking send.' },
  }[preset];
  return (
    <LabCanvas showBench={false}>
      <rect x="24" y="18" width="592" height="300" rx="18" fill="#f0f9ff" stroke="#cbd5e1" strokeWidth="1.5" />
      <rect x="135" y="114" width="370" height="132" rx="16" fill="#fff" stroke="#0284c7" strokeWidth="2.2" />
      <text x="320" y="168" textAnchor="middle" fill="#075985" fontSize="20" fontWeight="800">{m.t}</text>
      <text x="320" y="206" textAnchor="middle" fill="#334155" fontSize="12.5" fontWeight="600">{m.d}</text>
      <StatusPill x="320" y="42" text="Activity 6.4: Think Before You Post" tone="sky" width={274} />
      <NoteFooter text="Simulated awareness card — no live social accounts • NCERT pp. 82–83" />
    </LabCanvas>
  );
}

export function Sim27Cyberbullying({ preset = 'report' }) {
  const m = {
    block: { t: '1. Do Not Retaliate & Block', d: 'Stepping back stops escalation.' },
    save: { t: '2. Save Evidence Safely', d: 'Keep screenshots to show a trusted adult.' },
    report: { t: '3. Report & Seek Help', d: 'Tell a parent, teacher or school counsellor right away.' },
  }[preset];
  return (
    <LabCanvas showBench={false}>
      <rect x="24" y="18" width="592" height="300" rx="18" fill="#fff1f2" stroke="#fda4af" strokeWidth="1.5" />
      <rect x="135" y="114" width="370" height="132" rx="16" fill="#fff" stroke="#be123c" strokeWidth="2.2" />
      <text x="320" y="168" textAnchor="middle" fill="#9f1239" fontSize="19" fontWeight="800">{m.t}</text>
      <text x="320" y="206" textAnchor="middle" fill="#334155" fontSize="12.5" fontWeight="600">{m.d}</text>
      <StatusPill x="320" y="42" text="Safe Response Pathway for Cyberbullying" tone="rose" width={316} />
      <NoteFooter text="No graphic abuse or live messaging — you never have to face it alone • NCERT pp. 82–83" />
    </LabCanvas>
  );
}

export function Sim28SayNo({ preset = 'refuse' }) {
  const m = {
    refuse: { t: '“No, thank you — I’m not interested.”', d: 'Clear, calm, firm refusal.' },
    leave: { t: 'Step Away to a Safe Place', d: 'Join friends, family or supervised school spaces.' },
    help: { t: 'Tell a Trusted Adult', d: 'Share peer pressure with a guardian or teacher.' },
  }[preset];
  return (
    <LabCanvas showBench={false}>
      <rect x="24" y="18" width="592" height="300" rx="18" fill="#f0fdf4" stroke="#86efac" strokeWidth="1.5" />
      <rect x="115" y="114" width="410" height="132" rx="16" fill="#fff" stroke="#059669" strokeWidth="2.2" />
      <text x="320" y="168" textAnchor="middle" fill="#065f46" fontSize="18" fontWeight="800">{m.t}</text>
      <text x="320" y="206" textAnchor="middle" fill="#334155" fontSize="12.5" fontWeight="600">{m.d}</text>
      <StatusPill x="320" y="42" text="Resisting Pressure Toward Harmful Substances" tone="emerald" width={334} />
      <NoteFooter text="No depiction of substance use techniques • NCERT pp. 83–84" />
    </LabCanvas>
  );
}

export function Sim29LungsSmoke({ preset = 'compare' }) {
  return (
    <LabCanvas showBench={false}>
      <rect x="24" y="18" width="592" height="300" rx="18" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
      <g transform="translate(195, 178)">
        <ellipse cx="-26" cy="0" rx="28" ry="54" fill="#fb7185" stroke="#be123c" strokeWidth="2" />
        <ellipse cx="26" cy="0" rx="28" ry="54" fill="#fb7185" stroke="#be123c" strokeWidth="2" />
        <text x="0" y="80" textAnchor="middle" fill="#065f46" fontSize="11.5" fontWeight="800">Healthy Lungs</text>
      </g>
      <g transform="translate(445, 178)">
        <ellipse cx="-26" cy="0" rx="28" ry="54" fill="#475569" stroke="#1e293b" strokeWidth="2" />
        <ellipse cx="26" cy="0" rx="28" ry="54" fill="#475569" stroke="#1e293b" strokeWidth="2" />
        <text x="0" y="80" textAnchor="middle" fill="#9f1239" fontSize="11.5" fontWeight="800">Smoke-Exposed (Schematic)</text>
      </g>
      <StatusPill x="320" y="42" text={preset === 'labels' ? 'Tar & Smoke Irritate Airways & Reduce Lung Health' : 'Tobacco Smoke Harms Lung Tissue Over Time'} tone="rose" width={348} />
      <NoteFooter text="Qualitative comparison based on Fig. 6.5 — not a diagnostic model • NCERT pp. 83–84" />
    </LabCanvas>
  );
}

export function Sim30Support({ preset = 'teacher' }) {
  const m = {
    family: 'Family & guardians provide care, listening & safe home support.',
    teacher: 'Teachers & school counsellors guide students respectfully.',
    doctor: 'Qualified doctors & health professionals support recovery.',
  }[preset];
  return (
    <LabCanvas showBench={false}>
      <rect x="24" y="18" width="592" height="300" rx="18" fill="#f0fdfa" stroke="#99f6e4" strokeWidth="1.5" />
      <rect x="135" y="114" width="370" height="132" rx="16" fill="#fff" stroke="#0f766e" strokeWidth="2.2" />
      <text x="320" y="168" textAnchor="middle" fill="#115e59" fontSize="20" fontWeight="800">{preset.toUpperCase()} SUPPORT</text>
      <text x="320" y="206" textAnchor="middle" fill="#334155" fontSize="12.5" fontWeight="600">{m}</text>
      <StatusPill x="320" y="42" text="Addiction Is a Health Issue — Help Is Always Available" tone="teal" width={352} />
      <NoteFooter text="Supportive, stigma-free awareness • NCERT pp. 83–84" />
    </LabCanvas>
  );
}

export function Sim31Hormones({ preset = 'travel' }) {
  const steps = [{ id: 'signal', t: '1. Brain Signals' }, { id: 'travel', t: '2. Hormones in Blood' }, { id: 'target', t: '3. Target Organs Respond' }];
  const idx = steps.findIndex((s) => s.id === preset);
  return (
    <LabCanvas showBench={false}>
      <rect x="24" y="18" width="592" height="300" rx="18" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
      {steps.map((s, i) => (
        <g key={s.id} transform={`translate(${125 + i * 195}, 178)`}>
          <rect x="-82" y="-56" width="164" height="112" rx="14" fill={i === idx ? '#0f766e' : '#fff'} stroke="#0f766e" strokeWidth="2" />
          <text x="0" y="4" textAnchor="middle" fill={i === idx ? '#fff' : '#115e59'} fontSize="12" fontWeight="800">{s.t}</text>
        </g>
      ))}
      <StatusPill x="320" y="42" text="Hormones Are Chemical Messengers Guiding Growth" tone="teal" width={340} />
      <NoteFooter text="Simplified schematic — no hormone-level sliders or single-cause claims • NCERT pp. 84–85" />
    </LabCanvas>
  );
}

export function Sim32NeckAnatomy({ preset = 'both' }) {
  return (
    <LabCanvas showBench={false}>
      <rect x="24" y="18" width="592" height="300" rx="18" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
      <rect x="288" y="88" width="64" height="176" rx="16" fill="#fde68a" stroke="#64748b" strokeWidth="2" />
      {(preset === 'both' || preset === 'larynx') && (
        <g>
          <rect x="296" y="122" width="48" height="32" rx="8" fill="#0284c7" />
          <text x="380" y="142" fill="#075985" fontSize="12" fontWeight="800">Larynx (Voice Box)</text>
        </g>
      )}
      {(preset === 'both' || preset === 'thyroid') && (
        <g>
          <path d="M 294 184 Q 320 198 346 184 Q 348 214 320 206 Q 292 214 294 184 Z" fill="#e11d48" />
          <text x="380" y="202" fill="#9f1239" fontSize="12" fontWeight="800">Thyroid Gland (Hormones)</text>
        </g>
      )}
      <StatusPill x="320" y="42" text="Distinct Neck Structures — Consult a Doctor for Swellings" tone="amber" width={368} />
      <NoteFooter text="No self-diagnosis or treatment advice • NCERT p. 87" />
    </LabCanvas>
  );
}

const HABITS = ['Balanced Meals', 'Daily Hygiene', 'Outdoor Play / Yoga', 'Adequate Sleep', 'Positive Friendships', 'Screen Breaks'];

export function Sim33DailyRoutine() {
  const [picked, setPicked] = useState(['Balanced Meals', 'Daily Hygiene', 'Adequate Sleep']);
  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-3 p-3">
      <div className="text-xs font-bold text-slate-700">Tap flexible habits to include in your day:</div>
      <div className="flex flex-wrap justify-center gap-2">
        {HABITS.map((h) => {
          const on = picked.includes(h);
          return (
            <button key={h} type="button" onClick={() => setPicked((p) => (p.includes(h) ? p.filter((x) => x !== h) : [...p, h]))} className={`rounded-xl border px-3 py-2 text-xs font-bold ${on ? 'border-emerald-700 bg-emerald-700 text-white' : 'border-slate-200 bg-white text-slate-700'}`}>
              {on ? '✓ ' : '+ '}{h}
            </button>
          );
        })}
      </div>
      <p className="text-center text-xs text-slate-500">Flexible well-being routine ({picked.length} selected) — no rigid schedule or scores • NCERT pp. 79–87</p>
    </div>
  );
}

export function Sim34SafeGrowth({ preset = 'education' }) {
  const m = {
    education: 'Continuing school helps young people build dreams, skills & independence.',
    health: 'Early marriage affects physical & emotional readiness for adulthood.',
    support: 'Trusted adults, teachers & community programmes support safe futures.',
  }[preset];
  return (
    <LabCanvas showBench={false}>
      <rect x="24" y="18" width="592" height="300" rx="18" fill="#f0f9ff" stroke="#cbd5e1" strokeWidth="1.5" />
      <rect x="115" y="114" width="410" height="132" rx="16" fill="#fff" stroke="#0284c7" strokeWidth="2.2" />
      <text x="320" y="168" textAnchor="middle" fill="#075985" fontSize="19" fontWeight="800">{preset.toUpperCase()}</text>
      <text x="320" y="206" textAnchor="middle" fill="#334155" fontSize="12" fontWeight="600">{m}</text>
      <StatusPill x="320" y="42" text="Growing Up Safely: Education, Health & Support" tone="sky" width={340} />
      <NoteFooter text="Teacher-guided, non-graphic educational overview • NCERT p. 88" />
    </LabCanvas>
  );
}
