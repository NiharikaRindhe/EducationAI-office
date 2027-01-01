import {createElement} from 'react';
import {renderScene} from './renderScene.js';
export function LabCanvas({lessonId,state}){
 return createElement('div',{className:'science-lab-canvas',dangerouslySetInnerHTML:{__html:renderScene(lessonId,state)}});
}
