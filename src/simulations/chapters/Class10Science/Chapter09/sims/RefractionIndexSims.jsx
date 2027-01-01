import { useState } from 'react';
import { LabCanvas } from '../../Chapter01/sims/LabPrimitives';
import { clamp01 } from '../../Chapter01/sims/labMath';

const DEG = Math.PI / 180;
const RAD = 180 / Math.PI;

const N_AIR = 1.0003;
const N_WATER = 1.33;
const N_KEROSENE = 1.44;
const N_GLASS = 1.52;

const TABLE_9_3 = [
  { id: 'air', name: 'Air', n: 1.0003, color: '#e2e8f0' },
  { id: 'ice', name: 'Ice', n: 1.31, color: '#e0f2fe' },
  { id: 'water', name: 'Water', n: 1.33, color: '#bae6fd' },
  { id: 'kerosene', name: 'Kerosene', n: 1.44, color: '#fde68a' },
  { id: 'benzene', name: 'Benzene', n: 1.5, color: '#ddd6fe' },
  { id: 'crown_glass', name: 'Crown glass', n: 1.52, color: '#99f6e4' },
  { id: 'flint_glass', name: 'Dense flint glass', n: 1.65, color: '#a5b4fc' },
  { id: 'diamond', name: 'Diamond', n: 2.42, color: '#67e8f9' },
];

function clamp(v, lo, hi) {
  return Math.max(lo, Math.min(hi, v));
}

function snellRefract(theta1Deg, n1, n2) {
  const sin1 = Math.sin(theta1Deg * DEG);
  const sin2Raw = (n1 / n2) * sin1;
  const critDeg = n1 > n2 ? Math.asin(clamp(n2 / n1, -1, 1)) * RAD : null;

  if (Math.abs(sin2Raw) > 1 + 1e-7) {
    return {
      tir: true,
      sinI: sin1,
      sinR: sin2Raw,
      rDeg: null,
      critDeg,
    };
  }

  const sin2Clamped = clamp(sin2Raw, -1, 1);
  const rDeg = Math.asin(sin2Clamped) * RAD;
  return {
    tir: false,
    sinI: sin1,
    sinR: sin2Clamped,
    rDeg,
    critDeg,
  };
}

function rayArrowMidpoint(x1, y1, x2, y2, size = 5.5) {
  const mx = (x1 + x2) / 2;
  const my = (y1 + y2) / 2;
  const angle = Math.atan2(y2 - y1, x2 - x1);
  const cos = Math.cos(angle);
  const sin = Math.sin(angle);
  const p1x = mx + size * cos;
  const p1y = my + size * sin;
  const p2x = mx - size * 0.85 * cos + size * 0.65 * sin;
  const p2y = my - size * 0.85 * sin - size * 0.65 * cos;
  const p3x = mx - size * 0.85 * cos - size * 0.65 * sin;
  const p3y = my - size * 0.85 * sin + size * 0.65 * cos;
  return `${p1x.toFixed(1)},${p1y.toFixed(1)} ${p2x.toFixed(1)},${p2y.toFixed(1)} ${p3x.toFixed(1)},${p3y.toFixed(1)}`;
}

function HeaderBanner({ title }) {
  return (
    <g transform="translate(320, 20)">
      <rect x="-292" y="-13" width="584" height="26" rx="13" fill="#f1f5f9" stroke="#cbd5e1" strokeWidth="1.2" />
      <text x="0" y="4" textAnchor="middle" className="fill-slate-800 text-[11px] font-bold">
        {title}
      </text>
    </g>
  );
}

function NormalLine({ x, y1, y2, labelTop, labelBot }) {
  return (
    <g>
      <line x1={x} y1={y1} x2={x} y2={y2} stroke="#475569" strokeWidth="1.2" strokeDasharray="4 3" />
      {labelTop && (
        <text x={x} y={y1 - 4} textAnchor="middle" className="fill-slate-600 font-mono text-[9.5px] font-bold">
          {labelTop}
        </text>
      )}
      {labelBot && (
        <text x={x} y={y2 + 10} textAnchor="middle" className="fill-slate-600 font-mono text-[9.5px] font-bold">
          {labelBot}
        </text>
      )}
    </g>
  );
}

function EyeIcon({ x, y, angleDeg = 0, label }) {
  return (
    <g transform={`translate(${x}, ${y})`}>
      <g transform={`rotate(${angleDeg})`}>
        <path
          d="M -16 0 Q 0 -11 16 0 Q 0 11 -16 0 Z"
          fill="#ffffff"
          stroke="#1e293b"
          strokeWidth="1.8"
        />
        <circle cx="-1" cy="0" r="4.8" fill="#0f766e" />
        <circle cx="-1.5" cy="0" r="2.1" fill="#0f172a" />
        <circle cx="-3" cy="-1.5" r="1" fill="#ffffff" />
      </g>
      {label && (
        <text x="0" y="-14" textAnchor="middle" className="fill-slate-700 text-[9.5px] font-bold">
          {label}
        </text>
      )}
    </g>
  );
}

function CoinDisc({ cx, cy, rx = 16, ry = 5.5, virtual = false, label }) {
  return (
    <g opacity={virtual ? 0.85 : 1}>
      <ellipse
        cx={cx}
        cy={cy}
        rx={rx}
        ry={ry}
        fill={virtual ? '#fef3c7' : '#f59e0b'}
        stroke={virtual ? '#d97706' : '#b45309'}
        strokeWidth={virtual ? '1.6' : '1.8'}
        strokeDasharray={virtual ? '4 2.5' : undefined}
      />
      <ellipse
        cx={cx}
        cy={cy}
        rx={rx * 0.65}
        ry={ry * 0.55}
        fill="none"
        stroke={virtual ? '#d97706' : '#fef3c7'}
        strokeWidth="1"
        strokeDasharray={virtual ? '3 2' : undefined}
      />
      {label && (
        <text
          x={cx}
          y={cy + (virtual ? -10 : 15)}
          textAnchor="middle"
          className={`text-[9px] font-bold ${virtual ? 'fill-amber-700' : 'fill-slate-800'}`}
        >
          {label}
        </text>
      )}
    </g>
  );
}

