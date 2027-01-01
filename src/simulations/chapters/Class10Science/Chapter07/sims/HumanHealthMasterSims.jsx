import { useState } from 'react';
import { LabCanvas, Thermometer } from '../../Chapter01/sims/LabPrimitives';
import { clamp01, lerp } from '../../Chapter01/sims/labMath';
import maleReproductiveImg from '../assets/male_reproductive.webp';
import femaleReproductiveImg from '../assets/female_reproductive.webp';

// =====================================================================
// SIM 22: Growth versus Puberty
// =====================================================================
const CHANGE_CARDS = [
  { id: 'height', label: 'Rapid height & limb growth', kind: 'growth' },
  { id: 'hair', label: 'New hair in armpits & genital area', kind: 'puberty' },
  { id: 'skin', label: 'Oilier skin & occasional pimples', kind: 'puberty' },
  { id: 'voice', label: 'Voice deepening & reproductive maturity', kind: 'puberty' },
];

export function Sim22GrowthVsPuberty({ preset = 'compare', values = {} }) {
  const s = clamp01((values.stage ?? 65) / 100);
  const [sorted, setSorted] = useState({
    height: 'growth',
    hair: null,
    skin: null,
    voice: null,
  });

  if (preset === 'timelines') {
    const individuals = [
      { name: 'Individual A', start: 0.28, span: 0.34, col: '#0f766e', note: 'Earlier gradual start' },
      { name: 'Individual B', start: 0.42, span: 0.36, col: '#0284c7', note: 'Mid-range gradual pace' },
      { name: 'Individual C', start: 0.54, span: 0.36, col: '#7c3aed', note: 'Later gradual start' },
    ];
    return (
      <LabCanvas showBench={false}>
        <g transform="translate(320, 24)">
          <rect x={-250} y={-14} width={500} height={28} rx={14} fill="#f1f5f9" stroke="#cbd5e1" />
          <text x={0} y={4} textAnchor="middle" fontSize={11} fontWeight="800" fill="#0f172a">
            Natural Variation Across Fictional Timelines (No Fixed Age Standard)
          </text>
        </g>

        <rect x={46} y={52} width={548} height={246} rx={14} fill="#ffffff" stroke="#cbd5e1" />
        <text x={320} y={76} textAnchor="middle" fontSize={10} fontWeight="800" fill="#475569">
          Illustrative Developmental Timeline (Marker at {Math.round(s * 100)}%)
        </text>

        {/* Qualitative stage axis */}
        <line x1={164} y1={96} x2={554} y2={96} stroke="#cbd5e1" strokeWidth={2} />
        <text x={164} y={90} fontSize={8} fontWeight="700" fill="#64748b">Childhood</text>
        <text x={358} y={90} textAnchor="middle" fontSize={8} fontWeight="700" fill="#64748b">Adolescence</text>
        <text x={554} y={90} textAnchor="end" fontSize={8} fontWeight="700" fill="#64748b">Adulthood</text>

        {individuals.map((ind, idx) => {
          const y = 122 + idx * 54;
          const barX = 164 + ind.start * 390;
          const barW = ind.span * 390;
          const localProgress = clamp01((s - ind.start) / ind.span);

          return (
            <g key={ind.name}>
              <text x={66} y={y + 14} fontSize={10} fontWeight="800" fill="#0f172a">{ind.name}</text>
              <text x={66} y={y + 28} fontSize={8} fontWeight="600" fill="#64748b">{ind.note}</text>
              <rect x={164} y={y + 6} width={390} height={18} rx={9} fill="#f1f5f9" stroke="#e2e8f0" />
              <rect x={barX} y={y + 6} width={barW} height={18} rx={9} fill={ind.col} opacity={0.22} stroke={ind.col} />
              <rect x={barX} y={y + 6} width={barW * localProgress} height={18} rx={9} fill={ind.col} opacity={0.85} />
              <text x={barX + barW / 2} y={y + 18.5} textAnchor="middle" fontSize={8} fontWeight="800" fill="#0f172a">
                Gradual Puberty Window
              </text>
            </g>
          );
        })}

        {/* Vertical timeline scrubber line */}
        <line x1={164 + s * 390} y1={96} x2={164 + s * 390} y2={274} stroke="#0f766e" strokeWidth={2} strokeDasharray="4 3" />

        <rect x={68} y={280} width={504} height={24} rx={8} fill="#f0fdfa" stroke="#99f6e4" />
        <text x={320} y={296} textAnchor="middle" fontSize={8.6} fontWeight="800" fill="#0f766e">
          Puberty begins gradually &amp; progresses at different natural rates across healthy individuals.
        </text>
      </LabCanvas>
    );
  }

  // General growth vs puberty comparison + interactive card check
  const bodyH = lerp(64, 128, clamp01(s * 1.15));
  const pubertyRate = clamp01((s - 0.35) / 0.55);

  return (
    <LabCanvas showBench={false}>
      <g transform="translate(320, 24)">
        <rect x={-250} y={-14} width={500} height={28} rx={14} fill="#f1f5f9" stroke="#cbd5e1" />
        <text x={0} y={4} textAnchor="middle" fontSize={11} fontWeight="800" fill="#0f172a">
          General Body Growth vs Reproductive Maturation (Puberty)
        </text>
      </g>

      {/* Left: Visual Growth vs Puberty Curves & Silhouette */}
      <rect x={44} y={50} width={274} height={248} rx={14} fill="#ffffff" stroke="#cbd5e1" />
      <text x={181} y={72} textAnchor="middle" fontSize={10.5} fontWeight="800" fill="#0f766e">
        Body Growth vs Tissue Maturation
      </text>

      {/* Neutral schematic silhouette growing */}
      <g transform="translate(106, 224)">
        <line x1={-32} y1={0} x2={32} y2={0} stroke="#cbd5e1" strokeWidth={2} />
        <rect x={-12} y={-bodyH * 0.65} width={24} height={bodyH * 0.65} rx={8} fill="#e0f2fe" stroke="#0284c7" strokeWidth={1.8} />
        <circle cx={0} cy={-bodyH * 0.65 - 14} r={12} fill="#e0f2fe" stroke="#0284c7" strokeWidth={1.8} />
        {/* Reproductive tissue maturation glow */}
        <circle cx={0} cy={-bodyH * 0.22} r={5 + pubertyRate * 6} fill="#0f766e" opacity={0.25 + pubertyRate * 0.65} />
        <text x={0} y={16} textAnchor="middle" fontSize={8.4} fontWeight="800" fill="#0369a1">
          {s < 0.4 ? 'Fast General Growth' : 'Growth Slowing; Puberty Active'}
        </text>
      </g>

      {/* Dual bars */}
      <g transform="translate(176, 98)">
        <text x={0} y={10} fontSize={8.8} fontWeight="800" fill="#0284c7">General Body Growth</text>
        <rect x={0} y={16} width={124} height={14} rx={7} fill="#f1f5f9" stroke="#cbd5e1" />
        <rect x={0} y={16} width={124 * clamp01(s * 1.15)} height={14} rx={7} fill="#0284c7" />

        <text x={0} y={56} fontSize={8.8} fontWeight="800" fill="#0f766e">Puberty Maturation</text>
        <rect x={0} y={62} width={124} height={14} rx={7} fill="#f1f5f9" stroke="#cbd5e1" />
        <rect x={0} y={62} width={124 * pubertyRate} height={14} rx={7} fill="#0f766e" />

        <rect x={0} y={96} width={124} height={58} rx={9} fill="#f8fafc" stroke="#cbd5e1" />
        <text x={62} y={116} textAnchor="middle" fontSize={8.2} fontWeight="800" fill="#334155">
          As general height growth
        </text>
        <text x={62} y={129} textAnchor="middle" fontSize={8.2} fontWeight="800" fill="#334155">
          begins to slow down,
        </text>
        <text x={62} y={142} textAnchor="middle" fontSize={8.2} fontWeight="800" fill="#0f766e">
          reproductive tissues mature.
        </text>
      </g>

      {/* Right: Interactive Change Card Sorter */}
      <rect x={332} y={50} width={264} height={248} rx={14} fill="#ffffff" stroke="#cbd5e1" />
      <text x={464} y={72} textAnchor="middle" fontSize={10.5} fontWeight="800" fill="#0f172a">
        Classify Changes (Tap G or P)
      </text>

      {CHANGE_CARDS.map((card, i) => {
        const y = 84 + i * 50;
        const pick = sorted[card.id];
        const ok = pick === card.kind;
        const wrong = pick && pick !== card.kind;
        return (
          <g key={card.id} transform={`translate(344, ${y})`}>
            <rect
              x={0}
              y={0}
              width={240}
              height={42}
              rx={9}
              fill={ok ? '#f0fdf4' : wrong ? '#fef2f2' : '#f8fafc'}
              stroke={ok ? '#16a34a' : wrong ? '#dc2626' : '#cbd5e1'}
            />
            <text x={10} y={18} fontSize={8.6} fontWeight="800" fill="#0f172a">{card.label}</text>
            <text x={10} y={33} fontSize={7.8} fontWeight="700" fill={ok ? '#15803d' : wrong ? '#dc2626' : '#64748b'}>
              {ok ? (card.kind === 'growth' ? 'General Growth ✓' : 'Puberty Change ✓') : wrong ? 'Re-check category' : 'Choose Growth (G) or Puberty (P)'}
            </text>
            <g onClick={() => setSorted((prev) => ({ ...prev, [card.id]: 'growth' }))} style={{ cursor: 'pointer' }}>
              <rect x={182} y={8} width={24} height={26} rx={6} fill={pick === 'growth' ? '#0284c7' : '#e2e8f0'} />
              <text x={194} y={25} textAnchor="middle" fontSize={9.5} fontWeight="800" fill={pick === 'growth' ? '#ffffff' : '#334155'}>G</text>
            </g>
            <g onClick={() => setSorted((prev) => ({ ...prev, [card.id]: 'puberty' }))} style={{ cursor: 'pointer' }}>
              <rect x={210} y={8} width={24} height={26} rx={6} fill={pick === 'puberty' ? '#0f766e' : '#e2e8f0'} />
              <text x={222} y={25} textAnchor="middle" fontSize={9.5} fontWeight="800" fill={pick === 'puberty' ? '#ffffff' : '#334155'}>P</text>
            </g>
          </g>
        );
      })}
    </LabCanvas>
  );
}

