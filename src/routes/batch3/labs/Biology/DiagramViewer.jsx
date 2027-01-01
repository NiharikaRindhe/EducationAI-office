/**
 * DiagramViewer.jsx
 *
 * Study Mode  → label chips at labelPos, click to open InfoCard.
 * Memory Quiz → empty boxes at labelPos; current target box pulses.
 *               A "Word Bank" inventory panel on the right lets the student
 *               pick the correct label — no clicking on the diagram needed.
 *
 * Coordinate format (biologyRegistry.js):
 *   coords:   [x%, y%]  — anatomy dot on the image (0-100 of image)
 *   labelPos: [lx%, ly%] — where the box/chip appears (0-100 of image)
 */

import React, { useState, useEffect, useRef, useMemo, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Eye, EyeOff, CheckCircle2, Trophy, RotateCcw, Sparkles } from "lucide-react";
import MissingAssetFallback from "./MissingAssetFallback";

// ─── Colour palette ───────────────────────────────────────────────────────────
const C = {
  idle_dot:    "#475569",
  idle_line:   "#475569",
  dot:         "#059669",
  line:        "#059669",
  hover_dot:   "#10b981",
  target_dot:  "#d97706",
  correct:     "#059669",
  wrong:       "#dc2626",
};

// ─── Compute exact image bounds with adaptive padding ──────────────────────────
function computeImageBounds(nW, nH, cW, cH) {
  if (!nW || !nH || cW <= 0 || cH <= 0) return null;
  const padX = Math.min(56, Math.max(24, cW * 0.07));
  const padY = Math.min(56, Math.max(24, cH * 0.07));
  const availW = cW - 2 * padX;
  const availH = cH - 2 * padY;
  if (availW <= 0 || availH <= 0) return null;
  const scale = Math.min(availW / nW, availH / nH);
  const rW = nW * scale;
  const rH = nH * scale;
  return {
    left:   padX + (availW - rW) / 2,
    top:    padY + (availH - rH) / 2,
    width:  rW,
    height: rH,
    areaWidth: cW,
  };
}

/** A label near the edge is moved in just enough to be read in full. */
function labelLeft(comp, lx, bounds) {
  const half = (String(comp.label).length * 5.8 + 24) / 2;
  const wanted = bounds.left + (lx / 100) * bounds.width;
  return Math.max(half + 4, Math.min(bounds.areaWidth - half - 4, wanted));
}

// ─── Helper: determine if a component should display a pointer dot & leader line ──
function shouldShowPointerAndDot(comp, showLabels) {
  if (!comp) return false;
  // Explicit flags to suppress pointer / dot
  if (comp.hideDot || comp.noDot || comp.noPointer || comp.hidePointer || comp.noLeader) return false;
  if (!comp.coords) return false;

  const [cx, cy] = comp.coords;
  const [lx, ly] = comp.labelPos || [cx, cy];

  // When labels are visible, if coords and labelPos are at the same location (or within 2.5%),
  // the label itself is already placed directly on the anatomical feature without needing a pointer dot
  if (showLabels && Math.hypot(cx - lx, cy - ly) < 2.5) {
    return false;
  }
  return true;
}

// ─── Helper: compare component labels ignoring case and extra whitespace ───────
function normalizeLabel(str) {
  if (!str) return "";
  return str.toString().trim().toLowerCase().replace(/\s+/g, " ");
}

function isLabelMatch(labelA, labelB) {
  if (!labelA || !labelB) return false;
  return normalizeLabel(labelA) === normalizeLabel(labelB);
}

