import { useState } from 'react';
import { Link } from '../../../host/Link.jsx';
import { ArrowLeft, BookOpen, ChevronLeft, ChevronRight, RotateCcw } from 'lucide-react';
import { CH08_SIMS, getInitialSimState } from './ch08Configs';
import {
  Sim01WalkRepeat,
  Sim02FracTime,
  Sim03LandShares,
  Sim04InternetCost,
  Sim05MilkCal,
  Sim06Canal,
  Sim07OilSharing,
  Sim08MoonClock,
  Sim09MixedConvert,
  Sim10TortoiseHalf,
  Sim11TwoDirGrid,
  Sim12FracArea,
} from './sims/RepeatMultSims';
import {
  Sim13UnitGrid,
  Sim14NumDenMachine,
  Sim15CrossCancel,
  Sim16WaterTank,
  Sim17SomuLand,
  Sim18MixedRect,
  Sim19Saplings,
  Sim20WeightComp,
  Sim21ProductSize,
  Sim22SwapFactors,
  Sim23MissingFactor,
} from './sims/GridRuleAppsSims';
import {
  Sim24DivByWhole,
  Sim25Reciprocal,
  Sim26DivMachine,
  Sim27QuotientSize,
  Sim28TeaCups,
  Sim29AncientBrick,
  Sim30Fountains,
  Sim31NestedSquare,
  Sim32ShadedGallery,
  Sim33Dramma,
  Sim34CoinConvert,
  Sim35HistoryCards,
} from './sims/DivRecipAppsSims';
import {
  Sim36LaceRibbon,
  Sim37RotiFlour,
  Sim38Patiganita,
  Sim39NovelTracker,
  Sim40PetrolDist,
  Sim41TrainPlane,
  Sim42CakeShare,
  Sim43LargeBounds,
  Sim44AntColony,
  Sim45Telescoping,
  Sim46Queens,
} from './sims/ReviewChainChessSims';

const SIM_COMPONENTS = {
  'CH08-S01': Sim01WalkRepeat,
  'CH08-S02': Sim02FracTime,
  'CH08-S03': Sim03LandShares,
  'CH08-S04': Sim04InternetCost,
  'CH08-S05': Sim05MilkCal,
  'CH08-S06': Sim06Canal,
  'CH08-S07': Sim07OilSharing,
  'CH08-S08': Sim08MoonClock,
  'CH08-S09': Sim09MixedConvert,
  'CH08-S10': Sim10TortoiseHalf,
  'CH08-S11': Sim11TwoDirGrid,
  'CH08-S12': Sim12FracArea,
  'CH08-S13': Sim13UnitGrid,
  'CH08-S14': Sim14NumDenMachine,
  'CH08-S15': Sim15CrossCancel,
  'CH08-S16': Sim16WaterTank,
  'CH08-S17': Sim17SomuLand,
  'CH08-S18': Sim18MixedRect,
  'CH08-S19': Sim19Saplings,
  'CH08-S20': Sim20WeightComp,
  'CH08-S21': Sim21ProductSize,
  'CH08-S22': Sim22SwapFactors,
  'CH08-S23': Sim23MissingFactor,
  'CH08-S24': Sim24DivByWhole,
  'CH08-S25': Sim25Reciprocal,
  'CH08-S26': Sim26DivMachine,
  'CH08-S27': Sim27QuotientSize,
  'CH08-S28': Sim28TeaCups,
  'CH08-S29': Sim29AncientBrick,
  'CH08-S30': Sim30Fountains,
  'CH08-S31': Sim31NestedSquare,
  'CH08-S32': Sim32ShadedGallery,
  'CH08-S33': Sim33Dramma,
  'CH08-S34': Sim34CoinConvert,
  'CH08-S35': Sim35HistoryCards,
  'CH08-S36': Sim36LaceRibbon,
  'CH08-S37': Sim37RotiFlour,
  'CH08-S38': Sim38Patiganita,
  'CH08-S39': Sim39NovelTracker,
  'CH08-S40': Sim40PetrolDist,
  'CH08-S41': Sim41TrainPlane,
  'CH08-S42': Sim42CakeShare,
  'CH08-S43': Sim43LargeBounds,
  'CH08-S44': Sim44AntColony,
  'CH08-S45': Sim45Telescoping,
  'CH08-S46': Sim46Queens,
};

const PRESET_SLIDER_SYNC = {
  'CH08-S01': { h1: { h: 1 }, h3: { h: 3 }, h4: { h: 4 } },
  'CH08-S03': { n3: { n: 3 }, n5: { n: 5 } },
  'CH08-S06': { d3: { d: 3 }, d5: { d: 5 }, d8: { d: 8 } },
  'CH08-S07': { w1: { w: 1 }, w4: { w: 4 } },
  'CH08-S19': { n2: { n: 2 }, n3: { n: 3 }, n4: { n: 4 } },
  'CH08-S24': { n2: { n: 2 }, n3: { n: 3 }, n4: { n: 4 } },
  'CH08-S45': { n3: { n: 3 }, n5: { n: 5 }, n10: { n: 10 } },
};

export default function Chapter08Page({ embedded = false, simId, onSimChange }) {
  const initialIdx = simId ? Math.max(0, CH08_SIMS.findIndex((s) => s.id === simId)) : 0;
  const [simIndex, setSimIndex] = useState(initialIdx);
  const activeSim = CH08_SIMS[simIndex];
  const [simState, setSimState] = useState(() => getInitialSimState(CH08_SIMS[initialIdx]));
  const [resetToken, setResetToken] = useState(0);

  function selectSim(nextIndex) {
    const clamped = (nextIndex + CH08_SIMS.length) % CH08_SIMS.length;
    setSimIndex(clamped);
    setSimState(getInitialSimState(CH08_SIMS[clamped]));
    onSimChange?.(CH08_SIMS[clamped].id);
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
          <select aria-label="Select Chapter 8 simulation" value={simIndex} onChange={(e) => selectSim(Number(e.target.value))} className="max-w-[210px] truncate rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-semibold text-slate-800 outline-none focus:border-teal-700 sm:max-w-[300px] sm:text-sm">
            {CH08_SIMS.map((sim, idx) => <option key={sim.id} value={idx}>{sim.num}. {sim.title}</option>)}
          </select>
          <button type="button" onClick={() => selectSim(simIndex + 1)} aria-label="Next simulation" className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50">
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>

        <div className={`hidden min-w-0 items-center gap-2 ${embedded ? 'xl:flex' : 'lg:flex'}`}>
          <span className="shrink-0 rounded-full bg-teal-700 px-2.5 py-1 text-[11px] font-bold text-white">Ch 8</span>
          <span className="max-w-[220px] truncate text-xs font-semibold text-slate-600">Working with Fractions</span>
          {!embedded && (
            <>
              <span className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] font-semibold text-teal-800">{activeSim.badge}</span>
              <span className="font-mono text-[11px] text-slate-500">{activeSim.pages}</span>
            </>
          )}
        </div>

        <div className="flex items-center gap-2">
          {!embedded && (
            <Link to="/class7/maths/part1/book/ch08" className="flex items-center gap-1.5 rounded-lg border border-teal-200 bg-teal-50 px-2.5 py-1.5 text-xs font-semibold text-teal-800 hover:bg-teal-100">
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
