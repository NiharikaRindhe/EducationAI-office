import {
  Beaker,
  BoilingTube,
  BubbleStream,
  BunsenBurner,
  GasPlume,
  HeatWave,
  LabCanvas,
  ParticleCluster,
  WatchGlass,
  WireGauzeTripod,
} from '../../Chapter01/sims/LabPrimitives';
import { clamp01, lerpColor, SEED_POINTS } from '../../Chapter01/sims/labMath';
import { phToColor } from '../ch02Configs';

// CH02-SIM-17: pH of Salt Solutions (Activity 2.14)
export function Sim17SaltPh({ preset, values }) {
  const k = clamp01((values.dissolve ?? 65) / 100);
  const salts = {
    nacl: { label: 'NaCl (~7 Neutral)', ph: 7.0, parent: 'HCl + NaOH', c: '#f8fafc' },
    kno3: { label: 'KNO₃ (~7 Neutral)', ph: 7.0, parent: 'HNO₃ + KOH', c: '#f8fafc' },
    cuso4: { label: 'CuSO₄ (<7 Acidic)', ph: 4.5, parent: 'H₂SO₄ + Cu(OH)₂', c: '#38bdf8' },
    alcl3: { label: 'AlCl₃ (<7 Acidic)', ph: 3.8, parent: 'HCl + Al(OH)₃', c: '#f1f5f9' },
    na2co3: { label: 'Na₂CO₃ (>7 Basic)', ph: 10.8, parent: 'H₂CO₃ + NaOH', c: '#f8fafc' },
    ch3coona: { label: 'CH₃COONa (>7 Basic)', ph: 8.8, parent: 'CH₃COOH + NaOH', c: '#f8fafc' },
  }[preset || 'nacl'];

  return (
    <LabCanvas>
      <Beaker
        x={152}
        y={140}
        w={150}
        h={180}
        fillRatio={0.62}
        liquidColor={lerpColor('#e0f2fe', salts.c === '#38bdf8' ? '#38bdf8' : phToColor(salts.ph), k * 0.45)}
        label={salts.label}
      >
        <rect x="64" y="-18" width="22" height="114" rx="4" fill="#fef9c3" stroke="#64748b" />
        <rect x="65" y="60" width="20" height="35" rx="3" fill={k > 0.2 ? phToColor(salts.ph) : '#fef9c3'} />
      </Beaker>

      <g transform="translate(366, 126)">
        <rect x="0" y="0" width="218" height="104" rx="14" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
        <text x="109" y="38" textAnchor="middle" className="fill-slate-700 font-mono text-[12px] font-bold">
          Parent: {salts.parent}
        </text>
        <text x="109" y="70" textAnchor="middle" className="fill-teal-700 font-mono text-[14px] font-bold">
          Approx. pH {salts.ph.toFixed(1)}
        </text>
      </g>
    </LabCanvas>
  );
}

// CH02-SIM-18: Chlor-Alkali Process
export function Sim18ChlorAlkali({ preset, values }) {
  const cur = clamp01((values.current ?? 65) / 100);

  return (
    <LabCanvas>
      {/* Top DC power supply wires */}
      <path d="M 242 166 L 242 100 L 398 100 L 398 166" fill="none" stroke="#475569" strokeWidth="3" />
      <rect x="292" y="86" width="56" height="24" rx="12" fill="#f8fafc" stroke="#475569" strokeWidth="1.5" />
      <text x="320" y="102" textAnchor="middle" className="fill-slate-700 font-mono text-[10px] font-bold">
        DC (+ | −)
      </text>

      <Beaker x={170} y={124} w={300} h={196} fillRatio={0.74} liquidColor="#bae6fd" label={preset === 'rocksalt' ? 'Rock Salt Brine' : 'Seawater Brine'}>
        <line x1="150" y1="22" x2="150" y2="188" stroke="#d97706" strokeWidth="4" strokeDasharray="6 4" />
        <rect x="64" y="42" width="16" height="132" rx="3" fill="#dc2626" />
        <rect x="220" y="42" width="16" height="132" rx="3" fill="#1e293b" />
        <BubbleStream x={54} y={64} width={36} height={102} intensity={cur} color="#bef264" />
        <BubbleStream x={210} y={64} width={36} height={102} intensity={cur} color="#ffffff" />
      </Beaker>

      {/* NaOH(aq) cathode outlet pipe */}
      <line x1="470" y1="264" x2="526" y2="264" stroke="#0f766e" strokeWidth="6" strokeLinecap="round" />
      <text x="532" y="268" className="fill-teal-700 font-mono text-[11px] font-bold">
        NaOH(aq)
      </text>

      <text x="172" y="96" textAnchor="middle" className="fill-lime-700 font-mono text-[11px] font-bold">
        Anode (+): Cl₂(g)↑
      </text>
      <text x="468" y="96" textAnchor="middle" className="fill-sky-700 font-mono text-[11px] font-bold">
        Cathode (−): H₂(g)↑
      </text>
    </LabCanvas>
  );
}

