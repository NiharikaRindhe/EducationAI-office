import React from 'react';
import { Link } from '../../../host/Link.jsx';
import {CH05_SIMS,getInitialState} from './ch05Configs';
import {Consecutive,SignTree,Tokens,Algebra,Fours,Claims} from './sims/ParitySims';
import {Factor,LCM,RemLine,RemOps,Pebbles,Interval,Products} from './sims/RemainderSims';
import {Suffix,DigitSum,Balance,Matrix,Root,Cycle,Shuffle,Missing} from './sims/DigitSims';
import {AddCrypt,MulCrypt,Game} from './sims/PuzzleSims';
import './chapter05.css';
const VISUALS={consecutive:Consecutive,signs:SignTree,tokens:Tokens,algebra:Algebra,fours:Fours,claims:Claims,factor:Factor,lcm:LCM,remline:RemLine,remops:RemOps,pebbles:Pebbles,interval:Interval,products:Products,suffix:Suffix,digitsum:DigitSum,balance:Balance,matrix:Matrix,root:Root,cycle:Cycle,shuffle:Shuffle,missing:Missing,addcrypt:AddCrypt,mulcrypt:MulCrypt,game:Game};
export default class Chapter05Page extends React.Component {
 constructor(props){super(props);const f=props.simId?CH05_SIMS.findIndex(s=>s.id===props.simId):-1,index=f>=0?f:0;this.state={index,...getInitialState(CH05_SIMS[index])};}
 selectSim=(index)=>{const i=(index+CH05_SIMS.length)%CH05_SIMS.length;this.setState({index:i,...getInitialState(CH05_SIMS[i])},()=>this.props.onSimChange?.(CH05_SIMS[i].id));};
 selectPreset=(preset)=>{this.setState(s=>({...getInitialState(CH05_SIMS[s.index],preset)}));};
 reset=()=>this.selectPreset(this.state.preset);
 patch=(patch)=>{this.setState(s=>({values:{...s.values,...patch}}));};
 render(){const {index,preset,values}=this.state,sim=CH05_SIMS[index];const {visual,controls}=VISUALS[preset]({preset,values,patch:this.patch});const {backHref='/games',bookHref='/class8/maths/book/ch05',embedded=false}=this.props;
 return <div className="c8-shell"><header className="c8-header"><div className="c8-nav">{!embedded&&<Link className="c8-icon" to={backHref} aria-label="Back to subjects">←</Link>}<button type="button" className="c8-icon" onClick={()=>this.selectSim(index-1)} aria-label="Previous simulation">‹</button><select className="c8-select" aria-label="Select simulation" value={index} onChange={e=>this.selectSim(Number(e.target.value))}>{CH05_SIMS.map((s,i)=><option key={s.id} value={i}>{s.num}. {s.title}</option>)}</select><button type="button" className="c8-icon" onClick={()=>this.selectSim(index+1)} aria-label="Next simulation">›</button></div><div className="c8-equation">{sim.presets.find(p=>p.id===preset).equation}</div><div className="c8-nav">{!embedded&&bookHref?<Link className="c8-book" to={bookHref}>PDF Book</Link>:null}<button type="button" className="c8-icon c8-reset" onClick={this.reset}>↻ Reset</button></div></header><main className="c8-main"><div className="c8-canvas">{visual}</div></main><footer className="c8-dock"><div className="c8-dock-inner"><div className="c8-presets" aria-label="Topic modes">{sim.presets.map(p=><button type="button" key={p.id} aria-pressed={preset===p.id} onClick={()=>this.selectPreset(p.id)} className={`c8-button${preset===p.id?' active':''}`}>{p.label}</button>)}</div><div className="c8-controls">{controls}</div><div className="c8-idea">{sim.idea}</div></div></footer></div>;
 }
}
