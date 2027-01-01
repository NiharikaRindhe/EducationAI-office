// Exact rational arithmetic. Conversion to Number is reserved for drawing.
export function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b){[a,b]=[b,a%b];}return a;}
export function rational(n,d=1n){n=BigInt(n);d=BigInt(d);if(!d)throw Error('Denominator must be nonzero');if(d<0n){n=-n;d=-d;}const g=gcd(n,d);return {n:n/g,d:d/g};}
export function Q(x){if(typeof x==='object'&&x!==null&&typeof x.n==='bigint')return x;const s=String(x).trim();if(s.includes('/')){const t=s.split('/');if(t.length!==2)throw Error('Invalid fraction');return div(Q(t[0]),Q(t[1]));}if(!/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)$/.test(s))throw Error('Enter a number or fraction');const neg=s.startsWith('-'),[a,b='']=s.replace(/^[+-]/,'').split('.');return rational((neg?-1n:1n)*BigInt((a||'0')+b),10n**BigInt(b.length));}
export const add=(a,b)=>{a=Q(a);b=Q(b);return rational(a.n*b.d+b.n*a.d,a.d*b.d);};
export const mul=(a,b)=>{a=Q(a);b=Q(b);return rational(a.n*b.n,a.d*b.d);};
export const div=(a,b)=>{a=Q(a);b=Q(b);return rational(a.n*b.d,a.d*b.n);};
export const sub=(a,b)=>add(a,mul(b,-1));
export const cmp=(a,b)=>{const t=sub(a,b).n;return t<0n?-1:t>0n?1:0;};
export const sum=a=>a.reduce(add,Q(0));
export const num=a=>{a=Q(a);return Number(a.n)/Number(a.d);};
export const exact=a=>{a=Q(a);return a.d===1n?String(a.n):`${a.n}/${a.d}`;};
export function fmt(a){a=Q(a);const v=num(a);return a.d===1n?exact(a):Number.isFinite(v)?`${exact(a)} (${Number(v.toFixed(3))}${cmp(Q(v.toFixed(3)),a)===0?'':' approx.'})`:exact(a);}
