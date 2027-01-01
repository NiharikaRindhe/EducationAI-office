import {C,T,path,rect,line,ellipse,circle,group,label,title,bottom,bench,panel,beaker,esc} from './labArt.js';
import {slide,microscope,dropper,bottle,flask,lens,ant,onion,field,greenCell,animalCell,bacterium,amoeba,paramecium,algae,yeast,mould,stageBadge,cheekCell} from './bioArt.js';

export function magnification(preset,state,assets={}){
 const c=state.choice;
 if(preset==='cork'){
  const tool=c!=='Naked eye',hi=c==='High power',focused=state.revealed;
  const fx=440,fy=164,fr=98;
  const scopeArt=assets.compoundMicroscope
   ? rect(42,68,200,206,'#ffffff','#deeae8',10)+`<image href="${esc(assets.compoundMicroscope)}" x="50" y="76" width="184" height="190" preserveAspectRatio="xMidYMid meet"/>`
   : microscope(142,172,.93);
  return title('From naked eye to microscope','Prepared cork specimen • schematic field, not a calibrated micrograph')+
   scopeArt+T(142,294,'Compound microscope',13,C.teal,'middle',650)+
   field(fx,fy,fr,'cork',0,'cork',hi?1.35:.82)+
   (!tool?circle(fx,fy,fr-2,'#eee1c9','#62868a',3)+rect(fx-36,fy-28,72,52,'#ceab79','#a68159',6)+T(fx,fy+58,'Tiny cork piece',12):!focused?circle(fx,fy,fr-3,'#e9e7ce','none',1)+T(fx,fy+4,'Out of focus',15,C.muted):'')+
   label(fx,fy+fr+20,c)+bottom(!tool?'Without a microscope the cell pattern is not resolved.':focused?'The field reveals box-like spaces in cork.':'Select Focus to inspect the prepared specimen.','Magnification enlarges a resolved image; it does not invent detail.');
 }
 const enlarged=c!=='Naked eye',object=preset==='letters'?'Letters on a page':'Ant';
 let art=title('From naked eye to magnifying tools','Compare the original object and its apparent size')+
 panel(24,60,274,224)+panel(342,60,274,224)+label(161,83,'Naked eye')+label(479,83,c);
 if(preset==='letters'){
  const page=(x,y)=>group(x,y,rect(-92,-64,184,129,'#fff9ee','#c6b897',7)+line(0,-60,0,63,'#d1c3a9',1)+[-43,-24,-5,14,33].map(a=>T(-44,a,'science',10,C.ink)+T(43,a,'living world',10,C.muted)).join(''));
  const sheet=(x,y)=>group(x,y,rect(-92,-64,184,129,'#fff9ee','#c6b897',7));
  const r=c==='Water-filled flask'?60:70;
  art+=page(161,182)+(enlarged?sheet(479,182):page(479,182));
  if(enlarged)art+=lens(479,176,r,T(479,170,'science',26,C.ink,'middle',700)+T(479,196,'living world',15,C.muted),'mag')+(c==='Water-filled flask'?path(`M 449 ${176-r+6} V ${176-r-6} H 509 V ${176-r+6}`,'none','#95b5bd',5):line(479+r-6,176+r-14,479+r+18,176+r+14,'#62868a',8));
 }else{
  art+=ant(161,181,.7);
  if(enlarged)art+=lens(479,176,70,ant(479,180,1.2),'ant')+line(540,230,568,256,'#62868a',8);
  else art+=ant(479,181,.7);
 }
 return art+T(320,305,object,13,C.muted)+bottom(enlarged?'The tool makes the object appear larger.':'The object is viewed without an optical aid.', 'A lens helps reveal detail within the limits of its resolution.');
}

