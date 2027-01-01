const preset=(id,label,mode)=>({id,label,mode,animated:true,action:'Play'});
const lesson=(n,title,ids,presets)=>({id:`CH06-L${String(n).padStart(2,'0')}`,title,ids,presets,defaultPreset:presets[0].id,sliders:[]});
export const CH06_SIMS=[
 lesson(1,'Force, Area, and Pressure',['S01','S02'],[
  preset('narrow','Narrow straps','Same weight, smaller area'),
  preset('broad','Broad straps','Same weight, larger area'),
  preset('card','50 Pa','100 N on 2 m²'),
  preset('nail','Pointed nail','Table 6.1'),
  preset('knife','Sharp knife','Table 6.1'),
  preset('sand','Stand or lie','Question 3'),
  preset('elephant','Elephant','Question 4'),
  preset('boats','Two boats','Question 5')
 ]),
 lesson(2,'Liquid Pressure',['S03','S04'],[
  preset('same','Same height','Activity 6.1'),
  preset('taller','Taller column','The bulge grows'),
  preset('jets','Side holes','Activity 6.2'),
  preset('leak','A leaking pipe','Pressure on the wall'),
  preset('depth','Two balloons','Question 7')
 ]),
 lesson(3,'Tanks, Dams, and Levels',['S05','S06','S07'],[
  preset('high','Higher tank','More height, more pressure'),
  preset('wide','Wider tank','Same height'),
  preset('floor','Lower floor','A stronger stream'),
  preset('dam','The dam','Wider at the bottom'),
  preset('bottoms','Two bottoms','Question 1(iv)'),
  preset('vessels','Connected vessels','Question 1(i)')
 ]),
 lesson(4,'Air Pressure',['S08','S09','S10'],[
  preset('folded','Folded sheet','Activity 6.3'),
  preset('open','Unfolded sheet','Same sheet, larger area'),
  preset('smooth','Smooth sucker','Activity 6.4'),
  preset('rough','Rough surface','Question 1(ii)'),
  preset('release','Let air in','The sucker comes off'),
  preset('balloon','A balloon','Pressure in all directions'),
  preset('balance','2250 N','One side, not the net force')
 ]),
 lesson(5,'High Pressure to Low',['S11'],[
  preset('flow','Air flows','Activity 6.5'),
  preset('stop','Flow stops','Pressures match'),
  preset('swap','The other way','High pressure is on the left')
 ]),
 lesson(6,'Land and Sea Breeze',['S12'],[
  preset('day','Day','Sea breeze'),
  preset('night','Night','Land breeze'),
  preset('trees','Summer afternoon','Question 9')
 ]),
 lesson(7,'Fast Wind',['S13','S14'],[
  preset('blow','Blow between','Activity 6.6'),
  preset('hard','Blow harder','They meet faster'),
  preset('paper','Paper strip','18 cm by 2 cm'),
  preset('roof','Above a roof','A pressure difference'),
  preset('banner','A banner','Question 13')
 ]),
 lesson(8,'Storms and Lightning',['S15','S16'],[
  preset('warm','Warm air rises','A low-pressure area'),
  preset('cloud','Clouds','The rising air cools'),
  preset('rain','Rain','Drops get heavier'),
  preset('charge','Charges','Ice up, drops down'),
  preset('bolt','Lightning','Air stops insulating'),
  preset('thunder','Thunder','The air expands'),
  preset('wire','Good conductor','Question 6')
 ]),
 lesson(10,'How a Cyclone Forms',['S18'],[
  preset('ocean','Warm ocean','Moist air rises'),
  preset('spin','It spins','Earth’s rotation'),
  preset('eye','The eye','Calm centre'),
  preset('still','No spin','Rotation turned off'),
  preset('land','Over land','It weakens, danger stays')
 ])
];
export function activePreset(lesson,state){return lesson.presets.find(p=>p.id===state.preset)||lesson.presets[0];}
export function initialState(lesson,id=lesson.defaultPreset){
 const p=lesson.presets.find(a=>a.id===id)||lesson.presets[0];
 return {preset:p.id,choice:'',progress:0,step:0,revealed:false};
}
export function choose(lesson,state){return lesson?state:state;}
export function advanceStep(lesson,state){return lesson?state:state;}
export const clamp01=n=>Math.max(0,Math.min(1,n));
