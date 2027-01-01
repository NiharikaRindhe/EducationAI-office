import {C,T,path,rect,line,circle,title,bottom,panel,arrow,mix,easeOut} from './labArt.js';
function spring(extra){
 let art=line(250,96,390,96,'#8a949c',3)+line(320,96,320,118,'#607880',2);
 let y=118;
 const h=12+extra;
 for(let i=0;i<5;i++){
  art+=path(`M 320 ${y} q 18 ${h/2} 0 ${h}`,'none','#607880',2);
  y+=h;
 }
 art+=line(320,y,320,y+14,'#607880',2);
 return {art,hook:y+14};
}
export function stretch(state){
 const id=state.preset;
 const extra=(id==='pencil'?2:id==='tiffin'?8:id==='stone'?5:0)*(state.progress||0);
 const drawn=spring(extra);
 let art=panel(24,62,592,240)+drawn.art;
 const name=id==='pencil'?'Pencil box':id==='tiffin'?'Tiffin box':id==='stone'?'Small stone':'';
 if(name){
  art+=rect(286,drawn.hook,68,28,'#e7c98a','#b08948',4)+T(320,drawn.hook+18,name,11,C.ink);
 }
 const note=name?'This object stretches the spring by its own amount. The lengths are a comparison, not newton readings.':'With nothing hanging, use this spring as the starting length.';
 return title('Does every object stretch a spring the same?','Activity 5.9. The Earth pulls each object with its own force.')+art+bottom(note,'A greater weight stretches the same spring more. These three are not ranked by a measurement.');
}
function balance(pointer,showSmall){
 let art=rect(250,88,36,150,'#f7fbfa','#607880',6)+line(286,100,286,220,'#607880',2);
 if(showSmall){
  for(let i=0;i<=5;i++){
   const y=150+i*14;
   art+=line(286,y,i%5===0?306:298,y,'#203d42',i%5===0?2:1);
  }
  art+=T(330,164,'0',12,C.ink,'start')+T(330,234,'1 N',12,C.ink,'start');
  art+=T(430,190,'5 small gaps',12,C.teal,'start');
 }else{
  for(let n=0;n<=10;n++){
   const y=100+n*12;
   art+=line(286,y,n%2===0?308:298,y,'#203d42',n%2===0?1.8:1);
   if(n%2===0)art+=T(318,y+4,String(n),11,C.ink,'start');
  }
  if(pointer!==null){
   const y=100+pointer*12;
   art+=line(250,y,300,y,C.teal,2.4)+circle(242,y,5,C.teal);
  }
 }
 art+=path('M 268 238 q 0 16 0 24','none','#607880',2)+circle(268,268,6,'#d7e0e4','#607880',1.5);
 return art;
}
export function scale(state){
 const id=state.preset;
 let art=panel(24,62,592,240);
 let note='This spring balance in the textbook measures from 0 to 10 N.';
 let sub;
 const p=state.progress||0;
 if(id==='mark'){
  art+=balance(null,true);
  art+=circle(300,mix(150,220,p),5,C.teal);
  note='Between 0 and 1 N there are 5 small gaps. 1 N ÷ 5 = 0.2 N.';
  sub='0.2 N is the smallest value this pictured balance can read.';
 }else if(id==='read'){
  art+=balance(mix(0,4,easeOut(p)),false);
  art+=T(470,160,'Pointer on 4 N',13,C.teal);
  note='Read the mark where the pointer settles. 4 N here is only an example of counting.';
  sub='Table 5.2 leaves the object weights blank. Do not treat 4 N as one of those objects.';
 }else if(id==='heavy'){
  art+=balance(Math.min(10,mix(0,10,easeOut(p))),false);
  if(p>0.72)art+=rect(400,120,150,70,'#f8ece4','#c45a4a',8)+T(475,150,'Too heavy',14,C.rose)+T(475,170,'No reading past 10 N',11,C.rose);
  note='An object heavier than the maximum can damage the spring balance.';
  sub='Do not hang it, and do not guess a number beyond the scale.';
 }else{
  art+=balance(mix(0,10,p),false)+T(430,160,'0 to 10 N',16,C.teal);
  sub='The moving pointer is showing the scale, not one object’s weight.';
 }
 return title('How do we measure weight?','Activities 5.10 to 5.12. Weight is a force, so its unit is N.')+art+bottom(note,sub);
}
const WORLDS={
 earth:['Earth','10 N',10],
 moon:['Moon','1.6 N',1.6],
 mars:['Mars','3.8 N',3.8],
 venus:['Venus','9 N',9],
 jupiter:['Jupiter','25.4 N',25.4]
};
export function worlds(state){
 const id=state.preset;
 let art=panel(24,62,592,240);
 if(id==='words'){
  art+=rect(80,110,200,80,'#f4efe4','#d7c3a4',8)+T(180,145,'Wheat bag',14,C.ink)+T(180,168,'10 kg',16,C.teal);
  art+=T(430,140,'Mass, not weight',14,C.ink)+T(430,164,'Weight would be in N',12,C.muted);
  return title('Why is “10 kg” not a weight?','Mass is the amount of matter. Its units are g and kg.')+art+bottom('Saying the bag weighs 10 kg is everyday language.','In science that 10 kg is its mass. Weight is measured in newtons.');
 }
 const row=WORLDS[id];
 art+=rect(70,120,90,70,'#e7eef0','#607880',8)+T(115,152,'1 kg',16,C.ink)+T(115,174,'same mass',11,C.muted);
 art+=T(320,130,row[0],18,C.ink,'middle',700)+T(320,168,row[1],28,C.teal,'middle',700);
 art+=rect(250,200,Math.max(8,row[2]/25.4*220*(state.progress||0)),16,'#8fd0b4','none',4);
 art+=T(320,240,'Textbook rounded weight',12,C.muted);
 const moon=id==='moon'?'The question also says the Moon weight is one-sixth of the Earth weight. The table rounds it to 1.6 N.':'The mass stays 1 kg in every column of the table.';
 return title('Why can weight change while mass stays the same?','Page 75 table for the same 1 kg object.')+art+bottom(`${row[0]}: mass 1 kg, weight ${row[1]}.`,moon);
}
function water(y){return rect(80,y,480,250-y,'#d7eef6','none',0);}
export function upthrust(state){
 const id=state.preset;
 let art=panel(24,62,592,240);
 art+=rect(70,100,500,160,'#e7f4fb','#7aa8b8',8);
 const sink=id==='sink';
 const p=easeOut(state.progress||0);
 const bottleY=id==='push'?mix(112,168,p):id==='release'?mix(200,112,p):mix(70,112,p);
 art+=water(150);
 if(sink){
  const sy=mix(120,214,p);
  art+=circle(300,sy,16,'#8a939c','#4d5a62',2)+T(360,sy+6,'Stone',13,C.ink);
  art+=arrow(250,180,250,214,C.rose)+T(220,176,'Weight',12,C.rose);
 }else{
  art+=rect(270,bottleY,50,62,'#f4f7f2','#7d9194',8)+rect(282,bottleY-8,26,10,'#d7dee2','#8a949c',2);
  art+=T(360,bottleY+30,'Bottle',13,C.ink);
  if(id==='push'||id==='release')art+=arrow(230,bottleY+40,230,bottleY+8)+T(180,bottleY+20,'Upthrust',12,C.teal);
 }
 const note=id==='push'?'Push the closed bottle under the water. You feel an upward push.':id==='release'?'Let go. The bottle bounces back to the surface.':id==='sink'?'If the Earth’s pull is greater than the upward push, the object sinks.':'A closed empty bottle floats. Water pushes up on it.';
 return title('Why does the bottle come back up?','Activity 5.13. This upward push is upthrust, or buoyant force.')+art+bottom(note,'All liquids can push upward on an object in them.');
}
export function floaters(state){
 const id=state.preset;
 const p=easeOut(state.progress||0);
 let art=panel(24,62,592,240)+rect(70,150,500,100,'#d7eef6','#7aa8b8',8);
 let note='A coin sinks. A bigger wooden block can still float. Size alone does not decide.';
 if(id==='coin'){
  const y=mix(110,238,p);
  art+=circle(300,y,12,'#d08a4a','#8a5a20',1.5)+T(360,y+6,'Coin',13,C.ink);
 }else if(id==='wood'){
  const y=mix(80,142,p);
  art+=rect(250,y,100,36,'#e7c98a','#b08948',4)+T(300,y+22,'Wood',13,C.ink);
  note='Part of the wood is under the water and part is above. It floats.';
 }else if(id==='three'){
  const depths=[['High',112],['Deeper',132],['Deepest',152]];
  depths.forEach((item,i)=>{
   const x=150+i*130;
   const y=mix(80,item[1],p);
   art+=rect(x,y,70,36,'#e7e0d4','#8a949c',4)+T(x+35,y+22,item[0],14,C.ink);
  });
  note='Same size and shape. In the same water, the one that sits deeper has the greater weight.';
 }else{
  art+=rect(250,mix(90,140,p),80,40,'#e7c98a','#b08948',4);
  art+=path(`M 150 150 Q 220 ${mix(148,128,p)} 300 150`,'none','#7aa8b8',2)+T(180,118,'Water pushed aside',12,C.teal);
  note='The upward force equals the weight of the water the object pushes aside.';
 }
 const sub=id==='arch'?'If that water weighs less than the object, the object sinks. If they match, it floats.':'A coin can sink while a larger wooden block floats.';
 return title('Why do some things float?','Section 5.6 and Archimedes’ principle. Density comes in a later chapter.')+art+bottom(note,id==='coin'?'The Earth’s pull on the coin is greater than the upward push.':sub);
}
