export const range=n=>Array.from({length:n},(_,i)=>i);
export const add=(a,b)=>[a[0]+b[0],a[1]+b[1]];
export const sub=(a,b)=>[a[0]-b[0],a[1]-b[1]];
export const mul=(a,k)=>[a[0]*k,a[1]*k];
export const dot=(a,b)=>a[0]*b[0]+a[1]*b[1];
export const cross=(a,b)=>a[0]*b[1]-a[1]*b[0];
export const len=a=>Math.hypot(...a);
export const dist=(a,b)=>len(sub(a,b));
export const mid=(a,b)=>mul(add(a,b),.5);
export const near=(a,b)=>Math.abs(a-b)<=1e-8*Math.max(1,Math.abs(a),Math.abs(b));
export const rad=a=>a*Math.PI/180;
export const fmt=n=>String(Number(n.toFixed(2)));
export const signedArea=p=>p.reduce((s,a,i)=>s+cross(a,p[(i+1)%p.length]),0)/2;
const normalized=(a,b,fn)=>fn(a,b)/(len(a)*len(b));
export const parallel=(a,b)=>Math.abs(normalized(a,b,cross))<1e-8;
export const perpendicular=(a,b)=>Math.abs(normalized(a,b,dot))<1e-8;
function segmentMeet(a,b,c,d,eps){const o=(p,q,r)=>cross(sub(q,p),sub(r,p));const v=[o(a,b,c),o(a,b,d),o(c,d,a),o(c,d,b)];const sign=x=>x>eps?1:x< -eps?-1:0;const s=v.map(sign);const on=(p,q,r)=>dot(sub(r,p),sub(r,q))<=eps;return (s[0]*s[1]<0&&s[2]*s[3]<0)||(!s[0]&&on(a,b,c))||(!s[1]&&on(a,b,d))||(!s[2]&&on(c,d,a))||(!s[3]&&on(c,d,b));}
export function inspect(p){const invalid=reason=>({valid:false,reason,types:[]});if(p.length!==4||p.some(a=>a.length!==2||a.some(x=>!Number.isFinite(x))))return invalid('Four finite vertices required');const e=p.map((a,i)=>sub(p[(i+1)%4],a)),sides=e.map(len),scale=Math.max(...sides);if(!scale||p.some((a,i)=>p.some((b,j)=>j>i&&dist(a,b)<scale*1e-8)))return invalid('Repeated vertex');const eps=scale*scale*1e-8;if(segmentMeet(p[0],p[1],p[2],p[3],eps)||segmentMeet(p[1],p[2],p[3],p[0],eps))return invalid('Crossed edges');const area=signedArea(p);if(Math.abs(area)<eps)return invalid('Zero area');if(e.some((a,i)=>parallel(a,e[(i+1)%4])))return invalid('Straight corner');const angles=p.map((a,i)=>{const u=sub(p[(i+3)%4],a),v=sub(p[(i+1)%4],a);const small=Math.acos(Math.max(-1,Math.min(1,dot(u,v)/len(u)/len(v))))*180/Math.PI;return cross(u,v)*area>0?360-small:small;});const ps=[parallel(e[0],e[2]),parallel(e[1],e[3])],rectangle=e.every((a,i)=>perpendicular(a,e[(i+1)%4])),rhombus=sides.every(x=>Math.abs(x-sides[0])<=scale*1e-8),kite=(near(sides[0],sides[1])&&near(sides[2],sides[3]))||(near(sides[0],sides[3])&&near(sides[1],sides[2]));const types=['Quadrilateral',...(ps.some(Boolean)?['Trapezium']:[]),...(ps.every(Boolean)?['Parallelogram']:[]),...(rectangle?['Rectangle']:[]),...(rhombus?['Rhombus']:[]),...(kite?['Kite']:[]),...(rectangle&&rhombus?['Square']:[])];const ac=sub(p[2],p[0]),bd=sub(p[3],p[1]);return {valid:true,sides,angles,types,ps,concave:angles.some(a=>a>180),area:Math.abs(area),diags:[len(ac),len(bd)],bisect:dist(mid(p[0],p[2]),mid(p[1],p[3]))<scale*1e-8,perp:perpendicular(ac,bd)};}
export function diagonal(ac,bd,theta=90,f=.5,g=.5){if(!(ac>0&&bd>0&&theta>0&&theta<180&&f>0&&f<1&&g>0&&g<1))throw Error('Invalid diagonal parameters');const v=[Math.cos(rad(theta)),Math.sin(rad(theta))];return [[-ac*f,0],mul(v,-bd*g),[ac*(1-f),0],mul(v,bd*(1-g))];}
export function parallelogram(p,q,a){if(!(p>0&&q>0&&a>0&&a<180))throw Error('Invalid side or angle');const d=[q*Math.cos(rad(a)),q*Math.sin(rad(a))];return [[0,0],[p,0],add([p,0],d),d];}
export function trapezium(p,q,h,s){if(!(p>0&&q>0&&h>0))throw Error('Invalid bases');return [[0,0],[p,0],[s+q,h],[s,h]];}
export function joinTriangles(c,a,b,reverse=false){if(!(a>0&&b>0&&c>0&&a+b>c&&a+c>b&&b+c>a))throw Error('Invalid triangle');const x=(a*a+c*c-b*b)/(2*c),h=Math.sqrt(a*a-x*x);return [[0,0],[x,-h],[c,0],[reverse?c-x:x,h]];}
export function nested(s,t){if(!(s>0&&t>=0&&t<=1))throw Error('Invalid offset');const p=[[0,0],[s,0],[s,s],[0,s]];return p.map((a,i)=>add(mul(a,1-t),mul(p[(i+1)%4],t)));}
export function internalDiagonal(p){const m=inspect(p);if(!m.valid)return null;return m.concave?m.angles.findIndex(a=>a>180)%2:0;}
export function missingAngle(a,b,c){const x=360-a-b-c;return [a,b,c,x].every(v=>v>0&&v<360)&&[a,b,c,x].filter(v=>v>=180).length<=1?x:null;}
export function crease(a,b){return diagonal(2*a,2*b,90);}
