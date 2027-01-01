// CH01-S16 through S19, S21 (Activity 1.1), S22 (Iterative Discovery).
import { useState } from 'react';
import {
  LabCanvas,
  StatusPill,
  NoteFooter,
  SunDisc,
  PaperPlaneIcon,
  WideGliderIcon,
  FlowArrowMarker,
} from './ScenePrimitives';
import ScenePhoto from '../../shared/ScenePhoto';
import { SCENE_PHOTOS } from '../../shared/scenePhotos';

/* ── CH01-S16: Measuring Time with Shadows ───────────────────────────────── */
export function Sim16Sundial({ values = {} }) {
  const effectiveT = (values.timeOfDay ?? 18) / 100;

  // Sun travels from East (left) across top arc to West (right)
  const angle = Math.PI - effectiveT * Math.PI; // pi (left) -> 0 (right)
  const sunX = 320 + Math.cos(angle) * 230;
  const sunY = 236 - Math.sin(angle) * 165;

  // Shadow extends opposite the Sun along the ground (stick top at 320, 172)
  const stickH = 74;
  const cosRatio = Math.cos(angle) / Math.max(0.28, Math.sin(angle));
  const shadowEndX = Math.max(70, Math.min(570, 320 - cosRatio * stickH * 0.9));

  const timeLabel =
    effectiveT < 0.36 ? 'Morning • Long Shadow (West)' : effectiveT < 0.64 ? 'Noon • Short Shadow' : 'Afternoon • Long Shadow (East)';

  return (
    <LabCanvas showBench={false}>
      <rect x="24" y="18" width="592" height="300" rx="18" fill="#f0f9ff" stroke="#cbd5e1" strokeWidth="1.5" />
      {/* Arc guide */}
      <path d="M 90 236 A 230 165 0 0 1 550 236" fill="none" stroke="#f59e0b" strokeWidth="1.8" strokeDasharray="5 5" opacity="0.55" />
      {/* Sun */}
      <SunDisc x={sunX} y={sunY} r={20} />
      {/* Ground */}
      <rect x="24" y="236" width="592" height="82" rx="12" fill="#d9f99d" stroke="#84cc16" strokeWidth="1" />
      <text x="64" y="258" fill="#365314" fontSize="11" fontWeight="700">East</text>
      <text x="554" y="258" fill="#365314" fontSize="11" fontWeight="700">West</text>
      {/* Sun ray to stick tip */}
      <line x1={sunX} y1={sunY} x2={shadowEndX} y2="236" stroke="#f59e0b" strokeWidth="1.8" strokeDasharray="4 4" opacity="0.65" />
      {/* Shadow on ground */}
      <line x1="320" y1="236" x2={shadowEndX} y2="236" stroke="#334155" strokeWidth="10" strokeLinecap="round" opacity="0.6" />
      {/* Vertical stick / gnomon */}
      <line x1="320" y1="236" x2="320" y2={236 - stickH} stroke="#78350f" strokeWidth="8" strokeLinecap="round" />
      <circle cx="320" cy="236" r="4.5" fill="#0f172a" />

      <StatusPill x="320" y="38" text={timeLabel} tone="amber" width={260} />
      <NoteFooter text="Illustrative location & season — shadows shift opposite the Sun's position • NCERT p. 4" />
    </LabCanvas>
  );
}