// CH02-SIM-19: Chemicals from Common Salt Explorer
export function Sim19SaltChemicals({ preset, values }) {
  const k = clamp01((values.stage ?? 55) / 100);
  const cfg = {
    bleach: { left: '2Ca(OH)₂ + 2Cl₂', right: 'Ca(ClO)₂ + CaCl₂ + 2H₂O', uses: 'Textile · Paper · Water Disinfection', col: '#ecfccb' },
    baking: { left: 'NaCl + H₂O + CO₂ + NH₃', right: 'NH₄Cl + NaHCO₃', uses: 'Antacid · Soda-Acid Fire Extinguisher', col: '#f8fafc' },
    washing: { left: 'Na₂CO₃ + 10H₂O', right: 'Na₂CO₃·10H₂O', uses: 'Glass · Soap · Permanent Hardness', col: '#e0f2fe' },
  }[preset || 'bleach'];

  return (
    <LabCanvas>
      <Beaker x={86} y={148} w={152} h={172} fillRatio={0.56} liquidColor={cfg.col} label={cfg.left} />
      <line x1="252" y1="232" x2="380" y2="232" stroke="#0f766e" strokeWidth="4" className="ch01-flow-dash" />
      <polygon points="376,226 390,232 376,238" fill="#0f766e" />
      <Beaker x={402} y={148} w={152} h={172} fillRatio={0.25 + k * 0.45} liquidColor="#f0fdfa" label={cfg.right}>
        <ParticleCluster x={24} y={128} width={104} height={28} count={Math.round(k * 10)} color="#ffffff" strokeColor="#0f766e" radius={3.5} shape="crystal" motion="none" />
      </Beaker>
      <text x="320" y="78" textAnchor="middle" className="fill-teal-800 text-[13px] font-bold">
        {cfg.uses}
      </text>
    </LabCanvas>
  );
}

// CH02-SIM-20: Baking Powder & Rising Cake
export function Sim20BakingCake({ preset, values }) {
  const heat = clamp01((values.heat ?? 55) / 100);
  const factor = preset === 'none' ? 0.08 : preset === 'soda' ? 0.55 : 1.0;
  const h = 42 + heat * 84 * factor;
  const cakeTopY = 320 - h;

  return (
    <LabCanvas>
      <g transform="translate(200, 148)">
        <rect x="0" y={172 - h} width="240" height={h} rx="18" fill={lerpColor('#fde68a', '#d97706', heat * 0.6)} stroke="#b45309" strokeWidth="2.5" />
        <rect x="-8" y="132" width="256" height="42" rx="6" fill="#475569" fillOpacity="0.35" stroke="#334155" strokeWidth="2" />
        {preset !== 'none' &&
          heat > 0.1 &&
          SEED_POINTS.slice(0, Math.ceil(heat * (preset === 'powder' ? 14 : 7))).map(([px, py], i) => (
            <circle key={i} cx={22 + px * 196} cy={172 - h + 16 + py * Math.max(12, h - 32)} r="4.5" fill="#ffffff" fillOpacity="0.85" />
          ))}
      </g>
      {preset !== 'none' && heat > 0.15 && (
        <GasPlume x={282} y={Math.max(48, cakeTopY - 78)} width={76} height={70} intensity={heat * factor * 0.7} color="#cbd5e1" kind="steam" label="CO₂(g)" />
      )}
      <text x="320" y="342" textAnchor="middle" className="fill-slate-700 text-[12px] font-semibold">
        {preset === 'none' ? 'Flat Batter (No CO₂)' : preset === 'soda' ? 'Rises (Na₂CO₃ bitter)' : 'Light & Porous Sponge (CO₂↑)'}
      </text>
    </LabCanvas>
  );
}

