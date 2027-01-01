import {C,T,path,rect,line,title,bottom,panel,cell,compass,nail} from './labArt.js';
function wireBench(on,dir,far){
 const tilt=on?(dir<0?-32:32):0;
 const y=far?210:150;
 let art=panel(24,62,592,240);
 art+=cell(90,120,dir<0);
 art+=rect(150,108,36,24,on?'#087f76':'#e7eef0','#607880',6)+T(168,124,on?'ON':'OFF',11,on?'#fff':C.ink,'middle',700);
 art+=line(118,120,150,120,'#607880',3)+line(186,120,250,120,'#607880',3);
 art+=line(250,120,250,70,'#c47a3a',4)+line(250,70,470,70,'#c47a3a',4)+line(470,70,470,200,'#607880',3)+line(470,200,118,200,'#607880',3)+line(118,200,118,136,'#607880',3);
 if(on)art+=path('M 330 86 q 18 8 0 16','none','#9fd0c8',1.5)+path('M 360 90 q 22 10 0 20','none','#9fd0c8',1.5);
 art+=compass(360,y,far&&on?tilt*0.4:tilt);
 art+=T(520,y+4,far?'Farther away':'Under the wire',11,C.muted);
 return art;
}
export function magneticEffect(state){
 const id=state.preset;
 const on=id!=='off';
 const art=wireBench(on,id==='reverse'?-1:1,id==='far');
 const note=id==='off'?'The needle stays on Earth’s north–south line.':id==='reverse'?'Reversing the cell reverses the deflection.':id==='far'?'Farther away, the needle moves less.':'The needle moves when current flows.';
 return title('Can a current move a compass?','Activity 4.1. The picture shows direction, not a measured angle.')+art+bottom(note,on?'The deflection shows direction only.':'No current means no magnetic effect from the wire.');
}
function clips(x,y,n,up){
 let art='';
 for(let i=0;i<n;i++)art+=rect(x+i*16,up?y-28:y,8,18,'#b7c0c4','#607880',2);
 return art;
}
export function electromagnet(state){
 const id=state.preset;
 const on=id!=='off';
 const iron=id!=='air';
 let art=panel(24,62,592,240);
 art+=cell(80,150);
 art+=rect(130,138,34,24,on?'#087f76':'#e7eef0','#607880',6)+T(147,154,on?'ON':'OFF',11,on?'#fff':C.ink,'middle',700);
 art+=line(108,150,130,150,'#607880',3);
 const loops=id==='air'||id==='iron'?6:5;
 for(let i=0;i<loops;i++)art+=path(`M ${230+i*18} 168 q 9 -36 18 0`,'none','#c47a3a',2);
 if(iron)art+=nail(292,158,108);
 else art+=rect(240,154,100,10,'#f4efe4','#d7c3a4',4)+T(290,146,'Air',11,C.muted);
 art+=line(200,160,230,168,'#607880',3)+line(230+loops*18,168,430,160,'#607880',3)+line(430,160,430,210,'#607880',3)+line(430,210,108,210,'#607880',3)+line(108,210,108,166,'#607880',3);
 if(id==='air'){
  art+=compass(510,168,on?14:0);
  art+=T(510,220,'Smaller movement',11,C.muted);
 }else{
  const held=iron&&on;
  art+=clips(held?248:470,held?196:214,on&&id==='iron'?5:3,held);
 }
 const note=id==='off'?'Switch off: the nail does not hold the clips.':id==='air'?'An air-core coil still affects a compass, but it is weaker.':id==='iron'?'The iron core makes the same coil stronger.':'Current in the coil makes the iron nail a temporary magnet.';
 return title('A coil and an iron core','Activities 4.2 and 4.3. Clips show more or fewer, not a measured count.')+art+bottom(note,'Most electromagnets use an iron core. The magnetism stops when the current stops.');
}
export function poles(state){
 const rev=state.preset==='reverse';
 const endB=state.preset==='endB';
 const aSouth=!rev;
 const focusSouth=endB?!aSouth:aSouth;
 const angle=focusSouth?(endB?-90:90):(endB?90:-90);
 let art=panel(24,70,592,230);
 for(let i=0;i<7;i++)art+=path(`M ${210+i*22} 150 q 11 -28 22 0`,'none','#c47a3a',2.2);
 art+=nail(294,142,150);
 art+=T(210,176,'A',16,C.ink,'middle',700)+T(386,176,'B',16,C.ink,'middle',700);
 art+=T(210,198,aSouth?'South':'North',13,aSouth?'#087f76':'#c45a4a','middle',700);
 art+=T(386,198,aSouth?'North':'South',13,aSouth?'#c45a4a':'#087f76','middle',700);
 const cx=endB?450:150;
 art+=compass(cx,150,angle);
 art+=T(cx,232,focusSouth?'North tip is attracted':'South tip is attracted',11,C.muted);
 const rule=focusSouth?'The attracted north tip means this end is a south pole.':'The other end is the opposite pole.';
 return title('An electromagnet has two poles','Activity 4.4. Unlike poles attract.')+art+bottom(rev?'Reversing the current reverses both poles.':rule,rev?'The coil stays the same. Only the current direction changes.':'The red tip is the north tip of the compass.');
}
export function strength(state){
 const many=state.preset==='many'||state.preset==='four';
 const turns=state.preset==='few'?4:state.preset==='many'?9:6;
 const cells=state.preset==='four'?4:state.preset==='one'?1:2;
 let art=panel(24,62,592,240);
 for(let i=0;i<cells;i++)art+=rect(48,90+i*28,44,22,'#f4f7f2','#7d9194',4)+T(70,105,'+',12,C.teal)+T(58,105,'−',12,C.ink);
 art+=T(70,90+cells*28+16,cells===1?'1 cell':cells+' cells',11,C.muted);
 for(let i=0;i<turns;i++)art+=path(`M ${210+i*16} 160 q 8 -30 16 0`,'none','#c47a3a',2);
 art+=nail(210+turns*8,150,turns*16+20);
 art+=compass(500,150,many?48:18);
 art+=rect(430,210,many?90:40,10,'#d7e4e2','none',4)+T(455,236,many?'Stronger effect':'Weaker effect',12,many?C.teal:C.muted);
 const note=state.preset==='four'?'More cells give a larger current, so the field is stronger.':state.preset==='many'?'More turns also make a stronger electromagnet.':state.preset==='few'?'Fewer turns give a weaker electromagnet.':'One cell gives only a small current.';
 return title('Current and turns change the strength','Same iron core. The bar is a comparison, not a measurement.')+art+bottom(note,'The textbook also says the poles reverse if the current is reversed.');
}
export function crane(state){
 const on=state.preset==='on';
 const warm=state.preset==='warm';
 let art=panel(24,62,592,240);
 art+=rect(48,84,544,28,warm?'#e7b08a':'#d7e0e4','#607880',6);
 art+=T(320,102,on?'Electromagnet ON':warm?'Coil still warm':'Electromagnet OFF',13,on?C.teal:C.ink,'middle',700);
 const items=[['Iron',true],['Steel',true],['Aluminium',false],['Wood',false]];
 items.forEach((item,i)=>{
  const lift=on&&item[1];
  const x=58+i*146;
  const y=lift?136:206;
  art+=rect(x,y,120,32,item[1]?'#d5dde2':'#f3e6d0','#8a949c',6);
  art+=T(x+60,y+21,item[0],13,C.ink);
  if(lift)art+=line(x+60,112,x+60,y,'#087f76',2);
 });
 const note=on?'Iron and steel are lifted. Aluminium and wood are not.':warm?'The coil can stay warm after the current stops. It is no longer a magnet.':'Switch off and the iron and steel are released.';
 return title('A crane that can be switched off','Section 4.1.2. Only iron and steel are lifted in this model.')+art+bottom(note,on?'Switch the current off and the iron and steel drop.':'Warmth does not mean the coil is still a magnet.');
}
