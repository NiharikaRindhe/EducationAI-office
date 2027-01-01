import {C,T,rect,circle,line,title,bottom,panel,person,droplet} from './labArt.js';
import {DISEASES} from '../ch03Data.js';
const evidence={
 Headache:{kind:'Symptom',why:'The person reports pain. It cannot be seen directly.'},
 Tiredness:{kind:'Symptom',why:'Tiredness is a reported feeling, not a measurement.'},
 Dizziness:{kind:'Symptom',why:'Dizziness is described by the person.'},
 Rash:{kind:'Sign',why:'A rash can be observed on the skin.'},
 Swelling:{kind:'Sign',why:'Swelling can be seen or examined.'},
 'Measured fever':{kind:'Sign',why:'A thermometer reading is observed. It is not a diagnosis.'}
};
export function signs(state){
 const card=evidence[state.choice]||evidence.Headache;
 const symptom=card.kind==='Symptom';
 let art=panel(28,62,250,240)+panel(362,62,250,240);
 art+=T(153,86,'Symptoms',14,C.amber,'middle',700)+T(153,106,'What the person reports',11,C.muted);
 art+=T(487,86,'Signs',14,C.teal,'middle',700)+T(487,106,'What can be observed',11,C.muted);
 const x=symptom?78:412;
 art+=rect(x,140,170,78,symptom?'#fff6ea':'#e7f6f2','#d5e5e6',10);
 art+=T(x+85,172,state.choice||'Headache',14,C.ink,'middle',700);
 art+=T(x+85,194,card.kind,12,symptom?C.amber:C.teal,'middle',700);
 if(state.choice==='Measured fever')art+=rect(x+70,200,28,8,'#f4f4f4','#8aa',2)+circle(x+98,204,5,'#e37b78');
 art+=T(320,300,'Signs and symptoms do not name the disease',12,C.ink);
 return title('A sign is observed. A symptom is reported','Fictional health room. No diagnosis and no treatment.')+art+bottom(card.why,'Tell a trusted adult when someone feels unwell.');
}
export function classify(state){
 const name=state.choice||'Cold and flu';
 const d=DISEASES[name];
 const left=d.kind==='Communicable';
 let art=panel(24,62,200,200,left?'#e7f6f2':'#f7fbfa')+panel(416,62,200,200,left?'#f7fbfa':'#fff6ea');
 art+=T(124,86,'Communicable',13,C.teal,'middle',700)+T(124,106,'Can spread',11,C.muted);
 art+=T(516,86,'Non-communicable',13,C.amber,'middle',700)+T(516,106,'Does not spread person to person',10,C.muted);
 art+=panel(236,78,168,168,'#fff');
 art+=T(320,108,name,13,C.ink,'middle',700);
 art+=T(320,132,d.agent,12,C.teal,'middle',700);
 art+=T(320,156,d.route,12,C.ink);
 art+=T(320,186,left?'Moves to the left board':'Moves to the right board',11,C.muted);
 art+=line(left?236:404,160,left?224:416,160,C.teal,2);
 return title('Not every disease spreads','Table 3.1 examples. A card is not a diagnosis.')+art+bottom(d.note,'Sort by cause and route, not by how serious it looks.');
}
function pupil(x,y,ill,marked){
 return person(x,y,{scale:.62,mood:ill?'sad':'ok',shirt:ill?'#e07a4a':'#5b7cba',skin:marked?'#f6d0c8':'#f3c7a5'});
}
export function outbreak(state){
 const p=state.progress;
 const hands=state.preset==='hands'||state.preset==='share';
 let art=panel(20,58,600,246);
 if(hands){
  const washed=state.preset==='hands';
  const leftDots=8,rightDots=washed?Math.round(8*(1-p)):Math.round(2+6*p);
  art+=T(180,84,'Unwashed hand',12,C.amber,'middle',700);
  art+=T(470,84,washed?'Soap and water':'Shared towel',12,washed?C.teal:C.amber,'middle',700);
  art+=pathHand(170,150)+pathHand(460,150);
  for(let i=0;i<leftDots;i++)art+=circle(140+(i%4)*16,150+Math.floor(i/4)*16,4,'#7ec8e8','#4aa0c4',.6);
  for(let i=0;i<rightDots;i++)art+=circle(430+(i%4)*16,150+Math.floor(i/4)*16,4,washed?'#d5eee8':'#e7b15a','#4aa0c4',.6);
  art+=rect(250,210,140,18,'#e7d3b0','none',4)+T(320,248,'Desk',11,C.muted);
  art+=T(320,286,washed?'Markers are removed in this model':'Markers move to the next person',12,C.ink);
 }else{
  const home=state.preset==='home';
  const cover=state.preset==='cover';
  const reach=home?0:cover?1:3;
  const xs=[80,180,280,400,500,580];
  xs.forEach((x,i)=>{
   const ill=i===2&&!home;
   const marked=!home&&i!==2&&Math.abs(i-2)<=reach&&p>0.15*(Math.abs(i-2));
   art+=pupil(x,130,ill,marked||ill);
   if(ill&&p>0.05)art+=droplet(x+18,118,'#9fd0ea')+(cover?'':droplet(x+30,124));
  });
  if(home)art+=person(120,210,{scale:.7,mood:'sad',shirt:'#e07a4a'})+T(120,280,'Resting at home',11,C.teal);
  art+=T(320,292,home?'Staying home lowers classroom contacts':cover?'Covering a cough shortens the air route':'Markers show a model, not a real outbreak',12,C.ink);
 }
 return title(hands?'Handwashing interrupts a contact route':'Infections can spread in more than one way','Illustrative markers. Not a measured germ count or a forecast.')+art+bottom(state.preset==='share'?'A shared towel can carry markers':'No single action guarantees zero spread','Be considerate. Do not blame a classmate.');
}
function pathHand(x,y){
 return `<g transform="translate(${x} ${y})"><path d="M -28 10 Q -34 -20 -10 -28 Q 0 -36 8 -20 Q 14 -34 24 -24 Q 34 -8 26 16 Q 10 34 -16 28 Z" fill="#f3c7a5" stroke="#d7a57c" stroke-width="1.4"/></g>`;
}
