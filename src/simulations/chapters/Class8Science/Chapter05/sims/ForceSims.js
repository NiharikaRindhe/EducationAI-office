import {C,T,path,rect,line,circle,ellipse,title,bottom,panel,arrow,mix,easeOut} from './labArt.js';
function ground(){return line(70,248,570,248,'#c9b89a',4);}
function boxAt(x,y){return rect(x,y,78,48,'#e7c98a','#b08948',6)+T(x+39,y+29,'Box',14,C.ink);}
export function move(state){
 const id=state.preset;
 const p=state.progress||0;
 const slow=easeOut(p);
 let art=panel(24,62,592,240)+ground();
 let note;
 if(id==='push'){
  const x=mix(270,450,slow);
  art+=circle(160,214,16,'#f3d2c4','#c49a88',1.5)+boxAt(x,200);
  art+=arrow(186,214,x-8,214)+T(160,180,'Push',13,C.teal);
  note='Your hand pushes the box. This muscular force needs contact.';
 }else if(id==='pull'){
  const x=mix(390,250,slow);
  art+=boxAt(x,200)+circle(470,214,16,'#f3d2c4','#c49a88',1.5);
  art+=line(x+78,220,448,220,'#8a6a3a',2)+arrow(x+110,196,x+8,196);
  art+=T(430,180,'Pull',13,C.teal);
  note='A rope lets you pull the box toward you. The force is still a contact force.';
 }else if(id==='lift'){
  const y=mix(200,130,slow);
  art+=boxAt(280,y)+circle(319,y-24,14,'#f3d2c4','#c49a88',1.5);
  art+=arrow(380,y+36,380,y+4)+T(420,y+24,'Lift',13,C.teal);
  note='Lifting is a pull upward. Carrying the box is the same kind of force.';
 }else if(id==='slow'){
  const x=mix(110,250,slow);
  art+=circle(x,232,18,'#d7e0e4','#607880',2)+circle(x+80,232,18,'#d7e0e4','#607880',2);
  art+=line(x,232,x+80,214,'#607880',3)+line(x+40,214,x+40,188,'#607880',3);
  art+=circle(420,200,16,'#f3d2c4','#c49a88',1.5)+arrow(400,210,x+90,210,C.rose);
  art+=T(x+40,168,p<0.85?'Moving':'Slower',12,p<0.85?C.muted:C.rose);
  art+=T(420,176,'Pull',12,C.rose);
  note='Table 5.1: that pull stops the bicycle or makes it slower.';
 }else if(id==='turn'){
  const t=p;
  const bx=(1-t)*(1-t)*120+2*(1-t)*t*250+t*t*300;
  const by=(1-t)*(1-t)*230+2*(1-t)*t*230+t*t*180;
  art+=path('M 120 230 Q 250 230 300 180','none','#d5e5e6',2);
  art+=circle(bx,by,14,'#e07a4a','#9a4030',1.5);
  if(t>0.35){
   art+=rect(330,120,14,50,'#d7c3a4','#8a6a3a',3)+arrow(360,150,bx+16,by);
   art+=T(420,150,'Sideways push',12,C.teal);
  }
  note='Hitting a moving ball can change its direction.';
 }else if(id==='shape'){
  art+=ellipse(300,190,mix(42,72,slow),mix(50,24,slow),'#f7d0dc','#c45a6a',2);
  art+=rect(mix(460,390,slow),168,28,44,'#f3d2c4','#c49a88',6)+arrow(mix(450,380,slow),190,mix(400,340,slow),190,C.rose);
  art+=T(180,150,'Pressed balloon',12,C.muted);
  note='A push can change the shape of an object, as with a balloon.';
 }else{
  art+=boxAt(280,200);
  const grow=20+slow*50;
  art+=arrow(250,230-grow,250,230,C.rose)+arrow(390,230,390,230-grow,C.teal);
  art+=T(250,160,'Weight',12,C.rose)+T(390,160,'Support',12,C.teal);
  note='A box at rest can still have forces on it. Here they balance.';
 }
 return title('How can a force move a box?','Activity 5.1 and Table 5.1. Arrows show forces, not speed.')+art+bottom(note,'The unit of force is the newton, written N.');
}
function lunch(x,y){return rect(x,y,70,28,'#d7e8f2','#6a93c0',4)+T(x+35,y+18,'Box',12,C.ink);}
export function friction(state){
 const id=state.preset;
 const left=id==='left';
 const far=id==='glass';
 const near=id==='sand';
 const p=easeOut(state.progress||0);
 const start=left?470:90;
 const end=left?150:far?450:near?180:320;
 const x=mix(start,end,p);
 const moving=(state.progress||0)<0.97;
 let art=panel(24,62,592,240);
 art+=rect(60,220,520,36,near?'#e7d7b0':far?'#e7f4fb':'#f4efe4','#d7c3a4',6);
 art+=T(320,246,near?'Rough sand':far?'Smooth glass':'Table',12,C.muted);
 art+=line(start,220,x,220,'#9fd0c8',3)+lunch(x,192);
 if(moving)art+=left?arrow(x+6,168,x-42,168):arrow(x+64,168,x+112,168);
 art+=left?arrow(x+64,188,x+112,188,C.rose):arrow(x+6,188,x-42,188,C.rose);
 art+=T(320,108,moving?'Friction points the other way':'The box has stopped',13,moving?C.rose:C.teal);
 const note=left?'Friction turns around when the box slides the other way. The box stops. It does not start back.':far?'On smoother glass the same object travels farther.':'On rougher sand friction is greater, so the box stops sooner.';
 const second=id==='right'?'Friction always points opposite the way the object is moving or trying to move.':'Same object and the same kind of push. The distance is a comparison, not a measurement.';
 return title('What makes a sliding box stop?','Activities 5.3 and 5.4. Friction is a contact force.')+art+bottom(id==='sand'||id==='glass'?note:id==='left'?note:'The box stops after sliding. Friction points opposite its motion.',second);
}
function rampArt(px,py){
 let art=path('M 70 210 L 70 140 L 180 210 Z','#f4efe4','#d7c3a4',1.5);
 art+=line(180,210,560,210,'#c9b89a',4);
 art+=T(70,124,'P',14,C.ink)+circle(px,py,12,'#e07a4a','#9a4030',1.5);
 art+=T(360,168,'A',14,C.rose)+line(360,182,360,214,C.rose,1.5);
 return art;
}
function roll(p,stopX){
 const down=Math.min(1,(p||0)/0.32);
 const along=p<=0.32?0:easeOut((p-0.32)/0.68);
 const x=down<1?mix(86,168,down):mix(180,stopX,along);
 const y=down<1?mix(156,198,down):198;
 return {x,y};
}
export function everyday(state){
 const id=state.preset;
 let art=panel(24,62,592,240);
 let note;
 const p=state.progress||0;
 if(id==='grip'){
  const x=mix(110,168,easeOut(p));
  art+=rect(80,210,240,16,'#e7e0d4','#c9b89a',4)+rect(x,168,46,42,'#d7e0e4','#607880',6);
  art+=arrow(x+46,188,x+100,188,C.rose)+T(x+80,158,'Friction gives grip',12,C.rose);
  note='We need friction to walk and to brake. On ice or a polished floor we can slip.';
 }else if(id==='drag'){
  const blunt=mix(90,190,Math.min(1,p/0.4));
  const slim=mix(280,500,easeOut(p));
  art+=ellipse(blunt,170,50,18,'#d7e8f2','#6a93c0',2)+ellipse(slim,170,28,18,'#d7e8f2','#6a93c0',2);
  art+=T(blunt,210,'Blunt shape',12,C.muted)+T(slim,210,'Smoother shape',12,C.teal);
  note='Air and water also resist motion. A smoother shape keeps moving farther.';
 }else{
  const stop=id==='before'?280:id==='after'?500:360;
  const ball=roll(p,stop);
  art+=rampArt(ball.x,ball.y);
  note=id==='before'?'A rougher path can stop the ball before A.':'A smoother path can let the ball pass A.';
  if(id==='at')note='On this path the ball stops at A.';
 }
 const second=id==='grip'||id==='drag'?'This is a comparison, not a measured stopping distance.':'Point P does not move. No distance is measured here.';
 return title('Where can friction help or get in the way?','Question 6 keeps the release point the same.')+art+bottom(note,second);
}
