// Class 7 Science Chapter 12 — Night Sky & Evidence of Rotation (S10–S15)
import {
  LabCanvas,
  OpticalDefs,
  StarField,
  EarthGlobe,
  BigDipperGlyph,
  MoonDisc,
  TreeGlyph,
  StatusPill,
  NoteFooter,
} from './SpacePrimitives';

/* S10 — Foucault Pendulum Explorer */
export function Sim10FoucaultPendulum({ preset = 'h6', values = {} }) {
  const hours = values.hours ?? (preset === 'h0' ? 0 : preset === 'h12' ? 12 : 6);
  const floorAngle = (hours / 24) * 360;

  return (
    <LabCanvas showBench={false}>
      <OpticalDefs />
      <rect x="20" y="20" width="600" height="312" rx="16" fill="#0f172a" />

      {/* Rotating compass floor at North Pole */}
      <g transform="translate(320, 190)">
        <g transform={`rotate(${-floorAngle})`}>
          <circle cx="0" cy="0" r="98" fill="#1e293b" stroke="#64748b" strokeWidth="3" />
          {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg) => {
            const rad = (deg * Math.PI) / 180;
            return (
              <g key={deg}>
                <line x1={Math.cos(rad) * 82} y1={Math.sin(rad) * 82} x2={Math.cos(rad) * 94} y2={Math.sin(rad) * 94} stroke="#cbd5e1" strokeWidth={deg % 90 === 0 ? 3 : 1.5} />
                {deg % 90 === 0 && (
                  <text x={Math.cos(rad) * 68} y={Math.sin(rad) * 68 + 4} textAnchor="middle" fill="#94a3b8" fontSize="11" fontWeight="800">
                    {deg === 0 ? 'E' : deg === 90 ? 'S' : deg === 180 ? 'W' : 'N'}
                  </text>
                )}
              </g>
            );
          })}
          {/* Little red flag stuck to floor */}
          <circle cx="88" cy="0" r="6" fill="#f43f5e" />
        </g>

        {/* Fixed swing plane line */}
        <line x1="-88" y1="0" x2="88" y2="0" stroke="#fde047" strokeWidth="3" strokeDasharray="8 5" />
        {/* Pendulum bob moving along fixed plane */}
        <g className="c7s12-pendulum">
          <line x1="0" y1="0" x2="0" y2="56" stroke="#e2e8f0" strokeWidth="2.5" />
          <circle cx="0" cy="58" r="11" fill="#f59e0b" stroke="#fef08a" strokeWidth="2" />
        </g>
        <circle cx="0" cy="0" r="5" fill="#fde047" />
      </g>

      <StatusPill x={320} y={42} text={`Elapsed: ${hours} h — Floor Turned ${floorAngle}° Underneath Fixed Swing!`} tone="amber" width={366} />
      <NoteFooter text="At the pole, the pendulum’s swing plane stays fixed in space while Earth’s floor turns once every 24 h." y={346} />
    </LabCanvas>
  );
}

/* S11 — Big Dipper Night Watch (Activity 12.3) */
export function Sim11BigDipper({ preset = 'h0', values = {} }) {
  const step = values.step ?? (preset === 'h2' ? 2 : preset === 'h4' ? 4 : preset === 'h6' ? 6 : 0);
  const angle = -step * 15; // 15° per hour CCW around Polaris
  const clockHr = (8 + step) % 12 || 12;
  const ampm = 8 + step >= 12 ? 'AM' : 'PM';

  return (
    <LabCanvas showBench={false}>
      <OpticalDefs />
      <rect x="20" y="20" width="600" height="312" rx="16" fill="url(#c11-night-sky)" />
      <StarField count={26} seed={11} />

      {/* Circular guide path around Pole Star */}
      <circle cx="320" cy="182" r="78" fill="none" stroke="#38bdf8" strokeWidth="1.2" strokeDasharray="5 5" opacity="0.45" />
      <BigDipperGlyph cx={320} cy={182} angle={angle} scale={1.08} />
      {/* Pole Star (Polaris) fixed at center */}
      <circle cx="320" cy="182" r="7" fill="#fef08a" stroke="#f59e0b" strokeWidth="2" />
      <text x="320" y="206" textAnchor="middle" fill="#fde047" fontSize="10.5" fontWeight="800">Pole Star (Fixed)</text>

      <StatusPill x={320} y={42} text={`${clockHr}:00 ${ampm} — Big Dipper Turned ${Math.abs(angle)}° Around Polaris`} tone="sky" width={356} />
      <NoteFooter text="Activity 12.3: Earth rotates beneath the sky, so stars appear to circle the Pole Star every night." y={346} />
    </LabCanvas>
  );
}

