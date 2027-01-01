import { clamp01, lerp, solvePair, span } from '../leMath';
import { Caption, Chip, LinearPlot, Stage } from './leKit';

function DimArrow({ x1, y1, x2, y2, label, color = '#0f766e', labelDx = 0, labelDy = -6, anchor = 'middle' }) {
  const horiz = Math.abs(y2 - y1) < 1;
  const mx = (x1 + x2) / 2 + labelDx;
  const my = (y1 + y2) / 2 + labelDy;
  return (
    <g>
      <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={color} strokeWidth="1.8" />
      {horiz ? (
        <>
          <polygon points={`${x1},${y1} ${x1 + 6},${y1 - 3.5} ${x1 + 6},${y1 + 3.5}`} fill={color} />
          <polygon points={`${x2},${y2} ${x2 - 6},${y2 - 3.5} ${x2 - 6},${y2 + 3.5}`} fill={color} />
        </>
      ) : (
        <>
          <polygon points={`${x1},${y1} ${x1 - 3.5},${y1 + 6} ${x1 + 3.5},${y1 + 6}`} fill={color} />
          <polygon points={`${x2},${y2} ${x2 - 3.5},${y2 - 6} ${x2 + 3.5},${y2 - 6}`} fill={color} />
        </>
      )}
      <text x={mx} y={my} textAnchor={anchor} fill={color} className="text-[10.5px] font-bold">
        {label}
      </text>
    </g>
  );
}

function TermBlock({ x, y, w, h = 20, label, fill, stroke, textColor = '#0f172a', dashed = false }) {
  return (
    <g>
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        rx="5"
        fill={fill}
        stroke={stroke}
        strokeWidth="1.5"
        strokeDasharray={dashed ? '4 3' : undefined}
      />
      <text x={x + w / 2} y={y + h / 2 + 3.5} textAnchor="middle" fill={textColor} className="text-[10px] font-bold">
        {label}
      </text>
    </g>
  );
}