// ─── SVG: anatomy dots + dashed connector lines ────────────────────────────────
function AnnotationLines({ components, mode, selectedId, hoveredId, targetId, solvedIds, showLabels, inventoryFeedback }) {
  if (!showLabels) return null;
  const solvedSet = new Set(solvedIds);
  if (inventoryFeedback?.type === "correct") {
    if (inventoryFeedback.targetId) solvedSet.add(inventoryFeedback.targetId);
    if (inventoryFeedback.compId) solvedSet.add(inventoryFeedback.compId);
  }

  return (
    <>
      {components.map((comp) => {
        if (!shouldShowPointerAndDot(comp, showLabels)) return null;

        const [cx, cy] = comp.coords   || [50, 50];
        const [lx, ly] = comp.labelPos || [cx + 18, cy - 12];

        const isSelected = mode === "study" && selectedId === comp.id;
        const isHovered  = mode === "study" && hoveredId  === comp.id;
        const isTarget   = mode === "test"  && targetId   === comp.id;
        const isSolved   = mode === "test"  && solvedSet.has(comp.id);

        let dotColor  = C.idle_dot;
        let lineColor = C.idle_line;
        if (isSelected || isHovered) { dotColor = C.dot;        lineColor = C.line; }
        if (isTarget)                { dotColor = C.target_dot; lineColor = C.target_dot; }
        if (isSolved)                { dotColor = C.correct;    lineColor = C.correct; }

        const prominent = isSelected || isHovered || isTarget || isSolved;
        const dotR   = prominent ? 0.45 : 0.25;
        const lWidth = prominent ? 0.22 : 0.10;
        const opacity = prominent ? 1 : 0.6;

        return (
          <g key={comp.id} opacity={opacity}>
            <line
              x1={cx} y1={cy} x2={lx} y2={ly}
              stroke={lineColor} strokeWidth={lWidth}
              strokeDasharray={isSolved || isSelected ? undefined : "2 1.5"}
            />
            <circle cx={cx} cy={cy} r={dotR} fill={dotColor} />
            <circle cx={lx} cy={ly} r="0.08" fill={lineColor} opacity={0.4} />
          </g>
        );
      })}
    </>
  );
}

// ─── STUDY MODE: clickable label chips ────────────────────────────────────────
function StudyLabelChips({ components, bounds, selectedId, hoveredId, onHover, onClick }) {
  if (!bounds) return null;
  return (
    <>
      {components.map((comp) => {
        const [lx, ly] = comp.labelPos || comp.coords || [50, 40];
        const pxLeft = labelLeft(comp, lx, bounds);
        const pxTop  = bounds.top  + (ly / 100) * bounds.height;

        const isSelected = selectedId === comp.id;
        const isHovered  = hoveredId  === comp.id;

        let bg = "#1e293b", border = "#334155", color = "#f8fafc";
        let shadow = "0 2px 6px rgba(0,0,0,0.25)";
        if (isSelected) { bg = "#059669"; border = "#10b981"; color = "#ffffff"; shadow = "0 3px 10px rgba(5,150,105,0.4)"; }
        else if (isHovered) { bg = "#334155"; border = "#10b981"; color = "#6ee7b7"; shadow = "0 3px 8px rgba(0,0,0,0.3)"; }

        return (
          <div
            key={`s-${comp.id}`}
            onClick={() => onClick(comp)}
            onMouseEnter={() => onHover(comp.id)}
            onMouseLeave={() => onHover(null)}
            className="absolute cursor-pointer transition-all duration-150 hover:scale-105"
            style={{
              left: pxLeft, top: pxTop,
              transform: "translate(-50%,-50%)",
              padding: "3px 9px", borderRadius: 6,
              fontSize: 10, fontWeight: 600,
              fontFamily: "Inter, system-ui, sans-serif",
              whiteSpace: "nowrap",
              border: `1px solid ${border}`,
              background: bg, color,
              boxShadow: shadow,
              zIndex: isSelected || isHovered ? 35 : 20,
              userSelect: "none",
            }}
          >
            {comp.label}
          </div>
        );
      })}
    </>
  );
}

