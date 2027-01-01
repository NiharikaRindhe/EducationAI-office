import React from 'react';
import { Link } from '../../../host/Link.jsx';
import {CH07_SIMS,getInitialState} from './ch07Configs';
import {ImageResize,Rectangle,Equivalent,Hcf,Brick,Figure} from './sims/SimilaritySims';
import {Lemon,Coffee,Rates,Age,Rule,Motion,Inverse} from './sims/RateSims';
import {Market,Density,Wall,BusTap,Units,Farm,Trade} from './sims/AppliedSims';
import {Share,Profit,Sand,Paint,Temp} from './sims/SharingSims';
import {Binairo} from './sims/PuzzleSims';
import './chapter07.css';
const VISUALS={image:ImageResize,rectangle:Rectangle,equiv:Equivalent,hcf:Hcf,brick:Brick,figure:Figure,lemon:Lemon,coffee:Coffee,rates:Rates,age:Age,rule:Rule,motion:Motion,inverse:Inverse,market:Market,density:Density,wall:Wall,bus:BusTap,share:Share,profit:Profit,sand:Sand,paint:Paint,units:Units,temp:Temp,farm:Farm,trade:Trade,binairo:Binairo};
export default class Chapter07Page extends React.Component {
 constructor(props){super(props);const f=props.simId?CH07_SIMS.findIndex(s=>s.id===props.simId):-1,index=f>=0?f:0;this.state={index,...getInitialState(CH07_SIMS[index])};}
 selectSim=(index)=>{const i=(index+CH07_SIMS.length)%CH07_SIMS.length;this.setState({index:i,...getInitialState(CH07_SIMS[i])},()=>this.props.onSimChange?.(CH07_SIMS[i].id));};
 selectPreset=(preset)=>{this.setState(s=>({...getInitialState(CH07_SIMS[s.index],preset)}));};
 reset=()=>this.selectPreset(this.state.preset);
 patch=(patch)=>{this.setState(s=>({values:{...s.values,...patch}}));};
 render(){const {index,preset,values}=this.state,sim=CH07_SIMS[index];const {visual,controls}=VISUALS[preset]({preset,values,patch:this.patch});const {backHref='/games',bookHref='/class8/maths/book/ch07',embedded=false}=this.props;
 return <div className="c8-shell"><header className="c8-header"><div className="c8-nav">{!embedded&&<Link className="c8-icon" to={backHref} aria-label="Back to subjects">←</Link>}<button type="button" className="c8-icon" onClick={()=>this.selectSim(index-1)} aria-label="Previous simulation">‹</button><select className="c8-select" aria-label="Select simulation" value={index} onChange={e=>this.selectSim(Number(e.target.value))}>{CH07_SIMS.map((s,i)=><option key={s.id} value={i}>{s.num}. {s.title}</option>)}</select><button type="button" className="c8-icon" onClick={()=>this.selectSim(index+1)} aria-label="Next simulation">›</button></div><div className="c8-equation">{sim.presets.find(p=>p.id===preset).equation}</div><div className="c8-nav">{!embedded&&bookHref?<Link className="c8-book" to={bookHref}>PDF Book</Link>:null}<button type="button" className="c8-icon c8-reset" onClick={this.reset}>↻ Reset</button></div></header><main className="c8-main"><div className="c8-canvas">{visual}</div></main><footer className="c8-dock"><div className="c8-dock-inner"><div className="c8-presets" aria-label="Topic modes">{sim.presets.map(p=><button type="button" key={p.id} aria-pressed={preset===p.id} onClick={()=>this.selectPreset(p.id)} className={`c8-button${preset===p.id?' active':''}`}>{p.label}</button>)}</div><div className="c8-controls">{controls}</div><div className="c8-idea">{sim.idea}</div></div></footer></div>;
 }
}
