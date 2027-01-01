// CH05-S01 through CH05-S10: Everyday physical changes, state changes, paper/balloon/chalk, kitchen, lime water, vinegar+soda.
import { LabCanvas, Beaker, TestTube, StatusPill, NoteFooter, FizzBubbles } from './ChangePrimitives';
import ScenePhoto from '../../shared/ScenePhoto';
import { SCENE_PHOTOS } from '../../shared/scenePhotos';

export function Sim01Everyday({ preset = 'ice' }) {
  const m = {
    ice: { a: 'Solid Ice Cube', b: 'Liquid Water Puddle', tag: 'Shape & State Changed (No New Substance)', c1: '#bae6fd', c2: '#38bdf8' },
    bud: { a: 'Closed Rose Bud', b: 'Bloomed Flower', tag: 'Growth / Biological Change', c1: '#fb7185', c2: '#e11d48' },
    banana: { a: 'Green Raw Banana', b: 'Ripe Banana with Brown Spots', tag: 'Colour, Softness, Smell & Taste Changed', c1: '#84cc16', c2: '#ca8a04' },
    bottle: { a: 'Cold Dry Bottle', b: 'Droplets Outside', tag: 'Water Vapour Condensed on Cold Surface', c1: '#93c5fd', c2: '#0284c7' },
  }[preset];
  return (
    <LabCanvas showBench={false}>
      <rect x="24" y="18" width="592" height="300" rx="18" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
      <ScenePhoto
        src={{ ice: SCENE_PHOTOS.iceMelt, bud: SCENE_PHOTOS.roseBudBloom, banana: SCENE_PHOTOS.bananas, bottle: SCENE_PHOTOS.coldBottle }[preset] || SCENE_PHOTOS.iceMelt}
        x={150}
        y={68}
        w={340}
        h={186}
      />
      <text x="185" y="274" textAnchor="middle" fill="#334155" fontSize="11.5" fontWeight="700">Before: {m.a}</text>
      <text x="455" y="274" textAnchor="middle" fill="#0f172a" fontSize="11.5" fontWeight="700">After: {m.b}</text>
      <StatusPill x="320" y="42" text={m.tag} tone="teal" width={316} />
      <NoteFooter text="Appearance alone cannot always confirm a chemical reaction • NCERT pp. 57–58" />
    </LabCanvas>
  );
}

export function Sim02WaterStates({ preset = 'water' }) {
  const m = {
    ice: { title: 'Solid Ice', fill: '#bae6fd', label: 'Fixed shape & volume', tone: 'sky' },
    water: { title: 'Liquid Water', fill: '#38bdf8', label: 'Flows, takes vessel shape', tone: 'sky' },
    steam: { title: 'Water Vapour (Gas)', fill: '#e0f2fe', label: 'Invisible gas — mist is tiny droplets', tone: 'amber' },
    condense: { title: 'Condensation on Lid', fill: '#7dd3fc', label: 'Vapour cools back to liquid water!', tone: 'emerald' },
  }[preset];
  return (
    <LabCanvas benchY={292}>
      <rect x="24" y="18" width="592" height="296" rx="18" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
      <Beaker x="245" y="124" w={150} h={154} fillRatio={preset === 'steam' ? 0.25 : 0.62} liquidColor={m.fill} label={m.title} />
      {preset === 'condense' && <rect x="235" y="114" width="170" height="10" rx="4" fill="#64748b" />}
      {(preset === 'steam' || preset === 'condense') && <circle cx="320" cy="108" r="5" fill="#93c5fd" className="c7s5-fall" />}
      <StatusPill x="320" y="42" text={`${m.title}: ${m.label}`} tone={m.tone} width={334} />
      <NoteFooter text="Physical change — water stays water in solid, liquid and vapour • NCERT pp. 58–59, 66" />
    </LabCanvas>
  );
}

export function Sim03PaperFold({ preset = 'boat' }) {
  return (
    <LabCanvas showBench={false}>
      <rect x="24" y="18" width="592" height="300" rx="18" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
      {preset === 'flat' && <rect x="210" y="106" width="220" height="150" rx="4" fill="#ffffff" stroke="#475569" strokeWidth="2.4" />}
      {preset === 'boat' && (
        <g transform="translate(320, 186)">
          <polygon points="-120,0 120,0 82,56 -82,56" fill="#e0f2fe" stroke="#0369a1" strokeWidth="2.4" />
          <polygon points="-44,0 0,-66 44,0" fill="#ffffff" stroke="#0369a1" strokeWidth="2.2" />
        </g>
      )}
      {preset === 'unfolded' && (
        <g>
          <rect x="210" y="106" width="220" height="150" rx="4" fill="#ffffff" stroke="#475569" strokeWidth="2.4" />
          <line x1="210" y1="181" x2="430" y2="181" stroke="#cbd5e1" strokeWidth="2" strokeDasharray="5 4" />
          <line x1="320" y1="106" x2="320" y2="256" stroke="#cbd5e1" strokeWidth="2" strokeDasharray="5 4" />
        </g>
      )}
      <StatusPill x="320" y="42" text="Reversible Physical Change — Still Paper!" tone="emerald" width={296} />
      <NoteFooter text="No new substance forms; faint crease lines may remain • NCERT p. 59" />
    </LabCanvas>
  );
}

