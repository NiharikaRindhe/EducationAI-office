import { LabCanvas } from '../../Chapter01/sims/LabPrimitives';
import { clamp01, lerp } from '../../Chapter01/sims/labMath';

// =====================================================================
// SIM 15: Touch-me-not (Mimosa) Response & Turgor Joint Cell Zoom (Fig. 6.4)
// =====================================================================
export function Sim15MimosaTurgor({ preset = 'plant', values = {} }) {
  const f = clamp01((values.fold ?? 80) / 100);

  if (preset === 'cells') {
    const vacW = lerp(52, 22, f);
    return (
      <LabCanvas showBench={false}>
        <g transform="translate(320, 26)">
          <rect x={-230} y={-14} width={460} height={28} rx={14} fill="#f1f5f9" stroke="#cbd5e1" />
          <text x={0} y={4} textAnchor="middle" fontSize={11.5} fontWeight="800" fill="#0f172a">
            Pulvinus Joint Cross-Section: Water Leaves Lower Cells → Leaf Droops
          </text>
        </g>

        <rect x={54} y={56} width={532} height={238} rx={14} fill="#ffffff" stroke="#cbd5e1" />
        {/* Upper turgid cells vs lower shrinking motor cells */}
        <text x={156} y={96} textAnchor="middle" fontSize={9.5} fontWeight="800" fill="#15803d">Upper Joint Cells (Stay Swollen)</text>
        {[220, 310, 400].map((cx) => (
          <g key={`U${cx}`}>
            <rect x={cx - 32} y={108} width={64} height={42} rx={10} fill="#dcfce7" stroke="#15803d" strokeWidth={2} />
            <ellipse cx={cx} cy={129} rx={22} ry={13} fill="#7dd3fc" stroke="#0284c7" strokeWidth={1.2} />
          </g>
        ))}

        {/* Lower cells shrinking as H2O moves out */}
        {[220, 310, 400].map((cx) => (
          <g key={`L${cx}`}>
            <rect
              x={cx - (vacW + 10) / 2}
              y={162}
              width={vacW + 10}
              height={46}
              rx={10}
              fill={f > 0.45 ? '#fef3c7' : '#dcfce7'}
              stroke="#15803d"
              strokeWidth={2}
            />
            <ellipse cx={cx} cy={185} rx={vacW * 0.36} ry={12} fill="#7dd3fc" stroke="#0284c7" strokeWidth={1.2} />
            {f > 0.25 && (
              <circle cx={cx + vacW * 0.55 + 8} cy={lerp(185, 232, f)} r={5} fill="#0284c7" />
            )}
          </g>
        ))}
        <text x={310} y={258} textAnchor="middle" fontSize={10} fontWeight="800" fill="#0369a1">
          {f > 0.4 ? 'Blue Water Exits Lower Vacuoles → Asymmetric Shrinkage Folds Leaf!' : 'Turgid Blue Vacuoles Keep Leaf Open'}
        </text>
      </LabCanvas>
    );
  }

  return (
    <LabCanvas showBench={false}>
      <g transform="translate(320, 26)">
        <rect x={-230} y={-14} width={460} height={28} rx={14} fill="#f1f5f9" stroke="#cbd5e1" />
        <text x={0} y={4} textAnchor="middle" fontSize={11.5} fontWeight="800" fill="#0f172a">
          Fig. 6.4 Touch-me-not (Mimosa): Cell-to-Cell Electrical-Chemical Wave
        </text>
      </g>

      <rect x={54} y={56} width={300} height={238} rx={14} fill="#ffffff" stroke="#cbd5e1" />
      <g transform="translate(204, 224)">
        {/* Potted plant + drooping compound branch */}
        <polygon points="-26,34 26,34 20,60 -20,60" fill="#c2410c" stroke="#7c2d12" strokeWidth={1.6} />
        <line x1={0} y1={34} x2={0} y2={-98} stroke="#15803d" strokeWidth={5} strokeLinecap="round" />
        {/* Moving orange cell-to-cell signal wave */}
        <circle cx={0} cy={lerp(-92, 16, f)} r={6.5} fill="#f59e0b" stroke="#ffffff" strokeWidth={1.8} />
        {[-82, -56, -30, -4].map((ly, i) => {
          const pairFrac = clamp01(f * 1.35 - (3 - i) * 0.12);
          return (
            <g key={ly} transform={`translate(0, ${ly})`}>
              <ellipse cx={-24} cy={0} rx={22} ry={7} fill="#4ade80" stroke="#15803d" transform={`rotate(${pairFrac * 56}, 0, 0)`} />
              <ellipse cx={24} cy={0} rx={22} ry={7} fill="#4ade80" stroke="#15803d" transform={`rotate(${-pairFrac * 56}, 0, 0)`} />
            </g>
          );
        })}
        {/* Touch finger */}
        <circle cx={42} cy={-94} r={7} fill="#fed7aa" stroke="#ea580c" strokeWidth={1.5} />
        <text x={54} y={-90} fontSize={8.8} fontWeight="800" fill="#ea580c">Touch</text>
      </g>

      <rect x={372} y={56} width={216} height={238} rx={14} fill="#ffffff" stroke="#cbd5e1" />
      <text x={480} y={88} textAnchor="middle" fontSize={11.5} fontWeight="800" fill="#0f766e">How Plants Signal</text>
      <text x={480} y={128} textAnchor="middle" fontSize={9.6} fontWeight="700" fill="#334155">1. Touch triggers cell-to-cell</text>
      <text x={480} y={144} textAnchor="middle" fontSize={9.6} fontWeight="700" fill="#334155">electrical-chemical message.</text>
      <text x={480} y={178} textAnchor="middle" fontSize={9.6} fontWeight="700" fill="#334155">2. Cells change shape by moving</text>
      <text x={480} y={194} textAnchor="middle" fontSize={9.6} fontWeight="700" fill="#334155">water out (turgor change).</text>
      <text x={480} y={244} textAnchor="middle" fontSize={9.2} fontWeight="800" fill="#b45309">No nerves, muscles, or growth!</text>
    </LabCanvas>
  );
}

