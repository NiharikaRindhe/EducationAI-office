import { Bars, Receipt, Label, colors } from './fiKit';
export function Sim13({m,hide}){return <Bars rows={m.rows} hide={hide}/>}
export function Sim14({m,mode,hide}){return mode==='chain'?<g>{m.rows.map((r,i)=>{const x=65+i*126;return <g key={r.label}><path d={`M${x-40} 90 h80 l-8 20 h-64 Z`} fill={colors[i]} stroke="#334155"/><rect x={x-34} y="110" width="68" height="86" rx="3" fill="#f1f5f9" stroke="#64748b"/><path d={`M${x-10} 127 l-19 12 10 16 8 -5 v30 h22 v-30 l8 5 10 -16 -19 -12 q-10 11 -20 0Z`} fill={colors[i]} stroke="#334155"/><Label x={x} y={218} size={10} bold>{r.label}</Label><Label x={x} y={238}>{hide?'?':`₹${r.value}`}</Label></g>})}</g>:<Bars rows={m.rows} hide={hide}/>}
export function Sim15({m,hide}){return <Bars rows={m.rows} hide={hide}/>}
export function Sim16({m,hide}){return <g><path d="M42 76 H164 L195 125 L164 174 H42 Z" fill="#fef3c7" stroke="#b45309" strokeWidth="2"/><circle cx="170" cy="125" r="6" fill="white" stroke="#b45309"/><Label x={110} y={130} bold size={16}>SALE</Label><Bars rows={m.rows} hide={hide} x={200} w={410}/></g>}
export function Sim17({m,hide}){return <Bars rows={m.rows} hide={hide}/>}
export function Sim18({m,hide}){return <Receipt rows={m.rows} hide={hide}/>}
