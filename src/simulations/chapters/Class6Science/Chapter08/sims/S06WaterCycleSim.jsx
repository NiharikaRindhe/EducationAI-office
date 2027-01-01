import { useState } from 'react';
import { useTick } from './labHooks';
import { LabShell, Pill, Scene } from './LabUI';

const STAGES = [
  {
    id: 'evap',
    label: '1. Evaporation',
    note: 'Sun heats ocean & lakes — liquid water changes into invisible water vapour that rises cleanly.',
  },
  {
    id: 'condense',
    label: '2. Condensation (Clouds)',
    note: 'Rising vapour cools high in the sky and condenses around dust particles into tiny cloud droplets.',
  },
  {
    id: 'precip',
    label: '3. Precipitation',
    note: 'Droplets join and fall under gravity as rain (or hail / snow when upper air is freezing cold).',
  },
  {
    id: 'return',
    label: '4. Return Flow',
    note: 'Rainwater flows through rivers, lakes, and groundwater back to the ocean — only a tiny share is usable freshwater, so conserve water!',
  },
];

export function S06WaterCycleSim() {
  const t = useTick(true);
  const [stageIdx, setStageIdx] = useState(0);
  const [precipType, setPrecipType] = useState('rain'); // 'rain' | 'hail' | 'snow'
  const [visited, setVisited] = useState({ evap: true });

  const stage = STAGES[stageIdx];

  function selectStage(idx) {
    setStageIdx(idx);
    setVisited((prev) => ({ ...prev, [STAGES[idx].id]: true }));
  }

  const completed = STAGES.every((s) => visited[s.id]);

  return (
    <LabShell
      question="How does water travel from Earth to sky and back?"
      note={stage.note}
      completed={completed}
    >
      <div className="flex flex-wrap justify-center gap-1.5">
        {STAGES.map((st, idx) => (
          <Pill key={st.id} active={stageIdx === idx} onClick={() => selectStage(idx)}>
            {st.label} {visited[st.id] ? '✓' : ''}
          </Pill>
        ))}
      </div>

      <Scene>
        <svg viewBox="0 0 640 245" className="h-[230px] w-full bg-sky-50 sm:h-[275px]">
          {/* Sun */}
          <circle cx="545" cy="48" r="24" fill="#facc15" opacity={stageIdx === 0 ? 1 : 0.7} />

          {/* Mountains (left) flowing into River & Ocean (right) */}
          <polygon points="0,245 0,122 86,64 185,168 330,185 330,245" fill="#94a3b8" />
          <polygon points="48,91 86,64 124,98 96,94 80,104" fill="#ffffff" />
          <path d="M 102 108 Q 186 156 320 194 L 320 212 Q 182 170 96 116 Z" fill="#38bdf8" />
          {/* Ocean */}
          <rect x="315" y="182" width="325" height="63" fill="#0284c7" />

          {/* 1. Evaporation (Invisible Vapour Arrows Rising) */}
          <g opacity={stageIdx === 0 ? 1 : 0.45}>
            {[420, 480, 540].map((vx, i) => (
              <path
                key={vx}
                d={`M ${vx} 174 V ${96 - ((t * 16 + i * 7) % 18)}`}
                stroke="#0f766e"
                strokeWidth="2.5"
                strokeDasharray="4 4"
              />
            ))}
            <text x="480" y="156" textAnchor="middle" fontSize="11" fontWeight="800" fill="#0f766e">
              Evaporation (Invisible vapour)
            </text>
          </g>

          {/* 2. Clouds (Tiny Droplets around Dust) */}
          <g transform="translate(230 64)" opacity={stageIdx === 1 || stageIdx === 2 ? 1 : 0.75}>
            <circle cx="-46" cy="4" r="24" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.5" />
            <circle cx="-12" cy="-10" r="28" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.5" />
            <circle cx="28" cy="-4" r="25" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.5" />
            <circle cx="56" cy="8" r="18" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.5" />
            <rect x="-54" y="4" width="120" height="24" rx="10" fill="#ffffff" />
            <text x="4" y="8" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#475569">
              Condensation (Droplets)
            </text>
          </g>

          {/* 3. Precipitation (Rain / Hail / Snow) */}
          {(stageIdx === 2 || stageIdx === 3) &&
            [175, 200, 225, 250, 275].map((px, i) => {
              const py = 96 + ((t * (precipType === 'snow' ? 28 : 66) + i * 24) % 78);
              if (precipType === 'rain') {
                return <line key={px} x1={px} y1={py} x2={px - 2} y2={py + 9} stroke="#0284c7" strokeWidth="2.4" strokeLinecap="round" />;
              }
              if (precipType === 'hail') {
                return <circle key={px} cx={px} cy={py} r="4" fill="#e0f2fe" stroke="#0284c7" strokeWidth="1.5" />;
              }
              return <text key={px} x={px} y={py} fontSize="11" fontWeight="800" fill="#0369a1">*</text>;
            })}

          {/* 4. Return Arrows */}
          <text x="195" y="198" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#ffffff">
            River &amp; Groundwater →
          </text>
          <text x="485" y="218" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#ffffff">
            Ocean Water
          </text>
        </svg>
      </Scene>

      <div className="flex flex-wrap justify-center gap-1.5">
        {stageIdx === 2 && (
          <>
            <Pill active={precipType === 'rain'} onClick={() => setPrecipType('rain')}>Rain</Pill>
            <Pill active={precipType === 'hail'} onClick={() => setPrecipType('hail')}>Hail (Icy)</Pill>
            <Pill active={precipType === 'snow'} onClick={() => setPrecipType('snow')}>Snow (Freezing)</Pill>
          </>
        )}
        <Pill active={false} onClick={() => selectStage((stageIdx + 1) % STAGES.length)}>
          Next Cycle Stage →
        </Pill>
      </div>
    </LabShell>
  );
}
