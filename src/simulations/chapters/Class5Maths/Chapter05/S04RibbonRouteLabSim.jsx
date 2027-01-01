import { useState } from 'react';
import { ArrowLeftRight, RotateCcw, Scissors, Sparkles } from 'lucide-react';
import { LabShell, Pill, Scene } from '../../Class6Maths/Chapter01/sims/MathUI';
import { CoachTip } from './Ch05Art';
import { fmtIN, fmtMixedLength, TAPE_STORIES } from './ch05Configs';

function formatStoryMixed(totalSmall, story) {
  // Ribbon story explicitly shows "0 cm" remaining beside "6 m"!
  if (story.id === 'ribbon') {
    const big = Math.floor(totalSmall / story.factor);
    const rem = totalSmall % story.factor;
    return `${fmtIN(big)} ${story.bigUnit} ${rem} ${story.smallUnit}`;
  }
  return fmtMixedLength(totalSmall, story.factor, story.bigUnit, story.smallUnit);
}

function getButtonLabel(story, step) {
  if (story.id === 'walk' || story.id === 'ribbon') {
    if (step === 0) return 'Step 1: Join Strips';
    if (step === 1) return 'Step 2: Bundle & Carry!';
    return '✓ Bundled!';
  }
  if (story.id === 'gondola') {
    if (step === 0) return 'Step 1: Join Both Legs';
    if (step === 1) return 'Step 2: Combine Total';
    return '✓ Combined!';
  }
  if (story.id === 'cable' || story.id === 'waterfall') {
    if (step === 0) return `Step 1: Trade 1 ${story.bigUnit} → ${fmtIN(story.factor)} ${story.smallUnit}`;
    if (step === 1) return 'Step 2: Cut & Find Left';
    return '✓ Cut Complete!';
  }
  // diff_mm / diff_km
  if (step === 0) return 'Step 1: Match Units';
  if (step === 1) return 'Step 2: Find Difference';
  return '✓ Compared!';
}

function WalkStripSVG({ step }) {
  // 3 km 450 m + 4 km 650 m = 8 km 100 m
  const joined = step >= 1;
  const bundled = step >= 2;
  const gap = joined ? 0 : 28;
  const aW = 240;
  const bW = 324;
  const startX = joined ? 78 : 64;

  return (
    <svg viewBox="0 0 720 215" className="block w-full h-auto" role="img" aria-label="Morning and evening walk strips adding to 8 km 100 m">
      <rect x="0" y="0" width="720" height="215" rx="12" fill="#f8fafc" />

      {/* Strip A: 3 km 450 m */}
      <g transform={`translate(${startX}, 44)`} style={{ transition: 'transform 350ms ease' }}>
        <rect x="0" y="0" width={aW} height="52" rx="8" fill="#0d9488" stroke="#115e59" strokeWidth="2" />
        <text x={aW / 2} y="22" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#ccfbf1">
          Morning Walk
        </text>
        <text x={aW / 2} y="41" textAnchor="middle" fontSize="15" fontWeight="800" fill="#ffffff" fontFamily="ui-monospace, monospace">
          3 km 450 m
        </text>
      </g>

      {/* Strip B: 4 km 650 m */}
      <g transform={`translate(${startX + aW + gap}, 44)`} style={{ transition: 'transform 350ms ease' }}>
        <rect x="0" y="0" width={bW} height="52" rx="8" fill="#d97706" stroke="#92400e" strokeWidth="2" />
        <text x={bW / 2} y="22" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#fef3c7">
          Evening Walk
        </text>
        <text x={bW / 2} y="41" textAnchor="middle" fontSize="15" fontWeight="800" fill="#ffffff" fontFamily="ui-monospace, monospace">
          4 km 650 m
        </text>
      </g>

      {/* Plus icon before join */}
      {!joined && (
        <text x={startX + aW + 14} y="76" textAnchor="middle" fontSize="22" fontWeight="900" fill="#334155">
          +
        </text>
      )}

      {/* Step 1: intermediate unbundled metres */}
      {step === 1 && (
        <g transform="translate(360, 146)">
          <rect x="-250" y="-28" width="500" height="58" rx="12" fill="#fffbeb" stroke="#f59e0b" strokeWidth="2" />
          <text x="0" y="-5" textAnchor="middle" fontSize="13.5" fontWeight="800" fill="#92400e" fontFamily="ui-monospace, monospace">
            (3 km + 4 km) + (450 m + 650 m) = 7 km + 1,100 m
          </text>
          <text x="0" y="17" textAnchor="middle" fontSize="12" fontWeight="700" fill="#b45309">
            1,100 m &gt; 1,000 m — bundle 1 km
          </text>
        </g>
      )}

      {/* Step 2: bundled result */}
      {bundled && (
        <g transform="translate(360, 152)">
          <rect x="-270" y="-36" width="540" height="68" rx="14" fill="#ecfdf5" stroke="#10b981" strokeWidth="2.5" />
          <text x="0" y="-12" textAnchor="middle" fontSize="12.5" fontWeight="800" fill="#047857" fontFamily="ui-monospace, monospace">
            ★ 1,100 m bursts into  1 km + 100 m  →  7 km + 1 km + 100 m
          </text>
          <text x="0" y="16" textAnchor="middle" fontSize="18" fontWeight="900" fill="#065f46" fontFamily="ui-monospace, monospace">
            Total = 8 km 100 m  (= 8,100 m)
          </text>
        </g>
      )}
    </svg>
  );
}