/* ── CH01-S17: Light and Shadow Playground ───────────────────────────────── */
export function Sim17LightShadow({ preset = 'on', values = {} }) {
  const lampOn = preset !== 'off';
  const objRaised = preset === 'raised';
  const posFrac = (values.objectPos ?? 45) / 100;
  const lampX = 112;
  const lampY = 172;
  const screenX = 548;
  const objX = 180 + posFrac * 270;
  const objY = objRaised ? 78 : 172;
  const objHalfH = 28;

  // Dynamic shadow height on screen via straight-line rays
  const scale = (screenX - lampX) / Math.max(40, objX - lampX);
  const shadowHalfH = Math.min(108, objHalfH * scale);

  return (
    <LabCanvas showBench={false}>
      <rect x="24" y="18" width="592" height="300" rx="18" fill={lampOn ? '#f8fafc' : '#1e293b'} stroke="#cbd5e1" strokeWidth="1.5" />

      {/* Lamp stand & source */}
      <g transform={`translate(${lampX}, ${lampY})`}>
        <rect x="-18" y="88" width="36" height="10" rx="3" fill="#475569" />
        <line x1="0" y1="0" x2="0" y2="88" stroke="#475569" strokeWidth="6" />
        <polygon points="-14,-16 14,-22 14,22 -14,16" fill="#334155" />
        <circle cx="14" cy="0" r="10" fill={lampOn ? '#fef08a' : '#64748b'} />
        <text x="0" y="116" textAnchor="middle" fill={lampOn ? '#334155' : '#cbd5e1'} fontSize="11" fontWeight="700">
          {lampOn ? 'Lamp ON' : 'Lamp OFF'}
        </text>
      </g>

      {/* Light beam & ray projection */}
      {lampOn && (
        <g>
          <polygon
            points={`${lampX + 14},${lampY - 12} ${screenX},64 ${screenX},280 ${lampX + 14},${lampY + 12}`}
            fill="#fef08a"
            opacity="0.34"
          />
          {!objRaised && (
            <>
              <line x1={lampX + 14} y1={lampY} x2={screenX} y2={lampY - shadowHalfH} stroke="#ca8a04" strokeWidth="1.4" strokeDasharray="4 4" />
              <line x1={lampX + 14} y1={lampY} x2={screenX} y2={lampY + shadowHalfH} stroke="#ca8a04" strokeWidth="1.4" strokeDasharray="4 4" />
              {/* Blocked cone behind object */}
              <polygon
                points={`${objX},${objY - objHalfH} ${screenX},${lampY - shadowHalfH} ${screenX},${lampY + shadowHalfH} ${objX},${objY + objHalfH}`}
                fill="#0f172a"
                opacity="0.28"
              />
            </>
          )}
        </g>
      )}

      {/* Opaque object */}
      <g transform={`translate(${objX}, ${objY})`}>
        <rect x="-12" y={-objHalfH} width="24" height={objHalfH * 2} rx="4" fill="#0f766e" stroke="#134e4a" strokeWidth="2" />
        <text x="0" y={objRaised ? 46 : objHalfH + 18} textAnchor="middle" fill={lampOn ? '#115e59' : '#e2e8f0'} fontSize="10.5" fontWeight="700">
          Opaque Object
        </text>
      </g>

      {/* Screen */}
      <rect x={screenX} y="62" width="16" height="220" rx="4" fill={lampOn ? '#e2e8f0' : '#334155'} stroke="#64748b" strokeWidth="1.5" />
      {lampOn && !objRaised && (
        <rect x={screenX} y={Math.max(64, lampY - shadowHalfH)} width="16" height={Math.min(216, shadowHalfH * 2)} rx="3" fill="#0f172a" opacity="0.88" />
      )}
      <text x={screenX + 8} y="300" textAnchor="middle" fill={lampOn ? '#334155' : '#cbd5e1'} fontSize="10.5" fontWeight="700">Screen</text>

      <StatusPill
        x="320"
        y="38"
        text={!lampOn ? 'No Light → No Shadow' : objRaised ? 'Beam Unblocked → No Shadow' : 'Closer to Lamp → Larger Shadow'}
        tone={!lampOn ? 'slate' : objRaised ? 'emerald' : 'amber'}
        width={256}
      />
      <NoteFooter text="Simplified straight-line ray model — no advanced optics • NCERT pp. 4–5" />
    </LabCanvas>
  );
}

