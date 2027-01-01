import {C,T,rect,line,circle,ellipse,path,arrow,mix,scene} from './labArt.js';
function tumbler(x,y,w,h,water,color){
 const lip=Math.min(14,w*0.14);
 let art='';
 if(water>0){
  const wh=Math.min(h-8,water),t=(h-wh)/h;
  art+=path(`M ${x+lip*t} ${y+h-wh} L ${x+lip+1} ${y+h-2} L ${x+w-lip-1} ${y+h-2} L ${x+w-lip*t} ${y+h-wh} Z`,color,'none',0);
 }
 return art+path(`M ${x} ${y} L ${x+lip} ${y+h} L ${x+w-lip} ${y+h} L ${x+w} ${y}`,'none','#6a9aab',2.2);
}
const SPACE_HEAD='Where does the dissolved sugar fit?';
const SPACE_DECK='Activity 7.7. Two teaspoons of sugar in water.';
export function levels(state){
 const id=state.preset,p=state.progress||0;
 let art='',note,sub;
 const heights={markA:78,markB:108,markC:92,sand:108,gaps:90};
 const water=id==='markA'?mix(40,heights.markA,p):id==='markB'?mix(78,108,p):id==='markC'?mix(108,92,p):heights[id]||90;
 if(id!=='gaps'){
  art+=tumbler(220,100,150,160,water,id==='sand'?'#e7f2f6':'#d7eef6');
  [['A',78],['B',108],['C',92]].forEach(([name,h])=>{
   const y=260-h;
   art+=line(360,y,390,y,'#c5d5d4',1.4);
   art+=T(404,y+4,name,13,name==='A'&&id==='markA'||name==='B'&&id==='markB'||name==='C'&&id==='markC'?C.teal:C.muted,'start',700);
  });
 }
 if(id==='markB'){
  for(let i=0;i<6;i++)art+=ellipse(270+(i%3)*22,236+Math.floor(i/3)*10,8,4,'#f4efe2','#c4b48a',1);
  note='Adding the sugar raises the water from mark A to mark B.';
  sub='The sugar is still sitting in the glass. It has not dissolved yet.';
 }else if(id==='markC'){
  [[270,160],[310,175],[290,200],[330,190],[280,220],[320,215]].forEach(([x,y])=>{
   art+=circle(mix(300,x,p),mix(230,y,p),4,'#e7c98a','#ffffff',1);
  });
  note='After it dissolves, the level may fall a little. Mark that level C.';
  sub='C is still sugar plus water. The sugar has not vanished.';
 }else if(id==='sand'){
  art+=ellipse(295,236,36,10,'#e7d7b0','#c4b48a',1);
  art+=T(470,180,'Settles',14,C.ink);
  art+=T(470,206,'Does not dissolve',13,C.rose);
  note='Sand stays as solid grains, so the level does not fall back.';
  sub='The grains occupy space in the container. The volume stays higher.';
 }else if(id==='gaps'){
  const waterDots=[[180,140],[240,130],[300,150],[200,190],[270,180],[340,170],[220,230],[290,220],[350,210]];
  waterDots.forEach(([x,y])=>art+=circle(x,y,14,'#d7eef6','#6a9aab',1.4));
  [[210,160],[280,155],[250,205],[320,195]].forEach(([x,y])=>art+=circle(mix(300,x,p),mix(180,y,p),6,'#e7c98a','#ffffff',1));
  art+=T(500,150,'Sugar',14,C.amber);
  art+=T(500,176,'Water',14,C.teal);
  note='Sugar particles occupy spaces that were empty between water particles.';
  sub='Fig. 7.11. Those spaces were not full of air. Not to scale.';
 }else{
  note='Mark the water level before anything is added. That mark is A.';
  sub='Activity 7.7. The glass is about half full of water.';
 }
 return scene(SPACE_HEAD,SPACE_DECK,art,note,sub);
}
const COLOUR_HEAD='How does the pink colour spread?';
const COLOUR_DECK='Activity 7.8. Do not touch potassium permanganate. Picture only.';
export function colour(state){
 const id=state.preset,p=state.progress||0;
 let art='',note,sub;
 if(id==='streaks'||id==='pink'){
  const fill=id==='pink'?mix(0,1,p):0;
  art+=tumbler(230,96,160,165,120,fill>0.5?'#f3c2d8':'#d7eef6');
  art+=circle(310,230,6,'#9a3d62');
  const streaks=[[290,200],[320,190],[300,170],[330,160],[280,150]];
  streaks.forEach(([x,y])=>{
   if(id==='pink'&&p>0.75)return;
   art+=circle(mix(310,x,p),mix(230,y,p),4,'#c45a8a','#ffffff',1);
  });
  if(id==='pink'&&p>0.8)art+=T(470,170,'Even pink',16,C.teal,'middle',700);
  note=id==='streaks'?'Pink streaks leave the grain before the rest of the water changes.':'Given time, the whole glass becomes an even pink.';
  sub='Moving water particles pull the colour out, then spread it.';
 }else if(id==='three'){
  const glasses=[['Ice-cold',0.28],['Room',0.62],['Hot',1]];
  glasses.forEach(([name,rate],i)=>{
   const x=80+i*180,reach=Math.min(1,p*rate);
   art+=tumbler(x,120,130,130,90,reach>0.85?'#f3c2d8':'#d7eef6');
   for(let k=0;k<4;k++){
    if(reach<0.15+k*0.2)continue;
    art+=circle(x+40+(k%2)*30,230-reach*70-k*8,4,'#c45a8a','#ffffff',1);
   }
   art+=circle(x+65,228,5,'#9a3d62');
   art+=T(x+65,108,name,14,C.ink,'middle',700);
  });
  note='The colour spreads fastest in hot water and slowest in ice-cold water.';
  sub='Same glasses and equal grains. Only the temperature is different.';
 }else{
  art+=tumbler(180,110,160,150,100,'#d7eef6');
  art+=ellipse(250,230,16,8,'#e7d7b0','#c4b48a',1);
  [[220,180],[280,170],[240,150]].forEach(([x,y],i)=>{
   const back=Math.sin(p*Math.PI*2+i);
   art+=circle(mix(250,x,0.3+back*0.15),mix(220,y,0.3),5,'#3d8eb0','#ffffff',1);
   art+=arrow(x,y,250,225,C.teal);
  });
  art+=T(460,170,'Sand stays',15,C.ink);
  note='Water particles cannot pull the sand particles out of the grains.';
  sub='That is why sand does not dissolve, while sugar does.';
 }
 return scene(COLOUR_HEAD,COLOUR_DECK,art,note,sub);
}
function bottle(x,y){
 return path(`M ${x} ${y} L ${x+18} ${y+28} L ${x+18} ${y+110} L ${x+92} ${y+110} L ${x+92} ${y+28} L ${x+110} ${y}`,'none','#6a9aab',2.2);
}
const AIR_HEAD='What happens to air trapped in a bottle?';
const AIR_DECK='Page 115 project. A picture of the bottle and balloon.';
export function balloon(state){
 const id=state.preset,p=state.progress||0;
 let art='',note,sub;
 if(id==='count'){
  art+=T(200,100,'Before',14,C.ink,'middle',700);
  art+=T(460,100,'In hot water',14,C.teal,'middle',700);
  for(let i=0;i<6;i++){
   art+=circle(150+(i%3)*36,150+Math.floor(i/3)*36,6,'#087f76','#ffffff',1.2);
   art+=circle(410+(i%3)*36+wobble(p,i)*8,150+Math.floor(i/3)*36,6,'#087f76','#ffffff',1.2);
  }
  art+=T(200,250,'6 particles',13,C.muted);
  art+=T(460,250,'Still 6',13,C.teal);
  note='Warming does not create air, and it does not change particle size.';
  sub='The same particles move faster. Particle model, not to scale.';
 }else{
  const grow=id==='hot'?p:0;
  if(id==='hot')art+=rect(160,230,200,40,'#d7eef6','#6a9aab',8)+T(260,254,'Hot water',13,C.teal);
  art+=bottle(210,130);
  art+=ellipse(265,118-grow*10,18+grow*16,14+grow*28,'#f7d0dc','#c45a6a',2);
  art+=T(470,150,id==='hot'?'Balloon grows':'Balloon is limp',14,id==='hot'?C.teal:C.ink);
  note=id==='hot'?'In hot water the trapped air takes up more space, so the balloon grows.':'A balloon is fixed over the neck before the bottle meets hot water.';
  sub='No new air is added. The project asks what the balloon will do.';
 }
 return scene(AIR_HEAD,AIR_DECK,art,note,sub);
}
function wobble(p,i){return Math.sin(p*Math.PI*2+i);}
function soapBit(x,y){return circle(x-6,y,7,'#e0b84a','#ffffff',1)+circle(x+6,y,7,'#7eb6d6','#ffffff',1);}
const SOAP_HEAD='How does soap help water lift oil?';
const SOAP_DECK='Fig. 7.15. One end holds oil. The other end mixes with water.';
export function soap(state){
 const id=state.preset,p=state.progress||0;
 let art='',note,sub;
 art+=rect(80,190,360,36,'#f4efe4','#d7c3a4',4);
 for(let i=0;i<8;i++)art+=line(110+i*40,190,110+i*40,226,'#e7dcc4',2);
 if(id==='alone'){
  art+=ellipse(250,178,28,12,'#e0b84a','#b08948',1.4);
  art+=path(`M ${mix(80,140,p)} 150 Q 200 ${120+p*20} ${mix(160,300,p)} 160`,'none','#7eb6d6',3);
  art+=T(500,160,'Water runs off',14,C.ink);
  note='Water on its own leaves the oily stain on the cloth.';
  sub='Fig. 7.15. Oil and water do not mix by themselves.';
 }else if(id==='ends'){
  art+=soapBit(250,170);
  art+=T(210,140,'Oil',13,C.amber);
  art+=T(300,140,'Water',13,C.teal);
  art+=arrow(230,150,180,170,C.amber);
  art+=arrow(280,150,340,170,C.teal);
  art+=ellipse(160,190,22,10,'#e0b84a','#b08948',1);
  note='One end of a soap particle attaches to the oil.';
  sub='The other end mixes with water. Particle model, not to scale.';
 }else if(id==='around'){
  art+=ellipse(280,176,24,12,'#e0b84a','#b08948',1.2);
  [[250,150],[310,150],[240,176],[320,176],[260,200],[300,200]].forEach(([x,y])=>art+=soapBit(mix(280,x,p),mix(176,y,p)));
  note='Many soap particles gather around the oil on the cloth.';
  sub='They help lift the oil off. The oil is not destroyed.';
 }else{
  const x=mix(220,430,p);
  art+=ellipse(x,170,22,11,'#e0b84a','#b08948',1.2);
  art+=soapBit(x-24,160);
  art+=soapBit(x+24,160);
  art+=arrow(360,150,460,150,C.teal);
  art+=T(500,200,'Rinse water',13,C.teal);
  note='The oil is carried away with the rinse. It leaves the cloth.';
  sub='The oil has not been destroyed. It has been lifted off.';
 }
 return scene(SOAP_HEAD,SOAP_DECK,art,note,sub);
}
const DAY_HEAD='What counts as a solid, a liquid, or a gas?';
const DAY_DECK='Questions 8 and 10, and the opening question about air.';
export function everyday(state){
 const id=state.preset,p=state.progress||0;
 let art='',note,sub;
 if(id==='wax'){
  art+=rect(250,160,36,90,'#f4efe2','#c4b48a',4);
  art+=ellipse(268,158,22,8,'#f7e7b0','#d38c30',1.2);
  art+=line(268,150,268,132,'#5c4a3a',2);
  for(let i=0;i<4;i++)art+=circle(mix(268,250+i*8,p),mix(140,100-i*6,p),3,'#c5d5d4','#ffffff',1);
  art+=ellipse(430,130,36,16,'#eceae6','#b7b1a8',1);
  art+=T(150,210,'Solid wax',13,C.ink);
  art+=T(150,158,'Liquid wax',13,C.amber);
  art+=T(360,108,'Wax vapour',13,C.teal);
  art+=T(430,168,'Pale plume',13,C.muted);
  note='A just-extinguished candle shows solid wax, liquid wax, and wax vapour.';
  sub='Question 8. The pale plume you can see is not the wax vapour.';
 }else if(id==='rice'||id==='flour'){
  art+=tumbler(180,110,140,150,0,'#d7eef6');
  const n=id==='flour'?24:10;
  for(let i=0;i<n;i++){
   const gx=210+(i%6)*16,gy=200+Math.floor(i/6)*14;
   art+=ellipse(gx,gy,id==='flour'?4:7,id==='flour'?3:4,'#f4efe2','#c4b48a',1);
  }
  art+=circle(470,170,48,'#fffdf8','#7aa8b8',2);
  art+=rect(492,200,8,28,'#7aa8b8','none',2);
  for(let r=0;r<3;r++)for(let c=0;c<3;c++)art+=circle(448+c*14,150+r*14,4,'#d7c3a4','#ffffff',1);
  art+=T(470,250,'One grain',12,C.teal);
  note=id==='rice'?'The rice takes the jar’s shape, but each grain is a solid.':'Rice flour is smaller solid grains. It is not a liquid.';
  sub='Question 10. A collection of solids can pour and fill a jar.';
 }else if(id==='air'){
  const tip=mix(0,16,p);
  art+=line(220,150+tip,420,150-tip,'#8a949c',4);
  art+=path('M 310 160 L 330 160 L 320 190 Z','#8a949c','#8a949c',1);
  art+=ellipse(210,150+tip,28,34,'#f7d0dc','#c45a6a',2);
  art+=ellipse(430,150-tip,16,10,'#f7d0dc','#c45a6a',2);
  art+=T(210,230,'Inflated',13,C.teal);
  art+=T(430,230,'Air let out',13,C.muted);
  note='The inflated balloon is heavier because of the air inside it.';
  sub='The opening question. The extra mass is the air itself.';
 }else{
  art+=circle(300,180,22,'#c45a4a','#ffffff',2);
  art+=circle(262,150,12,'#d7eef6','#3d8eb0',2);
  art+=circle(338,150,12,'#d7eef6','#3d8eb0',2);
  art+=line(286,168,272,156,'#9bb0b6',2);
  art+=line(314,168,328,156,'#9bb0b6',2);
  art+=T(300,130,'Oxygen',13,C.rose);
  art+=T(230,130,'Hydrogen',12,C.teal);
  art+=T(400,130,'Hydrogen',12,C.teal);
  note='A water molecule has two hydrogen atoms and one oxygen atom.';
  sub='Page 115. This drawing is not to scale. Higher grades go further.';
 }
 return scene(DAY_HEAD,DAY_DECK,art,note,sub);
}