// =====================================================================
// SIM 23: Male Reproductive Anatomy & Sperm Production (Fig. 7.10)
// =====================================================================
const MALE_PARTS = [
  {
    id: 'testis',
    label: 'Testis (in Scrotum)',
    role: 'Produces sperm (germ-cells) & hormone testosterone',
    tx: 135,
    ty: 234,
    col: '#0f766e',
  },
  {
    id: 'scrotum',
    label: 'Scrotum',
    role: 'External pouch providing lower temp for sperm formation',
    tx: 139,
    ty: 253,
    col: '#0284c7',
  },
  {
    id: 'vas',
    label: 'Vas Deferens',
    role: 'Tube carrying sperm upward & looping over urinary bladder',
    tx: 128,
    ty: 135,
    col: '#ca8a04',
  },
  {
    id: 'vesicle',
    label: 'Seminal Vesicle',
    role: 'Adds fluid secretions for sperm nutrition & transport',
    tx: 198,
    ty: 150,
    col: '#16a34a',
  },
  {
    id: 'prostate',
    label: 'Prostate Gland',
    role: 'Secretes fluid joining seminal fluid to form semen',
    tx: 167,
    ty: 171,
    col: '#e11d48',
  },
  {
    id: 'bladder',
    label: 'Urinary Bladder',
    role: 'Stores urine (separate source from testes)',
    tx: 162,
    ty: 133,
    col: '#ea580c',
  },
  {
    id: 'urethra',
    label: 'Urethra',
    role: 'Common passage for both urine & semen',
    tx: 108,
    ty: 210,
    col: '#7c3aed',
  },
];

export function Sim23MaleReproductiveSystem({ preset = 'anatomy' }) {
  const [selected, setSelected] = useState('testis');

  if (preset === 'temp') {
    return (
      <LabCanvas showBench={false}>
        <g transform="translate(320, 24)">
          <rect x={-250} y={-14} width={500} height={28} rx={14} fill="#f1f5f9" stroke="#cbd5e1" />
          <text x={0} y={4} textAnchor="middle" fontSize={11} fontWeight="800" fill="#0f172a">
            Why Testes Lie Outside the Abdominal Cavity (Qualitative Temperature Model)
          </text>
        </g>

        {/* Left: Abdominal Cavity */}
        <rect x={48} y={54} width={256} height={240} rx={14} fill="#fff7ed" stroke="#fdba74" />
        <text x={176} y={78} textAnchor="middle" fontSize={11} fontWeight="800" fill="#9a3412">
          Inside Abdominal Cavity
        </text>
        <Thermometer x={92} y={96} level={0.82} showTicks={false} label="Body Temp" />
        <g transform="translate(216, 174)">
          <ellipse cx={0} cy={0} rx={52} ry={40} fill="#fed7aa" stroke="#ea580c" strokeWidth={2} />
          <text x={0} y={-4} textAnchor="middle" fontSize={9.5} fontWeight="800" fill="#9a3412">Normal Core</text>
          <text x={0} y={10} textAnchor="middle" fontSize={9.5} fontWeight="800" fill="#9a3412">Body Temperature</text>
          <text x={0} y={58} textAnchor="middle" fontSize={8.5} fontWeight="700" fill="#c2410c">
            Too warm for sperm formation
          </text>
        </g>

        {/* Right: Scrotum Outside Cavity */}
        <rect x={336} y={54} width={256} height={240} rx={14} fill="#f0fdfa" stroke="#5eead4" />
        <text x={464} y={78} textAnchor="middle" fontSize={11} fontWeight="800" fill="#0f766e">
          Outside Cavity (Scrotum)
        </text>
        <Thermometer x={380} y={96} level={0.54} showTicks={false} label="Lower Temp" />
        <g transform="translate(504, 174)">
          <path d="M-38,-28 Q-44,34 0,42 Q44,34 38,-28 Z" fill="#ccfbf1" stroke="#0f766e" strokeWidth={2} />
          <ellipse cx={0} cy={8} rx={22} ry={26} fill="#99f6e4" stroke="#0d9488" strokeWidth={1.8} />
          <text x={0} y={12} textAnchor="middle" fontSize={9} fontWeight="800" fill="#0f766e">Testis</text>
          <text x={0} y={58} textAnchor="middle" fontSize={8.5} fontWeight="800" fill="#0f766e">
            Lower temperature supports sperm formation
          </text>
        </g>

        <rect x={68} y={306} width={504} height={28} rx={9} fill="#f8fafc" stroke="#cbd5e1" />
        <text x={320} y={324} textAnchor="middle" fontSize={8.8} fontWeight="700" fill="#334155">
          Sperm formation requires a lower temperature than normal body temperature (qualitative NCERT relationship).
        </text>
      </LabCanvas>
    );
  }

  if (preset === 'pathway') {
    return (
      <LabCanvas showBench={false}>
        <g transform="translate(320, 24)">
          <rect x={-250} y={-14} width={500} height={28} rx={14} fill="#f1f5f9" stroke="#cbd5e1" />
          <text x={0} y={4} textAnchor="middle" fontSize={11} fontWeight="800" fill="#0f172a">
            Sperm Pathway &amp; Distinction: Sperm vs Semen
          </text>
        </g>

        <rect x={44} y={54} width={552} height={244} rx={14} fill="#ffffff" stroke="#cbd5e1" />

        {/* Step boxes across pathway */}
        {[
          { x: 64, t: '1. Testes', s: 'Produce microscopic', s2: 'sperm (germ-cells)', col: '#0f766e', bg: '#f0fdfa' },
          { x: 196, t: '2. Vas Deferens', s: 'Transports sperm', s2: 'toward urethra', col: '#ca8a04', bg: '#fefce8' },
          { x: 328, t: '3. Accessory Glands', s: 'Prostate & seminal', s2: 'vesicles add fluid', col: '#16a34a', bg: '#f0fdf4' },
          { x: 460, t: '4. Urethra', s: 'Common passage', s2: 'for semen & urine', col: '#7c3aed', bg: '#f5f3ff' },
        ].map((st, idx) => (
          <g key={st.t}>
            <rect x={st.x} y={76} width={116} height={74} rx={10} fill={st.bg} stroke={st.col} strokeWidth={1.8} />
            <text x={st.x + 58} y={98} textAnchor="middle" fontSize={9.6} fontWeight="800" fill={st.col}>{st.t}</text>
            <text x={st.x + 58} y={118} textAnchor="middle" fontSize={8.2} fontWeight="700" fill="#334155">{st.s}</text>
            <text x={st.x + 58} y={132} textAnchor="middle" fontSize={8.2} fontWeight="700" fill="#334155">{st.s2}</text>
            {idx < 3 && (
              <path d={`M${st.x + 118},113 L${st.x + 130},113`} stroke="#475569" strokeWidth={2} />
            )}
          </g>
        ))}

        {/* Sperm vs Semen visual zoom comparison */}
        <rect x={64} y={172} width={246} height={108} rx={12} fill="#f8fafc" stroke="#0284c7" strokeWidth={1.6} />
        <text x={187} y={194} textAnchor="middle" fontSize={10} fontWeight="800" fill="#0369a1">
          Sperm (Male Germ-Cell)
        </text>
        <g transform="translate(116, 224)">
          <ellipse cx={0} cy={0} rx={11} ry={7} fill="#0284c7" />
          <path d="M11,0 Q26,-8 40,0 Q54,8 68,0" fill="none" stroke="#0284c7" strokeWidth={2.2} />
        </g>
        <text x={187} y={252} textAnchor="middle" fontSize={8.4} fontWeight="700" fill="#334155">
          Tiny cell carrying genetic material +
        </text>
        <text x={187} y={266} textAnchor="middle" fontSize={8.4} fontWeight="700" fill="#334155">
          long tail to swim toward female germ-cell
        </text>

        <rect x={330} y={172} width={246} height={108} rx={12} fill="#f0fdfa" stroke="#0f766e" strokeWidth={1.6} />
        <text x={453} y={194} textAnchor="middle" fontSize={10} fontWeight="800" fill="#0f766e">
          Semen (Sperm + Gland Fluids)
        </text>
        <ellipse cx={453} cy={224} rx={56} ry={16} fill="#ccfbf1" stroke="#0f766e" strokeWidth={1.4} />
        {[-26, 0, 24].map((dx) => (
          <g key={dx} transform={`translate(${453 + dx}, 224)`}>
            <circle cx={-4} cy={0} r={3.5} fill="#0284c7" />
            <line x1={-1} y1={0} x2={8} y2={0} stroke="#0284c7" strokeWidth={1.4} />
          </g>
        ))}
        <text x={453} y={252} textAnchor="middle" fontSize={8.4} fontWeight="700" fill="#334155">
          Prostate &amp; seminal vesicle fluids provide
        </text>
        <text x={453} y={266} textAnchor="middle" fontSize={8.4} fontWeight="700" fill="#334155">
          nutrition &amp; liquid medium for easier transport
        </text>
      </LabCanvas>
    );
  }

  const active = MALE_PARTS.find((p) => p.id === selected) || MALE_PARTS[0];

  return (
    <LabCanvas showBench={false}>
      <g transform="translate(320, 24)">
        <rect x={-250} y={-14} width={500} height={28} rx={14} fill="#f1f5f9" stroke="#cbd5e1" />
        <text x={0} y={4} textAnchor="middle" fontSize={11} fontWeight="800" fill="#0f172a">
          Fig. 7.10 Human Male Reproductive System (Click Structure to Inspect)
        </text>
      </g>

      <rect x={44} y={50} width={238} height={248} rx={14} fill="#ffffff" stroke="#cbd5e1" />
      <image
        href={maleReproductiveImg}
        x={72}
        y={56}
        width={180}
        height={240}
        preserveAspectRatio="xMidYMid meet"
      />

      {MALE_PARTS.map((part) => {
        const on = part.id === active.id;
        return (
          <g key={part.id} onClick={() => setSelected(part.id)} style={{ cursor: 'pointer' }}>
            {on && <circle cx={part.tx} cy={part.ty} r={13} fill={part.col} opacity={0.22} />}
            <circle cx={part.tx} cy={part.ty} r={on ? 5.8 : 4} fill={part.col} stroke="#ffffff" strokeWidth={1.6} />
          </g>
        );
      })}
      <line x1={active.tx} y1={active.ty} x2={282} y2={114} stroke={active.col} strokeWidth={1.8} strokeDasharray="3 2" />
      <circle cx={282} cy={114} r={3.5} fill={active.col} />

      <rect x={296} y={50} width={300} height={248} rx={14} fill="#ffffff" stroke="#cbd5e1" />
      <text x={446} y={72} textAnchor="middle" fontSize={11} fontWeight="800" fill="#0f766e">
        Clinical Anatomy Explorer
      </text>

      {MALE_PARTS.map((part, i) => {
        const colIdx = i % 2;
        const rowIdx = Math.floor(i / 2);
        const bx = 308 + colIdx * 140;
        const by = 82 + rowIdx * 32;
        const on = part.id === active.id;
        return (
          <g key={part.id} onClick={() => setSelected(part.id)} style={{ cursor: 'pointer' }}>
            <rect x={bx} y={by} width={134} height={26} rx={8} fill={on ? part.col : '#f8fafc'} stroke={on ? part.col : '#cbd5e1'} />
            <circle cx={bx + 12} cy={by + 13} r={3.8} fill={on ? '#ffffff' : part.col} />
            <text x={bx + 21} y={by + 17} fontSize={8.8} fontWeight="800" fill={on ? '#ffffff' : '#1e293b'}>
              {part.label}
            </text>
          </g>
        );
      })}

      <rect x={308} y={216} width={276} height={68} rx={10} fill="#f0fdfa" stroke="#5eead4" />
      <text x={320} y={236} fontSize={9.8} fontWeight="800" fill="#0f766e">{active.label}</text>
      <text x={320} y={255} fontSize={8.8} fontWeight="700" fill="#334155">{active.role}</text>
      <text x={320} y={273} fontSize={7.8} fontWeight="700" fill="#64748b">
        Distinction: Sperm = germ-cell; Semen = sperm + gland secretions.
      </text>
    </LabCanvas>
  );
}

