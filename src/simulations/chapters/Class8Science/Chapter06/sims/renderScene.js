import {svg} from './labArt.js';
import {straps,liquid,supply} from './PressureSims.js';
import {air,flow,breeze,wind} from './AirSims.js';
import {storm,safety,cyclone,ready,watch} from './StormSims.js';
const RENDERERS={
 'CH06-L01':straps,'CH06-L02':liquid,'CH06-L03':supply,'CH06-L04':air,
 'CH06-L05':flow,'CH06-L06':breeze,'CH06-L07':wind,'CH06-L08':storm,
 'CH06-L09':safety,'CH06-L10':cyclone,'CH06-L11':ready,'CH06-L12':watch
};
export function renderScene(id,state,assets={}){return svg(RENDERERS[id](state,assets));}