/* ── CH01-S18: Why Do We Have Day and Night? ─────────────────────────────── */
export function Sim18DayNight({ preset = 'auto', values = {} }) {
  const phase = values.phase ?? 0;
  // Angle around Earth's axis (0 = noon facing sun on left, 180 = midnight on right)
  const deg =
    preset === 'dawn' ? 90 : preset === 'noon' ? 0 : preset === 'night' ? 180 : (phase / 100) * 360;
  const rad = (deg * Math.PI) / 180;
  const pinX = -Math.cos(rad) * 58;
  const pinY = Math.sin(rad) * 16;
  const sunCos = Math.cos(rad);
  const isDay = sunCos > 0.08;
  const isTerminator = Math.abs(sunCos) <= 0.08;

  return (
    <LabCanvas showBench={false}>
      <rect x="24" y="18" width="592" height="300" rx="18" fill="#0f172a" stroke="#334155" strokeWidth="1.5" />

      {/* Sun rays coming from left (matches NCERT p. 5 visual) */}
      <SunDisc x="78" y="168" r={28} />
      {[108, 138, 168, 198, 228].map((ry) => (
        <line key={ry} x1="120" y1={ry} x2="296" y2={ry} stroke="#fbbf24" strokeWidth="2.5" strokeLinecap="round" className="c7s1-flow" />
      ))}

      {/* Earth with tilted axis */}
      <g transform="translate(390, 168)">
        <g transform="rotate(23.5)">
          <line x1="0" y1="-102" x2="0" y2="102" stroke="#e2e8f0" strokeWidth="2" strokeDasharray="5 4" />
          <text x="10" y="-92" fill="#e2e8f0" fontSize="10" fontWeight="700">Axis</text>
        </g>
        <clipPath id="c7s1-earth-clip">
          <circle cx="0" cy="0" r="76" />
        </clipPath>
        <g clipPath="url(#c7s1-earth-clip)" transform="scale(-1, 1)">
          <ScenePhoto src={SCENE_PHOTOS.earthDayNight} x={-86} y={-86} w={172} h={172} />
        </g>
        <circle cx="0" cy="0" r="76" fill="none" stroke="#38bdf8" strokeWidth="2" />
        {/* Marked city pin */}
        <g transform={`translate(${pinX}, ${pinY})`}>
          <circle cx="0" cy="0" r="8" fill={isTerminator ? '#fb923c' : isDay ? '#facc15' : '#fb7185'} stroke="#ffffff" strokeWidth="2.2" />
        </g>
        <text x="-38" y="102" textAnchor="middle" fill="#fde68a" fontSize="11.5" fontWeight="700">DAY (Lit)</text>
        <text x="40" y="102" textAnchor="middle" fill="#94a3b8" fontSize="11.5" fontWeight="700">NIGHT (Dark)</text>
      </g>

      <StatusPill
        x="390"
        y="38"
        text={isTerminator ? 'Marked Location: SUNRISE / SUNSET' : isDay ? 'Marked Location: DAYTIME' : 'Marked Location: NIGHT-TIME'}
        tone={isTerminator ? 'amber' : isDay ? 'amber' : 'slate'}
        width={220}
      />
      <NoteFooter text="Earth rotates west to east once every ~24 hours; sizes & distances not to scale • NCERT p. 5" />
    </LabCanvas>
  );
}

/* ── CH01-S19: Sun, Earth and Moon Explorer ──────────────────────────────── */
export function Sim19Eclipses({ preset = 'orbit', values = {} }) {
  const phase = values.phase ?? 0;
  // Angle in radians: pi = between Sun & Earth (solar eclipse), 0 = behind Earth (lunar eclipse)
  const theta =
    preset === 'solar' ? Math.PI : preset === 'lunar' ? 0 : (phase / 100) * Math.PI * 2;
  const orbitView = preset === 'orbit';
  const sunX = orbitView ? 228 : 92;
  const earthX = orbitView ? 428 : 390;
  const earthY = 172;
  const moonR = 96;
  const moonX = earthX + Math.cos(theta) * moonR;
  const moonY = earthY + Math.sin(theta) * (moonR * 0.62);
  const earthOrbitRx = earthX - sunX;

  const label =
    preset === 'solar'
      ? 'Solar Eclipse: Moon blocks sunlight reaching Earth'
      : preset === 'lunar'
        ? 'Lunar Eclipse: Earth shadow falls on Moon'
        : 'Orbit View: Moon orbits Earth; Earth orbits Sun';

  return (
    <LabCanvas showBench={false}>
      <rect x="24" y="18" width="592" height="300" rx="18" fill="#0f172a" stroke="#334155" strokeWidth="1.5" />
      <SunDisc x={sunX} y="172" r={orbitView ? 28 : 34} />
      {orbitView && (
        <>
          <ellipse cx={sunX} cy="172" rx={earthOrbitRx} ry="100" fill="none" stroke="#334155" strokeWidth="1.6" strokeDasharray="6 5" />
          <text x={(sunX + earthX) / 2} y="58" textAnchor="middle" fill="#94a3b8" fontSize="11" fontWeight="700">Earth orbits the Sun</text>
        </>
      )}

      {/* Moon orbit ellipse */}
      <ellipse cx={earthX} cy={earthY} rx={moonR} ry={moonR * 0.62} fill="none" stroke="#475569" strokeWidth="1.6" strokeDasharray="5 5" />

      {/* Shadow cone for eclipse presets */}
      {preset === 'solar' && (
        <polygon points={`${moonX},${moonY - 12} ${earthX - 18},${earthY - 10} ${earthX - 18},${earthY + 10} ${moonX},${moonY + 12}`} fill="#000000" opacity="0.65" />
      )}
      {preset === 'lunar' && (
        <polygon points={`${earthX},${earthY - 28} ${moonX + 18},${moonY - 14} ${moonX + 18},${moonY + 14} ${earthX},${earthY + 28}`} fill="#000000" opacity="0.58" />
      )}

      {/* Earth */}
      <g transform={`translate(${earthX}, ${earthY})`}>
        <circle cx="0" cy="0" r="28" fill="#0284c7" stroke="#7dd3fc" strokeWidth="1.8" />
        <path d="M -12 -10 Q 2 -16 12 -6 Q 10 8 -8 12 Z" fill="#22c55e" />
        <text x="0" y="46" textAnchor="middle" fill="#e2e8f0" fontSize="11" fontWeight="700">Earth</text>
      </g>

      {/* Moon */}
      <g transform={`translate(${moonX}, ${moonY})`}>
        <circle
          cx="0"
          cy="0"
          r="12"
          fill={preset === 'lunar' ? '#b45309' : '#cbd5e1'}
          stroke="#f8fafc"
          strokeWidth="1.2"
        />
        <text x="0" y="-18" textAnchor="middle" fill="#cbd5e1" fontSize="10.5" fontWeight="700">Moon</text>
      </g>

      {preset === 'solar' && <ScenePhoto src={SCENE_PHOTOS.solarEclipse} x={214} y={58} w={212} h={128} />}
      <StatusPill x="320" y="38" text={label} tone={preset === 'orbit' ? 'sky' : 'amber'} width={348} />
      <NoteFooter text="Schematic only — eclipses do not occur every month due to orbital inclination • NCERT p. 5" />
    </LabCanvas>
  );
}

