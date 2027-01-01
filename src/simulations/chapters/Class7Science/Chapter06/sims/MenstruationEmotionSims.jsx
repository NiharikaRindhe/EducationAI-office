// CH06-S11 through CH06-S15: Menstrual Cycle Calendar, Facts vs Myths, Emotions, Responses, Positive Interests.
import { LabCanvas, StatusPill, NoteFooter } from './GrowthPrimitives';

export function Sim11MenstrualCalendar({ preset = 'd28' }) {
  const days = preset === 'd30' ? 30 : preset === 'd24' ? 24 : 28;
  const bleedDays = preset === 'd30' ? 5 : 4;
  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-3 p-2">
      <div className="rounded-full bg-teal-100 px-3 py-1 text-xs font-bold text-teal-800">
        Fictional Example Cycle: {days} Days (Bleeding Days: 1–{bleedDays})
      </div>
      <div className="grid w-full max-w-xl grid-cols-7 gap-1.5">
        {Array.from({ length: days }, (_, i) => {
          const d = i + 1;
          const isBleed = d <= bleedDays;
          return (
            <div key={d} className={`flex h-9 items-center justify-center rounded-lg border text-xs font-bold ${isBleed ? 'border-rose-300 bg-rose-100 text-rose-800' : 'border-slate-200 bg-white text-slate-600'}`}>
              {d}
            </div>
          );
        })}
      </div>
      <p className="text-center text-[11px] text-slate-500">
        Typical cycles are ~28–30 days (normal variation 21–35 days); bleeding ~3–7 days. Not a personal tracker • NCERT p. 77
      </p>
    </div>
  );
}

export function Sim12MenstruationMyths({ preset = 'normal' }) {
  const m = {
    normal: { myth: '“Menstruation is an illness or impure.”', fact: 'FACT: Menstruation is a completely normal, healthy biological process!' },
    school: { myth: '“Girls must stay isolated or miss school.”', fact: 'FACT: With comfort & hygiene facilities, daily life & schooling continue normally.' },
    support: { myth: '“Periods should never be talked about.”', fact: 'FACT: Open, respectful awareness & supportive families/schools help everyone.' },
  }[preset];
  return (
    <LabCanvas showBench={false}>
      <rect x="24" y="18" width="592" height="300" rx="18" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
      <rect x="85" y="92" width="470" height="72" rx="14" fill="#fff1f2" stroke="#fda4af" strokeWidth="2" />
      <text x="320" y="134" textAnchor="middle" fill="#9f1239" fontSize="13.5" fontWeight="700">MYTH: {m.myth}</text>
      <rect x="85" y="188" width="470" height="84" rx="14" fill="#ecfdf5" stroke="#6ee7b7" strokeWidth="2" />
      <text x="320" y="236" textAnchor="middle" fill="#065f46" fontSize="13.5" fontWeight="800">{m.fact}</text>
      <StatusPill x="320" y="42" text="Breaking Myths About Menstruation" tone="teal" width={274} />
      <NoteFooter text="Isolation myths have no scientific basis — promote dignity & support • NCERT p. 77" />
    </LabCanvas>
  );
}

export function Sim13Emotions({ preset = 'mood' }) {
  const m = {
    mood: { t: 'Mood Shifts', d: 'Feelings may rise and dip quickly during adolescence — very common!' },
    sensitive: { t: 'Increased Sensitivity', d: 'Caring deeply about friends, fairness & how others respond.' },
    curious: { t: 'Curiosity & Drive', d: 'Eagerness to learn new skills, explore ideas & build identity.' },
  }[preset];
  return (
    <LabCanvas showBench={false}>
      <rect x="24" y="18" width="592" height="300" rx="18" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
      <rect x="135" y="114" width="370" height="132" rx="16" fill="#fff" stroke="#0f766e" strokeWidth="2.2" />
      <text x="320" y="168" textAnchor="middle" fill="#0f172a" fontSize="20" fontWeight="800">{m.t}</text>
      <text x="320" y="206" textAnchor="middle" fill="#475569" fontSize="12.5" fontWeight="600">{m.d}</text>
      <StatusPill x="320" y="42" text="Activity 6.2: Understanding Emotional Growth" tone="teal" width={316} />
      <NoteFooter text="Educational awareness only — no mental health diagnosis • NCERT p. 78" />
    </LabCanvas>
  );
}

export function Sim14EmotionalSituations({ preset = 'talk' }) {
  const m = {
    pause: { t: 'Take a Short Break', d: 'Step back, drink water, breathe calmly before reacting.' },
    talk: { t: 'Talk to a Trusted Adult', d: 'Share worries with a parent, guardian, teacher or counsellor.' },
    express: { t: 'Express Respectfully', d: 'Use “I feel…” statements rather than shouting or blaming.' },
  }[preset];
  return (
    <LabCanvas showBench={false}>
      <rect x="24" y="18" width="592" height="300" rx="18" fill="#f0f9ff" stroke="#cbd5e1" strokeWidth="1.5" />
      <rect x="135" y="114" width="370" height="132" rx="16" fill="#fff" stroke="#0284c7" strokeWidth="2.2" />
      <text x="320" y="168" textAnchor="middle" fill="#075985" fontSize="20" fontWeight="800">{m.t}</text>
      <text x="320" y="206" textAnchor="middle" fill="#334155" fontSize="12.5" fontWeight="600">{m.d}</text>
      <StatusPill x="320" y="42" text="Constructive Ways to Navigate Strong Feelings" tone="sky" width={320} />
      <NoteFooter text="No single mandatory reaction — persistent distress deserves trusted support • NCERT p. 78" />
    </LabCanvas>
  );
}

export function Sim15Interests({ preset = 'music' }) {
  const m = {
    music: { t: 'Music, Art & Reading', d: 'Creative expression builds focus, joy & imagination.' },
    sport: { t: 'Sports & Outdoor Play', d: 'Team games build stamina, friendships & confidence.' },
    service: { t: 'Community & Nature Clubs', d: 'Helping others builds empathy & belonging.' },
  }[preset];
  return (
    <LabCanvas showBench={false}>
      <rect x="24" y="18" width="592" height="300" rx="18" fill="#fffbeb" stroke="#fcd34d" strokeWidth="1.5" />
      <rect x="135" y="114" width="370" height="132" rx="16" fill="#fff" stroke="#d97706" strokeWidth="2.2" />
      <text x="320" y="168" textAnchor="middle" fill="#92400e" fontSize="20" fontWeight="800">{m.t}</text>
      <text x="320" y="206" textAnchor="middle" fill="#334155" fontSize="12.5" fontWeight="600">{m.d}</text>
      <StatusPill x="320" y="42" text="Positive Outlets Support Adolescent Growth" tone="amber" width={316} />
      <NoteFooter text="Explore hobbies that fit your curiosity • NCERT pp. 78–79" />
    </LabCanvas>
  );
}
