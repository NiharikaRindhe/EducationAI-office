import { lerp, span } from '../../Chapter02/polyMath';
import { Stage } from '../../Chapter02/sims/polyKit';
import { Caption } from '../../Chapter01/sims/mathKit';
import { formatNum } from '../qeMath';

function Badge({ x, y, w, label, tone = 'teal' }) {
  const fill = tone === 'rose' ? '#ffe4e6' : tone === 'amber' ? '#fef3c7' : '#ccfbf1';
  const stroke = tone === 'rose' ? '#e11d48' : tone === 'amber' ? '#b45309' : '#0f766e';
  return (
    <g transform={`translate(${x}, ${y})`}>
      <rect x={-w / 2} y="-13" width={w} height="26" rx="8" fill={fill} stroke={stroke} strokeWidth="1.5" />
      <text y="4" textAnchor="middle" className="fill-slate-900 text-[11px] font-bold">{label}</text>
    </g>
  );
}

const HALLS = {
  hall300: { breadth: 12, length: 25, area: 300, neg: '−12.5 m', rule: 'length = 2 × breadth + 1' },
  hall528: { breadth: 16, length: 33, area: 528, neg: '−16.5 m', rule: 'length = 2 × breadth + 1' },
  grove: { breadth: 20, length: 40, area: 800, neg: '−20 m', rule: 'length = 2 × breadth' },
};

export function Sim10Hall({ preset, values }) {
  const progress = values.progress ?? 100;
  const resizing = preset === 'resize';
  const scene = resizing
    ? {
      breadth: values.breadth ?? 12,
      length: 2 * (values.breadth ?? 12) + 1,
      area: (values.breadth ?? 12) * (2 * (values.breadth ?? 12) + 1),
      neg: '−12.5 m',
      rule: 'length = 2 × breadth + 1',
      target: 300,
    }
    : { ...HALLS[preset], target: HALLS[preset].area };
  const showNeg = resizing ? false : progress >= 48;
  const grown = resizing ? 1 : span(progress, 40, 100);
  const scale = Math.min(12, 260 / Math.max(scene.length, 1), 140 / Math.max(scene.breadth, 1));
  const w = scene.length * scale * grown;
  const h = scene.breadth * scale * grown;
  const x = 250;
  const y = 286 - h;
  const hit = scene.area === scene.target && (resizing || grown > 0.95);

  return (
    <Stage title={`${scene.rule} · target ${scene.target} m²`}>
      <line x1="70" y1="286" x2="590" y2="286" stroke="#94a3b8" strokeWidth="2" />
      <rect x={x} y={y} width={Math.max(w, 0)} height={Math.max(h, 0)} fill={hit ? '#ccfbf1' : '#e0f2fe'} stroke="#0f766e" strokeWidth="2" />
      {grown > 0.2 && (
        <g>
          <text x={x + w / 2} y={y + h / 2 + 4} textAnchor="middle" className="fill-slate-900 text-[13px] font-bold">{scene.area} m²</text>
          <text x={x + w / 2} y={306} textAnchor="middle" className="fill-slate-600 text-[11px] font-bold">{scene.length} m</text>
          <text x={x - 8} y={y + h / 2} textAnchor="end" className="fill-slate-600 text-[11px] font-bold">{scene.breadth} m</text>
        </g>
      )}
      {showNeg && <Badge x={150} y={120} w={150} label={`${scene.neg} rejected`} tone="rose" />}
      <Badge x={470} y={120} w={170} label={hit ? 'Area matches' : resizing ? `${scene.area} m² so far` : `Target ${scene.target} m²`} tone={hit ? 'teal' : 'amber'} />
      <Caption x={320} y={338}>
        {showNeg ? 'The negative root is a number, not a length' : 'Positive breadth and length only'}
      </Caption>
    </Stage>
  );
}

const MARBLES = {
  prod124: { first: [9, 36], second: [36, 9], left: [4, 31], product: 124 },
  prod150: { first: [10, 35], second: [35, 10], left: [5, 30], product: 150 },
};

function Jar({ x, y, count, name }) {
  return (
    <g transform={`translate(${x}, ${y})`}>
      <path d="M-28,-20 H28 L22,48 H-22 Z" fill="#f0fdfa" stroke="#0f766e" strokeWidth="2" />
      <ellipse cx="0" cy="-20" rx="28" ry="8" fill="#ccfbf1" stroke="#0f766e" strokeWidth="2" />
      <text y="22" textAnchor="middle" className="fill-slate-900 text-[16px] font-bold">{count}</text>
      <text y="68" textAnchor="middle" className="fill-slate-600 text-[11px] font-bold">{name}</text>
    </g>
  );
}

