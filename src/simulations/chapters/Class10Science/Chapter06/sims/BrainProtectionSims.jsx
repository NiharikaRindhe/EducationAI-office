import { LabCanvas } from '../../Chapter01/sims/LabPrimitives';
import { clamp01, lerp } from '../../Chapter01/sims/labMath';
import humanBrainImg from '../assets/human_brain_sagittal.webp';

// =====================================================================
// SIM 09: Spinal Cord Signal Interruption (Torso + Segmented Spine + Knee Arc)
// =====================================================================
export function Sim09SpinalInterruption({ preset = 'intact', values = {} }) {
  const p = clamp01((values.pulse ?? 68) / 100);
  const sensCut = preset === 'sensory_cut';
  const motCut = preset === 'motor_cut';

  return (
    <LabCanvas showBench={false}>
      <g transform="translate(320, 26)">
        <rect x={-230} y={-14} width={460} height={28} rx={14} fill="#f1f5f9" stroke="#cbd5e1" />
        <text x={0} y={4} textAnchor="middle" fontSize={11.5} fontWeight="800" fill="#0f172a">
          Spinal Cord Tracts: {sensCut ? 'Ascending Sensory Interrupted' : motCut ? 'Descending Motor Interrupted' : 'Intact Brain ↔ Body Signals'}
        </text>
      </g>

      <rect x={54} y={54} width={286} height={242} rx={14} fill="#ffffff" stroke="#cbd5e1" />
      {/* Schematic head, neck & torso silhouette around segmented spinal cord */}
      <circle cx={197} cy={92} r={26} fill="#eff6ff" stroke="#1d4ed8" strokeWidth={2} />
      <path d="M168,120 Q197,114 226,120 L246,232 L148,232 Z" fill="#f8fafc" stroke="#94a3b8" strokeWidth={1.6} />
      <text x={197} y={96} textAnchor="middle" fontSize={9.5} fontWeight="800" fill="#1e3a8a">Brain</text>

      {/* Segmented vertebrae column enclosing ascending & descending nerve tracts */}
      {[126, 146, 166, 186, 206].map((vy) => (
        <rect key={vy} x={177} y={vy} width={40} height={15} rx={4} fill="#f1f5f9" stroke="#64748b" strokeWidth={1.4} />
      ))}

      {/* Ascending sensory (blue left) */}
      <line x1={186} y1={246} x2={186} y2={114} stroke={sensCut ? '#fca5a5' : '#0284c7'} strokeWidth={3.8} strokeDasharray={sensCut ? '4 4' : undefined} />
      <circle cx={186} cy={sensCut ? lerp(244, 178, p) : lerp(244, 118, p)} r={5.5} fill="#0284c7" stroke="#ffffff" strokeWidth={1.5} />

      {/* Descending motor (red right) */}
      <line x1={208} y1={114} x2={208} y2={246} stroke={motCut ? '#fca5a5' : '#dc2626'} strokeWidth={3.8} strokeDasharray={motCut ? '4 4' : undefined} />
      <circle cx={208} cy={motCut ? lerp(118, 164, p) : lerp(118, 244, p)} r={5.5} fill="#dc2626" stroke="#ffffff" strokeWidth={1.5} />

      {/* Lesion marker */}
      {(sensCut || motCut) && (
        <g>
          <rect x={sensCut ? 174 : 200} y={168} width={22} height={8} rx={3} fill="#dc2626" />
          <text x={sensCut ? 132 : 262} y={176} textAnchor="middle" fontSize={8.8} fontWeight="800" fill="#dc2626">
            Lesion
          </text>
        </g>
      )}

      {/* Lower limb local reflex arc loop */}
      <path d="M136,264 Q197,238 258,264" fill="none" stroke="#0f766e" strokeWidth={3} />
      <circle cx={lerp(138, 256, p)} cy={254} r={5} fill="#0f766e" />
      <text x={197} y={282} textAnchor="middle" fontSize={9} fontWeight="800" fill="#0f766e">
        Lower Local Spinal Reflex Loop
      </text>

      <rect x={358} y={54} width={232} height={242} rx={14} fill="#ffffff" stroke="#cbd5e1" />
      <text x={474} y={88} textAnchor="middle" fontSize={12} fontWeight="800" fill="#0f172a">Signal Outcomes</text>
      <rect x={374} y={108} width={200} height={46} rx={10} fill="#f0f9ff" stroke="#7dd3fc" />
      <text x={474} y={128} textAnchor="middle" fontSize={9.6} fontWeight="800" fill="#0369a1">
        Sensory → Brain: {sensCut ? 'Blocked Below Lesion' : 'Arrives Normally'}
      </text>
      <text x={474} y={144} textAnchor="middle" fontSize={8.8} fontWeight="600" fill="#475569">
        Carries touch/pain info upward
      </text>

      <rect x={374} y={164} width={200} height={46} rx={10} fill="#fef2f2" stroke="#fca5a5" />
      <text x={474} y={184} textAnchor="middle" fontSize={9.6} fontWeight="800" fill="#991b1b">
        Brain → Muscle: {motCut ? 'Blocked Below Lesion' : 'Moves Limb'}
      </text>
      <text x={474} y={200} textAnchor="middle" fontSize={8.8} fontWeight="600" fill="#475569">
        Carries voluntary motor commands
      </text>

      <rect x={374} y={222} width={200} height={54} rx={10} fill="#f0fdfa" stroke="#5eead4" />
      <text x={474} y={244} textAnchor="middle" fontSize={9.2} fontWeight="800" fill="#0f766e">
        Spinal Reflex Circuitry Note:
      </text>
      <text x={474} y={260} textAnchor="middle" fontSize={8.8} fontWeight="600" fill="#475569">
        Local reflex arc can stay active below lesion
      </text>
    </LabCanvas>
  );
}