const ONION_STEPS=['Thin inner peel','Safranin stain','Rinse','Transfer flat peel','Add glycerin','Lower coverslip','Blot excess','Observe'];
const CHEEK_STEPS=['Virtual sample','Spread on slide','Methylene blue','Add glycerin','Lower coverslip','Blot excess','Observe'];
function stageIllustration(kind,step,last,assets={}){
 const isOnion=kind==='onion',name=(isOnion?ONION_STEPS:CHEEK_STEPS)[step];
 if(step===last){
  const leftArt=isOnion&&assets.onionCells
   ? rect(32,68,196,204,'#0f172a','#deeae8',10)+`<image href="${esc(assets.onionCells)}" x="40" y="76" width="180" height="188" preserveAspectRatio="xMidYMid meet"/>`
   : microscope(130,186,.85);
  return leftArt+field(440,164,98,kind,0,'slide',.9)+label(130,292,isOnion&&assets.onionCells?'Real stained onion cells (CC BY 4.0)':'Prepared slide')+label(440,282,isOnion?'Closely packed rectangular cells':'Flat irregular cells');
 }
 let body=bench(28,249,584)+T(320,68,name,16,C.teal,'middle',700);
 if(step===0){
  body+=isOnion?onion(172,165,.93)+path('M 242 155 Q 283 126 305 165 L 280 209 Q 248 202 242 155Z','#f0d3c8','#c89991',2)+path('M 343 133 L 247 160 M 343 142 L 250 167','none','#78939b',3)+T(172,235,'Onion bulb',12)+T(283,231,'Thin inner peel',12):group(250,179,cheekCell(0,0,1.45)+cheekCell(74,26,1.2,17)+cheekCell(-66,27,1.1,-18))+T(320,246,'Prepared virtual cheek-cell sample',12);
 }else{
  const stain= isOnion?step>=1:step>=2;
  const cover=isOnion?step>=5:step>=4;
  body+=slide(310,211,kind,cover,stain,1.55);
  if((isOnion&&step===1)||(!isOnion&&step===2)){
   body+=bottle(175,220,isOnion?'Safranin':'Blue',isOnion?'#d18d95':'#8ba7d8')+dropper(310,165,.78,true)+T(490,157,isOnion?'30-second stain step':'1-minute stain step',12,C.muted);
  }else if(isOnion&&step===2){
   body+=beaker(170,225,.6,'#b4e2ef',90,112)+dropper(307,165,.82,true)+T(474,180,'Rinse excess stain',12);
  }else if((isOnion&&step===3)||(!isOnion&&step===1)){
   body+=path('M 438 136 L 310 204 M 438 146 L 310 210','none','#73949b',3)+T(460,122,isOnion?'Lay peel flat':'Spread sample',12);
  }else if((isOnion&&step===4)||(!isOnion&&step===3)){
   body+=bottle(165,220,'Glycerin','#dce9e1')+dropper(310,165,.78,true)+T(480,178,'Glycerin drop',12);
  }else if((isOnion&&step===5)||(!isOnion&&step===4)){
   body+=path('M 280 199 L 357 141 L 405 153 L 328 211Z','#cde7ed','#86b2bd',1.5,'opacity=".9"')+path('M 435 135 L 357 141','none','#7b9398',2)+T(438,121,'Lower gently',12);
  }else{
   body+=path('M 403 192 L 491 176 L 514 208 L 426 224Z','#f5e9d3','#c7b99d',1.5)+T(469,237,'Blot excess',12);
  }
 }
 return body+stageBadge(step,last+1);
}
export function slides(preset,state,assets={}){
 if(preset==='compare'){
  const lab=state.revealed;
  return title('Compare the prepared slides','Representative schematic microscope fields • not to scale')+
  label(166,68,'Onion bulb peel')+label(474,68,'Human cheek cells')+
  field(166,156,86,'onion',0,'onionCompare',.95)+field(474,156,86,'cheek',0,'cheekCompare',.95)+
  (lab?T(166,262,'Cell wall • nucleus • cytoplasm',12,C.teal)+T(474,262,'Membrane • nucleus • cytoplasm',12,C.teal)+T(166,278,'Membrane shown schematically',10,C.muted)+T(474,278,'No cell wall',12,C.muted):'')+
  bottom('Both samples have cells with a nucleus and cytoplasm.','The onion bulb peel has a cell wall and normally lacks green chloroplasts.');
 }
 const isOnion=preset==='onion';const last=(isOnion?ONION_STEPS:CHEEK_STEPS).length-1;
 const step=state.step;
 return title(isOnion?'Prepare an onion peel slide':'Prepare a virtual cheek-cell slide','Guided virtual demonstration • no real sample or stain handling')+
 stageIllustration(preset,step,last,assets)+
 bottom(step===last?'Observe the cell shape and visible nucleus.':'Advance the preparation one step at a time.',step===last?'Stain colour is illustrative, not the natural colour of the cells.':'This is an entirely virtual teaching activity.');
}
const PARTS={
 'Cell wall':['Support and protection','Rigid outer layer in typical plant cells.'],
 'Cell membrane':['Controls exchange','Separates the cell interior from its surroundings.'],
 Cytoplasm:['Site of many cell activities','Jelly-like interior around cell structures.'],
 Nucleus:['Contains genetic material','Controls many activities in a typical cell.'],
 Vacuole:['Storage','Large central vacuole in a typical green plant cell.'],
 Chloroplast:['Photosynthesis','Contains chlorophyll in green plant cells.'],
 Mitochondrion:['Releases usable energy','A site of cellular respiration.'],
 Nucleoid:['Genetic material','No membrane-bound nucleus in a bacterium.']
};
const PLANT_BUILD=['Membrane and cytoplasm','Nucleus','Cell wall','Large vacuole','Chloroplasts','Mitochondria'];
const ANIMAL_BUILD=['Membrane and cytoplasm','Nucleus','Small vacuole','Mitochondria'];
export function cellDiversity(preset,state){
 const c=state.choice;
 if(preset==='shared'){
  const rows=[['Cell membrane','Yes','Yes','Yes'],['Cytoplasm','Yes','Yes','Yes'],['Membrane-bound nucleus','Yes','Yes','—'],['Cell wall','Yes','—','Yes'],['Chloroplast','Yes','—','—'],['Nucleoid','—','—','Yes']];
  let a=title('Which structures are shared?','Selected representative green plant, animal and bacterial cells')+
   greenCell(338,91,.28)+animalCell(443,91,.28)+bacterium(549,91,.29)+label(338,130,'Green plant')+label(443,130,'Animal')+label(549,130,'Bacterium');
  for(let i=0;i<rows.length;i++){const yy=151+i*24;a+=rect(27,yy-16,586,23,i%2?'#f5f9f7':'#eaf4ef','none',4)+T(43,yy,rows[i][0],12,C.ink,'start')+[338,443,549].map((x,j)=>T(x,yy,rows[i][j+1],15,rows[i][j+1]==='Yes'?C.teal:C.muted,'middle',700)).join('');}
  return a+bottom('Membrane and cytoplasm occur in all three selected cells.','Typical cells shown; fungi also have cell walls but no chloroplasts.');
 }
 if(preset==='number'){
  let a,b,ta,tb;
  if(c==='Yeast / mould'){a=yeast(161,175,1.8,true);b=mould(479,175,1.25);ta='Yeast: single-celled fungus';tb='Mould: multicellular filaments';}
  else if(c==='Amoeba / animal'){a=amoeba(161,168,1.12);b=Array.from({length:6},(_,i)=>cheekCell(404+(i%3)*76,140+Math.floor(i/3)*64,.55,i*12)).join('');ta='Amoeba: one cell';tb='Animal: many cells';}
  else {a=bacterium(150,170,.8);b=Array.from({length:6},(_,i)=>greenCell(404+(i%3)*76,138+Math.floor(i/3)*68,.24,'',6)).join('');ta='Bacterium: one cell';tb='Plant: many cells';}
  return title('Unicellular and multicellular life','Representative examples • not to scale')+panel(25,67,280,224)+panel(335,67,280,224)+a+b+label(165,266,ta)+label(475,266,tb)+bottom('One cell can carry out the life functions of a unicellular organism.','In a multicellular organism, many cells cooperate.');
 }
 const build=preset==='buildPlant'||preset==='buildAnimal',plantMode=preset==='plant'||preset==='buildPlant',bacteriaMode=preset==='bacteria';
 let cell,part=c,desc,shape;
 if(build){const list=plantMode?PLANT_BUILD:ANIMAL_BUILD;part=list[state.step];desc=['Build step',part];cell=plantMode?greenCell(220,177,1.22,'',state.step+1):animalCell(220,177,1.22,'',state.step+1);}
 else if(plantMode){cell=greenCell(225,177,1.27,c);desc=PARTS[c];}
 else if(bacteriaMode){cell=bacterium(189,175,1.28,c);desc=c==='Cell wall'?['Support and protection','Protective layer around a typical bacterium.']:PARTS[c];}
 else{cell=animalCell(220,177,1.27,c);desc=PARTS[c];}
 if(c==='Vacuole'&&!plantMode)desc=['Storage','A small vacuole is shown in this representative animal cell.'];
 const heading=build?'Build a representative cell':bacteriaMode?'Explore a bacterial cell':plantMode?'Explore a green plant cell':'Explore an animal cell';
 const parts=plantMode?PLANT_BUILD:ANIMAL_BUILD;
 shape=build?T(220,294,plantMode?'Plant cell':'Animal cell',13,C.teal,'middle',650):T(220,294,'Schematic cell • not to scale',12,C.muted);
 const words=desc[1].split(' ');let lines=[],row='';for(const w of words){if((row+' '+w).length>31){lines.push(row);row=w;}else row+=(row?' ':'')+w;}if(row)lines.push(row);
 return title(heading,'Select a part or reveal the next assembly layer')+cell+shape+
 panel(382,98,238,155)+T(501,122,part,16,C.teal,'middle',700)+T(501,150,desc[0],13,C.ink,'middle',650)+lines.map((str,i)=>T(501,179+i*16,str,12,C.muted)).join('')+
 (build?T(501,239,`Part ${state.step+1} of ${parts.length}`,11,C.teal):'')+
 bottom(bacteriaMode?'Bacterial DNA lies in a nucleoid, not a membrane-bound nucleus.':'Cell shapes and colours are schematic, not universal.',plantMode?'Green leaf cell differs from an onion bulb epidermal cell.':'Typical representative cell structures.');
}

