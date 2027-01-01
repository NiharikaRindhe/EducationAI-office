import {
  Beaker,
  BubbleStream,
  BunsenBurner,
  ConicalFlask,
  GasPlume,
  HeatWave,
  IonBadge,
  LabCanvas,
  ParticleCluster,
  TestTube,
  Thermometer,
  WatchGlass,
  WireGauzeTripod,
  ZoomInset,
} from './LabPrimitives';
import { clamp01, lerp, lerpColor, SEED_POINTS, SEED_POINTS_24 } from './labMath';

// Reusable bent H2O molecule (O-H bonds remain intact during physical changes)
function MoleculeH2O({ x, y, angle = 0, scale = 1, className, style }) {
  return (
    <g transform={`translate(${x}, ${y}) rotate(${angle}) scale(${scale})`}>
      <g className={className} style={style}>
        <line x1="0" y1="0" x2="-7" y2="5.5" stroke="#64748b" strokeWidth="1.6" strokeLinecap="round" />
        <line x1="0" y1="0" x2="7" y2="5.5" stroke="#64748b" strokeWidth="1.6" strokeLinecap="round" />
        <circle cx="0" cy="0" r="5" fill="#ef4444" stroke="#991b1b" strokeWidth="0.9" />
        <circle cx="-7" cy="5.5" r="3.2" fill="#f8fafc" stroke="#475569" strokeWidth="0.8" />
        <circle cx="7" cy="5.5" r="3.2" fill="#f8fafc" stroke="#475569" strokeWidth="0.8" />
      </g>
    </g>
  );
}

// Reusable diatomic molecule (e.g., O2, H2)
function DiatomicMolecule({
  x,
  y,
  angle = 0,
  color = '#ef4444',
  stroke = '#991b1b',
  r = 4.2,
  label,
  className,
  style,
}) {
  return (
    <g transform={`translate(${x}, ${y}) rotate(${angle})`}>
      <g className={className} style={style}>
        <line x1={-r * 0.9} y1="0" x2={r * 0.9} y2="0" stroke="#475569" strokeWidth="1.8" />
        <circle cx={-r * 0.9} cy="0" r={r} fill={color} stroke={stroke} strokeWidth="0.9" />
        <circle cx={r * 0.9} cy="0" r={r} fill={color} stroke={stroke} strokeWidth="0.9" />
        {label && (
          <text x="0" y={-r - 3} textAnchor="middle" className="fill-slate-600 font-mono text-[8.5px] font-bold">
            {label}
          </text>
        )}
      </g>
    </g>
  );
}

// Hexagonal ring molecule for sugar / cellulose / lactose representations
function SugarRing({ x, y, r = 6.5, fill = '#fef3c7', stroke = '#d97706', className, style }) {
  const pts = [0, 1, 2, 3, 4, 5]
    .map((i) => {
      const a = (i * Math.PI) / 3;
      return `${(Math.cos(a) * r).toFixed(1)},${(Math.sin(a) * r).toFixed(1)}`;
    })
    .join(' ');
  return (
    <g transform={`translate(${x}, ${y})`}>
      <g className={className} style={style}>
        <polygon points={pts} fill={fill} stroke={stroke} strokeWidth="1.2" />
        <circle cx="0" cy="0" r="1.8" fill={stroke} opacity="0.65" />
      </g>
    </g>
  );
}

const ICE_LATTICE = [
  [44, 72], [86, 72], [128, 72],
  [64, 108], [106, 108], [148, 108],
  [44, 144], [86, 144], [128, 144],
];

const LIQUID_H2O_POS = [
  [36, 146], [74, 162], [116, 148],
  [154, 164], [54, 188], [96, 184],
  [136, 190], [72, 212], [118, 214],
];

