export const AGES=[5,10,20,25,30,40];
export const DBH=[4,8,24,28,32,40];
export const ROOT=[.5,1.2,2,2.8,3.6,4.4,5.2];
export const clamp=(v,a,b)=>Math.min(b,Math.max(a,v));
export function roots(day,cut){const d=clamp(Math.round(day),1,7);return {A:ROOT[d-1],B:cut&&d>=3?1:ROOT[d-1],immediate:cut&&d===3};}
export function tree(age){const i=AGES.indexOf(age);return i<0?null:{age,diameter:DBH[i],rings:age};}
export function regrowth(plant,cut){if(plant==='Grass')return cut==='Above growth zone'?'Regrowth possible':'Growth zone damaged';if(plant==='Sugarcane')return cut==='Node with bud'?'Sprouting possible':'Generally no sprout';return cut==='Tip removed'?'Axillary buds may grow':'Tip growth possible';}
export function cuticle(thickness,humidity,air,habitat){if(habitat==='Submerged')return null;return (1-humidity/100)*(1+air/100)/({Low:1,Medium:2,High:4}[thickness]);}
export function xylem(block,supply,opening,humidity){return !supply||block?0:(opening/100)*(1-humidity/100);}
export function phloem(block,companion){return block?'Interrupted':companion?'Delivery possible':'Support reduced';}
export function bark(depth,extent){const status=extent==='Partial'?'Reduced locally':'Interrupted in model';return {protection:depth==='Intact'?'Intact':'Reduced',sugar:['Phloem','Xylem'].includes(depth)?status:'Maintained',water:depth==='Xylem'?status:'Maintained'};}
export function arm(biceps,triceps){return clamp(60+0.6*(biceps-triceps),0,120);}
export const JOINTS={Shoulder:['Ball-and-socket','Multiple axes'],Elbow:['Hinge','Flexion / extension'],Knee:['Predominantly hinge','Flexion / extension'], 'Upper neck':['Pivot','Rotation'],Skull:['Fixed sutures','No motion in model']};
export function culture(light,air,medium,initial=10){const key=`${light}/${air}/${medium}`;if(key==='true/true/Liquid')return {outcome:'20% increase',mass:initial*1.2};if(key==='true/false/Solid'||key==='false/true/Liquid')return {outcome:'Reduced (amount not supplied)',mass:null};return {outcome:'Not reported in source',mass:null};}
export function epithelial(area,layers){return area/layers;}