/* S12 — Pole Star Explorer */
export function Sim12PoleStar({ preset = 'axisOn' }) {
  return (
    <LabCanvas showBench={false}>
      <OpticalDefs />
      <rect x="20" y="20" width="600" height="312" rx="16" fill="url(#c11-night-sky)" />
      <StarField count={24} seed={12} />

      <EarthGlobe cx={220} cy={222} r={58} tilt={23.4} litSide="left" showAxis showLabels clipId="c12-s12" />

      {/* Axis extension straight up toward Polaris */}
      {(preset === 'axisOn' || preset === 'spin') && (
        <line x1="252" y1="146" x2="368" y2="86" stroke="#fde047" strokeWidth="2.5" strokeDasharray="7 5" />
      )}

      {/* Polaris star */}
      <g transform="translate(382, 78)">
        <circle cx="0" cy="0" r="14" fill="url(#c11-glow-warm)" />
        <polygon points="0,-10 3,-3 10,0 3,3 0,10 -3,3 -10,0 -3,-3" fill="#fef08a" />
        <text x="18" y="4" fill="#fde047" fontSize="11.5" fontWeight="800">Pole Star (Dhruva Tara)</text>
      </g>

      {preset === 'sky' && (
        <g transform="translate(462, 200)">
          <circle cx="0" cy="0" r="64" fill="#091326" stroke="#38bdf8" strokeWidth="2" />
          <circle cx="0" cy="0" r="5" fill="#fef08a" />
          <circle cx="0" cy="0" r="24" fill="none" stroke="#94a3b8" strokeDasharray="4 4" />
          <circle cx="0" cy="0" r="44" fill="none" stroke="#94a3b8" strokeDasharray="4 4" />
          <text x="0" y="80" textAnchor="middle" fill="#cbd5e1" fontSize="10" fontWeight="700">Northern Sky View</text>
        </g>
      )}

      <StatusPill x={320} y={42} text="Earth’s Axis Points Nearly Directly at the Pole Star!" tone="amber" width={344} />
      <NoteFooter text="Because Earth spins around that axis, Dhruva Tara stays almost stationary in the northern sky." y={346} />
    </LabCanvas>
  );
}

/* S13 — Star Trails Camera */
export function Sim13StarTrails({ preset = 'med', values = {} }) {
  const exp = values.exp ?? (preset === 'short' ? 1 : preset === 'long' ? 6 : 3);
  const arcDeg = Math.min(340, exp * 15 * 3); // exaggerated slightly so arcs feel dramatic & clear
  const rad = (arcDeg * Math.PI) / 180;
  const radii = [28, 46, 66, 86, 108];

  const makeArc = (r, offsetDeg) => {
    const a1 = (offsetDeg * Math.PI) / 180;
    const a2 = a1 + rad;
    const x1 = Math.cos(a1) * r;
    const y1 = Math.sin(a1) * r;
    const x2 = Math.cos(a2) * r;
    const y2 = Math.sin(a2) * r;
    const large = arcDeg > 180 ? 1 : 0;
    return `M ${x1.toFixed(1)} ${y1.toFixed(1)} A ${r} ${r} 0 ${large} 1 ${x2.toFixed(1)} ${y2.toFixed(1)}`;
  };

  return (
    <LabCanvas showBench={false}>
      <OpticalDefs />
      <rect x="20" y="20" width="600" height="312" rx="16" fill="#020617" />

      <g transform="translate(320, 186)">
        {radii.map((r, i) => (
          <g key={r}>
            <path d={makeArc(r, i * 48)} fill="none" stroke={i % 2 === 0 ? '#bae6fd' : '#fef08a'} strokeWidth="2.4" strokeLinecap="round" opacity="0.82" />
            <path d={makeArc(r, i * 48 + 180)} fill="none" stroke={i % 2 === 0 ? '#93c5fd' : '#fde68a'} strokeWidth="2" strokeLinecap="round" opacity="0.65" />
          </g>
        ))}
        <circle cx="0" cy="0" r="4.5" fill="#fef08a" />
        <text x="0" y="18" textAnchor="middle" fill="#fde047" fontSize="9.5" fontWeight="700">Polaris</text>
      </g>

      <StatusPill x={320} y={42} text={`Camera Exposure: ${exp} h → Circular Star Trails Around Polaris`} tone="sky" width={366} />
      <NoteFooter text="Long-exposure cameras record Earth’s rotation as smooth glowing arcs around the celestial pole." y={346} />
    </LabCanvas>
  );
}