// =====================================================================
// SIM 16: Tendril Climbing Simulator (3D-Layered Coil + Tip Cell Zoom)
// =====================================================================
export function Sim16TendrilCoiling({ values = {} }) {
  const t = clamp01((values.time ?? 75) / 100);
  const coils = Math.round(t * 3);

  return (
    <LabCanvas showBench={false}>
      <g transform="translate(320, 26)">
        <rect x={-230} y={-14} width={460} height={28} rx={14} fill="#f1f5f9" stroke="#cbd5e1" />
        <text x={0} y={4} textAnchor="middle" fontSize={11.5} fontWeight="800" fill="#0f172a">
          Pea Tendril: Contact Side Grows Slower; Opposite Side Grows Faster → Coils
        </text>
      </g>

      <rect x={54} y={56} width={286} height={238} rx={14} fill="#ffffff" stroke="#cbd5e1" />
      {/* Plant stem + leaf stipule on left */}
      <line x1={116} y1={276} x2={116} y2={88} stroke="#15803d" strokeWidth={6} strokeLinecap="round" />
      <ellipse cx={92} cy={146} rx={18} ry={9} fill="#4ade80" stroke="#15803d" transform="rotate(-24, 92, 146)" />
      {/* Back coil arcs behind stick */}
      {coils >= 1 && <path d="M222,172 Q256,162 222,152" fill="none" stroke="#15803d" strokeWidth={4.5} />}
      {coils >= 2 && <path d="M222,144 Q256,134 222,124" fill="none" stroke="#15803d" strokeWidth={4.5} />}
      {coils >= 3 && <path d="M222,116 Q256,106 222,96" fill="none" stroke="#15803d" strokeWidth={4.5} />}

      {/* Bamboo Support Stake */}
      <rect x={216} y={76} width={16} height={198} rx={5} fill="#d97706" stroke="#92400e" strokeWidth={1.8} />
      <line x1={216} y1={134} x2={232} y2={134} stroke="#92400e" strokeWidth={1.6} />
      <line x1={216} y1={206} x2={232} y2={206} stroke="#92400e" strokeWidth={1.6} />

      {/* Tendril bridge & front coil arcs wrapping around stick */}
      <path d={`M116,196 Q168,188 ${lerp(174, 232, Math.min(1, t * 2))},178`} fill="none" stroke="#22c55e" strokeWidth={4.5} strokeLinecap="round" />
      {coils >= 1 && <path d="M234,162 Q196,154 234,144" fill="none" stroke="#22c55e" strokeWidth={4.5} strokeLinecap="round" />}
      {coils >= 2 && <path d="M234,134 Q196,126 234,116" fill="none" stroke="#22c55e" strokeWidth={4.5} strokeLinecap="round" />}
      {coils >= 3 && <path d="M234,106 Q196,98 234,88" fill="none" stroke="#22c55e" strokeWidth={4.5} strokeLinecap="round" />}

      {/* Zoomed Cellular Curvature Card on Right */}
      <rect x={358} y={56} width={232} height={238} rx={14} fill="#ffffff" stroke="#cbd5e1" />
      <text x={474} y={86} textAnchor="middle" fontSize={11.5} fontWeight="800" fill="#0f766e">
        Cellular View of Curve
      </text>
      {/* Curved two-column cells: short inner contact cells vs stretched outer cells */}
      <g transform="translate(474, 152)">
        {[0, 1, 2].map((i) => (
          <g key={i} transform={`rotate(${(i - 1) * lerp(4, 24, t)}, -30, 34)`}>
            <rect x={-16} y={-44 + i * 26} width={16} height={18} rx={3} fill="#fecaca" stroke="#dc2626" />
            <rect x={2} y={-44 + i * 26} width={18} height={lerp(18, 28, t)} rx={3} fill="#86efac" stroke="#15803d" />
          </g>
        ))}
      </g>
      <text x={474} y={244} textAnchor="middle" fontSize={9.4} fontWeight="800" fill="#991b1b">
        Inner contact side: slower growth
      </text>
      <text x={474} y={262} textAnchor="middle" fontSize={9.4} fontWeight="800" fill="#15803d">
        Outer away side: longer cells → Coils!
      </text>
    </LabCanvas>
  );
}

