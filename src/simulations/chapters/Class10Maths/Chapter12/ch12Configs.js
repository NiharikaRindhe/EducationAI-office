const slider=(key,label,min,max,step=1,unit='')=>({key,label,min,max,step,unit});
const pick=(key,label,options)=>({key,label,options:options.map(value=>({value,label:String(value)}))});
const len=(key,label,max=30,step=.5)=>slider(key,label,step,max,step);
const radius=len('r','Radius');const height=len('h','Height');const edge=len('edge','Cube edge');const dia=len('D','Diameter');const pi=pick('piMode','π convention',['textbook','decimal','symbolic']);
const sym={piMode:'symbolic'},dec={piMode:'decimal'};
const preset=(id,label,mode,kind,values,more={})=>({id,label,mode,kind,values:{piMode:'textbook',unit:'cm',...values},...more});
const W=(kind,v,more)=>preset('worked','Worked example','worked',kind,v,more);
const E=(kind,v,sliders,more)=>preset('explore','Explore','explore',kind,v,{sliders,...more});
const Q=(kind,v,ask,more)=>preset('challenge','Challenge','challenge',kind,v,{ask,...more});
const P=(id,label,kind,v,sliders=[])=>preset(id,label,'explore',kind,v,{sliders});
const C=(id,label,kind,v,ask)=>preset(id,label,'challenge',kind,v,{ask});
const lesson=(num,title,reference,idea,equation,presets)=>({id:`SV-${String(num).padStart(2,'0')}`,num,title,reference,idea,equation,presets,sliders:presets.flatMap(p=>p.sliders||[])});
const cube={shape:'cube',edge:4},cuboid={shape:'cuboid',L:6,W:4,H:3},cylinder={shape:'cylinder',r:3,h:4,...sym},cone={shape:'cone',r:3,h:4,...sym},sphere={shape:'sphere',r:3,...sym},hemi={shape:'hemisphere',r:3,...sym};
const solidPresets=kind=>[P('cube','Cube',kind,cube,[edge]),P('cuboid','Cuboid',kind,cuboid,[len('L','Length'),len('W','Width'),len('H','Height')]),P('cylinder','Cylinder',kind,cylinder,[radius,height,pi]),P('cone','Cone',kind,cone,[radius,height,pi]),P('sphere','Sphere',kind,sphere,[radius,pi]),P('hemisphere','Hemisphere',kind,hemi,[radius,pi])];
export const SV_SIMS=[
lesson(1,'3D Solid Geometry Explorer','161–162 · Fig. 12.1','Rotate each solid. Compare dimensions, area and volume.','Area: square units · Volume: cubic units',[
 W('solid',cylinder),...solidPresets('solid'),Q('solid',cube,['area','volume']),C('coneQuiz','Cone challenge','solid',cone,['slant','csa','volume']),C('sphereQuiz','Sphere challenge','solid',sphere,['area','volume'])]),
lesson(2,'Unfold the Solid','161–163 · revision','Compare the exposed surfaces with their flat net.','Cylinder: 2πr × h · Cone: sector radius l',[
 W('net',{shape:'cylinder',r:7,h:10}),...solidPresets('net'),Q('net',cone,['slant','csa','area'])]),
lesson(3,'Combine Solids — Hidden Surface Lab','162–164 · Figs. 12.4–12.5','Two faces disappear at each matching joint.','A = A₁ + A₂ − 2C per joint',[
 W('joined',{shape:'capsule',r:2,h:5,...sym}),E('joined',{shape:'capsule',r:2,h:5,...sym},[radius,height,pi]),P('toy','Cone + hemisphere','joined',{shape:'toy',r:3,h:4,...sym},[radius,height,pi]),Q('joined',{shape:'toy',r:3,h:4,...sym},['area'])]),
lesson(4,'Cube Joining Playground','166 · Q1','Join cubes in a row; count only exposed faces.','A = (4n + 2)a²; V = na³',[
 W('cubes',{edge:4,n:2}),E('cubes',{edge:4,n:2},[edge,slider('n','Number of cubes',1,8)]),Q('cubes',{edge:2,n:3},['area','volume','faces'])]),
lesson(5,'Medicine Capsule and Tank Designer','161–162, 166 · Q6','Overall length includes both hemispherical ends.','h = L − D; A = 2πrh + 4πr²',[
 W('capsule',{L:14,D:5,unit:'mm'}),E('capsule',{L:10,D:4,...sym},[len('L','Overall length',60),dia,pi]),Q('capsule',{L:10,D:4,...sym},['height','area','volume']),P('sphereLimit','Sphere limit','capsule',{L:4,D:4},[])]),
lesson(6,'Cone and Hemisphere Toy Builder','163–164, 169 · Examples 1, 7; Q3, Q1','Find cone height and slant before adding curved faces.','A = πrl + 2πr²',[
 W('toy',{r:1.75,h:3.25,roundSlant:true}),E('toy',{r:3.5,h:12},[radius,height,pi]),Q('toy',{r:1,h:1,...sym},['volume']),C('areaQuiz','Area challenge','toy',{r:3.5,h:12},['slant','area'])]),
lesson(7,'Decorative Block Designer','164 · Example 2; 166 · Q4','Only the circular contact patch is concealed.','A = 6a² + πr²',[
 W('block',{edge:5,D:4.2}),E('block',{edge:7,D:7},[edge,dia,pi]),Q('block',{edge:7,D:7},['area'])]),
lesson(8,'Rocket Assembly and Painting Lab','165 · Example 3','The cone overhang has an exposed annular underside.','Orange: πRl + π(R² − r²)',[
 W('rocket',{R:2.5,r:1.5,H:6,h:20,...dec}),E('rocket',{R:5,r:3,H:12,h:10,...sym},[len('R','Cone radius'),radius,len('H','Cone height'),height,pi]),Q('rocket',{R:5,r:3,H:12,h:10,...sym},['orange','yellow'])]),
lesson(9,'Hollow Vessel and Bird-Bath Simulator','166 · Example 4; Q2','Count the selected inner or outer surfaces, not a solid disc.','A = 2πrh + 2πr²',[
 W('bird',{r:30,h:145,underside:false}),E('bird',{r:30,h:145,underside:false},[len('r','Recess radius',60,1),len('h','Cylinder height',200,1),pick('underside','Count underside',[false,true]),pi]),P('vessel','Open vessel','vessel',{r:7,H:13},[radius,len('H','Overall height',60),pi]),Q('vessel',{r:7,H:13},['area'])]),
lesson(10,'Tent Canvas and Cost Calculator','167 · Q7','The base is open. Only walls and roof need canvas.','A = 2πrh + πrl; cost = A × rate',[
 W('tent',{r:2,h:2.1,slant:2.8,rate:500,unit:'m'}),E('tent',{r:3,h:2,slant:5,rate:100,unit:'m',...sym},[radius,height,len('slant','Roof slant',60),slider('rate','Price per m²',0,1000,25,'₹'),pi]),Q('tent',{r:3,h:2,slant:5,rate:100,unit:'m',...sym},['area','cost'])]),
lesson(11,'Drill, Scoop and Remove Material','166–167 · Q5, Q8–9; 170 · Q4','A cavity removes material and exposes new interior surfaces.','Exposed area = original − opening + cavity',[
 W('drill',{r:.7,h:2.4}),P('scoop','Hemisphere in cube','scoop',{edge:7},[edge,pi]),E('drill',{r:.7,h:2.4},[len('r','Radius',20,.1),len('h','Height',30,.1),pi]),P('double','Double cavity','double',{r:3.5,h:10},[radius,height,pi]),P('pen','Pen stand','pen',{L:15,W:10,H:3.5,r:.5,depth:1.4,n:4,...sym},[len('L','Length'),len('W','Width'),len('H','Block height'),len('r','Hole radius',4,.1),len('depth','Hole depth',10,.1),slider('n','Holes',1,8),pi]),Q('double',{r:3.5,h:10},['area']),C('penQuiz','Pen stand challenge','pen',{L:15,W:10,H:3.5,r:.5,depth:1.4,n:4,...sym},['volume'])]),
lesson(12,'Combined Volume Builder','167–169 · 12.3; Q1–2','Add disjoint volumes; shared faces do not remove volume.','V = V₁ + V₂ + …',[
 W('doublecone',{r:1.5,h:8,h2:2}),E('doublecone',{r:1.5,h:8,h2:2},[radius,height,len('h2','Each cone height'),pi]),P('toy','Toy + enclosure','toyvolume',{r:2,h:2,...sym},[radius,height,pi]),Q('toyvolume',{r:2,h:2,...sym},['volume','unused'])]),
lesson(13,'Industrial Shed and Air Capacity Lab','167–168 · Example 5','Half-cylinder roof adds capacity; occupants reduce air.','Vair = LWH + π(W/2)²L/2 − occupied',[
 W('shed',{L:15,W:7,H:8,equipment:300,people:20,person:.08,unit:'m'}),E('shed',{L:10,W:4,H:3,equipment:20,people:10,person:.1,unit:'m',...sym},[len('L','Length'),len('W','Width'),len('H','Wall height'),slider('equipment','Equipment volume',0,1000,5,'m³'),slider('people','Workers',0,100),slider('person','Volume per worker',.01,.2,.01,'m³'),pi]),Q('shed',{L:10,W:4,H:3,equipment:20,people:10,person:.1,unit:'m',...sym},['air'])]),
lesson(14,'Juice Glass Capacity Simulator','168 · Example 6','Raised base displaces part of the apparent cylinder.','Vactual = πr²h − 2πR³/3',[
 W('glass',{r:2.5,R:2.5,h:10,...dec}),E('glass',{r:3,R:3,h:8,...sym},[radius,height,len('R','Raised radius'),slider('fill','Visual fill height',0,100,5,'%'),pi]),Q('glass',{r:3,R:3,h:8,...sym},['actual'])]),
lesson(15,'Water Displacement and Overflow Lab','170 · Q5, Q7','Full immersion displaces the volume of the inserted solids.','Voverflow = Vinserted',[
 W('shots',{r:5,h:8,R:.5,fraction:.25}),P('shots','Lead shots','shots',{r:5,h:8,R:.5,fraction:.25},[pick('fraction','Overflow fraction',[.125,.25,.5])]),E('overflow',{r:60,h:180,R:60,H:120,...sym},[len('r','Container radius',100,5),len('h','Container height',250,5),len('R','Toy radius',100,5),len('H','Cone height',200,5),pi]),Q('overflow',{r:60,h:180,R:60,H:120,...sym},['remaining']),C('shotsQuiz','Shot count challenge','shots',{r:5,h:8,R:.5,fraction:.25},['count'])]),
lesson(16,'Gulab Jamun and Syrup Simulator','170 · Q3','The syrup fraction refers to volume, not fill height.','Vsyrup = N × p/100 × V',[
 W('jamun',{L:5,D:2.8,n:45,percent:30}),E('jamun',{L:6,D:2,n:10,percent:25,...sym},[len('L','Overall length',20,.1),len('D','Diameter',10,.1),slider('n','Sweets',1,100),slider('percent','Syrup fraction',0,100,1,'%'),pi]),Q('jamun',{L:6,D:2,n:10,percent:25,...sym},['height','syrup'])]),
lesson(17,'Metal Pole Volume and Mass Calculator','170 · Q6','Add both cylinder volumes and multiply by density.','m = ρV; kg = g/1000',[
 W('pole',{r:12,h:220,r2:8,h2:60,density:8,massUnit:'kg',...dec}),E('pole',{r:2,h:10,r2:1,h2:5,density:8,massUnit:'g',...sym},[len('r','Lower radius',30),len('h','Lower height',250),len('r2','Upper radius',30),len('h2','Upper height',100),slider('density','Density',.1,20,.1,'g/cm³'),pick('massUnit','Mass unit',['g','kg']),pi]),Q('pole',{r:2,h:10,r2:1,h2:5,density:8,massUnit:'g',...sym},['mass'])]),
lesson(18,'3D Measurement Engineering Mission','161–170 · Q8 and review','Select the right model, operation, formula and units.','Choose area, volume, capacity, cost or mass',[
 W('neck',{r:4.25,R:1,h:8,measured:345,...dec}),C('cubeMission','Joined cubes','cubes',{edge:3,n:2},['area','volume']),C('toyMission','Toy volume','toyvolume',{r:2,h:2,...sym},['volume']),C('tentMission','Canvas cost','tent',{r:3,h:2,slant:5,rate:100,unit:'m',...sym},['cost']),C('neckMission','Vessel capacity','neck',{r:4.25,R:1,h:8,measured:345,...dec},['capacity','difference'])])];
