import {C,T,path,rect,line,ellipse,circle,group,label,title,bottom,panel,spark,trend} from './labArt.js';
import {TEMPS,mean,sandCount,estimateGrains,formatNumber} from '../ch01Data.js';
export function sandStars(preset,state){
 const count=sandCount(state.choice),litres=preset==='scale'?parseInt(state.choice,10):1,estimate=estimateGrains(count,litres);
 let grains='';for(let i=0;i<count;i++){let col=i%15,row=Math.floor(i/15),x=42+col*13.5+(row%2)*3,y=96+row*10.8;const sz=state.choice==='Fine'?.72:state.choice==='Coarse'?1.26:1;grains+=ellipse(x,y,(3.5+(i%3)*.6)*sz,(2.7+(i%4)*.35)*sz,['#d1a46a','#e0c28b','#a88762','#cfb382'][i%4],'#9b7e55',.45);}
 const sample=panel(20,57,238,181)+label(139,78,'1 mL sample (illustrative)')+grains+T(139,226,`${count} grains counted`,13,C.ink,'middle',700);
 let right;
 if(preset==='stars'){
  right=rect(285,57,335,181,'#172c4b','none',11)+Array.from({length:70},(_,i)=>spark(297+(i*67)%308,68+(i*43)%155,1+(i%3)*.5)).join('')+
  group(455,145,[0,1,2,3].map(j=>`<g transform="rotate(${j*90})">${path('M 0 0 C 105 -24 78 -74 15 -57 C -30 -45 -23 -8 0 0','none','#b6c9ed',8,'opacity=".45"') }</g>`).join('')+ellipse(0,0,24,9,'#fff4bc'))+
  rect(288,190,329,45,'#172c4b','none',6)+T(453,206,'Milky Way: more than 100 billion stars',11,'#ffffff','middle',650)+T(453,222,'NASA estimate • not an exact count',10,'#d5e1f5');
 }else{
  right=panel(278,57,342,181)+label(449,78,`Larger container: ${litres} L`)+
  group(449,158,path('M -83 -54 L -75 52 Q 0 79 75 52 L 83 -54Z','#e3c899','#9f8969',2)+ellipse(0,-54,83,18,'#e9d3ad','#a48a60',1.5)+Array.from({length:65},(_,i)=>ellipse(-70+(i*37)%140,-42+(i*19)%88,2.3,1.8,'#b99866')).join('')+ellipse(0,-54,83,18,'none','#b99f71',1.4),litres===1?.8:litres===10?.95:1.08);
 }
 return title('Counting the uncountable','Sampling and scaling • every grain in the small sample is shown')+sample+right+
 T(320,263,`${count} grains × ${formatNumber(litres*1000)} = ${formatNumber(estimate)} estimated grains`,15,C.ink,'middle',700)+
 T(320,286,preset==='stars'?'A container estimate is not an estimate for all sand on Earth.':'Assumption: the sample represents the larger container.',11,C.muted)+
 bottom(preset==='stars'?'Both estimates have uncertainty; the scope of sand matters.':'A small sample helps us estimate a much larger quantity.','Sand counts and volumes are teaching examples, not measured data.');
}
const LEAVES={
 garden:[['Broad oval','Smooth','oval','#5caa66'],['Long narrow','Smooth','long','#529446'],['Broad oval','Toothed','tooth','#86b94f']],
 pond:[['Round','Smooth','round','#67a664'],['Long narrow','Smooth','long','#7eae55'],['Heart-shaped','Smooth','heart','#47965c']],
 forest:[['Broad oval','Toothed','tooth','#5a9f54'],['Heart-shaped','Smooth','heart','#6cac64'],['Long narrow','Smooth','long','#4f8e60']]
};
function leaf(shape,col){
 const shapes={oval:'M 0 63 Q -83 1 0 -70 Q 83 1 0 63Z',long:'M 0 63 Q -32 -6 0 -79 Q 32 -6 0 63Z',round:'M 0 54 C -91 57 -87 -70 0 -68 C 87 -70 91 57 0 54Z',heart:'M 0 66 C -100 -15 -55 -81 0 -42 C 55 -81 100 -15 0 66Z',tooth:'M 0 63 L -17 50 -16 40 -35 33 -28 22 -45 12 -35 4 -48 -10 -32 -16 -35 -35 -20 -38 -20 -52 0 -72 20 -52 20 -38 35 -35 32 -16 48 -10 35 4 45 12 28 22 35 33 16 40 17 50Z'};
 return path(shapes[shape],col,'#39784b',2)+path('M 0 79 Q -2 0 0 -60','none','#d4e9b6',2.3)+Array.from({length:5},(_,i)=>{const yy=38-i*18;const reach=shape==='long'?15:shape==='round'?44:shape==='heart'?37:33;return path(`M 0 ${yy} Q ${-reach*.5} ${yy-8} ${-reach} ${yy-19} M 0 ${yy} Q ${reach*.5} ${yy-8} ${reach} ${yy-19}`,'none','#d4e9b6',1.2)}).join('');
}
function insect(kind){
 if(kind==='Butterfly')return path('M -5 -10 C -65 -80 -80 -6 -38 5 C -74 31 -23 83 -3 15 M 5 -10 C 65 -80 80 -6 38 5 C 74 31 23 83 3 15','#e9aa47','#785537',2)+ellipse(0,10,6,36,'#574a3e')+path('M -2 -24 Q -12 -44 -22 -42 M 2 -24 Q 12 -44 22 -42','none','#574a3e',2)+[-1,1].map(d=>ellipse(d*34,-13,13,9,'#765841')+circle(d*28,29,8,'#fff0b4')).join('');
 if(kind==='Ladybird')return ellipse(0,0,44,52,'#d95848','#6e3d34',2)+line(0,-48,0,49,'#6e3d34',2)+ellipse(0,-48,22,16,'#3c4546')+[-1,1].map(d=>circle(d*17,-21,7,'#343c3e')+circle(d*26,9,6,'#343c3e')+circle(d*12,30,7,'#343c3e')).join('');
 return ellipse(0,-31,13,15,'#8f5935')+ellipse(0,-9,15,13,'#8f5935')+ellipse(0,27,19,26,'#a7774f')+[-1,1].map(d=>[-14,0,13].map((yy,i)=>path(`M ${d*10} ${yy} L ${d*30} ${yy+8} L ${d*42} ${yy+18-i*4}`,'none','#734b35',3)).join('')+path(`M ${d*5} -42 Q ${d*20} -57 ${d*30} -52`,'none','#734b35',2)).join('');
}
export function diversity(preset,state){
 const bugs=preset==='insects',specimens=bugs?[['Butterfly','Visible wings','Wide'],['Ladybird','Wings covered','Rounded'],['Ant (worker)','No visible wings','Narrow']]:LEAVES[preset];
 const colors=['#e4f1e5','#f8edd8','#e4edf4'];let body='';
 const keys=specimens.map(s=>bugs?(state.choice==='Body shape'?s[2]:(s[1]==='Visible wings'?'Visible wings':'Not visible')):state.choice==='Margin'?s[1]:s[0]);const uniq=[...new Set(keys)];
 for(let i=0;i<3;i++){const x=111+i*209, s=specimens[i],key=keys[i];body+=rect(x-94,59,188,230,colors[uniq.indexOf(key)],'none',11)+
 circle(x,157,74,'#fff','#bad0cb',2)+group(x,151,bugs?insect(s[0]):leaf(s[2],s[3]),state.revealed?.88:.58)+
 T(x,248,bugs?s[0]:s[0],13,C.ink,'middle',700)+T(x,267,bugs?(state.choice==='Body shape'?s[2]:s[1]):s[1]+' margin',11,C.muted);}
 return title(bugs?'Inspect insect features':`Explore the ${preset==='pond'?'pond edge':preset}`, state.revealed?'Magnified representative illustrations • schematic, not to scale':'Representative illustrations • select Magnify for a closer look')+body+
 bottom(`Grouping by ${state.choice.toLowerCase()}: ${uniq.length} visible groups.`,'Matching background colours indicate matching observed features.');
}
const signed=v=>(v>=0?'+':'')+v.toFixed(2)+' °C';
export function climate(preset){
 const set=preset==='recent'?TEMPS.filter(t=>t.year>=2000):TEMPS;
 let body=title('Is Earth getting warmer?','NASA GISTEMP v4 • annual global temperature anomaly');
 if(preset==='periods'){
  const a=mean(TEMPS.filter(d=>d.year<=1909)),b=mean(TEMPS.filter(d=>d.year>=1996));
  const zero=220,sy=v=>zero-v*112;
  body+=line(110,zero,530,zero,'#7c9699',1.3)+T(90,zero+4,'0 °C',11)+rect(165,Math.min(sy(a),zero),100,Math.abs(a)*112,'#5e9dac','none',4)+rect(375,Math.min(sy(b),zero),100,Math.abs(b)*112,'#d49c4b','none',4)+T(215,sy(a)+18,signed(a),17,C.ink,'middle',700)+T(425,sy(b)-9,signed(b),17,C.ink,'middle',700)+T(215,286,'1880–1909 mean',12)+T(425,286,'1996–2025 mean',12)+T(320,306,`Difference: ${signed(b-a)}`,13,C.teal,'middle',700);
 }else if(preset==='short'){
  const a=TEMPS.find(d=>d.year===2016),b=TEMPS.find(d=>d.year===2018);const xx=[220,420];body+=line(110,242,530,242,'#7d9999',1.5)+[a,b].map((d,i)=>rect(xx[i]-45,242-d.value*140,90,d.value*140,i?'#75b0b4':'#dba65e','none',5)+T(xx[i],230-d.value*140,signed(d.value),18,C.ink,'middle',700)+T(xx[i],265,d.year,15)).join('')+T(320,295,'2018 was cooler than 2016, but both were above the baseline.',12,C.muted);
 }else{
  const graph=trend(72,68,526,208,set.map(d=>d.value),null,{min:-.5,max:1.5,width:2.1});
  body+=graph.art+[-.5,0,.5,1,1.5].map(v=>T(62,graph.sy(v)+4,v.toFixed(1),10,C.muted,'end')).join('')+T(16,61,'°C',11,C.muted,'start')+
  [set[0].year,...(preset==='recent'?[2010,2020]:[1920,1960,2000]),set.at(-1).year].map(year=>T(graph.sx(year-set[0].year,set.length),293,year,10,C.muted)).join('')+
  T(320,307,'Annual values vary, yet the longer record shows warming.',12,C.teal,'middle',650);
 }
 return body+bottom('Difference from the 1951–1980 average, not absolute temperature.','Source: NASA GISTEMP v4 • snapshot 18 Dec 2026 • complete years only.');
}
