import { Beaker, LabCanvas, ParticleCluster } from '../../Chapter01/sims/LabPrimitives';
import { clamp01, lerp, lerpColor, SEED_POINTS } from '../../Chapter01/sims/labMath';
import { formatSaltFormula, phToColor } from '../ch02Configs';

const SAMPLE_PH = { hcl1m: 0.5, lemon: 2.2, coffee: 5.0, tap: 7.0, naoh1m: 13.5 };

// CH02-SIM-12: pH Scale & Universal Indicator Lab
export function Sim12PhScale({ preset, values }) {
  const ph = preset && preset !== 'custom' ? SAMPLE_PH[preset] : Number(values.ph ?? 7);
  const col = phToColor(ph);
  const nature = ph < 6.8 ? 'Acidic' : ph > 7.2 ? 'Basic' : 'Neutral';

  return (
    <LabCanvas>
      <Beaker x={106} y={140} w={138} h={180} fillRatio={0.62} liquidColor={col} label={`pH ${ph.toFixed(1)} · ${nature}`}>
        <rect x="57" y="-22" width="24" height="122" rx="4" fill="#fef9c3" stroke="#64748b" />
        <rect x="58" y="64" width="22" height="35" rx="3" fill={col} />
      </Beaker>

      {/* Universal Indicator 0..14 Strip */}
      <g transform="translate(292, 118)">
        <text x="150" y="-16" textAnchor="middle" className="fill-slate-700 text-[12px] font-bold">
          Universal Indicator Scale (0–14)
        </text>
        {Array.from({ length: 15 }).map((_, i) => (
          <g key={i} transform={`translate(${i * 20}, 0)`}>
            <rect x="0" y="0" width="18" height="46" rx="4" fill={phToColor(i)} stroke={Math.abs(ph - i) < 0.6 ? '#0f172a' : 'none'} strokeWidth="2" />
            <text x="9" y="64" textAnchor="middle" className="fill-slate-600 font-mono text-[10px] font-bold">
              {i}
            </text>
          </g>
        ))}

        {/* Relative H3O+ vs OH- Balance */}
        <g transform="translate(0, 96)">
          <text x="0" y="14" className="fill-rose-700 font-mono text-[11px] font-bold">H₃O⁺</text>
          <rect x="46" y="4" width="248" height="12" rx="6" fill="#fee2e2" />
          <rect x="46" y="4" width={Math.max(8, ((14 - ph) / 14) * 248)} height="12" rx="6" fill="#ef4444" />

          <text x="0" y="42" className="fill-blue-700 font-mono text-[11px] font-bold">OH⁻</text>
          <rect x="46" y="32" width="248" height="12" rx="6" fill="#dbeafe" />
          <rect x="46" y="32" width={Math.max(8, (ph / 14) * 248)} height="12" rx="6" fill="#2563eb" />
        </g>
      </g>
    </LabCanvas>
  );
}

// CH02-SIM-13: Strong vs Weak Acids & Bases
export function Sim13StrongWeak({ preset, values }) {
  const dil = clamp01((values.dilution ?? 15) / 100);
  const isBases = preset === 'bases';
  const fillR = 0.36 + dil * 0.54;

  return (
    <LabCanvas>
      <g transform="translate(190, 82)">
        <rect x="-78" y="-14" width="156" height="26" rx="13" fill="#f0fdfa" stroke="#5eead4" />
        <text x="0" y="3" textAnchor="middle" className="fill-teal-800 font-mono text-[11px] font-bold">
          ~100% Ionised
        </text>
      </g>
      <g transform="translate(450, 82)">
        <rect x="-82" y="-14" width="164" height="26" rx="13" fill="#fffbeb" stroke="#fcd34d" />
        <text x="0" y="3" textAnchor="middle" className="fill-amber-800 font-mono text-[11px] font-bold">
          Partial Ionisation
        </text>
      </g>

      <Beaker
        x={108}
        y={122}
        w={164}
        h={198}
        fillRatio={fillR}
        liquidColor={isBases ? '#dbeafe' : '#fee2e2'}
        label={isBases ? 'Strong: NaOH (~100% OH⁻)' : 'Strong: HCl (~100% H₃O⁺)'}
      >
        <ParticleCluster x={24} y={lerp(132, 38, fillR)} width={116} height={fillR * 120} count={10} color={isBases ? '#2563eb' : '#ef4444'} strokeColor="#1e293b" radius={4.5} motion="oscillate" />
      </Beaker>

      <Beaker
        x={368}
        y={122}
        w={164}
        h={198}
        fillRatio={fillR}
        liquidColor={isBases ? '#e0f2fe' : '#fef3c7'}
        label={isBases ? 'Weak: NH₃(aq) (Partial)' : 'Weak: CH₃COOH (Partial)'}
      >
        <ParticleCluster x={24} y={lerp(132, 38, fillR)} width={116} height={fillR * 120} count={8} color="#94a3b8" strokeColor="#475569" radius={5} motion="oscillate" />
        <ParticleCluster x={44} y={lerp(144, 62, fillR)} width={76} height={fillR * 70} count={2} color={isBases ? '#2563eb' : '#ef4444'} strokeColor="#1e293b" radius={4.2} motion="oscillate" />
      </Beaker>
    </LabCanvas>
  );
}

