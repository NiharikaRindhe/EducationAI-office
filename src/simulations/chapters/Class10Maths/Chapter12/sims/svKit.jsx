import {useRef} from 'react';
import {fmt,PI_LABELS,clamp} from '../svMath';
const palette={teal:'#43b5a9',blue:'#75a9df',amber:'#e9ad51',orange:'#f18c45',yellow:'#f6d365',rose:'#d68b8b',slate:'#94a3b8',water:'#91d8ed',brown:'#bd7950',inside:'#b9e6dd'};
const TAU=2*Math.PI;
const add=(a,b)=>a.map((x,i)=>x+b[i]);
const sub=(a,b)=>a.map((x,i)=>x-b[i]);
const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
const mean=pts=>pts.reduce((a,b)=>add(a,b),[0,0,0]).map(x=>x/pts.length);
const face=(points,color,tag='exterior',opacity=1)=>({points,color,tag,opacity});
function shade(hex,f){const n=parseInt(hex.slice(1),16);return `rgb(${[n>>16,(n>>8)&255,n&255].map(x=>Math.round(clamp(x*f,0,255))).join(',')})`;}
function boxMesh(x,y,z,L,H,W,color='teal',omit=[]){const p=[[x,y,z],[x+L,y,z],[x+L,y+H,z],[x,y+H,z],[x,y,z+W],[x+L,y,z+W],[x+L,y+H,z+W],[x,y+H,z+W]];return [[0,3,2,1],[4,5,6,7],[0,4,7,3],[1,2,6,5],[0,1,5,4],[3,7,6,2]].flatMap((ids,i)=>omit.includes(i)?[]:[face(ids.map(k=>p[k]),color,['front','back','left','right','bottom','top'][i])]);}
// Profiles are [radius, axial height] pairs. Each adjacent pair makes a surface of revolution.
// Axis is world y; z and x are radial. Degenerate apex/cap vertices are valid polygons.
function lathe(profile,{x=0,z=0,color='teal',cut=false,tags=[],opacity=1,axis='y',closeCut=true}={}){
 const out=[],N=cut?16:32,start=cut?Math.PI:0,sweep=cut?Math.PI:TAU;
 const point=(r,y,t)=>axis==='x'?[y+x,r*Math.sin(t),r*Math.cos(t)+z]:[x+r*Math.cos(t),y,z+r*Math.sin(t)];
 for(let j=0;j<profile.length-1;j++){const [r,y]=profile[j],[r1,y1]=profile[j+1];if(r===r1&&y===y1)continue;for(let i=0;i<N;i++){const a=start+sweep*i/N,b=start+sweep*(i+1)/N;out.push(face([point(r,y,a),point(r,y,b),point(r1,y1,b),point(r1,y1,a)],tags[j]?.color||color,tags[j]?.tag||'curved',opacity));}}
 if(cut&&closeCut&&profile.length>=3)for(const t of [start,start+sweep])out.push(face(profile.map(([r,y])=>point(r,y,t)),'inside','section',opacity));return out;
}
const arcProfile=(r,y,from,to,n=12)=>Array.from({length:n+1},(_,i)=>{const t=(from+(to-from)*i/n)*Math.PI/180;return [Math.max(0,r*Math.cos(t)),y+r*Math.sin(t)];});
function cyl(r,h,y=0,opts={}){if(h<=0)return [];const points=[[0,y],[r,y],[r,y+h],[0,y+h]],tags=[{tag:'base'},{tag:'curved'},{tag:'top'}];if(opts.openBottom){points.shift();tags.shift();}if(opts.openTop){points.pop();tags.pop();}return lathe(points,{...opts,tags});}
function cone(r,h,y=0,opts={}){return lathe(opts.openBottom?[[r,y],[0,y+h]]:[[0,y],[r,y],[0,y+h]],{...opts,tags:opts.openBottom?[{tag:'curved'}]:[{tag:'base'},{tag:'curved'}]});}
function hemi(r,y=0,up=true,opts={}){const arc=arcProfile(r,y,up?0:-90,up?90:0);return lathe(opts.openBase?arc:up?[[0,y],...arc]:[...arc,[0,y]],opts);}
function sphere(r,y=r,opts={}){return lathe(arcProfile(r,y,-90,90,20),opts);}
function capsule(r,h,gap=0,opts={}){return [...hemi(r,0,false,{...opts,color:'amber',openBase:gap===0}),...cyl(r,h,gap,{...opts,openBottom:gap===0,openTop:gap===0}),...hemi(r,h+2*gap,true,{...opts,color:'amber',openBase:gap===0})];}
function toy(r,h,gap=0,opts={}){return [...hemi(r,r,false,{...opts,color:'amber',openBase:gap===0}),...cone(r,h,r+gap,{...opts,openBottom:gap===0})];}
function meshFor(model,state){const v=model.c,k=model.kind,cut=state.view==='Section',gap=state.explode/100*Math.max(v.r||v.edge||v.R||v.D||2,1)*.8,opts={cut},r=v.r,h=v.h;switch(k){
 case 'solid':case 'net':switch(v.shape){case 'cube':return boxMesh(-v.edge/2,0,-v.edge/2,v.edge,v.edge,v.edge);case 'cuboid':return boxMesh(-v.L/2,0,-v.W/2,v.L,v.H,v.W);case 'cylinder':return cyl(r,h,0,opts);case 'cone':return cone(r,h,0,opts);case 'sphere':return sphere(r,r,opts);case 'hemisphere':return hemi(r,0,true,opts);default:return [];}
 case 'joined':return v.shape==='capsule'?capsule(r,h,gap,opts):toy(r,h,gap,opts);
 case 'cubes':return Array.from({length:v.n},(_,i)=>boxMesh(i*(v.edge+gap),0,0,v.edge,v.edge,v.edge,i%2?'blue':'teal',gap===0?[...(i>0?[2]:[]),...(i<v.n-1?[3]:[])]:[])).flat();
 case 'capsule':case 'jamun':return capsule(r,h,gap,opts);
 case 'toy':case 'toyvolume':return toy(r,h,gap,opts);
 case 'block':return [...boxMesh(-v.edge/2,0,-v.edge/2,v.edge,v.edge,v.edge,'blue'),...hemi(r,v.edge+gap,true,{...opts,color:'amber'})];
 case 'rocket':return [...cyl(r,h,0,{...opts,color:'yellow',openTop:gap===0}),...lathe([[r,h+gap],[v.R,h+gap],[0,h+gap+v.H]],{...opts,color:'orange',tags:[{tag:'annulus'},{tag:'curved'}]})];
 case 'tent':return [...lathe([[r,0],[r,h]],{...opts,color:'teal',closeCut:false}),...lathe([[r,h+gap],[0,h+gap+v.H]],{...opts,color:'amber',closeCut:false})];
 case 'vessel':{const t=r*.055;return lathe([[0,0],...arcProfile(r+t,r+t,-90,0),[r+t,v.H+t],[r,v.H+t],...arcProfile(r,r+t,0,-90),[0,0]],{...opts,tags:[],color:'blue'}).concat(lathe([[r,v.H+t],[r,r+t],...arcProfile(r,r+t,0,-90)],{...opts,color:'inside',closeCut:false}));}
 case 'bird':return lathe([[0,0],[r,0],[r,h],...arcProfile(r,h,0,-90),[0,0]],{...opts,color:'blue',tags:[{tag:'base'},{tag:'curved'},...Array.from({length:13},()=>({color:'inside',tag:'interior'}))]});
 case 'scoop':{const a=v.edge;return [...boxMesh(-a/2,0,-a/2,a,a,a,'blue',[5]),...lathe([[r,a],...arcProfile(r,a,0,-90)],{...opts,color:'inside',closeCut:false})];}
 case 'drill':return lathe([[0,0],[r,0],[r,h],[0,0]],{...opts,color:'blue',tags:[{tag:'base'},{tag:'curved'},{tag:'interior',color:'inside'}]});
 case 'double':return lathe([...arcProfile(r,0,90,0),[r,h],...arcProfile(r,h,0,-90)],{...opts,color:'blue',tags:[...Array.from({length:12},()=>({tag:'interior',color:'inside'})),{tag:'curved'},...Array.from({length:12},()=>({tag:'interior',color:'inside'}))]});
 case 'pen':return boxMesh(-v.L/2,0,-v.W/2,v.L,v.H,v.W,'blue');
 case 'doublecone':return [...lathe([[0,0],[r,v.h2]],{...opts,color:'amber'}),...cyl(r,h,v.h2+gap,{...opts,openBottom:gap===0,openTop:gap===0}),...cone(r,v.h2,v.h2+h+2*gap,{...opts,color:'amber',openBottom:gap===0})];
 case 'shed':{const base=boxMesh(-v.L/2,0,-v.W/2,v.L,v.H,v.W,'blue',[5]);const roof=[];const n=20;for(let i=0;i<n;i++){const a=Math.PI*i/n,b=Math.PI*(i+1)/n;const point=(x,t)=>[x,v.H+r*Math.sin(t),r*Math.cos(t)];roof.push(face([point(-v.L/2,a),point(v.L/2,a),point(v.L/2,b),point(-v.L/2,b)],'teal'));roof.push(face([[-v.L/2,v.H,0],point(-v.L/2,a),point(-v.L/2,b)],'teal'));roof.push(face([[v.L/2,v.H,0],point(v.L/2,b),point(v.L/2,a)],'teal'));}return [...base,...roof];}
 case 'glass':return [...cyl(r,h,0,{...opts,color:'water',opacity:.25}),...hemi(v.R,0,true,{...opts,color:'amber'})];
 case 'shots':return cone(r,h,0,{...opts,color:'water',opacity:.45});
 case 'overflow':return [...cyl(r,h,0,{...opts,color:'water',opacity:.22}),...toy(v.R,v.H,0,opts)];
 case 'pole':return [...cyl(r,h,0,{...opts,color:'slate'}),...cyl(v.r2,v.h2,h+gap,{...opts,color:'blue'})];
 case 'neck':return [...sphere(r,r,opts),...cyl(v.R,h,2*r+gap,{...opts,color:'blue'})];
 default:return [];}}