// =====================================================================
// CH09-SIM-13: Apparent Depth: Coin & Pencil in Water (Activity 9.7)
// =====================================================================
export function Sim13ApparentDepthCoinPencil({ preset = 'coin', values = {} }) {
  const waterDepth = clamp(values.waterDepth ?? 80, 0, 100);
  const viewAngle = clamp(values.viewAngle ?? 30, 10, 55);
  const [aimMode, setAimMode] = useState('apparent'); // 'apparent' | 'actual'

  const isPencil = preset === 'pencil';
  const tankX = 60;
  const tankW = 290;
  const tankTop = 104;
  const tankBottom = 310;
  const maxWaterH = 168;
  const waterH = (waterDepth / 100) * maxWaterH;
  const ySurface = tankBottom - waterH;
  const hasWater = waterDepth > 2;

  // Coin coordinates
  const xCoin = 175;
  const yCoin = tankBottom - 7;

  // Pencil coordinates (straight rod entering bucket)
  const pxTop = 98;
  const pyTop = 76;
  const pxBot = 200;
  const pyBot = 296;
  const pencilSubmerged = hasWater && ySurface < pyBot;
  const pencilFrac = pencilSubmerged ? clamp01((ySurface - pyTop) / (pyBot - pyTop)) : 1;
  const pxEntry = pxTop + pencilFrac * (pxBot - pxTop);
  const pyEntry = pencilSubmerged ? ySurface : pyBot;

  // Ray origin (coin center or pencil tip)
  const objX = isPencil ? pxBot : xCoin;
  const objY = isPencil ? pyBot : yCoin;
  const raySubmerged = hasWater && ySurface < objY - 6;

  // Compute two refracted rays at viewAngle +/- 5 deg
  const thA1 = clamp(viewAngle - 5, 4, 65);
  const thA2 = clamp(viewAngle + 5, 8, 72);
  const thA0 = viewAngle;

  let xHit1 = objX;
  let xHit2 = objX;
  let xHit0 = objX;
  let xApp = objX;
  let yApp = objY;

  if (raySubmerged) {
    const res1 = snellRefract(thA1, N_AIR, N_WATER);
    const res2 = snellRefract(thA2, N_AIR, N_WATER);
    const res0 = snellRefract(thA0, N_AIR, N_WATER);
    const dyW = objY - ySurface;
    xHit1 = objX + dyW * Math.tan(res1.rDeg * DEG);
    xHit2 = objX + dyW * Math.tan(res2.rDeg * DEG);
    xHit0 = objX + dyW * Math.tan(res0.rDeg * DEG);

    const tanDiff = Math.tan(thA2 * DEG) - Math.tan(thA1 * DEG);
    const appDepth = Math.abs(tanDiff) > 1e-4 ? (xHit2 - xHit1) / tanDiff : dyW / N_WATER;
    yApp = ySurface + appDepth;
    xApp = xHit1 - appDepth * Math.tan(thA1 * DEG);
  }

  // Eye position along central air ray (kept inside left stage x <= 346)
  const maxAirDx = Math.max(24, 346 - xHit0);
  const sin0 = Math.max(0.05, Math.sin(thA0 * DEG));
  const cos0 = Math.max(0.2, Math.cos(thA0 * DEG));
  const eyeDist = Math.min(92, maxAirDx / sin0, (ySurface - 50) / cos0);
  const eyeX = raySubmerged
    ? clamp(xHit0 + eyeDist * sin0, 200, 346)
    : clamp(objX + (objY - 88) * Math.tan(thA0 * DEG), 200, 346);
  const eyeY = raySubmerged ? clamp(ySurface - eyeDist * cos0, 50, 145) : 76;

  const airLen1 = Math.min(88, Math.max(24, (356 - xHit1) / Math.max(0.05, Math.sin(thA1 * DEG))), (ySurface - 44) / Math.max(0.2, Math.cos(thA1 * DEG)));
  const airLen2 = Math.min(88, Math.max(24, (356 - xHit2) / Math.max(0.05, Math.sin(thA2 * DEG))), (ySurface - 44) / Math.max(0.2, Math.cos(thA2 * DEG)));
  const airEnd1X = xHit1 + airLen1 * Math.sin(thA1 * DEG);
  const airEnd1Y = ySurface - airLen1 * Math.cos(thA1 * DEG);
  const airEnd2X = xHit2 + airLen2 * Math.sin(thA2 * DEG);
  const airEnd2Y = ySurface - airLen2 * Math.cos(thA2 * DEG);

  const realDepthCm = (waterH / 16).toFixed(1);
  const apparentDepthPx = raySubmerged ? yApp - ySurface : waterH;
  const apparentDepthCm = (apparentDepthPx / 16).toFixed(1);
  const liftCm = raySubmerged ? Math.max(0, (objY - yApp) / 16).toFixed(1) : '0.0';
  const thW0 = raySubmerged ? snellRefract(thA0, N_AIR, N_WATER).rDeg : thA0;

  return (
    <LabCanvas showBench={false}>
      <HeaderBanner
        title={
          isPencil
            ? 'Activity 9.7: Partially Immersed Pencil Appears Bent at Water Surface'
            : 'Activity 9.7: Water-to-Air Refraction Raises the Apparent Coin Position'
        }
      />

      {/* Water Bucket / Tank */}
      <g>
        {hasWater && (
          <g>
            <rect
              x={tankX + 3}
              y={ySurface}
              width={tankW - 6}
              height={tankBottom - ySurface}
              fill="#bae6fd"
              fillOpacity="0.45"
            />
            <line x1={tankX + 3} y1={ySurface} x2={tankX + tankW - 3} y2={ySurface} stroke="#0284c7" strokeWidth="2" />
            <text x={tankX + 12} y={ySurface - 5} className="fill-sky-700 text-[9px] font-bold">
              Water Surface (n = 1.33)
            </text>
          </g>
        )}
        <path
          d={`M ${tankX} ${tankTop} L ${tankX} ${tankBottom} L ${tankX + tankW} ${tankBottom} L ${tankX + tankW} ${tankTop}`}
          fill="none"
          stroke="#475569"
          strokeWidth="3"
          strokeLinejoin="round"
        />
        <text x={tankX + 12} y={tankTop + 13} className="fill-slate-500 text-[9px] font-semibold">
          Air (n = 1.0003)
        </text>
      </g>

      {/* Objects & Rays */}
      {!isPencil ? (
        <g>
          {/* Actual Coin */}
          <CoinDisc cx={xCoin} cy={yCoin} label="Actual Coin" />

          {/* Apparent Coin when water covers coin */}
          {raySubmerged && <CoinDisc cx={xApp} cy={yApp} virtual label="Apparent Coin" />}

          {/* Ray tracing */}
          {raySubmerged ? (
            <g>
              <NormalLine x={xHit1} y1={ySurface - 24} y2={ySurface + 24} />
              <NormalLine x={xHit2} y1={ySurface - 24} y2={ySurface + 24} />

              {/* Real rays in water */}
              <line x1={xCoin} y1={yCoin} x2={xHit1} y2={ySurface} stroke="#ea580c" strokeWidth="2" />
              <line x1={xCoin} y1={yCoin} x2={xHit2} y2={ySurface} stroke="#ea580c" strokeWidth="2" />
              <polygon points={rayArrowMidpoint(xCoin, yCoin, xHit1, ySurface, 4.5)} fill="#ea580c" />
              <polygon points={rayArrowMidpoint(xCoin, yCoin, xHit2, ySurface, 4.5)} fill="#ea580c" />

              {/* Refracted rays in air */}
              <line x1={xHit1} y1={ySurface} x2={airEnd1X} y2={airEnd1Y} stroke="#ea580c" strokeWidth="2" />
              <line x1={xHit2} y1={ySurface} x2={airEnd2X} y2={airEnd2Y} stroke="#ea580c" strokeWidth="2" />
              <polygon points={rayArrowMidpoint(xHit1, ySurface, airEnd1X, airEnd1Y, 4.5)} fill="#ea580c" />
              <polygon points={rayArrowMidpoint(xHit2, ySurface, airEnd2X, airEnd2Y, 4.5)} fill="#ea580c" />

              {/* Dashed virtual backward extensions */}
              <line x1={xHit1} y1={ySurface} x2={xApp} y2={yApp} stroke="#d97706" strokeWidth="1.5" strokeDasharray="4 3" />
              <line x1={xHit2} y1={ySurface} x2={xApp} y2={yApp} stroke="#d97706" strokeWidth="1.5" strokeDasharray="4 3" />
            </g>
          ) : (
            <g>
              <line x1={xCoin} y1={yCoin} x2={eyeX} y2={eyeY} stroke="#ea580c" strokeWidth="2" />
              <polygon points={rayArrowMidpoint(xCoin, yCoin, eyeX, eyeY, 5)} fill="#ea580c" />
            </g>
          )}

          {/* Aim pointer / reach line */}
          {(() => {
            const targetX = aimMode === 'apparent' && raySubmerged ? xApp : xCoin;
            const targetY = aimMode === 'apparent' && raySubmerged ? yApp : yCoin;
            const reachMissed = aimMode === 'apparent' && raySubmerged;
            return (
              <g>
                <line
                  x1={eyeX - 18}
                  y1={eyeY + 12}
                  x2={targetX}
                  y2={targetY}
                  stroke={reachMissed ? '#e11d48' : '#0f766e'}
                  strokeWidth="1.8"
                  strokeDasharray="6 3"
                />
                <circle
                  cx={targetX}
                  cy={targetY}
                  r="7"
                  fill="none"
                  stroke={reachMissed ? '#e11d48' : '#0f766e'}
                  strokeWidth="2"
                />
                <text
                  x={targetX + 12}
                  y={targetY + 3}
                  className={`text-[9px] font-bold ${reachMissed ? 'fill-rose-600' : 'fill-teal-700'}`}
                >
                  {reachMissed ? 'Reach misses!' : 'Actual target'}
                </text>
              </g>
            );
          })()}

          <EyeIcon x={eyeX} y={eyeY} angleDeg={thA0 - 90} label="Observer" />
        </g>
      ) : (
        <g>
          {/* Actual straight pencil (faded below water surface) */}
          <line
            x1={pxTop}
            y1={pyTop}
            x2={pxEntry}
            y2={pyEntry}
            stroke="#ca8a04"
            strokeWidth="7"
            strokeLinecap="round"
          />
          <line
            x1={pxTop}
            y1={pyTop}
            x2={pxEntry}
            y2={pyEntry}
            stroke="#fef08a"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <line
            x1={pxEntry}
            y1={pyEntry}
            x2={pxBot}
            y2={pyBot}
            stroke="#ca8a04"
            strokeWidth="7"
            strokeLinecap="round"
            opacity={pencilSubmerged ? 0.3 : 1}
          />
          {pencilSubmerged && (
            <text x={pxBot - 10} y={pyBot + 12} textAnchor="middle" className="fill-slate-500 text-[8.5px] font-semibold">
              Actual tip (straight)
            </text>
          )}

          {/* Apparent bent submerged segment */}
          {raySubmerged && (
            <g>
              <line
                x1={pxEntry}
                y1={pyEntry}
                x2={xApp}
                y2={yApp}
                stroke="#f59e0b"
                strokeWidth="7"
                strokeLinecap="round"
                strokeDasharray="2 0"
                opacity="0.92"
              />
              <line
                x1={pxEntry}
                y1={pyEntry}
                x2={xApp}
                y2={yApp}
                stroke="#fef9c3"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
              <circle cx={xApp} cy={yApp} r="3.5" fill="#d97706" />
              <text x={xApp - 10} y={yApp - 9} textAnchor="end" className="fill-amber-700 text-[9px] font-bold">
                Apparent bent tip
              </text>

              <NormalLine x={xHit1} y1={ySurface - 22} y2={ySurface + 22} />
              <NormalLine x={xHit2} y1={ySurface - 22} y2={ySurface + 22} />

              {/* Real rays from submerged tip */}
              <line x1={pxBot} y1={pyBot} x2={xHit1} y2={ySurface} stroke="#ea580c" strokeWidth="1.8" />
              <line x1={pxBot} y1={pyBot} x2={xHit2} y2={ySurface} stroke="#ea580c" strokeWidth="1.8" />
              <line x1={xHit1} y1={ySurface} x2={airEnd1X} y2={airEnd1Y} stroke="#ea580c" strokeWidth="1.8" />
              <line x1={xHit2} y1={ySurface} x2={airEnd2X} y2={airEnd2Y} stroke="#ea580c" strokeWidth="1.8" />

              {/* Dashed backward extensions */}
              <line x1={xHit1} y1={ySurface} x2={xApp} y2={yApp} stroke="#d97706" strokeWidth="1.4" strokeDasharray="4 3" />
              <line x1={xHit2} y1={ySurface} x2={xApp} y2={yApp} stroke="#d97706" strokeWidth="1.4" strokeDasharray="4 3" />
            </g>
          )}

          <EyeIcon x={eyeX} y={eyeY} angleDeg={thA0 - 90} label="Observer" />
        </g>
      )}

      {/* Right-hand Telemetry & Aim Card */}
      <g transform="translate(376, 48)">
        <rect x="0" y="0" width="242" height="278" rx="12" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.3" />
        <text x="14" y="22" className="fill-slate-800 text-[11px] font-bold">
          {isPencil ? 'Refraction of Pencil Tip' : 'Coin Depth & Aim Analysis'}
        </text>
        <line x1="14" y1="30" x2="228" y2="30" stroke="#e2e8f0" />

        <text x="14" y="50" className="fill-slate-600 text-[10px] font-semibold">
          Water-to-Air Snell’s Law:
        </text>
        <text x="14" y="67" className="fill-teal-700 font-mono text-[10.5px] font-bold">
          1.33 · sin({thW0.toFixed(1)}°) = 1.0003 · sin({thA0}°)
        </text>

        <rect x="14" y="80" width="214" height="72" rx="8" fill="#ffffff" stroke="#e2e8f0" />
        <text x="24" y="99" className="fill-slate-600 text-[9.5px] font-semibold">
          Real Depth below surface:
        </text>
        <text x="218" y="99" textAnchor="end" className="fill-slate-900 font-mono text-[10.5px] font-bold">
          {realDepthCm} cm
        </text>
        <text x="24" y="119" className="fill-amber-700 text-[9.5px] font-semibold">
          Apparent Depth:
        </text>
        <text x="218" y="119" textAnchor="end" className="fill-amber-700 font-mono text-[10.5px] font-bold">
          {apparentDepthCm} cm
        </text>
        <text x="24" y="139" className="fill-teal-700 text-[9.5px] font-semibold">
          Apparent Upward Shift:
        </text>
        <text x="218" y="139" textAnchor="end" className="fill-teal-700 font-mono text-[10.5px] font-bold">
          +{liftCm} cm
        </text>

        {/* Legend */}
        <g transform="translate(14, 166)">
          <line x1="0" y1="6" x2="24" y2="6" stroke="#ea580c" strokeWidth="2.2" />
          <text x="30" y="9.5" className="fill-slate-700 text-[9.5px] font-semibold">
            Real refracted rays
          </text>
          <line x1="0" y1="24" x2="24" y2="24" stroke="#d97706" strokeWidth="1.6" strokeDasharray="4 3" />
          <text x="30" y="27.5" className="fill-slate-700 text-[9.5px] font-semibold">
            Backward virtual extensions
          </text>
        </g>

        {/* Interactive Aim Toggle in Coin Mode */}
        {!isPencil ? (
          <g transform="translate(14, 210)">
            <g onClick={() => setAimMode('apparent')} style={{ cursor: 'pointer' }}>
              <rect
                x="0"
                y="0"
                width="103"
                height="26"
                rx="7"
                fill={aimMode === 'apparent' ? '#0f766e' : '#ffffff'}
                stroke="#cbd5e1"
              />
              <text
                x="51.5"
                y="16.5"
                textAnchor="middle"
                className={`text-[9.5px] font-bold ${aimMode === 'apparent' ? 'fill-white' : 'fill-slate-700'}`}
              >
                Aim at Apparent
              </text>
            </g>
            <g onClick={() => setAimMode('actual')} style={{ cursor: 'pointer' }}>
              <rect
                x="111"
                y="0"
                width="103"
                height="26"
                rx="7"
                fill={aimMode === 'actual' ? '#0f766e' : '#ffffff'}
                stroke="#cbd5e1"
              />
              <text
                x="162.5"
                y="16.5"
                textAnchor="middle"
                className={`text-[9.5px] font-bold ${aimMode === 'actual' ? 'fill-white' : 'fill-slate-700'}`}
              >
                Aim Deeper (Real)
              </text>
            </g>
            <text x="0" y="44" className="fill-slate-600 text-[9px] font-semibold">
              {raySubmerged
                ? 'First reach aims at raised image and misses!'
                : 'Add water to observe apparent upward shift.'}
            </text>
          </g>
        ) : (
          <g transform="translate(14, 214)">
            <rect x="0" y="0" width="214" height="46" rx="8" fill="#fef3c7" stroke="#fcd34d" />
            <text x="10" y="18" className="fill-amber-900 text-[9.5px] font-bold">
              Is the pencil physically bent?
            </text>
            <text x="10" y="34" className="fill-amber-800 text-[9px] font-semibold">
              No — the rod stays straight; refraction lifts its image.
            </text>
          </g>
        )}
      </g>
    </LabCanvas>
  );
}