// =====================================================================
// SIM 24: Female Reproductive Anatomy (Fig. 7.11)
// =====================================================================
const FEMALE_PARTS = [
  {
    id: 'ovary',
    label: 'Ovary (Paired)',
    role: 'Contains immature eggs; matures eggs & makes hormones',
    tx: 108,
    ty: 151,
    col: '#ca8a04',
  },
  {
    id: 'oviduct',
    label: 'Oviduct (Fallopian Tube)',
    role: 'Carries egg from ovary to uterus; usual fertilisation site',
    tx: 116,
    ty: 114,
    col: '#0f766e',
  },
  {
    id: 'uterus',
    label: 'Uterus',
    role: 'Elastic muscular bag where embryo implants & develops',
    tx: 180,
    ty: 149,
    col: '#e11d48',
  },
  {
    id: 'cervix',
    label: 'Cervix',
    role: 'Narrowed lower neck of the uterus opening into vagina',
    tx: 180,
    ty: 193,
    col: '#7c3aed',
  },
  {
    id: 'vagina',
    label: 'Vagina',
    role: 'Muscular canal below the cervix',
    tx: 180,
    ty: 224,
    col: '#0284c7',
  },
];

export function Sim24FemaleReproductiveSystem({ preset = 'anatomy' }) {
  const [selected, setSelected] = useState('oviduct');
  const active = FEMALE_PARTS.find((p) => p.id === selected) || FEMALE_PARTS[0];
  const isSites = preset === 'sites';

  return (
    <LabCanvas showBench={false}>
      <g transform="translate(320, 24)">
        <rect x={-250} y={-14} width={500} height={28} rx={14} fill="#f1f5f9" stroke="#cbd5e1" />
        <text x={0} y={4} textAnchor="middle" fontSize={11} fontWeight="800" fill="#0f172a">
          {isSites
            ? 'Distinct Functional Sites: Fertilisation (Oviduct) vs Implantation (Uterus)'
            : 'Fig. 7.11 Human Female Reproductive System (Click Structure)'}
        </text>
      </g>

      <rect x={44} y={50} width={272} height={248} rx={14} fill="#ffffff" stroke="#cbd5e1" />
      <image
        href={femaleReproductiveImg}
        x={52}
        y={76}
        width={256}
        height={192}
        preserveAspectRatio="xMidYMid meet"
      />

      {isSites ? (
        <g>
          {/* Highlight 1: Oviduct (Fertilisation) */}
          <circle cx={116} cy={114} r={18} fill="#0f766e" opacity={0.22} stroke="#0f766e" strokeWidth={2} />
          <text x={116} y={84} textAnchor="middle" fontSize={8.8} fontWeight="800" fill="#0f766e">
            1. Fertilisation (Oviduct)
          </text>
          {/* Highlight 2: Uterus (Implantation) */}
          <circle cx={180} cy={152} r={20} fill="#e11d48" opacity={0.22} stroke="#e11d48" strokeWidth={2} />
          <text x={180} y={282} textAnchor="middle" fontSize={8.8} fontWeight="800" fill="#be123c">
            2. Implantation (Uterine Lining)
          </text>
        </g>
      ) : (
        <>
          {FEMALE_PARTS.map((part) => {
            const on = part.id === active.id;
            return (
              <g key={part.id} onClick={() => setSelected(part.id)} style={{ cursor: 'pointer' }}>
                {on && <circle cx={part.tx} cy={part.ty} r={14} fill={part.col} opacity={0.22} />}
                <circle cx={part.tx} cy={part.ty} r={on ? 6 : 4.2} fill={part.col} stroke="#ffffff" strokeWidth={1.6} />
              </g>
            );
          })}
          <line x1={active.tx} y1={active.ty} x2={316} y2={114} stroke={active.col} strokeWidth={1.8} strokeDasharray="3 2" />
          <circle cx={316} cy={114} r={3.5} fill={active.col} />
        </>
      )}

      {/* Right panel */}
      <rect x={330} y={50} width={266} height={248} rx={14} fill="#ffffff" stroke="#cbd5e1" />
      {isSites ? (
        <g>
          <text x={463} y={78} textAnchor="middle" fontSize={11} fontWeight="800" fill="#0f172a">
            Egg Route &amp; Distinct Sites
          </text>
          <rect x={346} y={96} width={234} height={54} rx={10} fill="#f0fdfa" stroke="#0f766e" strokeWidth={1.6} />
          <text x={358} y={116} fontSize={9.4} fontWeight="800" fill="#0f766e">
            Fertilisation → Oviduct (Fallopian Tube)
          </text>
          <text x={358} y={134} fontSize={8.2} fontWeight="600" fill="#334155">
            Sperm &amp; egg generally fuse here to form zygote.
          </text>

          <rect x={346} y={162} width={234} height={54} rx={10} fill="#fff1f2" stroke="#e11d48" strokeWidth={1.6} />
          <text x={358} y={182} fontSize={9.4} fontWeight="800" fill="#be123c">
            Implantation → Uterus Lining
          </text>
          <text x={358} y={200} fontSize={8.2} fontWeight="600" fill="#334155">
            Dividing embryo attaches to thickened uterine wall.
          </text>

          <rect x={346} y={228} width={234} height={54} rx={10} fill="#f8fafc" stroke="#cbd5e1" />
          <text x={358} y={248} fontSize={9} fontWeight="800" fill="#334155">
            Ovaries: Eggs + Hormones
          </text>
          <text x={358} y={266} fontSize={8} fontWeight="600" fill="#475569">
            Thousands of immature eggs present from birth.
          </text>
        </g>
      ) : (
        <g>
          <text x={463} y={74} textAnchor="middle" fontSize={11} fontWeight="800" fill="#0f766e">
            Clinical Structures (Tap to Highlight)
          </text>
          {FEMALE_PARTS.map((part, i) => {
            const on = part.id === active.id;
            const by = 86 + i * 28;
            return (
              <g key={part.id} onClick={() => setSelected(part.id)} style={{ cursor: 'pointer' }}>
                <rect x={346} y={by} width={234} height={24} rx={7} fill={on ? part.col : '#f8fafc'} stroke={on ? part.col : '#cbd5e1'} />
                <circle cx={360} cy={by + 12} r={3.8} fill={on ? '#ffffff' : part.col} />
                <text x={372} y={by + 16} fontSize={9} fontWeight="800" fill={on ? '#ffffff' : '#1e293b'}>
                  {part.label}
                </text>
              </g>
            );
          })}
          <rect x={346} y={232} width={234} height={54} rx={10} fill="#f0fdfa" stroke="#5eead4" />
          <text x={358} y={250} fontSize={9.2} fontWeight="800" fill="#0f766e">{active.label}</text>
          <text x={358} y={268} fontSize={8.2} fontWeight="700" fill="#334155">{active.role}</text>
        </g>
      )}
    </LabCanvas>
  );
}