function CableReelSVG({ step, trap }) {
  // 63 m - 16 m 75 cm = 46 m 25 cm
  const traded = step >= 1;
  const cut = step >= 2;
  const BASE_X = 60;
  const FULL_W = 600;
  const LEFT_W = Math.round((4625 / 6300) * FULL_W); // 440
  const CUT_W = FULL_W - LEFT_W; // 160

  return (
    <svg viewBox="0 0 720 225" className="block w-full h-auto" role="img" aria-label="Cable reel 63 m minus 16 m 75 cm equals 46 m 25 cm">
      <rect x="0" y="0" width="720" height="225" rx="12" fill="#f8fafc" />

      {/* Top conservation caption */}
      <text x="360" y="26" textAnchor="middle" fontSize="12.5" fontWeight="800" fill="#334155">
        {cut
          ? 'Total conserved:  46 m 25 cm left  +  16 m 75 cm cut  =  63 m'
          : traded
          ? 'Same 63 m cable:  62 m  +  1 m cracked open into 100 cm!'
          : 'Full cable reel: 63 m 0 cm  (need to snip 16 m 75 cm)'}
      </text>

      {!cut ? (
        <g>
          {/* Intact portion */}
          <rect
            x={BASE_X}
            y="54"
            width={traded ? FULL_W - 95 : FULL_W}
            height="58"
            rx="10"
            fill="#475569"
            stroke="#1e293b"
            strokeWidth="2.2"
          />
          <text
            x={BASE_X + (traded ? (FULL_W - 95) / 2 : FULL_W / 2)}
            y="89"
            textAnchor="middle"
            fontSize="18"
            fontWeight="800"
            fill="#ffffff"
            fontFamily="ui-monospace, monospace"
          >
            {traded ? '62 m' : '63 m 0 cm'}
          </text>

          {/* Cracked open 1 m = 100 cm box */}
          {traded && (
            <g>
              <rect x={BASE_X + FULL_W - 95} y="54" width="95" height="58" rx="10" fill="#f59e0b" stroke="#b45309" strokeWidth="2.5" />
              <text x={BASE_X + FULL_W - 47.5} y="78" textAnchor="middle" fontSize="11" fontWeight="800" fill="#78350f">
                1 m traded!
              </text>
              <text x={BASE_X + FULL_W - 47.5} y="99" textAnchor="middle" fontSize="14.5" fontWeight="900" fill="#ffffff" fontFamily="ui-monospace, monospace">
                100 cm
              </text>
            </g>
          )}
        </g>
      ) : (
        <g>
          {/* Left remaining piece: 46 m 25 cm */}
          <rect x={BASE_X} y="54" width={LEFT_W} height="58" rx="10" fill="#0d9488" stroke="#115e59" strokeWidth="2.4" />
          <text x={BASE_X + LEFT_W / 2} y="77" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#ccfbf1">
            Left on Reel
          </text>
          <text x={BASE_X + LEFT_W / 2} y="99" textAnchor="middle" fontSize="17" fontWeight="900" fill="#ffffff" fontFamily="ui-monospace, monospace">
            46 m 25 cm
          </text>

          {/* Dashed scissors cut gap */}
          <line x1={BASE_X + LEFT_W + 10} y1="44" x2={BASE_X + LEFT_W + 10} y2="122" stroke="#dc2626" strokeWidth="2.2" strokeDasharray="5 4" />

          {/* Snipped piece: 16 m 75 cm */}
          <rect x={BASE_X + LEFT_W + 20} y="54" width={CUT_W - 20} height="58" rx="10" fill="#e2e8f0" stroke="#64748b" strokeWidth="2" strokeDasharray="5 3" />
          <text x={BASE_X + LEFT_W + 20 + (CUT_W - 20) / 2} y="77" textAnchor="middle" fontSize="11" fontWeight="700" fill="#475569">
            Cut off
          </text>
          <text x={BASE_X + LEFT_W + 20 + (CUT_W - 20) / 2} y="98" textAnchor="middle" fontSize="13.5" fontWeight="800" fill="#334155" fontFamily="ui-monospace, monospace">
            16 m 75 cm
          </text>
        </g>
      )}

      {/* Breakdown box */}
      <g transform="translate(360, 168)">
        <rect
          x="-270"
          y="-34"
          width="540"
          height="64"
          rx="12"
          fill={trap ? '#fffbeb' : cut ? '#ecfdf5' : '#ffffff'}
          stroke={trap ? '#f59e0b' : cut ? '#10b981' : '#cbd5e1'}
          strokeWidth="2"
        />
        {trap ? (
          <>
            <text x="0" y="-9" textAnchor="middle" fontSize="13" fontWeight="800" fill="#92400e">
              Why 47 m 75 cm is WRONG!
            </text>
            <text x="0" y="13" textAnchor="middle" fontSize="12" fontWeight="700" fill="#b45309" fontFamily="ui-monospace, monospace">
              Check: 47 m 75 cm + 16 m 75 cm = 64 m 50 cm ≠ 63 m!
            </text>
          </>
        ) : cut ? (
          <>
            <text x="0" y="-9" textAnchor="middle" fontSize="13" fontWeight="800" fill="#047857" fontFamily="ui-monospace, monospace">
              (62 m − 16 m) = 46 m   ·   (100 cm − 75 cm) = 25 cm
            </text>
            <text x="0" y="15" textAnchor="middle" fontSize="16" fontWeight="900" fill="#065f46" fontFamily="ui-monospace, monospace">
              Left = 46 m 25 cm  (= 4,625 cm)
            </text>
          </>
        ) : (
          <text x="0" y="5" textAnchor="middle" fontSize="13" fontWeight="700" fill="#475569" fontFamily="ui-monospace, monospace">
            {traded
              ? 'Now ready!  62 m 100 cm − 16 m 75 cm'
              : "Can't take 75 cm from 0 cm! Trade 1 m first."}
          </text>
        )}
      </g>
    </svg>
  );
}

