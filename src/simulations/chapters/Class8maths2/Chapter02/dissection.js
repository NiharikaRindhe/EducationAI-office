// Rigid piece engine. Coordinates are in model units; no scale in a pose.
const add=(a,b)=>[a[0]+b[0],a[1]+b[1]];
const cross=(a,b,c)=>(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]);
export const signedArea=p=>p.reduce((s,a,i)=>{const b=p[(i+1)%p.length];return s+a[0]*b[1]-a[1]*b[0];},0)/2;
export const area=p=>Math.abs(signedArea(p));
const ccw=p=>signedArea(p)<0?[...p].reverse():p;
const pose=(x=0,y=0,angle=0)=>({x,y,angle});
export function transform(points,{x,y,angle}){const t=angle*Math.PI/180;return points.map(([u,v])=>[u*Math.cos(t)-v*Math.sin(t)+x,u*Math.sin(t)+v*Math.cos(t)+y]);}
const piece=(id,points,source,target)=>({id,points,source,target});
export function dissection(mode,a,b){
 if(mode==='cutUnequal'||mode==='unequalProof'){
  if(!(a>0&&b>a))return null;
  return {target:[[0,a],[b,0],[a+b,b],[a,a+b]],pieces:[piece('T',[[0,0],[b,0],[0,a]],pose(),pose(a,b)),piece('V',[[0,a],[a,a],[a,b],[a+b,b],[b,0]],pose(),pose()),piece('U',[[b,0],[a+b,0],[a+b,b]],pose(),pose(-b,a))]};
 }
 const s=a;if(!(s>0))return null;
 if(mode==='cutHalves'){
  const t=[[0,0],[s,0],[0,s]];
  return {target:[[s,0],[0,s],[-s,0],[0,-s]],pieces:[piece('A',t,pose(-2.5*s,0),pose()),piece('B',t,pose(-1.5*s,s,180),pose(0,0,90)),piece('C',t,pose(1.5*s,0),pose(0,0,180)),piece('D',t,pose(2.5*s,s,180),pose(0,0,270))]};
 }
 const half=s/2, center=[[-half,-half],[half,-half],[half,half],[-half,half]], t=[[-half,half],[half,half],[0,s]];
 return {target:[[s,0],[0,s],[-s,0],[0,-s]],pieces:[piece('Centre',center,pose(-1.5*s,0),pose()),...Array.from({length:4},(_,i)=>{const ang=i*90,rad=ang*Math.PI/180;return piece(String(i+1),t,pose(1.5*s-s*Math.sin(rad),s*Math.cos(rad),ang+180),pose(0,0,ang));})]};
}
function insideTriangle(p,t,eps){return t.every((a,i)=>cross(a,t[(i+1)%3],p)>=-eps);}
function triangulate(poly,eps){const p=ccw(poly).map(x=>[...x]);const out=[];let guard=0;while(p.length>3&&guard++<100){let found=false;for(let i=0;i<p.length;i++){const j=(i+p.length-1)%p.length,k=(i+1)%p.length,t=[p[j],p[i],p[k]];if(cross(...t)<=eps)continue;if(p.some((x,l)=>l!==i&&l!==j&&l!==k&&insideTriangle(x,t,eps)))continue;out.push(t);p.splice(i,1);found=true;break;}if(!found)return null;}if(p.length===3)out.push(p);return out;}
function clip(subject,clipper,eps){let out=subject;for(let j=0;j<clipper.length;j++){const a=clipper[j],b=clipper[(j+1)%clipper.length],input=out;out=[];if(!input.length)break;for(let i=0;i<input.length;i++){const p=input[i],q=input[(i+1)%input.length],dp=cross(a,b,p),dq=cross(a,b,q),ip=dp>=-eps,iq=dq>=-eps;if(ip)out.push(p);if(ip!==iq){const t=dp/(dp-dq);out.push(add(p,[(q[0]-p[0])*t,(q[1]-p[1])*t]));}}}return out;}
export function validateDissection(scene,poses){if(!scene||poses.length!==scene.pieces.length||poses.some(p=>!p||![p.x,p.y,p.angle].every(Number.isFinite)))return {valid:false,reason:'All pieces must be placed.'};const target=ccw(scene.target),A=area(target),eps=Math.max(1,A)*1e-8;const polys=scene.pieces.map((p,i)=>ccw(transform(p.points,poses[i])));if(polys.some(p=>p.some(v=>target.some((a,i)=>cross(a,target[(i+1)%target.length],v)<-eps))))return {valid:false,reason:'A piece is outside the target.'};if(Math.abs(polys.reduce((s,p)=>s+area(p),0)-A)>eps)return {valid:false,reason:'Area mismatch.'};const tris=polys.map(p=>triangulate(p,eps));if(tris.some(t=>!t))return {valid:false,reason:'Invalid polygon.'};for(let i=0;i<tris.length;i++)for(let j=i+1;j<tris.length;j++)for(const a of tris[i])for(const b of tris[j])if(area(clip(a,b,eps))>eps)return {valid:false,reason:'Pieces overlap.'};return {valid:true,reason:'All pieces cover the target without gaps or overlaps.',area:A};}
export const sourcePoses=scene=>scene.pieces.map(p=>({...p.source}));
export const targetPoses=scene=>scene.pieces.map(p=>({...p.target}));
export function interpolatePose(from,to,t){return {x:from.x+(to.x-from.x)*t,y:from.y+(to.y-from.y)*t,angle:from.angle+(to.angle-from.angle)*t};}
