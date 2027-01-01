import { useEffect, useRef, useState } from 'react';
import { RefreshCw } from 'lucide-react';
import { clamp } from './magnetPhysics';
import { BarMagnetSVG, LabShell, Pill, Scene, SliderRow } from './LabUI';

const PENCIL_COLORS = ['#ef4444', '#f59e0b', '#10b981', '#0ea5e9', '#6366f1', '#ec4899'];
const MAGNET_W = 116;
const HALF_W = MAGNET_W / 2;

export function S03AttractionRepulsionSim() {
  const svgRef = useRef(null);
  const [aNorthRight, setANorthRight] = useState(false);
  const [bNorthRight, setBNorthRight] = useState(false);
  const [bx, setBx] = useState(495);
  const [ax, setAx] = useState(160);
  const [pencilSpin, setPencilSpin] = useState(0);
  const [dragging, setDragging] = useState(false);
  const [observed, setObserved] = useState({ attract: false, repel: false });

  const aFacingPole = aNorthRight ? 'N' : 'S';
  const bFacingPole = bNorthRight ? 'S' : 'N';
  const sameFacing = aFacingPole === bFacingPole;

  const physRef = useRef({ ax: 160, vx: 0, bx: 495, sameFacing: false, spin: 0 });

  useEffect(() => {
    physRef.current.bx = bx;
    physRef.current.sameFacing = sameFacing;
  }, [bx, sameFacing]);

  useEffect(() => {
    let rafId;
    const step = () => {
      const p = physRef.current;
      const gap = p.bx - HALF_W - (p.ax + HALF_W);
      let force = 0;

      if (gap < 155) {
        const proximity = clamp((155 - gap) / 115, 0, 1);
        if (p.sameFacing) {
          force = -0.85 * proximity * proximity - 0.12 * proximity;
        } else if (gap > 10) {
          force = 0.72 * proximity + 0.14;
        } else {
          force = 0;
          p.vx = 0;
        }
      }

      p.vx = (p.vx + force) * 0.86;
      const prevAx = p.ax;
      const nextAx = clamp(p.ax + p.vx, 78, p.bx - MAGNET_W - 8);
      if (Math.abs(nextAx - prevAx) < 0.01) {
        p.vx = 0;
      } else {
        p.spin += (nextAx - prevAx) * 3.5;
      }
      p.ax = nextAx;

      setAx(p.ax);
      setPencilSpin(p.spin);

      if (gap < 145 && Math.abs(p.vx) > 0.15) {
        if (p.sameFacing && p.vx < -0.15) {
          setObserved((prev) => (prev.repel ? prev : { ...prev, repel: true }));
        } else if (!p.sameFacing && p.vx > 0.15) {
          setObserved((prev) => (prev.attract ? prev : { ...prev, attract: true }));
        }
      }

      rafId = requestAnimationFrame(step);
    };
    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, []);

  function updateMagnetBFromPointer(clientX) {
    const svg = svgRef.current;
    if (!svg) return;
    const rect = svg.getBoundingClientRect();
    const svgX = ((clientX - rect.left) / rect.width) * 640;
    const minBx = physRef.current.ax + MAGNET_W + 10;
    setBx(clamp(svgX, minBx, 560));
  }

  const gap = bx - HALF_W - (ax + HALF_W);
  const inRange = gap < 155;
  const completed = observed.attract && observed.repel;

  const noteText = !inRange
    ? `Drag or slide Magnet B close to Magnet A (${aFacingPole} faces ${bFacingPole}).`
    : sameFacing
      ? `Like poles (${aFacingPole}–${bFacingPole}) repel! Repulsion is the sure test of a magnet.`
      : `Unlike poles (${aFacingPole}–${bFacingPole}) attract! Flip a magnet to test like poles.`;

  return (
    <LabShell question="When do two magnets attract or repel?" note={noteText} completed={completed}>
      <Scene>
        <svg
          ref={svgRef}
          viewBox="0 0 640 275"
          className="h-[260px] w-full touch-none bg-slate-50 sm:h-[310px]"
          onPointerMove={(e) => {
            if (dragging) updateMagnetBFromPointer(e.clientX);
          }}
          onPointerUp={() => setDragging(false)}
          onPointerLeave={() => setDragging(false)}
        >
          <rect x="0" y="210" width="640" height="65" fill="#e7d3b3" />
          <line x1="0" y1="210" x2="640" y2="210" stroke="#b69362" strokeWidth="2.5" />

          {PENCIL_COLORS.map((color, idx) => {
            const px = ax - 42 + idx * 17;
            return (
              <g key={color} transform={`translate(${px} 202)`}>
                <circle r="8" fill={color} stroke="#334155" strokeWidth="1.5" />
                <g transform={`rotate(${pencilSpin})`}>
                  <line x1="-5" y1="0" x2="5" y2="0" stroke="#fef3c7" strokeWidth="2" />
                  <circle r="2.2" fill="#1e293b" />
                </g>
              </g>
            );
          })}

          {inRange && (
            <g>
              {sameFacing ? (
                <>
                  <path d={`M ${ax + HALF_W + 6} 164 Q ${(ax + bx) / 2 - 12} 140 ${ax + HALF_W + 10} 188`} fill="none" stroke="#d97706" strokeWidth="2.5" strokeDasharray="4 3" />
                  <path d={`M ${bx - HALF_W - 6} 164 Q ${(ax + bx) / 2 + 12} 140 ${bx - HALF_W - 10} 188`} fill="none" stroke="#d97706" strokeWidth="2.5" strokeDasharray="4 3" />
                  <rect x={(ax + bx) / 2 - 54} y="90" width="108" height="24" rx="12" fill="#fef3c7" stroke="#f59e0b" />
                  <text x={(ax + bx) / 2} y="106" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#92400e">
                    {aFacingPole} ↔ {bFacingPole} Repel!
                  </text>
                </>
              ) : (
                <>
                  <line x1={ax + HALF_W + 4} y1="172" x2={bx - HALF_W - 4} y2="172" stroke="#0d9488" strokeWidth="2.5" strokeDasharray="5 4" />
                  <rect x={(ax + bx) / 2 - 58} y="90" width="116" height="24" rx="12" fill="#ccfbf1" stroke="#0d9488" />
                  <text x={(ax + bx) / 2} y="106" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#115e59">
                    {aFacingPole} →← {bFacingPole} Attract!
                  </text>
                </>
              )}
            </g>
          )}

          <BarMagnetSVG x={ax} y={176} w={MAGNET_W} h={34} northRight={aNorthRight} label="Magnet A" />
          <BarMagnetSVG
            x={bx}
            y={176}
            w={MAGNET_W}
            h={34}
            northRight={bNorthRight}
            label="Magnet B (drag)"
            highlight={dragging}
            onPointerDown={(e) => {
              e.currentTarget.setPointerCapture?.(e.pointerId);
              setDragging(true);
            }}
          />
        </svg>
      </Scene>

      <SliderRow
        label="Move Magnet B"
        value={Math.round(bx)}
        min={255}
        max={560}
        onChange={(v) => setBx(Math.max(ax + MAGNET_W + 10, v))}
        suffix=" px"
      />

      <div className="flex flex-wrap justify-center gap-2">
        <Pill active={false} onClick={() => setANorthRight((v) => !v)}>
          <span className="inline-flex items-center gap-1.5">
            <RefreshCw className="h-3.5 w-3.5" /> Flip Magnet A
          </span>
        </Pill>
        <Pill active={false} onClick={() => setBNorthRight((v) => !v)}>
          <span className="inline-flex items-center gap-1.5">
            <RefreshCw className="h-3.5 w-3.5" /> Flip Magnet B
          </span>
        </Pill>
      </div>
    </LabShell>
  );
}
