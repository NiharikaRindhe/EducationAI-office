import { useId, useRef, useState } from 'react';
import { clamp, easeOutCubic, useTick } from './labHooks';
import { LabDefs, LabShell, Pill, Scene, SliderRow } from './LabUI';

const NAILS = [
  { id: 'n1', x: 162, y: 174, ang: -24, slotX: -32 },
  { id: 'n2', x: 242, y: 186, ang: 16, slotX: -16 },
  { id: 'n3', x: 320, y: 170, ang: -8, slotX: 0 },
  { id: 'n4', x: 398, y: 182, ang: 28, slotX: 16 },
  { id: 'n5', x: 472, y: 172, ang: -18, slotX: 32 },
];

export function S06ChurnMagnetSim() {
  const uid = useId();
  const svgRef = useRef(null);
  const t = useTick(true);

  const [tab, setTab] = useState('churn'); // 'churn' | 'magnet'
  const [churnStart, setChurnStart] = useState(null);
  const [collectStart, setCollectStart] = useState(null);

  const [magnetPct, setMagnetPct] = useState(0); // 0..100 sweep across tray
  const [dragging, setDragging] = useState(false);
  const [collectedAt, setCollectedAt] = useState({}); // { [id]: timestamp }
  const [didChurn, setDidChurn] = useState(false);
  const [didMagnet, setDidMagnet] = useState(false);

  const churnFrac = churnStart !== null ? clamp((t - churnStart) / 2.2, 0, 1) : 0;
  const butterReady = churnFrac >= 0.6;
  // Smooth continuous spin & side wobble of wooden mathni during churning
  const spinEnvelope = churnStart !== null && churnFrac < 0.92 ? Math.sin(churnFrac * Math.PI) : 0;
  const paddleScaleX = churnStart !== null && churnFrac < 0.92 ? Math.cos(t * 20) : 1;
  const mathniWobble = Math.sin(t * 14) * 8 * spinEnvelope;

  const collectU = collectStart !== null ? easeOutCubic(clamp((t - collectStart) / 0.65, 0, 1)) : 0;
  const collected = collectStart !== null;

  const magnetX = 110 + (magnetPct / 100) * 420;
  const nailsPickedCount = Object.keys(collectedAt).length;

  function startChurn() {
    setChurnStart(t);
    setCollectStart(null);
  }

  function handleCollectButter() {
    setCollectStart(t);
    setDidChurn(true);
  }

  function updateSweep(pct) {
    const clamped = clamp(pct, 0, 100);
    setMagnetPct(clamped);
    const sweepX = 110 + (clamped / 100) * 420;
    const next = { ...collectedAt };
    let changed = false;
    for (const nail of NAILS) {
      if (next[nail.id] === undefined && Math.abs(sweepX - nail.x) <= 50) {
        next[nail.id] = t;
        changed = true;
      }
    }
    if (changed) {
      setCollectedAt(next);
      if (Object.keys(next).length >= NAILS.length) setDidMagnet(true);
    }
  }

  function handlePointerMove(e) {
    if (!dragging || !svgRef.current) return;
    const rect = svgRef.current.getBoundingClientRect();
    const px = ((e.clientX - rect.left) / rect.width) * 640;
    updateSweep(((px - 110) / 420) * 100);
  }

  const completed = didChurn && didMagnet;

  const noteText =
    tab === 'churn'
      ? collected
        ? 'Lighter cream butter lifted neatly into the bowl, leaving thin buttermilk inside the pot!'
        : butterReady
          ? 'Spinning caused lighter butter globules to float at the top! Click "Collect Butter".'
          : 'Click "Churn Curd (Mathni)" to spin the wooden churner and separate lighter butter.'
      : nailsPickedCount >= NAILS.length
        ? 'All iron nails snapped cleanly to the magnet poles, leaving non-magnetic sawdust behind!'
        : `Drag the magnet (or use the Sweep slider) across the sawdust to pull out iron nails (${nailsPickedCount}/${NAILS.length}).`;

  return (
    <LabShell
      question="How do churning and a magnet separate mixtures?"
      note={noteText}
      completed={completed}
    >
      <div className="flex flex-wrap justify-center gap-1.5">
        <Pill active={tab === 'churn'} onClick={() => setTab('churn')}>
          1. Churning Curd {didChurn ? '✓' : ''}
        </Pill>
        <Pill active={tab === 'magnet'} onClick={() => setTab('magnet')}>
          2. Magnetic Separation {didMagnet ? '✓' : ''}
        </Pill>
      </div>

      <Scene>
        {tab === 'churn' ? (
          <svg viewBox="0 0 640 250" className="h-[235px] w-full sm:h-[280px]">
            <LabDefs prefix={uid} />
            <rect width="640" height="250" fill="#fffbeb" />
            <ellipse cx="255" cy="216" rx="76" ry="14" fill="#0f172a" opacity="0.1" />
            <ellipse cx="495" cy="188" rx="56" ry="18" fill="#0f172a" opacity="0.08" />

            {/* Earthen Matka Pot */}
            <g transform="translate(255 154)">
              <path d="M -72 -48 Q -84 22 -52 58 Q 0 72 52 58 Q 84 22 72 -48 Z" fill={`url(#${uid}-clay)`} stroke="#7c2d12" strokeWidth="2.4" />
              <ellipse cx="0" cy="-48" rx="72" ry="13" fill="#ffffff" stroke="#9a3412" strokeWidth="2.2" />
              <ellipse cx="0" cy="-48" rx="64" ry="9" fill="#fef3c7" />

              {/* Churning Ripples */}
              {churnStart !== null && churnFrac < 0.92 && (
                <ellipse cx="0" cy="-48" rx={24 + ((t * 42) % 34)} ry={4 + ((t * 6) % 4)} fill="none" stroke="#f59e0b" strokeWidth="1.2" opacity="0.6" />
              )}

              {/* Rotating Fluted Mathni Wooden Churner */}
              <g transform={`translate(${mathniWobble} 0)`}>
                <rect x="-4" y="-128" width="8" height="132" rx="3" fill="#78350f" />
                <g transform={`translate(0 6) scale(${paddleScaleX} 1)`}>
                  <rect x="-18" y="-8" width="36" height="16" rx="5" fill="#92400e" stroke="#451a03" strokeWidth="1.5" />
                </g>
              </g>

              <text y="84" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#7c2d12">
                {collected ? 'Buttermilk left inside' : 'Curd + Rotating Mathni'}
              </text>
            </g>

            {/* Right Butter Bowl */}
            <g transform="translate(495 170)">
              <ellipse cx="0" cy="0" rx="58" ry="24" fill={`url(#${uid}-steel)`} stroke="#ca8a04" strokeWidth="2.2" />
              <ellipse cx="0" cy="-1" rx="46" ry="16" fill="#f8fafc" />
              <text y="42" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#a16207">
                {collected ? 'Collected Butter ✓' : 'Butter Bowl'}
              </text>
            </g>

            {/* Butter Lump(s): Coalesce on pot surface -> Arc smoothly into Butter Bowl */}
            {churnFrac > 0.25 && (
              <g>
                {[-18, 0, 18].map((bx, i) => {
                  const startX = 255 + bx * (1 - clamp((churnFrac - 0.5) * 1.4, 0, 0.7));
                  const startY = 104 + (i % 2) * 3;
                  const endX = 495 + bx * 0.45;
                  const endY = 166;
                  const cx = startX + (endX - startX) * collectU;
                  const cy = startY + (endY - startY) * collectU - (collected ? Math.sin(collectU * Math.PI) * 68 : 0);
                  const r = (6 + i % 2 * 2) * clamp(churnFrac * 1.5, 0, 1.2);
                  return (
                    <ellipse
                      key={i}
                      cx={cx}
                      cy={cy}
                      rx={r}
                      ry={r * 0.72}
                      fill="#fef08a"
                      stroke="#ca8a04"
                      strokeWidth="1.4"
                    />
                  );
                })}
              </g>
            )}
          </svg>
        ) : (
          <svg
            ref={svgRef}
            viewBox="0 0 640 250"
            className="h-[235px] w-full touch-none sm:h-[280px]"
            onPointerMove={handlePointerMove}
            onPointerUp={() => setDragging(false)}
            onPointerLeave={() => setDragging(false)}
          >
            <LabDefs prefix={uid} />
            <rect width="640" height="250" fill="#f8fafc" />

            {/* Sawdust Workshop Tray */}
            <rect x="106" y="156" width="428" height="48" rx="8" fill="#fde68a" stroke="#b45309" strokeWidth="2.4" />
            {Array.from({ length: 28 }, (_, i) => (
              <circle
                key={i}
                cx={124 + i * 14.5}
                cy={168 + ((i * 7) % 24)}
                r="1.8"
                fill="#d97706"
                opacity="0.6"
              />
            ))}
            <text x="320" y="226" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#92400e">
              Drag the bar magnet over the sawdust tray (or use the Sweep slider)
            </text>

            {/* Draggable Shaded Bar Magnet */}
            <g
              transform={`translate(${magnetX} 92)`}
              onPointerDown={(e) => {
                e.currentTarget.setPointerCapture?.(e.pointerId);
                setDragging(true);
              }}
              style={{ cursor: dragging ? 'grabbing' : 'grab' }}
            >
              <rect x="-48" y="-14" width="48" height="28" rx="4" fill="#dc2626" />
              <rect x="0" y="-14" width="48" height="28" rx="4" fill="#2563eb" />
              <rect x="-48" y="-12" width="96" height="8" rx="3" fill="#ffffff" opacity="0.2" />
              <rect x="-48" y="-14" width="96" height="28" rx="4" fill="none" stroke="#1e293b" strokeWidth="1.8" />
              <text x="-24" y="4" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#ffffff" style={{ userSelect: 'none' }}>N</text>
              <text x="24" y="4" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#ffffff" style={{ userSelect: 'none' }}>S</text>
            </g>

            {/* Iron Nails with Smooth Magnetic Snap Flight onto Magnet Underside */}
            {NAILS.map((n) => {
              const stamp = collectedAt[n.id];
              const snapped = stamp !== undefined;
              const u = snapped ? easeOutCubic(clamp((t - stamp) / 0.35, 0, 1)) : 0;
              const curX = n.x + (magnetX + n.slotX - n.x) * u;
              const curY = n.y + (116 - n.y) * u;
              const curAng = n.ang + (90 - n.ang) * u;
              return (
                <g key={n.id} transform={`translate(${curX} ${curY}) rotate(${curAng})`}>
                  <rect x="-12" y="-2.5" width="21" height="5" rx="1" fill="#475569" stroke="#1e293b" strokeWidth="0.8" />
                  <rect x="-14" y="-4.5" width="3" height="9" rx="1" fill="#334155" />
                  <polygon points="9,-2.5 16,0 9,2.5" fill="#334155" />
                </g>
              );
            })}
          </svg>
        )}
      </Scene>

      {tab === 'churn' ? (
        <div className="flex flex-wrap justify-center gap-2">
          <Pill active={churnStart !== null} onClick={startChurn}>
            Churn Curd (Mathni)
          </Pill>
          <Pill active={collected} disabled={!butterReady} onClick={handleCollectButter}>
            Collect Butter
          </Pill>
        </div>
      ) : (
        <SliderRow
          label="Sweep magnet"
          value={Math.round(magnetPct)}
          min={0}
          max={100}
          onChange={updateSweep}
          displayValue={`${nailsPickedCount}/${NAILS.length} nails`}
        />
      )}
    </LabShell>
  );
}
