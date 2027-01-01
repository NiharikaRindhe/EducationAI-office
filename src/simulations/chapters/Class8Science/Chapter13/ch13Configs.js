const lesson=(num,title,ids,labels,step=false)=>({id:`CH13-L${String(num).padStart(2,'0')}`,num,title,idea:title,ids,presets:labels.map((label,i)=>({id:String(i),label})),sliders:step?[{key:'progress',label:'Observation stage',min:0,max:3,step:1,defaultValue:0,unit:''}]:[]});
export const CH13_SIMS=[
lesson(1,'Earth and Solar System Explorer','S01,S02',['Earth layers','Crust inset','Planet order','Mercury and Venus']),
lesson(2,'Habitable Zone, Gravity and Atmosphere','S03,S05',['Closer orbit','Earth-like orbit','Farther orbit','Half-radius planet','Earth-radius planet']),
lesson(3,'Greenhouse Effect Laboratory','S04',['No infrared absorption','Atmospheric warming','Stronger absorption','Plant greenhouse']),
lesson(4,'Ozone and Magnetic Shield Explorer','S06,S07',['Ozone present','Reduced ozone','Magnetic field present','Reduced magnetic field']),
lesson(6,'Earth Spheres and Life-Support Cycles','S09,S10',['Four spheres','Daylight','Night','Limited water']),
lesson(9,'Genes, Gametes and Variation','S15',['Gametes','Offspring AA','Offspring Aa','Offspring aA','Offspring aa','Asexual offspring']),
lesson(10,'Flower Reproduction and Seed Dispersal','S16,S17',['Insect pollination','Wind pollination','Bird dispersal','Wind dispersal','Water dispersal','Moist seed','Dry seed'],true),
lesson(12,'Climate Change and Triple Planetary Crisis','S20,S21',['Higher emissions','Lower emissions','Pollution','Habitat loss','Combined actions'])];
export const initialState=()=>({preset:'0',values:{progress:0}});