// =====================================================================
// SIM 10: Human Brain Anatomy Explorer (Fig. 6.3 + Leader Pointers)
// =====================================================================
export function Sim10HumanBrainExplorer({ preset = 'fore' }) {
  const details = {
    fore: {
      title: 'Fore-brain (Cerebrum)',
      cx: 172,
      cy: 130,
      col: '#ea580c',
      lines: [
        '• Largest folded dome; main thinking centre.',
        '• Receives sensory info (sight, sound, smell).',
        '• Links input with stored memory for action.',
        '• Contains separate centre for hunger/fullness.',
      ],
    },
    mid: {
      title: 'Mid-brain, Hypothalamus & Pituitary',
      cx: 168,
      cy: 178,
      col: '#7e22ce',
      lines: [
        '• Relays sensory & motor signals.',
        '• Controls some automatic eye/head reflexes.',
        '• Hypothalamus & pituitary sit centrally',
        '  to link nervous & hormonal control.',
      ],
    },
    hind: {
      title: 'Hind-brain (Pons, Medulla, Cerebellum)',
      cx: 204,
      cy: 212,
      col: '#0f766e',
      lines: [
        '• Pons & Medulla sit along brainstem base.',
        '• Medulla regulates BP, salivation & vomiting.',
        '• Cerebellum coordinates posture, balance &',
        '  smooth precision of voluntary movements.',
      ],
    },
  };
  const d = details[preset] || details.fore;

  return (
    <LabCanvas showBench={false}>
      <g transform="translate(320, 26)">
        <rect x={-230} y={-14} width={460} height={28} rx={14} fill="#f1f5f9" stroke="#cbd5e1" />
        <text x={0} y={4} textAnchor="middle" fontSize={11.5} fontWeight="800" fill="#0f172a">
          Fig. 6.3 Human Brain — {d.title}
        </text>
      </g>

      <rect x={52} y={56} width={250} height={238} rx={14} fill="#ffffff" stroke="#cbd5e1" />
      <image
        href={humanBrainImg}
        x={58}
        y={62}
        width={238}
        height={226}
        preserveAspectRatio="xMidYMid meet"
      />
      <circle cx={d.cx} cy={d.cy} r={24} fill={d.col} opacity={0.22} />
      <circle cx={d.cx} cy={d.cy} r={8} fill={d.col} stroke="#ffffff" strokeWidth={2.2} />
      {/* Leader lines to exact NCERT Fig 6.3 anatomical landmarks */}
      <line x1={120} y1={108} x2={156} y2={120} stroke="#9a3412" strokeWidth={1.4} />
      <text x={116} y={104} textAnchor="end" fontSize={8.5} fontWeight="800" fill="#9a3412">Fore-brain</text>

      <line x1={102} y1={182} x2={156} y2={178} stroke="#6b21a8" strokeWidth={1.4} />
      <text x={98} y={185} textAnchor="end" fontSize={8.5} fontWeight="800" fill="#6b21a8">Mid-brain</text>

      <line x1={232} y1={212} x2={252} y2={242} stroke="#0f766e" strokeWidth={1.4} />
      <text x={256} y={248} fontSize={8.5} fontWeight="800" fill="#0f766e">Cerebellum</text>

      <line x1={186} y1={228} x2={140} y2={252} stroke="#dc2626" strokeWidth={1.4} />
      <text x={136} y={256} textAnchor="end" fontSize={8.5} fontWeight="800" fill="#dc2626">Medulla</text>

      <rect x={318} y={56} width={276} height={238} rx={14} fill="#ffffff" stroke="#cbd5e1" />
      <text x={456} y={90} textAnchor="middle" fontSize={12} fontWeight="800" fill={d.col}>
        {d.title}
      </text>
      {d.lines.map((line, i) => (
        <text key={i} x={336} y={128 + i * 28} fontSize={10} fontWeight="700" fill="#334155">
          {line}
        </text>
      ))}
      <text x={456} y={266} textAnchor="middle" fontSize={9} fontWeight="700" fill="#64748b">
        All three regions coordinate together continuously
      </text>
    </LabCanvas>
  );
}