export function Sim11ThreeMethods({ preset = 'integer', values = {} }) {
  const isInteger = preset === 'integer';
  const focus = preset === 'subView' ? 'sub' : preset === 'elimView' ? 'elim' : 'both';
  const t = clamp01((values.progress ?? 0) / 100);

  const eq1 = isInteger ? { a: 3, b: 4, c: 10 } : { a: 1, b: 1, c: 5 };
  const eq2 = isInteger ? { a: 2, b: -2, c: 2 } : { a: 2, b: -3, c: 4 };
  const sol = solvePair(eq1, eq2);

  const draw1 = lerp(0.6, 1, span(t, 0, 0.32));
  const draw2 = lerp(0.6, 1, span(t, 0.08, 0.42));
  const reveal = lerp(0.55, 1, span(t, 0.22, 0.65));
  const cancelT = span(t, 0.25, 0.72);
  const beamTilt = lerp(isInteger ? -7 : 8, 0, span(t, 0.12, 0.68));

  const title = isInteger
    ? 'All three methods give (2, 1)'
    : focus === 'sub'
      ? 'Replace y with 5 − x'
      : focus === 'elim'
        ? 'Add the equations so y cancels'
        : 'The graph is close. Algebra is exact.';

  const subRule = isInteger ? 'y = x − 1' : 'y = 5 − x';
  const subLeft = isInteger ? '3x + 4(x − 1)' : '2x − 3(5 − x)';
  const subRight = isInteger ? '10' : '4';
  const subReduced = isInteger ? '7x − 4 = 10' : '5x − 15 = 4';

  const solText = isInteger ? '(2, 1)' : '(19/5, 6/5)';
  const decText = isInteger ? 'Exact integer grid hit' : '≈ (3.8, 1.2) vs grid (4, 1)';

  return (
    <Stage title={title}>
      <LinearPlot
        xMin={-1}
        xMax={6}
        yMin={-1}
        yMax={6}
        left={40}
        right={298}
        top={46}
        bottom={274}
        xStep={1}
        yStep={1}
        xLabel="x"
        yLabel="y"
        lines={[
          { id: 'l1', eq: eq1, color: '#0f766e', draw: draw1 },
          { id: 'l2', eq: eq2, color: '#b45309', draw: draw2 },
        ]}
        points={
          isInteger
            ? []
            : [
                {
                  key: 'grid-approx',
                  x: 4,
                  y: 1,
                  hollow: true,
                  r: 4.5,
                  color: '#64748b',
                  label: 'Grid ≈ (4, 1)',
                  dx: -2,
                  dy: 16,
                  opacity: reveal,
                },
              ]
        }
        intersection={{
          x: sol.x,
          y: sol.y,
          label: solText,
          color: isInteger ? '#0f766e' : '#be123c',
          guides: true,
          opacity: reveal,
        }}
      >
        {({ X, Y }) => (
          <g>
            {!isInteger && (
              <g opacity={reveal}>
                <circle
                  cx={X(sol.x)}
                  cy={Y(sol.y)}
                  r="13"
                  fill="none"
                  stroke="#be123c"
                  strokeWidth="1.2"
                  strokeDasharray="3 2"
                />
                <line
                  x1={X(sol.x)}
                  y1={Y(sol.y)}
                  x2={X(4)}
                  y2={Y(1)}
                  stroke="#64748b"
                  strokeWidth="1"
                  strokeDasharray="2 2"
                />
              </g>
            )}
          </g>
        )}
      </LinearPlot>

      <text x="169" y="295" textAnchor="middle" className="fill-slate-800 text-[10px] font-bold">
        {`1. Graph · ${isInteger ? '3x + 4y = 10 & 2x − 2y = 2' : 'x + y = 5 & 2x − 3y = 4'}`}
      </text>
      <text x="169" y="313" textAnchor="middle" className="fill-slate-500 text-[10px] font-medium">
        {decText}
      </text>
      <text
        x="169"
        y="331"
        textAnchor="middle"
        fill={isInteger ? '#0f766e' : '#be123c'}
        className="text-[10.5px] font-bold"
      >
        {isInteger ? 'Grid intersection is exact: (2, 1)' : 'Fractions need algebra → (19/5, 6/5)'}
      </text>

      <line x1="312" y1="42" x2="312" y2="342" stroke="#e2e8f0" strokeWidth="1" />

      <g opacity={focus === 'elim' ? 0.5 : 1}>
        <text x="326" y="56" className="fill-slate-800 text-[10.5px] font-bold">
          2. Substitution Balance
        </text>
        <text x="616" y="56" textAnchor="end" className="fill-teal-800 text-[10px] font-bold">
          {subRule}
        </text>

        <text x="470" y="76" textAnchor="middle" className="fill-slate-700 text-[10px] font-semibold">
          {`${subLeft} = ${subRight}   →   ${subReduced}`}
        </text>

        <g transform={`translate(470, 120) rotate(${beamTilt})`}>
          <line x1="-102" y1="0" x2="102" y2="0" stroke="#334155" strokeWidth="3.2" strokeLinecap="round" />
          <rect x="-126" y="-26" width="102" height="22" rx="6" fill="#ccfbf1" stroke="#0f766e" strokeWidth="1.5" />
          <text x="-75" y="-11" textAnchor="middle" className="fill-teal-900 text-[10px] font-bold">
            {subLeft}
          </text>
          <rect x="24" y="-26" width="102" height="22" rx="6" fill="#fef3c7" stroke="#b45309" strokeWidth="1.5" />
          <text x="75" y="-11" textAnchor="middle" className="fill-amber-900 text-[10px] font-bold">
            {subRight}
          </text>
        </g>
        <polygon points="470,121 459,137 481,137" fill="#334155" />
        <text x="470" y="151" textAnchor="middle" className="fill-teal-800 text-[10px] font-bold" opacity={0.4 + 0.6 * cancelT}>
          {isInteger ? 'x = 2' : 'x = 19/5'}
        </text>
      </g>

      <line x1="324" y1="158" x2="620" y2="158" stroke="#e2e8f0" strokeWidth="1" />

      <g opacity={focus === 'sub' ? 0.5 : 1}>
        <text x="326" y="176" className="fill-slate-800 text-[10.5px] font-bold">
          3. Elimination Cancellation
        </text>
        <text x="616" y="176" textAnchor="end" className="fill-indigo-800 text-[10px] font-bold">
          {isInteger ? '+4y − 4y = 0' : '+3y − 3y = 0'}
        </text>

        <text x="330" y="202" className="fill-slate-500 text-[9.5px] font-bold">
          {isInteger ? 'Eq1:' : '3×Eq1:'}
        </text>
        <text x="408" y="202" textAnchor="middle" className="fill-teal-800 text-[11.5px] font-bold">+3x</text>
        <text x="464" y="202" textAnchor="middle" className="fill-indigo-700 text-[11.5px] font-bold">
          {isInteger ? '+4y' : '+3y'}
        </text>
        <text x="504" y="202" textAnchor="middle" className="fill-slate-700 text-[11.5px] font-bold">=</text>
        <text x="542" y="202" textAnchor="middle" className="fill-slate-900 text-[11.5px] font-bold">
          {isInteger ? '10' : '15'}
        </text>

        <text x="330" y="224" className="fill-slate-500 text-[9.5px] font-bold">
          {isInteger ? '2×Eq2:' : 'Eq2:'}
        </text>
        <text x="408" y="224" textAnchor="middle" className="fill-teal-800 text-[11.5px] font-bold">
          {isInteger ? '+4x' : '+2x'}
        </text>
        <text x="464" y="224" textAnchor="middle" className="fill-rose-700 text-[11.5px] font-bold">
          {isInteger ? '−4y' : '−3y'}
        </text>
        <text x="504" y="224" textAnchor="middle" className="fill-slate-700 text-[11.5px] font-bold">=</text>
        <text x="542" y="224" textAnchor="middle" className="fill-slate-900 text-[11.5px] font-bold">4</text>

        <g opacity={0.3 + 0.7 * cancelT}>
          <line x1="446" y1="191" x2="482" y2="228" stroke="#e11d48" strokeWidth="2.2" strokeLinecap="round" />
          <line x1="482" y1="191" x2="446" y2="228" stroke="#e11d48" strokeWidth="2.2" strokeLinecap="round" />
          <text x="488" y="213" className="fill-rose-700 text-[9.5px] font-bold">0</text>
        </g>

        <line x1="382" y1="236" x2="564" y2="236" stroke="#64748b" strokeWidth="1.2" />
        <text x="408" y="254" textAnchor="middle" className="fill-teal-800 text-[12px] font-bold">
          {isInteger ? '7x' : '5x'}
        </text>
        <text x="504" y="254" textAnchor="middle" className="fill-slate-700 text-[11.5px] font-bold">=</text>
        <text x="542" y="254" textAnchor="middle" className="fill-amber-800 text-[12px] font-bold">
          {isInteger ? '14' : '19'}
        </text>
        <text x="592" y="254" textAnchor="middle" className="fill-indigo-900 text-[10.5px] font-bold">
          {isInteger ? '→ x = 2' : '→ x = 19/5'}
        </text>
      </g>

      <line x1="324" y1="274" x2="620" y2="274" stroke="#e2e8f0" strokeWidth="1" />

      <text x="390" y="314" textAnchor="middle" className="fill-slate-600 text-[10.5px] font-bold">
        Graph · Subst. · Elim.
      </text>
      <line x1="454" y1="310" x2="476" y2="310" stroke="#64748b" strokeWidth="1.5" />
      <polygon points="480,310 473,306 473,314" fill="#0f766e" />
      <Chip x={550} y={310} w={132} h={30} label={`Exact: ${solText}`} tone="teal" />
    </Stage>
  );
}

