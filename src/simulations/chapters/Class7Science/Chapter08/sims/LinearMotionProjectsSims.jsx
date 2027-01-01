// Class 7 Science Chapter 8 — Table 8.3, Applications & Projects (S35–S41)
import {
  LabCanvas,
  StatusPill,
  NoteFooter,
  DigitalBox,
  VehicleGlyph,
} from './MotionPrimitives';
import ScenePhoto from '../../shared/ScenePhoto';
import { SCENE_PHOTOS } from '../../shared/scenePhotos';

/* S35 — Station to Station Train (Fig. 8.11) */
export function Sim35StationTrain({ preset = 'bc' }) {
  const posX = { ab: 162, bc: 320, cd: 478 }[preset] ?? 320;
  return (
    <LabCanvas showBench={false}>
      <rect x="44" y="138" width="552" height="44" rx="8" fill="#e2e8f0" />
      {/* Segments */}
      <rect x="84" y="148" width="156" height="24" fill={preset === 'ab' ? '#fda4af' : '#f1f5f9'} />
      <rect x="240" y="148" width="160" height="24" fill={preset === 'bc' ? '#99f6e4' : '#f1f5f9'} />
      <rect x="400" y="148" width="156" height="24" fill={preset === 'cd' ? '#fde68a' : '#f1f5f9'} />

      {[['A', 84], ['B', 240], ['C', 400], ['D', 556]].map(([st, x]) => (
        <g key={st}>
          <line x1={x} y1="122" x2={x} y2="196" stroke="#1e293b" strokeWidth="3" />
          <text x={x} y="218" textAnchor="middle" fill="#0f172a" fontSize="13" fontWeight="700">{st}</text>
        </g>
      ))}
      <text x="162" y="114" textAnchor="middle" fill="#e11d48" fontSize="10.5" fontWeight="700">Non-uniform (Speeding up)</text>
      <text x="320" y="114" textAnchor="middle" fill="#0f766e" fontSize="10.5" fontWeight="700">Uniform (Constant)</text>
      <text x="478" y="114" textAnchor="middle" fill="#b45309" fontSize="10.5" fontWeight="700">Non-uniform (Slowing down)</text>
      <ScenePhoto src={SCENE_PHOTOS.train} x={posX - 48} y={96} w={96} h={56} />
      <StatusPill
        x={320}
        y={42}
        text={preset === 'ab' ? 'A → B: Train Speeds Up' : preset === 'bc' ? 'B → C: Constant Speed (Uniform)' : 'C → D: Train Slows to Stop'}
        tone={preset === 'bc' ? 'teal' : 'amber'}
        width={262}
      />
      <NoteFooter text="Fig. 8.11: A real train mixes uniform and non-uniform linear motion between stations." />
    </LabCanvas>
  );
}

/* S36 — Compare Train X and Train Y (Table 8.3 exact values) */
export function Sim36TrainXvsY({ preset = 's3' }) {
  const all = [
    ['10:00', 0, 0, 0, 0],
    ['10:10', 20, 20, 20, 20],
    ['10:20', 40, 20, 35, 15],
    ['10:30', 60, 20, 50, 15],
    ['10:40', 80, 20, 75, 25],
    ['10:50', 100, 20, 95, 20],
    ['11:00', 120, 20, 120, 25],
  ];
  const count = preset === 's1' ? 3 : preset === 's2' ? 5 : 7;
  const rows = all.slice(0, count);

  return (
    <LabCanvas showBench={false}>
      <text x="320" y="34" textAnchor="middle" fill="#334155" fontSize="13" fontWeight="700">Table 8.3: Train X (Uniform) vs Train Y (Non-uniform)</text>
      <g transform="translate(52, 54)">
        <rect x="0" y="0" width="536" height={38 + rows.length * 32} rx="12" fill="#fff" stroke="#cbd5e1" strokeWidth="1.5" />
        <rect x="0" y="0" width="536" height="36" rx="12" fill="#0f766e" />
        {[['Time', 64], ['X Pos (km)', 166], ['X Δ (km)', 270], ['Y Pos (km)', 374], ['Y Δ (km)', 478]].map(([h, x]) => (
          <text key={h} x={x} y="23" textAnchor="middle" fill="#fff" fontSize="11" fontWeight="700">{h}</text>
        ))}
        {rows.map((r, i) => (
          <g key={r[0]} transform={`translate(0, ${36 + i * 32})`}>
            <line x1="0" y1="0" x2="536" y2="0" stroke="#e2e8f0" />
            <text x="64" y="21" textAnchor="middle" fill="#334155" fontSize="11" fontFamily="ui-monospace, monospace">{r[0]}</text>
            <text x="166" y="21" textAnchor="middle" fill="#0f172a" fontSize="11">{r[1]}</text>
            <text x="270" y="21" textAnchor="middle" fill="#0f766e" fontSize="11" fontWeight="700">{r[2]}</text>
            <text x="374" y="21" textAnchor="middle" fill="#0f172a" fontSize="11">{r[3]}</text>
            <text x="478" y="21" textAnchor="middle" fill="#e11d48" fontSize="11" fontWeight="700">{r[4]}</text>
          </g>
        ))}
      </g>
      <NoteFooter text="Both travel 120 km in 1 h; Train X moves equal 20 km steps, while Train Y varies." />
    </LabCanvas>
  );
}