// CH01-SIM-01: Physical vs Chemical Change & Evidence
export function Sim01PhysicalChemical({ preset, values }) {
  const t = clamp01((values.progress ?? 0) / 100);
  const scenarios = {
    ice: {
      label: 'Ice → Liquid Water',
      chemical: false,
      formula: 'H₂O(s) → H₂O(l)',
      microNote: 'O–H bonds stay intact',
      tempC: Math.round(t * 24),
      minC: 0,
      maxC: 100,
    },
    sugar: {
      label: 'Sugar + Water → Solution',
      chemical: false,
      formula: 'C₁₂H₂₂O₁₁(s) → (aq)',
      microNote: 'Sugar & H₂O stay intact',
      tempC: 25,
      minC: 0,
      maxC: 100,
    },
    boil: {
      label: 'Water → Steam Bubbles',
      chemical: false,
      formula: 'H₂O(l) → H₂O(g)',
      microNote: 'Bubbles ≠ new substance',
      tempC: Math.round(25 + t * 75),
      minC: 0,
      maxC: 100,
    },
    rust: {
      label: 'Iron + Moist Air → Rust',
      chemical: true,
      formula: 'Fe + O₂ + H₂O → Fe₂O₃·xH₂O',
      microNote: 'New oxide compound forms',
      tempC: 28,
      minC: 0,
      maxC: 100,
    },
    burn: {
      label: 'Paper + Heat → Ash + Smoke',
      chemical: true,
      formula: 'Cellulose + O₂ → CO₂ + H₂O + Ash',
      microNote: 'Bonds break, new gases form',
      tempC: Math.round(25 + t * 310),
      minC: 20,
      maxC: 360,
    },
    milk: {
      label: 'Fresh Milk → Curdled Milk',
      chemical: true,
      formula: 'Lactose → Lactic Acid',
      microNote: 'Acid forms, proteins curdle',
      tempC: Math.round(28 + t * 6),
      minC: 0,
      maxC: 100,
    },
  };
  const s = scenarios[preset] || scenarios.ice;

  const badgeBg = t <= 0.08 ? '#f8fafc' : s.chemical ? '#fef2f2' : '#f0fdf4';
  const badgeStroke = t <= 0.08 ? '#cbd5e1' : s.chemical ? '#fca5a5' : '#86efac';
  const badgeText =
    t <= 0.08 ? 'Initial State' : s.chemical ? 'Chemical • New Substance' : 'Physical • Same Substance';

  return (
    <LabCanvas>
      {/* Minimal status pill */}
      <g transform="translate(36, 22)">
        <rect x="0" y="0" width="220" height="32" rx="16" fill={badgeBg} stroke={badgeStroke} strokeWidth="1.5" />
        <text x="110" y="20" textAnchor="middle" className="fill-slate-700 text-[11.5px] font-semibold">
          {badgeText}
        </text>
      </g>

      {/* Macroscopic apparatus */}
      {preset === 'ice' && (
        <g>
          <Beaker
            x={120}
            y={147}
            w={150}
            h={175}
            fillRatio={0.14 + t * 0.48}
            liquidColor="#7dd3fc"
            ripple={t > 0.08 && t < 0.95}
            tickLabels
            label={s.label}
          >
            {/* Melting water puddle at base */}
            <ellipse
              cx="75"
              cy="163"
              rx={28 + t * 38}
              ry={4 + t * 4}
              fill="#38bdf8"
              fillOpacity={0.35 + t * 0.25}
            />
            {/* Ice cubes shrinking and settling as they melt */}
            <g opacity={Math.max(0.05, 1 - t * 0.92)}>
              <rect
                x={32 + t * 10}
                y={128 + t * 24}
                width={38 * (1 - t * 0.72)}
                height={34 * (1 - t * 0.72)}
                rx="6"
                fill="#e0f2fe"
                stroke="#38bdf8"
                strokeWidth="2"
              />
              <line
                x1={38 + t * 10}
                y1={134 + t * 24}
                x2={48 + t * 10}
                y2={134 + t * 24}
                stroke="#ffffff"
                strokeWidth="2"
                strokeLinecap="round"
              />
              <rect
                x={82 + t * 4}
                y={134 + t * 20}
                width={32 * (1 - t * 0.72)}
                height={28 * (1 - t * 0.72)}
                rx="5"
                fill="#bae6fd"
                stroke="#0284c7"
                strokeWidth="1.8"
              />
            </g>
          </Beaker>
          {t > 0.15 && (
            <HeatWave x={156} y={96} width={76} height={36} intensity={t * 0.55} color="#38bdf8" count={3} />
          )}
        </g>
      )}

      {preset === 'sugar' && (
        <Beaker
          x={120}
          y={147}
          w={150}
          h={175}
          fillRatio={0.64}
          liquidColor={lerpColor('#e0f2fe', '#bae6fd', t)}
          ripple={t > 0.05 && t < 0.85}
          tickLabels
          label={s.label}
        >
          {/* Sugar mound dissolving at bottom */}
          {t < 0.92 && (
            <path
              d={`M ${42 + t * 22} 168 Q 75 ${152 + t * 14} ${108 - t * 22} 168 Z`}
              fill="#ffffff"
              stroke="#cbd5e1"
              strokeWidth="1.2"
              opacity={1 - t}
            />
          )}
          {/* Dispersing sugar crystals */}
          {SEED_POINTS.slice(0, 12).map(([px, py], i) => {
            const spreadY = lerp(156, 74 + py * 84, t);
            const spreadX = lerp(52 + (i % 4) * 14, 18 + px * 114, t);
            return (
              <rect
                key={i}
                x={spreadX}
                y={spreadY}
                width={5.5 * (1 - t * 0.45)}
                height={5.5 * (1 - t * 0.45)}
                rx="1.2"
                fill="#ffffff"
                stroke="#94a3b8"
                strokeWidth="0.75"
                opacity={1 - t * 0.52}
                className={t > 0.05 ? 'ch01-particle-osc' : undefined}
                style={{ '--ch01-dur': `${2.1 + (i % 3) * 0.35}s`, '--ch01-delay': `${-(i * 0.25)}s` }}
              />
            );
          })}
          {/* Stirring rod */}
          {t > 0.04 && t < 0.9 && (
            <line
              x1={92 + Math.sin(t * Math.PI * 6) * 8}
              y1="-22"
              x2={75 - Math.sin(t * Math.PI * 6) * 6}
              y2="145"
              stroke="#64748b"
              strokeWidth="3.5"
              strokeLinecap="round"
              opacity="0.7"
            />
          )}
        </Beaker>
      )}

      {preset === 'boil' && (
        <g>
          <WireGauzeTripod x={195} y={322} standHeight={80} width={124} heat={t * 95} />
          <BunsenBurner x={195} y={322} heat={t * 95} />
          <Beaker
            x={127}
            y={102}
            w={136}
            h={138}
            fillRatio={0.62 - t * 0.14}
            liquidColor="#bae6fd"
            ripple={t > 0.12}
          >
            <BubbleStream x={20} y={48} width={96} height={82} intensity={t} color="#ffffff" />
          </Beaker>
          <text x="195" y="342" textAnchor="middle" className="fill-slate-600 text-[12px] font-semibold">
            {s.label}
          </text>
          <HeatWave x={158} y={246} width={74} height={32} intensity={t * 0.8} color="#f97316" count={3} />
          {t > 0.25 && (
            <GasPlume
              x={150}
              y={14}
              width={90}
              height={84}
              intensity={(t - 0.25) * 1.33}
              color="#cbd5e1"
              opacity={0.68}
              kind="steam"
              label={t > 0.45 ? 'H₂O(g) Steam' : undefined}
            />
          )}
        </g>
      )}

      {preset === 'rust' && (
        <g>
          <WatchGlass x={195} y={300} w={196} h={24} label={s.label} />
          {/* Tilted Iron Nail */}
          <g transform="translate(195, 215) rotate(-14)">
            {/* Nail head */}
            <rect x="-78" y="-12" width="12" height="24" rx="3" fill={lerpColor('#64748b', '#9a3412', t * 0.85)} stroke="#334155" strokeWidth="1.5" />
            {/* Nail shaft */}
            <path
              d="M -66 -6 L 62 -6 L 82 0 L 62 6 L -66 6 Z"
              fill={lerpColor('#cbd5e1', '#b45309', t)}
              stroke="#475569"
              strokeWidth="1.6"
            />
            {/* Metallic sheen fading as rust covers */}
            <line x1="-60" y1="-2.5" x2="56" y2="-2.5" stroke="#ffffff" strokeWidth="1.8" opacity={0.65 * (1 - t)} />
            {/* Rust crust blotches */}
            {t > 0.08 &&
              SEED_POINTS.slice(0, Math.ceil(t * 14)).map(([px, py], i) => (
                <ellipse
                  key={i}
                  cx={-58 + px * 118}
                  cy={(py - 0.5) * 9}
                  rx={3.5 + t * 3}
                  ry={2.2 + t * 1.6}
                  fill={i % 2 === 0 ? '#9a3412' : '#c2410c'}
                  opacity={0.88 * t}
                />
              ))}
          </g>
          {/* Ambient moisture droplets & O2 */}
          <g className="ch01-float-slow" style={{ '--ch01-dur': '3.0s' }}>
            <path d="M 145 148 Q 139 158 145 162 Q 151 158 145 148 Z" fill="#38bdf8" stroke="#0284c7" strokeWidth="1" />
            <text x="145" y="142" textAnchor="middle" className="fill-sky-700 font-mono text-[9px] font-bold">
              H₂O
            </text>
          </g>
          <DiatomicMolecule
            x={248}
            y={150}
            angle={-15}
            label="O₂"
            className="ch01-float-slow"
            style={{ '--ch01-dur': '2.6s' }}
          />
          {/* Flaking rust falling onto watch glass */}
          {t > 0.28 && (
            <ParticleCluster
              x={145}
              y={238}
              width={100}
              height={52}
              count={Math.ceil(t * 9)}
              color="#b45309"
              strokeColor="#7c2d12"
              radius={2.8}
              motion="ash"
              shape="flake"
            />
          )}
        </g>
      )}

      {preset === 'burn' && (
        <g>
          <WatchGlass x={195} y={300} w={196} h={24} label={s.label} />
          {/* Paper turning into charred ash from right to left */}
          <path
            d={`M 122 182 L ${266 - t * 38} 182 Q ${268 - t * 50} 222 ${256 - t * 34} ${266 - t * 14} L 122 266 Z`}
            fill={lerpColor('#f8fafc', '#1e293b', t)}
            stroke="#64748b"
            strokeWidth="2"
          />
          {/* Unburnt paper ruled lines fading */}
          {t < 0.75 && (
            <g opacity={0.4 * (1 - t)}>
              <line x1="134" y1="202" x2={220 - t * 50} y2="202" stroke="#94a3b8" strokeWidth="1.2" />
              <line x1="134" y1="222" x2={220 - t * 50} y2="222" stroke="#94a3b8" strokeWidth="1.2" />
              <line x1="134" y1="242" x2={220 - t * 50} y2="242" stroke="#94a3b8" strokeWidth="1.2" />
            </g>
          )}
          {/* Glowing ember burn front */}
          {t > 0.06 && t < 0.94 && (
            <g>
              <path
                d={`M ${258 - t * 116} 183 Q ${246 - t * 116} 224 ${252 - t * 116} 260`}
                fill="none"
                stroke="#f97316"
                strokeWidth="7"
                strokeLinecap="round"
                className="ch01-glow-pulse"
              />
              <path
                d={`M ${258 - t * 116} 186 Q ${248 - t * 116} 224 ${252 - t * 116} 256`}
                fill="none"
                stroke="#fde047"
                strokeWidth="3"
                strokeLinecap="round"
              />
            </g>
          )}
          {/* Smoke plume & falling ash flakes */}
          {t > 0.1 && (
            <GasPlume
              x={155}
              y={74}
              width={86}
              height={102}
              intensity={Math.sin(t * Math.PI) * 0.95 + 0.15}
              color="#64748b"
              opacity={0.55}
              kind="plume"
              label="CO₂ + H₂O(g)"
            />
          )}
          {t > 0.2 && (
            <ParticleCluster
              x={136}
              y={246}
              width={118}
              height={46}
              count={Math.ceil(t * 10)}
              color="#334155"
              strokeColor="#0f172a"
              radius={2.8}
              motion="ash"
              shape="flake"
            />
          )}
        </g>
      )}

      {preset === 'milk' && (
        <g>
          <Beaker
            x={120}
            y={147}
            w={150}
            h={175}
            fillRatio={0.64}
            liquidColor={lerpColor('#fefce8', '#fef08a', t)}
            liquidOpacity={0.92}
            label={s.label}
          >
            {/* Pale whey top separation */}
            {t > 0.25 && (
              <rect
                x="6"
                y="68"
                width="138"
                height={18 * t}
                rx="3"
                fill="#fef9c3"
                fillOpacity={0.75 * t}
              />
            )}
            {/* Curd clumps settling */}
            {t > 0.15 &&
              SEED_POINTS.slice(0, Math.ceil(t * 14)).map(([px, py], i) => (
                <ellipse
                  key={i}
                  cx={22 + px * 106}
                  cy={lerp(82 + py * 75, 118 + py * 46, t)}
                  rx={4.5 + t * 3}
                  ry={3 + t * 2}
                  fill="#ffffff"
                  stroke="#eab308"
                  strokeWidth="0.75"
                  className="ch01-precipitate-settle"
                  style={{ '--ch01-dur': `${2.4 + (i % 3) * 0.4}s`, '--ch01-delay': `${-(i * 0.25)}s` }}
                />
              ))}
          </Beaker>
          {/* Compact pH indicator pill */}
          <g transform="translate(46, 232)">
            <rect x="0" y="0" width="60" height="40" rx="8" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.2" />
            <rect x="10" y="8" width="40" height="10" rx="3" fill={lerpColor('#84cc16', '#ef4444', t)} />
            <text x="30" y="32" textAnchor="middle" className="fill-slate-700 font-mono text-[10px] font-bold">
              pH {(6.7 - t * 2.1).toFixed(1)}
            </text>
          </g>
        </g>
      )}

      {/* Thermometer */}
      <Thermometer x={335} y={145} tempC={s.tempC} minC={s.minC} maxC={s.maxC} level={(s.tempC - s.minC) / Math.max(1, s.maxC - s.minC)} label="Temp" />

      {/* Molecular / Particle View Panel */}
      <g transform="translate(392, 26)">
        <rect x="0" y="0" width="224" height="278" rx="16" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.8" />
        <rect x="14" y="12" width="196" height="26" rx="13" fill="#ffffff" stroke="#e2e8f0" strokeWidth="1.2" />
        <text x="112" y="29" textAnchor="middle" className="fill-teal-800 text-[11px] font-bold">
          Particle / Molecular View
        </text>

        {/* Sub-panel interior (x: 12..212, y: 46..234) */}
        <rect x="12" y="46" width="200" height="184" rx="12" fill="#ffffff" stroke="#e2e8f0" strokeWidth="1.2" />

        {preset === 'ice' && (
          <g transform="translate(12, 46)">
            {ICE_LATTICE.map(([lx, ly], i) => {
              const [mx, my] = LIQUID_H2O_POS[i];
              const cx = lerp(lx, mx, t);
              const cy = lerp(ly, my - 35, t);
              const ang = lerp((i % 2 === 0 ? 1 : -1) * 18, (i % 5) * 38 - 70, t);
              return (
                <MoleculeH2O
                  key={i}
                  x={cx}
                  y={cy}
                  angle={ang}
                  className="ch01-particle-osc"
                  style={{ '--ch01-dur': `${2.6 - t * 0.9}s`, '--ch01-delay': `${-(i * 0.25)}s` }}
                />
              );
            })}
            <text x="100" y="24" textAnchor="middle" className="fill-sky-700 font-mono text-[10px] font-bold">
              {t < 0.35 ? 'Rigid H₂O Crystal Lattice' : 'Mobile H₂O Molecules'}
            </text>
          </g>
        )}

        {preset === 'sugar' && (
          <g transform="translate(12, 46)">
            {LIQUID_H2O_POS.slice(0, 7).map(([mx, my], i) => (
              <MoleculeH2O
                key={i}
                x={mx + 8}
                y={my - 46}
                angle={(i * 42) % 360}
                scale={0.86}
                className="ch01-particle-osc"
                style={{ '--ch01-dur': '2.3s', '--ch01-delay': `${-(i * 0.3)}s` }}
              />
            ))}
            {/* Intact sugar molecules dispersing among water */}
            {[
              [42, 152, 46, 52],
              [60, 154, 148, 62],
              [50, 138, 98, 118],
              [70, 142, 154, 142],
            ].map(([sx, sy, ex, ey], i) => (
              <SugarRing
                key={i}
                x={lerp(sx, ex, t)}
                y={lerp(sy, ey, t)}
                r={7.2}
                className="ch01-float-slow"
                style={{ '--ch01-dur': '2.6s', '--ch01-delay': `${-(i * 0.4)}s` }}
              />
            ))}
            <text x="100" y="22" textAnchor="middle" className="fill-amber-700 font-mono text-[10px] font-bold">
              {t < 0.25 ? 'Sugar Crystal + H₂O' : 'Intact Sugar Dispersed'}
            </text>
          </g>
        )}

        {preset === 'boil' && (
          <g transform="translate(12, 46)">
            {/* Bottom water molecules */}
            {LIQUID_H2O_POS.slice(0, 5).map(([mx, my], i) => (
              <MoleculeH2O
                key={i}
                x={mx + 6}
                y={my - 36}
                angle={i * 35}
                scale={0.85}
                className="ch01-particle-osc"
                style={{ '--ch01-dur': `${1.8 - t * 0.6}s`, '--ch01-delay': `${-(i * 0.2)}s` }}
              />
            ))}
            {/* Escaping H2O vapor molecules with intact O-H bonds */}
            {[
              [55, 132, 48, 42],
              [98, 128, 102, 34],
              [142, 134, 154, 48],
              [120, 142, 136, 78],
            ].map(([lx, ly, vx, vy], i) => (
              <MoleculeH2O
                key={`v-${i}`}
                x={lerp(lx, vx, t)}
                y={lerp(ly, vy, t)}
                angle={-20 + i * 28}
                scale={0.88}
                className={t > 0.25 ? 'ch01-steam-drift' : 'ch01-particle-osc'}
                style={{ '--ch01-dur': '2.4s', '--ch01-delay': `${-(i * 0.5)}s` }}
              />
            ))}
            {t > 0.2 && <HeatWave x={64} y={152} width={72} height={24} intensity={t} color="#f97316" count={3} />}
            <text x="100" y="22" textAnchor="middle" className="fill-sky-700 font-mono text-[10px] font-bold">
              H₂O(l) → H₂O(g) • Intact Bonds
            </text>
          </g>
        )}

        {preset === 'rust' && (
          <g transform="translate(12, 46)">
            {/* Fe atom lattice at bottom */}
            {[42, 68, 94, 120, 146, 55, 81, 107, 133].map((fx, i) => {
              const fy = i < 5 ? 148 : 126;
              return (
                <g key={i}>
                  <circle
                    cx={fx}
                    cy={fy}
                    r="9.5"
                    fill={lerpColor('#94a3b8', '#b45309', t)}
                    stroke="#475569"
                    strokeWidth="1.2"
                  />
                  <text x={fx} y={fy + 3} textAnchor="middle" className="fill-white font-mono text-[8px] font-bold">
                    Fe
                  </text>
                </g>
              );
            })}
            {/* Incoming O2 and H2O bonding to Fe surface */}
            {[
              [48, 52, 64, 108],
              [104, 46, 98, 106],
              [154, 58, 132, 108],
            ].map(([sx, sy, ex, ey], i) => (
              <g key={`ox-${i}`} transform={`translate(${lerp(sx, ex, t)}, ${lerp(sy, ey, t)})`}>
                {i === 1 ? (
                  <MoleculeH2O x={0} y={0} scale={0.78} className="ch01-particle-osc" />
                ) : (
                  <DiatomicMolecule x={0} y={0} r={3.6} className="ch01-particle-osc" />
                )}
              </g>
            ))}
            <text x="100" y="22" textAnchor="middle" className="fill-amber-800 font-mono text-[9.5px] font-bold">
              {t < 0.35 ? 'Fe + O₂ + H₂O' : 'Fe₂O₃·xH₂O Formed'}
            </text>
          </g>
        )}

        {preset === 'burn' && (
          <g transform="translate(12, 46)">
            {/* Cellulose chain breaking into CO2, H2O, and C ash */}
            {t < 0.65 && (
              <g opacity={1 - t * 1.4}>
                <line x1="48" y1="112" x2="148" y2="112" stroke="#94a3b8" strokeWidth="2.5" />
                {[52, 84, 116, 148].map((cx, i) => (
                  <SugarRing key={i} x={cx} y={112} r={8.5} fill="#f1f5f9" stroke="#64748b" />
                ))}
              </g>
            )}
            {/* O2 molecules */}
            {t < 0.7 && (
              <g opacity={1 - t}>
                <DiatomicMolecule x={58} y={58} r={3.8} className="ch01-float-slow" />
                <DiatomicMolecule x={138} y={56} r={3.8} className="ch01-float-slow" />
              </g>
            )}
            {/* Product CO2 + H2O + Carbon ash */}
            {t > 0.15 && (
              <g opacity={clamp01((t - 0.15) * 1.3)}>
                {/* Linear CO2 */}
                <g transform="translate(64, 62)"><g className="ch01-steam-drift">
                  <line x1="-10" y1="0" x2="10" y2="0" stroke="#475569" strokeWidth="2" />
                  <circle cx="-10" cy="0" r="4" fill="#ef4444" stroke="#991b1b" strokeWidth="0.8" />
                  <circle cx="0" cy="0" r="4.5" fill="#1e293b" />
                  <circle cx="10" cy="0" r="4" fill="#ef4444" stroke="#991b1b" strokeWidth="0.8" />
                  <text x="0" y="-9" textAnchor="middle" className="fill-slate-600 font-mono text-[8.5px] font-bold">
                    CO₂
                  </text>
                </g></g>
                <MoleculeH2O x={144} y={66} scale={0.85} className="ch01-steam-drift" />
                {/* Carbon ash cluster */}
                <ParticleCluster x={64} y={136} width={72} height={32} count={8} color="#334155" strokeColor="#0f172a" radius={3.6} motion="none" shape="flake" />
              </g>
            )}
            <text x="100" y="22" textAnchor="middle" className="fill-slate-700 font-mono text-[9.5px] font-bold">
              {t < 0.35 ? 'Cellulose + O₂' : 'New: CO₂ + H₂O + C(ash)'}
            </text>
          </g>
        )}

        {preset === 'milk' && (
          <g transform="translate(12, 46)">
            {/* Lactose converting to lactic acid + curdling protein clumps */}
            {t < 0.65 && (
              <g opacity={1 - t * 1.3} className="ch01-float-slow">
                <SugarRing x={68} y={66} r={7} fill="#fefce8" stroke="#ca8a04" />
                <SugarRing x={84} y={66} r={7} fill="#fefce8" stroke="#ca8a04" />
                <text x="128" y="70" className="fill-amber-700 font-mono text-[9px] font-bold">
                  Lactose
                </text>
              </g>
            )}
            {t > 0.25 && (
              <g opacity={clamp01((t - 0.25) * 1.4)}>
                <IonBadge x={64} y={62} symbol="H" charge="+" color="#dc2626" bgColor="#fee2e2" textColor="#991b1b" r={11} />
                <text x="132" y="65" textAnchor="middle" className="fill-rose-700 font-mono text-[9px] font-bold">
                  Lactic Acid
                </text>
              </g>
            )}
            {/* Casein micelles clumping together as t advances */}
            {[
              [48, 122, 86, 134],
              [96, 114, 102, 130],
              [148, 124, 116, 136],
              [66, 152, 92, 148],
              [132, 150, 110, 148],
            ].map(([sx, sy, ex, ey], i) => (
              <circle
                key={i}
                cx={lerp(sx, ex, t)}
                cy={lerp(sy, ey, t)}
                r={9}
                fill={lerpColor('#fef9c3', '#fde047', t)}
                stroke="#ca8a04"
                strokeWidth="1.2"
                className="ch01-particle-osc"
                style={{ '--ch01-dur': '2.4s', '--ch01-delay': `${-(i * 0.3)}s` }}
              />
            ))}
            <text x="100" y="22" textAnchor="middle" className="fill-amber-800 font-mono text-[9.5px] font-bold">
              {t < 0.35 ? 'Dispersed Milk Proteins' : 'Lactic Acid Curdles Proteins'}
            </text>
          </g>
        )}

        {/* Formula & concise note footer */}
        <text x="112" y="249" textAnchor="middle" className="fill-slate-800 font-mono text-[10.5px] font-bold">
          {s.formula}
        </text>
        <text x="112" y="266" textAnchor="middle" className="fill-slate-500 text-[10px] font-medium">
          {s.microNote}
        </text>
      </g>
    </LabCanvas>
  );
}

