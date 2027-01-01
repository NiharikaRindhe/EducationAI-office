import { LabCanvas } from '../../Chapter01/sims/LabPrimitives';
import { clamp01, lerp } from '../../Chapter01/sims/labMath';
import neuronStructureImg from '../assets/neuron_structure.webp';

// =====================================================================
// SIM 01: Stimuli, Responses and Movement Types
// =====================================================================
export function Sim01StimuliMovements({ preset = 'seedling', values = {} }) {
  const t = clamp01((values.time ?? 70) / 100);
  const modes = {
    cat: {
      title: 'Running Cat (Chasing Prey)',
      badge: 'NON-GROWTH MOVEMENT',
      badgeBg: '#e0f2fe',
      badgeBorder: '#0284c7',
      badgeFg: '#0369a1',
      line1: 'Sight/sound stimulus → rapid muscle',
      line2: 'contraction; body size does NOT grow.',
    },
    mimosa: {
      title: 'Touch-me-not (Mimosa) Folding',
      badge: 'NON-GROWTH TURGOR',
      badgeBg: '#e0f2fe',
      badgeBorder: '#0284c7',
      badgeFg: '#0369a1',
      line1: 'Touch stimulus triggers water exit',
      line2: 'from joint cells; folds with NO growth.',
    },
    seedling: {
      title: 'Germinating Bean Seedling',
      badge: 'GROWTH-DEPENDENT',
      badgeBg: '#dcfce7',
      badgeBorder: '#16a34a',
      badgeFg: '#166534',
      line1: 'Cell division & elongation push stem',
      line2: 'upward; stops if growth ceases.',
    },
    sunlight: {
      title: 'Bright Sunlight Eye Reflex',
      badge: 'NON-GROWTH REFLEX',
      badgeBg: '#e0f2fe',
      badgeBorder: '#0284c7',
      badgeFg: '#0369a1',
      line1: 'Bright light narrows pupil rapidly to',
      line2: 'protect retina without any growth.',
    },
  };
  const info = modes[preset] || modes.seedling;

  return (
    <LabCanvas showBench={false}>
      <g transform="translate(320, 26)">
        <rect x={-230} y={-14} width={460} height={28} rx={14} fill="#f1f5f9" stroke="#cbd5e1" />
        <text x={0} y={4} textAnchor="middle" fontSize={11.5} fontWeight="800" fill="#0f172a">
          {info.title} — Stimulus &amp; Movement Type
        </text>
      </g>

      <rect x={46} y={54} width={312} height={242} rx={14} fill="#ffffff" stroke="#cbd5e1" />

      {preset === 'seedling' && (
        <g transform="translate(202, 232)">
          {/* Layered soil cross-section + seed coat + primary root + rising hypocotyl */}
          <rect x={-124} y={0} width={248} height={52} rx={8} fill="#d6b384" opacity={0.45} stroke="#a16207" strokeWidth={1.4} />
          <path d="M-124,0 Q-60,-4 0,0 Q60,4 124,0" fill="none" stroke="#92400e" strokeWidth={2} />
          {/* Soil pebbles */}
          {[-88, -42, 34, 86, -16, 62].map((sx, i) => (
            <circle key={sx} cx={sx} cy={14 + (i % 3) * 11} r={2.5} fill="#78350f" opacity={0.45} />
          ))}
          {/* Growing tap root + lateral rootlets */}
          <path
            d={`M0,10 Q-5,${20 + t * 14} 0,${22 + t * 24}`}
            fill="none"
            stroke="#92400e"
            strokeWidth={3.8}
            strokeLinecap="round"
          />
          {t > 0.35 && (
            <>
              <path d={`M-1,24 Q-16,30 -24,${32 + t * 8}`} fill="none" stroke="#a16207" strokeWidth={1.8} />
              <path d={`M1,28 Q16,34 22,${36 + t * 8}`} fill="none" stroke="#a16207" strokeWidth={1.8} />
            </>
          )}
          {/* Seed coat / cotyledon base */}
          <ellipse cx={0} cy={8} rx={13} ry={8} fill="#b45309" stroke="#78350f" strokeWidth={1.5} />
          {/* Rising stem */}
          <path
            d={`M0,4 C-10,${-20 - t * 38} 8,${-34 - t * 60} 0,${-36 - t * 88}`}
            fill="none"
            stroke="#16a34a"
            strokeWidth={6}
            strokeLinecap="round"
          />
          {/* Expanding primary leaves */}
          <g transform={`translate(0, ${-36 - t * 88})`}>
            <path d={`M0,0 Q${-18 * (0.4 + t * 0.6)},-18 ${-30 * (0.4 + t * 0.6)},-4 Q${-16 * (0.4 + t * 0.6)},8 0,0`} fill="#22c55e" stroke="#15803d" strokeWidth={1.4} />
            <path d={`M0,0 Q${18 * (0.4 + t * 0.6)},-18 ${30 * (0.4 + t * 0.6)},-4 Q${16 * (0.4 + t * 0.6)},8 0,0`} fill="#4ade80" stroke="#15803d" strokeWidth={1.4} />
          </g>
          <text x={0} y={-152} textAnchor="middle" fontSize={10} fontWeight="800" fill="#15803d">
            Real Growth: New Cells Push Stem Up ({Math.round(t * 100)}%)
          </text>
        </g>
      )}

      {preset === 'mimosa' && (
        <g transform="translate(202, 224)">
          {/* Potted stem + drooping petiole + bipinnate folding leaflets */}
          <polygon points="-28,36 28,36 22,64 -22,64" fill="#c2410c" stroke="#7c2d12" strokeWidth={1.6} />
          <line x1={0} y1={36} x2={0} y2={-78} stroke="#15803d" strokeWidth={5} strokeLinecap="round" />
          {/* Swollen pulvinus at petiole base */}
          <circle cx={0} cy={-26} r={6} fill="#86efac" stroke="#15803d" strokeWidth={1.5} />
          <g transform={`translate(0, -26) rotate(${t * 32})`}>
            <line x1={0} y1={0} x2={0} y2={-86} stroke="#16a34a" strokeWidth={3.5} strokeLinecap="round" />
            {[-72, -56, -40, -24].map((ly, i) => {
              const pairFrac = clamp01(t * 1.35 - (3 - i) * 0.12);
              const ang = pairFrac * 56;
              return (
                <g key={ly} transform={`translate(0, ${ly})`}>
                  <ellipse cx={-22} cy={0} rx={20} ry={6.5} fill="#4ade80" stroke="#15803d" transform={`rotate(${ang}, 0, 0)`} />
                  <ellipse cx={22} cy={0} rx={20} ry={6.5} fill="#4ade80" stroke="#15803d" transform={`rotate(${-ang}, 0, 0)`} />
                </g>
              );
            })}
          </g>
          {/* Touch finger icon on top leaflet */}
          <circle cx={42} cy={-104} r={7} fill="#fed7aa" stroke="#ea580c" strokeWidth={1.6} />
          <text x={54} y={-100} fontSize={8.8} fontWeight="800" fill="#ea580c">Touch</text>
          <text x={0} y={-144} textAnchor="middle" fontSize={10} fontWeight="800" fill="#0f766e">
            {t > 0.3 ? 'Rapid Turgor Folding (Same Size, No Growth)' : 'Open Sensitive Leaflets'}
          </text>
        </g>
      )}

      {preset === 'cat' && (
        <g transform="translate(76, 186)">
          {/* Ground & grass */}
          <line x1={0} y1={52} x2={252} y2={52} stroke="#94a3b8" strokeWidth={2.5} />
          {/* Darting prey mouse on right */}
          <g transform={`translate(${lerp(180, 234, t)}, 42)`}>
            <ellipse cx={0} cy={0} rx={11} ry={7} fill="#94a3b8" stroke="#475569" />
            <circle cx={9} cy={-2} r={4} fill="#94a3b8" />
            <path d="M-11,2 Q-24,-6 -26,4" fill="none" stroke="#64748b" strokeWidth={2} />
          </g>
          {/* Detailed running cat with stride animation */}
          {(() => {
            const stride = Math.sin(t * 14);
            const xPos = lerp(38, 174, t);
            return (
              <g transform={`translate(${xPos}, ${14 + Math.abs(stride) * -6})`}>
                {/* Tail */}
                <path d="M-24,10 Q-44,-10 -34,-24" fill="none" stroke="#ea580c" strokeWidth={5.5} strokeLinecap="round" />
                {/* Back & front legs */}
                <line x1={-16} y1={20} x2={-16 - stride * 14} y2={38} stroke="#c2410c" strokeWidth={5} strokeLinecap="round" />
                <line x1={-8} y1={20} x2={-8 + stride * 12} y2={38} stroke="#ea580c" strokeWidth={5} strokeLinecap="round" />
                <line x1={12} y1={20} x2={12 + stride * 14} y2={38} stroke="#c2410c" strokeWidth={5} strokeLinecap="round" />
                <line x1={18} y1={20} x2={18 - stride * 12} y2={38} stroke="#ea580c" strokeWidth={5} strokeLinecap="round" />
                {/* Sleek torso + head */}
                <ellipse cx={0} cy={12} rx={26} ry={12} fill="#f97316" stroke="#c2410c" strokeWidth={1.5} />
                <circle cx={24} cy={0} r={11} fill="#f97316" stroke="#c2410c" strokeWidth={1.5} />
                <polygon points="18,-8 22,-18 27,-8" fill="#ea580c" />
                <polygon points="24,-8 30,-17 33,-6" fill="#fb923c" />
                <circle cx={28} cy={-2} r={2} fill="#0f172a" />
              </g>
            );
          })()}
          <text x={126} y={-88} textAnchor="middle" fontSize={10} fontWeight="800" fill="#ea580c">
            Stimulus: Moving Mouse → Fast Muscle Chase
          </text>
        </g>
      )}

      {preset === 'sunlight' && (
        <g transform="translate(202, 174)">
          <circle cx={-96} cy={-64} r={20} fill="#fde047" stroke="#eab308" strokeWidth={2.5} />
          {[0, 35, 70].map((a) => (
            <line
              key={a}
              x1={-96 + Math.cos((a * Math.PI) / 180) * 24}
              y1={-64 + Math.sin((a * Math.PI) / 180) * 24}
              x2={-42}
              y2={-22 + a * 0.28}
              stroke="#eab308"
              strokeWidth={2.6}
              strokeDasharray="4 3"
            />
          ))}
          {/* Detailed almond eye, radial iris striations & contracting pupil */}
          <path d="M-44,6 Q18,-42 82,6 Q18,54 -44,6 Z" fill="#ffffff" stroke="#334155" strokeWidth={2.6} />
          <circle cx={19} cy={6} r={25} fill="#0284c7" stroke="#0369a1" strokeWidth={1.5} />
          <circle cx={19} cy={6} r={21} fill="none" stroke="#7dd3fc" strokeWidth={3} strokeDasharray="2 3" />
          <circle cx={19} cy={6} r={lerp(15, 4.5, t)} fill="#0f172a" />
          <circle cx={14} cy={1} r={2.5} fill="#ffffff" opacity={0.85} />
          <text x={0} y={80} textAnchor="middle" fontSize={10} fontWeight="800" fill="#0f766e">
            Iris Constriction Protects Retina ({Math.round(t * 100)}% Light)
          </text>
        </g>
      )}

      <rect x={372} y={54} width={220} height={242} rx={14} fill="#ffffff" stroke="#cbd5e1" />
      <text x={482} y={88} textAnchor="middle" fontSize={12} fontWeight="800" fill="#0f172a">
        Biological Cause
      </text>
      <rect x={390} y={106} width={184} height={34} rx={10} fill={info.badgeBg} stroke={info.badgeBorder} strokeWidth={1.6} />
      <text x={482} y={127} textAnchor="middle" fontSize={10.2} fontWeight="800" fill={info.badgeFg}>
        {info.badge}
      </text>
      <text x={482} y={172} textAnchor="middle" fontSize={9.6} fontWeight="700" fill="#334155">{info.line1}</text>
      <text x={482} y={190} textAnchor="middle" fontSize={9.6} fontWeight="700" fill="#334155">{info.line2}</text>
      <rect x={390} y={222} width={184} height={54} rx={10} fill="#f8fafc" stroke="#cbd5e1" />
      <text x={482} y={245} textAnchor="middle" fontSize={9} fontWeight="700" fill="#0f766e">
        Every living movement is carefully
      </text>
      <text x={482} y={261} textAnchor="middle" fontSize={9} fontWeight="700" fill="#0f766e">
        matched to its trigger stimulus.
      </text>
    </LabCanvas>
  );
}

