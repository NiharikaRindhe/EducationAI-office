import {C,T,path,rect,line,circle,ellipse,title,bottom,panel,arrow,mix,easeOut,easeIn} from './labArt.js';
function ring(y){return ellipse(320,y,54,16,'#d7e0e4','#607880',2);}
export function magnets(state){
 const id=state.preset;
 const unlike=id==='unlike';
 const both=id==='both';
 const rest=unlike?198:id==='push'?164:128;
 const upper=mix(96,rest,easeOut(state.progress||0));
 const face=unlike?'S facing N':both?'S facing S':'N facing N';
 let art=panel(24,62,592,240);
 art+=rect(250,230,140,16,'#e7d7b0','#c9b89a',4);
 art+=line(320,96,320,230,'#8a6a3a',4);
 art+=ring(214)+ring(upper);
 art+=T(430,150,face,14,unlike?C.rose:C.teal,'start');
 art+=T(430,172,unlike?'Unlike poles':'Like poles',12,C.muted,'start');
 if(id==='push')art+=arrow(210,110,210,156,C.rose)+T(180,100,'Push',12,C.rose);
 const note=unlike?'Unlike poles attract, so the upper ring does not stay floating.':id==='push'?'A gentle push down meets a push back. The rings are still not touching.':both?'Reverse both rings and like poles still face. The upper ring still floats.':'Like poles face each other. The upper ring floats without touching.';
 return title('Can magnets push without touching?','Activity 5.5. Magnetic force is a non-contact force.')+art+bottom(note,'The gap is not a measurement. No pole is given a number.');
}
export function charge(state){
 const id=state.preset;
 let art=panel(24,62,592,240);
 let note='Before rubbing, the paper stays where it is.';
 const p=easeOut(state.progress||0);
 if(id==='before'||id==='rubbed'){
  const scaleX=mix(160,250,p);
  art+=rect(scaleX,120,16,90,'#f4efe4','#d7c3a4',3)+T(scaleX+8,108,id==='rubbed'?'Rubbed scale':'Scale',12,C.ink);
  const lift=id==='rubbed';
  for(let i=0;i<4;i++){
   const y=lift?mix(210,150,p):210;
   art+=rect(300+i*28,y,16,12,'#f7f4ea','#c9b89a',2);
  }
  art+=T(360,lift?mix(242,184,p):242,lift?'Paper moves toward the scale':'Paper stays',12,lift?C.teal:C.muted);
  if(lift)note='Rub the scale with polythene. Do not touch the rubbed part or the paper.';
 }else if(id==='apart'){
  const left=mix(290,220,p),right=mix(350,420,p);
  art+=ellipse(left,170,36,46,'#f7d0dc','#c45a6a',2)+ellipse(right,170,36,46,'#f7d0dc','#c45a6a',2);
  art+=line(left,120,left,90,'#8a6a3a',2)+line(right,120,right,90,'#8a6a3a',2);
  art+=arrow(left+8,170,left-36,170,C.rose)+arrow(right-8,170,right+36,170,C.rose);
  art+=T(320,140,'Move apart',12,C.rose);
  note='Both balloons were rubbed with the same woollen cloth. Like charges repel.';
 }else{
  const wool=mix(470,360,p);
  art+=ellipse(220,180,36,46,'#f7d0dc','#c45a6a',2)+rect(wool,150,70,50,'#efe4d4','#c9b89a',6);
  art+=T(wool+35,178,'Wool',13,C.ink)+arrow(wool,176,wool-40,176);
  art+=T(320,130,'Move closer',12,C.teal);
  note='The cloth and the balloon carry unlike charges, so they attract.';
 }
 return title('What can a rubbed object do?','Activities 5.6 and 5.7. The picture does not name which charge is positive.')+art+bottom(note,'Electrostatic force can act without the objects touching.');
}
export function scope(state){
 const id=state.preset;
 const apart=id==='near';
 const p=state.progress||0;
 let art=panel(24,62,592,240);
 art+=rect(230,150,160,100,'#e7f4fb','#7aa8b8',8)+rect(214,138,192,16,'#d7e0e4','#607880',4);
 art+=rect(300,118,20,24,'#e7d7b0','#c9b89a',3);
 art+=line(310,118,310,176,'#b87333',2);
 const spread=id==='away'?mix(28,6,easeOut(p)):apart?mix(6,28,easeOut(p)):6;
 art+=line(310,176,310-spread,214,'#c0c6ca',2)+line(310,176,310+spread,214,'#c0c6ca',2);
 art+=T(250,272,'Jar',12,C.muted)+T(400,272,'Foil leaves',12,C.muted);
 if(apart){
  art+=rect(mix(520,430,easeOut(p)),100,14,70,'#f4efe4','#d7c3a4',3)+T(470,140,'Charged',12,C.teal);
 }else if(id==='away'){
  art+=rect(mix(430,540,easeOut(p)),100,14,70,'#f4efe4','#d7c3a4',3)+T(470,170,'Moving away',12,C.muted);
 }
 const note=apart?'The foil leaves move apart. That shows a charge is nearby.':id==='away'?'Take the charged object away and the leaves come back together.':'Nothing charged is near the jar, so the leaves hang together.';
 return title('How can we tell something is charged?','Fig. 5.18 uses a jar, a straw, copper wire, and aluminium foil.')+art+bottom(note,'The leaves are a sign of charge, not a measured amount.');
}
function ball(x,y){return circle(x,y,16,'#e07a4a','#9a4030',1.5);}
export function gravity(state){
 const id=state.preset;
 const p=state.progress||0;
 const y=id==='up'?mix(230,130,easeOut(p)):id==='top'?mix(150,96,easeOut(p)):id==='down'?mix(96,220,easeIn(p)):id==='none'?160:mix(110,230,easeIn(p));
 let art=panel(24,62,592,240)+line(80,260,560,260,'#c9b89a',4);
 art+=ball(300,y);
 if(id==='none'){
  art+=circle(mix(300,430,easeOut(p)),140,14,'#f3d2c4','#c49a88',1.5)+T(430,120,'Hand lets go',12,C.muted);
 }else art+=arrow(360,y-8,360,y+36,C.rose)+T(400,y+20,'Gravity',12,C.rose);
 if(id==='up')art+=T(220,y,'Slower',12,C.muted);
 if(id==='down')art+=T(210,y,'Faster',12,C.teal);
 if(id==='drop')art+=path('M 300 100 L 300 200','none','#9fd0c8',2)+T(250,140,'Straight down',12,C.muted);
 if(id==='top')art+=T(190,Math.max(128,y+40),'Stops for a moment',12,C.ink);
 const note=id==='none'?'This scene is imaginary. A ball left at rest would stay there. The real Earth would not stay the same.':id==='top'?'At the highest point the ball is still pulled downward.':'A harder throw still comes back down. Gravity is always a pull toward Earth.';
 const first=id==='up'?'While going up, the speed decreases. Gravity still points down.':id==='down'?'While coming down, the speed increases. Gravity still points down.':id==='drop'?'A dropped object falls straight down.':note;
 return title('Why does a ball come back down?','Activity 5.8. Gravity is a non-contact force, and it only attracts.')+art+bottom(id==='none'?note:first,id==='none'?'Do not treat this as a real experiment.':'Throwing it harder does not stop the Earth pulling it.');
}