function RibbonSVG({ step }) {
  // 3 m 75 cm + 2 m 25 cm = 6 m 0 cm
  const joined = step >= 1;
  const bundled = step >= 2;
  const aW = 300;
  const bW = 180;
  const gap = joined ? 0 : 28;
  const startX = joined ? 120 : 106;
  const seamX = startX + aW;

  return (
    <svg viewBox="0 0 720 215" className="block w-full h-auto" role="img" aria-label="Two ribbons 3 m 75 cm and 2 m 25 cm taped to make 6 m 0 cm">
      <rect x="0" y="0" width="720" height="215" rx="12" fill="#f8fafc" />

      {/* Ribbon A */}
      <g transform={`translate(${startX}, 48)`} style={{ transition: 'transform 350ms ease' }}>
        <rect x="0" y="0" width={aW} height="54" rx="8" fill="#db2777" stroke="#9d174d" strokeWidth="2" />
        <line x1="8" y1="27" x2={aW - 8} y2="27" stroke="#fbcfe8" strokeWidth="2" strokeDasharray="8 6" opacity="0.55" />
        <text x={aW / 2} y="22" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#fce7f3">
          Pink Ribbon
        </text>
        <text x={aW / 2} y="42" textAnchor="middle" fontSize="15.5" fontWeight="800" fill="#ffffff" fontFamily="ui-monospace, monospace">
          3 m 75 cm
        </text>
      </g>

      {/* Ribbon B */}
      <g transform={`translate(${startX + aW + gap}, 48)`} style={{ transition: 'transform 350ms ease' }}>
        <rect x="0" y="0" width={bW} height="54" rx="8" fill="#0284c7" stroke="#075985" strokeWidth="2" />
        <line x1="8" y1="27" x2={bW - 8} y2="27" stroke="#bae6fd" strokeWidth="2" strokeDasharray="8 6" opacity="0.55" />
        <text x={bW / 2} y="22" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#e0f2fe">
          Blue Ribbon
        </text>
        <text x={bW / 2} y="42" textAnchor="middle" fontSize="15.5" fontWeight="800" fill="#ffffff" fontFamily="ui-monospace, monospace">
          2 m 25 cm
        </text>
      </g>

      {/* Glowing gold seam tape when bundled */}
      {bundled && (
        <g>
          <rect x={seamX - 24} y="38" width="48" height="74" rx="8" fill="#fef08a" stroke="#eab308" strokeWidth="3" opacity="0.88" />
          <text x={seamX} y="70" textAnchor="middle" fontSize="9.5" fontWeight="900" fill="#854d0e">
            75+25
          </text>
          <text x={seamX} y="85" textAnchor="middle" fontSize="10" fontWeight="900" fill="#713f12">
            = 1 m!
          </text>
        </g>
      )}

      {!joined && (
        <text x={startX + aW + 14} y="81" textAnchor="middle" fontSize="22" fontWeight="900" fill="#334155">
          +
        </text>
      )}

      {/* Result card explicitly displaying 0 cm remaining beside 6 m */}
      <g transform="translate(360, 158)">
        <rect x="-270" y="-32" width="540" height="62" rx="14" fill={bundled ? '#ecfdf5' : '#ffffff'} stroke={bundled ? '#10b981' : '#cbd5e1'} strokeWidth="2.2" />
        {step === 0 ? (
          <text x="0" y="5" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="#475569">
            3 m 75 cm + 2 m 25 cm
          </text>
        ) : step === 1 ? (
          <text x="0" y="5" textAnchor="middle" fontSize="14" fontWeight="800" fill="#92400e" fontFamily="ui-monospace, monospace">
            5 m + (75 cm + 25 cm) = 5 m + 100 cm  →  Bundle the 100 cm!
          </text>
        ) : (
          <>
            <text x="0" y="-8" textAnchor="middle" fontSize="12.5" fontWeight="800" fill="#047857" fontFamily="ui-monospace, monospace">
              ★ Gold seam!  75 cm + 25 cm = 100 cm = 1 m  (0 cm left over!)
            </text>
            <text x="0" y="17" textAnchor="middle" fontSize="18" fontWeight="900" fill="#065f46" fontFamily="ui-monospace, monospace">
              Total = 6 m 0 cm  (= 600 cm)
            </text>
          </>
        )}
      </g>
    </svg>
  );
}