// =====================================================================
// SIM 25: Ovulation, Fertilisation & Implantation
// =====================================================================
export function Sim25OvulationImplantation({ preset = 'fertilised', values = {} }) {
  const p = clamp01((values.progress ?? 75) / 100);
  const isFert = preset === 'fertilised';

  // Egg/embryo position along oviduct -> uterus
  let ex;
  let ey;
  if (p < 0.25) {
    const k = p / 0.25;
    ex = lerp(112, 128, k);
    ey = lerp(178, 120, k);
  } else if (p < 0.65) {
    const k = (p - 0.25) / 0.4;
    ex = lerp(128, 224, k);
    ey = lerp(120, 148, k);
  } else {
    const k = (p - 0.65) / 0.35;
    ex = lerp(224, isFert ? 276 : 244, k);
    ey = lerp(148, isFert ? 186 : 202, k);
  }

  const stageLabel = !isFert
    ? p < 0.25
      ? 'Ovulation: Egg released from ovary'
      : 'Unfertilised egg enters oviduct — no zygote formed'
    : p < 0.25
      ? '1. Ovulation: Egg released from ovary into oviduct'
      : p < 0.5
        ? '2. Fertilisation in Oviduct: Gametes fuse → Zygote'
        : p < 0.8
          ? '3. Cell Division: Zygote divides into ball of cells (Embryo)'
          : '4. Implantation: Embryo attaches to thickened uterine lining';

  return (
    <LabCanvas showBench={false}>
      <g transform="translate(320, 24)">
        <rect x={-255} y={-14} width={510} height={28} rx={14} fill="#f1f5f9" stroke="#cbd5e1" />
        <text x={0} y={4} textAnchor="middle" fontSize={10.8} fontWeight="800" fill="#0f172a">
          {stageLabel}
        </text>
      </g>

      {/* Left schematic ovary -> oviduct -> uterus */}
      <rect x={44} y={50} width={316} height={248} rx={14} fill="#ffffff" stroke="#cbd5e1" />

      {/* Schematic uterus + left oviduct + ovary */}
      <path
        d="M110,130 Q112,96 158,104 L214,126 L286,126 Q312,156 296,214 L268,242 L222,242 L202,214 L202,154 L152,130 Q124,126 122,144"
        fill="#ffe4e6"
        stroke="#e11d48"
        strokeWidth={2}
      />
      {/* Thickened spongy uterine lining */}
      <path d="M276,138 Q296,162 284,210 L264,230 L254,222 Q272,188 264,146 Z" fill="#fda4af" opacity={0.8} />
      {/* Ovary */}
      <ellipse cx={112} cy={178} rx={24} ry={18} fill="#fde68a" stroke="#ca8a04" strokeWidth={2} />
      <text x={112} y={210} textAnchor="middle" fontSize={8.5} fontWeight="800" fill="#92400e">Ovary</text>
      <text x={164} y={96} textAnchor="middle" fontSize={8.5} fontWeight="800" fill="#0f766e">Oviduct</text>
      <text x={252} y={260} textAnchor="middle" fontSize={8.5} fontWeight="800" fill="#be123c">Uterus &amp; Lining</text>

      {/* Symbolic sperm meeting egg at fertilisation site in oviduct */}
      {isFert && p >= 0.25 && p < 0.48 && (
        <g transform={`translate(${ex + 16}, ${ey})`}>
          <circle cx={0} cy={0} r={4} fill="#0284c7" />
          <line x1={4} y1={0} x2={16} y2={0} stroke="#0284c7" strokeWidth={1.6} />
        </g>
      )}

      {/* Moving egg / zygote / multi-cell embryo */}
      <g transform={`translate(${ex}, ${ey})`}>
        {isFert && p >= 0.5 ? (
          <g>
            <circle cx={-4} cy={-4} r={5} fill="#0f766e" stroke="#ffffff" strokeWidth={1} />
            <circle cx={4} cy={-4} r={5} fill="#0f766e" stroke="#ffffff" strokeWidth={1} />
            <circle cx={-4} cy={4} r={5} fill="#0f766e" stroke="#ffffff" strokeWidth={1} />
            <circle cx={4} cy={4} r={5} fill="#0f766e" stroke="#ffffff" strokeWidth={1} />
            {p >= 0.72 && <circle cx={0} cy={0} r={5} fill="#14b8a6" stroke="#ffffff" strokeWidth={1} />}
          </g>
        ) : (
          <circle cx={0} cy={0} r={8.5} fill={isFert && p >= 0.38 ? '#0f766e' : '#f59e0b'} stroke="#ffffff" strokeWidth={1.6} />
        )}
      </g>

      {/* Right zoom inset & sequence */}
      <rect x={374} y={50} width={222} height={248} rx={14} fill="#ffffff" stroke="#cbd5e1" />
      <text x={485} y={76} textAnchor="middle" fontSize={10.5} fontWeight="800" fill="#0f766e">
        Cellular Zoom Stage
      </text>

      <circle cx={485} cy={136} r={42} fill="#f0fdfa" stroke="#0f766e" strokeWidth={2} />
      {!isFert ? (
        <>
          <circle cx={485} cy={136} r={16} fill="#fde68a" stroke="#ca8a04" strokeWidth={2} />
          <text x={485} y={196} textAnchor="middle" fontSize={9.2} fontWeight="800" fill="#92400e">
            Unfertilised Egg
          </text>
          <text x={485} y={214} textAnchor="middle" fontSize={8} fontWeight="600" fill="#475569">
            No gamete fusion → no zygote
          </text>
        </>
      ) : p < 0.35 ? (
        <>
          <circle cx={485} cy={136} r={16} fill="#fde68a" stroke="#ca8a04" strokeWidth={2} />
          <text x={485} y={196} textAnchor="middle" fontSize={9.2} fontWeight="800" fill="#92400e">
            Single Egg (Gamete)
          </text>
          <text x={485} y={214} textAnchor="middle" fontSize={8} fontWeight="600" fill="#475569">
            Enters oviduct from ovary
          </text>
        </>
      ) : p < 0.55 ? (
        <>
          <circle cx={485} cy={136} r={18} fill="#0f766e" stroke="#115e59" strokeWidth={2} />
          <text x={485} y={196} textAnchor="middle" fontSize={9.2} fontWeight="800" fill="#0f766e">
            Zygote (Fertilised Egg)
          </text>
          <text x={485} y={214} textAnchor="middle" fontSize={8} fontWeight="600" fill="#475569">
            Formed in oviduct by fusion
          </text>
        </>
      ) : (
        <>
          {[-10, 10].map((dx) =>
            [-10, 10].map((dy) => (
              <circle key={`${dx}_${dy}`} cx={485 + dx} cy={136 + dy} r={9} fill="#14b8a6" stroke="#0f766e" strokeWidth={1.5} />
            )),
          )}
          <circle cx={485} cy={136} r={9} fill="#0f766e" />
          <text x={485} y={196} textAnchor="middle" fontSize={9.2} fontWeight="800" fill="#0f766e">
            {p >= 0.8 ? 'Implanted Embryo' : 'Dividing Embryo'}
          </text>
          <text x={485} y={214} textAnchor="middle" fontSize={8} fontWeight="600" fill="#475569">
            {p >= 0.8 ? 'Attaches to uterine lining' : 'Ball of cells moving to uterus'}
          </text>
        </>
      )}

      <rect x={390} y={232} width={190} height={52} rx={9} fill="#f8fafc" stroke="#cbd5e1" />
      <text x={485} y={252} textAnchor="middle" fontSize={7.8} fontWeight="700" fill="#475569">
        Cycle timing varies naturally; either
      </text>
      <text x={485} y={266} textAnchor="middle" fontSize={7.8} fontWeight="700" fill="#475569">
        ovary may release an egg.
      </text>
    </LabCanvas>
  );
}

// =====================================================================
// SIM 26: Placenta Exchange Model (Non-Mixing Bloodstreams)
// =====================================================================
export function Sim26PlacentaExchange({ preset = 'exchange', values = {} }) {
  const f = clamp01((values.flow ?? 70) / 100);
  const isBarrier = preset === 'barrier';

  return (
    <LabCanvas showBench={false}>
      <g transform="translate(320, 24)">
        <rect x={-255} y={-14} width={510} height={28} rx={14} fill="#f1f5f9" stroke="#cbd5e1" />
        <text x={0} y={4} textAnchor="middle" fontSize={11} fontWeight="800" fill="#0f172a">
          {isBarrier
            ? 'Placental Villi Zoom: Separate Bloodstreams (NO Free Mixing)'
            : 'Placenta Exchange: O₂ & Glucose to Embryo · Wastes to Mother'}
        </text>
      </g>

      <rect x={44} y={50} width={552} height={248} rx={14} fill="#ffffff" stroke="#cbd5e1" />

      {/* Left compartment: Maternal blood spaces */}
      <rect x={62} y={70} width={174} height={208} rx={12} fill="#ffe4e6" stroke="#e11d48" strokeWidth={2} />
      <text x={149} y={94} textAnchor="middle" fontSize={10.5} fontWeight="800" fill="#9f1239">
        Mother&apos;s Blood Spaces
      </text>
      <text x={149} y={110} textAnchor="middle" fontSize={8.2} fontWeight="700" fill="#be123c">
        (Rich in Glucose &amp; O₂)
      </text>

      {/* Center: Finger-like Placental Villi (Large Exchange Surface) */}
      <g transform="translate(236, 98)">
        {[18, 68, 118].map((vy) => (
          <g key={vy}>
            <path
              d={`M168,${vy} Q80,${vy - 12} 14,${vy + 14} Q80,${vy + 38} 168,${vy + 24}`}
              fill="#f0fdfa"
              stroke="#0f766e"
              strokeWidth={2.4}
            />
            {/* Foetal capillary loop inside each villus — clearly enclosed */}
            <path
              d={`M164,${vy + 8} Q88,${vy} 32,${vy + 14} Q88,${vy + 26} 164,${vy + 18}`}
              fill="none"
              stroke="#0284c7"
              strokeWidth={3}
            />
          </g>
        ))}
        <text x={84} y={170} textAnchor="middle" fontSize={8.6} fontWeight="800" fill="#0f766e">
          Villi = Large Surface Area
        </text>
      </g>

      {/* Right compartment: Embryo / Foetal circulation */}
      <rect x={404} y={70} width={174} height={208} rx={12} fill="#e0f2fe" stroke="#0284c7" strokeWidth={2} />
      <text x={491} y={94} textAnchor="middle" fontSize={10.5} fontWeight="800" fill="#0369a1">
        Embryo / Foetal Vessels
      </text>
      <text x={491} y={110} textAnchor="middle" fontSize={8.2} fontWeight="700" fill="#0284c7">
        (Via Umbilical Cord)
      </text>

      {/* Animated Glucose & O2 particles Mother -> Embryo */}
      {[124, 174].map((py, i) => {
        const mx = lerp(136, 466, f);
        return (
          <g key={`nut_${py}`}>
            <circle cx={mx} cy={py + (i === 0 ? -4 : 6)} r={5.5} fill={i === 0 ? '#f59e0b' : '#16a34a'} stroke="#ffffff" strokeWidth={1.2} />
            <text x={mx} y={py + (i === 0 ? -13 : 21)} textAnchor="middle" fontSize={7.8} fontWeight="800" fill={i === 0 ? '#b45309' : '#15803d'}>
              {i === 0 ? 'Glucose →' : 'O₂ →'}
            </text>
          </g>
        );
      })}

      {/* Animated Waste particles Embryo -> Mother */}
      <g>
        {(() => {
          const wx = lerp(466, 136, f);
          return (
            <>
              <circle cx={wx} cy={224} r={5.5} fill="#64748b" stroke="#ffffff" strokeWidth={1.2} />
              <text x={wx} y={240} textAnchor="middle" fontSize={7.8} fontWeight="800" fill="#475569">
                ← Wastes
              </text>
            </>
          );
        })()}
      </g>

      {/* Barrier highlight callout */}
      <rect x={78} y={304} width={484} height={32} rx={10} fill={isBarrier ? '#fef2f2' : '#f0fdfa'} stroke={isBarrier ? '#fca5a5' : '#5eead4'} />
      <text x={320} y={324} textAnchor="middle" fontSize={9} fontWeight="800" fill={isBarrier ? '#991b1b' : '#0f766e'}>
        {isBarrier
          ? 'Maternal & foetal blood vessels stay SEPARATE across the villus barrier (only dissolved molecules exchange).'
          : 'Disc-like placenta embeds in uterine wall; villi maximise transfer of nutrients, O₂ & wastes.'}
      </text>
    </LabCanvas>
  );
}

