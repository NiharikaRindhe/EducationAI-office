import {createElement as h,useEffect,useState} from 'react';
import { Link } from '../../../host/Link.jsx';
import ParamDock from '../shared/ParamDock.jsx';
import {CH02_SIMS,activePreset,initialState,choose,advanceStep,clamp01} from './ch02Configs.js';
import {Sim01Magnification,Sim02Slides,Sim03Cells,Sim05Microbes} from './sims/MicroscopeSims.jsx';
import {Sim04CellFunction,Sim06Virus,Sim12Rhizobium} from './sims/CellEnvironmentSims.jsx';
import {Sim08Decomposition,Sim10Yeast,Sim11Curd} from './sims/MicrobialProcessSims.jsx';
import '../shared/science.css';
const SIM_COMPONENTS=[Sim01Magnification,Sim02Slides,Sim03Cells,Sim04CellFunction,Sim05Microbes,Sim06Virus,Sim08Decomposition,Sim10Yeast,Sim11Curd,Sim12Rhizobium];
export default function Chapter02Page({embedded=false,simId,onSimChange}={}){
 const requested=simId||new URLSearchParams(window.location.search).get('sim');
 const [index,setIndex]=useState(()=>Math.max(0,CH02_SIMS.findIndex(s=>s.id===requested)));
 const lesson=CH02_SIMS[index];
 const [state,setState]=useState(()=>initialState(lesson));
 const [running,setRunning]=useState(false);
 const preset=activePreset(lesson,state);
 const activeRunning=running&&state.progress<1;
 useEffect(()=>{
  if(!activeRunning)return undefined;
  let t=performance.now();
  const timer=setInterval(()=>{
   const now=performance.now(),dt=(now-t)/4200;t=now;
   setState(s=>({...s,progress:clamp01(s.progress+dt)}));
  },32);
  return ()=>clearInterval(timer);
 },[activeRunning]);
 function select(i){const n=(i+CH02_SIMS.length)%CH02_SIMS.length;setRunning(false);setIndex(n);setState(initialState(CH02_SIMS[n]));onSimChange?.(CH02_SIMS[n].id);}
 function setPreset(id){setRunning(false);setState(initialState(lesson,id));}
 function reset(){setRunning(false);setState(initialState(lesson,state.preset));}
 function run(){if(activeRunning){setRunning(false);return;}if(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches){setState(s=>({...s,progress:s.progress>=1?0:1}));return;}if(state.progress>=1)setState(s=>({...s,progress:0}));setRunning(true);}
 const SimVisual=SIM_COMPONENTS[index];
 return h('div',{className:embedded?'science-shell science-embedded':'science-shell'},
  h('header',{className:'science-top'},
   h('div',{className:'science-nav'},
    !embedded&&h(Link,{to:'/games',className:'science-icon','aria-label':'Back to subjects'},'←'),
    h('button',{className:'science-icon','aria-label':'Previous simulation',onClick:()=>select(index-1)},'‹'),
    h('select',{value:index,'aria-label':'Select Chapter 2 simulation',onChange:e=>select(Number(e.target.value))},...CH02_SIMS.map((l,i)=>h('option',{key:l.id,value:i},`${i+1}. ${l.title}`))),
    h('button',{className:'science-icon','aria-label':'Next simulation',onClick:()=>select(index+1)},'›')),
   h('span',{className:'science-mode'},preset.mode),
   h('div',{className:'science-nav'},!embedded&&h(Link,{to:'/class8/science/book/ch02',className:'science-book'},'PDF Book'),h('button',{className:'science-icon science-reset',onClick:reset},'Reset'))),
  h('main',{className:'science-stage'},h('div',{className:'science-stage-frame'},h(SimVisual,{state}))),
  h('footer',{className:'science-dock'},h(ParamDock,{lesson,preset,state,running:activeRunning,onPreset:setPreset,onChoice:c=>{setRunning(false);setState(s=>choose(lesson,s,c));},onRun:run,onReveal:()=>setState(s=>({...s,revealed:!s.revealed})),onStep:()=>{setRunning(false);setState(s=>advanceStep(lesson,s));}}))
 );
}