function WaterfallSVG({ step }) {
  // 48 km 700 m - 17 km 900 m = 30 km 800 m
  const traded = step >= 1;
  const cut = step >= 2;
  const START = 70;
  const END = 650;
  const TOTAL_W = END - START; // 580
  const WF_X = START + Math.round((17900 / 48700) * TOTAL_W); // ~283

  return (
    <svg viewBox="0 0 720 225" className="block w-full h-auto" role="img" aria-label="Bhopal to Sanchi route 48 km 700 m minus 17 km 900 m equals 30 km 800 m">
      <rect x="0" y="0" width="720" height="225" rx="12" fill="#f8fafc" />

      {/* Top overall route arrow */}
      <line x1={START} y1="36" x2={END} y2="36" stroke="#64748b" strokeWidth="2" />
      <rect x="260" y="18" width="200" height="26" rx="13" fill="#ffffff" stroke="#64748b" strokeWidth="1.5" />
      <text x="360" y="35" textAnchor="middle" fontSize="12" fontWeight="800" fill="#0f172a" fontFamily="ui-monospace, monospace">
        {traded ? '47 km 1,700 m (= 48,700 m)' : 'Total: 48 km 700 m'}
      </text>

      {/* Road segments */}
      <rect x={START} y="76" width={WF_X - START} height="28" rx="6" fill="#0284c7" stroke="#075985" strokeWidth="2" />
      <text x={(START + WF_X) / 2} y="94" textAnchor="middle" fontSize="12" fontWeight="800" fill="#ffffff" fontFamily="ui-monospace, monospace">
        17 km 900 m
      </text>

      <rect
        x={WF_X + 2}
        y="76"
        width={END - WF_X - 2}
        height="28"
        rx="6"
        fill={cut ? '#0d9488' : '#e2e8f0'}
        stroke={cut ? '#115e59' : '#94a3b8'}
        strokeWidth="2"
      />
      <text
        x={(WF_X + END) / 2}
        y="94"
        textAnchor="middle"
        fontSize="13.5"
        fontWeight="900"
        fill={cut ? '#ffffff' : '#475569'}
        fontFamily="ui-monospace, monospace"
      >
        {cut ? '30 km 800 m' : '? km ? m'}
      </text>

      {/* City markers */}
      <circle cx={START} cy="90" r="8" fill="#ffffff" stroke="#0f172a" strokeWidth="2.5" />
      <text x={START} y="124" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#0f172a">
        Bhopal
      </text>

      <circle cx={WF_X} cy="90" r="8" fill="#38bdf8" stroke="#0369a1" strokeWidth="2.5" />
      <text x={WF_X} y="124" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#0369a1">
        Waterfall
      </text>

      <circle cx={END} cy="90" r="8" fill="#10b981" stroke="#065f46" strokeWidth="2.5" />
      <text x={END} y="124" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#065f46">
        Sanchi
      </text>

      {/* Trade / answer card */}
      <g transform="translate(360, 174)">
        <rect x="-275" y="-32" width="550" height="62" rx="14" fill={cut ? '#ecfdf5' : traded ? '#fffbeb' : '#ffffff'} stroke={cut ? '#10b981' : traded ? '#f59e0b' : '#cbd5e1'} strokeWidth="2" />
        {step === 0 ? (
          <text x="0" y="5" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="#475569">
            Trade 1 km → 1,000 m first
          </text>
        ) : step === 1 ? (
          <>
            <text x="0" y="-8" textAnchor="middle" fontSize="13" fontWeight="800" fill="#92400e" fontFamily="ui-monospace, monospace">
              48 km 700 m  →  47 km + (1,000 + 700) m  =  47 km 1,700 m
            </text>
            <text x="0" y="15" textAnchor="middle" fontSize="12" fontWeight="700" fill="#b45309">
              Subtract 17 km 900 m
            </text>
          </>
        ) : (
          <>
            <text x="0" y="-9" textAnchor="middle" fontSize="12.5" fontWeight="800" fill="#047857" fontFamily="ui-monospace, monospace">
              (47 − 17) km = 30 km   ·   (1,700 − 900) m = 800 m
            </text>
            <text x="0" y="16" textAnchor="middle" fontSize="17" fontWeight="900" fill="#065f46" fontFamily="ui-monospace, monospace">
              Remaining = 30 km 800 m  (= 30,800 m)
            </text>
          </>
        )}
      </g>
    </svg>
  );
}

