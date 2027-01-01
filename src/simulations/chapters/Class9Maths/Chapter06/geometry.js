// Analytic geometry in mathematical coordinates (y up). No pixel-based equality.
export const EPS=1e-9;
export const add=(a,b)=>[a[0]+b[0],a[1]+b[1]], sub=(a,b)=>[a[0]-b[0],a[1]-b[1]], mul=(a,k)=>[a[0]*k,a[1]*k];
export const dot=(a,b)=>a[0]*b[0]+a[1]*b[1],cross=(a,b)=>a[0]*b[1]-a[1]*b[0],norm=a=>Math.hypot(...a),dist=(a,b)=>norm(sub(a,b)),mid=(a,b)=>mul(add(a,b),.5),perp=a=>[-a[1],a[0]];
export const near=(a,b)=>Math.abs(a-b)<=EPS*Math.max(1,Math.abs(a),Math.abs(b));
export const unit=a=>{const d=norm(a);if(d<=EPS)throw Error('Distinct points are required.');return mul(a,1/d);};
export const mod=a=>((a%360)+360)%360;
export const polar=(o,r,a)=>add(o,[r*Math.cos(a*Math.PI/180),r*Math.sin(a*Math.PI/180)]);
export const bearing=(o,p)=>mod(Math.atan2(p[1]-o[1],p[0]-o[0])*180/Math.PI);
export const fmt=n=>Number.isFinite(n)?(Math.abs(n-Math.round(n))<1e-9?String(Math.round(n)):'≈ '+Number(n.toFixed(4))):'Undefined';
export const pair=p=>`(${p.map(fmt).join(', ')})`;
export const angle=(a,o,b)=>{const u=sub(a,o),v=sub(b,o);if(norm(u)<=EPS||norm(v)<=EPS)return null;return Math.atan2(Math.abs(cross(u,v)),dot(u,v))*180/Math.PI;};
export function bisector(a,b){return {m:mid(a,b),u:unit(perp(sub(b,a)))};}
export function twoCircle(a,b,t){const {m,u}=bisector(a,b),o=add(m,mul(u,t));return {o,r:dist(o,a),m,u};}
export function circumcircle(a,b,c){const u=sub(b,a),v=sub(c,a),den=2*cross(u,v),scale=norm(u)*norm(v);if(Math.min(dist(a,b),dist(b,c),dist(c,a))<=EPS)return {error:'Coincident points: no unique circle.'};if(Math.abs(den)<=EPS*Math.max(1,scale))return {error:'Collinear or numerically near-collinear: no stable finite circumcircle.'};const uu=dot(u,u),vv=dot(v,v),o=add(a,[(uu*v[1]-vv*u[1])/den,(u[0]*vv-v[0]*uu)/den]);return {o,r:dist(o,a)};}
export function triangleType(a,b,c){if(circumcircle(a,b,c).error)return 'Degenerate';const z=[dist(a,b)**2,dist(b,c)**2,dist(c,a)**2].sort((a,b)=>a-b),s=z[0]+z[1];return near(s,z[2])?'Right':s>z[2]?'Acute':'Obtuse';}
export function chord(r,d,a=0,o=[0,0]){if(!Number.isFinite(r)||!Number.isFinite(d)||r<=0||Math.abs(d)>r)throw Error('Require positive radius and |offset| ≤ radius.');const n=polar([0,0],1,a),m=add(o,mul(n,d)),u=perp(n),h=Math.sqrt(Math.max(0,r*r-d*d));return {a:add(m,mul(u,h)),b:sub(m,mul(u,h)),m,l:2*h,d:Math.abs(d),u};}
export function convex(ps){if(ps.length!==4)return false;const es=ps.map((p,i)=>sub(ps[(i+1)%4],p)),cs=es.map((e,i)=>cross(e,es[(i+1)%4]));return cs.every((c,i)=>c>EPS*Math.max(1,norm(es[i])*norm(es[(i+1)%4])))||cs.every((c,i)=>c< -EPS*Math.max(1,norm(es[i])*norm(es[(i+1)%4])));}
export const quadAngles=ps=>ps.map((p,i)=>angle(ps[(i+3)%4],p,ps[(i+1)%4]));
export const side=(a,b,p)=>cross(sub(b,a),sub(p,a));
// Local snapshot of Chapter 1 equal-scale transform, avoiding installation order dependency.
export function transform(bounds,frame={x:18,y:43,w:391,h:278}){const [xmin,xmax,ymin,ymax]=bounds;const s=Math.min(frame.w/(xmax-xmin),frame.h/(ymax-ymin));const left=frame.x+(frame.w-s*(xmax-xmin))/2,top=frame.y+(frame.h-s*(ymax-ymin))/2;return {s,left,top,w:s*(xmax-xmin),h:s*(ymax-ymin),X:x=>left+(x-xmin)*s,Y:y=>top+(ymax-y)*s,inv:(x,y)=>[xmin+(x-left)/s,ymax-(y-top)/s]};}
export function pointClass(o,r,p){const d=dist(o,p);return near(d,r)?'On (within tolerance)':d<r?'Inside':'Outside';}
// Safe arithmetic parser: no eval, no executable input. Numeric answers accept radicals and fractions.
export function parseAnswer(raw){let s=String(raw).trim().replace(/−/g,'-').replace(/×/g,'*').replace(/√\s*(\d+(?:\.\d+)?)/g,'sqrt($1)').replace(/√\(/g,'sqrt(').replace(/(\d)\s*sqrt/g,'$1*sqrt');if(!s||s.length>100)return NaN;const tokens=s.match(/sqrt|\d+(?:\.\d*)?|\.\d+|[()+*/-]/g)||[];if(tokens.join('')!==s.replace(/\s/g,''))return NaN;let i=0;function factor(){const t=tokens[i++];if(t==='-'||t==='+')return(t==='-'?-1:1)*factor();if(t==='sqrt'||t==='('){if(t==='sqrt'&&tokens[i++]!=='(')throw Error();const n=expr();if(tokens[i++]!==')')throw Error();return t==='sqrt'?Math.sqrt(n):n;}if(t===undefined||!/^\d|^\./.test(t))throw Error();return Number(t);}function term(){let v=factor();while(['*','/'].includes(tokens[i])){const op=tokens[i++],q=factor();v=op==='*'?v*q:v/q;}return v;}function expr(){let v=term();while(['+','-'].includes(tokens[i])){const op=tokens[i++],q=term();v=op==='+'?v+q:v-q;}return v;}try{const v=expr();return i===tokens.length&&Number.isFinite(v)?v:NaN;}catch{return NaN;}}
export function answerOK(raw,expected){if(Array.isArray(expected)){const p=String(raw).replace(/[()]/g,'').split(',');return p.length===expected.length&&p.every((s,i)=>answerOK(s,expected[i]));}return typeof expected==='number'?Math.abs(parseAnswer(raw)-expected)<=.005:String(raw).trim().toLowerCase().replace(/\s+/g,' ')===expected.toLowerCase();}
