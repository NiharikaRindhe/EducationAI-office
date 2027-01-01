export const range=n=>Array.from({length:n},(_,i)=>i);
export const fmt=n=>typeof n==='bigint'?n.toLocaleString('en-IN'):Number(n).toLocaleString('en-IN',{maximumFractionDigits:8});
export const sup=n=>String(n).split('').map(c=>({'-':'⁻','0':'⁰','1':'¹','2':'²','3':'³','4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹'})[c]||c).join('');
export const power=(a,n)=>`${a<0?`(${a})`:a}${sup(n)}`;
export function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b){[a,b]=[b,a%b];}return a||1n;}
export function rational(n,d=1n){if(!d)throw Error('Division by zero');if(d<0n){n=-n;d=-d;}const g=gcd(n,d);return {n:n/g,d:d/g};}
export function pow(a,k){a=BigInt(a);if(!Number.isInteger(k)||Math.abs(k)>10000)throw Error('Exponent outside limit');if(a===0n&&k<=0)throw Error('Zero base requires positive exponent');const p=a**BigInt(Math.abs(k));return k<0?rational(1n,p):rational(p);}
export const rtext=r=>r.d===1n?fmt(r.n):`${fmt(r.n)}/${fmt(r.d)}`;
export function factors(n){if(!Number.isSafeInteger(n)||n<1)throw Error('Positive integer required');const f=[];for(let p=2;p*p<=n;p++){let k=0;while(n%p===0){n/=p;k++;}if(k)f.push([p,k]);}if(n>1)f.push([n,1]);return f;}
export const factorText=n=>factors(n).map(([p,k])=>k===1?String(p):power(p,k)).join(' × ')||'1';
export const foldCm=k=>2**k/1000;
export const foldKm=k=>2**k/100000000;
export const capacity=(b,k,leading=true)=>BigInt(b)**BigInt(k)*(1n) - (!leading&&b===10?10n**BigInt(k-1):0n);
export function minSlots(b,target,leading=true){for(let k=1;k<=100;k++)if(capacity(b,k,leading)>=BigInt(target))return k;throw Error('Target too large');}
export function decimalShift(s,k){if(!/^\d+(\.\d+)?$/.test(s)||!Number.isInteger(k)||Math.abs(k)>100)throw Error('Invalid decimal');const [a,b='']=s.split('.'),digits=a+b,p=a.length+k;let out=p<=0?'0.'+'0'.repeat(-p)+digits:p>=digits.length?digits+'0'.repeat(p-digits.length):digits.slice(0,p)+'.'+digits.slice(p);out=out.replace(/^0+(?=\d)/,'');return out;}
export function normalize(s){if(!/^\d+(\.\d+)?$/.test(s))throw Error('Invalid decimal');const [a,b='']=s.split('.'),digits=a+b,first=digits.search(/[1-9]/);if(first<0)return {coefficient:'0',exponent:0};const tail=digits.slice(first+1).replace(/0+$/,'');return {coefficient:digits[first]+(tail?'.'+tail:''),exponent:a.length-first-1};}
export const sci=s=>{const {coefficient,exponent}=normalize(s);return coefficient==='0'?'0':`${coefficient} × 10${sup(exponent)}`;};
export const lastDigit=(a,k)=>{let out=1;for(let i=0;i<k;i++)out=out*a%10;return out;};
export const bothPowers=n=>factors(n).every(([,k])=>k%6===0);
// Restricted integer expression grammar; no eval, no arbitrary JS, bounded allocation.
export function expression(input,budget=10,ops='+-*^'){
 if(typeof input!=='string'||input.length>100||!/^\s*[0-9()+*^\-\s]+$/.test(input))throw Error('Use digits, brackets and allowed operators');
 const t=input.match(/\d+|[()+*^\-]/g)||[];if((input.match(/\d/g)||[]).length>budget)throw Error(`Use at most ${budget} digits`);let i=0;
 const check=x=>{if((x<0n?-x:x).toString().length>2000)throw Error('Comparison unresolved: value too large');return x;};
 function atom(depth){if(depth>16)throw Error('Too many nested operations');const s=t[i++];if(s==='('){const v=sum(depth+1);if(t[i++]!==')')throw Error('Missing closing bracket');return v;}if(!s||!/^\d+$/.test(s))throw Error('Expected a number');return BigInt(s);}
 function exp(depth){const a=atom(depth);if(t[i]!=='^')return a;i++;if(!ops.includes('^'))throw Error('Power not allowed');const b=exp(depth+1);if(b<0n||a===0n&&b===0n)throw Error('Invalid exponent');if(b>10000n||BigInt(a.toString().length)*b>2000n)throw Error('Comparison unresolved: power too large');return check(a**b);}
 function prod(d){let a=exp(d);while(t[i]==='*'){i++;if(!ops.includes('*'))throw Error('Multiplication not allowed');a=check(a*exp(d));}return a;}
 function sum(d){let a=prod(d);while(t[i]==='+'||t[i]==='-'){const op=t[i++];if(!ops.includes(op))throw Error('Operator not allowed');const b=prod(d);a=check(op==='+'?a+b:a-b);}return a;}
 const result=sum(0);if(i!==t.length)throw Error('Unexpected token');return result;
}