function GondolaSVG({ step }) {
  // 2 km 300 m + 2 km 650 m = 4 km 950 m (slanted route length != vertical height!)
  const leg1 = step >= 1;
  const done = step >= 2;
  const carPos = done ? { x: 610, y: 50 } : leg1 ? { x: 350, y: 120 } : { x: 105, y: 192 };

  return (
    <svg viewBox="0 0 720 250" className="block w-full h-auto" role="img" aria-label="Gondola slanted cable route 2 km 300 m plus 2 km 650 m equals 4 km 950 m, different from vertical height">
      <defs>
        <linearGradient id="ch05s04-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#bae6fd" />
          <stop offset="100%" stopColor="#f0f9ff" />
        </linearGradient>
      </defs>
      <rect x="0" y="0" width="720" height="250" rx="12" fill="url(#ch05s04-sky)" />

      {/* Mountain silhouette */}
      <polygon points="80,220 330,115 620,45 700,220" fill="#94a3b8" opacity="0.35" />
      <polygon points="140,220 360,128 615,52 680,220" fill="#64748b" opacity="0.28" />
      {/* Snow cap */}
      <polygon points="575,64 615,52 638,100 605,90 588,96" fill="#ffffff" opacity="0.85" />

      {/* Vertical height arrow (explicitly contrasted with slanted route length!) */}
      <line x1="650" y1="50" x2="650" y2="195" stroke="#dc2626" strokeWidth="2.5" strokeDasharray="6 4" />
      <polygon points="650,48 645,58 655,58" fill="#dc2626" />
      <polygon points="650,197 645,187 655,187" fill="#dc2626" />
      <rect x="546" y="138" width="160" height="36" rx="8" fill="#fef2f2" stroke="#dc2626" strokeWidth="1.5" />
      <text x="626" y="154" textAnchor="middle" fontSize="10" fontWeight="800" fill="#991b1b">
        Height
      </text>
      <text x="626" y="168" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#dc2626">
        Route ≠ height
      </text>

      {/* Slanted cable Leg 1 */}
      <line x1="95" y1="196" x2="350" y2="120" stroke={leg1 ? '#0d9488' : '#334155'} strokeWidth={leg1 ? '5' : '3'} strokeLinecap="round" />
      <rect x="135" y="114" width="128" height="28" rx="14" fill="#0d9488" stroke="#115e59" strokeWidth="1.5" />
      <text x="199" y="132" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#ffffff" fontFamily="ui-monospace, monospace">
        Leg 1: 2 km 300 m
      </text>

      {/* Slanted cable Leg 2 */}
      <line x1="350" y1="120" x2="615" y2="48" stroke={done ? '#d97706' : '#334155'} strokeWidth={done ? '5' : '3'} strokeLinecap="round" />
      <rect x="380" y="38" width="128" height="28" rx="14" fill="#d97706" stroke="#92400e" strokeWidth="1.5" />
      <text x="444" y="56" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#ffffff" fontFamily="ui-monospace, monospace">
        Leg 2: 2 km 650 m
      </text>

      {/* Support towers */}
      <line x1="350" y1="120" x2="350" y2="215" stroke="#475569" strokeWidth="5" />
      <circle cx="95" cy="196" r="7" fill="#0f766e" />
      <circle cx="350" cy="120" r="7" fill="#f59e0b" />
      <circle cx="615" cy="48" r="7" fill="#047857" />

      {/* Ground strip */}
      <rect x="0" y="212" width="720" height="38" fill="#86efac" />

      {/* Moving gondola car */}
      <g transform={`translate(${carPos.x}, ${carPos.y})`} style={{ transition: 'transform 500ms ease' }}>
        <line x1="0" y1="0" x2="0" y2="12" stroke="#1e293b" strokeWidth="2.5" />
        <rect x="-18" y="12" width="36" height="22" rx="6" fill="#e11d48" stroke="#881337" strokeWidth="1.8" />
        <rect x="-12" y="16" width="10" height="8" rx="2" fill="#e0f2fe" />
        <rect x="2" y="16" width="10" height="8" rx="2" fill="#e0f2fe" />
      </g>

      {/* Readout */}
      <rect x="28" y="14" width="290" height="46" rx="12" fill="#ffffff" stroke="#0d9488" strokeWidth="2" />
      <text x="173" y="34" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#475569">
        {done ? 'No carry (950 m < 1,000 m)' : 'Route ≠ height'}
      </text>
      <text x="173" y="52" textAnchor="middle" fontSize="14.5" fontWeight="900" fill="#0f766e" fontFamily="ui-monospace, monospace">
        {done ? 'Total = 4 km 950 m  (= 4,950 m)' : leg1 ? 'Leg 1 ready: 2 km 300 m' : '2 km 300 m + 2 km 650 m'}
      </text>
    </svg>
  );
}