/* ── CH01-S21: Question the Answer (Activity 1.1) ────────────────────────── */
const PROMPTS = {
  example: {
    answer: '“Just make it half!”',
    badge: 'Book Example (p. 6)',
    samples: [
      'How do we ensure equal shares of cake?',
      'My essay is too long — what should I do?',
      'I cannot dance to such a long song!',
    ],
  },
  milk: {
    answer: '“Just add some milk.”',
    badge: 'Prompt 1 of 4',
    samples: [
      'How can we cool down a cup of piping hot tea?',
      'Why is my spicy curry tasting too hot?',
      'How do I make dark chocolate sauce lighter?',
    ],
  },
  cat: {
    answer: '“Because the cat’s teeth were crooked.”',
    badge: 'Prompt 2 of 4',
    samples: [
      'Why did the bite mark on the fruit look zig-zag?',
      'Why did the vet examine the cat’s smile closely?',
      'Why was the stray cat eating only soft food?',
    ],
  },
  towel: {
    answer: '“Don’t panic, I have my towel.”',
    badge: 'Prompt 3 of 4',
    samples: [
      'Oops, we accidentally spilled water on the lab desk!',
      'Sudden rain caught us walking home without umbrellas!',
      'How will we dry our hands after washing the paint?',
    ],
  },
  fortyTwo: {
    answer: '“42”',
    badge: 'Prompt 4 of 4',
    samples: [
      'How many seeds fit in 6 equal rows of 7?',
      'How many days are there in 6 full weeks?',
      'How many leaves did we count on the small branch?',
    ],
  },
};

export function Sim21QuestionAnswer({ preset = 'milk' }) {
  const [revealed, setRevealed] = useState(true);
  const [notes, setNotes] = useState({});
  const p = PROMPTS[preset] || PROMPTS.milk;
  const myQuestion = notes[preset] ?? '';

  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-4 px-4 py-2">
      <div className="w-full max-w-2xl rounded-2xl border border-slate-200 bg-slate-50 p-5 shadow-sm">
        <div className="mb-2 flex items-center justify-between gap-2">
          <span className="rounded-full bg-teal-100 px-3 py-0.5 text-xs font-bold text-teal-800">{p.badge}</span>
          <span className="text-[11px] font-semibold text-slate-500">Activity 1.1 • NCERT pp. 5–6</span>
        </div>
        <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Given Answer:</p>
        <p className="mt-1 text-2xl font-extrabold text-slate-900">{p.answer}</p>

        <div className="mt-4 flex items-center justify-between">
          <span className="text-xs font-bold text-teal-800">Possible Curious Questions</span>
          <button
            type="button"
            onClick={() => setRevealed((v) => !v)}
            className="rounded-lg border border-teal-200 bg-white px-2.5 py-1 text-xs font-semibold text-teal-800 hover:bg-teal-50"
          >
            {revealed ? 'Hide Examples' : 'Reveal Examples'}
          </button>
        </div>
        {revealed && (
          <ul className="mt-2 space-y-2">
            {p.samples.map((q) => (
              <li key={q} className="rounded-xl border border-teal-100 bg-white px-3.5 py-2 text-sm font-medium text-slate-700">
                “{q}”
              </li>
            ))}
          </ul>
        )}

        <div className="mt-4">
          <label className="block text-xs font-semibold text-slate-600">
            Optional: Write your own creative question (not graded or required)
          </label>
          <input
            type="text"
            value={myQuestion}
            onChange={(e) => setNotes((prev) => ({ ...prev, [preset]: e.target.value }))}
            placeholder="What curious situation could lead to this answer?"
            className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-800 outline-none focus:border-teal-600"
          />
        </div>
      </div>
      <p className="text-center text-xs text-slate-500">
        Open-ended creative activity — no scoring, no right or wrong creative questions.
      </p>
    </div>
  );
}

