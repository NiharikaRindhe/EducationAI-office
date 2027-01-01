import {svg} from './labArt.js';
import {magneticEffect,electromagnet,poles,strength,crane} from './MagnetSims.js';
import {heating,wires,appliances,cells,dryCell,recycle,earth} from './HeatCellSims.js';
const RENDERERS={
 'CH04-L01':magneticEffect,'CH04-L02':electromagnet,'CH04-L03':poles,'CH04-L04':strength,'CH04-L05':crane,
 'CH04-L06':heating,'CH04-L07':wires,'CH04-L08':appliances,'CH04-L09':cells,'CH04-L10':dryCell,
 'CH04-L11':recycle,'CH04-L12':earth
};
export function renderScene(id,state,assets={}){return svg(RENDERERS[id](state,assets));}
