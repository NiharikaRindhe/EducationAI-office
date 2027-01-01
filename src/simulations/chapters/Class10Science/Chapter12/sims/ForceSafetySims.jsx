import { fmt, relativeForce, resistiveCurrent } from '../ch12Math';
import { Compass, Stage, Wire } from './magKit';

export function Sim14Rod({ preset = 'base' }) {
  const flipI = preset === 'current' || preset === 'both';
  const flipB = preset === 'field' || preset === 'both';
  const forceLeft = flipI === flipB;
  return (
    <Stage title={forceLeft ? 'N below S, current out: force to the left' : 'One reversal sends the force to the right'}>
      <rect x="240" y="64" width="150" height="26" rx="4" fill="#e2e8f0" stroke="#0f172a" />
      <text x="315" y="82" textAnchor="middle" className="fill-slate-900 text-[13px] font-bold">{flipB ? 'N' : 'S'}</text>
      <rect x="240" y="230" width="150" height="26" rx="4" fill="#fecaca" stroke="#0f172a" />
      <text x="315" y="248" textAnchor="middle" className="fill-slate-900 text-[13px] font-bold">{flipB ? 'S' : 'N'}</text>
      <line x1="315" y1={flipB ? 110 : 210} x2="315" y2={flipB ? 138 : 182} stroke="#0284c7" strokeWidth="2.6" markerEnd={flipB ? 'url(#ch12-arrow)' : undefined} />
      <line x1="315" y1={flipB ? 182 : 138} x2="315" y2={flipB ? 210 : 110} stroke="#0284c7" strokeWidth="2.6" markerEnd={flipB ? undefined : 'url(#ch12-arrow)'} />
      <text x="150" y="150" className="fill-sky-800 text-[12px] font-bold">Field</text>
      <circle cx="315" cy="160" r="18" fill="#ffffff" stroke="#b45309" strokeWidth="3" />
      {flipI ? <path d="M 306 151 L 324 169 M 324 151 L 306 169" stroke="#b45309" strokeWidth="2.4" /> : <circle cx="315" cy="160" r="4" fill="#b45309" />}
      <text x="150" y="176" className="fill-amber-800 text-[12px] font-bold">{flipI ? 'Current into page' : 'Current out of page'}</text>
      <line x1="315" y1="190" x2={forceLeft ? 200 : 430} y2="190" stroke="#0f766e" strokeWidth="3" markerEnd="url(#ch12-arrow)" />
      <text x="315" y="214" textAnchor="middle" className="fill-teal-800 text-[12px] font-bold">{forceLeft ? 'Force left' : 'Force right'}</text>
    </Stage>
  );
}

export function Sim15Factors({ preset = 'i1' }) {
  const cases = {
    i1: { current: 1, field: 1, length: 1, degrees: 90 },
    i3: { current: 3, field: 1, length: 1, degrees: 90 },
    strong: { current: 1, field: 2, length: 1, degrees: 90 },
    long: { current: 1, field: 1, length: 2, degrees: 90 },
    parallel: { current: 1, field: 1, length: 1, degrees: 0 },
    anti: { current: 1, field: 1, length: 1, degrees: 180 },
  };
  const item = cases[preset] || cases.i1;
  const force = relativeForce(item.current, item.field, item.length, item.degrees);
  const width = Math.max(8, Math.abs(force) * 40);
  const parallel = item.degrees !== 90;
  return (
    <Stage title={force === 0 ? 'Current parallel to the field: force is zero' : `Relative force ${fmt(force, 0)}` }>
      <rect x="70" y="80" width="240" height="150" fill="#f0fdfa" stroke="#99f6e4" />
      {[0, 1, 2].map((row) => (
        <line key={row} x1="90" y1={110 + row * 40} x2="250" y2={110 + row * 40} stroke="#0284c7" strokeWidth="2" markerEnd="url(#ch12-arrow)" />
      ))}
      <text x="90" y="100" className="fill-sky-800 text-[10px] font-bold">Field</text>
      <line
        x1={item.degrees === 180 ? 250 : parallel ? 120 : 180}
        y1={parallel ? 155 : 100}
        x2={item.degrees === 180 ? 120 : parallel ? 250 : 180}
        y2={parallel ? 155 : 210}
        stroke="#b45309"
        strokeWidth="6"
        strokeLinecap="round"
        markerEnd="url(#ch12-arrow)"
      />
      <text x="90" y="70" className="fill-amber-800 text-[10px] font-bold">Current</text>
      <text x="360" y="100" className="fill-slate-600 text-[11px] font-bold">Force</text>
      <rect x="360" y={210 - width} width="40" height={width} fill={force === 0 ? '#e2e8f0' : '#99f6e4'} stroke="#0f766e" />
      <text x="380" y="232" textAnchor="middle" className="fill-slate-900 text-[14px] font-bold">{fmt(force, 0)}</text>
    </Stage>
  );
}

