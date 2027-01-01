import { fmt, fmtFixed, parallelResistance, seriesResistance } from '../ch11Math';
import { CellSymbol, LampSymbol, LiveWire, MeterSymbol, NoteCard, ResistorSymbol, Stage, SwitchSymbol } from './circuitKit';

export function Sim13SeriesCurrent({ preset = 'before' }) {
  const open = preset === 'open';
  const current = open ? 0 : 1;
  const meterX = { before: 180, between: 300, after: 460, open: 300 }[preset];
  return (
    <Stage title="Series: one path, one current">
      <LiveWire x1="80" y1="110" x2="560" y2="110" live={!open} />
      <LiveWire x1="80" y1="230" x2="560" y2="230" live={!open} />
      <LiveWire x1="80" y1="110" x2="80" y2="230" live={!open} />
      <LiveWire x1="560" y1="110" x2="560" y2="230" live={!open} />
      <CellSymbol x={80} y={170} label="6 V" />
      <ResistorSymbol x={220} y={110} label={open && preset === 'open' ? 'open' : '1 Ω'} />
      <ResistorSymbol x={340} y={110} label="2 Ω" />
      <ResistorSymbol x={460} y={110} label="3 Ω" />
      <MeterSymbol x={meterX} y={170} kind="A" reading={`${current} A`} warn={open} />
      <NoteCard x="140" y="270" w="360" h="48" lines={[open ? 'Any break stops the whole series loop' : '1 + 2 + 3 = 6 Ω. I = 6 V / 6 Ω = 1 A']} />
    </Stage>
  );
}

export function Sim14SeriesVoltage({ preset = 'three' }) {
  const three = preset === 'three';
  const resistors = three
    ? [{ r: 1, v: 1 }, { r: 2, v: 2 }, { r: 3, v: 3 }]
    : preset === 'swapped'
      ? [{ r: 4, v: 8 }, { r: 2, v: 4 }]
      : [{ r: 2, v: 4 }, { r: 4, v: 8 }];
  const supply = three ? 6 : 12;
  const current = three ? 1 : 2;
  return (
    <Stage title={`${supply} V series string · I = ${current} A`}>
      {resistors.map((item, index) => (
        <g key={`${item.r}-${index}`} transform={`translate(${90 + index * 160}, 90)`}>
          <ResistorSymbol x={40} y={20} label={`${item.r} Ω`} />
          <rect x="0" y="70" width="120" height="70" rx="10" fill="#f0fdfa" stroke="#0f766e" />
          <text x="60" y="98" textAnchor="middle" className="fill-slate-800 text-[11px] font-bold">Voltmeter</text>
          <text x="60" y="118" textAnchor="middle" className="fill-teal-800 font-mono text-[14px] font-bold">{`${item.v} V`}</text>
        </g>
      ))}
      <NoteCard x="90" y="270" w="460" h="48" lines={[three ? '1 V + 2 V + 3 V = 6 V' : '4 V + 8 V = 12 V. Order does not change the drops.']} />
    </Stage>
  );
}

export function Sim15SeriesEquivalent({ preset = 'network', values = {} }) {
  const parts = [values.r1 ?? 2, values.r2 ?? 4, values.r3 ?? 6];
  const total = seriesResistance(parts);
  const supply = 12;
  const current = supply / total;
  return (
    <Stage title={preset === 'equivalent' ? 'One resistor, same supply current' : 'Add the three resistances'}>
      {preset === 'equivalent' ? (
        <ResistorSymbol x={320} y={120} label={`${fmt(total, 0)} Ω`} />
      ) : (
        parts.map((part, index) => <ResistorSymbol key={part + index} x={160 + index * 140} y={120} label={`${fmt(part, 0)} Ω`} />)
      )}
      <text x="320" y="200" textAnchor="middle" className="fill-teal-800 font-mono text-[18px] font-bold">
        {`Rₛ = ${fmt(total, 0)} Ω    I = ${fmtFixed(current, 2)} A`}
      </text>
      <NoteCard x="120" y="250" w="400" h="56" lines={['12 V supply. Equivalent resistance draws the same current.', 'The single resistor does not show the separate drops.']} />
    </Stage>
  );
}

const BRANCHES = [
  { r: 3, i: 2 },
  { r: 6, i: 1 },
  { r: 12, i: 0.5 },
];

