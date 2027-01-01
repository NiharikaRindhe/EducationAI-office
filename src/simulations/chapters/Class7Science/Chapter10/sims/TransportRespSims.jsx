// Class 7 Science Chapter 10 — Vascular Transport & Plant Respiration (S25–S32)
import { LabCanvas, Beaker, StatusPill, NoteFooter, DigitalBox, TokenBadge } from './PlantPrimitives';
import ScenePhoto from '../../shared/ScenePhoto';
import { SCENE_PHOTOS } from '../../shared/scenePhotos';

/* S25 — Inside a Plant Stem */
export function Sim25InsideStem({ preset = 'zoom' }) {
  const zoom = preset === 'zoom';
  return (
    <LabCanvas showBench={false}>
      {/* Stained real stem micrograph */}
      <g>
        <rect x="34" y="74" width="234" height="202" rx="12" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.5" />
        <ScenePhoto src={SCENE_PHOTOS.stemCrossSection} x={42} y={82} w={218} h={168} />
        <text x="151" y="266" textAnchor="middle" fill="#334155" fontSize="10" fontWeight="700">Pine Stem Micrograph (CC BY-SA 4.0)</text>
      </g>
      {/* Schematic vascular ring */}
      <g transform="translate(454, 174)">
        <circle cx="0" cy="0" r={zoom ? 92 : 60} fill="#dcfce7" stroke="#15803d" strokeWidth="4.5" />
        {[0, 60, 120, 180, 240, 300].map((deg) => {
          const a = (deg * Math.PI) / 180;
          const r = zoom ? 58 : 36;
          const bx = Math.cos(a) * r;
          const by = Math.sin(a) * r;
          return (
            <g key={deg}>
              <circle cx={bx} cy={by} r={zoom ? 11 : 7} fill="#e11d48" stroke="#881337" strokeWidth="1.5" />
              <circle cx={Math.cos(a) * (r + (zoom ? 16 : 9))} cy={Math.sin(a) * (r + (zoom ? 16 : 9))} r={zoom ? 7 : 4.5} fill="#0284c7" />
            </g>
          );
        })}
      </g>
      <StatusPill x={392} y={292} text="Xylem (Dye/Water)" tone="rose" width={140} />
      <StatusPill x={534} y={292} text="Phloem (Food)" tone="sky" width={120} />
      <StatusPill x={320} y={36} text="Cross-Section of Plant Stem" tone="teal" width={226} />
      <NoteFooter text="Red dye stains the xylem vessels that transport water upward inside the stem." />
    </LabCanvas>
  );
}

/* S26 — Water Journey Through Xylem */
export function Sim26XylemJourney({ preset = 'up' }) {
  const up = preset === 'up';
  return (
    <LabCanvas showBench={false}>
      <rect x="278" y="64" width="84" height="224" rx="18" fill="#e0f2fe" stroke="#0284c7" strokeWidth="3" />
      <line x1="320" y1="274" x2="320" y2={up ? 78 : 210} stroke="#0284c7" strokeWidth="5" className="c7s10-flow" />
      <TokenBadge x={320} y={up ? 104 : 244} text="H₂O" fill="#0284c7" r={18} />
      <StatusPill x={320} y={40} text="Xylem: Roots → Stem → Leaves (Upward ↑)" tone="sky" width={296} />
      <text x="448" y="88" fill="#0f766e" fontSize="12" fontWeight="700">To Leaves</text>
      <text x="448" y="274" fill="#78350f" fontSize="12" fontWeight="700">From Roots</text>
      <NoteFooter text="Xylem carries water and dissolved minerals from the roots to all parts above." />
    </LabCanvas>
  );
}

/* S27 — Food Journey Through Phloem */
export function Sim27PhloemJourney({ preset = 'move' }) {
  const move = preset === 'move';
  return (
    <LabCanvas showBench={false}>
      <rect x="278" y="64" width="84" height="224" rx="18" fill="#fef3c7" stroke="#d97706" strokeWidth="3" />
      {move && <line x1="320" y1="84" x2="320" y2="274" stroke="#d97706" strokeWidth="5" className="c7s10-flow" />}
      <TokenBadge x={320} y={move ? 168 : 168} text="Food" fill="#d97706" r={19} />
      {move && <TokenBadge x={320} y={92} text="↑" fill="#15803d" r={14} />}
      {move && <TokenBadge x={320} y={248} text="↓" fill="#92400e" r={14} />}
      <StatusPill x={320} y={40} text="Phloem: Food from Leaves to All Parts" tone="amber" width={306} />
      <text x="448" y="88" fill="#15803d" fontSize="12" fontWeight="700">From Leaves</text>
      <text x="448" y="168" fill="#b45309" fontSize="12" fontWeight="700">To growing tips</text>
      <text x="448" y="274" fill="#92400e" fontSize="12" fontWeight="700">To Roots / Fruits / Seeds</text>
      <NoteFooter text="Phloem carries food made in the leaves to all parts of the plant." />
    </LabCanvas>
  );
}

