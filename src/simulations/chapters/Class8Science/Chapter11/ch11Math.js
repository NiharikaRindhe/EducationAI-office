export const rad=d=>d*Math.PI/180;
export const mod=(x,n)=>((x%n)+n)%n;
export const phase=d=>{const a=mod(d,360);return {a,f:(1-Math.cos(rad(a)))/2,name:['New','Waxing crescent','First quarter','Waxing gibbous','Full','Waning gibbous','Last quarter','Waning crescent'][Math.round(a/45)%8]};};
export const leap=y=>y%400===0||(y%4===0&&y%100!==0);
export const orbitPeriod=h=>2*Math.PI*Math.sqrt((6371+h)**3/398600)/60;
export const sunrise=m=>Math.acos(Math.sin(rad(23.44*Math.sin(2*Math.PI*(m-2.65)/12)))/Math.cos(rad(20)))*180/Math.PI;
export const clock=h=>{const m=mod(Math.round(h*60),1440);return `${String(Math.floor(m/60)).padStart(2,'0')}:${String(m%60).padStart(2,'0')}`;};
export const sakaMonths=['Chaitra','Vaisakha','Jyaistha','Asadha','Sravana','Bhadra','Asvina','Kartika','Agrahayana','Pausa','Magha','Phalguna'];
export const sakaStart=(y,m)=>{const lengths=[leap(y)?31:30,31,31,31,31,31,30,30,30,30,30,30];return new Date(Date.UTC(y,2,leap(y)?21:22)+lengths.slice(0,m).reduce((a,b)=>a+b,0)*86400000).toISOString().substring(0,10);};
