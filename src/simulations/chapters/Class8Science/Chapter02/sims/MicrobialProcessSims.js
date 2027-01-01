import {C,T,path,rect,line,ellipse,circle,group,label,title,bottom,bench,panel,beaker,doughBowl} from './labArt.js';
import {arrow,lens,bacterium,yeast,mould,flask,testTube,stageBadge} from './bioArt.js';
function bread(x,y,mouldAmount=0,s=1){
 let b=path('M -62 32 V -4 Q -83 -26 -62 -50 Q -34 -75 0 -65 Q 34 -75 62 -50 Q 83 -26 62 -4 V 32 Q 0 56 -62 32Z','#e1af72','#b37d45',4)+path('M -52 27 V -7 Q -70 -27 -52 -43 Q -30 -63 0 -55 Q 30 -63 52 -43 Q 70 -27 52 -7 V 27 Q 0 43 -52 27Z','#f4e3b7','#e2c995',1.5);
 for(let i=0;i<28;i++)b+=circle(-44+(i*29)%88,-35+(i*17)%65,1.1+(i%3)*.35,'#d9c098');
 for(let i=0;i<Math.ceil(mouldAmount*15);i++){let xx=-42+(i*29)%84,yy=-34+(i*17)%62,r=(3+i%5)*(.45+.55*mouldAmount);b+=circle(xx,yy,r+3,'#a9b18d','none',1)+circle(xx,yy,r,'#667f67','#748a6d',.6)+circle(xx+1,yy-1,r*.44,'#48685c');}
 return group(x,y,b,s);
}
function preserveJar(x,y,m,s=1){
 let b=rect(-59,-80,118,157,'#e3efed','#87a5a6',12)+rect(-53,-49,106,116,'#e9bf8b','none',8)+Array.from({length:9},(_,i)=>ellipse(-34+(i%3)*34,-28+Math.floor(i/3)*33,15,13,i%2?'#d8995e':'#dfac69','#bc8c5c',1)).join('');
 for(let i=0;i<Math.ceil(m*12);i++) b+=circle(-40+(i*31)%80,-36+(i*17)%88,2+(i%4),'#70876b');
 return group(x,y,b+rect(-64,-86,128,14,'#9ab4b1','#789a98',4)+line(-49,-61,-49,58,'#fff',2),s);
}
function closedFood(x,y,m,s=1){
 return group(x,y,rect(-96,-87,192,173,'#e2eff1','#9ebdc1',13)+bread(0,3,m,.98)+rect(-96,-87,192,173,'none','#779fa7',13)+rect(-105,-96,210,14,'#a6c1c3','#75989b',5)+path('M -89 -75 V 72 M 88 -75 V 72','none','#fff',2.5),s);
}
export function spoilage(preset,state){
 const p=state.progress;
 let a='Room temperature',b='Refrigerated',mA=p*.88,mB=p*.18,same='Same bread and moisture • near-sink example may differ in moisture.';
 if(preset==='moisture'){a='Moister bread';b='Drier bread';mB=p*.26;same='Same representative bread and temperature.';}
 if(preset==='preserve'){a='Without selected preservation';b=state.choice+' preservation example';mB=p*.25;same='Illustrative foods and suitable preservation conditions; no concentration specified.';}
 let left=closedFood(161,175,mA,.88),right=closedFood(479,175,mB,.88);
 if(preset==='preserve'){left=preserveJar(161,175,mA);right=preserveJar(479,175,mB);}
 if(preset==='temperature')right=group(479,175,rect(-123,-104,246,205,'#dcecf0','#92b1b7',10)+line(-123,-75,123,-75,'#9ebcc2',2)+circle(103,-90,4,'#7fadb8')+closedFood(0,6,mB,.77));
 const micro=state.progress>.1?mould(320,204,.37):mould(320,204,.22);
 return title('Food spoilage and preservation','Illustrative virtual comparison • not a real food-safety test')+
  label(161,64,a)+label(479,64,b)+left+right+
  lens(320,204,44,micro,'mould')+T(320,260,'Mould (schematic)',10,C.muted)+T(320,302,same,10.5,C.muted)+
  bottom(p===0?'Run both sealed virtual samples.':p>=1?'Compare the illustrated extent of spoilage.':'Watch the qualitative changes over time.','Refrigeration can slow growth; it does not sterilise food.');
}
function scraps(x,y,amount=1,leaves=false){
 let b='';for(let i=0;i<9;i++){const xx=x-52+(i%5)*26,yy=y+Math.floor(i/5)*18;const k=Math.max(.1,amount);b+=group(xx,yy,i%3===0?path('M -12 -4 Q 0 -14 13 -5 Q 10 10 -6 7Z','#db9766','#b17e52',1):i%3===1?path('M -16 0 Q -3 -15 12 -3 Q 1 13 -16 0Z','#d1b95b','#a39054',1):path('M -10 -8 Q 10 -15 12 2 Q 0 13 -10 -8Z','#b6b36a','#82945e',1),k);}
 if(leaves)b+=Array.from({length:6},(_,i)=>group(x-58+i*23,y+31,path('M -12 0 Q 0 -13 12 0 Q 0 12 -12 0Z','#b28c58','#967449',1)+line(-10,0,10,0,'#dfbf88',1),amount)).join('');
 return b;
}
function compostBin(x,y,phase,step=3,leaves=false,s=1){
 let height=step===0?57:step===1?66:104,amount=Math.max(.12,1-phase*.85);
 let b=path('M -90 -117 L -75 61 Q 0 72 75 61 L 90 -117Z','#e6f1ed','#829e92',2)+path(`M -80 ${65-height} Q 0 ${55-height} 80 ${65-height} L 74 59 Q 0 70 -74 59Z`,phase>.55?'#85664c':'#b38c68','#967657',1.3);
 if(step>=1)b+=scraps(0,step===1?-17:-3,amount,leaves);
 if(step>=2)b+=path('M -82 -43 Q 0 -55 82 -43 L 80 -21 Q 0 -16 -80 -21Z','#9e7959','#886649',1.5,'opacity=".82"');
 for(let i=0;i<20;i++)b+=circle(-64+(i*27)%128,31+(i*17)%24,1.3,'#927352');
 return group(x,y,b,s);
}
export function decomposition(preset,state){
 const p=state.progress,step=state.step;
 if(preset==='prepare'){
  const names=['Soil in container','Add fruit and vegetable peels','Cover with soil','Observe after 2–3 weeks'];
  return title('Microbial decomposition: virtual sample','Activity 2.7 • illustrative observation interval')+
  compostBin(224,211,step===3?.75:0,step,false,1.02)+label(224,77,names[step])+bench(65,277,315)+
  (step===3?lens(479,177,91,bacterium(448,159,.29)+mould(497,189,.47)+yeast(449,216,.42),'decomp'):scraps(470,180,1,true)+T(470,246,'Organic material',12,C.muted))+
  stageBadge(step,4)+bottom(step===3?'Microbial breakdown changes the organic material.':'Advance one step in the virtual setup.','Two to three weeks is an observation interval, not guaranteed finished compost.');
 }
 if(preset==='recycle'){
  return title('Microorganisms recycle nutrients','Conceptual recycling pathway')+
  scraps(100,143,1,true)+label(100,217,'Organic waste')+arrow(160,143,248,143,C.teal,2)+lens(318,145,67,bacterium(296,123,.26)+mould(334,159,.47),'recycle')+label(318,230,'Bacteria and fungi')+arrow(390,143,446,143,C.teal,2)+rect(459,188,143,64,'#b18e6d','#9b795b',5)+path('M 530 188 V 125 Q 500 99 493 121 Q 504 147 530 147 Q 562 108 574 129 Q 560 148 530 153','none','#72a66b',5)+circle(172+p*270,143,5,'#e2b34f')+T(529,269,'Nutrients in soil',12,C.teal)+bottom('Decomposers break down organic material and help recycle nutrients.','The pathway is simplified; nutrient amounts are not measured.');
 }
 const compare=preset==='leaves';
 return title(compare?'Compare compost pits':'Observe decomposition over time','Illustrative change • 2–3 week textbook observation interval')+
 label(165,66,compare?'Peels only':'Starting material')+label(475,66,compare?'Peels + dry leaves':'Material after time')+
 compostBin(165,204,compare?p*.69:0,3,false,.86)+compostBin(475,204,p*.91,3,compare,.86)+
 lens(320,205,47,bacterium(300,194,.18)+mould(333,212,.31),'compost')+
 T(320,265,'Decomposers',10,C.muted)+T(320,303,p===0?'Initial comparison':'Visible breakdown of scraps and leaves',12,C.teal)+
 bottom('Bacteria and fungi help break down organic waste.','The model does not specify universal decomposition rates or finished compost quality.');
}
function digester(x,y,p){
 const h=30+p*43;
 return group(x,y,path('M -112 30 V -12 Q -112 -100 0 -100 Q 112 -100 112 -12 V 30Z','#d6d8c0','#84968a',2.4)+path(`M -107 ${-h/2} Q 0 ${-h/2-13} 107 ${-h/2} V 27 H -107Z`,'#b5956e','#927657',1.5)+ellipse(0,-h/2,107,8,'#c4a784','#a88b67',1)+path('M -101 -26 Q -132 -25 -144 -42 L -173 -78','none','#9caa9e',8)+path('M 0 -100 V -120 H 110 V -82','none','#7b9d9e',7)+circle(0,-120,4,'#c2d7d3')+
 Array.from({length:Math.floor(p*18)},(_,i)=>circle(-84+(i*31)%169,-26-((i*9+p*35)%53),2+i%2,'#f5e7a6','#cbad6d',.8)).join(''));
}
export function biogas(preset,state){
 if(preset==='use'){
  return title('Biogas: a useful energy source','Conceptual applications • no ignition or equipment instructions')+
   group(157,179,digester(0,0,1),.78)+label(157,261,'Biogas source')+arrow(280,172,376,172,C.teal,2.6)+
   (state.choice==='Fuel for cooking'?group(481,179,rect(-76,27,152,22,'#879da0','#617f83',5)+ellipse(0,25,48,12,'#bbc9c9','#779395')+path('M -40 20 V -26 H 40 V 20Z','#c7d4d3','#779395',2)+ellipse(0,-26,40,10,'#9ab3b5','#779395')+path('M 0 -42 v -10','none','#779395',6)):group(481,172,rect(-77,-60,154,120,'#d5e7e2','#88aaa2',9)+circle(0,0,36,'#f1f7f4','#8fb7ab',2)+path('M -5 -30 L -23 8 H 0 L -7 29 L 25 -9 H 4Z','#e7ba64','#b9954f',1.5)))+
   label(481,260,state.choice)+bottom('Biogas contains mainly methane and carbon dioxide.','Methane is flammable; the diagram does not provide construction or operating guidance.');
 }
 const p=state.progress;return title('Microbes can produce biogas','Conceptual oxygen-free decomposition • illustrative gas accumulation')+
 digester(224,220,p)+T(62,121,'Organic waste',12,C.muted)+T(224,270,'Microbial breakdown',12,C.muted)+
 group(490,159,rect(-64,-72,128,146,'#e2f0ec','#91b3a6',15)+rect(-56,65-122*p,112,122*p,'#cce3d5','none',9)+ellipse(0,-60,51,12,'none','#adbfb2',1)+T(0,1,'Biogas',17,C.teal,'middle',700)+T(0,20,'CH₄ + CO₂',12,C.muted))+
 arrow(337,113,425,113,C.teal,2)+label(490,260,p===0?'No gas shown':'Gas accumulating')+
 bottom('Some microbes break down waste without oxygen and release biogas.','No numerical yields, pressures, ignition or construction instructions.');
}
function doughPair(p,prep=-1){
 const a=165,b=475,run=prep<0||prep===4,puff=run?p:0;
 let art=label(a,66,'A • yeast added')+label(b,66,'B • no added yeast')+doughBowl(a,192,.95,puff)+doughBowl(b,192,0,puff)+bench(45,258,240)+bench(355,258,240);
 if(prep===0)art+=T(a,108,'200 g flour + sugar',12,C.muted)+T(b,108,'200 g flour + sugar',12,C.muted);
 if(prep===1)art+=yeast(a,105,.65)+T(a,140,'Added yeast',11,C.muted);
 if(prep===2)art+=beaker(a-65,155,.55,'#c4e8ee',44,53)+beaker(b-65,155,.55,'#c4e8ee',44,53)+T(320,101,'Equal warm water',12,C.muted);
 if(prep===3)art+=path('M 82 170 Q 165 147 248 170 L 236 195 Q 165 186 94 195Z','#c9dbce','#8caa99',1.3)+path('M 392 170 Q 475 147 558 170 L 546 195 Q 475 186 404 195Z','#c9dbce','#8caa99',1.3)+T(320,112,'Both covered',12,C.muted);
 if(run)art+=lens(320,196,52,Array.from({length:Math.floor(p*14)},(_,i)=>circle(286+(i%5)*15,169+Math.floor(i/5)*17,4+i%3,'#fff1c6','#d1ad77',1)).join('')+yeast(320,209,.54),'yeastRise')+T(320,260,'Yeast + gas pockets',9.5,C.muted);
 return art;
}
function balloonTube(x,y,p,yeastPresent){
 let bubble='';if(yeastPresent)for(let i=0;i<Math.floor(15*p);i++)bubble+=circle(x-13+(i*9)%26,y+6-(i*7)%54,2+i%2,'#f7ebcb','#ba9f6e',.65);
 const r=yeastPresent?10+18*p:10;
 return testTube(x,y,.55,'#e6d6a9',.92)+bubble+ellipse(x,y-74-r,r*.87,r,yeastPresent?'#d99281':'#86b9bf',yeastPresent?'#b87466':'#689aa0',2)+rect(x-8,y-82,16,9,yeastPresent?'#d99281':'#86b9bf','none',3);
}
export function yeastFerment(preset,state){
 const p=state.progress;
 if(preset==='prepare')return title('Yeast dough: guided comparison','Activity 2.8 • equal starting quantities')+doughPair(state.step===4?1:0,state.step)+stageBadge(state.step,5)+bottom(['Compare equal starting ingredients.','Yeast is added only to A.','Both have the same warm-water condition.','Both trials are covered.','After the illustrative rest, A has expanded.'][state.step],'This is a virtual comparison, not a fixed universal rise rate.');
 if(preset==='rise')return title('Why does yeast make dough rise?','Illustrative 4–5 hour textbook observation interval')+doughPair(p)+T(165,288,p>0?'Dough expands':'Starting dough',12,C.teal)+T(475,288,'Little change',12,C.muted)+bottom('Yeast is a fungus; gas pockets can expand the dough.','Actual rise depends on recipe, temperature, time and other conditions.');
 if(preset==='balloon'){
  return title('Detect gas released by yeast','Illustrative 3–4 hour textbook observation interval')+
  label(165,68,'A • sugar solution only')+label(475,68,'B • sugar solution + yeast')+
  balloonTube(165,210,p,false)+balloonTube(475,210,p,true)+bench(85,290,160)+bench(395,290,160)+
  lens(320,190,55,yeast(312,188,.72)+Array.from({length:Math.floor(p*9)},(_,i)=>circle(290+(i*13)%55,158+(i*11)%60,3,'#f5e9c9','#bba275',.8)).join(''),'yeastGas')+
  T(320,267,'Gas bubbles (schematic)',10,C.muted)+bottom('Balloon inflation shows gas was released.','Inflation alone does not establish the identity of the gas.');
 }
 const milky=p>.3;const left=flask(119,204,'#e6e6da',.75)+T(119,277,'Yeast and sugar',11,C.muted)+path('M 119 146 V 93 H 302 V 165','none','#86aeb2',5)+
 testTube(302,207,.55,milky?'#f5f2e2':'#c2e8ee',.85)+Array.from({length:Math.floor(p*12)},(_,i)=>circle(289+(i*9)%26,240-(i*9)%66,2,'#fff','#acc1bd',.7)).join('')+label(302,293,milky?'Milky limewater':'Clear limewater');
 return title('Limewater test: identify carbon dioxide','Separate virtual evidence demonstration • qualitative indicator')+left+testTube(508,207,.55,'#c2e8ee',.85)+label(508,293,'No added gas control')+T(215,80,'Gas carried into limewater',11,C.muted)+
 bottom(milky?'Carbon dioxide can turn limewater milky (calcium carbonate forms).':'Observe the two limewater samples.','Virtual chemistry only; this is not a laboratory handling procedure.');
}
function milkBowl(x,y,p,s=1){
 let b=ellipse(0,61,87,11,'#dce5e3')+path('M -84 0 Q -69 60 0 63 Q 69 60 84 0Z','#e5eef0','#96b5b6',2)+ellipse(0,0,84,14,'#fffdf4','#b9c4bf',1.6);
 if(p>.1){b+=ellipse(0,0,79,12,p>.65?'#f1ead8':'#f9f4e7','#e8dfcb',.9);for(let i=0;i<18;i++){let xx=-66+(i*29)%132,yy=-7+(i*5)%15;b+=ellipse(xx,yy,2+p*4,1+p*2,'#eae4cb');}}
 b+=path('M -70 18 Q 0 68 70 18','none','#c0d4d4',1.2);
 return group(x,y,b,s);
}
export function curd(preset,state){
 const p=state.progress;
 if(preset==='micro'){
  const micro=Array.from({length:6+Math.floor(10*p)},(_,i)=>bacterium(235+(i*27)%166,105+(i*19)%124,.21)).join('');
  return title('Inside curd formation','Conceptual bacterial fermentation • not to scale')+
  milkBowl(126,204,p,.8)+line(202,193,234,175,'#9bbdbb',1.8,'stroke-dasharray="4 4"')+lens(320,177,101,micro,'lacto')+T(320,294,'Lactic acid bacteria',12,C.teal,'middle',650)+
  panel(439,113,177,119)+T(528,139,'Milk sugar (lactose)',12,C.ink)+arrow(528,148,528,179,C.teal,2)+T(528,199,'Lactic acid',14,C.teal,'middle',700)+
  bottom('Lactobacillus and other lactic acid bacteria help ferment milk.','Acid formation helps milk set and gives a sour taste; no measured pH.');
 }
 const starter=preset==='starter';
 return title('Milk to curd fermentation','Activity 2.9 • illustrative warm/cool or starter comparison')+
  label(165,68,starter?'With starter':'Lukewarm / warm')+label(475,68,starter?'No added starter':'Cold / cool')+
  milkBowl(165,192,p,.98)+milkBowl(475,192,starter?0:p*.35,.98)+bench(48,257,234)+bench(358,257,234)+
  lens(320,174,50,Array.from({length:Math.floor(3+p*12)},(_,i)=>bacterium(286+(i*17)%70,142+(i*13)%64,.17)).join(''),'curd')+
  T(320,245,'Bacterial activity',10,C.muted)+T(165,292,p>.7?'Set texture (illustrative)':'Milk',12,C.teal)+T(475,292,p>.7&&!starter?'Less set in this trial':'Milk',12,C.muted)+
  bottom(starter?'A starter supplies bacteria that can help fermentation.':'Warm conditions can support fermentation compared with cool conditions.','Actual organisms, time and food safety depend on the real conditions.');
}
