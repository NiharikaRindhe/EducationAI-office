import {C,T,rect,line,circle,ellipse,path,mix,scene} from './labArt.js';
function tumbler(x,y,w,h,water,color){
 const lip=Math.min(12,w*0.12);
 let art='';
 if(water>0){
  const wh=Math.min(h-8,water),t=(h-wh)/h;
  art+=path(`M ${x+lip*t} ${y+h-wh} L ${x+lip+1} ${y+h-2} L ${x+w-lip-1} ${y+h-2} L ${x+w-lip*t} ${y+h-wh} Z`,color,'none',0);
 }
 return art+path(`M ${x} ${y} L ${x+lip} ${y+h} L ${x+w-lip} ${y+h} L ${x+w} ${y}`,'none','#6a9aab',2.2);
}
const DEN_HEAD='What is density?';
const DEN_DECK='Sections 9.4 and 9.5. Mass in a unit volume.';
export function density(state){
 const id=state.preset,p=state.progress||0;
 let art='',note,sub;
 if(id==='pair'){
  art+=tumbler(130,145,140,115,75,'#d7eef6');
  art+=tumbler(370,145,140,115,75,'#d7eef6');
  art+=rect(165,mix(120,172,p),70,28,'#e7c48a','#b08948',6);
  art+=rect(405,mix(120,218,p),70,28,'#8d97a3','#4d5966',6);
  art+=T(200,128,'Wood',13,C.ink,'middle');
  art+=T(440,128,'Iron',13,C.ink,'middle');
  note='A wooden stick and an iron rod can be the same size.';
  sub='The iron feels much heavier. Density is not the only float factor.';
 }else if(id==='oil'){
  art+=tumbler(230,110,160,150,70,'#d7eef6');
  art+=path(`M 262 ${mix(150,145,p)} L 250 175 L 370 175 L 358 ${mix(150,145,p)} Z`,'#f6e27a','none',0);
  art+=T(480,160,'Oil',16,C.amber)+T(480,184,'Water',14,C.teal);
  note='Oil floats on water. Water is denser than this oil.';
  sub='The oil does not dissolve. Question 3, choice (ii).';
 }else if(id==='rice'){
  art+=tumbler(230,110,170,150,100,'#d7eef6');
  art+=ellipse(290,mix(200,145,p),16,7,'#e7d7a2','#b08948',1);
  art+=ellipse(340,mix(200,150,p),14,6,'#e7d7a2','#b08948',1);
  art+=ellipse(300,mix(160,230,p),8,10,'#f7f7f2','#c4b8a4',1);
  art+=ellipse(345,mix(170,236,p),8,10,'#f7f7f2','#c4b8a4',1);
  note='While rice is washed, the husk floats and the rice sinks.';
  sub='Sawdust floats on water. Sand sinks.';
 }else if(id==='metal'){
  art+=rect(160,140,90,70,'#c5ced6','#6a7580',8);
  art+=T(205,175,'Al',16,C.ink,'middle',700);
  if(p>0.35)art+=T(420,150,'27 g',18,C.ink,'middle',700)+T(420,176,'10 cm³',16,C.muted,'middle');
  if(p>0.7)art+=T(420,214,'2.7 g/cm³',18,C.teal,'middle',700);
  note='27 g in 10 cm³ is 2.7 g/cm³, or 2700 kg/m³.';
  sub='Relative density with respect to water is 2.7, with no units.';
 }else if(id==='packet'){
  art+=rect(180,120,120,150,'#f6e27a','#d38c30',10);
  art+=T(240,180,'1 L',18,C.ink,'middle',700);
  art+=T(240,208,'910 g',16,C.amber,'middle',700);
  if(p>0.5)art+=T(450,170,'0.91 g/mL',18,C.teal,'middle',700)+T(450,198,'Water: about 1 g/mL',13,C.muted,'middle');
  note='The book’s example is 1 litre of oil with a mass of 910 g.';
  sub='1 mL of water is close to 1 g, so this oil is less dense.';
 }else{
  art+=rect(150,mix(150,170,p),70,70,'#e7c48a','#b08948',8);
  art+=rect(360,200,140,mix(20,28,p),'#e7c48a','#b08948',6);
  art+=T(185,140,'Cube',13,C.muted,'middle');
  art+=T(430,180,'Flattened',13,C.muted,'middle');
  if(p>0.6)art+=T(320,120,'Same density',16,C.teal,'middle',700);
  note='Density does not depend on the shape or the size.';
  sub='It does depend on temperature and on pressure.';
 }
 return scene(DEN_HEAD,DEN_DECK,art,note,sub);
}
const BAL_HEAD='How is mass measured?';
const BAL_DECK='Activity 9.3. A digital balance and the tare button.';
function balance(read){
 return rect(170,150,300,70,'#203d42','none',10)+T(320,192,read,26,'#9dffcf','middle',700)+rect(230,230,180,18,'#8d97a3','none',4)+rect(200,248,240,16,'#d7e4e2','none',4);
}
export function balanceLab(state){
 const id=state.preset,p=state.progress||0;
 let art='',note,sub;
 if(id==='zero'){
  art+=balance(p>0.4?'0.000':'');
  note='Switch the balance on. The display should read zero.';
  sub='If it does not, press tare or reset.';
 }else if(id==='glass'){
  art+=balance(p>0.45?'has mass':'0.000');
  art+=ellipse(320,140,46,12,'#f7fbfa','#9bb0b6',2);
  note='A dry watch glass has its own mass.';
  sub='The book says to note that reading. It does not give the number.';
 }else if(id==='tare'){
  art+=balance(p>0.5?'0.000':'has mass');
  art+=ellipse(320,140,46,12,'#f7fbfa','#9bb0b6',2);
  art+=rect(470,168,70,28,'#087f76','none',8);
  art+=T(505,187,'Tare',13,'#ffffff','middle',700);
  note='Tare sets the reading back to zero with the glass in place.';
  sub='The next reading belongs to what you add.';
 }else if(id==='stone'){
  art+=balance(p>0.5?'16.400':'0.000');
  art+=ellipse(320,138,46,12,'#f7fbfa','#9bb0b6',2);
  art+=circle(320,mix(90,124,p),12,'#8d97a3','#4d5966',2);
  note='The book’s sample stone reads 16.400 g.';
  sub='After tare, that reading is the stone, not the watch glass.';
 }else if(id==='liquid'){
  art+=balance(p>0.55?'liquid':'0.000');
  art+=rect(286,118,68,40,'#d7eef6','#6a9aab',4);
  note='A liquid is weighed in a beaker after tare.';
  sub='The book does not give a sample mass for the liquid.';
 }else{
  art+=rect(80,120,220,110,'#f7fbfa','#d7e4e2',12);
  art+=rect(340,120,220,110,'#f7fbfa','#d7e4e2',12);
  art+=T(190,165,'Mass',18,C.teal,'middle',700);
  art+=T(190,195,'g or kg',14,C.ink,'middle');
  art+=T(450,165,'Weight',18,C.rose,'middle',700);
  art+=T(450,195,'newtons',14,C.ink,'middle');
  note='Mass is the quantity of matter. Weight is the Earth’s pull.';
  sub='Many balances measure weight but show grams or kilograms.';
 }
 return scene(BAL_HEAD,BAL_DECK,art,note,sub);
}
const CYL_HEAD='How is volume measured?';
const CYL_DECK='Activities 9.4 and 9.5. Choose the cylinder, then read it.';
function cylinder(x,y,w,h,level,color){
 const top=y+8+(h-16)*(1-level);
 let art=rect(x+3,top,w-6,y+h-top-2,color,'none',0);
 art+=rect(x,y,w,h,'none','#6a9aab',2);
 return art;
}
export function cylinderLab(state){
 const id=state.preset,p=state.progress||0;
 let art='',note,sub;
 if(id==='mark'){
  art+=cylinder(250,90,70,180,0.62,'#d7eef6');
  [0,1,2,3,4].forEach(i=>{art+=line(250,120+i*28,270,120+i*28,C.ink,1.4);});
  art+=T(360,130,'10 mL to 20 mL',14,C.ink);
  art+=T(360,158,'10 divisions',14,C.muted);
  if(p>0.5)art+=T(360,196,'10 ÷ 10 = 1 mL',16,C.teal,'start',700);
  note='This 100 mL cylinder reads to 1 mL.';
  sub='Count the spaces between the marks, not the marks themselves.';
 }else if(id==='pick'){
  [[120,'50 mL','Two steps'],[270,'100 mL','Best'],[430,'250 mL','Less fine']].forEach(([x,name,tag],i)=>{
   art+=cylinder(x,120,60,140,i===1?0.7:0.35,'#d7eef6');
   art+=T(x+30,108,name,13,C.ink,'middle',700);
   if(p>0.4)art+=T(x+30,280,tag,12,i===1?C.teal:C.muted,'middle',700);
  });
  note='For 70 mL in one step, choose the 100 mL cylinder.';
  sub='A 50 mL cylinder needs 50 mL, then 20 mL.';
 }else if(id==='sizes'){
  const rows=[['10 or 25 mL','0.1 mL'],['100 mL','1 mL'],['250 mL','2 mL'],['500 mL','5 mL']];
  rows.forEach(([name,step],i)=>{
   art+=rect(120,100+i*42,400,34,'#ffffff','#d7e4e2',8);
   art+=T(150,122+i*42,name,14,C.ink,'start',700);
   if(p>i*0.2)art+=T(470,122+i*42,step,14,C.teal,'middle',700);
  });
  note='The smallest division depends on the capacity.';
  sub='The book gives these four usual values.';
 }else if(id==='eye'){
  art+=cylinder(230,95,80,175,0.55,'#d7eef6');
  art+=path('M 236 168 Q 270 178 304 168','none','#6a9aab',2);
  const eyeY=mix(120,172,p);
  art+=circle(400,eyeY,8,'#ffffff',C.ink,2);
  art+=T(430,eyeY+4,p>0.75?'50 mL':'Eyes move',14,p>0.75?C.teal:C.muted,'start');
  note='Read 50 mL at the bottom of the water meniscus.';
  sub='Keep your eyes level with that bottom curve.';
 }else if(id==='colour'){
  art+=cylinder(240,95,80,175,0.5,'#e7b7c8');
  art+=path('M 246 176 Q 280 166 314 176','none','#9a4060',2);
  if(p>0.45)art+=line(246,166,330,166,C.rose,2)+T(360,170,'Read the top',14,C.rose,'start');
  note='For coloured liquids, the book says read the top.';
  sub='For water and other colourless liquids, read the bottom.';
 }else{
  art+=rect(180,110,120,170,'#e7f4fb','#6a9aab',16);
  art+=rect(196,190,88,mix(10,70,p),'#d7eef6','none',0);
  art+=T(430,150,'2 L bottle',16,C.ink,'start',700);
  art+=T(430,178,'500 mL in',14,C.muted,'start');
  if(p>0.55)art+=T(430,214,'1.5 L left',18,C.teal,'start',700);
  note='A 2 L bottle with 500 mL in it can hold 1.5 L more.';
  sub='500 mL is 0.5 L. Question 6.';
 }
 return scene(CYL_HEAD,CYL_DECK,art,note,sub);
}
const VOL_HEAD='Mass and volume give density';
const VOL_DECK='Activities 9.6 and 9.7, then the chapter questions.';
export function volumeLab(state){
 const id=state.preset,p=state.progress||0;
 let art='',note,sub;
 if(id==='book'){
  art+=rect(140,140,150,90,'#f4efe4','#d7c3a4',6);
  art+=T(215,185,'Notebook',14,C.ink,'middle',700);
  if(p>0.3)art+=T(430,140,'25 cm',16,C.ink,'start')+T(430,168,'18 cm',16,C.ink,'start')+T(430,196,'2 cm',16,C.ink,'start');
  if(p>0.65)art+=T(430,232,'900 cm³',18,C.teal,'start',700);
  note='25 cm × 18 cm × 2 cm = 900 cm³.';
  sub='Volume = length × width × height. Space occupied is volume.';
 }else if(id==='rise'){
  const level=mix(0.42,0.5,p);
  art+=cylinderRise(230,95,80,175,level);
  art+=circle(270,mix(110,220,p),14,'#8d97a3','#4d5966',2);
  art+=T(390,150,'50 mL',16,C.muted,'start');
  if(p>0.6)art+=T(390,182,'55 mL',16,C.ink,'start',700)+T(390,214,'5 cm³',18,C.teal,'start',700);
  note='The water rises from 50 mL to 55 mL.';
  sub='55 − 50 = 5 mL = 5 cm³. The stone is fully under the water.';
 }else if(id==='stone'){
  art+=rect(120,130,160,90,'#f7fbfa','#d7e4e2',10);
  art+=rect(340,130,180,90,'#f7fbfa','#d7e4e2',10);
  art+=T(200,170,'16.400 g',16,C.ink,'middle',700);
  art+=T(200,196,'mass',13,C.muted,'middle');
  art+=T(430,170,'5 cm³',16,C.ink,'middle',700);
  art+=T(430,196,'volume',13,C.muted,'middle');
  if(p>0.5)art+=T(320,270,'3.28 g/cm³',20,C.teal,'middle',700);
  note='16.400 g ÷ 5 cm³ = 3.28 g/cm³.';
  sub='Density = mass ÷ volume.';
 }else if(id==='art'){
  art+=rect(170,145,80,70,'#c5ced6','#6a7580',8);
  art+=T(430,150,'225 g',16,C.ink,'start');
  art+=T(430,178,'90 cm³',16,C.ink,'start');
  if(p>0.5)art+=T(430,214,'2.5 g/cm³',18,C.teal,'start',700);
  note='225 g in 90 cm³ is 2.5 g/cm³.';
  sub='Water is close to 1 g/mL, so this stone is denser and sinks.';
 }else if(id==='clay'){
  art+=rect(140,mix(145,165,p),70,70,'#e07a4a','#9a4030',8);
  art+=rect(360,200,150,mix(16,24,p),'#e07a4a','#9a4030',6);
  if(p>0.45)art+=T(320,120,'2 g/cm³',18,C.teal,'middle',700);
  note='120 g in 60 cm³ is 2 g/cm³.';
  sub='Flattening it does not change the density. Shape is not density.';
 }else if(id==='iron'){
  art+=rect(160,145,100,70,'#8d97a3','#4d5966',8);
  art+=T(210,185,'Iron',14,'#ffffff','middle',700);
  art+=T(430,150,'600 g',16,C.ink,'start');
  art+=T(430,178,'7.9 g/cm³',16,C.ink,'start');
  if(p>0.55)art+=T(430,216,'about 76 cm³',18,C.teal,'start',700);
  note='Volume = 600 ÷ 7.9, about 76 cm³.';
  sub='The book prints 7.9 g/cm³. Volume = mass ÷ density.';
 }else{
  const rows=[['400 g, 40 cm³','10 g/cm³'],['A: 200 g, 40 cm³','5 g/cm³'],['B: 240 g, 60 cm³','4 g/cm³']];
  rows.forEach(([name,value],i)=>{
   art+=rect(90,110+i*48,460,40,'#ffffff','#d7e4e2',8);
   art+=T(110,136+i*48,name,14,C.ink,'start');
   if(p>i*0.25)art+=T(500,136+i*48,value,15,C.teal,'end',700);
  });
  note='The 400 g object is 10 g/cm³. Object A is denser than B.';
  sub='A is 5 g/cm³ and B is 4 g/cm³.';
 }
 return scene(VOL_HEAD,VOL_DECK,art,note,sub);
}
function cylinderRise(x,y,w,h,level){
 const top=y+8+(h-16)*(1-level);
 return rect(x+3,top,w-6,y+h-top-2,'#d7eef6','none',0)+rect(x,y,w,h,'none','#6a9aab',2);
}
