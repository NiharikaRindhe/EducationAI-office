import { useState } from 'react';
import { Link } from '../../../host/Link.jsx';
import { ArrowLeft, BookOpen, ChevronLeft, ChevronRight, RotateCcw } from 'lucide-react';
import { CH04_SIMS, getInitialSimState } from './ch04Configs';
import {
  Sim01SpiceMass,
  Sim02ExpandedPV,
  Sim03DivPow10,
  Sim04MulPow10,
  Sim05PenStrips,
  Sim06FuelBridge,
  Sim07SchoolWalk,
  Sim08AreaDecimal,
  Sim09PlaceCounter,
  Sim10TrailingZero,
  Sim11ProductSize,
  Sim12ClothBill,
  Sim13CoinProfit,
} from './sims/RecapMultSims';
import {
  Sim14RibbonCutter,
  Sim15LongDivWhole,
  Sim16LongDivDec,
  Sim17LongDiv8,
  Sim18PlaceholderZero,
  Sim19ShiftFamily,
  Sim20DivisorScaler,
  Sim21RemainderLoop,
  Sim22Cyclic142857,
  Sim23QuotientMagnitude,
  Sim24Pow2Pow5,
} from './sims/DivisionCyclesSims';
import {
  Sim25OrbitDrift,
  Sim26Gregorian,
  Sim27BestBuy,
  Sim28Bookshelf,
  Sim29MetricStairs,
  Sim30DivGrid,
  Sim31DigitOptimiser,
  Sim32Hidato,
} from './sims/LeapAppsPuzzleSims';

const SIM_COMPONENTS = {
  'CH04-S01': Sim01SpiceMass,
  'CH04-S02': Sim02ExpandedPV,
  'CH04-S03': Sim03DivPow10,
  'CH04-S04': Sim04MulPow10,
  'CH04-S05': Sim05PenStrips,
  'CH04-S06': Sim06FuelBridge,
  'CH04-S07': Sim07SchoolWalk,
  'CH04-S08': Sim08AreaDecimal,
  'CH04-S09': Sim09PlaceCounter,
  'CH04-S10': Sim10TrailingZero,
  'CH04-S11': Sim11ProductSize,
  'CH04-S12': Sim12ClothBill,
  'CH04-S13': Sim13CoinProfit,
  'CH04-S14': Sim14RibbonCutter,
  'CH04-S15': Sim15LongDivWhole,
  'CH04-S16': Sim16LongDivDec,
  'CH04-S17': Sim17LongDiv8,
  'CH04-S18': Sim18PlaceholderZero,
  'CH04-S19': Sim19ShiftFamily,
  'CH04-S20': Sim20DivisorScaler,
  'CH04-S21': Sim21RemainderLoop,
  'CH04-S22': Sim22Cyclic142857,
  'CH04-S23': Sim23QuotientMagnitude,
  'CH04-S24': Sim24Pow2Pow5,
  'CH04-S25': Sim25OrbitDrift,
  'CH04-S26': Sim26Gregorian,
  'CH04-S27': Sim27BestBuy,
  'CH04-S28': Sim28Bookshelf,
  'CH04-S29': Sim29MetricStairs,
  'CH04-S30': Sim30DivGrid,
  'CH04-S31': Sim31DigitOptimiser,
  'CH04-S32': Sim32Hidato,
};

const PRESET_SLIDER_SYNC = {
  'CH04-S01': { g50: { g: 50 }, g100: { g: 100 }, g25: { g: 25 }, g250: { g: 250 } },
  'CH04-S05': { n5: { count: 5 }, n8: { count: 8 } },
  'CH04-S07': { d1: { days: 1 }, d6: { days: 6 } },
  'CH04-S22': { k1: { k: 1 }, k3: { k: 3 }, k7: { k: 7 } },
  'CH04-S28': { b25: { thick: 2.5 }, b27: { thick: 2.7 } },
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
          <span className="max-w-[220px] truncate text-xs font-semibold text-slate-600">Another Peek Beyond the Point</span>
          {!embedded && (
            <>
              <span className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] font-semibold text-teal-800">{activeSim.badge}</span>
              <span className="font-mono text-[11px] text-slate-500">{activeSim.pages}</span>
            </>
          )}
        </div>

        <div className="flex items-center gap-2">
          {!embedded && (
            <Link to="/class7/maths/part2/book/ch04" className="flex items-center gap-1.5 rounded-lg border border-teal-200 bg-teal-50 px-2.5 py-1.5 text-xs font-semibold text-teal-800 hover:bg-teal-100">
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