// CH01-SIM-02: Burning of Magnesium Ribbon (Activity 1.1)
export function Sim02Magnesium({ values }) {
  const clean = clamp01((values.clean ?? 0) / 100);
  const heat = clamp01((values.heat ?? 0) / 100);
  const cleanedEnough = clean > 0.35;
  const ignited = heat > 0.45 && cleanedEnough;
  const burnProgress = ignited ? clamp01((heat - 0.45) / 0.55) : 0;

  // Sandpaper back-and-forth scrubbing motion tied deterministically to `clean`
  const scrubX = 232 + clean * 86 + Math.sin(clean * Math.PI * 6) * 14;
  const scrubY = 148 + clean * 24;

  return (
    <LabCanvas>
      <defs>
        <radialGradient id="mg-dazzle" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.98" />
          <stop offset="35%" stopColor="#fef9c3" stopOpacity="0.92" />
          <stop offset="70%" stopColor="#fde047" stopOpacity="0.48" />
          <stop offset="100%" stopColor="#fef08a" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="mg-shiny" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#cbd5e1" />
          <stop offset="45%" stopColor="#ffffff" />
          <stop offset="100%" stopColor="#94a3b8" />
        </linearGradient>
      </defs>

      {/* Status pill */}
      <g transform="translate(36, 22)">
        <rect
          x="0"
          y="0"
          width="216"
          height="32"
          rx="16"
          fill={ignited ? '#fefce8' : cleanedEnough ? '#f0fdf4' : '#f8fafc'}
          stroke={ignited ? '#fde047' : cleanedEnough ? '#86efac' : '#cbd5e1'}
          strokeWidth="1.5"
        />
        <text x="108" y="20" textAnchor="middle" className="fill-slate-700 text-[11.5px] font-semibold">
          {ignited
            ? 'Dazzling White Flame → MgO'
            : heat > 0.45 && !cleanedEnough
              ? 'Clean Oxide Layer First'
              : cleanedEnough
                ? 'Shiny Mg Ribbon Ready'
                : 'Dull MgCO₃ / Oxide Coating'}
        </text>
      </g>

      {/* Crucible tongs holding Mg ribbon */}
      <g>
        <path d="M 64 114 L 182 140 L 214 150" fill="none" stroke="#334155" strokeWidth="6.5" strokeLinecap="round" />
        <path d="M 64 134 L 182 146 L 214 155" fill="none" stroke="#64748b" strokeWidth="5.5" strokeLinecap="round" />
        <circle cx="182" cy="143" r="4.5" fill="#94a3b8" stroke="#1e293b" strokeWidth="1.5" />
        <circle cx="64" cy="114" r="7" fill="none" stroke="#334155" strokeWidth="4" />
        <circle cx="64" cy="134" r="7" fill="none" stroke="#475569" strokeWidth="4" />
        <text x="115" y="106" textAnchor="middle" className="fill-slate-500 text-[11px] font-medium">
          Tongs
        </text>
      </g>

      {/* Base shiny metallic Mg ribbon */}
      <path
        d={`M 212 152 Q 285 166 ${362 - burnProgress * 28} ${198 - burnProgress * 10}`}
        fill="none"
        stroke={burnProgress > 0.72 ? '#f8fafc' : 'url(#mg-shiny)'}
        strokeWidth="9"
        strokeLinecap="round"
      />

      {/* Rough grey MgCO3/oxide coating scraping away with Clean slider */}
      {clean < 0.98 && (
        <g opacity={1 - clean}>
          <path
            d={`M 214 152 Q 285 166 360 197`}
            fill="none"
            stroke="#78716c"
            strokeWidth="9.5"
            strokeLinecap="round"
            strokeDasharray={`${Math.max(0, 165 * (1 - clean))} 200`}
          />
          {SEED_POINTS.slice(0, Math.ceil((1 - clean) * 12)).map(([px, py], i) => (
            <circle
              key={i}
              cx={224 + px * 124}
              cy={154 + px * 42 + (py - 0.5) * 4}
              r="1.6"
              fill="#57534e"
            />
          ))}
        </g>
      )}

      {/* Animated sandpaper scrubbing the ribbon */}
      {clean < 0.98 && (
        <g transform={`translate(${scrubX}, ${scrubY}) rotate(14)`} opacity={clean > 0.02 ? 0.95 : 0.78}>
          <rect x="-28" y="-14" width="56" height="22" rx="4" fill="#d97706" stroke="#78350f" strokeWidth="1.5" />
          <rect x="-25" y="-11" width="50" height="6" rx="2" fill="#b45309" />
          <text x="0" y="3" textAnchor="middle" className="fill-white text-[9px] font-bold">
            Sandpaper
          </text>
          {/* Oxide dust falling when actively cleaning */}
          {clean > 0.04 && clean < 0.96 && (
            <ParticleCluster
              x={-18}
              y={10}
              width={36}
              height={28}
              count={5}
              color="#78716c"
              strokeColor="#44403c"
              radius={1.8}
              motion="ash"
              shape="flake"
            />
          )}
        </g>
      )}

      {/* Watch glass collecting white MgO powder */}
      <WatchGlass
        x={248}
        y={304}
        w={120}
        h={22}
        fillColor={burnProgress > 0.12 ? '#f8fafc' : undefined}
        fillOpacity={Math.min(0.96, burnProgress * 1.2)}
        particles={burnProgress > 0.15 ? Math.ceil(burnProgress * 16) : 0}
        particleColor="#e2e8f0"
        label={burnProgress > 0.15 ? 'MgO White Powder' : 'Watch Glass'}
      />

      {/* Falling white MgO flakes onto watch glass */}
      {burnProgress > 0.1 && (
        <ParticleCluster
          x={244}
          y={192}
          width={92}
          height={102}
          count={Math.ceil(burnProgress * 12)}
          color="#f8fafc"
          strokeColor="#94a3b8"
          radius={3.1}
          motion="ash"
          shape="flake"
        />
      )}

      {/* Bunsen Burner */}
      <BunsenBurner x={368} y={322} heat={values.heat} />

      {/* Bounded steady dazzling white-gold glow (no rapid flashing) */}
      {ignited && (
        <g transform={`translate(${356 - burnProgress * 22}, ${196 - burnProgress * 8})`}>
          <circle
            cx="0"
            cy="0"
            r={28 + burnProgress * 32}
            fill="url(#mg-dazzle)"
            className="ch01-glow-pulse"
            style={{ '--ch01-dur': '2.8s' }}
          />
          <circle cx="0" cy="0" r={10 + burnProgress * 10} fill="#fef9c3" opacity={0.85} />
          <circle cx="0" cy="0" r={5 + burnProgress * 5} fill="#ffffff" />
        </g>
      )}

      {/* Molecular Inset: 2Mg + O2 -> 2MgO */}
      <ZoomInset
        x={526}
        y={152}
        r={74}
        title="2Mg + O₂ → 2MgO"
        borderColor="#0f766e"
        targetX={354}
        targetY={194}
      >
        {!ignited ? (
          <g>
            {/* Mg metallic atoms */}
            {[-28, -8, 12, 32].map((mx, i) => (
              <g key={i}>
                <circle cx={mx} cy={22} r="9" fill={lerpColor('#78716c', '#cbd5e1', clean)} stroke="#475569" strokeWidth="1.2" />
                <text x={mx} y={25} textAnchor="middle" className="fill-slate-800 font-mono text-[8px] font-bold">
                  Mg
                </text>
              </g>
            ))}
            {/* O2 gas molecules */}
            <DiatomicMolecule x={-20} y={-22} angle={-12} label="O₂" className="ch01-float-slow" />
            <DiatomicMolecule x={24} y={-16} angle={18} label="O₂" className="ch01-float-slow" />
          </g>
        ) : (
          <g>
            {/* MgO ionic pairs forming */}
            {[
              [-22, -10],
              [22, 16],
            ].map(([px, py], i) => (
              <g
                key={i}
                transform={`translate(${px}, ${py})`}
                className="ch01-particle-osc"
                style={{ '--ch01-dur': '2.4s', '--ch01-delay': `${-(i * 0.5)}s` }}
              >
                <circle cx="-8" cy="0" r="9.5" fill="#f8fafc" stroke="#64748b" strokeWidth="1.4" />
                <text x="-8" y="3" textAnchor="middle" className="fill-slate-700 font-mono text-[7.5px] font-bold">
                  Mg²⁺
                </text>
                <circle cx="9" cy="0" r="9.5" fill="#fee2e2" stroke="#dc2626" strokeWidth="1.4" />
                <text x="9" y="3" textAnchor="middle" className="fill-rose-800 font-mono text-[7.5px] font-bold">
                  O²⁻
                </text>
              </g>
            ))}
          </g>
        )}
      </ZoomInset>
      <text x="526" y="248" textAnchor="middle" className="fill-slate-600 font-mono text-[11px] font-bold">
        {ignited ? 'Combination Reaction' : 'Mg + O₂ (Air)'}
      </text>
    </LabCanvas>
  );
}

