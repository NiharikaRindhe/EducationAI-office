import {C,T,rect,line,circle,ellipse,title,bottom,panel,arrow,mix,easeOut} from './labArt.js';
function bag(x,y){return rect(x,y,70,40,'#e7c98a','#b08948',6)+T(x+35,y+25,'Same bag',12,C.ink);}
export function straps(state){
 const id=state.preset;
 const p=easeOut(state.progress||0);
 let art=panel(24,62,592,240);
 let note,sub;
 if(id==='narrow'||id==='broad'){
  const wide=id==='broad';
  const w=wide?mix(46,150,p):46;
  art+=bag(285,mix(86,108,p));
  art+=rect(320-w/2,150,w,18,'#d7c3a4','#8a6a3a',4);
  art+=arrow(320-18,176,320-18,wide?214:246,C.rose)+arrow(320+18,176,320+18,wide?214:246,C.rose);
  art+=T(320,268,wide?'Broad straps':'Narrow straps',14,C.ink);
  note=wide?'The same weight is spread over a larger area, so the pressure is lower.':'The same weight on a smaller area makes the pressure higher.';
  sub='Pressure = force ÷ area. Both bags are equally heavy.';
 }else if(id==='card'){
  art+=rect(170,168,300,46,'#f4efe4','#d7c3a4',6)+T(320,196,'Area 2 m²',16,C.ink);
  art+=arrow(320,100,320,160)+T(390,130,'100 N',16,C.teal);
  if(p>0.45)art+=T(320,258,'50 Pa',26,C.teal,'middle',700);
  note='100 N ÷ 2 m² = 50 N/m². That is 50 Pa.';
  sub='The pascal, Pa, is another name for N/m².';
 }else if(id==='nail'){
  const tip=mix(118,196,p);
  art+=rect(230,200,180,36,'#e7d7b0','#c9b89a',4);
  art+=line(300,tip-46,300,tip,'#8a949c',4)+circle(300,tip,5,'#8a949c');
  art+=line(390,150,390,188,'#8a949c',8)+T(390,140,'Head',12,C.muted);
  art+=T(300,108,'Point',12,C.teal);
  note='The pointed end enters. The head, with a larger area, does not.';
  sub='Table 6.1. A smaller area gives a higher pressure for the same push.';
 }else if(id==='knife'){
  art+=ellipse(250,190,36,32,'#e07a4a','#9a4030',1.5)+ellipse(430,190,36,32,'#e07a4a','#9a4030',1.5);
  art+=rect(236,mix(150,186,p),28,8,'#d7e0e4','#607880',2);
  art+=rect(416,168,28,14,'#d7e0e4','#607880',2);
  art+=T(250,150,'Sharp edge',12,C.teal)+T(430,150,'Blunt edge',12,C.muted);
  note='The sharp edge cuts. The blunt edge stays on the apple.';
  sub='Same kind of push. The sharp edge has the smaller area.';
 }else if(id==='sand'){
  const sink=mix(0,22,p);
  art+=rect(70,214,500,28,'#e7d7b0','#d7c3a4',6);
  art+=circle(180,168-sink,12,'#f3d2c4','#c49a88',1.5)+rect(168,182-sink,24,32+sink,'#8fd0b4','#087f76',4);
  art+=ellipse(430,196,46,12,'#8fd0b4','#087f76',1.5)+circle(390,184,10,'#f3d2c4','#c49a88',1.5);
  art+=T(180,250,'Standing',12,C.rose)+T(430,250,'Lying',12,C.teal);
  note='Standing sinks more. The weight acts on the smaller area of the feet.';
  sub='Lying spreads the same weight over a larger area.';
 }else if(id==='elephant'){
  for(let i=0;i<4;i++)art+=ellipse(150+i*46,190,16,10,'#d7e0e4','#607880',2);
  art+=T(230,150,'Four feet',14,C.ink);
  art+=T(470,130,'Weight 20000 N',14,C.ink);
  art+=T(470,158,'One foot 0.25 m²',13,C.muted);
  if(p>0.4)art+=T(470,190,'4 × 0.25 = 1 m²',14,C.teal);
  if(p>0.7)art+=T(470,230,'20000 Pa',24,C.teal,'middle',700);
  note='20000 N ÷ 1 m² = 20000 Pa.';
  sub='Question 4. The weight is the force on the ground.';
 }else{
  art+=ellipse(180,180,70,22,'#d7e8f2','#6a93c0',2)+ellipse(460,180,48,18,'#d7e8f2','#6a93c0',2);
  art+=T(180,150,'Boat A',14,C.ink)+T(180,214,'7 m², 5 people',12,C.muted);
  art+=T(460,150,'Boat B',14,C.ink)+T(460,214,'3.5 m², 3 people',12,C.muted);
  if(p>0.35)art+=T(180,248,'500 Pa',16,C.teal);
  if(p>0.65)art+=T(460,248,'600 Pa',16,C.rose);
  note='Each person is 700 N. Boat B has 100 Pa more pressure.';
  sub='Question 5 uses the people’s weight. The boat’s own weight is not given.';
 }
 return title('Why can the same force feel so different?','Section 6.1. Only the force perpendicular to the surface is used here.')+art+bottom(note,sub);
}
function pipe(x,w,level,bulge){
 let art=rect(x,96,w,130,'#f4f7f2','#7aa8b8',8);
 const top=226-level;
 art+=rect(x+3,top,w-6,226-top,'#d7eef6','none',0);
 art+=ellipse(x+w/2,234,30,10+bulge,'#f7d0dc','#c45a6a',2);
 return art;
}
export function liquid(state){
 const id=state.preset;
 const p=easeOut(state.progress||0);
 let art=panel(24,62,592,240);
 let note,sub='The pipes in Activity 6.1 are about 25 cm long. No pressure is measured in pascals here.';
 if(id==='same'){
  const level=mix(10,58,p),bulge=mix(2,14,p);
  art+=pipe(150,70,level,bulge)+pipe(390,120,level,bulge);
  art+=T(185,88,'Narrow',12,C.muted)+T(450,88,'Broad',12,C.muted);
  note='Equal water heights make equal bulges, even though the broad pipe holds more water.';
 }else if(id==='taller'){
  art+=pipe(160,80,52,12)+pipe(390,80,mix(52,100,p),mix(12,28,p));
  art+=T(200,88,'First height',12,C.muted)+T(430,88,'Taller column',12,C.teal);
  note='A taller water column presses harder, so the balloon bulges more.';
  sub='Overhead tanks are placed up high for this reason.';
 }else if(id==='jets'){
  const reach=mix(0,54,p);
  art+=rect(270,100,100,150,'#e7f4fb','#7aa8b8',10)+rect(274,150,92,96,'#d7eef6','none',0);
  art+=arrow(270,210,270-reach,210,C.teal)+arrow(370,210,370+reach,210,C.teal);
  art+=T(320,132,'Same height',12,C.ink);
  note='Water leaves the side holes. Holes at one height push out equally.';
  sub='Liquids push on the bottom and on the sides. Not only downward.';
 }else if(id==='leak'){
  const reach=mix(0,70,p);
  art+=rect(180,120,160,28,'#d7e0e4','#607880',8)+rect(184,124,152,20,'#d7eef6','none',0);
  art+=arrow(340,134,340+reach,170,C.teal);
  art+=T(250,110,'Pipe',13,C.ink);
  note='A hole in a pipe lets water spurt out because the water pushes on the wall.';
  sub='This is the same sideways push as the holes in the bottle.';
 }else{
  const low=mix(8,26,p),high=mix(6,12,p);
  art+=rect(250,96,140,160,'#e7f4fb','#7aa8b8',8)+rect(254,140,132,112,'#d7eef6','none',0);
  art+=ellipse(250,150,18,12+high,'#f7d0dc','#c45a6a',2)+ellipse(390,210,18,12+low,'#f7d0dc','#c45a6a',2);
  art+=T(196,146,'Higher',12,C.muted)+T(430,206,'Deeper',12,C.teal);
  note='The deeper balloon bulges more. Equal depths would bulge the same.';
  sub='Question 7. Depth changes the pressure. The bottle’s width does not.';
 }
 return title('Does the width of the water change the push?','Activities 6.1 and 6.2. Liquid pressure acts in all directions.')+art+bottom(note,sub);
}
function tank(x,y,w,h){return rect(x,y,w,h,'#d7eef6','#7aa8b8',6)+T(x+w/2,y+h/2+4,'Tank',12,C.ink);}
export function supply(state){
 const id=state.preset;
 const p=easeOut(state.progress||0);
 let art=panel(24,62,592,240);
 let note,sub='A wider tank, or one that holds more water, does not raise the pressure if the height stays the same.';
 if(id==='high'||id==='wide'){
  const y=id==='high'?mix(150,84,p):96;
  const w=id==='wide'?mix(70,150,p):90;
  const stream=id==='high'?mix(16,70,p):36;
  art+=tank(180,y,w,36);
  art+=line(180+w/2,y+36,180+w/2,230,'#7aa8b8',3)+rect(300,214,16,28,'#d7e0e4','#607880',3);
  art+=arrow(316,228,316+stream,228,C.teal);
  art+=T(470,160,id==='high'?'Height increases':'Width increases',13,C.ink);
  note=id==='high'?'Raising the water surface makes a stronger stream at the tap.':'Making the tank wider, without raising the water, leaves the stream the same.';
 }else if(id==='floor'){
  art+=rect(120,90,70,150,'#f4efe4','#d7c3a4',4)+tank(110,70,90,28);
  art+=line(200,84,250,84,'#7aa8b8',3)+line(250,84,250,140,'#7aa8b8',3)+line(250,84,250,200,'#7aa8b8',3);
  art+=arrow(250,140,250+mix(10,36,p),140,C.teal)+arrow(250,200,250+mix(10,78,p),200,C.teal);
  art+=T(360,144,'Second floor',12,C.muted)+T(400,204,'First floor',12,C.teal);
  note='The first-floor tap is farther below the water, so its stream is stronger.';
  sub='You are on the second floor in the book’s question. Your friend is lower.';
 }else if(id==='dam'){
  art+=pathDam();
  const grow=p;
  art+=arrow(150,150,150+18+grow*14,150,C.teal);
  art+=arrow(150,190,150+30+grow*28,190,C.teal);
  art+=arrow(150,230,150+44+grow*42,230,C.rose);
  art+=T(430,150,'Smaller push',12,C.muted)+T(450,246,'Largest push',12,C.rose);
  note='The sideways push is greatest near the bottom, so the base is made broader.';
  sub='The water also pushes down on the floor. This picture is not a safety check for a real dam.';
 }else if(id==='bottoms'){
  art+=rect(120,110,80,110,'#d7eef6','#7aa8b8',4)+rect(360,110,150,110,'#d7eef6','#7aa8b8',4);
  art+=line(110,150,210,150,C.rose,2)+line(350,150,520,150,C.rose,2);
  art+=T(160,100,'Narrow',12,C.ink)+T(435,100,'Wide',12,C.ink);
  art+=T(160,250,'Same pressure',12,C.teal)+T(435,250,p>0.5?'Greater force':'Same pressure',12,p>0.5?C.rose:C.teal);
  note='The water is at the same height, so the pressure at the two bottoms matches.';
  sub='The wider bottom has the greater total force. Question 1(iv).';
 }else{
  const shared=mix(230,176,p);
  const fromR=mix(140,176,p);
  art+=rect(90,150,70,90,'#f7fbfa','#7aa8b8',4)+rect(200,120,110,120,'#f7fbfa','#7aa8b8',4)+rect(360,140,90,100,'#f7fbfa','#7aa8b8',4);
  art+=rect(92,shared,66,240-shared,'#d7eef6','none',0)+rect(202,Math.max(122,shared),106,240-Math.max(122,shared),'#d7eef6','none',0)+rect(362,fromR,86,240-fromR,'#d7eef6','none',0);
  art+=line(160,214,200,214,'#7aa8b8',4)+line(310,214,360,214,'#7aa8b8',4);
  art+=T(125,270,'P',13,C.ink)+T(255,270,'Q',13,C.ink)+T(405,270,'R',13,C.ink);
  note='Water flows until the three surfaces are at the same level.';
  sub='Question 1(i). The wider vessel can hold more water at that same level.';
 }
 return title('Why are water tanks placed up high?','The push depends on how far the water surface is above the tap.')+art+bottom(note,sub);
}
function pathDam(){
 return rect(70,148,80,102,'#d7eef6','#7aa8b8',0)+`<path d="M 150 250 L 150 112 L 310 250 Z" fill="#e7d7b0" stroke="#c9b89a"/>`;
}
