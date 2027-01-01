export const PI_VALUES = { textbook: 22/7, decimal: 3.14, symbolic: Math.PI };
export const PI_LABELS = { textbook: '22/7', decimal: '3.14', symbolic: 'π' };
export const rad = deg => deg * Math.PI / 180;
export const clamp = (n,lo,hi) => Math.min(hi,Math.max(lo,n));
export const fmt = (n,d=4) => Number.isFinite(n) ? String(Number(n.toFixed(d))) : '—';
export const point = (x,y,r,a) => [x+r*Math.cos(rad(a)), y+r*Math.sin(rad(a))];
export function arcPath(x,y,r,start,sweep){
 if(!(r>0)||!(sweep>0))return '';
 const a=point(x,y,r,start),b=point(x,y,r,start+sweep);
 if(sweep>=360){const m=point(x,y,r,start+180);return `M ${a} A ${r} ${r} 0 0 1 ${m} A ${r} ${r} 0 0 1 ${a}`;}
 return `M ${a} A ${r} ${r} 0 ${sweep>180?1:0} 1 ${b}`;
}
export function sectorPath(x,y,r,start,sweep){if(sweep<=0)return '';if(sweep>=360)return arcPath(x,y,r,start,360)+' Z';return `${arcPath(x,y,r,start,sweep)} L ${x} ${y} Z`;}
export function segmentPath(x,y,r,start,sweep){return sweep<=0?'':arcPath(x,y,r,start,sweep)+' Z';}
export function rational(n){if(!Number.isFinite(n))return '—';let x=Math.abs(n),h0=0,h1=1,k0=1,k1=0;for(let i=0;i<24;i++){const a=Math.floor(x),h=a*h1+h0,k=a*k1+k0;if(k>100000||!Number.isSafeInteger(h))break;h0=h1;h1=h;k0=k1;k1=k;if(Math.abs(h/k-Math.abs(n))<1e-10||x-a<1e-13)break;x=1/(x-a);}if(!k1||Math.abs(h1/k1-Math.abs(n))>1e-9)return fmt(n);return `${n<0?'−':''}${h1}${k1===1?'':`/${k1}`}`;}
const piExpr=(coefficient,mode)=>mode==='symbolic'?`${coefficient===1?'':rational(coefficient)}π`:rational(coefficient*PI_VALUES[mode]);
const rootExpr=(coefficient,approx)=>approx? rational(coefficient*approx):`${rational(coefficient)}√3`;
export function circle(r,a,piMode='textbook',sqrt3=0){
 if(!Number.isFinite(r)||r<=0||!Number.isFinite(a)||a<0||a>360||!(piMode in PI_VALUES))throw Error('Use a positive radius and an angle from 0° to 360°.');
 if(sqrt3!==0&&![1.7,1.73].includes(sqrt3))throw Error('Unsupported √3 approximation.');
 const pi=PI_VALUES[piMode],disc=pi*r*r,sector=disc*a/360,arc=2*pi*r*a/360;
 const triangle=a<=180?r*r/2*([60,120].includes(a)&&sqrt3?sqrt3/2:Math.sin(rad(a))):null;
 const tri=a===180||a===0?0:triangle;
 const minor=tri===null?null:sector-tri;
 return {r,a,pi,piMode,sqrt3,disc,sector,arc,majorSector:disc-sector,triangle:tri,minor,majorSegment:minor===null?null:disc-minor,halfChord:r*Math.sin(rad(a/2)),altitude:r*Math.cos(rad(a/2))};
}
export function solve(kind,v){
 try{
 const mode=v.piMode??'textbook',sqrt3=v.sqrt3??0,pi=PI_VALUES[mode];if(!pi)throw Error('Select a valid π convention.');
 const positive=(n,label='Length')=>{if(!(Number.isFinite(n)&&n>0))throw Error(`${label} must be positive.`);};
 const integer=(n,min)=>{if(!Number.isInteger(n)||n<min)throw Error(`Use an integer count of at least ${min}.`);};
 const r=v.r??7,a=v.a??60;let c,unit='cm',given=[],answers=[],steps=[],caption='',extra={};
 const G=(label,value)=>given.push({label,value:String(value)});
 const A=(key,label,value,u,exact)=>{if(!Number.isFinite(value))throw Error('Invalid calculated result.');answers.push({key,label,value,unit:u,exact:exact??fmt(value),tolerance:u==='₹'?.005:.02});};
 const S=(...s)=>steps=s;
 const C=(rr,aa)=>circle(rr,aa,mode,sqrt3);
 const P=(k)=>piExpr(k,mode);
 const T=(rr,aa)=>[60,120].includes(aa)?rootExpr(rr*rr/4,sqrt3):[0,90,180].includes(aa)?rational(aa===90?rr*rr/2:0):null;
 const area=(key,label,coef,u=unit+'²')=>A(key,label,coef*pi,u,P(coef));
 const length=(key,label,coef,u=unit)=>A(key,label,coef*pi,u,P(coef));
 const segmentAnswers=(both=false)=>{const tr=T(c.r,c.a),sec=P(c.r*c.r*c.a/360);area('sector','Minor sector',c.r*c.r*c.a/360);A('triangle','Triangle OAB',c.triangle,unit+'²',tr);A('minor','Minor segment',c.minor,unit+'²',tr===null?undefined:`${sec} − ${tr}`);if(both)A('major','Major segment',c.majorSegment,unit+'²',tr===null?undefined:`${P(c.r*c.r*(360-c.a)/360)} + ${tr}`);};
 switch(kind){
 case 'region': c=C(r,a);if(a<=0||a>=360)throw Error('Choose distinct boundary points.');G('Central angle',`${a}°`);S('Radius: O to the circle','Chord: straight AB','Arc: curved AB','Sector: radii + arc','Segment: chord + arc');caption='Boundary lines and enclosed areas are different.';break;
 case 'sectors': c=C(r,a);if(a<=0||a>180)throw Error('Minor angle must be in (0°, 180°].');G('Radius',`${r} cm`);G('Minor angle',`${a}°`);area('minor','Minor sector',r*r*a/360);area('major','Major sector',r*r*(360-a)/360);area('total','Whole disc',r*r);S('Minor = (θ/360) × πr²','Major = ((360 − θ)/360) × πr²','Minor + major = πr²');caption='Complementary sectors fill the entire disc.';break;
 case 'area':case 'arc': c=C(r,a);G('Radius',`${r} cm`);G('Angle',`${a}°`);if(kind==='area'){area('area','Sector area',r*r*a/360);S('Whole disc = πr²','Area for 1° = πr²/360','A = (θ/360) × πr²');caption='Double r → four times the area.';}else{length('arc','Arc length',2*r*a/360);S('Circumference = 2πr','Fraction = θ/360','L = (θ/360) × 2πr');caption='Unrolling preserves arc length, not chord length.';}break;
 case 'segment':case 'segments':c=C(r,a);if(a<=0||a>180)throw Error('Select a minor central angle up to 180°.');if(c.minor<0)throw Error('This rounded π value gives a negative segment at this small angle. Choose exact π or a larger angle.');G('Radius',`${r} cm`);G('Minor angle',`${a}°`);segmentAnswers(kind==='segments');S('AM = r sin(θ/2); OM = r cos(θ/2)','Triangle = ½ × AB × OM','Minor segment = sector − triangle',...(kind==='segments'?['Major segment = disc − minor segment']:[]));caption=kind==='segments'?'Major segment includes the triangle.':'Subtract the triangle from the sector.';break;
 case 'fraction':{const input=v.input??'radius',n=v.n??14;positive(n);if(!['radius','diameter','circumference'].includes(input)||![90,180].includes(a))throw Error('Choose a valid input and quadrant or semicircle.');const rr=input==='radius'?n:input==='diameter'?n/2:n/(2*pi);c=C(rr,a);G(input[0].toUpperCase()+input.substring(1),`${n} cm`);G('Angle',`${a}°`);A('radius','Radius',rr,unit,rational(rr));area('area','Sector area',rr*rr*a/360);length('arc','Curved arc',2*rr*a/360);S('r = D/2 or C/(2π)','A = (θ/360) × πr²','L = (θ/360) × 2πr');caption='The curved arc excludes the straight boundary.';break;}
 case 'clock':{const t=v.t??5;if(t<0||t>60||!Number.isFinite(t))throw Error('Elapsed time must be 0–60 minutes.');c=C(r,6*t);G('Hand length',`${r} cm`);G('Elapsed time',`${t} min`);A('angle','Swept angle',6*t,'°');area('area','Swept area',r*r*t/60);S('360° / 60 min = 6° per min','θ = 6t','A = (t/60) × πr²');extra={t,start:v.start??0};caption='One minute advances the hand by 6°.';break;}
 case 'horse':{unit='m';const side=v.side??15,old=v.old??5;positive(side,'Field side');positive(old,'Initial rope');positive(r,'Rope');if(r>side||old>side)throw Error('Rope must not exceed the field side in this quadrant model.');c=C(r,90);G('Field side',`${side} m`);G('Initial rope',`${old} m`);G('Current rope',`${r} m`);area('old','Initial area',old*old/4,'m²');area('area','Current area',r*r/4,'m²');area('change','Area change',(r*r-old*old)/4,'m²');S('A = πr²/4','ΔA = π(r₂² − r₁²)/4');extra={side,old,horseAngle:clamp(v.horseAngle??45,0,90),horseFraction:clamp(v.horseFraction??1,0,1)};caption='Corner peg gives a quarter-disc; no obstacles assumed.';break;}
 case 'brooch':{unit='mm';const D=v.D??35,N=v.N??5;positive(D,'Diameter');integer(N,1);c=C(D/2,360/(2*N));G('Diameter',`${D} mm`);G('Diameters',N);A('count','Sectors',2*N,'count');length('outer','Outer wire',D,'mm');A('wire','Total wire',D*pi+N*D,'mm',`${P(D)} + ${N*D}`);area('area','One sector',D*D/(8*N),'mm²');S('Sectors = 2N','Wire = πD + ND','Area per sector = π(D/2)²/(2N)');extra={N,D};caption='Count whole diameters, not individual radii.';break;}
 case 'umbrella':{const N=v.N??8;integer(N,2);c=C(r,360/N);G('Radius',`${r} cm`);G('Ribs',N);A('angle','Panel angle',360/N,'°',rational(360/N));area('area','One panel',r*r/N);area('total','Whole disc',r*r);S('θ = 360°/N','A = πr²/N','N × panel area = πr²');extra={N,panel:clamp(Math.round(v.panel??0),0,N-1)};caption='Flat disc model, not curved fabric surface.';break;}
 case 'wiper':c=C(r,a);if(a<=0||a>180)throw Error('Sweep must be above 0° and at most 180°.');G('Blade length',`${r} cm`);G('Sweep',`${a}°`);G('Blades','2 (non-overlapping)');area('one','One swept sector',r*r*a/360);area('area','Combined area',2*r*r*a/360);S('One = (θ/360) × πr²','Total = 2 × one sector');extra={pivotDistance:2.2*r};caption='Independent radial blades; disjoint swept interiors.';break;
 case 'lighthouse':{unit='km';c=C(r,a);if(a<=0||a>360)throw Error('Beam spread must be positive.');const direction=((v.direction??0)%360+360)%360;const ships=[{name:'Ship A',fraction:.7,bearing:25},{name:'Ship B',fraction:.9,bearing:150},{name:'Ship C',fraction:1.12,bearing:0}].map(s=>({...s,inside:s.fraction<=1&&Math.abs(((s.bearing-direction+540)%360)-180)<=a/2+1e-9}));G('Range',`${r} km`);G('Spread',`${a}°`);area('area','Coverage area',r*r*a/360,'km²');extra={direction,ships};S('A = (θ/360) × πr²','Inside: within range AND beam angle');caption='Rotation changes direction, not the covered area.';break;}
 case 'cover':{const rate=v.rate??.35;positive(r);if(!Number.isFinite(rate)||rate<0)throw Error('Cost rate cannot be negative.');c=C(r,60);const hex=6*r*r*(sqrt3||Math.sqrt(3))/4,cap=pi*r*r-hex;G('Radius',`${r} cm`);G('Rate',`₹${fmt(rate)}/cm²`);A('hex','Hexagon area',hex,'cm²',rootExpr(6*r*r/4,sqrt3));A('area','Six cap areas',cap,'cm²',`${P(r*r)} − ${rootExpr(6*r*r/4,sqrt3)}`);A('cost','Total cost',cap*rate,'₹',undefined);S('Each central angle = 60°','Hexagon = 6 × √3r²/4','Caps = πr² − hexagon','Cost = caps × rate');extra={rate,panel:clamp(Math.round(v.panel??0),0,5)};caption='Six identical caps surround the inscribed hexagon.';break;}
 default:throw Error('Unknown scenario.');
 }
 if(!['region'].includes(kind))G('π',PI_LABELS[mode]);if(sqrt3)G('√3 approximation',sqrt3);
 return {kind,c,unit,given,answers,steps,caption,extra};
 }catch(e){return {kind,error:e.message,given:[],answers:[],steps:[],extra:{}};}
}
// Restricted arithmetic grammar, supports π, radicals, fractions and implicit multiplication; no eval.
export function parseAnswer(raw){let s=String(raw).trim().toLowerCase().replace(/−/g,'-').replace(/[×·]/g,'*').replace(/÷/g,'/').replace(/\s+/g,'').replace(/sqrt/g,'√').replace(/pi/g,'π');if(!s||s.length>120)return NaN;const tokens=s.match(/\d+(?:\.\d*)?|\.\d+|[()+*/√π-]/g)||[];if(tokens.join('')!==s)return NaN;let i=0;function atom(){const x=tokens[i++];if(x==='+'||x==='-')return (x==='-'?-1:1)*atom();if(x==='√')return Math.sqrt(atom());if(x==='π')return Math.PI;if(x==='('){const n=expr();if(tokens[i++]!==')')throw Error();return n;}if(x&&/^\d|^\./.test(x))return Number(x);throw Error();}function term(){let n=atom();while(i<tokens.length){const x=tokens[i];if(x==='*'||x==='/'){i++;const a=atom();n=x==='*'?n*a:n/a;}else if(['(','√','π'].includes(x))n*=atom();else break;}return n;}function expr(){let n=term();while(['+','-'].includes(tokens[i])){const x=tokens[i++],a=term();n=x==='+'?n+a:n-a;}return n;}try{const n=expr();return i===tokens.length&&Number.isFinite(n)?n:NaN;}catch{return NaN;}}
export function checkAnswer(raw,answer){const n=parseAnswer(raw);return Number.isFinite(n)&&Math.abs(n-answer.value)<=answer.tolerance+1e-9;}
export const C={teal:'#0f766e',mint:'#ccfbf1',amber:'#b45309',gold:'#fef3c7',ink:'#334155',muted:'#64748b',line:'#cbd5e1',indigo:'#4338ca',rose:'#be123c'};