// =====================================================================
// SIM 27: Embryo to Foetus & Birth Timeline (~9 Months)
// =====================================================================
export function Sim27EmbryoFoetusBirth({ preset = 'development', values = {} }) {
  const p = clamp01((values.progress ?? 70) / 100);
  const isBirth = preset === 'birth';

  const stageIdx = p < 0.28 ? 0 : p < 0.6 ? 1 : p < 0.85 ? 2 : 3;
  const stages = [
    { name: 'Early Embryo', sub: 'Implanted cell cluster' },
    { name: 'Developing Embryo', sub: 'Body plan forming' },
    { name: 'Foetus', sub: 'Recognisable organs' },
    { name: 'Full-Term (~9 mo)', sub: 'Ready for birth' },
  ];

  const squeeze = isBirth ? Math.sin(p * Math.PI * 6) * 8 : 0;

  return (
    <LabCanvas showBench={false}>
      <g transform="translate(320, 24)">
        <rect x={-250} y={-14} width={500} height={28} rx={14} fill="#f1f5f9" stroke="#cbd5e1" />
        <text x={0} y={4} textAnchor="middle" fontSize={11} fontWeight="800" fill="#0f172a">
          {isBirth
            ? 'Birth Mechanism: Rhythmic Contractions of Uterine Muscles'
            : 'Development Inside Uterus (~9 Months): Embryo → Foetus'}
        </text>
      </g>

      {/* Left: Non-graphic clinical uterus schematic */}
      <rect x={44} y={50} width={286} height={248} rx={14} fill="#ffffff" stroke="#cbd5e1" />

      <g transform="translate(187, 174)">
        {/* Muscular uterine wall */}
        <path
          d={`M${-76 + squeeze},-68 Q0,-98 ${76 - squeeze},-68 Q${92 - squeeze},24 ${26 - squeeze * 0.4},74 L22,102 L-22,102 L${-26 + squeeze * 0.4},74 Q${-92 + squeeze},24 ${-76 + squeeze},-68 Z`}
          fill="#ffe4e6"
          stroke="#e11d48"
          strokeWidth={isBirth ? 4.5 : 2.5}
        />
        {/* Inner amniotic sac */}
        <ellipse cx={0} cy={-4} rx={58 - Math.abs(squeeze) * 0.4} ry={58} fill="#e0f2fe" stroke="#38bdf8" strokeWidth={1.6} />

        {/* Placenta pad + umbilical cord */}
        <ellipse cx={-38} cy={-38} rx={16} ry={9} fill="#be123c" transform="rotate(-35, -38, -38)" />
        <path d="M-32,-32 Q-14,-16 -4,-4" fill="none" stroke="#0f766e" strokeWidth={2.5} />

        {/* Schematic developing embryo / foetus */}
        {(() => {
          const sc = isBirth ? 1 : lerp(0.35, 1, p);
          const dy = isBirth ? lerp(0, 56, p) : 0;
          return (
            <g transform={`translate(4, ${dy}) scale(${sc})`}>
              <circle cx={0} cy={-16} r={14} fill="#fed7aa" stroke="#c2410c" strokeWidth={1.6} />
              <ellipse cx={2} cy={12} rx={14} ry={20} fill="#fed7aa" stroke="#c2410c" strokeWidth={1.6} />
            </g>
          );
        })()}

        {/* Contraction arrows in birth preset */}
        {isBirth && (
          <g>
            <path d="M-96,-10 L-76,-10" stroke="#be123c" strokeWidth={3} />
            <polygon points="-78,-15 -68,-10 -78,-5" fill="#be123c" />
            <path d="M96,-10 L76,-10" stroke="#be123c" strokeWidth={3} />
            <polygon points="78,-15 68,-10 78,-5" fill="#be123c" />
            <path d="M0,78 L0,104" stroke="#0f766e" strokeWidth={3} />
            <polygon points="-5,100 0,110 5,100" fill="#0f766e" />
          </g>
        )}
      </g>

      {/* Right timeline & explanation */}
      <rect x={344} y={50} width={252} height={248} rx={14} fill="#ffffff" stroke="#cbd5e1" />
      <text x={470} y={76} textAnchor="middle" fontSize={10.8} fontWeight="800" fill="#0f766e">
        {isBirth ? 'Birth Contraction Model' : 'Broad Developmental Stages (~9 Months)'}
      </text>

      {stages.map((st, idx) => {
        const active = !isBirth ? idx === stageIdx : idx === 3;
        return (
          <g key={st.name} transform={`translate(360, ${92 + idx * 42})`}>
            <rect
              x={0}
              y={0}
              width={220}
              height={34}
              rx={8}
              fill={active ? '#f0fdfa' : '#f8fafc'}
              stroke={active ? '#0f766e' : '#e2e8f0'}
              strokeWidth={active ? 1.8 : 1}
            />
            <text x={12} y={15} fontSize={9.2} fontWeight="800" fill={active ? '#0f766e' : '#475569'}>
              {st.name}
            </text>
            <text x={12} y={28} fontSize={8} fontWeight="600" fill="#64748b">
              {st.sub}
            </text>
          </g>
        );
      })}

      <rect x={360} y={262} width={220} height={26} rx={7} fill="#fff1f2" stroke="#fda4af" />
      <text x={470} y={279} textAnchor="middle" fontSize={8} fontWeight="800" fill="#9f1239">
        {isBirth ? 'Rhythmic uterine muscle contractions push baby out' : 'Placenta supplies nutrition throughout (~9 mo)'}
      </text>
    </LabCanvas>
  );
}

// =====================================================================
// SIM 28: Menstruation & Uterine Lining
// =====================================================================
export function Sim28MenstruationCycle({ preset = 'no_fert', values = {} }) {
  const c = clamp01((values.cycle ?? 75) / 100);
  const isImplanted = preset === 'implanted';

  // Lining thickness across qualitative cycle phases
  let liningThick;
  if (isImplanted) {
    liningThick = lerp(8, 30, clamp01(c * 1.4));
  } else if (c < 0.65) {
    liningThick = lerp(8, 28, c / 0.65);
  } else {
    liningThick = lerp(28, 7, (c - 0.65) / 0.35);
  }

  const shedding = !isImplanted && c >= 0.65;
  const phaseTitle = isImplanted
    ? c < 0.45
      ? 'Lining Thickens with Rich Blood Supply'
      : 'Embryo Implanted → Thick Lining Retained'
    : c < 0.4
      ? 'Uterine Lining Thickens for Potential Embryo'
      : c < 0.65
        ? 'Egg Not Fertilised → Lining No Longer Needed'
        : 'Menstruation: Lining Breaks Down & Exits as Blood & Mucus';

  return (
    <LabCanvas showBench={false}>
      <g transform="translate(320, 24)">
        <rect x={-255} y={-14} width={510} height={28} rx={14} fill="#f1f5f9" stroke="#cbd5e1" />
        <text x={0} y={4} textAnchor="middle" fontSize={10.8} fontWeight="800" fill="#0f172a">
          {phaseTitle}
        </text>
      </g>

      {/* Left: Dynamic Uterus Lining Cross-Section */}
      <rect x={44} y={50} width={286} height={248} rx={14} fill="#ffffff" stroke="#cbd5e1" />
      <g transform="translate(187, 168)">
        {/* Outer muscular uterus */}
        <path d="M-74,-66 Q0,-92 74,-66 L44,54 L18,96 L-18,96 L-44,54 Z" fill="#ffe4e6" stroke="#e11d48" strokeWidth={2.2} />
        {/* Dynamic inner spongy lining */}
        <path
          d={`M${-44 + (28 - liningThick) * 0.4},-46 Q0,-64 ${44 - (28 - liningThick) * 0.4},-46 L${26 - (28 - liningThick) * 0.2},42 L0,52 L${-26 + (28 - liningThick) * 0.2},42 Z`}
          fill="#fb7185"
          stroke="#be123c"
          strokeWidth={1.6}
          opacity={0.78}
        />
        {/* Inner cavity */}
        <path d="M-18,-26 Q0,-34 18,-26 L8,34 L-8,34 Z" fill="#ffffff" opacity={0.85} />

        {/* Implanted embryo OR unfertilised egg / shedding */}
        {isImplanted && c >= 0.45 && (
          <circle cx={14} cy={-4} r={8} fill="#0f766e" stroke="#ffffff" strokeWidth={1.5} />
        )}
        {!isImplanted && c >= 0.35 && c < 0.65 && (
          <circle cx={0} cy={-10} r={5} fill="#f59e0b" />
        )}
        {shedding && (
          <g>
            {[-4, 2, -1].map((dx, i) => (
              <circle
                key={i}
                cx={dx}
                cy={lerp(36, 94, ((c - 0.65) / 0.35 + i * 0.2) % 1)}
                r={3.8}
                fill="#dc2626"
              />
            ))}
          </g>
        )}
      </g>
      <text x={187} y={286} textAnchor="middle" fontSize={8.8} fontWeight="800" fill="#be123c">
        Lining Thickness: {Math.round((liningThick / 30) * 100)}%
      </text>

      {/* Right: Branching Cycle Model & Guardrail Note */}
      <rect x={344} y={50} width={252} height={248} rx={14} fill="#ffffff" stroke="#cbd5e1" />
      <text x={470} y={76} textAnchor="middle" fontSize={10.8} fontWeight="800" fill="#0f766e">
        Why Menstruation Occurs
      </text>

      <rect x={360} y={94} width={220} height={44} rx={9} fill="#fff1f2" stroke="#fda4af" />
      <text x={470} y={112} textAnchor="middle" fontSize={8.8} fontWeight="800" fill="#9f1239">
        1. Lining thickens each cycle
      </text>
      <text x={470} y={128} textAnchor="middle" fontSize={7.8} fontWeight="600" fill="#475569">
        Spongy blood-rich tissue prepares for embryo
      </text>

      <rect x={360} y={148} width={220} height={58} rx={9} fill={shedding ? '#fef2f2' : '#f0fdfa'} stroke={shedding ? '#dc2626' : '#0f766e'} />
      <text x={470} y={168} textAnchor="middle" fontSize={8.8} fontWeight="800" fill={shedding ? '#991b1b' : '#0f766e'}>
        {isImplanted ? '2. Pregnancy Branch (Implanted)' : '2. No Fertilisation Branch'}
      </text>
      <text x={470} y={184} textAnchor="middle" fontSize={7.8} fontWeight="600" fill="#334155">
        {isImplanted
          ? 'Lining stays intact to nourish embryo.'
          : 'Lining slowly breaks & exits via vagina'}
      </text>
      <text x={470} y={197} textAnchor="middle" fontSize={7.8} fontWeight="600" fill="#334155">
        {isImplanted ? 'Menstruation pauses during pregnancy.' : 'as blood and mucus for a few days.'}
      </text>

      <rect x={360} y={218} width={220} height={64} rx={9} fill="#f8fafc" stroke="#cbd5e1" />
      <text x={470} y={238} textAnchor="middle" fontSize={8.2} fontWeight="800" fill="#334155">
        Illustrative Variable Cycle
      </text>
      <text x={470} y={254} textAnchor="middle" fontSize={7.6} fontWeight="600" fill="#475569">
        Occurs roughly once a month; exact timing
      </text>
      <text x={470} y={268} textAnchor="middle" fontSize={7.6} fontWeight="600" fill="#475569">
        and duration vary naturally across individuals.
      </text>
    </LabCanvas>
  );
}

// =====================================================================
// SIM 29: Reproductive Readiness & Social Equity
// =====================================================================
const READINESS_SCENARIOS = [
  {
    id: 'peer',
    title: 'Scenario 1: Peer Pressure',
    prompt: 'Friends tease a student to make choices they do not feel ready for.',
    choiceA: { label: 'Set a clear boundary / seek trusted adult advice', ok: true, msg: 'Healthy! Respecting boundaries & seeking support protects wellbeing.' },
    choiceB: { label: 'Give in to pressure just to fit in', ok: false, msg: 'Pressured decisions ignore personal emotional & mental readiness.' },
  },
  {
    id: 'body',
    title: 'Scenario 2: Physical vs Life Readiness',
    prompt: 'Physical puberty signs appear during early adolescence.',
    choiceA: { label: 'Recognise body maturity ≠ parenting readiness', ok: true, msg: 'Accurate! Emotional, mental & social readiness develop over time.' },
    choiceB: { label: 'Assume physical signs mean full adult readiness', ok: false, msg: 'Physical maturation alone does not prepare someone for parenting.' },
  },
];

