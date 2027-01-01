const preset=(id,label,mode,extra={})=>({id,label,mode,...extra});
const lesson=(n,title,ids,presets)=>({id:`CH02-L${String(n).padStart(2,'0')}`,title,ids,presets,defaultPreset:presets[0].id,sliders:[]});
const choices=(list,initialChoice=list[0])=>({choices:list,initialChoice});
const steps=list=>({steps:list});
const run={animated:true};
const inspect={action:'Magnify'};
export const CH02_SIMS=[
 lesson(1,'From Naked Eye to Microscope',['S01'],[
  preset('letters','Letters','Compare apparent size',choices(['Naked eye','Water-filled flask','Magnifier'],'Water-filled flask')),
  preset('ant','Ant','View visible detail',choices(['Naked eye','Magnifier'],'Magnifier')),
  preset('cork','Cork cells','Prepared cork • microscope',{...choices(['Naked eye','Low power','High power'],'Low power'),focus:true})
 ]),
 lesson(2,'Virtual Slide Preparation',['S02','S03'],[
  preset('onion','Onion peel','Activity 2.2',steps(['Thin inner peel','Safranin stain','Rinse','Transfer flat peel','Add glycerin','Lower coverslip','Blot excess','Observe'])),
  preset('cheek','Cheek cells','Activity 2.3',steps(['Virtual sample','Spread on slide','Methylene blue','Add glycerin','Lower coverslip','Blot excess','Observe'])),
  preset('compare','Compare slides','Onion versus cheek',{action:'Show structure labels'})
 ]),
 lesson(3,'Cell Structure and Cell Diversity',['S04','S19'],[
  preset('plant','Green plant cell','Explore cell parts',choices(['Cell wall','Cell membrane','Cytoplasm','Nucleus','Vacuole','Chloroplast','Mitochondrion'])),
  preset('animal','Animal cell','Explore cell parts',choices(['Cell membrane','Cytoplasm','Nucleus','Vacuole','Mitochondrion'])),
  preset('buildPlant','Build plant cell','Assemble a representative cell',steps(['Membrane and cytoplasm','Nucleus','Cell wall','Large vacuole','Chloroplasts','Mitochondria'])),
  preset('buildAnimal','Build animal cell','Assemble a representative cell',steps(['Membrane and cytoplasm','Nucleus','Small vacuole','Mitochondria'])),
  preset('bacteria','Bacterium','Inspect nucleoid',choices(['Nucleoid','Cell wall','Cell membrane','Cytoplasm'])),
  preset('number','Cell number','Unicellular and multicellular',choices(['Yeast / mould','Amoeba / animal','Bacterium / plant'])),
  preset('shared','Structure comparison','Shared and distinct structures')
 ]),
 lesson(4,'Cell Shape, Function and Organisation',['S05','S06'],[
  preset('cheek','Cheek lining','Protective layer',run),
  preset('muscle','Muscle cells','Movement in food pipe',run),
  preset('nerve','Nerve cell','Transmit a signal',run),
  preset('xylem','Plant tubes','Water conduction',run),
  preset('hierarchy','Cell to organism','Levels of organisation',steps(['Cell','Tissue','Organ','Organ system','Organism'])),
  preset('division','Cell division','Conceptual cell multiplication',run)
 ]),
 lesson(5,'Pond and Soil Microorganisms',['S07','S08','S09'],[
  preset('pond','Pond water','Activity 2.4',steps(['Virtual pond sample','Place a drop','Lower coverslip','Focus','Observe field'])),
  preset('soil','Soil suspension','Activity 2.5',steps(['Soil and water','Stir','Let settle','Sample upper liquid','Prepare slide','Observe field'])),
  preset('protozoa','Protozoa','Compare movement',{...choices(['Amoeba','Paramecium']),...run}),
  preset('algae','Algae','Green microbial forms',{...choices(['Chlamydomonas','Spirogyra','Diatom']),...inspect}),
  preset('fungi','Fungi','Yeast and mould',{...choices(['Yeast','Bread mould']),...inspect}),
  preset('bacteria','Bacteria','Different bacterial shapes',{...choices(['Rod','Sphere','Spiral']),...inspect}),
  preset('groups','Group comparison','Observed characteristics')
 ]),
 lesson(6,'Viruses and Host Dependence',['S10'],[
  preset('compare','Virus vs bacterium','Acellular versus cellular'),
  preset('host','Host dependence','Conceptual multiplication',run),
  preset('compatibility','Compatible host','Host specificity',choices(['Compatible host','Incompatible host']))
 ]),
 lesson(8,'Decomposition and Composting',['S12'],[
  preset('prepare','Prepare compost sample','Activity 2.7',steps(['Soil in container','Add peels','Cover with soil','Observe after weeks'])),
  preset('decompose','Decomposition','2–3 week observation interval',run),
  preset('leaves','Compare pits','With and without dry leaves',run),
  preset('recycle','Nutrient recycling','Microbial breakdown and soil',run)
 ]),
 lesson(10,'Yeast Fermentation and Carbon Dioxide',['S14','S15'],[
  preset('prepare','Prepare dough','Activity 2.8',steps(['Equal flour and sugar','Yeast in A only','Warm water in both','Cover both','Observe after resting'])),
  preset('rise','Dough rise','Yeast versus no added yeast',run),
  preset('balloon','Balloon experiment','Gas release comparison',run),
  preset('limewater','Limewater test','Evidence of carbon dioxide',run)
 ]),
 lesson(11,'Milk to Curd Fermentation',['S16'],[
  preset('temperature','Warm vs cool','Activity 2.9 • equal starter',run),
  preset('starter','Starter vs none','Equal conditions otherwise',run),
  preset('micro','Inside curd','Lactic acid formation',run)
 ]),
 lesson(12,'Rhizobium and Soil Fertility',['S17'],[
  preset('nodules','Root nodules','Cowpea root inspection',{action:'Zoom into nodule'}),
  preset('nitrogen','Nitrogen fixation','Atmospheric nitrogen to usable forms',run),
  preset('fields','Compare crops','Legume and non-legume',choices(['Compatible bacteria','No compatible bacteria'])),
  preset('rotation','Crop rotation','Qualitative nitrogen contribution',steps(['Legume crop','Residues return','Next crop']))
 ])
];
export function activePreset(lesson,state){return lesson.presets.find(p=>p.id===state.preset)||lesson.presets[0];}
export function initialState(lesson,id=lesson.defaultPreset){const p=lesson.presets.find(a=>a.id===id)||lesson.presets[0];return {preset:p.id,choice:p.initialChoice||'',progress:0,step:0,revealed:false};}
export function choose(lesson,state,choice){const p=activePreset(lesson,state);return p.choices?.includes(choice)?{...state,choice,progress:0,step:0,revealed:false}:state;}
export function advanceStep(lesson,state){const p=activePreset(lesson,state);return p.steps?.length?{...state,step:(state.step+1)%p.steps.length,revealed:false}:state;}
export const clamp01=n=>Math.max(0,Math.min(1,n));
