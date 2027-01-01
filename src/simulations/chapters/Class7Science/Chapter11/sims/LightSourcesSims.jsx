// Class 7 Science Chapter 11 — Sources of Light (S01–S06)
import {
  LabCanvas,
  OpticalDefs,
  BenchSurface,
  LightRay,
  SimpleSun,
  CandleObject,
  EyeGlyph,
  StatusPill,
  NoteFooter,
} from './LightPrimitives';
import ScenePhoto from '../../shared/ScenePhoto';
import { SCENE_PHOTOS } from '../../shared/scenePhotos';

/* S01 — Fireflies at Night (Bioluminescence & Light Pollution) */
export function Sim01Fireflies({ preset = 'dark', values = {} }) {
  const glow = values.glow ?? (preset === 'lit' ? 88 : 0);
  const k = glow / 100;
  const bugs = [
    [136, 152], [194, 118], [248, 174], [304, 126], [358, 192],
    [412, 134], [468, 168], [520, 122], [174, 218], [392, 224], [488, 212],
  ];

  const renderForest = (x, w, lightPct, label, clipId) => {
    const lk = lightPct / 100;
    return (
      <g>
        <clipPath id={clipId}><rect x={x} y="66" width={w} height="222" rx="12" /></clipPath>
        <g clipPath={`url(#${clipId})`}>
          <ScenePhoto src={SCENE_PHOTOS.fireflyGlow} x={x} y={66} w={w} h={222} opacity={0.95} />
          {/* Night sky / artificial haze overlay */}
          <rect x={x} y="66" width={w} height="222" fill="#091326" opacity={0.42 - lk * 0.25} />
          <rect x={x} y="66" width={w} height="222" fill="#fef08a" opacity={lk * 0.42} />
          {/* Streetlamp glare if lit */}
          {lk > 0.1 && (
            <g>
              <line x1={x + w - 42} y1={288} x2={x + w - 42} y2={114} stroke="#334155" strokeWidth="6" />
              <circle cx={x + w - 42} cy={112} r={22 + lk * 56} fill="url(#c11-glow-warm)" opacity={lk} />
              <circle cx={x + w - 42} cy={112} r="8" fill="#fef9c3" stroke="#ca8a04" />
            </g>
          )}
          {/* Twinkling fireflies fade against bright artificial sky */}
          {bugs
            .filter(([bx]) => bx > x + 16 && bx < x + w - 16)
            .map(([bx, by], i) => (
              <g key={i} opacity={Math.max(0.12, 1 - lk * 0.85)} className="c7s11-twinkle" style={{ animationDelay: `${(i % 5) * 0.35}s` }}>
                <circle cx={bx} cy={by} r="13" fill="url(#c11-firefly)" />
                <circle cx={bx} cy={by} r="3.2" fill="#fef9c3" />
              </g>
            ))}
        </g>
        <rect x={x} y="66" width={w} height="222" rx="12" fill="none" stroke={lk > 0.5 ? '#fbbf24' : '#38bdf8'} strokeWidth="2" />
        <text x={x + w / 2} y="308" textAnchor="middle" fill="#e2e8f0" fontSize="11" fontWeight="800">{label}</text>
      </g>
    );
  };

  return (
    <LabCanvas showBench={false}>
      <OpticalDefs />
      <rect x="20" y="20" width="600" height="312" rx="16" fill="#091326" />
      {preset === 'compare' ? (
        <>
          {renderForest(44, 268, 0, 'Dark Forest (Easy to Spot)', 'c11-s01-l')}
          {renderForest(328, 268, 88, 'Bright Artificial Lights (Washed Out)', 'c11-s01-r')}
        </>
      ) : (
        renderForest(52, 536, glow, glow < 30 ? 'Dark Natural Night — Fireflies Glow Brightly!' : 'Artificial Skyglow Washes Out Firefly Flashes', 'c11-s01-f')
      )}
      <StatusPill
        x={320}
        y={42}
        text={preset === 'compare' ? 'Compare Dark Night vs Artificial Light Pollution' : `Artificial Brightness ${glow}% — ${glow < 30 ? 'Fireflies Clearly Visible' : glow < 70 ? 'Harder to Distinguish' : 'Almost Lost in Glare'}`}
        tone={glow < 30 && preset !== 'compare' ? 'emerald' : 'amber'}
        width={356}
      />
      <NoteFooter text="Fireflies make their own light (bioluminescence) — too much artificial light makes their glow hard to spot." y={346} />
    </LabCanvas>
  );
}