// CH02-SIM-21: Water of Crystallisation Lab (Activity 2.15)
export function Sim21Crystallisation({ preset, values }) {
  const heat = clamp01((values.heat ?? 0) / 100);
  const water = clamp01((values.water ?? 0) / 100);

  if (preset === 'na2co3') {
    return (
      <LabCanvas>
        <g transform="translate(320, 168)">
          <circle cx="-100" cy="0" r="36" fill="#8b5cf6" />
          <text x="-100" y="5" textAnchor="middle" className="fill-white font-mono text-[13px] font-bold">
            Na₂CO₃
          </text>
          {Array.from({ length: 10 }).map((_, i) => {
            const ang = (i / 10) * Math.PI * 2;
            return (
              <g key={i} transform={`translate(${90 + Math.cos(ang) * 76}, ${Math.sin(ang) * 56})`}>
                <circle cx="0" cy="0" r="14" fill="#38bdf8" />
                <text x="0" y="4" textAnchor="middle" className="fill-white font-mono text-[9px] font-bold">
                  H₂O
                </text>
              </g>
            );
          })}
        </g>
        <text x="320" y="308" textAnchor="middle" className="fill-teal-800 font-mono text-[12px] font-bold">
          Na₂CO₃ · 10H₂O (10 Water Molecules per Formula Unit)
        </text>
      </LabCanvas>
    );
  }

  const dehydrated = clamp01(heat * (1 - water * 0.85));
  const crystalCol = lerpColor('#0284c7', '#f8fafc', dehydrated);

  return (
    <LabCanvas>
      <HeatWave x={190} y={182} width={58} height={42} intensity={heat} color="#f97316" count={3} />
      <BoilingTube x={224} y={212} w={44} h={176} angle={68} clamp standBenchY={322} fillRatio={0.28} solidColor={crystalCol} condensation={dehydrated}>
        <ParticleCluster x={-14} y={-46} width={28} height={34} count={10} color={crystalCol} strokeColor="#475569" radius={2.8} shape="crystal" />
      </BoilingTube>
      {dehydrated > 0.2 && <GasPlume x={378} y={48} width={72} height={74} intensity={dehydrated * 0.75} color="#bae6fd" kind="steam" label="5H₂O↑" />}
      {water > 0.05 && (
        <g transform="translate(382, 92)">
          <rect x="-5" y="0" width="10" height="24" rx="3" fill="#bae6fd" stroke="#64748b" strokeWidth="1.2" />
          <circle cx="0" cy="36" r="4.2" fill="#0ea5e9" className="ch01-drip" />
        </g>
      )}
      <BunsenBurner x={210} y={322} heat={values.heat} />
      <text x="476" y="286" textAnchor="middle" className="fill-slate-700 font-mono text-[11.5px] font-bold">
        {dehydrated > 0.4 ? 'CuSO₄ (White Anhydrous)' : 'CuSO₄·5H₂O (Blue Hydrated)'}
      </text>
    </LabCanvas>
  );
}

// CH02-SIM-22: Gypsum & Plaster of Paris Simulator
export function Sim22GypsumPop({ preset, values }) {
  const k = clamp01((values.progress ?? 45) / 100);
  const isSet = preset === 'set_pop';
  const burnerHeat = 20 + k * 65;

  return (
    <LabCanvas>
      {isSet ? (
        <g>
          <WatchGlass x={200} y={308} w={184} h={24} fillColor={lerpColor('#f8fafc', '#cbd5e1', k)} label={k > 0.55 ? 'Hard Gypsum (CaSO₄·2H₂O)' : 'POP + Water Paste'} />
          {k < 0.65 && <circle cx="200" cy="256" r="4" fill="#0ea5e9" className="ch01-drip" />}
        </g>
      ) : (
        <g>
          <BunsenBurner x={200} y={322} heat={burnerHeat} />
          <WireGauzeTripod x={200} y={322} standHeight={82} width={116} heat={burnerHeat} />
          <Beaker x={144} y={134} w={112} h={104} fillRatio={0.34} liquidColor={lerpColor('#e2e8f0', '#ffffff', k)} />
          <text x="200" y="342" textAnchor="middle" className="fill-slate-700 text-[12px] font-semibold">
            373 K · Gypsum → Plaster of Paris
          </text>
          {k > 0.15 && <GasPlume x={164} y={48} width={72} height={74} intensity={k * 0.75} color="#bae6fd" kind="steam" label="3H₂O↑" />}
        </g>
      )}

      <g transform="translate(374, 114)">
        <rect x="0" y="0" width="224" height="118" rx="14" fill="#f8fafc" stroke="#0f766e" strokeWidth="1.5" />
        <text x="112" y="28" textAnchor="middle" className="fill-teal-800 font-mono text-[11px] font-bold">
          2 CaSO₄ sharing 1 H₂O (Schematic)
        </text>
        <circle cx="52" cy="70" r="22" fill="#64748b" />
        <text x="52" y="74" textAnchor="middle" className="fill-white font-mono text-[10px] font-bold">CaSO₄</text>
        <circle cx="112" cy="70" r="16" fill="#38bdf8" />
        <text x="112" y="74" textAnchor="middle" className="fill-white font-mono text-[9.5px] font-bold">H₂O</text>
        <circle cx="172" cy="70" r="22" fill="#64748b" />
        <text x="172" y="74" textAnchor="middle" className="fill-white font-mono text-[10px] font-bold">CaSO₄</text>
      </g>
    </LabCanvas>
  );
}