// =====================================================================
// SIM 02: Sense Receptors & Signal Detection (Detailed Receptor Anatomy)
// =====================================================================
export function Sim02SenseReceptors({ preset = 'olfactory', values = {} }) {
  const s = clamp01((values.signal ?? 70) / 100);
  const isFault = preset === 'fault';
  const cur = {
    olfactory: { title: 'Incense Vapour → Olfactory Bulb Cilia (Nose)', result: 'Odour Molecules Bind Olfactory Receptors → Impulse to Brain' },
    gustatory: { title: 'Dissolved Sugar → Gustatory Taste Bud (Tongue)', result: 'Taste Bud Microvilli Detect Sweetness → Impulse to Brain' },
    thermo: { title: 'Hot Vessel Heat → Skin Thermoreceptors (Dermis)', result: 'Free Nerve Endings in Skin Detect Heat → Urgent Alert' },
    fault: { title: 'Impaired / Blocked Receptor (Fault Model)', result: 'Stimulus Present, But Damaged Receptor Fails to Fire Signal' },
  }[preset] || {
    title: 'Incense Vapour → Olfactory Bulb Cilia (Nose)',
    result: 'Odour Molecules Bind Olfactory Receptors → Impulse to Brain',
  };

  return (
    <LabCanvas showBench={false}>
      <g transform="translate(320, 26)">
        <rect x={-230} y={-14} width={460} height={28} rx={14} fill="#f1f5f9" stroke="#cbd5e1" />
        <text x={0} y={4} textAnchor="middle" fontSize={11.2} fontWeight="800" fill="#0f172a">
          {cur.title}
        </text>
      </g>

      <rect x={54} y={56} width={532} height={238} rx={14} fill="#ffffff" stroke="#cbd5e1" />

      {/* Left Zone: Anatomical Stimulus + Microscopic Receptor Organ */}
      {preset === 'olfactory' && (
        <g transform="translate(76, 84)">
          {/* Incense stick & smoke plumes */}
          <line x1={22} y1={142} x2={52} y2={92} stroke="#92400e" strokeWidth={4} strokeLinecap="round" />
          <circle cx={52} cy={90} r={4} fill="#f97316" />
          {[0, 1, 2].map((i) => (
            <circle key={i} cx={lerp(56, 134, clamp01(s - i * 0.12))} cy={84 - i * 16} r={5.5} fill="#94a3b8" opacity={0.7} />
          ))}
          {/* Nasal roof + Olfactory epithelium with receptor cilia */}
          <path d="M126,38 Q190,14 246,48 L246,120 L126,120 Z" fill="#fff1f2" stroke="#e11d48" strokeWidth={2} />
          <rect x={144} y={38} width={88} height={16} rx={8} fill="#fde047" stroke="#ca8a04" strokeWidth={1.6} />
          <text x={188} y={30} textAnchor="middle" fontSize={9.5} fontWeight="800" fill="#92400e">Olfactory Bulb</text>
          {[156, 174, 192, 210, 224].map((cx) => (
            <g key={cx}>
              <line x1={cx} y1={54} x2={cx} y2={76} stroke="#be123c" strokeWidth={2.5} />
              <circle cx={cx} cy={80} r={2.5} fill="#0f766e" />
            </g>
          ))}
          <text x={188} y={108} textAnchor="middle" fontSize={9} fontWeight="800" fill="#be123c">Olfactory Receptor Cilia</text>
        </g>
      )}

      {preset === 'gustatory' && (
        <g transform="translate(76, 84)">
          {/* Pink tongue surface cross-section with flask-shaped taste bud */}
          <path d="M24,132 Q130,90 248,132 L248,164 L24,164 Z" fill="#fda4af" stroke="#be123c" strokeWidth={2} />
          {/* Sugar cubes above saliva pore */}
          <rect x={118} y={48} width={22} height={22} rx={3} fill="#f8fafc" stroke="#64748b" strokeWidth={1.6} />
          <circle cx={130} cy={lerp(76, 108, s)} r={3.5} fill="#0284c7" />
          {/* Zoomed taste bud flask inside tongue */}
          <ellipse cx={136} cy={136} rx={32} ry={22} fill="#fef3c7" stroke="#b45309" strokeWidth={2} />
          {[-12, 0, 12].map((dx) => (
            <path key={dx} d={`M${136 + dx},150 Q${136 + dx * 0.7},130 ${136 + dx * 0.4},114`} fill="none" stroke="#0f766e" strokeWidth={3} />
          ))}
          <text x={136} y={40} textAnchor="middle" fontSize={9.5} fontWeight="800" fill="#0369a1">Dissolved Sugar in Saliva</text>
          <text x={136} y={178} textAnchor="middle" fontSize={9} fontWeight="800" fill="#92400e">Gustatory Taste Bud Pore</text>
        </g>
      )}

      {(preset === 'thermo' || preset === 'fault') && (
        <g transform="translate(76, 84)">
          {/* Hot cup radiating heat waves */}
          <rect x={16} y={76} width={54} height={64} rx={8} fill="#fff7ed" stroke="#ea580c" strokeWidth={2} />
          <text x={43} y={112} textAnchor="middle" fontSize={9.2} fontWeight="800" fill="#9a3412">Hot Cup</text>
          <path d="M84,96 Q98,90 88,82 M96,112 Q110,106 100,98" fill="none" stroke="#f97316" strokeWidth={2.5} />
          {/* Skin Layers: Epidermis + Dermis + Free Thermoreceptor Endings */}
          <rect x={122} y={56} width={132} height={26} rx={6} fill="#fed7aa" stroke="#ea580c" strokeWidth={1.5} />
          <rect x={122} y={82} width={132} height={72} rx={6} fill="#ffe4e6" stroke="#e11d48" strokeWidth={1.5} />
          <text x={188} y={73} textAnchor="middle" fontSize={8.5} fontWeight="800" fill="#9a3412">Epidermis</text>
          <path d="M138,118 L178,108 L194,96 M178,108 L206,120" fill="none" stroke={isFault ? '#94a3b8' : '#dc2626'} strokeWidth={3} strokeLinecap="round" />
          <text x={188} y={144} textAnchor="middle" fontSize={8.8} fontWeight="800" fill={isFault ? '#dc2626' : '#881337'}>
            {isFault ? 'Impaired Thermoreceptor!' : 'Dermis Thermoreceptors'}
          </text>
        </g>
      )}

      {/* Sensory Nerve Axon connecting Receptor Organ -> Brain / Spinal Cord */}
      <line
        x1={328}
        y1={168}
        x2={446}
        y2={168}
        stroke={isFault ? '#fca5a5' : '#0f766e'}
        strokeWidth={5}
        strokeDasharray={isFault ? '6 5' : undefined}
      />
      <text x={387} y={154} textAnchor="middle" fontSize={9.2} fontWeight="800" fill={isFault ? '#dc2626' : '#0f766e'}>
        {isFault ? 'Signal Blocked!' : 'Sensory Nerve →'}
      </text>
      {!isFault && (
        <circle cx={lerp(332, 442, s)} cy={168} r={7.5} fill="#f59e0b" stroke="#ffffff" strokeWidth={2} />
      )}
      {isFault && (
        <g>
          <line x1={374} y1={154} x2={398} y2={182} stroke="#dc2626" strokeWidth={4} strokeLinecap="round" />
          <line x1={398} y1={154} x2={374} y2={182} stroke="#dc2626" strokeWidth={4} strokeLinecap="round" />
        </g>
      )}

      {/* Detailed Brain Fold Node on Right */}
      <g transform="translate(508, 168)">
        <ellipse cx={0} cy={0} rx={52} ry={40} fill={isFault ? '#f8fafc' : '#eff6ff'} stroke={isFault ? '#94a3b8' : '#1d4ed8'} strokeWidth={2.5} />
        <path d="M-32,-8 Q-12,-24 6,-10 Q24,-22 36,-4 M-26,12 Q0,24 28,10" fill="none" stroke={isFault ? '#cbd5e1' : '#60a5fa'} strokeWidth={2.5} />
        <text x={0} y={4} textAnchor="middle" fontSize={10} fontWeight="800" fill={isFault ? '#64748b' : '#1e3a8a'}>
          {isFault ? 'No Alert' : 'CNS / Brain'}
        </text>
      </g>

      <text x={320} y={276} textAnchor="middle" fontSize={10.2} fontWeight="800" fill={isFault ? '#dc2626' : '#0f766e'}>
        {cur.result}
      </text>
    </LabCanvas>
  );
}

