export const clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));
export const fmt=v=>typeof v==='number'?String(+v.toFixed(4)):String(v);
export const stage=(q,n)=>Math.min(n-1,Math.floor(clamp(q)*n));
const nonneg=v=>{if(!Number.isFinite(v)||v<0)throw new RangeError('Nonnegative finite value required');return v};
const fraction=v=>{if(!Number.isFinite(v)||v<0||v>1)throw new RangeError('Fraction must be 0–1');return v};
const count=v=>{if(!Number.isSafeInteger(v)||v<0)throw new RangeError('Nonnegative integer required');return v};
export const richness=ids=>({species:new Set(ids).size,individuals:ids.length});
export function shares(a,b){fraction(a);fraction(b);return [a,(1-a)*b,(1-a)*(1-b)]}
export function harvest(areas,yields){if(areas.length!==yields.length)throw new RangeError('Mismatched varieties');return areas.reduce((s,v,i)=>s+nonneg(v)*nonneg(yields[i]),0)}
export function selectNext(p,a,b){fraction(p);nonneg(a);nonneg(b);const den=p*a+(1-p)*b;if(den===0)return null;return p*a/den}
export function selection(p,a,b,n){count(n);const out=[fraction(p)];for(let i=0;i<n;i++){const v=selectNext(out.at(-1),a,b);if(v===null)break;out.push(v)}return out}
export function decay(m,k,t){nonneg(m);fraction(k);count(t);return {remaining:m*(1-k)**t,transferred:m-m*(1-k)**t}}
export function filtration(n,f){count(n);fraction(f);const captured=Math.round(n*f);return {incoming:n,captured,passing:n-captured}}
export function sequenceMatch(a,b){if(!a.length||a.length!==b.length||!/^[ACGT]+$/.test(a)||!/^[ACGT]+$/.test(b))throw new RangeError('Equal nonempty DNA strings required');return [...a].filter((x,i)=>x===b[i]).length/a.length}
export function classify(t){if(t.acellular)return 'Outside five kingdoms';if(t.nucleus===false)return 'Monera';if(t.nucleus!==true)return 'Unsure';if(t.chitin&&t.nutrition==='Absorptive')return 'Fungi';if(t.unicellular)return 'Protista';if(t.cellulose&&t.nutrition==='Photosynthetic')return 'Plantae';if(t.wall===false&&t.nutrition==='Heterotrophic')return 'Animalia';return 'Unsure'}
export const validBinomial=s=>/^[A-Z][a-z]+ [a-z]+$/.test(s);
export function affected(removed,edges){const levels=new Map();if(!removed||removed==='None')return levels;levels.set(removed,0);const queue=[removed];for(let i=0;i<queue.length;i++){const n=queue[i];for(const [a,b] of edges)if(a===n&&!levels.has(b)){levels.set(b,levels.get(n)+1);queue.push(b)}}return levels}