// Solve exact Snell interface xS on [xMin, xMax] for ray (xCoin, yCoin) -> (xS, yS) -> (xEye, yEye)
function solveBowlSurfaceHit(xCoin, yCoin, yS, xEye, yEye, xMin, xMax) {
  let lo = xMin;
  let hi = xMax;
  for (let k = 0; k < 28; k += 1) {
    const mid = (lo + hi) / 2;
    const dxW = mid - xCoin;
    const dyW = yCoin - yS;
    const sinW = dxW / Math.hypot(dxW, dyW);

    const dxA = xEye - mid;
    const dyA = yS - yEye;
    const sinA = dxA / Math.hypot(dxA, dyA);

    const diff = N_WATER * sinW - N_AIR * sinA;
    if (diff < 0) lo = mid;
    else hi = mid;
  }
  return (lo + hi) / 2;
}

function renderBowlPanel({
  xOffset,
  yOffset,
  scale = 1,
  waterLevel,
  eyeShift,
  showLockBadge,
  lockEye,
  onToggleLock,
  compact = false,
}) {
  const xCoin = 155;
  const yCoin = 290;
  const xRim = 280;
  const yRim = 212;
  const yFloor = 294;

  const eyeX = 390 + (eyeShift / 100) * 95;
  const eyeY = 75 + (eyeShift / 100) * 90;

  // Check direct straight-line occlusion by opaque right wall (rim at (xRim, yRim))
  const tRimDirect = (xRim - xCoin) / (eyeX - xCoin);
  const yDirectAtRim = yCoin + tRimDirect * (eyeY - yCoin);
  const directBlocked = yDirectAtRim > yRim + 0.5;

  const hasWater = waterLevel > 5;
  const ySurface = yFloor - (waterLevel / 100) * 76; // 294 down to 218

  let refractedHitX = xCoin;
  let refractedReachesEye = false;
  let yRefractedAtRim = 999;
  let xApp = xCoin;
  let yApp = yCoin;

  if (hasWater && ySurface < yCoin - 4) {
    refractedHitX = solveBowlSurfaceHit(xCoin, yCoin, ySurface, eyeX, eyeY, xCoin + 1, xRim - 2);
    const tRimAir = (xRim - refractedHitX) / (eyeX - refractedHitX);
    yRefractedAtRim = ySurface + tRimAir * (eyeY - ySurface);
    refractedReachesEye = yRefractedAtRim <= yRim - 0.5;

    // Locate virtual apparent coin along backward extension at depth d_real / n_water
    const dxA = eyeX - refractedHitX;
    const dyA = ySurface - eyeY;
    const appDepth = (yCoin - ySurface) / N_WATER;
    const slopeBack = dyA > 1e-3 ? dxA / dyA : 0;
    yApp = ySurface + appDepth;
    xApp = refractedHitX - appDepth * slopeBack;
  }

  const visible = hasWater ? refractedReachesEye : !directBlocked;

  // Compute wall hit point if blocked
  let blockX = xRim;
  let blockY = yRim;
  if (!hasWater && directBlocked) {
    // Inner bowl wall segment from (280, 212) to (264, 294)
    const wallSlope = (294 - 212) / (264 - 280);
    const raySlope = (eyeY - yCoin) / (eyeX - xCoin);
    const ix = (yCoin - raySlope * xCoin - (yRim - wallSlope * xRim)) / (wallSlope - raySlope);
    blockX = clamp(ix, 260, xRim);
    blockY = yCoin + raySlope * (blockX - xCoin);
  } else if (hasWater && !refractedReachesEye) {
    blockX = xRim;
    blockY = clamp(yRefractedAtRim, yRim, yFloor);
  }

  return (
    <g transform={`translate(${xOffset}, ${yOffset}) scale(${scale})`}>
      {/* Water fill */}
      {hasWater && (
        <g>
          <path
            d={`M 92 ${ySurface} L 274 ${ySurface} L 264 ${yFloor} L 104 ${yFloor} Z`}
            fill="#bae6fd"
            fillOpacity="0.52"
          />
          <line x1="92" y1={ySurface} x2="274" y2={ySurface} stroke="#0284c7" strokeWidth="2" />
        </g>
      )}

      {/* Opaque Bowl Cross-Section */}
      <path
        d="M 76 212 L 88 212 L 104 294 L 264 294 L 280 212 L 292 212 L 273 304 L 95 304 Z"
        fill="#475569"
        stroke="#1e293b"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      {!compact && (
        <text x="184" y="320" textAnchor="middle" className="fill-slate-600 text-[9.5px] font-bold">
          Opaque Bowl (Coin stays at x = 0, fixed)
        </text>
      )}

      {/* Stationary Coin */}
      <CoinDisc cx={xCoin} cy={yCoin} rx={15} ry={5} label="Actual Coin" />

      {/* Virtual Coin when visible via refraction */}
      {hasWater && refractedReachesEye && <CoinDisc cx={xApp} cy={yApp} rx={14} ry={4.5} virtual label="Apparent Coin" />}

      {/* Rays */}
      {!hasWater ? (
        directBlocked ? (
          <g>
            <line x1={xCoin} y1={yCoin} x2={blockX} y2={blockY} stroke="#dc2626" strokeWidth="2" />
            <line x1={blockX} y1={blockY} x2={eyeX} y2={eyeY} stroke="#cbd5e1" strokeWidth="1.4" strokeDasharray="4 4" />
            <circle cx={blockX} cy={blockY} r="4" fill="#dc2626" />
            <text x={blockX + 10} y={blockY + 12} className="fill-rose-600 text-[9.5px] font-bold">
              Blocked by opaque rim
            </text>
          </g>
        ) : (
          <g>
            <line x1={xCoin} y1={yCoin} x2={eyeX} y2={eyeY} stroke="#0f766e" strokeWidth="2.1" />
            <polygon points={rayArrowMidpoint(xCoin, yCoin, eyeX, eyeY, 5)} fill="#0f766e" />
          </g>
        )
      ) : refractedReachesEye ? (
        <g>
          <NormalLine x={refractedHitX} y1={ySurface - 24} y2={ySurface + 24} />
          <line x1={xCoin} y1={yCoin} x2={refractedHitX} y2={ySurface} stroke="#ea580c" strokeWidth="2.1" />
          <polygon points={rayArrowMidpoint(xCoin, yCoin, refractedHitX, ySurface, 4.5)} fill="#ea580c" />
          <line x1={refractedHitX} y1={ySurface} x2={eyeX} y2={eyeY} stroke="#ea580c" strokeWidth="2.1" />
          <polygon points={rayArrowMidpoint(refractedHitX, ySurface, eyeX, eyeY, 5)} fill="#ea580c" />
          <line x1={refractedHitX} y1={ySurface} x2={xApp} y2={yApp} stroke="#d97706" strokeWidth="1.5" strokeDasharray="4 3" />
          {/* Ghost direct blocked path for comparison */}
          <line x1={xCoin} y1={yCoin} x2={xRim} y2={yRim + 8} stroke="#94a3b8" strokeWidth="1.2" strokeDasharray="3 3" />
        </g>
      ) : (
        <g>
          <NormalLine x={refractedHitX} y1={ySurface - 20} y2={ySurface + 20} />
          <line x1={xCoin} y1={yCoin} x2={refractedHitX} y2={ySurface} stroke="#dc2626" strokeWidth="2" />
          <line x1={refractedHitX} y1={ySurface} x2={blockX} y2={blockY} stroke="#dc2626" strokeWidth="2" />
          <circle cx={blockX} cy={blockY} r="4" fill="#dc2626" />
          <text x={blockX + 10} y={blockY + 12} className="fill-rose-600 text-[9.5px] font-bold">
            Need more water to clear rim
          </text>
        </g>
      )}

      {/* Observer Eye */}
      <EyeIcon x={eyeX} y={eyeY} angleDeg={-138} label="Observer Eye" />

      {/* Status Pill */}
      {!compact && (
        <g transform="translate(360, 210)">
          <rect
            x="0"
            y="0"
            width="210"
            height="58"
            rx="10"
            fill={visible ? '#f0fdf4' : '#fef2f2'}
            stroke={visible ? '#86efac' : '#fecaca'}
          />
          <text x="14" y="21" className={`text-[10.5px] font-bold ${visible ? 'fill-emerald-800' : 'fill-rose-800'}`}>
            {visible ? 'Coin VISIBLE to Observer' : 'Coin HIDDEN by Rim'}
          </text>
          <text x="14" y="40" className="fill-slate-600 text-[9px] font-semibold">
            {hasWater
              ? refractedReachesEye
                ? 'Water bends ray over the rim!'
                : 'Increase water level above ~75%'
              : 'Move eye back or pour water'}
          </text>
        </g>
      )}

      {showLockBadge && (
        <g transform="translate(360, 280)" onClick={onToggleLock} style={{ cursor: 'pointer' }}>
          <rect
            x="0"
            y="0"
            width="210"
            height="28"
            rx="8"
            fill={lockEye ? '#0f766e' : '#f1f5f9'}
            stroke="#cbd5e1"
          />
          <text
            x="105"
            y="18"
            textAnchor="middle"
            className={`text-[9.5px] font-bold ${lockEye ? 'fill-white' : 'fill-slate-700'}`}
          >
            {lockEye ? 'Observer Position LOCKED' : 'Lock Observer Position'}
          </text>
        </g>
      )}
    </g>
  );
}

