import { useEffect, useState } from 'react';

/**
 * Clean, scientifically accurate, continuously animated SVG Water Cycle diagram.
 * Works standalone (full animated cycle) or driven by a 0..100 `progress` prop
 * (0..40 = heavy rain & puddle filling, 40..100 = sun & evaporation/seepage).
 */
export default function WaterCycleSVG({
  progress = null,
  rainOverride = null,
  className = 'h-full w-full',
  showTitle = false,
  compact = false,
}) {
  const [t, setT] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setT((v) => v + 0.08), 45);
    return () => clearInterval(id);
  }, []);

  const isRainy =
    rainOverride !== null
      ? rainOverride
      : progress === null
        ? true
        : progress < 48;

  const isSunny =
    progress === null ? true : progress >= 32;

  const evapStrength =
    progress === null
      ? 1
      : progress < 35
        ? 0.25
        : Math.min(1, 0.4 + (progress - 35) / 65);

  const puddleScale =
    progress === null
      ? 1
      : progress < 35
        ? Math.max(0.25, progress / 35)
        : Math.max(0.14, 1 - (progress - 35) / 72);

  const sunOpacity = isSunny ? (progress === null ? 1 : Math.min(1, 0.35 + (progress - 32) / 40)) : 0.25;
  const rainCloudDark = isRainy ? '#94a3b8' : '#cbd5e1';

  return (
    <svg
      viewBox="0 0 640 320"
      role="img"
      aria-label="Animated water cycle showing evaporation, condensation, precipitation, runoff, and collection"
      className={className}
    >
      <defs>
        <linearGradient id="wc-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={isRainy && progress !== null ? '#cbd5e1' : '#bae6fd'} />
          <stop offset="100%" stopColor="#f0f9ff" />
        </linearGradient>
        <linearGradient id="wc-water" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0ea5e9" />
          <stop offset="100%" stopColor="#0369a1" />
        </linearGradient>
        <linearGradient id="wc-land" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#84cc16" />
          <stop offset="100%" stopColor="#15803d" />
        </linearGradient>
        <linearGradient id="wc-soil" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#a16207" />
          <stop offset="100%" stopColor="#713f12" />
        </linearGradient>
        <marker id="wc-arrow-blue" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 8 5 L 0 9 z" fill="#0369a1" />
        </marker>
        <marker id="wc-arrow-sky" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 8 5 L 0 9 z" fill="#0284c7" />
        </marker>
        <marker id="wc-arrow-green" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 8 5 L 0 9 z" fill="#15803d" />
        </marker>
      </defs>

      {/* Sky background */}
      <rect width="640" height="320" rx="14" fill="url(#wc-sky)" />

      {showTitle && (
        <text x="320" y="24" textAnchor="middle" fontSize="14" fontWeight="700" fill="#0c4a6e">
          The Water Cycle
        </text>
      )}

      {/* Radiant Sun (top-left) */}
      <g transform="translate(82 68)" opacity={sunOpacity}>
        <circle r={34 + Math.sin(t * 1.6) * 2.5} fill="#fde047" opacity="0.35" />
        <circle r="24" fill="#facc15" stroke="#f59e0b" strokeWidth="2" />
        {Array.from({ length: 10 }, (_, i) => (
          <line
            key={i}
            y1="-30"
            y2={-38 - (i % 2) * 4}
            stroke="#f59e0b"
            strokeWidth="3"
            strokeLinecap="round"
            transform={`rotate(${i * 36 + t * 8})`}
          />
        ))}
        {/* Soft heat rays down to ocean */}
        <line x1="18" y1="26" x2="55" y2="148" stroke="#f59e0b" strokeWidth="2" strokeDasharray="6 8" opacity="0.45" />
        <line x1="28" y1="22" x2="108" y2="142" stroke="#f59e0b" strokeWidth="2" strokeDasharray="6 8" opacity="0.35" />
      </g>

      {/* Far mountain & lush hills */}
      <polygon points="365,245 480,108 595,245" fill="#64748b" />
      <polygon points="480,108 518,153 496,150 480,162 464,148 446,152" fill="#f8fafc" />
      <polygon points="435,245 560,126 640,210 640,245" fill="#475569" />
      <polygon points="560,126 592,160 572,158 558,166 534,158" fill="#f1f5f9" />

      {/* Green land slope */}
      <path d="M 245 256 Q 350 220 455 215 Q 555 208 640 198 L 640 278 L 245 278 Z" fill="url(#wc-land)" />

      {/* Soil cutaway strip */}
      <rect x="250" y="268" width="390" height="52" fill="url(#wc-soil)" />
      <path d="M 250 274 Q 420 264 640 272" fill="none" stroke="#92400e" strokeWidth="2" opacity="0.5" />

      {/* Blue ocean / lake (Collection) */}
      <path
        d={`M 0 246 Q 70 ${240 + Math.sin(t * 2) * 3} 140 246 T 270 248 L 270 320 L 0 320 Z`}
        fill="url(#wc-water)"
      />
      {/* Gentle wave shimmer lines */}
      <path
        d={`M ${18 + Math.sin(t) * 8} 264 q 18 -5 36 0 t 36 0`}
        fill="none"
        stroke="#bae6fd"
        strokeWidth="2.5"
        strokeLinecap="round"
        opacity="0.7"
      />
      <path
        d={`M ${115 + Math.cos(t) * 8} 282 q 16 -4 32 0 t 32 0`}
        fill="none"
        stroke="#bae6fd"
        strokeWidth="2"
        strokeLinecap="round"
        opacity="0.55"
      />

      {/* Flowing mountain stream / runoff back into ocean */}
      <path
        d="M 488 158 Q 452 204 396 226 Q 332 246 258 254"
        fill="none"
        stroke="#38bdf8"
        strokeWidth="12"
        strokeLinecap="round"
        opacity="0.95"
      />
      <path
        d="M 488 158 Q 452 204 396 226 Q 332 246 258 254"
        fill="none"
        stroke="#e0f2fe"
        strokeWidth="3"
        strokeDasharray="10 14"
        strokeDashoffset={t * 22}
        strokeLinecap="round"
      />

      {/* Puddle on green slope (responds to slider if provided) */}
      {progress !== null && (
        <ellipse
          cx="346"
          cy="252"
          rx={44 * puddleScale}
          ry={8 * Math.max(0.45, puddleScale)}
          fill="#0ea5e9"
          stroke="#e0f2fe"
          strokeWidth="1.5"
        />
      )}

      {/* Two clean trees (Transpiration) */}
      {[
        [305, 224],
        [342, 214],
      ].map(([tx, ty], i) => (
        <g key={i} transform={`translate(${tx} ${ty})`}>
          <rect x="-3" y="0" width="6" height="20" fill="#78350f" />
          <circle cy="-8" r="14" fill="#16a34a" />
          <circle cx="-8" cy="-2" r="10" fill="#22c55e" />
          <circle cx="8" cy="-2" r="10" fill="#15803d" />
        </g>
      ))}

      {/* Condensation Clouds drifting gently */}
      {/* Light vapour cloud (left-center) */}
      <g transform={`translate(${242 + Math.sin(t * 0.45) * 6} 66)`}>
        <circle cx="-30" cy="8" r="20" fill="#ffffff" />
        <circle cx="-4" cy="-8" r="26" fill="#ffffff" />
        <circle cx="28" cy="0" r="22" fill="#ffffff" />
        <rect x="-46" y="4" width="94" height="24" rx="12" fill="#ffffff" />
      </g>

      {/* Cooler rain cloud (right-center) */}
      <g transform={`translate(${455 + Math.cos(t * 0.4) * 6} 62)`}>
        <circle cx="-40" cy="10" r="23" fill={rainCloudDark} />
        <circle cx="-12" cy="-10" r="30" fill={rainCloudDark} />
        <circle cx="26" cy="-4" r="27" fill={rainCloudDark} />
        <circle cx="52" cy="10" r="20" fill={rainCloudDark} />
        <rect x="-56" y="6" width="124" height="28" rx="14" fill={rainCloudDark} />
        <rect x="-50" y="0" width="110" height="16" rx="8" fill="#e2e8f0" opacity="0.55" />
      </g>

      {/* Animated falling raindrops (Precipitation) */}
      {isRainy &&
        Array.from({ length: 14 }, (_, i) => {
          const rx = 408 + (i % 7) * 16;
          const ry = 96 + ((t * 58 + i * 23) % 108);
          return (
            <line
              key={i}
              x1={rx}
              y1={ry}
              x2={rx - 5}
              y2={ry + 12}
              stroke="#0284c7"
              strokeWidth="2.6"
              strokeLinecap="round"
              opacity="0.82"
            />
          );
        })}

      {/* Rising Evaporation Arrows & Vapour Dots */}
      <g opacity={evapStrength}>
        {[106, 152, 198].map((vx, i) => {
          const yOffset = (t * 28 + i * 32) % 120;
          return (
            <circle
              key={vx}
              cx={vx + Math.sin(t + i) * 5}
              cy={228 - yOffset}
              r={3.5 + (i % 2)}
              fill="#e0f2fe"
              stroke="#0284c7"
              strokeWidth="1.2"
              opacity={1 - yOffset / 128}
            />
          );
        })}
        <path
          d="M 122 232 C 110 178 148 134 190 92"
          fill="none"
          stroke="#0284c7"
          strokeWidth="3"
          strokeDasharray="6 6"
          strokeDashoffset={-t * 14}
          markerEnd="url(#wc-arrow-sky)"
        />
      </g>

      {/* Subtle Transpiration Arrow from trees */}
      {!compact && (
        <path
          d="M 326 192 C 330 156 320 128 310 98"
          fill="none"
          stroke="#15803d"
          strokeWidth="2.2"
          strokeDasharray="5 5"
          strokeDashoffset={-t * 12}
          opacity={0.75 * evapStrength}
          markerEnd="url(#wc-arrow-green)"
        />
      )}

      {/* Horizontal Wind / Cloud Transport Arrow (Condensation -> Precipitation) */}
      <path
        d="M 304 64 L 382 64"
        fill="none"
        stroke="#0369a1"
        strokeWidth="3"
        strokeDasharray="6 5"
        strokeDashoffset={-t * 12}
        markerEnd="url(#wc-arrow-blue)"
      />

      {/* Downward Groundwater Seepage Arrow */}
      <path
        d="M 382 266 L 368 296 L 280 296"
        fill="none"
        stroke="#38bdf8"
        strokeWidth="2.5"
        strokeDasharray="5 5"
        strokeDashoffset={-t * 12}
        markerEnd="url(#wc-arrow-sky)"
      />

      {/* Crisp Pill Labels */}
      <g fontSize={compact ? 11 : 12} fontWeight="700" textAnchor="middle">
        {/* Evaporation */}
        <rect x="64" y="138" width="102" height="22" rx="11" fill="#ffffff" stroke="#0284c7" strokeWidth="1.4" opacity="0.95" />
        <text x="115" y="153" fill="#0369a1">Evaporation</text>

        {/* Condensation */}
        <rect x="200" y="20" width="110" height="22" rx="11" fill="#ffffff" stroke="#0369a1" strokeWidth="1.4" opacity="0.95" />
        <text x="255" y="35" fill="#0c4a6e">Condensation</text>

        {/* Precipitation */}
        <rect x="406" y="18" width="110" height="22" rx="11" fill="#ffffff" stroke="#475569" strokeWidth="1.4" opacity="0.95" />
        <text x="461" y="33" fill="#1e293b">Precipitation</text>

        {/* Transpiration */}
        {!compact && (
          <>
            <rect x="278" y="128" width="104" height="20" rx="10" fill="#f0fdf4" stroke="#15803d" strokeWidth="1.2" opacity="0.95" />
            <text x="330" y="142" fontSize="11" fill="#166534">Transpiration</text>
          </>
        )}

        {/* Runoff */}
        <rect x="430" y="208" width="68" height="20" rx="10" fill="#e0f2fe" stroke="#0284c7" strokeWidth="1.2" opacity="0.96" />
        <text x="464" y="222" fontSize="11" fill="#0369a1">Runoff</text>

        {/* Seepage */}
        <rect x="336" y="294" width="76" height="20" rx="10" fill="#fffbeb" stroke="#a16207" strokeWidth="1.2" opacity="0.95" />
        <text x="374" y="308" fontSize="11" fill="#78350f">Seepage</text>

        {/* Collection */}
        <rect x="64" y="286" width="96" height="22" rx="11" fill="rgba(255,255,255,0.92)" stroke="#0369a1" strokeWidth="1.2" />
        <text x="112" y="301" fill="#0c4a6e">Collection</text>
      </g>
    </svg>
  );
}
