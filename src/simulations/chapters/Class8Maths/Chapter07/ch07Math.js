export const range=n=>Array.from({length:n},(_,i)=>i);
export function gcd(a,b){a=BigInt(a);b=BigInt(b);if(a<0n)a=-a;if(b<0n)b=-b;while(b)[a,b]=[b,a%b];return a;}
export function rat(n,d=1n){n=BigInt(n);d=BigInt(d);if(!d)throw Error('Zero denominator');if(d<0n){n=-n;d=-d;}const g=gcd(n,d);return {n:n/g,d:d/g};}
export function R(x){if(typeof x==='object'&&x!==null&&'n'in x)return x;const s=String(x).trim();if(!/^-?\d+(?:\.\d+)?(?:\/\d+)?$/.test(s)||s.includes('.')&&s.includes('/'))throw Error('Enter a finite decimal or fraction');if(s.includes('/')){const [n,d]=s.split('/');return rat(n,d);}const [a,b='']=s.split('.');return rat(a+b,10n**BigInt(b.length));}
export const add=(a,b)=>{a=R(a);b=R(b);return rat(a.n*b.d+b.n*a.d,a.d*b.d);};
export const sub=(a,b)=>{b=R(b);return add(a,rat(-b.n,b.d));};
export const mul=(a,b)=>{a=R(a);b=R(b);return rat(a.n*b.n,a.d*b.d);};
export const div=(a,b)=>{a=R(a);b=R(b);return rat(a.n*b.d,a.d*b.n);};
export const cmp=(a,b)=>{const n=sub(a,b).n;return n<0n?-1:n>0n?1:0;};
export const num=a=>{a=R(a);return Number(a.n)/Number(a.d);};
export const frac=a=>{a=R(a);return a.d===1n?String(a.n):`${a.n}/${a.d}`;};
export function dec(a,places=4){a=R(a);const sign=a.n<0n?'-':'';const n=a.n<0n?-a.n:a.n;const scale=10n**BigInt(places);const rounded=(2n*n*scale+a.d)/(2n*a.d);const s=String(rounded).padStart(places+1,'0');return sign+(places?s.slice(0,-places)+'.'+s.slice(-places):s);}
export function fmt(a,places=4){a=R(a);if(a.d===1n)return String(a.n);const s=dec(a,places).replace(/0+$/,'').replace(/\.$/,'');return cmp(R(s),a)===0?s:`${frac(a)} ≈ ${s}`;}
export function ratio(a,b){a=R(a);b=R(b);if(b.n<=0n||a.n<0n)throw Error('Use nonnegative first and positive second term');const x=a.n*b.d,y=b.n*a.d,g=gcd(x,y);return `${x/g}:${y/g}`;}
export const equivalent=(a,b,c,d)=>{if(cmp(b,0)===0||cmp(d,0)===0)return false;return cmp(mul(a,d),mul(b,c))===0;};
export function missing(a,b,c){if(cmp(a,0)<=0||cmp(b,0)<=0||cmp(c,0)<=0)throw Error('Use positive values');return div(mul(b,c),a);}
export function share(t,a,b){if(cmp(t,0)<0||cmp(a,0)<=0||cmp(b,0)<=0)throw Error('Invalid total or ratio');return [div(mul(t,a),add(a,b)),div(mul(t,b),add(a,b))];}
export const discrete=(t,a,b)=>share(t,a,b).every(x=>x.d===1n);
export function mixture(a,b,m,n){const target=missing(m,n,a),delta=sub(target,b);return {target,delta,feasible:cmp(delta,0)>=0};}
export const coffee=(a,b)=>['Lighter','Regular','Stronger'][cmp(div(a,add(a,b)),R('3/10'))+1];
export const bus=(n,c)=>{if(!Number.isSafeInteger(n)||n<0||!Number.isSafeInteger(c)||c<=0)throw Error('Invalid passengers/capacity');const count=Math.ceil(n/c);return {count,seats:count*c,spare:count*c-n};};
export const CtoF=c=>add(mul(c,'9/5'),32);export const FtoC=f=>mul(sub(f,32),'5/9');
export const units={m:['length','1'],ft:['length','0.3048'],cm:['length','0.01'], 'm²':['area','1'],'ft²':['area','0.09290304'],acre:['area',frac(mul(43560,'0.09290304'))],ha:['area','10000'],L:['volume','1'],mL:['volume','0.001'],'cm³':['volume','0.001'],kg:['mass','1'],g:['mass','0.001'],tonne:['mass','1000'],h:['time','3600'],min:['time','60'],s:['time','1']};
export function convert(n,a,b){if(!units[a]||!units[b]||units[a][0]!==units[b][0])throw Error('Incompatible units');return div(mul(n,units[a][1]),units[b][1]);}
export const wallEdges=[['Top',0,0,24,0],['Right',24,0,24,12],['Lower right',24,12,15,12],['Extension right',15,12,15,21],['Extension bottom',15,21,9,21],['Extension left',9,21,9,12],['Lower left',9,12,0,12],['Left',0,12,0,0],['Shared vertical',9,0,9,12],['Shared horizontal',9,12,15,12]];
export const edgeLength=e=>Math.abs(e[3]-e[1])+Math.abs(e[4]-e[2]);
export const wallTotal=ids=>[...new Set(ids)].reduce((s,i)=>s+edgeLength(wallEdges[i]),0);
export const coinCost=(mass,cu,ni)=>{const [a,b]=share(mass,3,1);return {a,b,ca:mul(div(a,1000),cu),cb:mul(div(b,1000),ni),total:add(mul(div(a,1000),cu),mul(div(b,1000),ni))};};
// Binairo: -1 blank, 0 horizontal, 1 vertical. No diagonal constraint.
export function checkBoard(board,n){if(n<2||n%2||board.length!==n*n||board.some(x=>![-1,0,1].includes(x)))return {valid:false,complete:false,errors:['Invalid board']};const errors=[];for(let axis=0;axis<2;axis++){const seen=new Set();for(let i=0;i<n;i++){const line=range(n).map(j=>board[axis?j*n+i:i*n+j]),label=`${axis?'Column':'Row'} ${i+1}`;if([0,1].some(v=>line.filter(x=>x===v).length>n/2))errors.push(`${label}: too many of one symbol`);if(line.some((x,j)=>x!==-1&&j>=2&&x===line[j-1]&&x===line[j-2]))errors.push(`${label}: three alike`);if(!line.includes(-1)){const key=line.join('');if(seen.has(key))errors.push(`${label}: duplicate completed line`);seen.add(key);}}}return {valid:!errors.length,complete:!errors.length&&!board.includes(-1),errors};}
export function solveBoard(input,n,limit=2){const b=input.slice(),solutions=[];function go(){if(solutions.length>=limit||!checkBoard(b,n).valid)return;let best=-1,opts=null;for(let i=0;i<b.length;i++)if(b[i]===-1){const choices=[0,1].filter(v=>{b[i]=v;const ok=checkBoard(b,n).valid;b[i]=-1;return ok;});if(!choices.length)return;if(!opts||choices.length<opts.length){best=i;opts=choices;if(opts.length===1)break;}}if(best<0){solutions.push(b.slice());return;}for(const v of opts){b[best]=v;go();b[best]=-1;if(solutions.length>=limit)break;}}go();return solutions;}
// Original generated 6x6 puzzle; deterministic seed order, not textbook transcription.
export function makePuzzle(){const n=6,solution=solveBoard(Array(36).fill(-1),n,1)[0],clues=solution.slice();for(const i of range(36).map(x=>(x*13+7)%36)){const old=clues[i];clues[i]=-1;if(solveBoard(clues,n,2).length!==1)clues[i]=old;}return {n,clues,board:clues.slice(),history:[]};}
export function moveCell(game,i,v){if(!Number.isInteger(i)||i<0||i>=game.board.length||game.clues[i]!==-1||![-1,0,1].includes(v)||game.board[i]===v)return game;const board=game.board.slice();board[i]=v;return {...game,board,history:[...game.history,game.board]};}
export function undoCell(game){if(!game.history.length)return game;return {...game,board:game.history[game.history.length-1],history:game.history.slice(0,-1)};}
export function boardHint(game){if(!checkBoard(game.board,game.n).valid)return {message:'Correct the highlighted rule conflict first.'};for(let i=0;i<game.board.length;i++)if(game.board[i]===-1){const legal=[0,1].filter(v=>checkBoard(game.board.map((x,j)=>j===i?v:x),game.n).valid);if(legal.length===1)return {i,v:legal[0],message:`Row ${Math.floor(i/game.n)+1}, column ${i%game.n+1}: other symbol breaks a rule.`};}const sols=solveBoard(game.board,game.n,2);if(!sols.length)return {message:'No completion from this board. Undo a choice.'};if(sols.length===1){const i=game.board.indexOf(-1);if(i>=0)return {i,v:sols[0][i],message:`Row ${Math.floor(i/game.n)+1}, column ${i%game.n+1}: only one full solution remains.`};}return {message:'Compare row and column balance; no forced cell found.'};}
