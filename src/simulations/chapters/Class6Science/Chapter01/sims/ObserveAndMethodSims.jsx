import { useEffect, useState } from 'react';
import greenLeafImg from '../../../Class7Science/assets/green-leaf.webp';
import stomataMicroImg from '../../../Class7Science/assets/stomata-micro.webp';
import plantHealthyImg from '../../../Class7Science/assets/plant-healthy.webp';
import bicycleImg from '../../../Class7Science/assets/bicycle.webp';
import circuitPartsImg from '../../../Class7Science/assets/circuit-parts.webp';
import balancedMealImg from '../../../Class7Science/assets/balanced-meal.webp';
import seedsImg from '../../assets/seeds.webp';
import WaterCycleSVG from '../../shared/WaterCycleSVG';

// ─── Sim 03 ─ Observe Closely (PDF pp. 5, 7–8; Activity 1.3) ────────────────
export function Sim03() {
  const [mode, setMode] = useState('leaf');
  const [slider, setSlider] = useState(35);
  const [t, setT] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setT((v) => v + 0.08), 40);
    return () => clearInterval(id);
  }, []);

  const leafPart = slider < 40 ? 'Veins' : slider < 75 ? 'Edge' : 'Stalk';
  const lensX = slider < 40 ? 150 + slider * 0.4 : slider < 75 ? 166 + (slider - 40) * 1.6 : 150;
  const lensY = slider < 40 ? 130 : slider < 75 ? 130 + (slider - 40) * 0.4 : 210 + (slider - 75) * 0.8;

  return (
    <div className="mx-auto flex w-full max-w-4xl flex-col gap-3">
      <div className="flex justify-center gap-1.5">
        {[
          ['leaf', 'Leaf'],
          ['puddle', 'Puddle'],
          ['plant', 'Plant'],
        ].map(([id, label]) => (
          <button
            key={id}
            type="button"
            onClick={() => {
              setMode(id);
              setSlider(35);
            }}
            className={`rounded-full px-4 py-1.5 text-xs font-semibold transition ${
              mode === id
                ? 'bg-teal-700 text-white'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200/80'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="overflow-hidden rounded-xl">
        {mode === 'leaf' && (
          <svg viewBox="0 0 640 320" className="h-[320px] w-full sm:h-[360px]">
            <image href={greenLeafImg} x="30" y="30" width="240" height="240" preserveAspectRatio="xMidYMid meet" />
            <circle cx={lensX} cy={lensY} r={34 + Math.sin(t) * 2} fill="#ffffff33" stroke="#0f766e" strokeWidth="4" />
            <line x1={lensX + 24} y1={lensY + 24} x2={lensX + 54} y2={lensY + 54} stroke="#334155" strokeWidth="8" strokeLinecap="round" />

            <defs><clipPath id="c6s03-zoom"><circle cx="465" cy="150" r="102" /></clipPath></defs>
            <circle cx="465" cy="150" r="106" fill="#ecfccb" stroke="#0f766e" strokeWidth="5" />
            <image
              href={leafPart === 'Veins' ? stomataMicroImg : greenLeafImg}
              x={leafPart === 'Edge' ? 280 : leafPart === 'Stalk' ? 355 : 363}
              y={leafPart === 'Edge' ? 30 : leafPart === 'Stalk' ? -60 : 48}
              width={leafPart === 'Veins' ? 204 : 330}
              height={leafPart === 'Veins' ? 204 : 330}
              clipPath="url(#c6s03-zoom)"
              preserveAspectRatio="xMidYMid slice"
            />
            <text x="465" y="286" textAnchor="middle" fontSize="14" fontWeight="700" fill="#0f766e">{leafPart}</text>
          </svg>
        )}

        {mode === 'puddle' && (
          <div className="h-[320px] w-full sm:h-[360px]">
            <WaterCycleSVG progress={slider} showTitle />
          </div>
        )}

        {mode === 'plant' && (
          <svg viewBox="0 0 640 320" className="h-[320px] w-full rounded-xl bg-gradient-to-br from-amber-50 via-white to-emerald-50 sm:h-[360px]">
            <circle cx={110 + (slider / 100) * 420} cy="64" r={30 + Math.sin(t * 1.5) * 3} fill="#facc15" />
            <line
              x1={110 + (slider / 100) * 420}
              y1="96"
              x2={320 + ((slider - 50) / 50) * 35}
              y2="200"
              stroke="#fde047"
              strokeWidth="12"
              opacity="0.35"
            />
            <g transform={`translate(320 265) rotate(${((slider - 50) / 50) * 24}) translate(-320 -265)`}>
              <image href={plantHealthyImg} x="220" y="88" width="200" height="195" preserveAspectRatio="xMidYMid meet" />
            </g>
            <text x="320" y="302" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="#166534">Light & Shoot Growth</text>
          </svg>
        )}
      </div>

      <div className="flex items-center gap-3 px-1 py-1">
        <span className="text-xs font-bold text-slate-600">
          {mode === 'leaf' ? 'Magnifier' : mode === 'puddle' ? 'Rain → Sun' : 'Sunlight'}
        </span>
        <input
          type="range"
          min={0}
          max={100}
          value={slider}
          onChange={(e) => setSlider(Number(e.target.value))}
          aria-label="Adjust observation"
          className="flex-1 accent-teal-700"
        />
        <span className="w-16 text-right font-mono text-xs font-bold text-teal-800">
          {mode === 'leaf' ? leafPart : `${slider}%`}
        </span>
      </div>
    </div>
  );
}

// ─── Sim 04 ─ Scientific Method Workshop (PDF pp. 5–6; Activities 1.1–1.2) ────
// Exact 4 textbook cases: Pen stops writing, Flat bicycle tyre, Bulb circuit, Dal cooker.
export function Sim04() {
  const [caseId, setCaseId] = useState('pen');
  const [val, setVal] = useState(0);
  const [t, setT] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setT((v) => v + 0.1), 40);
    return () => clearInterval(id);
  }, []);

  const bulbClosed = caseId === 'bulb' && val >= 40;
  const bulbLit = caseId === 'bulb' && val >= 80;
  // In tyre water tray (y >= 170), hole starts at top (0deg) and dips underwater around val=42..58 (150..210deg)
  const deg = (val / 100) * 360;
  const rad = ((deg - 90) * Math.PI) / 180; // at val=0 -> top (0,-80); at val=50 -> bottom (0,+80) underwater!
  const holeX = 422 + Math.cos(rad) * 102;
  const holeY = 148 + Math.sin(rad) * 78;
  const holeUnderwater = caseId === 'tyre' && holeY > 175;

  return (
    <div className="mx-auto flex w-full max-w-4xl flex-col gap-3">
      <div className="flex flex-wrap justify-center gap-1.5">
        {[
          ['pen', 'Pen'],
          ['tyre', 'Bicycle Tyre'],
          ['bulb', 'Bulb Circuit'],
          ['dal', 'Dal Cooker'],
        ].map(([id, label]) => (
          <button
            key={id}
            type="button"
            onClick={() => {
              setCaseId(id);
              setVal(0);
            }}
            className={`rounded-full px-4 py-1.5 text-xs font-semibold transition ${
              caseId === id
                ? 'bg-teal-700 text-white'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200/80'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="overflow-hidden rounded-xl">
        {caseId === 'pen' && (
          <svg viewBox="0 0 640 320" className="h-[320px] w-full rounded-xl bg-slate-50 sm:h-[360px]">
            {[75, 125, 175, 225, 275].map((y) => <line key={y} x1="40" y1={y} x2="600" y2={y} stroke="#e2e8f0" />)}
            <g transform={`translate(${val > 50 ? Math.sin(t * 1.6) * 24 : 0} 0) rotate(-14 320 145)`}>
              <rect x="160" y="128" width="320" height="34" rx="16" fill="#bae6fd" stroke="#0369a1" strokeWidth="3" />
              <rect x="182" y="138" width={Math.max(0, (val / 100) * 268)} height="14" rx="5" fill="#1e3a8a" />
              <polygon points="480,128 520,145 480,162" fill="#64748b" />
            </g>
            {val > 50 && (
              <path
                d={`M 120 264 Q 180 ${228 + Math.sin(t * 1.5) * 8} 240 264 T 360 264 T ${360 + ((val - 50) / 50) * 160} 264`}
                stroke="#1d4ed8"
                strokeWidth="5"
                fill="none"
                strokeLinecap="round"
              />
            )}
            <text x="320" y="34" textAnchor="middle" fontSize="14" fontWeight="700" fill="#0f766e">
              {val < 20 ? 'Empty ink refill — no mark' : val < 55 ? 'Refill replaced' : 'Test write succeeds'}
            </text>
          </svg>
        )}

        {caseId === 'tyre' && (
          <svg viewBox="0 0 640 320" className="h-[320px] w-full rounded-xl bg-sky-50 sm:h-[360px]">
            <image href={bicycleImg} x="22" y="72" width="185" height="175" preserveAspectRatio="xMidYMid meet" />
            {/* Water basin */}
            <path d="M 235 174 H 610 L 584 286 H 260 Z" fill="#bae6fd" stroke="#0284c7" strokeWidth="3" />
            {/* Rotating inner tube */}
            <ellipse cx="422" cy="148" rx="102" ry="78" fill="none" stroke="#334155" strokeWidth="24" />
            {/* Rotating valve stem & red leak spot cleanly positioned on ellipse */}
            <circle cx={holeX} cy={holeY} r="7" fill="#ef4444" stroke="#ffffff" strokeWidth="2" />
            {/* Translucent water surface layer */}
            <path d="M 240 194 H 605 L 584 286 H 260 Z" fill="#38bdf8" opacity="0.3" />
            {/* Bubbles ONLY spawn upward from the hole when the hole is underwater */}
            {holeUnderwater &&
              Array.from({ length: 8 }, (_, i) => {
                const rise = (t * 42 + i * 16) % Math.max(24, holeY - 172);
                return (
                  <circle
                    key={i}
                    cx={holeX + Math.sin(t + i) * 7}
                    cy={holeY - rise}
                    r={3.5 + (i % 3)}
                    fill="none"
                    stroke="#0369a1"
                    strokeWidth="2.2"
                    opacity={1 - rise / Math.max(30, holeY - 172)}
                  />
                );
              })}
            <text x="422" y="34" textAnchor="middle" fontSize="14" fontWeight="700" fill="#0f766e">
              {holeUnderwater ? 'Air bubbles locate leak underwater!' : `Rotate tube in water (${Math.round(deg)}°)`}
            </text>
          </svg>
        )}

        {caseId === 'bulb' && (
          <svg viewBox="0 0 640 320" className="h-[320px] w-full rounded-xl bg-slate-50 sm:h-[360px]">
            <image href={circuitPartsImg} x="20" y="64" width="175" height="190" preserveAspectRatio="xMidYMid meet" />
            {/* Clean non-overlapping circuit loop: Cell on left (x=255), Switch on top, Bulb on right */}
            <path d="M 255 150 V 88 H 370 M 450 88 H 555 V 252 H 255 V 188" fill="none" stroke={bulbLit ? '#16a34a' : '#475569'} strokeWidth="5.5" />
            {/* Current dots only when circuit is complete and bulb is good */}
            {bulbLit &&
              Array.from({ length: 8 }, (_, i) => {
                const pos = (t * 28 + i * 52) % 390;
                const x = pos < 300 ? 255 + pos : 555;
                const y = pos < 300 ? 88 : 88 + (pos - 300) * 1.8;
                return <circle key={i} cx={x} cy={y} r="5" fill="#22c55e" />;
              })}
            {/* Cell plates cleanly placed in left vertical break */}
            <line x1="230" y1="150" x2="280" y2="150" stroke="#334155" strokeWidth="7" />
            <line x1="240" y1="188" x2="270" y2="188" stroke="#334155" strokeWidth="5" />
            <text x="220" y="174" textAnchor="end" fontSize="12" fontWeight="700" fill="#475569">Cell</text>

            {/* Switch on top wire */}
            <circle cx="370" cy="88" r="7" fill="#334155" />
            <circle cx="450" cy="88" r="7" fill="#334155" />
            <line x1="370" y1="88" x2={bulbClosed ? 450 : 436} y2={bulbClosed ? 88 : 50} stroke="#334155" strokeWidth="6" strokeLinecap="round" />
            <text x="410" y="122" textAnchor="middle" fontSize="12" fontWeight="700" fill="#475569">Switch</text>

            {/* Bulb */}
            <circle cx="555" cy="170" r={bulbLit ? 40 + Math.sin(t * 2) * 3 : 36} fill={bulbLit ? '#fde047' : '#e2e8f0'} stroke="#64748b" strokeWidth="3" />
            <path d="M 540 155 L 570 185 M 570 155 L 540 185" stroke="#475569" strokeWidth="3" />
            {bulbLit &&
              [0, 45, 90, 135, 180, 225, 270, 315].map((d) => (
                <line key={d} x1="555" y1="115" x2="555" y2={101 - Math.sin(t * 2) * 4} stroke="#eab308" strokeWidth="4" transform={`rotate(${d} 555 170)`} />
              ))}
            <text x="405" y="294" textAnchor="middle" fontSize="14" fontWeight="700" fill="#0f766e">
              {val < 40 ? 'Switch open' : val < 80 ? 'Switch closed — old bulb failed' : 'Known-good bulb glows!'}
            </text>
          </svg>
        )}

        {caseId === 'dal' && (
          <svg viewBox="0 0 640 320" className="h-[320px] w-full rounded-xl bg-amber-50/40 sm:h-[360px]">
            <image href={balancedMealImg} x="22" y="50" width="160" height="115" preserveAspectRatio="xMidYMid meet" />
            <image href={seedsImg} x="22" y="175" width="160" height="95" preserveAspectRatio="xMidYMid meet" />
            <g transform="translate(410 0)">
              <path d="M -110 115 H 110 L 86 268 H -86 Z" fill="#cbd5e1" stroke="#475569" strokeWidth="4" />
              <path d={`M -92 ${225 - (val / 100) * 102} H 92 L 78 256 H -78 Z`} fill="#eab308" />
              <path d="M -124 115 Q 0 60 124 115 Z" fill="#94a3b8" stroke="#475569" strokeWidth="3.5" />
              <rect x="-12" y="60" width="24" height="24" rx="5" fill="#334155" />
              {val > 30 &&
                Array.from({ length: 6 }, (_, i) => (
                  <circle
                    key={i}
                    cx={-22 + i * 9 + Math.sin(t + i) * 5}
                    cy={52 - ((t * 36 + i * 16) % 44)}
                    r={4 + (i % 3)}
                    fill="#94a3b8"
                    opacity="0.45"
                  />
                ))}
              {val > 70 && (
                <path
                  d={`M 100 115 Q ${148 + Math.sin(t * 2) * 8} 135 122 185 T 142 256`}
                  fill="none"
                  stroke="#eab308"
                  strokeWidth="12"
                  strokeLinecap="round"
                />
              )}
              <text x="0" y="298" textAnchor="middle" fontSize="14" fontWeight="700" fill="#92400e">
                {val > 70 ? 'Extra water: dal spills out!' : 'Normal water level'}
              </text>
            </g>
          </svg>
        )}
      </div>

      <div className="flex items-center gap-3 px-1 py-1">
        <span className="text-xs font-bold text-slate-600">
          {caseId === 'pen' ? 'Ink / Test' : caseId === 'tyre' ? 'Rotate' : caseId === 'bulb' ? 'Switch / Bulb' : 'Water'}
        </span>
        <input
          type="range"
          min={0}
          max={100}
          value={val}
          onChange={(e) => setVal(Number(e.target.value))}
          aria-label="Control simulation"
          className="flex-1 accent-teal-700"
        />
        <span className="w-12 text-right font-mono text-xs font-bold text-teal-800">{val}%</span>
      </div>
    </div>
  );
}
