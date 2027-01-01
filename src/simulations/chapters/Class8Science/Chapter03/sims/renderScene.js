import {svg} from './labArt.js';
import {wellbeing,routine,playgroundScene,campaign} from './WellbeingSims.js';
import {signs,classify,outbreak} from './DiseaseSims.js';
import {sanitation,mosquitoes,lifestyle} from './CommunitySims.js';
import {immunity,communityVax,antibiotics} from './DefenceSims.js';
const RENDERERS={
 'CH03-L01':wellbeing,'CH03-L02':routine,'CH03-L03':playgroundScene,'CH03-L04':signs,
 'CH03-L05':classify,'CH03-L06':outbreak,'CH03-L07':sanitation,'CH03-L08':mosquitoes,
 'CH03-L09':lifestyle,'CH03-L10':immunity,'CH03-L11':communityVax,'CH03-L12':antibiotics,
 'CH03-L13':campaign
};
export function renderScene(id,state,assets={}){return svg(RENDERERS[id](state,assets));}