// =====================================================================
// SIM 03: Activity 6.1 — Taste & Smell Investigation (Sagittal Airway)
// =====================================================================
export function Sim03TasteSmell({ preset = 'food_blocked' }) {
  const isSugar = preset.startsWith('sugar');
  const blocked = preset.endsWith('blocked');

  return (
    <LabCanvas showBench={false}>
      <g transform="translate(320, 26)">
        <rect x={-230} y={-14} width={460} height={28} rx={14} fill="#f1f5f9" stroke="#cbd5e1" />
        <text x={0} y={4} textAnchor="middle" fontSize={11.5} fontWeight="800" fill="#0f172a">
          Activity 6.1: {isSugar ? 'Pure Sugar' : 'Spiced Lunch'} — {blocked ? 'Nose Pinched Shut' : 'Nose Open'}
        </text>
      </g>

      <rect x={54} y={56} width={286} height={238} rx={14} fill="#ffffff" stroke="#cbd5e1" />
      {/* Sagittal Head/Airway Diagram */}
      <path d="M120,278 L120,240 L102,218 L124,204 L104,174 L126,114 Q146,72 222,74 Q298,80 302,168 Q304,228 266,278 Z" fill="#fef3c7" stroke="#d97706" strokeWidth={2} />
      {/* Nasal cavity leading to pharynx */}
      <path d="M114,158 Q166,120 228,146 L236,214 L212,214 L212,170 Q168,162 122,168 Z" fill={blocked ? '#fee2e2' : '#ccfbf1'} stroke="#0f766e" strokeWidth={1.6} />
      <text x={176} y={138} textAnchor="middle" fontSize={8.5} fontWeight="800" fill="#0f766e">Olfactory Roof</text>
      {/* Oral cavity + Tongue */}
      <path d="M112,206 L198,206 Q204,228 190,236 L118,232 Z" fill="#fda4af" stroke="#be123c" strokeWidth={1.6} />
      <text x={156} y={224} textAnchor="middle" fontSize={8.5} fontWeight="800" fill="#881337">Tongue (Taste)</text>

      {/* Nose pinch clamp when blocked */}
      {blocked && (
        <g>
          <rect x={96} y={148} width={22} height={22} rx={6} fill="#dc2626" />
          <text x={107} y={142} textAnchor="middle" fontSize={8} fontWeight="800" fill="#dc2626">Pinched</text>
        </g>
      )}

      {/* Retronasal aroma stream vs blocked arrow */}
      {!isSugar && !blocked && (
        <path d="M174,202 Q220,188 188,148" fill="none" stroke="#0f766e" strokeWidth={3} strokeDasharray="4 3" />
      )}
      {!isSugar && blocked && (
        <text x={246} y={178} textAnchor="middle" fontSize={8.5} fontWeight="800" fill="#dc2626">Airflow Blocked!</text>
      )}

      {/* Sample Plate Card on Right */}
      <rect x={358} y={56} width={232} height={238} rx={14} fill="#ffffff" stroke="#cbd5e1" />
      <text x={474} y={88} textAnchor="middle" fontSize={12} fontWeight="800" fill="#0f172a">
        {isSugar ? 'Sample: Pure Sugar Crystals' : 'Sample: Spiced Lunch Food'}
      </text>
      {/* Visual food icon */}
      {isSugar ? (
        <g transform="translate(474, 126)">
          <rect x={-16} y={-12} width={16} height={16} rx={2} fill="#f8fafc" stroke="#64748b" strokeWidth={1.5} />
          <rect x={4} y={-6} width={16} height={16} rx={2} fill="#f1f5f9" stroke="#64748b" strokeWidth={1.5} />
        </g>
      ) : (
        <g transform="translate(474, 126)">
          <ellipse cx={0} cy={6} rx={36} ry={14} fill="#fed7aa" stroke="#ea580c" strokeWidth={1.8} />
          <circle cx={-10} cy={2} r={5} fill="#dc2626" />
          <circle cx={8} cy={4} r={5} fill="#16a34a" />
          <path d="M-12,-14 Q-6,-22 -12,-28 M4,-14 Q10,-22 4,-28" fill="none" stroke="#0f766e" strokeWidth={2} />
        </g>
      )}

      <rect x={378} y={162} width={192} height={46} rx={10} fill="#f0fdfa" stroke="#5eead4" />
      <text x={474} y={182} textAnchor="middle" fontSize={9.6} fontWeight="800" fill="#0f766e">
        Sweet / Salty Taste: {isSugar ? 'Clearly Sweet' : 'Basic Taste Only'}
      </text>
      <text x={474} y={198} textAnchor="middle" fontSize={8.8} fontWeight="600" fill="#475569">
        Gustatory buds detect dissolved food
      </text>

      <rect
        x={378}
        y={220}
        width={192}
        height={54}
        rx={10}
        fill={!isSugar && blocked ? '#fff7ed' : '#f8fafc'}
        stroke={!isSugar && blocked ? '#fb923c' : '#cbd5e1'}
      />
      <text x={474} y={242} textAnchor="middle" fontSize={9.8} fontWeight="800" fill="#0f172a">
        Full Flavour (Taste + Smell):
      </text>
      <text x={474} y={260} textAnchor="middle" fontSize={9.2} fontWeight="700" fill={!isSugar && blocked ? '#c2410c' : '#0f766e'}>
        {isSugar
          ? 'Minimal difference (sugar lacks aroma)'
          : blocked
            ? 'Reduced! Just like having a cold'
            : 'Full rich flavour perceived!'}
      </text>
    </LabCanvas>
  );
}

