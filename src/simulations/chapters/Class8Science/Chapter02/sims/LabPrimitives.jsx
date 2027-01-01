import {createElement} from 'react';
import {renderScene} from './renderScene.js';
import digestiveSystem from '../assets/digestive-system.webp';
import {C8_PHOTOS} from '../../shared/scenePhotos.js';
const ASSETS={digestive:digestiveSystem,...C8_PHOTOS};
export function LabCanvas({lessonId,state}){
 return createElement('div',{className:'science-lab-canvas',dangerouslySetInnerHTML:{__html:renderScene(lessonId,state,ASSETS)}});
}
