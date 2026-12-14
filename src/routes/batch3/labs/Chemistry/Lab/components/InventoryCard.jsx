import { motion } from "framer-motion";
import { FormulaText } from "../utils/formulaUtils";

// ── Per-card entrance variant — driven by stagger from parent ────────────────
export const cardVariants = {
  hidden: { opacity: 0, y: 10, scale: 0.96 },
  show:   (i = 0) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      delay: Math.min(i, 6) * 0.025,
      type: "spring",
      stiffness: 380,
      damping: 26,
    },
  }),
  exit: { opacity: 0, scale: 0.94, transition: { duration: 0.12 } },
};

/**
 * A clickable card for an inventory item.
 *
 * Props:
 *  - item         — the substance / element object
 *  - onAdd        — called with `item` when clicked
 *  - disabled     — card is greyed out and non-interactive
 *  - isLocked     — compound that needs crafting first (shows lock)
 *  - showAtomicNum — if true, shows the atomic number badge (top-right)
 *  - index        — stagger index (passed from parent grid)
 */
export default function InventoryCard({ item, onAdd, disabled, isLocked, showAtomicNum = false, index = 0, theme = "light" }) {
  const isDark = theme === "dark";

  return (
    <motion.button
      custom={index}
      variants={cardVariants}
      initial="hidden"
      animate="show"
      exit="exit"
      whileHover={
        !disabled && !isLocked
          ? {
              y: -4,
              boxShadow: isDark
                ? "0 8px 20px rgba(0, 0, 0, 0.35)"
                : `0 10px 24px ${item.color}28`,
              scale: 1.02,
            }
          : isLocked
            ? { scale: 1.01 }
            : {}
      }
      whileTap={!disabled || isLocked ? { scale: 0.94 } : {}}
      onClick={() => onAdd(item)}
      disabled={disabled && !isLocked}
      className={`group relative flex flex-col items-center gap-1.5 p-3 rounded-md border-2 cursor-pointer overflow-hidden ${
        isLocked
          ? "opacity-55 border-dashed border-slate-300 dark:border-slate-800"
          : ""
      } ${disabled && !isLocked ? "opacity-35 grayscale-[20%]" : ""}`}
      style={{
        borderColor: isLocked
          ? isDark ? "#334155" : "#cbd5e1"
          : isDark ? item.color + "60" : item.color + "50",
        background: isLocked
          ? isDark ? "#0f172a" : "#f8fafc"
          : isDark
            ? "#0f172a"
            : "#ffffff",
        boxShadow: isLocked || disabled
          ? "none"
          : isDark
            ? "0 1px 3px rgba(0,0,0,0.2)"
            : "0 1px 3px rgba(0,0,0,0.05)",
      }}
    >
      {/* Top colour bar */}
      <div
        className="absolute top-0 left-0 w-full h-1.5"
        style={{
          background: isLocked ? (isDark ? "#475569" : "#cbd5e1") : item.color,
          boxShadow: "none",
        }}
      />

      {/* Atomic number badge */}
      {showAtomicNum && item.atomicNum != null && (
        <span
          className="absolute top-1.5 right-2 text-[9.5px] font-mono font-bold px-1.5 py-0.5 rounded text-gray-400"
        >
          {item.atomicNum}
        </span>
      )}

      {/* Symbol / formula */}
      <span
        className="text-2xl font-black mt-1 flex items-center gap-1 font-mono tracking-tight"
        style={{
          color: isLocked ? (isDark ? "#64748b" : "#94a3b8") : isDark ? item.color : item.dark,
          textShadow: "none",
        }}
      >
        <FormulaText formula={item.label} />
        {isLocked && <span className="text-xs">🔒</span>}
      </span>

      {/* Name */}
      <span
        className={`text-[10px] font-semibold text-center leading-tight tracking-wide ${
          isDark ? "text-slate-100" : "text-slate-600"
        }`}
      >
        {isLocked ? "Needs Crafting" : item.name}
      </span>

      {/* "Added" overlay flash when item lands in beaker */}
      {disabled && !isLocked && (
        <motion.div
          initial={{ opacity: 0.6 }}
          animate={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="absolute inset-0 rounded-md pointer-events-none"
          style={{ background: item.color + "35" }}
        />
      )}
    </motion.button>
  );
}