export function Mesh({model,state,onRotate}){const drag=useRef(null);const faces=meshFor(model,state);if(!faces.length)return null;
 const all=faces.flatMap(f=>f.points),lo=[0,1,2].map(i=>Math.min(...all.map(p=>p[i]))),hi=[0,1,2].map(i=>Math.max(...all.map(p=>p[i]))),center=lo.map((x,i)=>(x+hi[i])/2);
 const yaw=(['Front','Top','Section'].includes(state.view)?0:state.yaw)*Math.PI/180,pitch=(state.view==='Top'?90:state.view==='Front'||state.view==='Section'?0:state.pitch)*Math.PI/180;
 const rot=p=>{const [x,y,z]=sub(p,center),X=x*Math.cos(yaw)+z*Math.sin(yaw),Z=-x*Math.sin(yaw)+z*Math.cos(yaw);return [X,y*Math.cos(pitch)-Z*Math.sin(pitch),y*Math.sin(pitch)+Z*Math.cos(pitch)];};
 const transformed=faces.map(f=>({...f,points:f.points.map(rot)})),pts=transformed.flatMap(f=>f.points),spanX=Math.max(...pts.map(p=>Math.abs(p[0]))),spanY=Math.max(...pts.map(p=>Math.abs(p[1]))),scale=Math.min(170/(spanX||1),108/(spanY||1));
 const project=p=>`${(210+p[0]*scale).toFixed(2)},${(176-p[1]*scale).toFixed(2)}`;
 const sorted=transformed.map(f=>{const n=cross(sub(f.points[1],f.points[0]),sub(f.points[2],f.points[0])),norm=Math.hypot(...n)||1;return {...f,depth:mean(f.points)[2],light:.78+.22*Math.abs((n[0]*.3+n[1]*.6+n[2]*.7)/norm)};}).sort((a,b)=>a.depth-b.depth);
 return <g><ellipse cx="210" cy="291" rx="135" ry="9" fill="#dbe5e7" opacity=".7"/>{sorted.map((f,i)=><polygon key={i} points={f.points.map(project).join(' ')} fill={shade(palette[f.color]||palette.teal,f.light)} fillOpacity={f.opacity*(state.face==='all'||state.face===f.tag?1:.22)} stroke={shade(palette[f.color]||palette.teal,.73)} strokeWidth={f.tag==='section'?.8:.28}/>)}<text x="210" y="319" textAnchor="middle" fontSize="10" fill="#64748b" pointerEvents="none">{state.view==='3D'?'Drag to rotate · or use keyboard controls':`${state.view} view · orthographic projection`}</text><rect x="10" y="34" width="398" height="292" fill="transparent" pointerEvents={state.view==='3D'?'all':'none'} style={{cursor:state.view==='3D'?'grab':'default',touchAction:'none'}} onPointerDown={e=>{if(state.view!=='3D')return;e.preventDefault();drag.current={x:e.clientX,y:e.clientY,yaw:state.yaw,pitch:state.pitch};e.currentTarget.setPointerCapture?.(e.pointerId);}} onPointerMove={e=>{if(!drag.current)return;e.preventDefault();onRotate(drag.current.yaw+(e.clientX-drag.current.x)*.55,clamp(drag.current.pitch+(e.clientY-drag.current.y)*.55,-85,85));}} onPointerUp={e=>{drag.current=null;if(e.currentTarget.hasPointerCapture?.(e.pointerId))e.currentTarget.releasePointerCapture(e.pointerId);}} onPointerCancel={()=>{drag.current=null;}}/></g>;
}
export function Label({x,y,children,anchor='middle',color='#334155',size=11}){return <text x={x} y={y} textAnchor={anchor} fill={color} fontSize={size} fontWeight="600" pointerEvents="none">{children}</text>;}
export function Dim({x1,y1,x2,y2,label,dx=0,dy=-6}){return <g stroke="#4338ca" strokeWidth="1.2"><line x1={x1} y1={y1} x2={x2} y2={y2}/><circle cx={x1} cy={y1} r="2" fill="#4338ca"/><circle cx={x2} cy={y2} r="2" fill="#4338ca"/><Label x={(x1+x2)/2+dx} y={(y1+y2)/2+dy} color="#4338ca">{label}</Label></g>;}
function wrapWords(s,max=29){const lines=[];let line='';for(const word of String(s).split(' ')){if(line&&line.length+word.length+1>max){lines.push(line);line=word;}else line+=(line?' ':'')+word;}if(line)lines.push(line);return lines;}
export function Stage({sim,model,preset,state,solved,children}){const hidden=preset.mode==='challenge'&&!solved,show=state.progress>=65||preset.mode==='explore'||solved;const v=state.values;const stepIndex=Math.min(model.steps.length-1,Math.floor(state.progress/34));
 return <svg viewBox="0 0 640 360" preserveAspectRatio="xMidYMid meet" width="100%" height="100%" style={{userSelect:'none'}} role="img" aria-label={`${sim.title}. ${preset.label}. ${model.kind} geometry. ${hidden?'Answers hidden.':show?'Measurements in surface and volume ledger.':'Guided discovery.'}`}><title>{sim.title}</title><rect x="1" y="1" width="638" height="358" rx="12" fill="white"/><text x="16" y="23" fill="#0f172a" fontSize="13" fontWeight="700">{sim.title}</text><rect x="10" y="34" width="398" height="292" rx="9" fill="#f8fafc" stroke="#e2e8f0"/>{children}<line x1="416" y1="35" x2="416" y2="324" stroke="#e2e8f0"/><text x="427" y="49" fontSize="10" fontWeight="700" fill="#0f766e">{hidden?'GIVEN DIMENSIONS':'MEASUREMENT LEDGER'}</text><text x="427" y="63" fill="#64748b" fontSize="10">π = {PI_LABELS[v.piMode]} · {v.unit}</text>
 {hidden?Object.entries(v).filter(([k,val])=>typeof val==='number'&&!['fill'].includes(k)).map(([k,val],i)=><Label key={k} x={427+(i%2)*101} y={83+Math.floor(i/2)*20} anchor="start" size={10}>{k} = {fmt(val)}</Label>):model.fields.slice(0,5).map((f,i)=><g key={f.key}><Label x={427} y={84+i*44} anchor="start" size={10}>{f.label}</Label><Label x={624} y={100+i*44} anchor="end" color="#0f766e" size={12}>{show?`${fmt(f.value)} ${f.unit}`:'?'}</Label>{show&&f.exact!==fmt(f.value)&&<Label x={624} y={112+i*44} anchor="end" color="#64748b" size={9}>{f.exact}</Label>}<line x1="427" y1={117+i*44} x2="624" y2={117+i*44} stroke="#e2e8f0"/></g>)}
 {hidden&&wrapWords('Calculate the requested quantities. Select the model and units in the dock.',29).map((line,i)=><Label key={i} x={427} y={244+i*15} anchor="start" size={10}>{line}</Label>)}
 <text x="320" y="344" textAnchor="middle" fontSize="10" fontWeight="600" fill="#0f766e">{hidden?'Challenge · solve before revealing measurements':model.steps[stepIndex]||'Inspect the solid.'}</text></svg>;
}
