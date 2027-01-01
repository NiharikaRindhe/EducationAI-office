export const rad = a => a * Math.PI / 180;
export const sin = a => a === 30 ? .5 : a === 45 ? Math.SQRT1_2 : a === 60 ? Math.sqrt(3)/2 : Math.sin(rad(a));
export const cos = a => a === 30 ? Math.sqrt(3)/2 : a === 45 ? Math.SQRT1_2 : a === 60 ? .5 : Math.cos(rad(a));
export const tan = a => sin(a)/cos(a);
export const cot = a => 1/tan(a);
export const angle = (rise,d) => Math.atan2(Math.abs(rise),d)*180/Math.PI;
export const fmt = n => Number.isFinite(n) ? String(Number(n.toFixed(2))) : '—';
export const clamp = (n,a,b) => Math.max(a,Math.min(b,n));
export const mix = (a,b,t) => a+(b-a)*clamp(t,0,1);
export const point = (x,y) => ({x,y});
const obj = (kind,x,y=0,h=0,extra={}) => ({kind,x,y,h,...extra});
const ray = (a,b,label='θ') => ({a,b,label});
const dim = (a,b,label,vertical=false) => ({a,b,label,vertical});
const field = (key,label,value,unit='m',exact) => ({key,label,value,unit,exact});
const m = (n) => `${fmt(n)} m`;
const deg = n => `${fmt(n)}°`;
const P=point;
export function solve(kind,v,t=1) {
  const {d=10,e=0,h=10,a=45,b=60,L=10,offset=1,s=20,dt=6}=v;
  const objects=[], rays=[], dims=[], given=[], answers=[], steps=[];
  let caption, water=null, special=null;
  const add=(...x)=>objects.push(...x), R=(...x)=>rays.push(ray(...x)), D=(...x)=>dims.push(dim(...x));
  const G=(label,value)=>given.push({label,value});
  const A=(...x)=>answers.push(field(...x));
  const S=(...x)=>steps.push(...x);
  const tower=(x,H,type='tower')=>add(obj(type,x,0,H));
  const person=(x,E)=>add(obj('person',x,0,E));
  const base=(distance)=>D(P(0,0),P(distance,0),m(distance));
  const twoAngles=()=>{if (!(a>0 && b>a && b<90)) throw Error('Choose 0° < α < β < 90°.');};
  const acute=(x)=>{if(!(x>0&&x<90))throw Error('Choose an acute angle.');};
  const positive=(...xs)=>{if(xs.some(x=>!Number.isFinite(x)||x<=0))throw Error('Lengths and time must be positive.');};
  try {
    if(Object.entries(v).some(([key,value])=>key!=='progress'&&!Number.isFinite(value)))throw Error('Enter finite numerical values.');
    switch(kind){
      case 'sight': case 'reverse': {
        positive(d); if(e<0||h<0)throw Error('Heights cannot be negative.');
        const rise=h-e, th=angle(rise,d), length=Math.hypot(d,rise), type=rise>0?'Elevation':rise<0?'Depression':'Horizontal';
        person(0,e); add(obj('target',d,0,h)); R(P(0,e),P(d,h),'θ'); if(kind==='reverse')R(P(d,h),P(0,e),'θ'); base(d);
        G('Eye height',m(e));G('Target height',m(h));G('Separation',m(d));
        A('type','Sight type',type,'');A('angle','Angle',th,'°'); if(kind==='sight')A('length','Sight length',length);else A('reverse','Reverse angle type',rise>0?'Depression':rise<0?'Elevation':'Horizontal','');
        S('Δh = target − eye',`Δh = ${fmt(h)} − ${fmt(e)} = ${fmt(rise)} m`,'θ = atan(|Δh| / d)',kind==='sight'?'LOS = √(d² + Δh²)':'Parallel horizontals give equal angles.'); caption='The reference is horizontal through the eye, not the feet.';break;
      }
      case 'ratio': case 'tower': case 'eye': case 'fixedTower': {
        positive(d);acute(a);if(e<0)throw Error('Eye height cannot be negative.');
        const rise=kind==='fixedTower'?h-e:kind==='ratio'?L*sin(a):d*tan(a), dist=kind==='ratio'?L*cos(a):d, th=kind==='fixedTower'?angle(rise,d):a, H=e+rise;
        positive(rise,dist);person(0,e);tower(dist,H,kind==='eye'?'chimney':kind==='ratio'?'pole':'tower');R(P(0,e),P(dist,H));D(P(0,0),P(dist,0),kind==='ratio'?'Adjacent':m(dist));
        G('Eye height',m(e));G('Elevation',kind==='fixedTower'?'?':deg(a));G(kind==='ratio'?'Inclined rope':'Ground distance',kind==='ratio'?m(L):m(dist));
        if(kind==='ratio'){A('height','Vertical height',rise);S('sin θ = opposite / hypotenuse',`h = ${fmt(L)} sin ${a}°`);}
        else if(kind==='fixedTower'){G('Tower height',m(h));A('angle','Elevation',th,'°');S('tan θ = (H − e) / d','θ = atan((H − e) / d)');}
        else {if(kind==='eye') A('rise','Rise above eye',rise);A('height','Total height',H);S('tan θ = rise / d',`rise = ${fmt(dist)} tan ${a}°`,kind==='eye'?'H = e + rise':'H = rise');}
        caption=kind==='eye'?'Add the eye height to the vertical rise.':'Horizontal distance is not the slant distance.';break;
      }
      case 'ladder': {
        const reach=h-offset;positive(h,reach);acute(a);if(offset<0)throw Error('Offset must be nonnegative.');const len=reach/sin(a),dist=reach*cot(a);
        tower(dist,h,'pole');add(obj('ladder',0,0,0,{to:P(dist,reach)}));R(P(0,0),P(dist,reach));D(P(0,0),P(dist,0),'Base distance');
        G('Pole height',m(h));G('Offset from top',m(offset));G('Inclination',deg(a));A('reach','Reach',reach);A('length','Ladder length',len);A('distance','Base distance',dist);
        S('r = H − offset','L = r / sin θ','d = r cot θ');caption='Ideal geometry only — not ladder safety guidance.';break;
      }
      case 'rope': case 'kite': case 'slide': {
        acute(a); const fromHeight=kind!=='rope';positive(fromHeight?h:L);const H=fromHeight?h:L*sin(a),len=fromHeight?h/sin(a):L,dist=len*cos(a);
        if(kind==='kite'){person(0,0);add(obj('kite',dist,H));}else if(kind==='slide'){add(obj('slide',0,0,0,{to:P(dist,H)}));}else{tower(dist,H,'pole');add(obj('anchor',0));}
        R(P(0,0),P(dist,H));G('Inclination',deg(a));G(fromHeight?'Vertical height':'Inclined length',m(fromHeight?h:L));A(fromHeight?'length':'height',fromHeight?'Inclined length':'Vertical height',fromHeight?len:H);A('distance','Horizontal distance',dist);S('sin θ = h / L',fromHeight?'L = h / sin θ':'h = L sin θ','d = L cos θ');caption='Straight, taut line; no sag. Ground is level.';break;
      }
      case 'tree': {
        positive(d);acute(a);const stump=d*tan(a),len=d/cos(a),H=stump+len;
        tower(0,stump,'stump');add(obj('branch',0,stump,0,{to:P(d,0)}));R(P(d,0),P(0,stump));base(d);special={kind:'tree',x:0,stump,len,t};
        G('Ground distance',m(d));G('Ground angle',deg(a));A('stump','Stump',stump);A('length','Broken section',len);A('height','Original height',H);S('h = d tan θ','L = d / cos θ','H = h + L');caption='Straighten the broken section to reconstruct the tree.';break;
      }
      case 'nested': case 'statue': {
        positive(h);twoAngles();const dist=kind==='statue'?h/(tan(b)-tan(a)):h*cot(a),low=dist*tan(a),upper=dist*(tan(b)-tan(a));
        person(0,0);tower(dist,low,kind==='statue'?'pedestal':'building');add(obj(kind==='statue'?'statue':'flag',dist,low,upper));R(P(0,0),P(dist,low),'α');R(P(0,0),P(dist,low+upper),'β');
        G(kind==='statue'?'Statue height':'Building height',m(h));G('Lower angle',deg(a));G('Upper angle',deg(b));A('distance','Baseline',dist);A('height',kind==='statue'?'Pedestal height':'Upper object height',kind==='statue'?low:upper);S('H = d tan α','H + F = d tan β','F = d(tan β − tan α)',kind==='statue'?'d = F / (tan β − tan α)':'d = H cot α');caption='Subtract the lower height from the top height.';break;
      }
      case 'shadow': case 'shadowDiff': {
        twoAngles();positive(kind==='shadow'?h:s);const H=kind==='shadow'?h:s/(cot(a)-cot(b)),far=H*cot(a),near=H*cot(b);tower(0,H);R(P(far,0),P(0,H),'α');R(P(near,0),P(0,H),'β');special={kind:'shadow',far,near,H,t,current:mix(far,near,t),currentAngle:angle(H,mix(far,near,t))};
        G('Lower sun angle',deg(a));G('Higher sun angle',deg(b));G(kind==='shadow'?'Tower height':'Shadow difference',m(kind==='shadow'?h:s));A('height','Tower height',H);A('far','Long shadow',far);A('near','Short shadow',near);S('s = H cot θ','Δs = H(cot α − cot β)','H = Δs / (cot α − cot β)');caption='Higher sunlight angle means a shorter shadow.';break;
      }
      case 'moving': case 'ships': case 'shipsOpp': case 'balloon': case 'car': {
        positive(h);twoAngles();if(e<0)throw Error('Eye height cannot be negative.');const rise=(kind==='moving'||kind==='balloon')?h-e:h;positive(rise);const far=rise*cot(a),near=rise*cot(b),delta=far-near,opp=kind==='shipsOpp';
        const current=mix(far,near,t);const isSea=kind.startsWith('ships');
        if(kind==='balloon'){person(0,e);add(obj('balloon',mix(near,far,t),h));R(P(0,e),P(near,h),'β');R(P(0,e),P(far,h),'α');special={kind:'motion',from:near,to:far,current:mix(near,far,t),height:h,eye:e};}
        else {tower(0,h,isSea?'lighthouse':'tower'); if(isSea){water={left:opp?-near:0,right:far};add(obj('ship',far,0),obj('ship',opp?-near:near,0));}else if(kind==='car'){add(obj('car',current,0));}else{person(current,e);}
          if(kind==='moving'){R(P(far,e),P(0,h),'α');R(P(near,e),P(0,h),'β');}else{R(P(0,h),P(far,0),'α');R(P(0,h),P(opp?-near:near,0),'β');}special={kind:'motion',from:far,to:opp?-near:near,current:opp?mix(far,-near,t):current,height:h,eye:kind==='moving'?e:0};}
        G(kind==='balloon'?'Altitude':'Tower height',kind==='car'?'H (unknown)':m(h));if(kind==='moving'||kind==='balloon')G('Eye height',m(e));G('Smaller angle',deg(a));G('Larger angle',deg(b));
        if(kind==='car'){positive(dt);G('Elapsed time',`${fmt(dt)} s`);A('time','Remaining time',dt*near/delta,'s');S('d₁ = H cot α; d₂ = H cot β','v = (d₁ − d₂) / Δt','t = Δt cot β / (cot α − cot β)');caption='Uniform speed: unknown tower height cancels.';}
        else {A('far','Far distance',far);A('near','Near distance',near);A('distance',kind==='moving'?'Movement':kind==='balloon'?'Displacement':'Separation',opp?far+near:delta);S('d₁ = rise × cot α','d₂ = rise × cot β',opp?'Separation = d₁ + d₂':'Displacement = d₁ − d₂');caption=opp?'Opposite sides: add distances.':'Same side: subtract distances.';}
        break;
      }
      case 'buildings': case 'reciprocal': case 'upper': {
        positive(h);acute(a);acute(b);let dist,H1,H2;
        if(kind==='buildings'){twoAngles();dist=h/(tan(b)-tan(a));H1=dist*tan(b);H2=h;R(P(0,H1),P(dist,H2),'α');R(P(0,H1),P(dist,0),'β');G('Short building',m(h));S('H − h = d tan α','H = d tan β','d = h / (tan β − tan α)');}
        else if(kind==='reciprocal'){dist=h*cot(b);H1=h;H2=dist*tan(a);R(P(0,0),P(dist,H2),'α');R(P(dist,0),P(0,H1),'β');G('Tower height',m(h));S('H₁ = d tan β','H₂ = d tan α');}
        else{H1=h;dist=h*cot(a);H2=h+dist*tan(b);R(P(0,h),P(dist,0),'α');R(P(0,h),P(dist,H2),'β');G('Observer elevation',m(h));S('d = e cot α','H = e + d tan β');}
        tower(0,H1,'building');tower(dist,H2,'building');G('Angle α',deg(a));G('Angle β',deg(b));A('distance','Shared baseline',dist);A('height',kind==='buildings'?'Tall building height':'Other structure height',kind==='buildings'?H1:H2);caption='Both triangles use the same horizontal baseline.';break;
      }
      case 'poles': case 'bridge': {
        acute(a);acute(b);positive(h);const H=kind==='bridge'?h:h/(cot(a)+cot(b)),left=H*cot(a),right=H*cot(b),W=left+right;
        if(kind==='bridge'){water={left:-left,right};add(obj('bridge',0,H,0,{left:-left,right}));R(P(0,H),P(-left,0),'α');R(P(0,H),P(right,0),'β');}
        else{person(0,0);tower(-left,H,'pole');tower(right,H,'pole');R(P(0,0),P(-left,H),'α');R(P(0,0),P(right,H),'β');}
        G(kind==='bridge'?'Bridge height':'Road width',m(h));G('Left angle',deg(a));G('Right angle',deg(b));A('left','Left distance',left);A('right','Right distance',right);A(kind==='bridge'?'width':'height',kind==='bridge'?'River width':'Pole height',kind==='bridge'?W:H);S('d₁ = H cot α','d₂ = H cot β','W = d₁ + d₂');caption='The observer is between opposite sides.';break;
      }
      case 'canal': {
        positive(s);twoAngles();const w=s*tan(a)/(tan(b)-tan(a)),H=w*tan(b);water={left:0,right:w};tower(0,H);person(w,0);person(w+s,0);R(P(w,0),P(0,H),'β');R(P(w+s,0),P(0,H),'α');D(P(w,0),P(w+s,0),m(s));G('Extra distance',m(s));G('Far angle',deg(a));G('Near angle',deg(b));A('width','Canal width',w);A('height','Tower height',H);S('w tan β = (w + s) tan α','w = s tan α / (tan β − tan α)','H = w tan β');caption='Two same-side observations share one tower.';break;
      }
      default: throw Error('Unknown scenario.');
    }
    return {kind,objects,rays,dims,given,answers,steps,caption,water,special};
  }catch(error){return {kind,error:error.message,objects:[],rays:[],dims:[],given:[],answers:[],steps:[],caption:'',water:null,special:null};}
}

