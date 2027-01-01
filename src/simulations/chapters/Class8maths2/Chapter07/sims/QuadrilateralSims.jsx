import {T,Notes,Poly,Line,Mark,Altitude,Pair,project,CutScene,palette} from './areaKit';
import {Sim20 as Alt} from './TriangleSims';
import {mid} from '../areaMath';
function Quad({m,s,hide}){const p=m.p,map=project([p,[[p[3][0],0]]]);return <g><Poly p={p} map={map}/><Altitude base={[p[0],p[1]]} apex={p[3]} foot={[p[3][0],0]} map={map}/><T x={320} y={51}>Parallel edges and perpendicular separation</T><Notes m={m} hide={hide}/></g>;}
export function Sim19(props){return props.m.scene?<CutScene {...props}/>:<Quad {...props}/>;}
export const Sim20=Alt;
export const Sim21=Quad;
export function Sim22(props){const {m,hide}=props;return m.scene?<CutScene {...props}/>:<g><Pair p={m.p} q={m.q} left="Equilateral triangle" right="Square (same side)"/><Notes m={m} hide={hide}/></g>;}
export const Sim23=CutScene;
export const Sim24=Quad;
export const Sim25=CutScene;
export function Sim26(props){const {m,hide}=props;return m.scene?<CutScene {...props}/>:<g><Pair p={m.p} q={m.q} left="Trapezium" right="Equal-area rectangle"/><Notes m={m} hide={hide}/></g>;}
