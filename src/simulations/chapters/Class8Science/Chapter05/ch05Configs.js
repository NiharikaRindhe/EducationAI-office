const preset=(id,label,mode)=>({id,label,mode,animated:true,action:'Play'});
const lesson=(n,title,ids,presets)=>({id:`CH05-L${String(n).padStart(2,'0')}`,title,ids,presets,defaultPreset:presets[0].id,sliders:[]});
export const CH05_SIMS=[
 lesson(1,'Push, Pull, and Lift',['S01','S02','S03'],[
  preset('push','Push','A force from contact'),
  preset('pull','Pull','The box moves toward you'),
  preset('lift','Lift','Pulling the box up'),
  preset('slow','Slow a bicycle','Table 5.1'),
  preset('turn','Change direction','A sideways push'),
  preset('shape','Change shape','Pressing a balloon'),
  preset('rest','At rest','Forces can balance')
 ]),
 lesson(2,'Why Things Slow Down',['S04','S05'],[
  preset('right','Push right','Friction opposes the slide'),
  preset('left','Push left','The same object, the other way'),
  preset('glass','Smooth glass','Same push'),
  preset('sand','Rough sand','Same push')
 ]),
 lesson(3,'Friction We Use',['S06','S07'],[
  preset('at','Stops at A','Released from the same point P'),
  preset('before','Before A','A rougher path'),
  preset('after','Past A','A smoother path'),
  preset('grip','Grip we need','Walking and braking'),
  preset('drag','Drag we reduce','Air and water also resist')
 ]),
 lesson(4,'Floating Ring Magnets',['S08'],[
  preset('like','Like poles','The upper ring floats'),
  preset('push','Push down','You feel a push back'),
  preset('both','Reverse both','Like poles still face'),
  preset('unlike','Unlike poles','The rings come together')
 ]),
 lesson(5,'Static Charges',['S09','S10'],[
  preset('before','Before rubbing','Paper stays put'),
  preset('rubbed','After rubbing','The scale attracts paper'),
  preset('apart','Balloons apart','Like charges'),
  preset('cloth','Cloth and balloon','Unlike charges')
 ]),
 lesson(6,'An Electroscope',['S11'],[
  preset('plain','Nothing near','Leaves hang together'),
  preset('near','Charged object near','The leaves move apart'),
  preset('away','Take it away','The leaves come back')
 ]),
 lesson(7,'Gravity Pulls Down',['S12','S13'],[
  preset('up','Going up','Speed decreases'),
  preset('top','At the top','It stops for a moment'),
  preset('down','Coming down','Speed increases'),
  preset('drop','Dropped','A straight path down'),
  preset('none','No gravity','A made-up scene')
 ]),
 lesson(8,'A Spring Stretches',['S14'],[
  preset('empty','No object','The spring hangs'),
  preset('pencil','Pencil box','One object'),
  preset('tiffin','Tiffin box','Another object'),
  preset('stone','Small stone','A third object')
 ]),
 lesson(9,'Read a Spring Balance',['S15'],[
  preset('range','Range','0 to 10 N'),
  preset('mark','One small mark','1 N divided by 5'),
  preset('read','How to read','The pointer has settled'),
  preset('heavy','Too heavy','Past this balance')
 ]),
 lesson(10,'Mass and Weight',['S16'],[
  preset('earth','Earth','1 kg'),
  preset('moon','Moon','1 kg'),
  preset('mars','Mars','1 kg'),
  preset('venus','Venus','1 kg'),
  preset('jupiter','Jupiter','1 kg'),
  preset('words','kg is mass','Everyday language')
 ]),
 lesson(11,'Upthrust',['S17'],[
  preset('float','Floating','Closed empty bottle'),
  preset('push','Push it under','You feel an upward push'),
  preset('release','Let go','It comes back up'),
  preset('sink','A stone','The downward pull is greater')
 ]),
 lesson(12,'Floating and Sinking',['S18'],[
  preset('coin','A coin','It sinks'),
  preset('wood','A wooden block','It floats'),
  preset('three','Same size','Different depths'),
  preset('arch','Displaced water','Archimedes’ principle')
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
