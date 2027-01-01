import {C,T,path,rect,circle,ellipse,line,title,bottom,panel,person,tree,house} from './labArt.js';
const help={
 Talk:{where:'Mental and social',line:'Talking to a trusted adult is a supportive choice.'},
 Friends:{where:'Social',line:'Time with friends can ease loneliness in this story.'},
 Rest:{where:'Physical',line:'Rest is one response to poor sleep and a headache.'},
 'Less screen':{where:'Physical and mental',line:'Shorter screen time leaves room for rest.'},
 Counsellor:{where:'Mental',line:'A counsellor is another trusted source of support.'}
};
export function wellbeing(state){
 const support=state.preset==='support';
 const choice=help[state.choice]||help.Talk;
 const mood=support?'ok':'sad';
 let art=panel(24,58,190,246)+panel(224,58,192,246)+panel(426,58,190,246);
 art+=T(119,78,'Physical',13,C.teal,'middle',700)+T(320,78,'Mental',13,C.teal,'middle',700)+T(521,78,'Social',13,C.teal,'middle',700);
 art+=person(119,150,{mood,shirt:'#3d8f8a',reach:support&&state.choice==='Rest'});
 art+=person(320,150,{mood,shirt:'#d38c30',hair:'#6b4423'});
 art+=person(470,168,{mood:support?'ok':'sad',shirt:'#5b7cba',scale:.86})+person(560,168,{shirt:'#c46b78',scale:.86,hair:'#1f1a17'});
 art+=T(119,250,support&&state.choice==='Rest'?'Reports better rest':'Reports a headache',11,C.ink);
 art+=T(119,268,'No infection is shown',10,C.muted);
 art+=T(320,250,support?'Feels less alone':'New school, lonely',11,C.ink);
 art+=T(320,268,'Feelings are not a score',10,C.muted);
 art+=T(521,250,support&&(state.choice==='Friends'||state.choice==='Talk')?'Friends nearby':'Sitting apart',11,C.ink);
 art+=T(521,268,'Social health matters too',10,C.muted);
 if(support)art+=rect(24,286,592,28,'#e7f6f2','none',8)+T(320,304,choice.line,12,C.teal,'middle',650);
 else art+=T(320,304,'Being unwell can be physical, mental, or social.',12,C.ink);
 return title('Health is more than not being sick','Fictional student. No diagnosis and no personal data.')+art+bottom(support?choice.where:'Three dimensions','Absence of disease is not the whole of health.');
}
function block(x,y,label,on){
 return rect(x,y,78,46,on?'#e7f6f2':'#f8ece4','#d5e5e6',8)+T(x+39,y+20,label,11,on?C.teal:C.ink,'middle',650)+circle(x+39,y+34,4,on?C.green:C.amber);
}
export function routine(state){
 const revised=state.preset==='revised'||state.preset==='compare';
 const busy=state.preset!=='revised';
 const meals=state.preset==='meals';
 let art='';
 if(meals){
  art+=panel(36,64,568,236);
  art+=circle(160,160,46,'#f6e2b8','#e0b15a',2)+circle(160,150,10,'#c46b4a')+ellipse(148,168,16,8,'#7dae57')+ellipse(174,164,12,7,'#e07a4a');
  art+=T(160,230,'Only one kind of food',12,C.ink);
  art+=circle(430,150,28,'#f4d7a2','#d7a85a',1.5)+circle(470,170,18,'#8fce6a','#4e9a48',1.2)+ellipse(400,186,22,10,'#f0ece4','#c8b8a0',1)+circle(445,200,8,'#7eb6e0');
  art+=T(440,230,'A varied plate',12,C.teal,'middle',700);
  art+=T(320,286,'Variety supports needs. This is not a calorie target.',12,C.ink);
 }else{
  const left=busy,right=revised;
  art+=T(170,62,left?'Rushed day':'',12,C.amber,'middle',700);
  art+=T(470,62,right?'Revised day':'',12,C.teal,'middle',700);
  const items=[['Sleep','Play'],['Meal','Meal'],['Screens','Hygiene']];
  items.forEach((pair,i)=>{
   if(left)art+=block(70,78+i*72,pair[0]==='Screens'?'Long screens':pair[0]==='Sleep'?'Little sleep':'Skipped meal',false);
   if(right)art+=block(390,78+i*72,pair[1]==='Play'?'Play':pair[1]==='Hygiene'?'Hygiene':'Meal and rest',true);
  });
  if(state.preset==='compare')art+=line(320,80,320,290,'#d5e5e6',1.4);
  art+=person(250,150,{mood:left&&!right?'sad':'ok',shirt:'#5b7cba'});
 }
 return title('Daily habits can support health',meals?'Familiar foods. No body-size rating.':'A fictional school day, not a private diary.')+art+bottom(meals?'One food group is not enough':'Rest, play, hygiene, and food each have a purpose','No weight score and no personal health record.');
}
function playground(x,clean,fix){
 let art=panel(x,70,280,210,clean?'#f3faf4':'#fbf6f1');
 art+=rect(x+16,230,248,16,'#d7e4c8','none',4);
 art+=tree(x+46,188,.8)+house(x+210,196,.7);
 art+=path(`M ${x+90} 214 Q ${x+120} 150 ${x+160} 214`,'none','#8a5a32',4);
 art+=person(x+130,176,{scale:.72,shirt:clean?'#3e8f5c':'#c46b78',mood:clean?'ok':'sad'});
 if(!clean||fix!=='Bins')art+=rect(x+40,200,16,22,'#8d98a0')+circle(x+36,214,3,'#6b7280')+circle(x+58,220,3,'#a38b62');
 else art+=rect(x+40,196,18,28,'#3e8f5c','none',3)+T(x+49,214,'Bin',8,'#fff');
 if(!clean||fix!=='Drainage')art+=ellipse(x+188,228,22,6,'#8ec7ea');
 else art+=path(`M ${x+170} 228 H ${x+214}`,'none','#7d9194',3);
 if(!clean||fix!=='Clean water')art+=path(`M ${x+78} 150 q -6 10 0 14 q 6 -2 0 -14`,'#9ad0ea','#5aa4c4',.8);
 else art+=rect(x+70,146,16,22,'#d6edf4','#6aa8bc',3)+T(x+78,160,'Tap',8,C.teal);
 if(!clean||fix!=='Less smoke')art+=path(`M ${x+230} 150 q 8 -12 0 -20 q 10 -8 2 -18`,'none','#9aa7ad',2);
 return art;
}
export function playgroundScene(state){
 const fix=state.choice||'Bins';
 const both=state.preset!=='improve';
 const cleanOnly=state.preset==='improve';
 let art='';
 if(cleanOnly)art+=playground(180,true,fix)+T(320,66,fix+' is in place',12,C.teal,'middle',700);
 else if(both&&state.preset==='compare')art+=playground(24,false,null)+playground(336,true,fix);
 else art+=playground(180,false,null)+T(320,66,'Litter, open waste, standing water, smoke',12,C.amber,'middle',700);
 const note=state.preset==='improve'?`${fix} matches one hazard`:'A cleaner look is not proof of safety';
 return title('Surroundings can affect health','Illustrative playground. Air display is not a measured index.')+art+bottom(note,'Match each hazard with a relevant improvement.');
}
const messages={
 Handwashing:'Wash hands with soap and water.',
 Vaccines:'Vaccines train the body before illness.',
 'Daily habits':'Rest, play, and varied food support health.',
 'Wise antibiotics':'Antibiotics are only for some bacterial infections, as prescribed.',
 'Clean surroundings':'Clean water, food, and surroundings reduce spread.'
};
export function campaign(state){
 const social=state.preset==='pressure';
 const lineText=messages[state.choice]||messages.Handwashing;
 let art=panel(28,62,584,240);
 if(social){
  art+=person(180,130,{shirt:'#5b7cba'});
  art+=person(360,130,{shirt:'#c46b78',reach:state.choice!=='Leave'});
  art+=rect(300,108,18,6,'#f4f4f4','#9aa7ad',2);
  const reply={Refuse:'No thanks.',Leave:'I am leaving.', 'Tell an adult':'I will tell a trusted adult.','Support a friend':'I can listen and get help.'};
  art+=panel(120,230,400,52,'#fff');
  art+=T(320,252,reply[state.choice]||reply.Refuse,14,C.teal,'middle',700);
  art+=T(320,272,'Tobacco is a health risk. No personal history is asked.',11,C.muted);
 }else{
  art+=rect(70,90,250,150,'#fff8ee','#e0c48a',10);
  art+=T(195,118,'School health card',14,C.ink,'middle',700);
  art+=T(195,140,'Fictional. No names.',11,C.muted);
  art+=T(195,168,lineText,11,C.teal);
  art+=T(195,196,'Communicable and non-communicable',11,C.ink);
  art+=T(195,214,'Ask a trusted adult for help',11,C.ink);
  art+=person(470,140,{shirt:'#3e8f5c'});
  art+=T(470,250,'Share the message kindly',12,C.ink);
 }
 return title(social?'Respond without shame':'A campaign can inform without stigma',social?'Fictional scene. Risky behaviour is not rewarded.':'Messages from this chapter, not a personal record.')+art+bottom(social?'A safe response names a source of support':'Include prevention and a respectful help-seeking line','Do not collect symptoms, records, or vaccination status.');
}