function TaxiSprite({ x, y, dist = 0, label }) {
  const wheelAngle = dist * 54;
  return (
    <g transform={`translate(${x}, ${y})`}>
      <rect x="-18" y="-15" width="36" height="12" rx="3" fill="#f59e0b" stroke="#92400e" strokeWidth="1.3" />
      <path d="M-11 -15 L-7 -22 L8 -22 L12 -15 Z" fill="#fef3c7" stroke="#92400e" strokeWidth="1.3" />
      <rect x="-4" y="-26" width="9" height="4" rx="1" fill="#0f172a" />
      <line x1="1" y1="-22" x2="1" y2="-15" stroke="#92400e" strokeWidth="1" />
      <circle cx="-10" cy="-3" r="4.2" fill="#1e293b" stroke="#e2e8f0" strokeWidth="1" />
      <circle cx="10" cy="-3" r="4.2" fill="#1e293b" stroke="#e2e8f0" strokeWidth="1" />
      <g transform={`translate(-10, -3) rotate(${wheelAngle})`}>
        <line x1="-2.5" y1="0" x2="2.5" y2="0" stroke="#94a3b8" strokeWidth="1" />
      </g>
      <g transform={`translate(10, -3) rotate(${wheelAngle})`}>
        <line x1="-2.5" y1="0" x2="2.5" y2="0" stroke="#94a3b8" strokeWidth="1" />
      </g>
      <circle cx="18" cy="-10" r="2" fill="#fde047" />
      {label && (
        <g transform="translate(0, -35)">
          <rect x="-26" y="-8" width="52" height="14" rx="4" fill="#0f172a" />
          <text y="2" textAnchor="middle" className="fill-white text-[8.5px] font-bold">{label}</text>
        </g>
      )}
    </g>
  );
}

function StackedBillBar({ x, bottomY, maxH, maxVal, fixedVal, varVal, segments, title, totalLabel, subLabel }) {
  const rawFixedH = (fixedVal / maxVal) * maxH;
  const fixedH = Math.max(18, rawFixedH);
  const totalH = Math.min(maxH, Math.max(fixedH, ((fixedVal + varVal) / maxVal) * maxH));
  const varH = Math.max(0, totalH - fixedH);
  const w = 48;
  const segCount = Math.min(segments, 15);

  return (
    <g>
      <text x={x + w / 2} y={bottomY - totalH - 18} textAnchor="middle" className="fill-slate-900 text-[10.5px] font-bold">
        {totalLabel}
      </text>
      <text x={x + w / 2} y={bottomY - totalH - 6} textAnchor="middle" className="fill-slate-500 text-[9px] font-semibold">
        {subLabel}
      </text>

      {varH > 0 && (
        <g>
          <rect x={x} y={bottomY - fixedH - varH} width={w} height={varH} rx="3" fill="#fef3c7" stroke="#b45309" strokeWidth="1.5" />
          {segCount > 1 && Array.from({ length: segCount - 1 }, (_, idx) => {
            const sy = bottomY - fixedH - ((idx + 1) / segCount) * varH;
            return <line key={idx} x1={x + 2} y1={sy} x2={x + w - 2} y2={sy} stroke="#f59e0b" strokeWidth="0.9" strokeDasharray="2 2" />;
          })}
          {varH >= 18 && (
            <text x={x + w / 2} y={bottomY - fixedH - varH / 2 + 3.5} textAnchor="middle" className="fill-amber-900 text-[9.5px] font-bold">
              {`+₹${varVal}`}
            </text>
          )}
        </g>
      )}

      <rect x={x} y={bottomY - fixedH} width={w} height={fixedH} rx="3" fill="#ccfbf1" stroke="#0f766e" strokeWidth="1.7" />
      <text x={x + w / 2} y={bottomY - fixedH / 2 + 3.5} textAnchor="middle" className="fill-teal-900 text-[9.5px] font-bold">
        {`F=₹${fixedVal}`}
      </text>
      <text x={x + w / 2} y={bottomY + 14} textAnchor="middle" className="fill-slate-700 text-[9.5px] font-bold">
        {title}
      </text>
    </g>
  );
}

