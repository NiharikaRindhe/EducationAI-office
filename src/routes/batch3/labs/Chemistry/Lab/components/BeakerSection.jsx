import { AnimatePresence } from "framer-motion";
import { motion } from "framer-motion";
import {
  Beaker, FlaskConical, Atom, Trash2, Zap, Loader2,
  CheckCircle2, AlertTriangle, AlertOctagon, Info
} from "lucide-react";
import BeakerPill from "./BeakerPill";
import ReactionTypeBadge from "./ReactionTypeBadge";
import { buildFormulaString, FormulaText } from "../utils/formulaUtils";

/**
 * The centre column: question card + reaction/crafting beaker + action buttons.
 */
export default function BeakerSection({
  // Reaction
  reaction,
  typeMeta,
  questionIndex,
  attempts,
  showHint,
  setShowHint,
  beaker,
  removeFromBeaker,
  clearBeaker,
  checkReaction,
  status,
  updateCoefficient,
  updateBuilderAtomCount,
  updateBeakerAtomCount,
  builderMoleculeCount = 1,
  setBuilderMoleculeCount,
  // Crafting
  activeTab,
  craftingBeaker,
  removeFromCraftingBeaker,
  clearCraftingBeaker,
  handleCraftCompound,
  craftingStatus,
  craftedMessage,
  isCrafting,
  // Atom / molecule counts (crafter)
  moleculeCount = 1,
  setMoleculeCount,
  updateAtomCount,
  // Free Lab
  freeBeaker = [],
  removeFromFreeBeaker,
  clearFreeBeaker,
  updateFreeCoefficient,
  updateFreeAtomCount,
  freeMoleculeCount = 1,
  setFreeMoleculeCount,
  handleFreeReact,
  isFreeReacting,
  theme = "light",
  llmError = null,
  onDismissLlmError,
}) {
  const isDark = theme === "dark";

  /** Live formula string from current crafter beaker state, e.g. "2H2O" */
  const liveFormula = buildFormulaString(craftingBeaker, moleculeCount, true);

  /** Live formula preview for the free beaker */
  const liveFreeFormula = buildFormulaString(freeBeaker, freeMoleculeCount, false);

  /** Live formula preview for the builder beaker */
  const liveBuilderFormula = buildFormulaString(beaker, builderMoleculeCount, false);

  const clampMol = (v) => Math.max(1, Math.min(9, v));

  return (
    <section className="h-full flex flex-col gap-3 overflow-hidden">
      {/* ── Question card ─────────────────────────────────────────────── */}
      {activeTab !== "free" && (
        <motion.div
          key={reaction.id}
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          className={`shrink-0 rounded-md border p-3.5 shadow-xs ${
            isDark ? "bg-slate-900 border-slate-800" : "bg-white border-slate-200"
          }`}
        >
          <div className="flex items-center justify-between mb-1.5">
            <ReactionTypeBadge type={reaction?.type} />
            <span className="text-xs text-slate-400 font-semibold font-mono">Q{questionIndex + 1}</span>
          </div>

          <p className={`text-sm md:text-base font-semibold leading-snug ${
            isDark ? "text-slate-100" : "text-slate-900"
          }`}>{reaction?.question}</p>

          {/* Hint (unlocked after first wrong attempt) */}
          {attempts >= 1 && (
            <div className="mt-2.5">
              <button
                onClick={() => setShowHint(h => !h)}
                className="text-xs text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200 font-medium cursor-pointer"
              >
                {showHint ? "Hide hint" : "Show hint"}
              </button>
              {showHint && (
                <div
                  className={`mt-2 p-2.5 rounded-md border text-xs leading-relaxed ${
                    isDark ? "bg-slate-800/50 border-slate-700 text-slate-300" : "bg-slate-50 border-slate-200 text-slate-600"
                  }`}
                >
                  {reaction.hint}
                </div>
              )}
            </div>
          )}
        </motion.div>
      )}

      {/* ── Beaker card ───────────────────────────────────────────────── */}
      <div className={`flex-1 min-h-0 flex flex-col rounded-md border shadow-xs overflow-hidden ${
        isDark ? "bg-slate-900 border-slate-800" : "bg-white border-slate-200"
      }`}>
        {/* Colour accent bar */}
        <div
          className="h-1.5"
          style={{
            background: activeTab === "crafter"
              ? (isDark ? "#38bdf8" : "#0284c7")
              : activeTab === "free"
                ? "#4a7c59"
                : (typeMeta?.color || "#0284c7"),
          }}
        />

        {/* Beaker label */}
        <div className={`px-5 pt-3 pb-2.5 flex items-center justify-between border-b ${
          isDark ? "border-slate-800" : "border-slate-100"
        }`}>
          <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
            <Beaker size={12} />{" "}
            {activeTab === "crafter"
              ? "Compound Crafting Beaker"
              : activeTab === "free"
                ? "Sandbox Beaker"
                : "Reaction Beaker"}
          </span>
          {activeTab === "crafter"
            ? craftingBeaker.length > 0 && (
                <span className="text-[11px] text-slate-400 font-mono">
                  {craftingBeaker.length} element{craftingBeaker.length !== 1 ? "s" : ""}
                </span>
              )
            : activeTab === "free"
              ? freeBeaker.length > 0 && (
                  <span className="text-[11px] text-slate-400 font-mono">
                    {freeBeaker.length} substance{freeBeaker.length !== 1 ? "s" : ""}
                  </span>
                )
              : beaker.length > 0 && (
                  <span className="text-[11px] text-slate-400 font-mono">
                    {beaker.length} substance{beaker.length !== 1 ? "s" : ""}
                  </span>
                )
          }
        </div>

        {/* ── Molecule count stepper (crafter tab only) ─────────────── */}
        {activeTab === "crafter" && craftingBeaker.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            className={`px-4 pt-2.5 pb-1.5 flex items-center gap-3 border-b ${
              isDark ? "border-slate-800 bg-emerald-950/30" : "border-slate-100 bg-emerald-50/50"
            }`}
          >
            {/* Label */}
            <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">
              Molecules
            </span>

            {/* Stepper */}
            <div className={`flex items-center gap-1 border rounded-md overflow-hidden shadow-xs ${
              isDark ? "bg-slate-900 border-emerald-800/80" : "bg-white border-emerald-200"
            }`}>
              <button
                onClick={() => setMoleculeCount(c => clampMol(c - 1))}
                disabled={moleculeCount <= 1}
                className="w-7 h-7 flex items-center justify-center text-sm font-black text-emerald-600 dark:text-emerald-300 hover:bg-emerald-500/10 active:bg-emerald-500/20 disabled:opacity-25 cursor-pointer"
              >
                −
              </button>
              <span className="w-7 text-center text-sm font-bold text-emerald-800 dark:text-emerald-200 font-mono">
                {moleculeCount}
              </span>
              <button
                onClick={() => setMoleculeCount(c => clampMol(c + 1))}
                disabled={moleculeCount >= 9}
                className="w-7 h-7 flex items-center justify-center text-sm font-black text-emerald-600 dark:text-emerald-300 hover:bg-emerald-500/10 active:bg-emerald-500/20 disabled:opacity-25 cursor-pointer"
              >
                +
              </button>
            </div>

            {/* Live formula preview */}
            {liveFormula && (
              <motion.div
                key={liveFormula}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className={`ml-auto flex items-center gap-1.5 px-3 py-1 rounded-md border shadow-xs ${
                  isDark ? "bg-slate-950 border-emerald-800/80" : "bg-white border-emerald-300 shadow-xs"
                }`}
              >
                <span className="text-xs text-emerald-900 dark:text-emerald-400 font-bold">Formula:</span>
                <span className="text-sm font-black text-slate-950 dark:text-emerald-300 font-mono">
                  <FormulaText formula={liveFormula} />
                </span>
              </motion.div>
            )}
          </motion.div>
        )}

        {/* ── Molecule count stepper (builder tab) ──────────────────── */}
        {activeTab === "builder" && beaker.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            className={`px-4 pt-2.5 pb-1.5 flex items-center gap-3 border-b ${
              isDark ? "border-slate-800 bg-sky-950/30" : "border-slate-100 bg-sky-50/40"
            }`}
          >
            <span className="text-xs font-semibold text-sky-700 dark:text-sky-400 shrink-0">
              Molecules
            </span>

            <div className={`flex items-center gap-1 border rounded-md overflow-hidden shadow-xs ${
              isDark ? "bg-slate-900 border-sky-800/80" : "bg-white border-sky-200"
            }`}>
              <button
                onClick={() => setBuilderMoleculeCount(c => clampMol(c - 1))}
                disabled={builderMoleculeCount <= 1}
                className="w-7 h-7 flex items-center justify-center text-sm font-black text-sky-700 dark:text-sky-300 hover:bg-sky-500/10 active:bg-sky-500/20 disabled:opacity-25 cursor-pointer"
              >−</button>
              <span className="w-7 text-center text-sm font-bold text-sky-800 dark:text-sky-200 font-mono">
                {builderMoleculeCount}
              </span>
              <button
                onClick={() => setBuilderMoleculeCount(c => clampMol(c + 1))}
                disabled={builderMoleculeCount >= 9}
                className="w-7 h-7 flex items-center justify-center text-sm font-black text-sky-700 dark:text-sky-300 hover:bg-sky-500/10 active:bg-sky-500/20 disabled:opacity-25 cursor-pointer"
              >+</button>
            </div>

            {liveBuilderFormula && (
              <motion.div
                key={liveBuilderFormula}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className={`ml-auto flex items-center gap-1.5 px-3 py-1 rounded-md border shadow-xs ${
                  isDark ? "bg-slate-950 border-sky-800/80" : "bg-white border-sky-300 shadow-xs"
                }`}
              >
                <span className="text-xs text-sky-950 dark:text-sky-400 font-bold">Formula:</span>
                <span className="text-sm font-black text-slate-950 dark:text-sky-300 font-mono">
                  <FormulaText formula={liveBuilderFormula} />
                </span>
              </motion.div>
            )}
          </motion.div>
        )}

        {/* ── Molecule count stepper (free tab) ─────────────────────── */}
        {activeTab === "free" && freeBeaker.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            className={`px-4 pt-2.5 pb-1.5 flex items-center gap-3 border-b ${
              isDark ? "border-slate-800 bg-emerald-950/30" : "border-slate-100 bg-[#f0f7f240]"
            }`}
          >
            {/* Label */}
            <span className="text-xs font-semibold shrink-0 text-emerald-700 dark:text-emerald-400">
              Molecules
            </span>

            {/* Stepper */}
            <div className={`flex items-center gap-1 rounded-md overflow-hidden shadow-xs border ${
              isDark ? "bg-slate-900 border-emerald-800/70" : "bg-white border-[#a8d4b5]"
            }`}>
              <button
                onClick={() => setFreeMoleculeCount(c => clampMol(c - 1))}
                disabled={freeBeaker.length === 0 || freeMoleculeCount <= 1}
                className="w-7 h-7 flex items-center justify-center text-sm font-black disabled:opacity-25 hover:bg-emerald-500/10 active:bg-emerald-500/20 cursor-pointer text-emerald-700 dark:text-emerald-300"
              >
                −
              </button>
              <span className="w-7 text-center text-sm font-bold font-mono text-emerald-800 dark:text-emerald-200">
                {freeMoleculeCount}
              </span>
              <button
                onClick={() => setFreeMoleculeCount(c => clampMol(c + 1))}
                disabled={freeBeaker.length === 0 || freeMoleculeCount >= 9}
                className="w-7 h-7 flex items-center justify-center text-sm font-black disabled:opacity-25 hover:bg-emerald-500/10 active:bg-emerald-500/20 cursor-pointer text-emerald-700 dark:text-emerald-300"
              >
                +
              </button>
            </div>

            {liveFreeFormula && (
              <motion.div
                key={liveFreeFormula}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className={`ml-auto flex items-center gap-1.5 px-3 py-1 rounded-md shadow-xs border ${
                  isDark ? "bg-slate-950 border-emerald-800/80" : "bg-white border-emerald-300 shadow-xs"
                }`}
              >
                <span className="text-xs font-bold text-emerald-900 dark:text-emerald-400">Formula:</span>
                <span className="text-sm font-black font-mono text-slate-950 dark:text-emerald-300">
                  <FormulaText formula={liveFreeFormula} />
                </span>
              </motion.div>
            )}
          </motion.div>
        )}


        <div className="flex-1 min-h-0 p-3 flex flex-wrap justify-center items-center gap-2 relative overflow-y-auto">
          {activeTab === "crafter" ? (
            <>
              {craftingBeaker.length === 0 && (
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 pointer-events-none select-none">
                  <div className={`w-14 h-14 rounded-md flex items-center justify-center ${
                    isDark ? "bg-slate-800/80 border border-slate-700/50" : "bg-slate-100"
                  }`}>
                    <Atom size={28} className={isDark ? "text-slate-500" : "text-slate-300"} strokeWidth={1.5} />
                  </div>
                  <p className="text-sm font-semibold text-slate-400">Crafting beaker is empty</p>
                  <p className="text-xs text-slate-500">Select basic elements to synthesize compounds</p>
                </div>
              )}
              {craftingBeaker.length > 0 && (
                <div
                  className="absolute bottom-0 left-0 right-0 pointer-events-none"
                  style={{
                    height: Math.min(60, craftingBeaker.length * 12) + "px",
                    background: "linear-gradient(0deg, #10b98112 0%, transparent 100%)",
                    transition: "height 0.4s ease",
                  }}
                />
              )}
              <AnimatePresence mode="popLayout">
                {craftingBeaker.map((item, idx) => (
                  <BeakerPill
                    key={item.instanceId || item.id}
                    item={item}
                    index={idx}
                    onRemove={removeFromCraftingBeaker}
                    onCountChange={updateAtomCount}
                    isCrafter
                    theme={theme}
                  />
                ))}
              </AnimatePresence>

              {/* Status toast — overlays pills, no layout impact */}
              <AnimatePresence>
                {craftingStatus !== "idle" && (
                  <motion.div
                    initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 6 }}
                    className={`absolute bottom-2 left-2 right-2 flex items-center gap-2 p-2.5 rounded-md text-xs shadow-md backdrop-blur-sm ${
                      craftingStatus === "success"
                        ? "bg-emerald-50/95 border border-emerald-200 text-emerald-700"
                        : craftingStatus === "unsupported"
                          ? "bg-amber-50/95 border border-amber-200 text-amber-700"
                          : "bg-red-50/95 border border-red-200 text-red-700"
                    }`}
                  >
                    {craftingStatus === "success"      ? <CheckCircle2 size={13} className="shrink-0" />
                      : craftingStatus === "unsupported" ? <Info size={13} className="shrink-0" />
                      :                                    <AlertTriangle size={13} className="shrink-0" />}
                    <span className="font-semibold truncate">{craftedMessage}</span>
                  </motion.div>
                )}
              </AnimatePresence>
            </>
          ) : activeTab === "free" ? (
            <>
              {freeBeaker.length === 0 && (
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 pointer-events-none select-none">
                  <div className={`w-14 h-14 rounded-md flex items-center justify-center ${
                    isDark ? "bg-slate-800/80 border border-slate-700/50" : "bg-slate-100"
                  }`}>
                    <FlaskConical size={28} className={isDark ? "text-slate-500" : "text-slate-300"} strokeWidth={1.5} />
                  </div>
                  <p className="text-sm font-semibold text-slate-400">Sandbox beaker is empty</p>
                  <p className="text-xs text-slate-500">Select elements and compounds to mix</p>
                </div>
              )}
              {freeBeaker.length > 0 && (
                <div
                  className="absolute bottom-0 left-0 right-0 pointer-events-none"
                  style={{
                    height: Math.min(60, freeBeaker.length * 12) + "px",
                    background: "linear-gradient(0deg, #4a7c5910 0%, transparent 100%)",
                    transition: "height 0.4s ease",
                  }}
                />
              )}
              <AnimatePresence mode="popLayout">
                {freeBeaker.map((item, idx) => (
                  <BeakerPill
                    key={item.instanceId || item.id}
                    item={item}
                    index={idx}
                    onRemove={removeFromFreeBeaker}
                    onCoefficientChange={updateFreeCoefficient}
                    onCountChange={updateFreeAtomCount}
                    isFree
                    theme={theme}
                  />
                ))}
              </AnimatePresence>
            </>
          ) : (
            <>
              {beaker.length === 0 && (
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 pointer-events-none select-none">
                  <div className={`w-14 h-14 rounded-md flex items-center justify-center ${
                    isDark ? "bg-slate-800/80 border border-slate-700/50" : "bg-slate-100"
                  }`}>
                    <FlaskConical size={28} className={isDark ? "text-slate-500" : "text-slate-300"} strokeWidth={1.5} />
                  </div>
                  <p className="text-sm font-semibold text-slate-400">Beaker is empty</p>
                  <p className="text-xs text-slate-500">Select substances from the inventory</p>
                </div>
              )}
              {beaker.length > 0 && (
                <div
                  className="absolute bottom-0 left-0 right-0 pointer-events-none"
                  style={{
                    height: Math.min(60, beaker.length * 12) + "px",
                    background: `linear-gradient(0deg, ${typeMeta?.color || "#0284c7"}10 0%, transparent 100%)`,
                    transition: "height 0.4s ease",
                  }}
                />
              )}
              <AnimatePresence mode="popLayout">
                {beaker.map((item, idx) => (
                  <BeakerPill
                    key={item.instanceId || item.id}
                    item={item}
                    index={idx}
                    onRemove={removeFromBeaker}
                    onCoefficientChange={updateCoefficient}
                    onCountChange={updateBuilderAtomCount || updateBeakerAtomCount}
                    theme={theme}
                  />
                ))}
              </AnimatePresence>

              {/* Status toast — overlays pills, no layout impact */}
              <AnimatePresence>
                {status === "wrong" && (
                  <motion.div
                    initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 6 }}
                    className="absolute bottom-2 left-2 right-2 flex items-center gap-2 p-2.5 rounded-md bg-red-50/95 border border-red-200 text-xs text-red-700 shadow-md backdrop-blur-sm"
                  >
                    <AlertTriangle size={13} className="shrink-0" />
                    <span className="font-semibold">Not quite right.</span>
                    <span>{attempts === 1 ? "Hint unlocked — try again!" : "Check the reaction type and substances needed."}</span>
                  </motion.div>
                )}
              </AnimatePresence>
            </>
          )}
        </div>

        {/* Beaker bottom decoration */}
        <div className={`h-3 mx-6 mb-1 rounded-b-lg border-b-2 border-x-2 ${
          isDark ? "border-slate-800" : "border-slate-200"
        }`} />

        {/* LLM Error Banner */}
        <AnimatePresence>
          {llmError && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="px-4 py-2 bg-rose-500/10 border-t border-rose-500/25 flex items-center justify-between gap-2.5 text-xs text-rose-600 dark:text-rose-400 font-medium overflow-hidden"
            >
              <div className="flex items-center gap-2 min-w-0">
                <AlertOctagon size={15} className="shrink-0 text-rose-500" />
                <span className="truncate">{llmError.message || "AI model failed to give output."}</span>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                {llmError.onRetry && (
                  <button
                    onClick={llmError.onRetry}
                    className="font-bold underline hover:opacity-80 cursor-pointer"
                  >
                    Retry
                  </button>
                )}
                {onDismissLlmError && (
                  <button
                    onClick={onDismissLlmError}
                    className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 cursor-pointer text-xs"
                    title="Dismiss alert"
                  >
                    ✕
                  </button>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Action buttons */}
        <div className={`px-4 py-3 flex gap-2 border-t ${
          isDark ? "border-slate-800 bg-slate-950/60" : "border-slate-200 bg-slate-50/60"
        }`}>
          {activeTab === "crafter" ? (
            <>
              <motion.button
                whileHover={{ scale: 1.015 }}
                whileTap={{ scale: 0.97 }}
                onClick={handleCraftCompound}
                disabled={craftingBeaker.length === 0 || isCrafting}
                className="flex-1 flex items-center justify-center gap-2 py-2 rounded-md text-sm font-bold text-white disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                style={{
                  background: craftingBeaker.length >= 1 && !isCrafting
                    ? "linear-gradient(135deg, #10b981 0%, #059669 100%)"
                    : "#94a3b8",
                  boxShadow: craftingBeaker.length >= 1 && !isCrafting ? "0 4px 14px #10b98140" : "none",
                }}
              >
                {isCrafting
                  ? <><Loader2 size={14} className="animate-spin" /> Analyzing...</>
                  : <><FlaskConical size={14} /> Craft Compound</>}
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.015 }}
                whileTap={{ scale: 0.97 }}
                onClick={clearCraftingBeaker}
                disabled={craftingBeaker.length === 0}
                className={`flex items-center gap-1.5 px-3 py-2 rounded-md text-sm font-semibold border disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer ${
                  isDark ? "border-red-900/60 text-red-400 bg-slate-900 hover:bg-red-950/40" : "border-red-200 text-red-500 bg-white hover:bg-red-50"
                }`}
              >
                <Trash2 size={14} /> Clear
              </motion.button>
            </>
          ) : activeTab === "free" ? (
            <>
              <motion.button
                whileHover={{ scale: 1.015 }}
                whileTap={{ scale: 0.97 }}
                onClick={handleFreeReact}
                disabled={freeBeaker.length === 0 || isFreeReacting}
                className="flex-1 flex items-center justify-center gap-2 py-2 rounded-md text-sm font-bold text-white disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                style={{
                  background: freeBeaker.length >= 1 && !isFreeReacting
                    ? "linear-gradient(135deg, #4a7c59 0%, #2d5a3d 100%)"
                    : "#94a3b8",
                  boxShadow: freeBeaker.length >= 1 && !isFreeReacting ? "0 4px 14px #4a7c5940" : "none",
                }}
              >
                {isFreeReacting
                  ? <><Loader2 size={14} className="animate-spin" /> Reacting...</>
                  : <><Zap size={14} /> React!</>}
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.015 }}
                whileTap={{ scale: 0.97 }}
                onClick={clearFreeBeaker}
                disabled={freeBeaker.length === 0}
                className={`flex items-center gap-1.5 px-3 py-2 rounded-md text-sm font-semibold border disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer ${
                  isDark ? "border-red-900/60 text-red-400 bg-slate-900 hover:bg-red-950/40" : "border-red-200 text-red-500 bg-white hover:bg-red-50"
                }`}
              >
                <Trash2 size={14} /> Clear
              </motion.button>
            </>
          ) : (
            <>
              <motion.button
                whileHover={{ scale: 1.015 }}
                whileTap={{ scale: 0.97 }}
                onClick={checkReaction}
                disabled={beaker.length < 1 || status === "correct"}
                className="flex-1 flex items-center justify-center gap-2 py-2 rounded-md text-sm font-bold text-white disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                style={{
                  background: beaker.length >= 1 && status !== "correct"
                    ? (isDark ? "#0284c7" : "#0369a1")
                    : (isDark ? "#334155" : "#94a3b8"),
                  boxShadow: beaker.length >= 1 ? "0 2px 10px rgba(2, 132, 199, 0.25)" : "none",
                }}
              >
                <Zap size={14} /> Check Reaction
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.015 }}
                whileTap={{ scale: 0.97 }}
                onClick={clearBeaker}
                disabled={beaker.length === 0}
                className={`flex items-center gap-1.5 px-3 py-2 rounded-md text-sm font-semibold border disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer ${
                  isDark ? "border-red-900/60 text-red-400 bg-slate-900 hover:bg-red-950/40" : "border-red-200 text-red-500 bg-white hover:bg-red-50"
                }`}
              >
                <Trash2 size={14} /> Clear
              </motion.button>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
