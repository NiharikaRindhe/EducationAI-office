import {svg} from './labArt.js';
import {magnification,slides,cellDiversity,microbes} from './MicroscopeSims.js';
import {cellFunction,virusDependence,rhizobium,microalgae,oilCleanup} from './CellEnvironmentSims.js';
import {spoilage,decomposition,biogas,yeastFerment,curd} from './MicrobialProcessSims.js';
export const RENDERERS={
 'CH02-L01':magnification,'CH02-L02':slides,'CH02-L03':cellDiversity,
 'CH02-L04':cellFunction,'CH02-L05':microbes,'CH02-L06':virusDependence,
 'CH02-L07':spoilage,'CH02-L08':decomposition,'CH02-L09':biogas,'CH02-L10':yeastFerment,
 'CH02-L11':curd,'CH02-L12':rhizobium,'CH02-L13':microalgae,'CH02-L14':oilCleanup
};
export function renderScene(id,state,assets={}){return svg(RENDERERS[id](state.preset,state,assets));}