export function Sim14Tariff({ preset = 'taxi', values = {} }) {
  const isLibrary = preset === 'library' || preset === 'libTrip';
  const isTrip = preset === 'taxiTrip' || preset === 'libTrip';
  const t = clamp01((values.progress ?? 0) / 100);

  if (!isLibrary) {
    const F = 5;
    const R = 10;
    const dist = Math.max(1, Math.min(30, Math.round(values.distance ?? 25)));
    const driveT = span(t, 0, 0.72);
    const d1 = preset === 'taxi' ? lerp(2.5, 10, driveT) : dist;
    const d2 = lerp(2.5, 15, driveT);
    const x0 = 76;
    const roadW = 242;
    const toRoadX = (km) => x0 + (km / 30) * roadW;

    const stageTitle = preset === 'taxi'
      ? 'Opening fee plus ₹10 for each km'
      : `${dist} km costs ₹${F + dist * R}`;

    return (
      <Stage title={stageTitle}>
        <g>
          <text x="32" y="58" className="fill-slate-800 text-[10.5px] font-bold">
            {preset === 'taxi' ? 'Two Taxi Trips on One Tariff' : `Distance Road (d = ${dist} km)`}
          </text>

          <line x1={x0} y1="68" x2={x0} y2="170" stroke="#0f766e" strokeWidth="1.5" strokeDasharray="3 2" />
          <line x1="68" y1="125" x2={x0} y2="125" stroke="#0f766e" strokeWidth="1.2" />
          <text x="64" y="128" textAnchor="end" className="fill-teal-800 text-[9.5px] font-bold">F = ₹5</text>

          {preset === 'taxi' ? (
            <>
              <rect x={x0} y="102" width={roadW} height="15" rx="4" fill="#e2e8f0" />
              <line x1={x0 + 4} y1="109.5" x2={x0 + roadW - 4} y2="109.5" stroke="#ffffff" strokeWidth="1.5" strokeDasharray="6 5" />
              <rect x={x0} y="105" width={toRoadX(d1) - x0} height="9" rx="2" fill="#f59e0b" opacity="0.35" />
              <circle cx={toRoadX(10)} cy="109.5" r="3" fill="#0f766e" />
              <TaxiSprite x={toRoadX(d1)} y={108} dist={d1} label={`${d1.toFixed(0)} km`} />

              <rect x={x0} y="146" width={roadW} height="15" rx="4" fill="#e2e8f0" />
              <line x1={x0 + 4} y1="153.5" x2={x0 + roadW - 4} y2="153.5" stroke="#ffffff" strokeWidth="1.5" strokeDasharray="6 5" />
              <rect x={x0} y="149" width={toRoadX(d2) - x0} height="9" rx="2" fill="#f59e0b" opacity="0.35" />
              <circle cx={toRoadX(15)} cy="153.5" r="3" fill="#b45309" />
              <TaxiSprite x={toRoadX(d2)} y={152} dist={d2} label={`${d2.toFixed(0)} km`} />

              <g opacity={0.4 + 0.6 * driveT}>
                <line x1={toRoadX(10)} y1="169" x2={toRoadX(15)} y2="169" stroke="#4338ca" strokeWidth="2" />
                <line x1={toRoadX(10)} y1="164" x2={toRoadX(10)} y2="173" stroke="#4338ca" strokeWidth="1.5" />
                <line x1={toRoadX(15)} y1="164" x2={toRoadX(15)} y2="173" stroke="#4338ca" strokeWidth="1.5" />
                <text x={(toRoadX(10) + toRoadX(15)) / 2 + 24} y="183" textAnchor="middle" className="fill-indigo-800 text-[9px] font-bold">
                  +5 km = +₹50 → ₹10/km
                </text>
              </g>
            </>
          ) : (
            <>
              <rect x={x0} y="114" width={roadW} height="20" rx="5" fill="#cbd5e1" />
              <line x1={x0 + 6} y1="124" x2={x0 + roadW - 6} y2="124" stroke="#ffffff" strokeWidth="1.8" strokeDasharray="7 5" />
              <rect x={x0} y="118" width={toRoadX(dist) - x0} height="12" rx="3" fill="#f59e0b" opacity="0.45" />
              <TaxiSprite x={toRoadX(dist)} y={122} dist={dist} label={`₹${F + dist * R}`} />
              {[0, 10, 20, 30].map((km) => (
                <g key={km}>
                  <line x1={toRoadX(km)} y1="136" x2={toRoadX(km)} y2="142" stroke="#64748b" />
                  <text x={toRoadX(km)} y="153" textAnchor="middle" className="fill-slate-600 text-[9px] font-semibold">
                    {`${km}`}
                  </text>
                </g>
              ))}
              <text x={x0 + roadW / 2} y="175" textAnchor="middle" className="fill-slate-700 text-[9.5px] font-bold">
                {`Base ₹5 at 0 km + ${dist} km × ₹10/km`}
              </text>
            </>
          )}
        </g>

        <LinearPlot
          xMin={0}
          xMax={30}
          yMin={0}
          yMax={320}
          left={56}
          right={320}
          top={200}
          bottom={312}
          xStep={10}
          yStep={100}
          xLabel="km"
          yLabel="₹"
          lines={[{ id: 'fare', eq: { a: 10, b: -1, c: -5 }, color: '#b45309' }]}
          intercepts={[{ key: 'base', x: 0, y: 5, color: '#0f766e', label: 'F=₹5' }]}
          points={
            preset === 'taxi'
              ? [
                  { key: 'p1', x: 10, y: 105, color: '#0f766e', label: '(10,105)', dx: -4, dy: -10 },
                  { key: 'p2', x: 15, y: 155, color: '#b45309', label: '(15,155)', dx: 22, dy: 4 },
                ]
              : []
          }
          probe={
            isTrip
              ? { x: dist, y: F + dist * R, color: '#0f766e', label: `(${dist}, ₹${F + dist * R})`, guides: true }
              : null
          }
        />
        <Caption x={184} y={338} tone="teal">
          Line starts at (0, ₹5) — fixed charge applies once!
        </Caption>

        <line x1="336" y1="42" x2="336" y2="342" stroke="#e2e8f0" strokeWidth="1" />

        <g>
          <text x="484" y="61" textAnchor="middle" className="fill-slate-800 text-[11px] font-bold">
            Stacked Bill = F + d · R
          </text>
          <rect x="366" y="70" width="12" height="10" rx="2" fill="#ccfbf1" stroke="#0f766e" />
          <text x="383" y="79" className="fill-teal-900 text-[9.5px] font-bold">Fixed F (₹5 once)</text>
          <rect x="492" y="70" width="12" height="10" rx="2" fill="#fef3c7" stroke="#b45309" />
          <text x="509" y="79" className="fill-amber-900 text-[9.5px] font-bold">d · R (₹10/km)</text>

          <line x1="364" y1="266" x2="606" y2="266" stroke="#334155" strokeWidth="1.5" />

          {preset === 'taxi' ? (
            <>
              <StackedBillBar
                x={396}
                bottomY={266}
                maxH={154}
                maxVal={170}
                fixedVal={5}
                varVal={100}
                segments={10}
                title="10 km"
                totalLabel="₹105"
                subLabel="5 + 10×10"
              />
              <StackedBillBar
                x={522}
                bottomY={266}
                maxH={154}
                maxVal={170}
                fixedVal={5}
                varVal={150}
                segments={15}
                title="15 km"
                totalLabel="₹155"
                subLabel="5 + 15×10"
              />
            </>
          ) : (
            <>
              <StackedBillBar
                x={396}
                bottomY={266}
                maxH={154}
                maxVal={320}
                fixedVal={5}
                varVal={100}
                segments={10}
                title="10 km ref"
                totalLabel="₹105"
                subLabel="5 + 100"
              />
              <StackedBillBar
                x={522}
                bottomY={266}
                maxH={154}
                maxVal={320}
                fixedVal={5}
                varVal={dist * R}
                segments={dist}
                title={`${dist} km trip`}
                totalLabel={`₹${F + dist * R}`}
                subLabel={`5 + ${dist}×10`}
              />
            </>
          )}

          <line x1="354" y1="286" x2="614" y2="286" stroke="#e2e8f0" strokeWidth="1" />
          <text x="484" y="308" textAnchor="middle" className="fill-teal-900 text-[10.5px] font-bold">
            {preset === 'taxi' ? 'Same ₹5 base on every trip' : `Total = ₹5 + ${dist} × ₹10 = ₹${F + dist * R}`}
          </text>
          <text x="484" y="325" textAnchor="middle" className="fill-slate-600 text-[9.5px] font-semibold">
            {preset === 'taxi' ? 'Extra 5 km = ₹50  ⇒  R = ₹10/km' : 'Fixed ₹5 never multiplies by distance'}
          </text>
        </g>
      </Stage>
    );
  }

  const F = 15;
  const R = 3;
  const days = Math.max(3, Math.min(12, Math.round(values.days ?? 9)));
  const extraDays = days - 3;
  const calSweep = lerp(3, 7, span(t, 0, 0.72));

  const libTitle = preset === 'library'
    ? '₹15 for 3 days, then ₹3 a day'
    : `${days} days cost ₹${F + extraDays * R}`;

  const renderCalendarRow = (y, totalDays, rowLabel, highlightLimit = totalDays) => {
    const startX = 34;
    const cellW = 21;
    const gap = 3;
    return (
      <g>
        <text x={startX} y={y - 5} className="fill-slate-700 text-[9.5px] font-bold">{rowLabel}</text>
        <rect
          x={startX - 2}
          y={y - 2}
          width={cellW * 3 + gap * 2 + 4}
          height={26}
          rx="6"
          fill="#ccfbf1"
          stroke="#0f766e"
          strokeWidth="1.6"
        />
        {[1, 2, 3].map((d) => (
          <text
            key={d}
            x={startX + (d - 1) * (cellW + gap) + cellW / 2}
            y={y + 14}
            textAnchor="middle"
            className="fill-teal-900 text-[9px] font-bold"
          >
            {`D${d}`}
          </text>
        ))}
        {Array.from({ length: 9 }, (_, i) => {
          const dayNum = i + 4;
          const cx = startX + (dayNum - 1) * (cellW + gap);
          const active = dayNum <= totalDays;
          const lit = active && dayNum <= Math.round(highlightLimit + 0.01);
          return (
            <g key={dayNum}>
              <rect
                x={cx}
                y={y}
                width={cellW}
                height={22}
                rx="4"
                fill={active ? (lit ? '#fef3c7' : '#fffbeb') : '#f1f5f9'}
                stroke={active ? '#b45309' : '#cbd5e1'}
                strokeWidth={lit ? 1.5 : 1}
                strokeDasharray={active ? undefined : '3 2'}
              />
              <text
                x={cx + cellW / 2}
                y={y + 14}
                textAnchor="middle"
                fill={active ? '#78350f' : '#94a3b8'}
                className="text-[8.5px] font-bold"
              >
                {active ? '+3' : `D${dayNum}`}
              </text>
            </g>
          );
        })}
      </g>
    );
  };

  return (
    <Stage title={libTitle}>
      <g>
        <g transform="translate(30, 50)">
          <rect x="0" y="0" width="16" height="20" rx="2" fill="#0f766e" />
          <rect x="3" y="3" width="10" height="14" rx="1" fill="#ccfbf1" />
          <line x1="5" y1="7" x2="11" y2="7" stroke="#0f766e" strokeWidth="1.2" />
          <line x1="5" y1="11" x2="11" y2="11" stroke="#0f766e" strokeWidth="1.2" />
        </g>
        <text x="54" y="61" className="fill-slate-800 text-[10.5px] font-bold">
          Lending Calendar (Days 1–3 = Fixed ₹15)
        </text>
        <text x="54" y="73" className="fill-slate-500 text-[9px] font-semibold">
          Only extra days (d − 3) add ₹3/day
        </text>

        {preset === 'library' ? (
          <>
            {renderCalendarRow(94, 7, '7 days: F + 4R = ₹27', calSweep)}
            {renderCalendarRow(138, 5, '5 days: F + 2R = ₹21', calSweep)}
            <text x="177" y="182" textAnchor="middle" className="fill-indigo-800 text-[9.5px] font-bold">
              Difference: 2 extra days = ₹6  ⇒  R = ₹3/day
            </text>
          </>
        ) : (
          <>
            {renderCalendarRow(102, days, `${days} days borrowed → ${extraDays} extra day${extraDays === 1 ? '' : 's'}`)}
            <text x="177" y="156" textAnchor="middle" className="fill-teal-900 text-[10px] font-bold">
              {`Days 1–3: ₹15 once   |   Days 4–${days}: (${days} − 3) × ₹3 = ₹${extraDays * R}`}
            </text>
            <text x="177" y="172" textAnchor="middle" className="fill-slate-600 text-[9.5px] font-semibold">
              {`d − 3 = ${extraDays} additional day${extraDays === 1 ? '' : 's'} beyond the 3-day base`}
            </text>
          </>
        )}
      </g>

      <LinearPlot
        xMin={0}
        xMax={12}
        yMin={0}
        yMax={48}
        left={56}
        right={320}
        top={200}
        bottom={312}
        xStep={3}
        yStep={15}
        xLabel="days"
        yLabel="₹"
        lines={[]}
        points={
          preset === 'library'
            ? [
                { key: 'd5', x: 5, y: 21, color: '#0f766e', label: '(5, 21)', dx: 0, dy: -10 },
                { key: 'd7', x: 7, y: 27, color: '#b45309', label: '(7, 27)', dx: 4, dy: -10 },
              ]
            : []
        }
        probe={
          isTrip
            ? { x: days, y: F + extraDays * R, color: '#0f766e', label: `(${days}, ₹${F + extraDays * R})`, guides: true }
            : null
        }
      >
        {({ X, Y }) => (
          <g>
            <line x1={X(1)} y1={Y(15)} x2={X(3)} y2={Y(15)} stroke="#0f766e" strokeWidth="3" strokeLinecap="round" />
            <line x1={X(3)} y1={Y(15)} x2={X(12)} y2={Y(42)} stroke="#b45309" strokeWidth="2.5" strokeLinecap="round" />
            <circle cx={X(3)} cy={Y(15)} r="4" fill="#0f766e" stroke="#ffffff" strokeWidth="1.5" />
            <text x={X(1.9)} y={Y(15) + 13} textAnchor="middle" className="fill-teal-800 text-[9.5px] font-bold">
              3d: ₹15
            </text>
          </g>
        )}
      </LinearPlot>
      <Caption x={184} y={338} tone="teal">
        Flat ₹15 for Days 1–3, then slope +₹3/day for d ≥ 3
      </Caption>

      <line x1="336" y1="42" x2="336" y2="342" stroke="#e2e8f0" strokeWidth="1" />

      <g>
        <text x="484" y="61" textAnchor="middle" className="fill-slate-800 text-[11px] font-bold">
          Stacked Bill = F + (d − 3) · R
        </text>
        <rect x="364" y="70" width="12" height="10" rx="2" fill="#ccfbf1" stroke="#0f766e" />
        <text x="381" y="79" className="fill-teal-900 text-[9.5px] font-bold">Fixed F (₹15, 3d)</text>
        <rect x="492" y="70" width="12" height="10" rx="2" fill="#fef3c7" stroke="#b45309" />
        <text x="509" y="79" className="fill-amber-900 text-[9.5px] font-bold">(d−3)·R (₹3/d)</text>

        <line x1="364" y1="266" x2="606" y2="266" stroke="#334155" strokeWidth="1.5" />

        {preset === 'library' ? (
          <>
            <StackedBillBar
              x={396}
              bottomY={266}
              maxH={154}
              maxVal={32}
              fixedVal={15}
              varVal={12}
              segments={4}
              title="7 days"
              totalLabel="₹27"
              subLabel="15 + 4×3"
            />
            <StackedBillBar
              x={522}
              bottomY={266}
              maxH={154}
              maxVal={32}
              fixedVal={15}
              varVal={6}
              segments={2}
              title="5 days"
              totalLabel="₹21"
              subLabel="15 + 2×3"
            />
          </>
        ) : (
          <>
            <StackedBillBar
              x={396}
              bottomY={266}
              maxH={154}
              maxVal={46}
              fixedVal={15}
              varVal={6}
              segments={2}
              title="5d ref"
              totalLabel="₹21"
              subLabel="15 + 2×3"
            />
            <StackedBillBar
              x={522}
              bottomY={266}
              maxH={154}
              maxVal={46}
              fixedVal={15}
              varVal={extraDays * R}
              segments={Math.max(1, extraDays)}
              title={`${days}d total`}
              totalLabel={`₹${F + extraDays * R}`}
              subLabel={`15 + ${extraDays}×3`}
            />
          </>
        )}

        <line x1="354" y1="286" x2="614" y2="286" stroke="#e2e8f0" strokeWidth="1" />
        <text x="484" y="308" textAnchor="middle" className="fill-teal-900 text-[10.5px] font-bold">
          {preset === 'library' ? 'Fixed ₹15 covers Days 1–3 once' : `Total = ₹15 + (${days} − 3) × ₹3 = ₹${F + extraDays * R}`}
        </text>
        <text x="484" y="325" textAnchor="middle" className="fill-slate-600 text-[9.5px] font-semibold">
          {preset === 'library' ? '7d − 5d = 2 extra days = ₹6' : 'First 3 days are inside F, not extra'}
        </text>
      </g>
    </Stage>
  );
}

