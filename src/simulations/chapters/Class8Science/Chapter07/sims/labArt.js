export const C={ink:'#203d42',muted:'#597379',teal:'#087f76',amber:'#d38c30',rose:'#c45a4a',line:'#d5e5e6',water:'#d7eef6',chalk:'#f3ead7'};
export const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export const T=(x,y,s,size=13,fill=C.ink,anchor='middle',weight=500)=>`<text x="${x}" y="${y}" font-size="${size}" fill="${fill}" text-anchor="${anchor}" font-weight="${weight}">${esc(s)}</text>`;
export const path=(d,fill='none',stroke=C.ink,w=1.6)=>`<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
export const rect=(x,y,w,h,fill,stroke='none',r=0)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}"/>`;
export const line=(x1,y1,x2,y2,stroke=C.line,w=2)=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${stroke}" stroke-width="${w}" stroke-linecap="round"/>`;
export const ellipse=(cx,cy,rx,ry,fill,stroke='none',w=1)=>`<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`;
export const circle=(x,y,r,fill,stroke='none',w=1)=>ellipse(x,y,r,r,fill,stroke,w);
export const title=(a,b)=>T(320,24,a,17,C.ink,'middle',700)+T(320,44,b,12,C.muted);
export const bottom=(a,b='')=>rect(12,318,616,36,'#edf6f3','none',9)+T(320,b?332:340,a,12,C.ink,'middle',650)+(b?T(320,348,b,11,C.muted):'');
export const panel=(x,y,w,h)=>rect(x,y,w,h,'#f7fbfa','#d7e4e2',14);
export function svg(body){return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 360" role="img" aria-label="Science experiment" preserveAspectRatio="xMidYMid meet"><rect width="640" height="360" fill="#ffffff"/>${body}</svg>`;}
export const mix=(a,b,t)=>a+(b-a)*t;
export const easeOut=t=>1-(1-t)*(1-t);
export function arrow(x1,y1,x2,y2,color=C.teal){
 const dx=x2-x1,dy=y2-y1,len=Math.hypot(dx,dy)||1,ux=dx/len,uy=dy/len;
 const bx=x2-ux*11,by=y2-uy*11,px=-uy*5,py=ux*5;
 return line(x1,y1,bx,by,color,2.6)+path(`M ${x2} ${y2} L ${(bx+px).toFixed(1)} ${(by+py).toFixed(1)} L ${(bx-px).toFixed(1)} ${(by+py).toFixed(1)} Z`,color,color,1);
}
export function glass(x,y,w,h,water=0,color=C.water){
 const lip=Math.min(14,w*0.16);
 const outline=`M ${x} ${y} L ${x+lip} ${y+h} L ${x+w-lip} ${y+h} L ${x+w} ${y}`;
 let art='';
 if(water>0){
  const wh=Math.max(0,Math.min(h-6,water));
  const t1=(h-wh)/h;
  const xl=x+lip*t1,xr=x+w-lip*t1;
  art+=path(`M ${xl} ${y+h-wh} L ${x+lip+1} ${y+h-2} L ${x+w-lip-1} ${y+h-2} L ${xr} ${y+h-wh} Z`,color,'none',0);
 }
 return art+path(outline,'none','#6a9aab',2.2);
}
export function scene(head,deck,art,note,sub){return title(head,deck)+panel(24,62,592,240)+art+bottom(note,sub);}
