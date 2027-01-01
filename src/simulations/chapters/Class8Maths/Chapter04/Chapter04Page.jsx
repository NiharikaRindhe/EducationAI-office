import React from 'react';
import { Link } from '../../../host/Link.jsx';
import {CH04_SIMS,getInitialState} from './ch04Configs';
import {Detect,Family,Claims,Angles,Missing} from './sims/ClassificationSims';
import {Carpenter,RectProof,Square,Circle,Parallel,ParProof} from './sims/ConstructionSims';
import {Diagonal,Geoboard,Compass,Rhombus,Kite} from './sims/DiagonalSims';
import {Join,Scalene,Trap,Iso,Nested,Fold} from './sims/AssemblySims';
import './chapter04.css';
const VISUALS={detect:Detect,family:Family,claims:Claims,angles:Angles,missing:Missing,carpenter:Carpenter,rectproof:RectProof,square:Square,circle:Circle,parallel:Parallel,parproof:ParProof,diagonal:Diagonal,geoboard:Geoboard,compass:Compass,rhombus:Rhombus,kite:Kite,join:Join,scalene:Scalene,trap:Trap,iso:Iso,nested:Nested,fold:Fold};
export default class Chapter04Page extends React.Component {
 constructor(props){super(props);const f=props.simId?CH04_SIMS.findIndex(s=>s.id===props.simId):-1,index=f>=0?f:0;this.state={index,...getInitialState(CH04_SIMS[index])};}
 selectSim=(index)=>{const i=(index+CH04_SIMS.length)%CH04_SIMS.length;this.setState({index:i,...getInitialState(CH04_SIMS[i])},()=>this.props.onSimChange?.(CH04_SIMS[i].id));};
 selectPreset=(preset)=>{this.setState(s=>({...getInitialState(CH04_SIMS[s.index],preset)}));};
 reset=()=>this.selectPreset(this.state.preset);
 patch=(patch)=>{this.setState(s=>({values:{...s.values,...patch}}));};
 render(){const {index,preset,values}=this.state,sim=CH04_SIMS[index];const {visual,controls}=VISUALS[preset]({preset,values,patch:this.patch});const {backHref='/games',bookHref='/class8/maths/book/ch04',embedded=false}=this.props;
 return <div className="c8-shell"><header className="c8-header"><div className="c8-nav">{!embedded&&<Link className="c8-icon" to={backHref} aria-label="Back to subjects">←</Link>}<button type="button" className="c8-icon" onClick={()=>this.selectSim(index-1)} aria-label="Previous simulation">‹</button><select className="c8-select" aria-label="Select simulation" value={index} onChange={e=>this.selectSim(Number(e.target.value))}>{CH04_SIMS.map((s,i)=><option key={s.id} value={i}>{s.num}. {s.title}</option>)}</select><button type="button" className="c8-icon" onClick={()=>this.selectSim(index+1)} aria-label="Next simulation">›</button></div><div className="c8-equation">{preset==='carpenter'?values.condition==='off'?'Equal strips · off-centre joint':values.condition==='unequal'?'Unequal strips · common midpoint':'Equal strips · common midpoint':sim.presets.find(p=>p.id===preset).equation}</div><div className="c8-nav">{!embedded&&bookHref?<Link className="c8-book" to={bookHref}>PDF Book</Link>:null}<button type="button" className="c8-icon c8-reset" onClick={this.reset}>↻ Reset</button></div></header><main className="c8-main"><div className="c8-canvas">{visual}</div></main><footer className="c8-dock"><div className="c8-dock-inner"><div className="c8-presets" aria-label="Topic modes">{sim.presets.map(p=><button type="button" key={p.id} aria-pressed={preset===p.id} onClick={()=>this.selectPreset(p.id)} className={`c8-button${preset===p.id?' active':''}`}>{p.label}</button>)}</div><div className="c8-controls">{controls}</div><div className="c8-idea">{sim.idea}</div></div></footer></div>;
 }
}