// =====================================================================
// CH09-SIM-14: Disappearing Coin Reappears (Activity 9.8)
// =====================================================================
export function Sim14DisappearingCoin({ preset = 'experiment', values = {} }) {
  const waterLevel = clamp(values.waterLevel ?? 0, 0, 100);
  const eyeShift = clamp(values.eyeShift ?? 65, 0, 100);
  const [lockedEye, setLockedEye] = useState(null);

  const effectiveEye = lockedEye !== null ? lockedEye : eyeShift;

  if (preset === 'ray_compare') {
    return (
      <LabCanvas showBench={false}>
        <HeaderBanner title="Activity 9.8 Comparison: Same Bowl, Same Coin, Same Eye — Empty vs Water" />
        {/* Left: Empty Bowl */}
        <g>
          <rect x="20" y="42" width="292" height="296" rx="12" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.2" />
          <text x="166" y="62" textAnchor="middle" className="fill-slate-800 text-[10.5px] font-bold">
            1. Empty Bowl (Hidden)
          </text>
          {renderBowlPanel({
            xOffset: -22,
            yOffset: 44,
            scale: 0.66,
            waterLevel: 0,
            eyeShift: 65,
            showLockBadge: false,
            compact: true,
          })}
          <text x="166" y="294" textAnchor="middle" className="fill-rose-700 text-[9.5px] font-semibold">
            Straight ray hits opaque rim — coin unseen
          </text>
          <text x="166" y="312" textAnchor="middle" className="fill-slate-500 text-[9px]">
            Coin rests undisturbed at bottom
          </text>
        </g>

        {/* Right: Water-filled Bowl */}
        <g>
          <rect x="328" y="42" width="292" height="296" rx="12" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.2" />
          <text x="474" y="62" textAnchor="middle" className="fill-slate-800 text-[10.5px] font-bold">
            2. Water Added (Reappears!)
          </text>
          {renderBowlPanel({
            xOffset: 286,
            yOffset: 44,
            scale: 0.66,
            waterLevel: 95,
            eyeShift: 65,
            showLockBadge: false,
            compact: true,
          })}
          <text x="474" y="294" textAnchor="middle" className="fill-emerald-700 text-[9.5px] font-semibold">
            Refraction bends ray over rim into eye
          </text>
          <text x="474" y="312" textAnchor="middle" className="fill-slate-500 text-[9px]">
            Did coin move? No — only light path bent!
          </text>
        </g>
      </LabCanvas>
    );
  }

  return (
    <LabCanvas showBench={false}>
      <HeaderBanner title="Activity 9.8: Move Observer Until Rim Hides Coin, Then Pour Water" />
      <rect x="24" y="40" width="592" height="304" rx="14" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.3" />
      {renderBowlPanel({
        xOffset: 10,
        yOffset: 10,
        scale: 1,
        waterLevel,
        eyeShift: effectiveEye,
        showLockBadge: true,
        lockEye: lockedEye !== null,
        onToggleLock: () => setLockedEye((prev) => (prev === null ? eyeShift : null)),
      })}
    </LabCanvas>
  );
}

// =====================================================================
// CH09-SIM-15: Line Under a Glass Slab (Activity 9.9)
// =====================================================================
export function Sim15LineUnderSlab({ preset = 'oblique', values = {} }) {
  const isNormalTop = preset === 'normal_top';
  const slabAngle = isNormalTop ? 0 : clamp(values.slabAngle ?? 25, 0, 45);

  // Compute exact slab lateral shift for cross-section & top-down edge shift
  const thicknessPx = 76;
  const snell = snellRefract(slabAngle, N_AIR, N_GLASS);
  const rDeg = snell.rDeg ?? 0;
  const lateralShiftPx =
    slabAngle === 0 ? 0 : thicknessPx * (Math.sin((slabAngle - rDeg) * DEG) / Math.cos(rDeg * DEG));

  // Visual top-down edge offset scaled clearly
  const topViewOffset = slabAngle === 0 ? 0 : (lateralShiftPx * 0.72);

  return (
    <LabCanvas showBench={false}>
      <HeaderBanner
        title={
          isNormalTop
            ? 'Activity 9.9: Normal View (0°) — No Lateral Shift, Ink Line Appears Raised'
            : `Activity 9.9: Oblique View (${slabAngle}°) — Line Under Slab Appears Displaced & Raised`
        }
      />

      {/* Left Panel: Top-Down Paper & Glass Slab */}
      <g transform="translate(24, 44)">
        <rect x="0" y="0" width="296" height="294" rx="12" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.3" />
        <text x="148" y="22" textAnchor="middle" className="fill-slate-800 text-[10.5px] font-bold">
          Top-Down View on White Paper
        </text>

        {/* Printed Paper */}
        <rect x="18" y="34" width="260" height="218" rx="8" fill="#ffffff" stroke="#e2e8f0" strokeWidth="1.2" />

        {/* Uncovered ink line outside slab */}
        <line x1="34" y1="143" x2="262" y2="143" stroke="#1e293b" strokeWidth="3.2" strokeLinecap="round" />

        {/* Rotated / Normal Glass Slab */}
        <defs>
          <clipPath id="ch09-sim15-slab-clip">
            <rect x="-54" y="-74" width="108" height="148" rx="4" />
          </clipPath>
        </defs>
        <g transform={`translate(148, 143) rotate(${-slabAngle})`}>
          {/* Mask paper under slab so displaced apparent segment replaces covered part */}
          <rect x="-54" y="-74" width="108" height="148" rx="4" fill="#ffffff" />
          {/* Apparent shifted ink segment clipped cleanly to slab edges */}
          <g clipPath="url(#ch09-sim15-slab-clip)">
            <line
              x1={-84}
              y1={-topViewOffset}
              x2={84}
              y2={-topViewOffset}
              stroke="#0f766e"
              strokeWidth="3.6"
              transform={`rotate(${slabAngle})`}
            />
          </g>
          {/* Translucent Glass Block */}
          <rect
            x="-54"
            y="-74"
            width="108"
            height="148"
            rx="4"
            fill="#99f6e4"
            fillOpacity="0.34"
            stroke="#0f766e"
            strokeWidth="2"
          />
          <text x="0" y="-56" textAnchor="middle" className="fill-teal-900 text-[9px] font-bold">
            Glass Slab (n = 1.52)
          </text>
        </g>

        <text x="148" y="272" textAnchor="middle" className="fill-slate-700 text-[9.5px] font-semibold">
          {slabAngle === 0
            ? 'Normal orientation: line aligns unbroken (0 shift)'
            : `Oblique edge: apparent break ≈ ${topViewOffset.toFixed(1)} px`}
        </text>
        <text x="148" y="286" textAnchor="middle" className="fill-slate-500 text-[8.5px]">
          {slabAngle === 0 ? 'Looks closer to top face of slab' : 'Parallel faces displace emerging rays sideways'}
        </text>
      </g>

      {/* Right Panel: Cross-Section Parallel-Interface Ray Geometry */}
      <g transform="translate(334, 44)">
        <rect x="0" y="0" width="282" height="294" rx="12" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.3" />
        <text x="141" y="22" textAnchor="middle" className="fill-slate-800 text-[10.5px] font-bold">
          Cross-Section Ray Geometry
        </text>

        {/* Glass Slab Cross-Section */}
        {(() => {
          const slabX = 40;
          const slabW = 202;
          const yTop = 148;
          const yBot = yTop + thicknessPx; // 224
          const inkX = 104;
          const inkY = yBot;

          if (isNormalTop || slabAngle === 0) {
            // Normal top view: two narrow paraxial rays (+/- 12 deg) entering eye directly above ink line
            const coneDeg = 12;
            const res = snellRefract(coneDeg, N_AIR, N_GLASS);
            const dxGlass = thicknessPx * Math.tan(res.rDeg * DEG);
            const hitL = inkX - dxGlass + 36;
            const hitR = inkX + dxGlass + 36;
            const centerInkX = inkX + 36;
            const appDepth = thicknessPx / N_GLASS;
            const yApp = yTop + appDepth;

            return (
              <g>
                <rect x={slabX} y={yTop} width={slabW} height={thicknessPx} fill="#ccfbf1" fillOpacity="0.65" stroke="#0f766e" strokeWidth="1.8" />
                <line x1="30" y1={yBot} x2="252" y2={yBot} stroke="#94a3b8" strokeWidth="2" />
                <circle cx={centerInkX} cy={inkY} r="4.5" fill="#0f172a" />
                <text x={centerInkX} y={inkY + 14} textAnchor="middle" className="fill-slate-800 text-[9px] font-bold">
                  Actual Ink Line
                </text>

                <NormalLine x={centerInkX} y1={yTop - 35} y2={yBot + 8} />

                {/* Two paraxial rays */}
                <line x1={centerInkX} y1={inkY} x2={hitL} y2={yTop} stroke="#ea580c" strokeWidth="1.8" />
                <line x1={centerInkX} y1={inkY} x2={hitR} y2={yTop} stroke="#ea580c" strokeWidth="1.8" />
                <line x1={hitL} y1={yTop} x2={hitL - 12} y2={yTop - 52} stroke="#ea580c" strokeWidth="1.8" />
                <line x1={hitR} y1={yTop} x2={hitR + 12} y2={yTop - 52} stroke="#ea580c" strokeWidth="1.8" />

                {/* Backward dashed extensions meeting at raised depth t/n */}
                <line x1={hitL} y1={yTop} x2={centerInkX} y2={yApp} stroke="#d97706" strokeWidth="1.5" strokeDasharray="4 3" />
                <line x1={hitR} y1={yTop} x2={centerInkX} y2={yApp} stroke="#d97706" strokeWidth="1.5" strokeDasharray="4 3" />
                <circle cx={centerInkX} cy={yApp} r="4.2" fill="#f59e0b" stroke="#b45309" strokeWidth="1.2" />
                <text x={centerInkX + 10} y={yApp + 3} className="fill-amber-700 text-[9px] font-bold">
                  Raised Line (t/n)
                </text>

                <EyeIcon x={centerInkX} y={yTop - 68} angleDeg={-90} label="Top Eye (0°)" />
              </g>
            );
          }

          // Oblique view: two rays around slabAngle leaving ink line through top face
          const th1 = clamp(slabAngle - 4, 2, 70);
          const th2 = clamp(slabAngle + 4, 5, 75);
          const s1 = snellRefract(th1, N_AIR, N_GLASS);
          const s2 = snellRefract(th2, N_AIR, N_GLASS);
          const xTop1 = inkX + thicknessPx * Math.tan(s1.rDeg * DEG);
          const xTop2 = inkX + thicknessPx * Math.tan(s2.rDeg * DEG);
          const xTop0 = inkX + thicknessPx * Math.tan(rDeg * DEG);

          const tanDiff = Math.tan(th2 * DEG) - Math.tan(th1 * DEG);
          const appDepth = Math.abs(tanDiff) > 1e-4 ? (xTop2 - xTop1) / tanDiff : thicknessPx / N_GLASS;
          const yApp = yTop + appDepth;
          const xApp = xTop1 - appDepth * Math.tan(th1 * DEG);

          const eyeX = clamp(xTop0 + 86 * Math.sin(slabAngle * DEG), 110, 250);
          const eyeY = clamp(yTop - 86 * Math.cos(slabAngle * DEG), 44, 128);

          return (
            <g>
              <rect x={slabX} y={yTop} width={slabW} height={thicknessPx} fill="#ccfbf1" fillOpacity="0.65" stroke="#0f766e" strokeWidth="1.8" />
              <line x1="30" y1={yBot} x2="252" y2={yBot} stroke="#94a3b8" strokeWidth="2" />
              <circle cx={inkX} cy={inkY} r="4.5" fill="#0f172a" />
              <text x={inkX} y={inkY + 14} textAnchor="middle" className="fill-slate-800 text-[9px] font-bold">
                Actual Line
              </text>

              <NormalLine x={xTop0} y1={yTop - 26} y2={yTop + 26} />

              {/* Real rays */}
              <line x1={inkX} y1={inkY} x2={xTop1} y2={yTop} stroke="#ea580c" strokeWidth="1.8" />
              <line x1={inkX} y1={inkY} x2={xTop2} y2={yTop} stroke="#ea580c" strokeWidth="1.8" />
              <line x1={xTop1} y1={yTop} x2={xTop1 + 78 * Math.sin(th1 * DEG)} y2={yTop - 78 * Math.cos(th1 * DEG)} stroke="#ea580c" strokeWidth="1.8" />
              <line x1={xTop2} y1={yTop} x2={xTop2 + 78 * Math.sin(th2 * DEG)} y2={yTop - 78 * Math.cos(th2 * DEG)} stroke="#ea580c" strokeWidth="1.8" />

              {/* Dashed virtual backward extensions */}
              <line x1={xTop1} y1={yTop} x2={xApp} y2={yApp} stroke="#d97706" strokeWidth="1.5" strokeDasharray="4 3" />
              <line x1={xTop2} y1={yTop} x2={xApp} y2={yApp} stroke="#d97706" strokeWidth="1.5" strokeDasharray="4 3" />

              <circle cx={xApp} cy={yApp} r="4.2" fill="#f59e0b" stroke="#b45309" strokeWidth="1.2" />
              <text x={xApp - 8} y={yApp - 8} textAnchor="middle" className="fill-amber-700 text-[9px] font-bold">
                Apparent Line
              </text>

              <EyeIcon x={eyeX} y={eyeY} angleDeg={slabAngle - 90} />
            </g>
          );
        })()}

        <rect x="14" y="246" width="254" height="36" rx="8" fill="#f1f5f9" stroke="#e2e8f0" />
        <text x="141" y="262" textAnchor="middle" className="fill-teal-800 font-mono text-[9.5px] font-bold">
          n(glass) = 1.52  |  Apparent depth ≈ t / n
        </text>
        <text x="141" y="275" textAnchor="middle" className="fill-slate-600 text-[8.5px] font-semibold">
          {slabAngle === 0
            ? 'Normal ray: zero angular bend, raised image only'
            : `Refracted angle in glass r = ${rDeg.toFixed(1)}° (< i = ${slabAngle}°)`}
        </text>
      </g>
    </LabCanvas>
  );
}