// CH02-SIM-14: pH in Everyday Life Explorer
export function Sim14EverydayPh({ preset, values }) {
  const k = clamp01((values.control ?? 40) / 100);

  if (preset === 'rain') {
    const rainPh = Number(lerp(7.0, 4.0, k).toFixed(1));
    const stressed = rainPh < 5.6;
    return (
      <LabCanvas>
        <g transform="translate(220, 46)">
          <ellipse cx="64" cy="34" rx="58" ry="24" fill={stressed ? '#64748b' : '#cbd5e1'} />
          <ellipse cx="122" cy="38" rx="48" ry="20" fill={stressed ? '#64748b' : '#cbd5e1'} />
          {SEED_POINTS.slice(0, 8).map(([px, py], i) => (
            <line key={i} x1={26 + px * 130} y1={62 + py * 120} x2={22 + px * 130} y2={76 + py * 120} stroke={stressed ? '#f97316' : '#38bdf8'} strokeWidth="2.5" strokeLinecap="round" className="ch01-drip" />
          ))}
        </g>
        <rect x="86" y="246" width="468" height="76" rx="12" fill={stressed ? '#bae6fd' : '#38bdf8'} fillOpacity="0.65" stroke="#0284c7" strokeWidth="2" />
        {/* Illustrative fish silhouettes */}
        {[178, 456].map((fx, i) => (
          <g key={i} transform={`translate(${fx}, ${282 + i * 6})`}>
            <ellipse cx="0" cy="0" rx="14" ry="7" fill={stressed ? '#fb923c' : '#0284c7'} />
            <polygon points="-14,0 -22,-6 -22,6" fill={stressed ? '#fb923c' : '#0284c7'} />
          </g>
        ))}
        <text x="320" y="294" textAnchor="middle" className={`text-[12.5px] font-bold ${stressed ? 'fill-rose-700' : 'fill-teal-900'}`}>
          Rain pH {rainPh} · {stressed ? 'Acid Rain (<5.6) Aquatic Stress (Illustrative)' : 'Healthy River pH (Illustrative)'}
        </text>
      </LabCanvas>
    );
  }

  if (preset === 'mouth') {
    const ph = Number(lerp(7.0, 4.4, k).toFixed(1));
    const decay = ph < 5.5;
    return (
      <LabCanvas>
        <g transform="translate(260, 82)">
          <path
            d="M 16 40 Q 16 0 60 0 Q 104 0 104 40 L 94 148 Q 84 186 70 148 L 60 112 L 50 148 Q 36 186 26 148 Z"
            fill={decay ? lerpColor('#ffffff', '#fde047', (5.5 - ph) / 1.5) : '#ffffff'}
            stroke="#64748b"
            strokeWidth="2.5"
          />
        </g>
        <text x="320" y="298" textAnchor="middle" className={`text-[13px] font-bold ${decay ? 'fill-rose-700' : 'fill-teal-700'}`}>
          Mouth pH {ph} · {decay ? 'Enamel Stress (<5.5) — Illustrative' : 'Enamel Safe (Illustrative)'}
        </text>
      </LabCanvas>
    );
  }

  const ph = preset === 'stomach' ? Number(lerp(1.8, 6.2, k).toFixed(1)) : Number(lerp(3.2, 7.0, k).toFixed(1));
  return (
    <LabCanvas>
      <g transform="translate(320, 74)">
        <rect x="-156" y="-15" width="312" height="30" rx="15" fill="#f0fdfa" stroke="#5eead4" />
        <text x="0" y="4" textAnchor="middle" className="fill-teal-800 font-mono text-[11px] font-bold">
          {preset === 'stomach' ? 'Mg(OH)₂ + 2HCl → MgCl₂ + 2H₂O (Illustrative)' : 'Methanoic Acid + Mild Base (Illustrative)'}
        </text>
      </g>
      <Beaker
        x={236}
        y={132}
        w={168}
        h={188}
        fillRatio={0.62}
        liquidColor={phToColor(ph)}
        label={preset === 'stomach' ? `Stomach pH ${ph} · Antacid Model` : `Methanoic Acid · Conceptual pH ${ph}`}
      />
    </LabCanvas>
  );
}

