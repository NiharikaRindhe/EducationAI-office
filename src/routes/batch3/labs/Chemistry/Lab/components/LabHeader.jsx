import { useState, useRef, useEffect, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft, FlaskConical, Sun, Moon,
  ChevronDown, Search, X, Atom
} from "lucide-react";

export default function LabHeader({
  navigate,
  questionIndex,
  totalQuestions,
  score,
  theme = "light",
  toggleTheme,
  questionsList = [],
  customQuestions = [],
  onSelectQuestion,
}) {
  const isDark = theme === "dark";
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const dropdownRef = useRef(null);

  const currentQ = questionsList[questionIndex] || {};
  const isCurrentCustom = currentQ.isCustom || currentQ.id?.startsWith?.("custom-");

  // Close on outside click
  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdownOpen(false);
      }
    }
    if (dropdownOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [dropdownOpen]);

  const filteredQuestions = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    return questionsList.map((item, idx) => ({ ...item, listIdx: idx })).filter(item => {
      if (!q) return true;
      const prompt = item.question || "";
      const formula = item.equation?.balanced || "";
      const type = item.type || "";
      const reactants = (item.correctReactants || []).join(" ");
      return (
        prompt.toLowerCase().includes(q) ||
        formula.toLowerCase().includes(q) ||
        type.toLowerCase().includes(q) ||
        reactants.toLowerCase().includes(q)
      );
    });
  }, [questionsList, searchQuery]);

  const customItems = filteredQuestions.filter(q => q.isCustom || q.id?.startsWith?.("custom-"));
  const standardItems = filteredQuestions.filter(q => !q.isCustom && !q.id?.startsWith?.("custom-"));

  return (
    <motion.header
      initial={{ opacity: 0, y: -16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: "easeOut" }}
      className={`shrink-0 z-40 border-b shadow-xs ${
        isDark ? "bg-slate-900 border-slate-800 text-slate-100" : "bg-white border-slate-200 text-slate-900"
      }`}
    >
      <div className="px-4 py-3 flex items-center justify-between gap-3">
        {/* Left — back + brand */}
        <div className="flex items-center gap-3">
          <motion.button
            whileHover={{ x: -2 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => navigate("/batch3/labs")}
            className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border text-xs font-semibold cursor-pointer ${
              isDark
                ? "border-slate-700 bg-slate-800 text-slate-300 hover:text-white hover:bg-slate-700"
                : "border-slate-200 bg-slate-50 text-slate-600 hover:text-slate-900"
            }`}
          >
            <ArrowLeft size={13} /> Back
          </motion.button>

          <div className={`h-5 w-px shrink-0 ${isDark ? "bg-slate-800" : "bg-slate-200"}`} />

          <div className="flex items-center gap-2.5">
            <div className={`w-9 h-9 rounded-md flex items-center justify-center shrink-0 border ${
              isDark
                ? "bg-slate-800 border-slate-700 text-sky-400"
                : "bg-slate-100 border-slate-200 text-sky-700"
            }`}>
              <FlaskConical size={18} />
            </div>
            <div>
              <div className="flex items-center gap-2">
              </div>
              <h1 className={`font-display text-sm font-bold tracking-tight leading-tight ${
                isDark ? "text-slate-100" : "text-slate-900"
              }`}>
                Virtual Chemistry Lab
              </h1>
            </div>
          </div>
        </div>

        {/* Center — Interactive Question Selector Dropdown */}
        <div className="relative" ref={dropdownRef}>
          <motion.button
            whileHover={{ scale: 1.01 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => setDropdownOpen(prev => !prev)}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-md border text-xs font-semibold cursor-pointer shadow-xs ${
              dropdownOpen
                ? isDark
                  ? "bg-slate-800 border-slate-700 text-white"
                  : "bg-white border-slate-300 text-slate-900"
                : isDark
                  ? "bg-slate-800/90 border-slate-700 hover:border-slate-600 text-slate-200"
                  : "bg-slate-50 border-slate-200 hover:border-slate-300 text-slate-800"
            }`}
          >
            <div className="flex items-center gap-1.5">
              <span>Questions</span>
              {isCurrentCustom && (
                <span className="text-[10px] text-slate-400 font-normal">
                  (Custom)
                </span>
              )}
            </div>
            <ChevronDown size={13} className={`text-slate-400 transition-transform duration-200 ${dropdownOpen ? "rotate-180" : ""}`} />
          </motion.button>

          {/* Question Dropdown Menu */}
          <AnimatePresence>
            {dropdownOpen && (
              <motion.div
                initial={{ opacity: 0, y: 6, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 4, scale: 0.98 }}
                transition={{ duration: 0.14 }}
                className={`absolute left-1/2 -translate-x-1/2 top-full mt-2 w-80 sm:w-96 rounded-md border shadow-lg p-3 z-50 overflow-hidden ${
                  isDark ? "bg-slate-900 border-slate-800 text-slate-100" : "bg-white border-slate-200/80 text-slate-800"
                }`}
              >
                {/* Search in Dropdown */}
                <div className="relative mb-2.5">
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={e => setSearchQuery(e.target.value)}
                    placeholder="Search question prompt or formula..."
                    className={`w-full px-3 py-1.5 text-xs rounded-md border focus:outline-none ${
                      isDark
                        ? "bg-slate-950 border-slate-800 text-white placeholder:text-slate-500 focus:border-slate-700"
                        : "bg-slate-50/70 border-slate-200 text-slate-900 placeholder:text-slate-400 focus:border-slate-300"
                    }`}
                  />
                  {searchQuery && (
                    <button
                      onClick={() => setSearchQuery("")}
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer"
                    >
                      <X size={12} />
                    </button>
                  )}
                </div>

                {/* Question List */}
                <div className="max-h-72 overflow-y-auto space-y-3 pr-1">
                  {/* Custom Questions Section */}
                  {customItems.length > 0 && (
                    <div>
                      <div className="px-1 mb-1.5">
                        <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                          Teacher Custom Questions ({customItems.length})
                        </span>
                      </div>
                      <div className="space-y-1">
                        {customItems.map((q) => {
                          const isSelected = questionIndex === q.listIdx;
                          return (
                            <button
                              key={q.id || q.listIdx}
                              onClick={() => {
                                if (onSelectQuestion) onSelectQuestion(q.listIdx);
                                setDropdownOpen(false);
                              }}
                              className={`w-full p-2 rounded-md text-left border flex items-center justify-between gap-2 cursor-pointer transition-colors ${
                                isSelected
                                  ? isDark
                                    ? "bg-slate-800/80 border-slate-700 text-white"
                                    : "bg-slate-100/90 border-slate-300/80 text-slate-900"
                                  : isDark
                                    ? "bg-slate-950/60 border-slate-800/70 hover:border-slate-700 text-slate-300"
                                    : "bg-slate-50/60 border-slate-100 hover:border-slate-200 text-slate-700 hover:bg-slate-100/60"
                              }`}
                            >
                              <div className="min-w-0 flex-1">
                                <div className="flex items-center gap-1.5 mb-0.5 text-[11px]">
                                  <span className="text-slate-500 dark:text-slate-400">
                                    {q.type?.replace(/_/g, " ")}
                                  </span>
                                </div>
                                <p className="text-xs font-medium truncate">
                                  {q.question || "Custom Reaction Challenge"}
                                </p>
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {/* Standard Questions Section */}
                  {standardItems.length > 0 && (
                    <div>
                      <div className="px-1 mb-1.5">
                        <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                          Standard Curriculum Questions ({standardItems.length})
                        </span>
                      </div>
                      <div className="space-y-1">
                        {standardItems.map((q) => {
                          const isSelected = questionIndex === q.listIdx;
                          return (
                            <button
                              key={q.id || q.listIdx}
                              onClick={() => {
                                if (onSelectQuestion) onSelectQuestion(q.listIdx);
                                setDropdownOpen(false);
                              }}
                              className={`w-full p-2 rounded-md text-left border flex items-center justify-between gap-2 cursor-pointer transition-colors ${
                                isSelected
                                  ? isDark
                                    ? "bg-slate-800/80 border-slate-700 text-white"
                                    : "bg-slate-100/90 border-slate-300/80 text-slate-900"
                                  : isDark
                                    ? "bg-slate-950/60 border-slate-800/70 hover:border-slate-700 text-slate-300"
                                    : "bg-white border-slate-100 hover:border-slate-200 text-slate-700 hover:bg-slate-50"
                              }`}
                            >
                              <div className="min-w-0 flex-1">
                                <div className="flex items-center gap-1.5 mb-0.5 text-[11px]">
                                  <span className={`font-semibold ${isSelected ? "text-slate-900 dark:text-slate-100" : "text-slate-500 dark:text-slate-400"}`}>
                                    {q.type?.replace(/_/g, " ")}
                                  </span>
                                </div>
                                <p className="text-xs font-medium truncate">
                                  {q.question}
                                </p>
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {filteredQuestions.length === 0 && (
                    <div className="py-6 text-center text-xs text-slate-400">
                      No questions match "{searchQuery}"
                    </div>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Right — Theme Toggle + Teacher Mode button */}
        <div className="flex items-center gap-2">
          {toggleTheme && (
            <button
              onClick={toggleTheme}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold border cursor-pointer shadow-xs ${
                isDark
                  ? "bg-slate-800 hover:bg-slate-700 border-slate-700 text-slate-200"
                  : "bg-white hover:bg-slate-50 border-slate-200 text-slate-700"
              }`}
              title={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
            >
              {isDark ? (
                <>
                  <Sun size={13} className="text-amber-400" />
                  
                </>
              ) : (
                <>
                  <Moon size={13} className="text-slate-600" />
                  
                </>
              )}
            </button>
          )}

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.96 }}
            onClick={() => navigate("/batch3/labs/chemistry/periodic-table")}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold border shadow-xs cursor-pointer ${
              isDark
                ? "bg-slate-800 hover:bg-slate-700 text-slate-200 border-slate-700"
                : "text-slate-700 bg-slate-50 hover:bg-slate-100 border-slate-200"
            }`}
            title="Open 118-Element Interactive Periodic Table"
          >
            <Atom size={14} className="text-sky-500" /> Periodic Table
          </motion.button>

          {/* Upstream's "Question Studio" button opened TeacherQuestionBuilder.
              Dropped here: this header renders in the student lab, so the button
              handed every student an unauthenticated authoring tool for their own
              question set. The builder is still in the tree, unrouted — see the
              note above the lab routes in App.tsx. */}
        </div>
      </div>
    </motion.header>
  );
}
