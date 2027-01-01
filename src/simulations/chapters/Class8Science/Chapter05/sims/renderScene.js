import {svg} from './labArt.js';
import {move,friction,everyday} from './ForceSims.js';
import {magnets,charge,scope,gravity} from './FieldSims.js';
import {stretch,scale,worlds,upthrust,floaters} from './MeasureSims.js';
const RENDERERS={
 'CH05-L01':move,'CH05-L02':friction,'CH05-L03':everyday,'CH05-L04':magnets,
 'CH05-L05':charge,'CH05-L06':scope,'CH05-L07':gravity,'CH05-L08':stretch,
 'CH05-L09':scale,'CH05-L10':worlds,'CH05-L11':upthrust,'CH05-L12':floaters
};
export function renderScene(id,state){return svg(RENDERERS[id](state));}
