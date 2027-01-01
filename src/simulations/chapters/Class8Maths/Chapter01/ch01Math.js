export const range = (n, start = 0) => Array.from({ length: n }, (_, i) => start + i);
export const sum = xs => xs.reduce((a, b) => a + b, 0);
export function factors(n) { return range(n, 1).filter(d => n % d === 0); }
export function lockerState(n, turn) { return range(n, 1).map(id => { const count = factors(id).filter(d => d <= turn).length; return { id, count, open: count % 2 === 1 }; }); }
export function primeFactors(n) { const out = []; for (let p = 2; p * p <= n; p++) { let e = 0; while (n % p === 0) { n /= p; e++; } if (e) out.push([p,e]); } if (n > 1) out.push([n,1]); return out; }
export function repair(n,k) { return primeFactors(n).reduce((a,[p,e]) => a * p ** ((k - e % k) % k),1); }
export function rootFloor(n,k) { let r = Math.floor(k === 2 ? Math.sqrt(n) : Math.cbrt(n)); while ((r+1)**k <= n) r++; while (r**k > n) r--; return r; }
export function isPower(n,k=2) { if (!Number.isSafeInteger(n) || n < 0) return false; return rootFloor(n,k)**k === n; }
export function gcd(a,b) { while(b) [a,b]=[b,a%b]; return a; }
export const lcm = xs => xs.reduce((a,b)=>a*b/gcd(a,b),1);
export const oddGroup = n => range(n).map(i => n*n-n+1+2*i);
export function differences(n,k,count=6) { const rows = [range(count,n).map(i=>i**k)]; for(let i=0;i<k;i++) rows.push(rows[i].slice(1).map((v,j)=>v-rows[i][j])); return rows; }
export function taxicabPairs(target,max) { const out=[]; for(let a=1;a<=max;a++) for(let b=a;b<=max;b++) if(a**3+b**3===target) out.push([a,b]); return out; }
export function pairEdges(cards,circle) { return range(cards.length-(circle?0:1)).map(i=>({a:cards[i],b:cards[(i+1)%cards.length],ok:isPower(cards[i]+cards[(i+1)%cards.length])})); }
export function validPuzzle(cards,n,circle) { return cards.length===n && new Set(cards).size===n && cards.every(x=>Number.isInteger(x)&&x>=1&&x<=n) && pairEdges(cards,circle).every(e=>e.ok); }
export function trailingZeros(n) { if(n===0) return null; let count=0; while(n%10===0){count++;n/=10;} return count; }
export function swap(cards,a,b) { const copy=[...cards]; [copy[a],copy[b]]=[copy[b],copy[a]]; return copy; }
export const squareIdentity = n => { const m=n*(n+1); return [n,n+1,m,m+1]; };
export const subtractionTrace = (n,steps) => { const out=[]; let r=n; for(let i=1;i<=steps&&r>0;i++){const odd=2*i-1; out.push({before:r,odd,after:r-odd});r-=odd;} return out; };
