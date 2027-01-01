const preset=(id,label,mode)=>({id,label,mode,animated:true,action:'Play'});
const lesson=(n,title,ids,presets)=>({id:`CH08-L${String(n).padStart(2,'0')}`,title,ids,presets,defaultPreset:presets[0].id,sliders:[]});
export const CH08_SIMS=[
 lesson(1,'What Is Matter?',['S01'],[
  preset('ball','A ball','Has mass and space'),
  preset('air','Air','Invisible matter'),
  preset('water','Water','Matter'),
  preset('light','Light','Not matter'),
  preset('heat','Heat','Not matter'),
  preset('thought','A thought','Not matter')
 ]),
 lesson(2,'Mixtures',['S02','S03'],[
  preset('salad','Sprout salad','Non-uniform'),
  preset('sugar','Sugar water','Uniform'),
  preset('more','More sugar','Still a mixture'),
  preset('oil','Oil and water','Non-uniform'),
  preset('sand','Sand and water','Non-uniform'),
  preset('sea','Seawater','Uniform')
 ]),
 lesson(3,'Air',['S04','S05','S06'],[
  preset('gases','The gases','About 78% nitrogen'),
  preset('lime','Lime water','Activity 8.1'),
  preset('dust','Dust','Activity 8.2'),
  preset('place','Two places','Dust can differ'),
  preset('drops','Cool glass','Water vapour')
 ]),
 lesson(4,'Pure Substances',['S07','S08'],[
  preset('packet','On a packet','Everyday pure'),
  preset('science','In science','One kind of particle'),
  preset('sugar','Sugar','A pure substance'),
  preset('milk','Milk','A mixture'),
  preset('salt','Dissolved salt','Evaporation'),
  preset('ice','Ice and water','Same substance')
 ]),
 lesson(5,'Splitting Water',['S09'],[
  preset('tubes','Two tubes','Activity 8.3'),
  preset('uneven','The volumes','Not the same'),
  preset('pop','A pop','Hydrogen'),
  preset('bright','A brighter flame','Oxygen'),
  preset('word','The change','Water gives two gases')
 ]),
 lesson(6,'Elements',['S10','S11'],[
  preset('hydrogen','Hydrogen','Two atoms'),
  preset('oxygen','Oxygen','Two atoms'),
  preset('metals','Metals','Gold to aluminium'),
  preset('nonmetals','Non-metals','Carbon to oxygen'),
  preset('count','How many','118 elements'),
  preset('phone','A phone','More than 45 elements')
 ]),
 lesson(7,'Compounds',['S12'],[
  preset('water','Water','2 to 1'),
  preset('salt','Common salt','1 to 1'),
  preset('apart','Can we separate?','Physical methods'),
  preset('fire','Three properties','Question 3'),
  preset('both','Element or compound','Question 8'),
  preset('oxides','Two oxides','Question 5')
 ]),
 lesson(8,'Heating Sugar',['S13'],[
  preset('brown','It browns','Activity 8.4'),
  preset('char','It chars','Carbon left'),
  preset('drops','Water drops','From the sugar'),
  preset('parts','Carbon, hydrogen, oxygen','A compound')
 ]),
 lesson(9,'Iron and Sulfur',['S14','S15'],[
  preset('piles','5.6 g and 3.2 g','Activity 8.5'),
  preset('sampleA','Sample A','A mixture'),
  preset('sampleB','Sample B','Iron sulfide'),
  preset('gasA','Gas from A','Hydrogen'),
  preset('gasB','Gas from B','Do not smell')
 ]),
 lesson(10,'Alloys',['S16'],[
  preset('steel','Stainless steel','Uniform mixture'),
  preset('brass','Brass','Copper and zinc'),
  preset('bronze','Bronze','4 and 1'),
  preset('build','Buildings','Mixtures'),
  preset('light','So light','Carbon aerogel')
 ]),
 lesson(11,'Minerals and Rocks',['S17'],[
  preset('rock','A rock','A mixture'),
  preset('gold','Gold','Mineral and metal'),
  preset('named','Five minerals','Mostly compounds'),
  preset('uses','Cement and talc','From minerals'),
  preset('match','Which row?','Question 4')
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