export function Sim04Balloon({ preset = 'burst' }) {
  return (
    <LabCanvas showBench={false}>
      <rect x="24" y="18" width="592" height="300" rx="18" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
      <g transform="translate(320, 178)">
        {preset === 'inflate' && <ellipse cx="0" cy="-10" rx="68" ry="80" fill="#fb7185" stroke="#be123c" strokeWidth="2.4" />}
        {preset === 'deflate' && <ellipse cx="0" cy="14" rx="22" ry="30" fill="#fb7185" stroke="#be123c" strokeWidth="2.2" />}
        {preset === 'burst' && (
          <g fill="#fb7185" stroke="#be123c" strokeWidth="1.8">
            <polygon points="-48,-24 -12,-38 -22,8" />
            <polygon points="8,-34 52,-12 18,14" />
            <polygon points="-28,24 14,18 -4,52" />
            <text x="0" y="82" textAnchor="middle" fill="#be123c" fontSize="13" fontWeight="800">POP! Rubber pieces — still rubber</text>
          </g>
        )}
      </g>
      <StatusPill
        x="320"
        y="42"
        text={preset === 'burst' ? 'Irreversible Physical Change (NO new substance)' : preset === 'deflate' ? 'Reversible Physical Change (Back to original)' : 'Inflated Balloon (Stretched rubber)'}
        tone={preset === 'burst' ? 'amber' : 'emerald'}
        width={344}
      />
      <NoteFooter text="Both inflating and bursting are physical changes — only bursting is irreversible • NCERT p. 59" />
    </LabCanvas>
  );
}

export function Sim05Chalk({ preset = 'crushed' }) {
  return (
    <LabCanvas showBench={false}>
      <rect x="24" y="18" width="592" height="300" rx="18" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
      {preset === 'whole' ? (
        <rect x="220" y="160" width="200" height="36" rx="12" fill="#ffffff" stroke="#64748b" strokeWidth="2.5" />
      ) : (
        <g fill="#ffffff" stroke="#94a3b8" strokeWidth="1.4">
          <ellipse cx="320" cy="224" rx="96" ry="26" fill="#e2e8f0" />
          {[[-50, 212], [-22, 206], [10, 210], [42, 214], [-8, 224], [24, 222], [-34, 226]].map(([cx, cy], i) => (
            <circle key={i} cx={320 + cx} cy={cy} r={8 + (i % 3) * 3} />
          ))}
        </g>
      )}
      <StatusPill x="320" y="42" text="Irreversible Physical Change — Size Changes, Still Chalk" tone="amber" width={352} />
      <NoteFooter text="Resetting the simulation is not physical reversal of crushed chalk • NCERT p. 59" />
    </LabCanvas>
  );
}

export function Sim06KitchenPhysical({ preset = 'veg' }) {
  const m = {
    veg: { t: 'Chopping Vegetables', d: 'Smaller pieces — still same vegetable!' },
    paper: { t: 'Cutting Paper', d: 'New shape/size — still paper!' },
    dough: { t: 'Rolling Dough', d: 'Flat chapati shape — same dough!' },
    beet: { t: 'Beetroot Extract + Water', d: 'Colour spreads (mixing ≠ chemical reaction)' },
  }[preset];
  return (
    <LabCanvas showBench={false}>
      <rect x="24" y="18" width="592" height="300" rx="18" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
      <rect x="135" y="108" width="370" height="148" rx="16" fill="#fff" stroke="#0f766e" strokeWidth="2" />
      <text x="320" y="168" textAnchor="middle" fill="#0f172a" fontSize="18" fontWeight="800">{m.t}</text>
      <text x="320" y="206" textAnchor="middle" fill="#0f766e" fontSize="13" fontWeight="700">{m.d}</text>
      <StatusPill x="320" y="42" text="Physical Changes — No New Substance Formed" tone="teal" width={316} />
      <NoteFooter text="Colour mixing alone does not prove a chemical reaction • NCERT pp. 58, 70" />
    </LabCanvas>
  );
}

