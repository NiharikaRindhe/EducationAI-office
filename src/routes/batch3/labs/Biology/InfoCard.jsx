import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Sparkles,
  Award,
  BookOpen,
  Zap,
  X,
  ChevronLeft,
  ChevronRight,
  FileText
} from "lucide-react";

export default function InfoCard({
  component,
  onClose,
  topicTitle,
  currentTopic,
  allComponents = [],
  onSelectComponent,
  theme
}) {
  const currentTheme = theme || (typeof window !== "undefined" ? localStorage.getItem("bio_theme") || "light" : "light");
  const isDark = currentTheme === "dark";

  // Tab State: "overview" | "function" | "exam"
  const [activeTab, setActiveTab] = useState("overview");

  // Stepper targets
  const currentIndex = allComponents.findIndex((c) => c.id === component?.id);
  const totalCount = allComponents.length;
  const prevComponent = currentIndex > 0 ? allComponents[currentIndex - 1] : null;
  const nextComponent = currentIndex < totalCount - 1 ? allComponents[currentIndex + 1] : null;

  if (!component) return null;

  return (
    <AnimatePresence>
      <motion.aside
        initial={{ opacity: 0, x: 80 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: 80 }}
        transition={{ type: "spring", damping: 26, stiffness: 280 }}
        className={`w-full sm:w-[320px] md:w-[340px] h-full border-l flex flex-col shrink-0 overflow-hidden shadow-2xl z-20 transition-colors duration-200 ${
          isDark
            ? "border-slate-800 bg-slate-900 text-slate-100"
            : "border-slate-200 bg-white text-slate-800"
        }`}
      >
        {/* ── TOP HEADER WITH STEPPER & AUDIO ───────────────────────────────────────── */}
        <div className={`px-3 py-2.5 border-b flex items-center justify-between shrink-0 transition-colors ${
          isDark ? "border-slate-800 bg-slate-950/60" : "border-slate-100 bg-slate-50/70"
        }`}>
          {/* Stepper Navigator */}
          <div className="flex items-center gap-1.5">
            {totalCount > 0 && (
              <>
                <button
                  disabled={!prevComponent}
                  onClick={() => prevComponent && onSelectComponent && onSelectComponent(prevComponent)}
                  className={`w-6 h-6 rounded-lg flex items-center justify-center transition-colors border cursor-pointer ${
                    prevComponent
                      ? isDark
                        ? "bg-slate-800 hover:bg-slate-700 text-slate-200 border-slate-700"
                        : "bg-white hover:bg-slate-100 text-slate-700 border-slate-200 shadow-2xs"
                      : "opacity-30 cursor-not-allowed border-transparent text-slate-400"
                  }`}
                  title="Previous Structure"
                >
                  <ChevronLeft size={13} />
                </button>

                <span className={`px-2 py-0.5 rounded-md text-[10px] font-mono tabular-nums font-semibold border ${
                  isDark ? "bg-slate-900 text-slate-300 border-slate-800" : "bg-white text-slate-700 border-slate-200"
                }`}>
                  {currentIndex >= 0 ? currentIndex + 1 : 1} / {totalCount}
                </span>

                <button
                  disabled={!nextComponent}
                  onClick={() => nextComponent && onSelectComponent && onSelectComponent(nextComponent)}
                  className={`w-6 h-6 rounded-lg flex items-center justify-center transition-colors border cursor-pointer ${
                    nextComponent
                      ? isDark
                        ? "bg-slate-800 hover:bg-slate-700 text-slate-200 border-slate-700"
                        : "bg-white hover:bg-slate-100 text-slate-700 border-slate-200 shadow-2xs"
                      : "opacity-30 cursor-not-allowed border-transparent text-slate-400"
                  }`}
                  title="Next Structure"
                >
                  <ChevronRight size={13} />
                </button>
              </>
            )}
          </div>

          {/* Right Controls: Close */}
          {onClose && (
            <button
              onClick={onClose}
              className={`w-6 h-6 rounded-lg flex items-center justify-center transition-colors border cursor-pointer ${
                isDark
                  ? "hover:bg-slate-800 text-slate-400 hover:text-slate-100 border-slate-800"
                  : "hover:bg-slate-200 text-slate-500 hover:text-slate-900 border-slate-200 bg-white"
              }`}
              title="Close Drawer"
            >
              <X size={13} />
            </button>
          )}
        </div>

        {/* ── HERO BANNER: STRUCTURE NAME & METADATA ────────────────────────────────── */}
        <div className={`p-4 border-b transition-colors relative overflow-hidden ${
          isDark
            ? "bg-gradient-to-b from-slate-900 via-slate-900/90 to-slate-950 border-slate-800"
            : "bg-gradient-to-b from-slate-50/90 via-white to-white border-slate-200"
        }`}>
          <div className="flex items-start justify-between gap-2">
            <div className="space-y-1">
                  {/* {currentTopic?.grade && (
                    <div className="flex items-center gap-2">
                      <span className={`text-[9px] font-mono px-1.5 py-0.5 rounded-full border ${
                        isDark ? "bg-slate-800 text-slate-400 border-slate-700" : "bg-slate-100 text-slate-600 border-slate-200"
                      }`}>
                        {currentTopic.grade}
                      </span>
                    </div>
                  )} */}

              <h2 className={`font-display text-lg font-bold tracking-tight leading-snug ${
                isDark ? "text-slate-100" : "text-slate-900"
              }`}>
                {component.label}
              </h2>
            </div>
          </div>

          {/* Chapter / Topic Reference Strip */}
          {currentTopic?.ncertChapter && (
            <div className={`mt-2.5 px-2.5 py-1 rounded-lg border flex items-center gap-1.5 text-[11px] transition-colors ${
              isDark ? "bg-slate-950/60 border-slate-800/80 text-slate-400" : "bg-slate-50 border-slate-200 text-slate-600"
            }`}>
              <FileText size={12} className="text-teal-500 shrink-0" />
              <span className="truncate">
                <strong className={isDark ? "text-slate-200" : "text-slate-800"}>Ch: </strong>
                {currentTopic.ncertChapter}
              </span>
            </div>
          )}
        </div>

        {/* ── SEGMENTED NAVIGATION TABS ─────────────────────────────────────────────── */}
        <div className={`px-3 pt-2 pb-0.5 border-b flex gap-1 shrink-0 overflow-x-auto no-scrollbar ${
          isDark ? "border-slate-800/80 bg-slate-900" : "border-slate-100 bg-white"
        }`}>
          <button
            onClick={() => setActiveTab("overview")}
            className={`flex items-center gap-1 pb-2 px-1.5 text-[11px] font-bold border-b-2 whitespace-nowrap transition-all cursor-pointer ${
              activeTab === "overview"
                ? "border-teal-500 text-teal-600 dark:text-teal-400"
                : isDark ? "border-transparent text-slate-400 hover:text-slate-200" : "border-transparent text-slate-500 hover:text-slate-800"
            }`}
          >
            <BookOpen size={12} />
            <span>Definition</span>
          </button>

          <button
            onClick={() => setActiveTab("function")}
            className={`flex items-center gap-1 pb-2 px-1.5 text-[11px] font-bold border-b-2 whitespace-nowrap transition-all cursor-pointer ${
              activeTab === "function"
                ? "border-emerald-500 text-emerald-600 dark:text-emerald-400"
                : isDark ? "border-transparent text-slate-400 hover:text-slate-200" : "border-transparent text-slate-500 hover:text-slate-800"
            }`}
          >
            <Zap size={12} />
            <span>Functions</span>
          </button>

          <button
            onClick={() => setActiveTab("exam")}
            className={`flex items-center gap-1 pb-2 px-1.5 text-[11px] font-bold border-b-2 whitespace-nowrap transition-all cursor-pointer ${
              activeTab === "exam"
                ? "border-amber-500 text-amber-600 dark:text-amber-400"
                : isDark ? "border-transparent text-slate-400 hover:text-slate-200" : "border-transparent text-slate-500 hover:text-slate-800"
            }`}
          >
            <Award size={12} />
            <span>Exam Tip</span>
          </button>
        </div>

        {/* ── TAB CONTENT DISPLAY AREA ─────────────────────────────────────────────── */}
        <div className="flex-1 overflow-y-auto p-3.5 space-y-3 no-scrollbar">
          <AnimatePresence mode="wait">
            
            {/* 1. OVERVIEW & DEFINITION TAB */}
            {activeTab === "overview" && (
              <motion.div
                key="overview"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.15 }}
                className="space-y-4"
              >
                {/* Official NCERT Definition Box */}
                <div className={`p-4 rounded-2xl border transition-colors relative overflow-hidden ${
                  isDark
                    ? "bg-slate-950/70 border-sky-500/20 text-slate-200"
                    : "bg-sky-50/70 border-sky-200/90 text-slate-800 shadow-2xs"
                }`}>
                  <div className="flex items-center gap-2 mb-2">
                    <div className={`w-7 h-7 rounded-lg flex items-center justify-center border ${
                      isDark ? "bg-sky-500/15 border-sky-500/30 text-sky-400" : "bg-sky-100 border-sky-200 text-sky-700"
                    }`}>
                      <BookOpen size={14} />
                    </div>
                    <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-sky-700 dark:text-sky-300">
                      NCERT Textbook Definition
                    </span>
                  </div>

                  <p className={`text-sm leading-relaxed ${isDark ? "text-slate-200" : "text-slate-700"}`}>
                    {component.ncertDefinition || "Official NCERT definition available in core syllabus."}
                  </p>
                </div>

                {/* Quick Insight / Summary Box */}
                <div className={`p-4 rounded-2xl border transition-colors ${
                  isDark
                    ? "bg-slate-950/50 border-slate-800 text-slate-300"
                    : "bg-slate-50 border-slate-200 text-slate-700 shadow-2xs"
                }`}>
                  <div className="flex items-center gap-2 mb-1.5 text-xs font-bold text-teal-600 dark:text-teal-400">
                    <Sparkles size={14} />
                    <span>Key Anatomy Highlight</span>
                  </div>
                  <p className="text-xs leading-relaxed opacity-90">
                    Located at specific coordinates in the {topicTitle || "specimen"}, serving an essential biological function in cellular respiration, support, or genetic transmission.
                  </p>
                </div>
              </motion.div>
            )}

            {/* 2. BIOLOGICAL FUNCTIONS TAB */}
            {activeTab === "function" && (
              <motion.div
                key="function"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.15 }}
                className="space-y-4"
              >
                <div className={`p-4 rounded-2xl border transition-colors relative overflow-hidden ${
                  isDark
                    ? "bg-slate-950/70 border-emerald-500/20 text-slate-200"
                    : "bg-emerald-50/70 border-emerald-200/90 text-slate-800 shadow-2xs"
                }`}>
                  <div className="flex items-center gap-2 mb-2">
                    <div className={`w-7 h-7 rounded-lg flex items-center justify-center border ${
                      isDark ? "bg-emerald-500/15 border-emerald-500/30 text-emerald-400" : "bg-emerald-100 border-emerald-200 text-emerald-700"
                    }`}>
                      <Zap size={14} />
                    </div>
                    <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-emerald-700 dark:text-emerald-300">
                      {component.detailedExplanation ? "Detailed Biological Mechanism" : "Core Physiological Role"}
                    </span>
                  </div>

                  <p className={`text-sm leading-relaxed ${isDark ? "text-slate-200" : "text-slate-700"}`}>
                    {component.detailedExplanation || component.keyFunction || "Performs vital functions supporting biological homeostasis."}
                  </p>
                </div>
              </motion.div>
            )}

            {/* 3. EXAM TIP TAB */}
            {activeTab === "exam" && (
              <motion.div
                key="exam"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.15 }}
                className="space-y-4"
              >
                <div className={`p-4 rounded-2xl border transition-colors relative overflow-hidden ${
                  isDark
                    ? "bg-amber-950/20 border-amber-500/30 text-amber-100"
                    : "bg-amber-50/80 border-amber-200/90 text-amber-900 shadow-2xs"
                }`}>
                  <div className="flex items-center gap-2 mb-2">
                    <div className={`w-7 h-7 rounded-lg flex items-center justify-center border ${
                      isDark ? "bg-amber-500/20 border-amber-500/40 text-amber-300" : "bg-amber-100 border-amber-300 text-amber-800"
                    }`}>
                      <Award size={14} />
                    </div>
                    <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-amber-800 dark:text-amber-300">
                      High-Yield Exam Focus
                    </span>
                  </div>

                  <p className={`text-sm leading-relaxed italic ${isDark ? "text-amber-100/90" : "text-amber-900"}`}>
                    "{component.examTip || "Practice drawing and labeling this exact structure as it frequently carries 1-2 marks in diagram questions."}"
                  </p>
                </div>
              </motion.div>
            )}

          </AnimatePresence>
        </div>
      </motion.aside>
    </AnimatePresence>
  );
}
