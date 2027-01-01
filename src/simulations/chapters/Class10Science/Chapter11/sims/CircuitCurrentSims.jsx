import { currentFrom, fmt } from '../ch11Math';
import { CellSymbol, LampSymbol, LiveWire, MeterSymbol, NoteCard, ResistorSymbol, Stage, SwitchSymbol } from './circuitKit';

function Loop({ closed, reversed = false, showElectrons = false, showConventional = true, gap = false }) {
  const live = closed && !gap;
  return (
    <g>
      <LiveWire x1="160" y1="88" x2="160" y2="154" live={live} />
      <LiveWire x1="160" y1="186" x2="160" y2="268" live={live} />
      <LiveWire x1="160" y1="88" x2="302" y2="88" live={live} />
      <LiveWire x1="338" y1="88" x2={gap ? 430 : 500} y2="88" live={live} />
      <LiveWire x1="500" y1="88" x2="500" y2="268" live={live} />
      <LiveWire x1="160" y1="268" x2="304" y2="268" live={live} />
      <LiveWire x1="336" y1="268" x2="500" y2="268" live={live} />
      <CellSymbol x={160} y={170} reversed={reversed} />
      <LampSymbol x={320} y={88} on={live} />
      <SwitchSymbol x={320} y={268} closed={closed && !gap} />
      {showConventional && live && (
        <text x="430" y="74" textAnchor="middle" className="fill-teal-800 text-[9px] font-bold">
          Conventional current
        </text>
      )}
      {showElectrons && live && (
        <text x="420" y="286" textAnchor="middle" className="fill-sky-800 text-[9px] font-bold">
          Electron drift, opposite way
        </text>
      )}
    </g>
  );
}

export function Sim01ClosedCircuit({ preset = 'closed' }) {
  const closed = preset === 'closed';
  const title = preset === 'gap' ? 'A missing wire is an open circuit' : closed ? 'Closed loop: current circulates' : 'Open switch: no current';
  return (
    <Stage title={title}>
      <Loop closed={closed} gap={preset === 'gap'} showElectrons showConventional={closed} />
      <NoteCard
        x={200}
        y={145}
        w={200}
        h={72}
        lines={closed
          ? ['Charge keeps moving', 'through the lamp.', 'It is not used up.']
          : ['Electrons remain in', 'the metal. The path', 'is incomplete.']}
      />
    </Stage>
  );
}

export function Sim02FlowDirections({ preset = 'both' }) {
  const reversed = preset === 'reversed';
  return (
    <Stage title={reversed ? 'Reversed cell: both arrows reverse' : 'Electrons drift opposite conventional current'}>
      <Loop
        closed
        reversed={reversed}
        showElectrons={preset !== 'conventional'}
        showConventional={preset !== 'electrons'}
      />
      <NoteCard
        x={40}
        y={290}
        w={560}
        h={48}
        lines={['Drift speed in the wire is slow. A closed circuit starts current almost at once because the field is already in the metal.']}
      />
    </Stage>
  );
}

export function Sim04PotentialWork({ preset = 'work', values = {} }) {
  const open = preset === 'open';
  const perC = preset === 'per_coulomb';
  const voltage = perC ? 6 : open ? 12 : values.voltage ?? 12;
  const charge = perC ? 1 : values.chargeC ?? 2;
  const work = voltage * charge;
  return (
    <Stage title={open ? 'Open switch: potential difference remains' : 'W = V Q'}>
      <Loop closed={!open} />
      <text x="320" y="170" textAnchor="middle" className="fill-slate-900 font-mono text-[16px] font-bold">
        {`${fmt(voltage, 0)} V × ${fmt(charge, 0)} C = ${fmt(work, 0)} J`}
      </text>
      <NoteCard
        x="400"
        y="120"
        w="210"
        h="70"
        lines={open
          ? ['No current.', 'The cell still has PD.']
          : ['Energy transferred', 'per coulomb is V.']}
      />
    </Stage>
  );
}

export function Sim05MeterPlacement({ preset = 'ammeter_ok' }) {
  const short = preset === 'ammeter_short';
  const seriesVolt = preset === 'volt_series';
  const onResistor = preset === 'volt_r';
  const live = !short && !seriesVolt;
  const current = live ? currentFrom(6, 6) : 0;
  return (
    <Stage title="6 V source and 6 Ω resistor">
      <LiveWire x1="120" y1="120" x2="120" y2="250" live={live && !short} />
      <LiveWire x1="120" y1="120" x2="420" y2="120" live={live} />
      <LiveWire x1="420" y1="120" x2="420" y2="250" live={live} />
      <LiveWire x1="120" y1="250" x2="420" y2="250" live={live} />
      <CellSymbol x={120} y={185} label="6 V" />
      <ResistorSymbol x={280} y={120} label="6 Ω" />
      {preset.startsWith('ammeter') && (
        <MeterSymbol x={short ? 200 : 360} y={short ? 150 : 120} kind="A" reading={short ? 'short' : `${fmt(current, 0)} A`} warn={short} />
      )}
      {preset.startsWith('volt') && (
        <MeterSymbol
          x={seriesVolt ? 360 : onResistor ? 280 : 200}
          y={seriesVolt ? 120 : onResistor ? 170 : 150}
          kind="V"
          reading={seriesVolt ? 'invalid' : onResistor ? '6 V' : '6 V'}
          warn={seriesVolt}
        />
      )}
      <NoteCard
        x="430"
        y="150"
        w="180"
        h="86"
        lines={short
          ? ['Ammeter across the', 'cell shorts the source.', 'Virtual warning only.']
          : seriesVolt
            ? ['Series voltmeter', 'blocks the current.', 'Place it in parallel.']
            : ['Ammeter in series.', 'Voltmeter in parallel.']}
      />
    </Stage>
  );
}

export function Sim06Symbols({ preset = 'loop' }) {
  if (preset === 'junction' || preset === 'cross') {
    const joined = preset === 'junction';
    return (
      <Stage title={joined ? 'Dot: the wires are joined' : 'No dot: the wires only cross'}>
        <LiveWire x1="180" y1="180" x2="460" y2="180" />
        <LiveWire x1="320" y1="80" x2="320" y2="280" />
        {joined && <circle cx="320" cy="180" r="5" fill="#0f172a" />}
        <NoteCard x="180" y="300" w="280" h="40" lines={[joined ? 'Current can turn the corner' : 'The two wires stay separate']} />
      </Stage>
    );
  }
  return (
    <Stage title="Cell, switch and lamp in one loop">
      <Loop closed={false} />
    </Stage>
  );
}
