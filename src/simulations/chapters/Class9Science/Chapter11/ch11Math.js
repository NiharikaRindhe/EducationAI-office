export const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,Number.isFinite(x)?x:a));
export const fmt=x=>typeof x==='number'?String(+x.toPrecision(6)):String(x);
export const stage=(q,n)=>Math.min(n-1,Math.floor(clamp(q)*n));
function integer(n,a,b){if(!Number.isInteger(n)||n<a||n>b)throw new RangeError('Integer outside valid classroom range');return n}
export function rng(seed){let s=integer(seed,0,4294967295)>>>0;return()=>{s=(Math.imul(s,1664525)+1013904223)>>>0;return s/4294967296}}
export function cloneCount(n,g,limited=false){integer(n,1,20);integer(g,0,8);return limited?Math.min(80,n*2**g):n*2**g}
export function chromosomes(pairs){integer(pairs,1,23);return {diploid:2*pairs,gamete:pairs,zygote:2*pairs,combinations:2**pairs}}
export function assortment(pairs,trials,seed){integer(pairs,1,23);integer(trials,1,100);const random=rng(seed),counts={};for(let t=0;t<trials;t++){let key='';for(let i=0;i<pairs;i++)key+=random()<.5?'L':'D';counts[key]=(counts[key]||0)+1}return counts}
export function sexDraws(trials,seed){integer(trials,0,100);const r=rng(seed);let XX=0;for(let i=0;i<trials;i++)if(r()<.5)XX++;return {XX,XY:trials-XX}}
export function diversity(diverse,changed,g,seed){integer(g,0,5);const r=rng(seed);let population=Array.from({length:40},(_,i)=>diverse?i%4:0),history=[];for(let k=0;k<=g;k++){const counts=[0,0,0,0];population.forEach(v=>counts[v]++);history.push(counts);if(k<g){const survivors=population.filter(v=>r()<(changed?[.2,.65,.85,.4][v]:.75));population=survivors.flatMap(v=>[v,v]).slice(0,80)}}return history}
export function percent(n,total){if(!Number.isFinite(n)||!Number.isFinite(total)||total<=0||n<0||n>total)throw new RangeError('Invalid fraction');return n/total*100}
export const pollenTable=[['Wind-pollinated grasses','500,000–1,000,000','50–200',750000,125],['Insect-pollinated plants','20,000–40,000','800–1,000',30000,900]];
export const animalTable=[['Fish','Water','External','Hundreds–thousands','Low'],['Frog','Water/land','External','5,000–50,000','Low'],['Lizard','Land','Internal','2–20','Moderate'],['Bird','Water/land','Internal','1–15','Moderate to high']];
export const gameteTable=[['Size','Very small','Large'],['Number','Millions','Few'],['Stored nutrients','Absent (textbook comparison)','Present'],['Motility','Actively motile','Non-motile'],['Chromosomes','23','23']];
export const peaTreatments=['Wrapped bud','Wrapped emasculated bud','Wrapped emasculated open flower','Wrapped open flower','Uncovered flower'];
export function peaOutcomes(prior=true,healthy=true){return healthy?[true,false,prior,true,true]:[null,null,null,null,null]}
export function pollination(route,compatible){const different=route==='Different species';return {type:different?'Interspecific transfer':route==='Different plants, same species'?'Cross-pollination':'Self-pollination',possible:!different&&compatible}}
export function cycleDay(length,period,ovulation,q){integer(length,21,35);integer(period,3,7);integer(ovulation,8,length-1);if(ovulation<=period)throw new RangeError('Illustrative ovulation must follow shedding');const day=1+Math.round(clamp(q)*(length-1));const phase=day<=period?'Menstruation':day<ovulation?'Lining rebuilds':day===ovulation?'Illustrative ovulation':'Post-ovulation phase';const lining=day<=period?1-.75*(day-1)/Math.max(1,period-1):.25+.75*(day-period)/(length-period);return {day,phase,lining}}
export function calendarExample(){const d=new Date(Date.UTC(2026,2,5));d.setUTCDate(d.getUTCDate()+28);return d.toISOString().slice(0,10)}
export const viablePart=(species,part)=>species==='Bryophyllum'?part==='Leaf with plantlets':part==='Bud / node';
export function yeastSample(hours,seed){const r=rng(seed);return Array.from({length:20},()=>r()<(.25+.2*(hours-1)))}
