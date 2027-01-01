// Textbook Table 3.1 and the printed page 44 dengue exercise. Not a diagnostic list.
export const DISEASES={
 'Cold and flu':{kind:'Communicable',agent:'Virus',route:'Air',note:'Spreads through the air. Cover coughs and wash hands.'},
 Chickenpox:{kind:'Communicable',agent:'Virus',route:'Air and contact',note:'Isolation, covering coughs, and vaccination are listed preventions.'},
 Measles:{kind:'Communicable',agent:'Virus',route:'Air',note:'Isolation, hygiene, and vaccination are listed preventions.'},
 'Hepatitis A':{kind:'Communicable',agent:'Virus',route:'Food and water',note:'Boiled drinking water and vaccination are listed preventions.'},
 Cholera:{kind:'Communicable',agent:'Bacteria',route:'Food and water',note:'Hygiene, cooked food, and boiled water interrupt this route.'},
 Typhoid:{kind:'Communicable',agent:'Bacteria',route:'Food and water',note:'The same food and water habits help. Clear water can still be unsafe.'},
 Ascariasis:{kind:'Communicable',agent:'Worm',route:'Food and water',note:'Roundworms spread through contaminated food, water, or soil.'},
 Malaria:{kind:'Communicable',agent:'Protozoa',route:'Mosquito',note:'Nets, repellents, clothing, and breeding control are listed.'},
 Dengue:{kind:'Communicable',agent:'Virus',route:'Mosquito',note:'Bite protection and removing standing water are different actions.'},
 Diabetes:{kind:'Non-communicable',agent:'Not a germ',route:'Does not spread',note:'Several factors can be involved. Illness is not a personal failing.'},
 Asthma:{kind:'Non-communicable',agent:'Not a germ',route:'Does not spread',note:'Asthma does not pass from one person to another like flu.'}
};
export const DENGUE=[
 ['Jan',10],['Feb',12],['Mar',15],['Apr',18],['May',22],['Jun',40],
 ['Jul',65],['Aug',65],['Sep',65],['Oct',30],['Nov',30],['Dec',20]
];
export const NUTRIENTS={
 Scurvy:{nutrient:'Vitamin C',note:'An earlier-grade example. A lack of a nutrient can cause a deficiency disease.'},
 Anaemia:{nutrient:'Iron, one cause',note:'Not every anaemia comes from diet. This is one textbook example, not a diagnosis.'},
 Goitre:{nutrient:'Iodine, one cause',note:'Not every goitre comes from diet. This is one textbook example, not a diagnosis.'}
};