/* ── CH01-S22: One Discovery Leads to Another ────────────────────────────── */
export function Sim22DiscoveryLoop({ preset = 'trial1', values = {} }) {
  const t = (values.progress ?? 0) / 100;

  return (
    <LabCanvas showBench={false}>
      <FlowArrowMarker />
      <rect x="24" y="18" width="592" height="300" rx="18" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />

      {preset === 'trial1' && (
        <g>
          <StatusPill x="320" y="42" text="Step 1: Compare Two Plane Designs" tone="sky" width={260} />
          <line x1="90" y1="264" x2="565" y2="264" stroke="#94a3b8" strokeWidth="2" />
          <PaperPlaneIcon x={95 + t * 420} y={144 - Math.sin(t * Math.PI) * 32 + t * 114} angle={-12 + t * 24} />
          <WideGliderIcon x={95 + t * 320} y={162 - Math.sin(t * Math.PI) * 64 + t * 96} angle={-18 + t * 30} />
          <text x="120" y="286" fill="#0369a1" fontSize="11" fontWeight="700">Observation: Classic dart travelled farther than wide glider.</text>
        </g>
      )}

      {preset === 'question' && (
        <g transform="translate(320, 168)">
          <StatusPill x="0" y="-124" text="Step 2: Result Sparks a New Question!" tone="amber" width={274} />
          <rect x="-250" y="-76" width="198" height="126" rx="14" fill="#e0f2fe" stroke="#0284c7" strokeWidth="1.8" />
          <text x="-151" y="-42" textAnchor="middle" fill="#075985" fontSize="12" fontWeight="800">Trial 1 Result</text>
          <text x="-151" y="-14" textAnchor="middle" fill="#334155" fontSize="11">Classic dart flew</text>
          <text x="-151" y="4" textAnchor="middle" fill="#334155" fontSize="11">farther than glider.</text>
          <PaperPlaneIcon x="-151" y="28" angle={-6} scale={0.75} />

          <path d="M -42 -12 L 42 -12" stroke="#0f766e" strokeWidth="3.5" markerEnd="url(#c7-arrow-teal)" />

          <rect x="52" y="-76" width="198" height="126" rx="14" fill="#fef3c7" stroke="#d97706" strokeWidth="1.8" />
          <text x="151" y="-42" textAnchor="middle" fill="#92400e" fontSize="12" fontWeight="800">Follow-up Question</text>
          <text x="151" y="-12" textAnchor="middle" fill="#334155" fontSize="11">Does the dart fly even</text>
          <text x="151" y="6" textAnchor="middle" fill="#334155" fontSize="11">farther if we tilt the</text>
          <text x="151" y="24" textAnchor="middle" fill="#334155" fontSize="11">launch angle upward?</text>
          <text x="0" y="96" textAnchor="middle" fill="#475569" fontSize="11" fontWeight="700">
            Every discovery opens the door to the next experiment!
          </text>
        </g>
      )}

      {preset === 'trial2' && (
        <g>
          <StatusPill x="320" y="42" text="Step 3: Follow-up Test (Same Dart, New Angle)" tone="emerald" width={310} />
          <line x1="90" y1="264" x2="565" y2="264" stroke="#94a3b8" strokeWidth="2" />
          <PaperPlaneIcon x={95 + t * 345} y={182 - Math.sin(t * Math.PI) * 24 + t * 76} angle={-6 + t * 18} />
          <PaperPlaneIcon x={95 + t * 440} y={182 - Math.sin(t * Math.PI) * 90 + t * 76} angle={-28 + t * 44} fill="#dcfce7" stroke="#15803d" />
          <text x="120" y="286" fill="#15803d" fontSize="11" fontWeight="700">Upward launch rises higher — sparking yet another question about wind or fold!</text>
        </g>
      )}

      <NoteFooter text="Illustrative examples — many other valid follow-up questions are possible • NCERT p. 5" />
    </LabCanvas>
  );
}
