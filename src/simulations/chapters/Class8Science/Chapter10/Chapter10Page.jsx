import {createElement as h,useEffect,useState} from 'react';
import { Link } from '../../../host/Link.jsx';
import ParamDock from '../shared/ParamDock.jsx';
import {CH10_SIMS,activePreset,initialState,choose,advanceStep,clamp01} from './ch10Configs.js';
import {Sim01,Sim02,Sim03,Sim04} from './sims/MirrorSims.jsx';
import {Sim05,Sim06,Sim07,Sim08} from './sims/BeamSims.jsx';
import {Sim09,Sim10,Sim11,Sim12} from './sims/LensSims.jsx';
import '../shared/science.css';
const SIM_COMPONENTS=[Sim01,Sim02,Sim03,Sim04,Sim05,Sim06,Sim07,Sim08,Sim09,Sim10,Sim11,Sim12];
export default function Chapter10Page({embedded=false,simId,onSimChange}={}){
 const requested=simId||new URLSearchParams(window.location.search).get('sim');
 const [index,setIndex]=useState(()=>Math.max(0,CH10_SIMS.findIndex(s=>s.id===requested)));
 const lesson=CH10_SIMS[index];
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
 function select(i){const n=(i+CH10_SIMS.length)%CH10_SIMS.length;setRunning(false);setIndex(n);setState(initialState(CH10_SIMS[n]));onSimChange?.(CH10_SIMS[n].id);}
 function setPreset(id){setRunning(false);setState(initialState(lesson,id));}
 function reset(){setRunning(false);setState(initialState(lesson,state.preset));}
 function run(){if(activeRunning){setRunning(false);return;}if(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches){setState(s=>({...s,progress:s.progress>=1?0:1}));return;}if(state.progress>=1)setState(s=>({...s,progress:0}));setRunning(true);}
 const SimVisual=SIM_COMPONENTS[index];
 return h('div',{className:embedded?'science-shell science-embedded':'science-shell'},
  h('header',{className:'science-top'},
   h('div',{className:'science-nav'},
    !embedded&&h(Link,{to:'/games',className:'science-icon','aria-label':'Back to subjects'},'←'),
    h('button',{className:'science-icon','aria-label':'Previous simulation',onClick:()=>select(index-1)},'‹'),
    h('select',{value:index,'aria-label':'Select Chapter 10 simulation',onChange:e=>select(Number(e.target.value))},...CH10_SIMS.map((l,i)=>h('option',{key:l.id,value:i},`${i+1}. ${l.title}`))),
    h('button',{className:'science-icon','aria-label':'Next simulation',onClick:()=>select(index+1)},'›')),
   h('span',{className:'science-mode'},preset.mode),
   h('div',{className:'science-nav'},!embedded&&h(Link,{to:'/class8/science/book/ch10',className:'science-book'},'PDF Book'),h('button',{className:'science-icon science-reset',onClick:reset},'Reset'))),
  h('main',{className:'science-stage'},h('div',{className:'science-stage-frame'},h(SimVisual,{state}))),
  h('footer',{className:'science-dock'},h(ParamDock,{lesson,preset,state,running:activeRunning,onPreset:setPreset,onChoice:c=>{setRunning(false);setState(s=>choose(lesson,s,c));},onRun:run,onReveal:()=>setState(s=>({...s,revealed:!s.revealed})),onStep:()=>{setRunning(false);setState(s=>advanceStep(lesson,s));}}))
 );
}
