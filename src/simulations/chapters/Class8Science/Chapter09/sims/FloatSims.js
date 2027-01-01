import {C,T,rect,circle,ellipse,path,mix,scene} from './labArt.js';
function tumbler(x,y,w,h,water,color){
 const lip=Math.min(12,w*0.12);
 let art='';
 if(water>0){
  const wh=Math.min(h-8,water),t=(h-wh)/h;
  art+=path(`M ${x+lip*t} ${y+h-wh} L ${x+lip+1} ${y+h-2} L ${x+w-lip-1} ${y+h-2} L ${x+w-lip*t} ${y+h-wh} Z`,color,'none',0);
 }
 return art+path(`M ${x} ${y} L ${x+lip} ${y+h} L ${x+w-lip} ${y+h} L ${x+w} ${y}`,'none','#6a9aab',2.2);
}
const HEAT_HEAD='What changes density?';
const HEAT_DECK='Sections 9.5.2 and 9.5.3. Temperature and pressure.';
export function heat(state){
 const id=state.preset,p=state.progress||0;
 let art='',note,sub;
 if(id==='heat'){
  const gap=mix(18,32,p);
  for(let i=0;i<3;i++)for(let j=0;j<3;j++)art+=circle(230+i*gap,140+j*gap,7,'#d7eef6','#087f76',1.4);
  art+=T(470,160,'Same mass',15,C.ink);
  art+=T(470,186,'More space',15,C.teal);
  note='Heating spreads the particles. Volume rises. Mass stays the same.';
  sub='Density = mass ÷ volume, so the density falls.';
 }else if(id==='bath'){
  art+=rect(160,150,200,110,'#f8e3d4','#e0b090',8);
  art+=T(260,175,'about 70 °C',14,C.rose,'middle',700);
  art+=rect(300,110,28,90,'none','#6a9aab',2);
  const level=mix(170,130,p);
  art+=rect(304,level,20,186-level,'#d7eef6','none',0);
  note='In water at about 70 °C, the level in the glass tube rises.';
  sub='The liquid’s mass is unchanged, so its density decreases.';
 }else if(id==='air'){
  art+=ellipse(300,mix(200,140,p),70,46,'#f6e27a','#d38c30',2);
  art+=path(`M 250 ${mix(210,160,p)} L 300 ${mix(250,200,p)} L 350 ${mix(210,160,p)}`,'none','#d38c30',2);
  art+=T(470,160,'Hot air',16,C.amber);
  note='Hot air is less dense than the cool air around it.';
  sub='It moves up. A hot-air balloon uses the same idea.';
 }else if(id==='gas'){
  const w=mix(180,90,p);
  art+=rect(160,130,w,100,'#e7f6fb','#6a9aab',8);
  for(let i=0;i<6;i++)art+=circle(180+(i%3)*(w/4),160+Math.floor(i/3)*30,6,'#9fd7ea','#087f76',1);
  art+=T(470,160,'Same mass',14,C.ink);
  if(p>0.6)art+=T(470,188,'Greater density',14,C.teal);
  note='Pressure packs gas particles closer. Volume falls.';
  sub='The density rises. The same mass in half the space has twice the density.';
 }else if(id==='condensed'){
  art+=rect(100,140,180,90,'#d7eef6','#6a9aab',8);
  art+=rect(360,140,180,90,'#d7e4e2','#8d97a3',8);
  art+=T(190,185,'Liquid',15,C.teal,'middle',700);
  art+=T(450,185,'Solid',15,C.ink,'middle',700);
  note='Pressure changes a liquid only a little.';
  sub='A solid changes even less. The book calls that change negligible.';
 }else{
  const layers=[['Crust, lightest',0],['Upper mantle',1],['Lower mantle',2],['Outer core, liquid',3],['Inner core, solid',4]];
  layers.forEach(([name,i])=>{
   const w=150+i*40;
   art+=rect(320-w/2,108+i*32,w,26,i>2?'#f6e27a':'#e7f4fb','#9bb0b6',6);
   if(p>i*0.15)art+=T(320,126+i*32,name,13,C.ink,'middle',700);
  });
  note='The crust is the lightest. Density increases toward the centre.';
  sub='The book names the layers. It prints no density numbers.';
 }
 return scene(HEAT_HEAD,HEAT_DECK,art,note,sub);
}
const ICE_HEAD='Why does ice float?';
const ICE_DECK='Water is special. Its density is highest at 4 °C.';
export function ice(state){
 const id=state.preset,p=state.progress||0;
 let art='',note,sub;
 if(id==='four'){
  art+=path('M 150 225 C 210 225 240 140 280 140 C 320 140 400 200 480 220','none',C.teal,3);
  art+=circle(280,140,6,C.teal,C.teal,1);
  art+=T(280,124,'4 °C',16,C.teal,'middle',700);
  art+=T(150,250,'0 °C',13,C.muted,'middle');
  art+=T(470,250,'warmer',13,C.muted,'middle');
  note='The density of water is highest at 4 °C.';
  sub='The book prints no density value for this curve.';
 }else if(id==='freeze'){
  const gap=mix(22,34,p);
  for(let i=0;i<3;i++)art+=circle(250+i*gap,170,10,'#d7eef6','#6a9aab',1.6);
  art+=T(470,160,'0 °C',18,C.teal)+T(470,188,'more space',14,C.ink);
  note='At 0 °C the particles take up more space as ice forms.';
  sub='The same water has a larger volume, so its density falls.';
 }else if(id==='float'){
  art+=tumbler(220,110,180,150,90,'#d7eef6');
  art+=rect(270,mix(200,145,p),80,36,'#f7fbfa','#9bb0b6',6);
  art+=T(310,168,'Ice',14,C.ink,'middle',700);
  note='Ice is lighter than liquid water, so it floats.';
  sub='The book calls the extra space expansion.';
 }else{
  art+=rect(120,150,400,100,'#d7eef6','#6a9aab',8);
  art+=rect(120,150,400,mix(8,28,p),'#f7fbfa','#9bb0b6',4);
  art+=ellipse(300,220,28,12,'#e07a4a','#9a4030',1.5);
  note='Floating ice forms a layer on top of the water.';
  sub='The book says the water below can stay warm enough for fish.';
 }
 return scene(ICE_HEAD,ICE_DECK,art,note,sub);
}
const FLOAT_HEAD='What else can float or sink?';
const FLOAT_DECK='The book’s egg, orange, and bamboo raft.';
export function floater(state){
 const id=state.preset,p=state.progress||0;
 let art='',note,sub;
 if(id==='egg'){
  art+=tumbler(220,100,180,165,110,'#d7eef6');
  art+=ellipse(310,mix(140,230,p),22,28,'#f7f4ef','#d7c3a4',2);
  note='A raw whole egg sinks in tap water.';
  sub='The book asks what change would make the egg float.';
 }else if(id==='salt'){
  art+=tumbler(220,100,180,165,110,'#d5e8f4');
  art+=ellipse(310,mix(230,155,p),22,28,'#f7f4ef','#d7c3a4',2);
  if(p>0.4)art+=T(480,160,'Salt',14,C.ink)+T(480,184,'dissolved',13,C.teal);
  note='Dissolved salt can make the water denser, so the egg can float.';
  sub='Salt left undissolved does not keep changing the liquid. No mass is printed.';
 }else if(id==='whole'){
  art+=tumbler(220,110,170,150,100,'#d7eef6');
  art+=circle(305,mix(200,155,p),28,'#e07a4a','#9a4030',2);
  note='The unpeeled orange floats.';
  sub='The peel can hold air, so the average density is lower.';
 }else if(id==='peeled'){
  art+=tumbler(220,110,170,150,100,'#d7eef6');
  art+=circle(305,mix(150,225,p),24,'#f3c07a','#d38c30',2);
  note='The peeled orange sinks.';
  sub='Taking off the peel changes the average density. Oranges can differ.';
 }else{
  art+=rect(140,190,360,50,'#d7eef6','#6a9aab',8);
  for(let i=0;i<4;i++)art+=rect(180+i*70,mix(210,168,p),28,18,'#c4a574','#8a6230',4);
  note='Bamboo is light and hollow, so a raft of poles floats.';
  sub='A picture of the old boats, not a way to build one.';
 }
 return scene(FLOAT_HEAD,FLOAT_DECK,art,note,sub);
}
const SALT_HEAD='Where does the salt go?';
const SALT_DECK='Evaporation, Ningel, and the chapter’s questions.';
export function saltStory(state){
 const id=state.preset,p=state.progress||0;
 let art='',note,sub;
 if(id==='crystals'){
  art+=rect(200,160,200,80,'#c5ced6','#6a7580',6);
  art+=rect(214,180,172,mix(48,12,p),'#d7eef6','none',0);
  for(let i=0;i<5;i++)if(p>0.45)art+=rect(230+i*28,200,10,10,'#f7f7f2','#d7e4e2',1);
  note='When the water leaves, the salt remains and crystals form.';
  sub='It is the same salt, not a new substance. Picture only.';
 }else if(id==='ningel'){
  art+=rect(180,120,120,140,'#e7f4fb','#6a9aab',8);
  art+=rect(210,150,16,90,'#8a6230','#5c4020',2);
  art+=T(430,150,'Ningel',18,C.ink,'start',700);
  art+=T(430,178,'Thoubal, Manipur',13,C.muted,'start');
  if(p>0.45)art+=T(430,210,'100-year-old trunk',13,C.teal,'start');
  note='Ningel still draws salty water from wells.';
  sub='One well is lined with a 100-year-old tree trunk.';
 }else if(id==='cakes'){
  art+=circle(220,180,36,'#f7f7f2','#d7e4e2',2);
  art+=circle(320,180,36,'#f7f7f2','#d7e4e2',2);
  art+=ellipse(460,190,50,28,'#e07a4a','#9a4030',2);
  art+=T(220,240,'Salt cake',13,C.ink,'middle');
  art+=T(460,240,'Phanek',13,C.rose,'middle');
  note='The crystals are shaped into round salt cakes.';
  sub='They are wrapped in a phanek. This picture is not a medicine.';
 }else if(id==='dead'){
  art+=rect(120,140,400,90,'#d5e8f4','#6a9aab',10);
  for(let i=0;i<6;i++)art+=circle(180+i*50,185,4,'#087f76','none',0);
  note='The book asks about aquatic life in the Dead Sea.';
  sub='Very salty water is hard for most familiar life. Not a claim of no life.';
 }else{
  ['Water','Not oil','No winner'].forEach((name,i)=>{
   art+=circle(160+i*160,170,48,'#f7fbfa','#087f76',2);
   art+=T(160+i*160,174,name,13,C.ink,'middle',700);
  });
  note='The debate asks if water is the most versatile solvent.';
  sub='Salt dissolves in water, not in oil. The book picks no winner.';
 }
 return scene(SALT_HEAD,SALT_DECK,art,note,sub);
}
