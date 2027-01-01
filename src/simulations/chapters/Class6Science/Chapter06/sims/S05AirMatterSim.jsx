import { useId, useState } from 'react';
import { useTick } from './labHooks';
import { LabShell, Pill, Scene, SliderRow } from './LabUI';

export function S05AirMatterSim() {
  const glassClipId = useId();
  const t = useTick(true);
  const [tab, setTab] = useState('space'); // 'space' | 'mass'
  const [depthPct, setDepthPct] = useState(15);
  const [tilted, setTilted] = useState(false);
  const [hasLeaked, setHasLeaked] = useState(false);
  const [inflated, setInflated] = useState(false);
  const [didSpace, setDidSpace] = useState(false);
  const [didMass, setDidMass] = useState(false);

  const glassY = 56 + (depthPct / 100) * 102;
  const underwater = depthPct >= 56;
  const glassRotDeg = tilted ? 28 : 0;

  // Tank water surface rises slightly when upright glass traps air underwater
  const tankWaterY = underwater && !hasLeaked ? 102 : 108;
  // Horizontal water level in tank coordinates inside the glass when air escapes (hydrostatic equilibrium)
  const waterWorldYInside = hasLeaked ? tankWaterY : glassY + 54;
  const bubbling = underwater && tilted;

  const beamTilt = inflated ? 10 : 0;

  function handleDepth(val) {
    setDepthPct(val);
    if (val >= 72) {
      setDidSpace(true);
      if (tilted) setHasLeaked(true);
    } else if (val < 40 && !tilted) {
      // Lifting and drying lets students re-run cleanly without hitting Reset if they want
      setHasLeaked(false);
    }
  }

  function handleToggleTilt() {
    const next = !tilted;
    setTilted(next);
    if (underwater && next) {
      setHasLeaked(true);
      setDidSpace(true);
    }
  }

  function handleInflate() {
    setInflated((v) => !v);
    setDidMass(true);
  }

  const completed = didSpace && didMass;
  const noteText =
    tab === 'space'
      ? hasLeaked && underwater
        ? 'Air escapes as bubbles when tilted — horizontal water enters and wets the paper!'
        : underwater
          ? 'Air occupies space inside the upright glass, keeping water out and the paper dry!'
          : 'Push the inverted glass straight down into water, then try tilting it.'
      : inflated
        ? 'Example reading: Deflated = 2.5 g · Inflated = 5.0 g. Air adds mass — air is matter!'
        : 'Both deflated balloons balance evenly (~2.5 g each). Inflate the right balloon to test if air has mass.';

  return (
    <LabShell question="Does air occupy space and have mass?" note={noteText} completed={completed}>
      <div className="flex justify-center gap-1.5">
        <Pill active={tab === 'space'} onClick={() => setTab('space')}>
          1. Air Occupies Space {didSpace ? '✓' : ''}
        </Pill>
        <Pill active={tab === 'mass'} onClick={() => setTab('mass')}>
          2. Air Has Mass {didMass ? '✓' : ''}
        </Pill>
      </div>

      <Scene>
        {tab === 'space' ? (
          <svg viewBox="0 0 640 250" className="h-[235px] w-full bg-slate-50 sm:h-[280px]">
            <defs>
              <clipPath id={glassClipId}>
                {/* Narrower closed base at top (-32..32, y=-44), wider open rim at bottom (-44..44, y=64) */}
                <polygon
                  points="-32,-44 32,-44 44,64 -44,64"
                  transform={`translate(320 ${glassY}) rotate(${glassRotDeg})`}
                />
              </clipPath>
            </defs>

            {/* Water Tank */}
            <rect x="160" y="88" width="320" height="150" rx="8" fill="#ffffff" stroke="#475569" strokeWidth="2.5" />
            <rect x="162" y={tankWaterY} width="316" height={236 - tankWaterY} fill="#bae6fd" opacity="0.72" />

            {/* Inverted Tumbler Interior Clipped Horizontal Water + Crumpled Paper */}
            <g clipPath={`url(#${glassClipId})`}>
              {/* Trapped air background */}
              <rect x="160" y="0" width="320" height="250" fill="#f8fafc" />
              {/* Strictly horizontal water level inside the inverted glass! */}
              {underwater && (
                <rect x="160" y={waterWorldYInside} width="320" height={250 - waterWorldYInside} fill="#38bdf8" opacity="0.7" />
              )}
            </g>

            {/* Crumpled Paper Ball & Glass Outline */}
            <g transform={`translate(320 ${glassY}) rotate(${glassRotDeg})`} style={{ transition: 'transform 300ms ease' }}>
              <circle
                cx="0"
                cy="-24"
                r="13"
                fill={hasLeaked ? '#60a5fa' : '#fde68a'}
                stroke={hasLeaked ? '#1d4ed8' : '#92400e'}
                strokeWidth="1.6"
              />
              <path d="M -44 64 L -32 -44 H 32 L 44 64" fill="none" stroke="#334155" strokeWidth="2.8" />
              <text y="-52" textAnchor="middle" fontSize="11" fontWeight="800" fill={hasLeaked ? '#1d4ed8' : '#0f766e'}>
                {hasLeaked ? 'Paper got wet!' : 'Dry paper'}
              </text>
              {underwater && !hasLeaked && (
                <text y="18" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#0369a1">
                  Trapped air
                </text>
              )}
            </g>

            {/* Escaping Air Bubbles */}
            {bubbling &&
              [0, 1, 2, 3, 4].map((b) => (
                <circle
                  key={b}
                  cx={356 + Math.sin(t * 4 + b) * 6}
                  cy={196 - ((t * 54 + b * 18) % 72)}
                  r={3.5 + (b % 2)}
                  fill="#ffffff"
                  stroke="#0284c7"
                  strokeWidth="1.5"
                />
              ))}
          </svg>
        ) : (
          <svg viewBox="0 0 640 250" className="h-[235px] w-full bg-slate-50 sm:h-[280px]">
            <line x1="320" y1="60" x2="320" y2="230" stroke="#475569" strokeWidth="7" strokeLinecap="round" />
            <rect x="264" y="224" width="112" height="12" rx="4" fill="#334155" />
            <line x1="320" y1="26" x2="320" y2="54" stroke="#94a3b8" strokeWidth="1.5" strokeDasharray="3 2" />

            <g transform={`translate(320 66) rotate(${beamTilt})`} style={{ transition: 'transform 400ms ease' }}>
              <polygon points="0,-30 -4,-6 4,-6" fill="#0f766e" />
              <line x1="-175" y1="0" x2="175" y2="0" stroke="#1e293b" strokeWidth="5" strokeLinecap="round" />
              <circle r="6" fill="#0f766e" />

              {/* Left Deflated Balloon */}
              <g transform={`translate(-165 0) rotate(${-beamTilt})`} style={{ transition: 'transform 400ms ease' }}>
                <line x1="0" y1="0" x2="0" y2="38" stroke="#64748b" strokeWidth="1.5" />
                <ellipse cx="0" cy="54" rx="14" ry="22" fill="#f87171" stroke="#b91c1c" strokeWidth="2" />
                <text y="96" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#334155">
                  Deflated (~2.5 g)
                </text>
              </g>

              {/* Right Balloon */}
              <g transform={`translate(165 0) rotate(${-beamTilt})`} style={{ transition: 'transform 400ms ease' }}>
                <line x1="0" y1="0" x2="0" y2="38" stroke="#64748b" strokeWidth="1.5" />
                <ellipse
                  cx="0"
                  cy={inflated ? 78 : 54}
                  rx={inflated ? 38 : 14}
                  ry={inflated ? 46 : 22}
                  fill="#38bdf8"
                  stroke="#0284c7"
                  strokeWidth="2"
                  style={{ transition: 'all 400ms ease' }}
                />
                <text y={inflated ? 142 : 96} textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#0369a1">
                  {inflated ? 'Inflated (~5.0 g)' : 'Deflated (~2.5 g)'}
                </text>
              </g>
            </g>
            <text x="320" y="20" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0f766e">
              Example balloon balance readings
            </text>
          </svg>
        )}
      </Scene>

      {tab === 'space' ? (
        <div className="flex flex-col gap-2">
          <SliderRow label="Glass depth" value={depthPct} min={0} max={100} onChange={handleDepth} suffix="%" />
          <div className="flex justify-center gap-2">
            <Pill active={underwater} onClick={() => handleDepth(underwater ? 12 : 88)}>
              {underwater ? 'Lift Glass' : 'Push Glass Down'}
            </Pill>
            <Pill active={tilted} onClick={handleToggleTilt}>
              {tilted ? 'Hold Upright' : 'Tilt Glass'}
            </Pill>
          </div>
        </div>
      ) : (
        <div className="flex justify-center">
          <Pill active={inflated} onClick={handleInflate}>
            {inflated ? 'Deflate Balloon' : 'Inflate Right Balloon'}
          </Pill>
        </div>
      )}
    </LabShell>
  );
}
