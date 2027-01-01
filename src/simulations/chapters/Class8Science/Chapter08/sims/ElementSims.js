import {C,T,rect,line,circle,ellipse,path,arrow,mix,scene} from './labArt.js';
function atom(x,y,letter,fill){return circle(x,y,16,fill,'#ffffff',1.6)+T(x,y+5,letter,13,C.ink,'middle',700);}
const SPLIT_HEAD='What is water made of?';
const SPLIT_DECK='Activity 8.3 is a teacher demonstration. This is a picture.';
export function split(state){
 const id=state.preset,p=state.progress||0;
 let art='',note,sub;
 if(id==='tubes'||id==='uneven'){
  art+=rect(200,190,240,70,'#e8f4f8','#7aa8b8',8);
  art+=rect(290,210,60,28,'#d7e0e4','#607880',4)+T(320,228,'9 V',12,C.ink);
  const hH=id==='uneven'?mix(10,70,p):mix(8,50,p);
  const hO=id==='uneven'?mix(8,36,p):mix(8,28,p);
  art+=rect(230,120,36,70,'#f7fbfa','#7aa8b8',4);
  art+=rect(370,120,36,70,'#f7fbfa','#7aa8b8',4);
  art+=rect(234,124,28,hH,'#cfeee6','none',0);
  art+=rect(374,124,28,hO,'#f7e7c8','none',0);
  if(p>0.55)art+=T(248,108,'Hydrogen',12,C.teal)+T(388,108,'Oxygen',12,C.amber);
  note=id==='uneven'?'The two tubes do not collect the same volume of gas.':'Bubbles form at both terminals of the 9 V battery.';
  sub='Picture only. Do not use a lithium-ion battery or handle the acid.';
 }else if(id==='pop'){
  art+=rect(220,120,70,110,'#f7fbfa','#7aa8b8',6);
  art+=T(255,170,'Pop',22,C.teal,'middle',700);
  art+=T(430,160,'Hydrogen',16,C.teal,'middle',700);
  note='A pop from the candle test shows hydrogen.';
  sub='Picture of the book’s test. Keep a real flame away from the set-up.';
 }else if(id==='bright'){
  art+=rect(200,130,50,90,'#f7fbfa','#7aa8b8',6);
  art+=path('M 280 200 L 300 150 L 320 200 Z','#f6e27a','#d38c30',2);
  art+=path(`M 300 ${mix(150,110,p)} L 292 ${mix(170,130,p)} L 308 ${mix(170,130,p)} Z`,'#e07a4a','#c45a4a',1);
  art+=T(430,160,'Oxygen',16,C.amber,'middle',700);
  note='In the other tube the candle flame glows brighter.';
  sub='That gas is oxygen. These gases are not water vapour.';
 }else{
  art+=rect(80,140,140,70,'#d7eef6','#7aa8b8',10)+T(150,180,'Water',16,C.ink,'middle',700);
  art+=arrow(230,175,280,175);
  art+=rect(290,120,110,50,'#e8f6f4','#087f76',8)+T(345,150,'Hydrogen',14,C.teal,'middle',700);
  art+=rect(290,190,110,50,'#fff6e8','#d38c30',8)+T(345,220,'Oxygen',14,C.amber,'middle',700);
  note='Water breaks into hydrogen and oxygen. That is a chemical change.';
  sub='New substances form. The book writes: Water → Hydrogen + Oxygen.';
 }
 return scene(SPLIT_HEAD,SPLIT_DECK,art,note,sub);
}
const EL_HEAD='What is an element?';
const EL_DECK='Section 8.3.1. An element cannot be broken into simpler substances.';
export function elements(state){
 const id=state.preset,p=state.progress||0;
 let art='',note,sub;
 if(id==='hydrogen'){
  art+=atom(mix(250,280,p),170,'H','#d7eef6');
  art+=atom(mix(390,330,p),170,'H','#d7eef6');
  if(p>0.6)art+=line(296,170,314,170,'#9bb0b6',3);
  art+=T(320,250,'One hydrogen molecule',15,C.ink);
  note='Two hydrogen atoms join to make one hydrogen molecule.';
  sub='Fig. 8.10. The atoms of an element are all the same kind.';
 }else if(id==='oxygen'){
  art+=atom(mix(240,290,p),170,'O','#f7d0dc');
  art+=atom(mix(400,350,p),170,'O','#f7d0dc');
  if(p>0.6)art+=line(306,170,334,170,'#c45a6a',3);
  art+=T(320,250,'One oxygen molecule',15,C.ink);
  note='Two oxygen atoms join to make one oxygen molecule.';
  sub='Hydrogen and oxygen from the water activity are elements.';
 }else if(id==='metals'){
  ['Gold','Silver','Magnesium','Iron','Aluminium'].forEach((name,i)=>{
   const x=70+i*110;
   art+=rect(x,140,96,70,'#fffdf8','#d7c3a4',8);
   art+=T(x+48,180,name,13,C.ink,'middle',700);
  });
  note='These are metals: gold, silver, magnesium, iron, aluminium.';
  sub='A metal is not the same thing as being picked up by a magnet.';
 }else if(id==='nonmetals'){
  ['Carbon','Sulfur','Hydrogen','Oxygen'].forEach((name,i)=>{
   const x=90+i*130;
   art+=rect(x,145,110,70,'#f7fbfa','#9bb0b6',8);
   art+=T(x+55,185,name,15,C.ink,'middle',700);
  });
  note='Carbon, sulfur, hydrogen, and oxygen are non-metals.';
  sub='Silicon and boron are metalloids. Those come in higher grades.';
 }else if(id==='count'){
  const facts=[['118','known elements'],['11','gases, all non-metals'],['2','liquids: mercury, bromine'],['30 °C','gallium and caesium melt']];
  facts.forEach(([big,small],i)=>{
   const y=100+i*42;
   art+=rect(140,y,360,36,'#ffffff','#d7e4e2',8);
   if(p>i*0.22)art+=T(210,y+24,big,16,C.teal,'middle',700)+T(360,y+24,small,14,C.ink);
  });
  note='Most elements are solid. Eleven are gases at room temperature.';
  sub='Mercury and bromine are the two liquids. Gallium and caesium melt near 30 °C.';
 }else{
  art+=rect(160,120,180,120,'#2c3338','#1c2428',12);
  art+=rect(175,135,150,80,'#d7eef6','#7aa8b8',4);
  ['Aluminium','Copper','Silicon','Cobalt','Lithium','Gold','Silver'].forEach((name,i)=>{
   if(p<i/8)return;
   art+=T(430,120+i*20,name,13,C.ink,'start');
  });
  note='A phone uses more than 45 different elements.';
  sub='The book names these among them, in the screen, battery, and other parts.';
 }
 return scene(EL_HEAD,EL_DECK,art,note,sub);
}
const COM_HEAD='Why is water a compound?';
const COM_DECK='Section 8.3.2. Different elements join in a fixed ratio.';
export function compounds(state){
 const id=state.preset,p=state.progress||0;
 let art='',note,sub;
 if(id==='water'){
  art+=atom(300,150,'O','#f7d0dc');
  art+=atom(250,200,'H','#d7eef6');
  art+=atom(350,200,'H','#d7eef6');
  art+=line(286,162,262,188,'#9bb0b6',2)+line(314,162,338,188,'#9bb0b6',2);
  art+=T(470,160,'2 : 1',28,C.teal,'middle',700);
  note='Each water particle has two hydrogen atoms and one oxygen atom.';
  sub='Fig. 8.11. The ratio of hydrogen atoms to oxygen atoms is 2:1.';
 }else if(id==='salt'){
  art+=rect(120,130,160,90,'#f7f4ef','#c4b48a',8)+T(200,170,'Sodium',14,C.ink)+T(200,192,'a soft metal',12,C.muted);
  art+=rect(360,130,160,90,'#e8f6f4','#087f76',8)+T(440,170,'Chlorine',14,C.ink)+T(440,192,'a harmful gas',12,C.muted);
  if(p>0.45)art+=T(320,260,'Sodium chloride, 1 : 1',16,C.teal,'middle',700);
  note='Sodium and chlorine join in a 1:1 ratio to make common salt.';
  sub='The new substance is harmless and tastes salty. Picture only.';
 }else if(id==='apart'){
  art+=rect(80,120,220,120,'#ffffff','#c45a4a',8);
  art+=T(190,165,'Water',16,C.ink,'middle',700);
  art+=T(190,195,'No physical split',14,C.rose,'middle',700);
  art+=rect(340,120,220,120,'#ffffff','#087f76',8);
  art+=T(450,160,'Salt water',16,C.ink,'middle',700);
  art+=T(450,190,'Evaporate the water',13,C.teal,'middle',700);
  note='Hydrogen and oxygen in water cannot be pulled apart physically.';
  sub='Dissolved salt can be left behind when the water evaporates.';
 }else if(id==='fire'){
  const rows=[['Hydrogen','A fuel'],['Oxygen','Supports burning'],['Water','Puts a fire out']];
  rows.forEach(([name,job],i)=>{
   art+=rect(120,110+i*52,400,42,'#ffffff','#d7e4e2',8);
   art+=T(200,136+i*52,name,15,C.ink)+T(430,136+i*52,job,14,C.teal);
  });
  note='Water’s properties are not the properties of hydrogen or oxygen.';
  sub='Question 3. A compound is different from the elements in it.';
 }else if(id==='both'){
  art+=rect(100,130,180,80,'#ffffff','#087f76',8)+T(190,175,'Element',16,C.teal,'middle',700);
  art+=rect(360,130,180,80,'#ffffff','#d38c30',8)+T(450,175,'Compound',16,C.amber,'middle',700);
  art+=line(150,240,490,240,'#c45a4a',3);
  art+=T(320,268,'Not both at once',15,C.rose,'middle',700);
  note='One substance cannot be both an element and a compound.';
  sub='Question 8. Elements are the simpler substances. Compounds are built from them.';
 }else{
  const rows=[['Iron','Element'],['Moist air','Mixture'],['Iron oxide','Compound'],['Magnesium','Element'],['Oxygen','Element'],['Magnesium oxide','Compound']];
  rows.forEach(([name,kind],i)=>{
   const col=i<3?0:1,row=i%3;
   art+=rect(70+col*280,110+row*52,250,42,'#ffffff','#d7e4e2',8);
   if(p>i*0.12)art+=T(110+col*280,136+row*52,name,14,C.ink,'start')+T(250+col*280,136+row*52,kind,13,C.teal);
  });
  note='Iron and moist air make iron oxide. Magnesium and oxygen make magnesium oxide.';
  sub='Question 5. Elements, one mixture, and two compounds. Picture only.';
 }
 return scene(COM_HEAD,COM_DECK,art,note,sub);
}
const SUGAR_HEAD='What does heating do to sugar?';
const SUGAR_DECK='Activity 8.4. A teacher does the heating. This is a picture.';
export function sugar(state){
 const id=state.preset,p=state.progress||0;
 let art='',note,sub;
 const tone=id==='brown'?'#c4924a':id==='char'||id==='drops'||id==='parts'?'#2c3338':'#f4efe2';
 art+=rect(250,110,70,130,'#f7fbfa','#7aa8b8',16);
 art+=ellipse(285,200,18,10,tone,'#5c4a3a',1);
 if(id==='drops'||id==='parts'){
  for(let i=0;i<4;i++)art+=circle(262+i*12,mix(160,128,p),3,'#d7eef6','#6a9aab',1);
 }
 if(id==='char'&&p>0.5)art+=ellipse(430,210,36,14,'#2c3338','#1c2428',1);
 if(id==='parts'){
  ['Carbon','Hydrogen','Oxygen'].forEach((name,i)=>art+=T(470,140+i*28,name,15,C.teal));
 }
 if(id==='brown'){
  note='Gentle heating turns the sugar brown.';
  sub='Picture only. Stay with a teacher for the real activity.';
 }else if(id==='char'){
  note='It then chars. The book calls what is left charcoal, carbon.';
  sub='Picture only. The sugar has decomposed.';
 }else if(id==='drops'){
  note='Water droplets appear near the open end of the tube.';
  sub='They come from the dry sugar, not from water vapour in the air.';
 }else{
  note='Sugar is a compound of carbon, hydrogen, and oxygen.';
  sub='It cannot be an element, because heating gives carbon and water.';
 }
 return scene(SUGAR_HEAD,SUGAR_DECK,art,note,sub);
}
