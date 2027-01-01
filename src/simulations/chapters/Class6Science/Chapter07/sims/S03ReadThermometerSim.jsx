import { useState } from 'react';
import { clamp } from './labHooks';
import { CalibratedThermometerSVG, LabShell, Pill, Scene, SliderRow } from './LabUI';

const WATER_TRUE_TEMP = 40;

const PLACEMENTS = {
  upright: { id: 'upright', label: 'Upright (in water)', shownTemp: 40.0, tx: 190, ty: 44, tilt: 0, error: null },
  bottom: { id: 'bottom', label: 'Touch bottom', shownTemp: 43.0, tx: 190, ty: 66, tilt: 0, error: 'Bulb touches hot beaker bottom!' },
  tilted: { id: 'tilted', label: 'Tilted against side', shownTemp: 39.0, tx: 170, ty: 48, tilt: -20, error: 'Thermometer is tilted & near wall!' },
  lifted: { id: 'lifted', label: 'Lift out in air', shownTemp: 28.0, tx: 190, ty: -14, tilt: 0, error: 'Removed from water — column drops!' },
};

export function S03ReadThermometerSim() {
  const [placementId, setPlacementId] = useState('upright');
  const [eyeOffset, setEyeOffset] = useState(2); // -3..+3 °C parallax offset (0 = level)
  const [divMode, setDivMode] = useState('1C'); // '1C' | '0.5C'
  const [recordedCorrect, setRecordedCorrect] = useState(false);
  const [identifiedError, setIdentifiedError] = useState(false);
  const [feedback, setFeedback] = useState(null);

  const place = PLACEMENTS[placementId];
  const eyeAligned = eyeOffset === 0;
  // Geometric collinear parallax: eye higher (>0) sights down-left across meniscus to a lower mark
  const apparentZoomTemp = clamp(Number((place.shownTemp - eyeOffset * 0.5).toFixed(1)), 20, 50);

  // Close-up scale range: 20 °C to 50 °C (height = 150 -> 5 px per 1 °C), thermometer placed at y=24 inside box
  const zoomHeight = 150;
  const colZoomY = 24 + ((50 - place.shownTemp) / 30) * zoomHeight;
  const eyeSvgY = colZoomY - eyeOffset * 12.5;
  const eyeSightEndY = colZoomY + eyeOffset * 2.5;

  function handleRecord() {
    if (place.error) {
      setFeedback(`Reading error! ${place.error} Place thermometer upright inside water.`);
      return;
    }
    if (!eyeAligned) {
      setFeedback(`Parallax error! Your eye sees ~${apparentZoomTemp} °C instead of ${WATER_TRUE_TEMP}.0 °C. Align Eye to 0.`);
      return;
    }
    setRecordedCorrect(true);
    setFeedback(`Correct! Recorded ${WATER_TRUE_TEMP}.0 °C while immersed upright at eye level.`);
  }

  function handleSpotError() {
    if (!place.error && eyeAligned) {
      setFeedback('Everything is aligned right now! Try touching bottom, lifting out, or tilting eye level to test an error.');
      return;
    }
    setIdentifiedError(true);
    setFeedback(
      place.error
        ? `Error spotted: ${place.error} Reading changes away from ${WATER_TRUE_TEMP}.0 °C.`
        : `Error spotted: Parallax viewing shifts apparent reading to ${apparentZoomTemp} °C!`
    );
  }

  const completed = recordedCorrect && identifiedError;

  return (
    <LabShell
      question="How do placement, eye level and scale affect a reading?"
      note={
        feedback ||
        'Keep bulb upright inside water and Eye at Level (0) to Record 40.0 °C; also test an improper placement or eye angle and spot the error.'
      }
      completed={completed}
    >
      <div className="flex flex-wrap justify-center gap-1.5">
        {Object.values(PLACEMENTS).map((p) => (
          <Pill key={p.id} active={placementId === p.id} onClick={() => { setPlacementId(p.id); setFeedback(null); }}>
            {p.label}
          </Pill>
        ))}
        <Pill active={false} onClick={() => setDivMode((d) => (d === '1C' ? '0.5C' : '1C'))}>
          Division: {divMode === '1C' ? '1 °C/div' : '0.5 °C/div'}
        </Pill>
      </div>

      <Scene>
        <svg viewBox="0 0 640 245" className="h-[230px] w-full bg-slate-50 sm:h-[275px]">
          {/* Left: Warm Water Beaker + Laboratory Thermometer */}
          <path d="M 118 96 L 130 220 H 250 L 262 96" fill="#ffffff" stroke="#475569" strokeWidth="2.5" />
          <path d="M 122 122 H 258 L 248 217 H 132 Z" fill="#bae6fd" opacity="0.72" />
          <text x="190" y="236" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0369a1">
            Warm Water ({WATER_TRUE_TEMP}.0 °C)
          </text>

          <CalibratedThermometerSVG
            x={place.tx}
            y={place.ty}
            height={146}
            minT={-10}
            maxT={110}
            temp={place.shownTemp}
            majorStep={30}
            minorStep={10}
            tiltDeg={place.tilt}
            showUnit={false}
          />

          {/* Right: Synchronized Zoomed Closeup (Fig. 7.4) */}
          <g transform="translate(365 20)">
            <rect x="0" y="0" width="248" height="205" rx="14" fill="#ffffff" stroke="#0f766e" strokeWidth="2" />
            <text x="124" y="18" textAnchor="middle" fontSize="11" fontWeight="800" fill="#0f766e">
              Closeup (20–50 °C · {divMode === '1C' ? '1 °C/div' : '0.5 °C/div'})
            </text>

            <CalibratedThermometerSVG
              x={84}
              y={24}
              height={zoomHeight}
              minT={20}
              maxT={50}
              temp={place.shownTemp}
              majorStep={10}
              minorStep={divMode === '1C' ? 1 : 0.5}
              labelSide="left"
              showUnit={false}
            />

            {/* Student Eye + Collinear Parallax Sightline */}
            <g transform={`translate(184 ${eyeSvgY})`}>
              <ellipse cx="0" cy="0" rx="15" ry="9" fill="#ffffff" stroke="#1e293b" strokeWidth="2" />
              <circle cx="-3" cy="0" r="4.5" fill={eyeAligned ? '#0f766e' : '#dc2626'} />
              <text x="20" y="4" fontSize="10.5" fontWeight="700" fill={eyeAligned ? '#0f766e' : '#dc2626'}>
                Eye
              </text>
            </g>

            <line
              x1="168"
              y1={eyeSvgY}
              x2="64"
              y2={eyeSightEndY}
              stroke={eyeAligned ? '#0f766e' : '#dc2626'}
              strokeWidth="2"
              strokeDasharray="4 3"
            />
            <circle cx="84" cy={colZoomY} r="3" fill={eyeAligned ? '#0f766e' : '#dc2626'} />
            <text x="150" y="190" textAnchor="middle" fontSize="11.5" fontWeight="800" fill={eyeAligned && !place.error ? '#0f766e' : '#dc2626'}>
              Sees: {apparentZoomTemp.toFixed(1)} °C
            </text>
          </g>
        </svg>
      </Scene>

      <div className="flex flex-col gap-2">
        <SliderRow
          label="Eye level"
          value={eyeOffset}
          min={-3}
          max={3}
          step={1}
          onChange={(v) => { setEyeOffset(v); setFeedback(null); }}
          displayValue={eyeOffset === 0 ? 'Level (0)' : `${eyeOffset > 0 ? '+' : ''}${eyeOffset} offset`}
        />
        <div className="flex flex-wrap justify-center gap-2">
          <Pill active={recordedCorrect} onClick={handleRecord}>
            Record Reading {recordedCorrect ? '✓' : ''}
          </Pill>
          <Pill active={identifiedError} onClick={handleSpotError}>
            Identify Error {identifiedError ? '✓' : ''}
          </Pill>
        </div>
      </div>
    </LabShell>
  );
}
