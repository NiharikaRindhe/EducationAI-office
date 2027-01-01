import { useState } from 'react';
import { Link } from '../../../host/Link.jsx';
import { ArrowLeft, BookOpen, ChevronLeft, ChevronRight, RotateCcw } from 'lucide-react';
import { CH07_SIMS, getInitialSimState } from './ch07Configs';
import {
  Sim01VertexExplorer,
  Sim02EquilateralTrial,
  Sim03CompassEquilateral,
  Sim04SSS456,
  Sim05SSSGallery,
  Sim06IsoscelesCircle,
  Sim07EqualCircles,
  Sim08ImpossibleTri,
  Sim09TentTreePole,
  Sim10RouteCompare,
} from './sims/CompassInequalitySims';
import {
  Sim11InequalityCheck,
  Sim12LongestShortcut,
  Sim13CircleCases,
  Sim14ThirdSideRange,
  Sim15EquilateralAny,
  Sim16IncludedAngle,
  Sim17SASBuilder,
  Sim18SASGallery,
  Sim19SASBoundary,
  Sim20ASABuilder,
} from './sims/InequalitySasSims';
import {
  Sim21ParallelRay,
  Sim22AnglePairCheck,
  Sim23SameAngles,
  Sim24ParallelThirdAngle,
  Sim25AngleSumProof,
  Sim26FoldAngleSum,
  Sim27EqualAngles,
  Sim28EqualBase,
  Sim29ExteriorAngle,
  Sim30HeightFoot,
} from './sims/AsaProofAltSims';
import {
  Sim31ThreeAltitudes,
  Sim32FoldAltitude,
  Sim33SetSquareAlt,
  Sim34RightAlt,
  Sim35SideClassifier,
  Sim36AngleClassifier,
  Sim37AltExercises,
  Sim38FixedHyp,
  Sim39CombinedTypes,
  Sim40BoxNet,
} from './sims/AltitudesTypesBoxSims';

const SIM_COMPONENTS = {
  'CH07-S01': Sim01VertexExplorer,
  'CH07-S02': Sim02EquilateralTrial,
  'CH07-S03': Sim03CompassEquilateral,
  'CH07-S04': Sim04SSS456,
  'CH07-S05': Sim05SSSGallery,
  'CH07-S06': Sim06IsoscelesCircle,
  'CH07-S07': Sim07EqualCircles,
  'CH07-S08': Sim08ImpossibleTri,
  'CH07-S09': Sim09TentTreePole,
  'CH07-S10': Sim10RouteCompare,
  'CH07-S11': Sim11InequalityCheck,
  'CH07-S12': Sim12LongestShortcut,
  'CH07-S13': Sim13CircleCases,
  'CH07-S14': Sim14ThirdSideRange,
  'CH07-S15': Sim15EquilateralAny,
  'CH07-S16': Sim16IncludedAngle,
  'CH07-S17': Sim17SASBuilder,
  'CH07-S18': Sim18SASGallery,
  'CH07-S19': Sim19SASBoundary,
  'CH07-S20': Sim20ASABuilder,
  'CH07-S21': Sim21ParallelRay,
  'CH07-S22': Sim22AnglePairCheck,
  'CH07-S23': Sim23SameAngles,
  'CH07-S24': Sim24ParallelThirdAngle,
  'CH07-S25': Sim25AngleSumProof,
  'CH07-S26': Sim26FoldAngleSum,
  'CH07-S27': Sim27EqualAngles,
  'CH07-S28': Sim28EqualBase,
  'CH07-S29': Sim29ExteriorAngle,
  'CH07-S30': Sim30HeightFoot,
  'CH07-S31': Sim31ThreeAltitudes,
  'CH07-S32': Sim32FoldAltitude,
  'CH07-S33': Sim33SetSquareAlt,
  'CH07-S34': Sim34RightAlt,
  'CH07-S35': Sim35SideClassifier,
  'CH07-S36': Sim36AngleClassifier,
  'CH07-S37': Sim37AltExercises,
  'CH07-S38': Sim38FixedHyp,
  'CH07-S39': Sim39CombinedTypes,
  'CH07-S40': Sim40BoxNet,
};

const PRESET_SLIDER_SYNC = {
  'CH07-S02': { t40: { theta: 40 }, t60: { theta: 60 }, t90: { theta: 90 } },
  'CH07-S06': { a70: { ang: 70 }, a90: { ang: 90 }, a125: { ang: 125 } },
  'CH07-S09': { line: { h: 0 }, det: { h: 65 } },
  'CH07-S11': { ok: { c: 5 }, deg: { c: 7 }, bad: { c: 8 } },
  'CH07-S13': { sep: { r2: 3 }, tan: { r2: 4 }, two: { r2: 6 } },
  'CH07-S15': { s4: { s: 4 }, s15: { s: 15 }, s50: { s: 50 } },
  'CH07-S20': { p1: { A: 50, B: 60 }, p2: { A: 60, B: 60 }, p3: { A: 35, B: 95 } },
  'CH07-S25': { b50: { B: 50 }, b90: { B: 90 }, b115: { B: 115 } },
  'CH07-S28': { a50: { apex: 50 }, a90: { apex: 90 }, a120: { apex: 120 } },
  'CH07-S30': { in: { ax: 310 }, edge: { ax: 215 }, out: { ax: 135 } },
  'CH07-S33': { s1: { slide: 0 }, hit: { slide: 100 } },
  'CH07-S38': { a30: { A: 30 }, a45: { A: 45 }, a65: { A: 65 } },
};

