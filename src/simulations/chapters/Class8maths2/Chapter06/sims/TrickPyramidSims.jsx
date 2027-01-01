import {T,Pipeline,Pyramid,Notes} from './apKit';
export function Sim01({m,hide,s}){return <><Pipeline items={m.trace} step={s.step} hide={hide}/><T x={320} y={267} size={15} bold>Keep the original number separate: x = {s.values.x}</T><Notes m={m} hide={hide}/></>;}
export const Sim02=Sim01;
function DateMachine({m,hide,s}){const v=s.values, labels=['Month',`× ${v.m1??5}`,`+ ${v.k1??6}`,`× ${v.m2??4}`,`+ ${v.k2??9}`,`× ${v.m3??5}`,'+ Day'];return <><T x={320} y={48} size={12}>Fictional date encoding · no personal birthdate required</T><Pipeline items={m.trace} labels={labels} step={s.step} hide={hide}/><T x={320} y={263} size={15} bold>{hide?'Encoded value / date revealed on demand':`${m.d} ${m.monthName} ↔ ${m.code}`}</T><Notes m={m} hide={hide}/></>;}
export const Sim03=DateMachine;export const Sim04=DateMachine;
export function Sim05({m,hide,s}){return <><Pyramid rows={m.rows} step={s.step} hide={hide}/><Notes m={m} hide={hide}/></>;}
export function Sim06({m,hide,s}){return <><Pyramid rows={m.rows} clues={m.clues} trial={m.trial} step={s.step} hide={hide}/><Notes m={m} hide={hide}/></>;}
export function Sim07({m,hide,s}){return <><Pyramid rows={m.rows} step={s.step} hide={hide}/>{!hide&&<T x={320} y={269} size={13} bold>{m.expr}</T>}<Notes m={m} hide={hide}/></>;}
export function Sim08({m,hide,s}){return <><Pyramid rows={m.rows} step={s.step} hide={hide} indices/><Notes m={m} hide={hide}/></>;}
