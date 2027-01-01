import { useState } from 'react';
import { LabShell, Pill, Scene } from './LabUI';

const LUSTRE_SAMPLES = [
  { id: 'copper', name: 'Copper', group: 'lustrous', isMetal: true, dull: '#78350f', bright: '#f97316', note: 'Copper loses shine in air, but rubbing / cutting reveals metallic lustre.' },
  { id: 'iron', name: 'Iron', group: 'lustrous', isMetal: true, dull: '#475569', bright: '#cbd5e1', note: 'Freshly cut or cleaned iron shines with metallic lustre.' },
  { id: 'wood', name: 'Wood', group: 'non-lustrous', isMetal: false, dull: '#b48a54', bright: '#b48a54', note: 'Wood has no metallic shine even when rubbed → Non-lustrous.' },
  { id: 'plastic', name: 'Coated plastic', group: 'non-lustrous', isMetal: false, dull: '#e2e8f0', bright: '#f8fafc', note: '"All that glitters is not gold": surface gloss is coating, not metallic lustre!' },
];

const HARDNESS_SAMPLES = [
  { id: 'sponge', name: 'Sponge', group: 'soft', rank: 1, color: '#fde047', note: 'Sponge compresses easily when pressed → Soft.' },
  { id: 'chalk', name: 'Chalk', group: 'soft', rank: 2, color: '#f8fafc', note: 'Both key & harder surfaces scratch chalk easily → Soft.' },
  { id: 'wood', name: 'Wood', group: 'hard', rank: 3, color: '#c89b6d', note: 'Rubber cannot scratch wood, while a harder metal key leaves a light groove.' },
  { id: 'iron', name: 'Iron', group: 'hard', rank: 5, color: '#64748b', note: 'Neither rubber nor key can indent hard iron → Hard.' },
];

const TOOLS = [
  { id: 'eraser', label: 'Rubber Eraser', rank: 2 },
  { id: 'key', label: 'Metal Key', rank: 4 },
];

const LIGHT_SAMPLES = [
  { id: 'glass', name: 'Clear glass', group: 'transparent', pass: 0.94, color: '#e0f2fe', isLiquid: false, note: 'Transparent: light passes through and objects behind are clearly seen.' },
  { id: 'butter', name: 'Butter paper', group: 'translucent', pass: 0.36, color: '#f1f5f9', isLiquid: false, note: 'Translucent: lets partial scattered light through — blurry view.' },
  { id: 'wood', name: 'Wood board', group: 'opaque', pass: 0, color: '#b48a54', isLiquid: false, note: 'Opaque: blocks light completely and hides the object behind.' },
  { id: 'clearwater', name: 'Clear water', group: 'transparent', pass: 0.88, color: '#bae6fd', isLiquid: true, note: 'Clear water is transparent — bright beam passes cleanly.' },
  { id: 'muddywater', name: 'Muddy water', group: 'translucent', pass: 0.22, color: '#92400e', isLiquid: true, note: 'Muddy water transmits much less light than clear water!' },
];