export function Sim16Parallel({ preset = 'all' }) {
  const openFirst = preset === 'open';
  const focus = { b3: 0, b6: 1, b12: 2 }[preset];
  const active = BRANCHES.map((branch, index) => !(openFirst && index === 0));
  const total = BRANCHES.reduce((sum, branch, index) => sum + (active[index] ? branch.i : 0), 0);
  return (
    <Stage title="Every branch is across the same 6 V">
      <CellSymbol x={70} y={180} label="6 V" />
      {BRANCHES.map((branch, index) => (
        <g key={branch.r} transform={`translate(${180 + index * 140}, 70)`}>
          <LiveWire x1="0" y1="0" x2="0" y2="180" live={active[index]} />
          <ResistorSymbol x={0} y={70} label={`${branch.r} Ω`} vertical />
          {(focus === undefined || focus === index) && (
            <MeterSymbol x={36} y={120} kind="A" reading={active[index] ? `${fmt(branch.i, 1)} A` : '0 A'} />
          )}
        </g>
      ))}
      <NoteCard x="140" y="280" w="420" h="48" lines={[`Total current = ${fmt(total, 1)} A. Lowest R carries the largest current.`]} />
    </Stage>
  );
}

export function Sim17ParallelEquivalent({ preset = 'six_three', values = {} }) {
  const branches = preset === 'equal' ? [4, 4] : preset === 'three' ? [6, 3, values.r3 ?? 6] : [6, 3];
  const equivalent = parallelResistance(branches);
  const smallest = Math.min(...branches);
  return (
    <Stage title="Parallel equivalent is smaller than the smallest branch">
      {branches.map((branch, index) => (
        <ResistorSymbol key={`${branch}-${index}`} x={140 + index * 120} y={110} label={`${fmt(branch, 0)} Ω`} vertical />
      ))}
      <text x="320" y="220" textAnchor="middle" className="fill-teal-800 font-mono text-[20px] font-bold">
        {`Rₚ = ${fmtFixed(equivalent, 2)} Ω`}
      </text>
      <NoteCard x="120" y="260" w="400" h="48" lines={[`Smallest branch is ${fmt(smallest, 0)} Ω. Rₚ is below that.`]} />
    </Stage>
  );
}

export function Sim18Compare({ preset = 'compare' }) {
  const seriesOpen = preset === 'open_series';
  const parallelOpen = preset === 'open_parallel';
  return (
    <Stage title="Two 6 Ω resistors at 6 V">
      <text x="160" y="56" textAnchor="middle" className="fill-slate-800 text-[11px] font-bold">Series · 12 Ω · 0.5 A</text>
      <ResistorSymbol x={120} y={100} label="6 Ω" />
      <ResistorSymbol x={220} y={100} label={seriesOpen ? 'open' : '6 Ω'} />
      <MeterSymbol x={160} y={160} kind="A" reading={seriesOpen ? '0 A' : '0.5 A'} warn={seriesOpen} />
      <text x="470" y="56" textAnchor="middle" className="fill-slate-800 text-[11px] font-bold">Parallel · 3 Ω · 2 A</text>
      <ResistorSymbol x={430} y={110} label="6 Ω" vertical />
      <ResistorSymbol x={510} y={110} label={parallelOpen ? 'open' : '6 Ω'} vertical />
      <MeterSymbol x={470} y={200} kind="A" reading={parallelOpen ? '1 A' : '2 A'} />
      <NoteCard x="80" y="250" w="480" h="56" lines={[parallelOpen ? 'The remaining 6 Ω branch still carries 6 V / 6 Ω = 1 A' : 'Series current is smaller because the resistances add.']} />
    </Stage>
  );
}

export function Sim19Mixed({ preset = 'total' }) {
  const lines = {
    group: ['6 Ω ∥ 3 Ω = 2 Ω', 'That pair is one resistor', 'before the series 4 Ω'],
    total: ['2 Ω + 4 Ω = 6 Ω', 'I = 12 V / 6 Ω = 2 A', 'Group 4 V, series resistor 8 V'],
    branches: ['Current in 6 Ω = 4 V / 6 Ω', '= 2/3 A', 'Current in 3 Ω = 4/3 A'],
  }[preset];
  return (
    <Stage title="Only a series-parallel network that can be reduced">
      <ResistorSymbol x={180} y={110} label="6 Ω" vertical />
      <ResistorSymbol x={260} y={110} label="3 Ω" vertical />
      <ResistorSymbol x={400} y={110} label="4 Ω" />
      <CellSymbol x={80} y={170} label="12 V" />
      <NoteCard x="140" y="220" w="380" h="78" lines={lines} />
    </Stage>
  );
}

export function Sim20Household({ preset = 'all_on' }) {
  const series = preset === 'series_break';
  const oneOff = preset === 'one_off';
  return (
    <Stage title={series ? 'Series string: one open lamp stops all' : 'Parallel loads share the supply voltage'}>
      {[0, 1, 2].map((index) => {
        const off = series || (oneOff && index === 1);
        return (
          <g key={index} transform={`translate(${140 + index * 150}, 90)`}>
            <LampSymbol x={40} y={50} on={!off} label={['Lamp', 'Fan', 'Heater'][index]} />
            <SwitchSymbol x={40} y={140} closed={!off} />
          </g>
        );
      })}
      <NoteCard x="80" y="280" w="480" h="48" lines={['Diagram only. Do not treat this as a guide for live mains wiring.']} />
    </Stage>
  );
}