/* S28 — How Potatoes Store Starch */
export function Sim28PotatoStorage({ preset = 'path' }) {
  const iodine = preset === 'iodine';
  return (
    <LabCanvas showBench={false}>
      {!iodine ? (
        <g>
          <rect x="44" y="184" width="552" height="128" rx="10" fill="#d6a477" opacity="0.55" />
          <ellipse cx="320" cy="102" rx="68" ry="26" fill="#22c55e" stroke="#15803d" strokeWidth="2.5" />
          <text x="320" y="106" textAnchor="middle" fill="#fff" fontSize="11.5" fontWeight="700">Leaves Make Food</text>
          <line x1="320" y1="128" x2="320" y2="220" stroke="#d97706" strokeWidth="5" className="c7s10-flow" />
          <ellipse cx="320" cy="248" rx="62" ry="38" fill="#eab308" stroke="#92400e" strokeWidth="2.5" />
          <text x="320" y="252" textAnchor="middle" fill="#451a03" fontSize="11.5" fontWeight="700">Potato Tuber (Starch)</text>
          <StatusPill x={320} y={40} text="Food Travels Down Phloem to Underground Tuber" tone="amber" width={316} />
        </g>
      ) : (
        <g>
          <ellipse cx="320" cy="184" rx="116" ry="74" fill="#fde68a" stroke="#92400e" strokeWidth="3" />
          <circle cx="320" cy="184" r="46" fill="#1e1b4b" />
          <StatusPill x={320} y={42} text="Iodine Turns Potato Slice Blue-Black (Starch!)" tone="slate" width={316} />
        </g>
      )}
      <NoteFooter text="Underground potatoes store starch made originally in the sunlit leaves above." />
    </LabCanvas>
  );
}

/* S29 — Xylem vs Phloem */
export function Sim29XylemVsPhloem({ preset = 'both' }) {
  return (
    <LabCanvas showBench={false}>
      {(preset === 'both' || preset === 'xylem') && (
        <g transform={`translate(${preset === 'both' ? 56 : 164}, 64)`}>
          <rect x="0" y="0" width={preset === 'both' ? 248 : 312} height="224" rx="16" fill="#e0f2fe" stroke="#0284c7" strokeWidth="2.5" />
          <text x={preset === 'both' ? 124 : 156} y="40" textAnchor="middle" fill="#0369a1" fontSize="15" fontWeight="700">Xylem</text>
          <text x={preset === 'both' ? 124 : 156} y="96" textAnchor="middle" fill="#0f172a" fontSize="12" fontWeight="600">Carries: Water &amp; Minerals</text>
          <text x={preset === 'both' ? 124 : 156} y="138" textAnchor="middle" fill="#0f172a" fontSize="12" fontWeight="600">Direction: Upward ↑</text>
          <text x={preset === 'both' ? 124 : 156} y="180" textAnchor="middle" fill="#475569" fontSize="11.5">Roots → Stem → Leaves</text>
        </g>
      )}
      {(preset === 'both' || preset === 'phloem') && (
        <g transform={`translate(${preset === 'both' ? 336 : 164}, 64)`}>
          <rect x="0" y="0" width={preset === 'both' ? 248 : 312} height="224" rx="16" fill="#fef3c7" stroke="#d97706" strokeWidth="2.5" />
          <text x={preset === 'both' ? 124 : 156} y="40" textAnchor="middle" fill="#92400e" fontSize="15" fontWeight="700">Phloem</text>
          <text x={preset === 'both' ? 124 : 156} y="96" textAnchor="middle" fill="#0f172a" fontSize="12" fontWeight="600">Carries: Food (Sugars)</text>
          <text x={preset === 'both' ? 124 : 156} y="138" textAnchor="middle" fill="#0f172a" fontSize="12" fontWeight="600">Direction: All Directions</text>
          <text x={preset === 'both' ? 124 : 156} y="180" textAnchor="middle" fill="#475569" fontSize="11.5">Leaves → Growth &amp; Storage</text>
        </g>
      )}
      <NoteFooter text="Xylem and phloem are two distinct transport tube systems inside plants." />
    </LabCanvas>
  );
}

