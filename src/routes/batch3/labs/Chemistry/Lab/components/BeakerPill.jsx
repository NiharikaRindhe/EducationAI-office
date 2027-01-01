import { MAX_ATOMS } from "../ElementDb";
import { motion } from "framer-motion";
import { X } from "lucide-react";
import { FormulaText } from "../utils/formulaUtils";

/**
 * Pill chip for a substance in a beaker.
 *
 * Single elements (e.g. H, O, N, Fe, Mg, Cl) or crafter items:
 *   — Stepper adjusts the atomCount subscript suffix (e.g. "H" → "H₂", "O" → "O₂").
 *
 * Multi-element compounds (e.g. HCl, H₂O, CuSO₄, NaOH):
 *   — Stepper adjusts the molecule coefficient prefix (e.g. "HCl" → "2HCl").
 */
export default function BeakerPill({
  item,
  index,
  onRemove,
  onCountChange,       // elements / crafter: atomCount (subscript suffix)
  onCoefficientChange, // compounds: coefficient (molecule prefix)
  isCrafter = false,
  isFree    = false,
  theme     = "light",
}) {
  const isDark      = theme === "dark";
  const atomCount   = item.atomCount   ?? 1;
  const coefficient = item.coefficient ?? 1;

  // Single element check (e.g. H, O, Fe, Mg, Na, Cl):
  const rawId = item.id || item.symbol || "";
  const isElement =
    !item.isCompound && (
      isCrafter ||
      item.atomicNum !== undefined ||
      item.category !== undefined ||
      item.isElement === true ||
      /^[A-Z][a-z]?\d*$/.test(rawId)
    );

  // If it's an element, stepper modifies atom count (subscript suffix e.g. H → H₂).
  // If it's a compound, stepper modifies molecule coefficient prefix (e.g. HCl → 2HCl).
  const useAtomStepper = isElement;

  const baseSymbol = item.symbol || rawId.replace(/\d+$/, "");

  // Compute live label:
  let liveLabel = item.label || item.symbol || item.id;
  if (useAtomStepper && baseSymbol) {
    liveLabel = `${baseSymbol}${atomCount > 1 ? atomCount : ""}`;
  }

  const currentCount = useAtomStepper ? atomCount : coefficient;
  const targetKey = item.instanceId || index;

  const handleDecrement = () => {
    if (useAtomStepper) {
      if (onCountChange) onCountChange(targetKey, atomCount - 1);
    } else {
      if (onCoefficientChange) onCoefficientChange(targetKey, coefficient - 1);
      else if (onCountChange) onCountChange(targetKey, coefficient - 1);
    }
  };

  const handleIncrement = () => {
    if (useAtomStepper) {
      if (onCountChange) onCountChange(targetKey, atomCount + 1);
    } else {
      if (onCoefficientChange) onCoefficientChange(targetKey, coefficient + 1);
      else if (onCountChange) onCountChange(targetKey, coefficient + 1);
    }
  };

  const stepBtn =
    "flex items-center justify-center w-8 h-10 text-[17px] font-black disabled:opacity-20 hover:bg-black/10 active:bg-black/20 select-none cursor-pointer shrink-0";

  return (
    <motion.div
      layout="position"
      initial={{ scale: 0.85, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      exit={{ scale: 0.85, opacity: 0 }}
      transition={{
        layout: { type: "spring", stiffness: 450, damping: 32 },
        opacity: { duration: 0.15 },
        scale: { duration: 0.15 },
      }}
      className="flex items-center w-fit rounded-md border-2 select-none overflow-hidden shrink-0"
      style={{
        background: isDark ? item.color + "24" : item.color + "12",
        borderColor: isDark ? item.color + "90" : item.color + "60",
        boxShadow: isDark ? `0 2px 14px ${item.color}35` : "none",
      }}
    >
      {/* ── [−] stepper ─────────────────────────────────────────────── */}
      <button
        type="button"
        onClick={handleDecrement}
        disabled={currentCount <= 1}
        className={`${stepBtn} pl-2`}
        style={{ color: isDark ? item.color : item.dark }}
        title={useAtomStepper ? "Decrease atom count" : "Decrease molecule count"}
      >
        −
      </button>

      {/* ── Formula label ────── */}
      <div
        className="min-w-[56px] px-2 py-1 flex items-center justify-center text-xl font-bold font-mono tracking-tight text-center"
        style={{
          color: isDark ? item.color : item.dark,
          textShadow: isDark ? `0 0 12px ${item.color}65` : "none",
        }}
      >
        {/* Molecule coefficient prefix for compounds when > 1 */}
        {!useAtomStepper && coefficient > 1 && (
          <span className="mr-0.5 text-2xl font-black">{coefficient}</span>
        )}
        <FormulaText formula={liveLabel} />
      </div>

      {/* ── [+] stepper ─────────────────────────────────────────────── */}
      <button
        type="button"
        onClick={handleIncrement}
        disabled={currentCount >= (isCrafter ? MAX_ATOMS : 9)}
        className={`${stepBtn} pr-1`}
        style={{ color: isDark ? item.color : item.dark }}
        title={useAtomStepper ? "Increase atom count" : "Increase molecule count"}
      >
        +
      </button>

      {/* ── Remove ──────────────────────────────────────────────────── */}
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onRemove(item.instanceId ? item.instanceId : index);
        }}
        className="flex items-center justify-center w-7 h-10 opacity-40 hover:opacity-100 hover:text-red-500 mr-1.5 cursor-pointer shrink-0"
        style={{ color: isDark ? item.color : item.dark }}
        title="Remove"
      >
        <X size={15} />
      </button>
    </motion.div>
  );
}
