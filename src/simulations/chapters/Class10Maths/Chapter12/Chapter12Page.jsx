import { startAt } from '../../../host/startAt.js';
import { useEffect, useState } from 'react';
import { Link } from '../../../host/Link.jsx';
import { ArrowLeft, BookOpen, ChevronLeft, ChevronRight, RotateCcw } from 'lucide-react';
import { SV_SIMS, getPreset, getInitialSvState, getVisibleSvSliders, constrain } from './ch12Configs';
import { solve } from './svMath';
import { Stage } from './sims/svKit';
import { SvDock } from './sims/SvDock';
import { Sim01Solids,Sim02Nets,Sim03Joined,Sim04Cubes,Sim05Capsule,Sim06Toy } from './sims/BasicSolidSims';
import { Sim07Block,Sim08Rocket,Sim09Vessel,Sim10Tent,Sim11Cavities,Sim12Volume } from './sims/CompositeSims';
import { Sim13Shed,Sim14Glass,Sim15Overflow,Sim16Jamun,Sim17Pole,Sim18Mission } from './sims/CapacityMissionSims';
const SIM_COMPONENTS=[Sim01Solids,Sim02Nets,Sim03Joined,Sim04Cubes,Sim05Capsule,Sim06Toy,Sim07Block,Sim08Rocket,Sim09Vessel,Sim10Tent,Sim11Cavities,Sim12Volume,Sim13Shed,Sim14Glass,Sim15Overflow,Sim16Jamun,Sim17Pole,Sim18Mission];
const iconButton='flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50 focus-visible:outline focus-visible:outline-teal-700';
export default function Chapter12Page({ simId } = {}){
 const [index,setIndex]=useState(() => startAt(SV_SIMS, simId)),[state,setState]=useState(()=>getInitialSvState(SV_SIMS[startAt(SV_SIMS, simId)])),[history,setHistory]=useState([]),[playing,setPlaying]=useState(false),[completed,setCompleted]=useState({}),[solved,setSolved]=useState(false),[revision,setRevision]=useState(0);
 const sim=SV_SIMS[index],preset=getPreset(sim,state),controls=getVisibleSvSliders(sim,state),model=solve(preset.kind,state.values),Visual=SIM_COMPONENTS[index],hidden=preset.mode==='challenge'&&!solved;
 useEffect(()=>{if(!playing)return undefined;const timer=setInterval(()=>setState(s=>{const next=Math.min(100,s.progress+1);if(next>=100)queueMicrotask(()=>setPlaying(false));return {...s,progress:next};}),55);return ()=>clearInterval(timer);},[playing]);
 function resetLocal(){setPlaying(false);setSolved(false);setRevision(n=>n+1);}
 function selectSim(i){const next=(i+SV_SIMS.length)%SV_SIMS.length;setIndex(next);setState(getInitialSvState(SV_SIMS[next]));setHistory([]);resetLocal();}
 function remember(){setHistory(h=>[...h,state].slice(-60));}
 function choosePreset(id){remember();setState(getInitialSvState(sim,id));resetLocal();}
 function reset(){remember();setState(getInitialSvState(sim,preset.id));resetLocal();}
 function undo(){if(!history.length)return;setState(history[history.length-1]);setHistory(h=>h.slice(0,-1));resetLocal();}
 function control(k,v){remember();setPlaying(false);setState(old=>({...old,values:constrain(preset.kind,old.values,k,v,controls),progress:preset.mode==='explore'?100:old.progress}));}
 function progress(n){setPlaying(false);setState(s=>({...s,progress:n}));}
 function play(){if(playing){setPlaying(false);return;}if(state.progress>=100)setState(s=>({...s,progress:0}));setPlaying(true);}
 function view(v){remember();setState(s=>({...s,view:v}));}
 function rotate(yaw,pitch){setState(s=>({...s,yaw:((yaw+180)%360+360)%360-180,pitch:Math.max(-85,Math.min(85,pitch))}));}
 function explode(n){remember();setState(s=>({...s,explode:n}));}
 function face(f){setState(s=>({...s,face:f}));}
 function newValues(){remember();setState(s=>{const factor=s.attempt%2===0?2:0.5;const values={...s.values};for(const k of ['r','R','r2','h','h2','H','L','W','D','edge','slant','depth'])if(typeof values[k]==='number')values[k]*=factor;if(preset.kind==='shed'){values.equipment*=factor**3;values.person*=factor**3;}if(preset.kind==='neck')values.measured*=factor**3;return {...s,values,attempt:s.attempt+1,progress:0};});resetLocal();}
 function complete(){setSolved(true);setState(s=>({...s,progress:100}));setCompleted(old=>({...old,[sim.id]:[...new Set([...(old[sim.id]||[]),preset.id])]}));}
 return <div className="flex h-[100dvh] w-full flex-col bg-[#f5f7f6] text-slate-900 select-none"><header className="flex shrink-0 flex-wrap items-center justify-between gap-2 border-b border-slate-200 bg-white px-3 py-2.5 sm:px-4"><div className="flex min-w-0 flex-1 items-center gap-1.5 sm:flex-none sm:gap-2"><Link to="/games" aria-label="Back to subjects" className={iconButton}><ArrowLeft className="h-4 w-4"/></Link><button type="button" onClick={()=>selectSim(index-1)} aria-label="Previous simulation" className={iconButton}><ChevronLeft className="h-4 w-4"/></button><select aria-label="Select Surface Areas and Volumes simulation" value={index} onChange={e=>selectSim(Number(e.target.value))} className="min-w-0 flex-1 truncate rounded-lg border border-slate-200 bg-slate-50 px-2 py-1.5 text-sm font-semibold outline-none focus:border-teal-700 sm:max-w-[280px]">{SV_SIMS.map((s,i)=><option key={s.id} value={i}>{s.num}. {s.title}</option>)}</select><button type="button" onClick={()=>selectSim(index+1)} aria-label="Next simulation" className={iconButton}><ChevronRight className="h-4 w-4"/></button></div><div className="hidden max-w-[42vw] truncate rounded-full border border-slate-200 bg-slate-50 px-3 py-1 font-mono text-xs font-semibold text-teal-700 lg:block">{preset.mode==='challenge'?'Challenge · unknowns hidden':sim.equation}</div><div className="flex shrink-0 gap-2"><Link to="/class10/maths/book/ch12" className="flex items-center gap-1.5 rounded-lg border border-teal-200 bg-teal-50 px-2.5 py-1.5 text-xs font-semibold text-teal-800"><BookOpen className="h-3.5 w-3.5"/> PDF Book</Link><button type="button" onClick={reset} className="flex items-center gap-1.5 rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-semibold text-slate-600"><RotateCcw className="h-3.5 w-3.5"/> Reset</button></div></header>
 <main className="flex min-h-0 flex-1 items-center justify-center overflow-hidden p-2 sm:p-4"><div className="flex h-full w-full max-w-4xl items-center justify-center rounded-2xl border border-slate-200 bg-white p-2 shadow-sm sm:p-4">{model.error?<p role="alert" className="text-center font-semibold text-rose-700">{model.error}</p>:<Stage sim={sim} model={model} preset={preset} state={state} solved={solved}><Visual model={model} preset={preset} state={state} onRotate={rotate} hidden={hidden}/></Stage>}</div></main>
 <footer className="max-h-[48dvh] shrink-0 overflow-y-auto border-t border-slate-200 bg-white px-3 py-2.5 sm:px-4"><div className="mx-auto max-w-4xl"><SvDock key={`${sim.id}-${preset.id}-${state.attempt}-${revision}`} sim={sim} preset={preset} model={model} state={state} controls={controls} onPreset={choosePreset} onControl={control} onProgress={progress} onPlay={play} playing={playing} onView={view} onRotate={rotate} onExplode={explode} onFace={face} solved={solved} onUndo={undo} canUndo={history.length>0} onVariant={newValues} onComplete={complete} completed={completed[sim.id]||[]}/></div></footer></div>;
}
