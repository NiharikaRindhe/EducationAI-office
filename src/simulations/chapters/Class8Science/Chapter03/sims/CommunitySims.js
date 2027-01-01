import {C,T,rect,circle,ellipse,line,path,title,bottom,panel,person,house,mosquito,esc} from './labArt.js';
import {DENGUE,NUTRIENTS} from '../ch03Data.js';
const breaks={
 'Cover storage':1,
 'Boiled water':2,
 'Cooked food':3,
 'Wash hands':4
};
export function sanitation(state){
 const camp=state.preset==='campaign';
 let art=panel(18,58,604,246);
 if(camp){
  const after=state.choice==='After';
  art+=house(90,150)+house(200,150)+house(80,230,.8);
  art+=rect(430,150,70,48,after?'#e7f6f2':'#f8ece4','#d5e5e6',6)+T(465,178,after?'Toilet':'Open area',11,after?C.teal:C.amber,'middle',700);
  art+=rect(330,210,36,28,after?'#3e8f5c':'#8d98a0','none',3)+T(348,228,after?'Bin':'Waste',9,'#fff');
  art+=person(360,160,{scale:.7,shirt:'#5b7cba'});
  if(after)art+=circle(390,168,10,'#d6edf4','#6aa8bc',1)+T(390,172,'Wash',7,C.teal);
  art+=T(320,286,after?'Facilities and habits both matter':'Waste can reach water in this model',12,C.ink);
 }else{
  const stop=breaks[state.choice]||0;
  const on=state.preset==='barrier';
  const nodes=[[70,150,'Pond'],[190,150,'Pot'],[320,150,'Food'],[450,150,'Hands'],[560,160,'Person']];
  nodes.forEach((n,i)=>{
   art+=circle(n[0],n[1],26,on&&stop===i+1?'#e7f6f2':'#e7f4fb','#8bb5bc',1.5)+T(n[0],n[1]+4,n[2],11,C.ink);
   if(i<4){
    const cut=on&&stop===i+1;
    art+=line(n[0]+28,n[1],nodes[i+1][0]-28,n[1],cut?'#3e8f5c':'#7ec8e8',cut?3:2,cut?'stroke-dasharray="2 6"':'');
   }
  });
  art+=person(560,200,{scale:.62,shirt:'#3e8f5c'});
  art+=T(320,250,on?`${state.choice} interrupts this step`:'Markers can travel from water to a person',13,on?C.teal:C.ink,'middle',700);
  art+=T(320,274,'Clear water is not necessarily safe',12,C.muted);
 }
 return title(camp?'A community can interrupt contamination':'Food and water can carry disease','Illustrative pathway. Not a water test or a cooking recipe.')+art+bottom(camp?'Infrastructure and behaviour both matter':'Match the barrier to the route','Hepatitis A, cholera, typhoid, and ascariasis use this kind of route.');
}
function container(x,y,open){
 return rect(x,y,36,22,open?'#cfe8f6':'#e7e1d6','#8aa',1.5,3)+(open?'':path(`M ${x-2} ${y} H ${x+38}`,'none','#8a5a32',3));
}
export function mosquitoes(state,assets={}){
 const graph=state.preset==='graph';
 let art='';
 if(graph){
  const hot=state.choice==='July'?6:state.choice==='January'?0:-1;
  art+=panel(24,56,592,250);
  art+=barsSafe(48,96,520,132);
  DENGUE.forEach((pair,i)=>{
   const x=58+i*42;
   if(i===hot||(hot<0&&pair[1]===65)||(hot<0&&i===0))art+=T(x+12,268,pair[0],9,pair[1]===65?C.teal:C.amber);
   else art+=T(x+12,268,pair[0],9,C.muted);
  });
  const note=state.choice==='January'?'January is the lowest: 10 cases':'July, August, and September are highest: 65 each';
  art+=T(320,82,note,12,C.ink,'middle',700);
 }else{
  const covered=state.preset==='cover';
  const nets=state.preset==='nets';
  art+=panel(20,58,600,246,'#f4fbf8');
  art+=house(120,150)+house(460,160,.9);
  art+=container(70,230,!covered)+container(180,236,!covered)+ellipse(300,250,34,8,'#9fd0ea');
  art+=rect(400,210,70,36,'#6b7280','none',6)+T(435,230,'Tyre',10,'#fff');
  if(assets.mosquito)art+=rect(478,66,132,96,'#ffffff','#deeae8',8)+`<image href="${esc(assets.mosquito)}" x="484" y="72" width="120" height="72" preserveAspectRatio="xMidYMid meet"/>`+T(544,155,'Aedes mosquito',9.2,C.muted);
  const bugs=covered?1:4;
  for(let i=0;i<bugs;i++)art+=mosquito(150+i*70,110+ (state.progress*20%(i+1)),.8);
  if(nets)art+=line(430,120,510,120,'#203d42',1)+line(430,132,510,132,'#203d42',1)+line(430,144,510,144,'#203d42',1)+T(470,108,'Net',11,C.teal);
  art+=person(250,170,{scale:.7,shirt:nets?'#3e8f5c':'#5b7cba'});
  const note=covered?'Covering removes breeding water':nets?'Nets protect from bites. They do not empty containers.':'Open water can be a breeding place in this model';
  art+=T(320,292,note,12,C.ink);
 }
 return title(graph?'Textbook dengue cases':'Why manage standing water?','Hospital exercise data is separate from this model.')+art+bottom(graph?'The peak does not prove that rain was the cause':'Breeding control and bite protection are different','Malaria is protozoan. Dengue is viral. Both can involve mosquitoes.');
}
function barsSafe(x,y,w,h){
 const max=65,gap=8,bw=(w-gap*11)/12;
 let out=line(x,y,x,y+h,'#789397',1.2)+line(x,y+h,x+w,y+h,'#789397',1.2);
 DENGUE.forEach((pair,i)=>{
  const bh=pair[1]/max*h;
  const fill=pair[1]===65?'#087f76':pair[1]===10?'#d38c30':'#b7ddd6';
  out+=rect(x+i*(bw+gap),y+h-bh,bw,bh,fill,'none',2);
 });
 return out;
}
const factors={
 Diet:{mod:'Can be changed',line:'Food choices are one factor, not a verdict.'},
 Activity:{mod:'Can be changed',line:'Movement can support health. It does not guarantee it.'},
 Tobacco:{mod:'Can be changed',line:'Avoiding tobacco removes one risk. It is not a cure.'},
 Age:{mod:'Cannot be chosen',line:'Age is not a habit and not something to blame.'},
 'Family history':{mod:'Cannot be chosen',line:'Family history is context, not a diagnosis.'}
};
export function lifestyle(state){
 const match=state.preset==='match';
 const meals=state.preset==='meals';
 let art=panel(20,58,600,246);
 if(match){
  const item=NUTRIENTS[state.choice]||NUTRIENTS.Scurvy;
  art+=rect(70,110,200,90,'#fff8ee','#e0c48a',10)+T(170,150,state.choice||'Scurvy',16,C.ink,'middle',700)+T(170,176,'Deficiency example',12,C.muted);
  art+=line(270,155,340,155,C.teal,2);
  art+=rect(340,110,210,90,'#e7f6f2','#b7ddd6',10)+T(445,150,item.nutrient,14,C.teal,'middle',700)+T(445,176,'Not a supplement dose',11,C.muted);
  art+=T(320,250,item.note,12,C.ink);
 }else if(meals){
  art+=circle(180,160,40,'#f6e2b8','#e0b15a',2)+T(180,230,'Only one food',12,C.amber);
  art+=circle(420,150,22,'#f4d7a2','#d7a85a',1)+circle(460,170,16,'#8fce6a')+ellipse(400,186,20,9,'#f0ece4','#c8b8a0',1);
  art+=T(440,230,'Several food groups',12,C.teal);
  art+=T(320,280,'Deficiency diseases are non-communicable',12,C.ink);
 }else{
  const f=factors[state.choice]||factors.Diet;
  ['Diet','Activity','Tobacco','Age','Family history'].forEach((name,i)=>{
   const on=name===state.choice;
   art+=rect(48+i*114,100,104,70,on?'#e7f6f2':'#f7fbfa','#d5e5e6',8)+T(100+i*114,132,name,11,C.ink,'middle',700)+T(100+i*114,152,name==='Age'||name==='Family history'?'Fixed context':'Habit',10,C.muted);
  });
  art+=person(120,230,{scale:.7,shirt:'#5b7cba'});
  art+=T(360,230,f.line,13,C.ink);
  art+=T(360,256,f.mod,12,C.teal);
 }
 return title('Long-term health has many influences','Fictional survey. No risk number and no body score.')+art+bottom(match?'Match the example, then keep the limitation in view':'Healthy habits can lower some risks','They do not guarantee prevention, and illness is not a fault.');
}