// =====================================================================
// SIM 17: Activity 6.2 — Bean Seed Phototropism Lab (NCERT Fig. 6.5)
// =====================================================================
export function Sim17BeanPhototropism({ preset = 'toward', values = {} }) {
  const d = clamp01((values.days ?? 80) / 100);
  const rotated = preset === 'rotated';
  const tipX = rotated ? lerp(-16, 36, d) : lerp(0, 44, d);

  return (
    <LabCanvas showBench={false}>
      <g transform="translate(320, 26)">
        <rect x={-230} y={-14} width={460} height={28} rx={14} fill="#f1f5f9" stroke="#cbd5e1" />
        <text x={0} y={4} textAnchor="middle" fontSize={11.2} fontWeight="800" fill="#0f172a">
          Activity 6.2 (Fig. 6.5): {rotated ? 'Flask Turned 180° — Only New Growth Re-Bends Toward Light' : 'Shoots Bend Toward Light; Roots Grow Away'}
        </text>
      </g>

      {/* Sun outside right window */}
      <circle cx={516} cy={96} r={22} fill="#fde047" stroke="#eab308" strokeWidth={2.2} />
      {[118, 152, 186].map((ry) => (
        <line key={ry} x1={488} y1={ry} x2={342} y2={ry} stroke="#eab308" strokeWidth={3} strokeDasharray="6 4" />
      ))}

      {/* Darkened cardboard box open only on right side */}
      <rect x={76} y={68} width={334} height={224} rx={8} fill="#fefce8" stroke="#92400e" strokeWidth={4} />
      <rect x={398} y={92} width={16} height={138} fill="#ffffff" />

      {/* Conical Flask filled with blue water + wire mesh + bean seedlings */}
      <g transform="translate(220, 212)">
        <polygon points="-38,68 38,68 20,-12 -20,-12" fill="#e0f2fe" stroke="#0284c7" strokeWidth={2} />
        <polygon points="-34,64 34,64 24,14 -24,14" fill="#7dd3fc" opacity={0.65} />
        <line x1={-24} y1={-12} x2={24} y2={-12} stroke="#475569" strokeWidth={3.5} strokeDasharray="3 2" />

        {/* Bean seeds resting on wire mesh */}
        <ellipse cx={-6} cy={-16} rx={7} ry={5} fill="#b45309" />
        <ellipse cx={8} cy={-16} rx={7} ry={5} fill="#b45309" />

        {/* Roots inside water dipping slightly away from window */}
        <path d={`M-6,-10 Q${rotated ? -12 : -18},22 ${rotated ? 2 : -22},52`} fill="none" stroke="#92400e" strokeWidth={2.6} />
        <path d={`M8,-10 Q${rotated ? 4 : -6},20 ${rotated ? 14 : -10},48`} fill="none" stroke="#92400e" strokeWidth={2.6} />

        {/* Shoots: old stem + actively bending young shoot tip */}
        {rotated ? (
          <path
            d={`M0,-18 Q-36,-46 -22,-68 Q-8,-86 ${tipX},-98`}
            fill="none"
            stroke="#15803d"
            strokeWidth={5}
            strokeLinecap="round"
          />
        ) : (
          <path
            d={`M0,-18 Q10,-52 ${tipX},-92`}
            fill="none"
            stroke="#15803d"
            strokeWidth={5}
            strokeLinecap="round"
          />
        )}
        <ellipse cx={rotated ? tipX : tipX + 4} cy={rotated ? -100 : -94} rx={11} ry={6} fill="#22c55e" stroke="#15803d" />
      </g>

      <rect x={428} y={208} width={166} height={82} rx={10} fill="#ffffff" stroke="#cbd5e1" />
      <text x={511} y={232} textAnchor="middle" fontSize={9.8} fontWeight="800" fill="#0f766e">
        {rotated ? 'Old Stem Stays Bent;' : 'Control Light Direction'}
      </text>
      <text x={511} y={250} textAnchor="middle" fontSize={9} fontWeight="600" fill="#334155">
        {rotated ? 'New shoot tip turns back' : 'Shoots + phototropic,'}
      </text>
      <text x={511} y={266} textAnchor="middle" fontSize={9} fontWeight="600" fill="#334155">
        {rotated ? 'toward light after rotation!' : 'roots bend away from light'}
      </text>
    </LabCanvas>
  );
}