export function Sim16Fleming({ preset = 'base' }) {
  const flipI = preset === 'current' || preset === 'both';
  const flipB = preset === 'field' || preset === 'both';
  const forceLeft = flipI === flipB;
  return (
    <Stage title={forceLeft ? 'Thumb points with the original force' : 'One input reversed: force flips'}>
      <line x1="220" y1={flipB ? 90 : 230} x2="220" y2={flipB ? 136 : 184} stroke="#0284c7" strokeWidth="8" strokeLinecap="round" markerEnd={flipB ? 'url(#ch12-arrow)' : undefined} />
      <line x1="220" y1={flipB ? 184 : 136} x2="220" y2={flipB ? 230 : 90} stroke="#0284c7" strokeWidth="8" strokeLinecap="round" markerEnd={flipB ? undefined : 'url(#ch12-arrow)'} />
      <text x="70" y="150" className="fill-sky-800 text-[12px] font-bold">Forefinger</text>
      <text x="70" y="168" className="fill-sky-800 text-[12px] font-bold">Field</text>
      <circle cx="220" cy="160" r="22" fill="#ffffff" stroke="#b45309" strokeWidth="4" />
      {flipI ? <path d="M 208 148 L 232 172 M 232 148 L 208 172" stroke="#b45309" strokeWidth="3" /> : <circle cx="220" cy="160" r="5" fill="#b45309" />}
      <text x="40" y="248" className="fill-amber-800 text-[12px] font-bold">Middle finger</text>
      <text x="40" y="266" className="fill-amber-800 text-[12px] font-bold">{flipI ? 'Current in' : 'Current out'}</text>
      <line x1="220" y1="210" x2={forceLeft ? 110 : 360} y2="210" stroke="#0f766e" strokeWidth="8" strokeLinecap="round" markerEnd="url(#ch12-arrow)" />
      <text x="420" y="160" className="fill-teal-800 text-[13px] font-bold">Thumb</text>
      <text x="420" y="180" className="fill-teal-800 text-[13px] font-bold">{forceLeft ? 'Force left' : 'Force right'}</text>
    </Stage>
  );
}

export function Sim17Beam({ preset = 'electron' }) {
  const electron = preset !== 'proton';
  return (
    <Stage title={electron ? 'Electron curves opposite a positive charge' : 'Positive charge curves the other way'}>
      {Array.from({ length: 5 }, (_, index) => (
        <text key={index} x={140 + index * 70} y={150} className="fill-slate-300 text-[16px] font-bold">×</text>
      ))}
      <path
        d={electron ? 'M 80 180 Q 280 180 420 250' : 'M 80 180 Q 280 180 420 110'}
        fill="none"
        stroke="#0f766e"
        strokeWidth="2.4"
        markerEnd="url(#ch12-arrow)"
      />
      <circle cx="80" cy="180" r="6" fill={electron ? '#0369a1' : '#b45309'} />
      <text x="80" y="300" className="fill-slate-700 text-[11px] font-bold">Speed stays the same. Direction changes.</text>
    </Stage>
  );
}

function SineWave() {
  const points = [];
  for (let step = 0; step <= 100; step += 1) {
    const x = 80 + step * 4.6;
    const y = 170 - Math.sin((step / 100) * Math.PI * 10) * 60;
    points.push(`${step === 0 ? 'M' : 'L'} ${x} ${y}`);
  }
  return <path d={points.join(' ')} fill="none" stroke="#0f766e" strokeWidth="2.2" />;
}

export function Sim18Supply({ preset = 'ac' }) {
  const ac = preset !== 'dc';
  return (
    <Stage title={ac ? '50 Hz: five cycles in 0.1 s' : 'Direct current keeps one polarity'}>
      <line x1="80" y1="170" x2="560" y2="170" stroke="#cbd5e1" />
      <line x1="80" y1="80" x2="80" y2="260" stroke="#cbd5e1" />
      {ac ? <SineWave /> : <line x1="80" y1="120" x2="540" y2="120" stroke="#0f766e" strokeWidth="2.4" />}
      {ac && [5, 25, 45, 65, 85].map((step, index) => (
        <text key={step} x={80 + step * 4.6} y="100" textAnchor="middle" className="fill-slate-500 text-[10px] font-bold">{index + 1}</text>
      ))}
      <text x="300" y="290" textAnchor="middle" className="fill-slate-700 text-[11px] font-bold">
        {ac ? 'Period 0.02 s · 220 V RMS · peak about 311 V' : 'Polarity does not reverse'}
      </text>
    </Stage>
  );
}

