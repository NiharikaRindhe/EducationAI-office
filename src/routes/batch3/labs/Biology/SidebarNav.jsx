import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronDown,
  ChevronRight,
  ChevronLeft,
  BookOpen,
  Search,
  PanelLeftClose,
  PanelLeftOpen,
  Layers
} from "lucide-react";
import { unitsForClass } from "../../../../data/biologyRegistry";
import { useLabClass } from "../../../../lib/labAccess";

export default function SidebarNav({
  activeTopicId,
  onSelectTopic,
  masteryScores = {},
  theme = "light"
}) {
  const labClass = useLabClass();
  const isDark = theme === "dark";
  const [isCollapsed, setIsCollapsed] = useState(() => window.innerWidth < 900); // a tablet held upright has no room for it
  const [expandedUnits, setExpandedUnits] = useState({
    unit1: true,
    unit2: true,
    unit3: true,
    unit4: true
  });
  const [searchQuery, setSearchQuery] = useState("");

  const toggleUnit = (unitId) => {
    setExpandedUnits((prev) => ({
      ...prev,
      [unitId]: !prev[unitId]
    }));
  };

  // ── COLLAPSED VERTICAL BAR VIEW ──────────────────────────────────────────────
  if (isCollapsed) {
    return (
      <aside
        className={`w-12 h-full border-r flex flex-col items-center py-3 select-none shrink-0 transition-colors z-10 ${
          isDark
            ? "border-slate-800 bg-slate-900/95 text-slate-200"
            : "border-slate-200 bg-white text-slate-700 shadow-xs"
        }`}
      >
        {/* Expand Button */}
        <button
          onClick={() => setIsCollapsed(false)}
          className={`w-8 h-8 rounded-xl flex items-center justify-center transition-all cursor-pointer border ${
            isDark
              ? "bg-slate-800/90 hover:bg-slate-700 text-emerald-400 border-slate-700 hover:scale-105"
              : "bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border-emerald-200 shadow-2xs hover:scale-105"
          }`}
          title="Expand Topics Sidebar"
        >
          <ChevronRight size={16} />
        </button>

        {/* Divider */}
        <div className={`w-6 h-px my-3 ${isDark ? "bg-slate-800" : "bg-slate-200"}`} />

        {/* Vertical Icon & Label */}
        <button
          onClick={() => setIsCollapsed(false)}
          className={`flex-1 flex flex-col items-center justify-center gap-4 group cursor-pointer w-full hover:bg-black/5 dark:hover:bg-white/5 py-4 transition-colors rounded-lg`}
          title="Click to expand topic list"
        >
          {/* <div className={`w-8 h-8 rounded-xl flex items-center justify-center transition-transform group-hover:scale-110 ${
            isDark ? "bg-emerald-500/10 text-emerald-400" : "bg-emerald-50 text-emerald-600"
          }`}>
            <BookOpen size={16} />
          </div> */}

          <span
            className="text-[11px] font-bold tracking-wider text-slate-400 group-hover:text-emerald-500 transition-colors"
            style={{ writingMode: "vertical-rl", transform: "rotate(180deg)" }}
          >
            Biology Topics
          </span>
        </button>
      </aside>
    );
  }

  // ── FULL EXPANDED SIDEBAR VIEW ──────────────────────────────────────────────
  return (
    <aside className={`w-64 xl:w-80 h-full border-r flex flex-col shrink-0 select-none overflow-hidden transition-colors ${
      isDark
        ? "border-slate-800 bg-slate-900/90 backdrop-blur-md text-slate-100"
        : "border-slate-200 bg-white shadow-xs text-slate-800"
    }`}>
      {/* Header */}
      <div className={`p-4 border-b transition-colors ${isDark ? "border-slate-800 bg-slate-950/40" : "border-slate-100 bg-slate-50/60"}`}>
        <div className="flex items-center justify-between gap-2 mb-3">
          <div className="flex items-center gap-2.5 min-w-0">
            {/* <div className={`w-9 h-9 rounded-xl border flex items-center justify-center shrink-0 ${
              isDark ? "bg-emerald-500/10 border-emerald-500/20 text-emerald-400" : "bg-emerald-50 border-emerald-200 text-emerald-700"
            }`}>
              <BookOpen className="w-5 h-5" />
            </div> */}
            <div className="min-w-0">
              <h2 className={`text-sm font-bold truncate ${isDark ? "text-slate-100" : "text-slate-900"}`}>
                Biology Hub
              </h2>
              <p className={`text-xs truncate ${isDark ? "text-slate-400" : "text-slate-500"}`}>Diagram & Spatial Recall</p>
            </div>
          </div>

          {/* Collapse Toggle Button */}
          <button
            onClick={() => setIsCollapsed(true)}
            className={`w-7 h-7 rounded-lg flex items-center justify-center transition-colors border cursor-pointer shrink-0 ${
              isDark
                ? "bg-slate-800/80 hover:bg-slate-700 text-slate-300 border-slate-700 hover:text-white"
                : "bg-slate-100 hover:bg-slate-200/80 text-slate-600 hover:text-slate-900 border-slate-200 shadow-2xs"
            }`}
            title="Collapse Sidebar"
          >
            <ChevronLeft size={15} />
          </button>
        </div>

        {/* Search Bar */}
        <div className="relative">
          <Search className="w-4 h-4 absolute left-3 top-2.5 text-slate-400" />
          <input
            type="text"
            placeholder="Search diagrams or topics..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className={`w-full border rounded-lg pl-9 pr-3 py-1.5 text-xs placeholder-slate-400 focus:outline-none transition-colors ${
              isDark
                ? "bg-slate-950/60 border-slate-800 text-slate-200 focus:border-emerald-500/50"
                : "bg-slate-50 border-slate-200 text-slate-800 focus:bg-white focus:border-emerald-500"
            }`}
          />
        </div>
      </div>

      {/* Navigation Accordion List */}
      <div className="flex-1 overflow-y-auto p-3 space-y-3 no-scrollbar">
        {unitsForClass(labClass).map((unit) => {
          const isExpanded = expandedUnits[unit.id] ?? true;
          const filteredTopics = unit.topics.filter(
            (topic) =>
              topic.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
              topic.components.some((c) =>
                c.label.toLowerCase().includes(searchQuery.toLowerCase())
              )
          );

          if (searchQuery && filteredTopics.length === 0) return null;

          return (
            <div
              key={unit.id}
              className={`rounded-xl border overflow-hidden transition-colors ${
                isDark ? "border-slate-800/80 bg-slate-950/30" : "border-slate-200/90 bg-white shadow-2xs"
              }`}
            >
              {/* Unit Header Button */}
              <button
                onClick={() => toggleUnit(unit.id)}
                className={`w-full px-3 py-2.5 flex items-center justify-between transition-colors text-left group cursor-pointer ${
                  isDark ? "bg-slate-900/60 hover:bg-slate-800/50" : "bg-slate-50/70 hover:bg-slate-100/70"
                }`}
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className={`w-6 h-6 rounded-md flex items-center justify-center transition-colors ${
                    isDark ? "bg-slate-800 text-slate-400 group-hover:text-emerald-400" : "bg-slate-200 text-slate-600 group-hover:text-emerald-700"
                  }`}>
                    {isExpanded ? (
                      <ChevronDown className="w-4 h-4" />
                    ) : (
                      <ChevronRight className="w-4 h-4" />
                    )}
                  </div>
                  <div className="min-w-0">
                    <span className={`text-xs font-bold truncate ${isDark ? "text-slate-200" : "text-slate-800"}`}>
                      {unit.title}
                    </span>
                  </div>
                </div>
              </button>

              {/* Topics List */}
              <AnimatePresence initial={false}>
                {isExpanded && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className={`p-1.5 space-y-1 ${isDark ? "bg-slate-950/20" : "bg-slate-50/40"}`}
                  >
                    {filteredTopics.map((topic) => {
                      const isActive = activeTopicId === topic.id;
                      const mastery = masteryScores[topic.id] || 0;
                      const isMastered = mastery >= 80;

                      return (
                        <button
                          key={topic.id}
                          onClick={() => onSelectTopic(topic.id)}
                          className={`w-full p-2 rounded-lg flex items-center justify-between text-left text-xs transition-all cursor-pointer ${
                            isActive
                              ? isDark
                                ? "bg-emerald-500/15 border border-emerald-500/40 text-emerald-300 font-semibold shadow-sm shadow-emerald-500/10"
                                : "bg-emerald-50 border border-emerald-300 text-emerald-800 font-bold shadow-2xs"
                              : isDark
                                ? "hover:bg-slate-800/60 text-slate-300 hover:text-slate-100 border border-transparent"
                                : "hover:bg-slate-100/70 text-slate-600 hover:text-slate-900 border border-transparent"
                          }`}
                        >
                          <div className="flex items-center gap-2 min-w-0">
                            <div
                              className={`w-2 h-2 rounded-full shrink-0 ${
                                isActive
                                  ? isDark ? "bg-emerald-400 shadow-sm shadow-emerald-400" : "bg-emerald-600 shadow-xs"
                                  : isDark ? "bg-slate-600" : "bg-slate-300"
                              }`}
                            />
                            <span className="truncate">{topic.title}</span>
                          </div>
                        </button>
                      );
                    })}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </aside>
  );
}
