import { useState } from 'react';
import { CalibratedThermometerSVG, DigitalClinicalSVG, LabShell, Pill, Scene, SliderRow } from './LabUI';

const THERM_TYPES = {
  clinical: { id: 'clinical', label: 'Clinical (35–42 °C)', minT: 35, maxT: 42 },
  room: { id: 'room', label: 'Room (0–50 °C)', minT: 0, maxT: 50 },
  lab: { id: 'lab', label: 'Laboratory (−10–110 °C)', minT: -10, maxT: 110 },
};

export function S06CelsiusScaleRangeSim() {
  const [thermId, setThermId] = useState('lab');
  const [tempC, setTempC] = useState(37);
  const [markedIce, setMarkedIce] = useState(false);
  const [markedSteam, setMarkedSteam] = useState(false);
  const [checkedBodyRange, setCheckedBodyRange] = useState(false);
  const [checkedSteamRange, setCheckedSteamRange] = useState(false);

  const therm = THERM_TYPES[thermId];
  const inRange = tempC >= therm.minT && tempC <= therm.maxT;
  const approxF = (tempC * 1.8 + 32).toFixed(1);

  function markIce() {
    setTempC(0);
    setMarkedIce(true);
    if (thermId === 'lab') setCheckedSteamRange(true);
  }

  function markSteam() {
    setTempC(100);
    setMarkedSteam(true);
    if (thermId === 'lab') setCheckedSteamRange(true);
  }

  function switchTherm(id) {
    setThermId(id);
    if (id === 'clinical' && tempC >= 35 && tempC <= 42) setCheckedBodyRange(true);
    if (id === 'lab' && (tempC === 0 || tempC === 100)) setCheckedSteamRange(true);
  }

  function handleSlider(val) {
    setTempC(val);
    if (thermId === 'clinical' && val >= 35 && val <= 42) setCheckedBodyRange(true);
    if (thermId === 'lab' && (val <= 0 || val >= 100)) setCheckedSteamRange(true);
  }

  const completed = markedIce && markedSteam && checkedBodyRange && checkedSteamRange;

  const noteText = !inRange
    ? `OUT OF RANGE! ${therm.label} cannot measure ${tempC} °C — switch to Laboratory (−10 to 110 °C). (Note: 0 K = −273.15 °C is absolute zero.)`
    : `Celsius scale: ${tempC} °C (reference: ${approxF} °F). Ice point = 0 °C · Steam point = 100 °C. SI unit is kelvin (K).`;

  return (
    <LabShell
      question="What do the Celsius marks mean, and what range can a thermometer measure?"
      note={noteText}
      completed={completed}
    >
      <div className="flex flex-wrap justify-center gap-1.5">
        {Object.values(THERM_TYPES).map((th) => (
          <Pill key={th.id} active={thermId === th.id} onClick={() => switchTherm(th.id)}>
            {th.label}
          </Pill>
        ))}
      </div>

      <Scene>
        <svg viewBox="0 0 640 245" className="h-[230px] w-full bg-slate-50 sm:h-[275px]">
          {/* Active Thermometer */}
          {thermId === 'clinical' ? (
            <g transform="translate(215 118)">
              <DigitalClinicalSVG
                x={0}
                y={0}
                display={inRange ? `${tempC.toFixed(1)} °C` : tempC < 35 ? 'Lo <35°' : 'Hi >42°'}
                warn={!inRange}
              />
              <text x="0" y="42" textAnchor="middle" fontSize="11.5" fontWeight="700" fill={inRange ? '#0f766e' : '#dc2626'}>
                Clinical Range: 35 °C to 42 °C
              </text>
            </g>
          ) : (
            <CalibratedThermometerSVG
              x={210}
              y={32}
              height={156}
              minT={therm.minT}
              maxT={therm.maxT}
              temp={tempC}
              majorStep={thermId === 'lab' ? 20 : 10}
              minorStep={thermId === 'lab' ? 5 : 2}
              outOfRange={!inRange}
            />
          )}

          {/* Reference Benchmarks + Fahrenheit Comparison Panel */}
          <g transform="translate(365 24)">
            <rect x="0" y="0" width="246" height="196" rx="14" fill="#ffffff" stroke="#cbd5e1" strokeWidth="2" />
            <text x="123" y="24" textAnchor="middle" fontSize="12" fontWeight="800" fill="#0f766e">
              Celsius Benchmarks
            </text>

            {[
              { c: 100, label: 'Boiling Water (Steam point)', f: '212.0 °F', ok: markedSteam },
              { c: 37, label: 'Normal Human Body', f: '98.6 °F', ok: checkedBodyRange },
              { c: 0, label: 'Melting Ice (Ice point)', f: '32.0 °F', ok: markedIce },
            ].map((bm, i) => (
              <g key={bm.c} transform={`translate(16 ${46 + i * 44})`}>
                <rect
                  x="0"
                  y="0"
                  width="214"
                  height="34"
                  rx="8"
                  fill={Math.abs(tempC - bm.c) < 0.6 ? '#ccfbf1' : '#f8fafc'}
                  stroke={bm.ok ? '#0f766e' : '#e2e8f0'}
                  strokeWidth="1.5"
                />
                <text x="10" y="15" fontSize="11" fontWeight="800" fill="#1e293b">
                  {bm.c} °C · {bm.label} {bm.ok ? '✓' : ''}
                </text>
                <text x="10" y="28" fontSize="10" fontWeight="600" fill="#64748b">
                  Fahrenheit mark: {bm.f}
                </text>
              </g>
            ))}

            <text x="123" y="186" textAnchor="middle" fontSize="10" fontWeight="700" fill={!inRange ? '#dc2626' : '#0f766e'}>
              {!inRange ? 'Out of thermometer range!' : `Reading: ${tempC} °C (${approxF} °F)`}
            </text>
          </g>
        </svg>
      </Scene>

      <div className="flex flex-col gap-2">
        <SliderRow
          label="Set value"
          value={tempC}
          min={-20}
          max={120}
          step={1}
          onChange={handleSlider}
          displayValue={`${tempC} °C`}
        />
        <div className="flex flex-wrap justify-center gap-1.5">
          <Pill active={markedIce} onClick={markIce}>
            Mark Ice Point (0 °C) {markedIce ? '✓' : ''}
          </Pill>
          <Pill
            active={checkedBodyRange && tempC === 37}
            onClick={() => {
              setTempC(37);
              setThermId('clinical');
              setCheckedBodyRange(true);
            }}
          >
            Test Body (37 °C · Clinical) {checkedBodyRange ? '✓' : ''}
          </Pill>
          <Pill active={markedSteam} onClick={markSteam}>
            Mark Steam Point (100 °C) {markedSteam ? '✓' : ''}
          </Pill>
        </div>
      </div>
    </LabShell>
  );
}
