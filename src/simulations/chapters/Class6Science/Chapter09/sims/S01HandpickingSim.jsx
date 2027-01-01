import { useId, useState } from 'react';
import { clamp, easeOutCubic, useTick } from './labHooks';
import { LabDefs, LabShell, Pill, Scene } from './LabUI';

const ITEMS_GRAIN = [
  { id: 's1', kind: 'stone', x: 158, y: 112 },
  { id: 's2', kind: 'stone', x: 244, y: 148 },
  { id: 's3', kind: 'stone', x: 318, y: 102 },
  { id: 'h1', kind: 'husk', x: 204, y: 92 },
  { id: 'h2', kind: 'husk', x: 282, y: 158 },
];

const ITEMS_PULAO = [
  { id: 'p1', kind: 'pepper', x: 170, y: 116 },
  { id: 'p2', kind: 'pepper', x: 238, y: 92 },
  { id: 'p3', kind: 'pepper', x: 304, y: 144 },
  { id: 'p4', kind: 'pepper', x: 214, y: 154 },
];

const BOWL_SLOTS = [
  [-24, -4],
  [-8, 6],
  [8, -6],
  [22, 4],
  [0, -14],
];

export function S01HandpickingSim() {
  const uid = useId();
  const t = useTick(true);
  const [mixture, setMixture] = useState('grain'); // 'grain' | 'pulao'
  const [pickedAt, setPickedAt] = useState({});
  const [checked, setChecked] = useState(false);

  const items = mixture === 'grain' ? ITEMS_GRAIN : ITEMS_PULAO;
  const remainingTargets = items.filter((it) => pickedAt[it.id] === undefined);
  const stonesLeft =
    mixture === 'grain'
      ? ITEMS_GRAIN.filter((it) => it.kind === 'stone' && pickedAt[it.id] === undefined).length
      : remainingTargets.length;

  function pickItem(id) {
    if (pickedAt[id] !== undefined) return;
    setPickedAt((prev) => ({ ...prev, [id]: t }));
    setChecked(false);
  }

  function pickNextOf(kind) {
    const next = remainingTargets.find((it) => !kind || it.kind === kind);
    if (next) pickItem(next.id);
  }

  function switchMix(m) {
    setMixture(m);
    setPickedAt({});
    setChecked(false);
  }

  const pickedList = items.filter((it) => pickedAt[it.id] !== undefined);
  const completed = stonesLeft === 0 && checked;

  const noteText = completed
    ? 'Clean! Handpicking works well when impurities differ clearly in size, colour, or shape and are present in small quantity.'
    : stonesLeft === 0
      ? 'All target pieces removed cleanly! Click "Check Clean Plate" to finish.'
      : mixture === 'grain'
        ? 'Tap each grey stone (or husk chaff) on the thali to lift it cleanly into the impurities bowl.'
        : 'Textbook example (Fig. 9.1): Tap whole black peppercorns to pick them aside from the vegetable pulao.';

  return (
    <LabShell question="When can we separate a mixture by hand?" note={noteText} completed={completed}>
      <div className="flex flex-wrap justify-center gap-1.5">
        <Pill active={mixture === 'grain'} onClick={() => switchMix('grain')}>
          Textbook Example: Wheat &amp; Stones
        </Pill>
        <Pill active={mixture === 'pulao'} onClick={() => switchMix('pulao')}>
          Textbook Example: Pulao &amp; Pepper
        </Pill>
      </div>

      <Scene>
        <svg viewBox="0 0 640 250" className="h-[235px] w-full sm:h-[280px]">
          <LabDefs prefix={uid} />

          {/* Warm Tabletop */}
          <rect width="640" height="250" fill="#f8fafc" />
          <ellipse cx="235" cy="142" rx="166" ry="86" fill="#0f172a" opacity="0.08" />
          <ellipse cx="515" cy="150" rx="68" ry="44" fill="#0f172a" opacity="0.07" />

          {/* Main Shaded Thali Plate */}
          <g transform="translate(235 128)">
            <ellipse cx="0" cy="0" rx="164" ry="88" fill={`url(#${uid}-steel)`} stroke="#475569" strokeWidth="2.2" />
            <ellipse cx="0" cy="2" rx="140" ry="70" fill={mixture === 'grain' ? '#fef3c7' : '#fef9c3'} stroke="#94a3b8" strokeWidth="1.5" />

            {/* Rich Wheat Kernels vs Pulao Rice & Veggies */}
            {Array.from({ length: 28 }, (_, i) => {
              const col = i % 7;
              const row = Math.floor(i / 7);
              const gx = -102 + col * 34 + (row % 2) * 10;
              const gy = -42 + row * 24 + ((col * 17) % 7) - 3;
              const rot = (i * 47) % 180;
              if (mixture === 'pulao') {
                return (
                  <g key={i} transform={`translate(${gx} ${gy}) rotate(${rot})`}>
                    <ellipse rx="7" ry="2.3" fill="#fffbeb" stroke="#e5e7eb" strokeWidth="0.6" />
                    {i % 6 === 0 && <circle cx="9" cy="4" r="3.6" fill="#22c55e" stroke="#15803d" strokeWidth="0.8" />}
                    {i % 8 === 1 && <rect x="-10" y="5" width="6" height="6" rx="1" fill="#f97316" />}
                  </g>
                );
              }
              return (
                <g key={i} transform={`translate(${gx} ${gy}) rotate(${rot})`}>
                  <ellipse rx="6.5" ry="3.2" fill="#d97706" stroke="#92400e" strokeWidth="0.7" />
                  <line x1="-4.5" y1="0" x2="4.5" y2="0" stroke="#78350f" strokeWidth="0.7" />
                </g>
              );
            })}
          </g>

          {/* Side Collection Bowl */}
          <g transform="translate(515 138)">
            <ellipse cx="0" cy="0" rx="70" ry="46" fill={`url(#${uid}-steel)`} stroke="#0f766e" strokeWidth="2.2" />
            <ellipse cx="0" cy="1" rx="54" ry="33" fill="#f1f5f9" stroke="#cbd5e1" strokeWidth="1.2" />
            <text y="68" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#0f766e">
              Removed ({pickedList.length}/{items.length})
            </text>
          </g>

          {/* Interactive Pieces with Smooth Parabolic Flight to Side Bowl */}
          {items.map((it, idx) => {
            const stamp = pickedAt[it.id];
            const isPicked = stamp !== undefined;
            const u = isPicked ? easeOutCubic(clamp((t - stamp) / 0.55, 0, 1)) : 0;
            const [slotX, slotY] = BOWL_SLOTS[idx % BOWL_SLOTS.length];
            const targetX = 515 + slotX;
            const targetY = 138 + slotY;

            const curX = it.x + (targetX - it.x) * u;
            const liftArc = isPicked ? Math.sin(u * Math.PI) * 58 : 0;
            const curY = it.y + (targetY - it.y) * u - liftArc;
            const curScale = isPicked ? 1 + Math.sin(u * Math.PI) * 0.28 : 1;

            return (
              <g
                key={it.id}
                transform={`translate(${curX} ${curY}) scale(${curScale})`}
                onClick={() => pickItem(it.id)}
                style={{ cursor: isPicked ? 'default' : 'pointer' }}
              >
                {!isPicked && <circle r="17" fill="transparent" />}
                {/* Soft drop shadow underneath while lifting */}
                {isPicked && u < 0.98 && (
                  <ellipse cx="0" cy={8 + liftArc * 0.7} rx="7" ry="3" fill="#0f172a" opacity="0.14" />
                )}
                {it.kind === 'stone' && (
                  <g>
                    <polygon points="-9,-4 2,-9 10,1 3,9 -8,6" fill="#64748b" stroke="#1e293b" strokeWidth="1.5" />
                    <polygon points="-5,-3 1,-6 4,0 -2,2" fill="#94a3b8" opacity="0.65" />
                  </g>
                )}
                {it.kind === 'husk' && (
                  <g transform="rotate(-18)">
                    <ellipse rx="11" ry="3.8" fill="#eab308" stroke="#a16207" strokeWidth="1.1" />
                    <line x1="-8" y1="0" x2="8" y2="0" stroke="#fef08a" strokeWidth="1" opacity="0.8" />
                  </g>
                )}
                {it.kind === 'pepper' && (
                  <g>
                    <circle r="6" fill="#1e293b" stroke="#0f172a" strokeWidth="1.2" />
                    <circle cx="-2" cy="-2" r="1.8" fill="#64748b" opacity="0.7" />
                  </g>
                )}
              </g>
            );
          })}
        </svg>
      </Scene>

      <div className="flex flex-wrap justify-center gap-1.5">
        {mixture === 'grain' ? (
          <>
            <Pill active={false} disabled={stonesLeft === 0} onClick={() => pickNextOf('stone')}>
              Pick Stone
            </Pill>
            <Pill active={false} disabled={!remainingTargets.some((i) => i.kind === 'husk')} onClick={() => pickNextOf('husk')}>
              Pick Husk
            </Pill>
          </>
        ) : (
          <Pill active={false} disabled={remainingTargets.length === 0} onClick={() => pickNextOf('pepper')}>
            Pick Black Pepper
          </Pill>
        )}
        <Pill active={checked} disabled={stonesLeft > 0} onClick={() => setChecked(true)}>
          Check Clean Plate
        </Pill>
      </div>
    </LabShell>
  );
}