// =====================================================================
// SIM 18: Auxin & Shoot Bending (Two-Column Cylindrical Shoot Cells)
// =====================================================================
export function Sim18AuxinElongation({ preset = 'side', values = {} }) {
  const g = clamp01((values.growth ?? 78) / 100);
  const oneSide = preset === 'side';
  const leftCellH = oneSide ? lerp(20, 24, g) : lerp(20, 34, g);
  const rightCellH = oneSide ? lerp(20, 44, g) : lerp(20, 34, g);

  return (
    <LabCanvas showBench={false}>
      <g transform="translate(320, 26)">
        <rect x={-230} y={-14} width={460} height={28} rx={14} fill="#f1f5f9" stroke="#cbd5e1" />
        <text x={0} y={4} textAnchor="middle" fontSize={11.5} fontWeight="800" fill="#0f172a">
          {oneSide ? 'One-Sided Light → Auxin Accumulates on Shaded Side → Elongates!' : 'Even Top Light → Symmetric Auxin → Straight Vertical Growth'}
        </text>
      </g>

      <rect x={54} y={56} width={316} height={238} rx={14} fill="#ffffff" stroke="#cbd5e1" />
      <circle cx={oneSide ? 98 : 212} cy={92} r={18} fill="#fde047" stroke="#eab308" strokeWidth={2.2} />
      {oneSide && (
        <line x1={118} y1={102} x2={166} y2={132} stroke="#eab308" strokeWidth={2.8} strokeDasharray="4 3" />
      )}

      {/* Curved brick-walled plant cell stack */}
      <g transform="translate(204, 268)">
        {[0, 1, 2].map((i) => (
          <g key={i}>
            <rect
              x={-30 - (oneSide ? i * g * 5 : 0)}
              y={-(i + 1) * leftCellH - i * 2}
              width={26}
              height={leftCellH}
              rx={4}
              fill="#dcfce7"
              stroke="#15803d"
              strokeWidth={1.6}
            />
            <rect
              x={2 - (oneSide ? i * g * 5 : 0)}
              y={-(i + 1) * rightCellH - i * 2}
              width={26}
              height={rightCellH}
              rx={4}
              fill={oneSide ? '#86efac' : '#dcfce7'}
              stroke="#15803d"
              strokeWidth={1.6}
            />
          </g>
        ))}
        {/* Shoot tip meristem cap */}
        <path
          d={`M${-30 - (oneSide ? g * 14 : 0)},${-3 * (oneSide ? rightCellH * 0.88 : leftCellH) - 4} Q${-(oneSide ? g * 16 : 0)},${-3 * rightCellH - 30} ${28 - (oneSide ? g * 14 : 0)},${-3 * rightCellH - 4} Z`}
          fill="#4ade80"
          stroke="#15803d"
          strokeWidth={1.8}
        />
        {/* Purple Auxin hormone molecules accumulating in shaded column */}
        {(oneSide ? [12, 16, 18, 10, 14] : [-18, -14, 12, 16]).map((ax, idx) => (
          <circle key={idx} cx={ax - (oneSide ? idx * g * 2 : 0)} cy={-26 - idx * 20} r={3.8} fill="#7e22ce" />
        ))}
      </g>

      <rect x={388} y={56} width={200} height={238} rx={14} fill="#ffffff" stroke="#cbd5e1" />
      <text x={488} y={88} textAnchor="middle" fontSize={11.5} fontWeight="800" fill="#7e22ce">Auxin Distribution</text>
      <circle cx={416} cy={126} r={5} fill="#7e22ce" />
      <text x={428} y={130} fontSize={9.6} fontWeight="800" fill="#334155">Auxin molecules</text>
      <text x={488} y={172} textAnchor="middle" fontSize={9.5} fontWeight="700" fill="#0f766e">
        {oneSide ? 'Diffuses toward shaded side' : 'Equal on both sides'}
      </text>
      <text x={488} y={192} textAnchor="middle" fontSize={9.5} fontWeight="700" fill="#0f766e">
        {oneSide ? 'Shaded cells grow longer → bends' : 'Both sides elongate equally'}
      </text>
    </LabCanvas>
  );
}