// =====================================================================
// SIM 04: Neuron Structure & Electrical Impulse (Fig. 6.1a)
// =====================================================================
export function Sim04NeuronStructure({ preset = 'trace', values = {} }) {
  const p = clamp01((values.impulse ?? 55) / 100);
  const pulseX = p < 0.25 ? lerp(98, 152, p / 0.25) : p < 0.85 ? lerp(152, 318, (p - 0.25) / 0.6) : lerp(318, 348, (p - 0.85) / 0.15);
  const curStage = p < 0.2 ? '1. Dendrite Acquires Info' : p < 0.35 ? '2. Cell Body Sets Off Impulse' : p < 0.82 ? '3. Travels Along Axon' : '4. Arrives at Nerve Ending';

  return (
    <LabCanvas showBench={false}>
      <g transform="translate(320, 26)">
        <rect x={-230} y={-14} width={460} height={28} rx={14} fill="#f1f5f9" stroke="#cbd5e1" />
        <text x={0} y={4} textAnchor="middle" fontSize={11.5} fontWeight="800" fill="#0f172a">
          Fig. 6.1(a) Neuron — {preset === 'parts' ? 'Dendrite → Cell Body → Axon → Nerve Ending' : curStage}
        </text>
      </g>

      <rect x={44} y={56} width={340} height={238} rx={14} fill="#ffffff" stroke="#cbd5e1" />
      <image
        href={neuronStructureImg}
        x={54}
        y={64}
        width={320}
        height={224}
        preserveAspectRatio="xMidYMid meet"
      />
      {/* Clean pointer lines & labels pinned precisely */}
      <line x1={88} y1={94} x2={112} y2={122} stroke="#0f766e" strokeWidth={1.6} />
      <text x={86} y={88} textAnchor="middle" fontSize={9.2} fontWeight="800" fill="#0f766e">Dendrite</text>

      <line x1={152} y1={186} x2={152} y2={242} stroke="#1e3a8a" strokeWidth={1.6} />
      <text x={152} y={256} textAnchor="middle" fontSize={9.2} fontWeight="800" fill="#1e3a8a">Cell Body &amp; Nucleus</text>

      <line x1={238} y1={142} x2={238} y2={172} stroke="#b45309" strokeWidth={1.6} />
      <text x={238} y={136} textAnchor="middle" fontSize={9.2} fontWeight="800" fill="#b45309">Axon</text>

      <line x1={336} y1={222} x2={336} y2={198} stroke="#991b1b" strokeWidth={1.6} />
      <text x={336} y={236} textAnchor="middle" fontSize={9.2} fontWeight="800" fill="#991b1b">Nerve Ending</text>

      {preset !== 'parts' && (
        <g>
          <circle cx={pulseX} cy={176} r={15} fill="#f59e0b" opacity={0.28} />
          <circle cx={pulseX} cy={176} r={7} fill="#f59e0b" stroke="#ffffff" strokeWidth={2.2} />
        </g>
      )}

      <rect x={402} y={56} width={192} height={238} rx={14} fill="#ffffff" stroke="#cbd5e1" />
      <text x={498} y={86} textAnchor="middle" fontSize={11.5} fontWeight="800" fill="#0f766e">
        One-Way Impulse
      </text>
      {['1. Dendritic Tip', '2. Cell Body (Cyton)', '3. Axon', '4. Nerve Ending'].map((step, i) => {
        const active = (p >= i * 0.25 && p < (i + 1) * 0.25 + 0.05) || (i === 3 && p >= 0.82);
        return (
          <g key={step}>
            <rect
              x={418}
              y={104 + i * 38}
              width={160}
              height={30}
              rx={8}
              fill={active ? '#ccfbf1' : '#f8fafc'}
              stroke={active ? '#0f766e' : '#e2e8f0'}
            />
            <text x={498} y={123 + i * 38} textAnchor="middle" fontSize={9.8} fontWeight="800" fill="#0f172a">
              {step}
            </text>
          </g>
        );
      })}
      <text x={498} y={272} textAnchor="middle" fontSize={8.8} fontWeight="600" fill="#64748b">
        Simplified textbook morphology
      </text>
    </LabCanvas>
  );
}

