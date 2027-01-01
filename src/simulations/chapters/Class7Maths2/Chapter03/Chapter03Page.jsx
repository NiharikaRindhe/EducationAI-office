import { useState } from 'react';
import { Link } from '../../../host/Link.jsx';
import { ArrowLeft, BookOpen, ChevronLeft, ChevronRight, RotateCcw } from 'lucide-react';
import { CH03_SIMS, getInitialSimState } from './ch03Configs';
import {
  Sim01FloorTiles,
  Sim02RiceBags,
  Sim03JumpJackpot,
  Sim04Sieve,
  Sim05PrimeLadder,
  Sim06UniquenessTrees,
  Sim07SubpartFactors,
  Sim08ConjectureLab,
  Sim09CompositeTrap,
  Sim10HcfVenn,
  Sim11MinExpHcf,
} from './sims/HcfPrimesSims';
import {
  Sim12ToranAlign,
  Sim13GajakCalendar,
  Sim14IdliVada,
  Sim15MultipleContains,
  Sim16MaxExpLcm,
  Sim17BlueStars,
  Sim18AlgebraGeneral,
  Sim19ScalingLab,
  Sim20CoprimeMult,
} from './sims/LcmPatternsSims';
import {
  Sim21CombinedLadder,
  Sim22CompositeShortcut,
  Sim23HcfLcmProduct,
  Sim24Cowherd,
  Sim25CubeInBox,
  Sim26RemainderQ8Q9,
  Sim27DogRabbit,
  Sim28Mahavira,
  Sim29MysteryColours,
} from './sims/LaddersPuzzlesSims';

const SIM_COMPONENTS = {
  'CH03-S01': Sim01FloorTiles,
  'CH03-S02': Sim02RiceBags,
  'CH03-S03': Sim03JumpJackpot,
  'CH03-S04': Sim04Sieve,
  'CH03-S05': Sim05PrimeLadder,
  'CH03-S06': Sim06UniquenessTrees,
  'CH03-S07': Sim07SubpartFactors,
  'CH03-S08': Sim08ConjectureLab,
  'CH03-S09': Sim09CompositeTrap,
  'CH03-S10': Sim10HcfVenn,
  'CH03-S11': Sim11MinExpHcf,
  'CH03-S12': Sim12ToranAlign,
  'CH03-S13': Sim13GajakCalendar,
  'CH03-S14': Sim14IdliVada,
  'CH03-S15': Sim15MultipleContains,
  'CH03-S16': Sim16MaxExpLcm,
  'CH03-S17': Sim17BlueStars,
  'CH03-S18': Sim18AlgebraGeneral,
  'CH03-S19': Sim19ScalingLab,
  'CH03-S20': Sim20CoprimeMult,
  'CH03-S21': Sim21CombinedLadder,
  'CH03-S22': Sim22CompositeShortcut,
  'CH03-S23': Sim23HcfLcmProduct,
  'CH03-S24': Sim24Cowherd,
  'CH03-S25': Sim25CubeInBox,
  'CH03-S26': Sim26RemainderQ8Q9,
  'CH03-S27': Sim27DogRabbit,
  'CH03-S28': Sim28Mahavira,
  'CH03-S29': Sim29MysteryColours,
};

const PRESET_SLIDER_SYNC = {
  'CH03-S01': { t2: { tile: 2 }, t3: { tile: 3 }, t4: { tile: 4 }, t6: { tile: 6 } },
  'CH03-S02': { w6: { w: 6 }, w8: { w: 8 }, w12: { w: 12 } },
  'CH03-S12': { p6_8: { a: 6, b: 8 }, p5_7: { a: 5, b: 7 }, p4_10: { a: 4, b: 10 } },
  'CH03-S19': { k1: { k: 1 }, k2: { k: 2 }, k5: { k: 5 } },
  'CH03-S27': { l0: { leap: 0 }, l40: { leap: 40 }, l75: { leap: 75 } },
};

export default function Chapter03Page({ embedded = false, simId, onSimChange }) {
  const initialIdx = simId ? Math.max(0, CH03_SIMS.findIndex((s) => s.id === simId)) : 0;
  const [simIndex, setSimIndex] = useState(initialIdx);
  const activeSim = CH03_SIMS[simIndex];
  const [simState, setSimState] = useState(() => getInitialSimState(CH03_SIMS[initialIdx]));
  const [resetToken, setResetToken] = useState(0);

  function selectSim(nextIndex) {
    const clamped = (nextIndex + CH03_SIMS.length) % CH03_SIMS.length;
    setSimIndex(clamped);
    setSimState(getInitialSimState(CH03_SIMS[clamped]));
    onSimChange?.(CH03_SIMS[clamped].id);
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
          <select aria-label="Select Chapter 3 simulation" value={simIndex} onChange={(e) => selectSim(Number(e.target.value))} className="max-w-[210px] truncate rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-semibold text-slate-800 outline-none focus:border-teal-700 sm:max-w-[300px] sm:text-sm">
            {CH03_SIMS.map((sim, idx) => <option key={sim.id} value={idx}>{sim.num}. {sim.title}</option>)}
          </select>
          <button type="button" onClick={() => selectSim(simIndex + 1)} aria-label="Next simulation" className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50">
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>

        <div className={`hidden min-w-0 items-center gap-2 ${embedded ? 'xl:flex' : 'lg:flex'}`}>
          <span className="shrink-0 rounded-full bg-teal-700 px-2.5 py-1 text-[11px] font-bold text-white">Ch 3</span>
          <span className="max-w-[220px] truncate text-xs font-semibold text-slate-600">Finding Common Ground</span>
          {!embedded && (
            <>
              <span className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] font-semibold text-teal-800">{activeSim.badge}</span>
              <span className="font-mono text-[11px] text-slate-500">{activeSim.pages}</span>
            </>
          )}
        </div>

        <div className="flex items-center gap-2">
          {!embedded && (
            <Link to="/class7/maths/part2/book/ch03" className="flex items-center gap-1.5 rounded-lg border border-teal-200 bg-teal-50 px-2.5 py-1.5 text-xs font-semibold text-teal-800 hover:bg-teal-100">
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
