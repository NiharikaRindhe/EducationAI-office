import { useState } from 'react';
import { LabShell, Pill, Scene } from '../Chapter01/sims/MathUI';
import { CH06_S05_COMPOSITE_FIGS } from './ch06Configs';

export default function S05CompositeTangramSim() {
  const [mode, setMode] = useState('composite'); // 'composite' | 'tangram'
  const [figId, setFigId] = useState('d');
  const [showCuts, setShowCuts] = useState(true);
  const [tangramShape, setTangramShape] = useState('square'); // 'square' | 'rectangle'

  const fig = CH06_S05_COMPOSITE_FIGS.find((f) => f.id === figId) || CH06_S05_COMPOSITE_FIGS[0];
  const cellPx = fig.rows > 11 ? 16 : 24;
  const svgW = (fig.cols + 1) * cellPx;
  const svgH = (fig.rows + 1) * cellPx;

  return (
    <LabShell
      question="Why does cutting and rearranging shapes into non-overlapping pieces always keep Total Area strictly conserved?"
      note={
        mode === 'composite'
          ? `${fig.summary}`
          : tangramShape === 'square'
            ? 'All 7 Tangram pieces fill the 4×4 square: C = E = 1, D = F = G = 2, A = B = 4 → Total Area = 16 C-units, Perimeter = 16 units.'
            : 'Rearranging all 7 pieces into a 2√2 × 4√2 rectangle keeps Total Area identically 16 C-units while Perimeter rises from 16 to ~16.97 units!'
      }
    >
      {/* Single Clean Control Row */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-1.5">
          <Pill active={mode === 'composite'} onClick={() => setMode('composite')}>
            Composite Grids
          </Pill>
          <Pill active={mode === 'tangram'} onClick={() => setMode('tangram')}>
            7-Piece Tangram
          </Pill>
        </div>

        {mode === 'composite' ? (
          <div className="flex flex-wrap items-center gap-1.5">
            {CH06_S05_COMPOSITE_FIGS.map((f) => (
              <Pill key={f.id} active={figId === f.id} onClick={() => setFigId(f.id)}>
                {f.label}
              </Pill>
            ))}
            <Pill active={showCuts} onClick={() => setShowCuts((s) => !s)}>
              Split Cuts
            </Pill>
          </div>
        ) : (
          <div className="flex flex-wrap items-center gap-1.5">
            <Pill active={tangramShape === 'square'} onClick={() => setTangramShape('square')}>
              Square (P = 16)
            </Pill>
            <Pill active={tangramShape === 'rectangle'} onClick={() => setTangramShape('rectangle')}>
              Rectangle (P ≈ 16.97)
            </Pill>
          </div>
        )}
      </div>

      <Scene>
        {mode === 'composite' ? (
          <div className="grid gap-4 md:grid-cols-[1.2fr_1fr] md:items-center">
            <svg viewBox={`-8 -8 ${svgW + 16} ${svgH + 16}`} className="mx-auto h-auto max-h-[250px] w-full max-w-[260px] select-none">
              {Array.from({ length: fig.rows + 1 }, (_, r) => (
                <line key={`r-${r}`} x1={0} y1={r * cellPx} x2={svgW} y2={r * cellPx} stroke="#e2e8f0" strokeWidth="0.8" />
              ))}
              {Array.from({ length: fig.cols + 1 }, (_, c) => (
                <line key={`c-${c}`} x1={c * cellPx} y1={0} x2={c * cellPx} y2={svgH} stroke="#e2e8f0" strokeWidth="0.8" />
              ))}

              {showCuts &&
                fig.cuts.map((cut, i) => (
                  <polygon
                    key={i}
                    points={cut.pts.map(([x, y]) => `${x * cellPx},${y * cellPx}`).join(' ')}
                    fill={cut.color}
                    fillOpacity="0.35"
                    stroke={cut.color}
                    strokeWidth="1.5"
                    strokeDasharray="3,2"
                  />
                ))}

              <polygon
                points={fig.points.map(([x, y]) => `${x * cellPx},${y * cellPx}`).join(' ')}
                fill={showCuts ? 'none' : '#0ea5e9'}
                fillOpacity="0.2"
                stroke="#dc2626"
                strokeWidth="2.4"
                strokeLinejoin="round"
              />
            </svg>

            <div className="text-xs">
              {fig.cuts.map((cut, idx) => (
                <div
                  key={idx}
                  className="flex items-center justify-between border-b border-slate-100 py-1.5 font-semibold text-slate-800"
                >
                  <span className="inline-flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: cut.color }} />
                    {cut.label}
                  </span>
                  <span className="font-mono font-bold">{cut.area}</span>
                </div>
              ))}
              <div className="mt-2 flex items-center justify-between rounded-lg bg-emerald-50/70 px-2.5 py-2 font-bold text-emerald-900">
                <span>Total Area</span>
                <span className="font-mono text-base">{fig.area} sq units</span>
              </div>
            </div>
          </div>
        ) : (
          <div className="grid gap-4 md:grid-cols-[1.2fr_1fr] md:items-center">
            {tangramShape === 'square' ? (
              <svg viewBox="0 0 248 240" className="mx-auto h-auto w-full max-w-[230px] select-none">
                {/* Authentic NCERT 4x4 Tangram Square coordinates (scale 50px per unit) */}
                <polygon points="10,10 210,10 110,110" fill="#2563eb" stroke="#ffffff" strokeWidth="2" />
                <polygon points="10,10 110,110 10,210" fill="#dc2626" stroke="#ffffff" strokeWidth="2" />
                <polygon points="210,10 210,110 160,60" fill="#ec4899" stroke="#ffffff" strokeWidth="2" />
                <polygon points="160,60 210,110 160,160 110,110" fill="#16a34a" stroke="#ffffff" strokeWidth="2" />
                <polygon points="110,110 160,160 60,160" fill="#0d9488" stroke="#ffffff" strokeWidth="2" />
                <polygon points="210,110 210,210 110,210" fill="#7c3aed" stroke="#ffffff" strokeWidth="2" />
                <polygon points="60,160 160,160 110,210 10,210" fill="#f97316" stroke="#ffffff" strokeWidth="2" />
                <text x="110" y="54" textAnchor="middle" className="fill-white font-bold text-xs">B (4C)</text>
                <text x="48" y="114" textAnchor="middle" className="fill-white font-bold text-xs">A (4C)</text>
                <text x="192" y="68" textAnchor="middle" className="fill-white font-bold text-[10px]">E (1C)</text>
                <text x="160" y="114" textAnchor="middle" className="fill-white font-bold text-[11px]">D (2C)</text>
                <text x="110" y="146" textAnchor="middle" className="fill-white font-bold text-[10px]">C (1C)</text>
                <text x="176" y="186" textAnchor="middle" className="fill-white font-bold text-xs">F (2C)</text>
                <text x="86" y="192" textAnchor="middle" className="fill-white font-bold text-xs">G (2C)</text>
                <text x="110" y="230" textAnchor="middle" className="fill-slate-700 font-mono text-xs font-bold">4</text>
                <text x="226" y="114" textAnchor="middle" className="fill-slate-700 font-mono text-xs font-bold">4</text>
              </svg>
            ) : (
              <svg viewBox="0 0 338 182" className="mx-auto h-auto w-full max-w-[330px] select-none">
                {/* All 7 authentic congruent Tangram pieces packed into 4√2 × 2√2 rectangle (Area = 16C) */}
                <polygon points="10,10 150,10 10,150" fill="#dc2626" stroke="#ffffff" strokeWidth="2" />
                <polygon points="150,10 150,150 10,150" fill="#2563eb" stroke="#ffffff" strokeWidth="2" />
                <polygon points="150,10 220,10 220,80 150,80" fill="#16a34a" stroke="#ffffff" strokeWidth="2" />
                <polygon points="150,80 220,80 150,150" fill="#0d9488" stroke="#ffffff" strokeWidth="2" />
                <polygon points="220,10 290,10 290,80" fill="#ec4899" stroke="#ffffff" strokeWidth="2" />
                <polygon points="220,10 290,80 290,150 220,80" fill="#f97316" stroke="#ffffff" strokeWidth="2" />
                <polygon points="150,150 220,80 290,150" fill="#7c3aed" stroke="#ffffff" strokeWidth="2" />
                <text x="52" y="56" textAnchor="middle" className="fill-white font-bold text-xs">A (4C)</text>
                <text x="108" y="114" textAnchor="middle" className="fill-white font-bold text-xs">B (4C)</text>
                <text x="185" y="48" textAnchor="middle" className="fill-white font-bold text-[11px]">D (2C)</text>
                <text x="176" y="102" textAnchor="middle" className="fill-white font-bold text-[9.5px]">C (1C)</text>
                <text x="266" y="32" textAnchor="middle" className="fill-white font-bold text-[9.5px]">E (1C)</text>
                <text x="255" y="84" textAnchor="middle" className="fill-white font-bold text-[10px]">G (2C)</text>
                <text x="220" y="136" textAnchor="middle" className="fill-white font-bold text-[11px]">F (2C)</text>
                <text x="150" y="170" textAnchor="middle" className="fill-slate-700 font-mono text-xs font-bold">4√2</text>
                <text x="314" y="84" textAnchor="middle" className="fill-slate-700 font-mono text-xs font-bold">2√2</text>
              </svg>
            )}

            <div className="space-y-1 text-xs">
              <div className="border-b border-slate-100 py-2 font-mono font-bold text-slate-900">
                Total Area = 16 × Area(C)
              </div>
              <div className="py-2 font-mono font-bold text-amber-800">
                Perimeter = {tangramShape === 'square' ? '16' : '≈ 16.97'} units
              </div>
            </div>
          </div>
        )}
      </Scene>
    </LabShell>
  );
}
