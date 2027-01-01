const preset=(id,label,mode,options={})=>({id,label,mode,...options});
const lesson=(n,title,ids,presets)=>({id:`CH03-L${String(n).padStart(2,'0')}`,title,ids,presets,defaultPreset:presets[0].id,sliders:[]});
const run={animated:true};
const pick=(list,initialChoice=list[0])=>({choices:list,initialChoice});
export const CH03_SIMS=[
 lesson(6,'School Outbreak and Handwashing Lab',['S06','S07'],[
  preset('baseline','Classroom baseline','Air and contact markers',run),
  preset('cover','Cover a cough','One change: cover coughs',run),
  preset('home','Stay home','Rest while unwell',run),
  preset('hands','Handwashing','Markers on hands and a desk',run),
  preset('share','Shared towel','Indirect contact',run)
 ]),
 lesson(8,'Mosquito Control and Dengue Data',['S09','S10'],[
  preset('sites','Breeding sites','Open containers and drains'),
  preset('cover','Cover containers','Fewer places for larvae',run),
  preset('nets','Bite protection','Nets and long sleeves'),
  preset('graph','Dengue graph','Textbook hospital cases',pick(['All months','July','January']))
 ]),
 lesson(10,'Immunity and Vaccine Training',['S14','S15'],[
  preset('first','First exposure','Recognition and response',run),
  preset('repeat','Later exposure','Same model antigen',run),
  preset('vaccine','Vaccine training','Harmless component first',pick(['Inactivated','Weakened','Harmless part','Instructions'])),
  preset('compare','Compare responses','With and without training',run)
 ]),
 lesson(11,'Community Vaccination and Smallpox',['S16'],[
  preset('few','Few people protected','Same fictional network',run),
  preset('more','More people protected','Same starting contacts',run),
  preset('history','Smallpox story','Historical account, not a data chart')
 ]),
 lesson(12,'Antibiotics and Resistance Explorer',['S17','S18'],[
  preset('targets','Bacteria and viruses','A bacterial target only'),
  preset('select','Selection','Resistant variants already present',run),
  preset('spread','Community pathways','People, care, farms, and water')
 ])
];
export function activePreset(lesson,state){return lesson.presets.find(p=>p.id===state.preset)||lesson.presets[0];}
export function initialState(lesson,id=lesson.defaultPreset){
 const p=lesson.presets.find(a=>a.id===id)||lesson.presets[0];
 return {preset:p.id,choice:p.initialChoice||'',progress:0,step:0,revealed:false};
}
export function choose(lesson,state,choice){
 const p=activePreset(lesson,state);
 return p.choices?.includes(choice)?{...state,choice,progress:0,step:0,revealed:false}:state;
}
export function advanceStep(lesson,state){
 const p=activePreset(lesson,state);
 return p.steps?.length?{...state,step:(state.step+1)%p.steps.length,revealed:false}:state;
}
export const clamp01=n=>Math.max(0,Math.min(1,n));