// =====================================================================
// SIM 05: Synapse Crossing (Vesicles, Neurotransmitter & Receptors)
// =====================================================================
export function Sim05SynapseCrossing({ values = {} }) {
  const s = clamp01((values.step ?? 60) / 100);
  const phase = s < 0.35 ? 1 : s < 0.72 ? 2 : 3;
  const chemFrac = clamp01((s - 0.3) / 0.42);

  return (
    <LabCanvas showBench={false}>
      <g transform="translate(320, 26)">
        <rect x={-230} y={-14} width={460} height={28} rx={14} fill="#f1f5f9" stroke="#cbd5e1" />
        <text x={0} y={4} textAnchor="middle" fontSize={11.5} fontWeight="800" fill="#0f172a">
          Synapse: {phase === 1 ? '1. Electrical Impulse Arrives at Terminal' : phase === 2 ? '2. Chemicals Diffuse Across Synaptic Cleft' : '3. Binding Triggers New Electrical Impulse'}
        </text>
      </g>

      <rect x={54} y={56} width={532} height={238} rx={14} fill="#ffffff" stroke="#cbd5e1" />

      {/* Bulbous Pre-synaptic Axon Terminal containing Mitochondrion & Vesicles */}
      <path d="M74,146 L186,146 C224,116 266,112 266,176 C266,240 224,236 186,206 L74,206 Z" fill="#ccfbf1" stroke="#0f766e" strokeWidth={2.5} />
      {/* Mitochondrion organelle inside axon terminal */}
      <ellipse cx={166} cy={176} rx={18} ry={9} fill="#fed7aa" stroke="#ea580c" strokeWidth={1.4} />
      {/* Synaptic Vesicles holding chemical neurotransmitters */}
      {[148, 176, 204].map((vy, idx) => (
        <g key={vy} transform={`translate(${lerp(222, 248, idx === 1 ? Math.min(1, s * 2) : Math.min(1, s * 1.4))}, ${vy})`}>
          <circle cx={0} cy={0} r={11} fill="#fff1f2" stroke="#e11d48" strokeWidth={1.6} />
          <circle cx={-3} cy={-2} r={2.2} fill="#e11d48" />
          <circle cx={3} cy={2} r={2.2} fill="#e11d48" />
        </g>
      ))}
      <text x={160} y={108} textAnchor="middle" fontSize={10} fontWeight="800" fill="#0f766e">
        Axon Terminal + Vesicles
      </text>

      {/* Synaptic Gap */}
      <rect x={274} y={106} width={92} height={140} rx={10} fill="#fefce8" stroke="#fde047" strokeDasharray="4 3" />
      <text x={320} y={96} textAnchor="middle" fontSize={9.6} fontWeight="800" fill="#a16207">
        Synaptic Gap
      </text>

      {/* Post-synaptic Dendrite with Y-shaped Receptor Channels */}
      <path d="M566,146 L454,146 C414,116 374,112 374,176 C374,240 414,236 454,206 L566,206 Z" fill="#e0f2fe" stroke="#0284c7" strokeWidth={2.5} />
      {[146, 176, 206].map((ry) => (
        <rect key={ry} x={372} y={ry - 7} width={14} height={14} rx={3} fill={s > 0.65 ? '#22c55e' : '#64748b'} />
      ))}
      <text x={476} y={108} textAnchor="middle" fontSize={10} fontWeight="800" fill="#0369a1">
        Dendrite + Receptors
      </text>

      {/* Incoming electrical wave */}
      <circle cx={lerp(90, 214, Math.min(1, s / 0.35))} cy={176} r={8.5} fill="#f59e0b" stroke="#ffffff" strokeWidth={2} />

      {/* Chemical molecules crossing gap */}
      {s >= 0.3 &&
        [-28, -10, 10, 28].map((dy, i) => (
          <circle
            key={i}
            cx={lerp(266, 372, chemFrac)}
            cy={176 + dy * 0.85}
            r={5}
            fill="#e11d48"
            stroke="#ffffff"
            strokeWidth={1.2}
          />
        ))}

      {/* Outgoing new electrical wave */}
      {s >= 0.7 && (
        <circle
          cx={lerp(394, 550, (s - 0.7) / 0.3)}
          cy={176}
          r={8.5}
          fill="#f59e0b"
          stroke="#ffffff"
          strokeWidth={2}
        />
      )}

      <text x={320} y={276} textAnchor="middle" fontSize={10} fontWeight="800" fill="#334155">
        Electrical impulse → Chemical release across gap → New electrical impulse
      </text>
    </LabCanvas>
  );
}