// ─── QUIZ MODE: empty/solved boxes at label positions ─────────────────────────
function QuizLabelBoxes({ components, bounds, targetId, solvedIds, inventoryFeedback, theme = "light" }) {
  if (!bounds) return null;
  const isDark = theme === "dark";
  const solvedSet = new Set(solvedIds);
  if (inventoryFeedback?.type === "correct") {
    if (inventoryFeedback.targetId) solvedSet.add(inventoryFeedback.targetId);
    if (inventoryFeedback.compId) solvedSet.add(inventoryFeedback.compId);
  }

  const baseStyle = {
    position: "absolute",
    transform: "translate(-50%, -50%)",
    padding: "2px 8px",
    borderRadius: 5,
    fontSize: 10,
    fontWeight: 600,
    fontFamily: "Inter, system-ui, sans-serif",
    whiteSpace: "nowrap",
    userSelect: "none",
    boxSizing: "border-box",
    height: 22,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  };

  return (
    <>
      {components.map((comp) => {
        const [lx, ly] = comp.labelPos || comp.coords || [50, 40];
        const pxLeft = labelLeft(comp, lx, bounds);
        const pxTop  = bounds.top  + (ly / 100) * bounds.height;

        const isSolved = solvedSet.has(comp.id);
        const isTarget = comp.id === targetId && !isSolved;

        if (isSolved) {
          return (
            <div
              key={`qb-${comp.id}`}
              style={{
                ...baseStyle,
                left: pxLeft,
                top: pxTop,
                fontWeight: 700,
                background: isDark ? "#064e3b" : "#ecfdf5",
                border: `1.5px solid ${isDark ? "#10b981" : "#059669"}`,
                color: isDark ? "#ecfdf5" : "#065f46",
                boxShadow: isDark ? "0 1px 8px rgba(16,185,129,0.3)" : "0 1px 5px rgba(5,150,105,0.15)",
                zIndex: 25,
                gap: 4,
              }}
            >
              <CheckCircle2 size={10} style={{ color: isDark ? "#34d399" : "#059669", flexShrink: 0 }} />
              {comp.label}
            </div>
          );
        }

        if (isTarget) {
          return (
            <div
              key={`qb-${comp.id}`}
              className="animate-pulse"
              style={{
                ...baseStyle,
                left: pxLeft,
                top: pxTop,
                minWidth: 44,
                fontWeight: 700,
                background: isDark ? "#451a03" : "#fffbeb",
                border: `1.5px dashed ${isDark ? "#f59e0b" : "#d97706"}`,
                color: isDark ? "#fef3c7" : "#92400e",
                boxShadow: isDark
                  ? "0 0 0 3px rgba(245,158,11,0.35)"
                  : "0 0 0 3px rgba(217,119,6,0.35)",
                zIndex: 30,
              }}
            >
              ?
            </div>
          );
        }

        // Empty unsolved box
        return (
          <div
            key={`qb-${comp.id}`}
            style={{
              ...baseStyle,
              left: pxLeft,
              top: pxTop,
              minWidth: 44,
              background: isDark ? "#1e293b" : "#f1f5f9",
              border: `1.5px dashed ${isDark ? "#475569" : "#94a3b8"}`,
              color: "transparent",
              zIndex: 20,
            }}
          >
            ?
          </div>
        );
      })}
    </>
  );
}

