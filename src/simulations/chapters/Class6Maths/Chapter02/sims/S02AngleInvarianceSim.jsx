import { useMemo, useState } from 'react';
import { LabShell, Pill, Scene, SliderControl } from '../../Chapter01/sims/MathUI';
import { describeArcMath, describeSectorMath, polarMath } from './geomUtils';

function AngleFigure({ cx, cy, baseDeg, openDeg, armLen, color, fillColor, vertexLabel, aLbl, bLbl, radiusHighlight }) {
  const p1 = polarMath(cx, cy, armLen, baseDeg);
  const p2 = polarMath(cx, cy, armLen, baseDeg + openDeg);
  return (
    <g>
      <path d={describeSectorMath(cx, cy, Math.min(34, armLen * 0.45), baseDeg, baseDeg + openDeg)} fill={fillColor} />
      <path d={describeArcMath(cx, cy, Math.min(34, armLen * 0.45), baseDeg, baseDeg + openDeg)} fill="none" stroke={color} strokeWidth={2} />
      {radiusHighlight ? (
        <g>
          <circle cx={cx} cy={cy} r={radiusHighlight} fill="none" stroke="#94a3b8" strokeDasharray="5 4" strokeWidth={1.5} />
          <path d={describeArcMath(cx, cy, radiusHighlight, baseDeg, baseDeg + openDeg)} fill="none" stroke={color} strokeWidth={4} strokeLinecap="round" />
        </g>
      ) : null}
      <line x1={cx} y1={cy} x2={p1.x} y2={p1.y} stroke={color} strokeWidth={3.5} strokeLinecap="round" />
      <line x1={cx} y1={cy} x2={p2.x} y2={p2.y} stroke={color} strokeWidth={3.5} strokeLinecap="round" />
      <circle cx={cx} cy={cy} r={5} fill="#0f172a" stroke="#ffffff" strokeWidth={1.5} />
      {vertexLabel && (
        <text x={cx - 12} y={cy + 16} className="fill-slate-700 font-mono text-[12px] font-bold">
          {vertexLabel}
        </text>
      )}
      {aLbl && (
        <text x={p1.x + 8} y={p1.y + 4} className="fill-slate-500 font-mono text-[11px] font-bold">
          {aLbl}
        </text>
      )}
      {bLbl && (
        <text x={p2.x + 6} y={p2.y - 6} className="fill-slate-500 font-mono text-[11px] font-bold">
          {bLbl}
        </text>
      )}
    </g>
  );
}

const TEAL_LEN = 76;

