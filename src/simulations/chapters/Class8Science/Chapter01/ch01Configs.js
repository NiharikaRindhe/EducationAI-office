const preset = (id,label,mode,options={}) => ({id,label,mode,...options});
const lesson = (id,title,idea,ids,presets) => ({id,title,idea,ids,presets,defaultPreset:presets[0].id,sliders:[]});
export const CH01_SIMS = [
 lesson('CH01-L02','Fair Experiment – Plant Growth','Change water while keeping the other conditions the same.',['S02'],[
  preset('water','Water only','Fair comparison',{animated:true,choices:['Less water','Excess water'],initialChoice:'Less water'}),
  preset('mixed','Water + sunlight','Two factors change',{animated:true})
 ]),
 lesson('CH01-L03','Science Behind Rising Dough','Compare dough samples and see the gas bubbles.',['S03'],[
  preset('yeast','With / without yeast','Yeast comparison',{animated:true}),
  preset('temperature','Cold / warm','Temperature comparison',{animated:true,choices:['Cold','Hot'],initialChoice:'Cold'}),
  preset('sugar','Sugar condition','Same yeast, different sugar',{animated:true}),
  preset('amount','Yeast amount','Same dough, different added yeast',{animated:true})
 ]),
 lesson('CH01-L07','Scientific Instruments','Use each instrument and see the reading directly.',['S09'],[
  preset('ruler','Ruler','Length',{action:'Measure'}),
  preset('thermometer','Thermometer','Temperature',{action:'Measure'}),
  preset('stopwatch','Stopwatch','Elapsed time',{animated:true,action:'Start'}),
  preset('scale','Weighing scale','Mass',{action:'Measure'}),
  preset('cylinder','Measuring cylinder','Liquid volume',{action:'Read meniscus'}),
  preset('magnifier','Magnifying glass','Qualitative observation',{action:'Magnify'})
 ]),
 lesson('CH01-L08','Virtual Experiment Laboratory','Run a fair side-by-side comparison using one selected factor.',['S10'],[
  preset('plant','Plant growth','Water supply',{animated:true}),
  preset('ice','Ice melting','Ambient temperature',{animated:true}),
  preset('dough','Dough rising','Resting temperature',{animated:true}),
  preset('paper','Paper drying','Airflow',{animated:true}),
  preset('sugar','Sugar dissolving','Stirring',{animated:true})
 ])
];
export function activePreset(lesson,state){return lesson.presets.find(p=>p.id===state.preset)||lesson.presets[0];}
export function initialState(lesson,presetId=lesson.defaultPreset){
 const p=lesson.presets.find(a=>a.id===presetId)||lesson.presets[0];
 return {preset:p.id,choice:p.initialChoice||'',progress:0,revealed:false};
}
export function choose(lesson,state,choice){const p=activePreset(lesson,state);return p.choices?.includes(choice)?{...state,choice,progress:0,revealed:false}:state;}
export const clamp01 = n=>Math.max(0,Math.min(1,n));