/* S30 — Warm vs Cold Water Transport */
export function Sim30WarmVsCold({ preset = 'compare' }) {
  return (
    <LabCanvas showBench={false}>
      {(preset === 'compare' || preset === 'warm') && (
        <g transform={`translate(${preset === 'compare' ? 190 : 320}, 200)`}>
          <Beaker x={-48} y={-2} w={96} h={86} fillRatio={0.7} liquidColor="#fda4af" />
          <line x1="0" y1="74" x2="0" y2="-86" stroke="#e11d48" strokeWidth="8" strokeLinecap="round" />
          <circle cx="0" cy="-98" r="22" fill="#fecdd3" stroke="#e11d48" strokeWidth="2" />
          <text x="0" y="-134" textAnchor="middle" fill="#b45309" fontSize="12" fontWeight="700">Warm Condition</text>
        </g>
      )}
      {(preset === 'compare' || preset === 'cold') && (
        <g transform={`translate(${preset === 'compare' ? 450 : 320}, 200)`}>
          <Beaker x={-48} y={-2} w={96} h={86} fillRatio={0.7} liquidColor="#fda4af" />
          <line x1="0" y1="74" x2="0" y2="-86" stroke="#94a3b8" strokeWidth="8" strokeLinecap="round" />
          <line x1="0" y1="74" x2="0" y2="8" stroke="#e11d48" strokeWidth="8" strokeLinecap="round" />
          <circle cx="0" cy="-98" r="22" fill="#ffffff" stroke="#94a3b8" strokeWidth="2" />
          <text x="0" y="-134" textAnchor="middle" fill="#0369a1" fontSize="12" fontWeight="700">Cold Condition</text>
        </g>
      )}
      <NoteFooter text="Illustrative extension: warmth may change dye rise speed, with no universal rate claim." />
    </LabCanvas>
  );
}

/* S31 — Germinating Seeds Respiration Experiment (Activity 10.8) */
export function Sim31GerminatingSeeds({ preset = 'seeds' }) {
  const focusSeeds = preset === 'seeds';
  return (
    <LabCanvas>
      {/* Control flask */}
      <rect x="48" y="118" width="108" height="118" rx="14" fill="#f8fafc" stroke="#475569" strokeWidth="2.2" />
      <text x="102" y="196" textAnchor="middle" fill="#64748b" fontSize="10.5" fontWeight="700">Moist cotton</text>
      <path d="M 102 118 L 102 78 L 168 78 L 168 214" fill="none" stroke="#475569" strokeWidth="4" />
      <Beaker x={126} y={168} w={84} h={96} fillRatio={0.68} liquidColor="#e0f2fe" />
      <text x="168" y="286" textAnchor="middle" fill="#0369a1" fontSize="10.5" fontWeight="700">Lime water stays clear</text>

      {/* Germinating seeds flask */}
      <rect x="292" y="118" width="108" height="118" rx="14" fill="#f8fafc" stroke="#475569" strokeWidth="2.2" />
      {[[318, 206], [346, 210], [374, 204], [332, 190], [360, 188]].map(([sx, sy], i) => (
        <circle key={i} cx={sx} cy={sy} r="9" fill="#84cc16" stroke="#3f6212" strokeWidth="1.5" />
      ))}
      <path d="M 346 118 L 346 78 L 468 78 L 468 214" fill="none" stroke="#475569" strokeWidth="4" />
      <Beaker x={426} y={168} w={84} h={96} fillRatio={0.68} liquidColor="#cbd5e1" />
      <text x="468" y="286" textAnchor="middle" fill="#0f766e" fontSize="10.5" fontWeight="700">Lime water turns milky</text>

      <StatusPill
        x={320}
        y={36}
        text={focusSeeds ? 'Germinating seeds release CO₂' : 'Control without seeds stays clear'}
        tone={focusSeeds ? 'teal' : 'sky'}
        width={286}
      />
      <NoteFooter text="Activity 10.8: two lime-water tubes — control stays clear; germinating seeds turn lime water milky." />
    </LabCanvas>
  );
}

/* S32 — Plant Cellular Respiration */
export function Sim32PlantRespiration({ preset = 'outputs' }) {
  const out = preset === 'outputs';
  return (
    <LabCanvas showBench={false}>
      <rect x="64" y="64" width="512" height="218" rx="22" fill="#fffbeb" stroke="#f59e0b" strokeWidth="2.5" />
      <text x="320" y="98" textAnchor="middle" fill="#92400e" fontSize="13.5" fontWeight="700">Respiration in Plant Cells</text>
      <DigitalBox x={176} y={168} w={172} label="INPUTS" value="Glucose + O₂" accent="#0284c7" />
      <text x="300" y="174" textAnchor="middle" fill="#d97706" fontSize="24" fontWeight="700">→</text>
      <DigitalBox x={442} y={168} w={218} label="PRODUCTS" value={out ? 'CO₂ + Water + Energy' : 'Waiting...'} accent={out ? '#d97706' : '#94a3b8'} />
      <StatusPill x={320} y={244} text="Energy Supports Growth & Life Functions" tone="amber" width={274} />
      <NoteFooter text="Word equation: Glucose + Oxygen → Carbon dioxide + Water + Energy." />
    </LabCanvas>
  );
}
