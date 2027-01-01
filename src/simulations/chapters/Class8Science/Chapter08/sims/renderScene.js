import {svg} from './labArt.js';
import {matter,mixtures,air,pure} from './MixSims.js';
import {split,elements,compounds,sugar} from './ElementSims.js';
import {iron,alloys,rocks,craft} from './UseSims.js';
const RENDERERS={
 'CH08-L01':matter,'CH08-L02':mixtures,'CH08-L03':air,'CH08-L04':pure,
 'CH08-L05':split,'CH08-L06':elements,'CH08-L07':compounds,'CH08-L08':sugar,
 'CH08-L09':iron,'CH08-L10':alloys,'CH08-L11':rocks,'CH08-L12':craft
};
export function renderScene(id,state,assets={}){return svg(RENDERERS[id](state,assets));}
