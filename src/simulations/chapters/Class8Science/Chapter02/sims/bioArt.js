import {C,T,path,rect,line,ellipse,circle,group,label} from './labArt.js';
export const palette={wall:'#6d9b73',membrane:'#3e8c90',cyto:'#eaf4d8',nucleus:'#846bb2',vacuole:'#d5edf5',chloroplast:'#63aa61',mito:'#d8957d'};
export function arrow(x1,y1,x2,y2,col=C.teal,w=2){
 const a=Math.atan2(y2-y1,x2-x1),l=7;
 return line(x1,y1,x2,y2,col,w)+path(`M ${x2-l*Math.cos(a-.5)} ${y2-l*Math.sin(a-.5)} L ${x2} ${y2} L ${x2-l*Math.cos(a+.5)} ${y2-l*Math.sin(a+.5)}`,'none',col,w);
}
export function slide(x,y,kind='onion',cover=true,stained=true,scale=1){
 const color=kind==='cheek'?'#92b9e7':kind==='soil'?'#a78867':kind==='pond'?'#a9d2bd':stained?'#df9a94':'#e9ddad';
 return group(x,y,path('M -97 -11 L 72 -23 L 98 5 L -73 20Z','#e5f4f7','#8eb5c1',1.5)+ellipse(0,0,30,11,color,'#9fb8bd',.8)+(kind==='onion'?path('M -28 -9 L 25 -12 L 34 3 L -19 12Z',color,'#ba8e70',.9):'')+(cover?path('M -33 -12 L 29 -17 L 43 5 L -19 13Z','#cfe8ed','#8eb5c1',1,'opacity=".75"'):'')+rect(-92,-9,27,12,'#f9fcfa','#b7d3d7',2),scale);
}
export function microscope(x,y,s=1){
 return group(x,y,ellipse(0,113,115,12,'#dce6e4')+path('M -63 89 Q -113 4 -72 -60 Q -49 -99 5 -87 L 0 -67 Q -33 -72 -49 -43 Q -81 0 -37 78Z','#627e83','#36565c',3)+path('M -95 90 Q -86 83 -60 83 H 56 Q 77 83 92 106 H -103Z','#b7cbca','#6b8e90',2)+rect(-15,-88,35,70,'#97b2b3','#436b6f',4)+group(1,-84,rect(-24,-15,47,15,'#4f666b','#2d464c',3))+path('M -23 -18 Q 0 -24 23 -18 V -9 L -23 -9Z','#77969a','#46656a',2)+[-15,0,15].map((i,j)=>group(i,-7,rect(-6,0,12,12+j*3,'#c3d7d7','#688e92',2)+rect(-6,12+j*3,12,4,'#637e80','none',1))).join('')+rect(-66,29,127,9,'#506f74','#36575b',1)+slide(-2,27,'pond',true,true,.47)+circle(-51,-13,14,'#78969a','#36575b',2)+circle(-51,-13,7,'#b4cccc','#54767a')+circle(0,62,15,'#f7dc91','#d1b76d',1.5)+rect(-10,78,20,9,'#c4d2d1','#7b999b',2),s);
}
export function dropper(x,y,s=1,drop=false){
 return group(x,y,path('M -5 -52 H 5 V -14 L 2 22 L -2 22 L -5 -14Z','#d8eef2','#86aab4',1.5)+ellipse(0,-63,13,19,'#d1a36d','#946b45',1.5)+(drop?path('M 0 24 Q -10 37 0 41 Q 10 37 0 24Z','#7dc0d8','#5a9ab4',1):''),s);
}
export function bottle(x,y,name,fill='#d5a3ac'){
 return group(x,y,rect(-22,-51,44,55,'#edf6f6','#9bb5b9',5)+rect(-18,-25,36,24,fill,'none',3)+rect(-12,-64,24,13,'#628a8f','#46676b',2)+rect(-21,-20,42,15,'#fff','#cbdad9',2)+T(0,-9,name,8,C.ink));
}
export function flask(x,y,liq='#cceaf5',s=1){
 return group(x,y,path('M -14 -61 H 14 V -27 C 28 -12 53 12 49 40 Q 44 61 0 61 Q -44 61 -49 40 C -53 12 -28 -12 -14 -27Z','#e8f6f8','#8fb7c1',2)+path('M -47 17 Q 0 11 47 17 Q 58 59 0 59 Q -58 59 -47 17Z',liq,'#9cc2c7',1)+ellipse(0,17,47,6,liq,'#9cc2c7',1)+rect(-16,-67,32,7,'#cce5e8','#86abb3',2),s);
}
export function testTube(x,y,level=.48,fill='#bce1e8',s=1){
 return group(x,y,path('M -23 -84 V 58 Q -23 79 0 79 Q 23 79 23 58 V -84','url(#glass)','#82aab4',2)+path(`M -21 ${68-150*level} Q 0 ${73-150*level} 21 ${68-150*level} V 58 Q 21 77 0 77 Q -21 77 -21 58Z`,fill,'#9eb7b7',1)+ellipse(0,-84,25,4,'#e5f4f6','#82aab4',1.5),s);
}
export function lens(x,y,r=75,body='',id='lens'){
 return `<defs><clipPath id="${id}"><circle cx="${x}" cy="${y}" r="${r-3}"/></clipPath></defs>`+circle(x,y,r,'#f5faf6','#62868a',4)+`<g clip-path="url(#${id})">${body}</g>`+circle(x,y,r,'none','#62868a',3);
}
export function ant(x,y,s=1){return group(x,y,ellipse(-26,0,17,13,'#594a3b')+ellipse(0,0,13,10,'#695039')+ellipse(28,0,22,16,'#785638')+[-1,1].map(d=>[0,1,2].map(i=>path(`M ${i*12-10} ${d*5} l ${i*5-8} ${d*20} l ${i*6-10} ${d*6}`,'none','#65513d',2.4)).join('')+path(`M -38 ${d*4} q -15 ${d*9} -21 ${d*15}`,'none','#65513d',1.8)).join(''),s);}
export function onion(x,y,s=1){return group(x,y,path('M 0 -54 C -12 -38 -42 -30 -47 5 C -55 40 -25 57 0 57 C 25 57 55 40 47 5 C 42 -30 12 -38 0 -54Z','#e8b6bd','#aa707f',2)+path('M 0 -52 Q -43 -2 -15 41 M 0 -52 Q 43 -2 15 41','none','#ba8190',1.5)+path('M -14 55 l -9 9 M 0 55 v 12 M 14 55 l 9 9','none','#a78c67',2),s);}
export function onionField(x,y,s=1,stain=true){
 let out='';for(let row=-3;row<=3;row++)for(let col=-3;col<=3;col++){
  const xx=x+col*54*s+(row%2)*12*s,yy=y+row*32*s;
  out+=rect(xx-26*s,yy-15*s,52*s,30*s,stain?'#f6dedb':'#f3e8c9','#b48a84',2)+ellipse(xx+10*s,yy+4*s,5*s,4*s,stain?'#9d688f':'#bea791','#a97d8e',.5);
 }return out;
}
export function cheekCell(x,y,s=1,ang=0){
 const body=path('M -43 -10 Q -38 -38 -5 -29 Q 20 -42 38 -20 Q 49 0 29 19 Q 4 31 -17 22 Q -43 22 -43 -10Z','#c7def1','#709db7',1.5)+ellipse(2,-1,10,8,'#6777ad','#526293',1);
 return group(x,y,`<g transform="rotate(${ang})">${body}</g>`,s);
}
export function cheekField(x,y,s=1){return [[-48,-45,.9,10],[28,-45,.85,-20],[-17,3,1,30],[58,22,.8,-20],[-59,48,.9,12],[13,59,.8,15]].map(([a,b,k,r])=>cheekCell(x+a*s,y+b*s,k*s,r)).join('');}
export function mito(x,y,s=1){return group(x,y,ellipse(0,0,16,8,palette.mito,'#b57267',1.4)+path('M -12 0 q 4 -9 6 0 t 6 0 t 6 0 t 6 0','none','#b57267',1.3),s);}
export function chloro(x,y,s=1){return group(x,y,ellipse(0,0,14,7,'#8ac878','#4e9654',1.5)+[-8,-2,4].map(v=>line(v,-4,v,4,'#4b9850',2.3)).join(''),s);}
const selected=(key,value)=>key===value?'#d88834':undefined;
export function greenCell(x,y,s=1,part='',stage=6){
 let b=''; if(stage>=3)b+=path('M -94 -69 Q -94 -79 -84 -79 H 85 Q 94 -79 94 -69 V 70 Q 94 79 85 79 H -85 Q -94 79 -94 70Z','#d2ecc8',selected(part,'Cell wall')||'#659b68',8);
 b+=rect(-83,-67,166,134,palette.cyto,selected(part,'Cell membrane')||palette.membrane,13);
 if(part==='Cytoplasm')b+=rect(-79,-63,158,126,'none','#d88834',11);
 if(stage>=4)b+=path('M -39 -54 Q 41 -67 62 -35 Q 77 9 45 48 Q 3 66 -40 45 Q -54 13 -39 -54Z',palette.vacuole,selected(part,'Vacuole')||'#86b4c0',2.5);
 if(stage>=2)b+=ellipse(-60,12,19,22,palette.nucleus,selected(part,'Nucleus')||'#705698',2.5)+circle(-61,12,6,'#bba5d9');
 if(stage>=5)b+=[[-58,-44],[-58,43],[56,-50],[64,43],[-15,-54]].map(([a,k])=>chloro(a,k,.85)).join('')+(part==='Chloroplast'?ellipse(-58,-44,16,10,'none','#d88834',2.5):'');
 if(stage>=6)b+=mito(3,55,.86)+mito(63,-5,.75)+(part==='Mitochondrion'?ellipse(3,55,18,10,'none','#d88834',2.5):'');
 return group(x,y,b,s);
}
export function animalCell(x,y,s=1,part='',stage=4){
 let b=path('M -86 -17 Q -104 -65 -47 -75 Q -9 -91 22 -62 Q 77 -78 89 -34 Q 107 -6 85 25 Q 89 65 37 73 Q -5 91 -36 66 Q -90 70 -95 28 Q -104 1 -86 -17Z','#e8e4f6',selected(part,'Cell membrane')||'#7c91b7',3);
 if(part==='Cytoplasm')b+=ellipse(0,0,77,59,'none','#d88834',2.4);
 if(stage>=2)b+=ellipse(-4,2,30,25,palette.nucleus,selected(part,'Nucleus')||'#725b9f',2.7)+circle(2,-1,8,'#c4b1dd');
 if(stage>=3)b+=circle(55,-20,10,palette.vacuole,selected(part,'Vacuole')||'#9bbac8',2.2)+circle(-52,33,7,palette.vacuole,'#9bbac8',1);
 if(stage>=4)b+=mito(-48,-37,1)+mito(47,36,.9)+mito(-4,54,.75)+(part==='Mitochondrion'?ellipse(-48,-37,19,10,'none','#d88834',2.5):'');
 return group(x,y,b,s);
}
export function bacterium(x,y,s=1,part='',shape='Rod'){
 let b='';
 if(shape==='Sphere')b=circle(0,0,43,'#d3e9ae','#75965b',4)+circle(0,0,37,'#bfe0ce','#82aca1',2)+path('M -21 -7 Q -12 -24 0 -9 T 24 -6 T 0 8 T -21 -7','none','#8c6da3',3);
 else if(shape==='Spiral')b=path('M -70 -10 Q -46 -60 -22 -10 T 24 -10 T 70 -10','none','#91bda1',20)+path('M -70 -10 Q -46 -60 -22 -10 T 24 -10 T 70 -10','none','#5b9a89',2.5);
 else b=rect(-78,-36,156,72,'#d0e9ab',selected(part,'Cell wall')||'#7c9e63',34)+rect(-70,-29,140,58,'#c4e1d1',selected(part,'Cell membrane')||'#68a59b',28)+path('M -48 -6 Q -37 -25 -20 -8 T 9 -10 T 33 2 T 12 14 T -21 5 T -48 -6','none',selected(part,'Nucleoid')||'#8363ab',4)+Array.from({length:15},(_,i)=>circle(-55+(i*29)%110,-19+(i*13)%37,1.6,'#779f91')).join('')+path('M 76 0 Q 95 -22 112 0 T 145 4','none','#7a9a74',2.5);
 return group(x,y,b,s);
}
export function amoeba(x,y,s=1,phase=0){
 const wob=6*Math.sin(phase*6.28);
 return group(x,y,path(`M -47 -3 Q -70 -34 -45 -38 Q -25 -35 -20 -58 Q -10 -73 3 -53 Q 16 -41 30 -53 Q 56 -63 47 -32 Q 76 -18 59 3 Q 45 20 ${56+wob} 35 Q 45 55 17 43 Q 2 69 -15 48 Q -47 64 -42 37 Q -75 30 -58 10Z`,'#d4e6bd','#779e78',2)+ellipse(-7,3,16,14,'#8879b1','#6c6596',1.6)+[[-33,-22,7],[28,-18,9],[32,22,8],[-27,28,6]].map(([a,b,r])=>circle(a,b,r,'#ecf5df','#99b699',1)).join(''),s);
}
export function paramecium(x,y,s=1,phase=0){
 let b=path('M -61 -23 C -39 -57 10 -64 45 -41 Q 74 -19 58 14 Q 35 55 -12 44 Q -52 36 -65 4 Q -73 -11 -61 -23Z','#dbe9bd','#83a78d',2)+ellipse(-11,-1,22,12,'#9b8aba','#74699b',1.5)+ellipse(30,-13,10,11,'#ecf6d8','#a0bd9a',1);
 for(let i=0;i<40;i++){let a=i*Math.PI/20,xx=64*Math.cos(a),yy=46*Math.sin(a);b+=line(xx,yy,xx+7*Math.cos(a+.15*Math.sin(phase*6.28)),yy+7*Math.sin(a),'#779d8b',1);}
 b+=path('M 4 26 Q 25 7 51 8','none','#a1b69b',2);
 return group(x,y,b,s);
}
export function algae(x,y,s=1,kind='Chlamydomonas'){
 let b;
 if(kind==='Spirogyra')b=Array.from({length:4},(_,i)=>group(-80+i*40,0,rect(0,-22,40,44,'#e4f2d4','#7bac78',1)+path('M 0 -15 C 34 -15 6 15 40 15 M 0 15 C 34 15 6 -15 40 -15','none','#4e9c50',3)+circle(20,0,3,'#7c9c75'))).join('');
 else if(kind==='Diatom')b=ellipse(0,0,57,23,'#f8dfac','#b9a06a',2)+ellipse(0,0,49,16,'#eed19b','#baa66e',1)+Array.from({length:17},(_,i)=>{let xx=-40+i*5;return line(xx,-12,xx,12,'#bfa96c',1)}).join('')+line(-48,0,48,0,'#ae985e',1.5);
 else if(kind==='Spirulina (cyanobacterium)')b=path('M -84 0 Q -72 -28 -60 0 T -36 0 T -12 0 T 12 0 T 36 0 T 60 0 T 84 0','none','#409e85',12)+path('M -84 0 Q -72 -28 -60 0 T -36 0 T -12 0 T 12 0 T 36 0 T 60 0 T 84 0','none','#70c2a4',3);
 else if(kind==='Chlorella')b=circle(0,0,37,'#b4db8c','#58945f',2.5)+path('M -22 -17 Q 29 -38 30 7 Q 8 34 -22 17Z','#68ad5f','#4e9955',1)+circle(-7,-3,8,'#a7d69b','#5f9e62');
 else b=ellipse(0,0,35,44,'#b9df95','#579d60',2.5)+path('M -24 9 Q -13 -24 23 -13 Q 35 19 9 30 Q -15 29 -24 9Z','#66ae5c','#4b9655',1)+circle(8,-15,5,'#d87c5c')+circle(-5,-4,7,'#cde8b6')+path('M -10 -40 Q -35 -73 -53 -49 M 10 -40 Q 35 -73 53 -49','none','#6b9c83',2);
 return group(x,y,b,s);
}
export function yeast(x,y,s=1,bud=true){
 return group(x,y,ellipse(0,0,26,34,'#efe1bb','#b59e70',2)+ellipse(1,2,9,12,'#b99ecd','#a68eb9',1)+circle(-11,15,6,'#fbf2d3','#d2bc8c',1)+(bud?ellipse(23,-23,15,18,'#f0e4c2','#b59e70',2)+ellipse(24,-22,4,6,'#b99ecd'):'') ,s);
}
export function mould(x,y,s=1){let b=path('M -72 34 Q -40 18 -8 40 T 65 32 M -58 40 Q -39 55 -13 45 M -20 37 Q -3 15 30 27 T 70 14','none','#8e9e7a',3);
 for(let i=0;i<4;i++){const a=-54+i*34,h=50+(i%2)*16;b+=path(`M ${a} 35 Q ${a-7} -4 ${a+4} ${-h+15}`,'none','#8b9d6c',2)+circle(a+4,-h,12,'#6a8d75','#456d60',1.5)+Array.from({length:8},(_,j)=>circle(a+4+7*Math.cos(j),-h+7*Math.sin(j),1.8,'#b5cc93')).join('');}
 return group(x,y,b,s);
}
export function virus(x,y,s=1){let b=circle(0,0,22,'#f0b29a','#b87867',2)+path('M -13 6 Q -3 -15 6 3 T 15 4','none','#9f6d9b',2.6);for(let i=0;i<10;i++){const a=i*Math.PI/5;b+=line(22*Math.cos(a),22*Math.sin(a),29*Math.cos(a),29*Math.sin(a),'#a97569',2)+circle(31*Math.cos(a),31*Math.sin(a),3.5,'#d38c77');}return group(x,y,b,s);}
export function field(x,y,r,kind,phase=0,id='field',zoom=1){
 let art='';
 if(kind==='onion')art=onionField(x,y,zoom,true);
 else if(kind==='cheek')art=cheekField(x,y,zoom);
 else if(kind==='cork')art=onionField(x,y,zoom,false).replaceAll('#bea791','none').replaceAll('#a97d8e','none');
 else if(kind==='pond')art=amoeba(x-38+phase*22,y+14,.56*zoom,phase)+paramecium(x+30-phase*30,y-28,.56*zoom,phase)+algae(x+41,y+35,.45*zoom,'Chlamydomonas')+algae(x-19,y-32,.28*zoom,'Spirogyra');
 else if(kind==='soil')art=mould(x-30,y-10,.55*zoom)+algae(x+36,y+31,.4*zoom,'Chlorella')+yeast(x+37,y-31,.58*zoom)+amoeba(x-30,y+38,.28*zoom,phase);
 return lens(x,y,r,art,id);
}
export function sceneHead(heading,sub){return T(320,23,heading,18,C.ink,'middle',700)+T(320,43,sub,11,C.muted);}
export function stageBadge(step,total){return label(320,302,`Step ${step+1} of ${total}`);}
export function microDots(x,y,n,p,col='#508f75'){return Array.from({length:n},(_,i)=>group(x+(i*29)%90,y+(i*17)%58,path('M -4 0 Q 0 -4 4 0 Q 0 4 -4 0Z',col,'none',1),.7+.25*Math.sin(i+p*5))).join('');}
