import { useMemo, useState } from 'react';
import { LabShell, Pill, Scene, SliderControl } from '../Chapter01/sims/MathUI';
import { CH04_DATASETS } from './ch04Configs';

const PAIR_PEAKS = [
  CH04_DATASETS.mountainHeights[0], // Everest 8848 m
  CH04_DATASETS.mountainHeights[4], // Elbrus 5642 m
];

function peakGeometry(height, activeCut, span, pairOnly, scaleWidthWithHeight) {
  const count = pairOnly ? PAIR_PEAKS.length : CH04_DATASETS.mountainHeights.length;
  const slotW = (616 - 84) / count;
  const normH = Math.max(0.02, (height - activeCut) / span);
  const pxH = normH * 195;
  const baseUniformW = pairOnly ? 74 : Math.min(48, slotW * 0.65);
  const scaledW = pairOnly
    ? Math.min(180, Math.max(18, normH * 155))
    : Math.min(slotW * 0.9, Math.max(10, normH * 70));
  const width = scaleWidthWithHeight ? scaledW : baseUniformW;
  const area = scaleWidthWithHeight ? 0.5 * width * pxH : width * pxH;
  return { slotW, pxH, width, area };
}

export default function S04VisualDistortionSim() {
  const [pairOnly, setPairOnly] = useState(true);
  const [baselineCut, setBaselineCut] = useState(0);
  const [scaleWidthWithHeight, setScaleWidthWithHeight] = useState(false);

  const peaks = useMemo(
    () => (pairOnly ? PAIR_PEAKS : CH04_DATASETS.mountainHeights),
    [pairOnly]
  );

  const everest = CH04_DATASETS.mountainHeights[0];
  const elbrus = CH04_DATASETS.mountainHeights[4];

  const maxAllowedCut = pairOnly ? 5000 : 1800;
  const activeCut = Math.min(baselineCut, maxAllowedCut);
  const ceiling = 9200;
  const span = ceiling - activeCut;

  const trueHeightRatio = everest.height / elbrus.height; // 1.568...
  const everestGeom = peakGeometry(everest.height, activeCut, span, pairOnly, scaleWidthWithHeight);
  const elbrusGeom = peakGeometry(elbrus.height, activeCut, span, pairOnly, scaleWidthWithHeight);
  const displayedHeightRatio = everestGeom.pxH / Math.max(1, elbrusGeom.pxH);
  const areaRatio = everestGeom.area / Math.max(1, elbrusGeom.area);

  const isFair = activeCut === 0 && !scaleWidthWithHeight;

  const handleToggleAllPeaks = (onlyPair) => {
    setPairOnly(onlyPair);
    if (!onlyPair && baselineCut > 1800) {
      setBaselineCut(1500);
    }
  };

  return (
    <LabShell
      question="Why do wider pictures or truncated baselines exaggerate differences even when vertical heights match the numbers?"
      note={
        isFair
          ? `Fair 1D Graph: Baseline starts at 0 m and all bars/triangles share one equal width. Everest is ${trueHeightRatio.toFixed(2)}× taller than Elbrus — and its inked area is also ${trueHeightRatio.toFixed(2)}×.`
          : `Distorted View: Even though the numerical labels stay 8848 m and 5642 m, Everest visually looks ${displayedHeightRatio.toFixed(2)}× taller and ${areaRatio.toFixed(2)}× larger by area!`
      }
    >
      {/* Clean Minimal Controls */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <Pill active={pairOnly} onClick={() => handleToggleAllPeaks(true)}>
            Everest vs Elbrus (p. 104)
          </Pill>
          <Pill active={!pairOnly} onClick={() => handleToggleAllPeaks(false)}>
            All 7 Continents (p. 101)
          </Pill>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Pill
            active={activeCut > 0}
            onClick={() => setBaselineCut((c) => (c > 0 ? 0 : pairOnly ? 4500 : 1800))}
          >
            {activeCut > 0 ? `Truncated at ${activeCut} m` : 'Truncate Baseline'}
          </Pill>
          <Pill
            active={scaleWidthWithHeight}
            onClick={() => setScaleWidthWithHeight((v) => !v)}
          >
            {scaleWidthWithHeight ? '2D Width-Scaled Mountains' : 'Scale Width with Height (2D)'}
          </Pill>
        </div>
      </div>

      {/* Baseline Cut Slider */}
      <SliderControl
        label="Baseline Elevation"
        value={activeCut}
        min={0}
        max={maxAllowedCut}
        step={100}
        displayValue={`${activeCut} m`}
        onChange={setBaselineCut}
      />

      {/* Live Ratio Comparison Readout */}
      <div className="grid grid-cols-3 divide-x divide-slate-100 border-y border-slate-100 py-2 text-center">
        <div className="px-2">
          <div className="text-[10px] font-semibold uppercase tracking-wide text-slate-400">
            Everest vs Elbrus
          </div>
          <div className="text-[11px] font-medium text-slate-500">True Height Ratio</div>
          <div className="font-mono text-base font-bold text-slate-900">{trueHeightRatio.toFixed(2)}×</div>
        </div>
        <div className="px-2">
          <div className="text-[10px] font-semibold uppercase tracking-wide text-slate-400">
            Everest vs Elbrus
          </div>
          <div className="text-[11px] font-medium text-slate-500">Visual Height Ratio</div>
          <div
            className={`font-mono text-base font-bold ${
              activeCut > 0 ? 'text-rose-600' : 'text-emerald-700'
            }`}
          >
            {displayedHeightRatio.toFixed(2)}×
          </div>
        </div>
        <div className="px-2">
          <div className="text-[10px] font-semibold uppercase tracking-wide text-slate-400">
            Everest vs Elbrus
          </div>
          <div className="text-[11px] font-medium text-slate-500">Visual Area Ratio</div>
          <div
            className={`font-mono text-base font-bold ${
              isFair ? 'text-emerald-700' : 'text-rose-600'
            }`}
          >
            {areaRatio.toFixed(2)}×
          </div>
        </div>
      </div>

      {/* SVG Mountain / Bar Canvas */}
      <Scene>
        <svg viewBox="0 0 640 275" className="h-auto w-full select-none">
          {/* Y-axis ticks */}
          {[0, 0.25, 0.5, 0.75, 1].map((t) => {
            const val = Math.round(activeCut + t * span);
            const y = 232 - t * 195;
            return (
              <g key={t}>
                <line
                  x1="68"
                  y1={y}
                  x2="616"
                  y2={y}
                  stroke={t === 0 ? (activeCut > 0 ? '#dc2626' : '#334155') : '#e2e8f0'}
                  strokeWidth={t === 0 ? '2.2' : '1'}
                  strokeDasharray={t === 0 && activeCut > 0 ? '5,4' : undefined}
                />
                <text x="58" y={y + 4} textAnchor="end" className="fill-slate-600 text-[11px] font-mono">
                  {val}m
                </text>
              </g>
            );
          })}
          {activeCut > 0 ? (
            <g aria-label="Truncated axis break">
              <line x1="68" y1="35" x2="68" y2="213" stroke="#334155" strokeWidth="2" />
              <line x1="68" y1="223" x2="68" y2="232" stroke="#334155" strokeWidth="2" />
              <path
                d="M61 217 L75 212 M61 223 L75 218"
                stroke="#dc2626"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
            </g>
          ) : (
            <line x1="68" y1="35" x2="68" y2="232" stroke="#334155" strokeWidth="2" />
          )}

          {peaks.map((peak, idx) => {
            const { slotW, pxH, width } = peakGeometry(
              peak.height,
              activeCut,
              span,
              pairOnly,
              scaleWidthWithHeight
            );
            const cx = 80 + idx * slotW + slotW / 2;
            const topY = 232 - pxH;
            const halfW = width / 2;

            return (
              <g key={peak.id}>
                {scaleWidthWithHeight ? (
                  <polygon
                    points={`${cx},${topY} ${cx - halfW},232 ${cx + halfW},232`}
                    fill={peak.color}
                    fillOpacity="0.88"
                    stroke="#0f172a"
                    strokeWidth="1.2"
                    style={{ transition: 'all 280ms ease' }}
                  />
                ) : (
                  <rect
                    x={cx - halfW}
                    y={topY}
                    width={halfW * 2}
                    height={pxH}
                    rx="5"
                    fill={peak.color}
                    style={{ transition: 'all 280ms ease' }}
                  />
                )}
                <text
                  x={cx}
                  y={Math.max(18, topY - 7)}
                  textAnchor="middle"
                  className="fill-slate-900 text-[11px] font-mono font-bold"
                >
                  {peak.height}m
                </text>
                <text
                  x={cx}
                  y="255"
                  textAnchor="middle"
                  className="fill-slate-700 text-[11px] font-medium"
                >
                  {pairOnly ? peak.label : peak.label.split(' ')[0]}
                </text>
              </g>
            );
          })}
        </svg>
      </Scene>
    </LabShell>
  );
}