export function Sim29ReadinessSocialEquity({ preset = 'readiness' }) {
  const [scenIdx, setScenIdx] = useState(0);
  const [picked, setPicked] = useState(null);
  const [ratioBalanced, setRatioBalanced] = useState(true);

  if (preset === 'sex_ratio') {
    const tilt = ratioBalanced ? 0 : -14;
    return (
      <LabCanvas showBench={false}>
        <g transform="translate(320, 24)">
          <rect x={-255} y={-14} width={510} height={28} rx={14} fill="#f1f5f9" stroke="#cbd5e1" />
          <text x={0} y={4} textAnchor="middle" fontSize={11} fontWeight="800" fill="#0f172a">
            Social Equity &amp; Maintaining a Healthy Female–Male Sex Ratio
          </text>
        </g>

        <rect x={44} y={50} width={552} height={248} rx={14} fill="#ffffff" stroke="#cbd5e1" />

        {/* Toggle community model */}
        <g onClick={() => setRatioBalanced(false)} style={{ cursor: 'pointer' }}>
          <rect x={116} y={66} width={196} height={28} rx={8} fill={!ratioBalanced ? '#dc2626' : '#f1f5f9'} stroke={!ratioBalanced ? '#dc2626' : '#cbd5e1'} />
          <text x={214} y={84} textAnchor="middle" fontSize={9.2} fontWeight="800" fill={!ratioBalanced ? '#ffffff' : '#334155'}>
            Biased Sex-Selective Practice
          </text>
        </g>
        <g onClick={() => setRatioBalanced(true)} style={{ cursor: 'pointer' }}>
          <rect x={328} y={66} width={196} height={28} rx={8} fill={ratioBalanced ? '#0f766e' : '#f1f5f9'} stroke={ratioBalanced ? '#0f766e' : '#cbd5e1'} />
          <text x={426} y={84} textAnchor="middle" fontSize={9.2} fontWeight="800" fill={ratioBalanced ? '#ffffff' : '#334155'}>
            Equitable Non-Discriminatory Society
          </text>
        </g>

        {/* Visual balance scale */}
        <g transform="translate(320, 178)">
          <polygon points="-16,58 16,58 0,10" fill="#64748b" />
          <g transform={`rotate(${tilt})`}>
            <line x1={-124} y1={0} x2={124} y2={0} stroke="#334155" strokeWidth={4} strokeLinecap="round" />
            <rect x={-156} y={6} width={96} height={42} rx={10} fill="#e0f2fe" stroke="#0284c7" strokeWidth={1.8} />
            <text x={-108} y={24} textAnchor="middle" fontSize={9.4} fontWeight="800" fill="#0369a1">Male Children</text>
            <text x={-108} y={39} textAnchor="middle" fontSize={8.4} fontWeight="700" fill="#334155">Equal Value</text>

            <rect x={60} y={6} width={96} height={42} rx={10} fill={ratioBalanced ? '#f0fdfa' : '#fef2f2'} stroke={ratioBalanced ? '#0f766e' : '#dc2626'} strokeWidth={1.8} />
            <text x={108} y={24} textAnchor="middle" fontSize={9.4} fontWeight="800" fill={ratioBalanced ? '#0f766e' : '#991b1b'}>Female Children</text>
            <text x={108} y={39} textAnchor="middle" fontSize={8.4} fontWeight="700" fill="#334155">
              {ratioBalanced ? 'Balanced Ratio' : 'Skewed / Reduced'}
            </text>
          </g>
        </g>

        <rect x={76} y={248} width={488} height={38} rx={10} fill={ratioBalanced ? '#f0fdfa' : '#fef2f2'} stroke={ratioBalanced ? '#5eead4' : '#fca5a5'} />
        <text x={320} y={271} textAnchor="middle" fontSize={8.8} fontWeight="800" fill={ratioBalanced ? '#0f766e' : '#991b1b'}>
          {ratioBalanced
            ? 'Equal respect & opportunity support a healthy, balanced female–male sex ratio.'
            : 'Sex-selective discrimination harms families and creates serious social imbalance.'}
        </text>
      </LabCanvas>
    );
  }

  const scen = READINESS_SCENARIOS[scenIdx];

  return (
    <LabCanvas showBench={false}>
      <g transform="translate(320, 24)">
        <rect x={-250} y={-14} width={500} height={28} rx={14} fill="#f1f5f9" stroke="#cbd5e1" />
        <text x={0} y={4} textAnchor="middle" fontSize={11} fontWeight="800" fill="#0f172a">
          Fictional Readiness Scenarios: Physical Maturity vs Informed Readiness
        </text>
      </g>

      <rect x={44} y={50} width={552} height={248} rx={14} fill="#ffffff" stroke="#cbd5e1" />

      {/* Scenario switch buttons */}
      {READINESS_SCENARIOS.map((sc, i) => (
        <g
          key={sc.id}
          onClick={() => {
            setScenIdx(i);
            setPicked(null);
          }}
          style={{ cursor: 'pointer' }}
        >
          <rect x={68 + i * 256} y={66} width={240} height={28} rx={8} fill={scenIdx === i ? '#0f766e' : '#f1f5f9'} stroke={scenIdx === i ? '#0f766e' : '#cbd5e1'} />
          <text x={188 + i * 256} y={84} textAnchor="middle" fontSize={9.4} fontWeight="800" fill={scenIdx === i ? '#ffffff' : '#334155'}>
            {sc.title}
          </text>
        </g>
      ))}

      <rect x={68} y={108} width={504} height={42} rx={10} fill="#f8fafc" stroke="#cbd5e1" />
      <text x={320} y={133} textAnchor="middle" fontSize={9.6} fontWeight="800" fill="#0f172a">
        {scen.prompt}
      </text>

      {[
        { key: 'A', data: scen.choiceA, y: 164 },
        { key: 'B', data: scen.choiceB, y: 208 },
      ].map((opt) => {
        const active = picked === opt.key;
        const fill = active ? (opt.data.ok ? '#f0fdf4' : '#fef2f2') : '#ffffff';
        const stroke = active ? (opt.data.ok ? '#16a34a' : '#dc2626') : '#cbd5e1';
        return (
          <g key={opt.key} onClick={() => setPicked(opt.key)} style={{ cursor: 'pointer' }}>
            <rect x={68} y={opt.y} width={504} height={36} rx={9} fill={fill} stroke={stroke} strokeWidth={1.8} />
            <text x={86} y={opt.y + 22} fontSize={9.2} fontWeight="800" fill="#1e293b">
              {opt.key}. {opt.data.label}
            </text>
          </g>
        );
      })}

      <rect x={68} y={254} width={504} height={32} rx={9} fill="#f0fdfa" stroke="#5eead4" />
      <text x={320} y={274} textAnchor="middle" fontSize={8.8} fontWeight="800" fill="#0f766e">
        {picked === 'A' ? scen.choiceA.msg : picked === 'B' ? scen.choiceB.msg : 'Select response A or B to inspect reasoning.'}
      </text>
    </LabCanvas>
  );
}