/* S02 — Natural and Artificial Light Sources */
const LIGHT_SOURCE_INFO = {
  sun: { title: 'The Sun', kind: 'Natural Light Source', tone: 'emerald', desc: 'Emits enormous light & heat from nuclear reactions in space.' },
  lightning: { title: 'Lightning', kind: 'Natural Light Source', tone: 'emerald', desc: 'A sudden natural electrical flash inside storm clouds.' },
  fire: { title: 'Campfire', kind: 'Natural / Traditional Source', tone: 'amber', desc: 'Burning wood releases heat and bright glowing flames.' },
  lamp: { title: 'Table Lamp', kind: 'Artificial Light Source', tone: 'sky', desc: 'Human-made electrical device that brightens a study desk.' },
  led: { title: 'LED Bulb', kind: 'Artificial Light Source', tone: 'sky', desc: 'Modern energy-saving electric light using semiconductor diodes.' },
};

export function Sim02LightSources({ preset = 'sun' }) {
  const info = LIGHT_SOURCE_INFO[preset] || LIGHT_SOURCE_INFO.sun;
  return (
    <LabCanvas showBench={false}>
      <OpticalDefs />
      <rect x="20" y="20" width="600" height="312" rx="16" fill={preset === 'sun' ? 'url(#c11-day-sky)' : 'url(#c11-night-sky)'} />

      {preset === 'sun' && <SimpleSun x={320} y={168} r={58} />}
      {preset === 'lightning' && (
        <g>
          {/* Storm clouds */}
          <ellipse cx="270" cy="112" rx="76" ry="32" fill="#334155" />
          <ellipse cx="366" cy="118" rx="84" ry="34" fill="#1e293b" />
          <ellipse cx="320" cy="96" rx="68" ry="30" fill="#475569" />
          {/* Jagged glowing bolt */}
          <polygon points="326,120 286,184 320,184 298,256 362,172 326,172 350,120" fill="#fef08a" stroke="#f59e0b" strokeWidth="2.5" filter="url(#c11-blur-soft)" />
          <polygon points="326,120 286,184 320,184 298,256 362,172 326,172 350,120" fill="#fef9c3" stroke="#facc15" strokeWidth="1.5" />
        </g>
      )}
      {preset === 'fire' && (
        <g>
          <clipPath id="c11-s02-fire"><rect x="190" y="84" width="260" height="172" rx="14" /></clipPath>
          <g clipPath="url(#c11-s02-fire)">
            <ScenePhoto src={SCENE_PHOTOS.fireplace} x={190} y={84} w={260} h={172} />
          </g>
          <rect x="190" y="84" width="260" height="172" rx="14" fill="none" stroke="#f59e0b" strokeWidth="2.5" />
        </g>
      )}
      {preset === 'lamp' && (
        <g transform="translate(320, 212)">
          <circle cx="0" cy="-42" r="96" fill="url(#c11-glow-warm)" className="c7s11-glow" />
          <rect x="-38" y="34" width="76" height="12" rx="5" fill="#475569" />
          <rect x="-7" y="-26" width="14" height="62" fill="#94a3b8" />
          <polygon points="-44,-22 44,-22 26,-78 -26,-78" fill="#fef3c7" stroke="#d97706" strokeWidth="2" />
        </g>
      )}
      {preset === 'led' && (
        <g transform="translate(320, 178)">
          <circle cx="0" cy="-18" r="92" fill="#e0f2fe" opacity="0.32" filter="url(#c11-blur-med)" />
          <circle cx="0" cy="-18" r="46" fill="#fef9c3" stroke="#38bdf8" strokeWidth="3" />
          <rect x="-24" y="22" width="48" height="22" rx="4" fill="#cbd5e1" stroke="#64748b" strokeWidth="1.5" />
          <rect x="-16" y="44" width="32" height="20" rx="3" fill="#64748b" />
          <text x="0" y="-12" textAnchor="middle" fill="#0369a1" fontSize="13" fontWeight="900">LED</text>
        </g>
      )}

      <rect x="120" y="266" width="400" height="44" rx="12" fill="#0f172a" fillOpacity="0.82" stroke="#475569" />
      <text x="320" y="293" textAnchor="middle" fill="#f8fafc" fontSize="11.5" fontWeight="700">{info.desc}</text>

      <StatusPill x={320} y={42} text={`${info.title} — ${info.kind}`} tone={info.tone} width={320} />
      <NoteFooter text="Objects that emit their own light are luminous sources — some are natural, others human-made." y={346} />
    </LabCanvas>
  );
}

