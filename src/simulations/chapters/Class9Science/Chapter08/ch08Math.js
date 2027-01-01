const names='Hydrogen Helium Lithium Beryllium Boron Carbon Nitrogen Oxygen Fluorine Neon Sodium Magnesium Aluminium Silicon Phosphorus Sulfur Chlorine Argon'.split(' ');
const symbols='H He Li Be B C N O F Ne Na Mg Al Si P S Cl Ar K Ca Sc Ti V Cr Mn Fe Co Ni Cu Zn Ga Ge As Se Br Kr Rb Sr Y Zr Nb Mo Tc Ru Rh Pd Ag Cd In Sn Sb Te I Xe Cs Ba La Ce Pr Nd Pm Sm Eu Gd Tb Dy Ho Er Tm Yb Lu Hf Ta W Re Os Ir Pt Au Hg Tl Pb Bi Po At Rn Fr Ra Ac Th Pa U'.split(' ');
const ns=[0,2,4,5,6,6,7,8,10,10,12,12,14,14,16,16,18,22];
const val=[1,0,1,2,3,4,3,2,1,0,1,2,3,4,3,2,1,0];
export const fmt=x=>typeof x==='number'?Number(x.toFixed(5)):x;
export const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
function integer(x,a,b){if(!Number.isInteger(x)||x<a||x>b)throw new RangeError('Integer outside model range');return x}
export function shells(e){integer(e,0,18);return [Math.min(e,2),clamp(e-2,0,8),clamp(e-10,0,8)]}
export const ELEMENTS=names.map((name,i)=>({name,symbol:symbols[i],z:i+1,n:ns[i],a:i+1+ns[i],shells:shells(i+1),valency:val[i]}));
export const element=s=>ELEMENTS.find(e=>e.symbol===s);
export function atom(p,n,e=p){integer(p,1,92);integer(n,0,146);integer(e,0,92);return {p,n,e,z:p,a:p+n,q:p-e,symbol:symbols[p-1]}}
export function fromMass(z,a){return atom(z,a-z)}
export function capacity(n){return 2*integer(n,1,4)**2}
export function nucleusScale(d){if(!Number.isFinite(d)||d<0)throw new RangeError('Diameter');return d/100000*1000}
export function energy(n){return -13.6/integer(n,1,4)**2}
export function transition(from,to,amount){const delta=energy(to)-energy(from);return {delta,accepted:Math.abs(Math.abs(delta)-amount)<.006,kind:delta>0?'Absorption':delta<0?'Emission':'No transition'}}
export function weightedMass(masses,fractions){if(masses.length!==fractions.length||!masses.length||masses.some(m=>!Number.isFinite(m)||m<=0)||fractions.some(f=>!Number.isFinite(f)||f<0)||Math.abs(fractions.reduce((a,b)=>a+b,0)-1)>1e-9)throw new RangeError('Invalid abundance');return masses.reduce((s,m,i)=>s+m*fractions[i],0)}
export function rng(seed){let s=seed>>>0;return ()=>{s=(s+0x6D2B79F5)>>>0;let z=s;z=Math.imul(z^(z>>>15),z|1);z^=z+Math.imul(z^(z>>>7),z|61);return ((z^(z>>>14))>>>0)/4294967296}}
export function abundance(count,seed,prob){integer(count,0,10000);if(!Number.isFinite(prob)||prob<0||prob>1)throw new RangeError('Probability');const random=rng(seed);let low=0;const series=[];for(let i=1;i<=count;i++){if(random()<prob)low++;if(i===1||i===count||i%Math.max(1,Math.floor(count/70))===0)series.push([i,100*low/i])}return {low,high:count-low,series}}
export function encounter(p,layers){integer(layers,1,5);if(p<0||p>1||!Number.isFinite(p))throw new RangeError('Probability');return 1-(1-p)**layers}
// A synthetic single-centre angle proxy, not a calibrated scattering cross-section.
export function scatter(count,seed,type='Nuclear',impact=.5,layers=1,charge='Positive'){integer(count,0,1000);integer(layers,1,5);const rand=rng(seed),tracks=[],bins=[0,0,0];for(let i=0;i<count;i++){let b=(rand()*2-1)*(0.2+1.6*impact),sign=b<0?-1:1;let angle=0;for(let j=0;j<layers;j++){const z=j===0?b:(rand()*2-1)*(0.2+1.6*impact);angle+=type==='Thomson'?z*4:Math.sign(z||1)*2*Math.atan(.012/Math.max(Math.abs(z),1e-12))*180/Math.PI}angle=clamp(angle,-180,180)*(charge==='Negative'?-1:1);const a=Math.abs(angle);bins[a<10?0:a<90?1:2]++;if(i<36)tracks.push({b,angle,sign})}return {bins,tracks}}
export function isotope(label){const [s,a]=label.split('-');const z=symbols.indexOf(s)+1;return {...fromMass(z,+a),radioactive:['H-3','C-14','Ar-37'].includes(label)}}
export function relation(a,b){return a.z===b.z&&a.a!==b.a?'Isotopes':a.z!==b.z&&a.a===b.a?'Isobars':a.z===b.z&&a.a===b.a?'Same nuclide':'Neither'}
// Isotropic 3D hydrogen 1s sampling: radial Gamma(shape=3,scale=a0/2); project to 2D.
export function cloud(count,seed){integer(count,0,2000);const random=rng(seed);return Array.from({length:count},()=>{const r=-.5*Math.log(Math.max(Number.MIN_VALUE,(1-random())*(1-random())*(1-random()))),c=2*random()-1,phi=2*Math.PI*random(),s=Math.sqrt(1-c*c);return [r*s*Math.cos(phi),r*s*Math.sin(phi),r*c]})}

// Q15 extension: each nucleon is approximated as 1 u, normal electron as 1/1836 u.
export function approximateAtomicMass(p,n,e,multiplier=1){const a=atom(p,n,e);if(!Number.isFinite(multiplier)||multiplier<0)throw new RangeError('Electron mass multiplier');return a.a+e*multiplier/1836}
