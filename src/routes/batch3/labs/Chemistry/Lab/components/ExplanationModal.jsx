import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  X, CheckCircle2, BookOpen, ChevronLeft, ChevronRight,
  Info, Flame, Zap, Trophy,
} from "lucide-react";
import REACTION_TYPES from "../constants/REACTION_TYPES";

export default function ExplanationModal({ reaction, onNext, onClose, isLastQuestion, theme = "light" }) {
  const isDark = theme === "dark";
  const typeMeta = REACTION_TYPES[reaction.type];
  const TypeIcon = typeMeta.icon;
  const [step, setStep] = useState(0);
  const rawSteps = reaction?.explanation?.mechanism;
  const steps = Array.isArray(rawSteps) && rawSteps.length > 0
    ? rawSteps
    : [typeof reaction?.explanation === "string" ? reaction.explanation : (reaction?.explanation?.summary || "Reaction completed successfully!")];
  const safeStep = Math.min(step, Math.max(0, steps.length - 1));

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ background: isDark ? "rgba(0,0,0,0.75)" : "rgba(0,0,0,0.55)", backdropFilter: "blur(4px)" }}
    >
      <motion.div
        initial={{ scale: 0.9, y: 24 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.9, y: 24 }}
        transition={{ type: "spring", stiffness: 300, damping: 28 }}
        className={`rounded-md shadow-2xl max-w-xl w-full overflow-hidden border ${
          isDark ? "bg-slate-900 border-slate-800 text-slate-100" : "bg-white border-slate-200 text-slate-900"
        }`}
      >
        {/* Header */}
        <div
          className={`px-6 py-4 flex items-center justify-between border-b ${
            isDark ? "bg-slate-950/70 border-slate-800" : "border-slate-200"
          }`}
          style={!isDark ? { background: typeMeta.bg, borderBottom: `2px solid ${typeMeta.border}` } : {}}
        >
          <div className="flex items-center gap-3">
            <div
              className="w-10 h-10 rounded-md flex items-center justify-center"
              style={{ background: typeMeta.color + "20", border: `2px solid ${typeMeta.color}30` }}
            >
              <TypeIcon size={20} style={{ color: typeMeta.color }} />
            </div>
            <div>
              <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                {typeMeta.name} Reaction
              </p>
              <p className={`font-display text-sm font-bold tracking-tight ${isDark ? "text-slate-100" : "text-slate-900"}`}>
                {reaction.explanation?.summary || reaction.question}
              </p>
            </div>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 cursor-pointer">
            <X size={18} />
          </button>
        </div>

        {/* Success banner */}
        <div className={`px-6 pt-3.5 pb-2.5 flex items-center gap-2 border-b ${
          isDark ? "bg-emerald-950/40 border-slate-800 text-emerald-300" : "bg-emerald-50 border-emerald-200 text-emerald-700"
        }`}>
          <CheckCircle2 size={18} className="text-emerald-500 shrink-0" />
          <span className="text-sm font-bold">Correct! You built the reaction.</span>
        </div>

        {/* Balanced equation */}
        {reaction.equation?.balanced && (
          <div className={`px-6 py-3 border-b ${
            isDark ? "bg-slate-950/60 border-slate-800" : "bg-slate-50 border-slate-200"
          }`}>
            <p className="text-xs font-semibold text-slate-400 mb-1">Balanced Equation</p>
            <p className={`text-sm font-mono font-bold tabular-nums ${isDark ? "text-emerald-400" : "text-slate-800"}`}>
              {reaction.equation.balanced}
            </p>
          </div>
        )}

        {/* Mechanism steps */}
        <div className="px-6 py-4">
          <div className="flex items-center justify-between mb-3">
            <p className="text-xs font-semibold text-slate-400 flex items-center gap-1.5">
              <BookOpen size={11} /> Reaction Mechanism
            </p>
            <span className="text-[11px] font-semibold text-slate-500 font-mono">
              Step {safeStep + 1} / {steps.length}
            </span>
          </div>

          <div className="relative overflow-hidden" style={{ height: 110 }}>
            <AnimatePresence mode="wait">
              <motion.div
                key={safeStep}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.2 }}
                className={`p-4 rounded-md border text-sm leading-relaxed h-full overflow-y-auto ${
                  isDark ? "bg-slate-950 border-slate-800 text-slate-200" : "text-slate-700"
                }`}
                style={!isDark ? { borderColor: typeMeta.border, background: typeMeta.bg } : {}}
              >
                <span
                  className="inline-flex items-center justify-center w-5 h-5 rounded-full text-[10px] font-extrabold mr-2 flex-shrink-0"
                  style={{ background: typeMeta.color, color: "#fff" }}
                >
                  {safeStep + 1}
                </span>
                {steps[safeStep]}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Step navigation */}
          {steps.length > 1 && (
            <div className="flex items-center gap-2 mt-3">
              <button
                onClick={() => setStep(s => Math.max(0, s - 1))}
                disabled={safeStep === 0}
                className={`p-2 rounded border text-slate-400 disabled:opacity-30 cursor-pointer ${
                  isDark ? "border-slate-800 hover:text-slate-200 hover:border-slate-700 bg-slate-950" : "border-slate-200 hover:text-slate-700 hover:border-slate-300"
                }`}
              >
                <ChevronLeft size={14} />
              </button>
              <div className="flex-1 flex gap-1 justify-center">
                {steps.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setStep(i)}
                    className="w-2 h-2 rounded-full cursor-pointer"
                    style={{ background: i === safeStep ? typeMeta.color : isDark ? "#334155" : "#e2e8f0" }}
                  />
                ))}
              </div>
              <button
                onClick={() => setStep(s => Math.min(steps.length - 1, s + 1))}
                disabled={safeStep === steps.length - 1}
                className={`p-2 rounded border text-slate-400 disabled:opacity-30 cursor-pointer ${
                  isDark ? "border-slate-800 hover:text-slate-200 hover:border-slate-700 bg-slate-950" : "border-slate-200 hover:text-slate-700 hover:border-slate-300"
                }`}
              >
                <ChevronRight size={14} />
              </button>
            </div>
          )}
        </div>

        {/* Real-world context */}
        {reaction.explanation?.realWorld ? (
          <div className="px-6 pb-2" style={{ height: 75 }}>
            <div className={`flex items-start gap-2 p-3 rounded-md border h-full overflow-y-auto ${
              isDark ? "bg-amber-950/30 border-amber-800/50 text-amber-300" : "bg-amber-50 border-amber-200 text-amber-700"
            }`}>
              <Info size={13} className="text-amber-500 shrink-0 mt-0.5" />
              <p className="text-xs">
                <span className="font-bold">Real World: </span>
                {reaction.explanation.realWorld}
              </p>
            </div>
          </div>
        ) : null}

        {/* Energy tag */}
        {reaction.explanation?.energyType ? (
          <div className="px-6 pb-4">
            <span
              className={`inline-flex items-center gap-1.5 text-[11px] font-bold px-3 py-1 rounded border ${
                reaction.explanation.energyType.startsWith("Exo")
                  ? isDark ? "bg-orange-950/40 border-orange-800/60 text-orange-400" : "bg-orange-50 border-orange-200 text-orange-700"
                  : isDark ? "bg-sky-950/40 border-sky-800/60 text-sky-400" : "bg-blue-50 border-blue-200 text-blue-700"
              }`}
            >
              {reaction.explanation.energyType.startsWith("Exo") ? <Flame size={11} /> : <Zap size={11} />}
              {reaction.explanation.energyType}
            </span>
          </div>
        ) : null}

        {/* Footer actions */}
        <div className={`px-6 py-4 flex gap-3 border-t ${isDark ? "bg-slate-950/60 border-slate-800" : "border-slate-100"}`}>
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
            onClick={onNext}
            className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-md text-sm font-bold text-white cursor-pointer shadow-md bg-sky-600 hover:bg-sky-700 dark:bg-sky-500 dark:hover:bg-sky-600"
          >
            <ChevronRight size={14} /> Next Question
          </motion.button>
        </div>
      </motion.div>
    </motion.div>
  );
}
