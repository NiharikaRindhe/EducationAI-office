// All markup is generated from fixed lesson constants and bounded internal state only.
export const C={ink:'#203d42',muted:'#597379',teal:'#087f76',green:'#3e8f5c',amber:'#d38c30',sky:'#d6edf4',line:'#d5e5e6',paper:'#f7fbfa'};
export const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export const T=(x,y,s,size=13,fill=C.ink,anchor='middle',weight=500)=>`<text x="${x}" y="${y}" font-size="${size}" fill="${fill}" text-anchor="${anchor}" font-weight="${weight}">${esc(s)}</text>`;
export const path=(d,fill='none',stroke=C.ink,w=1.6,extra='')=>`<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`;
export const rect=(x,y,w,h,fill,stroke='none',r=0)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}"/>`;
export const line=(x1,y1,x2,y2,stroke=C.line,w=1.5,extra='')=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${stroke}" stroke-width="${w}" stroke-linecap="round" ${extra}/>`;
export const ellipse=(cx,cy,rx,ry,fill,stroke='none',w=1)=>`<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`;
export const circle=(x,y,r,fill,stroke='none',w=1)=>ellipse(x,y,r,r,fill,stroke,w);
export const group=(x,y,body,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})">${body}</g>`;
export const label=(x,y,str,color=C.teal)=>T(x,y,str,12,color,'middle',650);
export const title=(heading,sub)=>T(320,24,heading,18,C.ink,'middle',700)+T(320,44,sub,11,C.muted);
export const bottom=(a,b='')=>rect(12,318,616,37,'#edf6f3','none',9)+T(320,b?333:340,a,12,C.ink,'middle',650)+(b?T(320,348,b,10,C.muted):'');
export const bench=(x,y,w)=>rect(x,y,w,10,'#d8c6ac','none',4)+rect(x+12,y+10,w-24,5,'#b9a486','none',2);
export const panel=(x,y,w,h)=>rect(x,y,w,h,'#f9fcfb','#deeae8',12);
export function svg(body){return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 360" role="img" aria-label="Interactive science illustration" preserveAspectRatio="xMidYMid meet"><defs>
 <linearGradient id="pot" x2="0.3" y2="1"><stop stop-color="#d7996a"/><stop offset="1" stop-color="#a75b39"/></linearGradient>
 <linearGradient id="oil" x2="0" y2="1"><stop stop-color="#fff2a7"/><stop offset="1" stop-color="#e8ac40"/></linearGradient>
 <linearGradient id="dough" x2="0.2" y2="1"><stop stop-color="#fff1d0"/><stop offset="1" stop-color="#dba965"/></linearGradient>
 <linearGradient id="puri" x2="0" y2="1"><stop stop-color="#ffe9a5"/><stop offset=".7" stop-color="#deb253"/><stop offset="1" stop-color="#b67828"/></linearGradient>
 <linearGradient id="glass" x2="1" y2="0"><stop stop-color="#cee9ef" stop-opacity=".5"/><stop offset=".5" stop-color="#fff" stop-opacity=".5"/><stop offset="1" stop-color="#b3d9e4" stop-opacity=".65"/></linearGradient>
 </defs><rect width="640" height="360" fill="#ffffff"/> ${body}</svg>`;}
export function pan(x,y,puff,holes=0,large=false,scale=1,phase=1,angle=0,offset=0){
 const rise=10+47*puff; const width=57*scale;
 let dough=path(`M ${-width} -4 Q ${-width*.9} ${-rise} 0 ${-rise} Q ${width*.9} ${-rise} ${width} -4 Q 0 13 ${-width} -4Z`,'url(#puri)','#ad7425',1.7);
 for(let i=0;i<12;i++){const xx=(i%6-2.5)*width*.25, yy=-6-(i%2)*rise*.38;dough+=ellipse(xx,yy,2.9,1.4,'#bb812b');}
 for(let i=0;i<holes;i++)dough+=circle((i-(holes-1)/2)*13+offset,-rise*.6,large?4:2.5,'#7a5129');
 let bubbles='';for(let i=0;i<18;i++){let xx=-84+i*9.7, yy=8+Math.sin(i*2+puff*8)*7;bubbles+=circle(xx,yy,2+(i%2),'#fff3b4','#e4ae37',.8);}
 const lifted=phase<.25?(1-phase/.25)*40:0;
 const tilt=angle*Math.max(0,1-phase/.25);
 const tongs=lifted>1?path('M -10 -12 L -10 -28 M 10 -12 L 10 -28 M -10 -28 H 10','none','#8d6b4a',2.2)+line(0,-28,0,-40,'#8d6b4a',2.2):'';
 dough=`<g transform="translate(0 ${-lifted}) rotate(${tilt})">${dough}${tongs}</g>`;
 return group(x,y,ellipse(0,48,100,11,'#dce4e2')+path('M -106 0 Q -84 53 0 55 Q 83 53 106 0Z','#46565a','#253a40',2)+path('M 101 4 L 145 -11 Q 152 -8 149 0 L 106 16Z','#5e4a40','#3c3530',2)+ellipse(0,0,106,28,'#6e7c7b','#253a40',2)+ellipse(0,0,96,22,'#e9bd64','#d5962c',1)+bubbles+dough);
}
export function plant(x,y,growth,water='Suitable',sun=true){
 const height=28+82*growth;let stem=path(`M 0 0 Q -7 ${-height*.5} 0 ${-height}`,'none',growth<.25?'#9b9a47':'#438348',3.5);
 for(let i=0;i<4;i++){const yy=-height*(.25+i*.19),dir=i%2?-1:1,len=15+growth*23;stem+=path(`M 0 ${yy} Q ${dir*len*.55} ${yy-23} ${dir*len} ${yy-12} Q ${dir*len*.78} ${yy+12} 0 ${yy}Z`,growth<.25?'#b5b75a':i%2?'#519e56':'#76b961','#3f8050',1.2)+line(0,yy,dir*len*.85,yy-11,'#467b44',.8);}
 const drops=Array.from({length:water==='Less water'?1:water==='Excess water'?5:3},(_,i)=>path(`M ${-65+i*10} -100 q -5 8 0 10 q 5 -2 0 -10Z`,'#64b6df','#3e91bb',.8)).join('');
 return group(x,y,(sun?circle(57,-111,11,'#f9cf5a')+Array.from({length:8},(_,i)=>{const a=i*Math.PI/4;return line(57+15*Math.cos(a),-111+15*Math.sin(a),57+22*Math.cos(a),-111+22*Math.sin(a),'#eebf4f',1.7)}).join(''):ellipse(55,-110,22,9,'#aebbc1'))+drops+stem+path('M -36 0 L -26 47 Q 0 53 26 47 L 36 0Z','url(#pot)','#975332',1.5)+ellipse(0,0,36,9,'#885637','#a75b39',3)+ellipse(0,-1,30,5,'#6e4a32')+line(-30,9,30,9,'#e5a47b',2));
}
export function beaker(x,y,level=.5,fill='#8bd3eb',w=86,h=94){
 let ticks='';for(let i=0;i<=5;i++)ticks+=line(-w/2+5,-i*h/6,-w/2+15,-i*h/6,'#668d99',1);
 return group(x,y,rect(-w/2+3,-h*level,w-6,h*level,fill,'none',4)+path(`M ${-w/2} ${-h} L ${-w/2} -8 Q ${-w/2} 0 ${-w/2+9} 0 H ${w/2-9} Q ${w/2} 0 ${w/2} -8 V ${-h} l 9 -8 h -18`,'url(#glass)','#668d99',2)+ticks+ellipse(0,-h*level,w/2-3,4,fill,'#73abb8',.8));
}
export function doughBowl(x,y,amount,p){
 const h=20+65*amount*p;
 const body=path(`M -70 0 Q -68 ${-h} 0 ${-h} Q 68 ${-h} 70 0Z`,'url(#dough)','#bb8e50',1.5);
 let bubbles='';for(let i=0;i<Math.floor(amount*p*28);i++){const xx=(i%7-3)*14,yy=-6-Math.floor(i/7)*13;if(yy>-h*.78)bubbles+=circle(xx,yy,3+i%3,'#fff4d6','#cfa467',.8);}
 return group(x,y,ellipse(0,60,83,10,'#dce4e2')+body+bubbles+path('M -83 0 Q -73 63 0 64 Q 72 63 83 0Z','url(#glass)','#8bb5bc',2)+ellipse(0,0,83,12,'none','#8bb5bc',2));
}
export function spark(x,y,r=2,fill='#fff8d4'){return path(`M ${x-r} ${y} h ${2*r} M ${x} ${y-r} v ${2*r}`,'none',fill,1.2);}
export function trend(x,y,w,h,seriesA,seriesB=null,options={}){
 const values=seriesB?[...seriesA,...seriesB]:seriesA;const min=options.min??Math.min(0,...values),max=options.max??Math.max(1,...values);
 const sx=(i,n)=>x+i*w/Math.max(n-1,1),sy=v=>y+h-(v-min)*h/(max-min||1);
 let out='';for(let i=0;i<=4;i++){const yy=y+i*h/4;out+=line(x,yy,x+w,yy,'#e1eae9',1);}
 out+=line(x,y,x,y+h,'#789397',1.2)+line(x,y+h,x+w,y+h,'#789397',1.2);
 if(min<0&&max>0)out+=line(x,sy(0),x+w,sy(0),'#a1b5b5',1,'stroke-dasharray="4 4"');
 const plot=(s,c)=>path(s.map((v,i)=>`${i?'L':'M'} ${sx(i,s.length)} ${sy(v)}`).join(' '),'none',c,options.width||2.3)+(options.dots?s.map((v,i)=>circle(sx(i,s.length),sy(v),2.8,c)).join(''):'');
 out+=plot(seriesA,C.teal);if(seriesB)out+=plot(seriesB,C.amber);
 return {art:out,sx,sy};
}