export function Sim11Marbles({ preset, values }) {
  const progress = values.progress ?? 100;
  const scene = MARBLES[preset];
  const lost = span(progress, 16, 48);
  const both = progress >= 80;
  const counts = scene.first.map((count) => Math.round(count - lost * 5));
  const names = ['John', 'Jivanti'];

  return (
    <Stage title={both ? `Both shares leave product ${scene.product}` : '45 marbles, then 5 leave each tray'}>
      {!both && names.map((name, index) => (
        <g key={name}>
          <Jar x={220 + index * 200} y={150} count={counts[index]} name={name} />
          {Array.from({ length: 5 }, (_, dot) => (
            <circle
              key={dot}
              cx={220 + index * 200 + (dot - 2) * 12}
              cy={lerp(150, 70, lost)}
              r="5"
              fill="#0f766e"
              opacity={lost === 0 ? 0 : 1}
            />
          ))}
        </g>
      ))}
      {both && [scene.first, scene.second].map((pair, row) => (
        <g key={pair.join('-')}>
          <Jar x={180} y={110 + row * 100} count={pair[0]} name="John" />
          <Jar x={320} y={110 + row * 100} count={pair[1]} name="Jivanti" />
          <text x={470} y={118 + row * 100} className="fill-slate-700 text-[12px] font-bold">
            left {scene.left[0]} × {scene.left[1]}
          </text>
        </g>
      ))}
      <Caption x={320} y={338} tone="teal">
        {both ? `${scene.left[0]} × ${scene.left[1]} = ${scene.product}` : lost > 0.9 ? 'Five have left each tray' : 'Start with a whole share of 45'}
      </Caption>
    </Stage>
  );
}

function Crate({ x, y, count, unit, total, ok = true }) {
  return (
    <g transform={`translate(${x}, ${y})`} opacity={ok ? 1 : 0.85}>
      <rect x="-70" y="-36" width="140" height="78" rx="10" fill={ok ? '#f0fdfa' : '#fff1f2'} stroke={ok ? '#0f766e' : '#e11d48'} strokeWidth="2" />
      <text y="-12" textAnchor="middle" className="fill-slate-900 text-[13px] font-bold">{ok ? `${count} items` : `${count} rejected`}</text>
      <text y="8" textAnchor="middle" className="fill-slate-600 text-[11px] font-bold">{ok ? `₹${unit} each` : 'not a count'}</text>
      <text y="28" textAnchor="middle" className="fill-slate-900 text-[12px] font-bold">{ok ? `total ₹${total}` : ''}</text>
      {!ok && <line x1="-50" y1="-24" x2="50" y2="24" stroke="#e11d48" strokeWidth="3" />}
    </g>
  );
}

export function Sim12Factory({ preset, values }) {
  const progress = values.progress ?? 100;
  const toys = preset === 'toys';
  const showSecond = toys && progress >= 55;

  return (
    <Stage title={toys ? 'x(55 − x) = 750' : 'x(2x + 3) = 90'}>
      {toys ? (
        <g>
          <Crate x={showSecond ? 200 : 320} y={170} count={25} unit={30} total={750} />
          {showSecond && <Crate x={450} y={170} count={30} unit={25} total={750} />}
        </g>
      ) : (
        <g>
          <Crate x={200} y={170} count={6} unit={15} total={90} />
          {progress >= 50 && <Crate x={450} y={170} count="−7.5" ok={false} />}
        </g>
      )}
      <Caption x={320} y={280} tone="teal">
        {toys
          ? (showSecond ? '25 × 30 = 750 and 30 × 25 = 750' : '25 toys × ₹30 = ₹750')
          : '6 × 15 = 90. −7.5 is not a number of articles'}
      </Caption>
    </Stage>
  );
}

function Train({ x, y, label }) {
  return (
    <g transform={`translate(${x}, ${y})`}>
      <rect x="-18" y="-16" width="36" height="22" rx="4" fill="#0f766e" />
      <circle cx="-10" cy="8" r="4" fill="#134e4a" />
      <circle cx="10" cy="8" r="4" fill="#134e4a" />
      <text y="-22" textAnchor="middle" className="fill-slate-800 text-[10px] font-bold">{label}</text>
    </g>
  );
}