export function Sim19Domestic({ preset = 'all' }) {
  const main = preset !== 'main_off';
  const lampOff = preset === 'lamp_off' || !main;
  return (
    <Stage title={main ? 'Branches join live and neutral. Earth is separate.' : 'Main switch open: every branch is off'}>
      <line x1="40" y1="90" x2={main ? 560 : 150} y2="90" stroke="#e11d48" strokeWidth="4" />
      <line x1="40" y1="150" x2="560" y2="150" stroke="#334155" strokeWidth="4" />
      <line x1="40" y1="210" x2="560" y2="210" stroke="#0f766e" strokeWidth="4" />
      <text x="40" y="78" className="fill-rose-700 text-[11px] font-bold">Live</text>
      <text x="40" y="140" className="fill-slate-700 text-[11px] font-bold">Neutral</text>
      <text x="40" y="200" className="fill-teal-800 text-[11px] font-bold">Earth</text>
      <rect x="120" y="78" width="36" height="24" rx="4" fill={main ? '#ccfbf1' : '#fee2e2'} stroke="#0f172a" />
      <text x="138" y="94" textAnchor="middle" className="fill-slate-800 text-[8px] font-bold">{main ? 'On' : 'Off'}</text>
      {['Lamp', 'Fan', 'Socket'].map((name, index) => {
        const off = !main || (name === 'Lamp' && lampOff);
        const x = 250 + index * 110;
        return (
          <g key={name}>
            <line x1={x} y1="90" x2={x} y2="150" stroke={off ? '#cbd5e1' : '#0f766e'} strokeWidth="3" />
            <circle cx={x} cy="120" r="12" fill={off ? '#f8fafc' : '#fde68a'} stroke="#0f172a" />
            <text x={x} y="248" textAnchor="middle" className="fill-slate-700 text-[10px] font-bold">{name}</text>
            {name === 'Socket' && <line x1={x + 18} y1="210" x2={x + 18} y2="168" stroke="#0f766e" strokeWidth="3" />}
          </g>
        );
      })}
    </Stage>
  );
}

export function Sim20Ratings({ preset = 'ok' }) {
  const oven = preset === 'oven';
  const heavy = preset === 'overload';
  const amps = oven ? resistiveCurrent(2000) : heavy || preset === 'branch15' ? resistiveCurrent(880) * 2 : resistiveCurrent(880);
  const limit = preset === 'branch15' ? 15 : 5;
  const overload = amps > limit;
  return (
    <Stage title={overload ? 'Load current is above the branch rating' : 'Load current stays within the rating'}>
      <rect x="80" y={220 - Math.min(amps, 16) * 10} width="50" height={Math.min(amps, 16) * 10} fill={overload ? '#fecaca' : '#99f6e4'} stroke="#0f172a" />
      <line x1="60" y1={220 - limit * 10} x2="160" y2={220 - limit * 10} stroke="#e11d48" strokeWidth="2" />
      <text x="170" y={224 - limit * 10} className="fill-rose-700 text-[11px] font-bold">{`${limit} A`}</text>
      <text x="300" y="150" className="fill-slate-900 text-[20px] font-bold">{`${fmt(amps, 2)} A`}</text>
      <text x="300" y="180" className="fill-slate-600 text-[11px] font-semibold">{oven ? '2 kW at 220 V' : heavy ? 'Two 880 W heaters' : 'One 880 W heater'}</text>
    </Stage>
  );
}