// =====================================================================
// SIM 19: Geotropism Explorer (NCERT Fig. 6.6 Potted Plant + Fixed Gravity)
// =====================================================================
export function Sim19Geotropism({ values = {} }) {
  const tilt = values.tilt ?? 90;
  const days = clamp01((values.days ?? 78) / 100);
  const rad = (tilt * Math.PI) / 180;
  const shootEndX = lerp(Math.sin(rad) * 46, 0, days * 0.85);
  const shootEndY = -lerp(Math.cos(rad) * 46, 74, days);
  const rootEndX = lerp(-Math.sin(rad) * 28, 0, days * 0.85);
  const rootEndY = lerp(Math.cos(rad) * 28, 68, days);

  return (
    <LabCanvas showBench={false}>
      <g transform="translate(320, 26)">
        <rect x={-230} y={-14} width={460} height={28} rx={14} fill="#f1f5f9" stroke="#cbd5e1" />
        <text x={0} y={4} textAnchor="middle" fontSize={11.5} fontWeight="800" fill="#0f172a">
          Fig. 6.6 Geotropism (Tilt {tilt}°): Root Down (+) · Shoot Up (−)
        </text>
      </g>

      <rect x={54} y={56} width={336} height={238} rx={14} fill="#ffffff" stroke="#cbd5e1" />
      {/* Fixed Gravity Vector Lines */}
      <g transform="translate(96, 112)">
        <line x1={0} y1={0} x2={0} y2={114} stroke="#dc2626" strokeWidth={3.5} />
        <polygon points="-7,110 7,110 0,124" fill="#dc2626" />
        <text x={0} y={-10} textAnchor="middle" fontSize={9.6} fontWeight="800" fill="#dc2626">Gravity ↓</text>
      </g>

      <g transform="translate(242, 178)">
        <g transform={`rotate(${tilt})`}>
          <polygon points="-26,0 26,0 20,52 -20,52" fill="#c2410c" stroke="#7c2d12" strokeWidth={2} />
          <rect x={-24} y={0} width={48} height={14} fill="#78350f" opacity={0.65} />
        </g>
        {/* Shoot curving UPWARD away from gravity */}
        <path d={`M0,0 Q${Math.sin(rad) * 32},-8 ${shootEndX},${shootEndY}`} fill="none" stroke="#16a34a" strokeWidth={5.5} strokeLinecap="round" />
        <ellipse cx={shootEndX} cy={shootEndY - 4} rx={11} ry={6} fill="#22c55e" stroke="#15803d" />

        {/* Root emerging & curving DOWNWARD toward gravity */}
        <path d={`M0,4 Q${-Math.sin(rad) * 20},24 ${rootEndX},${rootEndY}`} fill="none" stroke="#a16207" strokeWidth={4.2} strokeLinecap="round" />
      </g>

      <rect x={408} y={56} width={182} height={238} rx={14} fill="#ffffff" stroke="#cbd5e1" />
      <text x={499} y={92} textAnchor="middle" fontSize={11.5} fontWeight="800" fill="#0f766e">Gravity Fixed ↓</text>
      <text x={499} y={136} textAnchor="middle" fontSize={10} fontWeight="800" fill="#16a34a">Shoot: − Geotropic</text>
      <text x={499} y={154} textAnchor="middle" fontSize={9.2} fontWeight="600" fill="#475569">Turns upward away from earth</text>
      <text x={499} y={196} textAnchor="middle" fontSize={10} fontWeight="800" fill="#92400e">Root: + Geotropic</text>
      <text x={499} y={214} textAnchor="middle" fontSize={9.2} fontWeight="600" fill="#475569">Bends downward with gravity</text>
    </LabCanvas>
  );
}