// CH01-SIM-03: Formation of Yellow Precipitate (PbI2) (Activity 1.2)
export function Sim03YellowPrecipitate({ values }) {
  const added = clamp01((values.kiAdded ?? 0) / 100);
  const settle = clamp01((values.settle ?? 0) / 100);
  const pbi2Amount = added;

  // Exact world coordinates of tilted KI test tube mouth (pivot at local cx=24, cy=24 -> world 144, 88)
  const tiltDeg = added * 44;
  const rad = (tiltDeg * Math.PI) / 180;
  const dx = 24;
  const dy = -24;
  const lipX = 144 + dx * Math.cos(rad) - dy * Math.sin(rad);
  const lipY = 88 + dx * Math.sin(rad) + dy * Math.cos(rad);

  const cloudColor = lerpColor('#e0f2fe', '#fef08a', pbi2Amount * (1 - settle * 0.85));

  return (
    <LabCanvas>
      {/* Virtual safety badge (NCERT guardrail) */}
      <g transform="translate(36, 22)">
        <rect x="0" y="0" width="184" height="30" rx="15" fill="#fffbeb" stroke="#fcd34d" strokeWidth="1.3" />
        <text x="92" y="19" textAnchor="middle" className="fill-amber-900 text-[11px] font-semibold">
          Virtual Lab • Lead Salt
        </text>
      </g>

      {/* Pouring KI(aq) test tube */}
      <TestTube
        x={120}
        y={64}
        w={48}
        h={148}
        fillRatio={Math.max(0.08, 0.56 - added * 0.44)}
        liquidColor="#e0f2fe"
        tilted={tiltDeg}
        ticks
        label="KI(aq)"
      />

      {/* Animated pouring stream from KI tube into Pb(NO3)2 tube */}
      {added > 0.04 && added < 0.96 && (
        <g>
          <path
            d={`M ${lipX.toFixed(1)} ${lipY.toFixed(1)} Q ${((lipX + 282) / 2 + 12).toFixed(1)} ${(lipY + 20).toFixed(1)} 282 140`}
            fill="none"
            stroke="#bae6fd"
            strokeWidth="5"
            strokeLinecap="round"
            opacity="0.85"
          />
          <path
            d={`M ${lipX.toFixed(1)} ${lipY.toFixed(1)} Q ${((lipX + 282) / 2 + 12).toFixed(1)} ${(lipY + 20).toFixed(1)} 282 140`}
            fill="none"
            stroke="#38bdf8"
            strokeWidth="2.5"
            strokeLinecap="round"
            className="ch01-flow-dash"
          />
        </g>
      )}

      {/* Test tube rack / stand holding main tube */}
      <g>
        <rect x="232" y="314" width="102" height="8" rx="3" fill="#334155" />
        <rect x="238" y="190" width="6" height="126" rx="2" fill="#64748b" />
        <rect x="322" y="190" width="6" height="126" rx="2" fill="#64748b" />
        <rect x="232" y="190" width="102" height="8" rx="3" fill="#475569" />
      </g>

      {/* Main Test Tube: Pb(NO3)2(aq) + KI(aq) */}
      <TestTube
        x={244}
        y={104}
        w={78}
        h={198}
        fillRatio={0.42 + added * 0.30}
        liquidColor={cloudColor}
        liquidOpacity={0.78}
        ripple={added > 0.04 && added < 0.94}
        ticks
        label={added > 0.05 ? 'PbI₂(s)↓ + KNO₃(aq)' : 'Pb(NO₃)₂(aq)'}
      >
        {/* Swirling & settling yellow PbI2 crystals */}
        {pbi2Amount > 0.04 && (
          <ParticleCluster
            x={10}
            y={lerp(72, 148, settle)}
            width={58}
            height={lerp(106, 36, settle)}
            count={Math.ceil(pbi2Amount * 18)}
            color="#facc15"
            strokeColor="#a16207"
            radius={3.4}
            motion={settle > 0.85 ? 'none' : 'settle'}
            shape="crystal"
          />
        )}

        {/* Dense yellow PbI2 precipitate bed at bottom */}
        {pbi2Amount > 0.08 && (
          <path
            d={`M 6 168 Q 39 ${166 - (0.25 + settle * 0.75) * 16 * pbi2Amount} 72 168 L 72 172 A 34 34 0 0 1 6 172 Z`}
            fill="#eab308"
            stroke="#a16207"
            strokeWidth="1"
            opacity={clamp01(0.35 + settle * 0.65)}
          />
        )}

        {/* Dissolved spectator ions (K+ and NO3-) visibly staying in upper liquid */}
        {pbi2Amount > 0.1 &&
          SEED_POINTS.slice(0, 6).map(([px, py], i) => (
            <circle
              key={`spec-${i}`}
              cx={12 + px * 54}
              cy={72 + py * 70}
              r="2.4"
              fill={i % 2 === 0 ? '#0284c7' : '#6366f1'}
              opacity="0.72"
              className="ch01-particle-osc"
              style={{ '--ch01-dur': '2.3s', '--ch01-delay': `${-(i * 0.3)}s` }}
            />
          ))}
      </TestTube>

      {/* Ionic Zoom Inset showing PbI2 solid vs dissolved K+ & NO3- */}
      <ZoomInset
        x={494}
        y={156}
        r={84}
        title="Dissolved vs Solid"
        borderColor="#0f766e"
        targetX={284}
        targetY={248}
      >
        {/* Aqueous top half */}
        <rect x="-86" y="-86" width="172" height="128" fill="#e0f2fe" fillOpacity="0.48" />

        {added <= 0.05 ? (
          <g>
            <IonBadge x={-30} y={-22} symbol="Pb" charge="2+" color="#475569" bgColor="#f1f5f9" textColor="#1e293b" r={15} />
            <IonBadge x={24} y={-28} symbol="NO₃" charge="⁻" color="#6366f1" bgColor="#eef2ff" textColor="#3730a3" r={15} delay={-0.6} />
            <IonBadge x={0} y={18} symbol="NO₃" charge="⁻" color="#6366f1" bgColor="#eef2ff" textColor="#3730a3" r={15} delay={-1.1} />
          </g>
        ) : (
          <g>
            {/* Spectator K+ and NO3- ions remain dissolved */}
            <IonBadge x={-34} y={-34} symbol="K" charge="+" color="#0284c7" bgColor="#e0f2fe" textColor="#0c4a6e" r={14} delay={-0.2} />
            <IonBadge x={28} y={-30} symbol="NO₃" charge="⁻" color="#6366f1" bgColor="#eef2ff" textColor="#3730a3" r={15} delay={-0.8} />
            <IonBadge x={-6} y={-6} symbol="K" charge="+" color="#0284c7" bgColor="#e0f2fe" textColor="#0c4a6e" r={14} delay={-1.3} />
            <IonBadge x={36} y={4} symbol="NO₃" charge="⁻" color="#6366f1" bgColor="#eef2ff" textColor="#3730a3" r={15} delay={-0.4} />

            {/* Yellow PbI2 solid crystals settling at bottom */}
            <ParticleCluster
              x={-52}
              y={32}
              width={104}
              height={40}
              count={Math.ceil(pbi2Amount * 14)}
              color="#facc15"
              strokeColor="#a16207"
              radius={5.2}
              motion={settle > 0.7 ? 'none' : 'settle'}
              shape="crystal"
            />
            <text x="0" y="64" textAnchor="middle" className="fill-amber-900 font-mono text-[10px] font-bold">
              PbI₂(s)↓
            </text>
          </g>
        )}
      </ZoomInset>

      {/* Clean compact ion legend below zoom lens */}
      <g transform="translate(414, 256)">
        <rect x="0" y="0" width="166" height="58" rx="10" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.2" />
        <polygon points="18,13 24,19 18,25 12,19" fill="#facc15" stroke="#a16207" strokeWidth="0.9" />
        <text x="32" y="22" className="fill-slate-700 font-mono text-[10.5px] font-bold">
          PbI₂(s) Yellow Solid
        </text>
        <circle cx="18" cy="40" r="4.5" fill="#0284c7" />
        <circle cx="30" cy="40" r="4.5" fill="#6366f1" />
        <text x="42" y="44" className="fill-slate-600 font-mono text-[10px] font-semibold">
          K⁺, NO₃⁻ Dissolved
        </text>
      </g>
    </LabCanvas>
  );
}

