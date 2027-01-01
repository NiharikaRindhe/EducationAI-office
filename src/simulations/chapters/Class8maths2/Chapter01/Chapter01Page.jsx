import { useState } from 'react';
import { Link } from '../../../host/Link.jsx';
import { ArrowLeft, BookOpen, ChevronLeft, ChevronRight, RotateCcw } from 'lucide-react';
import { MODULES, ACTIVITIES, getInitialState, clampValue, getCase } from './ch01Configs';
import { model, knightConflicts, fmt } from './fiMath';
import { Stage, Panel, Label } from './sims/fiKit';
import { Sim01, Sim02, Sim03, Sim04, Sim05, Sim06 } from './sims/FoundationSims';
import { Sim07, Sim08, Sim09, Sim10, Sim11, Sim12 } from './sims/QuantitySims';
import { Sim13, Sim14, Sim15, Sim16, Sim17, Sim18 } from './sims/CommerceSims';
import { Sim19, Sim20, Sim21, Sim22, Sim23, Sim24 } from './sims/ChangeSims';
import { Sim25, Sim26, Sim27, Sim28, Sim29 } from './sims/ReasoningSims';
import ParamDock from './sims/ParamDock';
const visuals=[Sim01,Sim02,Sim03,Sim04,Sim05,Sim06,Sim07,Sim08,Sim09,Sim10,Sim11,Sim12,Sim13,Sim14,Sim15,Sim16,Sim17,Sim18,Sim19,Sim20,Sim21,Sim22,Sim23,Sim24,Sim25,Sim26,Sim27,Sim28,Sim29];
const fresh=activity=>({...getInitialState(activity),history:[],board:[],showHint:false,rounds:[]});
const btn='inline-flex items-center justify-center gap-1 rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-semibold hover:bg-slate-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-teal-700 disabled:opacity-40';
const selected=' border-teal-700 bg-teal-50 text-teal-800';
function snapshot(s){return {preset:s.preset,values:{...s.values},board:[...s.board]};}
function changeTrial(s,patch){return {...s,...patch,history:[...s.history,snapshot(s)].slice(-100)};}
function resolveSim(simId){if(simId){const mi=MODULES.findIndex(m=>m.id===simId||m.activities.includes(simId));if(mi>=0){const ai=MODULES[mi].activities.indexOf(simId);return [mi,ai>=0?ai:0];}}return [0,0];}
export default function Chapter01Page({embedded=false,simId,onSimChange}={}){
 const [moduleIndex,setModuleIndex]=useState(()=>resolveSim(simId)[0]);
 const [activityIndex,setActivityIndex]=useState(()=>resolveSim(simId)[1]);
 const [sessions,setSessions]=useState({});
 const mod=MODULES[moduleIndex], activity=ACTIVITIES.find(a=>a.id===mod.activities[activityIndex]);
 const state=sessions[activity.id]||fresh(activity), current=getCase(activity,state), values=state.values;
 const m=model(current.mode,values), Visual=visuals[activity.num-1];
 const isKnight=current.mode==='knights';
 const update=fn=>setSessions(all=>({...all,[activity.id]:fn(all[activity.id]||fresh(activity))}));
 function selectModule(i){const m=(i+MODULES.length)%MODULES.length;setModuleIndex(m);setActivityIndex(0);onSimChange?.(MODULES[m].activities[0]);}
 function writeValue(key,raw){const control=current.sliders.find(s=>s.key===key);if(!control)return;const val=clampValue(control,raw);update(s=>s.values[key]===val?s:changeTrial(s,{values:{...s.values,[key]:val}}));}
 function selectPreset(id){update(s=>changeTrial(s,getInitialState(activity,id)));}
 function square(i){update(s=>s.board.includes(i)?changeTrial(s,{board:s.board.filter(x=>x!==i)}):s.board.length<8?changeTrial(s,{board:[...s.board,i]}):s);}
 function undo(){update(s=>s.history.length?{...s,...s.history[s.history.length-1],history:s.history.slice(0,-1)}:s);}
 function nextRound(){if(!m.valid||state.rounds.length>=10)return;update(s=>{const rounds=[...s.rounds,{fraction:`${values.a}/${values.b}`,estimate:values.d,error:m.error}];const index=rounds.length;return index===10?{...s,rounds}:{...changeTrial(s,{values:{a:2+index,b:9+index*2,d:50}}),rounds};});}
 const onMove=activity.num===3?(n=>writeValue('a',n)):activity.num===6?(n=>writeValue('d',n)):undefined;
 const onGrid=activity.num===1&&current.mode==='percent'?n=>writeValue('a',n):activity.num===1&&current.mode==='fraction'&&values.b===100?n=>writeValue('a',n):undefined;
 return <div className={`flex ${embedded?'h-full':'h-[100dvh]'} w-full flex-col bg-[#f5f7f6] text-slate-900`}>
  <header className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 bg-white px-3 py-2">
   <div className="flex min-w-0 flex-wrap items-center gap-2">{!embedded&&<Link className={btn} to="/games" aria-label="Back to subjects"><ArrowLeft size={16}/></Link>}<button className={btn} onClick={()=>selectModule(moduleIndex-1)} aria-label="Previous module"><ChevronLeft size={16}/></button><select className="max-w-[min(45vw,340px)] rounded-lg border border-slate-300 bg-slate-50 p-1.5 text-sm font-semibold" aria-label="Select lesson" value={moduleIndex} onChange={e=>selectModule(Number(e.target.value))}>{MODULES.map((m,i)=><option key={m.id} value={i}>{i+1}. {m.title}</option>)}</select><button className={btn} onClick={()=>selectModule(moduleIndex+1)} aria-label="Next module"><ChevronRight size={16}/></button></div>
   <span className="hidden rounded-full bg-teal-50 px-3 py-1 text-xs font-semibold text-teal-800 lg:inline">{activity.equation}</span><div className="flex gap-2">{!embedded&&<Link className={btn+selected} to="/class8/maths/part2/book/ch01"><BookOpen size={14}/>PDF Book</Link>}<button className={btn} onClick={()=>update(()=>fresh(activity))}><RotateCcw size={14}/>Reset</button></div>
  </header>
  <main className="flex min-h-0 flex-1 items-center justify-center overflow-hidden p-2 sm:p-4"><div className="flex h-full w-full max-w-5xl items-center justify-center rounded-xl border border-slate-200 bg-white p-2 shadow-sm"><Stage title={activity.title.length>60?current.label:activity.title} description={`${activity.idea} ${m.lines.join('. ')}`}>
   {m.valid?<Visual m={m} v={values} mode={current.mode} hide={false} onMove={onMove} onGrid={onGrid} board={state.board} onSquare={square} showHint={state.showHint}/>:<Label x={320} y={160} size={15} color="#be123c" bold>Adjust the parameters to make a valid model.</Label>}
   <Panel m={isKnight?{valid:true,lines:[`${state.board.length} knights; ${knightConflicts(state.board).length} attacking pairs`,'Place eight knights so no two attack.']}:m}/>
  </Stage></div></main>
  <footer className="max-h-[45vh] shrink-0 overflow-y-auto border-t border-slate-200 bg-white px-3 py-2"><div className="mx-auto max-w-5xl space-y-2">
    <div className="flex flex-wrap items-center gap-1.5">{mod.activities.map((id,i)=><button key={id} className={btn+(i===activityIndex?selected:'')} onClick={()=>{setActivityIndex(i);onSimChange?.(id);}} aria-pressed={i===activityIndex}>{ACTIVITIES.find(a=>a.id===id).title}</button>)}<span className="ml-auto text-xs text-slate-500">{activity.id} · Book pp. {activity.source}</span></div>
    <ParamDock idea={activity.idea} presets={activity.cases} activePreset={state.preset} onPreset={selectPreset} values={values} controls={current.sliders} onControl={writeValue}/>
    <div className="flex flex-wrap items-center gap-2"><button className={btn} disabled={!state.history.length} onClick={undo}>Undo</button>{isKnight&&<button className={btn} onClick={()=>update(s=>({...s,showHint:!s.showHint}))}>{state.showHint?'Hide attacks':'Show attacks'}</button>}{activity.num===6&&<button className={btn} disabled={!m.valid||state.rounds.length>=10} onClick={nextRound}>{state.rounds.length===9?'Finish round 10':'Next estimate'}</button>}{activity.num===6&&<span className="text-xs text-slate-600">{state.rounds.length}/10 estimates</span>}</div>
    {activity.num===6&&state.rounds.length>0&&<p className="text-xs text-slate-600">Average error: {fmt(state.rounds.reduce((s,r)=>s+r.error,0)/state.rounds.length)} percentage points (lower is closer)</p>}
  </div></footer>
 </div>;
}
