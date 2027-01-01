import {Mesh,Label,Dim} from './svKit';
// Section illustrations use true relative dimensions. The blue material and pale void are distinct.
export function CavitySection({model}){const v=model.c,k=model.kind,r=v.r,h=v.h;
 if(k==='pen'){const sc=Math.min(300/v.L,200/v.H),w=v.L*sc,hh=v.H*sc,x=210-w/2,y=175-hh/2;return <g><rect x={x} y={y} width={w} height={hh} fill="#9bc1e4" stroke="#334155"/>{Array.from({length:v.n},(_,i)=>{const xx=x+w*(i+.5)/v.n;return <path key={i} d={`M${xx-r*sc} ${y} L${xx} ${y+v.depth*sc} L${xx+r*sc} ${y} Z`} fill="#fff" stroke="#334155"/>;})}<Label x={210} y={y-14}>Section through disjoint cone cavities</Label><Dim x1={x} x2={x+w} y1={y+hh+19} y2={y+hh+19} label="L"/><Dim x1={x-13} x2={x-13} y1={y} y2={y+hh} label="H" dx={-10}/></g>;}
 const width=k==='scoop'?v.edge:2*r,H=k==='scoop'?v.edge:k==='vessel'?v.H:h,sc=Math.min(295/width,220/H),w=width*sc,hh=H*sc,rr=r*sc,x=210-w/2,y=175-hh/2,b=y+hh;
 let d;if(k==='drill')d=`M${x} ${y} L210 ${b} L${x+w} ${y} Z`;else if(k==='double')d=`M${x} ${y} A${rr} ${rr} 0 0 0 ${x+w} ${y} Z M${x} ${b} A${rr} ${rr} 0 0 1 ${x+w} ${b} Z`;else if(k==='vessel')d=`M${x+4} ${y} L${x+4} ${b-rr} Q210 ${b+rr-8} ${x+w-4} ${b-rr} L${x+w-4} ${y} Z`;else d=`M${210-rr} ${y} A${rr} ${rr} 0 0 0 ${210+rr} ${y} Z`;
 return <g><rect x={x} y={y} width={w} height={hh} fill="#9bc1e4" stroke="#334155"/><path d={d} fill="#fff" stroke="#0f766e" strokeWidth="1.5"/><Dim x1={x} x2={x+w} y1={b+16} y2={b+16} label={k==='scoop'?'a':'2r'} dy={13}/><Dim x1={x-13} x2={x-13} y1={y} y2={b} label="height" dx={-14}/><Label x={210} y={52}>Cross-section · white is empty space</Label><Label x={210} y={319}>Count new curved interior; omit openings</Label></g>;
}
export function Sim07Block(props){return <><Mesh {...props}/><Label x={210} y={52}>Exposed cube corners remain</Label></>;}
export function Sim08Rocket(props){return <><Mesh {...props}/><Label x={210} y={52}>Orange cone · yellow cylinder</Label></>;}
export function Sim09Vessel(props){return props.state.view==='3D'||props.state.view==='Top'?<Mesh {...props}/>:<CavitySection model={props.model}/>;}
export function Sim10Tent(props){return <><Mesh {...props}/><Label x={210} y={52}>Canvas wall and roof · no floor</Label></>;}
export function Sim11Cavities(props){return props.model.kind==='pen'||props.model.kind==='scoop'||props.state.view==='Section'||props.state.view==='Front'?<CavitySection model={props.model}/>:<Mesh {...props}/>;}
export function Sim12Volume(props){return <><Mesh {...props}/><Label x={210} y={52}>{props.model.kind==='toyvolume'?'Toy fits inside matching cylinder':'Cylinder + two cones'}</Label></>;}
