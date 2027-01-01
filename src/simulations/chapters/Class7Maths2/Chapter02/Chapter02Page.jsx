import { useState } from 'react';
import { Link } from '../../../host/Link.jsx';
import { ArrowLeft, BookOpen, ChevronLeft, ChevronRight, RotateCcw } from 'lucide-react';
import { CH02_SIMS, getInitialSimState } from './ch02Configs';
import {
  Sim01RakeshPuzzle,
  Sim02CarromOneDir,
  Sim03CarromSigned,
  Sim04CarromMulti,
  Sim05TryThisArrows,
  Sim06TokenSub,
  Sim07TokenMulPos,
  Sim08TokenNegPos,
  Sim09TokenNegNeg,
  Sim10EquivSets,
} from './sims/CarromTokenSims';
import {
  Sim11PatternLadder,
  Sim12SignMatrix,
  Sim13MirrorNegation,
  Sim14Brahmagupta,
  Sim15ExamScore,
  Sim16MineElevator,
  Sim17MagicGrid,
  Sim18DivisionMachine,
  Sim19FreezingRoom,
  Sim20CementLedger,
} from './sims/PatternsAppliedSims';
import {
  Sim21Associativity,
  Sim22PowersNegOne,
  Sim23DistributiveArray,
  Sim24MentalDist,
  Sim25PatternMachines,
  Sim26Collatz,
  Sim27Consecutive,
  Sim28PibsCurrency,
  Sim29OptimiserQ12,
  Sim30Terhuchu,
} from './sims/LawsMachinesGamesSims';

const SIM_COMPONENTS = {
  'CH02-S01': Sim01RakeshPuzzle,
  'CH02-S02': Sim02CarromOneDir,
  'CH02-S03': Sim03CarromSigned,
  'CH02-S04': Sim04CarromMulti,
  'CH02-S05': Sim05TryThisArrows,
  'CH02-S06': Sim06TokenSub,
  'CH02-S07': Sim07TokenMulPos,
  'CH02-S08': Sim08TokenNegPos,
  'CH02-S09': Sim09TokenNegNeg,
  'CH02-S10': Sim10EquivSets,
  'CH02-S11': Sim11PatternLadder,
  'CH02-S12': Sim12SignMatrix,
  'CH02-S13': Sim13MirrorNegation,
  'CH02-S14': Sim14Brahmagupta,
  'CH02-S15': Sim15ExamScore,
  'CH02-S16': Sim16MineElevator,
  'CH02-S17': Sim17MagicGrid,
  'CH02-S18': Sim18DivisionMachine,
  'CH02-S19': Sim19FreezingRoom,
  'CH02-S20': Sim20CementLedger,
  'CH02-S21': Sim21Associativity,
  'CH02-S22': Sim22PowersNegOne,
  'CH02-S23': Sim23DistributiveArray,
  'CH02-S24': Sim24MentalDist,
  'CH02-S25': Sim25PatternMachines,
  'CH02-S26': Sim26Collatz,
  'CH02-S27': Sim27Consecutive,
  'CH02-S28': Sim28PibsCurrency,
  'CH02-S29': Sim29OptimiserQ12,
  'CH02-S30': Sim30Terhuchu,
};

const PRESET_SLIDER_SYNC = {
  'CH02-S01': { p25_11: { a: 18, b: 7 }, p25_m11: { a: 7, b: 18 }, p27_9: { a: 18, b: 9 }, m7_m1: { a: -4, b: -3 } },
  'CH02-S02': { d43: { a: 4, b: 3 }, d34: { a: 3, b: 4 }, d56: { a: 5, b: 6 } },
  'CH02-S03': { rr: { a: 5, b: 3 }, ll: { a: -5, b: -3 }, rl: { a: 5, b: -7 }, lr: { a: -6, b: 6 } },
  'CH02-S15': { mala: { correct: 30, wrong: 20 }, anita: { correct: 15, wrong: 10 }, anil: { correct: 5, wrong: 15 } },
  'CH02-S16': { ex2a: { mins: 60 }, ex2b: { mins: 45 }, up: { mins: 20 } },
  'CH02-S19': { q2: { hrs: 10 }, q8: { hrs: 4 } },
  'CH02-S20': { q3a: { white: 3000, grey: 5000 }, q3b: { white: 4000, grey: 6400 } },
  'CH02-S22': { even: { n: 4 }, odd5: { n: 5 }, zero: { n: 5 } },
  'CH02-S27': { neg6: { n: -3 }, pos120: { n: 4 }, neg60: { n: -5 } },
  'CH02-S28': { p85: { c13: 10, cm9: 5 }, p1: { c13: 7, cm9: 10 }, p20: { c13: 5, cm9: 5 }, m50: { c13: 1, cm9: 7 } },
};

export default function Chapter02Page({ embedded = false, simId, onSimChange }) {
  const initialIdx = simId ? Math.max(0, CH02_SIMS.findIndex((s) => s.id === simId)) : 0;
  const [simIndex, setSimIndex] = useState(initialIdx);
  const activeSim = CH02_SIMS[simIndex];
  const [simState, setSimState] = useState(() => getInitialSimState(CH02_SIMS[initialIdx]));
  const [resetToken, setResetToken] = useState(0);

  function selectSim(nextIndex) {
    const clamped = (nextIndex + CH02_SIMS.length) % CH02_SIMS.length;
    setSimIndex(clamped);
    setSimState(getInitialSimState(CH02_SIMS[clamped]));
    onSimChange?.(CH02_SIMS[clamped].id);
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
          <select aria-label="Select Chapter 2 simulation" value={simIndex} onChange={(e) => selectSim(Number(e.target.value))} className="max-w-[210px] truncate rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-semibold text-slate-800 outline-none focus:border-teal-700 sm:max-w-[300px] sm:text-sm">
            {CH02_SIMS.map((sim, idx) => <option key={sim.id} value={idx}>{sim.num}. {sim.title}</option>)}
          </select>
          <button type="button" onClick={() => selectSim(simIndex + 1)} aria-label="Next simulation" className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50">
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>

        <div className={`hidden min-w-0 items-center gap-2 ${embedded ? 'xl:flex' : 'lg:flex'}`}>
          <span className="shrink-0 rounded-full bg-teal-700 px-2.5 py-1 text-[11px] font-bold text-white">Ch 2</span>
          <span className="max-w-[220px] truncate text-xs font-semibold text-slate-600">Operations with Integers</span>
          {!embedded && (
            <>
              <span className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] font-semibold text-teal-800">{activeSim.badge}</span>
              <span className="font-mono text-[11px] text-slate-500">{activeSim.pages}</span>
            </>
          )}
        </div>

        <div className="flex items-center gap-2">
          {!embedded && (
            <Link to="/class7/maths/part2/book/ch02" className="flex items-center gap-1.5 rounded-lg border border-teal-200 bg-teal-50 px-2.5 py-1.5 text-xs font-semibold text-teal-800 hover:bg-teal-100">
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
