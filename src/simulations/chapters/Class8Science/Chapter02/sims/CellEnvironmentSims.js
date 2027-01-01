import {C,T,path,rect,line,ellipse,circle,group,label,title,bottom,panel,plant,esc} from './labArt.js';
import {arrow,lens,cheekCell,animalCell,bacterium,virus,algae,stageBadge} from './bioArt.js';

function neuron(x,y,p){
 let b=path('M -86 -16 Q -102 -42 -75 -54 Q -52 -68 -35 -48 Q -8 -58 4 -28 Q 15 -5 -4 10 Q -28 40 -55 20 Q -86 39 -86 -16Z','#e5b4a7','#a97169',2)+ellipse(-43,-17,15,13,'#a88fc1','#7f6d9b',1.5)+
 path('M -81 -38 L -109 -68 L -122 -62 M -79 -40 L -105 -87 M -91 -9 L -126 -14 L -142 -30 M -84 11 L -117 35 L -135 30 M -58 25 L -66 62 L -83 78 M -22 5 C 34 0 63 4 112 6 S 190 12 240 8 L 275 8 M 240 8 L 271 -17 L 289 -19 M 240 8 L 270 34 L 287 36','none','#b17c74',3);
 for(let i=0;i<7;i++)b+=rect(12+i*31,-4,25,15,'#edd9ab','#c5ad7c',7);
 const px=-40+p*310; b+=circle(px,px<0?-12:5,5,'#ffb457','#b67837',1.5);
 return group(x,y,b);
}
function muscleCell(x,y,p,s=1){const l=69-15*p;return group(x,y,path(`M ${-l} 0 Q -25 -20 0 -19 Q 25 -20 ${l} 0 Q 25 20 0 19 Q -25 20 ${-l} 0Z`,'#dfab9f','#aa7469',1.6)+ellipse(0,0,13,7,'#9a78ad','#856699',1.3)+[-17,-8,9,18].map(a=>line(a,-11,a,11,'#bf887f',1)).join(''),s);}
function tube(x,y,p){return group(x,y,path('M -28 -78 H 28 V 78 H -28Z','#d9caa9','#a99473',2)+Array.from({length:8},(_,i)=>path(`M -28 ${-70+i*18} Q 0 ${-60+i*18} 28 ${-70+i*18}`,'none','#a28b65',1.4)).join('')+path('M -14 -74 V 74 M 14 -74 V 74','none','#a9cbd0',2)+Array.from({length:4},(_,i)=>{const yy=66-((i*34+p*140)%140);return circle(0,yy,4,'#65b7d8')+arrow(0,yy+8,0,yy-12,'#489cbd',1.2);}).join(''));}
export function cellFunction(preset,state,assets={}){
 const p=state.progress,phase=Math.sin(p*Math.PI);
 if(preset==='hierarchy'){
  const step=state.step,names=['Cell','Tissue','Organ','Organ system','Organism'];
  let v='';
  if(step===0)v=muscleCell(337,177,0,2.1);
  else if(step===1)v=Array.from({length:7},(_,i)=>muscleCell(337,118+i*21,0,1.65)).join('');
  else if(step===2)v=group(337,176,path('M -13 -100 Q -7 -51 18 -43 Q 68 -74 85 -21 Q 101 38 41 75 Q -16 94 -49 59 Q -69 33 -47 4 Q -29 -12 -26 -39 L -26 -100Z','#e2a18e','#ab7368',2.5)+path('M -37 9 Q -8 19 16 45 Q 36 65 68 32','none','#b77c74',2.5)+T(0,106,'Stomach (organ)',13,C.teal,'middle',700));
  else if(assets.digestive){
   v=`<image href="${esc(assets.digestive)}" x="233" y="58" width="230" height="230" preserveAspectRatio="xMidYMid meet"/>`+
   (step===3?ellipse(348,178,36,88,'none','#d98e37',2)+line(383,209,474,209,'#d98e37',1.5)+T(480,205,'Digestive system',12,C.ink,'start')+T(480,222,'Organs work together',10,C.muted,'start'):rect(241,59,214,228,'none','#dbad75',8)+T(482,170,'Human organism',13,C.ink,'start')+T(482,188,'Many organ systems',10,C.muted,'start'));
  }else v=group(345,166,path('M 0 -90 C -16 -90 -23 -71 -12 -57 L -29 -48 L -48 19 L -28 20 L -20 -10 L -19 47 L -28 109 H -6 L 0 45 L 6 109 H 28 L 19 47 L 20 -10 L 28 20 L 48 19 L 29 -48 L 12 -57 C 23 -71 16 -90 0 -90Z','#e1baa2','#b9927f',2)+path('M 0 -65 V -10 Q 25 -20 20 4 Q -1 18 0 25 Q 20 30 -10 45 T 12 59','none','#b97666',8));
  let ladder='';for(let i=0;i<5;i++){const y=75+i*47;ladder+=rect(27,y,154,31,i===step?'#dcefe8':'#f4f8f7',i===step?'#79b6a8':'#dbe8e5',7)+T(104,y+20,names[i],13,i===step?C.teal:C.muted,'middle',i===step?700:500)+(i<4?arrow(104,y+33,104,y+44,'#91aaa8',1.3):'');}
  const messages=['One muscle cell is a basic living unit.','Similar muscle cells cooperate as tissue.','Several tissues form a stomach.','Digestive organs cooperate as an organ system.','Many organ systems make a multicellular organism.'];
  return title('Cells work together','Cell → tissue → organ → organ system → organism')+ladder+v+bottom(messages[step],'Unicellular organisms do not have these five organisational levels.');
 }
 if(preset==='division'){
  const cells=p<.33?1:p<.66?2:4;
  return title('Cells can multiply','Introductory concept only • not detailed cell-cycle stages')+
   Array.from({length:cells},(_,i)=>animalCell(320+(i-(cells-1)/2)*120,175,cells===1?1.3:.6,'',2)).join('')+
   T(320,286,`${cells} illustrated cell${cells===1?'':'s'}`,16,C.teal,'middle',700)+bottom('New cells can arise from existing cells.','This is a simplified sequence, not a timed biological model.');
 }
 if(preset==='nerve'){
  return title('Nerve cell: a long, branched shape','A simplified signal travels along the cell')+
  neuron(205,174,p)+T(163,72,'Branching ends',12,C.muted)+line(163,80,82,109,C.muted,1)+T(162,245,'Cell body',12,C.muted)+line(164,236,162,196,C.muted,1)+T(388,214,'Long fibre',12,C.muted)+line(388,202,388,184,C.muted,1)+T(489,99,'Signal direction',12,C.teal)+arrow(315,112,486,112,C.teal,2)+
  bottom('A long nerve cell helps transmit messages over distance.','Signal motion is conceptual, not membrane voltage.');
 }
 if(preset==='muscle'){
  let walls=path('M 348 85 Q 305 140 335 202 Q 354 260 348 292 H 487 Q 477 250 500 204 Q 530 144 487 85Z','#f0c9bf','#c18e80',2)+path('M 393 88 Q 385 145 397 194 Q 409 250 393 289 H 442 Q 423 250 440 194 Q 452 145 442 88Z','#fff5e8','#d4a99a',2);
  let yy=113+p*140;walls+=ellipse(418,yy,20,14,'#c99b72','#a37b55',1.5)+path(`M 361 ${yy-17} Q 377 ${yy} 399 ${yy-8} M 475 ${yy-17} Q 458 ${yy} 438 ${yy-8}`,'none','#b47773',6);
  return title('Muscle cells: contraction and movement','Food-pipe muscles coordinate to move food')+
   panel(22,73,282,218)+label(163,96,'Spindle-shaped cells')+muscleCell(163,148,phase,1.5)+muscleCell(163,192,phase,1.5)+label(163,248,phase>.55?'Contracted':'Relaxed')+
   walls+arrow(547,110,547,267,C.teal,2.4)+T(552,193,'Food',11,C.muted,'start')+
   bottom('Contraction and relaxation help move food through the food pipe.','Schematic coordinated motion, not muscle biochemistry.');
 }
 if(preset==='xylem'){
  return title('Water-conducting plant cells','Tube-like cells provide a path for water')+
   plant(149,205,.8,'Suitable',true)+path('M 149 252 Q 126 279 106 290 M 149 251 Q 168 275 188 290','none','#a37c57',3)+arrow(149,248,149,116,'#4d9ebe',3)+line(222,165,342,164,'#9bbbbb',1.8,'stroke-dasharray="4 4"')+
   lens(459,164,92,tube(459,164,p),'xylem')+label(459,276,'Simplified conducting tube')+bottom('Water can travel through connected conducting cells in a plant.','The diagram illustrates direction, not the full transport mechanism.');
 }
 return title('Cheek cells: a protective lining','Flat cells closely arranged to form a surface')+
  panel(26,72,588,218)+Array.from({length:12},(_,i)=>cheekCell(96+(i%6)*90,148+Math.floor(i/6)*74,.76,i*13%35)).join('')+
  circle(83+p*470,99,8,'#dca169','#ba8357',1.4)+T(320,92,'Surface',11,C.muted)+label(320,277,'Layer of flat cells')+bottom('Flat cells form a lining that covers and protects a surface.','Representative cell shapes and sizes are schematic.');
}
export function virusDependence(preset,state){
 if(preset==='compare')return title('Virus versus bacterium','Schematic references • not to scale')+panel(24,65,286,229)+panel(330,65,286,229)+virus(167,167,2.2)+bacterium(456,167,1.08)+label(167,248,'Virus • not a cell')+label(475,248,'Bacterium • a cell')+T(167,269,'Genetic material + protective coat',11,C.muted)+T(475,269,'Membrane, cytoplasm, DNA',11,C.muted)+bottom('Viruses need a compatible living host to multiply.','Viruses and bacteria are different; no real infection experiment.');
 const p=preset==='compatibility'?1:state.progress,compatible=preset!=='compatibility'||state.choice==='Compatible host';
 let left=panel(20,68,290,226)+label(165,89,'No compatible living host')+virus(165,173,1.3)+T(165,268,'No multiplication',13,C.teal,'middle',650);
 let right=panel(330,68,290,226)+label(475,89,compatible?'Compatible living host':'Incompatible living host')+animalCell(475,174,.87,'',2)+
 (compatible?Array.from({length:1+Math.floor(p*5)},(_,i)=>virus(445+(i%3)*30,144+Math.floor(i/3)*38,.4)).join(''):virus(354,109,.4))+T(475,268,compatible&&p>0?'More virus particles shown':'No multiplication shown',13,C.teal,'middle',650);
 return title('Viruses depend on living host cells','Conceptual dependence only • no experimental infection procedure')+left+right+bottom('Only a compatible host permits viral multiplication.','The pictured number and timing are illustrative, not measured infection data.');
}