export function Sim07LimeWater({ preset = 'after' }) {
  const milky = preset === 'after' || preset === 'settled';
  return (
    <LabCanvas benchY={292}>
      <rect x="24" y="18" width="592" height="296" rx="18" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
      <Beaker x="145" y="130" w={118} h={148} fillRatio={0.62} liquidColor="#bae6fd" liquidOpacity={0.55} label="A: Tap Water (Clear)" />
      <Beaker x="375" y="130" w={118} h={148} fillRatio={0.62} liquidColor={milky ? '#f1f5f9' : '#bae6fd'} liquidOpacity={milky ? 0.94 : 0.55} label={milky ? 'B: Lime Water (Milky)' : 'B: Lime Water (Clear)'} />
      {(preset === 'after' || preset === 'settled') && (
        <g>
          <line x1="204" y1="96" x2="204" y2="168" stroke="#64748b" strokeWidth="4" strokeLinecap="round" />
          <line x1="434" y1="96" x2="434" y2="168" stroke="#64748b" strokeWidth="4" strokeLinecap="round" />
          <text x="204" y="88" textAnchor="middle" fill="#475569" fontSize="10.5" fontWeight="700">Straw</text>
          <text x="434" y="88" textAnchor="middle" fill="#475569" fontSize="10.5" fontWeight="700">Straw</text>
        </g>
      )}
      {preset === 'after' && (
        <g>
          <FizzBubbles cx={204} cy={210} color="#64748b" />
          <FizzBubbles cx={434} cy={210} color="#64748b" />
        </g>
      )}
      {preset === 'settled' && <rect x="382" y="256" width="104" height="16" rx="4" fill="#ffffff" stroke="#cbd5e1" />}
      <StatusPill x="320" y="42" text={milky ? 'Exhaled carbon dioxide turns lime water milky' : 'Compare both tumblers before blowing air'} tone={milky ? 'emerald' : 'slate'} width={360} />
      <NoteFooter text="A new white substance, calcium carbonate, forms in lime water • NCERT p. 60" />
    </LabCanvas>
  );
}

export function Sim08VinegarSoda({ preset = 'fizz' }) {
  const fizz = preset === 'fizz';
  return (
    <LabCanvas benchY={292}>
      <rect x="24" y="18" width="592" height="296" rx="18" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
      <TestTube x="288" y="106" w={64} h={176} fillRatio={0.58} liquidColor={fizz ? '#fef9c3' : '#fde68a'} label={fizz ? 'Fizzing! CO₂ Gas' : 'Vinegar'} />
      {fizz && <FizzBubbles cx={320} cy={176} color="#0284c7" />}
      <StatusPill x="320" y="42" text={fizz ? 'Vinegar + Baking Soda → CO₂ Bubbles + New Substance' : 'Add Baking Soda to Observe Reaction'} tone={fizz ? 'amber' : 'slate'} width={352} />
      <NoteFooter text="Qualitative gas evolution — no invented reaction rates • NCERT p. 61" />
    </LabCanvas>
  );
}

export function Sim09GasTest({ preset = 'pass' }) {
  const pass = preset === 'pass';
  return (
    <LabCanvas benchY={292}>
      <rect x="24" y="18" width="592" height="296" rx="18" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
      <TestTube x="165" y="128" w={56} h={148} fillRatio={0.54} liquidColor="#fde68a" label="Vinegar + Soda" />
      <path d="M 193 128 L 193 92 L 448 92 L 448 214" fill="none" stroke={pass ? '#0284c7' : '#64748b'} strokeWidth="4" className={pass ? 'c7s5-flow' : undefined} />
      <Beaker x="392" y="148" w={112} h={128} fillRatio={0.62} liquidColor={pass ? '#f1f5f9' : '#bae6fd'} liquidOpacity={pass ? 0.94 : 0.55} label={pass ? 'Milky Lime Water!' : 'Clear Lime Water'} />
      {pass && <FizzBubbles cx={193} cy={180} />}
      <StatusPill x="320" y="42" text={pass ? 'Gas Turns Lime Water Milky → Confirmed CO₂!' : 'Connect Delivery Tube to Test Gas'} tone={pass ? 'emerald' : 'slate'} width={320} />
      <NoteFooter text="Standard textbook CO₂ test (excess CO₂ can eventually clear cloudiness) • NCERT pp. 61, 71" />
    </LabCanvas>
  );
}

export function Sim10MixtureCompare({ preset = 'vin_soda' }) {
  const m = {
    vin_soda: { label: 'Vinegar + Baking Soda', fizz: true, lime: 'Turns Milky (CO₂!)' },
    lem_soda: { label: 'Lemon Juice + Baking Soda', fizz: true, lime: 'Turns Milky (CO₂!)' },
    lem_vin: { label: 'Lemon Juice + Vinegar', fizz: false, lime: 'Stays Clear (No CO₂)' },
    vin_salt: { label: 'Vinegar + Salt', fizz: false, lime: 'Stays Clear (No CO₂)' },
    soda_h2o: { label: 'Baking Soda + Water', fizz: false, lime: 'Stays Clear (No CO₂)' },
  }[preset];
  return (
    <LabCanvas benchY={292}>
      <rect x="24" y="18" width="592" height="296" rx="18" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
      <Beaker x="245" y="128" w={150} h={150} fillRatio={0.56} liquidColor={m.fizz ? '#fef08a' : '#e0f2fe'} label={m.label} />
      {m.fizz && <FizzBubbles cx={320} cy={196} />}
      <StatusPill x="320" y="42" text={`${m.label}: ${m.fizz ? 'FIZZES ✓' : 'NO FIZZ'} • ${m.lime}`} tone={m.fizz ? 'emerald' : 'slate'} width={370} />
      <NoteFooter text="Acid + bicarbonate releases CO₂; other listed mixtures show no sustained fizz • NCERT pp. 61, 71" />
    </LabCanvas>
  );
}
