import {createElement as h} from 'react';
export default function ParamDock({lesson,preset,state,running,onPreset,onChoice,onRun,onReveal,onStep}){
 const pill=(id,label,active,fn)=>h('button',{key:id,type:'button',className:'science-pill'+(active?' active':''),onClick:fn,'aria-pressed':active},label);
 const showReveal=!preset.animated&&(preset.action||(preset.focus&&state.choice!=='Naked eye'?'Focus microscope':null));
 const secondary=preset.choices||preset.animated||showReveal||preset.steps;
 return h('div',{className:'science-dock-inner'},
  h('div',{className:'science-presets','aria-label':'Experiment mode'},...lesson.presets.map(p=>pill(p.id,p.label,p.id===state.preset,()=>onPreset(p.id)))),
  secondary&&h('div',{className:'science-secondary'},
   preset.choices&&h('div',{className:'science-choices','aria-label':'Condition'},...preset.choices.map(c=>pill(c,c,state.choice===c,()=>onChoice(c)))),
   preset.animated&&h('button',{className:'science-primary',type:'button',onClick:onRun},running?'Pause':state.progress>=1?'Repeat':state.progress>0?'Resume':preset.action||'Run'),
   showReveal&&h('button',{className:'science-primary',type:'button',onClick:onReveal},state.revealed?'Reset view':showReveal),
   preset.steps&&h('button',{className:'science-primary',type:'button',onClick:onStep},state.step===preset.steps.length-1?'Repeat steps':'Next: '+preset.steps[state.step+1])
  )
 );
}
