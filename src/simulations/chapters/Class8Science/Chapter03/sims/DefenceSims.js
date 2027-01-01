import {C,T,rect,circle,line,path,title,bottom,panel,person,bacterium,virus,house} from './labArt.js';
function curve(x,y,w,h,fast){
 let d=`M ${x} ${y+h}`;
 const n=8;
 for(let i=1;i<=n;i++){
  const t=i/n;
  const rise=fast?Math.min(1,t*1.7):t*t;
  d+=` L ${x+t*w} ${y+h-rise*h}`;
 }
 return path(d,'none',fast?C.teal:C.amber,2.6);
}
export function immunity(state){
 const p=state.progress|| (state.preset==='vaccine'?1:0.35);
 const trained=state.preset==='repeat'||state.preset==='compare'||state.preset==='vaccine';
 let art=panel(20,56,360,250)+panel(392,56,228,250);
 art+=T(200,78,trained?'Later response':'First exposure',13,C.teal,'middle',700);
 art+=circle(150,150,46,'#fde8ea','#e7b7be',1.5);
 art+=virus(150,150,.9);
 const cells=trained?5:2+Math.round(p*2);
 for(let i=0;i<cells;i++)art+=circle(210+ (i%3)*28,120+Math.floor(i/3)*36,10,'#d9ecff','#6a93c0',1.2);
 if(trained)art+=circle(250,200,8,'#087f76')+T(250,222,'Memory',10,'#fff');
 art+=T(120,250,'Illustrative units',11,C.muted);
 art+=curve(430,120,150,80,false)+(trained?curve(430,120,150,80,true):'');
 art+=T(506,230,'Amber: first',11,C.amber);
 art+=T(506,248,'Teal: later',11,C.teal);
 const kind=state.preset==='vaccine'?(state.choice||'Harmless part'):'Same model antigen';
 return title(state.preset==='vaccine'?'A vaccine can train before illness':'The body can remember a model antigen',kind+' • Not a clinical test')+art+bottom(trained?'The later response is drawn faster in this model':'Recognition, response, then memory','Protection is not guaranteed. Infection is not a lesson to seek.');
}
export function communityVax(state){
 if(state.preset==='history'){
  const frames=[['Observation','Jenner’s work led toward the first vaccine.'],['Campaigns','Many communities used vaccination.'],['Eradication','Naturally occurring smallpox later ended.']];
  let art='';
  frames.forEach((f,i)=>{
   art+=panel(24+i*206,70,190,200);
   art+=person(118+i*206,140,{shirt:i===2?'#3e8f5c':'#5b7cba',scale:.8});
   art+=T(118+i*206,210,f[0],13,C.teal,'middle',700);
   art+=T(118+i*206,232,f[1],10,C.ink);
  });
  return title('Smallpox is a historical example','No yearly counts are plotted. This is not a forecast.')+art+bottom('Mass vaccination helped end naturally occurring smallpox','The story is separate from the fictional network.');
 }
 const many=state.preset==='more';
 const p=state.progress;
 let art=panel(20,58,600,246);
 const nodes=[[80,120],[180,110],[280,140],[380,110],[480,150],[160,210],[300,220],[460,210]];
 const protectedSet=many?[0,1,2,3,4,5]:[0,3];
 nodes.forEach((n,i)=>{
  nodes.forEach((m,j)=>{
   if(j>i&&Math.abs(n[0]-m[0])<140&&Math.abs(n[1]-m[1])<80)art+=line(n[0],n[1],m[0],m[1],'#d5e5e6',1);
  });
 });
 nodes.forEach((n,i)=>{
  const shield=protectedSet.includes(i);
  art+=circle(n[0],n[1],18,shield?'#e7f6f2':'#fff6ea',shield?C.teal:C.amber,2);
  if(!shield&&p>i*0.08)art+=circle(n[0],n[1],5,C.rose);
 });
 art+=T(320,286,many?'More shields, fewer open paths':'The same network with little protection',12,C.ink);
 return title('Community protection is a fictional comparison','Partial protection in this model. No universal threshold.')+art+bottom('A protected person is one fewer open step in the chain','Vaccine effects differ. This scene is illustrative.');
}
export function antibiotics(state){
 let art=panel(18,56,604,248);
 if(state.preset==='spread'){
  const spots=[[90,140,'Home'],[230,120,'Clinic'],[400,140,'Farm'],[300,230,'Water']];
  spots.forEach((s,i)=>{
   if(s[2]==='Home')art+=house(s[0],s[1]-20,.7);
   else art+=rect(s[0]-28,s[1]-20,56,40,'#f7fbfa','#d5e5e6',6)+T(s[0],s[1]+4,s[2],12,C.ink);
   if(i<3)art+=line(s[0]+30,s[1],spots[i+1][0]-30,spots[i+1][1],C.amber,1.6);
  });
  art+=bacterium(230,200,1,true)+T(320,286,'Arrows are possible routes, not a map of a real town',12,C.ink);
 }else if(state.preset==='select'){
  const p=state.progress;
  for(let i=0;i<8;i++){
   const resistant=i>5;
   const fade=!resistant&&p>0.35;
   if(!fade)art+=bacterium(70+i*60,150,1,resistant);
   if(resistant&&p>0.55)art+=bacterium(70+i*60,210,.8,true);
  }
  art+=rect(40,250,560,8,'#f6e2b8','none',4);
  art+=rect(40,250,80+p*360,8,C.amber,'none',4);
  art+=T(320,286,'Susceptible bacteria fade. Resistant ones were already there.',12,C.ink);
 }else{
  art+=bacterium(160,150,1.8,false)+virus(460,150,1.8);
  art+=rect(250,130,40,16,'#d9ecff','#6a93c0',4)+T(270,142,'Drug',10,C.teal);
  art+=line(248,138,196,150,C.teal,2);
  art+=path('M 410 128 L 440 158 M 440 128 L 410 158','none',C.rose,2.4);
  art+=T(160,240,'Has a bacterial target',12,C.teal);
  art+=T(460,240,'No matching target',12,C.rose);
  art+=T(320,286,'Antibiotics do not treat viral infections such as flu',12,C.ink);
 }
 return title('Antibiotics have a bacterial target','No drug name, dose, or personal advice.')+art+bottom(state.preset==='select'?'People do not become resistant. Bacteria can.':'Use antibiotics only as a professional prescribes','They do not teach bacteria. Selection leaves survivors.');
}
