import { useState } from 'react';
import { Link } from '../../../host/Link.jsx';
import { ArrowLeft, BookOpen, ChevronLeft, ChevronRight, RotateCcw } from 'lucide-react';
import ParamDock from '../../Class10Science/shared/ParamDock';
import { CH11_SIMS, initialState } from './ch11Configs';
import { Diary, PhaseLab, SkyTiming, Eclipses } from './sims/MoonSims';
import { SolarCycles, LunarCalendar, CivilCalendar, Seasonal } from './sims/CalendarSims';
import { Satellites, Tides } from './sims/SatelliteSims';
const SIM_COMPONENTS=[Diary,PhaseLab,SkyTiming,Eclipses,SolarCycles,LunarCalendar,CivilCalendar,Seasonal,Satellites,Tides];
export default function Chapter11Page({embedded=false,simId,onSimChange}={}){
 const requested=simId||new URLSearchParams(window.location.search).get('sim');
 const [simIndex,setSimIndex]=useState(()=>Math.max(0,CH11_SIMS.findIndex(s=>s.id===requested)));
 const [simState,setSimState]=useState(initialState);
 const activeSim=CH11_SIMS[simIndex];
 const SimVisual=SIM_COMPONENTS[simIndex];
 const headerEquation=activeSim.title;
 function selectSim(i){const next=(i+CH11_SIMS.length)%CH11_SIMS.length;setSimIndex(next);setSimState(initialState());onSimChange?.(CH11_SIMS[next].id);}
 function writeValue(key,value){setSimState(s=>({...s,values:{...s.values,[key]:Number(value)}}));}
 function handleReset(){setSimState(initialState());}
  return (
    <div className={`flex w-full flex-col bg-[#f5f7f6] text-slate-900 select-none ${embedded?'h-full min-h-0':'h-screen'}`}>
      <header className="flex items-center justify-between gap-3 border-b border-slate-200 bg-white px-4 py-2.5">
        <div className="flex items-center gap-2 min-w-0">
          {!embedded&&<Link to="/games" aria-label="Back to subjects" className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50">
            <ArrowLeft className="h-4 w-4" />
          </Link>}
          <button type="button" onClick={() => selectSim(simIndex - 1)} aria-label="Previous simulation" className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50">
            <ChevronLeft className="h-4 w-4" />
          </button>
          <select aria-label="Select Chapter 11 simulation" value={simIndex} onChange={(event) => selectSim(Number(event.target.value))} className="max-w-[260px] truncate rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-sm font-semibold text-slate-800 outline-none focus:border-teal-700">
            {CH11_SIMS.map((sim, index) => (
              <option key={sim.id} value={index}>{sim.num}. {sim.title}</option>
            ))}
          </select>
          <button type="button" onClick={() => selectSim(simIndex + 1)} aria-label="Next simulation" className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50">
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
        <div className="hidden max-w-[42vw] truncate sm:flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-3 py-1 font-mono text-xs font-semibold text-teal-700">
          {headerEquation}
        </div>
        <div className="flex items-center gap-2">
          {!embedded&&<Link to="/class8/science/book/ch11" className="flex items-center gap-1.5 rounded-lg border border-teal-200 bg-teal-50 px-2.5 py-1.5 text-xs font-semibold text-teal-800 hover:bg-teal-100">
            <BookOpen className="h-3.5 w-3.5" />
            PDF Book
          </Link>}
          <button type="button" onClick={handleReset} className="flex items-center gap-1.5 rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-semibold text-slate-600 hover:bg-slate-50">
            <RotateCcw className="h-3.5 w-3.5" />
            Reset
          </button>
        </div>
      </header>
      <main className="flex flex-1 items-center justify-center overflow-hidden p-3 sm:p-4">
        <div className="flex h-full w-full max-w-4xl items-center justify-center rounded-2xl border border-slate-200 bg-white p-3 shadow-sm sm:p-4">
          {SimVisual && <SimVisual preset={simState.preset} values={simState.values} />}
        </div>
      </main>
      <footer className="max-h-[42vh] overflow-y-auto border-t border-slate-200 bg-white px-4 py-3">
        <div className="mx-auto max-w-4xl">
          <ParamDock
            idea={activeSim.idea}
            presets={activeSim.presets}
            activePreset={simState.preset}
            onPreset={(presetId) => setSimState({preset:presetId,values:{progress:0}})}
            story={[]}
            progress={simState.values.progress ?? 0}
            onProgress={(at) => writeValue('progress', at)}
            shortcuts={[]}
            values={simState.values}
            onShortcut={() => {}}
            controls={activeSim.num===7 && Number(simState.preset)<6 ? [] : activeSim.sliders}
            onControl={writeValue}
          />
        </div>
      </footer>
    </div>
  );
}
