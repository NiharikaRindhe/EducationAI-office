import {svg} from './labArt.js';
import {puri,fairPlant,risingDough} from './KitchenPlantSims.js';
import {sandStars,diversity,climate} from './ObservationSims.js';
import {instruments,experiment} from './ExperimentSims.js';
export const RENDERERS={
 'CH01-L01':puri,'CH01-L02':fairPlant,'CH01-L03':risingDough,
 'CH01-L04':sandStars,'CH01-L05':diversity,'CH01-L06':climate,
 'CH01-L07':instruments,'CH01-L08':experiment
};
export function renderScene(id,state){return svg(RENDERERS[id](state.preset,state));}