export function Sim21Earth({ preset = 'earthed' }) {
  const fault = preset !== 'normal';
  const earthed = preset !== 'unearthed';
  return (
    <Stage title={fault ? (earthed ? 'Fault current uses the earth path' : 'Unearthed case can become live') : 'Insulation intact'}>
      <rect x="220" y="90" width="180" height="110" rx="10" fill={fault && !earthed ? '#fff1f2' : '#f8fafc'} stroke={fault && !earthed ? '#e11d48' : '#0f172a'} strokeWidth="3" />
      <line x1="60" y1="120" x2="220" y2="120" stroke="#e11d48" strokeWidth="4" />
      <text x="60" y="108" className="fill-rose-700 text-[11px] font-bold">Live</text>
      <line x1="60" y1="180" x2="220" y2="180" stroke="#334155" strokeWidth="4" />
      <text x="60" y="198" className="fill-slate-700 text-[11px] font-bold">Neutral</text>
      {fault && <line x1="180" y1="120" x2="250" y2="140" stroke="#e11d48" strokeWidth="2" />}
      {earthed && <line x1="310" y1="200" x2="310" y2="280" stroke="#0f766e" strokeWidth="4" />}
      {earthed && <text x="324" y="250" className="fill-teal-800 text-[11px] font-bold">{fault ? 'Fault to earth' : 'Earth connected'}</text>}
      {fault && !earthed && <text x="310" y="150" textAnchor="middle" className="fill-rose-700 text-[13px] font-bold">Case live</text>}
    </Stage>
  );
}

export function Sim22Fuse({ preset = 'normal' }) {
  const fault = preset !== 'normal';
  return (
    <Stage title={preset === 'short' ? 'Live and neutral touch: fuse opens' : fault ? 'Overload heats the fuse' : 'Normal load, fuse intact'}>
      <line x1="70" y1="110" x2="250" y2="110" stroke="#e11d48" strokeWidth="4" />
      <line x1="330" y1="110" x2="540" y2="110" stroke="#e11d48" strokeWidth="4" />
      <line x1="70" y1="220" x2="540" y2="220" stroke="#334155" strokeWidth="4" />
      <line x1="540" y1="110" x2="540" y2="220" stroke="#64748b" strokeWidth="4" />
      <line x1="250" y1="110" x2={fault ? 300 : 330} y2={fault ? 80 : 110} stroke={fault ? '#e11d48' : '#0f766e'} strokeWidth="4" />
      <text x="270" y="70" textAnchor="middle" className="fill-slate-800 text-[11px] font-bold">{fault ? 'Fuse open' : 'Fuse intact'}</text>
      {preset === 'short' && <line x1="160" y1="110" x2="160" y2="220" stroke="#e11d48" strokeWidth="4" />}
      <text x="160" y="250" textAnchor="middle" className="fill-slate-700 text-[11px] font-bold">{preset === 'short' ? 'Live touches neutral' : fault ? 'Too much load' : 'Normal load'}</text>
    </Stage>
  );
}

export function Sim23Master({ preset = 'field' }) {
  if (preset === 'force') {
    return (
      <Stage title="Fleming’s left-hand rule sets the force">
        <line x1="240" y1="230" x2="240" y2="90" stroke="#0284c7" strokeWidth="8" markerEnd="url(#ch12-arrow)" />
        <circle cx="240" cy="160" r="16" fill="#ffffff" stroke="#b45309" strokeWidth="4" />
        <circle cx="240" cy="160" r="4" fill="#b45309" />
        <line x1="240" y1="200" x2="120" y2="200" stroke="#0f766e" strokeWidth="8" markerEnd="url(#ch12-arrow)" />
        <text x="80" y="150" className="fill-sky-800 text-[11px] font-bold">Field up</text>
        <text x="280" y="164" className="fill-amber-800 text-[11px] font-bold">Current out</text>
        <text x="160" y="230" className="fill-teal-800 text-[11px] font-bold">Force left</text>
      </Stage>
    );
  }
  if (preset === 'safety') {
    const amps = resistiveCurrent(2000);
    return (
      <Stage title="2 kW oven at 220 V exceeds a 5 A branch">
        <rect x="180" y={240 - amps * 14} width="56" height={amps * 14} fill="#fecaca" stroke="#0f172a" />
        <line x1="150" y1={240 - 5 * 14} x2="270" y2={240 - 5 * 14} stroke="#e11d48" strokeWidth="2" />
        <text x="280" y={244 - 70} className="fill-rose-700 text-[12px] font-bold">5 A rating</text>
        <text x="360" y="180" className="fill-slate-900 text-[22px] font-bold">{`${fmt(amps, 2)} A`}</text>
      </Stage>
    );
  }
  return (
    <Stage title="A current-carrying wire deflects the compass">
      <line x1="240" y1="148" x2="240" y2="212" stroke="#99f6e4" strokeWidth="2" strokeDasharray="3 3" />
      <Compass x={240} y={180} deg={90} />
      <Wire x1="240" y1="70" x2="240" y2="148" live />
      <Wire x1="240" y1="212" x2="240" y2="290" live />
      <text x="360" y="176" className="fill-teal-800 text-[12px] font-bold">Needle east</text>
    </Stage>
  );
}