export default function Chapter07Page({ embedded = false, simId, onSimChange }) {
  const initialIdx = simId ? Math.max(0, CH07_SIMS.findIndex((s) => s.id === simId)) : 0;
  const [simIndex, setSimIndex] = useState(initialIdx);
  const activeSim = CH07_SIMS[simIndex];
  const [simState, setSimState] = useState(() => getInitialSimState(CH07_SIMS[initialIdx]));
  const [resetToken, setResetToken] = useState(0);

  function selectSim(nextIndex) {
    const clamped = (nextIndex + CH07_SIMS.length) % CH07_SIMS.length;
    setSimIndex(clamped);
    setSimState(getInitialSimState(CH07_SIMS[clamped]));
    onSimChange?.(CH07_SIMS[clamped].id);
  }

  function handlePreset(presetId) {
    const synced = PRESET_SLIDER_SYNC[activeSim.id]?.[presetId];
    setSimState((prev) => ({
      preset: presetId,
      values: synced ? { ...prev.values, ...synced } : prev.values,
    }));
  }

  function handleSlider(key, value) {
    setSimState((prev) => ({ ...prev, values: { ...prev.values, [key]: value } }));
  }

  function handleReset() {
    setSimState(getInitialSimState(activeSim));
    setResetToken((t) => t + 1);
  }

  const SimVisual = SIM_COMPONENTS[activeSim.id];
  const visibleSliders = activeSim.sliders || [];
  const sliderGridClass = visibleSliders.length <= 1 ? 'grid-cols-1' : 'grid-cols-1 sm:grid-cols-2';

  return (
    <div className={`flex ${embedded ? 'h-full w-full' : 'h-screen w-screen'} flex-col bg-[#eef4f2] text-slate-900 select-none`}>
      <header className="flex items-center justify-between gap-2 border-b border-teal-100 bg-white px-3 py-2 shadow-sm">
        <div className="flex min-w-0 items-center gap-1.5">
          {!embedded && (
            <Link to="/games" aria-label="Back to subjects" className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50">
              <ArrowLeft className="h-4 w-4" />
            </Link>
          )}
          <button type="button" onClick={() => selectSim(simIndex - 1)} aria-label="Previous simulation" className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50">
            <ChevronLeft className="h-4 w-4" />
          </button>
          <select aria-label="Select Chapter 7 simulation" value={simIndex} onChange={(e) => selectSim(Number(e.target.value))} className="max-w-[210px] truncate rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-semibold text-slate-800 outline-none focus:border-teal-700 sm:max-w-[300px] sm:text-sm">
            {CH07_SIMS.map((sim, idx) => <option key={sim.id} value={idx}>{sim.num}. {sim.title}</option>)}
          </select>
          <button type="button" onClick={() => selectSim(simIndex + 1)} aria-label="Next simulation" className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50">
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>

        <div className={`hidden min-w-0 items-center gap-2 ${embedded ? 'xl:flex' : 'lg:flex'}`}>
          <span className="shrink-0 rounded-full bg-teal-700 px-2.5 py-1 text-[11px] font-bold text-white">Ch 7</span>
          <span className="max-w-[220px] truncate text-xs font-semibold text-slate-600">A Tale of Three Intersecting Lines</span>
          {!embedded && (
            <>
              <span className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] font-semibold text-teal-800">{activeSim.badge}</span>
              <span className="font-mono text-[11px] text-slate-500">{activeSim.pages}</span>
            </>
          )}
        </div>

        <div className="flex items-center gap-2">
          {!embedded && (
            <Link to="/class7/maths/part1/book/ch07" className="flex items-center gap-1.5 rounded-lg border border-teal-200 bg-teal-50 px-2.5 py-1.5 text-xs font-semibold text-teal-800 hover:bg-teal-100">
              <BookOpen className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">PDF Book</span>
            </Link>
          )}
          <button type="button" onClick={handleReset} className="flex items-center gap-1.5 rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-semibold text-slate-600 hover:bg-slate-50">
            <RotateCcw className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Reset</span>
          </button>
        </div>
      </header>

      <main className={`flex min-h-0 flex-1 flex-col items-center overflow-hidden ${embedded ? 'p-2' : 'p-3'}`}>
        <div className="mb-2 w-full max-w-4xl text-center">
          <div className="text-[11px] font-bold uppercase tracking-wide text-teal-800">{activeSim.num}. {activeSim.title}</div>
          <div className="mt-0.5 text-sm font-semibold text-slate-700">{activeSim.question}</div>
        </div>
        <div className={`flex h-full min-h-0 w-full max-w-4xl items-center justify-center overflow-hidden rounded-2xl border border-teal-100 bg-white p-3 shadow-sm ${embedded ? '[&_svg]:max-h-[34vh]' : '[&_svg]:max-h-[46vh]'}`}>
          {SimVisual && <SimVisual key={`${activeSim.id}:${resetToken}`} preset={simState.preset} values={simState.values} />}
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
                    <button key={p.id} type="button" onClick={() => handlePreset(p.id)} className={`rounded-full px-3 py-1 text-xs font-semibold transition ${active ? 'bg-teal-700 text-white' : 'border border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100'}`}>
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
                        <span className="font-mono text-teal-700">{val}{slider.unit}</span>
                      </div>
                      <input type="range" min={slider.min} max={slider.max} step={slider.step} value={val} onChange={(e) => handleSlider(slider.key, Number(e.target.value))} className="h-2 w-full cursor-pointer appearance-none rounded-lg bg-slate-200 accent-teal-700" />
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
