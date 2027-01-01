export const range=n=>Array.from({length:n},(_,i)=>i);
export function mod(n,d){if(!Number.isSafeInteger(n)||!Number.isSafeInteger(d)||d<=0)throw Error('Integer and positive divisor required');return ((n%d)+d)%d;}
export function gcd(a,b){a=Math.abs(a);b=Math.abs(b);while(b)[a,b]=[b,a%b];return a;}
export const lcm=(a,b)=>a/gcd(a,b)*b;
export const seq=(a,k,s=1)=>range(k).map(i=>a+i*s);
export const sum=a=>a.reduce((s,x)=>s+x,0);
export const product=a=>a.reduce((s,x)=>s*x,1);
export const signs=a=>range(8).map(i=>{const sg=[1,...range(3).map(j=>i&(1<<(2-j))?-1:1)];return {sg,value:sum(a.map((v,j)=>v*sg[j])),expression:a.map((v,j)=>(j?sg[j]===1?' + ':' − ':'')+(v<0?`(${v})`:v)).join('')};});
export const representations=(n,positive)=>range(11).map(i=>i+2).map(k=>({k,a:(n-k*(k-1)/2)/k})).filter(({a})=>Number.isInteger(a)&&(!positive||a>0));
export const digitSum=s=>sum(String(s).split('').map(Number));
export const alternating=s=>sum(String(s).split('').reverse().map((d,i)=>Number(d)*(i%2?-1:1)));
export function rootHistory(s){s=String(s).replace(/^0+(?=\d)/,'');if(!/^\d+$/.test(s))throw Error('Digits required');const a=[s];while(s.length>1){s=String(digitSum(s));a.push(s);}return a;}
export const root=n=>Number(rootHistory(n).at(-1));
export const suffixLength=d=>({2:1,4:2,5:1,8:3,10:1})[d];
export function digits(s){return /^\d{1,9}$/.test(s)?s:'0';}
export function candidates(pattern,divisors){const letters=[...new Set(pattern.match(/[a-z]/g)||[])];if(letters.length>3)throw Error('At most three unknowns');const rows=[];function rec(i,m){if(i===letters.length){const str=pattern.replace(/[a-z]/g,c=>m[c]);if(str.length>1&&str[0]==='0')return;const n=Number(str);rows.push({mapping:{...m},str,n,pass:divisors.every(d=>mod(n,d)===0)});return;}for(let d=0;d<10;d++)rec(i+1,{...m,[letters[i]]:d});}rec(0,{});return rows;}
export const ADD=[{terms:['A1','1B'],out:'B0',op:'+'},{terms:['AB','37'],out:'6A',op:'+'},{terms:['ON','ON','ON'],out:'PO',op:'+'},{terms:['QR','QR','QR'],out:'PRR',op:'+'}];
export const MUL=[{terms:['PQ','8'],out:'RS',op:'×'},{terms:['GH','H'],out:'9K',op:'×'},{terms:['BYE','6'],out:'RAY',op:'×'},{terms:['EF','E'],out:'GGG',op:'×'},{terms:['WOW','5'],out:'MEOW',op:'×'}];
export const lettersOf=p=>[...new Set([...p.terms,p.out].join('').match(/[A-Z]/g)||[])];
export const decode=(s,m)=>s.replace(/[A-Z]/g,c=>m[c]===undefined?'?':String(m[c]));
export function checkPuzzle(p,m){const ls=lettersOf(p);if(ls.some(c=>!Number.isInteger(m[c])||m[c]<0||m[c]>9))return false;if(new Set(ls.map(c=>m[c])).size!==ls.length)return false;const a=[...p.terms,p.out].map(s=>decode(s,m));if(a.some(s=>s.length>1&&s[0]==='0'))return false;const ns=a.map(Number),out=ns.pop();return (p.op==='+'?sum(ns):product(ns))===out;}
export function solvePuzzle(p){const ls=lettersOf(p),lead=new Set([...p.terms,p.out].filter(s=>s.length>1).map(s=>s[0])),out=[];if(ls.length>6)throw Error('Puzzle too large');function rec(i,m,used){if(i===ls.length){if(checkPuzzle(p,m))out.push({...m});return;}const c=ls[i];for(let d=0;d<10;d++)if(!(used&(1<<d))&&!(d===0&&lead.has(c)))rec(i+1,{...m,[c]:d},used|(1<<d));}rec(0,{},0);return out;}
export function carryLedger(p,m){if(!checkPuzzle(p,m))return [];const a=p.terms.map(s=>decode(s,m).split('').reverse().map(Number)),result=decode(p.out,m);let carry=0;return range(result.length).map(i=>{const t=p.op==='+'?sum(a.map(r=>r[i]||0))+carry:(a[0][i]||0)*a[1][0]+carry;const next=Math.floor(t/10),row={column:i,total:t,digit:t%10,carry:next};carry=next;return row;});}
export const MILLS=[...range(3).flatMap(r=>range(4).map(j=>[r*8+j*2,r*8+j*2+1,r*8+(j*2+2)%8])),...range(4).map(j=>[j*2+1,j*2+9,j*2+17])];
export const EDGES=[...range(3).flatMap(r=>range(8).map(j=>[r*8+j,r*8+(j+1)%8])),...range(2).flatMap(r=>range(4).map(j=>[r*8+j*2+1,(r+1)*8+j*2+1]))];
export const adjacent=(a,b)=>a!==b&&EDGES.some(e=>e.includes(a)&&e.includes(b));
export const mills=(board,p)=>MILLS.map((m,i)=>m.every(j=>board[j]===p)?i:-1).filter(i=>i>=0);
export const eligible=(board,p)=>range(24).filter(i=>board[i]===p&&!mills(board,p).some(j=>MILLS[j].includes(i)));
export const initialGame=()=>({board:range(24).map(()=>0),left:[9,9],turn:1,selected:-1,capture:false,winner:0,message:'Place a pawn on an empty point.'});
export const canMove=(b,p)=>b.some((v,i)=>v===p&&b.some((w,j)=>w===0&&adjacent(i,j)));
function finish(g){const turn=3-g.turn,done=g.left.every(x=>x===0),winner=done&&(g.board.filter(x=>x===turn).length<3||!canMove(g.board,turn))?g.turn:0;return {...g,turn,selected:-1,capture:false,winner,message:winner?`Player ${winner} wins.`:done?'Select a pawn, then an adjacent empty point.':'Place a pawn on an empty point.'};}
export function gameClick(g,i){if(g.winner||!Number.isInteger(i)||i<0||i>=24)return g;const {turn,board}=g,opp=3-turn,b=board.slice(),left=g.left.slice();if(g.capture){if(!eligible(b,opp).includes(i))return {...g,message:'Choose an opposing pawn outside a completed line.'};b[i]=0;return finish({...g,board:b});}if(left.some(x=>x>0)){if(b[i]||left[turn-1]===0)return {...g,message:'Choose an empty point.'};b[i]=turn;left[turn-1]--;}else{if(b[i]===turn)return {...g,selected:i,message:'Choose an adjacent empty point.'};if(b[i]||g.selected<0||!adjacent(g.selected,i))return {...g,message:'Only adjacent empty points are legal.'};b[g.selected]=0;b[i]=turn;}const before=mills(board,turn),newMill=mills(b,turn).some(j=>!before.includes(j));const next={...g,board:b,left,selected:-1};if(newMill&&eligible(b,opp).length)return {...next,capture:true,message:'Line of three! Remove one eligible opposing pawn.'};return finish(next);}