/* S14 — Moon Across the Sky */
export function Sim14MoonAcrossSky({ preset = 'high', values = {} }) {
  const progress = values.progress ?? (preset === 'rise' ? 10 : preset === 'set' ? 90 : 50);
  const arc = Math.PI * (1 - progress / 100);
  const mx = 320 + Math.cos(arc) * 224;
  const my = 248 - Math.sin(arc) * 164;

  return (
    <LabCanvas showBench={false}>
      <OpticalDefs />
      <rect x="20" y="20" width="600" height="312" rx="16" fill="url(#c11-night-sky)" />
      <StarField count={26} seed={14} />

      <path d="M 96 248 A 224 164 0 0 1 544 248" fill="none" stroke="#94a3b8" strokeWidth="1.8" strokeDasharray="6 6" />
      <MoonDisc cx={mx} cy={my} r={22} tint="#fef9c3" />
      <rect x="20" y="248" width="600" height="84" fill="#0f172a" stroke="#334155" />
      <text x="86" y="274" textAnchor="middle" fill="#e2e8f0" fontSize="11" fontWeight="800">EAST (Rise)</text>
      <text x="554" y="274" textAnchor="middle" fill="#e2e8f0" fontSize="11" fontWeight="800">WEST (Set)</text>

      <StatusPill x={320} y={42} text={`Night Progress ${progress}% — Moon Moves East → West`} tone="sky" width={334} />
      <NoteFooter text="Like the Sun and stars, the Moon’s nightly sweep from east to west is caused by Earth’s rotation." y={346} />
    </LabCanvas>
  );
}

/* S15 — Aryabhata Boat Analogy */
export function Sim15AryabhataBoat({ preset = 'boat' }) {
  const isBoat = preset === 'boat';

  return (
    <LabCanvas showBench={false}>
      <OpticalDefs />
      <rect x="20" y="20" width="600" height="312" rx="16" fill="#bae6fd" />
      {/* Riverbank */}
      <rect x="20" y="136" width="600" height="60" fill="#86efac" />
      {/* Stationary trees appearing to glide backward in boat view */}
      <g className={isBoat ? 'c7s12-shore' : undefined}>
        {[120, 240, 360, 480].map((tx) => (
          <TreeGlyph key={tx} x={tx} y={176} scale={0.75} />
        ))}
      </g>
      {/* River */}
      <rect x="20" y="196" width="600" height="136" fill="#0284c7" />
      {/* Boat */}
      <g className={!isBoat ? 'c7s12-boat' : undefined}>
        <polygon points="240,224 400,224 380,256 260,256" fill="#7c2d12" stroke="#451a03" strokeWidth="2" />
        <line x1="320" y1="224" x2="320" y2="176" stroke="#451a03" strokeWidth="4" />
        <polygon points="320,178 368,214 320,214" fill="#fef3c7" stroke="#d97706" />
        <text x="320" y="245" textAnchor="middle" fill="#fef08a" fontSize="11" fontWeight="800">Moving Boat →</text>
      </g>

      <StatusPill
        x={320}
        y={42}
        text={isBoat ? 'From Boat: Stationary Trees Appear to Move Backward!' : preset === 'bank' ? 'From Riverbank: Trees Stay Still, Boat Moves Forward' : 'Same Idea: Earth Spins, So Fixed Stars Seem to Drift West!'}
        tone="teal"
        width={376}
      />
      <NoteFooter text="Over 1,500 years ago, Aryabhata used this boat analogy to explain Earth’s daily rotation." y={346} />
    </LabCanvas>
  );
}