// =====================================================================
// SIM 20: Chemotropism & Pollen Tube Growth (Detailed Pistil + Ovule)
// =====================================================================
export function Sim20ChemotropismPollen({ values = {} }) {
  const t = clamp01((values.tube ?? 76) / 100);
  const endY = lerp(104, 224, t);

  return (
    <LabCanvas showBench={false}>
      <g transform="translate(320, 26)">
        <rect x={-230} y={-14} width={460} height={28} rx={14} fill="#f1f5f9" stroke="#cbd5e1" />
        <text x={0} y={4} textAnchor="middle" fontSize={11.5} fontWeight="800" fill="#0f172a">
          Chemotropism: Pollen Tube Grows Toward Ovule Chemical Cue
        </text>
      </g>

      <rect x={54} y={56} width={532} height={238} rx={14} fill="#ffffff" stroke="#cbd5e1" />
      {/* Lobed Stigma, Style Canal & Ovary */}
      <path d="M188,92 Q216,68 238,88 Q260,68 288,92 Q272,110 250,112 L250,178 Q304,208 294,250 Q238,280 182,250 Q172,208 226,178 L226,112 Q204,110 188,92 Z" fill="#f0fdf4" stroke="#15803d" strokeWidth={2.5} />

      {/* Chemical Guidance Halo emanating from Ovule */}
      <circle cx={238} cy={236} r={34} fill="#fde047" opacity={0.28} />
      <ellipse cx={238} cy={236} rx={24} ry={17} fill="#fef08a" stroke="#ca8a04" strokeWidth={2} />
      <circle cx={238} cy={232} r={5} fill="#ea580c" />
      <text x={238} y={248} textAnchor="middle" fontSize={8} fontWeight="800" fill="#92400e">Ovule</text>

      {/* Spiny Pollen Grain on Stigma + Growing Tube */}
      <circle cx={238} cy={88} r={9.5} fill="#f59e0b" stroke="#b45309" strokeWidth={2} />
      <path d={`M238,97 Q232,${(97 + endY) / 2} 238,${endY}`} fill="none" stroke="#ea580c" strokeWidth={4} strokeLinecap="round" />

      <text x={450} y={120} textAnchor="middle" fontSize={12} fontWeight="800" fill="#ea580c">
        Pollen Tube Chemotropism
      </text>
      <text x={450} y={154} textAnchor="middle" fontSize={9.6} fontWeight="700" fill="#334155">
        Ovule releases conceptual chemical cue
      </text>
      <text x={450} y={172} textAnchor="middle" fontSize={9.6} fontWeight="700" fill="#334155">
        guiding pollen tube down the style.
      </text>
      <text x={450} y={222} textAnchor="middle" fontSize={10.5} fontWeight="800" fill="#0f766e">
        {t > 0.85 ? 'Reached Ovule Micropyle!' : 'Growing Down Style...'}
      </text>
    </LabCanvas>
  );
}

// =====================================================================
// SIM 21: Hydrotropism & 5-Tropism Challenge (Porous Clay Pot + Vignettes)
// =====================================================================
export function Sim21HydrotropismChallenge({ preset = 'hydro_side', values = {} }) {
  const g = clamp01((values.growth ?? 75) / 100);

  if (preset === 'classify') {
    const list = [
      { type: 'Phototropism', stim: 'Light', ex: 'Shoots bend toward window light', col: '#eab308' },
      { type: 'Geotropism', stim: 'Gravity', ex: 'Roots grow downward (+); shoots up (−)', col: '#92400e' },
      { type: 'Hydrotropism', stim: 'Water', ex: 'Roots bend toward moist clay pot', col: '#0284c7' },
      { type: 'Chemotropism', stim: 'Chemical', ex: 'Pollen tube grows toward ovule', col: '#ea580c' },
      { type: 'Thigmotropism', stim: 'Touch', ex: 'Pea tendril coils around support', col: '#16a34a' },
    ];
    return (
      <LabCanvas showBench={false}>
        <g transform="translate(320, 26)">
          <rect x={-230} y={-14} width={460} height={28} rx={14} fill="#f1f5f9" stroke="#cbd5e1" />
          <text x={0} y={4} textAnchor="middle" fontSize={11.5} fontWeight="800" fill="#0f172a">
            5 Directional Tropisms (Note: Mimosa Folding Is Non-Growth)
          </text>
        </g>
        {list.map((row, i) => (
          <g key={row.type} transform={`translate(70, ${62 + i * 46})`}>
            <rect x={0} y={0} width={500} height={38} rx={10} fill="#ffffff" stroke="#cbd5e1" />
            <circle cx={22} cy={19} r={7} fill={row.col} />
            <text x={40} y={23} fontSize={10.5} fontWeight="800" fill="#0f766e">{row.type}</text>
            <text x={156} y={23} fontSize={9.6} fontWeight="800" fill="#334155">({row.stim})</text>
            <text x={246} y={23} fontSize={9.5} fontWeight="600" fill="#475569">{row.ex}</text>
          </g>
        ))}
      </LabCanvas>
    );
  }

  const sideWater = preset === 'hydro_side';
  return (
    <LabCanvas showBench={false}>
      <g transform="translate(320, 26)">
        <rect x={-230} y={-14} width={460} height={28} rx={14} fill="#f1f5f9" stroke="#cbd5e1" />
        <text x={0} y={4} textAnchor="middle" fontSize={11.5} fontWeight="800" fill="#0f172a">
          Hydrotropism: {sideWater ? 'Root Curves Against Gravity Toward Porous Water Pot!' : 'Uniform Soil Moisture → Downward Root'}
        </text>
      </g>

      <rect x={54} y={56} width={532} height={238} rx={14} fill="#fef3c7" stroke="#b45309" />
      {sideWater ? (
        <g>
          {/* Moist seepage halo + unglazed clay pot */}
          <ellipse cx={392} cy={196} rx={78} ry={54} fill="#7dd3fc" opacity={0.55} stroke="#0284c7" strokeDasharray="4 3" />
          <polygon points="402,134 456,134 446,204 412,204" fill="#c2410c" stroke="#7c2d12" strokeWidth={2} />
          <polygon points="406,150 452,150 445,198 413,198" fill="#38bdf8" />
          <text x={429} y={222} textAnchor="middle" fontSize={9} fontWeight="800" fill="#0369a1">Porous Clay Pot (H₂O)</text>
        </g>
      ) : (
        <g>
          <rect x={136} y={208} width={288} height={64} rx={16} fill="#7dd3fc" opacity={0.5} stroke="#0284c7" strokeWidth={2} />
          <text x={280} y={244} textAnchor="middle" fontSize={10} fontWeight="800" fill="#0369a1">Uniform Moist Soil</text>
        </g>
      )}

      {/* Germinating bean + shoot + root curving cleanly toward moisture */}
      <ellipse cx={220} cy={104} rx={16} ry={11} fill="#ca8a04" />
      <path d="M220,94 L220,66" stroke="#16a34a" strokeWidth={5} strokeLinecap="round" />
      <path
        d={`M220,115 Q220,180 ${sideWater ? lerp(220, 356, g) : 220},${lerp(154, 214, g)}`}
        fill="none"
        stroke="#78350f"
        strokeWidth={5.5}
        strokeLinecap="round"
      />
    </LabCanvas>
  );
}