function CompareUnitsSVG({ story, step, trap }) {
  const isMm = story.id === 'diff_mm';
  const matched = step >= 1;
  const compared = step >= 2;

  const bigLabel = isMm ? '201 mm' : '6 km';
  const bigMatched = isMm ? '201 mm' : '6,000 m';
  const smallLabel = isMm ? '20 cm' : '5,678 m';
  const smallMatched = isMm ? '200 mm' : '5,678 m';
  const diffLabel = isMm ? '1 mm' : '322 m';
  const barAW = 520;
  // Exaggerate tiny gap slightly for visual clarity while explicitly labeling NOT to scale!
  const barBW = isMm ? 498 : 492;

  return (
    <svg viewBox="0 0 720 225" className="block w-full h-auto" role="img" aria-label={`Comparing ${bigLabel} and ${smallLabel} after matching units`}>
      <rect x="0" y="0" width="720" height="225" rx="12" fill="#f8fafc" />

      {/* Top instruction */}
      <text x="360" y="25" textAnchor="middle" fontSize="12" fontWeight="800" fill="#475569">
        {matched
          ? `Units matched in ${story.smallUnit}! (Tiny sliver zoomed for visibility)`
          : `Different units! (${story.bigUnit} vs ${story.smallUnit}) — Match units BEFORE subtracting!`}
      </text>

      {/* Bar A (larger) */}
      <rect x="65" y="48" width={barAW} height="40" rx="8" fill="#0d9488" stroke="#115e59" strokeWidth="2" />
      <text x="325" y="73" textAnchor="middle" fontSize="15.5" fontWeight="900" fill="#ffffff" fontFamily="ui-monospace, monospace">
        {matched ? bigMatched : bigLabel}
      </text>

      {/* Bar B (smaller) */}
      <rect
        x="65"
        y="98"
        width={matched ? barBW : 360}
        height="40"
        rx="8"
        fill={matched ? '#d97706' : '#94a3b8'}
        stroke={matched ? '#92400e' : '#475569'}
        strokeWidth="2"
        style={{ transition: 'width 400ms ease' }}
      />
      <text
        x={matched ? 65 + barBW / 2 : 245}
        y="123"
        textAnchor="middle"
        fontSize="15.5"
        fontWeight="900"
        fill="#ffffff"
        fontFamily="ui-monospace, monospace"
      >
        {matched ? smallMatched : smallLabel}
      </text>

      {/* Exposed sliver/gap */}
      {compared && (
        <g>
          <rect
            x={65 + barBW}
            y="98"
            width={barAW - barBW}
            height="40"
            rx="4"
            fill="#fef08a"
            stroke="#dc2626"
            strokeWidth="2.5"
          />
          <line x1={65 + barBW + (barAW - barBW) / 2} y1="98" x2={65 + barBW + (barAW - barBW) / 2 + 26} y2="70" stroke="#dc2626" strokeWidth="2" />
          <rect x="596" y="46" width="102" height="36" rx="10" fill="#fef2f2" stroke="#dc2626" strokeWidth="2" />
          <text x="647" y="61" textAnchor="middle" fontSize="10" fontWeight="800" fill="#991b1b">
            {isMm ? 'Tiny sliver!' : 'Leftover gap!'}
          </text>
          <text x="647" y="76" textAnchor="middle" fontSize="13.5" fontWeight="900" fill="#dc2626" fontFamily="ui-monospace, monospace">
            {diffLabel}
          </text>
        </g>
      )}

      {/* Result card */}
      <g transform="translate(360, 180)">
        <rect
          x="-275"
          y="-30"
          width="550"
          height="58"
          rx="14"
          fill={trap ? '#fffbeb' : compared ? '#ecfdf5' : '#ffffff'}
          stroke={trap ? '#f59e0b' : compared ? '#10b981' : '#cbd5e1'}
          strokeWidth="2"
        />
        {trap ? (
          <>
            <text x="0" y="-7" textAnchor="middle" fontSize="13" fontWeight="800" fill="#92400e">
              Oops! 201 − 20 = 181 mixes mm with cm!
            </text>
            <text x="0" y="14" textAnchor="middle" fontSize="12" fontWeight="700" fill="#b45309">
              20 cm = 200 mm, NOT 20 mm! So the true gap is only 1 mm.
            </text>
          </>
        ) : compared ? (
          <text x="0" y="6" textAnchor="middle" fontSize="17" fontWeight="900" fill="#065f46" fontFamily="ui-monospace, monospace">
            {bigMatched} − {smallMatched} = {diffLabel}
          </text>
        ) : matched ? (
          <text x="0" y="6" textAnchor="middle" fontSize="13.5" fontWeight="800" fill="#0f766e" fontFamily="ui-monospace, monospace">
            {bigMatched} vs {smallMatched}
          </text>
        ) : (
          <text x="0" y="6" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="#475569">
            {isMm ? '20 cm = 200 mm' : '6 km = 6,000 m'}
          </text>
        )}
      </g>
    </svg>
  );
}

