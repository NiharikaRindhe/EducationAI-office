import { fmt, fmtFixed } from '../ch11Math';
import { AxisPlot, CellSymbol, LiveWire, MeterSymbol, NoteCard, ResistorSymbol, Stage } from './circuitKit';

const OHM_POINTS = {
  1: [1.5, 0.25],
  2: [3, 0.5],
  3: [4.5, 0.75],
  4: [6, 1],
};

export function Sim07OhmsLaw({ preset = 'four' }) {
  const count = { one: 1, two: 2, three: 3, four: 4 }[preset] || 4;
  if (preset === 'slopes') {
    return (
      <Stage title="V vertical, I horizontal. Steeper slope is larger R.">
        <AxisPlot x={40} y={50} w={250} h={250} points={[[0, 0], [3, 6]]} xLabel="I (A)" yLabel="2 Ω" />
        <AxisPlot x={300} y={50} w={150} h={120} points={[[0, 0], [1.5, 6]]} xLabel="I" yLabel="4 Ω" />
        <AxisPlot x={460} y={50} w={150} h={120} points={[[0, 0], [0.75, 6]]} xLabel="I" yLabel="8 Ω" />
        <NoteCard x={300} y={200} w="300" h="70" lines={['At 6 V: 3 A, 1.5 A and 0.75 A.', 'Slope = V/I = R. Do not invert it.']} />
      </Stage>
    );
  }
  const voltage = OHM_POINTS[count][0];
  const current = OHM_POINTS[count][1];
  return (
    <Stage title={`${count} cell${count > 1 ? 's' : ''} · model nichrome wire 6 Ω`}>
      <LiveWire x1="90" y1="90" x2="90" y2="250" live />
      <LiveWire x1="90" y1="90" x2="430" y2="90" live />
      <LiveWire x1="430" y1="90" x2="430" y2="250" live />
      <LiveWire x1="90" y1="250" x2="430" y2="250" live />
      {Array.from({ length: count }, (_, index) => (
        <CellSymbol key={index} x={70 + index * 0} y={140 + index * 18} label="" />
      ))}
      <ResistorSymbol x={250} y={90} label="6 Ω model" />
      <MeterSymbol x={360} y={90} kind="A" reading={`${fmt(current, 2)} A`} />
      <MeterSymbol x={250} y={180} kind="V" reading={`${fmt(voltage, 1)} V`} />
      <NoteCard x={450} y={120} w="160" h="86" lines={[`${fmt(voltage, 1)} V / ${fmt(current, 2)} A`, '= 6 Ω', 'Straight V–I line']} />
    </Stage>
  );
}

export function Sim08Rheostat({ preset = 'sandbox', values = {} }) {
  const fixed = { r2: 2, r6: 6, r12: 12, target: 6 };
  const voltage = preset === 'target' ? 3 : 6;
  const resistance = fixed[preset] ?? values.resistance ?? 2;
  const current = voltage / resistance;
  return (
    <Stage title={preset === 'target' ? 'Find R for 0.5 A at 3 V' : 'Fixed 6 V, rheostat 2 Ω to 12 Ω'}>
      <LiveWire x1="100" y1="110" x2="100" y2="240" live />
      <LiveWire x1="100" y1="110" x2="420" y2="110" live />
      <LiveWire x1="420" y1="110" x2="420" y2="240" live />
      <LiveWire x1="100" y1="240" x2="420" y2="240" live />
      <CellSymbol x={100} y={175} label={`${voltage} V`} />
      <ResistorSymbol x={250} y={110} label={`${fmt(resistance, 1)} Ω`} />
      <MeterSymbol x={360} y={110} kind="A" reading={`${fmtFixed(current, 2)} A`} />
      <NoteCard
        x="120"
        y="270"
        w="400"
        h="56"
        lines={[preset === 'target' ? 'R = 3 V / 0.5 A = 6 Ω' : `I = ${voltage} / ${fmt(resistance, 1)} = ${fmtFixed(current, 2)} A. Doubling R halves I.`]}
      />
    </Stage>
  );
}

