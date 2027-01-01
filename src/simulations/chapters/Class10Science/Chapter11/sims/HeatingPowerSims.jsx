import { fmtFixed } from '../ch11Math';
import { CellSymbol, LampSymbol, LiveWire, MeterSymbol, NoteCard, ResistorSymbol, Stage, SwitchSymbol } from './circuitKit';

export function Sim24Appliances({ preset = 'bulb' }) {
  const copy = {
    toaster: ['Toaster', 'Alloy element, high resistance', 'Does not oxidise readily'],
    kettle: ['Kettle cutaway', 'The element heats the water', 'Diagram only, not a live appliance'],
    iron: ['Electric iron', 'Element heats the sole plate', 'Heat is the useful effect'],
    bulb: ['Incandescent bulb', 'Hot tungsten filament', 'Inert gas. Much of the energy is heat.'],
  }[preset];
  return (
    <Stage title={copy[0]}>
      {preset === 'bulb' ? <LampSymbol x={220} y={160} on label="Filament" /> : <ResistorSymbol x={220} y={150} label="Element" />}
      <NoteCard x="320" y="110" w="250" h="100" lines={copy} />
    </Stage>
  );
}

export function Sim25Fuse({ preset = 'normal' }) {
  const overload = preset === 'overload';
  const current = overload ? 0 : 1000 / 220;
  return (
    <Stage title="Virtual 220 V, 1 kW iron and a 5 A fuse">
      <LiveWire x1="80" y1="120" x2="520" y2="120" live={!overload} />
      <LiveWire x1="80" y1="230" x2="520" y2="230" live={!overload} />
      <CellSymbol x={90} y={175} label="220 V" />
      <SwitchSymbol x={200} y={120} closed={!overload} />
      <text x="200" y="150" textAnchor="middle" className="fill-slate-700 text-[9px] font-bold">{overload ? 'Fuse open' : '5 A fuse'}</text>
      <ResistorSymbol x={360} y={120} label="Iron 1 kW" />
      <MeterSymbol x={460} y={175} kind="A" reading={overload ? '0 A' : `${fmtFixed(current, 2)} A`} warn={overload} />
      <NoteCard x="80" y="270" w="480" h="56" lines={[overload ? 'The fuse is in series, so opening it stops the load current.' : '1000 W / 220 V ≈ 4.55 A, below 5 A. Not a wiring instruction.']} />
    </Stage>
  );
}

export function Sim29Master() {
  return (
    <Stage title="6 V / 6 Ω = 1 A">
      <CellSymbol x={100} y={170} label="6 V" />
      <LiveWire x1="100" y1="100" x2="460" y2="100" live />
      <LiveWire x1="100" y1="240" x2="460" y2="240" live />
      <LiveWire x1="100" y1="100" x2="100" y2="154" live />
      <LiveWire x1="100" y1="186" x2="100" y2="240" live />
      <ResistorSymbol x={250} y={100} label="6 Ω" />
      <MeterSymbol x={380} y={100} kind="A" reading="1 A" />
      <MeterSymbol x={250} y={180} kind="V" reading="6 V" />
    </Stage>
  );
}
