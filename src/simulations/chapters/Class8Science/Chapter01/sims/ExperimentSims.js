import {C,T,path,rect,line,ellipse,circle,group,label,title,bottom,bench,beaker,plant,doughBowl} from './labArt.js';
function ruler(reveal){
 const x=95,y=165,dx=28;let marks='';
 for(let i=0;i<=16;i++){let xx=x+i*dx;marks+=line(xx,y,xx,y+(i%2===0?22:11),'#786a45',1.2);if(i%2===0)marks+=T(xx,y+39,i/2,12,'#786a45');}
 const pencil=group(reveal?x:135,123,path('M 0 -8 H 321 L 336 0 L 321 8 H 0Z','#eac458','#a88130',1.5)+rect(0,-8,18,16,'#e1a0a2','#a77d80',2)+rect(18,-8,10,16,'#adbfc1','#829497',1)+path('M 320 -8 L 336 0 L 320 8Z','#e4bc83','#9a7e56',1)+path('M 330 -3 L 336 0 L 330 3Z','#343d3c','#343d3c',1));
 return title('Measure length with a ruler','Align the object with the zero mark.')+pencil+rect(x-15,y-3,478,54,'#f4dfa3','#bb9d52',6)+marks+T(561,199,'cm',11)+
 (reveal?line(x,134,x,165,C.teal,1.8,'stroke-dasharray="4 3"')+line(x+336,134,x+336,165,C.teal,1.8,'stroke-dasharray="4 3"')+T(320,267,'6 cm',27,C.teal,'middle',700):T(320,267,'Move the pencil to zero.',15,C.muted))+
 bottom(reveal?'End reading − start reading = 6 cm.':'Press Measure to align the pencil with the scale.','Each small division shown is 0.5 cm.');
}
function thermometer(reveal){
 const targetY=230-4*25;let body=title('Measure temperature','Read the liquid level against the scale.');
 body+=group(318,279,beaker(0,0,.6,'#8bcfe8',140,116))+rect(306,60,24,185,'#f4fbfc','#789ca5',9)+circle(318,253,18,'#f8fbfc','#789ca5',2)+circle(318,253,11,reveal?'#d95a52':'#aebdc1')+rect(314,reveal?targetY:225,8,reveal?253-targetY:28,reveal?'#d95a52':'#aebdc1','none',4);
 for(let i=0;i<=40;i+=5){const y=230-4*i;body+=line(330,y,343,y,'#789ca5',1)+T(350,y+4,i,10,C.muted,'start');}
 body+=T(380,69,'°C',12,C.muted,'start')+(reveal?line(368,targetY,408,targetY,C.teal,1.5,'stroke-dasharray="4 3"')+T(480,targetY+6,'25 °C',27,C.teal,'middle',700):T(475,178,'Ready',18,C.muted));
 return body+bottom(reveal?'The liquid column reaches 25 °C.':'Press Measure to reveal the thermometer reading.','Illustrative instrument reading; not a real temperature measurement.');
}
function stopwatch(p){
 const elapsed=Math.round(p*10*10)/10,angle=elapsed*Math.PI/30;
 let body=title('Measure elapsed time','Observe the stopwatch as it runs.')+circle(320,173,101,'#e2e9e8','#536d70',3)+circle(320,173,89,'#fff','#b6cecb',2)+rect(308,50,24,22,'#6e8889','none',5);
 for(let i=0;i<60;i++){let a=i*Math.PI/30-Math.PI/2;const r=i%5===0?72:81;body+=line(320+r*Math.cos(a),173+r*Math.sin(a),320+85*Math.cos(a),173+85*Math.sin(a),'#789397',i%5===0?2:1);if(i%10===0)body+=T(320+61*Math.cos(a),177+61*Math.sin(a),i,10,C.muted);}
 body+=line(320,173,320+73*Math.sin(angle),173-73*Math.cos(angle),'#dc7560',3)+circle(320,173,5,'#425f61')+T(320,222,`${elapsed.toFixed(1)} s`,21,C.teal,'middle',700);
 return body+bottom(p>=1?'10.0 seconds have elapsed in this virtual trial.':'Start or pause to observe elapsed virtual time.','The animated time is accelerated; this is not a real timer.');
}
function weighing(reveal){return title('Measure mass with a weighing scale','Place the object on a zeroed scale.')+
 group(320,178,ellipse(0,31,132,15,'#d1dfdf')+path('M -120 0 H 120 L 106 88 Q 0 108 -106 88Z','#80a9ad','#557d82',2)+ellipse(0,0,126,17,'#bdd4d4','#6f999b',2)+rect(-68,37,136,41,'#27484b','#183d3d',6)+T(0,64,reveal?'150 g':'0 g',24,'#d5fff2','middle',700))+
 group(reveal?320:490,reveal?160:118,path('M -42 0 Q -55 -36 -25 -52 Q 0 -67 33 -47 Q 59 -22 40 0 Q 0 15 -42 0Z','#c98052','#965939',2)+path('M -17 -48 Q -12 -68 4 -68','none','#5f6437',4)+path('M 0 -62 Q 31 -79 40 -57 Q 18 -42 0 -62Z','#6c9c55','#477a48',1.5))+
 bottom(reveal?'The scale reads 150 g.':'Press Measure to place the sample on the scale.','Mass is measured in grams (g) or kilograms (kg).');}
