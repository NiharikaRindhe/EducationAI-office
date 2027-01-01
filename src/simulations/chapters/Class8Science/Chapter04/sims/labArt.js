export const C={ink:'#203d42',muted:'#597379',teal:'#087f76',amber:'#d38c30',line:'#d5e5e6'};
export const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export const T=(x,y,s,size=13,fill=C.ink,anchor='middle',weight=500)=>`<text x="${x}" y="${y}" font-size="${size}" fill="${fill}" text-anchor="${anchor}" font-weight="${weight}">${esc(s)}</text>`;
export const path=(d,fill='none',stroke=C.ink,w=1.6)=>`<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
export const rect=(x,y,w,h,fill,stroke='none',r=0)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}"/>`;
export const line=(x1,y1,x2,y2,stroke=C.line,w=2)=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${stroke}" stroke-width="${w}" stroke-linecap="round"/>`;
export const ellipse=(cx,cy,rx,ry,fill,stroke='none',w=1)=>`<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`;
export const circle=(x,y,r,fill,stroke='none',w=1)=>ellipse(x,y,r,r,fill,stroke,w);
export const group=(x,y,body)=>`<g transform="translate(${x} ${y})">${body}</g>`;
export const title=(a,b)=>T(320,24,a,17,C.ink,'middle',700)+T(320,44,b,12,C.muted);
export const bottom=(a,b='')=>rect(12,318,616,36,'#edf6f3','none',9)+T(320,b?332:340,a,12,C.ink,'middle',650)+(b?T(320,348,b,11,C.muted):'');
export const panel=(x,y,w,h)=>rect(x,y,w,h,'#f7fbfa','#d7e4e2',14);
export function svg(body){return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 360" role="img" aria-label="Science experiment" preserveAspectRatio="xMidYMid meet"><rect width="640" height="360" fill="#ffffff"/>${body}</svg>`;}
export function cell(x,y,flip=false){
 const left=flip?'+':'−';
 const right=flip?'−':'+';
 return group(x,y,rect(-28,-16,56,32,'#f4f7f2','#7d9194',6)+line(0,-16,0,16,'#d5e5e6',1)+T(-14,4,left,14,flip?C.teal:C.ink)+T(14,4,right,14,flip?C.ink:C.teal)+circle(18,0,3,C.amber));
}
export function compass(x,y,deg=0){
 const n=`<g transform="rotate(${deg})">${path('M 0 -26 L 7 4 L 0 0 L -7 4 Z','#e07a4a','#9a4030',1)}${path('M 0 26 L 7 -4 L 0 0 L -7 -4 Z','#f4f7f2','#607880',1)}<g transform="translate(0 -14) rotate(${-deg})">${T(0,4,'N',11,'#9a4030')}</g></g>`;
 return group(x,y,circle(0,0,34,'#f8fbfb','#607880',2)+circle(0,0,3,C.ink)+n);
}
export function nail(x,y,w=70){return group(x,y,rect(-w/2,-5,w,10,'#c5ccd0','#8a949c',3)+path(`M ${w/2-6} -5 L ${w/2+8} 0 L ${w/2-6} 5 Z`,'#c5ccd0','#8a949c',1));}