export function Sim13Train({ preset, values }) {
  const progress = values.progress ?? 100;
  const speed = preset === 'diff2' ? 48 : preset === 'try' ? (values.speed ?? 40) : 40;
  const slow = speed - 8;
  const tFast = 480 / speed;
  const tSlow = 480 / slow;
  const hours = progress <= 62
    ? lerp(0, tFast, progress / 62)
    : lerp(tFast, tSlow, (progress - 62) / 38);
  const fastPos = Math.min(1, hours / tFast);
  const slowPos = Math.min(1, hours / tSlow);
  const gap = tSlow - tFast;
  const negative = -3840 / (gap * speed);
  const track = (pos) => lerp(90, 470, pos);

  return (
    <Stage title={`${speed} km/h and ${slow} km/h over 480 km`}>
      <line x1="90" y1="120" x2="500" y2="120" stroke="#cbd5e1" strokeWidth="4" />
      <line x1="90" y1="190" x2="500" y2="190" stroke="#cbd5e1" strokeWidth="4" />
      <Train x={track(fastPos)} y={112} label={fastPos >= 0.999 ? `${formatNum(tFast)} h` : `${speed} km/h`} />
      <Train x={track(slowPos)} y={182} label={slowPos >= 0.999 ? `${formatNum(tSlow)} h` : `${slow} km/h`} />
      <Badge x={320} y={250} w={220} label={`Difference ${formatNum(gap)} h`} />
      {progress > 80 && <Badge x={320} y={292} w={230} label={`${formatNum(negative)} km/h rejected`} tone="rose" />}
    </Stage>
  );
}

const PARK_SCALE = 210 / 13;
const PARK_X = 215;
const PARK_Y = 168;

function rightAngle(at, towardA, towardB) {
  const toward = (from, to) => {
    const dx = to.x - from.x;
    const dy = to.y - from.y;
    const length = Math.hypot(dx, dy) || 1;
    return { x: dx / length, y: dy / length };
  };
  const ua = toward(at, towardA);
  const ub = toward(at, towardB);
  const size = 14;
  const p1 = { x: at.x + ua.x * size, y: at.y + ua.y * size };
  const p2 = { x: p1.x + ub.x * size, y: p1.y + ub.y * size };
  const p3 = { x: at.x + ub.x * size, y: at.y + ub.y * size };
  return `M ${p1.x} ${p1.y} L ${p2.x} ${p2.y} L ${p3.x} ${p3.y}`;
}

function parkPoint(metresX, metresY) {
  return { x: PARK_X + metresX * PARK_SCALE, y: PARK_Y - metresY * PARK_SCALE };
}

export function Sim15Park({ preset, values }) {
  const progress = values.progress ?? 100;
  if (preset === 'triangle') {
    const grown = span(progress, 0, 100);
    const base = 220 * grown;
    const height = (220 * 5 / 12) * grown;
    return (
      <Stage title="Right triangle, hypotenuse 13 cm">
        <path d={`M 160 280 H ${160 + base} V ${280 - height} Z`} fill="#f0fdfa" stroke="#0f766e" strokeWidth="2" />
        {grown > 0.7 && (
          <g>
            <path d={`M ${160 + base - 16} 280 V ${280 - 16} H ${160 + base}`} fill="none" stroke="#0f766e" />
            <text x={160 + base / 2} y={298} textAnchor="middle" className="fill-slate-700 text-[12px] font-bold">12 cm</text>
            <text x={160 + base + 16} y={280 - height / 2} className="fill-slate-700 text-[12px] font-bold">5 cm</text>
            <text x={160 + base / 2 - 20} y={250 - height / 2} className="fill-slate-700 text-[12px] font-bold">13 cm</text>
          </g>
        )}
        <Caption x={320} y={338} tone="teal">5² + 12² = 25 + 144 = 169 = 13²</Caption>
      </Stage>
    );
  }

  if (preset === 'none') {
    const a = parkPoint(0, 0);
    const b = parkPoint(13, 0);
    const c = parkPoint(6.5, 0);
    return (
      <Stage title="Difference 14 m does not fit on a 13 m diameter">
        <circle cx={c.x} cy={c.y} r={6.5 * PARK_SCALE} fill="#f8fafc" stroke="#0f766e" strokeWidth="2" />
        <line x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke="#334155" strokeWidth="2" />
        <text x={a.x} y={a.y + 18} textAnchor="middle" className="fill-slate-800 text-[12px] font-bold">A</text>
        <text x={b.x} y={b.y + 18} textAnchor="middle" className="fill-slate-800 text-[12px] font-bold">B</text>
        <rect x="160" y="308" width="220" height="12" rx="6" fill="#0f766e" />
        <text x="385" y="319" className="fill-slate-700 text-[11px] font-bold">13 m</text>
        <text x="430" y="319" className="fill-rose-700 text-[12px] font-bold">14 m</text>
        <Caption x={320} y={346} tone="amber">Both solutions are negative lengths</Caption>
      </Stage>
    );
  }

  const t = span(progress, 10, 70);
  const end = Math.atan2(60 / 13, 144 / 13 - 6.5);
  const angle = lerp(Math.PI / 2, end, t);
  const pole = parkPoint(6.5 + 6.5 * Math.cos(angle), 6.5 * Math.sin(angle));
  const a = parkPoint(0, 0);
  const b = parkPoint(13, 0);
  const centre = parkPoint(6.5, 0);
  const placed = t > 0.98;
  const mirror = parkPoint(144 / 13, -60 / 13);

  return (
    <Stage title="AB is a diameter, so angle at P is 90°">
      <circle cx={centre.x} cy={centre.y} r={6.5 * PARK_SCALE} fill="#f8fafc" stroke="#94a3b8" strokeWidth="2" />
      <line x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke="#334155" strokeWidth="2" />
      {t > 0 && (
        <g>
          <line x1={a.x} y1={a.y} x2={pole.x} y2={pole.y} stroke="#0f766e" strokeWidth="2" />
          <line x1={b.x} y1={b.y} x2={pole.x} y2={pole.y} stroke="#0f766e" strokeWidth="2" />
          <circle cx={pole.x} cy={pole.y} r="5" fill="#0f766e" />
          {placed && (
            <path d={rightAngle(pole, a, b)} fill="none" stroke="#0f766e" strokeWidth="2" />
          )}
          {placed && <circle cx={mirror.x} cy={mirror.y} r="5" fill="none" stroke="#0f766e" strokeWidth="2" />}
        </g>
      )}
      <text x={a.x - 12} y={a.y + 16} className="fill-slate-800 text-[12px] font-bold">A</text>
      <text x={b.x + 6} y={b.y + 16} className="fill-slate-800 text-[12px] font-bold">B</text>
      {t > 0 && <text x={pole.x + 8} y={pole.y - 8} className="fill-slate-800 text-[12px] font-bold">P</text>}
      <Caption x={320} y={338} tone="teal">
        {placed ? 'BP = 5 m, AP = 12 m. 5² + 12² = 13²' : 'Move P onto the circle'}
      </Caption>
    </Stage>
  );
}