/* S03 — Luminous and Non-luminous Objects */
export function Sim03LuminousNonLuminous({ preset = 'rays' }) {
  const lampOn = preset !== 'off';
  const showRays = preset === 'rays';

  return (
    <LabCanvas showBench={false}>
      <OpticalDefs />
      <rect x="20" y="20" width="600" height="312" rx="16" fill={lampOn ? '#fefce8' : '#091326'} stroke="#cbd5e1" />
      <BenchSurface y={268} />

      {/* Hanging room lamp (luminous) */}
      <line x1="204" y1="20" x2="204" y2="76" stroke="#475569" strokeWidth="3" />
      <polygon points="170,104 238,104 222,72 186,72" fill="#475569" stroke="#1e293b" strokeWidth="1.5" />
      <circle cx="204" cy="110" r="14" fill={lampOn ? '#fef08a' : '#64748b'} stroke="#0f172a" strokeWidth="1.4" />
      {lampOn && <circle cx="204" cy="116" r="78" fill="url(#c11-glow-warm)" opacity="0.65" />}
      <text x="204" y="140" textAnchor="middle" fill={lampOn ? '#b45309' : '#94a3b8'} fontSize="10" fontWeight="800">
        Lamp (Luminous)
      </text>

      {/* Non-luminous book & ball */}
      <g opacity={lampOn ? 1 : 0.22}>
        {/* Book */}
        <rect x="268" y="232" width="74" height="36" rx="4" fill="#0284c7" stroke="#0f172a" strokeWidth="1.5" />
        <rect x="274" y="236" width="62" height="28" rx="2" fill="#e0f2fe" />
        <text x="305" y="294" textAnchor="middle" fill={lampOn ? '#0f172a' : '#64748b'} fontSize="10" fontWeight="700">Book (Non-luminous)</text>

        {/* Ball */}
        <circle cx="408" cy="242" r="24" fill="#ef4444" stroke="#0f172a" strokeWidth="1.5" />
        <text x="408" y="294" textAnchor="middle" fill={lampOn ? '#0f172a' : '#64748b'} fontSize="10" fontWeight="700">Ball (Non-luminous)</text>
      </g>

      {/* Eye */}
      <EyeGlyph x={526} y={168} facing="left" scale={1.2} />
      <text x="526" y="198" textAnchor="middle" fill={lampOn ? '#0f172a' : '#cbd5e1'} fontSize="10" fontWeight="700">Your Eye</text>

      {/* Emitted vs Reflected rays */}
      {lampOn && showRays && (
        <>
          <LightRay x1={216} y1={118} x2={305} y2={230} color="#f59e0b" width={2.4} animated midArrow />
          <LightRay x1={305} y1={230} x2={504} y2={170} color="#0284c7" width={2.4} animated midArrow />
          <LightRay x1={216} y1={118} x2={400} y2={220} color="#f59e0b" width={2.2} animated />
          <LightRay x1={408} y1={218} x2={506} y2={172} color="#0284c7" width={2.2} animated />
          <text x="256" y="178" fill="#b45309" fontSize="9.5" fontWeight="800">Emitted</text>
          <text x="424" y="178" fill="#0369a1" fontSize="9.5" fontWeight="800">Reflected</text>
        </>
      )}

      <StatusPill
        x={320}
        y={42}
        text={!lampOn ? 'Lamp OFF → Non-luminous Objects Cannot Be Seen!' : showRays ? 'Yellow = Emitted Light  |  Blue = Reflected to Eye' : 'Lamp Glows; Book & Ball Shine Only by Reflecting Light'}
        tone={lampOn ? 'sky' : 'slate'}
        width={356}
      />
      <NoteFooter text="We see ordinary objects because they bounce (reflect) light from a luminous source into our eyes." y={346} />
    </LabCanvas>
  );
}

