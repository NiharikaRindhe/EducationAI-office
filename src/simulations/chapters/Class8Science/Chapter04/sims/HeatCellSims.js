import {C,T,rect,line,circle,path,title,bottom,panel,cell,esc} from './labArt.js';
function nichrome(color){return rect(180,150,280,8,color,'#8a5a44',3);}
export function heating(state){
 const id=state.preset;
 const color=id==='two'?'#d24a2a':id==='on'?'#e07a3a':id==='cool'?'#e7b08a':'#d9c7be';
 let art=panel(24,62,592,240);
 art+=rect(160,120,12,70,'#c5ccd0','#8a949c',2)+rect(448,120,12,70,'#c5ccd0','#8a949c',2);
 art+=nichrome(color);
 art+=cell(80,154,false);
 if(id==='two')art+=cell(80,196,false);
 art+=rect(120,142,28,24,id==='on'||id==='two'?'#087f76':'#e7eef0','#607880',5)+T(134,158,id==='on'||id==='two'?'ON':'OFF',11,id==='on'||id==='two'?'#fff':C.ink,'middle',700);
 art+=line(108,154,120,154,'#607880',3)+line(148,154,160,154,'#607880',3);
 art+=T(320,210,id==='off'?'Cool wire':id==='cool'?'Cooling down':id==='two'?'Warmer':'Warm',14,id==='off'?C.muted:'#9a4030','middle',700);
 art+=T(320,232,'Do not hold the wire',12,C.muted);
 const note=id==='two'?'Two cells warm the same nichrome wire more.':id==='cool'?'After the switch opens, the wire cools. It can still feel warm at first.':id==='on'?'A current in a nichrome wire makes it warm.':'Switch off: there is no heating from the current.';
 return title('Why does the nichrome wire get warm?','Activity 4.5. Colour shows warm or cool. There is no temperature reading.')+art+bottom(note,'The same current also has a magnetic effect.');
}
export function wires(state){
 const id=state.preset;
 const rows=[
  ['Nichrome','More resistance','Warmer',id==='nichrome'],
  ['Copper','Less resistance','Little warmth',id==='copper'],
  ['Thicker nichrome','Less resistance','Less warmth',id==='thick'],
  ['Longer nichrome','More resistance','More warmth',id==='long']
 ];
 let art=panel(36,64,568,236);
 rows.forEach((row,i)=>{
  const y=86+i*50;
  art+=rect(56,y,528,40,row[3]?'#e7f6f2':'#f7fbfa','#d7e4e2',8);
  art+=T(150,y+25,row[0],13,C.ink,'middle',700);
  art+=T(330,y+25,row[1],13,row[3]?C.teal:C.muted);
  art+=T(490,y+25,row[2],13,row[3]?'#9a4030':C.muted);
 });
 return title('Same current, different wires','A fair test. Thickness and length are compared for nichrome.')+art+bottom('At the same current, more resistance means more heating.','A thicker wire has less resistance. A longer wire has more.');
}
export function appliances(state){
 const safe=state.preset==='safe';
 const name=state.preset==='kettle'?'Kettle':state.preset==='heater'?'Heater':state.preset==='safe'?'Appliance':'Iron';
 let art=panel(24,62,592,240);
 art+=rect(150,110,160,90,'#f4f7f2','#8aa',2,8)+rect(190,150,80,10,safe?'#d9c7be':'#e07a3a','#8a5a44',3);
 art+=T(230,136,name,14,C.ink,'middle',700);
 art+=T(230,176,'Heating element',11,C.muted);
 if(safe){
  art+=line(360,150,410,150,'#607880',3)+line(430,140,450,170,'#c45a4a',3)+T(500,154,'Open',13,'#9a4030','middle',700);
  art+=T(430,200,'Safety device',12,C.ink);
 }else{
  art+=line(360,155,500,155,'#087f76',3)+T(430,180,'Current through the element',12,C.teal);
 }
 const note=safe?'Too much current can overheat a plug or socket. The safety device opens the circuit.':'Irons, kettles, and heaters use the heating effect on purpose.';
 return title('Useful heat, and too much heat','Use wires, plugs, and sockets rated for the current.')+art+bottom(note,'This is a household idea, not a mains experiment.');
}
function lemon(x,y){return circle(x,y,16,'#e2c84a','#b89a20',1.5)+circle(x+10,y,14,'#efd35a','#b89a20',1.2);}
export function cells(state){
 const id=state.preset;
 let art=panel(24,62,592,240);
 if(id==='voltaic'||id==='same'){
  art+=rect(70,100,120,110,'#d7eef6','#7aa8b8',4);
  art+=rect(100,80,8,70,id==='same'?'#d08a4a':'#8a939c','#607880',1);
  art+=rect(150,80,8,70,'#d08a4a','#607880',1);
  art+=T(104,228,id==='same'?'Copper':'Zinc',12,C.ink);
  art+=T(154,228,'Copper',12,C.ink);
  art+=T(130,168,'Solution',12,C.muted);
  art+=line(178,140,450,140,'#607880',2);
  art+=circle(470,140,16,id==='voltaic'?'#ffe08a':'#e7eef0','#c9a227',2);
  art+=T(470,178,id==='voltaic'?'Lamp on':'Lamp off',12,id==='voltaic'?C.teal:C.muted);
 }else if(id==='water'){
  art+=rect(80,120,90,70,'#e7f4fb','#7aa8b8',4)+T(125,158,'Pure water',12,C.muted);
  art+=circle(360,150,16,'#e7eef0','#607880',2)+T(360,190,'LED off',13,C.ink);
 }else{
  for(let i=0;i<5;i++)art+=lemon(80+i*36,150);
  art+=T(160,196,'Copper and iron',12,C.ink);
  const glow=id==='lemon';
  art+=circle(430,140,16,glow?'#ffe08a':'#e7eef0','#c9a227',2);
  art+=T(430,190,glow?'LED can glow':'LED stays off',13,glow?C.teal:C.ink);
 }
 const note=id==='same'?'Two pieces of the same metal do not make a useful cell.':id==='flip'?'If the LED stays dark, reverse its connections.':id==='water'?'Pure water is a poor electrolyte. Lemon juice conducts.':id==='lemon'?'Five lemons in a line. A glow means this cell is working.':'Two different metals in an electrolyte can produce a current.';
 const fruit=id==='lemon'||id==='flip';
 const heading=id==='water'?'Pure water is a poor electrolyte':fruit?'A lemon battery':'How can a cell make a current?';
 const sub=id==='water'?'The LED stays off.':fruit?'Five lemons. A glow means the cell is working.':'Two different metals in an electrolyte.';
 return title(heading,sub)+art+bottom(note,fruit||id==='water'?'Lemon juice is the electrolyte. Pure water is a poor one.':'The solution in a Voltaic cell is called the electrolyte.');
}
export function dryCell(state,assets={}){
 const inside=state.preset==='in';
 let art=panel(70,70,500,220);
 if(!inside){
  art+=rect(220,100,70,120,'#8a939c','#4d5a62',8);
  art+=rect(240,84,30,20,'#d7dee2','#8a949c',3);
  art+=T(255,150,'+',16,'#fff','middle',700);
  art+=T(255,250,'Single use',13,C.ink);
 }else{
  art+=rect(112,124,200,120,'#c5ccd0','#607880',6);
  art+=rect(152,138,120,92,'#f4e2b0','#d7c3a4',4);
  art+=rect(200,108,24,138,'#4d5a62','#203038',2);
  art+=rect(184,94,56,18,'#e7eef0','#8a949c',3);
  art+=T(134,180,'Zinc',12.5,C.ink)+T(134,202,'−',16,C.ink);
  art+=T(172,188,'Paste',11.5,C.ink);
  art+=T(236,152,'Carbon rod',11,C.muted,'start');
  art+=T(212,88,'Metal cap  +',11.5,C.teal);
  if(assets.dryCell)art+=rect(376,78,184,204,'#ffffff','#deeae8',8)+`<image href="${esc(assets.dryCell)}" x="382" y="84" width="172" height="178" preserveAspectRatio="xMidYMid meet"/>`+T(468,274,'Zinc-carbon cutaway (PD)',9.5,C.muted);
 }
 return title('Why is a dry cell portable?','The electrolyte is a moist paste, not a liquid you can pour.')+art+bottom(inside?'Zinc case is negative. The carbon rod and metal cap are positive.':'A dry cell is single-use and more portable than a liquid cell.',inside?'Do not recharge it or take it apart.':'The paste stays inside, so it is easy to carry.');
}
export function recycle(state){
 const id=state.preset;
 const level=id==='use'?28:id==='old'?46:78;
 let art=panel(24,70,592,220);
 art+=rect(80,110,70,110,'#e7eef0','#607880',8)+rect(88,118,54,level,'#8fd0b4','none',4);
 art+=T(115,250,id==='old'?'Worn out':'Charge',12,C.ink);
 if(id==='bin'||id==='old'){
  art+=rect(300,130,90,80,'#f8ece4','#c45a4a',6)+T(345,174,'Ordinary waste',11,'#9a4030');
  art+=rect(430,130,90,80,'#e7f6f2','#087f76',6)+T(475,174,'Collection',11,C.teal);
  art+=T(475,232,'Correct',12,C.teal,'middle',700);
 }
 const note=id==='charge'?'A rechargeable battery can be charged and used again.':id==='old'?'After many uses it does not last as it did when new.':id==='bin'?'Take used batteries to a collection point.':'Using the battery spends its charge.';
 return title('Rechargeable, but not forever','Section 4.3.3. Charge and lifetime are not the same thing.')+art+bottom(note,'A used-up dry cell is not recharged. It is disposed of.');
}
export function earth(state){
 const on=state.preset==='on';
 let art=panel(24,62,592,240);
 art+=circle(180,160,58,'#d7eef6','#7aa8b8',2)+path('M 140 160 q 40 -20 80 0','none','#087f76',1.4)+path('M 140 176 q 40 -16 80 0','none','#087f76',1.2);
 art+=T(180,250,'Earth',13,C.ink);
 art+=circle(430,150,34,'#f8fbfb','#607880',2);
 const ang=on?28:0;
 art+=`<g transform="translate(430 150) rotate(${ang})"><path d="M 0 -24 L 6 4 L 0 0 L -6 4 Z" fill="#e07a4a"/><path d="M 0 24 L 6 -4 L 0 0 L -6 -4 Z" fill="#f4f7f2" stroke="#607880"/></g>`;
 art+=T(430,210,on?'Needle deflected':'North–south',12,on?C.teal:C.ink);
 if(on)art+=line(300,90,400,120,'#c47a3a',3)+T(340,80,'Current in a wire',11,C.muted);
 return title('Why does a compass have a direction?','Earth behaves like a giant magnet.')+art+bottom(on?'A nearby current deflects the needle. Switch it off and it lines up again.':'With no nearby current, the needle still lies north–south.','Liquid iron moving inside Earth makes this field.');
}