// Safe arithmetic parser: decimal/fraction/radical expressions, implicit multiplication, no eval.
export function parseAnswer(raw,unit='') {
  let s=String(raw).trim().toLowerCase().replace(/−/g,'-').replace(/[×·]/g,'*').replace(/÷/g,'/').replace(/\s+/g,'');
  if(unit){const escaped=unit.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');s=s.replace(new RegExp(escaped+'$','i'),'');}
  if(!s||s.length>120)return NaN;
  s=s.replace(/sqrt/g,'√');const tokens=s.match(/\d+(?:\.\d*)?|\.\d+|[()+*/√-]/g)||[];if(tokens.join('')!==s)return NaN;
  let i=0;const peek=()=>tokens[i];const take=()=>tokens[i++];
  function atom(){const x=take();if(x==='+'||x==='-')return (x==='-'?-1:1)*atom();if(x==='√')return Math.sqrt(atom());if(x==='('){const n=expr();if(take()!==')')throw Error();return n;}if(x&&/^(\d|\.)/.test(x))return Number(x);throw Error();}
  function term(){let n=atom();while(i<tokens.length){const x=peek();if(x==='*'||x==='/'){take();const a=atom();n=x==='*'?n*a:n/a;}else if(x==='('||x==='√'){n*=atom();}else break;}return n;}
  function expr(){let n=term();while(peek()==='+'||peek()==='-'){const x=take();const a=term();n=x==='+'?n+a:n-a;}return n;}
  try{const n=expr();return i===tokens.length&&Number.isFinite(n)?n:NaN;}catch{return NaN;}
}
export const TOLERANCE=.02;
export function checkAnswer(raw,answer){if(typeof answer.value==='string')return String(raw).trim().toLowerCase()===answer.value.toLowerCase();const n=parseAnswer(raw,answer.unit);return Number.isFinite(n)&&Math.abs(n-answer.value)<=TOLERANCE+1e-9;}
