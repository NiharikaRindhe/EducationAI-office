import {svg} from './labArt.js';
import {chalk,states,melt} from './ParticleSims.js';
import {pour,vapour,jars,syringeScene} from './VesselSims.js';
import {levels,colour,balloon,soap,everyday} from './SpreadSims.js';
const RENDERERS={
 'CH07-L01':chalk,'CH07-L02':states,'CH07-L03':melt,'CH07-L04':pour,
 'CH07-L05':vapour,'CH07-L06':jars,'CH07-L07':syringeScene,'CH07-L08':levels,
 'CH07-L09':colour,'CH07-L10':balloon,'CH07-L11':soap,'CH07-L12':everyday
};
export function renderScene(id,state){return svg(RENDERERS[id](state));}