// CH02-SIM-15: Soil pH Testing & Management Lab (Activity 2.12)
export function Sim15SoilPh({ preset, values }) {
  const lime = clamp01((values.lime ?? 0) / 100);
  const basePh = preset === 'alkaline' ? 8.4 : preset === 'ideal' ? 6.8 : 4.8;
  const effPh = Number(Math.min(10.5, basePh + lime * 4.2).toFixed(1));
  const status = effPh < 6.0 ? 'Too Acidic' : effPh <= 7.5 ? 'Optimal (6.0–7.5)' : 'Overshot (Too Basic)';
  const healthy = effPh >= 6.0 && effPh <= 7.5;

  return (
    <LabCanvas>
      {/* Soil plot + lime amendment scatter + plant */}
      <rect x="92" y="256" width="224" height="66" rx="10" fill="#78350f" stroke="#451a03" strokeWidth="2" />
      <line x1="204" y1="256" x2="204" y2={healthy ? 142 : 186} stroke={healthy ? '#16a34a' : '#ca8a04'} strokeWidth="5" strokeLinecap="round" />
      <ellipse cx="182" cy={healthy ? 168 : 204} rx="22" ry="11" fill={healthy ? '#22c55e' : '#eab308'} />
      <ellipse cx="226" cy={healthy ? 156 : 196} rx="22" ry="11" fill={healthy ? '#22c55e' : '#eab308'} />
      {lime > 0.05 && (
        <ParticleCluster x={112} y={208} width={184} height={40} count={Math.ceil(lime * 10)} color="#ffffff" strokeColor="#94a3b8" radius={3} motion="ash" />
      )}

      <Beaker x={386} y={142} w={132} h={178} fillRatio={0.62} liquidColor={phToColor(effPh)} label={`Soil pH ${effPh} · ${status}`}>
        <rect x="55" y="-16" width="22" height="106" rx="3" fill="#fef9c3" stroke="#64748b" />
        <rect x="56" y="60" width="20" height="30" rx="2" fill={phToColor(effPh)} />
      </Beaker>
    </LabCanvas>
  );
}

// CH02-SIM-16: Salt Formula & Family Builder (Activity 2.13)
export function Sim16SaltBuilder({ preset, values }) {
  const catN = Math.round(values.cationCount ?? 1);
  const anN = Math.round(values.anionCount ?? 1);
  const cfg = {
    nacl: { cat: 'Na⁺', cChg: 1, an: 'Cl⁻', aChg: -1, family: 'Sodium & Chloride Family', parents: 'NaOH + HCl', cCol: '#8b5cf6', aCol: '#10b981' },
    na2so4: { cat: 'Na⁺', cChg: 1, an: 'SO₄²⁻', aChg: -2, family: 'Sulphate Family', parents: 'NaOH + H₂SO₄', cCol: '#8b5cf6', aCol: '#f59e0b' },
    mgcl2: { cat: 'Mg²⁺', cChg: 2, an: 'Cl⁻', aChg: -1, family: 'Magnesium Family', parents: 'Mg(OH)₂ + HCl', cCol: '#0284c7', aCol: '#10b981' },
    alcl3: { cat: 'Al³⁺', cChg: 3, an: 'Cl⁻', aChg: -1, family: 'Trivalent Chloride', parents: 'Al(OH)₃ + HCl', cCol: '#475569', aCol: '#10b981' },
  }[preset || 'nacl'];

  const net = catN * cfg.cChg + anN * cfg.aChg;
  const neutral = net === 0;
  const cBase = cfg.cat.replace(/[⁺²³]/g, '');
  const aBase = cfg.an.replace(/[⁻²]/g, '');
  const formula = formatSaltFormula(cBase, catN, aBase, anN);

  return (
    <LabCanvas>
      <text x="320" y="52" textAnchor="middle" className="fill-slate-600 text-[12px] font-bold">
        {cfg.family} · Parents: {cfg.parents}
      </text>

      {Array.from({ length: catN }).map((_, i) => (
        <g key={`c-${i}`} transform={`translate(${180 + (i - (catN - 1) / 2) * 48}, 156)`}>
          <circle cx="0" cy="0" r="20" fill={cfg.cCol} />
          <text x="0" y="5" textAnchor="middle" className="fill-white font-mono text-[13px] font-bold">
            {cfg.cat}
          </text>
        </g>
      ))}

      {Array.from({ length: anN }).map((_, i) => (
        <g key={`a-${i}`} transform={`translate(${460 + (i - (anN - 1) / 2) * 48}, 156)`}>
          <circle cx="0" cy="0" r="20" fill={cfg.aCol} />
          <text x="0" y="5" textAnchor="middle" className="fill-white font-mono text-[13px] font-bold">
            {cfg.an}
          </text>
        </g>
      ))}

      <g transform="translate(320, 266)">
        <rect x="-158" y="-20" width="316" height="40" rx="20" fill={neutral ? '#ecfdf5' : '#fff1f2'} stroke={neutral ? '#10b981' : '#fda4af'} strokeWidth="1.5" />
        <text x="0" y="5" textAnchor="middle" className={`font-mono text-[14px] font-bold ${neutral ? 'fill-emerald-800' : 'fill-rose-700'}`}>
          {formula} · Net Charge {net > 0 ? `+${net}` : net} {neutral ? '✓' : '(Adjust)'}
        </text>
      </g>
    </LabCanvas>
  );
}
