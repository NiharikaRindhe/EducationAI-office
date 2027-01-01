import {C,T,rect,line,circle,ellipse,path,arrow,mix,scene} from './labArt.js';
const wob=p=>Math.sin(p*Math.PI*4);
function grid(x,y,cols,rows,gap,r,fill,p,amp=0){
 let s='',wave=wob(p)*amp;
 for(let row=0;row<rows;row++)for(let col=0;col<cols;col++){
  const sign=(row+col)%2?1:-1;
  s+=circle(x+col*gap+wave*sign,y+row*gap+wave*sign*0.65,r,fill,'#ffffff',1.2);
 }
 return s;
}
function chalkStick(x,y,h=118){return rect(x,y,26,h,'#f4efe2','#c4b48a',8)+rect(x+4,y+8,6,h-16,'#fffaf0','none',3);}
const HEAD='Is the tiny speck still chalk?';
const DECK='Activities 7.1 and 7.2. Matter is made of extremely small particles.';
export function chalk(state){
 const id=state.preset,p=state.progress||0;
 let art='',note,sub;
 if(id==='stick'){
  art+=chalkStick(307,100);
  art+=T(320,250,'One stick of chalk',15,C.ink);
  note='A stick of chalk is one piece of the same substance.';
  sub='Activity 7.1. Breaking it does not make a new material.';
 }else if(id==='pieces'){
  art+=chalkStick(250,mix(100,118,p),mix(118,78,p));
  art+=chalkStick(360,mix(100,130,p),mix(118,64,p));
  art+=T(320,250,'Two pieces. Both are still chalk.',15,C.ink);
  note='Only the size of each piece has changed.';
  sub='Grinding chalk is a physical change.';
 }else if(id==='powder'){
  art+=ellipse(320,200,150,28,'#e7dcc4','none',0);
  for(let i=0;i<18;i++){
   const x=190+((i*47)%280),y=168+((i*29)%58);
   art+=circle(mix(320,x,p),mix(150,y,p),3+i%3,'#f4efe2','#c4b48a',1);
  }
  art+=T(320,268,'Fine powder. Still chalk.',15,C.ink);
  note='Each tiny grain you can see is still a speck of chalk.';
  sub='Further grinding makes still smaller specks of the same substance.';
 }else if(id==='zoom'){
  art+=circle(300,175,78,'#fffdf8','#7aa8b8',2.4);
  art+=line(358,230,430,280,'#7aa8b8',6)+circle(438,286,10,'#7aa8b8');
  art+=grid(246,130,4,4,22,7,'#d7c3a4',p,2.2);
  art+=T(150,168,'A speck',14,C.teal);
  note='One speck is still made of many constituent particles.';
  sub='Particle model, not to scale. The spaces between them hold nothing.';
 }else if(id==='sugar'){
  art+=glassWater(250,96,150);
  for(let i=0;i<8;i++)art+=ellipse(292+(i%4)*18,228+Math.floor(i/4)*12,7,4,'#f4efe2','#c4b48a',1);
  art+=T(470,140,'Two teaspoons',13,C.ink);
  art+=T(470,168,'Top: not sweet yet',13,C.rose);
  note='Sugar sits at the bottom until it is stirred.';
  sub='Activity 7.2. Taste a real glass only if an adult asks you to.';
 }else if(id==='sweet'){
  art+=glassWater(230,96,150);
  const spots=[[270,150],[300,140],[330,160],[280,180],[320,190],[350,175],[290,210],[330,215],[310,230]];
  spots.forEach(([x,y])=>art+=circle(mix(310,x,p),mix(230,y,p),4,'#e7c98a','#ffffff',1));
  art+=T(490,150,'Top layer: sweet',14,C.teal);
  art+=T(490,178,'Sugar is still there',13,C.ink);
  note='Dissolved sugar cannot be seen, but it is still in the water.';
  sub='Question 9. Sea water tastes salty even when the salt is not visible.';
 }else if(id==='chair'){
  art+=path('M 230 200 L 230 150 L 250 150 L 250 120 L 340 120 L 340 150 L 390 150 L 390 200 L 370 200 L 370 168 L 250 168 L 250 200 Z','none','#d5e0df',2);
  const bits=[[260,145],[290,145],[320,145],[300,160],[340,155]];
  bits.forEach(([x,y],i)=>{
   const ang=i*1.2;
   art+=circle(mix(x,x+Math.cos(ang)*90,p),mix(y,y+Math.sin(ang)*36,p),6,'#c4a574','#ffffff',1);
  });
  if(p>0.72)art+=T(320,250,'Nothing of the chair remains',16,C.teal,'middle',700);
  note='Remove every constituent particle, and the chair is gone.';
  sub='Question 3. The chair is made of those particles.';
 }else{
  art+=path('M 180 110 L 180 250 L 460 250 L 460 110 Z','#fffdf8','#c4b48a',2);
  art+=line(320,110,320,250,'#e7dcc4',2);
  art+=T(250,150,'Acharya Kanad',16,C.ink,'middle',700);
  art+=T(250,176,'Parmanu',15,C.teal);
  art+=T(390,150,'Vaisheshika Sutras',14,C.ink);
  art+=T(390,178,'Tiny eternal particles',13,C.muted);
  art+=T(320,230,'Matter can be broken down only so far.',14,C.ink);
  note='He wrote that matter is made of tiny particles called Parmanu.';
  sub='Atoms and molecules are taken up in higher grades.';
 }
 return scene(HEAD,DECK,art,note,sub);
}
function glassWater(x,y,h){
 return path(`M ${x} ${y} L ${x+12} ${y+h} L ${x+128} ${y+h} L ${x+140} ${y}`,'none','#6a9aab',2.2)+path(`M ${x+8} ${y+70} L ${x+14} ${y+h-2} L ${x+126} ${y+h-2} L ${x+132} ${y+70} Z`,'#d7eef6','none',0);
}
const STATE_HEAD='How do the three states differ?';
const STATE_DECK='Section 7.2. Attraction, spacing, and how the particles move.';
export function states(state){
 const id=state.preset,p=state.progress||0;
 let art='',note,sub;
 if(id==='solid'){
  art+=rect(200,110,160,120,'#f4efe4','#d7c3a4',8);
  art+=grid(228,132,4,4,28,8,'#087f76',p,3);
  art+=T(470,130,'Strong attraction',14,C.ink);
  art+=T(470,156,'Minimum spacing',14,C.ink);
  art+=T(470,182,'Vibrate only',14,C.teal);
  art+=T(200,268,'The gap holds nothing, not air.',13,C.muted,'start');
  note='Solid particles stay close and only vibrate about fixed positions.';
  sub='A solid has a definite shape and a definite volume.';
 }else if(id==='liquid'){
  art+=path('M 150 120 L 170 250 L 390 250 L 410 120','none','#6a9aab',2.2);
  art+=path('M 164 168 L 176 246 L 384 246 L 396 168 Z','#d7eef6','none',0);
  const base=[[200,190],[240,186],[280,194],[320,188],[210,220],[255,214],[300,222],[345,210]];
  base.forEach(([x,y],i)=>{
   art+=circle(x+Math.sin(p*Math.PI*2+i)*10,y+Math.cos(p*Math.PI*2+i)*5,7,'#3d8eb0','#ffffff',1.2);
  });
  art+=T(500,160,'No fixed shape',14,C.ink);
  art+=T(500,186,'Definite volume',14,C.teal);
  note='Liquid particles stay close, but they can move past one another.';
  sub='Question 1. Attractions are a little weaker than in a solid.';
 }else if(id==='gas'){
  art+=rect(70,100,420,150,'#f7fbfa','#9bb0b6',10);
  const end=[[110,130],[180,160],[250,120],[320,170],[390,140],[140,210],[230,200],[340,210],[430,190]];
  end.forEach(([x,y])=>{
   art+=circle(mix(250,x,p),mix(180,y,p),6,'#087f76','#ffffff',1.2);
  });
  art+=T(540,140,'Negligible',13,C.ink);
  art+=T(540,162,'attraction',13,C.ink);
  note='Gas particles move freely through all the space they are given.';
  sub='No fixed shape or volume. Gases mix easily. Solids do not.';
 }else if(id==='six'){
  const names=['Iron nail','Rock salt','Stone','Wood','Key','Aluminium'];
  names.forEach((name,i)=>{
   const x=70+i*92;
   art+=objectAt(name,x,150);
   art+=T(x+28,250,name,11,C.ink);
  });
  note='All six are solids, with a definite shape and volume.';
  sub='Activity 7.3. Strong attractions hold their particles in place.';
 }else if(id==='salt'){
  art+=path('M 220 150 L 270 130 L 320 155 L 300 210 L 230 200 Z','#f7f4ef','#b08948',2);
  if(p>0.45){
   art+=path('M 360 160 L 400 145 L 430 175 L 410 215 L 365 200 Z','#f7f4ef','#b08948',2);
   art+=path('M 400 200 L 450 190 L 470 230 L 420 240 Z','#f7f4ef','#b08948',2);
  }
  art+=line(300,90,mix(300,250,Math.min(1,p*1.4)),mix(90,140,Math.min(1,p*1.4)),'#8a949c',4);
  note='Breaking rock salt makes smaller pieces. It is still a solid.';
  sub='The pieces are not a liquid. This picture is not a hammering activity.';
 }else if(id==='foil'){
  art+=rect(120,140,200,16,'#d5dde2','#8a949c',2);
  art+=grid(400,130,3,3,26,7,'#8aa0a8',p,2.4);
  art+=T(220,190,'Aluminium foil',14,C.ink);
  art+=T(452,230,'Solid',14,C.teal);
  note='Foil keeps its shape because its particles only vibrate.';
  sub='Question 7. Particle model, not to scale.';
 }else if(id==='glycerin'){
  art+=path('M 140 120 L 160 240 L 300 240 L 320 120','none','#6a9aab',2);
  art+=path('M 156 160 L 168 236 L 292 236 L 304 160 Z','#f3e2b0','none',0);
  art+=grid(188,175,3,2,28,7,'#d38c30',p,1.5);
  art+=T(460,160,'Glycerin',16,C.ink,'middle',700);
  art+=T(460,188,'A liquid',14,C.teal);
  note='Glycerin particles move, but only inside the liquid.';
  sub='Question 7. It takes the container’s shape and keeps its volume.';
 }else{
  art+=rect(80,100,300,150,'#f7fbfa','#9bb0b6',10);
  [[120,140],[200,120],[260,170],[160,200],[300,140]].forEach(([x,y])=>{
   art+=circle(mix(200,x,p),mix(170,y,p),6,'#087f76','#ffffff',1.2);
  });
  art+=T(500,160,'Methane',16,C.ink,'middle',700);
  art+=T(500,188,'A gas',14,C.teal);
  note='Methane particles move through the whole space available.';
  sub='Question 7. Particle model, not to scale.';
 }
 return scene(STATE_HEAD,STATE_DECK,art,note,sub);
}
function objectAt(name,x,y){
 if(name==='Iron nail')return line(x+28,y,x+28,y+48,'#8a949c',4)+circle(x+28,y+50,4,'#8a949c')+rect(x+16,y-6,24,8,'#8a949c','none',2);
 if(name==='Rock salt')return path(`M ${x+10} ${y+20} L ${x+28} ${y} L ${x+48} ${y+18} L ${x+40} ${y+48} L ${x+14} ${y+42} Z`,'#f7f4ef','#b08948',1.6);
 if(name==='Stone')return ellipse(x+28,y+28,22,16,'#c4b8a8','#8a7d6c',1.4);
 if(name==='Wood')return rect(x+8,y+8,40,40,'#c4924a','#8a6230',4);
 if(name==='Key')return circle(x+18,y+16,10,'none','#d38c30',2)+rect(x+26,y+12,22,6,'#d38c30','none',1)+rect(x+40,y+18,6,10,'#d38c30','none',1);
 return rect(x+6,y+16,44,18,'#d5dde2','#8a949c',2);
}
const MELT_HEAD='What happens when a solid is heated?';
const MELT_DECK='Table 7.1. Ice particles are farther apart than in water.';
export function melt(state){
 const id=state.preset,p=state.progress||0;
 let art='',note,sub;
 if(id==='three'){
  art+=T(130,92,'Ice',14,C.ink,'middle',700);
  art+=T(320,92,'Water',14,C.ink,'middle',700);
  art+=T(510,92,'Vapour',14,C.ink,'middle',700);
  art+=rect(78,108,100,100,'#eef6fb','#b7d4e4',8);
  art+=grid(96,124,3,3,28,6,'#7eb6d6',p,2);
  art+=path('M 250 140 L 262 230 L 378 230 L 390 140','none','#6a9aab',2);
  art+=path('M 258 168 L 268 226 L 372 226 L 382 168 Z','#d7eef6','none',0);
  art+=grid(286,176,3,2,22,6,'#3d8eb0',p,1.4);
  art+=rect(450,108,120,130,'#f7fbfa','#c5d5d4',8);
  [[470,130],[530,150],[490,180],[540,200]].forEach(([x,y])=>{
   art+=circle(mix(500,x,p),mix(190,y,p),5,'#087f76','#ffffff',1);
  });
  art+=T(130,268,'Farther apart',12,C.teal);
  art+=T(320,268,'Closer, and moving',12,C.teal);
  art+=T(510,268,'Farthest, and free',12,C.teal);
  note='Ice is the exception: its particles are farther apart than in water.';
  sub='Question 6. Particle model, not to scale. The particles stay water.';
 }else if(id==='melt'){
  const gap=mix(30,18,p);
  art+=T(180,100,'Ice',14,C.muted);
  art+=T(460,100,p>0.55?'Water':'Heating',14,C.teal);
  for(let row=0;row<3;row++)for(let col=0;col<3;col++){
   const x=mix(120+col*30,250+col*gap,p),y=mix(130+row*30,160+row*gap,p);
   art+=circle(x+wob(p)*2,y,6,'#7eb6d6','#ffffff',1.2);
  }
  art+=T(460,180,'0 °C',28,C.teal,'middle',700);
  art+=T(460,210,'Atmospheric pressure',12,C.muted);
  note='Ice melts at 0 °C. The particles vibrate, then leave their positions.';
  sub='Melting weakens the attractions. This is a picture, not a heating activity.';
 }else if(id==='table'){
  const rows=[['Ice','0 °C',0.2],['Urea','133 °C',0.5],['Iron','1538 °C',0.8]];
  rows.forEach(([name,temp,at],i)=>{
   const y=100+i*58;
   art+=rect(120,y,400,48,'#ffffff','#d7e4e2',10);
   art+=T(180,y+30,name,16,C.ink);
   if(p>=at)art+=T(430,y+30,temp,18,C.teal,'middle',700);
  });
  note='Ice 0 °C, urea 133 °C, iron 1538 °C, at atmospheric pressure.';
  sub='Table 7.1. These are reference values, not a heating activity to try.';
 }else{
  art+=path('M 160 130 L 180 240 L 340 240 L 360 130','none','#6a9aab',2);
  art+=path('M 176 180 L 186 236 L 334 236 L 344 180 Z','#d7eef6','none',0);
  for(let i=0;i<4;i++)art+=circle(220+i*28,210,5,'#3d8eb0','#ffffff',1);
  const fly=[[230,170],[270,160],[300,175],[250,150]];
  fly.forEach(([x,y],i)=>art+=circle(mix(260,x+(i-1)*40,p),mix(200,y-40*p,p),5,'#087f76','#ffffff',1));
  art+=arrow(380,200,470,140,C.teal);
  art+=T(500,120,'Vapour',14,C.teal);
  note='With more heating, particles move apart and can escape as vapour.';
  sub='Attractions weaken as the distance grows. The particles are still water.';
 }
 return scene(MELT_HEAD,MELT_DECK,art,note,sub);
}
