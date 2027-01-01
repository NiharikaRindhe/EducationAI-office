export const add=(a,b)=>a.map((x,i)=>x+b[i]);
export const sub=(a,b)=>a.map((x,i)=>x-b[i]);
export const mul=(a,k)=>a.map(x=>x*k);
export const dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0);
export const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
export const norm=a=>Math.hypot(...a);
export const mid=(a,b)=>mul(add(a,b),.5);
export const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
export function fraction(a,b){const g=gcd(a,b);return b/g===1?String(a/g):`${a/g}/${b/g}`;}
export const fmt=n=>Number.isFinite(n)?String(Number(n.toFixed(5))):'—';
export const approx=n=>Number.isInteger(n)?String(n):`≈ ${fmt(n)}`;
export const area=p=>Math.abs(p.reduce((s,a,i)=>s+a[0]*p[(i+1)%p.length][1]-a[1]*p[(i+1)%p.length][0],0))/2;
export function fractal(kind,n,s=1){if(!Number.isInteger(n)||n<0||n>16||s<=0)throw Error('Use a positive side and integer stage 0–16');if(kind==='koch')return {count:3*4**n,edge:s/3**n,perimeter:3*s*(4/3)**n,exact:fraction(3*4**n,3**n)};const k=kind==='carpet'?8:3,d=k+1;return {count:k**n,holes:(k**n-1)/(k-1),area:(k/d)**n,exact:fraction(k**n,d**n)};}
export function carpet(n,x=0,y=0,s=1){if(!Number.isInteger(n)||n<0||n>4)throw Error('Render stages 0–4');if(!n)return [[x,y,s]];return Array.from({length:9},(_,i)=>i===4?[]:carpet(n-1,x+i%3*s/3,y+Math.floor(i/3)*s/3,s/3)).flat();}
export function gasket(n,p=[[0,1],[.5,1-Math.sqrt(3)/2],[1,1]]){if(!Number.isInteger(n)||n<0||n>6)throw Error('Render stages 0–6');if(!n)return [p];const [a,b,c]=p,ab=mid(a,b),bc=mid(b,c),ca=mid(c,a);return [[a,ab,ca],[ab,b,bc],[ca,bc,c]].flatMap(t=>gasket(n-1,t));}
export function koch(n){if(!Number.isInteger(n)||n<0||n>5)throw Error('Render stages 0–5');let p=[[0,0],[1,0],[.5,Math.sqrt(3)/2]];for(let i=0;i<n;i++)p=p.flatMap((a,j)=>{const b=p[(j+1)%p.length],v=mul(sub(b,a),1/3),q=add(a,v),r=add(q,v),tip=add(q,[.5*v[0]+Math.sqrt(3)/2*v[1],-Math.sqrt(3)/2*v[0]+.5*v[1]]);return [a,q,tip,r];});return p;}
export function cutPolygon(n,f){const p=n===4?[[0,0],[1,0],[1,1],[0,1]]:[[0,0],[1,0],[.5,Math.sqrt(3)/2]];const cuts=p.flatMap((a,i)=>{const b=p[(i+1)%n];return [add(a,mul(sub(b,a),f)),add(b,mul(sub(a,b),f))];});return {original:p,inner:cuts.filter((a,i)=>norm(sub(a,cuts[(i+cuts.length-1)%cuts.length]))>1e-9),corners:p.map((a,i)=>[a,cuts[2*i],cuts[(2*i-1+2*n)%(2*n)]])};}
export function topology(family,n){if(!Number.isInteger(n)||n<3)throw Error('At least 3 sides');return family==='prism'?{F:n+2,E:3*n,V:2*n}:{F:n+1,E:2*n,V:n+1};}
export function polyMesh(n=4,kind='prism',height=1,r=1,topRadius=r){const ring=(z,R)=>Array.from({length:n},(_,i)=>[R*Math.cos(2*Math.PI*i/n+Math.PI/4),R*Math.sin(2*Math.PI*i/n+Math.PI/4),z]);const vertices=ring(0,r),faces=[Array.from({length:n},(_,i)=>n-1-i)];if(kind==='pyramid'){vertices.push([0,0,height]);for(let i=0;i<n;i++)faces.push([i,(i+1)%n,n]);}else{vertices.push(...ring(height,topRadius));faces.push(Array.from({length:n},(_,i)=>i+n));for(let i=0;i<n;i++)faces.push([i,(i+1)%n,(i+1)%n+n,i+n]);}return {vertices,faces};}
export function boxMesh(a=1,b=1,c=1){return {vertices:[[0,0,0],[a,0,0],[a,b,0],[0,b,0],[0,0,c],[a,0,c],[a,b,c],[0,b,c]],faces:[[3,2,1,0],[0,1,5,4],[1,2,6,5],[2,3,7,6],[3,0,4,7],[4,5,6,7]]};}
export function meshEdges(mesh){const e=new Map();mesh.faces.forEach(f=>f.forEach((a,i)=>{const b=f[(i+1)%f.length],k=[a,b].sort((x,y)=>x-y).join(',');e.set(k,[a,b]);}));return [...e.values()];}
const dirs=[[1,0],[-1,0],[0,1],[0,-1]];
export const key=p=>p.join(',');
export function normalize(cells){if(!cells.length)return [];const mins=cells[0].map((_,i)=>Math.min(...cells.map(c=>c[i])));return cells.map(c=>sub(c,mins)).sort((a,b)=>key(a).localeCompare(key(b)));}
export function canonical2(cells){return [1,-1].flatMap(s=>[1,-1].flatMap(t=>[false,true].map(swap=>JSON.stringify(normalize(cells.map(([x,y])=>swap?[s*y,t*x]:[s*x,t*y])))))).sort()[0];}
export function freeHexominoes(){let list=[[[0,0]]];for(let n=1;n<6;n++){const next=new Map();for(const p of list)for(const c of p)for(const d of dirs){const q=add(c,d);if(!p.some(x=>key(x)===key(q))){const k=canonical2([...p,q]);next.set(k,JSON.parse(k));}}list=[...next.values()];}return list;}
export function foldFrames(cells,progress=1){if(!cells.length)return {frames:[],connected:false,consistent:false};const ids=new Map(cells.map((c,i)=>[key(c),i])),frames=Array(cells.length),root={o:[0,0,0],u:[1,0,0],v:[0,1,0],n:[0,0,1]},q=[0];frames[0]=root;let consistent=true;const angle=progress*Math.PI/2,cs=progress===1?0:Math.cos(angle),sn=progress===1?1:Math.sin(angle);
while(q.length){const i=q.shift(),f=frames[i];for(const [dx,dy] of dirs){const j=ids.get(key(add(cells[i],[dx,dy])));if(j===undefined)continue;let u=f.u,v=f.v,o=f.o;if(dx){u=add(mul(f.u,cs),mul(f.n,-dx*sn));o=dx>0?add(o,f.u):sub(o,u);}else{v=add(mul(f.v,cs),mul(f.n,-dy*sn));o=dy>0?add(o,f.v):sub(o,v);}const nf={o,u,v,n:cross(u,v)};if(!frames[j]){frames[j]=nf;q.push(j);}else if(progress===1&&['o','u','v','n'].some(k=>norm(sub(frames[j][k],nf[k]))>1e-7))consistent=false;}}
return {frames,connected:frames.filter(Boolean).length===cells.length,consistent};}
export function validateNet(cells){if(cells.length!==6||new Set(cells.map(key)).size!==6||cells.some(c=>c.length!==2||!c.every(Number.isInteger)))return false;const r=foldFrames(cells);return r.connected&&r.consistent&&new Set(r.frames.map(f=>key(f.n))).size===6;}
export const cubeNets=()=>freeHexominoes().filter(validateNet);
export function foldPolygons(cells,t){return foldFrames(cells,t).frames.map(f=>f?[f.o,add(f.o,f.u),add(add(f.o,f.u),f.v),add(f.o,f.v)]:null).filter(Boolean);}
export function cuboidArea(a,b,c){if(Math.min(a,b,c)<=0)throw Error('Positive dimensions');return 2*(a*b+a*c+b*c);}
export function cuboidNet(a,b,c){return [[0,c,a,b],[a,c,c,b],[a+c,c,a,b],[2*a+c,c,c,b],[0,0,a,c],[0,b+c,a,c]];}
export function cone(r,l){if(!(l>r&&r>0))throw Error('Slant height must exceed positive radius');return {angle:360*r/l,arc:2*Math.PI*r,height:Math.sqrt(l*l-r*r)};}
export function cornerRoutes(a,b,c){if(Math.min(a,b,c)<=0)throw Error('Positive dimensions');return [[a+b,c],[a+c,b],[b+c,a]].map(([w,h])=>({w,h,squared:w*w+h*h,length:Math.hypot(w,h)}));}
export function adjacentRoute(a,b,x,y){if(Math.min(a,b)<=0||x<0||x>a||y<0||y>b)throw Error('Endpoints must stay on surface strip');return Math.hypot(x+y,0);}
export function projectPoint(p,n,p0=[0,0,0]){const length=norm(n);if(!length)throw Error('Nonzero normal');const u=mul(n,1/length);return sub(p,mul(u,dot(sub(p,p0),u)));}
export function projectedLength(l,angle){if(l<0||angle<0||angle>90)throw Error('Invalid length or angle');return angle===90?0:l*Math.cos(angle*Math.PI/180);}
export function viewLengths([x,y,z]){return [Math.hypot(x,z),Math.hypot(x,y),Math.hypot(y,z)];}
export function shadow(d,g){if(!(d>0&&g>=0))throw Error('Positive light distance and nonnegative gap');return (d+g)/d;}
export const voxelDirs=[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]];
export function masks(cells){return [[0,2],[0,1],[1,2]].map(([a,b])=>[...new Set(cells.map(c=>key([c[a],c[b]])))].sort());}
export const sameMasks=(a,b)=>a.every((m,i)=>JSON.stringify([...m].sort())===JSON.stringify([...b[i]].sort()));
export function maxReconstruction(target,n=4){const sets=target.map(m=>new Set(m)),out=[];for(let x=0;x<n;x++)for(let y=0;y<n;y++)for(let z=0;z<n;z++)if(sets[0].has(key([x,z]))&&sets[1].has(key([x,y]))&&sets[2].has(key([y,z])))out.push([x,y,z]);return {cells:out,feasible:sameMasks(masks(out),target)};}
export function connected(cells){if(!cells.length)return false;const all=new Set(cells.map(key)),seen=new Set([key(cells[0])]),q=[cells[0]];while(q.length){const c=q.shift();for(const d of voxelDirs){const p=add(c,d),k=key(p);if(all.has(k)&&!seen.has(k)){seen.add(k);q.push(p);}}}return seen.size===all.size;}
const permutations=[[0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,0,1],[2,1,0]];
export const rotations=permutations.flatMap(p=>[1,-1].flatMap(a=>[1,-1].flatMap(b=>[1,-1].map(c=>({p,s:[a,b,c]}))))).filter(({p,s})=>s.reduce((a,b)=>a*b,1)*(-1)**(Number(p[0]>p[1])+Number(p[0]>p[2])+Number(p[1]>p[2]))===1);
export function canonical3(cells){return rotations.map(({p,s})=>JSON.stringify(normalize(cells.map(c=>p.map((j,i)=>c[j]*s[i]))))).sort()[0];}
export function tetracubes(){let list=[[[0,0,0]]];for(let n=1;n<4;n++){const next=new Map();for(const cells of list)for(const c of cells)for(const d of voxelDirs){const q=add(c,d);if(!cells.some(p=>key(p)===key(q))){const k=canonical3([...cells,q]);next.set(k,JSON.parse(k));}}list=[...next.values()];}return list;}
export function stack(n){const out=[];for(let z=0;z<n;z++)for(let x=0;x<n-z;x++)for(let y=0;y<n-z-x;y++)out.push([x,y,z]);return out;}
export function iso(p){const [x,y,z]=p;return [(x-y)/Math.sqrt(2),(x+y-2*z)/Math.sqrt(6)];}
export function closedHeight(changes){return changes.reduce((a,b)=>a+b,0)===0;}
// A rectangular strip has four side faces. The two caps hinge on the first face.
export function foldCuboid(a,b,c,t){const angle=t*Math.PI/2,cs=Math.cos(angle),sn=Math.sin(angle);const widths=[a,c,a,c],polys=[];let o=[0,0,0];const v=[0,1,0];for(let i=0;i<4;i++){const u=[Math.cos(i*angle),0,-Math.sin(i*angle)],e=add(o,mul(u,widths[i]));polys.push([o,e,add(e,mul(v,b)),add(o,mul(v,b))]);o=e;}const u=[a,0,0],top=[0,-c*cs,-c*sn],base=[0,b,0],bottom=[0,c*cs,-c*sn];polys.push([[0,0,0],u,add(u,top),top],[base,add(base,u),add(add(base,u),bottom),add(base,bottom)]);return polys;}
export function regularTetra(){return {vertices:[[0,0,0],[1,0,0],[.5,Math.sqrt(3)/2,0],[.5,Math.sqrt(3)/6,Math.sqrt(2/3)]],faces:[[0,1,2],[0,3,1],[1,3,2],[2,3,0]]};}
export function octaMesh(){const vertices=[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]],faces=[];for(const x of [0,1])for(const y of [2,3])for(const z of [4,5])faces.push([x,y,z]);return {vertices,faces};}
export function dodecaMesh(){const t=(1+Math.sqrt(5))/2,vertices=[];for(const a of [-1,1])for(const b of [-1,1])for(const c of [-1,1])vertices.push([a,b,c]);for(const a of [-1,1])for(const b of [-1,1])vertices.push([0,a/t,b*t],[a/t,b*t,0],[a*t,0,b/t]);const faceMap=new Map();for(let i=0;i<vertices.length;i++)for(let j=i+1;j<vertices.length;j++)for(let k=j+1;k<vertices.length;k++){const n=cross(sub(vertices[j],vertices[i]),sub(vertices[k],vertices[i]));if(norm(n)<1e-8)continue;const u=mul(n,1/norm(n)),d=dot(u,vertices[i]),ds=vertices.map(v=>dot(u,v)-d);if(ds.some(x=>x>1e-7)&&ds.some(x=>x< -1e-7))continue;const ids=ds.flatMap((x,j)=>Math.abs(x)<1e-7?[j]:[]);if(ids.length!==5)continue;const center=mul(ids.reduce((s,j)=>add(s,vertices[j]),[0,0,0]),1/5),a=mul(sub(vertices[ids[0]],center),1/norm(sub(vertices[ids[0]],center))),b=cross(u,a);const order=[...ids].sort((i,j)=>{const v=sub(vertices[i],center),w=sub(vertices[j],center);return Math.atan2(dot(v,b),dot(v,a))-Math.atan2(dot(w,b),dot(w,a));});faceMap.set(ids.join(','),order);}return {vertices,faces:[...faceMap.values()]};}
export function segmentInsideRects(a,b,rects){const d=sub(b,a);let intervals=[];for(const [x,y,w,h] of rects){let lo=0,hi=1;for(const [j,min,max] of [[0,x,x+w],[1,y,y+h]]){if(Math.abs(d[j])<1e-12){if(a[j]<min-1e-9||a[j]>max+1e-9){lo=1;hi=0;break;}}else{const p=(min-a[j])/d[j],q=(max-a[j])/d[j];lo=Math.max(lo,Math.min(p,q));hi=Math.min(hi,Math.max(p,q));}}if(lo<=hi+1e-9)intervals.push([lo,hi]);}intervals.sort((a,b)=>a[0]-b[0]);let end=0;for(const [l,h] of intervals){if(l>end+1e-9)return false;end=Math.max(end,h);}return end>=1-1e-9;}
