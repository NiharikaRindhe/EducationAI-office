import React from 'react';
import { Link } from '../../../host/Link.jsx';
import {CH02_SIMS,getInitialState} from './ch02Configs';
import {Fold,Ratio,Palace,Pond} from './sims/GrowthSims';
import {Base,Prime,Sign,Join,Nested,Regroup} from './sims/ExponentSims';
import {Wardrobe,Codes,Half,Reciprocal,PowerLine} from './sims/CountingSims';
import {Place,Scientific,Solar,Nature,Names} from './sims/ScaleSims';
import {Donation,Journey,Time} from './sims/EverydaySims';
import {Detective,Arena} from './sims/ReasoningSims';
import './chapter02.css';
const VISUALS={fold:Fold,ratio:Ratio,base:Base,prime:Prime,sign:Sign,palace:Palace,join:Join,nested:Nested,pond:Pond,regroup:Regroup,wardrobe:Wardrobe,codes:Codes,half:Half,reciprocal:Reciprocal,powerline:PowerLine,place:Place,scientific:Scientific,solar:Solar,nature:Nature,donation:Donation,journey:Journey,time:Time,names:Names,detect:Detective,arena:Arena};
export default class Chapter02Page extends React.Component {
 constructor(props){super(props);const f=props.simId?CH02_SIMS.findIndex(s=>s.id===props.simId):-1,index=f>=0?f:0;this.state={index,...getInitialState(CH02_SIMS[index]),playing:false};this.timer=null;}
 componentWillUnmount(){this.stopTimer();}
 stopTimer=()=>{if(this.timer!==null){clearInterval(this.timer);this.timer=null;}};
 selectSim=(index)=>{this.stopTimer();const i=(index+CH02_SIMS.length)%CH02_SIMS.length;this.setState({index:i,...getInitialState(CH02_SIMS[i]),playing:false},()=>this.props.onSimChange?.(CH02_SIMS[i].id));};
 selectPreset=(preset)=>{this.stopTimer();this.setState(s=>({...getInitialState(CH02_SIMS[s.index],preset),playing:false}));};
 reset=()=>this.selectPreset(this.state.preset);
 patch=(patch)=>{this.stopTimer();this.setState(s=>({values:{...s.values,...patch},playing:false}));};
 togglePlay=()=>{if(this.state.playing){this.stopTimer();this.setState({playing:false});return;}if(this.state.preset!=='fold'||this.state.values.k>=46)return;this.setState({playing:true});this.timer=setInterval(()=>{this.setState(s=>{const k=Math.min(46,s.values.k+1),done=k===46;if(done)this.stopTimer();return {values:{...s.values,k},playing:!done};});},400);};
 render(){const {index,preset,values,playing}=this.state,sim=CH02_SIMS[index];const {visual,controls}=VISUALS[preset]({preset,values,patch:this.patch,playing,togglePlay:this.togglePlay});const {backHref='/games',bookHref='/class8/maths/book/ch02',embedded=false}=this.props;
 return <div className="c8-shell"><header className="c8-header"><div className="c8-nav">{!embedded&&<Link className="c8-icon" to={backHref} aria-label="Back to subjects">←</Link>}<button type="button" className="c8-icon" onClick={()=>this.selectSim(index-1)} aria-label="Previous simulation">‹</button><select className="c8-select" aria-label="Select simulation" value={index} onChange={e=>this.selectSim(Number(e.target.value))}>{CH02_SIMS.map((s,i)=><option key={s.id} value={i}>{s.num}. {s.title}</option>)}</select><button type="button" className="c8-icon" onClick={()=>this.selectSim(index+1)} aria-label="Next simulation">›</button></div><div className="c8-equation">{sim.presets.find(p=>p.id===preset).equation}</div><div className="c8-nav">{!embedded&&bookHref?<Link className="c8-book" to={bookHref}>PDF Book</Link>:null}<button type="button" className="c8-icon c8-reset" onClick={this.reset}>↻ Reset</button></div></header><main className="c8-main"><div className="c8-canvas">{visual}</div></main><footer className="c8-dock"><div className="c8-dock-inner"><div className="c8-presets" aria-label="Topic modes">{sim.presets.map(p=><button type="button" key={p.id} aria-pressed={preset===p.id} onClick={()=>this.selectPreset(p.id)} className={`c8-button${preset===p.id?' active':''}`}>{p.label}</button>)}</div><div className="c8-controls">{controls}</div><div className="c8-idea">{sim.idea}</div></div></footer></div>;
 }
}
