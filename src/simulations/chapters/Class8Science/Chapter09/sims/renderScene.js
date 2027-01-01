import {svg} from './labArt.js';
import {solution,saturate,temperature,gases} from './SolutionSims.js';
import {density,balanceLab,cylinderLab,volumeLab} from './MeasureSims.js';
import {heat,ice,floater,saltStory} from './FloatSims.js';
const RENDERERS={
 'CH09-L01':solution,'CH09-L02':saturate,'CH09-L03':temperature,'CH09-L04':gases,
 'CH09-L05':density,'CH09-L06':balanceLab,'CH09-L07':cylinderLab,'CH09-L08':volumeLab,
 'CH09-L09':heat,'CH09-L10':ice,'CH09-L11':floater,'CH09-L12':saltStory
};
export function renderScene(id,state){return svg(RENDERERS[id](state));}
