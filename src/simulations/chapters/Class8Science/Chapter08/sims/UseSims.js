import {C,T,rect,line,circle,ellipse,path,mix,scene,esc} from './labArt.js';
const IRON_HEAD='Have iron and sulfur only been mixed?';
const IRON_DECK='Activity 8.5 is a teacher demonstration. Do not heat it or breathe the gases.';
export function iron(state){
 const id=state.preset,p=state.progress||0;
 let art='',note,sub;
 if(id==='piles'){
  art+=ellipse(200,180,50,18,'#8a949c','#607880',1.5);
  art+=ellipse(440,180,50,18,'#e0b84a','#b08948',1.5);
  art+=T(200,230,'Iron filings',14,C.ink);
  art+=T(200,252,'5.6 g',16,C.teal,'middle',700);
  art+=T(440,230,'Sulfur powder',14,C.ink);
  art+=T(440,252,'3.2 g',16,C.amber,'middle',700);
  note='The book starts with 5.6 g of iron filings and 3.2 g of sulfur.';
  sub='Picture only. Do not heat the mixture or inhale any gas.';
 }else if(id==='sampleA'){
  art+=ellipse(230,170,70,24,'#f7f4ef','#c4b48a',1.5);
  for(let i=0;i<6;i++)art+=circle(190+i*14,166+(i%2)*10,4,i%2?'#8a949c':'#e0b84a');
  art+=rect(400,120,70,16,'#c45a4a','#8a3030',3);
  art+=line(435,136,435,150,'#8a949c',3);
  const lift=mix(170,130,p);
  for(let i=0;i<3;i++)art+=circle(420+i*12,lift,4,'#8a949c');
  art+=T(250,240,'Sample A',14,C.ink);
  note='Sample A is a mixture. Yellow and grey bits can still be seen.';
  sub='A magnet lifts the iron. The sulfur is left behind.';
 }else if(id==='sampleB'){
  art+=ellipse(240,180,60,20,'#2c3338','#1c2428',1.5);
  art+=rect(400,140,80,18,'#c45a4a','#8a3030',3);
  art+=T(440,190,'No pull',14,C.rose);
  art+=T(240,230,'Sample B',14,C.ink);
  note='Heating makes a black mass, iron sulfide. The colour is the same throughout.';
  sub='A magnet does not lift it. Iron and sulfur can no longer be separated.';
 }else if(id==='gasA'){
  art+=rect(120,120,180,110,'#ffffff','#087f76',10);
  art+=T(210,160,'Sample A',15,C.ink,'middle',700);
  art+=T(210,186,'Hydrogen',16,C.teal,'middle',700);
  art+=ellipse(430,190,36,12,'#e0b84a','#b08948',1);
  art+=T(430,230,'Sulfur left',13,C.amber);
  note='Iron in the mixture makes iron chloride and hydrogen gas.';
  sub='The gas has no colour and pops. Sulfur does not react. Picture only.';
 }else{
  art+=rect(140,120,360,90,'#fff6f6','#c45a4a',10);
  art+=T(320,155,'Hydrogen sulfide',18,C.rose,'middle',700);
  art+=T(320,182,'Poisonous. Do not smell it.',14,C.ink,'middle',700);
  note='Iron sulfide makes iron chloride and hydrogen sulfide.';
  sub='The book says the gas smells of rotten eggs. Smell is not a test to try.';
 }
 return scene(IRON_HEAD,IRON_DECK,art,note,sub);
}
const ALLOY_HEAD='What is an alloy?';
const ALLOY_DECK='Mixtures of metals. The book calls these alloys.';
export function alloys(state){
 const id=state.preset,p=state.progress||0;
 let art='',note,sub;
 if(id==='steel'){
  art+=ellipse(200,180,70,28,'#d5dde2','#8a949c',2);
  art+=T(200,186,'Steel',16,C.ink,'middle',700);
  ['Iron','Nickel','Chromium','A little carbon'].forEach((name,i)=>{
   if(p<i*0.2)return;
   art+=T(420,130+i*28,name,15,C.teal);
  });
  note='Stainless steel is a uniform mixture. You cannot see the separate metals.';
  sub='The book says it is stronger and more durable than pure iron.';
 }else if(id==='brass'){
  art+=ellipse(220,180,80,30,'#e0b84a','#b08948',2);
  art+=T(220,186,'Brass',16,C.ink,'middle',700);
  art+=T(450,160,'Copper',16,C.teal);
  art+=T(450,190,'Zinc',16,C.ink);
  note='Brass is a mixture of copper and zinc.';
  sub='It is an alloy, not an element and not a compound like water.';
 }else if(id==='bronze'){
  for(let i=0;i<4;i++)art+=circle(140+i*50,160,22,'#c4924a','#ffffff',1.5)+T(140+i*50,166,'Cu',12,C.ink,'middle',700);
  art+=circle(430,160,22,'#d5dde2','#ffffff',1.5)+T(430,166,'Sn',12,C.ink,'middle',700);
  art+=T(320,240,'Kamsya: 4 parts copper, 1 part tin',15,C.teal);
  note='Bronze, called Kamsya in the old texts, is copper and tin.';
  sub='Tamra is copper. Vanga is tin. The book states 4 parts and 1 part.';
 }else if(id==='build'){
  ['Wood','Steel','Concrete'].forEach((name,i)=>{
   art+=rect(90+i*170,140,140,80,'#f4efe4','#c4b48a',8);
   art+=T(160+i*170,185,name,16,C.ink,'middle',700);
  });
  note='Wood, steel, and concrete, used for building, are all mixtures.';
  sub='Iron and aluminium, the elements, are used in bridges and vehicles.';
 }else{
  art+=ellipse(300,150,50,16,'#d7e0e4','#8a949c',1);
  art+=path('M 250 190 Q 320 150 390 200','none','#6aaa58',3);
  art+=T(320,250,'Grass holds it',15,C.teal);
  note='Graphene aerogel is made from carbon and is said to be the lightest material.';
  sub='It is porous. The book says it could help clean oil spills.';
 }
 return scene(ALLOY_HEAD,ALLOY_DECK,art,note,sub);
}
const ROCK_HEAD='Is a rock the same kind of thing as a mineral?';
const ROCK_DECK='Section 8.5. Most rocks are mixtures of minerals.';
export function rocks(state,assets={}){
 const id=state.preset,p=state.progress||0;
 let art='',note,sub;
 if(id==='rock'){
  if(assets.graniteRock){
   art+=rect(42,84,200,192,'#ffffff','#deeae8',10)+`<image href="${esc(assets.graniteRock)}" x="50" y="92" width="184" height="160" preserveAspectRatio="xMidYMid meet"/>`+T(142,268,'Indian granite grains (PD)',9.8,C.muted);
   art+=`<g transform="translate(120 0)">`+path('M 180 200 L 240 140 L 340 150 L 420 190 L 380 240 L 220 240 Z','#c4b8a8','#8a7d6c',2)+[['Quartz',220,190],['Calcite',300,200],['Mica',360,180]].map(([name,x,y],i)=>p<i*0.3?'':T(x,y,name,12,C.ink)).join('')+`</g>`;
  }else{
   art+=path('M 180 200 L 240 140 L 340 150 L 420 190 L 380 240 L 220 240 Z','#c4b8a8','#8a7d6c',2);
   [['Quartz',220,190],['Calcite',300,200],['Mica',360,180]].forEach(([name,x,y],i)=>{
    if(p<i*0.3)return;
    art+=T(x,y,name,12,C.ink);
   });
  }
  note='A rock is usually a mixture. The minerals can be seen, sometimes with a lens.';
  sub='Minerals are natural solids with a fixed composition.';
 }else if(id==='gold'){
  art+=ellipse(250,180,40,24,'#e0b84a','#b08948',2);
  art+=T(430,160,'A mineral',16,C.teal);
  art+=T(430,190,'A metal',16,C.ink);
  note='Native gold is a mineral and a metal.';
  sub='Question 12. It is a pure element, not a compound.';
 }else if(id==='named'){
  ['Quartz','Calcite','Mica','Pyroxene','Olivine'].forEach((name,i)=>{
   const x=70+(i%3)*180,y=120+Math.floor(i/3)*70;
   art+=rect(x,y,160,54,'#fffdf8','#d7c3a4',8);
   art+=T(x+80,y+32,name,15,C.ink,'middle',700);
  });
  note='Quartz, calcite, mica, pyroxene, and olivine are minerals.';
  sub='Most minerals are compounds. A few native minerals are elements.';
 }else if(id==='uses'){
  art+=rect(80,130,220,100,'#f4efe4','#c4b48a',8);
  art+=T(190,170,'Cement',16,C.ink,'middle',700);
  art+=T(190,196,'Calcite, quartz,',12,C.muted,'middle');
  art+=T(190,212,'alumina, iron oxide',12,C.muted,'middle');
  art+=ellipse(460,180,50,30,'#f7f4ef','#d7c3a4',2);
  art+=T(460,186,'Talc',14,C.ink,'middle',700);
  note='Cement is made from minerals. Talcum powder is made from talc.';
  sub='Many everyday things come from minerals or from elements taken out of them.';
 }else{
  const rows=[['Carbon dioxide','Pure'],['Iron','Pure'],['Oxygen','Pure'],['Sugar','Pure']];
  rows.forEach(([name,kind],i)=>{
   art+=rect(140,105+i*40,360,34,'#ffffff','#087f76',8);
   if(p>i*0.2)art+=T(180,127+i*40,name,14,C.ink,'start')+T(430,127+i*40,kind,14,C.teal);
  });
  note='Question 4. The matching row is the pure substances.';
  sub='Carbon dioxide, iron, oxygen, and sugar. The other rows mix unlike things.';
 }
 return scene(ROCK_HEAD,ROCK_DECK,art,note,sub);
}
const ART_HEAD='How does Dhokra art use matter?';
const ART_DECK='Bihar and Odisha. A picture of the craft, not a way to melt metal.';
export function craft(state){
 const id=state.preset,p=state.progress||0;
 let art='',note,sub;
 if(id==='wax'){
  art+=circle(300,150,22,'#f3e2b0','#d38c30',2);
  art+=path('M 274 176 L 326 176 L 340 240 L 260 240 Z','#f3e2b0','#d38c30',2);
  art+=line(274,190,240,214,'#d38c30',3)+line(326,190,360,214,'#d38c30',3);
  art+=T(430,170,'Beeswax',16,C.amber);
  note='The figure is first shaped in beeswax.';
  sub='Dhokra art from Bihar and Odisha. Picture only.';
 }else if(id==='clay'){
  art+=path('M 230 248 L 250 128 L 360 128 L 380 248 Z','#c4924a','#8a6230',2);
  art+=circle(305,168,16,p>0.5?'#f7f4ef':'#f3e2b0','#d38c30',1.5);
  art+=path('M 286 188 L 324 188 L 334 232 L 276 232 Z',p>0.5?'#f7f4ef':'#f3e2b0','#d38c30',1.5);
  art+=T(450,170,p>0.5?'Hollow':'Clay',15,C.ink);
  note='Clay covers the wax. After the clay hardens, the wax is melted out.';
  sub='Melting the wax is a physical change. Picture only.';
 }else if(id==='metal'){
  art+=circle(300,150,22,'#e0b84a','#b08948',2);
  art+=path('M 274 176 L 326 176 L 340 240 L 260 240 Z','#e0b84a','#b08948',2);
  art+=line(274,190,240,214,'#b08948',3)+line(326,190,360,214,'#b08948',3);
  art+=T(430,158,'Brass or',15,C.ink);
  art+=T(430,182,'bronze',15,C.amber);
  note='The hollow is filled with molten brass or bronze.';
  sub='The alloy is still a mixture. This picture does not show how to melt it.';
 }else if(id==='cards'){
  const cards=[['Iron','Element'],['Water','Compound'],['Air','Mixture']];
  cards.forEach(([name,kind],i)=>{
   art+=rect(80+i*180,130,150,90,'#ffffff','#d7e4e2',10);
   if(p>i*0.25)art+=T(155+i*180,165,name,16,C.ink,'middle',700)+T(155+i*180,195,kind,14,C.teal,'middle',700);
  });
  note='An element, a compound, and a mixture can sit side by side in daily life.';
  sub='The page 133 project asks for a comic that tells them apart.';
 }else{
  ['Element','Compound','Mixture'].forEach((name,i)=>{
   art+=circle(140+i*160,170,46,'#f7fbfa','#087f76',2);
   art+=T(140+i*160,176,name,13,C.ink,'middle',700);
  });
  note='The class debate gives each group one role.';
  sub='Air, water, and iron each have a use. The book does not pick a winner.';
 }
 return scene(ART_HEAD,ART_DECK,art,note,sub);
}