// ─── INTERACTIVE HOTSPOTS: diagram anatomy dots ──────────────────────────────
function InteractiveHotspots({
  components,
  bounds,
  mode,
  selectedId,
  hoveredId,
  targetId,
  solvedIds,
  showLabels,
  onHover,
  onClick,
  inventoryFeedback,
}) {
  if (!bounds) return null;
  const solvedSet = new Set(solvedIds);
  if (inventoryFeedback?.type === "correct") {
    if (inventoryFeedback.targetId) solvedSet.add(inventoryFeedback.targetId);
    if (inventoryFeedback.compId) solvedSet.add(inventoryFeedback.compId);
  }

  return (
    <>
      {components.map((comp) => {
        // If showLabels is true and this component has no separate pointer dot, suppress the redundant dot
        if (showLabels && !shouldShowPointerAndDot(comp, showLabels)) {
          return null;
        }

        // If explicitly flagged to hide dot completely (even in self-test mode)
        if (comp.hideDot || comp.noDot || comp.noPointer || comp.hidePointer) {
          return null;
        }

        const [cx, cy] = comp.coords || comp.labelPos || [50, 50];
        const pxLeft = bounds.left + (cx / 100) * bounds.width;
        const pxTop  = bounds.top  + (cy / 100) * bounds.height;

        const isSelected = mode === "study" && selectedId === comp.id;
        const isHovered  = mode === "study" && hoveredId  === comp.id;
        const isTarget   = mode === "test"  && targetId   === comp.id;
        const isSolved   = mode === "test"  && solvedSet.has(comp.id);

        const active = isSelected || isHovered || isTarget || isSolved;

        return (
          <div
            key={`hs-${comp.id}`}
            onClick={() => mode === "study" && onClick(comp)}
            onMouseEnter={() => onHover(comp.id)}
            onMouseLeave={() => onHover(null)}
            className="absolute cursor-pointer transition-transform duration-150 group"
            style={{
              left: pxLeft,
              top: pxTop,
              transform: "translate(-50%, -50%)",
              zIndex: active ? 15 : 5,
            }}
          >
            {/* Interactive dot pulse & marker */}
            <div
              className={`w-3.5 h-3.5 rounded-full border-2 transition-all flex items-center justify-center ${
                isTarget
                  ? "bg-amber-400 border-amber-600 shadow-[0_0_10px_rgba(245,158,11,0.7)] animate-pulse"
                  : isSolved
                  ? "bg-emerald-500 border-emerald-700"
                  : isSelected || isHovered
                  ? "bg-emerald-400 border-emerald-600 scale-125 shadow-[0_0_10px_rgba(16,185,129,0.6)]"
                  : "bg-slate-700/80 border-slate-300 hover:bg-emerald-400 hover:border-emerald-600 hover:scale-125"
              }`}
            >
              <div className="w-1 h-1 rounded-full bg-white" />
            </div>

            {/* Revealed label tooltip when showLabels is false and hotspot is hovered/selected */}
            {!showLabels && (isHovered || isSelected) && mode === "study" && (
              <div
                className="absolute bottom-full left-1/2 -translate-x-1/2 mb-1.5 px-2 py-1 rounded bg-slate-900 text-emerald-300 text-[11px] font-bold whitespace-nowrap shadow-lg border border-emerald-500/40 pointer-events-none z-30"
              >
                {comp.label}
              </div>
            )}
          </div>
        );
      })}
    </>
  );
}

// ─── Fisher-Yates shuffle that guarantees a new arrangement when items >= 2 ──
function shuffleArray(array) {
  if (!array || array.length <= 1) return array ? [...array] : [];
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  // If array has >= 2 items and coincidentally matches original order, swap first two
  if (arr.length >= 2 && arr.every((item, idx) => item.id === array[idx]?.id)) {
    [arr[0], arr[1]] = [arr[1], arr[0]];
  }
  return arr;
}

