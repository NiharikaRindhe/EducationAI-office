import { useMemo, useState } from 'react';
import { LabShell, Pill, Scene, StepperControl } from '../Chapter01/sims/MathUI';
import { CH05_S02_JUMP_PRESETS, getFactors } from './ch05Configs';

export default function S02FactorJumpArraySim() {
  const [mode, setMode] = useState('jump');
  const [presetId, setPresetId] = useState('14-36');
  const [step, setStep] = useState(7);

  const [arrayN, setArrayN] = useState(12);
  const [arrayCols, setArrayCols] = useState(3);

  const preset = useMemo(
    () => CH05_S02_JUMP_PRESETS.find((p) => p.id === presetId) || CH05_S02_JUMP_PRESETS[0],
    [presetId]
  );

  const clampedStep = Math.min(step, preset.lineMax);

  const handleSelectPreset = (p) => {
    setPresetId(p.id);
    setStep(Math.min(p.defaultStep, p.lineMax));
  };

  const landingPoints = useMemo(() => {
    const pts = [];
    for (let x = clampedStep; x <= preset.lineMax; x += clampedStep) pts.push(x);
    return pts;
  }, [clampedStep, preset.lineMax]);

  const hitStatus = useMemo(
    () =>
      preset.targets.map((t) => ({
        target: t,
        hit: t % clampedStep === 0,
        rem: t % clampedStep,
      })),
    [preset.targets, clampedStep]
  );

  const commonFactors = useMemo(() => {
    const maxTarget = Math.min(...preset.targets);
    const list = [];
    for (let d = 1; d <= maxTarget; d += 1) {
      if (preset.targets.every((t) => t % d === 0)) list.push(d);
    }
    return list;
  }, [preset.targets]);

  const hcf = commonFactors[commonFactors.length - 1] ?? 1;
  const allTargetsHit = hitStatus.every((h) => h.hit);

  const landingLabels = useMemo(() => {
    const targetSet = new Set(preset.targets);
    const nearMissSet = new Set();
    preset.targets.forEach((t) => {
      if (t % clampedStep !== 0) {
        const before = Math.floor(t / clampedStep) * clampedStep;
        if (before > 0) nearMissSet.add(before);
      }
    });

    const chosen = [];
    let lastX = 24;
    for (const pt of landingPoints) {
      if (targetSet.has(pt)) continue;
      const px = 24 + (pt / preset.lineMax) * 612;
      const isNearMiss = nearMissSet.has(pt);
      if (isNearMiss) {
        if (chosen.length > 0 && px - chosen[chosen.length - 1].px < 20) {
          chosen.pop();
        }
        chosen.push({ pt, px, isNearMiss: true });
        lastX = px;
      } else if (px - lastX >= 22) {
        chosen.push({ pt, px, isNearMiss: false });
        lastX = px;
      }
    }
    return chosen;
  }, [landingPoints, preset.targets, preset.lineMax, clampedStep]);

  const clampedCols = Math.min(arrayCols, Math.max(1, arrayN));
  const fullRows = Math.floor(arrayN / clampedCols);
  const totalRows = Math.ceil(arrayN / clampedCols);
  const rem = arrayN % clampedCols;
  const factorsN = useMemo(() => getFactors(arrayN), [arrayN]);

  const dotPx = Math.max(
    7,
    Math.min(
      24,
      Math.floor((360 - totalRows * 3) / totalRows),
      Math.floor((520 - clampedCols * 3) / clampedCols)
    )
  );
  const gapPx = dotPx <= 10 ? 2 : dotPx <= 16 ? 3 : 6;

  const uniqueRectangles = useMemo(() => {
    const pairs = [];
    for (let r = 1; r * r <= arrayN; r += 1) {
      if (arrayN % r === 0) pairs.push([r, arrayN / r]);
    }
    return pairs;
  }, [arrayN]);

  const numberKind =
    arrayN === 1
      ? 'Neither prime nor composite (1 factor)'
      : factorsN.length === 2
        ? `Prime (only 1 × ${arrayN})`
        : `Composite (${uniqueRectangles.length} rectangles · ${factorsN.length} factors)`;

  return (
    <LabShell
      question="Why do common factors hit every target evenly on a number line AND pack composites into complete rectangles?"
      note={
        mode === 'jump'
          ? allTargetsHit
            ? `Exact hit! Jump size ${clampedStep} divides all targets (${preset.targets.join(', ')}) evenly. Common factors: ${commonFactors.join(', ')} (HCF = ${hcf}).`
            : `Jump ${clampedStep} misses (${hitStatus.filter((h) => !h.hit).map((h) => `${h.target} rem ${h.rem}`).join(', ')}). Common factors: ${commonFactors.join(', ')} (HCF = ${hcf}).`
          : `${numberKind} · ${
              rem === 0
                ? `${fullRows} × ${clampedCols} rectangle (0 remainder).`
                : `${fullRows} rows + ${rem} leftover.`
            }`
      }
    >
      {/* Single Clean Control Row */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-1.5">
          <Pill active={mode === 'jump'} onClick={() => setMode('jump')}>
            Jump Targets
          </Pill>
          <Pill active={mode === 'array'} onClick={() => setMode('array')}>
            Rectangle Arrays
          </Pill>
        </div>

        {mode === 'jump' ? (
          <div className="flex flex-wrap items-center gap-2">
            {CH05_S02_JUMP_PRESETS.map((p) => (
              <Pill key={p.id} active={presetId === p.id} onClick={() => handleSelectPreset(p)}>
                {p.label}
              </Pill>
            ))}
            <StepperControl label="Jump" value={clampedStep} min={1} max={preset.lineMax} onChange={setStep} />
          </div>
        ) : (
          <div className="flex flex-wrap items-center gap-2">
            <StepperControl
              label="Total N"
              value={arrayN}
              min={1}
              max={36}
              onChange={(val) => {
                setArrayN(val);
                setArrayCols((c) => Math.min(c, val));
              }}
            />
            <StepperControl label="Width" value={clampedCols} min={1} max={arrayN} onChange={setArrayCols} />
          </div>
        )}
      </div>

      {mode === 'jump' ? (
        <Scene>
          <svg viewBox="0 0 660 156" className="h-auto w-full select-none">
            <line x1="24" y1="106" x2="636" y2="106" stroke="#334155" strokeWidth="2" />

            {/* Intermediate unit tick marks */}
            {Array.from({ length: preset.lineMax + 1 }, (_, n) => {
              const x = 24 + (n / preset.lineMax) * 612;
              const isMajor = n % 5 === 0 || preset.targets.includes(n);
              return (
                <line
                  key={`tick-${n}`}
                  x1={x}
                  y1={isMajor ? 101 : 103}
                  x2={x}
                  y2={isMajor ? 111 : 109}
                  stroke={isMajor ? '#64748b' : '#cbd5e1'}
                  strokeWidth={isMajor ? 1.2 : 1}
                />
              );
            })}

            {[0, ...landingPoints].slice(0, -1).map((fromX, idx) => {
              const toX = landingPoints[idx];
              const x1 = 24 + (fromX / preset.lineMax) * 612;
              const x2 = 24 + (toX / preset.lineMax) * 612;
              const midX = (x1 + x2) / 2;
              const arcH = Math.min(54, Math.max(20, (x2 - x1) * 0.48));
              const landsOnTarget = preset.targets.includes(toX);
              return (
                <g key={toX}>
                  <path
                    d={`M ${x1} 102 Q ${midX} ${102 - arcH} ${x2} 102`}
                    fill="none"
                    stroke={landsOnTarget ? '#059669' : '#0ea5e9'}
                    strokeWidth={landsOnTarget ? '2.5' : '1.8'}
                  />
                  <circle
                    cx={x2}
                    cy={106}
                    r={landsOnTarget ? 5.5 : 3.5}
                    fill={landsOnTarget ? '#059669' : '#0ea5e9'}
                  />
                </g>
              );
            })}

            {/* Non-target landing dot labels so misses (e.g., 35 vs 36) are clear */}
            {landingLabels.map(({ pt, px, isNearMiss }) => (
              <text
                key={`lbl-${pt}`}
                x={px}
                y={123}
                textAnchor="middle"
                className={`font-mono text-[9.5px] ${isNearMiss ? 'fill-sky-800 font-bold' : 'fill-sky-700'}`}
              >
                {pt}
              </text>
            ))}

            <circle cx="24" cy="106" r="4" fill="#334155" />
            <text x="24" y="138" textAnchor="middle" className="fill-slate-600 font-mono text-[10px]">
              0
            </text>

            {hitStatus.map(({ target, hit }) => {
              const tx = 24 + (target / preset.lineMax) * 612;
              return (
                <g key={target}>
                  <line
                    x1={tx}
                    y1="26"
                    x2={tx}
                    y2="106"
                    stroke={hit ? '#059669' : '#e11d48'}
                    strokeWidth="1.5"
                    strokeDasharray="3,3"
                  />
                  <rect x={tx - 15} y="10" width="30" height="20" rx="6" fill={hit ? '#10b981' : '#f43f5e'} />
                  <text x={tx} y="24" textAnchor="middle" className="fill-white font-mono text-[11px] font-bold">
                    {target}
                  </text>
                  <text x={tx} y="140" textAnchor="middle" className="fill-slate-800 font-mono text-[11px] font-bold">
                    {target}
                  </text>
                </g>
              );
            })}
          </svg>
        </Scene>
      ) : (
        <Scene className="py-1">
          <div className="flex flex-col items-center gap-4">
            <div className="max-w-full overflow-x-auto">
              <div
                className="mx-auto grid w-fit p-1.5"
                style={{
                  gridTemplateColumns: `repeat(${clampedCols}, ${dotPx}px)`,
                  gap: `${gapPx}px`,
                }}
              >
                {Array.from({ length: arrayN }, (_, idx) => {
                  const isLeftover = rem > 0 && idx >= fullRows * clampedCols;
                  return (
                    <div
                      key={idx}
                      style={{ width: `${dotPx}px`, height: `${dotPx}px` }}
                      className={`rounded-full transition ${
                        isLeftover
                          ? 'bg-rose-400'
                          : rem === 0
                            ? 'bg-emerald-500'
                            : 'bg-sky-500/85'
                      }`}
                    />
                  );
                })}
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-1.5 text-xs">
              {uniqueRectangles.map(([r, c]) => (
                <Pill
                  key={`${r}-${c}`}
                  active={clampedCols === r || clampedCols === c}
                  onClick={() => setArrayCols(Math.max(r, c))}
                >
                  {r} × {c}
                </Pill>
              ))}
            </div>
          </div>
        </Scene>
      )}
    </LabShell>
  );
}
