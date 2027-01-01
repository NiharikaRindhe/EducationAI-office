import { useState } from 'react';
import { CalibratedThermometerSVG, DigitalClinicalSVG, LabShell, Pill, Scene } from './LabUI';

const TARGETS = {
  body: { id: 'body', label: '1. Body (36.8 °C)', trueTemp: 36.8, valid: ['clinical', 'infrared'] },
  liquid: { id: 'liquid', label: '2. Hot Water (62 °C)', trueTemp: 62, valid: ['lab'] },
  air: { id: 'air', label: '3. Room Air (26 °C)', trueTemp: 26, valid: ['room', 'lab'] },
};

const THERMS = [
  { id: 'clinical', name: 'Digital Clinical (35–42 °C)' },
  { id: 'infrared', name: 'Infrared Non-contact' },
  { id: 'lab', name: 'Laboratory (−10–110 °C)' },
  { id: 'room', name: 'Room Thermometer (0–50 °C)' },
];

export function S02ThermometerChooserSim() {
  const [targetId, setTargetId] = useState('body');
  const [thermId, setThermId] = useState('clinical');
  // Clinical hygiene state machine: 'dirty' -> 'washed_reset' -> 'measured' -> 'cleaned_stored'
  const [clinicalStep, setClinicalStep] = useState('dirty');
  const [bodySite, setBodySite] = useState('oral'); // 'oral' | 'armpit'
  const [didBody, setDidBody] = useState(false);
  const [didLiquid, setDidLiquid] = useState(false);

  const target = TARGETS[targetId];
  const isSuitable = target.valid.includes(thermId);
  const bodyReading = bodySite === 'oral' ? 36.8 : 36.3;

  function pickThermometer(id) {
    setThermId(id);
    if (targetId === 'body' && id === 'infrared') {
      setDidBody(true);
    }
    if (targetId === 'liquid' && id === 'lab') {
      setDidLiquid(true);
    }
  }

  function advanceClinical() {
    if (clinicalStep === 'dirty') setClinicalStep('washed_reset');
    else if (clinicalStep === 'washed_reset') {
      setClinicalStep('measured');
      setDidBody(true);
    } else if (clinicalStep === 'measured') setClinicalStep('cleaned_stored');
    else setClinicalStep('washed_reset');
  }

  const completed = didBody && didLiquid;

  const warningText =
    !isSuitable && thermId === 'clinical' && targetId === 'liquid'
      ? 'Never put a clinical thermometer in hot water — its range is only 35 °C to 42 °C!'
      : !isSuitable && thermId === 'lab' && targetId === 'body'
        ? 'Laboratory thermometers have no clinical safety tip and the liquid column drops once removed from the body.'
        : !isSuitable
          ? 'Choose a thermometer designed for this target and temperature range.'
          : null;

  const noteText =
    warningText ||
    (targetId === 'body'
      ? thermId === 'infrared'
        ? 'Non-contact infrared thermometer reads body temperature from a short distance without touching (36.8 °C example).'
        : clinicalStep === 'dirty'
          ? 'Step 1: Wash the tip with soap & water (keep LCD dry!) and press Reset before placing under the tongue.'
          : clinicalStep === 'washed_reset'
            ? 'Clean & reset (--- °C). Now place tip gently under the tongue (or armpit) to measure.'
            : clinicalStep === 'measured'
              ? `Example body reading (${bodySite}): ${bodyReading.toFixed(1)} °C (${bodySite === 'armpit' ? '~0.5–1 °C lower than oral' : 'normal adult avg ~37.0 °C'}). Wash tip before storing!`
              : 'Tip washed and dried cleanly! Hygienic cycle complete.'
      : targetId === 'liquid'
        ? 'Laboratory thermometer (−10 °C to 110 °C) measures warm/hot liquids safely while immersed (62.0 °C example).'
        : 'Room thermometer hung on a wall shows approximate air temperature (26.0 °C example).');

  return (
    <LabShell question="Which thermometer is used for the body, air or a liquid?" note={noteText} completed={completed}>
      <div className="flex flex-wrap justify-center gap-1.5">
        {Object.values(TARGETS).map((tg) => (
          <Pill key={tg.id} active={targetId === tg.id} onClick={() => setTargetId(tg.id)}>
            {tg.label}
            {tg.id === 'body' && didBody ? ' ✓' : tg.id === 'liquid' && didLiquid ? ' ✓' : ''}
          </Pill>
        ))}
      </div>

      <Scene>
        <svg viewBox="0 0 640 235" className="h-[220px] w-full bg-slate-50 sm:h-[260px]">
          {/* Target Environment */}
          {targetId === 'body' && (
            <g transform="translate(175 120)">
              <circle cx="0" cy="-24" r="34" fill="#fde68a" stroke="#b45309" strokeWidth="2" />
              <circle cx="-12" cy="-30" r="3.5" fill="#1e293b" />
              <circle cx="12" cy="-30" r="3.5" fill="#1e293b" />
              <path d="M -10 -12 Q 0 -6 10 -12" fill="none" stroke="#9a3412" strokeWidth="2.2" />
              <path d="M -44 58 C -40 22 40 22 44 58 Z" fill="#0d9488" stroke="#115e59" strokeWidth="2" />
              <text y="78" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#334155">
                Virtual Student ({bodySite === 'oral' ? 'Under tongue' : 'Armpit'})
              </text>
            </g>
          )}

          {targetId === 'liquid' && (
            <g transform="translate(190 130)">
              <path d="M -64 -58 L -54 64 H 54 L 64 -58" fill="#ffffff" stroke="#475569" strokeWidth="2.5" />
              <path d="M -60 -24 H 60 L 52 61 H -52 Z" fill="#bae6fd" opacity="0.78" />
              <path d="M -22 -64 Q -18 -76 -22 -86 M 18 -64 Q 22 -76 18 -86" fill="none" stroke="#94a3b8" strokeWidth="2" />
              <text y="82" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#0369a1">
                Hot Water (62.0 °C example)
              </text>
            </g>
          )}

          {targetId === 'air' && (
            <g transform="translate(190 120)">
              <rect x="-78" y="-64" width="156" height="128" rx="10" fill="#ffffff" stroke="#94a3b8" strokeWidth="2" />
              <rect x="-66" y="-52" width="132" height="72" rx="6" fill="#e0f2fe" />
              <circle cx="38" cy="-30" r="14" fill="#facc15" />
              <text y="46" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#475569">
                Classroom Wall (26 °C example)
              </text>
            </g>
          )}

          {/* Selected Instrument Visual */}
          {thermId === 'clinical' && (
            <g>
              <DigitalClinicalSVG
                x={targetId === 'body' && clinicalStep === 'measured' ? 286 : 440}
                y={124}
                display={
                  !isSuitable
                    ? 'ERR >42°'
                    : clinicalStep === 'measured'
                      ? `${bodyReading.toFixed(1)} °C`
                      : '--- °C'
                }
                wet={clinicalStep === 'washed_reset' || clinicalStep === 'cleaned_stored'}
                warn={!isSuitable}
                rotateDeg={targetId === 'body' && clinicalStep === 'measured' ? -12 : 0}
              />
              {targetId === 'body' && (
                <text x="440" y="168" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0f766e">
                  {clinicalStep === 'dirty'
                    ? 'Needs wash & reset'
                    : clinicalStep === 'washed_reset'
                      ? 'Tip washed · LCD dry · Reset'
                      : clinicalStep === 'measured'
                        ? 'Beep! Read before cleaning'
                        : 'Cleaned & dried safely'}
                </text>
              )}
            </g>
          )}

          {thermId === 'infrared' && (
            <g transform="translate(410 112)">
              {/* Handheld IR Gun */}
              <path d="M -52 -16 H 18 V 12 H -26 L -34 52 H -54 L -48 12 H -52 Z" fill="#f8fafc" stroke="#334155" strokeWidth="2" />
              <rect x="-24" y="-8" width="34" height="14" rx="2" fill="#d1fae5" stroke="#0f766e" strokeWidth="1.2" />
              <text x="-7" y="2" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#065f46">
                {targetId === 'body' ? '36.8°C' : `${target.trueTemp}°C`}
              </text>
              {targetId === 'body' && (
                <line x1="-54" y1="-2" x2="-195" y2="-16" stroke="#ef4444" strokeWidth="2" strokeDasharray="5 4" />
              )}
              <text x="-10" y="76" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0f766e">
                Infrared Non-contact
              </text>
            </g>
          )}

          {(thermId === 'lab' || thermId === 'room') && (
            <CalibratedThermometerSVG
              x={thermId === 'lab' && targetId === 'liquid' ? 190 : 440}
              y={34}
              height={138}
              minT={thermId === 'lab' ? -10 : 0}
              maxT={thermId === 'lab' ? 110 : 50}
              temp={target.trueTemp}
              majorStep={thermId === 'lab' ? 20 : 10}
              minorStep={thermId === 'lab' ? 5 : 2}
              outOfRange={!isSuitable}
            />
          )}
        </svg>
      </Scene>

      <div className="flex flex-wrap justify-center gap-1.5">
        {THERMS.map((th) => (
          <Pill key={th.id} active={thermId === th.id} onClick={() => pickThermometer(th.id)}>
            {th.name}
          </Pill>
        ))}
      </div>

      {targetId === 'body' && thermId === 'clinical' && (
        <div className="flex flex-wrap justify-center gap-1.5">
          <Pill active={false} onClick={advanceClinical}>
            {clinicalStep === 'dirty'
              ? '1. Wash Tip & Reset'
              : clinicalStep === 'washed_reset'
                ? '2. Measure Body'
                : clinicalStep === 'measured'
                  ? '3. Wash & Dry'
                  : 'Re-test Body'}
          </Pill>
          <Pill active={bodySite === 'oral'} onClick={() => setBodySite((s) => (s === 'oral' ? 'armpit' : 'oral'))}>
            Site: {bodySite === 'oral' ? 'Oral (36.8 °C)' : 'Armpit (36.3 °C)'}
          </Pill>
        </div>
      )}
    </LabShell>
  );
}
