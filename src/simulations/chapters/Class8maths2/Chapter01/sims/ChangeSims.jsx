import { Bars, Plot, Tokens, Label, colors } from './fiKit';
import { fmt } from '../fiMath';
export function Sim19({m,hide}){return hide?<Bars rows={m.rows} hide/>:<Plot series={m.series} labels={['Principal + paid interest','Compounded balance']}/>}
export function Sim20({m,hide}){return <Bars rows={m.rows} hide={hide}/>}
export function Sim21({m,hide}){return hide?<Bars rows={m.rows} hide/>:<Plot series={m.series} labels={['Repeated growth','Constant increment']}/>}
export function Sim22({m,hide}){return hide?<Bars rows={m.rows} hide/>:<Plot series={m.series} labels={['Exact model','Rounded each period']}/>}
export function Sim23({m,mode,hide}){return mode==='bundles'?<Tokens count={m.count} selected={m.selected}/>:<Bars rows={m.rows} hide={hide}/>}
export function Sim24({m,hide}){const max=Math.max(1,...m.rows.map(r=>r.value));return <g>{m.rows.map((r,i)=>{const x=55+i*530/m.rows.length,w=530/m.rows.length-32,h=r.value/max*150;return <g key={r.label}><rect x={x} y={224-h} width={w} height={h} fill={colors[i]}/><Label x={x+w/2} y={218-h} bold>{hide?'?':fmt(r.value)}</Label><Label x={x+w/2} y={245}>{r.label}</Label>{i>0&&<line x1={x-32} x2={x} y1={224-m.rows[i-1].value/max*150} y2={224-h} stroke="#64748b" strokeDasharray="4 3"/>}</g>})}</g>}
