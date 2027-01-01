import { useState } from 'react';
import { Link } from '../../../host/Link.jsx';
import { ArrowLeft, BookOpen, ChevronLeft, ChevronRight, RotateCcw } from 'lucide-react';
import { CH01_SIMS, getInitialSimState } from './ch01Configs';
import {
  Sim01Signboard,
  Sim02SuperimposeStudio,
  Sim03CircleChecker,
  Sim04RectangleChecker,
  Sim05CompositeY,
} from './sims/FoundationsSims';
import {
  Sim06SssCompass,
  Sim07VertexMatcher,
  Sim08Permutations,
  Sim09RectDiagonal,
  Sim10RedJam,
  Sim11KiteProof,
  Sim12CrossedEdgeSss,
} from './sims/SssVertexSims';
import {
  Sim13AaaLab,
  Sim14SasConstructor,
  Sim15SasCheckQ1,
  Sim16SsaArc,
  Sim17AsaConstructor,
  Sim18MidpointCross,
  Sim19ParallelBowtie,
  Sim20SharedBaseAsa,
  Sim21OverlappingQ4,
} from './sims/SasSsaAsaSims';
import {
  Sim22AasReduction,
  Sim23RhsConstructor,
  Sim24ClassifierQ2,
  Sim25IsoscelesProof,
  Sim26EquilateralSym,
  Sim27ArchitectureQ6,
  Sim28ExpressionEngineer,
} from './sims/AasRhsPropsSims';

const SIM_COMPONENTS = {
  'CH01-S01': Sim01Signboard,
  'CH01-S02': Sim02SuperimposeStudio,
  'CH01-S03': Sim03CircleChecker,
  'CH01-S04': Sim04RectangleChecker,
  'CH01-S05': Sim05CompositeY,
  'CH01-S06': Sim06SssCompass,
  'CH01-S07': Sim07VertexMatcher,
  'CH01-S08': Sim08Permutations,
  'CH01-S09': Sim09RectDiagonal,
  'CH01-S10': Sim10RedJam,
  'CH01-S11': Sim11KiteProof,
  'CH01-S12': Sim12CrossedEdgeSss,
  'CH01-S13': Sim13AaaLab,
  'CH01-S14': Sim14SasConstructor,
  'CH01-S15': Sim15SasCheckQ1,
  'CH01-S16': Sim16SsaArc,
  'CH01-S17': Sim17AsaConstructor,
  'CH01-S18': Sim18MidpointCross,
  'CH01-S19': Sim19ParallelBowtie,
  'CH01-S20': Sim20SharedBaseAsa,
  'CH01-S21': Sim21OverlappingQ4,
  'CH01-S22': Sim22AasReduction,
  'CH01-S23': Sim23RhsConstructor,
  'CH01-S24': Sim24ClassifierQ2,
  'CH01-S25': Sim25IsoscelesProof,
  'CH01-S26': Sim26EquilateralSym,
  'CH01-S27': Sim27ArchitectureQ6,
  'CH01-S28': Sim28ExpressionEngineer,
};

const PRESET_SLIDER_SYNC = {
  'CH01-S01': { exact: { angle: 80 }, overlay: { angle: 80 } },
  'CH01-S03': { same: { r2: 45 }, overlay: { r2: 45 } },
  'CH01-S06': { arcs: { ae: 4, be: 8 }, flip: { ae: 4, be: 8 }, fail: { ae: 2, be: 3 } },
  'CH01-S12': { joined: { sep: 0 }, explode: { sep: 52 } },
  'CH01-S13': { small: { scale: 0.6 }, same: { scale: 1 }, big: { scale: 1.35 } },
  'CH01-S14': { textbook: { ang: 30 }, right: { ang: 90 }, obtuse: { ang: 115 } },
  'CH01-S16': { two: { r: 4 }, one: { r: 3 }, none: { r: 2 }, single: { r: 6.5 } },
  'CH01-S17': { textbook: { bAng: 50, cAng: 30 }, steep: { bAng: 65, cAng: 55 }, parallel: { bAng: 100, cAng: 80 } },
  'CH01-S21': { joined: { sep: 0 }, apart: { sep: 68 } },
  'CH01-S23': { both: { hyp: 5 }, reflect: { hyp: 5 }, fail: { hyp: 3 } },
  'CH01-S25': { alt80: { apex: 80 }, circle120: { apex: 120 } },
};

