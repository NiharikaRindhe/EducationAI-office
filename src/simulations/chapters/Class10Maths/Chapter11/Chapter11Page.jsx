import { startAt } from '../../../host/startAt.js';
import { useEffect, useState } from 'react';
import { Link } from '../../../host/Link.jsx';
import { ArrowLeft, BookOpen, ChevronLeft, ChevronRight, RotateCcw } from 'lucide-react';
import { AC_SIMS, getPreset, getInitialAcState, getVisibleAcSliders, constrain, variant } from './ch11Configs';
import { solve } from './acMath';
import { Stage } from './sims/acKit';
import { AcDock } from './sims/AcDock';
import { Sim01Regions, Sim02Sectors, Sim03Area, Sim04Arc, Sim05Segment, Sim06Segments, Sim07Fraction } from './sims/CircleRegionSims';
import { Sim08Clock, Sim09Horse, Sim10Brooch, Sim11Umbrella, Sim12Wiper, Sim13Lighthouse } from './sims/AppliedCircleSims';
import { Sim14Cover, Sim15Mission } from './sims/PatternMissionSims';
const SIM_COMPONENTS=[Sim01Regions,Sim02Sectors,Sim03Area,Sim04Arc,Sim05Segment,Sim06Segments,Sim07Fraction,Sim08Clock,Sim09Horse,Sim10Brooch,Sim11Umbrella,Sim12Wiper,Sim13Lighthouse,Sim14Cover,Sim15Mission];
const iconButton='flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50 focus-visible:outline focus-visible:outline-teal-700';
export default function Chapter11Page({ simId } = {}){
 const [index,setIndex]=useState(() => startAt(AC_SIMS, simId)),[state,setState]=useState(()=>getInitialAcState(AC_SIMS[startAt(AC_SIMS, simId)])),[history,setHistory]=useState([]),[playing,setPlaying]=useState(false),[completed,setCompleted]=useState({}),[solved,setSolved]=useState(false),[revision,setRevision]=useState(0);
 const sim=AC_SIMS[index],preset=getPreset(sim,state),controls=getVisibleAcSliders(sim,state),model=solve(preset.kind,state.values),Visual=SIM_COMPONENTS[index],hidden=preset.mode==='challenge'&&!solved;
 useEffect(()=>{if(!playing)return undefined;const timer=setInterval(()=>setState(s=>{const next=Math.min(100,s.progress+1);if(next>=100)queueMicrotask(()=>setPlaying(false));return {...s,progress:next};}),55);return ()=>clearInterval(timer);},[playing]);
 function resetLocal(){setPlaying(false);setSolved(false);setRevision(n=>n+1);}
 function selectSim(i){const next=(i+AC_SIMS.length)%AC_SIMS.length;setIndex(next);setState(getInitialAcState(AC_SIMS[next]));setHistory([]);resetLocal();}
 function remember(){setHistory(h=>[...h,state].slice(-60));}
 function choosePreset(id){remember();setState(getInitialAcState(sim,id));resetLocal();}
 function reset(){remember();setState(getInitialAcState(sim,preset.id));resetLocal();}
 function undo(){if(!history.length)return;setState(history[history.length-1]);setHistory(h=>h.slice(0,-1));resetLocal();}
 function control(k,v){remember();setPlaying(false);setState(old=>({...old,values:constrain(old.values,k,v,controls),progress:preset.mode==='explore'?100:old.progress}));}
 function progress(n){setPlaying(false);setState(s=>({...s,progress:n}));}
 function play(){if(playing){setPlaying(false);return;}if(state.progress>=100)setState(s=>({...s,progress:0}));setPlaying(true);}
 function feature(f){remember();setState(s=>({...s,feature:f}));}
 function newValues(){remember();setState(s=>variant(sim,s));resetLocal();}
 function complete(){setSolved(true);setCompleted(old=>({...old,[sim.id]:[...new Set([...(old[sim.id]||[]),preset.id])]}));}
 return <div className="flex h-[100dvh] w-full flex-col bg-[#f5f7f6] text-slate-900"><header className="flex shrink-0 flex-wrap items-center justify-between gap-2 border-b border-slate-200 bg-white px-3 py-2.5 sm:px-4"><div className="flex min-w-0 flex-1 items-center gap-1.5 sm:flex-none sm:gap-2"><Link to="/games" aria-label="Back to subjects" className={iconButton}><ArrowLeft className="h-4 w-4"/></Link><button type="button" onClick={()=>selectSim(index-1)} aria-label="Previous simulation" className={iconButton}><ChevronLeft className="h-4 w-4"/></button><select aria-label="Select Areas Related to Circles simulation" value={index} onChange={e=>selectSim(Number(e.target.value))} className="min-w-0 flex-1 truncate rounded-lg border border-slate-200 bg-slate-50 px-2 py-1.5 text-sm font-semibold outline-none focus:border-teal-700 sm:max-w-[280px]">{AC_SIMS.map((s,i)=><option key={s.id} value={i}>{s.num}. {s.title}</option>)}</select><button type="button" onClick={()=>selectSim(index+1)} aria-label="Next simulation" className={iconButton}><ChevronRight className="h-4 w-4"/></button></div><div className="hidden max-w-[42vw] truncate rounded-full border border-slate-200 bg-slate-50 px-3 py-1 font-mono text-xs font-semibold text-teal-700 lg:block">{preset.mode==='challenge'?'Challenge · unknowns hidden':sim.equation}</div><div className="flex shrink-0 gap-2"><Link to="/class10/maths/book/ch11" className="flex items-center gap-1.5 rounded-lg border border-teal-200 bg-teal-50 px-2.5 py-1.5 text-xs font-semibold text-teal-800"><BookOpen className="h-3.5 w-3.5"/> PDF Book</Link><button type="button" onClick={reset} className="flex items-center gap-1.5 rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-semibold text-slate-600"><RotateCcw className="h-3.5 w-3.5"/> Reset</button></div></header>
 <main className="flex min-h-0 flex-1 items-center justify-center overflow-hidden p-2 sm:p-4"><div className="flex h-full w-full max-w-4xl items-center justify-center rounded-2xl border border-slate-200 bg-white p-2 shadow-sm sm:p-4">{model.error?<p role="alert" className="text-center font-semibold text-rose-700">{model.error}</p>:<Stage sim={sim} model={model} preset={preset} progress={state.progress} solved={solved}><Visual model={model} preset={preset} values={state.values} progress={state.progress} feature={state.feature} onControl={control} hidden={hidden}/></Stage>}</div></main>
 <footer className="max-h-[48dvh] shrink-0 overflow-y-auto border-t border-slate-200 bg-white px-3 py-2.5 sm:px-4"><div className="mx-auto max-w-4xl"><AcDock key={`${sim.id}-${preset.id}-${state.attempt}-${revision}`} sim={sim} preset={preset} model={model} state={state} controls={controls} onPreset={choosePreset} onControl={control} onProgress={progress} onPlay={play} playing={playing} onFeature={feature} onUndo={undo} canUndo={history.length>0} onNewVariant={newValues} onComplete={complete} completed={completed[sim.id]||[]}/></div></footer></div>;
}