function cylinder(reveal){
 const y0=280,top=65,x=290,w=66,waterY=172;let body=title('Measure liquid volume','View the bottom of the meniscus at eye level.')+
 rect(x+3,waterY,w-6,y0-waterY-3,'#92d9ed','none',3)+path(`M ${x+3} ${waterY-7} Q ${x+w/2} ${waterY+7} ${x+w-3} ${waterY-7} V ${waterY+3} H ${x+3}Z`,'#92d9ed','#4aa9c2',1.5)+
 path(`M ${x} ${top} V ${y0-6} Q ${x} ${y0} ${x+7} ${y0} H ${x+w-7} Q ${x+w} ${y0} ${x+w} ${y0-6} V ${top}`,'url(#glass)','#759ba3',2)+ellipse(x+w/2,top,w/2,5,'none','#759ba3',2)+rect(x-22,y0,w+44,11,'#bfd7d9','#759ba3',4);
 for(let i=0;i<=100;i+=10){let yy=272-i*2;body+=line(x+w-17,yy,x+w,yy,'#739aa0',1.3)+T(x+w+10,yy+4,i,11,C.muted,'start');}
 body+=T(x+w+25,54,'mL',11,C.muted)+
 (reveal?line(225,waterY,357,waterY,C.teal,1.8,'stroke-dasharray="4 4"')+path('M 190 172 Q 210 151 230 172 Q 210 193 190 172Z','#fff','#4f8185',1.6)+circle(210,172,7,'#547478')+line(386,waterY,475,waterY,C.teal,1.8,'stroke-dasharray="4 4"')+T(490,166,'50 mL',22,C.teal,'middle',700):T(459,182,'Read at eye level',13,C.muted));
 return body+bottom(reveal?'The bottom of the meniscus is at 50 mL.':'Press Read meniscus to align your view.','The liquid surface curves; read its lowest point for water.');
}
function magnifier(reveal){
 let body=title('Observe detail with a magnifying glass','Qualitative observation describes what you can see.')+
 group(190,208,path('M 0 50 C -102 -3 -66 -94 0 -96 C 66 -94 102 -3 0 50Z','#78ab58','#4d8652',2)+path('M 0 67 V -87 M 0 15 L -45 -22 M 0 -9 L 44 -46 M 0 -32 L -31 -56','none','#d0e6a8',2.5));
 body+=group(reveal?420:460,151,circle(0,0,82,'#f5fcf8','#527b81',7)+line(56,58,105,110,'#527b81',18)+
 (reveal?path('M -66 -6 Q 0 -66 67 -4 Q 0 59 -66 -6Z','#77ae61','#4b8a56',2)+path('M -61 -6 H 61 M -40 -6 L -13 -30 M -20 -6 L 10 27 M 1 -6 L 26 -28 M 20 -6 L 47 18','none','#dfedb2',4):T(0,4,'Ready',17,C.muted)));
 return body+bottom(reveal?'Visible features: green surface and branching veins.':'Press Magnify to inspect the leaf closely.','This is a description, not a numerical measurement.');
}
export function instruments(preset,state){
 switch(preset){case 'ruler':return ruler(state.revealed);case 'thermometer':return thermometer(state.revealed);case 'stopwatch':return stopwatch(state.progress);case 'scale':return weighing(state.revealed);case 'cylinder':return cylinder(state.revealed);default:return magnifier(state.revealed);}
}
function cube(x,y,remaining){
 const s=44*Math.sqrt(remaining),t=12*Math.sqrt(remaining);
 if(remaining<=0)return group(x,y,ellipse(0,28,57,11,'#cbeaf3','#8cbdcb',1));
 return group(x,y,ellipse(0,28,57*(1-remaining),11*(1-remaining),'#cbeaf3','#8cbdcb',1)+path(`M ${-s} ${-s/2} L 0 ${-s/2-t} L ${s} ${-s/2} L 0 ${-s/2+t}Z`,'#d4f1f9','#8bbdcd',1.5)+path(`M ${-s} ${-s/2} L 0 ${-s/2+t} L 0 27 L ${-s} ${27-t}Z`,'#a8dbe8','#8bbdcd',1.5)+path(`M 0 ${-s/2+t} L ${s} ${-s/2} L ${s} ${27-t} L 0 27Z`,'#72b7d0','#8bbdcd',1.5));
}
function paper(x,y,wet,fan){let body=group(x,y,path('M -76 -52 L 60 -52 L 76 -35 V 48 H -76Z','#fffcf3','#cabf9d',2)+path('M 60 -52 V -35 H 76','#e3dac4','#cabf9d',1)+(wet>0?ellipse(0,-2,64*wet,38*wet,'#a4d5e5','none',1):''));
 if(fan)body+=group(x+86,y-51,circle(0,0,25,'#edf5f3','#729699',2)+[0,120,240].map(a=>`<g transform="rotate(${a})">${path('M 0 0 Q -19 -25 0 -20 Q 14 -12 0 0Z','#88adb0','#63898e',1)}</g>`).join('')+circle(0,0,4,'#527e80')+path('M -27 13 h -24 M -28 22 h -34','none','#8fb6bc',2));
 return body;
}
function sugar(x,y,remaining,stir){
 return group(x,y,beaker(0,0,.76,'#b9e3f1',124,116)+Array.from({length:Math.round(26*remaining)},(_,i)=>circle(-48+(i*13)%97,-6-Math.floor(i/9)*5,2.7,'#fff','#b0b4b3',.5)).join('')+(stir?path('M 35 -155 L -13 -38','none','#7c989b',5)+path('M -35 -76 Q 0 -99 35 -76 M -35 -62 Q 0 -39 35 -62','none','#6cabc0',1.5):''));
}
export function experiment(preset,state){
 const p=state.progress;let a,b,visual,factor,caption,same;
 const xA=165,xB=475;
 if(preset==='plant'){a='Suitable water';b='Less water';visual=plant(xA,196,p,'Suitable',true)+plant(xB,196,p*.45,'Less water',true);factor='Water supply';caption='Compare relative growth.';same='Same seed, soil, sunlight and elapsed trial progress.';}
 if(preset==='ice'){a='Cool surroundings';b='Warm surroundings';visual=cube(xA,185,Math.max(0,1-.5*p))+cube(xB,185,Math.max(0,1-p))+circle(xA-83,121,15,'#b7d5e8')+circle(xB-83,121,15,'#f5be58');factor='Ambient temperature';caption='Warm surroundings can melt ice faster.';same='Same ice size and containers.';}
 if(preset==='dough'){a='Cold condition';b='Warm condition';visual=doughBowl(xA,179,.42,p)+doughBowl(xB,179,.95,p);factor='Resting temperature';caption='Yeast activity depends on temperature.';same='Same recipe, added yeast and trial progress.';}
 if(preset==='paper'){a='Still air';b='Moving air';visual=paper(xA,176,1-.55*p,false)+paper(xB,176,1-p,true);factor='Airflow';caption='Moving air can speed up evaporation.';same='Same paper, wet area and surrounding temperature.';}
 if(preset==='sugar'){a='Not stirred';b='Stirred';visual=sugar(xA,235,Math.max(0,1-1.2*p),false)+sugar(xB,235,Math.max(0,1-2*p),true);factor='Stirring';caption='Stirring affects dissolving speed, not solubility.';same='Same water volume, temperature and soluble sugar quantity.';}
 return title(`Fair experiment: ${factor}`,'Illustrative controlled comparison • not measured trial data')+
 label(xA,69,a)+label(xB,69,b)+line(320,62,320,258)+visual+
 bench(35,254,260)+bench(345,254,260)+T(320,284,same,11,C.muted)+
 T(320,303,`Trial progress: ${Math.round(p*100)}%`,12,C.teal,'middle',650)+
 bottom(p===0?'Run the two setups together.':caption,'One factor changes; the other relevant conditions stay the same.');
}