export function getPreset(sim,state){return sim.presets.find(p=>p.id===state.preset)||sim.presets[0];}
export function getInitialSvState(sim,id=sim.presets[0].id){const p=sim.presets.find(q=>q.id===id)||sim.presets[0];return {preset:p.id,values:{fill:100,...p.values},progress:p.mode==='explore'?100:0,yaw:-30,pitch:20,view:'3D',explode:0,face:'all',attempt:0};}
export function getVisibleSvSliders(sim,state){return getPreset(sim,state).sliders||[];}
// Clamp the changed independent input instead of allowing inconsistent derived geometry.
export function constrain(kind,v,key,raw,controls){const control=controls.find(x=>x.key===key);if(!control)return v;let x=raw;if(control.options){if(!control.options.some(o=>o.value===raw))return v;}else{x=Number(raw);if(!Number.isFinite(x))return v;x=Math.max(control.min,Math.min(control.max,x));}const q={...v,[key]:x};
 if(['capsule','jamun'].includes(kind)){if(key==='L')q.L=Math.max(q.L,q.D);if(key==='D')q.D=Math.min(q.D,q.L);}
 if(kind==='block'){if(key==='edge')q.edge=Math.max(q.edge,q.D);if(key==='D')q.D=Math.min(q.D,q.edge);}
 if(kind==='rocket'){if(key==='R')q.R=Math.max(q.R,q.r);if(key==='r')q.r=Math.min(q.r,q.R);}
 if(kind==='vessel'){q.H=Math.max(q.H,q.r);}if(kind==='bird')q.h=Math.max(q.h,q.r);
 if(kind==='tent'){if(key==='slant')q.slant=Math.max(q.slant,q.r+.1);if(key==='r')q.r=Math.min(q.r,q.slant-.1);}
 if(kind==='double'){q.h=Math.max(q.h,2*q.r);}if(kind==='glass'){q.R=Math.min(q.R,q.r,q.h);}
 if(kind==='overflow'){q.R=Math.min(q.R,q.r);q.h=Math.max(q.h,q.R+q.H);}
 return q;}
