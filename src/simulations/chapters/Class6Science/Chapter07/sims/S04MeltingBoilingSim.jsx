import { useState } from 'react';
import { useTick } from './labHooks';
import { CalibratedThermometerSVG, LabShell, Pill, Scene, SliderRow } from './LabUI';

export function S04MeltingBoilingSim() {
  const t = useTick(true);
  const [setup, setSetup] = useState('ice'); // 'ice' | 'sea' | 'hill'
  const [progress, setProgress] = useState(40); // 0..100 heating/melting progress
  const [doneIce, setDoneIce] = useState(false);
  const [doneBoil, setDoneBoil] = useState(false);
  const [doneHill, setDoneHill] = useState(false);

  // Physics models:
  // Ice bath stays constant at 0 °C while melting (0..99% melted).
  const iceTemp = 0;
  // Sea level water warms 25 -> 100 °C (from 0..60%), then stays constant at 100 °C while boiling!
  const seaTemp = progress >= 60 ? 100 : Math.round(25 + (progress / 60) * 75);
  // Shillong / Hill station example boils lower (~98.0 °C, NCERT Table 7.2: 97.8–98.1 °C)
  const hillTemp = progress >= 60 ? 98.0 : Number((25 + (progress / 60) * 73).toFixed(1));

  const tempC = setup === 'ice' ? iceTemp : setup === 'sea' ? seaTemp : hillTemp;
  const isBoiling = setup !== 'ice' && progress >= 60;
  const iceCount = Math.max(1, Math.round(4 - (progress / 100) * 3));

  function handleRecord() {
    if (setup === 'ice') setDoneIce(true);
    else if (setup === 'sea' && isBoiling) setDoneBoil(true);
    else if (setup === 'hill' && isBoiling) setDoneHill(true);
  }

  const completed = doneIce && doneBoil && doneHill;

  const noteText =
    setup === 'ice'
      ? `Melting ice-water mixture stays steady at 0.0 °C as ice melts (${progress}% melted, illustrative reading).`
      : setup === 'sea'
        ? isBoiling
          ? 'Boiling at sea level! Temperature holds constant at 100.0 °C even with continued heating (illustrative).'
          : `Heating water toward boiling point (${seaTemp} °C). Push heating to 60%+ to observe boiling.`
        : isBoiling
          ? 'Shillong (hill station) example boils near 98.0 °C (Table 7.2: 97.8–98.1 °C) due to lower air pressure!'
          : `Heating in Shillong (${hillTemp} °C). Heat to 60%+ to compare altitude boiling point.`;

  return (
    <LabShell question="What temperatures mark melting ice and boiling water?" note={noteText} completed={completed}>
      <div className="flex flex-wrap justify-center gap-1.5">
        <Pill active={setup === 'ice'} onClick={() => setSetup('ice')}>
          Melting Ice {doneIce ? '✓' : ''}
        </Pill>
        <Pill active={setup === 'sea'} onClick={() => setSetup('sea')}>
          Boiling (Sea Level) {doneBoil ? '✓' : ''}
        </Pill>
        <Pill active={setup === 'hill'} onClick={() => setSetup('hill')}>
          Hill Station (Shillong) {doneHill ? '✓' : ''}
        </Pill>
      </div>

      <Scene>
        <svg viewBox="0 0 640 245" className="h-[230px] w-full bg-slate-50 sm:h-[275px]">
          {/* Altitude / Pressure badge */}
          <text x="128" y="34" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#0f766e">
            {setup === 'ice' ? 'Crushed Ice Bath' : setup === 'sea' ? 'Sea Level (Standard Pressure)' : 'High Altitude (Lower Pressure)'}
          </text>

          {/* Beaker */}
          <path d="M 248 92 L 260 202 H 380 L 392 92" fill="#ffffff" stroke="#475569" strokeWidth="2.5" />
          <path d="M 252 120 H 388 L 378 199 H 262 Z" fill="#bae6fd" opacity="0.72" />

          {/* Ice cubes vs Boiling bubbles + Burner */}
          {setup === 'ice' ? (
            <g>
              {Array.from({ length: iceCount }, (_, i) => (
                <rect
                  key={i}
                  x={272 + i * 24}
                  y={124 + (i % 2) * 14}
                  width="18"
                  height="18"
                  rx="3"
                  fill="#ffffff"
                  stroke="#60a5fa"
                  strokeWidth="1.5"
                />
              ))}
            </g>
          ) : (
            <g>
              {/* Burner flame */}
              <rect x="292" y="218" width="56" height="14" rx="3" fill="#475569" />
              <path
                d={`M 308 218 Q 320 ${progress > 10 ? 196 - (progress / 100) * 8 : 212} 332 218 Z`}
                fill="#f97316"
              />
              {/* Steam & Boiling bubbles */}
              {isBoiling &&
                [0, 1, 2, 3, 4].map((b) => (
                  <circle
                    key={b}
                    cx={278 + b * 20 + Math.sin(t * 5 + b) * 3}
                    cy={192 - ((t * 52 + b * 15) % 66)}
                    r={4}
                    fill="#ffffff"
                    stroke="#0284c7"
                    strokeWidth="1.2"
                  />
                ))}
            </g>
          )}

          {/* Synchronized Lab Thermometer */}
          <CalibratedThermometerSVG
            x={320}
            y={22}
            height={146}
            minT={-10}
            maxT={110}
            temp={tempC}
            majorStep={20}
            minorStep={10}
          />

          {/* Live Readout Box */}
          <g transform="translate(462 96)">
            <rect x="0" y="0" width="144" height="72" rx="12" fill="#ffffff" stroke="#0f766e" strokeWidth="2" />
            <text x="72" y="24" textAnchor="middle" fontSize="11" fontWeight="700" fill="#64748b">
              Thermometer Reading
            </text>
            <text x="72" y="54" textAnchor="middle" fontSize="22" fontWeight="800" fill="#0f766e">
              {tempC.toFixed(1)} °C
            </text>
          </g>
        </svg>
      </Scene>

      <div className="flex flex-col gap-2">
        <SliderRow
          label={setup === 'ice' ? 'Melt progress' : 'Heat / Boil'}
          value={progress}
          min={0}
          max={100}
          onChange={setProgress}
          displayValue={`${tempC.toFixed(1)} °C`}
        />
        <div className="flex justify-center">
          <Pill
            active={setup === 'ice' ? doneIce : setup === 'sea' ? doneBoil : doneHill}
            disabled={setup !== 'ice' && !isBoiling}
            onClick={handleRecord}
          >
            {setup === 'ice'
              ? `Record Melting (${iceTemp}.0 °C)`
              : setup === 'sea'
                ? `Record Boiling (${seaTemp}.0 °C)`
                : `Note Hill Boiling (${hillTemp.toFixed(1)} °C)`}
          </Pill>
        </div>
      </div>
    </LabShell>
  );
}
