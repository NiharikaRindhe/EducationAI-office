import { useEffect, useId, useRef, useState } from 'react';
import { LabShell, Pill, Scene, SliderRow } from '../../Chapter09/sims/LabUI';

const DEVICES = [
  {
    id: 'cooker',
    label: 'Solar Cooker',
    note: 'Solar Cooker: the mirror lid reflects sunlight onto the dark black pot inside a glass-covered box. Black absorbs heat well to warm and cook food without smoke!',
  },
  {
    id: 'heater',
    label: 'Solar Water Heater',
    note: 'Solar Water Heater: dark collector tubes absorb sunlight, heating cold blue water so warm orange water naturally rises into the insulated top tank.',
  },
  {
    id: 'panel',
    label: 'Solar Panel',
    note: 'Solar Panel: photovoltaic cells convert sunlight straight into electricity, powering the lamp and mini fan while the Sun shines.',
  },
];

export function S03SolarEnergySim() {
  const uid = useId();
  const [sun, setSun] = useState(72); // 0..100 intensity & angle
  const [focus, setFocus] = useState('cooker');
  const [seenStrong, setSeenStrong] = useState(false);

  const [tick, setTick] = useState(0);
  const [fanAngle, setFanAngle] = useState(0);
  const sunRef = useRef(sun);
  const fanRef = useRef(0);

  useEffect(() => {
    sunRef.current = sun;
  }, [sun]);

  useEffect(() => {
    let rafId;
    let last = performance.now();
    const loop = (now) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const s = sunRef.current;
      if (s > 8) {
        fanRef.current = (fanRef.current + s * 6.2 * dt) % 360;
        setFanAngle(fanRef.current);
        setTick((v) => (v + dt * (0.8 + s / 35)) % 100);
      }
      rafId = requestAnimationFrame(loop);
    };
    rafId = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(rafId);
  }, []);

  function handleSun(v) {
    setSun(v);
    if (v >= 80) setSeenStrong(true);
  }

  const u = sun / 100;
  const sunX = 110 + u * 440;
  const sunY = 46 - Math.sin(u * Math.PI) * 18;
  const device = DEVICES.find((d) => d.id === focus) ?? DEVICES[0];

  const heatStage =
    sun < 18 ? 'Cool' : sun < 45 ? 'Warm' : sun < 75 ? 'Hot' : 'Cooking!';
  const completed = seenStrong && sun >= 60;

  const noteText =
    sun < 12
      ? 'No direct sunlight (cloudy / night): solar cooker cools, water stops heating, and panel output drops off. Slide Sun Intensity up!'
      : `${device.note} (Sun intensity: ${sun}%)`;

  return (
    <LabShell
      question="How do solar cookers, water heaters and solar panels capture sunlight?"
      note={noteText}
      completed={completed}
    >
      <div className="flex flex-wrap justify-center gap-1.5">
        <Pill active={sun <= 10} onClick={() => handleSun(0)}>
          Cloudy / Night (0%)
        </Pill>
        <Pill active={sun > 35 && sun < 55} onClick={() => handleSun(45)}>
          Morning Sun (45%)
        </Pill>
        <Pill active={sun >= 85} onClick={() => handleSun(95)}>
          Bright Midday (95%)
        </Pill>
        <span className="hidden w-2 sm:inline-block" />
        {DEVICES.map((d) => (
          <Pill key={d.id} active={focus === d.id} onClick={() => setFocus(d.id)}>
            {d.label}
          </Pill>
        ))}
      </div>

      <Scene>
        <svg viewBox="0 0 680 278" className="h-[255px] w-full sm:h-[295px]">
          <defs>
            <linearGradient id={`${uid}-sky`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={u < 0.2 ? '#64748b' : '#bae6fd'} />
              <stop offset="100%" stopColor={u < 0.2 ? '#cbd5e1' : '#fef9c3'} stopOpacity={u < 0.2 ? 1 : 0.65 + u * 0.3} />
            </linearGradient>
            <radialGradient id={`${uid}-sunGlow`}>
              <stop offset="0%" stopColor="#fde047" stopOpacity="0.95" />
              <stop offset="100%" stopColor="#facc15" stopOpacity="0" />
            </radialGradient>
            <linearGradient id={`${uid}-tube`} x1="0" y1="1" x2="0" y2="0">
              <stop offset="0%" stopColor="#0284c7" />
              <stop offset="55%" stopColor={u > 0.35 ? '#f59e0b' : '#38bdf8'} />
              <stop offset="100%" stopColor={u > 0.55 ? '#ea580c' : u > 0.25 ? '#f59e0b' : '#0284c7'} />
            </linearGradient>
            <radialGradient id={`${uid}-lampGlow`}>
              <stop offset="0%" stopColor="#fef08a" stopOpacity="1" />
              <stop offset="100%" stopColor="#fde047" stopOpacity="0" />
            </radialGradient>
          </defs>

          <rect width="680" height="278" fill={`url(#${uid}-sky)`} />
          <rect x="0" y="232" width="680" height="46" fill="#d6d3d1" />
          <line x1="0" y1="232" x2="680" y2="232" stroke="#a8a29e" strokeWidth="1.5" />

          <g transform={`translate(${sunX} ${sunY})`} opacity={0.22 + u * 0.78}>
            <circle r={22 + u * 24} fill={`url(#${uid}-sunGlow)`} />
            <circle r="15" fill="#facc15" stroke="#eab308" strokeWidth="1.5" />
            {Array.from({ length: 8 }, (_, i) => (
              <line
                key={i}
                x1="0"
                y1="-19"
                x2="0"
                y2={-23 - u * 7}
                stroke="#eab308"
                strokeWidth="2.5"
                strokeLinecap="round"
                transform={`rotate(${i * 45 + tick * 6})`}
              />
            ))}
          </g>

          <g
            transform="translate(18 92)"
            onClick={() => setFocus('cooker')}
            style={{ cursor: 'pointer' }}
          >
            <rect
              width="202"
              height="162"
              rx="12"
              fill="#ffffff"
              fillOpacity="0.92"
              stroke={focus === 'cooker' ? '#0f766e' : '#cbd5e1'}
              strokeWidth={focus === 'cooker' ? 2.5 : 1.2}
            />
            <text x="101" y="20" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#0f172a">
              1. Solar Cooker
            </text>

            {u > 0.12 && (
              <g opacity={0.25 + u * 0.72}>
                <line x1={18 + u * 30} y1="26" x2="64" y2="62" stroke="#facc15" strokeWidth="2.4" strokeDasharray="5 4" strokeDashoffset={-tick * 8} />
                <line x1="64" y1="62" x2="104" y2="106" stroke="#eab308" strokeWidth="2.8" strokeDasharray="5 4" strokeDashoffset={-tick * 8} />
                <line x1={48 + u * 30} y1="26" x2="90" y2="54" stroke="#facc15" strokeWidth="2" strokeDasharray="5 4" strokeDashoffset={-tick * 8} />
                <line x1="90" y1="54" x2="112" y2="106" stroke="#eab308" strokeWidth="2.4" strokeDasharray="5 4" strokeDashoffset={-tick * 8} />
              </g>
            )}

            <g transform={`translate(56 88) rotate(${-58 + u * 18})`}>
              <rect x="-4" y="-58" width="8" height="58" rx="2" fill="#e2e8f0" stroke="#475569" strokeWidth="1.4" />
              <line x1="4" y1="-54" x2="4" y2="-4" stroke="#f8fafc" strokeWidth="2.5" />
            </g>

            <rect x="44" y="88" width="114" height="50" rx="4" fill="#334155" stroke="#0f172a" strokeWidth="1.8" />
            <rect x="52" y="94" width="98" height="38" rx="2" fill="#475569" />

            <rect x="78" y="102" width="46" height="28" rx="4" fill="#0f172a" />
            <ellipse
              cx="101"
              cy={102 - u * 4}
              rx="23"
              ry="4.5"
              fill={u > 0.55 ? '#f59e0b' : '#334155'}
              stroke="#1e293b"
              strokeWidth="1.2"
            />
            {u > 0.35 &&
              [91, 101, 111].map((sx, idx) => (
                <path
                  key={sx}
                  d={`M ${sx} ${94 - (tick * 2 + idx * 8) % 24} Q ${sx + 4} ${88 - (tick * 2 + idx * 8) % 24} ${sx - 1} ${80 - (tick * 2 + idx * 8) % 24}`}
                  fill="none"
                  stroke="#94a3b8"
                  strokeWidth="2"
                  strokeLinecap="round"
                  opacity={u * 0.78}
                />
              ))}

            <rect x="170" y="60" width="12" height="74" rx="6" fill="#e2e8f0" stroke="#64748b" strokeWidth="1" />
            <rect
              x="172"
              y={132 - Math.max(8, u * 68)}
              width="8"
              height={Math.max(8, u * 68)}
              rx="4"
              fill={u > 0.65 ? '#ef4444' : u > 0.35 ? '#f59e0b' : '#38bdf8'}
            />
            <text x="101" y="153" textAnchor="middle" fontSize="9.5" fontWeight="700" fill={u > 0.6 ? '#b45309' : '#475569'}>
              Pot: {heatStage}
            </text>
          </g>

          <g
            transform="translate(239 92)"
            onClick={() => setFocus('heater')}
            style={{ cursor: 'pointer' }}
          >
            <rect
              width="202"
              height="162"
              rx="12"
              fill="#ffffff"
              fillOpacity="0.92"
              stroke={focus === 'heater' ? '#0f766e' : '#cbd5e1'}
              strokeWidth={focus === 'heater' ? 2.5 : 1.2}
            />
            <text x="101" y="20" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#0f172a">
              2. Solar Water Heater
            </text>

            {u > 0.12 &&
              [70, 100, 130].map((rx) => (
                <line
                  key={rx}
                  x1={rx - 14 + u * 24}
                  y1="28"
                  x2={rx}
                  y2="78"
                  stroke="#facc15"
                  strokeWidth="2.2"
                  strokeDasharray="5 4"
                  strokeDashoffset={-tick * 7}
                  opacity={0.25 + u * 0.7}
                />
              ))}

            <g transform="translate(56 38)">
              <rect width="90" height="30" rx="12" fill="#e2e8f0" stroke="#475569" strokeWidth="1.8" />
              <rect
                x="6"
                y="6"
                width="78"
                height="18"
                rx="8"
                fill={u > 0.6 ? '#ea580c' : u > 0.3 ? '#f59e0b' : '#38bdf8'}
                opacity="0.88"
              />
              <text x="45" y="19" textAnchor="middle" fontSize="8.5" fontWeight="800" fill="#ffffff">
                {u > 0.6 ? 'HOT TANK' : u > 0.3 ? 'WARMING' : 'COLD TANK'}
              </text>
            </g>

            <path
              d="M 56 54 H 34 V 132 H 60"
              fill="none"
              stroke="#0284c7"
              strokeWidth="4.5"
              strokeLinejoin="round"
            />
            {u > 0.15 && (
              <path
                d="M 56 54 H 34 V 132 H 60"
                fill="none"
                stroke="#bae6fd"
                strokeWidth="2"
                strokeDasharray="5 6"
                strokeDashoffset={-tick * 6}
              />
            )}

            <path
              d="M 146 54 H 168 V 80 H 140"
              fill="none"
              stroke={u > 0.55 ? '#ea580c' : u > 0.28 ? '#f59e0b' : '#0284c7'}
              strokeWidth="4.5"
              strokeLinejoin="round"
            />
            {u > 0.15 && (
              <path
                d="M 140 80 H 168 V 54 H 146"
                fill="none"
                stroke="#fef08a"
                strokeWidth="2"
                strokeDasharray="5 6"
                strokeDashoffset={-tick * 6}
              />
            )}

            <g transform="translate(52 76)">
              <rect width="98" height="62" rx="6" fill="#0f172a" stroke="#475569" strokeWidth="1.8" />
              {[14, 34, 54, 74].map((tx) => (
                <rect key={tx} x={tx} y="6" width="10" height="50" rx="5" fill={`url(#${uid}-tube)`} />
              ))}
            </g>

            <text x="101" y="153" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#475569">
              Cold in → Warm rises up
            </text>
          </g>

          <g
            transform="translate(460 92)"
            onClick={() => setFocus('panel')}
            style={{ cursor: 'pointer' }}
          >
            <rect
              width="202"
              height="162"
              rx="12"
              fill="#ffffff"
              fillOpacity="0.92"
              stroke={focus === 'panel' ? '#0f766e' : '#cbd5e1'}
              strokeWidth={focus === 'panel' ? 2.5 : 1.2}
            />
            <text x="101" y="20" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#0f172a">
              3. Solar Panel (PV)
            </text>

            {u > 0.12 &&
              [42, 66, 90].map((rx) => (
                <line
                  key={rx}
                  x1={rx - 10 + u * 24}
                  y1="28"
                  x2={rx}
                  y2="78"
                  stroke="#facc15"
                  strokeWidth="2.2"
                  strokeDasharray="5 4"
                  strokeDashoffset={-tick * 8}
                  opacity={0.25 + u * 0.72}
                />
              ))}

            <g transform="translate(22 72) skewX(-14)">
              <rect width="84" height="56" rx="4" fill="#1e3a8a" stroke="#334155" strokeWidth="2.4" />
              {[21, 42, 63].map((lx) => (
                <line key={lx} x1={lx} y1="0" x2={lx} y2="56" stroke="#93c5fd" strokeWidth="1" />
              ))}
              {[18, 38].map((ly) => (
                <line key={ly} x1="0" y1={ly} x2="84" y2={ly} stroke="#93c5fd" strokeWidth="1" />
              ))}
            </g>

            <path
              d="M 102 102 H 138 V 74 M 126 102 V 126 H 158"
              fill="none"
              stroke="#475569"
              strokeWidth="3"
              strokeLinejoin="round"
            />
            {u > 0.1 && (
              <path
                d="M 102 102 H 138 V 74 M 126 102 V 126 H 158"
                fill="none"
                stroke="#facc15"
                strokeWidth="2.2"
                strokeDasharray="4 6"
                strokeDashoffset={-tick * 9}
              />
            )}

            <g transform="translate(152 60)">
              {u > 0.1 && <circle r={12 + u * 18} fill={`url(#${uid}-lampGlow)`} opacity={u * 0.95} />}
              <circle r="11" fill={u > 0.1 ? '#fef08a' : '#cbd5e1'} stroke={u > 0.1 ? '#ca8a04' : '#64748b'} strokeWidth="1.5" />
              <rect x="-5" y="10" width="10" height="6" rx="2" fill="#64748b" />
            </g>

            <g transform="translate(166 122)">
              <circle r="16" fill="#f1f5f9" stroke="#64748b" strokeWidth="1.4" />
              <g transform={`rotate(${fanAngle})`}>
                {[0, 120, 240].map((a) => (
                  <ellipse key={a} cx="0" cy="-7" rx="3.5" ry="6.5" fill="#0ea5e9" transform={`rotate(${a})`} />
                ))}
                <circle r="2.8" fill="#0f172a" />
              </g>
            </g>

            <text x="101" y="153" textAnchor="middle" fontSize="9.5" fontWeight="700" fill={u > 0.12 ? '#0f766e' : '#64748b'}>
              {u > 0.12 ? 'Powering Lamp & Fan!' : 'No Current'}
            </text>
          </g>
        </svg>
      </Scene>

      <SliderRow
        label="Sun Intensity"
        value={sun}
        min={0}
        max={100}
        step={1}
        onChange={handleSun}
        suffix="%"
      />
    </LabShell>
  );
}
