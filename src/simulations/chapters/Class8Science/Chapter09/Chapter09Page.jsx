import {createElement as h,useEffect,useState} from 'react';
import { Link } from '../../../host/Link.jsx';
import ParamDock from '../shared/ParamDock.jsx';
import {CH09_SIMS,activePreset,initialState,choose,advanceStep,clamp01} from './ch09Configs.js';
import {Sim01Solution,Sim02Saturate,Sim03Temperature,Sim04Gases} from './sims/SolutionSims.jsx';
import {Sim05Density,Sim06Balance,Sim07Cylinder,Sim08Volume} from './sims/MeasureSims.jsx';
import {Sim09Heat,Sim10Ice,Sim11Float} from './sims/FloatSims.jsx';
import '../shared/science.css';
const SIM_COMPONENTS=[Sim01Solution,Sim02Saturate,Sim03Temperature,Sim04Gases,Sim05Density,Sim06Balance,Sim07Cylinder,Sim08Volume,Sim09Heat,Sim10Ice,Sim11Float];
export default function Chapter09Page({embedded=false,simId,onSimChange}={}){
 const requested=simId||new URLSearchParams(window.location.search).get('sim');
 const [index,setIndex]=useState(()=>Math.max(0,CH09_SIMS.findIndex(s=>s.id===requested)));
 const lesson=CH09_SIMS[index];
 const reduced=()=>window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
 const [state,setState]=useState(()=>reduced()?{...initialState(lesson),progress:1}:initialState(lesson));
 const [running,setRunning]=useState(()=>!reduced());
 const preset=activePreset(lesson,state);
 const activeRunning=running&&state.progress<1;
 useEffect(()=>{
  if(!activeRunning)return undefined;
  let t=performance.now();
  const timer=setInterval(()=>{
   const now=performance.now(),dt=(now-t)/5200;t=now;
   setState(s=>({...s,progress:clamp01(s.progress+dt)}));
  },32);
  return ()=>clearInterval(timer);
 },[activeRunning]);
 function play(next){const reduce=reduced();setState(reduce?{...next,progress:1}:next);setRunning(!reduce);}
 function select(i){const n=(i+CH09_SIMS.length)%CH09_SIMS.length;setIndex(n);play(initialState(CH09_SIMS[n]));onSimChange?.(CH09_SIMS[n].id);}
 function setPreset(id){play(initialState(lesson,id));}
 function reset(){play(initialState(lesson,state.preset));}
 function run(){if(activeRunning){setRunning(false);return;}if(reduced()){setState(s=>({...s,progress:s.progress>=1?0:1}));return;}if(state.progress>=1)setState(s=>({...s,progress:0}));setRunning(true);}
 const SimVisual=SIM_COMPONENTS[index];
 return h('div',{className:embedded?'science-shell science-embedded':'science-shell'},
  h('header',{className:'science-top'},
   h('div',{className:'science-nav'},
    !embedded&&h(Link,{to:'/games',className:'science-icon','aria-label':'Back to subjects'},'←'),
    h('button',{className:'science-icon','aria-label':'Previous simulation',onClick:()=>select(index-1)},'‹'),
    h('select',{value:index,'aria-label':'Select Chapter 9 simulation',onChange:e=>select(Number(e.target.value))},...CH09_SIMS.map((l,i)=>h('option',{key:l.id,value:i},`${i+1}. ${l.title}`))),
    h('button',{className:'science-icon','aria-label':'Next simulation',onClick:()=>select(index+1)},'›')),
   h('span',{className:'science-mode'},preset.mode),
   h('div',{className:'science-nav'},!embedded&&h(Link,{to:'/class8/science/book/ch09',className:'science-book'},'PDF Book'),h('button',{className:'science-icon science-reset',onClick:reset},'Reset'))),
  h('main',{className:'science-stage'},h('div',{className:'science-stage-frame'},h(SimVisual,{state}))),
  h('footer',{className:'science-dock'},h(ParamDock,{lesson,preset,state,running:activeRunning,onPreset:setPreset,onChoice:c=>setState(s=>choose(lesson,s,c)),onRun:run,onReveal:()=>{},onStep:()=>setState(s=>advanceStep(lesson,s))}))
 );
}
