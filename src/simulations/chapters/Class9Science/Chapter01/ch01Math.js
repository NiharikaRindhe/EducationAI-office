export const G = 9.81;
export const clamp = (x,a,b) => Math.max(a,Math.min(b,x));
export function projectile(v,angle,height=0,drag=false) {
  const a=angle*Math.PI/180, vx=v*Math.cos(a), vy=v*Math.sin(a);
  if(!drag){const time=(vy+Math.sqrt(vy*vy+2*G*height))/G;return {time,range:vx*time,peak:height+vy*vy/(2*G),points:Array.from({length:201},(_,i)=>{const t=time*i/200;return {t,x:vx*t,y:i===200?0:Math.max(0,height+vy*t-G*t*t/2)}})};}
  // Illustrative spherical cricket ball, constant air density and drag coefficient, no spin.
  return integrate({x:0,y:height,vx,vy},.5*1.225*.47*Math.PI*.036**2/.156);
}
function integrate(initial,k){let s={...initial},t=0,peak=s.y;const points=[{...s,t}];const dt=.002;for(let i=0;i<30000;i++){const speed=Math.hypot(s.vx,s.vy),vx=s.vx-k*speed*s.vx*dt,vy=s.vy-(G+k*speed*s.vy)*dt;const n={vx,vy,x:s.x+(s.vx+vx)*dt/2,y:s.y+(s.vy+vy)*dt/2};if(n.y<=0&&vy<0){const f=s.y/(s.y-n.y);t+=dt*f;const x=s.x+(n.x-s.x)*f;points.push({t,x,y:0,vx:s.vx+(vx-s.vx)*f,vy:s.vy+(vy-s.vy)*f});return {time:t,range:x,peak,points};}t+=dt;s=n;peak=Math.max(peak,s.y);if(i%10===0)points.push({...s,t});}throw new Error('Integration did not reach ground');}
export const OBJECTS=[{id:'ball',name:'Metal ball',mass:.065,area:.0008,cd:.47},{id:'feather',name:'Feather',mass:.001,area:.005,cd:1.2},{id:'flat',name:'Flat paper',mass:.005,area:.025,cd:1.2},{id:'crumpled',name:'Crumpled paper',mass:.005,area:.001,cd:.8}];
export function falling(h,mass,area,cd,air){if(air)return integrate({x:0,y:h,vx:0,vy:0},.5*1.225*cd*area/mass);const time=Math.sqrt(2*h/G);return {time,range:0,peak:h,points:Array.from({length:101},(_,i)=>{const t=time*i/100;return {t,x:0,y:i===100?0:Math.max(0,h-G*t*t/2),vy:-G*t}})};}
export function sample(points,t){if(t<=0)return points[0];let i=points.findIndex(p=>p.t>=t);if(i<0)return points.at(-1);if(i===0)return points[0];const a=points[i-1],b=points[i],f=(t-a.t)/(b.t-a.t);return {t,x:a.x+(b.x-a.x)*f,y:a.y+(b.y-a.y)*f,vy:(a.vy??0)+((b.vy??0)-(a.vy??0))*f};}
export const SURFACES={smooth:.12,wood:.22,carpet:.42};
export function rampDistance(h,mu){return h/Math.max(.01,mu);}
export function maskTrial(size,layers,attraction,airflow,leakage,seed=1){const base={small:.30,medium:.45,large:.62}[size];const capture=clamp(1-(1-clamp(base+(attraction?.18:0)-(airflow-1)*.08,.05,.9))**layers,0,1);let state=seed>>>0;const rand=()=>{state=(Math.imul(1664525,state)+1013904223)>>>0;return state/4294967296;};const particles=Array.from({length:100},(_,i)=>{const bypass=rand()<leakage/100;const captured=!bypass&&rand()<capture;return {i,bypass,captured,lane:rand(),stop:rand()};});const captured=particles.filter(p=>p.captured).length,bypass=particles.filter(p=>p.bypass).length;return {particles,incoming:100,captured,bypass,passed:100-captured-bypass,percent:captured,filterFraction:capture};}
