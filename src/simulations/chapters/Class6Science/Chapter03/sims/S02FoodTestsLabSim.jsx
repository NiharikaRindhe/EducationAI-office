import { useId, useState } from 'react';
import { LabDefs, LabShell, Pill, Scene } from '../../Chapter09/sims/LabUI';
import { useTick } from '../../Chapter09/sims/labHooks';

const STARCH_SAMPLES = [
  { id: 'potato', label: 'Potato', positive: true, tint: '#fef9c3', desc: 'Starch-rich tuber' },
  { id: 'rice', label: 'Boiled Rice', positive: true, tint: '#f8fafc', desc: 'Starchy grain' },
  { id: 'bread', label: 'Bread', positive: true, tint: '#fef3c7', desc: 'Wheat starch' },
  { id: 'oil', label: 'Oil Drop', positive: false, tint: '#fef08a', desc: 'Fat — no starch' },
  { id: 'salt', label: 'Salt Water', positive: false, tint: '#e0f2fe', desc: 'Mineral — no starch' },
];

const FAT_SAMPLES = [
  { id: 'peanuts', label: 'Peanuts', positive: true, chipColor: '#d97706', desc: 'Crushed oilseeds' },
  { id: 'butter', label: 'Butter', positive: true, chipColor: '#fde047', desc: 'Dairy fat' },
  { id: 'cucumber', label: 'Cucumber', positive: false, chipColor: '#86efac', desc: 'Mostly water' },
  { id: 'water', label: 'Water', positive: false, chipColor: '#7dd3fc', desc: 'Evaporates cleanly' },
];

const PROTEIN_SAMPLES = [
  { id: 'dal', label: 'Boiled Dal', positive: true, tint: '#fef3c7', desc: 'Protein-rich pulse' },
  { id: 'paneer', label: 'Paneer', positive: true, tint: '#f8fafc', desc: 'Milk protein' },
  { id: 'egg', label: 'Boiled Egg White', positive: true, tint: '#f1f5f9', desc: 'Albumin protein' },
  { id: 'sugar', label: 'Sugar Water', positive: false, tint: '#f8fafc', desc: 'Carbohydrate — no protein' },
];

function TestTube({ x, y, liquidColor, liquidOpacity = 0.88, label, sublabel, uid, hasResidue, residueColor }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      {/* Back glass rim */}
      <path
        d="M -22 -64 V 36 A 22 22 0 0 0 22 36 V -64 Z"
        fill={`url(#${uid}-glass)`}
        stroke="#475569"
        strokeWidth="2.4"
      />
      {/* Liquid fill */}
      <path
        d="M -19 -14 V 35 A 19 19 0 0 0 19 35 V -14 Z"
        fill={liquidColor}
        opacity={liquidOpacity}
      />
      {/* Liquid surface meniscus */}
      <ellipse cx="0" cy="-14" rx="19" ry="4.5" fill="#ffffff" opacity="0.35" />
      {/* Sample solid/paste at bottom */}
      {hasResidue && (
        <ellipse cx="0" cy="40" rx="13" ry="7" fill={residueColor} opacity="0.72" />
      )}
      {/* Specular highlight */}
      <line x1="-11" y1="-54" x2="-11" y2="30" stroke="#ffffff" strokeWidth="3.5" strokeLinecap="round" opacity="0.55" />
      {/* Top flared rim */}
      <ellipse cx="0" cy="-64" rx="24" ry="5.5" fill="#f8fafc" stroke="#475569" strokeWidth="2.2" />
      {/* Labels */}
      <text y="82" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#0f172a">
        {label}
      </text>
      {sublabel && (
        <text y="97" textAnchor="middle" fontSize="9.5" fontWeight="600" fill="#475569">
          {sublabel}
        </text>
      )}
    </g>
  );
}

