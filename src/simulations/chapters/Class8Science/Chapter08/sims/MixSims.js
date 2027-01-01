import {C,T,rect,line,circle,ellipse,path,arrow,mix,scene} from './labArt.js';
function tumbler(x,y,w,h,water,color){
 const lip=Math.min(14,w*0.14);
 let art='';
 if(water>0){
  const wh=Math.min(h-8,water),t=(h-wh)/h;
  art+=path(`M ${x+lip*t} ${y+h-wh} L ${x+lip+1} ${y+h-2} L ${x+w-lip-1} ${y+h-2} L ${x+w-lip*t} ${y+h-wh} Z`,color,'none',0);
 }
 return art+path(`M ${x} ${y} L ${x+lip} ${y+h} L ${x+w-lip} ${y+h} L ${x+w} ${y}`,'none','#6a9aab',2.2);
}
const MATTER_HEAD='Which of these are matter?';
const MATTER_DECK='Page 130. Matter has mass and takes up space.';
export function matter(state){
 const id=state.preset,p=state.progress||0;
 let art='',note,sub;
 if(id==='ball'){
  art+=circle(320,170,46,'#e07a4a','#9a4030',2);
  art+=T(320,250,'A ball',16,C.ink,'middle',700);
  if(p>0.4)art+=T(320,274,'Mass and space',14,C.teal);
  note='A ball is matter. It has mass and it takes up space.';
  sub='So do the staircase, the book, the trees, and the stick.';
 }else if(id==='air'){
  const tip=mix(0,14,p);
  art+=line(230,160+tip,400,160-tip,'#8a949c',4);
  art+=path('M 300 172 L 330 172 L 315 198 Z','#8a949c','#8a949c',1);
  art+=ellipse(220,160+tip,26,32,'#f7d0dc','#c45a6a',2);
  art+=ellipse(420,160-tip,14,8,'#f7d0dc','#c45a6a',2);
  art+=T(220,230,'Air inside',13,C.teal);
  art+=T(420,230,'Air let out',13,C.muted);
  note='Air is matter, even though you cannot see it.';
  sub='The air you breathe is one of the chapter’s examples.';
 }else if(id==='water'){
  art+=tumbler(250,100,140,150,mix(20,100,p),'#d7eef6');
  art+=T(470,160,'Water',16,C.teal,'middle',700);
  note='Water in a bottle is matter.';
  sub='It has mass and it takes up space in the bottle.';
 }else if(id==='light'){
  art+=circle(180,160,28,'#f6e27a','#d38c30',2);
  for(let i=0;i<4;i++)art+=line(220,140+i*14,mix(220,460,p),140+i*14,'#d38c30',3);
  art+=T(470,230,'Light',16,C.amber,'middle',700);
  note='Light is part of the world, and it is not matter.';
  sub='It is not made of particles that have mass and take up space.';
 }else if(id==='heat'){
  art+=rect(250,150,80,70,'#f4efe4','#d7c3a4',8);
  for(let i=0;i<3;i++)art+=path(`M ${290+i*16} 140 Q ${280+i*16} ${120-p*16} ${290+i*16} 100`,'none','#c45a4a',2);
  art+=T(470,180,'Heat',16,C.rose,'middle',700);
  note='Heat is not matter.';
  sub='Electricity is not matter either.';
 }else{
  art+=ellipse(320,160,90,36,'#f7fbfa','#9bb0b6',2);
  art+=T(320,166,'A thought',16,C.ink,'middle',700);
  note='Thoughts and emotions are not made of matter.';
  sub='They matter to us, and they are not material substances.';
 }
 return scene(MATTER_HEAD,MATTER_DECK,art,note,sub);
}
const MIX_HEAD='What stays the same when things are only mixed?';
const MIX_DECK='Section 8.1. The components do not react chemically.';
export function mixtures(state){
 const id=state.preset,p=state.progress||0;
 let art='',note,sub;
 if(id==='salad'){
  art+=ellipse(320,200,120,36,'#f4efe4','#c4b48a',2);
  const bits=[[260,190,'#6aaa58'],[300,180,'#e0b84a'],[340,195,'#c45a4a'],[370,175,'#87a96b'],[290,205,'#d7c3a4']];
  bits.forEach(([x,y,fill])=>art+=circle(mix(320,x,p),mix(200,y,p),10,fill,'#ffffff',1));
  art+=T(140,140,'Gram',12,C.ink)+T(140,164,'Chickpeas',12,C.ink)+T(500,140,'Onion',12,C.ink)+T(500,164,'Tomato',12,C.ink);
  note='You can see the pieces in a sprout salad.';
  sub='That is a non-uniform mixture. Each ingredient keeps what it is.';
 }else if(id==='sugar'){
  art+=tumbler(240,100,150,155,110,'#f3f7e8');
  if(p>0.5)art+=T(470,160,'Cannot see',14,C.teal)+T(470,182,'them apart',14,C.teal);
  note='Sugar and water particles cannot be seen separately.';
  sub='Not even with a microscope. This mixture is uniform.';
 }else if(id==='more'){
  art+=tumbler(120,110,130,140,90,'#f7f6e4');
  art+=tumbler(360,110,130,140,90,'#e7e2a8');
  art+=T(185,100,'Less sugar',13,C.ink);
  art+=T(425,100,'More sugar',13,C.ink);
  note='The amounts can change. Both glasses are still mixtures.';
  sub='Mixing does not make a new compound.';
 }else if(id==='oil'){
  art+=tumbler(240,100,160,155,100,'#d7eef6');
  art+=path(`M 262 ${mix(200,130,p)} L 258 168 L 382 168 L 378 ${mix(200,130,p)} Z`,'#f3e2b0','none',0);
  art+=T(470,150,'Oil',14,C.amber)+T(470,176,'Water',14,C.teal);
  note='Oil and water stay in layers. You can see both.';
  sub='Table 8.1. A non-uniform mixture of two liquids.';
 }else if(id==='sand'){
  art+=tumbler(240,100,160,155,90,'#e7f2f6');
  art+=ellipse(320,230,40,12,'#e7d7b0','#c4b48a',1);
  note='Sand settles. You can still see it in the water.';
  sub='Table 8.1. Sand and water is non-uniform.';
 }else{
  art+=tumbler(240,100,160,155,110,'#d5e8f2');
  art+=T(470,160,'Salt is there',14,C.teal);
  art+=T(470,184,'Not visible',13,C.ink);
  note='Seawater looks the same throughout. The salt is dissolved.';
  sub='Table 8.1. Like sugar water, this one is uniform.';
 }
 return scene(MIX_HEAD,MIX_DECK,art,note,sub);
}
const AIR_HEAD='Why is air a mixture?';
const AIR_DECK='Section 8.1.1. The gases are mixed without a chemical change.';
export function air(state){
 const id=state.preset,p=state.progress||0;
 let art='',note,sub;
 if(id==='gases'){
  const rows=[['Nitrogen','about 78%',0.15],['Oxygen','living beings, combustion',0.35],['Argon','in the air',0.55],['Carbon dioxide','in the air',0.7],['Water vapour','amount can change',0.85]];
  rows.forEach(([name,line2,at],i)=>{
   const y=96+i*34;
   art+=rect(110,y,420,28,'#ffffff','#d7e4e2',8);
   if(p>=at)art+=T(180,y+19,name,14,C.ink)+T(430,y+19,line2,13,name==='Nitrogen'?C.teal:C.muted);
  });
  note='Air is a uniform mixture of these gases.';
  sub='Nitrogen is about 78% of the air and does not take part in combustion.';
 }else if(id==='lime'){
  art+=ellipse(220,190,70,18,'#f7fbfa','#9bb0b6',2);
  art+=ellipse(420,190,70,18,p>0.45?'#f4f7f2':'#f7fbfa','#9bb0b6',2);
  if(p>0.45)art+=ellipse(420,188,48,8,'#f7f7f7','#d7e0e4',1);
  art+=T(220,230,'Colourless',13,C.ink);
  art+=T(420,230,p>0.45?'Milky':'Waiting',13,p>0.45?C.teal:C.muted);
  note='Carbon dioxide turns lime water milky.';
  sub='Calcium carbonate, the tiny white particles, and water form.';
 }else if(id==='dust'||id==='place'){
  const sheets=id==='place'?[[150,'Window'],[390,'Garden']]:[[270,'Black paper']];
  sheets.forEach(([x,label])=>{
   art+=rect(x,130,140,90,'#2c3338','none',6);
   const n=id==='place'&&label==='Garden'?10:6;
   for(let i=0;i<n;i++)if(p>(i+1)/(n+1))art+=circle(x+24+(i*37)%100,150+(i*23)%60,2.5,'#e7e2d4');
   art+=T(x+70,250,label,13,C.ink);
  });
  note=id==='dust'?'Dust settles on the paper. It is not part of the air itself.':'The dust can differ from place to place. No count is printed.';
  sub='Activity 8.2. Dust and soot are pollutants, not the gases of air.';
 }else{
  art+=rect(230,120,70,110,'#e8f4f8','#7aa8b8',8);
  for(let i=0;i<5;i++)art+=circle(248+(i%3)*16,mix(150,200,p),4,'#d7eef6','#6a9aab',1);
  art+=T(430,160,'Tiny droplets',14,C.teal);
  note='Warm air on a cool surface turns water vapour into droplets.';
  sub='Water vapour is one component of the air mixture.';
 }
 return scene(AIR_HEAD,AIR_DECK,art,note,sub);
}
const PURE_HEAD='Does “pure” on a packet mean one substance?';
const PURE_DECK='Section 8.2. In science, pure means one kind of particle.';
export function pure(state){
 const id=state.preset,p=state.progress||0;
 let art='',note,sub;
 if(id==='packet'){
  art+=rect(180,110,160,130,'#fffdf8','#d7c3a4',8);
  art+=T(260,160,'Pure ghee',18,C.ink,'middle',700);
  art+=rect(380,110,160,130,'#ffffff','#c45a4a',8);
  art+=T(460,155,'More than',15,C.rose,'middle',700);
  art+=T(460,178,'one substance',15,C.rose,'middle',700);
  note='On a packet, pure means nothing cheaper was mixed in.';
  sub='In science, milk, ghee, and spices can still be mixtures.';
 }else if(id==='science'){
  for(let i=0;i<8;i++)art+=circle(180+(i%4)*40,140+Math.floor(i/4)*46,12,'#087f76','#ffffff',1.2);
  art+=T(460,170,'Same particles',15,C.teal,'middle',700);
  note='A pure substance cannot be separated by a physical process.';
  sub='Every particle of that substance is the same kind.';
 }else if(id==='sugar'){
  art+=rect(230,140,70,50,'#f4efe2','#c4b48a',6);
  art+=T(265,170,'Sugar',14,C.ink);
  art+=arrow(320,165,390,165);
  for(let i=0;i<4;i++)art+=circle(420+i*28,165,8,'#e7c98a','#ffffff',1);
  note='Sugar is one substance. Its particles are one kind.';
  sub='Later the chapter shows that sugar is a compound.';
 }else if(id==='milk'){
  art+=tumbler(200,110,120,140,90,'#f7f4ef');
  [[250,180,'#f4efe2'],[280,200,'#e7e2d4'],[260,220,'#d7eef6']].forEach(([x,y,fill])=>art+=circle(x,y,6,fill,'#c4b48a',1));
  art+=T(460,170,'Milk',16,C.ink,'middle',700);
  note='Milk has more than one substance in it.';
  sub='So do packed fruit juice and soil. They are mixtures.';
 }else if(id==='salt'){
  art+=tumbler(160,120,120,130,p<0.6?80:mix(80,10,p),'#d7eef6');
  if(p>0.55)art+=ellipse(430,200,40,14,'#f7f7f7','#c5d5d4',1.5);
  art+=T(220,110,'Salt water',13,C.ink);
  art+=T(430,240,'Salt',14,C.teal);
  note='Dissolved salt can be left behind when the water evaporates.';
  sub='Evaporation is a physical separation. The salt itself is unchanged.';
 }else{
  art+=rect(150,140,80,50,'#e8f4fb','#b7d4e4',6);
  art+=tumbler(360,120,110,120,70,'#d7eef6');
  art+=T(190,220,'Ice',14,C.ink);
  art+=T(415,260,'Water',14,C.ink);
  note='Ice and water are the same substance in two states.';
  sub='Two states do not make them a mixture of different substances.';
 }
 return scene(PURE_HEAD,PURE_DECK,art,note,sub);
}
