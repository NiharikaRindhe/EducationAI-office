import { useState } from 'react';
import { CalibratedThermometerSVG, LabShell, Pill, Scene } from './LabUI';

const DAYS_DATA = [
  { id: 1, label: 'Day 1', minC: 20, maxC: 30 },
  { id: 2, label: 'Day 2', minC: 21, maxC: 33 },
  { id: 3, label: 'Day 3', minC: 19, maxC: 29 },
];

export function S05AirTempRecordsSim() {
  const [tab, setTab] = useState('record'); // 'record' | 'seasons'
  const [dayIdx, setDayIdx] = useState(0);
  const [timeOfDay, setTimeOfDay] = useState('morning'); // 'morning' | 'afternoon'
  const [recorded, setRecorded] = useState({}); // { [dayId]: true }
  const [compared, setCompared] = useState(false);
  const [seasonMode, setSeasonMode] = useState('summer'); // 'summer' | 'winter' | 'roomVsWater'

  const day = DAYS_DATA[dayIdx];
  const currentTemp = timeOfDay === 'morning' ? day.minC : day.maxC;
  const recordedCount = Object.keys(recorded).length;
  const completed = recordedCount >= 3 && compared;

  const seasonTemp = seasonMode === 'summer' ? 35 : seasonMode === 'winter' ? 14 : 26;

  const noteText =
    tab === 'record'
      ? compared
        ? 'Comparison (illustrative): Day 2 peaked highest (33 °C); Day 3 had the coolest morning (19 °C). Weather stations track daily min–max!'
        : `Read Morning (min) and Afternoon (max) on ${day.label}, click "Enter Day", then compare (${recordedCount}/3 days logged).`
      : seasonMode === 'roomVsWater'
        ? 'Same classroom (Fig. 7.11 example): Wall air = 26.0 °C while water in a beaker = 23.5 °C — air and water need not share the same temperature!'
        : `${seasonMode === 'summer' ? 'Summer' : 'Winter'} example (~${seasonTemp} °C): Anna Mani built India’s weather instruments for accurate records.`;

  return (
    <LabShell
      question="How do we record and compare daily air temperature?"
      note={noteText}
      completed={completed}
    >
      <div className="flex justify-center gap-1.5">
        <Pill active={tab === 'record'} onClick={() => setTab('record')}>
          Daily Record ({recordedCount}/3)
        </Pill>
        <Pill active={tab === 'seasons'} onClick={() => setTab('seasons')}>
          Seasons &amp; Air vs Water
        </Pill>
      </div>

      <Scene>
        {tab === 'record' ? (
          <svg viewBox="0 0 640 245" className="h-[230px] w-full bg-slate-50 sm:h-[275px]">
            {/* Left: Wall Outdoor Thermometer */}
            <g transform="translate(88 18)">
              <rect x="0" y="0" width="128" height="205" rx="14" fill="#ffffff" stroke="#cbd5e1" strokeWidth="2" />
              <text x="64" y="20" textAnchor="middle" fontSize="11" fontWeight="800" fill="#0f766e">
                {day.label} · {timeOfDay === 'morning' ? 'Morning' : 'Afternoon'}
              </text>
              <CalibratedThermometerSVG
                x={56}
                y={40}
                height={128}
                minT={0}
                maxT={50}
                temp={currentTemp}
                majorStep={10}
                minorStep={5}
              />
              <text x="64" y="196" textAnchor="middle" fontSize="12" fontWeight="800" fill="#1e293b">
                {currentTemp}.0 °C
              </text>
            </g>

            {/* Right: 3-Day Illustrative Min–Max Record Chart */}
            <g transform="translate(242 18)">
              <rect x="0" y="0" width="368" height="205" rx="14" fill="#ffffff" stroke="#cbd5e1" strokeWidth="2" />
              <text x="184" y="22" textAnchor="middle" fontSize="12" fontWeight="800" fill="#0f766e">
                Illustrative Air Temperature Log (°C)
              </text>

              {DAYS_DATA.map((d, i) => {
                const ry = 54 + i * 48;
                const isLogged = Boolean(recorded[d.id]);
                const barLeft = 104 + ((d.minC - 10) / 30) * 210;
                const barRight = 104 + ((d.maxC - 10) / 30) * 210;
                return (
                  <g key={d.id} transform={`translate(0 ${ry})`}>
                    <text x="20" y="10" fontSize="12" fontWeight="700" fill={i === dayIdx ? '#0f766e' : '#334155'}>
                      {d.label} {isLogged ? '✓' : ''}
                    </text>
                    <line x1="104" y1="6" x2="314" y2="6" stroke="#e2e8f0" strokeWidth="8" strokeLinecap="round" />
                    {isLogged ? (
                      <g>
                        <line x1={barLeft} y1="6" x2={barRight} y2="6" stroke="#f97316" strokeWidth="10" strokeLinecap="round" />
                        <text x={barLeft - 8} y="10" textAnchor="end" fontSize="10.5" fontWeight="700" fill="#0284c7">
                          {d.minC}°
                        </text>
                        <text x={barRight + 8} y="10" textAnchor="start" fontSize="10.5" fontWeight="700" fill="#ea580c">
                          {d.maxC}°
                        </text>
                      </g>
                    ) : (
                      <text x="209" y="10" textAnchor="middle" fontSize="10.5" fill="#94a3b8">
                        Not entered yet
                      </text>
                    )}
                  </g>
                );
              })}
              <text x="184" y="192" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="#64748b">
                Blue = Min (Morning) · Orange = Max (Afternoon)
              </text>
            </g>
          </svg>
        ) : (
          <svg viewBox="0 0 640 245" className="h-[230px] w-full bg-slate-50 sm:h-[275px]">
            {seasonMode === 'roomVsWater' ? (
              <g>
                {/* Thermometer 1: Room Air */}
                <g transform="translate(185 26)">
                  <rect x="-56" y="-8" width="112" height="196" rx="12" fill="#ffffff" stroke="#cbd5e1" strokeWidth="2" />
                  <CalibratedThermometerSVG x={-6} y={24} height={124} minT={0} maxT={50} temp={26} majorStep={10} minorStep={5} />
                  <text x="0" y="176" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#0f766e">
                    Room Air: 26.0 °C
                  </text>
                </g>
                {/* Thermometer 2: Water in Beaker */}
                <g transform="translate(455 26)">
                  <path d="M -52 78 L -42 168 H 42 L 52 78" fill="#ffffff" stroke="#475569" strokeWidth="2.2" />
                  <path d="M -48 98 H 48 L 40 165 H -40 Z" fill="#bae6fd" opacity="0.78" />
                  <CalibratedThermometerSVG x={0} y={24} height={124} minT={0} maxT={50} temp={23.5} majorStep={10} minorStep={5} />
                  <text x="0" y="188" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#0284c7">
                    Water in Beaker: 23.5 °C
                  </text>
                </g>
              </g>
            ) : (
              <g transform="translate(320 124)">
                <rect x="-210" y="-92" width="420" height="184" rx="16" fill={seasonMode === 'summer' ? '#fff7ed' : '#eff6ff'} stroke="#cbd5e1" strokeWidth="2" />
                <circle cx="-110" cy="-16" r="38" fill={seasonMode === 'summer' ? '#facc15' : '#bfdbfe'} />
                <CalibratedThermometerSVG x={36} y={-64} height={124} minT={0} maxT={50} temp={seasonTemp} majorStep={10} minorStep={5} />
                <text x="128" y="-4" textAnchor="middle" fontSize="22" fontWeight="800" fill={seasonMode === 'summer' ? '#ea580c' : '#1d4ed8'}>
                  {seasonTemp} °C
                </text>
                <text x="128" y="22" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#475569">
                  {seasonMode === 'summer' ? 'Warm Summer Day' : 'Cool Winter Day'}
                </text>
              </g>
            )}
          </svg>
        )}
      </Scene>

      {tab === 'record' ? (
        <div className="flex flex-wrap justify-center gap-1.5">
          {DAYS_DATA.map((d, i) => (
            <Pill key={d.id} active={dayIdx === i} onClick={() => setDayIdx(i)}>
              {d.label}
            </Pill>
          ))}
          <Pill active={timeOfDay === 'morning'} onClick={() => setTimeOfDay((v) => (v === 'morning' ? 'afternoon' : 'morning'))}>
            {timeOfDay === 'morning' ? 'Morning (Min)' : 'Afternoon (Max)'}
          </Pill>
          <Pill active={Boolean(recorded[day.id])} onClick={() => setRecorded((p) => ({ ...p, [day.id]: true }))}>
            Enter {day.label}
          </Pill>
          <Pill active={compared} disabled={recordedCount < 2} onClick={() => setCompared(true)}>
            Compare Days
          </Pill>
        </div>
      ) : (
        <div className="flex flex-wrap justify-center gap-1.5">
          <Pill active={seasonMode === 'summer'} onClick={() => setSeasonMode('summer')}>
            Summer
          </Pill>
          <Pill active={seasonMode === 'winter'} onClick={() => setSeasonMode('winter')}>
            Winter
          </Pill>
          <Pill active={seasonMode === 'roomVsWater'} onClick={() => setSeasonMode('roomVsWater')}>
            Room Air vs Water
          </Pill>
        </div>
      )}
    </LabShell>
  );
}
