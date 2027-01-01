import {C,T,path,rect,line,circle,ellipse,title,bottom,panel,arrow,mix,easeOut,esc} from './labArt.js';
function cloud(x,y,s){return ellipse(x,y,34*s,16*s,'#e7eef0','#8aa0a6',1.5)+ellipse(x-16*s,y+4,22*s,12*s,'#f7fbfa','#8aa0a6',1)+ellipse(x+18*s,y+2,20*s,12*s,'#f7fbfa','#8aa0a6',1);}
export function storm(state){
 const id=state.preset;
 const p=easeOut(state.progress||0);
 let art=panel(24,62,592,240)+line(80,250,560,250,'#c9b89a',3);
 let note,sub='A warm day by itself does not make a thunderstorm. Moisture and strong rising air are also needed.';
 if(id==='warm'){
  art+=arrow(220,240,220,mix(240,140,p),C.rose)+arrow(320,240,320,mix(240,120,p),C.rose);
  art+=arrow(120,180,200,mix(180,150,p),C.teal);
  art+=T(430,160,'Warm air rises',13,C.rose)+T(150,140,'Cooler air moves in',12,C.teal);
  note='Rising warm air leaves a low-pressure area. Cooler air from around it flows in.';
 }else if(id==='cloud'){
  art+=arrow(300,240,300,mix(240,150,p),C.rose);
  art+=cloud(300,mix(150,110,p),mix(0.4,1,p));
  art+=T(460,120,'Vapour condenses',13,C.teal);
  note='The rising air cools. Water vapour condenses into droplets and a cloud grows.';
 }else if(id==='rain'){
  art+=cloud(300,110,1);
  for(let i=0;i<5;i++)art+=circle(230+i*28,mix(140,230,p),4,'#7aa8b8');
  note='Droplets join into heavier drops and fall as rain, hail, or snow.';
  sub='Strong wind with rain is a storm. In hot humid places such as India, storms are more common.';
 }else if(id==='charge'||id==='wire'){
  art+=cloud(300,120,1.15);
  const spread=id==='wire'?mix(16,4,p):mix(0,18,p);
  art+=T(300,108-spread,'+ ice',13,C.rose)+T(300,156+spread,'− drops',13,C.teal);
  art+=T(300,230,id==='wire'?'Charges meet at once':'+ ground',13,C.ink);
  note=id==='wire'?'If air were a good conductor, the charges would not build up in this way.':'Lighter positive ice moves up. Heavier negative drops stay lower. The ground becomes positive.';
  sub=id==='wire'?'Question 6. A conductor lets charges move before a large separation can grow.':'Air normally insulates, so the separated charges can build up.';
 }else if(id==='bolt'){
  art+=cloud(220,110,1)+cloud(400,120,0.9);
  const y=mix(130,240,p);
  art+=path(`M 300 130 L 280 170 L 310 190 L 290 ${y}`,'none','#d38c30',3);
  if(p>0.8)art+=T(450,200,'One flash',13,C.amber);
  note='When the build-up is large enough, air stops insulating. Charges flow as lightning.';
  sub='Lightning can be inside a cloud, between clouds, or between a cloud and the ground.';
 }else{
  art+=cloud(300,110,1);
  art+=path('M 300 140 L 286 190 L 314 210 L 296 246','none','#d38c30',3);
  art+=circle(300,180,mix(8,36,p),'none','#d38c30',2);
  art+=T(450,180,'Air expands',13,C.rose);
  note='Lightning heats the air suddenly. The air expands and we hear thunder.';
  sub='A storm with lightning and thunder is a thunderstorm.';
 }
 return title('How does a thunderstorm grow?','Section 6.5. The picture shows the order. It is not a weather forecast.')+art+bottom(note,sub);
}
export function safety(state){
 const id=state.preset;
 const p=easeOut(state.progress||0);
 let art=panel(24,62,592,240);
 let note,sub;
 if(id==='rod'){
  art+=rect(250,150,100,90,'#f4efe4','#d7c3a4',4)+path('M 240 150 L 300 120 L 360 150 Z','#e7d7b0','#c9b89a',1.5);
  art+=line(300,90,300,150,'#8a949c',3)+line(300,150,300,250,'#8a949c',3)+line(270,250,330,250,'#8a6a3a',4);
  const y=mix(90,250,p);
  art+=circle(300,y,5,C.amber);
  art+=T(450,140,'Pointed rod',13,C.ink)+T(450,164,'Buried end',12,C.muted);
  note='The rod gives the charges an easy path into the ground.';
  sub='One end stays above the building. The other is buried deep.';
 }else if(id==='building'){
  art+=rect(200,130,180,110,'#f4efe4','#d7c3a4',6)+rect(270,180,40,60,'#d7e0e4','#607880',4);
  art+=circle(mix(120,290,p),200,12,'#f3d2c4','#c49a88',1.5);
  art+=T(290,160,'Inside',14,C.teal);
  note='A substantial building is a safer place than open ground.';
  sub='Go there if you can. Do not wait under a tree.';
 }else if(id==='car'){
  art+=rect(180,160,220,60,'#d7e0e4','#607880',10)+rect(210,140,70,28,'#e7eef0','#607880',4)+circle(220,222,16,'#203d42')+circle(340,222,16,'#203d42');
  art+=circle(280,176,10,'#f3d2c4','#c49a88',1.5);
  art+=T(290,120,'Windows closed',13,C.teal);
  note='A bus or a closed car is comparatively safer than being outside.';
  sub='The book’s statement is true: during a thunderstorm, a car is safer.';
 }else if(id==='open'){
  art+=line(80,230,560,230,'#c9b89a',3)+line(420,230,420,140,'#6a8f4e',5)+circle(420,130,16,'#8fd0b4');
  art+=circle(mix(420,180,p),210,12,'#f3d2c4','#c49a88',1.5);
  art+=T(180,160,'Move away',13,C.rose);
  note='Stay away from tall trees and open ground. Crouching there is not a shelter.';
  sub='A building or a closed car is the safer choice.';
 }else{
  art+=rect(160,170,240,60,'#d7eef6','#7aa8b8',8);
  art+=circle(mix(280,140,p),150,12,'#f3d2c4','#c49a88',1.5);
  art+=T(400,150,'Get out',14,C.rose);
  note='If you are in water, get out. Water is not a safe place in lightning.';
  sub='Also avoid an umbrella with a metal rod.';
 }
 return title('Where is a safer place in lightning?','A lightning conductor protects a building. It does not replace taking shelter.')+art+bottom(note,sub);
}
function swirl(on,p){
 let art='';
 const turns=on?[[370,128,250,128],[236,145,236,215],[250,228,370,228],[404,215,404,145]]:[[250,175,340,175],[390,175,310,175]];
 turns.forEach((a,i)=>{
  const t=Math.min(1,Math.max(0,(p*turns.length-i)));
  if(t<=0)return;
  art+=arrow(a[0],a[1],mix(a[0],a[2],t),mix(a[1],a[3],t),on?C.teal:C.muted);
 });
 return art;
}
export function cyclone(state,assets={}){
 const id=state.preset;
 const p=easeOut(state.progress||0);
 let art=panel(24,62,592,240);
 let note,sub='Warm ocean water alone does not guarantee a cyclone. This is not a forecast or a real path.';
 if(id==='ocean'){
  art+=rect(80,200,480,40,'#d7eef6','#7aa8b8',6)+T(320,224,'Warm ocean',13,C.ink);
  art+=arrow(240,190,240,mix(190,120,p),C.rose)+arrow(360,190,360,mix(190,110,p),C.rose);
  if(p>0.45)art+=ellipse(320,110,40,14,'#f7fbfa','#8aa0a6',1.5)+T(430,120,'Condenses',12,C.teal);
  note='Moist air rises. When vapour becomes rain, heat goes back into the air and it rises further.';
 }else if(id==='still'){
  art+=circle(320,180,18,'#f7fbfa','#8aa0a6',2)+T(320,184,'Low',12,C.ink);
  art+=swirl(false,p);
  note='With the spin turned off, air still moves toward the low pressure, but it does not become a cyclone.';
  sub='The book says Earth’s rotation makes the moving air spin. The real Earth has not stopped here.';
 }else if(id==='land'){
  art+=rect(80,210,200,36,'#d7eef6','#7aa8b8',4)+rect(280,210,280,36,'#e7d7b0','#d7c3a4',4);
  art+=T(160,232,'Ocean',12,C.ink)+T(400,232,'Land',12,C.ink);
  const x=mix(180,400,p);
  art+=circle(x,150,mix(36,22,p),'none',C.teal,2)+T(x,154,p<0.7?'Strong':'Weaker',12,C.ink);
  note='Over land the supply of moist air is cut off, so the cyclone gradually loses strength.';
  sub='The danger does not end. Wind, rain, and damage can continue.';
 }else{
  if(assets.cyclone){
   art+=rect(36,76,184,210,'#0f172a','#deeae8',8)+`<image href="${esc(assets.cyclone)}" x="42" y="82" width="172" height="172" preserveAspectRatio="xMidYMid meet"/>`+T(128,272,'Cyclone Baaz (NASA)',9.5,'#e2e8f0');
   art+=`<g transform="translate(88 0)">`+circle(320,175,mix(10,28,p),'#f7fbfa','#8aa0a6',2)+swirl(true,p)+T(320,179,'994 mb',11,C.ink)+(p>0.55?T(320,108,'996 mb',11,C.muted)+T(175,175,'998 mb',11,C.muted)+T(490,175,'1008 mb',11,C.muted):'')+`</g>`;
  }else{
   art+=circle(320,175,mix(10,28,p),'#f7fbfa','#8aa0a6',2);
   art+=swirl(true,p);
   art+=T(320,179,'994 mb',11,C.ink);
   if(p>0.55)art+=T(320,108,'996 mb',11,C.muted)+T(175,175,'998 mb',11,C.muted)+T(490,175,'1008 mb',11,C.muted);
  }
  note=id==='eye'?'The eye is the calm centre of lowest pressure. Around it the winds and rain are strong.':'Earth’s rotation makes the inflow spin. The centre becomes a very low-pressure area.';
  sub=id==='eye'?'A calm eye is not an all-clear. The figure’s labels include 994 mb and 1008 mb.':'High pressure is farther out. Air rushes from high pressure toward the low centre.';
 }
 return title('How can a cyclone grow?','Section 6.6. A cyclone is a spinning system of cloud, wind, and rain over warm ocean water.')+art+bottom(note,sub);
}
export function ready(state,assets={}){
 const id=state.preset;
 const p=easeOut(state.progress||0);
 let art=panel(24,62,592,240);
 let note,sub;
 if(id==='warn'){
  art+=rect(160,110,320,90,'#f7fbfa','#087f76',8);
  art+=T(320,148,'IMD warning',18,C.teal,'middle',700);
  art+=T(320,174,p>0.4?'Check official updates':'A warning can be issued',13,C.ink);
  note='Weather satellites help track a cyclone and estimate its path.';
  sub='A picture in this lesson is not an official warning.';
 }else if(id==='kit'){
  art+=rect(250,140,120,70,'#e7c98a','#b08948',6);
  art+=T(310,180,p>0.5?'Ready':'Pack',16,C.ink);
  note='In a cyclone-prone area, keep an emergency kit of essential items ready.';
  sub='Use the local official list. This picture does not replace it.';
 }else if(id==='shelter'){
  art+=rect(380,140,140,80,'#f4efe4','#087f76',6)+T(450,184,'Shelter',14,C.teal);
  art+=circle(mix(140,400,p),200,12,'#f3d2c4','#c49a88',1.5);
  note='When a warning says to move, go to a nearby designated cyclone shelter.';
  sub='Do not wait to see the storm arrive.';
 }else if(id==='surge'){
  art+=path('M 80 220 L 200 220 L 260 180 L 560 180 L 560 250 L 80 250 Z','#e7d7b0','#d7c3a4',1);
  const h=mix(0,48,p);
  art+=rect(80,220-h,180,h+30,'#7aa8b8','none',0);
  art+=T(420,140,'3–12 m',20,C.rose,'middle',700);
  note='The book says a surge can be 3–12 m high and can flood land far from the sea.';
  sub='That is a range from the textbook, not a forecast for one coast.';
 }else if(id==='amphan'){
  if(assets.cyclone){
   art+=rect(42,78,184,206,'#0f172a','#deeae8',8)+`<image href="${esc(assets.cyclone)}" x="48" y="84" width="172" height="172" preserveAspectRatio="xMidYMid meet"/>`+T(134,272,'Bay of Bengal (NASA)',9.5,'#e2e8f0');
   art+=T(410,148,'Amphan, 2020',22,C.ink,'middle',700);
   art+=T(410,188,p>0.4?'Peak wind 270 km/h':'One textbook example',18,C.teal,'middle',700);
  }else{
   art+=T(320,140,'Amphan, 2020',22,C.ink,'middle',700);
   art+=T(320,180,p>0.4?'Peak wind 270 km/h':'One textbook example',18,C.teal,'middle',700);
  }
  note='The book gives Amphan’s peak wind as 270 km/h.';
  sub='It is one example. Other cyclones are not invented here.';
 }else{
  art+=circle(250,170,mix(10,30,p),'#f7fbfa','#8aa0a6',2)+T(250,174,'Calm',12,C.ink);
  art+=arrow(360,150,470,130,C.rose)+arrow(380,190,500,210,C.rose);
  art+=T(470,168,'Strong winds',13,C.rose);
  note='The eye is calm. The region around it still has strong winds and heavy rain.';
  sub='A calm spell is not the end of the cyclone.';
 }
 return title('How do people reduce the harm?','Wind, rain, surge, and flooding can block roads, power, crops, and drinking water.')+art+bottom(note,sub);
}
export function watch(state){
 const id=state.preset;
 const p=easeOut(state.progress||0);
 let art=panel(24,62,592,240);
 let note,sub;
 if(id==='chart'||id==='wind'){
  art+=line(120,250,120,110,'#8aa0a6',2)+line(120,250,520,250,'#8aa0a6',2);
  art+=T(90,130,'High',11,C.muted)+T(90,240,'Low',11,C.muted);
  const pts=[];
  for(let i=0;i<=8;i++){
   const t=i/8;
   if(t>p)break;
   pts.push([140+i*42,140+t*90]);
  }
  if(pts.length>1)art+=path('M '+pts.map(a=>a.join(' ')).join(' L '),'none',C.teal,2.5);
  art+=T(320,100,id==='wind'?'Made-up: pressure falls, wind rises':'Made-up pressure line',13,C.ink);
  note='A falling line can mean pressure is dropping. This line is made up for practice.';
  sub='It is not a real warning and it does not name a real storm.';
 }else if(id==='names'){
  const rows=[['Kalboishakhi','West Bengal, Bihar, Jharkhand'],['Bordoisila','Assam'],['Mango showers','Kerala, Karnataka, Tamil Nadu']];
  rows.forEach((row,i)=>{
   if(p<i*0.25)return;
   art+=T(200,130+i*40,row[0],15,C.teal,'start',700)+T(200,148+i*40,row[1],12,C.muted,'start');
  });
  note='These are local thunderstorm names from the book, before the monsoon.';
  sub='In Karnataka they also help coffee plants. They are not cyclone names.';
 }else{
  art+=rect(70,120,220,100,'#f7fbfa','#087f76',8)+rect(340,120,220,100,'#f8ece4','#c45a4a',8);
  art+=T(180,160,'Already measured',14,C.teal)+T(180,188,'What was recorded',12,C.muted);
  art+=T(450,160,'A warning',14,C.rose)+T(450,188,'What may happen',12,C.muted);
  note='A measurement is a record. A warning is guidance to prepare.';
  sub='Official monitoring helps people act. It does not guarantee the future.';
 }
 return title('How do reports help people prepare?','The India Meteorological Department monitors cyclones and thunderstorms.')+art+bottom(note,sub);
}