// =====================================================================
// CH09-SIM-16: Four-pin Glass Slab & Lateral Shift Lab (Activity 9.10)
// =====================================================================
export function Sim16FourPinSlabLab({ preset = 'pins', values = {} }) {
  const angleI = clamp(values.angleI ?? 40, 0, 65);
  const thickness = clamp(values.thickness ?? 4.5, 2, 8);
  const [slabRemoved, setSlabRemoved] = useState(false);

  const isShiftMode = preset === 'shift';

  // Geometry on drawing board (x: 24..416, y: 42..344)
  const scalePxPerCm = 15.5;
  const slabH = thickness * scalePxPerCm;
  const yCenter = 192;
  const yTop = yCenter - slabH / 2;
  const yBot = yCenter + slabH / 2;
  const slabX = 64;
  const slabW = 316;

  // Incident point O on AB
  const xO = 166;
  const snell = snellRefract(angleI, N_AIR, N_GLASS);
  const rDeg = snell.rDeg ?? 0;
  const eDeg = angleI; // parallel surrounding media (air -> glass -> air)

  // Exit point O' on CD
  const xOPrime = xO + slabH * Math.tan(rDeg * DEG);

  // Incident ray start (68 px upstream)
  const rayLen = 68;
  const incX = xO - rayLen * Math.sin(angleI * DEG);
  const incY = yTop - rayLen * Math.cos(angleI * DEG);

  // Emergent ray end (68 px downstream)
  const emX = xOPrime + rayLen * Math.sin(eDeg * DEG);
  const emY = yBot + rayLen * Math.cos(eDeg * DEG);

  // Straight-line continuation of incident ray past O (clipped cleanly to drawing board x<=406, y<=336)
  const ux = Math.sin(angleI * DEG);
  const uy = Math.cos(angleI * DEG);
  const maxContLenX = ux > 1e-4 ? (406 - xO) / ux : 1e6;
  const maxContLenY = uy > 1e-4 ? (336 - yTop) / uy : 1e6;
  const contLen = Math.min(slabH / Math.max(0.25, uy) + 52, maxContLenX, maxContLenY);
  const contX = xO + contLen * ux;
  const contY = yTop + contLen * uy;

  // Exact perpendicular foot from O' onto incident ray continuation line
  const vx = xOPrime - xO;
  const vy = yBot - yTop;
  const proj = vx * ux + vy * uy;
  const perpX = xO + proj * ux;
  const perpY = yTop + proj * uy;

  // Exact lateral displacement in cm
  const lateralShiftCm = thickness * (Math.sin((angleI - rDeg) * DEG) / Math.cos(rDeg * DEG));

  // Four pins: E, F on incident ray; G, H on emergent ray
  const pins = [
    { id: 'E', x: xO - 54 * ux, y: yTop - 54 * uy },
    { id: 'F', x: xO - 26 * ux, y: yTop - 26 * uy },
    { id: 'G', x: xOPrime + 26 * ux, y: yBot + 26 * uy },
    { id: 'H', x: xOPrime + 54 * ux, y: yBot + 54 * uy },
  ];

  // Angle arc helper (counter-clockwise sweep=0 between vertical normal and ray)
  const arcPath = (cx, cy, radius, startDegFromVertical, endDegFromVertical, downward) => {
    const a1 = startDegFromVertical * DEG;
    const a2 = endDegFromVertical * DEG;
    const x1 = cx + radius * Math.sin(a1) * (downward ? 1 : -1);
    const y1 = cy + radius * Math.cos(a1) * (downward ? 1 : -1);
    const x2 = cx + radius * Math.sin(a2) * (downward ? 1 : -1);
    const y2 = cy + radius * Math.cos(a2) * (downward ? 1 : -1);
    return `M ${x1.toFixed(1)} ${y1.toFixed(1)} A ${radius} ${radius} 0 0 0 ${x2.toFixed(1)} ${y2.toFixed(1)}`;
  };

  return (
    <LabCanvas showBench={false}>
      <HeaderBanner
        title={
          isShiftMode
            ? `Lateral Shift Lab: d = t·sin(i − r)/cos r = ${lateralShiftCm.toFixed(2)} cm (∠e = ∠i = ${eDeg}°)`
            : 'Activity 9.10 (Fig. 9.10): Four-Pin Glass Slab Tracing — Align E, F, G, H'
        }
      />

      {/* Drawing Board */}
      <g>
        <rect x="24" y="42" width="392" height="302" rx="12" fill="#fffbeb" stroke="#cbd5e1" strokeWidth="1.5" />
        <text x="38" y="59" className="fill-slate-600 text-[9.5px] font-bold">
          Drawing Board (White Sheet)
        </text>

        {/* Glass Slab ABCD */}
        <rect
          x={slabX}
          y={yTop}
          width={slabW}
          height={slabH}
          rx="3"
          fill={slabRemoved ? 'none' : '#99f6e4'}
          fillOpacity={slabRemoved ? 0 : 0.42}
          stroke="#0f766e"
          strokeWidth={slabRemoved ? '1.6' : '2'}
          strokeDasharray={slabRemoved ? '5 3' : undefined}
        />
        <text x={slabX - 10} y={yTop + 4} textAnchor="end" className="fill-teal-800 font-mono text-[9.5px] font-bold">
          A
        </text>
        <text x={slabX + slabW + 10} y={yTop + 4} className="fill-teal-800 font-mono text-[9.5px] font-bold">
          B
        </text>
        <text x={slabX - 10} y={yBot + 4} textAnchor="end" className="fill-teal-800 font-mono text-[9.5px] font-bold">
          C
        </text>
        <text x={slabX + slabW + 10} y={yBot + 4} className="fill-teal-800 font-mono text-[9.5px] font-bold">
          D
        </text>

        {/* Normals at O and O' */}
        <NormalLine x={xO} y1={yTop - 34} y2={yTop + 34} labelTop="N" labelBot="N′" />
        <NormalLine x={xOPrime} y1={yBot - 34} y2={yBot + 34} labelTop="M" labelBot="M′" />

        {/* Dashed continuation of incident ray */}
        <line x1={xO} y1={yTop} x2={contX} y2={contY} stroke="#64748b" strokeWidth="1.4" strokeDasharray="5 4" />

        {/* Incident Ray */}
        <line x1={incX} y1={incY} x2={xO} y2={yTop} stroke="#ea580c" strokeWidth="2.2" />
        <polygon points={rayArrowMidpoint(incX, incY, xO, yTop, 5)} fill="#ea580c" />

        {/* Refracted Ray inside Slab */}
        <line x1={xO} y1={yTop} x2={xOPrime} y2={yBot} stroke="#0f766e" strokeWidth="2.2" />
        <polygon points={rayArrowMidpoint(xO, yTop, xOPrime, yBot, 4.5)} fill="#0f766e" />

        {/* Emergent Ray */}
        <line x1={xOPrime} y1={yBot} x2={emX} y2={emY} stroke="#ea580c" strokeWidth="2.2" />
        <polygon points={rayArrowMidpoint(xOPrime, yBot, emX, emY, 5)} fill="#ea580c" />

        {/* Perpendicular Lateral Displacement Vector d */}
        {angleI > 0 && (
          <g>
            <line x1={xOPrime} y1={yBot} x2={perpX} y2={perpY} stroke="#e11d48" strokeWidth="2.1" />
            <text
              x={(xOPrime + perpX) / 2 + 12}
              y={(yBot + perpY) / 2 + 4}
              className="fill-rose-700 font-mono text-[9.5px] font-bold"
            >
              d = {lateralShiftCm.toFixed(2)} cm
            </text>
          </g>
        )}

        {/* Angle Arcs */}
        {angleI >= 10 && (
          <g>
            <path d={arcPath(xO, yTop, 22, 0, angleI, false)} fill="none" stroke="#ea580c" strokeWidth="1.4" />
            <text x={xO - 18} y={yTop - 24} className="fill-amber-800 font-mono text-[9px] font-bold">
              i={angleI}°
            </text>
            <path d={arcPath(xO, yTop, 22, 0, rDeg, true)} fill="none" stroke="#0f766e" strokeWidth="1.4" />
            <text x={xO + 14} y={yTop + 26} className="fill-teal-800 font-mono text-[9px] font-bold">
              r={rDeg.toFixed(1)}°
            </text>
            <path d={arcPath(xOPrime, yBot, 22, 0, eDeg, true)} fill="none" stroke="#ea580c" strokeWidth="1.4" />
            <text x={xOPrime + 18} y={yBot + 28} className="fill-amber-800 font-mono text-[9px] font-bold">
              e={eDeg}°
            </text>
          </g>
        )}

        {/* Interface Points O & O' */}
        <circle cx={xO} cy={yTop} r="3" fill="#0f172a" />
        <text x={xO + 7} y={yTop - 5} className="fill-slate-800 font-mono text-[9.5px] font-bold">
          O
        </text>
        <circle cx={xOPrime} cy={yBot} r="3" fill="#0f172a" />
        <text x={xOPrime - 12} y={yBot - 5} className="fill-slate-800 font-mono text-[9.5px] font-bold">
          O′
        </text>

        {/* Four Pins E, F, G, H */}
        {!isShiftMode &&
          pins.map((pin) => (
            <g key={pin.id} transform={`translate(${pin.x}, ${pin.y})`}>
              <circle cx="0" cy="0" r="2.2" fill="#0f172a" />
              <line x1="0" y1="0" x2="0" y2="-11" stroke="#475569" strokeWidth="1.4" />
              <circle cx="0" cy="-12" r="3.6" fill={pin.id === 'E' || pin.id === 'F' ? '#e11d48' : '#0284c7'} />
              <text x="6" y="-8" className="fill-slate-800 font-mono text-[9.5px] font-bold">
                {pin.id}
              </text>
            </g>
          ))}
      </g>

      {/* Right Data & Controls Panel */}
      <g transform="translate(428, 42)">
        <rect x="0" y="0" width="188" height="302" rx="12" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.3" />
        <text x="12" y="22" className="fill-slate-800 text-[10.5px] font-bold">
          {isShiftMode ? 'Lateral Shift Readout' : 'Fig. 9.10 Measurements'}
        </text>
        <line x1="12" y1="30" x2="176" y2="30" stroke="#e2e8f0" />

        <g transform="translate(12, 42)">
          <rect x="0" y="0" width="164" height="122" rx="8" fill="#ffffff" stroke="#e2e8f0" />
          <text x="10" y="20" className="fill-slate-600 text-[9.5px] font-semibold">
            Incidence (∠i):
          </text>
          <text x="154" y="20" textAnchor="end" className="fill-amber-700 font-mono text-[10.5px] font-bold">
            {angleI}°
          </text>

          <text x="10" y="42" className="fill-slate-600 text-[9.5px] font-semibold">
            Refraction (∠r):
          </text>
          <text x="154" y="42" textAnchor="end" className="fill-teal-700 font-mono text-[10.5px] font-bold">
            {rDeg.toFixed(1)}°
          </text>

          <text x="10" y="64" className="fill-slate-600 text-[9.5px] font-semibold">
            Emergence (∠e):
          </text>
          <text x="154" y="64" textAnchor="end" className="fill-amber-700 font-mono text-[10.5px] font-bold">
            {eDeg}° (= ∠i)
          </text>

          <text x="10" y="86" className="fill-slate-600 text-[9.5px] font-semibold">
            Thickness (t):
          </text>
          <text x="154" y="86" textAnchor="end" className="fill-slate-800 font-mono text-[10.5px] font-bold">
            {thickness.toFixed(1)} cm
          </text>

          <text x="10" y="108" className="fill-rose-700 text-[9.5px] font-bold">
            Lateral Shift (d):
          </text>
          <text x="154" y="108" textAnchor="end" className="fill-rose-700 font-mono text-[10.5px] font-bold">
            {lateralShiftCm.toFixed(2)} cm
          </text>
        </g>

        {/* Parallel & Normal Callout */}
        <rect x="12" y="176" width="164" height="68" rx="8" fill="#f0fdfa" stroke="#99f6e4" />
        <text x="20" y="195" className="fill-teal-900 text-[9.5px] font-bold">
          {angleI === 0 ? 'Normal Incidence (i = 0°)' : 'Emergent ∥ Incident Ray'}
        </text>
        <text x="20" y="212" className="fill-teal-800 text-[8.8px] font-semibold">
          {angleI === 0 ? 'No bending; d = 0.00 cm' : 'Opposite bends at AB & CD cancel'}
        </text>
        <text x="20" y="228" className="fill-teal-700 font-mono text-[8.8px] font-bold">
          d = t·sin(i − r) / cos r
        </text>

        {/* Toggle Slab Removed in Pin Mode */}
        {!isShiftMode ? (
          <g transform="translate(12, 256)" onClick={() => setSlabRemoved((v) => !v)} style={{ cursor: 'pointer' }}>
            <rect x="0" y="0" width="164" height="30" rx="8" fill={slabRemoved ? '#0f766e' : '#ffffff'} stroke="#cbd5e1" />
            <text
              x="82"
              y="19"
              textAnchor="middle"
              className={`text-[9.5px] font-bold ${slabRemoved ? 'fill-white' : 'fill-slate-700'}`}
            >
              {slabRemoved ? 'Place Glass Slab Back' : 'Remove Slab (Show Trace)'}
            </text>
          </g>
        ) : (
          <g transform="translate(12, 256)">
            <rect x="0" y="0" width="164" height="30" rx="8" fill="#ffffff" stroke="#e2e8f0" />
            <text x="82" y="19" textAnchor="middle" className="fill-slate-600 text-[9px] font-semibold">
              Thicker slab → larger d, same ∠e
            </text>
          </g>
        )}
      </g>
    </LabCanvas>
  );
}