function roots(x,y,nodules=true,s=1){
 let b=path('M 0 -85 V 0 Q -3 22 3 68 M 0 9 Q -36 23 -59 54 M 0 15 Q 45 20 61 53 M -18 22 L -42 49 M 27 25 L 47 67 M 3 40 L -22 70','none','#a1805c',3);
 for(let i=0;i<4;i++){const dir=i%2?-1:1,yy=-20-i*16;b+=path(`M 0 ${yy} Q ${dir*23} ${yy-23} ${dir*45} ${yy-16} Q ${dir*35} ${yy+8} 0 ${yy}Z`,'#7db96c','#518c52',1.4);}
 if(nodules)b+=[[-17,24],[18,23],[-35,40],[35,40],[1,47],[-48,50],[47,55]].map(([a,c])=>ellipse(a,c,6,8,'#d6b28f','#ae8969',1.4)).join('');
 return group(x,y,b,s);
}
export function rhizobium(preset,state,assets={}){
 const p=state.progress;
 if(preset==='nodules'){
  const rightArt=state.revealed
   ? lens(450,164,90,ellipse(450,164,68,50,'#ddba96','#a9856a',2)+ellipse(450,164,52,36,'#eed5bb','#c1977c',1.5)+Array.from({length:14},(_,i)=>bacterium(416+(i*27)%68,142+(i*16)%44,.11)).join(''),'nodule')
   : assets.rootNodules
    ? rect(358,72,188,186,'#ffffff','#deeae8',10)+`<image href="${esc(assets.rootNodules)}" x="366" y="80" width="172" height="170" preserveAspectRatio="xMidYMid meet"/>`
    : lens(450,164,90,ellipse(450,164,68,50,'#ddba96','#a9856a',2)+ellipse(450,164,52,36,'#eed5bb','#c1977c',1.5)+ellipse(450,164,30,20,'#d2aa88','#b28a69'),'nodule');
  return title('Rhizobium in legume root nodules','Cowpea root • representative cutaway')+
   rect(39,181,274,103,'#e9d7bc','#d6c1a5',6)+roots(178,190,true,1.1)+T(178,71,'Cowpea plant',13,C.teal)+line(210,200,358,164,'#9bbaba',1.8,'stroke-dasharray="5 4"')+
   rightArt+
   label(450,276,state.revealed?'Rhizobium schematic':assets.rootNodules?'Root nodule diagram (Public domain)':'Root nodule cutaway')+bottom('Compatible Rhizobium bacteria live in nodules on some legume roots.','Select Zoom to inspect the bacteria; not to scale.');
 }
 if(preset==='nitrogen'){
  const xx=140+p*120;
  return title('Nitrogen fixation in a root nodule','Conceptual movement and conversion • no numeric yield')+
  circle(125,132,50,'#dcebf2','#a7c8d5',2)+T(125,128,'N₂',28,C.teal,'middle',700)+T(125,150,'Air nitrogen',11)+arrow(176,133,251,158,C.teal,2)+
  ellipse(311,176,59,46,'#e8c8ab','#b18a71',2)+Array.from({length:7},(_,i)=>bacterium(282+(i*23)%60,156+(i*17)%41,.16)).join('')+T(311,241,'Compatible bacteria',12,C.muted)+circle(xx,132+(xx-140)*.3,5,'#e2b051')+
  arrow(373,179,446,177,C.teal,2)+roots(507,172,true,.9)+T(507,278,'Plant-usable nitrogen',12,C.teal,'middle',650)+
  bottom('Nitrogen-fixing bacteria convert nitrogen gas into forms plants can use.','The benefit depends on the plant, bacteria, soil and crop management.');
 }
 const rotation=preset==='rotation',has=state.choice==='Compatible bacteria'||rotation;
 let body=title(rotation?'Crop rotation and soil fertility':'Compare legume and non-legume roots','Qualitative contribution • not a fertiliser recommendation');
 if(rotation){
  const step=state.step;body+=rect(42,181,556,103,'#e6d4b9','#d0baa0',5);
  if(step===0)body+=roots(230,187,true,1.03)+roots(417,187,true,1.03);
  if(step===1)body+=Array.from({length:16},(_,i)=>path(`M ${78+i*32} 211 q 10 -9 20 2 q -10 13 -20 -2Z`,'#c1a36b','#a18a58',1)).join('')+Array.from({length:10},(_,i)=>circle(90+i*48,250,4,'#6aa18b'));
  if(step===2)body+=roots(230,187,false,1.03)+roots(417,187,false,1.03)+Array.from({length:10},(_,i)=>circle(90+i*48,250,4,'#6aa18b'));
  body+=label(320,76,['Legume crop with suitable nodules','Crop residues return to soil','Next crop may use recycled nutrients'][step])+stageBadge(step,3);
 }else{
  body+=rect(25,182,280,101,'#e6d4b9','#d0baa0',5)+rect(335,182,280,101,'#e6d4b9','#d0baa0',5)+roots(165,188,has,.99)+roots(475,188,false,.99)+label(165,80,'Legume')+label(475,80,'Non-legume')+T(165,300,has?'Compatible nodules shown':'No compatible nodules shown',12,C.muted)+T(475,300,'No legume nodules',12,C.muted);
 }
 return body+bottom(rotation?'Legume residues may contribute nitrogen to subsequent crops.':'Legume-associated fixation is possible with compatible bacteria.','Fertiliser need depends on the crop, soil and local conditions.');
}
function fish(x,y,s=1){return group(x,y,ellipse(0,0,27,14,'#e1a36e','#b87b58',1.5)+path('M 25 0 L 48 -17 L 48 17Z','#d99165','#b87b58',1.3)+circle(-13,-4,3,'#314a4c'),s);}
function pondScene(x,y,w,h,quantity,p,light=true,habitat=false){
 let b=rect(x,y,w,h,'#c8e7e5','#82b9b8',10)+ellipse(x+w-43,y+30,23,12,light?'#f5d17d':'#a8bdc1')+
  path(`M ${x+4} ${y+h-12} Q ${x+w/2} ${y+h-30} ${x+w-4} ${y+h-12} V ${y+h-2} H ${x+4}Z`,'#d8ccac','#c1b18e',1);
 for(let i=0;i<quantity;i++){const xx=x+20+(i*43)%(w-40),yy=y+55+(i*31)%(h-80);b+=algae(xx,yy,.15,'Chlorella');if(i<(light?8:2)){const by=yy-((p*(light?54:23)+i*7)%51);b+=circle(xx+4,by,3,'#eefcfc','#86c0cf',1);}}
 b+=fish(x+w*.63,y+h*.67,.75);
 if(habitat)b+=path(`M ${x+3} ${y+4} Q ${x+w/2} ${y+42} ${x+w-4} ${y+8} V ${y+34} Q ${x+w/2} ${y+62} ${x+3} ${y+27}Z`,'#a7a9a1','none',1);
 return b;
}
export function microalgae(preset,state){
 const p=state.progress,c=state.choice;
 if(preset==='specimens'){
  return title('Meet representative photosynthetic microbes','Schematic forms • not to scale')+
  lens(213,160,96,algae(213,164,state.revealed?.95:.78,c),'microalgae')+label(213,276,c)+
  panel(368,114,248,132)+T(492,143,c==='Spirulina (cyanobacterium)'?'Cyanobacterium':'Microalga',15,C.teal,'middle',700)+T(492,171,c==='Diatom'?'Patterned silica shell':c==='Chlorella'?'Single green cell':'Spiral filament',12,C.muted)+T(492,199,'Representative illustration',11,C.muted)+
  bottom('Photosynthetic microorganisms are diverse.','Spirulina is a cyanobacterium, not a eukaryotic alga.');
 }
 if(preset==='food'){
  return title('Microalgae support aquatic food chains','Illustrated transfer of food and energy')+
  algae(105,165,.85,'Chlorella')+arrow(160,165,255,165,C.teal,2.5)+group(320,165,ellipse(0,0,29,45,'#ddc6a4','#b49d7d',1.7)+ellipse(0,-31,17,13,'#e2d3b3','#b49d7d',1)+path('M -10 -41 Q -31 -61 -35 -42 M 10 -41 Q 31 -61 35 -42','none','#ba9f80',2)+circle(0,-30,4,'#594a3e'))+arrow(370,165,462,165,C.teal,2.5)+fish(532,165,1.32)+circle(170+p*276,165,5,'#e0a747')+
  label(105,249,'Microalgae')+label(320,249,'Small aquatic consumer')+label(532,249,'Fish')+bottom('Microalgae form a food source at the base of many aquatic food chains.','This simplified pathway is one of many possible food connections.');
 }
 const light=preset!=='light'||c==='Light available',q=preset==='abundance'&&c==='Few algae'?4:14;
 return title(preset==='habitat'?'Habitat changes affect microalgae':'Microalgae and oxygen production','Conceptual photosynthetic oxygen release • bubbles are illustrative')+
 pondScene(24,80,286,209,preset==='habitat'?14:q,p,light,false)+
 (preset==='habitat'?pondScene(330,80,286,209,5,p*.45,false,true):lens(476,164,90,algae(476,158,.9,'Chlorella')+Array.from({length:light?5:2},(_,i)=>circle(444+i*16,132-((p*(light?28:12)+i*10)%32),5,'#e5f8fb','#82b5c2',1)).join(''),'algaeZoom'))+
 label(166,300,preset==='habitat'?'Suitable habitat':light?'Light available':'Reduced light')+(preset==='habitat'?label(474,300,'Reduced light / altered habitat'):label(474,274,'Magnified photosynthetic cell'))+
 bottom(light?'Photosynthesis can release oxygen when sufficient light is available.':'Reduced light can reduce photosynthetic oxygen production.','Net dissolved oxygen also depends on respiration and other processes.');
}
export function oilCleanup(preset,state){
 const p=state.progress,better=preset==='cleanup'||state.choice==='Suitable conditions';
 const shore=(x,assisted)=>{
  const w=283,y=75,h=211,remaining=assisted?1-p*(better?.68:.3):1-p*.13;
  const rx=88*remaining,ry=46*remaining;
  let art=rect(x,y,w,h,'#bce0df','#8fbfbc',10)+path(`M ${x+5} ${y+h-5} Q ${x+55} ${y+140} ${x+100} ${y+163} T ${x+w-5} ${y+145} V ${y+h-5}Z`,'#e3c799','#b9a178',1.5)+ellipse(x+137,y+102,rx,ry,'#5f5147','#4a4039',1.5);
  if(assisted)art+=Array.from({length:8},(_,i)=>bacterium(x+88+(i*21)%100,y+85+(i*19)%42,.16)).join('');
  return art;
 };
 return title('Microbial-assisted oil cleanup','Illustrative comparison • no real cleanup rates or release procedure')+
 label(166,65,'Reference area')+label(474,65,'Suitable oil-degrading microbes')+shore(24,false)+shore(330,true)+T(320,305,better?'Conditions support microbial activity':'Less suitable conditions can limit activity',12,C.muted)+
 bottom('Some microorganisms can break down certain components of oil.','Outcomes depend on site conditions; this is not a professional cleanup method.');
}