// =====================================================================
// SIM 06: Neuromuscular Junction & Muscle Contraction (Sliding Proteins)
// =====================================================================
export function Sim06NeuromuscularMuscle({ preset = 'junction', values = {} }) {
  const act = clamp01((values.signal ?? 75) / 100);
  const fibreLen = lerp(340, 232, act);
  const fibreH = lerp(58, 82, act);
  const overlap = lerp(10, 44, act);

  return (
    <LabCanvas showBench={false}>
      <g transform="translate(320, 26)">
        <rect x={-230} y={-14} width={460} height={28} rx={14} fill="#f1f5f9" stroke="#cbd5e1" />
        <text x={0} y={4} textAnchor="middle" fontSize={11.5} fontWeight="800" fill="#0f172a">
          {preset === 'zoom'
            ? `Special Muscle Proteins Rearrange → Fibre Shortens (${Math.round(act * 100)}%)`
            : 'Fig. 6.1(b) Neuromuscular Junction: Motor Neuron → Muscle Cell'}
        </text>
      </g>

      <rect x={54} y={56} width={532} height={238} rx={14} fill="#ffffff" stroke="#cbd5e1" />

      {/* Motor Axon Descending & Branching Terminal Boutons over Motor End Plate */}
      <path d="M190,62 L190,104 L164,126 M190,104 L216,126" fill="none" stroke="#0f766e" strokeWidth={6} strokeLinecap="round" />
      <circle cx={162} cy={128} r={9} fill="#5eead4" stroke="#0f766e" strokeWidth={2} />
      <circle cx={218} cy={128} r={9} fill="#5eead4" stroke="#0f766e" strokeWidth={2} />
      <circle cx={190} cy={lerp(72, 110, act)} r={6} fill="#f59e0b" />
      <text x={356} y={98} fontSize={10} fontWeight="800" fill="#0f766e">
        Motor Nerve Ending → Chemical Messenger
      </text>

      {act > 0.2 &&
        [158, 174, 206, 222].map((cx) => (
          <circle key={cx} cx={cx} cy={lerp(136, 152, act)} r={3.5} fill="#e11d48" />
        ))}

      {/* Striated Muscle Fibre + Sarcomere Sliding Actin/Myosin Proteins */}
      <g transform="translate(320, 204)">
        <rect
          x={-fibreLen / 2}
          y={-fibreH / 2}
          width={fibreLen}
          height={fibreH}
          rx={fibreH / 2}
          fill="#ffe4e6"
          stroke="#dc2626"
          strokeWidth={2.6}
        />
        {/* Peripheral nuclei */}
        <ellipse cx={-fibreLen / 2 + 28} cy={-fibreH / 2 + 10} rx={8} ry={4} fill="#7e22ce" opacity={0.7} />
        <ellipse cx={fibreLen / 2 - 28} cy={fibreH / 2 - 10} rx={8} ry={4} fill="#7e22ce" opacity={0.7} />

        {/* Central thick Myosin filaments (stay fixed length) */}
        {[-16, 0, 16].map((dy) => (
          <line key={dy} x1={-46} y1={dy} x2={46} y2={dy} stroke="#991b1b" strokeWidth={4} strokeLinecap="round" />
        ))}
        {/* Thin Actin filaments sliding inward from left & right Z-lines */}
        {[-22, -6, 10].map((dy) => (
          <g key={`act-${dy}`}>
            <line x1={-fibreLen / 2 + 34} y1={dy} x2={-54 + overlap} y2={dy} stroke="#2563eb" strokeWidth={2.5} />
            <line x1={fibreLen / 2 - 34} y1={dy} x2={54 - overlap} y2={dy} stroke="#2563eb" strokeWidth={2.5} />
          </g>
        ))}

        <text x={0} y={fibreH / 2 + 24} textAnchor="middle" fontSize={10} fontWeight="800" fill="#991b1b">
          {act > 0.4 ? 'Proteins Slide Closer (Same Protein Length → Fibre Shortens!)' : 'Relaxed Muscle Fibre'}
        </text>
      </g>
    </LabCanvas>
  );
}