// =====================================================================
// CH09-SIM-17: Refraction Laws & Snell's Law
// =====================================================================
const MEDIA_PAIRS = {
  air_glass: { label1: 'Air', n1: N_AIR, bg1: '#f8fafc', label2: 'Crown Glass', n2: N_GLASS, bg2: '#bae6fd' },
  air_water: { label1: 'Air', n1: N_AIR, bg1: '#f8fafc', label2: 'Water', n2: N_WATER, bg2: '#cffafe' },
  glass_air: { label1: 'Crown Glass', n1: N_GLASS, bg1: '#bae6fd', label2: 'Air', n2: N_AIR, bg2: '#f8fafc' },
};

export function Sim17RefractionSnellsLaw({ preset = 'air_glass', values = {} }) {
  const angleI = clamp(values.angleI ?? 35, 0, 75);
  const pair = MEDIA_PAIRS[preset] || MEDIA_PAIRS.air_glass;
  const snell = snellRefract(angleI, pair.n1, pair.n2);

  const cx = 216;
  const cy = 192;
  const radius = 112;

  const incX = cx - radius * Math.sin(angleI * DEG);
  const incY = cy - radius * Math.cos(angleI * DEG);

  // Partial / total reflected ray in medium 1
  const reflX = cx + radius * Math.sin(angleI * DEG);
  const reflY = cy - radius * Math.cos(angleI * DEG);

  // Straight undeviated reference ray in medium 2
  const straightX = cx + radius * Math.sin(angleI * DEG);
  const straightY = cy + radius * Math.cos(angleI * DEG);

  // Refracted ray in medium 2 (when not TIR)
  const rDeg = snell.rDeg ?? 0;
  const transX = cx + radius * Math.sin(rDeg * DEG);
  const transY = cy + radius * Math.cos(rDeg * DEG);

  const ratioExact = pair.n2 / pair.n1;
  const sinRatioStr =
    angleI === 0 ? '0° (Normal)' : snell.tir ? 'TIR (No ray)' : (snell.sinI / snell.sinR).toFixed(3);

  const bendSummaryShort =
    angleI === 0
      ? 'No angular deviation'
      : snell.tir
        ? `No refracted ray (i_c = ${snell.critDeg.toFixed(1)}°)`
        : pair.n2 > pair.n1
          ? 'r < i (Rarer → Denser)'
          : 'r > i (Denser → Rarer)';

  return (
    <LabCanvas showBench={false}>
      <HeaderBanner title={`Snell’s Law: ${pair.label1} (n₁ = ${pair.n1}) → ${pair.label2} (n₂ = ${pair.n2})`} />

      {/* Ray Diagram Stage */}
      <g>
        {/* Medium 1 & Medium 2 backgrounds */}
        <rect x="24" y="44" width="384" height="148" rx="10" fill={pair.bg1} stroke="#cbd5e1" strokeWidth="1.2" />
        <rect x="24" y="192" width="384" height="148" rx="10" fill={pair.bg2} stroke="#cbd5e1" strokeWidth="1.2" />
        <line x1="24" y1={cy} x2="408" y2={cy} stroke="#0f766e" strokeWidth="2.2" />

        <text x="36" y="62" className="fill-slate-700 text-[10px] font-bold">
          Medium 1: {pair.label1} (n₁ = {pair.n1})
        </text>
        <text x="36" y="328" className="fill-slate-800 text-[10px] font-bold">
          Medium 2: {pair.label2} (n₂ = {pair.n2})
        </text>

        {/* Protractor Circle */}
        <circle cx={cx} cy={cy} r={radius} fill="none" stroke="#94a3b8" strokeWidth="1" strokeDasharray="3 3" />
        {[15, 30, 45, 60, 75].map((deg) => {
          const s = Math.sin(deg * DEG);
          const c = Math.cos(deg * DEG);
          return (
            <g key={deg}>
              <line
                x1={cx - (radius - 5) * s}
                y1={cy - (radius - 5) * c}
                x2={cx - radius * s}
                y2={cy - radius * c}
                stroke="#64748b"
                strokeWidth="1.2"
              />
              <line
                x1={cx + (radius - 5) * s}
                y1={cy + (radius - 5) * c}
                x2={cx + radius * s}
                y2={cy + radius * c}
                stroke="#64748b"
                strokeWidth="1.2"
              />
            </g>
          );
        })}

        {/* Normal NN' */}
        <NormalLine x={cx} y1={cy - radius - 14} y2={cy + radius + 14} labelTop="N" labelBot="N′" />

        {/* Undeviated straight reference */}
        {angleI > 0 && (
          <line x1={cx} y1={cy} x2={straightX} y2={straightY} stroke="#94a3b8" strokeWidth="1.3" strokeDasharray="4 4" />
        )}

        {/* Incident Ray */}
        <line x1={incX} y1={incY} x2={cx} y2={cy} stroke="#ea580c" strokeWidth="2.6" />
        <polygon points={rayArrowMidpoint(incX, incY, cx, cy, 5.5)} fill="#ea580c" />

        {/* Reflected Ray (solid bold on TIR, faint partial otherwise) */}
        {angleI > 0 && (
          <g opacity={snell.tir ? 1 : 0.35}>
            <line
              x1={cx}
              y1={cy}
              x2={reflX}
              y2={reflY}
              stroke={snell.tir ? '#e11d48' : '#ea580c'}
              strokeWidth={snell.tir ? '2.6' : '1.4'}
            />
            <polygon points={rayArrowMidpoint(cx, cy, reflX, reflY, 5)} fill={snell.tir ? '#e11d48' : '#ea580c'} />
          </g>
        )}

        {/* Transmitted Refracted Ray */}
        {!snell.tir && (
          <g>
            <line x1={cx} y1={cy} x2={transX} y2={transY} stroke="#0f766e" strokeWidth="2.6" />
            <polygon points={rayArrowMidpoint(cx, cy, transX, transY, 5.5)} fill="#0f766e" />
          </g>
        )}

        {/* Critical angle marker if denser -> rarer */}
        {snell.critDeg !== null && (
          <g>
            <line
              x1={cx}
              y1={cy}
              x2={cx - radius * Math.sin(snell.critDeg * DEG)}
              y2={cy - radius * Math.cos(snell.critDeg * DEG)}
              stroke="#e11d48"
              strokeWidth="1.2"
              strokeDasharray="2 3"
            />
            <text
              x={cx - radius * Math.sin(snell.critDeg * DEG) - 6}
              y={cy - radius * Math.cos(snell.critDeg * DEG) - 4}
              textAnchor="end"
              className="fill-rose-700 font-mono text-[8.5px] font-bold"
            >
              i_c≈{snell.critDeg.toFixed(1)}°
            </text>
          </g>
        )}

        {/* Angle Badges */}
        <text x={cx - 46} y={cy - 18} textAnchor="end" className="fill-amber-700 font-mono text-[10px] font-bold">
          i = {angleI}°
        </text>
        <text x={cx + 38} y={cy + 34} className={`font-mono text-[10px] font-bold ${snell.tir ? 'fill-rose-700' : 'fill-teal-800'}`}>
          {snell.tir ? 'No refracted ray' : `r = ${rDeg.toFixed(1)}°`}
        </text>
        <circle cx={cx} cy={cy} r="3.5" fill="#0f172a" />
      </g>

      {/* Right-Hand Snell's Law Verification Card */}
      <g transform="translate(422, 44)">
        <rect x="0" y="0" width="194" height="296" rx="12" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.3" />
        <text x="14" y="24" className="fill-slate-800 text-[11px] font-bold">
          Snell’s Law Check
        </text>
        <line x1="14" y1="32" x2="180" y2="32" stroke="#e2e8f0" />

        <text x="14" y="52" className="fill-teal-700 font-mono text-[10.5px] font-bold">
          n₁ · sin i = n₂ · sin r
        </text>

        <rect x="14" y="64" width="166" height="94" rx="8" fill="#ffffff" stroke="#e2e8f0" />
        <text x="24" y="83" className="fill-slate-600 text-[9.5px] font-semibold">
          sin(i = {angleI}°):
        </text>
        <text x="170" y="83" textAnchor="end" className="fill-amber-700 font-mono text-[10px] font-bold">
          {snell.sinI.toFixed(3)}
        </text>

        <text x="24" y="104" className="fill-slate-600 text-[9.5px] font-semibold">
          {snell.tir ? 'sin r (domain > 1):' : `sin(r = ${rDeg.toFixed(1)}°):`}
        </text>
        <text x="170" y="104" textAnchor="end" className={`font-mono text-[10px] font-bold ${snell.tir ? 'fill-rose-700' : 'fill-teal-700'}`}>
          {snell.sinR.toFixed(3)}
        </text>

        <line x1="24" y1="115" x2="170" y2="115" stroke="#f1f5f9" />
        <text x="24" y="132" className="fill-slate-600 text-[9.5px] font-semibold">
          sin i / sin r:
        </text>
        <text x="170" y="132" textAnchor="end" className="fill-slate-900 font-mono text-[10px] font-bold">
          {sinRatioStr}
        </text>

        <text x="24" y="149" className="fill-slate-500 text-[8.5px] font-semibold">
          Expected n₂₁ = n₂/n₁:
        </text>
        <text x="170" y="149" textAnchor="end" className="fill-teal-700 font-mono text-[9.5px] font-bold">
          {ratioExact.toFixed(3)}
        </text>

        {/* Visual sin bars */}
        <g transform="translate(14, 170)">
          <text x="0" y="10" className="fill-slate-600 text-[9px] font-semibold">
            Relative Angle Magnitudes:
          </text>
          <rect x="0" y="18" width="166" height="12" rx="4" fill="#e2e8f0" />
          <rect x="0" y="18" width={clamp(snell.sinI, 0, 1) * 166} height="12" rx="4" fill="#ea580c" />
          <text x="6" y="27" className="fill-white font-mono text-[8.5px] font-bold">
            sin i
          </text>

          <rect x="0" y="36" width="166" height="12" rx="4" fill="#e2e8f0" />
          <rect
            x="0"
            y="36"
            width={clamp(snell.sinR, 0, 1) * 166}
            height="12"
            rx="4"
            fill={snell.tir ? '#e11d48' : '#0f766e'}
          />
          <text x="6" y="45" className="fill-white font-mono text-[8.5px] font-bold">
            {snell.tir ? 'TIR' : 'sin r'}
          </text>
        </g>

        {/* Bending summary badge */}
        <rect
          x="14"
          y="234"
          width="166"
          height="50"
          rx="8"
          fill={snell.tir ? '#fef2f2' : '#f0fdfa'}
          stroke={snell.tir ? '#fecaca' : '#99f6e4'}
        />
        <text x="97" y="254" textAnchor="middle" className={`text-[9px] font-bold ${snell.tir ? 'fill-rose-800' : 'fill-teal-900'}`}>
          {angleI === 0 ? 'Normal Incidence (0°)' : snell.tir ? 'Beyond Critical Angle' : pair.n2 > pair.n1 ? 'Bends Toward Normal' : 'Bends Away From Normal'}
        </text>
        <text x="97" y="271" textAnchor="middle" className="fill-slate-700 text-[8.3px] font-semibold">
          {bendSummaryShort}
        </text>
      </g>
    </LabCanvas>
  );
}