/* S04 — Why the Moon Shines */
export function Sim04WhyMoonShines({ preset = 'rays' }) {
  const sunOn = preset !== 'sunOff';
  const showRays = preset === 'rays';

  return (
    <LabCanvas showBench={false}>
      <OpticalDefs />
      <rect x="20" y="20" width="600" height="312" rx="16" fill="url(#c11-night-sky)" />

      {/* Sun */}
      {sunOn ? (
        <SimpleSun x={98} y={180} r={44} />
      ) : (
        <circle cx={98} cy={180} r="44" fill="#1e293b" stroke="#475569" strokeWidth="2" strokeDasharray="6 4" />
      )}
      <text x={98} y={248} textAnchor="middle" fill={sunOn ? '#fde047' : '#64748b'} fontSize="11.5" fontWeight="800">
        {sunOn ? 'Sun (Luminous)' : 'Sunlight OFF'}
      </text>

      {/* Moon */}
      <g transform="translate(352, 134)">
        <circle cx="0" cy="0" r="36" fill={sunOn ? '#f1f5f9' : '#1e293b'} stroke={sunOn ? '#e2e8f0' : '#475569'} strokeWidth="2" />
        {/* Dark unlit night side away from Sun */}
        {sunOn && <path d="M 0 -36 A 36 36 0 0 1 0 36 Z" fill="#334155" opacity="0.65" />}
        {/* Subtle craters */}
        <circle cx="-12" cy="-10" r="6" fill="#cbd5e1" opacity="0.55" />
        <circle cx="-16" cy="12" r="4.5" fill="#cbd5e1" opacity="0.55" />
        <circle cx="-4" cy="4" r="3.5" fill="#cbd5e1" opacity="0.45" />
        <text x="0" y="54" textAnchor="middle" fill="#e2e8f0" fontSize="10.5" fontWeight="700">Moon (Non-luminous)</text>
      </g>

      {/* Earth */}
      <g>
        <clipPath id="c11-s04-earth"><circle cx={516} cy={222} r="36" /></clipPath>
        <g clipPath="url(#c11-s04-earth)">
          <ScenePhoto src={SCENE_PHOTOS.earthDayNight} x={480} y={186} w={72} h={72} opacity={sunOn ? 1 : 0.35} />
        </g>
        <circle cx={516} cy={222} r="36" fill="none" stroke="#38bdf8" strokeWidth="2" />
        <text x={516} y={278} textAnchor="middle" fill="#7dd3fc" fontSize="11" fontWeight="700">Earth</text>
      </g>

      {/* Rays */}
      {sunOn && showRays && (
        <>
          <LightRay x1={144} y1={170} x2={316} y2={132} color="#fef08a" width={2.8} animated midArrow />
          <LightRay x1={328} y1={154} x2={482} y2={212} color="#38bdf8" width={2.6} animated midArrow />
          <text x="234" y="138" textAnchor="middle" fill="#fde047" fontSize="10" fontWeight="700">Sunlight</text>
          <text x="424" y="170" textAnchor="middle" fill="#7dd3fc" fontSize="10" fontWeight="700">Reflected to Earth</text>
        </>
      )}

      <StatusPill
        x={320}
        y={42}
        text={!sunOn ? 'Without Sunlight, the Moon Would Look Completely Dark!' : 'Moon Shines Because It Reflects Sunlight (Not Its Own Light)'}
        tone={sunOn ? 'amber' : 'slate'}
        width={376}
      />
      <NoteFooter text="The Moon is non-luminous — only the half facing the Sun is bright, reflecting sunlight toward Earth." y={346} />
    </LabCanvas>
  );
}

/* S05 — Evolution of Lighting */
const LIGHTING_ERAS = [
  { id: 'fire', name: 'Campfire', energy: 'Wood / Fuel', x: 112 },
  { id: 'diya', name: 'Oil Lamp (Diya)', energy: 'Vegetable Oil', x: 254 },
  { id: 'candle', name: 'Wax Candle', energy: 'Wax Fuel', x: 396 },
  { id: 'bulb', name: 'Electric LED', energy: 'Electricity', x: 530 },
];