const GALLERY={protozoa:['Amoeba','Paramecium'],algae:['Chlamydomonas','Spirogyra','Diatom'],fungi:['Yeast','Bread mould'],bacteria:['Rod','Sphere','Spiral']};
function specimen(kind,choice,x,y,s,p=0){
 if(kind==='protozoa')return choice==='Amoeba'?amoeba(x,y,s,p):paramecium(x,y,s,p);
 if(kind==='algae')return algae(x,y,s,choice);
 if(kind==='fungi')return choice==='Yeast'?yeast(x,y,s):mould(x,y,s);
 return bacterium(x,y,s,'',choice);
}
const OBSERVATIONS={'Amoeba':['Changing shape','Extensions help movement.'],'Paramecium':['Slipper-like outline','Cilia help movement.'],'Chlamydomonas':['Single-celled alga','Flagella help movement.'],'Spirogyra':['Green filaments','Spiral chloroplasts in cells.'],'Diatom':['Patterned shell','Representative photosynthetic form.'],'Yeast':['Oval cells','Budding is shown.'],'Bread mould':['Branching filaments','Spore-bearing structures shown.'],'Rod':['Rod-shaped form','Shape alone cannot identify species.'],'Sphere':['Rounded form','Shape alone cannot identify species.'],'Spiral':['Curved form','Shape alone cannot identify species.']};
export function microbes(preset,state,assets={}){
 if(preset==='pond'||preset==='soil'){
  const soil=preset==='soil',last=soil?5:4,step=state.step,final=step===last;
  let body=title(soil?'Explore microbes in soil suspension':'Explore a pond-water sample','Virtual sample preparation • curated schematic microscope field');
  if(final)return body+microscope(124,184,.87)+field(438,164,98,preset,state.progress,'sample',.85)+label(124,292,'Prepared microscope slide')+label(438,280,soil?'Fungi, algae and other forms':'Amoeba, Paramecium and algae')+
  bottom('A sample can contain a variety of microorganisms.','The illustrated field is not a guarantee of organisms in every real sample.');
  body+=bench(28,270,584);
  if(soil){
   const settled=step>=2;body+=group(179,227,rect(-58,-133,116,133,'#e9f5f6','#8fb3be',7)+rect(-54,-83,108,80,settled?'#c7d9d2':'#b9a187','none',3)+rect(-54,-(settled?28:12),108,settled?28:12,'#947657','none',3)+Array.from({length:24},(_,i)=>circle(-47+(i*31)%94,settled?-5-(i%3)*6:-7-(i*17)%70,2,'#a3886c')).join(''))+T(179,244,step===0?'Soil and water':step===1?'Mixed suspension':'Settling separates layers',12,C.muted);
   if(step===1)body+=path('M 216 100 L 159 204','none','#719093',5)+path('M 145 178 Q 180 165 214 180','none','#769b99',2);
   if(step>=3)body+=dropper(179,130,.7,true)+T(103,88,'Upper liquid',12,C.teal);
   if(step>=4)body+=slide(464,220,'soil',true,true,1.25)+dropper(464,165,.8,true);
  }else{
   body+=ellipse(161,199,108,48,'#bce5df','#7cb6ad',2)+Array.from({length:8},(_,i)=>path(`M ${86+i*22} 197 q -10 -35 4 -46 q 4 27 12 46Z`,'#81ba79','#609d65',1)).join('')+T(161,256,'Virtual pond sample',12,C.muted)+dropper(step===0?161:465,155,1,true)+slide(465,220,'pond',step>=2,true,1.2);
  }
  const stages=soil?['Soil and water','Stir the suspension','Allow settling','Sample upper liquid','Prepare slide','Observe field']:['Pond sample','Place a virtual drop','Lower coverslip','Focus the microscope','Observe field'];
  return body+label(320,76,stages[step])+stageBadge(step,last+1)+bottom('Advance one preparation step at a time.','No real pond or soil sample is needed.');
 }
 if(preset==='groups'){
  const groups=[['Protozoa',amoeba(85,155,.55),'Varied shape / motion'],['Algae',algae(242,155,.65,'Spirogyra'),'Photosynthetic forms'],['Fungi',mould(398,155,.62),'Yeast or filaments'],['Bacteria',bacterium(552,155,.48),'Varied simple shapes']];
  return title('Compare microorganism groups','Representative diagrams • not a size comparison')+groups.map(([n,art,clue],i)=>panel(9+i*157,68,151,208)+T(85+i*157,93,n,13,C.teal,'middle',700)+art+T(85+i*157,245,clue,9.8,C.muted)).join('')+
   bottom('Observe a combination of characteristics, not colour or shape alone.','Bacterial shapes are shown as higher-power schematic references.');
 }
 const choice=state.choice,wide=choice==='Spirogyra'||choice==='Bread mould',zoom=state.revealed?(wide?.95:1.12):(wide?.72:.88),p=state.progress;
 const selectedSpec=specimen(preset,choice,220+(preset==='protozoa'?p*8:0),166,zoom,p);
 const info=OBSERVATIONS[choice];
 const showRealPara=preset==='protozoa'&&choice==='Paramecium'&&assets.paramecium;
 return title('Microorganism explorer',preset==='bacteria'?'Higher-power schematic bacterial reference • not to scale':'Representative schematic specimen • not a real micrograph')+
  lens(220,162,98,selectedSpec,'specimen')+T(220,286,choice,14,C.teal,'middle',700)+
  (showRealPara
   ? panel(375,68,246,96)+T(498,94,info[0],14.5,C.ink,'middle',700)+T(498,120,info[1],11.5,C.muted)+T(498,144,'Illustrative movement speed',10.5,C.teal)+
     rect(375,172,246,132,'#ffffff','#deeae8',10)+`<image href="${esc(assets.paramecium)}" x="383" y="178" width="230" height="106" preserveAspectRatio="xMidYMid meet"/>`+T(498,297,'Paramecium micrograph (CC BY-SA 3.0)',9.5,C.muted)
   : panel(375,111,246,138)+T(498,137,info[0],15,C.ink,'middle',700)+T(498,168,info[1],11.5,C.muted)+
     T(498,197,preset==='protozoa'?'Illustrative movement speed':preset==='bacteria'?'Different forms, not species IDs':'Use Magnify to enlarge the diagram.',11,C.teal))+
  bottom('Inspect the visible features in this representative example.','Digital enlargement does not reveal unresolved real microscope detail.');
}