/* S37 — Highway vs City Traffic */
export function Sim37HighwayVsCity({ preset = 'highway' }) {
  const hw = preset === 'highway';
  const marks = hw ? [96, 208, 320, 432, 544] : [96, 134, 248, 286, 466, 544];
  return (
    <LabCanvas showBench={false}>
      <rect x="44" y="132" width="552" height="58" rx="10" fill="#cbd5e1" stroke="#64748b" />
      <line x1="64" y1="161" x2="576" y2="161" stroke="#ffffff" strokeWidth="3" strokeDasharray="10 10" />
      {marks.map((x, i) => (
        <g key={i}>
          <circle cx={x} cy="161" r="7" fill={hw ? '#0f766e' : '#e11d48'} />
          <text x={x} y="214" textAnchor="middle" fill="#334155" fontSize="10" fontWeight="700">t{i}</text>
        </g>
      ))}
      <VehicleGlyph x={320} y={156} color={hw ? '#0f766e' : '#e11d48'} kind="train" />
      <StatusPill
        x={320}
        y={48}
        text={hw ? 'Open Highway: Approx. Uniform Motion' : 'City Traffic: Stop-and-Go Non-uniform Motion'}
        tone={hw ? 'teal' : 'rose'}
        width={296}
      />
      <NoteFooter text={hw ? 'Idealised constant highway speed gives equal interval gaps.' : 'Braking and stopping produce unequal interval gaps.'} />
    </LabCanvas>
  );
}

/* S38 — Average Speed Journey (60 + 70 + 50 = 180 km / 3 h = 60 km/h) */
export function Sim38AverageSpeed({ preset = 'h3' }) {
  const hr = { h1: 1, h2: 2, h3: 3 }[preset] ?? 1;
  const dist = [0, 60, 130, 180][hr];
  return (
    <LabCanvas showBench={false}>
      {/* Segmented bar */}
      <g transform="translate(80, 118)">
        <rect x="0" y="0" width="160" height="44" rx="6" fill="#0f766e" opacity={hr >= 1 ? 1 : 0.25} />
        <text x="80" y="27" textAnchor="middle" fill="#fff" fontSize="12" fontWeight="700">Hr 1: 60 km</text>
        <rect x="160" y="0" width="186" height="44" rx="6" fill="#0284c7" opacity={hr >= 2 ? 1 : 0.25} />
        <text x="253" y="27" textAnchor="middle" fill="#fff" fontSize="12" fontWeight="700">Hr 2: 70 km</text>
        <rect x="346" y="0" width="134" height="44" rx="6" fill="#d97706" opacity={hr >= 3 ? 1 : 0.25} />
        <text x="413" y="27" textAnchor="middle" fill="#fff" fontSize="12" fontWeight="700">Hr 3: 50 km</text>
      </g>
      <DigitalBox x={180} y={228} w={172} label="TOTAL DISTANCE" value={`${dist} km`} accent="#475569" />
      <DigitalBox x={356} y={228} w={140} label="TOTAL TIME" value={`${hr} h`} accent="#475569" />
      <DigitalBox x={516} y={228} w={146} label="AVG SPEED" value={`${Math.round((dist / hr) * 10) / 10} km/h`} accent="#0f766e" />
      <StatusPill x={320} y={48} text="Full Trip: 180 km ÷ 3 h = 60 km/h" tone="teal" width={256} />
      <NoteFooter text="Average speed always equals total distance divided by total time." />
    </LabCanvas>
  );
}

/* S39 — Motion Data Table Explorer */
export function Sim39MotionTable({ preset = 'uniform' }) {
  const unif = preset === 'uniform';
  const rows = unif
    ? [
        ['0 min', '0 km', '0 km'],
        ['10 min', '15 km', '15 km'],
        ['20 min', '30 km', '15 km'],
        ['30 min', '45 km', '15 km'],
      ]
    : [
        ['0 min', '0 km', '0 km'],
        ['10 min', '10 km', '10 km'],
        ['20 min', '28 km', '18 km'],
        ['30 min', '40 km', '12 km'],
      ];

  return (
    <LabCanvas showBench={false}>
      <g transform="translate(86, 62)">
        <rect x="0" y="0" width="468" height="202" rx="12" fill="#fff" stroke="#cbd5e1" strokeWidth="1.5" />
        <rect x="0" y="0" width="468" height="42" rx="12" fill={unif ? '#0f766e' : '#e11d48'} />
        <text x="82" y="26" textAnchor="middle" fill="#fff" fontSize="11.5" fontWeight="700">Time</text>
        <text x="234" y="26" textAnchor="middle" fill="#fff" fontSize="11.5" fontWeight="700">Cumulative Dist.</text>
        <text x="386" y="26" textAnchor="middle" fill="#fff" fontSize="11.5" fontWeight="700">Interval Dist. (Δ)</text>
        {rows.map((r, i) => (
          <g key={r[0]} transform={`translate(0, ${42 + i * 40})`}>
            <line x1="0" y1="0" x2="468" y2="0" stroke="#e2e8f0" />
            <text x="82" y="25" textAnchor="middle" fill="#334155" fontSize="12">{r[0]}</text>
            <text x="234" y="25" textAnchor="middle" fill="#0f172a" fontSize="12" fontWeight="600">{r[1]}</text>
            <text x="386" y="25" textAnchor="middle" fill={unif ? '#0f766e' : '#e11d48'} fontSize="12" fontWeight="700">{r[2]}</text>
          </g>
        ))}
      </g>
      <StatusPill x={320} y={298} text={unif ? 'Equal Δ = Uniform Linear Motion' : 'Changing Δ = Non-uniform Linear Motion'} tone={unif ? 'teal' : 'rose'} width={286} />
      <NoteFooter text="Distinguish cumulative distance (from start) from interval distance (each step)." />
    </LabCanvas>
  );
}