export function S02PropertiesLabSim() {
  const [tab, setTab] = useState('lustre'); // 'lustre' | 'hardness' | 'light'

  const [lustreId, setLustreId] = useState('copper');
  const [cleaned, setCleaned] = useState({}); // { [id]: boolean }
  const [lustreClass, setLustreClass] = useState({});

  const [hardId, setHardId] = useState('chalk');
  const [toolId, setToolId] = useState('key');
  const [scratched, setScratched] = useState({});
  const [hardClass, setHardClass] = useState({});

  const [lightId, setLightId] = useState('glass');
  const [torchOn, setTorchOn] = useState(true);
  const [lightClass, setLightClass] = useState({});

  const [hint, setHint] = useState(null);

  const lustreSample = LUSTRE_SAMPLES.find((s) => s.id === lustreId) || LUSTRE_SAMPLES[0];
  const isClean = Boolean(cleaned[lustreId]);

  const hardSample = HARDNESS_SAMPLES.find((s) => s.id === hardId) || HARDNESS_SAMPLES[0];
  const tool = TOOLS.find((tl) => tl.id === toolId) || TOOLS[1];
  const isTestedHard = Boolean(scratched[`${hardId}:${toolId}`]);
  const scratchesSample = tool.rank > hardSample.rank;

  const lightSample = LIGHT_SAMPLES.find((s) => s.id === lightId) || LIGHT_SAMPLES[0];

  function classify(domain, value, expected, setter, id) {
    if (value === expected) {
      setter((prev) => ({ ...prev, [id]: value }));
      setHint(null);
    } else {
      setHint(`Try checking the visual result first — that material belongs to "${expected}".`);
    }
  }

  const classifiedSet = new Set([
    ...Object.keys(lustreClass),
    ...Object.keys(hardClass),
    ...Object.keys(lightClass),
  ]);
  const doneLustre = Object.keys(lustreClass).length >= 1;
  const doneHard = Object.keys(hardClass).length >= 1;
  const doneLight = Object.keys(lightClass).length >= 1;
  const completed = doneLustre && doneHard && doneLight && classifiedSet.size >= 3;

  const noteText =
    hint ||
    (tab === 'lustre'
      ? isClean
        ? `${lustreSample.note} Now classify it below.`
        : `Toggle "Clean / Fresh Cut" vs "Dull in Air" on ${lustreSample.name.toLowerCase()}, then classify it.`
      : tab === 'hardness'
        ? isTestedHard
          ? scratchesSample
            ? `${tool.label} scratched/compressed ${hardSample.name} because ${tool.label.toLowerCase()} is harder! ${hardSample.note}`
            : `${tool.label} could NOT scratch ${hardSample.name} — ${hardSample.name} is harder than ${tool.label.toLowerCase()}!`
          : `Pick a tester (${tool.label}) and click "Scratch / Press" to compare two materials.`
        : torchOn
          ? `${lightSample.note} Now classify it below.`
          : 'Switch the torch ON to test light transmission.');

  return (
    <LabShell
      question="How can we group materials by what we see and test?"
      note={noteText}
      completed={completed}
    >
      <div className="flex flex-wrap justify-center gap-1.5">
        <Pill active={tab === 'lustre'} onClick={() => { setTab('lustre'); setHint(null); }}>
          1. Lustre {doneLustre ? '✓' : ''}
        </Pill>
        <Pill active={tab === 'hardness'} onClick={() => { setTab('hardness'); setHint(null); }}>
          2. Hardness {doneHard ? '✓' : ''}
        </Pill>
        <Pill active={tab === 'light'} onClick={() => { setTab('light'); setHint(null); }}>
          3. Transparency {doneLight ? '✓' : ''}
        </Pill>
      </div>

      <Scene>
        {tab === 'lustre' && (
          <svg viewBox="0 0 640 240" className="h-[225px] w-full bg-slate-50 sm:h-[265px]">
            <g transform="translate(320 120)">
              {/* Specimen bar */}
              <rect x="-135" y="-42" width="270" height="84" rx="10" fill={lustreSample.dull} stroke="#334155" strokeWidth="2.5" />
              {lustreSample.id === 'wood' && (
                <path d="M -115 -18 Q -40 -26 40 -14 T 120 -20 M -110 14 Q -20 6 115 16" fill="none" stroke="#7c5228" strokeWidth="2" />
              )}
              {isClean && (
                <g>
                  <rect x="-48" y="-42" width="96" height="84" fill={lustreSample.bright} />
                  {lustreSample.isMetal && (
                    <>
                      <polygon points="-32,-42 0,-42 -26,42 -58,42" fill="#ffffff" opacity="0.6" />
                      <polygon points="8,-42 20,-42 -6,42 -18,42" fill="#ffffff" opacity="0.35" />
                    </>
                  )}
                  {lustreSample.id === 'plastic' && (
                    <rect x="-24" y="-12" width="48" height="24" rx="3" fill="#cbd5e1" stroke="#64748b" strokeWidth="1" />
                  )}
                </g>
              )}
              <text y="68" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="#1e293b">
                {lustreSample.name} · {isClean ? (lustreSample.isMetal ? 'Clean Metal (Lustrous)' : lustreSample.id === 'plastic' ? 'Surface Coating Only' : 'Dull (Non-lustrous)') : 'Exposed to Air (Dull)'}
              </text>
            </g>
          </svg>
        )}

        {tab === 'hardness' && (
          <svg viewBox="0 0 640 240" className="h-[225px] w-full bg-slate-50 sm:h-[265px]">
            <g transform="translate(320 132)">
              {/* Target sample block */}
              <rect
                x="-115"
                y={isTestedHard && hardSample.id === 'sponge' ? -14 : -34}
                width="230"
                height={isTestedHard && hardSample.id === 'sponge' ? 48 : 68}
                rx="8"
                fill={hardSample.color}
                stroke="#334155"
                strokeWidth="2.5"
                style={{ transition: 'all 250ms ease' }}
              />
              {isTestedHard && scratchesSample && hardSample.id !== 'sponge' && (
                <path
                  d="M -52 -12 L 48 16 M -26 -18 L 32 4"
                  stroke={hardSample.id === 'chalk' ? '#64748b' : '#7c2d12'}
                  strokeWidth={hardSample.id === 'chalk' ? 3.5 : 2.2}
                  strokeLinecap="round"
                />
              )}
              {/* Scratching / pressing tool */}
              <g transform={`translate(${isTestedHard ? 10 : -130} ${isTestedHard ? -42 : -68})`} style={{ transition: 'transform 280ms ease' }}>
                {toolId === 'key' ? (
                  <g>
                    <circle cx="-26" cy="0" r="12" fill="none" stroke="#475569" strokeWidth="5" />
                    <rect x="-14" y="-3" width="52" height="6" fill="#64748b" />
                    <polygon points="34,3 42,16 26,3" fill="#475569" />
                  </g>
                ) : (
                  <g>
                    <rect x="-24" y="-12" width="48" height="24" rx="4" fill="#fda4af" stroke="#be123c" strokeWidth="2" />
                    <rect x="4" y="-12" width="20" height="24" rx="2" fill="#93c5fd" stroke="#1d4ed8" strokeWidth="2" />
                  </g>
                )}
              </g>
              <text y="62" textAnchor="middle" fontSize="12" fontWeight="700" fill="#1e293b">
                {tool.label} on {hardSample.name}:{' '}
                {isTestedHard
                  ? scratchesSample
                    ? 'Scratched / Compressed!'
                    : 'No scratch (Target is harder!)'
                  : 'Ready to test'}
              </text>
            </g>
          </svg>
        )}

        {tab === 'light' && (
          <svg viewBox="0 0 640 240" className="h-[225px] w-full bg-slate-900 sm:h-[265px]">
            {/* Torch */}
            <g transform="translate(86 118)">
              <rect x="-42" y="-15" width="60" height="30" rx="5" fill="#f59e0b" />
              <polygon points="18,-21 40,-27 40,27 18,21" fill="#94a3b8" />
            </g>

            {torchOn && (
              <polygon points="126,92 296,62 296,174 126,144" fill="#fef08a" opacity="0.55" />
            )}

            {torchOn && lightSample.pass > 0 && (
              <polygon points="344,62 560,34 560,202 344,174" fill="#fef08a" opacity={lightSample.pass * 0.56} />
            )}

            {/* Barrier: Solid sheet vs Water Beaker */}
            {lightSample.isLiquid ? (
              <g transform="translate(320 118)">
                <path d="M -28 -64 L -24 64 H 24 L 28 -64 Z" fill="#ffffff" fillOpacity="0.16" stroke="#cbd5e1" strokeWidth="2.5" />
                <path
                  d="M -26 -42 H 26 L 23 62 H -23 Z"
                  fill={lightSample.color}
                  opacity={lightSample.id === 'clearwater' ? 0.55 : 0.88}
                />
                {lightSample.id === 'muddywater' &&
                  [-10, 6, -4, 12, -14, 4].map((mx, idx) => (
                    <circle key={idx} cx={mx} cy={-24 + idx * 14} r="2.5" fill="#451a03" opacity="0.7" />
                  ))}
              </g>
            ) : (
              <rect
                x="306"
                y="46"
                width="28"
                height="144"
                rx="4"
                fill={lightSample.color}
                stroke="#cbd5e1"
                strokeWidth="2"
                opacity={lightSample.pass > 0.7 ? 0.45 : 0.94}
              />
            )}

            {/* Object visible behind barrier */}
            <g transform="translate(500 118)">
              <circle r="24" fill="#fde047" opacity={torchOn ? Math.max(0.06, lightSample.pass) : 0.14} />
              <circle cx="-8" cy="-5" r="3" fill="#0f172a" opacity={torchOn ? Math.max(0.08, lightSample.pass) : 0.14} />
              <circle cx="8" cy="-5" r="3" fill="#0f172a" opacity={torchOn ? Math.max(0.08, lightSample.pass) : 0.14} />
              <path d="M -9 6 Q 0 14 9 6" fill="none" stroke="#0f172a" strokeWidth="2.5" opacity={torchOn ? Math.max(0.08, lightSample.pass) : 0.14} />
            </g>

            <text x="320" y="222" textAnchor="middle" fontSize="12" fontWeight="700" fill="#f8fafc">
              {lightSample.name} ({torchOn ? `${Math.round(lightSample.pass * 100)}% light passes` : 'Torch OFF'})
            </text>
          </svg>
        )}
      </Scene>

      {tab === 'lustre' && (
        <div className="flex flex-col gap-1.5">
          <div className="flex flex-wrap justify-center gap-1.5">
            {LUSTRE_SAMPLES.map((s) => (
              <Pill key={s.id} active={lustreId === s.id} onClick={() => { setLustreId(s.id); setHint(null); }}>
                {s.name} {lustreClass[s.id] ? '✓' : ''}
              </Pill>
            ))}
            <Pill active={isClean} onClick={() => setCleaned((p) => ({ ...p, [lustreId]: !p[lustreId] }))}>
              {isClean ? 'Expose to Air (Dull)' : 'Clean / Fresh Cut'}
            </Pill>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-1.5">
            <span className="text-xs font-semibold text-slate-500">Classify:</span>
            <Pill
              active={lustreClass[lustreId] === 'lustrous'}
              onClick={() => classify('lustre', 'lustrous', lustreSample.group, setLustreClass, lustreId)}
            >
              Lustrous
            </Pill>
            <Pill
              active={lustreClass[lustreId] === 'non-lustrous'}
              onClick={() => classify('lustre', 'non-lustrous', lustreSample.group, setLustreClass, lustreId)}
            >
              Non-lustrous
            </Pill>
          </div>
        </div>
      )}

      {tab === 'hardness' && (
        <div className="flex flex-col gap-1.5">
          <div className="flex flex-wrap justify-center gap-1.5">
            {HARDNESS_SAMPLES.map((s) => (
              <Pill key={s.id} active={hardId === s.id} onClick={() => { setHardId(s.id); setHint(null); }}>
                {s.name} {hardClass[s.id] ? '✓' : ''}
              </Pill>
            ))}
            <Pill
              active={false}
              onClick={() => setToolId((v) => (v === 'key' ? 'eraser' : 'key'))}
            >
              Tool: {tool.label}
            </Pill>
            <Pill
              active={isTestedHard}
              onClick={() => setScratched((p) => ({ ...p, [`${hardId}:${toolId}`]: true }))}
            >
              Scratch / Press
            </Pill>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-1.5">
            <span className="text-xs font-semibold text-slate-500">Classify:</span>
            <Pill
              active={hardClass[hardId] === 'soft'}
              onClick={() => classify('hard', 'soft', hardSample.group, setHardClass, hardId)}
            >
              Soft
            </Pill>
            <Pill
              active={hardClass[hardId] === 'hard'}
              onClick={() => classify('hard', 'hard', hardSample.group, setHardClass, hardId)}
            >
              Hard
            </Pill>
          </div>
        </div>
      )}

      {tab === 'light' && (
        <div className="flex flex-col gap-1.5">
          <div className="flex flex-wrap justify-center gap-1.5">
            {LIGHT_SAMPLES.map((s) => (
              <Pill key={s.id} active={lightId === s.id} onClick={() => { setLightId(s.id); setHint(null); }}>
                {s.name} {lightClass[s.id] ? '✓' : ''}
              </Pill>
            ))}
            <Pill active={torchOn} onClick={() => setTorchOn((v) => !v)}>
              Torch: {torchOn ? 'ON' : 'OFF'}
            </Pill>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-1.5">
            <span className="text-xs font-semibold text-slate-500">Classify:</span>
            <Pill
              active={lightClass[lightId] === 'transparent'}
              onClick={() => classify('light', 'transparent', lightSample.group, setLightClass, lightId)}
            >
              Transparent
            </Pill>
            <Pill
              active={lightClass[lightId] === 'translucent'}
              onClick={() => classify('light', 'translucent', lightSample.group, setLightClass, lightId)}
            >
              Translucent
            </Pill>
            <Pill
              active={lightClass[lightId] === 'opaque'}
              onClick={() => classify('light', 'opaque', lightSample.group, setLightClass, lightId)}
            >
              Opaque
            </Pill>
          </div>
        </div>
      )}
    </LabShell>
  );
}
