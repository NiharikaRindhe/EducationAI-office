import {createElement} from 'react';
import {renderScene} from './renderScene.js';
import {C8_PHOTOS} from '../../shared/scenePhotos.js';
export function LabCanvas({lessonId,state}){
 return createElement('div',{className:'science-lab-canvas',dangerouslySetInnerHTML:{__html:renderScene(lessonId,state,C8_PHOTOS)}});
}
