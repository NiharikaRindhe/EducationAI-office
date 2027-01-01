import { useState } from 'react';
import { Link } from '../../../host/Link.jsx';
import { ArrowLeft, BookOpen, ChevronLeft, ChevronRight, RotateCcw } from 'lucide-react';
import { CH05_SIMS, getInitialSimState } from './ch05Configs';
import {
  Sim01CreaseLines,
  Sim02FourAngles,
  Sim03LinearPair,
  Sim04VOAProof,
  Sim05AngleClassifier,
  Sim06ProtractorError,
  Sim07Perpendicular,
  Sim08EndpointMidpoint,
  Sim09WillMeet,
} from './sims/CrossingLinesSims';
import {
  Sim10ParallelAround,
  Sim11ArtworkFamilies,
  Sim12HorizFold,
  Sim13VertDiagFolds,
  Sim14CornerFold,
  Sim15Notation,
  Sim16DotPerp,
  Sim17DotParallel,
  Sim18ObliqueComp,
} from './sims/FoldingGridSims';
import {
  Sim19Transversal8,
  Sim20Corresponding,
  Sim21ConstructPar,
  Sim22TracingOverlay,
  Sim23NonparChallenge,
  Sim24SetSquare,
  Sim25ParThroughA,
  Sim26DoublePerp,
  Sim27AltProof,
} from './sims/TransversalToolsSims';
import {
  Sim28EightSolver,
  Sim29ParOrNot,
  Sim30SameSideInt,
  Sim31ParQuad,
  Sim32Fig530,
  Sim33MultiPaths,
  Sim34ThreePar,
  Sim35AuxParallel,
  Sim36ParallelIllusion,
} from './sims/ProofsIllusionsSims';

const SIM_COMPONENTS = {
  'CH05-S01': Sim01CreaseLines,
  'CH05-S02': Sim02FourAngles,
  'CH05-S03': Sim03LinearPair,
  'CH05-S04': Sim04VOAProof,
  'CH05-S05': Sim05AngleClassifier,
  'CH05-S06': Sim06ProtractorError,
  'CH05-S07': Sim07Perpendicular,
  'CH05-S08': Sim08EndpointMidpoint,
  'CH05-S09': Sim09WillMeet,
  'CH05-S10': Sim10ParallelAround,
  'CH05-S11': Sim11ArtworkFamilies,
  'CH05-S12': Sim12HorizFold,
  'CH05-S13': Sim13VertDiagFolds,
  'CH05-S14': Sim14CornerFold,
  'CH05-S15': Sim15Notation,
  'CH05-S16': Sim16DotPerp,
  'CH05-S17': Sim17DotParallel,
  'CH05-S18': Sim18ObliqueComp,
  'CH05-S19': Sim19Transversal8,
  'CH05-S20': Sim20Corresponding,
  'CH05-S21': Sim21ConstructPar,
  'CH05-S22': Sim22TracingOverlay,
  'CH05-S23': Sim23NonparChallenge,
  'CH05-S24': Sim24SetSquare,
  'CH05-S25': Sim25ParThroughA,
  'CH05-S26': Sim26DoublePerp,
  'CH05-S27': Sim27AltProof,
  'CH05-S28': Sim28EightSolver,
  'CH05-S29': Sim29ParOrNot,
  'CH05-S30': Sim30SameSideInt,
  'CH05-S31': Sim31ParQuad,
  'CH05-S32': Sim32Fig530,
  'CH05-S33': Sim33MultiPaths,
  'CH05-S34': Sim34ThreePar,
  'CH05-S35': Sim35AuxParallel,
  'CH05-S36': Sim36ParallelIllusion,
};

const PRESET_SLIDER_SYNC = {
  'CH05-S02': { a120: { a: 120 }, a90: { a: 90 }, a45: { a: 45 } },
  'CH05-S03': { t60: { theta: 60 }, t90: { theta: 90 }, t135: { theta: 135 } },
  'CH05-S06': { ideal: { offset: 0 }, off: { offset: 3 }, thick: { offset: 0 } },
  'CH05-S07': { a70: { angle: 70 }, a90: { angle: 90 }, a115: { angle: 115 } },
  'CH05-S12': { n1: { n: 1 }, n2: { n: 2 }, n3: { n: 3 }, n4: { n: 4 } },
  'CH05-S21': { b45: { b: 45 }, b60: { b: 60 }, b80: { b: 80 } },
  'CH05-S22': { top: { slide: 0 }, mid: { slide: 50 }, fit: { slide: 100 } },
  'CH05-S23': { t65: { tAng: 65 }, t90: { tAng: 90 }, t115: { tAng: 115 } },
  'CH05-S24': { s1: { slide: 10 }, s2: { slide: 45 }, s3: { slide: 85 } },
  'CH05-S25': { start: { slide: 0 }, hit: { slide: 100 }, done: { slide: 100 } },
  'CH05-S30': { a50: { a3: 50 }, a90: { a3: 90 }, a115: { a3: 115 } },
};

export default function Chapter05Page({ embedded = false, simId, onSimChange }) {
  const initialIdx = simId ? Math.max(0, CH05_SIMS.findIndex((s) => s.id === simId)) : 0;
  const [simIndex, setSimIndex] = useState(initialIdx);
  const activeSim = CH05_SIMS[simIndex];
  const [simState, setSimState] = useState(() => getInitialSimState(CH05_SIMS[initialIdx]));
  const [resetToken, setResetToken] = useState(0);

  function selectSim(nextIndex) {
    const clamped = (nextIndex + CH05_SIMS.length) % CH05_SIMS.length;
    setSimIndex(clamped);
    setSimState(getInitialSimState(CH05_SIMS[clamped]));
    onSimChange?.(CH05_SIMS[clamped].id);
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
          <select aria-label="Select Chapter 5 simulation" value={simIndex} onChange={(e) => selectSim(Number(e.target.value))} className="max-w-[210px] truncate rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-semibold text-slate-800 outline-none focus:border-teal-700 sm:max-w-[300px] sm:text-sm">
            {CH05_SIMS.map((sim, idx) => <option key={sim.id} value={idx}>{sim.num}. {sim.title}</option>)}
          </select>
          <button type="button" onClick={() => selectSim(simIndex + 1)} aria-label="Next simulation" className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50">
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>

        <div className={`hidden min-w-0 items-center gap-2 ${embedded ? 'xl:flex' : 'lg:flex'}`}>
          <span className="shrink-0 rounded-full bg-teal-700 px-2.5 py-1 text-[11px] font-bold text-white">Ch 5</span>
          <span className="max-w-[220px] truncate text-xs font-semibold text-slate-600">Parallel and Intersecting Lines</span>
          {!embedded && (
            <>
              <span className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] font-semibold text-teal-800">{activeSim.badge}</span>
              <span className="font-mono text-[11px] text-slate-500">{activeSim.pages}</span>
            </>
          )}
        </div>

        <div className="flex items-center gap-2">
          {!embedded && (
            <Link to="/class7/maths/part1/book/ch05" className="flex items-center gap-1.5 rounded-lg border border-teal-200 bg-teal-50 px-2.5 py-1.5 text-xs font-semibold text-teal-800 hover:bg-teal-100">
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