// =====================================================================
// SIM 11: Central (CNS) vs Peripheral (PNS) Nervous System (Full Body Map)
// =====================================================================
export function Sim11CnsPns({ preset = 'both', values = {} }) {
  const f = clamp01((values.flow ?? 65) / 100);
  const isSensory = preset === 'sensory';
  const isMotor = preset === 'motor';

  return (
    <LabCanvas showBench={false}>
      <g transform="translate(320, 26)">
        <rect x={-230} y={-14} width={460} height={28} rx={14} fill="#f1f5f9" stroke="#cbd5e1" />
        <text x={0} y={4} textAnchor="middle" fontSize={11.5} fontWeight="800" fill="#0f172a">
          CNS (Brain + Spinal Cord) ↔ PNS (Cranial &amp; Spinal Nerves)
        </text>
      </g>

      <rect x={54} y={54} width={296} height={242} rx={14} fill="#ffffff" stroke="#cbd5e1" />
      {/* Detailed Human Silhouette containing Brain, Spinal Cord & Branching Peripheral Nerves */}
      <g transform="translate(202, 168)">
        <circle cx={0} cy={-78} r={22} fill="#f8fafc" stroke="#94a3b8" strokeWidth={2} />
        <path d="M-28,-54 L28,-54 L48,18 L34,22 L20,-24 L20,42 L18,116 L4,116 L4,46 L-4,46 L-4,116 L-18,116 L-20,42 L-20,-24 L-34,22 L-48,18 Z" fill="#f8fafc" stroke="#94a3b8" strokeWidth={1.8} />

        {/* Central Nervous System (Blue glowing Brain + Spinal Cord) */}
        <ellipse cx={0} cy={-78} rx={16} ry={13} fill="#3b82f6" stroke="#1e3a8a" strokeWidth={1.6} />
        <rect x={-4} y={-64} width={8} height={92} rx={4} fill="#60a5fa" stroke="#1e3a8a" strokeWidth={1.4} />

        {/* Peripheral Cranial & Spinal Nerves branching into shoulders, arms, ribs, legs */}
        <path d="M-12,-76 L-26,-70 M12,-76 L26,-70" stroke="#0f766e" strokeWidth={2} />
        <path d="M-4,-42 L-40,14 M4,-42 L40,14 M-4,-20 L-22,-10 M4,-20 L22,-10 M-4,24 L-12,108 M4,24 L12,108" fill="none" stroke="#0f766e" strokeWidth={2.2} strokeLinecap="round" />

        {/* Animated Sensory (PNS -> CNS) or Motor (CNS -> PNS) impulse */}
        {(isSensory || isMotor) && (
          <circle
            cx={isSensory ? lerp(-38, -4, f) : lerp(4, 38, f)}
            cy={isSensory ? lerp(12, -42, f) : lerp(-42, 12, f)}
            r={6.5}
            fill={isSensory ? '#0284c7' : '#dc2626'}
            stroke="#ffffff"
            strokeWidth={2}
          />
        )}
      </g>

      <rect x={368} y={54} width={220} height={242} rx={14} fill="#ffffff" stroke="#cbd5e1" />
      <text x={478} y={88} textAnchor="middle" fontSize={11.5} fontWeight="800" fill="#0f172a">Two Connected Systems</text>
      <rect x={386} y={108} width={184} height={66} rx={10} fill="#eff6ff" stroke="#93c5fd" />
      <text x={478} y={132} textAnchor="middle" fontSize={10} fontWeight="800" fill="#1e3a8a">Central Nervous System</text>
      <text x={478} y={152} textAnchor="middle" fontSize={9.4} fontWeight="700" fill="#334155">Brain + Spinal Cord</text>

      <rect x={386} y={188} width={184} height={78} rx={10} fill="#f0fdfa" stroke="#5eead4" />
      <text x={478} y={212} textAnchor="middle" fontSize={10} fontWeight="800" fill="#0f766e">Peripheral Nerves (PNS)</text>
      <text x={478} y={230} textAnchor="middle" fontSize={9.2} fontWeight="600" fill="#334155">Cranial + Spinal Nerves</text>
      <text x={478} y={248} textAnchor="middle" fontSize={9.2} fontWeight="600" fill="#334155">Link receptors &amp; muscles to CNS</text>
    </LabCanvas>
  );
}

