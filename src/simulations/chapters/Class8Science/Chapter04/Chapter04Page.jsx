import {createElement as h,useEffect,useState} from 'react';
import { Link } from '../../../host/Link.jsx';
import ParamDock from '../shared/ParamDock.jsx';
import {CH04_SIMS,activePreset,initialState,choose,advanceStep,clamp01} from './ch04Configs.js';
import {Sim01Wire,Sim02Magnet,Sim03Poles,Sim04Strength,Sim05Crane} from './sims/MagnetSims.jsx';
import {Sim06Heat,Sim07Wires,Sim08Safety,Sim09Cells,Sim10Dry,Sim12Earth} from './sims/HeatCellSims.jsx';
import '../shared/science.css';
const SIM_COMPONENTS=[Sim01Wire,Sim02Magnet,Sim03Poles,Sim04Strength,Sim05Crane,Sim06Heat,Sim07Wires,Sim08Safety,Sim09Cells,Sim10Dry,Sim12Earth];
export default function Chapter04Page({embedded=false,simId,onSimChange}={}){
 const requested=simId||new URLSearchParams(window.location.search).get('sim');
 const [index,setIndex]=useState(()=>Math.max(0,CH04_SIMS.findIndex(s=>s.id===requested)));
 const lesson=CH04_SIMS[index];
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
 function select(i){const n=(i+CH04_SIMS.length)%CH04_SIMS.length;setRunning(false);setIndex(n);setState(initialState(CH04_SIMS[n]));onSimChange?.(CH04_SIMS[n].id);}
 function setPreset(id){setRunning(false);setState(initialState(lesson,id));}
 function reset(){setRunning(false);setState(initialState(lesson,state.preset));}
 const SimVisual=SIM_COMPONENTS[index];
 return h('div',{className:embedded?'science-shell science-embedded':'science-shell'},
  h('header',{className:'science-top'},
   h('div',{className:'science-nav'},
    !embedded&&h(Link,{to:'/games',className:'science-icon','aria-label':'Back to subjects'},'←'),
    h('button',{className:'science-icon','aria-label':'Previous simulation',onClick:()=>select(index-1)},'‹'),
    h('select',{value:index,'aria-label':'Select Chapter 4 simulation',onChange:e=>select(Number(e.target.value))},...CH04_SIMS.map((l,i)=>h('option',{key:l.id,value:i},`${i+1}. ${l.title}`))),
    h('button',{className:'science-icon','aria-label':'Next simulation',onClick:()=>select(index+1)},'›')),
   h('span',{className:'science-mode'},preset.mode),
   h('div',{className:'science-nav'},!embedded&&h(Link,{to:'/class8/science/book/ch04',className:'science-book'},'PDF Book'),h('button',{className:'science-icon science-reset',onClick:reset},'Reset'))),
  h('main',{className:'science-stage'},h('div',{className:'science-stage-frame'},h(SimVisual,{state}))),
  h('footer',{className:'science-dock'},h(ParamDock,{lesson,preset,state,running:activeRunning,onPreset:setPreset,onChoice:c=>setState(s=>choose(lesson,s,c)),onRun:()=>{},onReveal:()=>{},onStep:()=>setState(s=>advanceStep(lesson,s))}))
 );
}