export function S02AngleInvarianceSim() {
  const [mode, setMode] = useState('overlay'); // 'overlay' | 'arc'
  const [deg1, setDeg1] = useState(50);
  const [deg2, setDeg2] = useState(50);
  const [len2, setLen2] = useState(142);
  const [alignPct, setAlignPct] = useState(0);

  const t = alignPct / 100;
  const cx1 = 155;
  const cy1 = 228;
  const cx2 = 460 + (cx1 - 460) * t;
  const cy2 = 228 + (cy1 - 228) * t;
  const base2 = 25 * (1 - t); // rotates smoothly to match base1 = 0°

  const arcRadius = 74;
  const arcLen1 = (arcRadius * deg1 * Math.PI) / 180;
  const arcLen2 = (arcRadius * deg2 * Math.PI) / 180;
  const showVertexLetters = mode === 'overlay' && alignPct <= 85;

  const relation = useMemo(() => {
    const lbl1 = showVertexLetters ? '∠AOB' : 'Angle 1';
    const lbl2 = showVertexLetters ? '∠PQR' : 'Angle 2';
    if (deg1 === deg2) return `Equal Angles (${lbl1} = ${lbl2})!`;
    return deg2 > deg1 ? `${lbl2} > ${lbl1} (wider turn)` : `${lbl1} > ${lbl2} (wider turn)`;
  }, [deg1, deg2, showVertexLetters]);

  const noteText =
    mode === 'overlay'
      ? `${relation} Notice how long arms (${len2} px) vs short arms (${TEAL_LEN} px) do NOT change the angle — only the amount of turn counts.`
      : `${relation} Equal-radius arcs (r = 74) measure ${arcLen1.toFixed(1)} vs ${arcLen2.toFixed(1)} units — ${
          deg1 === deg2
            ? 'equal openings intercept identical arc lengths!'
            : 'larger opening intercepts a strictly longer arc.'
        }`;

  return (
    <LabShell
      question="Does arm length change angle size, and how do overlay and equal-radius circles compare openings?"
      note={noteText}
    >
      <div className="flex flex-wrap items-center justify-center gap-2">
        <Pill active={mode === 'overlay'} onClick={() => setMode('overlay')}>
          Overlay Superimpose
        </Pill>
        <Pill active={mode === 'arc'} onClick={() => setMode('arc')}>
          Equal-Radius Circles (Cranes)
        </Pill>
        {mode === 'overlay' && (
          <Pill active={alignPct === 100} onClick={() => setAlignPct(alignPct === 100 ? 0 : 100)}>
            {alignPct === 100 ? 'Separate Angles' : 'Align Vertices & Base Arms'}
          </Pill>
        )}
      </div>

      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
        <SliderControl
          label="Angle 1 (Teal)"
          value={deg1}
          min={20}
          max={135}
          onChange={setDeg1}
          displayValue={`${deg1}°`}
        />
        <SliderControl
          label="Angle 2 (Amber)"
          value={deg2}
          min={20}
          max={135}
          onChange={setDeg2}
          displayValue={`${deg2}°`}
        />
        <SliderControl
          label="Amber Arm Length"
          value={len2}
          min={55}
          max={142}
          onChange={setLen2}
          displayValue={`${len2} px`}
        />
        {mode === 'overlay' && (
          <SliderControl
            label="Slide & Rotate"
            value={alignPct}
            min={0}
            max={100}
            onChange={setAlignPct}
            displayValue={`${alignPct}%`}
          />
        )}
      </div>

      <Scene>
        <svg viewBox="0 0 680 285" className="mx-auto block h-auto max-h-[285px] w-full">
          {mode === 'overlay' ? (
            <g>
              <AngleFigure
                cx={cx1}
                cy={cy1}
                baseDeg={0}
                openDeg={deg1}
                armLen={TEAL_LEN}
                color="#0f766e"
                fillColor="rgba(15, 118, 110, 0.16)"
                vertexLabel={alignPct > 85 ? undefined : 'O'}
                aLbl={alignPct > 85 ? undefined : 'B'}
                bLbl={alignPct > 85 ? undefined : 'A'}
              />
              <AngleFigure
                cx={cx2}
                cy={cy2}
                baseDeg={base2}
                openDeg={deg2}
                armLen={len2}
                color="#d97706"
                fillColor="rgba(217, 119, 6, 0.16)"
                vertexLabel={alignPct > 85 ? undefined : 'Q'}
                aLbl={alignPct > 85 ? undefined : 'R'}
                bLbl={alignPct > 85 ? undefined : 'P'}
              />
              <g transform="translate(465, 14)">
                <rect x={0} y={0} width={196} height={50} rx={12} fill="#ffffff" stroke="#e2e8f0" />
                <text x={14} y={21} className="fill-teal-800 font-mono text-[12px] font-bold">
                  {showVertexLetters ? '∠AOB' : 'Angle 1'} = {deg1}° ({TEAL_LEN} px)
                </text>
                <text x={14} y={39} className="fill-amber-700 font-mono text-[12px] font-bold">
                  {showVertexLetters ? '∠PQR' : 'Angle 2'} = {deg2}° ({len2} px)
                </text>
              </g>
            </g>
          ) : (
            <g>
              <AngleFigure
                cx={170}
                cy={195}
                baseDeg={0}
                openDeg={deg1}
                armLen={TEAL_LEN}
                color="#0f766e"
                fillColor="rgba(15, 118, 110, 0.12)"
                vertexLabel="O"
                radiusHighlight={arcRadius}
              />
              <AngleFigure
                cx={495}
                cy={195}
                baseDeg={0}
                openDeg={deg2}
                armLen={len2}
                color="#d97706"
                fillColor="rgba(217, 119, 6, 0.12)"
                vertexLabel="Q"
                radiusHighlight={arcRadius}
              />
              <text x={170} y={38} textAnchor="middle" className="fill-teal-800 font-mono text-[13px] font-bold">
                Intercepted Arc = {arcLen1.toFixed(1)} u ({deg1}°)
              </text>
              <text x={495} y={38} textAnchor="middle" className="fill-amber-700 font-mono text-[13px] font-bold">
                Intercepted Arc = {arcLen2.toFixed(1)} u ({deg2}°)
              </text>
            </g>
          )}
        </svg>
      </Scene>
    </LabShell>
  );
}
