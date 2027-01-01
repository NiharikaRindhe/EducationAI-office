const preset=(id,label,mode)=>({id,label,mode,animated:true,action:'Play'});
const lesson=(n,title,ids,presets)=>({id:`CH07-L${String(n).padStart(2,'0')}`,title,ids,presets,defaultPreset:presets[0].id,sliders:[]});
export const CH07_SIMS=[
 lesson(1,'Constituent Particles',['S01','S02'],[
  preset('stick','Chalk stick','Activity 7.1'),
  preset('pieces','Two pieces','Still chalk'),
  preset('powder','Fine powder','A physical change'),
  preset('zoom','A speck','Constituent particles'),
  preset('sugar','Two teaspoons','Activity 7.2'),
  preset('sweet','After stirring','Sugar is still there'),
  preset('chair','The chair','Question 3'),
  preset('kanad','Parmanu','Acharya Kanad')
 ]),
 lesson(2,'Three States of Matter',['S03','S04','S12'],[
  preset('solid','A solid','Fixed positions'),
  preset('liquid','A liquid','Move past each other'),
  preset('gas','A gas','All the space'),
  preset('six','Six solids','Activity 7.3'),
  preset('salt','Rock salt','Still a solid'),
  preset('foil','Aluminium foil','Question 7'),
  preset('glycerin','Glycerin','Question 7'),
  preset('methane','Methane','Question 7')
 ]),
 lesson(3,'Melting and Water',['S05','S07'],[
  preset('three','Ice, water, vapour','Question 6'),
  preset('melt','Ice melts','0 °C'),
  preset('table','The table','Table 7.1'),
  preset('vapour','Water vapour','Particles move apart')
 ]),
 lesson(4,'Liquid Shape and Volume',['S06'],[
  preset('a','Container A','200 mL'),
  preset('b','Into B','Same volume'),
  preset('c','Into C','Same volume'),
  preset('stick','Walls wet','A little less'),
  preset('finger','A finger','Through water'),
  preset('milk','Spilled milk','Question 5')
 ]),
 lesson(5,'Evaporation and Boiling',['S08'],[
  preset('surface','Evaporation','Surface only'),
  preset('boil','Boiling','Also inside'),
  preset('puddle','A puddle','Any temperature')
 ]),
 lesson(6,'Gases Spread',['S09','S15'],[
  preset('plate','Glass plate','Activity 7.5'),
  preset('both','Both jars','No fixed volume'),
  preset('smoke','Smoke specks','Not the gas'),
  preset('iodine','Iodine vapour','A closed jar'),
  preset('near','Near the stick','Activity 7.9'),
  preset('room','Whole room','Fragrance spreads'),
  preset('smell','Not a smell','Question 2')
 ]),
 lesson(7,'Syringe Compression',['S10'],[
  preset('air','Push the air','Activity 7.6'),
  preset('back','It springs back','Particles spread'),
  preset('water','Water','Practically incompressible'),
  preset('open','Thumb off','Air escapes')
 ]),
 lesson(8,'Spaces in Water',['S11'],[
  preset('markA','Level A','About half full'),
  preset('markB','Level B','Sugar added'),
  preset('markC','Level C','After dissolving'),
  preset('sand','Sand','Does not dissolve'),
  preset('gaps','In the spaces','Fig. 7.11')
 ]),
 lesson(9,'Colour in Water',['S13','S14'],[
  preset('streaks','Pink streaks','Activity 7.8'),
  preset('pink','Even pink','The whole glass'),
  preset('three','Hot and cold','Think like a scientist'),
  preset('held','Sand grains','Held too strongly')
 ]),
 lesson(10,'Air in Hot Water',['S16'],[
  preset('before','On the bottle','Page 115 project'),
  preset('hot','Hot water','The balloon grows'),
  preset('count','Same air','No air added')
 ]),
 lesson(11,'Soap and Oil',['S17'],[
  preset('alone','Water only','Oil stays'),
  preset('ends','Two ends','Fig. 7.15'),
  preset('around','Around the oil','Soap gathers'),
  preset('rinse','Rinse','Oil is carried away')
 ]),
 lesson(12,'Matter Around Us',['S18'],[
  preset('wax','Candle wax','Question 8'),
  preset('rice','Rice grains','Question 10'),
  preset('flour','Rice flour','Still a solid'),
  preset('air','Air has mass','An inflated balloon'),
  preset('molecule','A water molecule','Page 115')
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
