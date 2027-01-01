export const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
export const umToNm=v=>v*1000;
export const mmToUm=v=>v*1000;
export const fieldDiameter=objective=>5000*10/objective;
export const cellWidth=(field,count)=>count>0?field/count:null;
export const magnification=objective=>10*objective;
export function random(seed){let s=seed>>>0;return ()=>{s=(Math.imul(s,1664525)+1013904223)>>>0;return s/4294967296;};}
export function diffusion(left,right,steps,speed=2,open=true,seed=17){const r=random(seed),n=left+right,p=Array.from({length:n},(_,i)=>({x:i<left?20+r()*145:185+r()*145,y:15+r()*160,dx:(r()-.5)*2,dy:(r()-.5)*2})),history=[left];for(let t=0;t<steps;t++){for(const a of p){a.dx=clamp(a.dx+(r()-.5)*.7,-1.5,1.5);a.dy=clamp(a.dy+(r()-.5)*.7,-1.5,1.5);let x=a.x+a.dx*speed*4,y=a.y+a.dy*speed*4;if(!open&&((a.x<175)!==(x<175))){a.dx=-a.dx;x=a.x;}if(x<5||x>345){a.dx=-a.dx;x=clamp(x,5,345);}if(y<5||y>175){a.dy=-a.dy;y=clamp(y,5,175);}a.x=x;a.y=y;}history.push(p.filter(a=>a.x<175).length);}return {particles:p,left:history.at(-1),right:n-history.at(-1),history};}
export function potato(minutes,concentrated){const f=1-Math.exp(-clamp(minutes,0,60)/30);const mass=20+(concentrated?-2.8:2.4)*f;return {mass,change:mass-20,percent:(mass-20)*5};}
export function tonicity(external,plant){const d=(100-external)/100;return {kind:d>0?'Hypotonic':d<0?'Hypertonic':'Isotonic',direction:Math.sign(d),volume:clamp(1+d*(plant?.24:.42),.58,1.42),turgor:plant?clamp(.4+d*.6,0,1):null,lysisPossible:!plant&&external===0};}
export const membranePass=(particle,channel)=>particle!=='Ion'||channel;
export const CELL_PARTS=['Membrane','Cytoplasm','Ribosomes','Wall','Nucleoid','Nucleus','ER','Golgi','Mitochondria','Plastids','Central vacuole'];
export const CELL_TYPES={Bacterial:CELL_PARTS.slice(0,5),Plant:['Membrane','Cytoplasm','Ribosomes','Wall','Nucleus','ER','Golgi','Mitochondria','Plastids','Central vacuole'],Animal:['Membrane','Cytoplasm','Ribosomes','Nucleus','ER','Golgi','Mitochondria']};
export const routes={'Secreted protein':['RER','Golgi','Vesicle','Outside'],'Membrane protein':['RER','Golgi','Vesicle','Membrane'],Lipid:['SER','Golgi','Vesicle','Membrane'],'Cytosolic protein':['Free ribosome','Cytoplasm']};
export function recycle(load,capacity,steps,enabled=true){let stock=0,processed=0;const history=[0];for(let i=0;i<steps;i++){stock+=load;const n=Math.min(stock,enabled?capacity:0);stock-=n;processed+=n;history.push(stock);}return {stock,processed,history,incoming:load*steps};}
export function atp(n,o,a){const output=Math.min(n,o,a);return {output,limiting:['Nutrients','Oxygen','Membrane area'].filter((_,i)=>[n,o,a][i]===output).join(' + ')};}
export function division(n,stage,meiosis=false){const replicated=stage>=1;return meiosis?{cells:stage>=3?4:stage>=2?2:1,chromosomes:stage>=2?n/2:n,chromatids:stage>=3?n/2:replicated?(stage>=2?n:2*n):n}:{cells:stage>=2?2:1,chromosomes:n,chromatids:stage===1?2*n:n};}
export function growth(initial,steps,contact,death,replace){let count=initial,removed=0;const history=[count];for(let i=0;i<steps;i++){const loss=death?Math.min(count,2):0;count-=loss;removed+=loss;if(replace){const births=Math.min(4,Math.max(0,count));count+=contact?Math.min(births,Math.max(0,24-count)):births;}history.push(count);}return {count,removed,excess:Math.max(0,count-24),history};}