// =====================================================================
// SIM 07: Reflex Arc Explorer (NCERT Fig. 6.2 Hand + Spinal Butterfly)
// =====================================================================
export function Sim07ReflexArc({ preset = 'intact', values = {} }) {
  const p = clamp01((values.progress ?? 72) / 100);
  const broken = preset === 'broken';
  const maxStep = broken ? Math.min(p, 0.44) : p;
  const withdrawLift = !broken && p > 0.7 ? lerp(0, 26, (p - 0.7) / 0.3) : 0;

  return (
    <LabCanvas showBench={false}>
      <g transform="translate(320, 26)">
        <rect x={-230} y={-14} width={460} height={28} rx={14} fill="#f1f5f9" stroke="#cbd5e1" />
        <text x={0} y={4} textAnchor="middle" fontSize={11.5} fontWeight="800" fill="#0f172a">
          Fig. 6.2 Reflex Arc: {broken ? 'Broken Motor Link Blocks Withdrawal' : 'Hot Pan → Sensory → Spinal Cord → Muscle Pulls Hand'}
        </text>
      </g>

      <rect x={54} y={56} width={532} height={238} rx={14} fill="#ffffff" stroke="#cbd5e1" />

      {/* Left: Hot steaming pot + Arm pulling away */}
      <rect x={76} y={232} width={74} height={42} rx={6} fill="#94a3b8" stroke="#475569" strokeWidth={2} />
      <text x={113} y={258} textAnchor="middle" fontSize={9.5} fontWeight="800" fill="#ffffff">Hot Pan</text>
      <path d="M98,228 Q106,218 98,210 M122,228 Q130,218 122,210" fill="none" stroke="#ea580c" strokeWidth={2.5} />

      <g transform={`translate(0, ${-withdrawLift})`}>
        {/* Forearm + hand with skin thermoreceptors + biceps effector */}
        <path d="M96,174 Q146,162 212,138 L224,162 Q156,192 104,200 Z" fill="#fed7aa" stroke="#ea580c" strokeWidth={2} />
        <ellipse cx={180} cy={156} rx={24} ry={10} fill="#fca5a5" stroke="#dc2626" strokeWidth={1.6} />
        <text x={180} y={124} textAnchor="middle" fontSize={8.8} fontWeight="800" fill="#991b1b">Effector Muscle</text>
        <text x={118} y={214} textAnchor="middle" fontSize={8.8} fontWeight="800" fill="#c2410c">Skin Receptors</text>
      </g>

      {/* Right: Spinal Cord Transverse Section (White + Butterfly Grey Matter) + Brain Alert */}
      <g transform="translate(466, 186)">
        <ellipse cx={0} cy={0} rx={62} ry={50} fill="#f1f5f9" stroke="#475569" strokeWidth={2.2} />
        {/* Butterfly H-shaped Grey Matter */}
        <path d="M-28,-32 Q-10,-8 -6,-6 L6,-6 Q10,-8 28,-32 Q36,-10 18,4 Q36,18 28,32 Q10,10 6,8 L-6,8 Q-10,10 -28,32 Q-36,18 -18,4 Q-36,-10 -28,-32 Z" fill="#d8b4fe" stroke="#7e22ce" strokeWidth={1.8} />
        <text x={0} y={42} textAnchor="middle" fontSize={8.8} fontWeight="800" fill="#581c87">Spinal Cord (Relay)</text>
      </g>

      {/* Small Brain Alert Node Top Right */}
      <ellipse cx={466} cy={88} rx={48} ry={22} fill="#eff6ff" stroke="#1d4ed8" strokeWidth={2} />
      <text x={466} y={92} textAnchor="middle" fontSize={9.5} fontWeight="800" fill="#1e3a8a">Message → Brain</text>
      <line x1={466} y1={136} x2={466} y2={110} stroke="#2563eb" strokeWidth={2.8} strokeDasharray="4 3" />

      {/* Sensory Nerve Path (Skin -> Dorsal Horn) + Motor Nerve Path (Ventral Horn -> Muscle) */}
      <path d="M134,194 Q280,224 440,192" fill="none" stroke="#0284c7" strokeWidth={3.8} />
      <text x={294} y={228} textAnchor="middle" fontSize={9} fontWeight="800" fill="#0369a1">Sensory Neuron →</text>

      <path d="M440,174 Q314,142 204,154" fill="none" stroke={broken ? '#fca5a5' : '#dc2626'} strokeWidth={3.8} strokeDasharray={broken ? '5 4' : undefined} />
      <text x={314} y={140} textAnchor="middle" fontSize={9} fontWeight="800" fill="#dc2626">← Motor Neuron</text>

      {broken && (
        <g>
          <line x1={308} y1={146} x2={328} y2={168} stroke="#dc2626" strokeWidth={4} />
          <line x1={328} y1={146} x2={308} y2={168} stroke="#dc2626" strokeWidth={4} />
        </g>
      )}

      {/* Animated impulse dot */}
      <circle
        cx={maxStep < 0.5 ? lerp(136, 440, maxStep / 0.5) : lerp(440, 206, (maxStep - 0.5) / 0.5)}
        cy={maxStep < 0.5 ? lerp(194, 192, maxStep / 0.5) : lerp(174, 154, (maxStep - 0.5) / 0.5)}
        r={7}
        fill="#f59e0b"
        stroke="#ffffff"
        strokeWidth={2}
      />
    </LabCanvas>
  );
}

