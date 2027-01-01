export const pct = (part, whole) => whole > 0 ? 100 * part / whole : NaN;
export const part = (whole, rate) => whole * rate / 100;
export const change = (old, next) => pct(next-old,old);
export const factor = rate => 1+rate/100;
export function fmt(n, digits=4) {
  if (!Number.isFinite(n)) return 'undefined';
  const rounded = Number(n.toFixed(digits));
  return `${Math.abs(n-rounded)>1e-8 ? '≈' : ''}${rounded.toLocaleString('en-IN',{maximumFractionDigits:digits})}`;
}
export const percent = n => `${fmt(n)}%`;
export const money = n => `₹${fmt(n,2)}`;
// Exact reduced rationals for finite decimal inputs and fraction conversions.
export function rational(n,d=1) {
  function decimal(x){if(!Number.isFinite(x))return null;const [mantissa,exponent='0']=String(x).toLowerCase().split('e');const [whole,frac='']=mantissa.split('.');const power=Number(exponent)-frac.length;const digits=BigInt(whole+frac);return power>=0?[digits*10n**BigInt(power),1n]:[digits,10n**BigInt(-power)];}
  const a=decimal(n),b=decimal(d);if(!a||!b||b[0]===0n)return null;
  let x=a[0]*b[1],y=a[1]*b[0];if(y<0n){x=-x;y=-y;}
  let g=x<0n?-x:x,h=y;while(h){[g,h]=[h,g%h];}return {n:x/g,d:y/g};
}
export function fraction(n,d) {const q=rational(n,d);return q?`${q.n}/${q.d}`:'undefined';}