// ─── QUIZ MODE: right-side word bank inventory ────────────────────────────────
function QuizInventory({ components, solvedIds, inventoryFeedback, onSelect, testState, onRestart, onStudy, theme = "light" }) {
  const isDark = theme === "dark";
  const solvedSet  = useMemo(() => new Set(solvedIds || []), [solvedIds]);
  const total      = components.length;
  const solvedCount = solvedSet.size;
  const isComplete = total > 0 && (solvedCount >= total || testState?.testCompleted);

  // Maintain randomized order of remaining components in state
  const [shuffledRemaining, setShuffledRemaining] = useState(() => {
    const remaining = components.filter(c => !solvedSet.has(c.id));
    return shuffleArray(remaining);
  });

  // Track previous solvedCount and components to shuffle on correct answer, restart, or topic change
  const prevSolvedCountRef = useRef(solvedSet.size);
  const prevComponentsRef  = useRef(components);

  useEffect(() => {
    const currentUnsolved = components.filter(c => !solvedSet.has(c.id));
    const isNewTopic = prevComponentsRef.current !== components;
    const isRestart = solvedSet.size === 0 && prevSolvedCountRef.current > 0;
    const isCorrectAnswer = solvedSet.size > prevSolvedCountRef.current;

    prevComponentsRef.current = components;
    prevSolvedCountRef.current = solvedSet.size;

    if (isNewTopic || isRestart) {
      // New quiz or restarted quiz: randomize all options
      setShuffledRemaining(shuffleArray(currentUnsolved));
    } else if (isCorrectAnswer) {
      // Correct answer: shuffle the remaining options into a new random order
      setShuffledRemaining(shuffleArray(currentUnsolved));
    } else {
      // Keep existing shuffled order and just filter out any solved item
      setShuffledRemaining(prev => {
        const remainingMap = new Map(currentUnsolved.map(c => [c.id, c]));
        const filtered = prev.filter(c => remainingMap.has(c.id)).map(c => remainingMap.get(c.id));
        if (filtered.length === currentUnsolved.length && filtered.length > 0) {
          return filtered;
        }
        return shuffleArray(currentUnsolved);
      });
    }
  }, [components, solvedSet]);

  return (
    <div
      className={`flex flex-col overflow-hidden shrink-0 z-10 transition-colors ${
        isDark ? "bg-slate-900 border-l border-slate-800" : "bg-slate-50 border-l border-slate-200"
      }`}
      style={{ width: 220 }}
    >
      {/* Header */}
      <div
        className={`shrink-0 px-3.5 py-3 border-b transition-colors ${
          isDark ? "bg-slate-950/80 border-slate-800 text-slate-200" : "bg-white border-slate-200 text-slate-800"
        }`}
      >
        <div className="flex items-center justify-between">
          <p className="text-[11px] font-bold uppercase tracking-widest text-slate-500 dark:text-slate-400">
            Word Bank
          </p>
          <p className="text-[11px] font-mono text-slate-400">
            {solvedCount} / {total}
          </p>
        </div>

        {/* Progress bar */}
        <div
          className={`mt-2 h-1.5 rounded-full overflow-hidden ${
            isDark ? "bg-slate-800" : "bg-slate-200"
          }`}
        >
          <motion.div
            className="h-full rounded-full bg-emerald-600 dark:bg-emerald-500"
            animate={{ width: `${total > 0 ? (solvedCount / total) * 100 : 0}%` }}
            transition={{ duration: 0.4 }}
          />
        </div>

        {/* Progress & Restart Section */}
        {testState && (
          <div
            className={`mt-2.5 flex items-center justify-between px-3 py-1.5 rounded-lg border ${
              isDark ? "bg-slate-900 border-slate-800 text-slate-300" : "bg-slate-100 border-slate-200 text-slate-700"
            }`}
          >
            <div className="flex items-center gap-1.5 min-w-0">
              <span className="text-xs font-mono font-medium truncate">
                {testState.correctCount} / {testState.totalQuestions} Solved
              </span>
            </div>
            {onRestart && (
              <button
                onClick={onRestart}
                className="p-1 hover:bg-slate-200 dark:hover:bg-slate-800 rounded transition-colors shrink-0 ml-1 cursor-pointer"
                title="Restart Quiz"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        )}
      </div>

      {/* Scrollable item list or Completion Actions in Right Panel */}
      <div className="flex-1 overflow-y-auto p-3 space-y-2 no-scrollbar">
        {isComplete ? (
          <div className="flex flex-col justify-center h-full p-2 space-y-3 text-center">
            <div className={`p-4 rounded-2xl border space-y-1.5 ${
              isDark ? "bg-slate-950/80 border-slate-800 text-slate-200" : "bg-white border-slate-200 text-slate-800 shadow-2xs"
            }`}>
              <div className="text-[11px] font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                Quiz Complete
              </div>
              <div className="text-xl font-mono font-bold text-emerald-600 dark:text-emerald-400">
                {testState?.totalQuestions > 0 ? Math.round((testState.correctCount / testState.totalQuestions) * 100) : 100}%
              </div>
            </div>

            {onRestart && (
              <button
                onClick={onRestart}
                className="w-full py-2.5 px-3 rounded-xl text-xs font-bold transition-all border cursor-pointer flex items-center justify-center gap-2 shadow-2xs bg-white hover:bg-slate-100 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 border-slate-200 dark:border-slate-700"
              >
                <RotateCcw size={13} />
                Retake Test
              </button>
            )}

            {onStudy && (
              <button
                onClick={onStudy}
                className="w-full py-2.5 px-3 rounded-xl text-xs font-bold text-white transition-all shadow-md shadow-emerald-600/20 cursor-pointer flex items-center justify-center gap-2 bg-gradient-to-r from-emerald-600 to-teal-500 hover:from-emerald-500 hover:to-teal-400"
              >
                Switch to Study Mode
              </button>
            )}
          </div>
        ) : (
          (() => {
            const isLocked = inventoryFeedback?.type === "correct";
            return shuffledRemaining.map((comp) => {
              const fb        = inventoryFeedback?.compId === comp.id;
              const fbCorrect = fb && inventoryFeedback.type === "correct";
              const fbWrong   = fb && inventoryFeedback.type === "wrong";

              return (
                <motion.button
                  key={comp.id}
                  layout
                  onClick={() => !isLocked && onSelect(comp)}
                  animate={fbWrong ? { x: [-5, 5, -5, 5, 0] } : {}}
                  transition={fbWrong ? { duration: 0.3 } : { layout: { duration: 0.25, ease: "easeOut" } }}
                  whileHover={!isLocked ? { scale: 1.02, y: -1 } : {}}
                  whileTap={!isLocked ? { scale: 0.97 } : {}}
                  className="w-full text-left transition-colors duration-150"
                  style={{
                    padding: "8px 12px",
                    borderRadius: 9,
                    fontSize: 11.5,
                    fontWeight: 600,
                    fontFamily: "Inter, system-ui, sans-serif",
                    cursor: isLocked ? "default" : "pointer",
                    border: `1.5px solid ${fbCorrect ? "#059669" : fbWrong ? "#dc2626" : isDark ? "#334155" : "#e2e8f0"}`,
                    background: fbCorrect ? "#ecfdf5" : fbWrong ? "#fef2f2" : isDark ? "#1e293b" : "#fff",
                    color: fbCorrect ? "#065f46" : fbWrong ? "#991b1b" : isDark ? "#f1f5f9" : "#334155",
                    boxShadow: "0 1px 3px rgba(0,0,0,0.07)",
                    display: "block",
                  }}
                >
                  {comp.label}
                </motion.button>
              );
            });
          })()
        )}
      </div>

      {/* Footer hint */}
      <div
        className={`shrink-0 px-3 py-2 border-t text-center transition-colors ${
          isDark ? "bg-slate-950/80 border-slate-800" : "bg-white border-slate-200"
        }`}
      >
        <p className="text-[11px] text-slate-400">
          {isComplete ? "Completed!" : <>Click a name for <span className="text-amber-500 font-bold">?</span> box</>}
        </p>
      </div>
    </div>
  );
}

// ─── Main DiagramViewer ────────────────────────────────────────────────────────
export default function DiagramViewer({
  topic,
  mode,
  selectedComponent,
  onSelectComponent,
  targetComponent,
  onAnswerSubmit,
  customAssetUrl,
  solvedIds = [],
  testState,
  onRestart,
  onStudy,
  onSwitchMode,
  theme,
}) {
  const containerRef = useRef(null);

  const [containerSize,    setContainerSize]    = useState({ w: 900, h: 600 });
  const [imgNatural,       setImgNatural]       = useState(null);
  const [imageLoaded,      setImageLoaded]      = useState(false);
  const [imageError,       setImageError]       = useState(false);
  const [showLabels,       setShowLabels]       = useState(true);
  const [hoveredId,        setHoveredId]        = useState(null);
  // Study mode: click feedback
  const [studyFeedback,    setStudyFeedback]    = useState(null);
  // Quiz mode: inventory selection feedback
  const [inventoryFeedback, setInventoryFeedback] = useState(null);
  const feedbackTimerRef = useRef(null);

  // ── Track container size ───────────────────────────────────────────────────
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const ro = new ResizeObserver((entries) => {
      for (const e of entries) {
        const { width, height } = e.contentRect;
        if (width > 0 && height > 0) setContainerSize({ w: width, h: height });
      }
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // ── Reset on topic / asset change ─────────────────────────────────────────
  useEffect(() => {
    if (feedbackTimerRef.current) clearTimeout(feedbackTimerRef.current);
    setImageLoaded(false);
    setImageError(false);
    setImgNatural(null);
    setStudyFeedback(null);
    setInventoryFeedback(null);
    setHoveredId(null);
  }, [topic?.id, customAssetUrl]);

  // ── Overlay bounds ─────────────────────────────────────────────────────────
  const overlayBounds = useMemo(
    () => computeImageBounds(imgNatural?.w, imgNatural?.h, containerSize.w, containerSize.h),
    [imgNatural, containerSize]
  );

  const handleImgLoad = useCallback((e) => {
    const img = e.currentTarget;
    setImgNatural({ w: img.naturalWidth, h: img.naturalHeight });
    setImageLoaded(true);
  }, []);

  // ── Study mode: click chip ─────────────────────────────────────────────────
  const handleStudyClick = useCallback((comp) => {
    onSelectComponent(comp);
  }, [onSelectComponent]);

  // ── Quiz mode: click inventory item ───────────────────────────────────────
  const handleInventorySelect = useCallback((comp) => {
    if (!targetComponent) return;
    // Only lock clicking during correct answer resolution/transition
    if (inventoryFeedback?.type === "correct") return;

    if (feedbackTimerRef.current) {
      clearTimeout(feedbackTimerRef.current);
      feedbackTimerRef.current = null;
    }

    const isMatch =
      comp.id === targetComponent.id ||
      isLabelMatch(comp.label, targetComponent.label);

    if (isMatch) {
      setInventoryFeedback({
        compId: comp.id,
        targetId: targetComponent.id,
        type: "correct",
      });
      feedbackTimerRef.current = setTimeout(() => {
        setInventoryFeedback(null);
        onAnswerSubmit?.(targetComponent.id, true);
      }, 500);
    } else {
      // Wrong option selected: submit immediately so score/attempts update with zero delay
      onAnswerSubmit?.(comp.id, false);
      // Show brief red feedback on the wrong button, but keep options immediately clickable
      setInventoryFeedback({ compId: comp.id, type: "wrong" });
      feedbackTimerRef.current = setTimeout(() => {
        setInventoryFeedback((prev) => (prev?.type === "wrong" && prev?.compId === comp.id ? null : prev));
      }, 400);
    }
  }, [inventoryFeedback, targetComponent, onAnswerSubmit]);

  if (!topic) return null;

  const components   = topic.components || [];
  const imgSrc       = customAssetUrl || topic.imagePath;
  const selectedId   = selectedComponent?.id ?? null;
  const targetId     = targetComponent?.id    ?? null;

  const isDark = theme === "dark";

  return (
    <div
      className="w-full h-full flex flex-col overflow-hidden min-w-0 select-none bg-white text-slate-800"
    >
      {/* ── Main row: canvas + (quiz inventory) ──────────────────────────────── */}
      <div className="flex-1 flex overflow-hidden min-w-0 bg-white">

        {/* Canvas */}
        <div
          ref={containerRef}
          className="flex-1 min-w-0 relative overflow-hidden bg-white"
        >
          {/* Loading spinner */}
          {!imageLoaded && !imageError && (
            <div className="absolute inset-0 flex items-center justify-center z-10">
              <div className="flex flex-col items-center gap-2 text-slate-400 text-xs">
                <div className="w-6 h-6 rounded-full border-2 border-emerald-400/40 border-t-emerald-500 animate-spin" />
                Loading diagram…
              </div>
            </div>
          )}

          {imageError && (
            <div className="absolute inset-0 flex items-center justify-center z-20">
              <MissingAssetFallback
                topicTitle={topic.title}
                components={components}
                selectedId={selectedId}
                onSelect={handleStudyClick}
                isQuiz={mode === "test"}
              />
            </div>
          )}

          {/* Diagram image */}
          {!imageError && (
            <img
              src={imgSrc}
              alt={topic.title}
              onLoad={handleImgLoad}
              onError={() => setImageError(true)}
              style={{
                position:  "absolute",
                left:      overlayBounds ? overlayBounds.left   : "10%",
                top:       overlayBounds ? overlayBounds.top    : "10%",
                width:     overlayBounds ? overlayBounds.width  : "80%",
                height:    overlayBounds ? overlayBounds.height : "80%",
                objectFit: "fill",
                opacity:   imageLoaded && overlayBounds ? 1 : 0,
                transition:"opacity 0.3s",
              }}
            />
          )}

          {/* Annotation SVG: dots + lines */}
          {imageLoaded && overlayBounds && (
            <svg
              style={{
                position:     "absolute",
                left:          overlayBounds.left,
                top:           overlayBounds.top,
                width:         overlayBounds.width,
                height:        overlayBounds.height,
                overflow:      "visible",
                pointerEvents: "none",
              }}
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
            >
              <AnnotationLines
                components={components}
                mode={mode}
                selectedId={selectedId}
                hoveredId={hoveredId}
                targetId={targetId}
                solvedIds={solvedIds}
                showLabels={showLabels}
                inventoryFeedback={inventoryFeedback}
              />
            </svg>
          )}

          {/* Interactive anatomy dots on diagram */}
          {imageLoaded && overlayBounds && (
            <InteractiveHotspots
              components={components}
              bounds={overlayBounds}
              mode={mode}
              selectedId={selectedId}
              hoveredId={hoveredId}
              targetId={targetId}
              solvedIds={solvedIds}
              showLabels={showLabels}
              onHover={setHoveredId}
              onClick={handleStudyClick}
              inventoryFeedback={inventoryFeedback}
            />
          )}

          {/* Study mode: clickable label chips (rendered when showLabels is true) */}
          {imageLoaded && overlayBounds && mode === "study" && showLabels && (
            <StudyLabelChips
              components={components}
              bounds={overlayBounds}
              selectedId={selectedId}
              hoveredId={hoveredId}
              onHover={setHoveredId}
              onClick={handleStudyClick}
            />
          )}

          {/* Quiz mode: empty/solved boxes (rendered when showLabels is true) */}
          {imageLoaded && overlayBounds && mode === "test" && showLabels && (
            <QuizLabelBoxes
              components={components}
              bounds={overlayBounds}
              targetId={targetId}
              solvedIds={solvedIds}
              inventoryFeedback={inventoryFeedback}
              theme={theme}
            />
          )}

          {/* Quiz correct-answer pulse ring */}
          <AnimatePresence>
            {inventoryFeedback?.type === "correct" && overlayBounds && (() => {
              const comp = components.find(c => c.id === (inventoryFeedback.targetId || inventoryFeedback.compId));
              if (!comp) return null;
              const [cx, cy] = comp.coords || [50, 50];
              const pxL = overlayBounds.left + (cx / 100) * overlayBounds.width;
              const pxT = overlayBounds.top  + (cy / 100) * overlayBounds.height;
              return (
                <motion.div
                  key="fb-ring"
                  initial={{ opacity: 1, scale: 1 }}
                  animate={{ opacity: 0, scale: 4 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.55, ease: "easeOut" }}
                  className="absolute rounded-full pointer-events-none"
                  style={{
                    left: pxL - 8, top: pxT - 8,
                    width: 16, height: 16,
                    border: "2px solid #059669",
                    zIndex: 30,
                  }}
                />
              );
            })()}
          </AnimatePresence>

          {/* Bottom hint bar */}
          {/* <div
            className="absolute bottom-0 left-0 right-0 h-8 flex items-center px-4 text-[11px] border-t bg-slate-50/95 border-slate-200 text-slate-600"
          >
            {mode === "study" ? (
              showLabels ? (
                <span className="text-slate-500">
                  <span className="font-semibold text-emerald-600">Study Mode:</span>
                  &nbsp;Click any label chip or diagram dot to open its NCERT definition &amp; exam tips.
                </span>
              ) : (
                <span className="text-slate-500">
                  <span className="font-semibold text-emerald-600">Self-Testing Mode:</span>
                  &nbsp;Labels hidden! Hover or click any hotspot dot on the diagram to test yourself and reveal details.
                </span>
              )
            ) : (
              <span className="text-slate-500">
                <span className="font-semibold text-amber-600">Memory Quiz:</span>
                &nbsp;Pick the name of the{" "}
                <span
                  className="font-bold"
                  style={{ color: "#d97706" }}
                >
                  highlighted ?
                </span>{" "}
                box from the word bank →
              </span>
            )}
          </div> */}
        </div>

        {/* Quiz inventory panel */}
        {mode === "test" && !imageError && (
          <QuizInventory
            components={components}
            solvedIds={solvedIds}
            inventoryFeedback={inventoryFeedback}
            onSelect={handleInventorySelect}
            testState={testState}
            onRestart={onRestart}
            onStudy={onStudy || onSwitchMode}
            theme={theme}
          />
        )}
      </div>
    </div>
  );
}
