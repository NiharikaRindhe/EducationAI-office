const slider=(key,label,min,max,step=1,unit='')=>({key,label,min,max,step,unit});
const r=(max=50)=>slider('r','Radius',1,max,0.5,'');const a=(min=0,max=360)=>slider('a','Central angle',min,max,1,'°');
const choice=(key,label,options)=>({key,label,options:options.map(x=>typeof x==='object'?x:{value:x,label:String(x)})});
const pi=choice('piMode','π convention',[{value:'textbook',label:'22/7'},{value:'decimal',label:'3.14'},{value:'symbolic',label:'π (exact)'}]);
const angles=choice('a','Region',[{value:90,label:'Quadrant 90°'},{value:180,label:'Semicircle 180°'}]);
const dec={piMode:'decimal'},sym={piMode:'symbolic'},approx={piMode:'decimal',sqrt3:1.73};
const preset=(id,label,mode,kind,values,options={})=>({id,label,mode,kind,values:{piMode:'textbook',sqrt3:0,...values},...options});
const W=(kind,values,options)=>preset('worked','Worked example','worked',kind,values,options);
const E=(kind,values,sliders,options)=>preset('explore','Explore','explore',kind,values,{sliders,...options});
const Q=(kind,values,ask,options)=>preset('challenge','Challenge','challenge',kind,values,{ask,...options});
const lesson=(num,title,reference,idea,equation,presets)=>({id:`AC-${String(num).padStart(2,'0')}`,num,title,reference,idea,equation,presets,sliders:presets.flatMap(p=>p.sliders||[])});
export const FEATURES=['Radius','Chord','Arc','Sector','Segment'];
export const AC_SIMS=[
lesson(1,'Circle Region Explorer','154 · Figs. 11.1–11.2','Select a feature to see its boundary. Drag either endpoint.','Sector: radii + arc · Segment: chord + arc',[
 W('region',{r:7,a:60,start:-90},{label:'60° example'}),E('region',{r:7,a:60,start:-90},[a(1,359),slider('start','Point A bearing',-180,180,1,'°')]),Q('region',{r:7,a:60,start:-90},[],{regionQuiz:true})]),
lesson(2,'Minor and Major Sector Playground','154–156 · Example 1','The two sectors together make a full disc.','A = θπr²/360',[
 W('sectors',{r:4,a:30,...dec}),E('sectors',{r:6,a:120,...sym},[r(),a(1,180),pi]),Q('sectors',{r:6,a:120,...sym},['minor','major','total'])]),
lesson(3,'Sector Area Formula Lab','155 · Q1, Q14','A sector takes the same fraction of the disc as its angle takes of 360°.','A = (θ/360) × πr²',[
 W('area',{r:6,a:60}),E('area',{r:7,a:90},[r(),a(),pi]),Q('area',{r:7,a:90},['area'],{formulaQuiz:true}),preset('scale','Double radius','challenge','area',{r:14,a:90},{ask:['area'],formulaQuiz:true})]),
lesson(4,'Arc Length and Unrolling Simulator','155 · Fig. 11.4; Q5(i)','Unroll the curved boundary into a strip of equal length.','L = (θ/360) × 2πr',[
 W('arc',{r:21,a:60},{motion:true}),E('arc',{r:14,a:90},[r(),a(),pi],{motion:true}),Q('arc',{r:14,a:90},['arc'],{formulaQuiz:true})]),
lesson(5,'Circular Segment Area Explorer','156–158 · Example 2; Q4–7','Remove triangle OAB from the minor sector.','Asegment = Asector − Atriangle',[
 W('segment',{r:21,a:120}),E('segment',{r:10,a:90,...dec},[r(),a(5,180),pi]),Q('segment',{r:10,a:90,...dec},['sector','triangle','minor'])]),
lesson(6,'Minor and Major Segment Lab','156 · Q6','The chord divides the entire disc into two segments.','Amajor = πr² − Aminor',[
 W('segments',{r:15,a:60,...approx}),E('segments',{r:10,a:90,...dec},[r(),a(5,180),pi]),Q('segments',{r:10,a:90,...dec},['minor','major'],{formulaQuiz:true})]),
lesson(7,'Quadrant and Semicircle Explorer','155 · Q2','Recover radius first, then choose a quarter or half disc.','r = C/(2π) or D/2',[
 W('fraction',{input:'circumference',n:22,a:90}),E('fraction',{input:'radius',n:14,a:90},[choice('input','Known measurement',['radius','diameter','circumference']),slider('n','Known value',1,100,.5,' cm'),angles,choice('piMode','π convention',[{value:'textbook',label:'22/7'},{value:'decimal',label:'3.14'}])]),Q('fraction',{input:'radius',n:14,a:180},['area','arc']),preset('diameter','Diameter practice','challenge','fraction',{input:'diameter',n:14,a:90},{ask:['radius','area','arc']})]),
lesson(8,'Clock Hand Swept Area','158 · Q3','The minute hand turns six degrees per minute.','θ = 6t · A = tπr²/60',[
 W('clock',{r:14,t:5,start:-90},{motion:true}),E('clock',{r:14,t:5,start:-90},[r(),slider('t','Elapsed minutes',0,60,1,' min'),slider('start','Start bearing',-180,180,30,'°'),pi],{motion:true}),Q('clock',{r:7,t:15,start:-90},['angle','area'])]),
lesson(9,'Horse Grazing Area Simulator','158–159 · Q8; Fig. 11.8','The corner peg limits the accessible field to a quarter-circle.','A = πr²/4',[
 W('horse',{side:15,old:5,r:10,horseAngle:45,...dec}),E('horse',{side:15,old:5,r:10,horseAngle:45,horseFraction:1,...dec},[slider('side','Field side',5,30,1,' m'),slider('old','Initial rope',1,30,.5,' m'),slider('r','Current rope',1,30,.5,' m'),slider('horseAngle','Horse direction',0,90,1,'°'),slider('horseFraction','Horse reach fraction',0,1,.05),pi]),Q('horse',{side:20,old:5,r:8,...dec},['area']),preset('increase','Area increase','challenge','horse',{side:15,old:5,r:10,...dec},{ask:['old','area','change']})]),
lesson(10,'Silver Wire Brooch Designer','159 · Q9; Fig. 11.9','Diameters divide the disc into 2N equal sectors.','Wire = πD + ND',[
 W('brooch',{D:35,N:5}),E('brooch',{D:35,N:5},[slider('D','Diameter',5,70,1,' mm'),slider('N','Diameters',1,10),pi]),Q('brooch',{D:28,N:4},['count','wire','area'])]),
lesson(11,'Umbrella Panel Designer','159 · Q10; Fig. 11.10','Each rib-to-rib gap is an equal sector of a flat disc.','A = πr²/N',[
 W('umbrella',{r:45,N:8,panel:0}),E('umbrella',{r:45,N:8,panel:0},[r(70),slider('N','Ribs',2,16),slider('panel','Selected panel (0-based)',0,15),pi]),Q('umbrella',{r:28,N:8},['angle','area','total'])]),
lesson(12,'Car Windshield Wiper Simulator','159 · Q11','The two independent sweeps do not overlap.','Atotal = 2θπr²/360',[
 W('wiper',{r:25,a:115},{motion:true}),E('wiper',{r:25,a:115},[r(),a(1,180),pi],{motion:true}),Q('wiper',{r:21,a:60},['one','area'])]),
lesson(13,'Lighthouse Warning Coverage','159 · Q12','A ship must be within both range and beam angle.','A = θπr²/360',[
 W('lighthouse',{r:16.5,a:80,direction:0,...dec}),E('lighthouse',{r:16.5,a:80,direction:0,...dec},[slider('r','Range',1,40,.5,' km'),a(1,360),slider('direction','Beam bearing',0,359,1,'°'),pi]),Q('lighthouse',{r:9,a:120,direction:0,...dec},['area'],{shipQuiz:true})]),
lesson(14,'Circular Table Cover Pattern Designer','159 · Q13; Fig. 11.11','Six caps lie outside the regular inscribed hexagon.','Caps = πr² − 6(√3r²/4)',[
 W('cover',{r:28,rate:.35,sqrt3:1.7,panel:0}),E('cover',{r:28,rate:.35,sqrt3:1.7,panel:0},[r(),slider('rate','Rate',0,2,.05,' ₹/cm²'),slider('panel','Selected cap (0-based)',0,5),pi,choice('sqrt3','√3 convention',[{value:0,label:'Exact'},{value:1.7,label:'1.7'},{value:1.73,label:'1.73'}])]),Q('cover',{r:14,rate:.35,sqrt3:1.7},['area','cost'])]),
lesson(15,'Circular Area Final Mission','154–160 · Examples 1–2; Q1–14','Choose the correct region, formula, substitution and units.','Arc · Sector · Segment',[
 W('segment',{r:21,a:60},{label:'Mixed worked example',includeArc:true}),Q('segment',{r:12,a:120,...approx},['minor'],{label:'Segment mission',formulaQuiz:true,mission:true}),preset('missionArc','Arc mission','challenge','arc',{r:21,a:60},{ask:['arc'],formulaQuiz:true,mission:true}),preset('missionSector','Sector mission','challenge','area',{r:14,a:90},{ask:['area'],formulaQuiz:true,mission:true}),preset('missionCover','Cost mission','challenge','cover',{r:14,rate:.35,sqrt3:1.7},{ask:['area','cost'],formulaQuiz:true,mission:true})])
];
export const FORMULAS={area:'A = θπr²/360',arc:'L = θ(2πr)/360',segment:'A = θπr²/360 − ½r² sin θ',segments:'Major segment = πr² − minor segment',cover:'Caps = πr² − 6(√3r²/4)'};
export const FORMULA_OPTIONS=[...Object.values(FORMULAS),'A = 2πr','L = 2r sin(θ/2)'];
export function getPreset(sim,state){return sim.presets.find(p=>p.id===state.preset)||sim.presets[0];}
export function getInitialAcState(sim,id=sim.presets[0].id){const p=sim.presets.find(p=>p.id===id)||sim.presets[0];return {preset:p.id,values:{...p.values},progress:p.mode==='explore'?100:0,feature:'Sector',attempt:0};}
export function getVisibleAcSliders(sim,state){return getPreset(sim,state).sliders||[];}
export function constrain(values,key,raw,controls){const c=controls.find(x=>x.key===key);if(!c)return values;let val=raw;if(c.options){if(!c.options.some(o=>o.value===raw))return values;}else{if(!Number.isFinite(Number(raw)))return values;val=Math.min(c.max,Math.max(c.min,Number((c.min+Math.round((Number(raw)-c.min)/c.step)*c.step).toFixed(8))));}const v={...values,[key]:val};if(v.side!==undefined){v.r=Math.min(v.r,v.side);v.old=Math.min(v.old,v.side);}if(v.N!==undefined&&v.panel!==undefined)v.panel=Math.min(v.panel,v.N-1);return v;}
export function variant(sim,state){const p=getPreset(sim,state);const attempt=state.attempt+1;const factor=[1.5,2,0.5,1.25][(attempt-1)%4];const v={...p.values};if(!p.regionQuiz){for(const k of ['r','D','n','side','old'])if(v[k]!==undefined)v[k]=p.values[k]*factor;}return {...getInitialAcState(sim,p.id),values:v,attempt};}