export default function S04RibbonRouteLabSim() {
  const [storyId, setStoryId] = useState(TAPE_STORIES[0].id);
  const [step, setStep] = useState(0);
  const [mode, setMode] = useState('mixed'); // 'mixed' | 'small'
  const [trap, setTrap] = useState(false);

  const story = TAPE_STORIES.find((s) => s.id === storyId) || TAPE_STORIES[0];

  // Exact integer arithmetic in the smallest unit
  const aSmallTotal = story.aBig * story.factor + story.aSmall;
  const bSmallTotal = story.bBig * story.factor + story.bSmall;
  const resultSmall =
    story.op === '+' ? aSmallTotal + bSmallTotal : Math.max(0, aSmallTotal - bSmallTotal);

  const mixedAnswer = formatStoryMixed(resultSmall, story);
  const smallestAnswer = `${fmtIN(resultSmall)} ${story.smallUnit}`;
  const sameText = mixedAnswer === smallestAnswer;
  const isPlus = story.op === '+';

  function selectStory(id) {
    setStoryId(id);
    setStep(0);
    setTrap(false);
  }

  function advanceStep() {
    setTrap(false);
    setStep((s) => Math.min(2, s + 1));
  }

  function replay() {
    setTrap(false);
    setStep(0);
  }

  return (
    <LabShell>
      {/* Story strip selector pills */}
      <div className="flex flex-wrap items-center justify-center gap-1.5">
        {TAPE_STORIES.map((st) => (
          <Pill key={st.id} active={story.id === st.id} onClick={() => selectStory(st.id)}>
            {st.label}
          </Pill>
        ))}
      </div>

      {/* Main tactile SVG scene */}
      <Scene className="p-2 sm:p-3">
        <div className="mb-1.5 flex flex-wrap items-center justify-between gap-2 px-1">
          <span className="text-xs font-bold text-slate-700">{story.story}</span>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-teal-200 bg-teal-50 px-3 py-0.5 font-mono text-xs font-extrabold text-teal-900">
            {mode === 'mixed' ? mixedAnswer : smallestAnswer}
            {!sameText && (
              <span className="text-[10px] font-semibold text-teal-700">
                (= {mode === 'mixed' ? smallestAnswer : mixedAnswer})
              </span>
            )}
          </span>
        </div>

        {story.id === 'walk' && <WalkStripSVG step={step} />}
        {story.id === 'cable' && <CableReelSVG step={step} trap={trap} />}
        {story.id === 'ribbon' && <RibbonSVG step={step} />}
        {story.id === 'waterfall' && <WaterfallSVG step={step} />}
        {story.id === 'gondola' && <GondolaSVG step={step} />}
        {(story.id === 'diff_mm' || story.id === 'diff_km') && (
          <CompareUnitsSVG story={story} step={step} trap={trap} />
        )}
      </Scene>

      {/* Two clean big action toggles + Replay + optional trap button */}
      <div className="flex flex-wrap items-center justify-center gap-2">
        <button
          type="button"
          onClick={advanceStep}
          disabled={step >= 2}
          className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border-2 px-4 py-2 text-xs font-extrabold text-white shadow-xs transition-all disabled:cursor-default disabled:opacity-60 sm:text-sm ${
            step >= 2
              ? 'border-emerald-700 bg-emerald-600'
              : isPlus
              ? 'border-teal-800 bg-teal-700 hover:bg-teal-800'
              : 'border-amber-700 bg-amber-600 hover:bg-amber-700'
          }`}
        >
          {isPlus ? (
            <Sparkles className="h-4 w-4" aria-hidden="true" />
          ) : (
            <Scissors className="h-4 w-4" aria-hidden="true" />
          )}
          {getButtonLabel(story, step)}
        </button>

        <Pill
          active={mode === 'small'}
          onClick={() => setMode((m) => (m === 'mixed' ? 'small' : 'mixed'))}
          className="px-4 py-2 text-xs sm:text-sm"
        >
          <span className="inline-flex items-center gap-1.5">
            <ArrowLeftRight className="h-3.5 w-3.5" aria-hidden="true" />
            {mode === 'mixed' ? 'Mixed Units → Show Smallest' : 'All Smallest → Show Mixed'}
          </span>
        </Pill>

        {step > 0 && (
          <Pill onClick={replay}>
            <span className="inline-flex items-center gap-1">
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" /> Replay
            </span>
          </Pill>
        )}

        {story.id === 'cable' && (
          <Pill
            active={trap}
            onClick={() => setTrap((t) => !t)}
            className={trap ? '' : 'border-amber-300 bg-amber-50 text-amber-900 hover:bg-amber-100'}
          >
            Oops: 47 m 75 cm?
          </Pill>
        )}

        {story.id === 'diff_mm' && (
          <Pill
            active={trap}
            onClick={() => setTrap((t) => !t)}
            className={trap ? '' : 'border-amber-300 bg-amber-50 text-amber-900 hover:bg-amber-100'}
          >
            Oops: 201 − 20 = 181?
          </Pill>
        )}
      </div>

      {/* Contextual CoachTip */}
      {trap && story.id === 'cable' ? (
        <CoachTip tone="oops" title="Oops">
          47 m 75 cm + 16 m 75 cm = 64 m 50 cm ≠ 63 m. Trade 1 m → 100 cm: <strong>46 m 25 cm</strong>.
        </CoachTip>
      ) : trap && story.id === 'diff_mm' ? (
        <CoachTip tone="oops" title="Oops">
          20 cm = 200 mm → <strong>201 − 200 = 1 mm</strong> (not 181).
        </CoachTip>
      ) : step >= 2 ? (
        <CoachTip tone="aha" title="Result">
          <span className="font-mono font-bold">
            {mode === 'mixed' ? mixedAnswer : `${fmtIN(aSmallTotal)} ${story.op === '+' ? '+' : '−'} ${fmtIN(bSmallTotal)} = ${smallestAnswer}`}
          </span>
          {!sameText && <span className="font-mono"> (= {mode === 'mixed' ? smallestAnswer : mixedAnswer})</span>}
          {story.id === 'gondola' && ' · Route ≠ height'}
        </CoachTip>
      ) : null}
    </LabShell>
  );
}