// CH01-SIM-04: Zinc and Acid Reaction Lab (Activity 1.3)
export function Sim04ZincAcid({ preset, values }) {
  const acid = clamp01((values.acid ?? 0) / 100);
  const isH2SO4 = preset === 'h2so4';
  const acidFormula = isH2SO4 ? 'H₂SO₄' : 'HCl';
  const saltFormula = isH2SO4 ? 'ZnSO₄' : 'ZnCl₂';
  const anionSym = isH2SO4 ? 'SO₄' : 'Cl';
  const anionCharge = isH2SO4 ? '2⁻' : '⁻';

  return (
    <LabCanvas>
      {/* Qualitative Thermometer (NCERT guardrail: qualitative warming) */}
      <Thermometer x={66} y={162} level={0.2 + acid * 0.56} showTicks={false} label="Warming" />
      {acid > 0.3 && (
        <HeatWave x={98} y={248} width={34} height={42} intensity={acid} color="#f97316" count={2} />
      )}

      {/* Conical Flask with cork */}
      <ConicalFlask
        x={132}
        y={154}
        w={136}
        h={168}
        fillRatio={acid > 0.02 ? 0.16 + acid * 0.46 : 0}
        liquidColor={isH2SO4 ? '#dcfce7' : '#bae6fd'}
        liquidOpacity={0.68}
        cork
        deliveryTube={false}
        ripple={acid > 0.08}
        ticks
        label={`Zn(s) + dil. ${acidFormula}`}
      >
        {/* Zinc granules at bottom */}
        {[42, 58, 74, 90, 50, 82].map((zx, i) => {
          const shrink = 1 - acid * 0.22;
          return (
            <polygon
              key={i}
              points={`${zx},${159} ${zx + 10 * shrink},${152} ${zx + 15 * shrink},${161} ${zx + 4 * shrink},${164}`}
              fill="#94a3b8"
              stroke="#475569"
              strokeWidth="1.1"
            />
          );
        })}

        {/* H2 bubbles rising from zinc granules */}
        <BubbleStream x={34} y={76} width={68} height={80} intensity={acid} color="#ffffff" strokeColor="#0284c7" />
      </ConicalFlask>

      {/* Glass delivery tube dipping into soap-water trough */}
      <g>
        <path
          d="M 200 156 L 200 104 Q 200 92 212 92 L 340 92 Q 352 92 352 104 L 352 292"
          fill="none"
          stroke="#64748b"
          strokeWidth="6"
          strokeLinecap="round"
        />
        <path
          d="M 200 156 L 200 104 Q 200 92 212 92 L 340 92 Q 352 92 352 104 L 352 292"
          fill="none"
          stroke="#e2e8f0"
          strokeWidth="2.6"
          strokeLinecap="round"
        />
        {acid > 0.05 && (
          <path
            d="M 200 148 L 200 104 Q 200 92 212 92 L 340 92 Q 352 92 352 104 L 352 288"
            fill="none"
            stroke="#38bdf8"
            strokeWidth="2"
            className="ch01-flow-dash"
          />
        )}
      </g>

      {/* Soap-solution trough on bench collecting H2(g) soap bubbles */}
      <g transform="translate(302, 260)">
        <rect x="4" y="18" width="96" height="40" rx="4" fill="#ccfbf1" fillOpacity="0.72" />
        <ellipse cx="52" cy="18" rx="48" ry="3.5" fill="#99f6e4" stroke="#ffffff" strokeOpacity="0.65" strokeWidth="1" />
        <path
          d="M 0 0 L 4 6 L 4 56 Q 4 62 10 62 L 94 62 Q 100 62 100 56 L 100 6 L 104 0"
          fill="url(#glass-sheen)"
          stroke="#64748b"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        <text x="52" y="80" textAnchor="middle" className="fill-slate-600 text-[11.5px] font-semibold">
          Soap Solution
        </text>
      </g>

      {/* H2-filled soap bubbles rising out of the trough */}
      {acid > 0.05 && (
        <g>
          <BubbleStream x={334} y={248} width={36} height={42} intensity={acid} color="#e0f2fe" strokeColor="#0284c7" />
          {SEED_POINTS_24.slice(0, Math.ceil(acid * 6)).map(([px, py], i) => {
            const bx = 326 + px * 52;
            const by = 148 + py * 96;
            const r = 7 + (i % 3) * 2.5;
            return (
              <g
                key={i}
                className="ch01-bubble-rise"
                style={{ '--ch01-dur': `${2.4 - acid * 0.7 + (i % 3) * 0.25}s`, '--ch01-delay': `${-(i * 0.38)}s` }}
              >
                <circle cx={bx} cy={by} r={r} fill="#fef9c3" fillOpacity="0.78" stroke="#f59e0b" strokeWidth="1.2" />
                <circle cx={bx - r * 0.35} cy={by - r * 0.35} r={r * 0.22} fill="#ffffff" />
                <text x={bx} y={by + 3} textAnchor="middle" className="fill-amber-900 font-mono text-[8px] font-bold">
                  H₂
                </text>
              </g>
            );
          })}
          <text x="352" y="136" textAnchor="middle" className="fill-amber-800 font-mono text-[10.5px] font-bold">
            H₂(g) Bubbles
          </text>
        </g>
      )}

      {/* Particle / Ionic Zoom Inset: Zn + 2H+ -> Zn2+ + H2 */}
      <ZoomInset
        x={522}
        y={144}
        r={78}
        title="Zn + 2H⁺ → Zn²⁺ + H₂"
        borderColor="#0f766e"
        targetX={200}
        targetY={292}
      >
        {/* Zinc metal atoms at bottom of lens */}
        {[-36, -12, 12, 36].map((zx, i) => (
          <g key={i}>
            <circle cx={zx} cy={46} r="10.5" fill="#94a3b8" stroke="#475569" strokeWidth="1.3" />
            <text x={zx} y={49} textAnchor="middle" className="fill-white font-mono text-[8.5px] font-bold">
              Zn
            </text>
          </g>
        ))}

        {/* Reacting acid ions & products */}
        {acid <= 0.05 ? (
          <text x="0" y="-6" textAnchor="middle" className="fill-slate-500 text-[10.5px] font-semibold">
            Add {acidFormula}
          </text>
        ) : (
          <g>
            <IonBadge x={-38} y={-20} symbol="H" charge="+" color="#dc2626" bgColor="#fee2e2" textColor="#991b1b" r={12} delay={-0.3} />
            <IonBadge x={36} y={-16} symbol={anionSym} charge={anionCharge} color="#6366f1" bgColor="#eef2ff" textColor="#3730a3" r={13} delay={-0.9} />
            {/* Oxidized Zn2+ entering solution */}
            <IonBadge x={-12} y={14} symbol="Zn" charge="2+" color="#0284c7" bgColor="#e0f2fe" textColor="#0c4a6e" r={14} delay={-0.5} />
            {/* Rising H2 diatomic gas molecule */}
            <DiatomicMolecule
              x={22}
              y={-38}
              r={4.5}
              color="#fef08a"
              stroke="#ca8a04"
              label="H₂↑"
              className="ch01-bubble-rise"
              style={{ '--ch01-dur': '2.1s' }}
            />
          </g>
        )}
      </ZoomInset>

      {/* Balanced equation pill */}
      <g transform="translate(428, 240)">
        <rect x="0" y="0" width="188" height="34" rx="10" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.2" />
        <text x="94" y="21" textAnchor="middle" className="fill-slate-700 font-mono text-[10.5px] font-bold">
          {`Zn + ${isH2SO4 ? 'H₂SO₄' : '2HCl'} → ${saltFormula} + H₂↑`}
        </text>
      </g>
    </LabCanvas>
  );
}
