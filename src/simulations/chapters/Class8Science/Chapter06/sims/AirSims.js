import {C,T,path,rect,line,circle,ellipse,title,bottom,panel,arrow,mix,easeOut} from './labArt.js';
function sheet(x,y,w,h,folded){
 return rect(x,y,w,h,folded?'#efe4d4':'#f7f4ea','#c9b89a',4)+(folded?line(x+w/2,y,x+w/2,y+h,'#c9b89a',1):'');
}
export function air(state){
 const id=state.preset;
 const p=easeOut(state.progress||0);
 let art=panel(24,62,592,240);
 let note,sub;
 if(id==='folded'||id==='open'){
  const wide=id==='open';
  const w=wide?mix(70,220,p):78;
  const lift=wide?mix(0,10,p):mix(0,36,p);
  art+=ellipse(320,210-lift,34,12,'#f4efe4','#d7c3a4',2)+line(320,198-lift,320,120,'#8a6a3a',3);
  art+=sheet(320-w/2,168-lift,w,28,!wide);
  art+=arrow(320,112,320,78,C.teal)+T(380,96,'Lift',13,C.teal);
  note=wide?'The unfolded sheet needs more effort. Its weight has not changed.':'The folded sheet covers less area, so the plate is easier to lift.';
  sub='Both sheets are about 70 cm by 56 cm. This is not full air pressure times area.';
 }else if(id==='smooth'||id==='rough'||id==='release'){
  const rough=id==='rough';
  const off=id==='release'?mix(0,36,p):rough?mix(0,28,p):0;
  art+=rect(160,150,220,70,rough?'#e7d7b0':'#f7fbfa',rough?'#c9b89a':'#d5e5e6',6);
  art+=ellipse(270,150-off,34,16,'#f7d0dc','#c45a6a',2)+line(270,134-off,270,96,'#c45a6a',3);
  if(id==='release'&&p>0.35)art+=arrow(300,140,360,120,C.muted)+T(400,124,'Air enters',12,C.muted);
  art+=T(270,248,rough?'Rough surface':'Smooth surface',13,C.ink);
  note=id==='release'?'When air gets back in, the inside and outside pressures match and the sucker comes off.':rough?'On a rough surface the seal leaks, so the sucker does not hold.':'Pressing the sucker pushes air out. The outside air then holds it on.';
  sub=id==='smooth'?'Question 1(ii): the smooth one sticks. The rough one does not.':'The holding force comes from the pressure difference, not from glue.';
 }else if(id==='balloon'){
  const r=mix(16,48,p);
  const open=p>0.72;
  art+=ellipse(300,170,open?mix(48,20,p):r,open?mix(48,24,p):r*1.15,'#f7d0dc','#c45a6a',2);
  if(!open){
   art+=arrow(300,170,300-r-16,170,C.rose)+arrow(300,170,300+r+16,170,C.rose);
   art+=arrow(300,170,300,170-r-16,C.rose)+arrow(300,170,300,170+r+8,C.rose);
  }else art+=arrow(340,150,420,120,C.teal)+T(470,120,'Air leaves',13,C.teal);
  note=open?'The air inside is at higher pressure, so it rushes out of the open mouth.':'The air inside pushes the balloon outward in every direction.';
  sub='An open mouth lets air move from high pressure to low pressure.';
 }else{
  art+=rect(230,120,120,90,'#f7f4ea','#d7c3a4',4)+T(290,168,'15 cm × 15 cm',12,C.ink);
  art+=arrow(230,165,170,165,C.rose)+arrow(350,165,410,165,C.teal);
  art+=T(150,150,'2250 N',14,C.rose)+T(450,150,'2250 N',14,C.teal);
  art+=T(320,250,'Inside push matches',13,C.ink);
  note='About 2250 N on one side, like the weight of 225 kg.';
  sub='The inside push balances it. The net force is not 2250 N.';
 }
 return title('Can air really push this hard?','Section 6.2. The pressure of the air around us is atmospheric pressure.')+art+bottom(note,sub);
}
export function flow(state){
 const id=state.preset;
 const p=easeOut(state.progress||0);
 const highLeft=id==='swap';
 const leftR=mix(highLeft?48:20,34,p);
 const rightR=mix(highLeft?20:48,34,p);
 let art=panel(24,62,592,240);
 art+=ellipse(190,170,leftR,leftR*1.15,'#f7d0dc','#c45a6a',2)+ellipse(450,170,rightR,rightR*1.15,'#f7d0dc','#c45a6a',2);
 art+=line(190+leftR,170,450-rightR,170,'#c9b89a',4);
 const moving=Math.abs(leftR-rightR)>6;
 if(moving)art+=highLeft?arrow(230,146,370,146):arrow(410,146,270,146);
 art+=T(190,250,leftR>rightR+4?'Higher pressure':'Almost equal',12,leftR>rightR+4?C.rose:C.teal);
 art+=T(450,250,rightR>leftR+4?'Higher pressure':'Almost equal',12,rightR>leftR+4?C.rose:C.teal);
 const note=id==='stop'?'The flow stops when the pressures match. The balloons are almost the same size.':'Air moves from the higher pressure balloon toward the lower one.';
 const sub=id==='swap'?'Question 2(i) is true: air flows from higher pressure to lower pressure.':'Activity 6.5. A straw joins one inflated balloon to one that is not.';
 return title('Which way does the air move?','The flow continues only while one pressure stays higher.')+art+bottom(note,sub);
}
function coast(){
 let art=rect(70,200,220,50,'#d7eef6','#7aa8b8',0)+rect(290,200,250,50,'#e7d7b0','#d7c3a4',0);
 art+=T(170,232,'Sea',14,C.ink)+T(400,232,'Land',14,C.ink);
 return art;
}
export function breeze(state){
 const id=state.preset;
 const p=easeOut(state.progress||0);
 const day=id!=='night';
 let art=panel(24,62,592,240)+coast();
 const riseX=day?400:170;
 art+=arrow(riseX,190,riseX,110,C.rose);
 art+=T(riseX,100,'Warm air rises',12,C.rose);
 const from=day?160:430,to=day?360:230;
 art+=arrow(mix(from,to,0),mix(188,188,p),mix(from,to,p),188,C.teal);
 art+=T(320,170,day?'Sea breeze':'Land breeze',13,C.teal);
 if(id==='trees'){
  const lean=mix(0,22,p);
  art+=line(360,200,360+lean,146,'#6a8f4e',4)+circle(360+lean,138,12,'#8fd0b4','#6a8f4e',1.5);
  art+=T(500,150,'Lean inland',12,C.ink);
 }
 const note=day?'By day the land warms faster. Wind near the surface blows from the sea to the land.':'At night the sea is warmer. Wind near the surface blows from the land to the sea.';
 const sub=id==='trees'?'On a summer afternoon the trees lean toward the land. That side is the land.':'This is the simple coastal pattern. Other weather can overpower it.';
 return title('Why does the breeze change after sunset?','Warm air rises and leaves a low-pressure place. Cooler air moves in.')+art+bottom(note,sub);
}
export function wind(state){
 const id=state.preset;
 const p=easeOut(state.progress||0);
 let art=panel(24,62,592,240);
 let note,sub;
 if(id==='blow'||id==='hard'){
  const t=id==='hard'?Math.min(1,p/0.55):p;
  const left=mix(200,250,t),right=mix(440,330,t);
  art+=line(left,110,left,150,'#8a6a3a',2)+line(right,110,right,150,'#8a6a3a',2);
  art+=ellipse(left,190,28,36,'#f7d0dc','#c45a6a',2)+ellipse(right,190,28,36,'#f7d0dc','#c45a6a',2);
  art+=arrow(300,250,300,210,C.teal)+T(300,268,id==='hard'?'Blow harder':'Blow',13,C.teal);
  if(p<0.25)art+=T(320,150,'6–10 cm',12,C.muted);
  note='Blowing between the balloons lowers the pressure there, so they move together.';
  sub=id==='hard'?'A harder blow makes them approach faster.':'Activity 6.6. The outside air pushes them into the low-pressure gap.';
 }else if(id==='paper'){
  const rise=mix(0,36,p);
  art+=line(180,200,180,150,'#c49a88',3);
  art+=path(`M 180 168 Q 280 ${168-rise} 420 ${150-rise}`,'none','#f4efe4',8);
  art+=path(`M 180 168 Q 280 ${168-rise} 420 ${150-rise}`,'none','#d7c3a4',2);
  art+=arrow(250,210,360,190,C.teal)+T(300,236,'Blow over the strip',12,C.teal);
  note='The strip is 18 cm long and 2 cm wide. Blowing over it lifts the free end.';
  sub='The moving air above the strip is at lower pressure than the air below it.';
 }else if(id==='roof'){
  const lift=mix(0,16,p);
  art+=rect(180,190,200,50,'#f4efe4','#d7c3a4',4);
  art+=path(`M 160 ${190-lift} L 280 ${168-lift} L 400 ${190-lift}`,'#e7d7b0','#c9b89a',2);
  art+=T(450,130,'Lower pressure',12,C.teal);
  art+=arrow(250,214,250,176,C.rose)+T(450,210,'Higher pressure',12,C.rose);
  note='Fast wind over a roof can make the pressure above lower than the pressure below.';
  sub='In a real storm, follow official advice and keep doors and windows secured.';
 }else{
  const bend=mix(0,28,p);
  art+=rect(120,150,36,70,'#e7c98a','#b08948',2)+path(`M 156 160 Q ${180+bend} 185 156 220`,'none','#e7c98a',8);
  art+=rect(360,150,36,70,'#e7c98a','#b08948',2);
  for(let i=0;i<3;i++)art+=ellipse(378,168+i*18,8,4,'#f7fbfa','#b08948',1);
  art+=arrow(80,185,120,185,C.teal)+arrow(300,185,360,185,C.teal);
  art+=T(160,250,'Solid banner',12,C.rose)+T(400,250,'Holes',12,C.teal);
  note='Holes let some wind through, so that banner is pushed less.';
  sub='Question 13. This is not a design for a real hoarding.';
 }
 return title('What can fast-moving air do?','Section 6.4. High-speed winds are accompanied by reduced air pressure.')+art+bottom(note,sub);
}
