import {C,T,rect,circle,path,mix,scene} from './labArt.js';
function tumbler(x,y,w,h,water,color){
 const lip=Math.min(14,w*0.14);
 let art='';
 if(water>0){
  const wh=Math.min(h-8,water),t=(h-wh)/h;
  art+=path(`M ${x+lip*t} ${y+h-wh} L ${x+lip+1} ${y+h-2} L ${x+w-lip-1} ${y+h-2} L ${x+w-lip*t} ${y+h-wh} Z`,color,'none',0);
 }
 return art+path(`M ${x} ${y} L ${x+lip} ${y+h} L ${x+w-lip} ${y+h} L ${x+w} ${y}`,'none','#6a9aab',2.2);
}
function dots(list,color,r=5){
 let art='';
 list.forEach(([x,y])=>{art+=circle(x,y,r,color,'none',0);});
 return art;
}
const SOL_HEAD='What is a solution?';
const SOL_DECK='Section 9.1. The parts of a uniform mixture.';
export function solution(state){
 const id=state.preset,p=state.progress||0;
 let art='',note,sub;
 const spread=[[250,150],[290,130],[340,155],[380,125],[430,160],[270,190],[360,185],[410,200]];
 if(id==='sugar'){
  art+=tumbler(230,110,180,150,mix(30,110,p),'#e7f6fb');
  art+=dots(spread.map(([x,y])=>[mix(310,x,p),mix(230,y,p)]),'#f4f7fb');
  if(p>0.55)art+=T(500,150,'Solute',14,C.amber)+T(500,176,'Solvent',14,C.teal)+T(500,202,'Solution',14,C.ink,'start',700);
  note='Sugar is the solute. Water is the solvent.';
  sub='The sugar dissolves and spreads evenly. That mixture is a solution.';
 }else if(id==='even'){
  art+=tumbler(210,110,200,150,120,'#e7f6fb');
  art+=dots(spread.map(([x,y])=>[mix(300,x-20,p),mix(230,y,p)]),'#f4f7fb',4);
  art+=dots([[280,160],[330,140],[390,170],[350,200]].map(([x,y])=>[mix(320,x,p),mix(240,y,p)]),'#e7d7a2',4);
  note='Sugar and salt spread evenly through the water.';
  sub='The book uses ORS to show this. Every sip tastes the same. No recipe here.';
 }else if(id==='sand'){
  art+=tumbler(240,110,160,150,100,'#d7eef6');
  const sink=mix(140,230,p);
  art+=dots([[280,sink],[310,sink+6],[340,sink-4],[300,sink+12],[330,sink+10]],'#d2b48c',6);
  note='Sand and water are a non-uniform mixture.';
  sub='The sand sinks. Chalk powder in water is non-uniform too.';
 }else if(id==='saw'){
  art+=tumbler(240,110,160,150,100,'#d7eef6');
  const rise=mix(230,130,p);
  art+=dots([[280,rise],[310,rise+8],[345,rise-2],[300,rise+14]],'#c4a574',6);
  note='Sawdust floats, and it does not spread evenly.';
  sub='A non-uniform mixture is not a solution.';
 }else if(id==='syrup'){
  art+=tumbler(230,110,170,150,110,'#f3e2b0');
  art+=dots(spread.map(([x,y])=>[x-10,y]),'#fff7e6',4);
  art+=T(490,160,'Sugar',15,C.amber)+T(490,186,'solute',14,C.ink);
  note='In chashni, a lot of sugar dissolves in a little water.';
  sub='Water is still the solvent, and sugar is still the solute.';
 }else{
  art+=tumbler(250,110,150,150,mix(40,110,p),'#d5efe4');
  if(p>0.6)art+=T(470,155,'Smaller: solute',13,C.ink)+T(470,180,'Larger: solvent',13,C.teal);
  note='For two liquids, the smaller amount is the solute.';
  sub='The larger amount is the solvent.';
 }
 return scene(SOL_HEAD,SOL_DECK,art,note,sub);
}
const SAT_HEAD='How much can dissolve?';
const SAT_DECK='Section 9.2. Unsaturated, saturated, and concentration.';
export function saturate(state){
 const id=state.preset,p=state.progress||0;
 let art='',note,sub;
 if(id==='one'){
  art+=tumbler(240,105,160,155,90,'#e7f4fb');
  art+=dots([[300,160],[330,175],[290,190]].map(([x,y])=>[mix(320,x,p),mix(120,y,p)]),'#f7f7f2');
  note='One spoon of salt dissolves. More could still dissolve.';
  sub='That solution is unsaturated. One spoon is dilute beside two or more.';
 }else if(id==='full'){
  art+=tumbler(240,105,160,155,90,'#d5ebf6');
  art+=dots([[290,150],[320,165],[350,155],[300,185]],'#f7f7f2',4);
  art+=dots([[300,230],[325,236],[350,228]],'#f4f1e4',6);
  note='After more spoons, some salt settles and stops dissolving.';
  sub='That is saturated at that temperature. The book gives no spoon count.';
 }else if(id==='more'){
  art+=tumbler(120,130,120,120,50,'#e7f4fb');
  art+=tumbler(360,110,150,150,mix(50,110,p),'#d5ebf6');
  art+=T(180,110,'Half glass',13,C.muted,'middle');
  art+=T(435,96,'More water',13,C.teal,'middle');
  if(p>0.55)art+=dots([[400,200],[430,210],[460,198]],'#f7f7f2',4);
  note='A larger amount of water can dissolve more salt.';
  sub='Activity 9.1 starts with a glass filled half with water.';
 }else if(id==='spoons'){
  art+=rect(70,110,220,140,'#e7f4fb','#9bb0b6',12);
  art+=rect(340,110,220,140,'#b7d7ea','#6a9aab',12);
  art+=T(180,160,'2 spoons',16,C.ink,'middle',700);
  art+=T(180,188,'100 mL water',14,C.muted,'middle');
  art+=T(450,160,'4 spoons',16,C.ink,'middle',700);
  art+=T(450,188,'50 mL water',14,C.muted,'middle');
  if(p>0.45)art+=T(450,228,'More concentrated',13,C.teal,'middle',700);
  note='4 spoons in 50 mL is more concentrated.';
  sub='2 spoons in 100 mL puts less salt in the same amount of water.';
 }else{
  art+=tumbler(230,105,180,155,mix(70,130,p),'#e7f4fb');
  art+=dots([[300,180],[340,190],[380,175]],'#f7f7f2',5);
  note='Adding water makes this solution more dilute.';
  sub='Dilute and concentrated compare amounts. The dissolved salt remains.';
 }
 return scene(SAT_HEAD,SAT_DECK,art,note,sub);
}
const TEMP_HEAD='What changes how much dissolves?';
const TEMP_DECK='Activity 9.2 is a teacher demonstration. About 50 mL of water.';
export function temperature(state){
 const id=state.preset,p=state.progress||0;
 let art='',note,sub;
 if(id==='t20'||id==='t50'||id==='t70'){
  const label=id==='t20'?'20 °C':id==='t50'?'50 °C':'70 °C';
  const left=id==='t20'?1:id==='t50'?mix(1,0.15,p):mix(0.4,0,p);
  art+=tumbler(230,110,160,145,90,'#e7f4fb');
  art+=rect(430,120,70,90,'#f7fbfa','#9bb0b6',8);
  art+=T(465,165,label,16,C.rose,'middle',700);
  for(let i=0;i<5;i++)art+=circle(280+i*22,230-left*18,6,'#f4f7fb','#d7e4e2',1);
  note=id==='t20'?'At 20 °C some baking soda stays undissolved.':id==='t50'?'At 50 °C that undissolved baking soda dissolves.':'Water at 70 °C dissolves more than water at 50 °C.';
  sub=id==='t70'?'The amount at 20 °C is even less. No gram amount is printed.':'Picture only. Be careful with a heating device.';
 }else if(id==='water'){
  art+=tumbler(240,110,160,150,100,'#d7eef6');
  art+=dots([[300,170],[340,185],[320,200]].map(([x,y])=>[mix(320,x,p),mix(130,y,p)]),'#f7f7f2');
  note='Common salt dissolves in water.';
  sub='The book asks you to compare water, vinegar, and oil.';
 }else if(id==='oil'){
  art+=tumbler(240,110,160,150,100,'#f6e7b8');
  art+=dots([[300,230],[330,236],[360,228]],'#f7f7f2',6);
  note='The same salt does not dissolve in oil.';
  sub='Water is a good solvent. It does not dissolve every substance.';
 }else{
  art+=tumbler(240,110,160,150,100,'#f3e2c4');
  art+=T(480,160,'Vinegar',15,C.ink)+T(480,184,'contains water',13,C.muted);
  note='Vinegar is a mixture that contains water.';
  sub='The book asks for the test. It does not rank water and vinegar.';
 }
 return scene(TEMP_HEAD,TEMP_DECK,art,note,sub);
}
const GAS_HEAD='Do gases dissolve?';
const GAS_DECK='Section 9.3. Oxygen in water, and temperature.';
export function gases(state){
 const id=state.preset,p=state.progress||0;
 let art='',note,sub;
 const count=id==='warm'?4:id==='cold'||id==='false'?8:5;
 if(id==='cold'||id==='warm'||id==='false'){
  art+=tumbler(220,105,170,155,110,id==='warm'?'#f8e3d4':'#d7eef6');
  for(let i=0;i<count;i++){
   const x=270+(i%4)*28,y=150+Math.floor(i/4)*36;
   art+=circle(mix(300,x,p),mix(200,y,p),5,'#9fd7ea','#087f76',1);
  }
  art+=T(490,160,id==='warm'?'Warm':'Cold',16,id==='warm'?C.rose:C.teal,'middle',700);
  note=id==='warm'?'Warmer water holds less dissolved oxygen.':id==='false'?'Oxygen is not more soluble in hot water.':'More oxygen can dissolve in cold water.';
  sub=id==='false'?'Statement 1(i) is false. Cold water holds more.':'It dissolves only a little, and the gas spreads evenly.';
 }else if(id==='life'){
  art+=tumbler(180,110,280,150,110,'#d7eef6');
  art+=ellipseFish(300,190,p);
  note='Dissolved oxygen sustains aquatic life.';
  sub='The book names plants, fishes, and other organisms. No survival number.';
 }else{
  art+=tumbler(210,105,200,155,115,'#d7eef6');
  ['Top','Middle','Bottom'].forEach((name,i)=>{
   art+=circle(280+i*40,150+i*28,5,'#9fd7ea','#087f76',1);
   if(p>0.4)art+=T(470,140+i*28,name,13,C.ink);
  });
  note='Dissolved gas is spread evenly. The mixture is uniform.';
  sub='Gases in the air are a uniform mixture too. Statement 1(v) is true.';
 }
 return scene(GAS_HEAD,GAS_DECK,art,note,sub);
}
function ellipseFish(x,y,p){
 const shift=mix(0,18,p);
 return path(`M ${x-30+shift} ${y} Q ${x+shift} ${y-16} ${x+28+shift} ${y} Q ${x+shift} ${y+16} ${x-30+shift} ${y} Z`,'#e07a4a','#9a4030',1.5)+path(`M ${x-30+shift} ${y} L ${x-48+shift} ${y-10} L ${x-48+shift} ${y+10} Z`,'#e07a4a','#9a4030',1);
}
