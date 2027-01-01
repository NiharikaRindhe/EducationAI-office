export const G=9.8;
export const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
export const fmt=x=>typeof x==='number'?(Math.abs(x)>0&&Math.abs(x)<.001?x.toExponential(3):String(+x.toFixed(3))):String(x);
export function acceleration(f,m){if(!Number.isFinite(f)||!Number.isFinite(m)||m<=0)throw RangeError('Finite force and positive mass required');return f/m}
export const motion=(u,a,t)=>({x:u*t+a*t*t/2,v:u+a*t,a});
export const surfaceData={Wood:[.4,.3,.035],Cement:[.65,.5,.06],Laminate:[.3,.22,.025],'Polished tile':[.2,.13,.015]}; // illustrative
export function frictionMotion({m,f,fs,fk,u=0,t=0}){
 if(m<=0||fs<fk||fk<0||t<0)throw RangeError('Invalid friction inputs');
 const rest=(time)=>{if(Math.abs(f)<=fs)return {x:0,v:0,a:0,friction:-f,net:0};const friction=-Math.sign(f)*fk,a=(f+friction)/m;return {...motion(0,a,time),friction,net:f+friction}};
 if(!u)return rest(t);
 const friction=-Math.sign(u)*fk,a=(f+friction)/m,stop=a*u<0?-u/a:Infinity;
 if(t<stop)return {...motion(u,a,t),friction,net:f+friction};
 const s=motion(u,a,stop).x,r=rest(t-stop);return {...r,x:s+r.x};
}
export function rampFriction(m,f,fs,fk,t,duration=2){const k=f/duration;if(k<=0||t<=fs/k)return {x:0,v:0,a:0,friction:-k*t,net:0,applied:k*t};const start=fs/k,dt=t-start,a0=(fs-fk)/m,j=k/m;return {x:a0*dt*dt/2+j*dt**3/6,v:a0*dt+j*dt*dt/2,a:a0+j*dt,friction:-fk,net:k*t-fk,applied:k*t};}
export function pulley(mc,mh,d=1){const a=acceleration(mh*G,mc+mh);return {a,t:Math.sqrt(2*d/a),tension:mc*a,force:mh*G,total:mc+mh}}
export function impact(m,u,duration,t=duration){if(duration<=0)throw RangeError('Positive duration required');const a=-u/duration;return {...motion(u,a,clamp(t,0,duration)),force:m*a,mean:Math.abs(m*a),distance:u*duration/2}}
export function stages(u,segments,t){let x=0,v=u,a=0,elapsed=0;for(const [end,dt] of segments){if(dt<=0)throw RangeError('Positive stage duration required');a=(end-v)/dt;const q=clamp(t-elapsed,0,dt),s=motion(v,a,q);x+=s.x;v=s.v;if(t<elapsed+dt)return {x,v,a};elapsed+=dt;}return {x,v,a:0}}
export function coinTrial(surface,stretch,repeat=1){const mu=surfaceData[surface][1],launch=.025*stretch,u=.65*stretch*(1+(.01*(repeat-2))),a=mu*G;return {launch,u,a,distance:launch+u*u/(2*a),time:u/a,launchTime:2*launch/u}}
export function connected(m1,m2,f){const a=acceleration(f,m1+m2);return {a,tension:m2*a}}