export function Sim16GeometryMission({ preset = 'garden36', values = {} }) {
  const t = clamp01((values.progress ?? 0) / 100);

  if (preset === 'angles') {
    const ox = 199;
    const oy = 248;
    const protR = 128;
    const secR = 94;
    const rayR = 124;
    const deg81 = (81 * Math.PI) / 180;
    const deg99 = (99 * Math.PI) / 180;
    const px = (r, rad) => ox + r * Math.cos(rad);
    const py = (r, rad) => oy - r * Math.sin(rad);

    const rayX = px(rayR, deg81);
    const rayY = py(rayR, deg81);
    const wedgeOpacity = lerp(0.45, 1, span(t, 0.2, 0.72));

    const sectorA = `M ${ox} ${oy} L ${px(secR, deg81)} ${py(secR, deg81)} A ${secR} ${secR} 0 0 0 ${ox - secR} ${oy} Z`;
    const sectorB = `M ${ox} ${oy} L ${ox + secR} ${oy} A ${secR} ${secR} 0 0 0 ${px(secR, deg81)} ${py(secR, deg81)} Z`;
    const diffWedge = `M ${ox} ${oy} L ${px(72, deg81)} ${py(72, deg81)} A 72 72 0 0 0 ${px(72, deg99)} ${py(72, deg99)} Z`;

    const ticks = [0, 30, 60, 90, 120, 150, 180];

    return (
      <Stage title="The angles add to 180° and differ by 18°">
        <g>
          <text x="199" y="62" textAnchor="middle" className="fill-slate-800 text-[11px] font-bold">
            Protractor on a Straight Line (180°)
          </text>

          <path
            d={`M ${ox - protR} ${oy} A ${protR} ${protR} 0 0 1 ${ox + protR} ${oy}`}
            fill="#f8fafc"
            stroke="#cbd5e1"
            strokeWidth="1.5"
          />

          {Array.from({ length: 19 }, (_, idx) => {
            const deg = idx * 10;
            const rad = (deg * Math.PI) / 180;
            const inner = deg % 30 === 0 ? protR - 9 : protR - 5;
            return (
              <line
                key={deg}
                x1={px(inner, rad)}
                y1={py(inner, rad)}
                x2={px(protR, rad)}
                y2={py(protR, rad)}
                stroke={deg === 90 ? '#64748b' : '#94a3b8'}
                strokeWidth={deg % 30 === 0 ? 1.4 : 0.9}
              />
            );
          })}

          {ticks.map((deg) => {
            const rad = (deg * Math.PI) / 180;
            return (
              <text
                key={`lbl-${deg}`}
                x={px(protR + 14, rad)}
                y={py(protR + 14, rad) + 3}
                textAnchor="middle"
                className="fill-slate-500 text-[8.5px] font-bold"
              >
                {`${deg}°`}
              </text>
            );
          })}

          <path d={sectorA} fill="rgba(15, 118, 110, 0.22)" stroke="#0f766e" strokeWidth="1.4" />
          <path d={sectorB} fill="rgba(180, 83, 9, 0.22)" stroke="#b45309" strokeWidth="1.4" />
          <path d={diffWedge} fill="rgba(225, 29, 72, 0.26)" stroke="#e11d48" strokeWidth="1.2" opacity={wedgeOpacity} />

          <line
            x1={ox}
            y1={oy}
            x2={ox}
            y2={oy - rayR}
            stroke="#64748b"
            strokeWidth="1.4"
            strokeDasharray="4 3"
          />

          <line x1={ox - 144} y1={oy} x2={ox + 144} y2={oy} stroke="#0f172a" strokeWidth="2.6" strokeLinecap="round" />
          <polygon points={`${ox - 150},${oy} ${ox - 142},${oy - 4} ${ox - 142},${oy + 4}`} fill="#0f172a" />
          <polygon points={`${ox + 150},${oy} ${ox + 142},${oy - 4} ${ox + 142},${oy + 4}`} fill="#0f172a" />

          <line x1={ox} y1={oy} x2={rayX} y2={rayY} stroke="#0f766e" strokeWidth="3" strokeLinecap="round" />
          <circle cx={ox} cy={oy} r="4.5" fill="#0f172a" stroke="#ffffff" strokeWidth="1.5" />

          <text x={px(56, (130 * Math.PI) / 180)} y={py(56, (130 * Math.PI) / 180)} textAnchor="middle" className="fill-teal-900 text-[11px] font-bold">
            A = 99°
          </text>
          <text x={px(56, (38 * Math.PI) / 180)} y={py(56, (38 * Math.PI) / 180)} textAnchor="middle" className="fill-amber-900 text-[11px] font-bold">
            B = 81°
          </text>

          <text x="199" y="281" textAnchor="middle" className="fill-rose-700 text-[10.5px] font-bold" opacity={wedgeOpacity}>
            A − B = 9° + 9° = 18°
          </text>
          <text x="199" y="322" textAnchor="middle" className="fill-slate-600 text-[10px] font-bold">
            90° ± 9° splits 180° with an exact 18° difference
          </text>
        </g>

        <line x1="382" y1="42" x2="382" y2="340" stroke="#e2e8f0" strokeWidth="1" />

        <g>
          <text x="400" y="62" className="fill-teal-800 text-[10.5px] font-bold">1. Linear Pair (Supplementary)</text>
          <text x="506" y="88" textAnchor="middle" className="fill-slate-900 text-[14px] font-bold">A + B = 180°</text>
          <text x="506" y="109" textAnchor="middle" className="fill-slate-500 text-[9.5px] font-semibold">Both arms lie on a straight line</text>
        </g>

        <line x1="394" y1="128" x2="618" y2="128" stroke="#e2e8f0" strokeWidth="1" />

        <g>
          <text x="400" y="150" className="fill-amber-800 text-[10.5px] font-bold">2. Given Difference</text>
          <text x="506" y="176" textAnchor="middle" className="fill-slate-900 text-[14px] font-bold">A − B = 18°</text>
          <text x="506" y="197" textAnchor="middle" className="fill-slate-500 text-[9.5px] font-semibold">Larger angle exceeds smaller by 18°</text>
        </g>

        <line x1="394" y1="216" x2="618" y2="216" stroke="#e2e8f0" strokeWidth="1" />

        <g>
          <text x="400" y="238" className="fill-slate-800 text-[10.5px] font-bold">3. Add &amp; Verify</text>
          <text x="506" y="264" textAnchor="middle" className="fill-slate-800 text-[11.5px] font-bold">
            2A = 198°  ⇒  A = 99°
          </text>
          <text x="506" y="285" textAnchor="middle" className="fill-slate-800 text-[11.5px] font-bold">
            B = 180° − 99° = 81°
          </text>
          <Caption x={506} y={322} tone="teal">
            99° + 81° = 180° ✓  ·  99° − 81° = 18° ✓
          </Caption>
        </g>
      </Stage>
    );
  }

  const half = preset === 'garden30' ? 30 : 36;
  const diff = preset === 'explore' ? (values.diff ?? 4) : preset === 'garden30' ? 6 : 4;
  const L = (half + diff) / 2;
  const W = (half - diff) / 2;

  const scale = 8.6;
  const wPx = L * scale;
  const hPx = W * scale;
  const cx = 216;
  const cy = 156;
  const rectX = cx - wPx / 2;
  const rectY = cy - hPx / 2;

  const trace = preset === 'explore' ? 1 : lerp(0.55, 1, span(t, 0, 0.72));
  const halfPerimLen = wPx + hPx;
  const shownTraceLen = halfPerimLen * trace;

  const stripeCount = Math.max(4, Math.floor(L / 4));
  const barX = 88;

  const gardenTitle = `Length ${L} m, width ${W} m`;

  return (
    <Stage title={gardenTitle}>
      <g>
        <rect
          x={rectX}
          y={rectY}
          width={wPx}
          height={hPx}
          rx="3"
          fill="#dcfce7"
          stroke="#15803d"
          strokeWidth="2.2"
        />

        {Array.from({ length: stripeCount }, (_, idx) => {
          if (idx % 2 === 1) return null;
          const sx = rectX + (idx / stripeCount) * wPx;
          const sw = Math.min(wPx / stripeCount, rectX + wPx - sx);
          return (
            <rect
              key={idx}
              x={sx}
              y={rectY + 2}
              width={sw}
              height={Math.max(0, hPx - 4)}
              fill="#bbf7d0"
              opacity="0.55"
            />
          );
        })}

        {[
          [rectX + 10, rectY + 10],
          [rectX + wPx - 10, rectY + 10],
          [rectX + 10, rectY + hPx - 10],
          [rectX + wPx - 10, rectY + hPx - 10],
        ].map(([bx, by], idx) => (
          <circle key={idx} cx={bx} cy={by} r="4" fill="#16a34a" opacity="0.65" />
        ))}

        <path
          d={`M ${rectX} ${rectY} L ${rectX + wPx} ${rectY} L ${rectX + wPx} ${rectY + hPx}`}
          fill="none"
          stroke="#0f766e"
          strokeWidth="4.2"
          strokeLinecap="round"
          strokeDasharray={`${shownTraceLen} ${halfPerimLen + 10}`}
        />

        <text x={cx} y={cy - 4} textAnchor="middle" className="fill-emerald-950 text-[11px] font-bold">
          {`${L} m × ${W} m`}
        </text>
        <text x={cx} y={cy + 12} textAnchor="middle" className="fill-emerald-800 text-[9.5px] font-semibold">
          {`Half-perimeter L + W = ${half} m`}
        </text>

        <DimArrow
          x1={rectX}
          y1={rectY - 14}
          x2={rectX + wPx}
          y2={rectY - 14}
          label={`L = ${L} m`}
          color="#0f766e"
          labelDy={-6}
        />
        <DimArrow
          x1={rectX - 15}
          y1={rectY}
          x2={rectX - 15}
          y2={rectY + hPx}
          label={`W=${W}m`}
          color="#b45309"
          labelDx={-6}
          labelDy={3}
          anchor="end"
        />

        <text x="34" y="261" className="fill-slate-700 text-[9.5px] font-bold">
          Compare L and W:
        </text>
        <TermBlock x={barX} y={268} w={L * scale} h={19} label={`L = ${L} m`} fill="#ccfbf1" stroke="#0f766e" />
        <TermBlock x={barX} y={292} w={W * scale} h={19} label={`W = ${W} m`} fill="#fef3c7" stroke="#b45309" />
        {diff > 0 ? (
          <TermBlock
            x={barX + W * scale}
            y={292}
            w={diff * scale}
            h={19}
            label={diff >= 4 ? `L−W=${diff}` : `${diff}`}
            fill="#ffe4e6"
            stroke="#e11d48"
            textColor="#9f1239"
            dashed
          />
        ) : (
          <text x={barX + W * scale + 10} y={305} className="fill-teal-800 text-[10px] font-bold">
            Square (L − W = 0 m)
          </text>
        )}
        <text x="199" y="330" textAnchor="middle" className="fill-slate-600 text-[9.5px] font-semibold">
          {`Teal path traces half-perimeter: L + W = ${half} m`}
        </text>
      </g>

      <line x1="382" y1="42" x2="382" y2="340" stroke="#e2e8f0" strokeWidth="1" />

      <g>
        <text x="400" y="62" className="fill-teal-800 text-[10.5px] font-bold">1. Half-Perimeter</text>
        <text x="506" y="88" textAnchor="middle" className="fill-slate-900 text-[14px] font-bold">
          {`L + W = ${half} m`}
        </text>
        <text x="506" y="109" textAnchor="middle" className="fill-slate-500 text-[9.5px] font-semibold">
          {`Full perimeter = 2(L + W) = ${2 * half} m`}
        </text>
      </g>

      <line x1="394" y1="128" x2="618" y2="128" stroke="#e2e8f0" strokeWidth="1" />

      <g>
        <text x="400" y="150" className="fill-amber-800 text-[10.5px] font-bold">2. Length − Width</text>
        <text x="506" y="176" textAnchor="middle" className="fill-slate-900 text-[14px] font-bold">
          {`L − W = ${diff} m`}
        </text>
        <text x="506" y="197" textAnchor="middle" className="fill-slate-500 text-[9.5px] font-semibold">
          {diff === 0 ? 'Equal sides form a square' : `Length exceeds width by ${diff} m`}
        </text>
      </g>

      <line x1="394" y1="216" x2="618" y2="216" stroke="#e2e8f0" strokeWidth="1" />

      <g>
        <text x="400" y="238" className="fill-slate-800 text-[10.5px] font-bold">3. Solve &amp; Verify</text>
        <text x="506" y="264" textAnchor="middle" className="fill-slate-800 text-[11px] font-bold">
          {`2L = ${half} + ${diff} = ${half + diff}  ⇒  L = ${L} m`}
        </text>
        <text x="506" y="285" textAnchor="middle" className="fill-slate-800 text-[11px] font-bold">
          {`W = ${half} − ${L} = ${W} m`}
        </text>
        <Caption x={506} y={322} tone="teal">
          {`L + W = ${L + W} m ✓  ·  L − W = ${L - W} m ✓`}
        </Caption>
      </g>
    </Stage>
  );
}
