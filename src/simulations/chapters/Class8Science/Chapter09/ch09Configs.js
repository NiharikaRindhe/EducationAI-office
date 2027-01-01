const preset=(id,label,mode)=>({id,label,mode,animated:true,action:'Play'});
const lesson=(n,title,ids,presets)=>({id:`CH09-L${String(n).padStart(2,'0')}`,title,ids,presets,defaultPreset:presets[0].id,sliders:[]});
export const CH09_SIMS=[
 lesson(1,'Solute, Solvent, Solution',['S01'],[
  preset('sugar','Sugar','Solute and solvent'),
  preset('even','Even sips','Sugar and salt'),
  preset('sand','Sand','Not a solution'),
  preset('saw','Sawdust','Floats'),
  preset('syrup','Chashni','Sugar is the solute'),
  preset('liquids','Two liquids','Smaller amount')
 ]),
 lesson(2,'Saturation and Concentration',['S02','S03'],[
  preset('one','One spoon','Unsaturated'),
  preset('full','More spoons','Saturated'),
  preset('more','More water','Greater capacity'),
  preset('spoons','2 or 4 spoons','More concentrated'),
  preset('dilute','Add water','More dilute')
 ]),
 lesson(3,'Temperature and Solvents',['S04','S05'],[
  preset('t20','20 °C','Some left'),
  preset('t50','50 °C','It dissolves'),
  preset('t70','70 °C','Still more'),
  preset('water','Water','Salt dissolves'),
  preset('oil','Oil','Salt stays'),
  preset('vinegar','Vinegar','Compare')
 ]),
 lesson(4,'Dissolved Gases',['S06'],[
  preset('cold','Cold water','More oxygen'),
  preset('warm','Warm water','Less oxygen'),
  preset('life','Aquatic life','A small amount'),
  preset('even','Evenly mixed','A uniform mixture'),
  preset('false','Hot or cold?','Statement 1')
 ]),
 lesson(5,'Density and Floating',['S07','S08','S09'],[
  preset('pair','Wood and iron','Same size'),
  preset('oil','Oil on water','Water is denser'),
  preset('rice','Rice and husk','Float and sink'),
  preset('metal','Aluminium','2.7 g/cm³'),
  preset('packet','910 g','1 litre of oil'),
  preset('shape','Shape','Density stays')
 ]),
 lesson(6,'Balance and Tare',['S10'],[
  preset('zero','Zero','Switch on'),
  preset('glass','Watch glass','It has mass'),
  preset('tare','Tare','Back to zero'),
  preset('stone','16.400 g','The stone'),
  preset('liquid','A liquid','Use a beaker'),
  preset('units','Mass or weight','g, kg, or N')
 ]),
 lesson(7,'Measuring Cylinder',['S11','S12'],[
  preset('mark','1 mL','100 mL cylinder'),
  preset('pick','70 mL','Best cylinder'),
  preset('sizes','The sizes','Smallest division'),
  preset('eye','Eye level','50 mL'),
  preset('colour','Coloured','Top of the curve'),
  preset('bottle','2 litres','500 mL poured')
 ]),
 lesson(8,'Volume and Density',['S13','S14','S15'],[
  preset('book','Notebook','900 cm³'),
  preset('rise','The rise','50 to 55 mL'),
  preset('stone','3.28','Mass and volume'),
  preset('art','The sculpture','2.5 g/cm³'),
  preset('clay','Clay','2 g/cm³'),
  preset('iron','Iron','About 76 cm³'),
  preset('which','Which is denser?','10, 5, and 4')
 ]),
 lesson(9,'Heat, Pressure, Density',['S16','S17'],[
  preset('heat','Heating','Volume rises'),
  preset('bath','About 70 °C','The level rises'),
  preset('air','Hot air','It moves up'),
  preset('gas','A gas','Pressure packs it'),
  preset('condensed','Liquid and solid','A small effect'),
  preset('earth','Earth’s layers','No numbers')
 ]),
 lesson(10,'Why Ice Floats',['S18'],[
  preset('four','4 °C','Highest density'),
  preset('freeze','Ice forms','More space'),
  preset('float','It floats','Lighter than water'),
  preset('lake','A lake','Ice on top')
 ]),
 lesson(11,'Egg, Orange, and Raft',['S19'],[
  preset('egg','The egg','It sinks'),
  preset('salt','Dissolved salt','The egg can float'),
  preset('whole','Unpeeled','The orange floats'),
  preset('peeled','Peeled','The orange sinks'),
  preset('raft','Bamboo raft','Hollow and light')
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
