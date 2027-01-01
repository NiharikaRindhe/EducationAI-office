import {C,T,rect,line,circle,ellipse,path,arrow,mix,scene} from './labArt.js';
function bowl(x,y,w,h,water,color){
 const lip=Math.min(16,w*0.12);
 let art=path(`M ${x} ${y} L ${x+lip} ${y+h} L ${x+w-lip} ${y+h} L ${x+w} ${y}`,'none','#6a9aab',2.2);
 if(water>0){
  const wh=Math.min(h-8,water),t=(h-wh)/h;
  art=path(`M ${x+lip*t} ${y+h-wh} L ${x+lip+1} ${y+h-2} L ${x+w-lip-1} ${y+h-2} L ${x+w-lip*t} ${y+h-wh} Z`,color,'none',0)+art;
 }
 return art;
}
const POUR_HEAD='Can water change shape and keep its volume?';
const POUR_DECK='Activity 7.4. The same water is poured without spilling.';
export function pour(state){
 const id=state.preset,p=state.progress||0;
 let art='',note,sub;
 if(id==='a'||id==='b'||id==='c'){
  const fillA=id==='a'?mix(10,120,p):0;
  const fillB=id==='b'?mix(8,52,p):0;
  const fillC=id==='c'?mix(8,78,p):0;
  art+=bowl(70,110,80,150,fillA,'#d7eef6');
  art+=bowl(230,168,170,92,fillB,'#d7eef6');
  art+=bowl(450,130,120,130,fillC,'#d7eef6');
  art+=T(110,96,'A',14,C.ink,'middle',700);
  art+=T(315,150,'B',14,C.ink,'middle',700);
  art+=T(510,112,'C',14,C.ink,'middle',700);
  const show=id==='a'?110:id==='b'?315:510;
  if(p>0.45)art+=T(show,278,'200 mL',14,C.teal,'middle',700);
  note=id==='a'?'Container A is filled to the 200 mL mark.':id==='b'?'In B the shape and the height change. The volume is still 200 mL.':'In C the shape changes again. The volume is still 200 mL.';
  sub='A liquid has no fixed shape and a definite volume.';
 }else if(id==='stick'){
  art+=bowl(120,120,90,140,30,'#d7eef6');
  art+=circle(168,150,5,'#d7eef6','#6a9aab',1);
  art+=T(165,138,'Stuck',12,C.rose);
  art+=bowl(340,150,180,100,46,'#d7eef6');
  art+=T(430,268,'A little under 200 mL',14,C.rose);
  note='Water that sticks to the walls is missing from the next container.';
  sub='Activity 7.4. A clean, dry container avoids that loss.';
 }else if(id==='finger'){
  const down=p<0.5?mix(0,36,p/0.5):mix(36,0,(p-0.5)/0.5);
  art+=rect(120,150,90,70,'#c4924a','#8a6230',6);
  art+=rect(150,90+down*0.2,16,40,'#f3d2c4','#c49a88',6);
  art+=T(165,250,'Solid',13,C.ink);
  art+=bowl(360,130,160,110,70,'#d7eef6');
  art+=rect(430,80+down,16,50,'#f3d2c4','#c49a88',6);
  art+=T(440,268,p>0.7?'Water closes again':'Finger in the water',13,C.teal);
  note='A finger can move through water. The water closes when it leaves.';
  sub='You cannot do that to a solid without breaking the solid.';
 }else{
  art+=bowl(120,120,90,140,90,'#f7f4ef');
  art+=ellipse(mix(250,420,p),230,mix(10,70,p),mix(4,16,p),'#f4efe2','#d7c3a4',1.4);
  art+=T(165,100,'Tumbler',13,C.ink);
  art+=T(430,200,'Milk spreads',14,C.teal);
  note='Spilled milk flows and spreads. The tumbler keeps its shape.';
  sub='Question 5. A liquid has no fixed shape. A solid does.';
 }
 return scene(POUR_HEAD,POUR_DECK,art,note,sub);
}
const BOIL_HEAD='Why can a puddle dry without boiling?';
const BOIL_DECK='Section 7.2.2. Evaporation and boiling are not the same.';
export function vapour(state){
 const id=state.preset,p=state.progress||0;
 let art='',note,sub;
 if(id==='surface'){
  art+=bowl(200,120,200,130,80,'#d7eef6');
  for(let i=0;i<4;i++)art+=circle(mix(280+i*20,250+i*30,p),mix(160,110-i*4,p),4,'#087f76','#ffffff',1);
  art+=T(500,150,'Surface only',14,C.teal);
  art+=T(500,176,'Slow',14,C.ink);
  note='Below the boiling point, vapour leaves slowly, and only at the surface.';
  sub='That slower process is evaporation.';
 }else if(id==='boil'){
  art+=bowl(200,110,200,145,100,'#d7eef6');
  for(let i=0;i<5;i++){
   const y=mix(230,150-i*8,p);
   art+=circle(250+i*28,y,4+i%2,'#ffffff','#6a9aab',1.3);
  }
  art+=T(500,140,'Surface and inside',13,C.teal);
  art+=T(500,166,'Fast',14,C.ink);
  note='At the boiling point, vapour forms fast, inside the liquid as well.';
  sub='You see that as bubbles. Boiling is at atmospheric pressure.';
 }else{
  art+=ellipse(320,210,mix(120,40,p),mix(18,6,p),'#d7eef6','#6a9aab',1.5);
  for(let i=0;i<3;i++)art+=circle(260+i*50,mix(190,120,p),4,'#087f76','#ffffff',1);
  art+=T(320,120,'Any temperature',14,C.teal);
  note='Spilled water can disappear without reaching its boiling point.';
  sub='Evaporation from the surface does not need the water to boil.';
 }
 return scene(BOIL_HEAD,BOIL_DECK,art,note,sub);
}
function jar(x,y,w,h,flip){
 const d=flip?`M ${x} ${y+h} L ${x+8} ${y} L ${x+w-8} ${y} L ${x+w} ${y+h}`:`M ${x} ${y} L ${x+8} ${y+h} L ${x+w-8} ${y+h} L ${x+w} ${y}`;
 return path(d,'none','#6a9aab',2.2);
}
const GAS_HEAD='Will the smoke stay in the lower jar?';
const GAS_DECK='Activities 7.5 and 7.9. Pictures only. Do not burn or inhale anything.';
export function jars(state){
 const id=state.preset,p=state.progress||0;
 let art='',note,sub;
 if(id==='plate'||id==='both'){
  art+=jar(250,175,140,90,false);
  art+=jar(250,78,140,90,true);
  art+=rect(id==='both'?mix(236,420,p):236,168,140,8,'#c4b48a','#8a6a3a',2);
  const lower=[[280,200],[310,220],[340,205],[300,235],[350,230]];
  const upper=[[290,120],[330,110],[360,140],[300,145]];
  lower.forEach(([x,y],i)=>art+=circle(x+Math.sin(p*6+i)*4,y,4,'#8a949c','#ffffff',1));
  if(id==='both')upper.forEach(([x,y])=>art+=circle(mix(320,x,p),mix(210,y,p),4,'#8a949c','#ffffff',1));
  art+=T(200,230,'A',16,C.ink,'middle',700);
  art+=T(200,120,'B',16,C.ink,'middle',700);
  note=id==='plate'?'The glass plate keeps the smoke inside Gas Jar A.':'Take the plate away, and the smoke fills Gas Jar B as well.';
  sub=id==='plate'?'Activity 7.5. A real incense stick needs care. This is a picture.':'A gas has no fixed volume, and it takes the shape of the jars.';
 }else if(id==='smoke'){
  art+=circle(250,180,16,'#b7b1a8','#8a949c',1.5);
  art+=T(250,220,'Smoke speck',13,C.ink);
  [[300,150],[340,170],[310,200],[360,140]].forEach(([x,y])=>{
   art+=circle(mix(x+20,x,p),mix(y+10,y,p),5,'#087f76','#ffffff',1);
   art+=arrow(x+16,y,270,178,C.teal);
  });
  art+=T(470,150,'Gas particles',14,C.teal);
  art+=T(470,174,'Too small to see',12,C.muted);
  note='Smoke specks are suspended in air. They are not the gas itself.';
  sub='Invisible gas particles keep hitting them, so the motion can be seen.';
 }else if(id==='iodine'){
  art+=jar(230,110,160,150,false);
  art+=rect(250,mix(200,130,p),120,mix(20,90,p),'#e6d4f2','none',8);
  art+=T(500,160,'Iodine',16,C.ink,'middle',700);
  art+=T(500,186,'vapour',14,C.ink);
  note='Iodine vapour spreads through the closed jar on its own.';
  sub='Picture only. Iodine vapour can irritate.';
 }else if(id==='near'||id==='room'){
  art+=rect(70,100,500,160,'#f7fbfa','#d7e4e2',12);
  art+=line(120,230,120,180,'#c4924a',3)+circle(120,174,5,'#d38c30');
  art+=T(120,250,'Incense',12,C.ink);
  const far=id==='room';
  const dots=far?[[160,180],[220,150],[300,170],[380,140],[460,180],[240,210],[400,200]]:[[150,190],[175,170],[160,210]];
  dots.forEach(([x,y])=>art+=circle(mix(120,x,p),mix(180,y,p),4,'#c45a8a','#ffffff',1));
  art+=T(500,130,far?'Far side':'Near',14,C.teal);
  note=far?'Soon the fragrance is noticeable across the room.':'At first the fragrance is only around the incense stick.';
  sub='Activity 7.9. Air particles hit the fragrance particles and spread them.';
 }else{
  art+=rect(80,110,220,120,'#ffffff','#087f76',10);
  art+=T(190,155,'Particles spread',15,C.teal,'middle',700);
  art+=T(190,180,'That is the smell',13,C.ink);
  art+=rect(340,110,220,120,'#ffffff','#c45a4a',10);
  art+=line(370,145,530,195,'#c45a4a',3)+line(530,145,370,195,'#c45a4a',3);
  art+=T(450,175,'Energy released',14,C.rose);
  art+=T(450,198,'as a smell',14,C.rose);
  note='Heating lets camphor particles spread. The smell is those particles.';
  sub='Question 2(vi). The added energy is not released as a smell.';
 }
 return scene(GAS_HEAD,GAS_DECK,art,note,sub);
}
function syringe(x,pistonY,kind){
 let art=rect(x,108,70,150,'#f4f7f2','#7aa8b8',8);
 art+=rect(x+24,pistonY-36,22,36,'#d7e0e4','#607880',3);
 art+=rect(x+8,pistonY,54,12,'#9bb0b6','#607880',2);
 if(kind==='water')art+=rect(x+6,pistonY+14,58,150-(pistonY-108)-20,'#d7eef6','none',0);
 return art;
}
const SYR_HEAD='Why does air compress more easily than water?';
const SYR_DECK='Activity 7.6. A syringe with no needle.';
export function syringeScene(state){
 const id=state.preset,p=state.progress||0;
 let art='',note,sub;
 const sealed=id!=='open';
 if(sealed)art+=ellipse(320,268,26,12,'#f3d2c4','#c49a88',1.4);
 if(id==='air'){
  const y=mix(118,176,p);
  art+=syringe(285,y,'air');
  for(let i=0;i<6;i++){
   const col=i%3,row=Math.floor(i/3);
   const gy=mix(148+i*14,y+22+row*18,p);
   art+=circle(302+col*18,gy,5,'#087f76','#ffffff',1);
  }
  note='Pushing the plunger brings the air particles closer. The volume falls.';
  sub='Your thumb blocks the end. The spaces between particles get smaller.';
 }else if(id==='back'){
  const y=mix(176,118,p);
  art+=syringe(285,y,'air');
  for(let i=0;i<6;i++)art+=circle(305+(i%3)*16,mix(200,140+i*14,p),5,'#087f76','#ffffff',1);
  note='Stop pushing, and the particles spread. The plunger moves back.';
  sub='The amount of air inside has not changed.';
 }else if(id==='water'){
  const y=mix(118,124,p);
  art+=syringe(285,y,'water');
  art+=T(470,160,'Same push',14,C.ink);
  art+=T(470,190,'Volume hardly',14,C.ink);
  art+=T(470,214,'changes',14,C.teal);
  note='Water is practically incompressible at an ordinary push.';
  sub='Its particles are already close, with little space to spare.';
 }else{
  const y=mix(118,190,p);
  art+=syringe(285,y,'air');
  for(let i=0;i<5;i++)art+=circle(mix(320,300+(i-2)*18,p),mix(200,290+i*6,p),5,'#087f76','#ffffff',1);
  art+=T(470,170,'Thumb off',14,C.rose);
  note='With the end open, the air leaves instead of being compressed.';
  sub='The thumb is what kept the air inside.';
 }
 art+=T(180,140,'No needle',13,C.muted);
 return scene(SYR_HEAD,SYR_DECK,art,note,sub);
}
