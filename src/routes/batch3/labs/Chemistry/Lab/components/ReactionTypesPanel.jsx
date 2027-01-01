import { motion, AnimatePresence } from "framer-motion";
import { BookOpen, Sparkles, ChevronRight } from "lucide-react";
import REACTION_TYPES from "../constants/REACTION_TYPES";
import REACTIONS from "../Reactions";

// ── Container — staggers children on mount ───────────────────────────────────
const listVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.05, delayChildren: 0.05 } },
};

// ── Each card entrance ───────────────────────────────────────────────────────
const itemVariants = {
  hidden: { opacity: 0, x: 18, scale: 0.97 },
  show:   { opacity: 1, x: 0,  scale: 1, transition: { type: "spring", stiffness: 320, damping: 26 } },
};

export default function ReactionTypesPanel({
  currentType,
  onSelectType,
  theme = "light",
  questionIndex = 0,
  questionsList = [],
  customQuestions = [],
  onSelectQuestion,
}) {
  const isDark = theme === "dark";

  const customQuestionCount = customQuestions?.length > 0
    ? customQuestions.length
    : questionsList.filter(q => q.isCustom || q.id?.startsWith?.("custom-")).length;

  const cards = [
    ...Object.entries(REACTION_TYPES)
      .filter(([key]) => key !== "custom")
      .map(([key, meta]) => {
        const matchingQuestions = questionsList
          .map((q, idx) => ({ ...q, originalIdx: idx }))
          .filter(r => r.type === key);

        return {
          key,
          type: "preset",
          meta,
          count: matchingQuestions.length || REACTIONS.filter(r => r.type === key).length,
          questions: matchingQuestions,
          isCustom: false,
          label: meta.label,
        };
      }),
    ...(customQuestionCount > 0 ? [{
      key: "custom",
      type: "custom",
      meta: {
        label: "Custom Questions",
        icon: Sparkles,
        color: "#0d9488",
        bg: "#f0fdfa",
        border: "#99f6e4",
        description: "Your saved teacher-built and mixed challenges.",
        pattern: "Teacher Studio",
      },
      count: customQuestionCount,
      questions: questionsList
        .map((q, idx) => ({ ...q, originalIdx: idx }))
        .filter(q => q.isCustom || q.id?.startsWith?.("custom-") || q.type === "custom"),
      isCustom: true,
      label: "Custom Questions",
    }] : []),
  ];

  return (
    <aside className="h-full flex flex-col gap-2 overflow-hidden">

      {/* ── Header ─────────────────────────────────────────────────────── */}
      <div className="flex items-center gap-2 shrink-0">
        <div className="w-6 h-6 rounded-md bg-slate-100 dark:bg-slate-800 flex items-center justify-center">
          <BookOpen size={13} className="text-slate-500" />
        </div>
        <h2 className="text-xs font-bold text-slate-500 dark:text-slate-400">Reaction Types</h2>
      </div>

      {/* ── Staggered card list ─────────────────────────────────────────── */}
      <motion.div
        variants={listVariants}
        initial={false}
        animate="show"
        className="flex-1 min-h-0 flex flex-col gap-2 overflow-y-auto pr-0.5"
      >
        {cards.map(({ key, meta, count, isCustom, questions }) => {
          const Icon     = meta.icon;
          const isCategoryActive = isCustom
            ? questionsList[questionIndex]?.isCustom || questionsList[questionIndex]?.id?.startsWith?.("custom-")
            : currentType === key && !questionsList[questionIndex]?.isCustom;

          return (
            <div
              key={key}
              className={`group relative w-full rounded-md border overflow-hidden shadow-xs ${
                isDark ? "bg-slate-900 border-slate-800" : "bg-white border-slate-200"
              }`}
              style={{
                background:   isCategoryActive ? (isDark ? meta.color + "18" : meta.bg) : (isDark ? "#0f172a" : "#ffffff"),
                borderColor:  isCategoryActive ? meta.border : (isDark ? "#1e293b" : "#e2e8f0"),
                boxShadow:    isCategoryActive ? `0 2px 12px ${meta.color}15` : "none",
              }}
            >
              {/* Animated left-accent bar */}
              <AnimatePresence>
                {isCategoryActive && (
                  <motion.div
                    key="accent"
                    initial={{ scaleY: 0, opacity: 0 }}
                    animate={{ scaleY: 1, opacity: 1 }}
                    exit={{ scaleY: 0, opacity: 0 }}
                    transition={{ type: "spring", stiffness: 420, damping: 28 }}
                    style={{
                      originY: 0.5,
                      background: meta.color,
                      position: "absolute",
                      left: 0,
                      top: "10%",
                      bottom: "10%",
                      width: 3,
                      borderRadius: "0 2px 2px 0",
                    }}
                  />
                )}
              </AnimatePresence>

              {/* Card Header clickable button */}
              <button
                type="button"
                onClick={() => onSelectType(key)}
                className="w-full text-left p-3 pb-2 cursor-pointer focus:outline-none"
              >
                <div className="flex items-center justify-between mb-1">
                  <div className="flex items-center gap-2">
                    <motion.div
                      animate={{
                        background: isCategoryActive ? meta.color + "20" : (isDark ? "#1e293b" : "#f1f5f9"),
                        scale: isCategoryActive ? 1.08 : 1,
                      }}
                      transition={{ duration: 0.2 }}
                      className="w-6 h-6 rounded flex items-center justify-center"
                    >
                      <Icon size={12} style={{ color: isCategoryActive ? meta.color : "#94a3b8" }} />
                    </motion.div>
                    <span className="text-xs font-bold" style={{ color: isCategoryActive ? meta.color : (isDark ? "#f1f5f9" : "#1e293b") }}>
                      {meta.label}
                    </span>
                  </div>
                </div>

                <p className={`text-[11px] leading-relaxed mb-1.5 ${isDark ? "text-slate-400" : "text-slate-500"}`}>{meta.description}</p>

                <div className="flex items-center justify-between">
                  <motion.code
                    animate={{
                      background: isCategoryActive ? meta.color + "15" : (isDark ? "#1e293b" : "#f1f5f9"),
                      color:      isCategoryActive ? meta.color         : (isDark ? "#94a3b8" : "#64748b"),
                    }}
                    transition={{ duration: 0.2 }}
                    className="text-[11px] font-mono font-bold px-1.5 py-0.5 rounded"
                  >
                    {meta.pattern}
                  </motion.code>
                </div>
              </button>
            </div>
          );
        })}
      </motion.div>
    </aside>
  );
}