export function S02FoodTestsLabSim() {
  const uid = useId();
  const t = useTick(true);
  const [testTab, setTestTab] = useState('starch'); // 'starch' | 'fat' | 'protein'

  // Starch test state
  const [starchSampleId, setStarchSampleId] = useState('potato');
  const [iodineAdded, setIodineAdded] = useState(false);

  // Fat test state (sequential 0 -> 1 -> 2 -> 3)
  const [fatSampleId, setFatSampleId] = useState('peanuts');
  const [fatStep, setFatStep] = useState(0); // 0=fresh, 1=pressed, 2=dried, 3=held to light

  // Protein test state (sequential 0 -> 1 -> 2 -> 3)
  const [proteinSampleId, setProteinSampleId] = useState('dal');
  const [proteinStep, setProteinStep] = useState(0); // 0=dry sample, 1=water, 2=CuSO4, 3=NaOH

  const [completedTests, setCompletedTests] = useState({});

  const starchSample = STARCH_SAMPLES.find((s) => s.id === starchSampleId) || STARCH_SAMPLES[0];
  const fatSample = FAT_SAMPLES.find((s) => s.id === fatSampleId) || FAT_SAMPLES[0];
  const proteinSample = PROTEIN_SAMPLES.find((s) => s.id === proteinSampleId) || PROTEIN_SAMPLES[0];

  function selectStarchSample(id) {
    setStarchSampleId(id);
    setIodineAdded(false);
  }

  function addIodine() {
    setIodineAdded(true);
    setCompletedTests((p) => ({ ...p, starch: true }));
  }

  function selectFatSample(id) {
    setFatSampleId(id);
    setFatStep(0);
  }

  function advanceFatStep(next) {
    setFatStep(next);
    if (next === 3) {
      setCompletedTests((p) => ({ ...p, fat: true }));
    }
  }

  function selectProteinSample(id) {
    setProteinSampleId(id);
    setProteinStep(0);
  }

  function advanceProteinStep(next) {
    setProteinStep(next);
    if (next === 3) {
      setCompletedTests((p) => ({ ...p, protein: true }));
    }
  }

  // Protein tube colour starts CLEAN/CLEAR — NEVER pre-brown!
  let proteinLiquid = '#f1f5f9';
  let proteinOpacity = 0.25;
  if (proteinStep === 1) {
    proteinLiquid = '#e0f2fe';
    proteinOpacity = 0.6;
  } else if (proteinStep === 2) {
    proteinLiquid = '#38bdf8';
    proteinOpacity = 0.78;
  } else if (proteinStep === 3) {
    proteinLiquid = proteinSample.positive ? '#6d28d9' : '#38bdf8';
    proteinOpacity = 0.92;
  }

  // Starch tube liquid starts clean/clear water — NEVER pre-brown!
  const starchLiquid = !iodineAdded
    ? starchSample.id === 'oil'
      ? '#fef08a'
      : '#e0f2fe'
    : starchSample.positive
      ? '#1e1b4b'
      : '#b45309';

  const completed = Boolean(completedTests.starch && completedTests.fat && completedTests.protein);

  const noteText =
    testTab === 'starch'
      ? iodineAdded
        ? starchSample.positive
          ? `${starchSample.label}: Dilute amber iodine turned deep blue-black — STARCH IS PRESENT!`
          : `${starchSample.label}: Stayed amber-brown (same as water control) — no starch detected.`
        : 'Pick a food sample, then tap “Add Iodine Drops” to compare it against the clean water control tube.'
      : testTab === 'fat'
        ? fatStep === 0
          ? 'Follow the 3 steps in order: Press on Paper → Dry → Hold to Light.'
          : fatStep === 1
            ? `Step 1 done: ${fatSample.label} left a wet-looking mark on the paper. Now dry it!`
            : fatStep === 2
              ? fatSample.positive
                ? 'Step 2 done: Oily patch did NOT evaporate! Now hold it up to the light.'
                : 'Step 2 done: Moisture evaporated completely! Hold to light to confirm.'
              : fatSample.positive
                ? `${fatSample.label}: Translucent glowing patch confirms FAT IS PRESENT!`
                : `${fatSample.label}: Paper is dry and opaque — NO fat patch remained.`
        : proteinStep === 0
          ? 'Step-by-step biuret test: 1. Add Water → 2. Add Blue CuSO₄ → 3. Add Colourless NaOH.'
          : proteinStep === 1
            ? 'Clear water added to form a pale suspension. Next add sky-blue CuSO₄ drops.'
            : proteinStep === 2
              ? 'Blue CuSO₄ mixed in! Now add colourless NaOH (caustic soda) drops.'
              : proteinSample.positive
                ? `${proteinSample.label}: Turned rich VIOLET — PROTEIN IS PRESENT!`
                : `${proteinSample.label}: Remained sky-blue (like the water control) — no protein detected.`;

  return (
    <LabShell
      question="How can simple tests reveal starch, fats, and proteins in our food?"
      note={noteText}
      completed={completed}
    >
      <div className="flex flex-wrap justify-center gap-1.5">
        <Pill active={testTab === 'starch'} onClick={() => setTestTab('starch')}>
          Starch (Iodine) {completedTests.starch ? '✓' : ''}
        </Pill>
        <Pill active={testTab === 'fat'} onClick={() => setTestTab('fat')}>
          Fat (Paper Test) {completedTests.fat ? '✓' : ''}
        </Pill>
        <Pill active={testTab === 'protein'} onClick={() => setTestTab('protein')}>
          Protein (CuSO₄ + NaOH) {completedTests.protein ? '✓' : ''}
        </Pill>
      </div>

      <Scene>
        {/* 1. STARCH — IODINE TEST */}
        {testTab === 'starch' && (
          <svg viewBox="0 0 640 320" className="h-[270px] w-full sm:h-[310px]">
            <LabDefs prefix={uid} />
            <rect width="640" height="320" fill="#f8fafc" />
            {/* Lab bench */}
            <rect x="0" y="230" width="640" height="90" fill="#e2e8f0" />
            <line x1="0" y1="230" x2="640" y2="230" stroke="#94a3b8" strokeWidth="2" />

            {/* Wooden test tube rack */}
            <rect x="148" y="182" width="344" height="12" rx="3" fill="#b45309" stroke="#78350f" strokeWidth="1.5" />
            <rect x="148" y="226" width="344" height="14" rx="3" fill="#92400e" stroke="#78350f" strokeWidth="1.5" />
            <rect x="160" y="192" width="12" height="36" fill="#92400e" />
            <rect x="468" y="192" width="12" height="36" fill="#92400e" />

            {/* Amber Iodine Dropper hovering above Sample Tube */}
            <g transform="translate(245 64)">
              <rect x="-10" y="-44" width="20" height="22" rx="8" fill="#dc2626" stroke="#7f1d1d" strokeWidth="1.5" />
              <path d="M -8 -22 H 8 L 3 22 H -3 Z" fill={`url(#${uid}-glass)`} stroke="#475569" strokeWidth="1.8" />
              <path d="M -6 -10 H 6 L 2.5 18 H -2.5 Z" fill="#b45309" opacity="0.88" />
              <text x="68" y="-12" fontSize="11" fontWeight="800" fill="#92400e">
                Dilute Iodine
              </text>
              <text x="68" y="3" fontSize="9.5" fontWeight="600" fill="#64748b">
                (Amber-brown reagent)
              </text>
              {iodineAdded &&
                [0, 1].map((d) => (
                  <circle
                    key={d}
                    cx="0"
                    cy={26 + ((t * 58 + d * 24) % 44)}
                    r="3.8"
                    fill="#b45309"
                  />
                ))}
            </g>

            {/* Sample Tube */}
            <TestTube
              x={245}
              y={170}
              liquidColor={starchLiquid}
              liquidOpacity={iodineAdded ? 0.92 : 0.62}
              label={`Sample: ${starchSample.label}`}
              sublabel={iodineAdded ? (starchSample.positive ? 'Blue-Black ✓' : 'Amber-Brown (No starch)') : 'Clear starting sample'}
              uid={uid}
              hasResidue={starchSample.id !== 'salt' && starchSample.id !== 'oil'}
              residueColor={iodineAdded && starchSample.positive ? '#0f172a' : starchSample.tint}
            />

            {/* Water Control Tube */}
            <TestTube
              x={405}
              y={170}
              liquidColor={iodineAdded ? '#d97706' : '#e0f2fe'}
              liquidOpacity={iodineAdded ? 0.58 : 0.48}
              label="Control: Water"
              sublabel={iodineAdded ? 'Stays amber-brown' : 'Reference tube'}
              uid={uid}
            />

            {/* Result badge */}
            {iodineAdded && (
              <g transform="translate(320 296)">
                <rect x="-150" y="-14" width="300" height="28" rx="14" fill={starchSample.positive ? '#1e1b4b' : '#fef3c7'} stroke={starchSample.positive ? '#4338ca' : '#d97706'} strokeWidth="1.6" />
                <text y="4" textAnchor="middle" fontSize="11.5" fontWeight="800" fill={starchSample.positive ? '#ffffff' : '#92400e'}>
                  {starchSample.positive ? 'POSITIVE: Blue-black confirms Starch!' : 'NEGATIVE: No starch present'}
                </text>
              </g>
            )}
          </svg>
        )}

        {/* 2. FAT — PAPER TEST */}
        {testTab === 'fat' && (
          <svg viewBox="0 0 640 320" className="h-[270px] w-full sm:h-[310px]">
            <LabDefs prefix={uid} />
            <rect width="640" height="320" fill={fatStep === 3 ? '#fef9c3' : '#f8fafc'} />

            {/* Sun / Light backdrop on step 3 */}
            {fatStep === 3 && (
              <g transform="translate(320 144)">
                <circle r="118" fill="#fde047" opacity={0.35 + 0.08 * Math.sin(t * 4)} />
                <circle r="76" fill="#fef08a" opacity="0.65" />
                <text x="0" y="-114" textAnchor="middle" fontSize="11" fontWeight="800" fill="#a16207">
                  Light Shining Through Paper
                </text>
              </g>
            )}

            {/* Filter Paper Sheet */}
            <g transform="translate(320 150)">
              <rect
                x="-116"
                y="-86"
                width="232"
                height="172"
                rx="6"
                fill={fatStep === 3 ? '#f5efe2' : '#fffdf7'}
                stroke="#a8a29e"
                strokeWidth="2.2"
              />
              {/* Paper grain subtle lines */}
              <line x1="-102" y1="-64" x2="102" y2="-64" stroke="#e7e5e4" strokeWidth="1" />
              <line x1="-102" y1="64" x2="102" y2="64" stroke="#e7e5e4" strokeWidth="1" />

              {/* Sample placed before pressing */}
              {fatStep === 0 && (
                <g>
                  <circle cx="0" cy="-4" r="26" fill={fatSample.chipColor} stroke="#78716c" strokeWidth="1.8" />
                  <text y="44" textAnchor="middle" fontSize="12" fontWeight="800" fill="#334155">
                    {fatSample.label}
                  </text>
                  <text y="60" textAnchor="middle" fontSize="9.5" fontWeight="600" fill="#64748b">
                    Click “1. Press on Paper”
                  </text>
                </g>
              )}

              {/* Step 1: Wet patch */}
              {fatStep === 1 && (
                <g>
                  <ellipse cx="0" cy="0" rx="44" ry="34" fill="#d6d3d1" opacity="0.72" />
                  <ellipse cx="-6" cy="-4" rx="26" ry="18" fill="#a8a29e" opacity="0.45" />
                  <text y="58" textAnchor="middle" fontSize="11" fontWeight="700" fill="#475569">
                    Wet mark from {fatSample.label}
                  </text>
                </g>
              )}

              {/* Step 2: Drying breeze */}
              {fatStep === 2 && (
                <g>
                  {fatSample.positive ? (
                    <ellipse cx="0" cy="0" rx="42" ry="32" fill="#d6d3d1" opacity="0.62" />
                  ) : (
                    <text y="-2" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#64748b">
                      (Water evaporated!)
                    </text>
                  )}
                  {[-18, 0, 18].map((by, i) => (
                    <path
                      key={i}
                      d={`M ${-92 + ((t * 50 + i * 28) % 140)} ${by} Q ${-68 + ((t * 50 + i * 28) % 140)} ${by - 8} ${-48 + ((t * 50 + i * 28) % 140)} ${by}`}
                      stroke="#0ea5e9"
                      strokeWidth="2.2"
                      fill="none"
                      strokeLinecap="round"
                      opacity="0.7"
                    />
                  ))}
                  <text y="58" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0369a1">
                    {fatSample.positive ? 'Oily patch stayed after drying!' : 'Paper is completely dry'}
                  </text>
                </g>
              )}

              {/* Step 3: Hold to light */}
              {fatStep === 3 && (
                <g>
                  {fatSample.positive ? (
                    <>
                      <ellipse cx="0" cy="0" rx="46" ry="36" fill="#fef08a" opacity="0.95" stroke="#eab308" strokeWidth="2" />
                      <ellipse cx="0" cy="0" rx="30" ry="22" fill="#ffffff" opacity="0.55" />
                      <text y="58" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#854d0e">
                        Translucent oily patch glows!
                      </text>
                    </>
                  ) : (
                    <>
                      <rect x="-86" y="-44" width="172" height="88" fill="#e7e5e4" opacity="0.65" rx="6" />
                      <text y="4" textAnchor="middle" fontSize="12" fontWeight="700" fill="#475569">
                        No translucent patch
                      </text>
                      <text y="58" textAnchor="middle" fontSize="11" fontWeight="700" fill="#475569">
                        Light blocked evenly (Opaque)
                      </text>
                    </>
                  )}
                </g>
              )}
            </g>

            {/* Step progress indicator badges */}
            <g transform="translate(320 286)">
              {['1. Press', '2. Dry', '3. Light'].map((lbl, idx) => {
                const stepNum = idx + 1;
                const done = fatStep >= stepNum;
                const cx = (idx - 1) * 116;
                return (
                  <g key={lbl} transform={`translate(${cx} 0)`}>
                    <rect x="-46" y="-13" width="92" height="26" rx="13" fill={done ? '#0f766e' : '#e2e8f0'} />
                    <text y="4" textAnchor="middle" fontSize="10.5" fontWeight="800" fill={done ? '#ffffff' : '#64748b'}>
                      {lbl} {done ? '✓' : ''}
                    </text>
                  </g>
                );
              })}
            </g>
          </svg>
        )}

        {/* 3. PROTEIN — CuSO4 + NaOH TEST */}
        {testTab === 'protein' && (
          <svg viewBox="0 0 640 320" className="h-[270px] w-full sm:h-[310px]">
            <LabDefs prefix={uid} />
            <rect width="640" height="320" fill="#f8fafc" />
            <rect x="0" y="230" width="640" height="90" fill="#e2e8f0" />
            <line x1="0" y1="230" x2="640" y2="230" stroke="#94a3b8" strokeWidth="2" />

            {/* Reagent Bottles on Left Shelf */}
            {[
              { x: 64, label: 'H₂O', sub: 'Clear', color: '#e0f2fe', active: proteinStep === 1 },
              { x: 118, label: 'CuSO₄', sub: 'Blue', color: '#0284c7', active: proteinStep === 2 },
              { x: 172, label: 'NaOH', sub: 'Clear', color: '#f8fafc', active: proteinStep === 3 },
            ].map((b) => (
              <g key={b.label} transform={`translate(${b.x} 196)`}>
                <rect x="-18" y="-34" width="36" height="68" rx="6" fill={b.active ? '#f0fdfa' : '#ffffff'} stroke={b.active ? '#0f766e' : '#64748b'} strokeWidth={b.active ? 2.6 : 1.8} />
                <rect x="-14" y="-6" width="28" height="36" rx="3" fill={b.color} opacity="0.88" />
                <rect x="-8" y="-46" width="16" height="12" rx="2" fill="#475569" />
                <text y="-16" textAnchor="middle" fontSize="8.5" fontWeight="800" fill="#0f172a">
                  {b.label}
                </text>
                <text y="48" textAnchor="middle" fontSize="8.5" fontWeight="600" fill="#475569">
                  {b.sub}
                </text>
              </g>
            ))}

            {/* Test tube rack */}
            <rect x="234" y="182" width="360" height="12" rx="3" fill="#b45309" stroke="#78350f" strokeWidth="1.5" />
            <rect x="234" y="226" width="360" height="14" rx="3" fill="#92400e" stroke="#78350f" strokeWidth="1.5" />

            {/* Animated Dropper during active step */}
            {proteinStep >= 1 && (
              <g transform="translate(332 62)">
                <rect x="-9" y="-40" width="18" height="20" rx="7" fill="#0f766e" />
                <path d="M -7 -20 H 7 L 3 20 H -3 Z" fill={`url(#${uid}-glass)`} stroke="#475569" strokeWidth="1.6" />
                <path
                  d="M -5 -6 H 5 L 2 16 H -2 Z"
                  fill={proteinStep === 2 ? '#0284c7' : '#e0f2fe'}
                />
                <circle
                  cx="0"
                  cy={24 + ((t * 58) % 38)}
                  r="3.8"
                  fill={proteinStep === 2 ? '#0284c7' : '#cbd5e1'}
                />
              </g>
            )}

            {/* Sample Tube */}
            <TestTube
              x={332}
              y={170}
              liquidColor={proteinLiquid}
              liquidOpacity={proteinOpacity}
              label={`Sample: ${proteinSample.label}`}
              sublabel={
                proteinStep === 0
                  ? 'Clear starting sample'
                  : proteinStep === 1
                    ? '1. Water suspension'
                    : proteinStep === 2
                      ? '2. Blue CuSO₄ added'
                      : proteinSample.positive
                        ? 'VIOLET ✓ (Protein!)'
                        : 'Stays blue (No protein)'
              }
              uid={uid}
              hasResidue={proteinSample.id !== 'sugar'}
              residueColor={proteinStep === 3 && proteinSample.positive ? '#5b21b6' : proteinSample.tint}
            />

            {/* Control Tube (Water + reagents) */}
            <TestTube
              x={498}
              y={170}
              liquidColor={proteinStep >= 2 ? '#38bdf8' : '#e0f2fe'}
              liquidOpacity={proteinStep >= 2 ? 0.72 : 0.42}
              label="Control: Water"
              sublabel={proteinStep === 3 ? 'Stays sky-blue' : 'Comparison tube'}
              uid={uid}
            />

            {proteinStep === 3 && (
              <g transform="translate(415 296)">
                <rect x="-152" y="-14" width="304" height="28" rx="14" fill={proteinSample.positive ? '#6d28d9' : '#e0f2fe'} stroke={proteinSample.positive ? '#4c1d95' : '#0284c7'} strokeWidth="1.6" />
                <text y="4" textAnchor="middle" fontSize="11.5" fontWeight="800" fill={proteinSample.positive ? '#ffffff' : '#0369a1'}>
                  {proteinSample.positive ? 'POSITIVE: Violet confirms Protein!' : 'NEGATIVE: Stayed blue (no protein)'}
                </text>
              </g>
            )}
          </svg>
        )}
      </Scene>

      {/* Controls per tab */}
      {testTab === 'starch' && (
        <div className="flex flex-col gap-1.5">
          <div className="flex flex-wrap justify-center gap-1.5">
            {STARCH_SAMPLES.map((s) => (
              <Pill key={s.id} active={starchSampleId === s.id} onClick={() => selectStarchSample(s.id)}>
                {s.label}
              </Pill>
            ))}
          </div>
          <div className="flex justify-center">
            <Pill active={iodineAdded} onClick={addIodine} className="px-5">
              {iodineAdded ? 'Iodine Added ✓ (Pick another sample to re-test)' : 'Add Iodine Drops'}
            </Pill>
          </div>
        </div>
      )}

      {testTab === 'fat' && (
        <div className="flex flex-col gap-1.5">
          <div className="flex flex-wrap justify-center gap-1.5">
            {FAT_SAMPLES.map((s) => (
              <Pill key={s.id} active={fatSampleId === s.id} onClick={() => selectFatSample(s.id)}>
                {s.label}
              </Pill>
            ))}
          </div>
          <div className="flex flex-wrap justify-center gap-1.5">
            <Pill active={fatStep >= 1} disabled={fatStep !== 0} onClick={() => advanceFatStep(1)}>
              1. Press on Paper
            </Pill>
            <Pill active={fatStep >= 2} disabled={fatStep !== 1} onClick={() => advanceFatStep(2)}>
              2. Dry
            </Pill>
            <Pill active={fatStep >= 3} disabled={fatStep !== 2} onClick={() => advanceFatStep(3)}>
              3. Hold to Light
            </Pill>
          </div>
        </div>
      )}

      {testTab === 'protein' && (
        <div className="flex flex-col gap-1.5">
          <div className="flex flex-wrap justify-center gap-1.5">
            {PROTEIN_SAMPLES.map((s) => (
              <Pill key={s.id} active={proteinSampleId === s.id} onClick={() => selectProteinSample(s.id)}>
                {s.label}
              </Pill>
            ))}
          </div>
          <div className="flex flex-wrap justify-center gap-1.5">
            <Pill active={proteinStep >= 1} disabled={proteinStep !== 0} onClick={() => advanceProteinStep(1)}>
              1. Add Water
            </Pill>
            <Pill active={proteinStep >= 2} disabled={proteinStep !== 1} onClick={() => advanceProteinStep(2)}>
              2. Add Blue CuSO₄
            </Pill>
            <Pill active={proteinStep >= 3} disabled={proteinStep !== 2} onClick={() => advanceProteinStep(3)}>
              3. Add Colourless NaOH
            </Pill>
          </div>
        </div>
      )}
    </LabShell>
  );
}
