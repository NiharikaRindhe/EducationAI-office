// Markup is built from fixed lesson constants and bounded scene state only.
export const C={ink:'#203d42',muted:'#597379',teal:'#087f76',green:'#3e8f5c',amber:'#d38c30',sky:'#d6edf4',line:'#d5e5e6',paper:'#f7fbfa',rose:'#e37b78'};
export const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export const T=(x,y,s,size=13,fill=C.ink,anchor='middle',weight=500)=>`<text x="${x}" y="${y}" font-size="${size}" fill="${fill}" text-anchor="${anchor}" font-weight="${weight}">${esc(s)}</text>`;
export const path=(d,fill='none',stroke=C.ink,w=1.6,extra='')=>`<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`;
export const rect=(x,y,w,h,fill,stroke='none',r=0)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}"/>`;
export const line=(x1,y1,x2,y2,stroke=C.line,w=1.5,extra='')=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${stroke}" stroke-width="${w}" stroke-linecap="round" ${extra}/>`;
export const ellipse=(cx,cy,rx,ry,fill,stroke='none',w=1)=>`<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`;
export const circle=(x,y,r,fill,stroke='none',w=1)=>ellipse(x,y,r,r,fill,stroke,w);
export const group=(x,y,body,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})">${body}</g>`;
export const title=(heading,sub)=>T(320,22,heading,17,C.ink,'middle',700)+T(320,40,sub,11,C.muted);
export const bottom=(a,b='')=>rect(12,318,616,37,'#edf6f3','none',9)+T(320,b?333:340,a,12,C.ink,'middle',650)+(b?T(320,348,b,10,C.muted):'');
export const panel=(x,y,w,h,fill='#f9fcfb')=>rect(x,y,w,h,fill,'#deeae8',12);
export function svg(body){
 return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 360" role="img" aria-label="Interactive science illustration" preserveAspectRatio="xMidYMid meet"><rect width="640" height="360" fill="#ffffff"/>${body}</svg>`;
}
export function person(x,y,o={}){
 const skin=o.skin||'#f3c7a5',shirt=o.shirt||'#3e8f5c',hair=o.hair||'#3d2b22',s=o.scale||1;
 const face=o.mood==='sad'?path('M -4 -15 Q 0 -18 4 -15','none','#c4846a',1.3):path('M -4 -15 Q 0 -12 4 -15','none','#c4846a',1.3);
 const arm=o.reach?path('M 12 6 Q 28 2 32 -8','none',shirt,4):path('M -14 8 Q -22 18 -16 24 M 14 8 Q 22 18 16 24','none',shirt,4);
 return group(x,y,ellipse(0,58,18,5,'#d5e4e2')+path('M -8 30 L -12 56 M 8 30 L 12 56','none','#355e66',3.2)+path('M -16 2 Q -18 28 0 30 Q 18 28 16 2 Z',shirt,'#2c6248',1.3)+arm+circle(0,-16,13,skin,'#d7a57c',1.2)+path(`M -11 -24 Q 0 -36 11 -24 Q 6 -30 0 -29 Q -6 -30 -11 -24`,hair)+circle(-4,-17,1.3,'#203d42')+circle(4,-17,1.3,'#203d42')+face,s);
}
export function tree(x,y,s=1){
 return group(x,y,rect(-4,8,8,28,'#8a5a32','none',2)+circle(0,-8,18,'#3e8f5c')+circle(-14,-2,12,'#4ea36a')+circle(14,-4,13,'#2f7a4c'),s);
}
export function house(x,y,s=1){
 return group(x,y,path('M -28 8 L 0 -18 L 28 8 Z','#e7d3b0','#c4a57a',1.4)+rect(-20,8,40,28,'#fff8ee','#d7c3a4',2)+rect(-6,20,12,16,'#8a5a32')+rect(8,14,8,8,'#d6edf4','#8bb5bc',1),s);
}
export function mosquito(x,y,s=1){
 return group(x,y,path('M -16 0 Q -8 -10 0 -2 Q 8 -10 16 0 Q 8 6 0 2 Q -8 6 -16 0','#c9d5d4','#7d9194',1)+ellipse(0,2,7,3,'#5d6e66','#314840',1)+path('M 6 2 L 18 6','none','#314840',1.2)+path('M -4 4 Q -10 12 -6 16 M 2 5 Q 8 14 4 18 M -2 4 Q 2 14 8 16','none','#314840',1),s);
}
export function bacterium(x,y,s=1,resistant=false){
 const fill=resistant?'#e7b15a':'#7ec8b8';
 return group(x,y,path('M -6 10 Q -18 4 -8 -12','none','#8a5a32',1.4)+ellipse(0,0,16,9,fill,'#2f6d62',1.4)+ellipse(-2,-1,5,3,'#edf8f4')+circle(6,1,1.4,'#203d42')+circle(-7,2,1.2,'#203d42'),s);
}
export function virus(x,y,s=1){
 let spikes='';
 for(let i=0;i<8;i++){const a=i*Math.PI/4;spikes+=line(Math.cos(a)*10,Math.sin(a)*10,Math.cos(a)*16,Math.sin(a)*16,'#b4556a',1.6);}
 return group(x,y,spikes+circle(0,0,10,'#f4c1c8','#b4556a',1.4)+path('M -4 -2 L 0 -6 L 4 -1 L 1 4 L -4 2 Z','#fff','#b4556a',1),s);
}
export function droplet(x,y,fill='#7ec8e8'){return path(`M ${x} ${y-6} Q ${x-5} ${y+1} ${x} ${y+5} Q ${x+5} ${y+1} ${x} ${y-6}`,fill,'#4aa0c4',.8);}
export function bars(x,y,w,h,values,max,hot){
 const gap=5,bw=(w-gap*(values.length-1))/values.length;
 let out=line(x,y,x,y+h,'#789397',1.3)+line(x,y+h,x+w,y+h,'#789397',1.3)+T(x-8,y+4,'0',9,C.muted,'end');
 values.forEach((v,i)=>{
  const bh=Math.max(2,v/max*h);
  const fill=i===hot?'#d38c30':v===max?'#087f76':'#b7ddd6';
  out+=rect(x+i*(bw+gap),y+h-bh,bw,bh,fill,'none',2);
 });
 return out;
}