// =====================================================================
// SIM 12: Fore-brain — Decisions and Hunger Signals (Visual Anatomical Scenes)
// =====================================================================
export function Sim12ForebrainDecisionsHunger({ preset = 'pencil' }) {
  const isPencil = preset === 'pencil';
  const isHungry = preset === 'hungry';

  return (
    <LabCanvas showBench={false}>
      <g transform="translate(320, 26)">
        <rect x={-230} y={-14} width={460} height={28} rx={14} fill="#f1f5f9" stroke="#cbd5e1" />
        <text x={0} y={4} textAnchor="middle" fontSize={11.5} fontWeight="800" fill="#0f172a">
          {isPencil ? 'Fore-brain Integration: Sight + Memory → Pick Up Pencil' : isHungry ? 'Before Meal: Empty Stomach → Fore-brain Hunger Signal' : 'After Meal: Full Stomach → Fore-brain Fullness Sensation'}
        </text>
      </g>

      <rect x={54} y={56} width={532} height={236} rx={14} fill="#ffffff" stroke="#cbd5e1" />

      {isPencil ? (
        <g transform="translate(80, 96)">
          {/* Eye looking at pencil -> Optic nerve -> Fore-brain Dome with Memory -> Motor arm picking pencil */}
          <g transform="translate(64, 72)">
            <path d="M-38,0 Q0,-26 38,0 Q0,26 -38,0 Z" fill="#ffffff" stroke="#334155" strokeWidth={2} />
            <circle cx={0} cy={0} r={12} fill="#0284c7" />
            <circle cx={0} cy={0} r={5} fill="#0f172a" />
            <text x={0} y={42} textAnchor="middle" fontSize={9.5} fontWeight="800" fill="#92400e">1. Eye Senses Pencil</text>
          </g>

          <line x1={106} y1={72} x2={166} y2={72} stroke="#f59e0b" strokeWidth={3.5} />

          {/* Folded Fore-brain cerebrum + stored memory icon */}
          <g transform="translate(242, 72)">
            <ellipse cx={0} cy={0} rx={68} ry={48} fill="#eff6ff" stroke="#1d4ed8" strokeWidth={2.5} />
            <path d="M-40,-10 Q-16,-28 8,-10 Q32,-26 44,-6 M-34,16 Q0,30 34,12" fill="none" stroke="#60a5fa" strokeWidth={2.4} />
            <text x={0} y={-2} textAnchor="middle" fontSize={10.5} fontWeight="800" fill="#1e3a8a">2. Fore-brain</text>
            <text x={0} y={16} textAnchor="middle" fontSize={8.8} fontWeight="700" fill="#3b82f6">Uses Stored Info</text>
          </g>

          <line x1={314} y1={72} x2={370} y2={72} stroke="#0f766e" strokeWidth={3.5} />

          {/* Arm/Hand gripping yellow hexagon pencil */}
          <g transform="translate(426, 72)">
            <rect x={-36} y={-4} width={76} height={11} rx={3} fill="#eab308" stroke="#ca8a04" strokeWidth={1.6} />
            <polygon points="40,-4 52,1.5 40,7" fill="#fed7aa" stroke="#92400e" />
            <path d="M-24,24 Q0,-12 24,24" fill="none" stroke="#ea580c" strokeWidth={8} strokeLinecap="round" opacity={0.45} />
            <text x={0} y={44} textAnchor="middle" fontSize={9.5} fontWeight="800" fill="#0f766e">3. Hand Picks Pencil</text>
          </g>

          <text x={240} y={162} textAnchor="middle" fontSize={10} fontWeight="700" fill="#475569">
            Voluntary actions combine live sensory input + stored experience before commanding muscles.
          </text>
        </g>
      ) : (
        <g transform="translate(88, 92)">
          {/* J-shaped Stomach Cross-Section (Empty vs Full) signalling Up to Fore-brain Hunger Centre */}
          <g transform="translate(106, 84)">
            <path
              d="M-32,-56 L-12,-56 L-8,-14 C28,-16 48,14 34,46 C20,76 -26,72 -38,44 C-46,24 -30,-6 -24,-14 Z"
              fill={isHungry ? '#fff7ed' : '#fef08a'}
              stroke={isHungry ? '#ea580c' : '#16a34a'}
              strokeWidth={2.8}
            />
            {!isHungry && (
              <>
                <circle cx={0} cy={22} r={12} fill="#f59e0b" opacity={0.75} />
                <circle cx={-12} cy={38} r={10} fill="#84cc16" opacity={0.75} />
                <circle cx={12} cy={36} r={9} fill="#f97316" opacity={0.75} />
              </>
            )}
            <text x={0} y={88} textAnchor="middle" fontSize={10.2} fontWeight="800" fill={isHungry ? '#c2410c' : '#15803d'}>
              {isHungry ? 'Empty Stomach (Need Food)' : 'Full Stomach (Meal Digested)'}
            </text>
          </g>

          {/* Neural/Hormonal Signal Arrow to Brain */}
          <line x1={164} y1={84} x2={252} y2={84} stroke="#0f766e" strokeWidth={3.8} strokeDasharray="5 4" />
          <polygon points="248,77 262,84 248,91" fill="#0f766e" />

          {/* Fore-brain with dedicated highlighted Hunger-Associated Centre */}
          <g transform="translate(362, 84)">
            <ellipse cx={0} cy={0} rx={86} ry={58} fill="#eff6ff" stroke="#1d4ed8" strokeWidth={2.5} />
            <circle cx={-18} cy={18} r={22} fill={isHungry ? '#fed7aa' : '#dcfce7'} stroke={isHungry ? '#ea580c' : '#16a34a'} strokeWidth={2.2} />
            <text x={-18} y={21} textAnchor="middle" fontSize={8.5} fontWeight="800" fill={isHungry ? '#9a3412' : '#166534'}>
              {isHungry ? 'HUNGRY' : 'FULL'}
            </text>
            <text x={0} y={88} textAnchor="middle" fontSize={10} fontWeight="800" fill="#1e3a8a">
              Separate Hunger Centre in Fore-brain
            </text>
          </g>
        </g>
      )}
    </LabCanvas>
  );
}

