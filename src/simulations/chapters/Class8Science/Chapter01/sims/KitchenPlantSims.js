import {C,T,path,line,ellipse,circle,group,label,title,bottom,bench,pan,plant,doughBowl,trend} from './labArt.js';
const finished=p=>p>=.999;
function pairLabels(a,b){return label(165,70,a)+label(475,70,b)+line(320,57,320,292);}
function conditions(a,b,same){return T(165,281,a,12,C.ink,'middle',650)+T(475,281,b,12,C.ink,'middle',650)+T(320,303,same,11,C.muted);}
function puffSection(x,y,top,base,shown){
 const outer=path('M -112 0 Q -92 -98 0 -98 Q 92 -98 112 0 Q 0 34 -112 0Z','url(#puri)','#a36d26',2);
 if(!shown)return group(x,y,outer+ellipse(-22,-55,45,17,'#fff0b1'));
 return group(x,y,outer+path(`M -100 -1 Q -80 ${-98+top} 0 ${-98+top} Q 80 ${-98+top} 100 -1 Q 0 ${21-base} -100 -1Z`,'#fff9e9','#b98b3c',1)+
 line(-15,-98,-15,-98+top,'#07766e',2)+line(-22,-98,-8,-98,C.teal,1.4)+line(-22,-98+top,-8,-98+top,C.teal,1.4)+
 line(45,18-base,45,18,'#ca7a31',2)+line(38,18-base,52,18,'#ca7a31',1.4)+line(38,18,52,18,'#ca7a31',1.4)+
 T(-36,-109,'Upper layer',11,C.teal)+T(52,36,'Lower layer',11,'#a75c20')+T(0,-39,'Hollow interior',13,C.muted));
}
export function puri(preset,state){
 const p=state.progress;const c=state.choice;
 if(preset==='section'){
  const variant=c==='Sample B';const revealed=state.revealed;
  return title('Compare the two surfaces','Illustrative cross-sections • not measured samples')+
   pairLabels('Reference sample','Selected sample')+
   puffSection(165,227,7,14,revealed)+puffSection(475,227,variant?10:7,variant?18:14,revealed)+
   T(165,280,'Sample A',12)+T(475,280,c,12)+
   bottom(revealed?'Compare the layer markers at the same position.':'Reveal a schematic slice to see the two layers.', 'The reason for the thickness difference is not established by this model.');
 }
 let a='Medium thickness',b=c,same='Same flour, diameter, oil condition and insertion.',factor=.65,scaleB=1,holes=0,large=false;
 if(preset==='diameter'){a='Medium diameter';same='Same thickness, flour, oil condition and insertion.';scaleB=c==='Small'?.78:1.12;factor=.8;}
 if(preset==='flour'){a='Atta';b='Maida';same='Same thickness, diameter, oil condition and insertion.';factor=.85;}
 if(preset==='oil'){a='Medium oil condition';b=c+' oil condition';same='Same dough and insertion; only oil condition changes.';factor=c==='Low'?.5:.88;}
 if(preset==='insertion'){a='Vertical insertion';b=c+' insertion';same='Same dough, diameter, flour and oil condition.';factor=c==='Angled'?.72:.62;}
 if(preset==='thickness'){b=c+' dough';factor=c==='Thin'?.9:.5;}
 if(preset==='holes'){a='Unpricked dough';b=c;same='All cooking conditions are the same.';holes=c==='Three holes'?3:1;large=c==='One large hole';factor=large?.25:holes===3?.35:.5;}
 const observed=x=>p===0?'Ready':finished(p)?(x>.75?'Puffed':'Partly puffed'):'Frying…';
 const dropping=preset==='insertion';
 const phase=dropping?(c==='Slow'?Math.max(0,p*.65):p):1;
 const angle=dropping&&c==='Angled'?25:0;
 return title(preset==='holes'?'What happens if we prick a puri?':'Change one puri condition at a time','Illustrative virtual trials • no real cooking times or guaranteed outcomes')+
 pairLabels(a,b)+bench(20,242,294)+bench(326,242,294)+
 pan(151,176,Math.max(0,(p-.2)/.8)*.95,0,false,1,phase)+pan(464,176,Math.max(0,(p-.2)/.8)*factor,holes,large,scaleB,phase,angle,c==='Off-centre hole'?26:0)+
 conditions(observed(.95),observed(factor),same)+
 bottom(p===0?'Run both samples together.':finished(p)?'Compare this possible pair of outcomes.':'Watch the dough expand in the oil.', 'The visuals illustrate investigation; real results depend on many cooking conditions.');
}
export function fairPlant(preset,state){
 const p=state.progress,mixed=preset==='mixed',water=mixed?'Less water':state.choice;
 const gB=mixed?.34:water==='Excess water'?.52:.4;
 return title('A fair plant-growth comparison','Illustrative growth, not measured plant heights')+
 label(125,65,'Plant A')+label(515,65,'Plant B')+
 plant(125,194,p,'Suitable',true)+plant(515,194,p*gB,water,!mixed)+
 group(245,115,trend(0,0,150,90,[0,p*.45,p*.7,p],[0,p*gB*.45,p*gB*.7,p*gB],{min:0,max:1}).art+T(75,-9,'Relative height',10)+T(75,105,'Trial progress',10)+T(35,120,'Plant A',10,C.teal)+T(115,120,'Plant B',10,C.amber))+
 label(125,263,'Suitable water')+label(515,263,water)+
 T(125,279,'Same seed • same soil • sunlight',10,C.muted)+T(515,279,mixed?'Same seed • same soil • less light':'Same seed • same soil • sunlight',10,C.muted)+
 T(320,302,mixed?'Water and light differ.':'Only water supply differs.',12,mixed?'#b16b22':C.teal,'middle',700)+
 bottom(mixed?'Two changed factors: the effect of water cannot be isolated.':'One changed factor makes this comparison fair.','Growth patterns are schematic, not species-specific predictions.');
}
export function risingDough(preset,state){
 const p=state.progress;let a='With yeast',b='Without added yeast',amtA=.95,amtB=0,same='Same dough, sugar, warmth and resting time.';
 if(preset==='temperature'){a='Warm dough';b=state.choice+' condition';amtB=state.choice==='Hot'?.1:.42;same='Same recipe and resting time; only temperature changes.';}
 if(preset==='sugar'){a='Sugar added';b='No added sugar';amtB=.6;same='Same flour, yeast, temperature and resting time.';}
 if(preset==='amount'){a='Yeast added';b='Less added yeast';amtB=.5;same='Same flour, sugar, temperature and resting time.';}
 const g=trend(245,84,150,75,[0,p*.3*amtA,p*.68*amtA,p*amtA],[0,p*.3*amtB,p*.68*amtB,p*amtB],{min:0,max:1});
 return title('Why does dough rise?','Illustrative dough expansion and gas bubbles')+
 label(133,73,a)+label(508,73,b)+
 doughBowl(130,195,amtA,p)+doughBowl(510,195,amtB,p)+bench(37,259,185)+bench(418,259,185)+
 T(320,73,'Relative rise',11)+g.art+T(320,174,'Resting progress',10)+T(272,188,'Left',10,C.teal)+T(368,188,'Right',10,C.amber)+
 circle(320,228,43,'#fff1cf','#c19b61',2)+Array.from({length:Math.floor(18*p)},(_,i)=>circle(295+(i%5)*12,208+Math.floor(i/5)*13,4+(i%3),'#fffaf0','#d1a76a')).join('')+
 T(320,285,'Gas pockets (schematic)',11,C.muted)+label(130,287,p===0?'Ready':amtA>0?'Rising':'Little change')+label(510,287,p===0?'Ready':amtB>.1?'Rising more slowly':'Little change')+
 T(320,306,same,10,C.muted)+bottom('Yeast can produce gas that expands the dough.','More heat or sugar does not always mean more rising.');
}