export function Sim05EvolutionLighting({ preset = 'all' }) {
  const renderEraIcon = (id, cx, cy, s = 1) => {
    if (id === 'fire') {
      return (
        <g transform={`translate(${cx}, ${cy}) scale(${s})`}>
          <clipPath id={`c11-s05-f-${cx}`}><rect x="-36" y="-28" width="72" height="56" rx="10" /></clipPath>
          <g clipPath={`url(#c11-s05-f-${cx})`}><ScenePhoto src={SCENE_PHOTOS.fireplace} x={-36} y={-28} w={72} h={56} /></g>
          <rect x="-36" y="-28" width="72" height="56" rx="10" fill="none" stroke="#f59e0b" strokeWidth="1.5" />
        </g>
      );
    }
    if (id === 'diya') {
      return (
        <g transform={`translate(${cx}, ${cy}) scale(${s})`}>
          <circle cx="0" cy="-14" r="24" fill="url(#c11-glow-warm)" className="c7s11-glow" />
          <path d="M -26 4 C -24 24 24 24 26 4 L 34 -4 C 14 2 -14 2 -34 -4 Z" fill="#b45309" stroke="#78350f" strokeWidth="1.6" />
          <ellipse cx="0" cy="0" rx="22" ry="6" fill="#f59e0b" opacity="0.8" />
          <path d="M 16 -2 C 11 -14 14 -28 20 -34 C 26 -28 29 -14 24 -2 Z" fill="url(#c11-flame)" className="c7s11-flicker" />
        </g>
      );
    }
    if (id === 'candle') {
      return (
        <g transform={`translate(${cx}, ${cy + 22}) scale(${s * 0.9})`}>
          <CandleObject x={0} y={0} h={42} lit />
        </g>
      );
    }
    return (
      <g transform={`translate(${cx}, ${cy}) scale(${s})`}>
        <circle cx="0" cy="-6" r="26" fill="#fef08a" opacity="0.35" filter="url(#c11-blur-soft)" />
        <circle cx="0" cy="-6" r="18" fill="#fef9c3" stroke="#0ea5e9" strokeWidth="2" />
        <rect x="-10" y="10" width="20" height="10" rx="2" fill="#cbd5e1" stroke="#475569" />
        <rect x="-7" y="20" width="14" height="8" rx="2" fill="#64748b" />
        <text x="0" y="-2" textAnchor="middle" fill="#0369a1" fontSize="8.5" fontWeight="900">LED</text>
      </g>
    );
  };

  return (
    <LabCanvas showBench={false}>
      <OpticalDefs />
      <rect x="20" y="20" width="600" height="312" rx="16" fill="#0f172a" />

      {preset === 'all' ? (
        <>
          <line x1="80" y1="184" x2="560" y2="184" stroke="#475569" strokeWidth="3" strokeDasharray="6 6" />
          {LIGHTING_ERAS.map((e) => (
            <g key={e.id}>
              {renderEraIcon(e.id, e.x, 174, 1.02)}
              <text x={e.x} y={248} textAnchor="middle" fill="#f8fafc" fontSize="11" fontWeight="800">{e.name}</text>
              <text x={e.x} y={266} textAnchor="middle" fill="#fde047" fontSize="9.5" fontWeight="600">{e.energy}</text>
            </g>
          ))}
          <StatusPill x={320} y={42} text="From Campfires to Clean, Bright Electric LEDs" tone="amber" width={316} />
        </>
      ) : (() => {
        const era = LIGHTING_ERAS.find((e) => e.id === preset) || LIGHTING_ERAS[0];
        return (
          <>
            {renderEraIcon(era.id, 320, 176, 2.05)}
            <text x="320" y="268" textAnchor="middle" fill="#f8fafc" fontSize="15" fontWeight="800">{era.name}</text>
            <text x="320" y="290" textAnchor="middle" fill="#fde047" fontSize="11.5" fontWeight="700">Energy Source: {era.energy}</text>
            <StatusPill x={320} y={42} text={`Lighting Era: ${era.name} (${era.energy})`} tone="amber" width={316} />
          </>
        );
      })()}
      <NoteFooter text="Over history, artificial lighting moved from smoky flames to efficient, clean electric lamps." y={346} />
    </LabCanvas>
  );
}

