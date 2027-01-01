import { useState } from 'react';
import { Link } from '../../../host/Link.jsx';
import { ArrowLeft, BookOpen, ChevronLeft, ChevronRight, RotateCcw } from 'lucide-react';
import { CH06_SIMS, getInitialSimState } from './ch06Configs';
import {
  Sim01HeightQueue,
  Sim02TargetQueue,
  Sim03HeightStatements,
  Sim04PairingCounter,
  Sim05EvenSum,
  Sim06OddSum,
  Sim07FiveOdds,
  Sim08SiblingAge,
  Sim09MixedParity,
  Sim10PiggyBank,
  Sim11ParitySub,
} from './sims/QueueParitySims';
import {
  Sim12GridProduct,
  Sim13ExprParity,
  Sim14EvenOddGen,
  Sim15MissingEvens,
  Sim16RowColGrid,
  Sim17GridTargets,
  Sim18ImpossibleGrid,
  Sim19MagicChecker,
  Sim20CentreDetective,
  Sim21MagicBoundary,
} from './sims/ExprGridSims';
import {
  Sim22Symmetries,
  Sim23Transform,
  Sim24Generalised,
  Sim25ZeroNoncon,
  Sim26Chautisa,
  Sim27CultureSquares,
  Sim28RhythmBuilder,
  Sim29RhythmEnum,
  Sim30Virahanka,
  Sim31SeqParity,
} from './sims/MagicHistSims';
import {
  Sim32Flowers,
  Sim33Stairs,
  Sim34SeqBidirectional,
  Sim35CryptT,
  Sim36CryptK2,
  Sim37CryptGallery,
  Sim38LightSwitch,
  Sim39BookSheets,
  Sim40ParityGrid,
  Sim41Sum100,
  Sim42StatementsQ10,
} from './sims/SeqCryptReviewSims';

const SIM_COMPONENTS = {
  'CH06-S01': Sim01HeightQueue,
  'CH06-S02': Sim02TargetQueue,
  'CH06-S03': Sim03HeightStatements,
  'CH06-S04': Sim04PairingCounter,
  'CH06-S05': Sim05EvenSum,
  'CH06-S06': Sim06OddSum,
  'CH06-S07': Sim07FiveOdds,
  'CH06-S08': Sim08SiblingAge,
  'CH06-S09': Sim09MixedParity,
  'CH06-S10': Sim10PiggyBank,
  'CH06-S11': Sim11ParitySub,
  'CH06-S12': Sim12GridProduct,
  'CH06-S13': Sim13ExprParity,
  'CH06-S14': Sim14EvenOddGen,
  'CH06-S15': Sim15MissingEvens,
  'CH06-S16': Sim16RowColGrid,
  'CH06-S17': Sim17GridTargets,
  'CH06-S18': Sim18ImpossibleGrid,
  'CH06-S19': Sim19MagicChecker,
  'CH06-S20': Sim20CentreDetective,
  'CH06-S21': Sim21MagicBoundary,
  'CH06-S22': Sim22Symmetries,
  'CH06-S23': Sim23Transform,
  'CH06-S24': Sim24Generalised,
  'CH06-S25': Sim25ZeroNoncon,
  'CH06-S26': Sim26Chautisa,
  'CH06-S27': Sim27CultureSquares,
  'CH06-S28': Sim28RhythmBuilder,
  'CH06-S29': Sim29RhythmEnum,
  'CH06-S30': Sim30Virahanka,
  'CH06-S31': Sim31SeqParity,
  'CH06-S32': Sim32Flowers,
  'CH06-S33': Sim33Stairs,
  'CH06-S34': Sim34SeqBidirectional,
  'CH06-S35': Sim35CryptT,
  'CH06-S36': Sim36CryptK2,
  'CH06-S37': Sim37CryptGallery,
  'CH06-S38': Sim38LightSwitch,
  'CH06-S39': Sim39BookSheets,
  'CH06-S40': Sim40ParityGrid,
  'CH06-S41': Sim41Sum100,
  'CH06-S42': Sim42StatementsQ10,
};

const PRESET_SLIDER_SYNC = {
  'CH06-S04': { n8: { n: 8 }, n9: { n: 9 }, n12: { n: 12 } },
  'CH06-S08': { a51: { age: 51 }, a55: { age: 55 }, a56: { age: 56 } },
  'CH06-S14': { n5: { n: 5 }, n25: { n: 25 }, n100: { n: 100 } },
  'CH06-S24': { m5: { m: 5 }, m20: { m: 20 }, m25: { m: 25 } },
  'CH06-S29': { n4: { n: 4 }, n5: { n: 5 }, n6: { n: 6 } },
  'CH06-S33': { s4: { s: 4 }, s6: { s: 6 }, s8: { s: 8 } },
  'CH06-S35': { t2: { t: 2 }, t5: { t: 5 } },
  'CH06-S36': { k6: { k: 6 }, k7: { k: 7 }, k8: { k: 8 } },
  'CH06-S38': { t10: { toggles: 10 }, t77: { toggles: 77 } },
};

export default function Chapter06Page({ embedded = false, simId, onSimChange }) {
  const initialIdx = simId ? Math.max(0, CH06_SIMS.findIndex((s) => s.id === simId)) : 0;
  const [simIndex, setSimIndex] = useState(initialIdx);
  const activeSim = CH06_SIMS[simIndex];
  const [simState, setSimState] = useState(() => getInitialSimState(CH06_SIMS[initialIdx]));
  const [resetToken, setResetToken] = useState(0);

  function selectSim(nextIndex) {
    const clamped = (nextIndex + CH06_SIMS.length) % CH06_SIMS.length;
    setSimIndex(clamped);
    setSimState(getInitialSimState(CH06_SIMS[clamped]));
    onSimChange?.(CH06_SIMS[clamped].id);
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
          <select aria-label="Select Chapter 6 simulation" value={simIndex} onChange={(e) => selectSim(Number(e.target.value))} className="max-w-[210px] truncate rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-semibold text-slate-800 outline-none focus:border-teal-700 sm:max-w-[300px] sm:text-sm">
            {CH06_SIMS.map((sim, idx) => <option key={sim.id} value={idx}>{sim.num}. {sim.title}</option>)}
          </select>
          <button type="button" onClick={() => selectSim(simIndex + 1)} aria-label="Next simulation" className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50">
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>

        <div className={`hidden min-w-0 items-center gap-2 ${embedded ? 'xl:flex' : 'lg:flex'}`}>
          <span className="shrink-0 rounded-full bg-teal-700 px-2.5 py-1 text-[11px] font-bold text-white">Ch 6</span>
          <span className="max-w-[220px] truncate text-xs font-semibold text-slate-600">Number Play</span>
          {!embedded && (
            <>
              <span className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] font-semibold text-teal-800">{activeSim.badge}</span>
              <span className="font-mono text-[11px] text-slate-500">{activeSim.pages}</span>
            </>
          )}
        </div>

        <div className="flex items-center gap-2">
          {!embedded && (
            <Link to="/class7/maths/part1/book/ch06" className="flex items-center gap-1.5 rounded-lg border border-teal-200 bg-teal-50 px-2.5 py-1.5 text-xs font-semibold text-teal-800 hover:bg-teal-100">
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
