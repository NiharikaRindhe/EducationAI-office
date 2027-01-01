const preset=(id,label,mode)=>({id,label,mode});
const lesson=(n,title,ids,presets)=>({id:`CH04-L${String(n).padStart(2,'0')}`,title,ids,presets,defaultPreset:presets[0].id,sliders:[]});
export const CH04_SIMS=[
 lesson(1,'Magnetic Effect of a Current',['S01','S02'],[
  preset('off','Switch off','No current in the wire'),
  preset('on','Switch on','Current flows'),
  preset('reverse','Reverse the cell','Current flows the other way'),
  preset('far','Move the compass','Same current, compass farther from the wire')
 ]),
 lesson(2,'Build an Electromagnet',['S03','S04'],[
  preset('off','Switch off','Coil around an iron nail'),
  preset('nail','Iron nail on','Current through the coil'),
  preset('air','Air core','Same coil, no iron inside'),
  preset('iron','Iron core','Same coil, iron inside')
 ]),
 lesson(3,'Poles of an Electromagnet',['S05','S06'],[
  preset('endA','End A','Which compass tip is attracted?'),
  preset('endB','End B','The other end'),
  preset('reverse','Reverse the current','Same coil, opposite current')
 ]),
 lesson(4,'Make It Stronger',['S07'],[
  preset('one','1 cell','A small current'),
  preset('four','4 cells','A larger current'),
  preset('few','Few turns','Same cells'),
  preset('many','Many turns','Same cells, more turns')
 ]),
 lesson(5,'Lifting Electromagnet',['S08','S09'],[
  preset('on','Current on','Iron and steel can be lifted'),
  preset('off','Current off','The magnet is temporary'),
  preset('warm','Coil still warm','Current has stopped')
 ]),
 lesson(6,'Heating Effect of Current',['S10'],[
  preset('off','Before','Nichrome wire, switch off'),
  preset('on','Switch on','Current in the nichrome wire'),
  preset('two','2 cells','Same wire, a larger current'),
  preset('cool','Just after off','Current has stopped')
 ]),
 lesson(7,'Compare the Wires',['S11'],[
  preset('nichrome','Nichrome','Same current'),
  preset('copper','Copper','Same current'),
  preset('thick','Thicker nichrome','Same current and length'),
  preset('long','Longer nichrome','Same current and thickness')
 ]),
 lesson(8,'Heating and Safety',['S12','S13'],[
  preset('iron','Electric iron','Heating element'),
  preset('kettle','Kettle','Heating element'),
  preset('heater','Room heater','Heating element'),
  preset('safe','Too much current','A safety device opens')
 ]),
 lesson(9,'Cells and a Lemon Battery',['S14','S15'],[
  preset('voltaic','Two different metals','A Voltaic cell'),
  preset('same','Same metal twice','No useful cell'),
  preset('lemon','Lemon battery','Copper and iron, five lemons'),
  preset('flip','LED turned around','Same lemons'),
  preset('water','Pure water','Poor electrolyte')
 ]),
 lesson(10,'Inside a Dry Cell',['S16'],[
  preset('out','Outside','A single-use dry cell'),
  preset('in','Inside','Zinc, paste, and carbon')
 ]),
 lesson(12,'Earth Is a Magnet',['S18'],[
  preset('off','Circuit off','Compass with no nearby current'),
  preset('on','Wire switched on','Earth’s field is still there')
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