// =====================================================================
// SIM 22: Plant Hormone Explorer (6.2.2)
// =====================================================================
export function Sim22PlantHormones({ preset = 'cytokinins', values = {} }) {
  const act = clamp01((values.level ?? 75) / 100);
  const info = {
    auxin: { title: 'Auxin (Shoot Tip)', role: 'Cell elongation & phototropic bending', h: lerp(65, 134, act), col: '#16a34a' },
    gibberellins: { title: 'Gibberellins (Stem)', role: 'Helps promote stem growth with auxin', h: lerp(65, 142, act), col: '#0f766e' },
    cytokinins: { title: 'Cytokinins (Fruits/Seeds)', role: 'Promotes rapid cell division', h: lerp(72, 108, act), col: '#0284c7' },
    aba: { title: 'Abscisic Acid (ABA)', role: 'Inhibits growth · Example: Wilting of leaves', h: lerp(96, 62, act), col: '#d97706' },
  };
  const d = info[preset] || info.cytokinins;

  return (
    <LabCanvas showBench={false}>
      <g transform="translate(320, 26)">
        <rect x={-230} y={-14} width={460} height={28} rx={14} fill="#f1f5f9" stroke="#cbd5e1" />
        <text x={0} y={4} textAnchor="middle" fontSize={11.5} fontWeight="800" fill="#0f172a">
          {d.title}: {d.role}
        </text>
      </g>

      <rect x={54} y={56} width={286} height={238} rx={14} fill="#ffffff" stroke="#cbd5e1" />
      <g transform="translate(197, 258)">
        <line x1={0} y1={0} x2={0} y2={-d.h} stroke={d.col} strokeWidth={8} strokeLinecap="round" />
        <ellipse
          cx={-28}
          cy={-d.h + 18}
          rx={24}
          ry={10}
          fill={preset === 'aba' && act > 0.45 ? '#fde047' : '#4ade80'}
          stroke="#15803d"
          transform={`rotate(${preset === 'aba' ? -act * 42 : 12}, 0, ${-d.h + 18})`}
        />
        <ellipse
          cx={28}
          cy={-d.h + 18}
          rx={24}
          ry={10}
          fill={preset === 'aba' && act > 0.45 ? '#fde047' : '#4ade80'}
          stroke="#15803d"
          transform={`rotate(${preset === 'aba' ? act * 42 : -12}, 0, ${-d.h + 18})`}
        />
        {preset === 'cytokinins' && (
          <g>
            {[...Array(Math.max(2, Math.round(2 + act * 6)))].map((_, idx) => (
              <circle
                key={idx}
                cx={-22 + (idx % 4) * 14}
                cy={-d.h - 14 - Math.floor(idx / 4) * 14}
                r={5.5}
                fill="#38bdf8"
                stroke="#0369a1"
              />
            ))}
          </g>
        )}
      </g>

      <rect x={358} y={56} width={232} height={238} rx={14} fill="#ffffff" stroke="#cbd5e1" />
      <text x={474} y={92} textAnchor="middle" fontSize={12} fontWeight="800" fill={d.col}>{d.title}</text>
      <text x={474} y={134} textAnchor="middle" fontSize={10} fontWeight="700" fill="#0f172a">{d.role}</text>
      <text x={474} y={182} textAnchor="middle" fontSize={9.4} fontWeight="600" fill="#475569">
        Promoters: Auxin, Gibberellins, Cytokinins
      </text>
      <text x={474} y={204} textAnchor="middle" fontSize={9.4} fontWeight="600" fill="#92400e">
        Inhibitor: Abscisic acid (ABA)
      </text>
    </LabCanvas>
  );
}

