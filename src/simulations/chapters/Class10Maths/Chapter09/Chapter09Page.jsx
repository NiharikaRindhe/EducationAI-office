import { startAt } from '../../../host/startAt.js';
import { useEffect, useState } from 'react';
import { Link } from '../../../host/Link.jsx';
import { ArrowLeft, BookOpen, ChevronLeft, ChevronRight, RotateCcw } from 'lucide-react';
import { AT_SIMS, applyAtPreset, clampAtValue, getInitialAtState, getPreset, getVisibleAtSliders, generateAtVariant } from './ch09Configs';
import { solve, angle } from './atMath';
import { AtDock } from './sims/AtDock';
import { Sim01Sight, Sim02Angles, Sim03Ratios, Sim04Tower, Sim05EyeHeight, Sim06Ladder } from './sims/SightTriangleSims';
import { Sim07Inclined, Sim08Tree, Sim09Nested, Sim10Shadow, Sim11MovingObserver } from './sims/StructureSims';
import { Sim12Buildings, Sim13Water, Sim14Ships, Sim15Motion, Sim16Mission } from './sims/SurveyMotionSims';
const SIM_COMPONENTS={'AT-01':Sim01Sight,'AT-02':Sim02Angles,'AT-03':Sim03Ratios,'AT-04':Sim04Tower,'AT-05':Sim05EyeHeight,'AT-06':Sim06Ladder,'AT-07':Sim07Inclined,'AT-08':Sim08Tree,'AT-09':Sim09Nested,'AT-10':Sim10Shadow,'AT-11':Sim11MovingObserver,'AT-12':Sim12Buildings,'AT-13':Sim13Water,'AT-14':Sim14Ships,'AT-15':Sim15Motion,'AT-16':Sim16Mission};
const iconButton='flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50 focus-visible:outline focus-visible:outline-teal-700';
const initialOverlay=()=>({sight:true,triangle:false,angles:false});
export default function Chapter09Page({ simId } = {}){
 const [simIndex,setSimIndex]=useState(() => startAt(AT_SIMS, simId)),[state,setState]=useState(()=>getInitialAtState(AT_SIMS[startAt(AT_SIMS, simId)])),[playing,setPlaying]=useState(false),[overlay,setOverlay]=useState(initialOverlay),[done,setDone]=useState({}),[solved,setSolved]=useState(false);
 const sim=AT_SIMS[simIndex],preset=getPreset(sim,state),controls=getVisibleAtSliders(sim,state),challenge=preset.mode==='challenge',progress=state.values.progress??0,model=solve(preset.kind,state.values,challenge?0:progress/100),Visual=SIM_COMPONENTS[sim.id];
 useEffect(()=>{if(!playing)return undefined;const timer=setInterval(()=>{setState(old=>{const next=Math.min(100,(old.values.progress??0)+1);if(next>=100)queueMicrotask(()=>setPlaying(false));return {...old,values:{...old.values,progress:next}};});},60);return ()=>clearInterval(timer);},[playing]);
 function clearLocal(){setPlaying(false);setOverlay(initialOverlay());setSolved(false);}
 function selectSim(index){const next=(index+AT_SIMS.length)%AT_SIMS.length;setSimIndex(next);setState(getInitialAtState(AT_SIMS[next]));clearLocal();}
 function selectPreset(id){setState(old=>applyAtPreset(sim,old,id));clearLocal();}
 function newVariant(){setState(old=>generateAtVariant(sim,old));clearLocal();}
 function reset(){setState(old=>applyAtPreset(sim,old,preset.id));clearLocal();}
 function writeValue(key,raw){const c=controls.find(item=>item.key===key);setState(old=>({...old,values:{...old.values,[key]:c?clampAtValue(c,raw):raw}}));}
 function changeProgress(n){setPlaying(false);writeValue('progress',n);setOverlay(o=>({...o,sight:true,triangle:n>=50,angles:n>=50}));}
 function play(){if(playing){setPlaying(false);return;}if(progress>=100)writeValue('progress',0);setOverlay({sight:true,triangle:true,angles:true});setPlaying(true);}
 function drag(h,d){const patch=['rope','kite','slide'].includes(preset.kind)?{a:angle(h,d),...(preset.kind==='rope'?{L:Math.hypot(h,d)}:{h})}:{h,d};setState(old=>{const values={...old.values};for(const [key,value] of Object.entries(patch)){const c=controls.find(c=>c.key===key);if(c)values[key]=clampAtValue(c,value);}return {...old,values};});}
 function swap(){setState(old=>({...old,values:{...old.values,e:old.values.h,h:old.values.e}}));}
 function complete(){setSolved(true);setDone(old=>({...old,[sim.id]:[...new Set([...(old[sim.id]||[]),preset.id])]}));}
 return <div className="flex h-[100dvh] w-full flex-col bg-[#f5f7f6] text-slate-900">
  <header className="flex shrink-0 flex-wrap items-center justify-between gap-2 border-b border-slate-200 bg-white px-3 py-2.5 sm:px-4">
   <div className="flex min-w-0 flex-1 items-center gap-1.5 sm:flex-none sm:gap-2"><Link to="/games" aria-label="Back to subjects" className={iconButton}><ArrowLeft className="h-4 w-4"/></Link><button type="button" onClick={()=>selectSim(simIndex-1)} aria-label="Previous simulation" className={iconButton}><ChevronLeft className="h-4 w-4"/></button><select aria-label="Select Applications of Trigonometry simulation" className="min-w-0 flex-1 truncate rounded-lg border border-slate-200 bg-slate-50 px-2 py-1.5 text-sm font-semibold outline-none focus:border-teal-700 sm:max-w-[280px]" value={simIndex} onChange={ev=>selectSim(Number(ev.target.value))}>{AT_SIMS.map((s,i)=><option key={s.id} value={i}>{s.num}. {s.title}</option>)}</select><button type="button" onClick={()=>selectSim(simIndex+1)} aria-label="Next simulation" className={iconButton}><ChevronRight className="h-4 w-4"/></button></div>
   <div className="order-last hidden max-w-[42vw] truncate rounded-full border border-slate-200 bg-slate-50 px-3 py-1 font-mono text-xs font-semibold text-teal-700 lg:order-none lg:block">{challenge?'Challenge · unknowns hidden':sim.equation}</div>
   <div className="flex shrink-0 items-center gap-2"><Link to="/class10/maths/book/ch09" className="flex items-center gap-1.5 rounded-lg border border-teal-200 bg-teal-50 px-2.5 py-1.5 text-xs font-semibold text-teal-800"><BookOpen className="h-3.5 w-3.5"/> PDF Book</Link><button type="button" onClick={reset} className="flex items-center gap-1.5 rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-semibold text-slate-600"><RotateCcw className="h-3.5 w-3.5"/> Reset</button></div>
  </header>
  <main className="flex min-h-0 flex-1 items-center justify-center overflow-hidden p-2 sm:p-4"><div className="flex h-full w-full max-w-4xl items-center justify-center rounded-2xl border border-slate-200 bg-white p-2 shadow-sm sm:p-4">{model.error?<p role="alert" className="px-4 text-center font-semibold text-rose-700">{model.error} Adjust the parameters below.</p>:<Visual model={model} preset={preset} progress={challenge?0:progress} showTriangle={overlay.triangle} showSight={overlay.sight} showAngles={overlay.angles} onDrag={preset.mode==='explore'&&['sight','reverse','rope','kite','slide'].includes(preset.kind)?drag:undefined} solved={solved} challenge={challenge}/>}</div></main>
  <footer className="max-h-[48dvh] shrink-0 overflow-y-auto border-t border-slate-200 bg-white px-3 py-2.5 sm:px-4"><div className="mx-auto max-w-4xl"><AtDock key={`${sim.id}-${preset.id}-${state.attempt}`} sim={sim} preset={preset} values={state.values} model={model} controls={controls} onPreset={selectPreset} onControl={writeValue} onSwap={swap} onNewVariant={newVariant} progress={progress} onProgress={changeProgress} playing={playing} onPlay={play} overlay={overlay} onOverlay={k=>setOverlay(old=>({...old,[k]:!old[k]}))} onComplete={complete} complete={done[sim.id]||[]} chapterMission={sim.id==='AT-16'}/></div></footer>
 </div>;
}