export function knightConflicts(board) {
  return board.flatMap((a,i)=>board.slice(i+1).filter(b=>{const x=Math.abs(a%8-b%8),y=Math.abs(Math.floor(a/8)-Math.floor(b/8));return x*y===2;}).map(b=>[a,b]));
}
export function knightMoves(a){return Array.from({length:64},(_,b)=>b).filter(b=>Math.abs(a%8-b%8)*Math.abs(Math.floor(a/8)-Math.floor(b/8))===2);}
export function model(mode,v) {
  const {a=0,b=0,d=0,e=0,total=0}=v;
  const row=(label,value,color)=>({label,value,color});
  const out=(rows,lines,extra={})=>({rows,lines,...extra,valid:true});
  const invalid=message=>({rows:[],lines:[message],valid:false});
  const pc=(x,y)=>percent(pct(x,y));
  const pair=(a,b,d,e)=>a<=b&&d<=e;
  let x,y,z,s,t,rows;
  switch(mode){
    case 'fraction': case 'decimal': case 'percent':
      x=mode==='fraction'?a/b:mode==='decimal'?a:a/100;
      if(!Number.isFinite(x)||x<0||x>1)return invalid('Choose a part between zero and the whole.');
      return out([row('Shaded',x*100)], [mode==='fraction'?`Fraction: ${fraction(a,b)}`: `Fraction: ${fraction(Math.round(x*100),100)}`,`Decimal: ${fmt(x,6)}`,`Percentage: ${mode==='fraction'&&a===1&&b===3?'33⅓%':percent(x*100)}`],{ratio:x});
    case 'paint':
      if(a+b===0)return invalid('At least one paint part is required.');x=a/(a+b);return out([row('Red',total*x,'#dc5255'),row('Yellow',total*(1-x),'#e5ad28')],[`Red: ${percent(x*100)} · ${fmt(total*x)} mL`,`Yellow: ${percent(100-x*100)} · ${fmt(total*(1-x))} mL`,`Ratio ${a}:${b}`],{ratio:x});
    case 'tokens': if(a>b)return invalid('Selected count cannot exceed total.');return out([row('Selected',a),row('Other',b-a)],[`${a} of ${b}`,pc(a,b)],{ratio:a/b,count:b,selected:a});
    case 'race': return out([row('Runner',a)],[`${fmt(part(b,a))} of ${b} distance units`,percent(a)],{max:100});
    case 'line':return out([row('First marker',a),row('Second marker',b)],[`${percent(a)} = ${fmt(a/100)} wholes`,`${percent(b)} = ${fmt(b/100)} wholes`],{max:400});
    case 'estimate':if(a>=b)return invalid('Choose 0 < numerator < denominator.');x=pct(a,b);return out([row('Estimate',d),row('Actual',x)],[`${a}/${b} = ${percent(x)}`,`Error: ${fmt(Math.abs(d-x))} percentage points`],{max:100,error:Math.abs(d-x)});
    case 'compare':x=part(a,b);y=part(d,e);return out([row('A sugar',x),row('B sugar',y)],[`A: ${fmt(x)} g (${b}% of ${a} g)`,`B: ${fmt(y)} g (${e}% of ${d} g)`,x===y?'Equal sugar mass':`${x>y?'A':'B'} has more sugar in grams`],{whole:[a,d]});
    case 'mental':if(b+d<0||b+d>100)return invalid('Keep the combined strip between 0% and 100%.');return out([row('First',part(a,b)),row('Second',part(a,d)),row('Combined',part(a,b+d))],[`${b}% of ${a} = ${fmt(part(a,b))}`,`${d}% of ${a} = ${fmt(part(a,d))}`,`${b+d}% = ${fmt(part(a,b+d))}`]);
    case 'whole':if(b<=0||b>100)return invalid('Reverse calculation requires a positive rate up to 100%.');x=a/(b/100);return out([row('Known',a),row('Remaining',x-a)],[`${b}% = ${a}`,`100% = ${fmt(x)}`,`Remaining = ${fmt(x-a)}`],{ratio:b/100});
    case 'part':return out([row('Known',part(a,b)),row('Remaining',a-part(a,b))],[`Whole = ${a}`,`${b}% = ${fmt(part(a,b))}`],{ratio:b/100});
    case 'marks':x=part(a,b);return out([row('Required',x),row('Remaining',a-x)],[`Exact threshold: ${fmt(x)}`,`Minimum whole marks: ${Math.ceil(x-1e-10)}`],{ratio:b/100});
    case 'training':if(b+d>100)return invalid('Warm-up and main activity must total at most 100%.');return out([row('Warm-up',part(a,b)),row('Main',part(a,d)),row('Cool-down',part(a,100-b-d))],[`${fmt(part(a,b))} / ${fmt(part(a,d))} / ${fmt(part(a,100-b-d))} min`,`Total ${a} min`]);
    case 'sales':case 'salesReverse':if(a<=0)return invalid('Target must be positive.');x=mode==='sales'?b:part(a,b);return out([row('Target',a),row('Achieved',x)],[`Achieved: ${fmt(x)}`,`${pc(x,a)} of target`,`${percent(change(a,x))} signed change`],{ratio:x/a});
    case 'recipe':s=a+b+d;if(!s)return invalid('At least one ingredient part is required.');rows=[row('First',total*a/s),row('Second',total*b/s),row('Third',total*d/s)];return out(rows,[`Shares: ${pc(a,s)} / ${pc(b,s)} / ${pc(d,s)}`,`Amounts: ${rows.map(r=>fmt(r.value)).join(' / ')}`,`Exact first amount: ${fraction(a*total,s)} units`]);
    case 'fair':if(!pair(a,b,d,e))return invalid('Earned or selected count cannot exceed its own total.');return out([row('A',pct(a,b)),row('B',pct(d,e))],[`A: ${a}/${b} = ${pc(a,b)}`,`B: ${d}/${e} = ${pc(d,e)}`,pct(a,b)===pct(d,e)?'Equal proportions':`${pct(a,b)>pct(d,e)?'A':'B'} has the greater share`],{max:100});
    case 'labels':{const A=[d,30,12,9],B=[e,64,40,24];if(A.reduce((s,x)=>s+x,0)!==a||B.reduce((s,x)=>s+x,0)!==b)return invalid('Ingredient masses must sum to each packet total.');return out([row('DEF',pct(d,a)),row('Zacni',pct(e,b))],[`DEF: ${A.map(x=>pc(x,a)).join(' / ')}`,`Zacni: ${B.map(x=>pc(x,b)).join(' / ')}`,'Compare shares, not health effects.'],{composition:[A.map(x=>pct(x,a)),B.map(x=>pct(x,b))],max:100});}
    case 'chips':if(b+d+e>100)return invalid('Ingredient percentages exceed 100%.');return out([row('Potato',part(a,b)),row('Oil',part(a,d)),row('Salt',part(a,e)),row('Spices',part(a,100-b-d-e))],[`Masses (g): ${[b,d,e,100-b-d-e].map(x=>fmt(part(a,x))).join(' / ')}`,`Total ${a} g`]);
    case 'change':case 'loss':x=change(a,b);return out([row('Original',a),row('New',b)],[`Difference: ${fmt(b-a)}`,`${percent(x)} signed change`,`New = ${pc(b,a)} of original`]);
    case 'reverseChange':if(b<=-100)return invalid('A zero or negative multiplier cannot determine the original.');x=a/factor(b);return out([row('Original',x),row('New',a)],[`Original = ${fmt(x)}`,`Multiplier = ${fmt(factor(b))}`]);
    case 'chain':return out([row('Cost',a),row('Maker SP',b),row('Wholesale SP',d),row('Retail SP',e),row('Marked',total)],[`Maker: ${percent(change(a,b))}`,`Wholesaler: ${percent(change(b,d))}`,`Retailer: ${money(e-d)} · ${percent(change(d,e))}`]);
    case 'profit':x=a*factor(b);return out([row('Cost',a),row('Sale',x)],[`Sale: ${money(x)}`,`Signed gain: ${money(x-a)}`]);
    case 'twoSales':x=a/factor(b);y=a/factor(d);return out([row('Cost A',x),row('Cost B',y),row('Both sales',a*2)],[`Costs: ${money(x)} + ${money(y)}`,`Combined cost: ${money(x+y)}`,`Signed profit: ${money(2*a-x-y)}`]);
    case 'discount':x=a*(1-b/100);return out([row('Marked',a),row('Paid',x),row('Cost',d)],[`Discount: ${money(a-x)}`,`Paid: ${money(x)}`,`Profit on cost: ${percent(change(d,x))}`]);
    case 'reverseDiscount':if(b===100)return invalid('100% discount cannot determine original price.');x=a/(1-b/100);return out([row('Marked',x),row('Paid',a)],[`Marked = ${money(x)}`,`Paid = ${100-b}% of marked`]);
    case 'ledger':x=a-b;y=x-d;return out([row('Revenue',a),row('Goods',b),row('Gross',x),row('Expenses',d),row('Net',y)],[`Gross ${money(x)}; net ${money(y)}`,`Markup ${pc(x,b)} on goods cost`,`Gross margin ${pc(x,a)}; net margin ${pc(y,a)}`]);
    case 'tax':s=a*b;x=part(s,d);y=part(s,e);return out([row('Subtotal',s),row('Tax 1',x),row('Tax 2',y),row('Total',s+x+y)],[`${a} × ${money(b)} = ${money(s)}`,`Tax: ${money(x)} + ${money(y)}`,`Total: ${money(s+x+y)}`]);
    case 'interest':case 'interestOnly':{const simple=Array.from({length:e+1},(_,i)=>a*(1+i*b/100)),compound=Array.from({length:e+1},(_,i)=>a*factor(d)**i);x=simple[e];y=compound[e];const off=mode==='interestOnly'?a:0;return out([row('Simple',x-off),row('Compound',y-off)],[`Simple ${mode==='interestOnly'?'interest':'received'}: ${money(x-off)}`,`Compound ${mode==='interestOnly'?'interest':'balance'}: ${money(y-off)}`,`Difference: ${money(y-x)}`],{series:[simple,compound],annual:[simple[e]-a,compound[e]-a],doubling:[b?Math.ceil(100/b):null,d?Math.ceil(Math.log(2)/Math.log(factor(d))):null]});}
    case 'growth':case 'decline':{const rate=mode==='decline'?-b:b;const comp=Array.from({length:e+1},(_,i)=>a*factor(rate)**i);const linear=Array.from({length:e+1},(_,i)=>a*(1+i*rate/100));let rounded=a;const roundedSeries=[a];for(let i=0;i<e;i++){rounded=Math.round(rounded*factor(rate));roundedSeries.push(rounded);}return out([row('Initial',a),row('Final',comp[e])],[`Model: ${fmt(comp[e])}`,mode==='decline'?`Round each period: ${fmt(rounded)}`:`Constant increment: ${fmt(linear[e])}`,`Multiplier each period: ${fmt(factor(rate))}`],{series:[comp,mode==='decline'?roundedSeries:linear]});}
    case 'returns':return out([row('A gain',b-a),row('B gain',e-d)],[`A gain ${money(b-a)} · ${percent(change(a,b))}`,`B gain ${money(e-d)} · ${percent(change(d,e))}`]);
    case 'offers':x=part(a,b);y=Math.min(a,d);return out([row('Percent saving',x),row('Flat saving',y)],[`Pay ${money(a-x)} vs ${money(a-y)}`,x===y?'Same saving':`${x>y?'Percentage':'Flat'} saves more`,b?`Crossover: ${money(d/(b/100))}`:'No positive crossover for 0%']);
    case 'bundles':return out([row('Paid units',b),row('Free units',d)],[`Bundle price ${money(a*b)}`,`${b+d} items; average ${money(a*b/(b+d))}`],{count:b+d,selected:b});
    case 'successive':x=a*factor(b);y=x*factor(d);z=y*factor(e);return out([row('Initial',a),row('Step 1',x),row('Step 2',y),row('Step 3',z)],[`Final: ${fmt(z)}`,`Signed change: ${percent(change(a,z))}`,`Factor ${fmt(z/a,6)}; additive rate ${b+d+e}%`]);
    case 'breakEven':x=a*factor(b);return out([row('Initial',a),row('Marked',x),row('Restored',a)],[`Required discount: ${percent(100*(1-1/factor(b)))}`,`New base: ${fmt(x)}`]);
    case 'fodder':return out([row('Eaten',a-1),row('Left',1)],[`${a-1}/${a} = ${pc(a-1,a)}`],{count:a,selected:a-1});
    case 'reciprocal':return out([row('Arun',100),row('Ariba',a)],[`Ariba = ${a}% of Arun`,`Arun = ${percent(10000/a)} of Ariba`]);
    case 'remove':x=99-a;y=1-b;if(x+y===0)return invalid('No people remain; percentage undefined.');return out([row('Selected',x),row('Other',y)],[`Remaining: ${x+y}`,`Selected: ${x} · ${pc(x,x+y)}`],{count:x+y,selected:x});
    case 'nested':x=part(a,b);y=part(x,d);return out([row('Whole',a),row('Grade 8',x),row('Girls',y)],[`Share of all: ${percent(b*d/100)}`,`Model count: ${fmt(y)}`,Number.isInteger(x)&&Number.isInteger(y)?'Compatible whole-person counts':'No exact whole-person solution'],{ratios:[b/100,d/100]});
    case 'commute':x=a*b/100;return out([row('x% of y',x),row('y% of x',x)],[`${a}% of ${b} = ${fmt(x)}`,`${b}% of ${a} = ${fmt(x)}`]);
    case 'area':return out([row('E',8),row('Whole',64)],['E = 8/64 = 12.5%','Square: 8 × 8 units'],{ratio:1/8});
    case 'rectangle':case 'rectangleFree':x=factor(a);y=mode==='rectangle'?1/x:factor(b);return out([row('Length',x),row('Breadth',y)],[`Length factor ${fmt(x)}`,`Breadth change ${percent((y-1)*100)}`,`Area = ${percent(x*y*100)} of original`],{dimensions:[x,y]});
    case 'dataFacts':return out([row('Children — series A',4),row('Children — series B',4)],['2023 graph: twenties highest in each series.','Children both about 4%; seniors both below 10%.','Group sizes missing: no combined rate or count.']);
    case 'weighted':x=part(a,b);y=part(d,e);return out([row('A rate',b),row('B rate',e),row('Combined',pct(x+y,a+d))],[`Model counts: ${fmt(x)} + ${fmt(y)}`,`Combined rate: ${pc(x+y,a+d)}`,'Hypothetical subgroup sizes'],{max:100});
    case 'knights':return out([],['Place up to eight knights.']);
    default:return invalid('Unknown model.');
  }
}