/* S40 — Multi-stage Journey (Exercise 11: 2 km total, 10 m/s avg) */
export function Sim40MultiStage({ preset = 'p3' }) {
  const stage = { p1: 1, p2: 2, p3: 3 }[preset] ?? 1;
  return (
    <LabCanvas showBench={false}>
      <text x="320" y="38" textAnchor="middle" fill="#334155" fontSize="13" fontWeight="700">Target: 2000 m at 10 m/s avg → Total Time = 200 s</text>
      <g transform="translate(64, 92)">
        <rect x="0" y="0" width="128" height="68" rx="8" fill="#0f766e" opacity={stage >= 1 ? 1 : 0.25} />
        <text x="64" y="28" textAnchor="middle" fill="#fff" fontSize="11.5" fontWeight="700">500 m @ 10 m/s</text>
        <text x="64" y="48" textAnchor="middle" fill="#ccfbf1" fontSize="11">= 50 s</text>

        <rect x="134" y="0" width="128" height="68" rx="8" fill="#d97706" opacity={stage >= 2 ? 1 : 0.25} />
        <text x="198" y="28" textAnchor="middle" fill="#fff" fontSize="11.5" fontWeight="700">500 m @ 5 m/s</text>
        <text x="198" y="48" textAnchor="middle" fill="#fef3c7" fontSize="11">= 100 s</text>

        <rect x="268" y="0" width="244" height="68" rx="8" fill="#0284c7" opacity={stage >= 3 ? 1 : 0.25} />
        <text x="390" y="28" textAnchor="middle" fill="#fff" fontSize="12" fontWeight="700">Remaining 1000 m in 50 s</text>
        <text x="390" y="48" textAnchor="middle" fill="#e0f2fe" fontSize="11.5" fontWeight="700">Needs 20 m/s</text>
      </g>
      <DigitalBox x={176} y={232} w={172} label="ELAPSED SO FAR" value={stage === 1 ? '50 s (500 m)' : stage === 2 ? '150 s (1000 m)' : '200 s (2000 m)'} accent="#475569" />
      <DigitalBox x={456} y={232} w={218} label="REQUIRED FINAL SPEED" value="1000 m ÷ 50 s = 20 m/s" accent="#0284c7" />
      <NoteFooter text="Exercise 11: 50 s + 100 s = 150 s used, leaving 50 s for the final 1 km." />
    </LabCanvas>
  );
}

/* S41 — Olympic Race Comparison (Fictional Sample Data) */
export function Sim41OlympicComparison({ preset = 'all' }) {
  const races = [
    { id: 'r100', name: '100 m', time: '10.0 s', speed: 10.0, w: 320, color: '#0f766e' },
    { id: 'r200', name: '200 m', time: '20.5 s', speed: 9.76, w: 312, color: '#0284c7' },
    { id: 'r400', name: '400 m', time: '45.0 s', speed: 8.89, w: 284, color: '#d97706' },
  ];
  const shown = preset === 'all' ? races : races.filter((r) => r.id === preset);

  return (
    <LabCanvas showBench={false}>
      <text x="320" y="42" textAnchor="middle" fill="#334155" fontSize="13.5" fontWeight="700">Average Speeds Across Sprint Distances (Sample Data)</text>
      {shown.map((r, i) => {
        const y = shown.length === 1 ? 148 : 98 + i * 68;
        return (
          <g key={r.id} transform={`translate(76, ${y})`}>
            <text x="0" y="24" fill="#0f172a" fontSize="13" fontWeight="700">{r.name}</text>
            <text x="0" y="40" fill="#64748b" fontSize="10.5">{r.time}</text>
            <rect x="82" y="10" width="340" height="30" rx="8" fill="#f1f5f9" />
            <rect x="82" y="10" width={r.w} height="30" rx="8" fill={r.color} />
            <text x="438" y="30" fill={r.color} fontSize="13" fontWeight="700" fontFamily="ui-monospace, monospace">{r.speed.toFixed(2)} m/s</text>
          </g>
        );
      })}
      <NoteFooter text="Fictional sample results for comparison; real Olympic timings require official verification." />
    </LabCanvas>
  );
}
