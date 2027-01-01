import { useState } from 'react';
import { Link } from '../../../host/Link.jsx';
import { ArrowLeft, BookOpen, ChevronLeft, ChevronRight, RotateCcw } from 'lucide-react';
import { CH04_SIMS, getInitialSimState } from './ch04Configs';
import {
  Sim01AgeDiff,
  Sim02MatchstickL,
  Sim03ShopBill,
  Sim04PolygonPerim,
  Sim05GardenPipe,
  Sim06Banknotes,
  Sim07FlourMill,
  Sim08WordsOrder,
  Sim09Calendar2x3,
  Sim10ArithRefresher,
} from './sims/FoundationsLetSims';
import {
  Sim11MultiplesFour,
  Sim12HiddenMult,
  Sim13SignedSub,
  Sim14RectPerim,
  Sim15PencilEraser,
  Sim16AreaTiles,
  Sim17TileSorter,
  Sim18RentalRefund,
  Sim19QuizScore,
  Sim20Distributive,
} from './sims/SimplifyEquivSims';
import {
  Sim21Equivalence,
  Sim22SumPaths,
  Sim23MistakeRepair,
  Sim24YMachine,
  Sim25BorderABC,
  Sim26CalDiagonal,
  Sim27CalCross,
  Sim28MatchTriangles,
  Sim29RestaurantQ1,
  Sim30FlowerFlags,
} from './sims/MachinesCalSims';
import {
  Sim31SnailCycles,
  Sim32Cycling,
  Sim33PathMachine,
  Sim34TrainTimer,
  Sim35AddSubQ9,
  Sim36RopeFold,
  Sim37SharedSquares,
  Sim38TrafficSignal,
  Sim39GrowingSquares,
  Sim40FourColGrid,
} from './sims/PatternsAppsSims';

const SIM_COMPONENTS = {
  'CH04-S01': Sim01AgeDiff,
  'CH04-S02': Sim02MatchstickL,
  'CH04-S03': Sim03ShopBill,
  'CH04-S04': Sim04PolygonPerim,
  'CH04-S05': Sim05GardenPipe,
  'CH04-S06': Sim06Banknotes,
  'CH04-S07': Sim07FlourMill,
  'CH04-S08': Sim08WordsOrder,
  'CH04-S09': Sim09Calendar2x3,
  'CH04-S10': Sim10ArithRefresher,
  'CH04-S11': Sim11MultiplesFour,
  'CH04-S12': Sim12HiddenMult,
  'CH04-S13': Sim13SignedSub,
  'CH04-S14': Sim14RectPerim,
  'CH04-S15': Sim15PencilEraser,
  'CH04-S16': Sim16AreaTiles,
  'CH04-S17': Sim17TileSorter,
  'CH04-S18': Sim18RentalRefund,
  'CH04-S19': Sim19QuizScore,
  'CH04-S20': Sim20Distributive,
  'CH04-S21': Sim21Equivalence,
  'CH04-S22': Sim22SumPaths,
  'CH04-S23': Sim23MistakeRepair,
  'CH04-S24': Sim24YMachine,
  'CH04-S25': Sim25BorderABC,
  'CH04-S26': Sim26CalDiagonal,
  'CH04-S27': Sim27CalCross,
  'CH04-S28': Sim28MatchTriangles,
  'CH04-S29': Sim29RestaurantQ1,
  'CH04-S30': Sim30FlowerFlags,
  'CH04-S31': Sim31SnailCycles,
  'CH04-S32': Sim32Cycling,
  'CH04-S33': Sim33PathMachine,
  'CH04-S34': Sim34TrainTimer,
  'CH04-S35': Sim35AddSubQ9,
  'CH04-S36': Sim36RopeFold,
  'CH04-S37': Sim37SharedSquares,
  'CH04-S38': Sim38TrafficSignal,
  'CH04-S39': Sim39GrowingSquares,
  'CH04-S40': Sim40FourColGrid,
};

const PRESET_SLIDER_SYNC = {
  'CH04-S01': { a10: { a: 10 }, a18: { a: 18 }, rev: { a: 17 } },
  'CH04-S02': { n5: { n: 5 }, n7: { n: 7 } },
  'CH04-S03': { p1: { c: 7, j: 4 }, p2: { c: 8, j: 9 } },
  'CH04-S05': { k8: { k: 8 }, k15: { k: 15 } },
  'CH04-S07': { y2: { y: 2 }, y5: { y: 5 } },
  'CH04-S14': { r34: { l: 3, b: 4 }, r85: { l: 8, b: 5 } },
  'CH04-S28': { y5: { y: 5 } },
  'CH04-S32': { z0: { z: 0 }, z2: { z: 2 } },
  'CH04-S36': { r1: { r: 1 }, r5: { r: 5 }, r10: { r: 10 } },
  'CH04-S37': { w3: { w: 3 }, w10: { w: 10 } },
};

export default function Chapter04Page({ embedded = false, simId, onSimChange }) {
  const initialIdx = simId ? Math.max(0, CH04_SIMS.findIndex((s) => s.id === simId)) : 0;
  const [simIndex, setSimIndex] = useState(initialIdx);
  const activeSim = CH04_SIMS[simIndex];
  const [simState, setSimState] = useState(() => getInitialSimState(CH04_SIMS[initialIdx]));
  const [resetToken, setResetToken] = useState(0);

  function selectSim(nextIndex) {
    const clamped = (nextIndex + CH04_SIMS.length) % CH04_SIMS.length;
    setSimIndex(clamped);
    setSimState(getInitialSimState(CH04_SIMS[clamped]));
    onSimChange?.(CH04_SIMS[clamped].id);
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
          <select aria-label="Select Chapter 4 simulation" value={simIndex} onChange={(e) => selectSim(Number(e.target.value))} className="max-w-[210px] truncate rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-semibold text-slate-800 outline-none focus:border-teal-700 sm:max-w-[300px] sm:text-sm">
            {CH04_SIMS.map((sim, idx) => <option key={sim.id} value={idx}>{sim.num}. {sim.title}</option>)}
          </select>
          <button type="button" onClick={() => selectSim(simIndex + 1)} aria-label="Next simulation" className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50">
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>

        <div className={`hidden min-w-0 items-center gap-2 ${embedded ? 'xl:flex' : 'lg:flex'}`}>
          <span className="shrink-0 rounded-full bg-teal-700 px-2.5 py-1 text-[11px] font-bold text-white">Ch 4</span>
          <span className="max-w-[220px] truncate text-xs font-semibold text-slate-600">Expressions using Letter-Numbers</span>
          {!embedded && (
            <>
              <span className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] font-semibold text-teal-800">{activeSim.badge}</span>
              <span className="font-mono text-[11px] text-slate-500">{activeSim.pages}</span>
            </>
          )}
        </div>

        <div className="flex items-center gap-2">
          {!embedded && (
            <Link to="/class7/maths/part1/book/ch04" className="flex items-center gap-1.5 rounded-lg border border-teal-200 bg-teal-50 px-2.5 py-1.5 text-xs font-semibold text-teal-800 hover:bg-teal-100">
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