// =====================================================================
// SIM 13: Hind-brain — Medulla vs Cerebellum Visual Comparison
// =====================================================================
export function Sim13HindbrainComparison({ preset = 'cerebellum_ok', values = {} }) {
  const m = clamp01((values.motion ?? 55) / 100);
  const isMedulla = preset === 'medulla';
  const impaired = preset === 'cerebellum_off';
  const wobble = impaired ? Math.sin(m * 16) * 26 : 0;

  return (
    <LabCanvas showBench={false}>
      <g transform="translate(320, 26)">
        <rect x={-230} y={-14} width={460} height={28} rx={14} fill="#f1f5f9" stroke="#cbd5e1" />
        <text x={0} y={4} textAnchor="middle" fontSize={11.5} fontWeight="800" fill="#0f172a">
          Hind-brain: {isMedulla ? 'Medulla Involuntary Organs' : impaired ? 'Impaired Cerebellum Model (Unsteady)' : 'Cerebellum Posture, Balance & Precision'}
        </text>
      </g>

      <rect x={52} y={56} width={236} height={238} rx={14} fill="#ffffff" stroke="#cbd5e1" />
      <image
        href={humanBrainImg}
        x={58}
        y={62}
        width={224}
        height={226}
        preserveAspectRatio="xMidYMid meet"
      />
      <circle cx={isMedulla ? 182 : 210} cy={isMedulla ? 236 : 204} r={20} fill={isMedulla ? '#dc2626' : '#0f766e'} opacity={0.28} />
      <circle cx={isMedulla ? 182 : 210} cy={isMedulla ? 236 : 204} r={6.5} fill={isMedulla ? '#dc2626' : '#0f766e'} stroke="#ffffff" strokeWidth={2} />
      <text x={170} y={280} textAnchor="middle" fontSize={9.5} fontWeight="800" fill={isMedulla ? '#dc2626' : '#0f766e'}>
        {isMedulla ? 'Medulla (Brainstem)' : 'Cerebellum (Hind-brain)'}
      </text>

      <rect x={306} y={56} width={286} height={238} rx={14} fill="#ffffff" stroke="#cbd5e1" />
      {isMedulla ? (
        <g transform="translate(322, 80)">
          <text x={127} y={14} textAnchor="middle" fontSize={11.5} fontWeight="800" fill="#991b1b">
            Medulla Involuntary Actions
          </text>
          {/* Visual 1: Blood Pressure (Vessel + Heart) */}
          <g transform="translate(0, 32)">
            <rect x={0} y={0} width={254} height={48} rx={10} fill="#fef2f2" stroke="#fca5a5" />
            <circle cx={28} cy={24} r={11} fill="#dc2626" />
            <text x={52} y={21} fontSize={10} fontWeight="800" fill="#991b1b">Blood Pressure</text>
            <text x={52} y={37} fontSize={8.8} fontWeight="600" fill="#475569">Automatic arterial vessel tone &amp; heart rhythm</text>
          </g>
          {/* Visual 2: Salivary Gland Droplets */}
          <g transform="translate(0, 90)">
            <rect x={0} y={0} width={254} height={48} rx={10} fill="#f0f9ff" stroke="#7dd3fc" />
            <circle cx={26} cy={22} r={8} fill="#38bdf8" />
            <circle cx={38} cy={30} r={5} fill="#0284c7" />
            <text x={52} y={21} fontSize={10} fontWeight="800" fill="#0369a1">Salivation</text>
            <text x={52} y={37} fontSize={8.8} fontWeight="600" fill="#475569">Mouth waters automatically at food</text>
          </g>
          {/* Visual 3: Vomiting Reflex */}
          <g transform="translate(0, 148)">
            <rect x={0} y={0} width={254} height={48} rx={10} fill="#fff7ed" stroke="#fdba74" />
            <path d="M20,32 Q28,12 36,32" fill="none" stroke="#ea580c" strokeWidth={3} strokeLinecap="round" />
            <text x={52} y={21} fontSize={10} fontWeight="800" fill="#9a3412">Vomiting</text>
            <text x={52} y={37} fontSize={8.8} fontWeight="600" fill="#475569">Involuntary protective stomach expulsion</text>
          </g>
        </g>
      ) : (
        <g transform="translate(324, 82)">
          <text x={125} y={14} textAnchor="middle" fontSize={11.5} fontWeight="800" fill={impaired ? '#c2410c' : '#0f766e'}>
            {impaired ? 'Impaired Cerebellum (Swaying Path)' : 'Smooth Bicycle / Straight-Line Precision'}
          </text>
          {/* Target straight line + mini cyclist wheels & rider */}
          <line x1={22} y1={116} x2={230} y2={116} stroke="#cbd5e1" strokeWidth={5} strokeDasharray="6 4" />
          <path
            d={`M22,116 ${[0.2, 0.4, 0.6, 0.8, 1].map((k) => `L${lerp(22, 230, k)},${116 + (impaired ? Math.sin(k * 16) * 26 : 0)}`).join(' ')}`}
            fill="none"
            stroke={impaired ? '#f97316' : '#0f766e'}
            strokeWidth={2.5}
          />
          {(() => {
            const x = lerp(34, 218, m);
            const y = 116 + wobble;
            return (
              <g transform={`translate(${x}, ${y}) rotate(${impaired ? Math.cos(m * 16) * 18 : 0})`}>
                <circle cx={-10} cy={4} r={7} fill="none" stroke="#0f172a" strokeWidth={2.2} />
                <circle cx={10} cy={4} r={7} fill="none" stroke="#0f172a" strokeWidth={2.2} />
                <line x1={-10} y1={4} x2={0} y2={-8} stroke="#0f766e" strokeWidth={2.2} />
                <line x1={0} y1={-8} x2={10} y2={4} stroke="#0f766e" strokeWidth={2.2} />
                <circle cx={0} cy={-16} r={5} fill={impaired ? '#ea580c' : '#0f766e'} />
              </g>
            );
          })()}
          <text x={125} y={178} textAnchor="middle" fontSize={9.6} fontWeight="700" fill="#334155">
            {impaired ? 'Wobbles off straight line & misses pencil' : 'Steady posture, cycling balance & accuracy'}
          </text>
        </g>
      )}
    </LabCanvas>
  );
}