// =====================================================================
// SIM 30: Contraception & STI Prevention Explorer
// =====================================================================
export function Sim30ContraceptionSti({ preset = 'barrier' }) {
  if (preset === 'sti') {
    return (
      <LabCanvas showBench={false}>
        <g transform="translate(320, 24)">
          <rect x={-255} y={-14} width={510} height={28} rx={14} fill="#f1f5f9" stroke="#cbd5e1" />
          <text x={0} y={4} textAnchor="middle" fontSize={11} fontWeight="800" fill="#0f172a">
            Sexually Transmitted Infections (STIs) &amp; Prevention Matrix
          </text>
        </g>

        {/* Bacterial vs Viral STI cards */}
        <rect x={44} y={50} width={268} height={116} rx={12} fill="#fff7ed" stroke="#fb923c" />
        <text x={178} y={74} textAnchor="middle" fontSize={10.5} fontWeight="800" fill="#9a3412">
          Bacterial STIs
        </text>
        <text x={178} y={98} textAnchor="middle" fontSize={9.6} fontWeight="800" fill="#0f172a">
          • Gonorrhoea · • Syphilis
        </text>
        <text x={178} y={122} textAnchor="middle" fontSize={8.2} fontWeight="600" fill="#475569">
          Caused by bacteria transmitted during
        </text>
        <text x={178} y={136} textAnchor="middle" fontSize={8.2} fontWeight="600" fill="#475569">
          unprotected sexual contact
        </text>

        <rect x={328} y={50} width={268} height={116} rx={12} fill="#f5f3ff" stroke="#a78bfa" />
        <text x={462} y={74} textAnchor="middle" fontSize={10.5} fontWeight="800" fill="#5b21b6">
          Viral STIs
        </text>
        <text x={462} y={98} textAnchor="middle" fontSize={9.6} fontWeight="800" fill="#0f172a">
          • Warts · • HIV-AIDS
        </text>
        <text x={462} y={122} textAnchor="middle" fontSize={8.2} fontWeight="600" fill="#475569">
          Caused by viruses; mechanical barriers help
        </text>
        <text x={462} y={136} textAnchor="middle" fontSize={8.2} fontWeight="600" fill="#475569">
          reduce transmission risk (not 100% guarantee)
        </text>

        {/* Protection comparison table */}
        <rect x={44} y={178} width={552} height={122} rx={12} fill="#ffffff" stroke="#cbd5e1" />
        <text x={320} y={200} textAnchor="middle" fontSize={10} fontWeight="800" fill="#0f766e">
          Pregnancy Prevention vs STI Risk Reduction by Category
        </text>
        {[
          { name: 'Barrier (Condom)', preg: 'Blocks sperm meeting egg', sti: 'Reduces many STI risks', col: '#0f766e' },
          { name: 'Hormonal Pills', preg: 'Alters hormone release of egg', sti: 'Does NOT protect vs STIs', col: '#ca8a04' },
          { name: 'Intrauterine (Loop/Cu-T)', preg: 'Placed in uterus to prevent pregnancy', sti: 'Does NOT protect vs STIs', col: '#0284c7' },
          { name: 'Surgical Block', preg: 'Blocks vas deferens / oviducts', sti: 'Does NOT protect vs STIs', col: '#7c3aed' },
        ].map((row, idx) => (
          <g key={row.name} transform={`translate(62, ${210 + idx * 21})`}>
            <text x={0} y={13} fontSize={8.4} fontWeight="800" fill={row.col}>{row.name}</text>
            <text x={156} y={13} fontSize={8.2} fontWeight="700" fill="#334155">{row.preg}</text>
            <text x={372} y={13} fontSize={8.2} fontWeight="800" fill={idx === 0 ? '#0f766e' : '#b45309'}>
              {row.sti}
            </text>
          </g>
        ))}
      </LabCanvas>
    );
  }

  const info = {
    barrier: {
      title: 'Mechanical Barrier (e.g. Condom)',
      mech: 'Creates a physical barrier so sperm does not reach egg.',
      sti: 'Also helps reduce risk of many fluid-borne STIs (not all).',
      note: 'Does not alter hormonal balance; no surgical procedure.',
      col: '#0f766e',
      blockedStep: 'barrier',
    },
    hormonal: {
      title: 'Hormonal Method (Oral Pills)',
      mech: 'Changes body hormonal balance so eggs are not released.',
      sti: 'Provides NO protection against STIs.',
      note: 'May cause side effects by altering hormonal balance.',
      col: '#ca8a04',
      blockedStep: 'egg',
    },
    iud: {
      title: 'Intrauterine Device (Loop / Copper-T)',
      mech: 'Placed inside the uterus to help prevent pregnancy.',
      sti: 'Provides NO protection against STIs.',
      note: 'May cause side effects due to irritation of the uterus.',
      col: '#0284c7',
      blockedStep: 'uterus',
    },
    surgical: {
      title: 'Surgical Method (Vas Deferens / Fallopian Tube)',
      mech: 'Blocks sperm path (vas deferens) or egg path (fallopian tube).',
      sti: 'Provides NO protection against STIs.',
      note: 'Long-term method; surgery carries minor procedural risks if unsafe.',
      col: '#7c3aed',
      blockedStep: 'tube',
    },
  }[preset] || {
    title: 'Mechanical Barrier',
    mech: 'Physical barrier prevents gametes meeting.',
    sti: 'Reduces STI transmission risk.',
    note: 'Conceptual qualitative comparison.',
    col: '#0f766e',
    blockedStep: 'barrier',
  };

  return (
    <LabCanvas showBench={false}>
      <g transform="translate(320, 24)">
        <rect x={-250} y={-14} width={500} height={28} rx={14} fill="#f1f5f9" stroke="#cbd5e1" />
        <text x={0} y={4} textAnchor="middle" fontSize={11} fontWeight="800" fill="#0f172a">
          Contraceptive Category: {info.title}
        </text>
      </g>

      {/* Abstract conceptual pathway diagram */}
      <rect x={44} y={50} width={552} height={248} rx={14} fill="#ffffff" stroke="#cbd5e1" />

      <g transform="translate(74, 114)">
        {/* Egg source -> Meeting Zone -> Uterus */}
        <rect x={0} y={0} width={116} height={54} rx={10} fill="#fefce8" stroke="#ca8a04" strokeWidth={1.8} />
        <text x={58} y={24} textAnchor="middle" fontSize={9.4} fontWeight="800" fill="#92400e">Egg Release</text>
        <text x={58} y={40} textAnchor="middle" fontSize={8} fontWeight="700" fill="#475569">
          {info.blockedStep === 'egg' ? 'Prevented by hormones' : 'Normal ovulation'}
        </text>

        <line x1={116} y1={27} x2={182} y2={27} stroke="#64748b" strokeWidth={2.5} />
        {info.blockedStep === 'tube' && (
          <rect x={142} y={13} width={12} height={28} rx={3} fill="#7c3aed" />
        )}

        <rect x={182} y={0} width={128} height={54} rx={10} fill="#f0fdfa" stroke="#0f766e" strokeWidth={1.8} />
        <text x={246} y={24} textAnchor="middle" fontSize={9.4} fontWeight="800" fill="#0f766e">Gamete Pathway</text>
        <text x={246} y={40} textAnchor="middle" fontSize={8} fontWeight="700" fill="#475569">
          {info.blockedStep === 'barrier' ? 'Blocked by barrier' : info.blockedStep === 'tube' ? 'Surgically blocked' : 'No fusion occurs'}
        </text>

        <line x1={310} y1={27} x2={376} y2={27} stroke="#64748b" strokeWidth={2.5} />
        {info.blockedStep === 'barrier' && (
          <rect x={338} y={11} width={10} height={32} rx={4} fill="#0f766e" />
        )}

        <rect x={376} y={0} width={116} height={54} rx={10} fill="#fff1f2" stroke="#e11d48" strokeWidth={1.8} />
        <text x={434} y={24} textAnchor="middle" fontSize={9.4} fontWeight="800" fill="#be123c">Uterus</text>
        <text x={434} y={40} textAnchor="middle" fontSize={8} fontWeight="700" fill="#475569">
          {info.blockedStep === 'uterus' ? 'IUD prevents pregnancy' : 'No pregnancy'}
        </text>
      </g>

      {/* Mechanism, STI & Limitation Cards */}
      <rect x={74} y={192} width={160} height={84} rx={10} fill="#f8fafc" stroke={info.col} />
      <text x={154} y={212} textAnchor="middle" fontSize={9.4} fontWeight="800" fill={info.col}>Mechanism</text>
      <text x={154} y={234} textAnchor="middle" fontSize={8} fontWeight="700" fill="#334155">
        {preset === 'barrier' ? 'Physical barrier blocks' : preset === 'hormonal' ? 'Hormones prevent egg' : preset === 'iud' ? 'Device in uterus prevents' : 'Blocks vas deferens /'}
      </text>
      <text x={154} y={248} textAnchor="middle" fontSize={8} fontWeight="700" fill="#334155">
        {preset === 'barrier' ? 'sperm reaching egg' : preset === 'hormonal' ? 'release from ovary' : preset === 'iud' ? 'pregnancy establishment' : 'fallopian tube path'}
      </text>

      <rect x={244} y={192} width={160} height={84} rx={10} fill={preset === 'barrier' ? '#f0fdfa' : '#fef2f2'} stroke={preset === 'barrier' ? '#0f766e' : '#dc2626'} />
      <text x={324} y={212} textAnchor="middle" fontSize={9.4} fontWeight="800" fill={preset === 'barrier' ? '#0f766e' : '#991b1b'}>
        STI Protection
      </text>
      <text x={324} y={234} textAnchor="middle" fontSize={8} fontWeight="700" fill="#334155">
        {preset === 'barrier' ? 'Reduces risk of many STIs' : 'Does NOT protect against'}
      </text>
      <text x={324} y={248} textAnchor="middle" fontSize={8} fontWeight="700" fill="#334155">
        {preset === 'barrier' ? '(without 100% guarantee)' : 'bacterial or viral STIs'}
      </text>

      <rect x={414} y={192} width={154} height={84} rx={10} fill="#f8fafc" stroke="#cbd5e1" />
      <text x={491} y={212} textAnchor="middle" fontSize={9.4} fontWeight="800" fill="#334155">Considerations</text>
      <text x={491} y={234} textAnchor="middle" fontSize={7.8} fontWeight="600" fill="#475569">
        {preset === 'hormonal' ? 'Can alter hormone balance' : preset === 'iud' ? 'May irritate uterine lining' : preset === 'surgical' ? 'Long-term; surgical care' : 'Non-hormonal physical'}
      </text>
      <text x={491} y={248} textAnchor="middle" fontSize={7.8} fontWeight="600" fill="#475569">
        {preset === 'hormonal' ? '& cause side effects' : preset === 'iud' ? 'in some individuals' : preset === 'surgical' ? 'must be safe & sterile' : 'barrier method'}
      </text>
    </LabCanvas>
  );
}

