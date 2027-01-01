export const step=v=>Math.max(0,Math.min(3,Math.round(Number(v)||0)));
export function sample(zone){return Array.from({length:36},(_,i)=>({x:(i*73+19)%540+50,y:(i*47+13)%180+65,type:i%4})).filter(o=>o.x>=50+zone*180&&o.x<230+zone*180);}
export function pools(t,reduced){const litter=100-(reduced?5:20)*step(t);return {litter,products:100-litter};}
export function allocation(supply){const used=Math.min(16,Math.max(0,supply));return {each:used/2,unmet:16-used};}
