const lesson=(num,title,idea,ids,labels,slider)=>({id:`CH12-L${String(num).padStart(2,'0')}`,num,title,idea,ids,presets:labels.map((label,i)=>({id:String(i),label})),sliders:slider?[{key:'progress',label:slider,min:0,max:3,step:1,defaultValue:0,unit:''}]:[]});
export const CH12_SIMS=[
lesson(3,'Population, Community and Ecosystem','Count individuals within a fixed sample.','S03, S04',['Quadrat A','Quadrat B','Quadrat C','Individual','Population','Community','Ecosystem']),
lesson(4,'Pond Fish–Pollinator Investigation','Fish can indirectly influence seed production.','S05',['Matched ponds','Reduced fish'],'Observation step'),
lesson(6,'Feeding Habits and Food Chains','Feeding arrows point from food to consumer.','S08, S09',['Producer','Herbivore','Carnivore','Omnivore','Decomposer','Scavenger','Grasshopper chain','Hare chain','Frogs reduced']),
lesson(7,'Trophic Pyramids and Food Web','Food webs connect multiple feeding chains.','S10, S11',['Number pyramid','Food web','Hare reduced','Shared prey']),
lesson(8,'Decomposition and Nutrient Cycling','Decomposers return materials to the environment.','S12',['Active decomposers','Reduced activity'],'Time step'),
lesson(9,'Ecological Cascades and Frog Pest Control','One change can affect several populations.','S13, S14',['Healthy pond','Plant-damaging pollution','Reduce pollution','Frogs intact','Frogs reduced','Protect frog habitat'],'Observation step'),
lesson(10,'Competition and Biological Relationships','Organisms share resources and interact.','S15, S16',['Plentiful resources','Limited resources','Different resources','Bee and flower','Orchid and tree','Tick and dog'])];
export const initialState=()=>({preset:'0',values:{progress:0}});