// =====================================================================
// SIM 23: Electrical vs Chemical Communication (Branched Axon vs Lock-and-Key Targets)
// =====================================================================
export function Sim23ElectricalVsChemical({ preset = 'compare', values = {} }) {
  const t = clamp01((values.time ?? 70) / 100);
  const showNeural = preset === 'neural' || preset === 'compare';
  const showHormonal = preset === 'hormonal' || preset === 'compare';

  return (
    <LabCanvas showBench={false}>
      <g transform="translate(320, 26)">
        <rect x={-230} y={-14} width={460} height={28} rx={14} fill="#f1f5f9" stroke="#cbd5e1" />
        <text x={0} y={4} textAnchor="middle" fontSize={11.5} fontWeight="800" fill="#0f172a">
          Electrical Nerve Impulses vs Chemical Hormones (Speed, Reach &amp; Target Selection)
        </text>
      </g>

      {showNeural && (
        <g>
          <rect x={54} y={56} width={showHormonal ? 256 : 532} height={238} rx={14} fill="#eff6ff" stroke="#93c5fd" />
          <text x={showHormonal ? 182 : 320} y={84} textAnchor="middle" fontSize={11.2} fontWeight="800" fill="#1e3a8a">
            Electrical (Neurons: Wired Reach Only)
          </text>
          {/* Connected wired cell vs unconnected neighbor */}
          <line x1={82} y1={132} x2={showHormonal ? 236 : 440} y2={132} stroke="#1d4ed8" strokeWidth={4} />
          <rect x={showHormonal ? 236 : 440} y={114} width={52} height={36} rx={8} fill="#dbeafe" stroke="#1d4ed8" />
          <text x={showHormonal ? 262 : 466} y={136} textAnchor="middle" fontSize={8.5} fontWeight="800" fill="#1e3a8a">Wired</text>

          <rect x={showHormonal ? 236 : 440} y={162} width={52} height={36} rx={8} fill="#f1f5f9" stroke="#94a3b8" strokeDasharray="3 2" />
          <text x={showHormonal ? 262 : 466} y={184} textAnchor="middle" fontSize={8.5} fontWeight="700" fill="#64748b">Unwired</text>

          <circle cx={lerp(86, showHormonal ? 234 : 438, t)} cy={132} r={7} fill="#f59e0b" />
          <text x={showHormonal ? 182 : 320} y={232} textAnchor="middle" fontSize={9.2} fontWeight="700" fill="#334155">
            Fast, connected cells only; needs reset time
          </text>
        </g>
      )}

      {showHormonal && (
        <g>
          <rect x={showNeural ? 330 : 54} y={56} width={showNeural ? 256 : 532} height={238} rx={14} fill="#f0fdfa" stroke="#5eead4" />
          <text x={showNeural ? 458 : 320} y={84} textAnchor="middle" fontSize={11.2} fontWeight="800" fill="#0f766e">
            Chemical (Bloodstream → Target Receptors)
          </text>
          <rect x={showNeural ? 356 : 86} y={120} width={showNeural ? 204 : 468} height={24} rx={12} fill="#fecaca" stroke="#dc2626" />
          {[0.2, 0.5, 0.8].map((k, idx) => (
            <polygon
              key={idx}
              points="-5,5 0,-5 5,5"
              fill="#0f766e"
              transform={`translate(${lerp(showNeural ? 370 : 104, showNeural ? 544 : 536, Math.min(1, t * (0.6 + k * 0.4)))}, 132)`}
            />
          ))}
          {/* Target vs Non-Target Tissue Cells */}
          <rect x={showNeural ? 364 : 160} y={164} width={84} height={38} rx={8} fill="#ccfbf1" stroke="#0f766e" strokeWidth={2} />
          <text x={showNeural ? 406 : 202} y={187} textAnchor="middle" fontSize={8.6} fontWeight="800" fill="#0f766e">Target Responds</text>

          <rect x={showNeural ? 464 : 360} y={164} width={92} height={38} rx={8} fill="#f1f5f9" stroke="#94a3b8" />
          <text x={showNeural ? 510 : 406} y={187} textAnchor="middle" fontSize={8.4} fontWeight="700" fill="#64748b">Non-Target Ignores</text>

          <text x={showNeural ? 458 : 320} y={232} textAnchor="middle" fontSize={9.2} fontWeight="700" fill="#0f766e">
            Reaches all cells; acts selectively &amp; persists
          </text>
        </g>
      )}
    </LabCanvas>
  );
}
