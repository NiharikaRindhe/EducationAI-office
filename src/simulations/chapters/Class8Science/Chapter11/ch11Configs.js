const lesson = (num,title,idea,ids,labels,slider) => ({id:`CH11-L${String(num).padStart(2,'0')}`,num,title,idea,ids,presets:labels.map((label,i)=>({id:String(i),label})),sliders:slider?[{key:'progress',label:slider[0],min:0,max:slider[1],step:slider[2],defaultValue:0,unit:slider[3]||''}]:[]});
export const CH11_SIMS=[
lesson(1,'Moon Observation and Phase Explorer','The Moon stays spherical; its visible bright portion changes.','S01, S04',['Phase diary','Phase comparison'],['Days after full Moon',29.5,0.25,'d']),
lesson(2,'Earth–Moon–Sun Phase Laboratory','Half the Moon is lit by sunlight. We see different portions.','S02, S03',['Ball and lamp','Space orbit'],['Orbital position',8,1]),
lesson(3,'Moon Location and Moonrise Timing','The Moon moves eastward, so its return to the same sky position takes longer.','S05, S06',['Full Moon','Waxing crescent','Waning crescent','Waxing half','Waning half','Waxing gibbous','Moonrise delay','Frozen Moon'],['Local solar time / model step',24,1,'h']),
lesson(4,'Moon Phases and Eclipses','Eclipses require shadow alignment, not just a new or full Moon.','S07',['Ordinary full Moon','Lunar eclipse','Ordinary new Moon','Solar eclipse']),
lesson(5,'Solar Day and Natural Time Cycles','A day, month and year come from different repeating events.','S08, S09',['Shadow stick','Natural cycles'],['Elapsed model step',100,1,'%']),
lesson(6,'Lunar and Luni-solar Calendars','An extra lunar month can reduce the seasonal mismatch.','S10, S13',['Lunar calendar','Add extra month','Amant','Purnimant'],['Years elapsed',6,1,'yr']),
lesson(7,'Gregorian and Indian National Calendars','Leap days keep solar calendars close to the seasonal year.','S11, S14',['2025 ordinary','2024 leap','1900 ordinary','2000 leap','2100 ordinary','400-year comparison','National Calendar 2025','National Calendar 2024'],['Month / comparison step',11,1]),
lesson(8,'Sunrise Direction and Seasonal Sky','Sunrise shifts north and south of east through the year.','S12',['Annual horizon'],['Month',11,1]),
lesson(10,'Artificial Satellites and Missions','Satellites reflect sunlight and serve different purposes.','S17, S18',['Twilight pass','800 km orbit','400 km orbit','Mapping · Cartosat','Astronomy · AstroSat','Weather','Navigation','Communication'],['Model progress',100,1,'%']),
lesson(12,'Moon and Tides','The Moon and Sun contribute to repeating tidal patterns.','S20',['New Moon','Full Moon','Quarter Moon'],['Elapsed hours',50,0.5,'h'])];
export const initialState=()=>({preset:'0',values:{progress:0}});