/* S06 — LED Lighting Explorer */
export function Sim06LedExplorer({ preset = 'compare' }) {
  const lamps = [
    { id: 'inc', name: 'Incandescent', w: '60 W', bar: 160, color: '#ef4444', heat: 'Very hot (mostly waste heat)', x: 140 },
    { id: 'cfl', name: 'CFL Tube', w: '14 W', bar: 76, color: '#f59e0b', heat: 'Warm • contains mercury', x: 320 },
    { id: 'led', name: 'LED Bulb', w: '9 W', bar: 42, color: '#10b981', heat: 'Cool • longest lasting', x: 500 },
  ];

  return (
    <LabCanvas showBench={false}>
      <OpticalDefs />
      <rect x="20" y="20" width="600" height="312" rx="16" fill="#f8fafc" stroke="#cbd5e1" />

      {preset === 'disposal' ? (
        <g>
          <rect x="64" y="96" width="236" height="176" rx="14" fill="#fef3c7" stroke="#f59e0b" strokeWidth="2" />
          <text x="182" y="130" textAnchor="middle" fill="#92400e" fontSize="13" fontWeight="800">CFL Disposal</text>
          <text x="182" y="162" textAnchor="middle" fill="#78350f" fontSize="10.5" fontWeight="600">Contains a tiny trace of mercury.</text>
          <text x="182" y="184" textAnchor="middle" fill="#78350f" fontSize="10.5" fontWeight="600">Do not throw in regular bins</text>
          <text x="182" y="204" textAnchor="middle" fill="#78350f" fontSize="10.5" fontWeight="600">or break the glass tube.</text>
          <text x="182" y="242" textAnchor="middle" fill="#b45309" fontSize="10.5" fontWeight="800">Recycle at e-waste centres!</text>

          <rect x="340" y="96" width="236" height="176" rx="14" fill="#ecfdf5" stroke="#10b981" strokeWidth="2" />
          <text x="458" y="130" textAnchor="middle" fill="#065f46" fontSize="13" fontWeight="800">LED Disposal</text>
          <text x="458" y="162" textAnchor="middle" fill="#047857" fontSize="10.5" fontWeight="600">No mercury inside.</text>
          <text x="458" y="184" textAnchor="middle" fill="#047857" fontSize="10.5" fontWeight="600">Uses less electricity & lasts</text>
          <text x="458" y="204" textAnchor="middle" fill="#047857" fontSize="10.5" fontWeight="600">much longer than filament bulbs.</text>
          <text x="458" y="242" textAnchor="middle" fill="#065f46" fontSize="10.5" fontWeight="800">Still recycle as e-waste!</text>
          <StatusPill x={320} y={42} text="Responsible Recycling of Used Lamps" tone="emerald" width={296} />
        </g>
      ) : (
        <>
          {lamps.map((l) => {
            const dim = (preset === 'led' && l.id !== 'led') || (preset === 'incandescent' && l.id !== 'inc');
            return (
              <g key={l.id} opacity={dim ? 0.3 : 1}>
                <circle cx={l.x} cy={120} r="36" fill="#fef08a" opacity="0.4" filter="url(#c11-blur-soft)" />
                <circle cx={l.x} cy={120} r="24" fill="#fef9c3" stroke={l.color} strokeWidth="2.5" />
                <rect x={l.x - 10} y={142} width="20" height="12" rx="3" fill="#64748b" />
                <text x={l.x} y={176} textAnchor="middle" fill="#0f172a" fontSize="11.5" fontWeight="800">{l.name}</text>
                <text x={l.x} y={194} textAnchor="middle" fill={l.color} fontSize="13" fontWeight="900">{l.w} (sample)</text>
                {/* Illustrative energy bar */}
                <rect x={l.x - 42} y={210} width="84" height="14" rx="5" fill="#e2e8f0" />
                <rect x={l.x - 42} y={210} width={Math.min(84, (l.bar / 160) * 84)} height="14" rx="5" fill={l.color} />
                <text x={l.x} y={244} textAnchor="middle" fill="#475569" fontSize="9.5" fontWeight="600">{l.heat}</text>
              </g>
            );
          })}
          <StatusPill x={320} y={42} text="Illustrative Power Needed for Similar Brightness" tone="emerald" width={340} />
        </>
      )}
      <NoteFooter text="Illustrative comparison at similar light output: LEDs produce bright light with far less wasted heat." y={346} />
    </LabCanvas>
  );
}
