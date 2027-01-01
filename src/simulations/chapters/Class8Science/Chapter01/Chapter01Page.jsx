import {createElement as h,useEffect,useState} from 'react';
import { Link } from '../../../host/Link.jsx';
import ParamDock from '../shared/ParamDock.jsx';
import {CH01_SIMS,activePreset,initialState,choose,clamp01} from './ch01Configs.js';
import {Sim02FairPlant,Sim03RisingDough} from './sims/KitchenPlantSims.jsx';
import {Sim07Instruments,Sim08Experiment} from './sims/ExperimentSims.jsx';
import '../shared/science.css';
const SIM_COMPONENTS=[Sim02FairPlant,Sim03RisingDough,Sim07Instruments,Sim08Experiment];
export default function Chapter01Page({embedded=false,simId,onSimChange}={}){
 const requested=simId||new URLSearchParams(window.location.search).get('sim');
 const [index,setIndex]=useState(()=>Math.max(0,CH01_SIMS.findIndex(s=>s.id===requested)));
 const lesson=CH01_SIMS[index];
 const [state,setState]=useState(()=>initialState(lesson));
 const [running,setRunning]=useState(false);
 const preset=activePreset(lesson,state);
 const activeRunning=running&&state.progress<1;
 useEffect(()=>{
  if(!activeRunning)return undefined;
  let t=performance.now();
  const timer=setInterval(()=>{
   const now=performance.now(),dt=(now-t)/3500;t=now;
   setState(s=>({...s,progress:clamp01(s.progress+dt)}));
  },30);
  return ()=>clearInterval(timer);
 },[activeRunning]);
 function select(i){const n=(i+CH01_SIMS.length)%CH01_SIMS.length;setRunning(false);setIndex(n);setState(initialState(CH01_SIMS[n]));onSimChange?.(CH01_SIMS[n].id);}
 function setPreset(id){setRunning(false);setState(initialState(lesson,id));}
 function reset(){setRunning(false);setState(initialState(lesson,state.preset));}
 function run(){if(activeRunning){setRunning(false);return;}if(state.progress>=1)setState(s=>({...s,progress:0}));setRunning(true);}
 const SimVisual=SIM_COMPONENTS[index];
 return h('div',{className:embedded?'science-shell science-embedded':'science-shell'},
  h('header',{className:'science-top'},
   h('div',{className:'science-nav'},
    !embedded&&h(Link,{to:'/games',className:'science-icon','aria-label':'Back to subjects'},'←'),
    h('button',{className:'science-icon','aria-label':'Previous simulation',onClick:()=>select(index-1)},'‹'),
    h('select',{value:index,'aria-label':'Select Chapter 1 simulation',onChange:e=>select(Number(e.target.value))},...CH01_SIMS.map((l,i)=>h('option',{key:l.id,value:i},`${i+1}. ${l.title}`))),
    h('button',{className:'science-icon','aria-label':'Next simulation',onClick:()=>select(index+1)},'›')),
   h('span',{className:'science-mode'},preset.mode),
   h('div',{className:'science-nav'},!embedded&&h(Link,{to:'/class8/science/book/ch01',className:'science-book'},'PDF Book'),h('button',{className:'science-icon science-reset',onClick:reset},'Reset'))),
  h('main',{className:'science-stage'},h('div',{className:'science-stage-frame'},h(SimVisual,{state}))),
  h('footer',{className:'science-dock'},h(ParamDock,{lesson,preset,state,running:activeRunning,onPreset:setPreset,onChoice:c=>{setRunning(false);setState(s=>choose(lesson,s,c));},onRun:run,onReveal:()=>setState(s=>({...s,revealed:!s.revealed}))}))
 );
}