// =====================================================================
// SIM 14: Brain and Spinal Cord Protection (Layered Skull, CSF & Spine)
// =====================================================================
export function Sim14ProtectionLayers({ preset = 'all' }) {
  const showSkull = preset === 'all';
  const showFluid = preset === 'all' || preset === 'fluid';
  const showSpine = preset === 'all' || preset === 'spine';

  return (
    <LabCanvas showBench={false}>
      <g transform="translate(320, 26)">
        <rect x={-230} y={-14} width={460} height={28} rx={14} fill="#f1f5f9" stroke="#cbd5e1" />
        <text x={0} y={4} textAnchor="middle" fontSize={11.5} fontWeight="800" fill="#0f172a">
          6.1.3 Protection: Bony Skull + Fluid Shock Cushion + Vertebral Column
        </text>
      </g>

      <rect x={54} y={56} width={286} height={238} rx={14} fill="#ffffff" stroke="#cbd5e1" />
      <g transform="translate(197, 146)">
        {/* Outer Skull Bone (Cranium) */}
        {showSkull && (
          <ellipse cx={0} cy={-18} rx={72} ry={58} fill="#f1f5f9" stroke="#64748b" strokeWidth={8} />
        )}
        {/* Fluid-filled Balloon Cushion */}
        {showFluid && (
          <ellipse cx={0} cy={-18} rx={61} ry={47} fill="#e0f2fe" stroke="#0284c7" strokeWidth={3} strokeDasharray="6 3" />
        )}
        {/* Folded Cerebrum inside */}
        <ellipse cx={0} cy={-18} rx={48} ry={35} fill="#fda4af" stroke="#be123c" strokeWidth={2} />
        <path d="M-30,-22 Q-10,-36 10,-22 Q28,-34 36,-16 M-26,-4 Q0,10 28,-6" fill="none" stroke="#9f1239" strokeWidth={2} />
        <text x={0} y={-15} textAnchor="middle" fontSize={9.5} fontWeight="800" fill="#881337">Brain Tissue</text>

        {/* Vertebral Column (Interlocking bony rings + spinous processes) */}
        {showSpine && (
          <g>
            {[34, 54, 74, 94, 114].map((vy) => (
              <g key={vy}>
                <rect x={-20} y={vy} width={40} height={15} rx={4} fill="#e2e8f0" stroke="#475569" strokeWidth={1.6} />
                <polygon points={`20,${vy + 4} 32,${vy + 8} 20,${vy + 12}`} fill="#cbd5e1" stroke="#475569" strokeWidth={1.2} />
              </g>
            ))}
          </g>
        )}
        <rect x={-6} y={20} width={12} height={114} rx={6} fill="#fecdd3" stroke="#e11d48" strokeWidth={1.5} />
      </g>

      <rect x={358} y={56} width={232} height={238} rx={14} fill="#ffffff" stroke="#cbd5e1" />
      <text x={474} y={90} textAnchor="middle" fontSize={12} fontWeight="800" fill="#0f172a">Protective Architecture</text>
      <text x={376} y={128} fontSize={10} fontWeight="800" fill="#475569">1. Bony Box (Cranium / Skull)</text>
      <text x={376} y={145} fontSize={9.2} fontWeight="600" fill="#64748b">Hard outer dome shields delicate brain</text>
      <text x={376} y={178} fontSize={10} fontWeight="800" fill="#0284c7">2. Fluid-Filled Balloon</text>
      <text x={376} y={195} fontSize={9.2} fontWeight="600" fill="#64748b">Provides extra shock absorption</text>
      <text x={376} y={228} fontSize={10} fontWeight="800" fill="#0f766e">3. Vertebral Column (Backbone)</text>
      <text x={376} y={245} fontSize={9.2} fontWeight="600" fill="#64748b">Hard bony rings encase spinal cord</text>
    </LabCanvas>
  );
}
