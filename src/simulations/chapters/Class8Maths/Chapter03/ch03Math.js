export const range=n=>Array.from({length:n},(_,i)=>i);
const nat=n=>{if(!Number.isSafeInteger(n)||n<0)throw RangeError('Nonnegative safe integer required');return n;};
const radix=b=>{if(!Number.isInteger(b)||b<2||b>60)throw RangeError('Base 2–60 required');return b;};
export function digits(n,b){nat(n);radix(b);const a=[];do{a.push(n%b);n=Math.floor(n/b);}while(n);return a;}
export function decode(ds,b){radix(b);let n=0;for(const d of [...ds].reverse()){if(!Number.isInteger(d)||d<0||d>=b)throw RangeError('Invalid digit');n=nat(n*b+d);}return n;}
export function group(n,g){nat(n);nat(g);if(!g)throw RangeError('Positive group size required');return {q:Math.floor(n/g),r:n%g};}
export function nameAt(n,b){nat(n);if(!n||b<2||b>26||!Number.isInteger(b))throw RangeError('Invalid name index');let s='';while(n){n--;s=String.fromCharCode(97+n%b)+s;n=Math.floor(n/b);}return s;}
const ROMAN=[[1000,'M'],[900,'CM'],[500,'D'],[400,'CD'],[100,'C'],[90,'XC'],[50,'L'],[40,'XL'],[10,'X'],[9,'IX'],[5,'V'],[4,'IV'],[1,'I']];
const ADD=ROMAN.filter(x=>x[1].length===1);
export function roman(n,additive=false){nat(n);if(n<1||n>3999)throw RangeError('Roman teaching range 1–3999');let s='';for(const [v,t] of additive?ADD:ROMAN){s+=t.repeat(Math.floor(n/v));n%=v;}return s;}
export function romanDecode(s,additive=false){const map={I:1,V:5,X:10,L:50,C:100,D:500,M:1000};if(typeof s!=='string'||!s||!Array.from(s).every(c=>map[c]))throw RangeError('Invalid numeral');let n=0;for(let i=0;i<s.length;i++)n+=!additive&&map[s[i]]<map[s[i+1]]?-map[s[i]]:map[s[i]];if(roman(n,additive)!==s)throw RangeError('Not normalized in this mode');return n;}
export function carrySteps(a,b,base){radix(base);const x=digits(a,base),y=digits(b,base);let ds=range(Math.max(x.length,y.length)+1).map(i=>(x[i]||0)+(y[i]||0)),steps=[{ds:[...ds],note:'Join the two inventories'}];for(let i=0;i<ds.length;i++){while(ds[i]>=base){ds[i]-=base;if(i+1===ds.length)ds.push(0);ds[i+1]++;steps.push({ds:[...ds],note:`Exchange ${base} × ${base**i} for 1 × ${base**(i+1)}`});}}return steps;}
export const weighted=(ds,weights)=>ds.reduce((sum,d,i)=>nat(sum+nat(d)*nat(weights[i])),0);
export function mayan(n,pure=false){nat(n);const w=pure?[1,20,400,8000,160000]:[1,20,360,7200,144000];if(n>=w[4]*20)throw RangeError('Outside five-row range');const ds=w.map(()=>0);for(let i=4;i>=0;i--){ds[i]=Math.floor(n/w[i]);n%=w[i];}while(ds.length>1&&!ds[ds.length-1])ds.pop();return {ds,w:w.slice(0,ds.length)};}
export function zeroOperation(a,op){nat(a);return ({add:[`${a} + 0`,a],subtract:[`${a} − ${a}`,0],multiply:[`${a} × 0`,0],divide:[`0 ÷ ${a}`,a===0?'Undefined':0],invalid:[`${a} ÷ 0`,'Undefined']})[op];}
export const expanded=(ds,b)=>ds.map((d,i)=>`${d} × ${b**i}`).reverse().join(' + ');
export const fmt=n=>n.toLocaleString('en-IN');