// =====================================================================
// SIM 08: Voluntary, Involuntary and Reflex Actions
// =====================================================================
export function Sim08VoluntaryInvoluntaryReflex({ preset = 'compare', values = {} }) {
  const k = clamp01((values.intensity ?? 75) / 100);

  if (preset === 'pupil') {
    const pupilR = lerp(19, 5, k);
    return (
      <LabCanvas showBench={false}>
        <g transform="translate(320, 26)">
          <rect x={-230} y={-14} width={460} height={28} rx={14} fill="#f1f5f9" stroke="#cbd5e1" />
          <text x={0} y={4} textAnchor="middle" fontSize={11.5} fontWeight="800" fill="#0f172a">
            Pupil Light Reflex: Light {Math.round(k * 100)}% → Cranial Iris Contraction
          </text>
        </g>
        <rect x={76} y={58} width={488} height={232} rx={14} fill="#ffffff" stroke="#cbd5e1" />
        <circle cx={155} cy={146} r={16 + k * 14} fill="#fde047" opacity={0.25 + k * 0.65} stroke="#eab308" strokeWidth={2.5} />
        <line x1={186} y1={148} x2={278} y2={160} stroke="#eab308" strokeWidth={3} strokeDasharray="5 4" />
        <text x={155} y={208} textAnchor="middle" fontSize={10} fontWeight="800" fill="#b45309">
          Torch / Light Beam
        </text>
        <path d="M294,162 Q384,96 474,162 Q384,228 294,162 Z" fill="#ffffff" stroke="#334155" strokeWidth={2.8} />
        <circle cx={384} cy={162} r={35} fill="#0284c7" stroke="#0369a1" strokeWidth={2} />
        <circle cx={384} cy={162} r={30} fill="none" stroke="#7dd3fc" strokeWidth={4} strokeDasharray="2 3" />
        <circle cx={384} cy={162} r={pupilR} fill="#0f172a" />
        <text x={384} y={244} textAnchor="middle" fontSize={10.2} fontWeight="800" fill="#0f766e">
          Automatic Eye Reflex (Cranial — Not Spinal Withdrawal)
        </text>
      </LabCanvas>
    );
  }

  if (preset === 'classify') {
    const cards = [
      { action: 'Picking a Pencil / Writing', cat: 'Voluntary (Conscious Fore-brain)', col: '#dbeafe', fg: '#1e3a8a' },
      { action: 'Heartbeat & Blood Pressure', cat: 'Involuntary (Mid/Hind-brain)', col: '#fef3c7', fg: '#92400e' },
      { action: 'Vomiting & Salivation', cat: 'Involuntary (Medulla)', col: '#fef3c7', fg: '#92400e' },
      { action: 'Hand Withdrawal from Flame', cat: 'Reflex Action (Spinal Cord)', col: '#dcfce7', fg: '#166534' },
      { action: 'Pupil Size Change in Bright Light', cat: 'Reflex Action (Cranial Reflex)', col: '#dcfce7', fg: '#166534' },
    ];
    return (
      <LabCanvas showBench={false}>
        <g transform="translate(320, 26)">
          <rect x={-230} y={-14} width={460} height={28} rx={14} fill="#f1f5f9" stroke="#cbd5e1" />
          <text x={0} y={4} textAnchor="middle" fontSize={11.5} fontWeight="800" fill="#0f172a">
            Action Classifier: Voluntary vs Involuntary vs Reflex
          </text>
        </g>
        {cards.map((c, idx) => (
          <g key={c.action} transform={`translate(76, ${62 + idx * 46})`}>
            <rect x={0} y={0} width={488} height={38} rx={10} fill="#ffffff" stroke="#cbd5e1" />
            <circle cx={20} cy={19} r={6} fill={c.fg} opacity={0.8} />
            <text x={36} y={23} fontSize={10.5} fontWeight="800" fill="#0f172a">{c.action}</text>
            <rect x={264} y={7} width={212} height={24} rx={8} fill={c.col} />
            <text x={370} y={23} textAnchor="middle" fontSize={9.6} fontWeight="800" fill={c.fg}>{c.cat}</text>
          </g>
        ))}
      </LabCanvas>
    );
  }

  return (
    <LabCanvas showBench={false}>
      <g transform="translate(320, 26)">
        <rect x={-230} y={-14} width={460} height={28} rx={14} fill="#f1f5f9" stroke="#cbd5e1" />
        <text x={0} y={4} textAnchor="middle" fontSize={11.5} fontWeight="800" fill="#0f172a">
          Side-by-Side: Withdrawal Reflex vs Picking a Pencil
        </text>
      </g>

      {/* Left: Spinal Reflex Loop + Hand + Hot Flame */}
      <rect x={54} y={56} width={254} height={234} rx={14} fill="#f0fdfa" stroke="#5eead4" />
      <text x={181} y={84} textAnchor="middle" fontSize={11.5} fontWeight="800" fill="#0f766e">Withdrawal Reflex (Spinal)</text>
      <circle cx={181} cy={132} r={24} fill="#d8b4fe" stroke="#7e22ce" strokeWidth={2} />
      <text x={181} y={136} textAnchor="middle" fontSize={9} fontWeight="800" fill="#581c87">Spinal Arc</text>
      <path d="M126,204 Q142,166 158,136 M204,136 Q220,166 234,204" fill="none" stroke="#0f766e" strokeWidth={3.2} />
      <circle cx={lerp(126, 234, k)} cy={lerp(204, 150, k < 0.5 ? k * 2 : (1 - k) * 2)} r={6} fill="#f59e0b" />
      <text x={120} y={222} textAnchor="middle" fontSize={9.2} fontWeight="800" fill="#ea580c">Hot Flame</text>
      <text x={240} y={222} textAnchor="middle" fontSize={9.2} fontWeight="800" fill="#dc2626">Hand Pulls</text>
      <text x={181} y={262} textAnchor="middle" fontSize={9.2} fontWeight="700" fill="#0f766e">Automatic shortcut — skips delay!</text>

      {/* Right: Eye -> Fore-brain -> Pencil Pickup */}
      <rect x={332} y={56} width={254} height={234} rx={14} fill="#eff6ff" stroke="#93c5fd" />
      <text x={459} y={84} textAnchor="middle" fontSize={11.5} fontWeight="800" fill="#1e3a8a">Voluntary Action (Fore-brain)</text>
      <ellipse cx={459} cy={132} rx={36} ry={22} fill="#bfdbfe" stroke="#1d4ed8" strokeWidth={2} />
      <text x={459} y={136} textAnchor="middle" fontSize={9.2} fontWeight="800" fill="#1e3a8a">Fore-brain</text>
      <rect x={414} y={208} width={90} height={10} rx={3} fill="#eab308" stroke="#ca8a04" />
      <polygon points="504,208 516,213 504,218" fill="#fed7aa" stroke="#92400e" />
      <path d="M396,204 Q414,166 428,144 M490,144 Q506,166 516,202" fill="none" stroke="#1d4ed8" strokeWidth={3.2} />
      <circle cx={lerp(396, 516, k)} cy={lerp(204, 146, k < 0.5 ? k * 2 : (1 - k) * 2)} r={6} fill="#1d4ed8" />
      <text x={459} y={262} textAnchor="middle" fontSize={9.2} fontWeight="700" fill="#1e3a8a">Requires conscious thought &amp; decision</text>
    </LabCanvas>
  );
}