const AREAS = {
  area400: { target: 400, d: '0', width: 20, height: 20, possible: true },
  area399: { target: 399, d: '4', width: 19, height: 21, possible: true },
  area401: { target: 401, d: '−4', width: 20, height: 20, possible: false },
};

function Person({ x, y, scale, label }) {
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      <circle cy="-34" r="10" fill="#f8fafc" stroke="#0f766e" strokeWidth="2" />
      <path d="M-14,-20 Q0,-4 14,-20 L10,8 H-10 Z" fill="#ccfbf1" stroke="#0f766e" strokeWidth="2" />
      <text y="26" textAnchor="middle" className="fill-slate-800 text-[12px] font-bold">{label}</text>
    </g>
  );
}

export function Sim16Possible({ preset, values }) {
  const progress = values.progress ?? 100;
  const ages = preset === 'age48' || preset === 'age36';
  if (ages) {
    const possible = preset === 'age36';
    const grown = span(progress, 0, 100);
    return (
      <Stage title={possible ? 'Both are 10 now, and 6 four years ago' : 'Four years ago the product cannot reach 48'}>
        <Person x={180} y={150} scale={1.3} label="10 now" />
        <Person x={300} y={150} scale={1.3} label="10 now" />
        <Person x={430} y={190} scale={lerp(0.4, 1, grown)} label="6 then" />
        <Person x={540} y={190} scale={lerp(0.4, 1, grown)} label="6 then" />
        <Badge x={320} y={280} w={240} label={possible ? '6 × 6 = 36' : 'Largest product is 36'} tone={possible ? 'teal' : 'amber'} />
        <Badge x={320} y={318} w={220} label={possible ? 'D = 0' : 'D = −48'} tone={possible ? 'teal' : 'rose'} />
      </Stage>
    );
  }

  const scene = AREAS[preset];
  const grown = span(progress, 0, 100);
  const width = lerp(8, scene.width, grown);
  const height = lerp(32, scene.height, grown);
  const area = Math.round(width * height);
  const scale = 6;
  const x = 180;
  const y = 250 - height * scale;

  return (
    <Stage title={`Perimeter 80 m · target area ${scene.target} m²`}>
      <rect x={180} y={250 - 20 * scale} width={20 * scale} height={20 * scale} fill="none" stroke="#cbd5e1" strokeDasharray="4 3" />
      <rect x={x} y={y} width={width * scale} height={height * scale} fill={scene.possible && grown > 0.95 ? '#ccfbf1' : '#f0f9ff'} stroke="#0f766e" strokeWidth="2" />
      <text x={x + (width * scale) / 2} y={y + (height * scale) / 2} textAnchor="middle" className="fill-slate-900 text-[12px] font-bold">
        {grown > 0.95 && scene.possible ? `${scene.width} × ${scene.height}` : `${formatNum(area)} m²`}
      </text>
      <Badge x={470} y={120} w={150} label={`D = ${scene.d}`} tone={scene.possible ? 'teal' : 'rose'} />
      <Caption x={320} y={300} tone={scene.possible ? 'teal' : 'amber'}>
        {scene.possible ? 'The sides fit the perimeter and the area' : 'The square 20 × 20 is only 400 m²'}
      </Caption>
    </Stage>
  );
}