// =====================================================================
// SIM 31: Population Dynamics & Living Standards
// =====================================================================
export function Sim31PopulationLivingStandards({ preset = 'arithmetic', values = {} }) {
  const [equitable, setEquitable] = useState(false);

  if (preset === 'equity') {
    return (
      <LabCanvas showBench={false}>
        <g transform="translate(320, 24)">
          <rect x={-255} y={-14} width={510} height={28} rx={14} fill="#f1f5f9" stroke="#cbd5e1" />
          <text x={0} y={4} textAnchor="middle" fontSize={11} fontWeight="800" fill="#0f172a">
            Identical Population Size (100 Each) — Living Standard Depends on Distribution
          </text>
        </g>

        <rect x={44} y={50} width={268} height={248} rx={14} fill="#fef2f2" stroke="#fca5a5" />
        <text x={178} y={76} textAnchor="middle" fontSize={10.5} fontWeight="800" fill="#991b1b">
          Community A: Unequal Access (Pop: 100)
        </text>
        {[82, 16, 12, 10].map((val, i) => (
          <g key={i} transform={`translate(66, ${98 + i * 38})`}>
            <text x={0} y={14} fontSize={8.4} fontWeight="700" fill="#334155">Group {i + 1}</text>
            <rect x={54} y={3} width={160} height={16} rx={6} fill="#ffffff" stroke="#cbd5e1" />
            <rect x={54} y={3} width={val * 1.9} height={16} rx={6} fill={i === 0 ? '#0f766e' : '#ef4444'} />
          </g>
        ))}
        <text x={178} y={272} textAnchor="middle" fontSize={8.6} fontWeight="800" fill="#991b1b">
          Most households lack basic healthcare &amp; resources
        </text>

        <rect x={328} y={50} width={268} height={248} rx={14} fill="#f0fdfa" stroke="#5eead4" />
        <text x={462} y={76} textAnchor="middle" fontSize={10.5} fontWeight="800" fill="#0f766e">
          Community B: {equitable ? 'Equitable Access (Pop: 100)' : 'Improved Distribution (Pop: 100)'}
        </text>
        {(equitable ? [30, 30, 30, 30] : [42, 28, 26, 24]).map((val, i) => (
          <g key={i} transform={`translate(350, ${98 + i * 38})`}>
            <text x={0} y={14} fontSize={8.4} fontWeight="700" fill="#334155">Group {i + 1}</text>
            <rect x={54} y={3} width={160} height={16} rx={6} fill="#ffffff" stroke="#cbd5e1" />
            <rect x={54} y={3} width={val * 3.2} height={16} rx={6} fill="#0f766e" />
          </g>
        ))}
        <g onClick={() => setEquitable((e) => !e)} style={{ cursor: 'pointer' }}>
          <rect x={378} y={254} width={168} height={28} rx={8} fill="#0f766e" />
          <text x={462} y={272} textAnchor="middle" fontSize={8.8} fontWeight="800" fill="#ffffff">
            {equitable ? 'Show Moderate Spread' : 'Balance Distribution Fully'}
          </text>
        </g>
      </LabCanvas>
    );
  }

  const initialPop = 100;
  const births = Math.round(values.births ?? 24);
  const deaths = Math.round(values.deaths ?? 10);
  const net = births - deaths;
  const nextPop = initialPop + net;
  const status = net > 0 ? 'Growing Population' : net < 0 ? 'Decreasing Population' : 'Stable Population';
  const statusCol = net > 0 ? '#0f766e' : net < 0 ? '#dc2626' : '#0284c7';

  return (
    <LabCanvas showBench={false}>
      <g transform="translate(320, 24)">
        <rect x={-250} y={-14} width={500} height={28} rx={14} fill="#f1f5f9" stroke="#cbd5e1" />
        <text x={0} y={4} textAnchor="middle" fontSize={11} fontWeight="800" fill="#0f172a">
          Closed Hypothetical Population: Net Change = Births − Deaths
        </text>
      </g>

      <rect x={44} y={50} width={552} height={248} rx={14} fill="#ffffff" stroke="#cbd5e1" />

      {/* Equation cards */}
      <g transform="translate(68, 74)">
        <rect x={0} y={0} width={110} height={68} rx={10} fill="#f8fafc" stroke="#cbd5e1" />
        <text x={55} y={24} textAnchor="middle" fontSize={9} fontWeight="800" fill="#475569">Initial Count</text>
        <text x={55} y={50} textAnchor="middle" fontSize={18} fontWeight="800" fill="#0f172a">{initialPop}</text>

        <text x={125} y={44} textAnchor="middle" fontSize={16} fontWeight="800" fill="#16a34a">+</text>
        <rect x={140} y={0} width={104} height={68} rx={10} fill="#f0fdf4" stroke="#86efac" />
        <text x={192} y={24} textAnchor="middle" fontSize={9} fontWeight="800" fill="#15803d">Births</text>
        <text x={192} y={50} textAnchor="middle" fontSize={18} fontWeight="800" fill="#16a34a">{births}</text>

        <text x={258} y={44} textAnchor="middle" fontSize={16} fontWeight="800" fill="#dc2626">−</text>
        <rect x={272} y={0} width={104} height={68} rx={10} fill="#fef2f2" stroke="#fca5a5" />
        <text x={324} y={24} textAnchor="middle" fontSize={9} fontWeight="800" fill="#991b1b">Deaths</text>
        <text x={324} y={50} textAnchor="middle" fontSize={18} fontWeight="800" fill="#dc2626">{deaths}</text>

        <text x={390} y={44} textAnchor="middle" fontSize={16} fontWeight="800" fill="#0f172a">=</text>
        <rect x={404} y={0} width={104} height={68} rx={10} fill="#f0fdfa" stroke={statusCol} strokeWidth={2} />
        <text x={456} y={24} textAnchor="middle" fontSize={9} fontWeight="800" fill={statusCol}>New Total</text>
        <text x={456} y={50} textAnchor="middle" fontSize={18} fontWeight="800" fill={statusCol}>{nextPop}</text>
      </g>

      {/* Bar comparison */}
      <g transform="translate(86, 174)">
        <text x={0} y={14} fontSize={9} fontWeight="800" fill="#475569">Initial (100)</text>
        <rect x={92} y={2} width={220} height={18} rx={6} fill="#cbd5e1" />

        <text x={0} y={46} fontSize={9} fontWeight="800" fill={statusCol}>New ({nextPop})</text>
        <rect x={92} y={34} width={Math.max(20, (nextPop / 150) * 330)} height={18} rx={6} fill={statusCol} />
      </g>

      <rect x={86} y={240} width={468} height={42} rx={10} fill="#f8fafc" stroke={statusCol} />
      <text x={320} y={258} textAnchor="middle" fontSize={10} fontWeight="800" fill={statusCol}>
        Net Change = {net >= 0 ? `+${net}` : net} → {status}
      </text>
      <text x={320} y={274} textAnchor="middle" fontSize={8} fontWeight="600" fill="#475569">
        Closed hypothetical model (no migration). Living standards also depend on equitable resource access.
      </text>
    </LabCanvas>
  );
}

// =====================================================================
// SIM 32: Reproduction Master Simulator (Integrated Chapter 7 Review)
// =====================================================================
export function Sim32ReproductionMaster({ preset = 'asexual', values = {} }) {
  const s = clamp01((values.step ?? 75) / 100);

  return (
    <LabCanvas showBench={false}>
      <g transform="translate(320, 24)">
        <rect x={-255} y={-14} width={510} height={28} rx={14} fill="#f1f5f9" stroke="#cbd5e1" />
        <text x={0} y={4} textAnchor="middle" fontSize={11} fontWeight="800" fill="#0f172a">
          Chapter 7 Master Synthesis ({Math.round(s * 100)}%)
        </text>
      </g>

      <rect x={44} y={50} width={552} height={248} rx={14} fill="#ffffff" stroke="#cbd5e1" />

      {preset === 'asexual' && (
        <g transform="translate(64, 78)">
          <text x={256} y={16} textAnchor="middle" fontSize={10.8} fontWeight="800" fill="#0f766e">
            1. Asexual Modes: Single Parent Produces Offspring Without Gamete Fusion
          </text>
          {[
            { t: 'Amoeba Fission', d: '1 cell divides into 2', col: '#0284c7' },
            { t: 'Yeast & Hydra Budding', d: 'Outgrowth buds off parent', col: '#16a34a' },
            { t: 'Spirogyra Fragment', d: 'Simple filaments break & grow', col: '#ca8a04' },
            { t: 'Potato Eye / Node', d: 'Vegetative bud grows new shoot', col: '#7c3aed' },
          ].map((item, i) => {
            const on = s >= i * 0.25;
            return (
              <g key={item.t} transform={`translate(${i * 130}, 44)`}>
                <rect x={0} y={0} width={120} height={140} rx={12} fill={on ? '#f0fdfa' : '#f8fafc'} stroke={on ? item.col : '#cbd5e1'} strokeWidth={1.8} />
                <circle cx={60} cy={46} r={18} fill={item.col} opacity={on ? 0.25 : 0.1} stroke={item.col} strokeWidth={2} />
                <text x={60} y={92} textAnchor="middle" fontSize={9.2} fontWeight="800" fill={item.col}>{item.t}</text>
                <text x={60} y={114} textAnchor="middle" fontSize={7.8} fontWeight="600" fill="#475569">{item.d}</text>
              </g>
            );
          })}
        </g>
      )}

      {preset === 'plant' && (
        <g transform="translate(64, 78)">
          <text x={256} y={16} textAnchor="middle" fontSize={10.8} fontWeight="800" fill="#15803d">
            2. Flowering Plant Sexual Pathway: Pollination → Fertilisation → Seed &amp; Fruit
          </text>
          {[
            { t: 'Pollination', d: 'Anther → Stigma', c: '#ca8a04' },
            { t: 'Pollen Tube', d: 'Carries male germ-cell', c: '#16a34a' },
            { t: 'Ovule Fusion', d: 'Forms Zygote', c: '#0f766e' },
            { t: 'Seed & Fruit', d: 'Ovule→Seed; Ovary→Fruit', c: '#e11d48' },
          ].map((st, i) => {
            const active = s >= i * 0.25;
            return (
              <g key={st.t} transform={`translate(${i * 130}, 50)`}>
                <rect x={0} y={0} width={118} height={126} rx={12} fill={active ? '#f0fdf4' : '#f8fafc'} stroke={active ? st.c : '#cbd5e1'} strokeWidth={1.8} />
                <text x={59} y={54} textAnchor="middle" fontSize={9.8} fontWeight="800" fill={st.c}>{st.t}</text>
                <text x={59} y={78} textAnchor="middle" fontSize={8} fontWeight="600" fill="#475569">{st.d}</text>
              </g>
            );
          })}
        </g>
      )}

      {preset === 'human' && (
        <g transform="translate(64, 78)">
          <text x={256} y={16} textAnchor="middle" fontSize={10.8} fontWeight="800" fill="#be123c">
            3. Human Pathway: Ovary → Oviduct Fertilisation → Uterus &amp; Placenta
          </text>
          {[
            { t: 'Ovulation', d: 'Egg enters oviduct', c: '#ca8a04' },
            { t: 'Fertilisation', d: 'Oviduct fusion → Zygote', c: '#0f766e' },
            { t: 'Implantation', d: 'Embryo in uterine lining', c: '#e11d48' },
            { t: 'Placenta Villi', d: 'Exchange (no blood mix)', c: '#0284c7' },
          ].map((st, i) => {
            const active = s >= i * 0.25;
            return (
              <g key={st.t} transform={`translate(${i * 130}, 50)`}>
                <rect x={0} y={0} width={118} height={126} rx={12} fill={active ? '#fff1f2' : '#f8fafc'} stroke={active ? st.c : '#cbd5e1'} strokeWidth={1.8} />
                <text x={59} y={54} textAnchor="middle" fontSize={9.8} fontWeight="800" fill={st.c}>{st.t}</text>
                <text x={59} y={78} textAnchor="middle" fontSize={8} fontWeight="600" fill="#475569">{st.d}</text>
              </g>
            );
          })}
        </g>
      )}

      {preset === 'variation' && (
        <g transform="translate(64, 78)">
          <text x={256} y={16} textAnchor="middle" fontSize={10.8} fontWeight="800" fill="#7c3aed">
            4. DNA Copying, Meiosis Variation &amp; Reproductive Health
          </text>
          <rect x={16} y={46} width={224} height={134} rx={12} fill="#f5f3ff" stroke="#7c3aed" strokeWidth={1.8} />
          <text x={128} y={76} textAnchor="middle" fontSize={9.8} fontWeight="800" fill="#5b21b6">
            Continuity + Variation
          </text>
          <text x={128} y={102} textAnchor="middle" fontSize={8.2} fontWeight="600" fill="#334155">
            DNA copying + meiosis (4→2→4)
          </text>
          <text x={128} y={118} textAnchor="middle" fontSize={8.2} fontWeight="600" fill="#334155">
            creates variation aiding species survival
          </text>

          <rect x={272} y={46} width={224} height={134} rx={12} fill="#f0fdfa" stroke="#0f766e" strokeWidth={1.8} />
          <text x={384} y={76} textAnchor="middle" fontSize={9.8} fontWeight="800" fill="#0f766e">
            Informed Health &amp; Equity
          </text>
          <text x={384} y={102} textAnchor="middle" fontSize={8.2} fontWeight="600" fill="#334155">
            Readiness, STI awareness (barriers),
          </text>
          <text x={384} y={118} textAnchor="middle" fontSize={8.2} fontWeight="600" fill="#334155">
            &amp; balanced female–male sex ratio
          </text>
        </g>
      )}

      <rect x={68} y={266} width={504} height={24} rx={8} fill="#f8fafc" stroke="#cbd5e1" />
      <text x={320} y={282} textAnchor="middle" fontSize={8.4} fontWeight="700" fill="#475569">
        Reproduction ensures species continuity while variation enables adaptation across generations.
      </text>
    </LabCanvas>
  );
}