export default function Chapter01Page({ embedded = false, simId, onSimChange }) {
  const initialIdx = simId ? Math.max(0, CH01_SIMS.findIndex((s) => s.id === simId)) : 0;
  const [simIndex, setSimIndex] = useState(initialIdx);
  const activeSim = CH01_SIMS[simIndex];
  const [simState, setSimState] = useState(() => getInitialSimState(CH01_SIMS[initialIdx]));
  const [resetToken, setResetToken] = useState(0);

  function selectSim(nextIndex) {
    const clamped = (nextIndex + CH01_SIMS.length) % CH01_SIMS.length;
    setSimIndex(clamped);
    setSimState(getInitialSimState(CH01_SIMS[clamped]));
    onSimChange?.(CH01_SIMS[clamped].id);
  }

  function handlePreset(presetId) {
    const synced = PRESET_SLIDER_SYNC[activeSim.id]?.[presetId];
    setSimState((prev) => ({
      preset: presetId,
      values: synced ? { ...prev.values, ...synced } : prev.values,
    }));
  }

  function handleSlider(key, value) {
    setSimState((prev) => ({
      ...prev,
      values: { ...prev.values, [key]: value },
    }));
  }

  function handleReset() {
    setSimState(getInitialSimState(activeSim));
    setResetToken((t) => t + 1);
  }

  const SimVisual = SIM_COMPONENTS[activeSim.id];
  const visibleSliders = activeSim.sliders || [];
  const sliderGridClass =
    visibleSliders.length <= 1 ? 'grid-cols-1' : 'grid-cols-1 sm:grid-cols-2';

  return (
    <div className={`flex ${embedded ? 'h-full w-full' : 'h-screen w-screen'} flex-col bg-[#eef4f2] text-slate-900 select-none`}>
      <header className="flex items-center justify-between gap-2 border-b border-teal-100 bg-white px-3 py-2 shadow-sm">
        <div className="flex min-w-0 items-center gap-1.5">
          {!embedded && (
            <Link
              to="/games"
              aria-label="Back to subjects"
              className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50"
            >
              <ArrowLeft className="h-4 w-4" />
            </Link>
          )}
          <button
            type="button"
            onClick={() => selectSim(simIndex - 1)}
            aria-label="Previous simulation"
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <select
            aria-label="Select Chapter 1 simulation"
            value={simIndex}
            onChange={(e) => selectSim(Number(e.target.value))}
            className="max-w-[210px] truncate rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-semibold text-slate-800 outline-none focus:border-teal-700 sm:max-w-[300px] sm:text-sm"
          >
            {CH01_SIMS.map((sim, idx) => (
              <option key={sim.id} value={idx}>
                {sim.num}. {sim.title}
              </option>
            ))}
          </select>
          <button
            type="button"
            onClick={() => selectSim(simIndex + 1)}
            aria-label="Next simulation"
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>

        <div className={`hidden min-w-0 items-center gap-2 ${embedded ? 'xl:flex' : 'lg:flex'}`}>
          <span className="shrink-0 rounded-full bg-teal-700 px-2.5 py-1 text-[11px] font-bold text-white">
            Ch 1
          </span>
          <span className="max-w-[220px] truncate text-xs font-semibold text-slate-600">
            Geometric Twins
          </span>
          {!embedded && (
            <>
              <span className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] font-semibold text-teal-800">
                {activeSim.badge}
              </span>
              <span className="font-mono text-[11px] text-slate-500">{activeSim.pages}</span>
            </>
          )}
        </div>

        <div className="flex items-center gap-2">
          {!embedded && (
            <Link
              to="/class7/maths/part2/book/ch01"
              className="flex items-center gap-1.5 rounded-lg border border-teal-200 bg-teal-50 px-2.5 py-1.5 text-xs font-semibold text-teal-800 hover:bg-teal-100"
            >
              <BookOpen className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">PDF Book</span>
            </Link>
          )}
          <button
            type="button"
            onClick={handleReset}
            className="flex items-center gap-1.5 rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-semibold text-slate-600 hover:bg-slate-50"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Reset</span>
          </button>
        </div>
      </header>

      <main className={`flex min-h-0 flex-1 flex-col items-center overflow-hidden ${embedded ? 'p-2' : 'p-3'}`}>
        <div className="mb-2 w-full max-w-4xl text-center">
          <div className="text-[11px] font-bold uppercase tracking-wide text-teal-800">
            {activeSim.num}. {activeSim.title}
          </div>
          <div className="mt-0.5 text-sm font-semibold text-slate-700">{activeSim.question}</div>
        </div>
        <div className={`flex h-full min-h-0 w-full max-w-4xl items-center justify-center overflow-hidden rounded-2xl border border-teal-100 bg-white p-3 shadow-sm ${embedded ? '[&_svg]:max-h-[34vh]' : '[&_svg]:max-h-[46vh]'}`}>
          {SimVisual && (
            <SimVisual
              key={`${activeSim.id}:${resetToken}`}
              preset={simState.preset}
              values={simState.values}
            />
          )}
        </div>
        <div className="mt-2 grid w-full max-w-4xl gap-2 sm:grid-cols-2">
          <div className="rounded-xl border border-sky-100 bg-sky-50 px-3 py-2">
            <div className="text-[10px] font-bold uppercase tracking-wide text-sky-800">Try this</div>
            <p className="mt-0.5 text-xs leading-5 text-slate-700">{activeSim.tryThis}</p>
          </div>
          <div className="rounded-xl border border-amber-100 bg-amber-50 px-3 py-2">
            <div className="text-[10px] font-bold uppercase tracking-wide text-amber-800">What to notice</div>
            <p className="mt-0.5 text-xs leading-5 text-slate-700">{activeSim.notice}</p>
          </div>
        </div>
      </main>

      {(activeSim.presets || visibleSliders.length > 0) && (
        <footer className="border-t border-teal-100 bg-white px-4 py-2.5">
          <div className="mx-auto flex max-w-4xl flex-col gap-2.5">
            {activeSim.presets && (
              <div className="flex flex-wrap items-center justify-center gap-1.5">
                {activeSim.presets.map((p) => {
                  const active = simState.preset === p.id;
                  return (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => handlePreset(p.id)}
                      className={`rounded-full px-3 py-1 text-xs font-semibold transition ${
                        active
                          ? 'bg-teal-700 text-white'
                          : 'border border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100'
                      }`}
                    >
                      {p.label}
                    </button>
                  );
                })}
              </div>
            )}
            {visibleSliders.length > 0 && (
              <div className={`grid gap-4 ${sliderGridClass}`}>
                {visibleSliders.map((slider) => {
                  const val = simState.values[slider.key] ?? slider.defaultValue;
                  return (
                    <label key={slider.key} className="flex flex-col gap-1">
                      <div className="flex items-center justify-between text-xs font-semibold text-slate-600">
                        <span>{slider.label}</span>
                        <span className="font-mono text-teal-700">
                          {val}
                          {slider.unit}
                        </span>
                      </div>
                      <input
                        type="range"
                        min={slider.min}
                        max={slider.max}
                        step={slider.step}
                        value={val}
                        onChange={(e) => handleSlider(slider.key, Number(e.target.value))}
                        className="h-2 w-full cursor-pointer appearance-none rounded-lg bg-slate-200 accent-teal-700"
                      />
                    </label>
                  );
                })}
              </div>
            )}
          </div>
        </footer>
      )}
    </div>
  );
}
