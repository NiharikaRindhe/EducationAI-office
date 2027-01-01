import {useState} from 'react';
import { Link } from '../../../host/Link.jsx';
import {ArrowLeft,BookOpen,ChevronLeft,ChevronRight,RotateCcw} from 'lucide-react';
import {MODULES,ACTIVITIES,getInitialState} from './ch07Configs';
import {model} from './areaModel';
import ParamDock,{btn,field} from './sims/ParamDock';
import {Stage,Invalid} from './sims/areaKit';
import * as tricks from './sims/RectangleSims';
import * as grids from './sims/TriangleSims';
import * as stories from './sims/QuadrilateralSims';
import * as applications from './sims/ApplicationSims';
const visuals={...tricks,...grids,...stories,...applications};
const equations=['Equal cell counts','A = lw','A and P differ','A / length','Outer − inner','Lu + Wv − uv','Union area','k² area','Material conserved','bh / 2','2A / base','Equal bases','Constant area','Reflect and connect','Equal area','Sum of triangles','Whole − parts','Half area','bh','A / base','Fixed sides','bh / 2','d₁d₂ / 2','(a+b)h / 2','Double area','Midsegment × h','Common triangle units','Square the factor','Area equivalents'];
const fresh=a=>({...getInitialState(a),history:[],redo:[]});
const snap=s=>({preset:s.preset,values:s.values,step:s.step,edited:s.edited});
const patch=(s,p)=>({...s,...p,history:[...s.history,snap(s)].slice(-60),redo:[]});
function resolveSim(simId){if(simId){const mi=MODULES.findIndex(m=>m.id===simId||m.activities.includes(simId));if(mi>=0){const ai=MODULES[mi].activities.indexOf(simId);return [mi,ai>=0?ai:0];}}return [0,0];}
export default function Chapter07Page({embedded=false,simId,onSimChange}={}){const [mi,setMi]=useState(()=>resolveSim(simId)[0]),[ai,setAi]=useState(()=>resolveSim(simId)[1]),[sessions,setSessions]=useState({});const mod=MODULES[mi],a=ACTIVITIES.find(x=>x.id===mod.activities[ai]),s=sessions[a.id]||fresh(a),m=model(a,s),Visual=visuals['Sim'+String(a.num).padStart(2,'0')];
const update=fn=>setSessions(old=>({...old,[a.id]:fn(old[a.id]||fresh(a))}));
function selectModule(i){const m=(i+MODULES.length)%MODULES.length;setMi(m);setAi(0);onSimChange?.(MODULES[m].activities[0]);}
function navigate(delta){const next=ai+delta;if(next>=0&&next<mod.activities.length){setAi(next);onSimChange?.(mod.activities[next]);return;}const j=(mi+delta+MODULES.length)%MODULES.length,nextA=delta>0?0:MODULES[j].activities.length-1;setMi(j);setAi(nextA);onSimChange?.(MODULES[j].activities[nextA]);}
function selectPreset(id){if(id!==s.preset)update(old=>patch(old,getInitialState(a,id)));}
function write(key,raw){const c=a.controls.find(x=>x.key===key);if(!c)return;let value=raw;if(c.type==='number'){if(raw==='')return;value=Number(raw);if(!Number.isFinite(value))return;value=Number(Math.max(c.min,Math.min(c.max,Math.round((value-c.min)/c.step)*c.step+c.min)).toFixed(8));}else if(c.type==='select'&&!c.options.includes(value))return;update(old=>patch(old,{values:{...old.values,[key]:value},step:0,edited:true}));}
function step(delta){if(!m.valid)return;update(old=>patch(old,{step:Math.max(0,Math.min(m.maxStep,old.step+delta))}));}
function undo(){update(old=>old.history.length?{...old,...old.history.at(-1),history:old.history.slice(0,-1),redo:[...old.redo,snap(old)]}:old);}
function redo(){update(old=>old.redo.length?{...old,...old.redo.at(-1),history:[...old.history,snap(old)],redo:old.redo.slice(0,-1)}:old);}
return <div className={`flex ${embedded?'h-full':'h-screen h-dvh'} w-full flex-col bg-[#f5f7f6] text-slate-900`}><header className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 bg-white px-3 py-2"><div className="flex min-w-0 items-center gap-1">{!embedded&&<Link to="/games" className={btn} aria-label="Back to subjects"><ArrowLeft size={16}/></Link>}<button className={btn} aria-label="Previous activity" onClick={()=>navigate(-1)}><ChevronLeft size={16}/></button><select className={`${field} max-w-[240px]`} aria-label="Choose chapter module" value={mi} onChange={e=>selectModule(Number(e.target.value))}>{MODULES.map((l,i)=><option key={l.id} value={i}>{i+1}. {l.title}</option>)}</select><button className={btn} aria-label="Next activity" onClick={()=>navigate(1)}><ChevronRight size={16}/></button><select className={`${field} max-w-[220px]`} aria-label="Choose activity" value={ai} onChange={e=>{const next=Number(e.target.value);setAi(next);onSimChange?.(mod.activities[next]);}}>{mod.activities.map((id,i)=><option key={id} value={i}>{id.slice(-3)}. {ACTIVITIES.find(x=>x.id===id).title}</option>)}</select></div><span className="rounded-full bg-teal-50 px-2 py-1 text-xs font-semibold text-teal-900">{equations[a.num-1]}</span><div className="flex gap-1">{!embedded&&<Link to="/class8/maths/part2/book/ch07" className={btn}><BookOpen size={15}/>PDF Book</Link>}<button className={btn} onClick={()=>update(()=>fresh(a))}><RotateCcw size={15}/>Reset</button></div></header>
<main className="min-h-[180px] flex-1 overflow-hidden p-2"><Stage title={a.title} caption={`Printed pp. ${a.source}`} >{m.valid?<Visual a={a} m={m} s={s} hide={false} onControl={write}/>:<Invalid m={m}/>}</Stage></main>
<footer className="max-h-[48vh] shrink-0 overflow-y-auto border-t border-slate-200 bg-white p-3"><div className="mx-auto max-w-6xl space-y-2"><ParamDock a={a} s={s} onPreset={selectPreset} onControl={write}/><div className="flex flex-wrap items-center gap-2"><button className={btn} disabled={s.step===0} onClick={()=>step(-1)}>Back step</button><button className={btn} disabled={!m.valid||s.step>=m.maxStep} onClick={()=>step(1)}>Next step</button><span className="text-xs">{Math.min(s.step,m.maxStep)}/{m.maxStep}</span><button className={btn} disabled={!s.history.length} onClick={undo}>Undo</button><button className={btn} disabled={!s.redo.length} onClick={redo}>Redo</button><button className={btn} onClick={()=>update(old=>patch(old,{step:0}))}>Replay</button></div></div></footer></div>;
}