export function Sim09Components({ preset = 'nichrome' }) {
  const rows = {
    nichrome: { name: 'Nichrome wire model', r: 6, note: 'I = 6 V / 6 Ω = 1 A' },
    torch: { name: 'Torch bulb model', r: 12, note: 'Higher R, smaller current. Illustrative.' },
    bulb10: { name: '10 W bulb model', r: 24, note: 'Wattage does not set R at 6 V.' },
    filament: { name: 'Filament, qualitative', r: null, note: 'Heating raises R, so V–I curves upward.' },
  }[preset];
  const current = rows.r ? 6 / rows.r : null;
  return (
    <Stage title="Same 6 V source, different component">
      <CellSymbol x={120} y={170} label="6 V" />
      <LiveWire x1="120" y1="90" x2="420" y2="90" live={current !== null} />
      <LiveWire x1="120" y1="250" x2="420" y2="250" live={current !== null} />
      <ResistorSymbol x={270} y={90} label={rows.name} />
      {current !== null ? (
        <MeterSymbol x={380} y={170} kind="A" reading={`${fmtFixed(current, 2)} A`} />
      ) : (
        <AxisPlot x={300} y={70} w={280} h={200} points={[[0, 0], [0.4, 1.2], [0.7, 3], [0.9, 6]]} xLabel="I (qualitative)" yLabel="V" />
      )}
      <NoteCard x={40} y={280} w="360" h="48" lines={[rows.note]} />
    </Stage>
  );
}

export function Sim10Factors({ preset = 'base' }) {
  const rows = {
    base: { l: 'l', a: 'A', material: 'Nichrome', factor: 1 },
    long: { l: '2l', a: 'A', material: 'Nichrome', factor: 0.5 },
    thick: { l: 'l', a: 'larger A', material: 'Nichrome', factor: 2 },
    copper: { l: 'l', a: 'A', material: 'Copper', factor: 8 },
  }[preset];
  const baseCurrent = 0.5;
  const current = baseCurrent * rows.factor;
  return (
    <Stage title="Activity 11.3 · fixed 1.5 V">
      <CellSymbol x={110} y={170} label="1.5 V" />
      <LiveWire x1="110" y1="100" x2="460" y2="100" live />
      <LiveWire x1="110" y1="240" x2="460" y2="240" live />
      <ResistorSymbol x={260} y={100} label={`${rows.material} ${rows.l}, ${rows.a}`} />
      <MeterSymbol x={400} y={170} kind="A" reading={`${fmtFixed(current, 2)} A`} />
      <NoteCard
        x="80"
        y="270"
        w="480"
        h="56"
        lines={[
          preset === 'copper'
            ? 'Copper ρ is much smaller than nichrome, so current rises. Factor is illustrative.'
            : 'Only one factor changes. Double length halves current. Larger area raises current.',
        ]}
      />
    </Stage>
  );
}

export function Sim11Geometry({ preset = 'length', values = {} }) {
  const length = preset === 'length' ? values.lengthM ?? 1 : 1;
  const diameter = preset === 'diameter' ? values.diameterScale ?? 1 : preset === 'area' ? Math.sqrt(2) : 1;
  const areaScale = preset === 'area' ? 2 : diameter * diameter;
  const resistance = 2 * (length / 1) / areaScale;
  return (
    <Stage title="Model wire: 1 m and area scale 1 gives 2 Ω">
      <rect x="140" y="120" width={80 + length * 70} height={18 + areaScale * 6} rx="6" fill="#cbd5e1" stroke="#0f172a" />
      <text x="320" y="90" textAnchor="middle" className="fill-slate-800 text-[12px] font-bold">
        {`l = ${fmt(length, 1)} m    area scale = ${fmt(areaScale, 2)}`}
      </text>
      <text x="320" y="230" textAnchor="middle" className="fill-teal-800 font-mono text-[22px] font-bold">
        {`R = ${fmtFixed(resistance, 2)} Ω`}
      </text>
      <NoteCard
        x="120"
        y="260"
        w="400"
        h="56"
        lines={[preset === 'diameter' ? 'A = π d² / 4. Double d → 4A → R/4.' : 'R is proportional to length and inversely proportional to area.']}
      />
    </Stage>
  );
}
