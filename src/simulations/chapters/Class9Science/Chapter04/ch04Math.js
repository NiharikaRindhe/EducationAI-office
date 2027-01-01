// Analytic, deterministic educational motion models. SI unless specified.
export const G=9.8;
export const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
export const kmhToMs=x=>x/3.6;
export const fmt=(x,n=2)=>x==null||!Number.isFinite(x)?'—':String(Number(x.toFixed(n)));
export const slope=(t1,y1,t2,y2)=>t1===t2?null:(y2-y1)/(t2-t1);
export const average=(d,t)=>t>0?d/t:null;
export function kinematic(u,a,t){if(![u,a,t].every(Number.isFinite)||t<0)throw RangeError('Invalid motion parameters');const v=u+a*t,s=u*t+a*t*t/2;const z=a===0?Infinity:-u/a;const distance=z>0&&z<t?Math.abs(u*z+a*z*z/2)+Math.abs(s-(u*z+a*z*z/2)):Math.abs(s);return {t,v,s,a,distance};}
export function staged(stages,t){let s=0,distance=0,elapsed=0;const total=stages.reduce((sum,p)=>sum+p.dt,0);if(!stages.length||stages.some((p,i)=>!Number.isFinite(p.u)||!Number.isFinite(p.v)||!(p.dt>0)||!Number.isFinite(p.dt)||(i&&Math.abs(stages[i-1].v-p.u)>1e-9)))throw RangeError('Invalid or discontinuous stages');const time=clamp(t,0,total);for(let i=0;i<stages.length;i++){const p=stages[i],a=(p.v-p.u)/p.dt;const q=kinematic(p.u,a,clamp(time-elapsed,0,p.dt));s+=q.s;distance+=q.distance;if(time<elapsed+p.dt||i===stages.length-1)return {...q,t:time,s,distance,stage:i,a:time===total?0:a};elapsed+=p.dt;} }
export function pathStats(points){return {distance:points.slice(1).reduce((s,x,i)=>s+Math.abs(x-points[i]),0),displacement:points.at(-1)-points[0]};}
export function pathAt(points,times,t){let i=0;while(i<times.length-2&&t>=times[i+1])i++;const f=clamp((t-times[i])/(times[i+1]-times[i]),0,1);const x=points[i]+f*(points[i+1]-points[i]);return {x,...pathStats([...points.slice(0,i+1),x])};}
export function freeFall(h,t,sign=1){if(!(h>0))throw RangeError('Height must be positive');const impact=Math.sqrt(2*h/G),q=kinematic(0,G,clamp(t,0,impact));return {...q,s:sign*q.s,v:sign*q.v,a:sign*G,height:Math.max(0,h-q.s),impact};}
export function braking(u,b,reaction=0){if(!(u>=0&&b>0&&reaction>=0))throw RangeError('Invalid braking parameters');return {reactionDistance:u*reaction,brakingDistance:u*u/(2*b),total:u*reaction+u*u/(2*b),stopTime:reaction+u/b};}
export function stopAt(u,b,reaction,t){const info=braking(u,b,reaction);const time=clamp(t,0,info.stopTime);const q=kinematic(u,-b,Math.max(0,time-reaction));return {x:u*Math.min(time,reaction)+q.s,v:time>=info.stopTime?0:q.v,...info};}
export function circle(r,T,t,dir=1){if(!(r>0&&T>0&&t>=0))throw RangeError('Invalid orbit');const theta=dir*2*Math.PI*t/T;const x=r*Math.cos(theta),y=r*Math.sin(theta),speed=2*Math.PI*r/T;return {theta,x,y,dx:x-r,dy:y,displacement:Math.hypot(x-r,y),distance:r*Math.abs(theta),speed,vx:-dir*speed*Math.sin(theta),vy:dir*speed*Math.cos(theta)};}
export function ring(r,v,angle,t){if(!(r>0&&v>0&&t>=0))throw RangeError('Invalid ring');const rad=angle*Math.PI/180,release=r*rad/v,theta=Math.min(rad,v*t/r),dt=Math.max(0,t-release),vx=-v*Math.sin(theta),vy=v*Math.cos(theta);return {x:r*Math.cos(theta)+vx*dt,y:r*Math.sin(theta)+vy*dt,vx,vy,release,rx:r*Math.cos(rad),ry:r*Math.sin(rad),released:t>=release};}
export function polygon(n,r,v,t){const vertices=n===4?[[-r,-r*.6],[r,-r*.6],[r,r*.6],[-r,r*.6]]:Array.from({length:n},(_,i)=>[r*Math.cos(i*2*Math.PI/n),r*Math.sin(i*2*Math.PI/n)]);const edges=vertices.map((p,i)=>{const q=vertices[(i+1)%n];return {p,dx:q[0]-p[0],dy:q[1]-p[1],len:Math.hypot(q[0]-p[0],q[1]-p[1])}});const perimeter=edges.reduce((s,e)=>s+e.len,0);let d=(v*t)%perimeter;for(const e of edges){if(d<e.len)return {x:e.p[0]+e.dx*d/e.len,y:e.p[1]+e.dy*d/e.len,vx:v*e.dx/e.len,vy:v*e.dy/e.len,vertices,perimeter};d-=e.len;}return {...polygon(n,r,v,0)};}
export const sample=(duration,fn,n=80)=>Array.from({length:n+1},(_,i)=>{const t=duration*i/n;return [t,fn(t)]});
export const UNIFORM=Array.from({length:7},(_,i)=>[i,20*i]);
export const ACCELERATED=Array.from({length:7},(_,i)=>[2*i,i*i]);