// =====================================================================
// CH09-SIM-18: Refractive Index, Light Speed & Optical Density
// =====================================================================
export function Sim18RefractiveIndexSpeed({ preset = 'table93' }) {
  const [sortAsc, setSortAsc] = useState(true);
  const [med1Id, setMed1Id] = useState('air');
  const [med2Id, setMed2Id] = useState('crown_glass');
  const [pickingSlot, setPickingSlot] = useState(2); // 1 or 2

  if (preset === 'kerosene_water') {
    const iDeg = 45;
    const rWater = snellRefract(iDeg, N_AIR, N_WATER).rDeg;
    const rKero = snellRefract(iDeg, N_AIR, N_KEROSENE).rDeg;
    const vWater = (3.0 / N_WATER).toFixed(2);
    const vKero = (3.0 / N_KEROSENE).toFixed(2);

    return (
      <LabCanvas showBench={false}>
        <HeaderBanner title="NCERT Table 9.3: Optical Density Is NOT the Same as Mass Density" />

        {/* Left Panel: Mass Density Beaker (Kerosene floats on Water) */}
        <g transform="translate(24, 46)">
          <rect x="0" y="0" width="286" height="292" rx="12" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.3" />
          <text x="143" y="22" textAnchor="middle" className="fill-slate-800 text-[11px] font-bold">
            1. Mass Density (Immiscible Beaker)
          </text>

          {/* Beaker */}
          <g transform="translate(58, 48)">
            {/* Water bottom layer */}
            <rect x="4" y="106" width="162" height="82" fill="#bae6fd" fillOpacity="0.85" />
            {/* Kerosene floating top layer */}
            <rect x="4" y="42" width="162" height="64" fill="#fde68a" fillOpacity="0.85" />
            <line x1="4" y1="106" x2="166" y2="106" stroke="#b45309" strokeWidth="1.5" strokeDasharray="4 3" />
            <path d="M 0 18 L 0 190 L 170 190 L 170 18" fill="none" stroke="#475569" strokeWidth="2.8" />

            <text x="85" y="70" textAnchor="middle" className="fill-amber-900 text-[10px] font-bold">
              Kerosene (Floats on top)
            </text>
            <text x="85" y="86" textAnchor="middle" className="fill-amber-800 text-[8.8px] font-semibold">
              Lower mass density
            </text>

            <text x="85" y="144" textAnchor="middle" className="fill-sky-900 text-[10px] font-bold">
              Water (Bottom layer)
            </text>
            <text x="85" y="160" textAnchor="middle" className="fill-sky-800 text-[8.8px] font-semibold">
              Higher mass density
            </text>
          </g>

          <rect x="16" y="252" width="254" height="28" rx="7" fill="#ffffff" stroke="#e2e8f0" />
          <text x="143" y="270" textAnchor="middle" className="fill-slate-700 text-[9.2px] font-semibold">
            Mass density: Kerosene &lt; Water
          </text>
        </g>

        {/* Right Panel: Optical Density (Refraction Comparison) */}
        <g transform="translate(326, 46)">
          <rect x="0" y="0" width="290" height="292" rx="12" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.3" />
          <text x="145" y="22" textAnchor="middle" className="fill-slate-800 text-[11px] font-bold">
            2. Optical Density (Bending at i = 45°)
          </text>

          {/* Top mini diagram: Air -> Water */}
          <g transform="translate(18, 38)">
            <rect x="0" y="0" width="254" height="92" rx="8" fill="#f8fafc" stroke="#cbd5e1" />
            <rect x="0" y="42" width="254" height="50" rx="4" fill="#bae6fd" fillOpacity="0.65" />
            <NormalLine x={100} y1="6" y2="86" />
            <line x1={100 - 34 * Math.sin(iDeg * DEG)} y1={42 - 34 * Math.cos(iDeg * DEG)} x2={100} y2={42} stroke="#ea580c" strokeWidth="2" />
            <line x1={100} y1={42} x2={100 + 42 * Math.sin(rWater * DEG)} y2={42 + 42 * Math.cos(rWater * DEG)} stroke="#0284c7" strokeWidth="2.2" />
            <text x="136" y="22" className="fill-slate-800 text-[9.5px] font-bold">
              Water: n = 1.33
            </text>
            <text x="136" y="60" className="fill-sky-900 font-mono text-[9px] font-bold">
              r = {rWater.toFixed(1)}° | v = {vWater}×10⁸ m/s
            </text>
            <text x="136" y="76" className="fill-sky-800 text-[8.5px] font-semibold">
              Optically rarer than kerosene
            </text>
          </g>

          {/* Bottom mini diagram: Air -> Kerosene */}
          <g transform="translate(18, 140)">
            <rect x="0" y="0" width="254" height="92" rx="8" fill="#f8fafc" stroke="#cbd5e1" />
            <rect x="0" y="42" width="254" height="50" rx="4" fill="#fde68a" fillOpacity="0.72" />
            <NormalLine x={100} y1="6" y2="86" />
            <line x1={100 - 34 * Math.sin(iDeg * DEG)} y1={42 - 34 * Math.cos(iDeg * DEG)} x2={100} y2={42} stroke="#ea580c" strokeWidth="2" />
            <line x1={100} y1={42} x2={100 + 42 * Math.sin(rKero * DEG)} y2={42 + 42 * Math.cos(rKero * DEG)} stroke="#b45309" strokeWidth="2.2" />
            <text x="136" y="22" className="fill-slate-800 text-[9.5px] font-bold">
              Kerosene: n = 1.44
            </text>
            <text x="136" y="60" className="fill-amber-900 font-mono text-[9px] font-bold">
              r = {rKero.toFixed(1)}° | v = {vKero}×10⁸ m/s
            </text>
            <text x="136" y="76" className="fill-amber-800 text-[8.5px] font-semibold">
              Optically DENSER — bends light more!
            </text>
          </g>

          <rect x="18" y="244" width="254" height="36" rx="8" fill="#f0fdfa" stroke="#99f6e4" />
          <text x="145" y="260" textAnchor="middle" className="fill-teal-900 font-mono text-[9.2px] font-bold">
            n(kerosene) 1.44 &gt; n(water) 1.33
          </text>
          <text x="145" y="273" textAnchor="middle" className="fill-teal-800 text-[8.5px] font-semibold">
            Higher n ⇒ slower light &amp; higher optical density
          </text>
        </g>
      </LabCanvas>
    );
  }

  // Preset: table93
  const sortedRows = [...TABLE_9_3].sort((a, b) => (sortAsc ? a.n - b.n : b.n - a.n));
  const med1 = TABLE_9_3.find((m) => m.id === med1Id) || TABLE_9_3[0];
  const med2 = TABLE_9_3.find((m) => m.id === med2Id) || TABLE_9_3[5];
  const v1 = 3.0 / med1.n;
  const v2 = 3.0 / med2.n;
  const n21 = med2.n / med1.n;
  const n12 = med1.n / med2.n;

  function handleSelectRow(id) {
    if (pickingSlot === 1) {
      setMed1Id(id);
      setPickingSlot(2);
    } else {
      setMed2Id(id);
      setPickingSlot(1);
    }
  }

  return (
    <LabCanvas showBench={false}>
      <HeaderBanner title="Table 9.3 Explorer: Click Materials to Compare Speed v = c / n & Relative Index n₂₁" />

      {/* Left: Sortable Table 9.3 Material List */}
      <g transform="translate(22, 42)">
        <rect x="0" y="0" width="292" height="302" rx="12" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.3" />
        <text x="14" y="22" className="fill-slate-800 text-[10.5px] font-bold">
          Table 9.3 Materials
        </text>
        <g transform="translate(174, 8)" onClick={() => setSortAsc((v) => !v)} style={{ cursor: 'pointer' }}>
          <rect x="0" y="0" width="106" height="20" rx="6" fill="#f1f5f9" stroke="#cbd5e1" />
          <text x="53" y="13.5" textAnchor="middle" className="fill-teal-800 text-[8.5px] font-bold">
            {sortAsc ? 'Sort: Low → High n' : 'Sort: High → Low n'}
          </text>
        </g>

        <text x="14" y="40" className="fill-slate-500 text-[8.5px] font-semibold">
          Clicking assigns Medium {pickingSlot} ({pickingSlot === 1 ? 'n₁' : 'n₂'})
        </text>

        {sortedRows.map((item, idx) => {
          const y = 50 + idx * 30;
          const isM1 = item.id === med1.id;
          const isM2 = item.id === med2.id;
          const vScaled = (3.0 / item.n).toFixed(2);
          return (
            <g key={item.id} transform={`translate(10, ${y})`} onClick={() => handleSelectRow(item.id)} style={{ cursor: 'pointer' }}>
              <rect
                x="0"
                y="0"
                width="272"
                height="26"
                rx="6"
                fill={isM1 ? '#fff7ed' : isM2 ? '#f0fdfa' : '#f8fafc'}
                stroke={isM1 ? '#ea580c' : isM2 ? '#0f766e' : '#e2e8f0'}
                strokeWidth={isM1 || isM2 ? '1.6' : '1'}
              />
              <circle cx="12" cy="13" r="5" fill={item.color} stroke="#94a3b8" strokeWidth="0.8" />
              <text x="24" y="16.5" className="fill-slate-800 text-[9.5px] font-bold">
                {item.name}
              </text>
              {(isM1 || isM2) && (
                <text x="142" y="16" textAnchor="middle" className={`font-mono text-[8.5px] font-bold ${isM1 ? 'fill-amber-700' : 'fill-teal-700'}`}>
                  {isM1 && isM2 ? 'M1 & M2' : isM1 ? 'Med 1' : 'Med 2'}
                </text>
              )}
              <text x="222" y="16.5" textAnchor="end" className="fill-slate-600 font-mono text-[8.8px]">
                {vScaled}×10⁸
              </text>
              <text x="266" y="16.5" textAnchor="end" className="fill-slate-900 font-mono text-[9.5px] font-bold">
                {item.n}
              </text>
            </g>
          );
        })}
      </g>

      {/* Right: Speed & Relative Index Comparison */}
      <g transform="translate(326, 42)">
        <rect x="0" y="0" width="292" height="302" rx="12" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.3" />
        <text x="14" y="22" className="fill-slate-800 text-[10.5px] font-bold">
          Light Speed &amp; Relative Index
        </text>

        {/* Slot selectors */}
        <g transform="translate(14, 32)">
          <g onClick={() => setPickingSlot(1)} style={{ cursor: 'pointer' }}>
            <rect
              x="0"
              y="0"
              width="128"
              height="24"
              rx="6"
              fill={pickingSlot === 1 ? '#ea580c' : '#ffffff'}
              stroke="#cbd5e1"
            />
            <text
              x="64"
              y="15.5"
              textAnchor="middle"
              className={`text-[9px] font-bold ${pickingSlot === 1 ? 'fill-white' : 'fill-slate-700'}`}
            >
              M1: {med1.name}
            </text>
          </g>
          <g onClick={() => setPickingSlot(2)} style={{ cursor: 'pointer' }}>
            <rect
              x="136"
              y="0"
              width="128"
              height="24"
              rx="6"
              fill={pickingSlot === 2 ? '#0f766e' : '#ffffff'}
              stroke="#cbd5e1"
            />
            <text
              x="200"
              y="15.5"
              textAnchor="middle"
              className={`text-[9px] font-bold ${pickingSlot === 2 ? 'fill-white' : 'fill-slate-700'}`}
            >
              M2: {med2.name}
            </text>
          </g>
        </g>

        {/* Scaled Speed Bars */}
        <g transform="translate(14, 68)">
          <rect x="0" y="0" width="264" height="104" rx="8" fill="#ffffff" stroke="#e2e8f0" />
          <text x="10" y="18" className="fill-slate-700 text-[9.5px] font-bold">
            Scaled Speed v = c / n (c = 3×10⁸ m/s)
          </text>

          <text x="10" y="38" className="fill-amber-800 text-[9px] font-bold">
            {med1.name} (n₁ = {med1.n})
          </text>
          <text x="254" y="38" textAnchor="end" className="fill-amber-800 font-mono text-[9.5px] font-bold">
            v₁ = {v1.toFixed(2)} × 10⁸ m/s
          </text>
          <rect x="10" y="44" width="244" height="12" rx="4" fill="#e2e8f0" />
          <rect x="10" y="44" width={(1 / med1.n) * 244} height="12" rx="4" fill="#ea580c" />

          <text x="10" y="75" className="fill-teal-800 text-[9px] font-bold">
            {med2.name} (n₂ = {med2.n})
          </text>
          <text x="254" y="75" textAnchor="end" className="fill-teal-800 font-mono text-[9.5px] font-bold">
            v₂ = {v2.toFixed(2)} × 10⁸ m/s
          </text>
          <rect x="10" y="81" width="244" height="12" rx="4" fill="#e2e8f0" />
          <rect x="10" y="81" width={(1 / med2.n) * 244} height="12" rx="4" fill="#0f766e" />
        </g>

        {/* Relative Refractive Index Box */}
        <g transform="translate(14, 182)">
          <rect x="0" y="0" width="264" height="62" rx="8" fill="#ffffff" stroke="#e2e8f0" />
          <text x="12" y="20" className="fill-slate-700 font-mono text-[9.5px] font-bold">
            n₂₁ = n₂ / n₁ = v₁ / v₂ = {n21.toFixed(3)}
          </text>
          <text x="12" y="39" className="fill-slate-600 font-mono text-[9.5px] font-semibold">
            n₁₂ = n₁ / n₂ = v₂ / v₁ = {n12.toFixed(3)}
          </text>
          <text x="12" y="54" className="fill-slate-500 text-[8.5px]">
            Example check: n = 1.50 ⇒ v = 2.00 × 10⁸ m/s
          </text>
        </g>

        {/* Optical Density Summary */}
        <rect x="14" y="254" width="264" height="36" rx="8" fill="#f0fdfa" stroke="#99f6e4" />
        <text x="146" y="270" textAnchor="middle" className="fill-teal-900 text-[9.2px] font-bold">
          {med2.n > med1.n
            ? `${med2.name} is optically denser than ${med1.name}`
            : med2.n < med1.n
              ? `${med1.name} is optically denser than ${med2.name}`
              : 'Equal optical density (no refraction bend)'}
        </text>
        <text x="146" y="283" textAnchor="middle" className="fill-teal-700 text-[8.5px] font-semibold">
          Larger n ⇒ slower speed v &amp; stronger bending toward normal
        </text>
      </g>
    </LabCanvas>
  );
}
