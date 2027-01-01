import { useRef, useState } from 'react';
import { clamp } from './labHooks';
import { LabShell, Pill, PrecisionScaleSVG, Scene, SliderRow } from './LabUI';

const PX_PER_CM = 34;
const ZERO_X = 64;
const SCALE_Y = 166;
const TIP_Y = 134;
const EYE_Y = 48;

const OBJECTS = {
  pencil: { id: 'pencil', label: 'Pencil', lengthCm: 11.5 },
  leaf: { id: 'leaf', label: 'Leaf', lengthCm: 9.4 },
};

export function S02MeasureScaleSim() {
  const svgRef = useRef(null);
  const [broken, setBroken] = useState(false);
  const [objId, setObjId] = useState('pencil');
  const [startCm, setStartCm] = useState(0.5);
  const [eyeOffsetCm, setEyeOffsetCm] = useState(-1.6); // 0 = Eye B directly above tip
  const [dragging, setDragging] = useState(false);
  const [doneModes, setDoneModes] = useState({ normal: false, broken: false });
  const [feedback, setFeedback] = useState(null);

  const obj = OBJECTS[objId];
  const objWidthPx = obj.lengthCm * PX_PER_CM;
  const startX = ZERO_X + startCm * PX_PER_CM;
  const tipX = startX + objWidthPx;
  const eyeX = tipX + eyeOffsetCm * PX_PER_CM;

  // True geometric parallax projection from (eyeX, EYE_Y) through (tipX, TIP_Y) down to SCALE_Y
  const apparentReadX = tipX - (eyeX - tipX) * ((SCALE_Y - TIP_Y) / (TIP_Y - EYE_Y));
  const apparentEndCm = Number(((apparentReadX - ZERO_X) / PX_PER_CM).toFixed(1));
  const trueEndCm = Number((startCm + obj.lengthCm).toFixed(1));

  const eyeAligned = Math.abs(eyeOffsetCm) <= 0.15;
  const startAligned = broken
    ? startCm >= 1.0 && Math.abs(startCm - Math.round(startCm)) < 0.06
    : Math.abs(startCm) < 0.06;

  function handlePointerMove(e) {
    if (!dragging || !svgRef.current) return;
    const rect = svgRef.current.getBoundingClientRect();
    const px = ((e.clientX - rect.left) / rect.width) * 640;
    const maxStart = 15 - obj.lengthCm;
    const nextCm = clamp(Math.round(((px - ZERO_X - objWidthPx / 2) / PX_PER_CM) * 10) / 10, 0, maxStart);
    setStartCm(nextCm);
    setFeedback(null);
  }

  function handleSwitchMode(isBroken) {
    setBroken(isBroken);
    setStartCm(isBroken ? 1.5 : 0.6);
    setEyeOffsetCm(-1.4);
    setFeedback(null);
  }

  function handleReadLength() {
    if (broken && startCm < 0.9) {
      setFeedback('The zero end is broken! Align the left end to a full mark like 1.0 cm.');
      return;
    }
    if (!startAligned) {
      setFeedback(
        broken
          ? 'Align the left edge cleanly to a full cm mark (e.g. 1.0 or 2.0 cm).'
          : 'Align the left edge of the object exactly with the 0.0 cm mark.'
      );
      return;
    }
    if (!eyeAligned) {
      setFeedback(
        `Parallax error! Your eye is off to the side, reading ${apparentEndCm} cm instead of ${trueEndCm} cm. Move eye to B (0.0 cm).`
      );
      return;
    }

    setDoneModes((prev) => ({ ...prev, [broken ? 'broken' : 'normal']: true }));
    setFeedback(
      broken
        ? `Correct! ${trueEndCm} cm − ${startCm.toFixed(1)} cm = ${obj.lengthCm} cm.`
        : `Correct! Read from 0.0 cm to ${trueEndCm} cm → ${obj.lengthCm} cm.`
    );
  }

  const completed = doneModes.normal && doneModes.broken;

  return (
    <LabShell
      question="How should a scale be placed and read?"
      note={
        feedback ||
        (broken
          ? 'Broken scale: drag the object to start at a full mark (e.g., 1.0 cm), place Eye at B, then Read Length.'
          : 'Drag the object to 0.0 cm, align Eye directly above tip (B), then click Read Length.')
      }
      completed={completed}
    >
      <div className="flex flex-wrap justify-center gap-1.5">
        <Pill active={!broken} onClick={() => handleSwitchMode(false)}>
          Normal Scale {doneModes.normal ? '✓' : ''}
        </Pill>
        <Pill active={broken} onClick={() => handleSwitchMode(true)}>
          Broken Scale {doneModes.broken ? '✓' : ''}
        </Pill>
        <Pill
          active={false}
          onClick={() => {
            setObjId((v) => (v === 'pencil' ? 'leaf' : 'pencil'));
            setFeedback(null);
          }}
        >
          Object: {obj.label}
        </Pill>
      </div>

      <Scene>
        <svg
          ref={svgRef}
          viewBox="0 0 640 265"
          className="h-[245px] w-full touch-none bg-slate-50 sm:h-[295px]"
          onPointerMove={handlePointerMove}
          onPointerUp={() => setDragging(false)}
          onPointerLeave={() => setDragging(false)}
        >
          {/* Eye positions A, B, C reference markers */}
          <text x={tipX - 54} y="30" textAnchor="middle" fontSize="11" fontWeight="700" fill="#64748b">A</text>
          <text x={tipX} y="30" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#0f766e">B (Correct)</text>
          <text x={tipX + 54} y="30" textAnchor="middle" fontSize="11" fontWeight="700" fill="#64748b">C</text>

          {/* Sightline ray from eye through tip down to scale */}
          <line
            x1={eyeX}
            y1={EYE_Y + 8}
            x2={apparentReadX}
            y2={SCALE_Y}
            stroke={eyeAligned ? '#0f766e' : '#e11d48'}
            strokeWidth="2"
            strokeDasharray="5 4"
          />
          <circle cx={apparentReadX} cy={SCALE_Y} r="4.5" fill={eyeAligned ? '#0f766e' : '#e11d48'} />

          {/* Start mark alignment line */}
          <line x1={startX} y1={TIP_Y} x2={startX} y2={SCALE_Y} stroke="#0284c7" strokeWidth="1.5" strokeDasharray="3 3" />

          {/* Eye icon */}
          <g transform={`translate(${eyeX} ${EYE_Y})`}>
            <path d="M -16 0 Q 0 -11 16 0 Q 0 11 -16 0 Z" fill="#ffffff" stroke="#1e293b" strokeWidth="2" />
            <circle r="4.5" fill={eyeAligned ? '#0f766e' : '#e11d48'} />
          </g>

          {/* Draggable Object (exact pixel width matching scale!) */}
          <g
            transform={`translate(${startX} ${TIP_Y})`}
            onPointerDown={(e) => {
              e.currentTarget.setPointerCapture?.(e.pointerId);
              setDragging(true);
            }}
            style={{ cursor: dragging ? 'grabbing' : 'grab' }}
          >
            {objId === 'pencil' ? (
              <g>
                {/* Eraser end at x=0, tip at x=objWidthPx */}
                <rect x="0" y="-12" width="18" height="16" rx="2" fill="#fb7185" stroke="#be123c" strokeWidth="1.2" />
                <rect x="18" y="-12" width="12" height="16" fill="#cbd5e1" stroke="#475569" strokeWidth="1" />
                <rect x="30" y="-12" width={objWidthPx - 58} height="16" fill="#ef4444" stroke="#991b1b" strokeWidth="1.2" />
                <polygon points={`${objWidthPx - 28},-12 ${objWidthPx},-4 ${objWidthPx - 28},4`} fill="#fde68a" stroke="#b45309" strokeWidth="1" />
                <polygon points={`${objWidthPx - 8},-6.3 ${objWidthPx},-4 ${objWidthPx - 8},-1.7`} fill="#1e293b" />
              </g>
            ) : (
              <g>
                <path
                  d={`M 0 -4 Q ${objWidthPx * 0.48} -34 ${objWidthPx} -4 Q ${objWidthPx * 0.48} 20 0 -4 Z`}
                  fill="#4ade80"
                  stroke="#15803d"
                  strokeWidth="1.8"
                />
                <line x1="0" y1="-4" x2={objWidthPx - 4} y2="-4" stroke="#166534" strokeWidth="1.8" />
              </g>
            )}
          </g>

          {/* 15 cm scale with 1 mm markings */}
          <PrecisionScaleSVG zeroX={ZERO_X} y={SCALE_Y} pxPerCm={PX_PER_CM} maxCm={15} brokenLeft={broken} />

          {/* Apparent vs Start live indicator */}
          <text x="320" y="250" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#334155">
            Start mark: {startCm.toFixed(1)} cm · Apparent tip reading: {apparentEndCm.toFixed(1)} cm
          </text>
        </svg>
      </Scene>

      <div className="grid gap-2 sm:grid-cols-2">
        <SliderRow
          label="Object start"
          value={startCm}
          min={0}
          max={Number((15 - obj.lengthCm).toFixed(1))}
          step={0.1}
          onChange={(v) => {
            setStartCm(v);
            setFeedback(null);
          }}
          displayValue={`${startCm.toFixed(1)} cm`}
        />
        <SliderRow
          label="Eye position"
          value={eyeOffsetCm}
          min={-2.0}
          max={2.0}
          step={0.1}
          onChange={(v) => {
            setEyeOffsetCm(v);
            setFeedback(null);
          }}
          displayValue={eyeAligned ? 'B (0.0)' : eyeOffsetCm < 0 ? 'Left (A)' : 'Right (C)'}
        />
      </div>

      <div className="flex justify-center">
        <Pill active={false} onClick={handleReadLength}>
          Read Length
        </Pill>
      </div>
    </LabShell>
  );
}
