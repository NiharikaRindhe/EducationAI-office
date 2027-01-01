import React, { useState, useEffect, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  BookOpen,
  Brain,
  Sparkles,
  Trophy,
  RotateCcw,
  CheckCircle2,
  HelpCircle,
  BarChart3,
  Award,
  Sun,
  Moon
} from "lucide-react";
import SidebarNav from "./SidebarNav";
import DiagramViewer from "./DiagramViewer";
import InfoCard from "./InfoCard";
import { getTopicById, firstTopicIdForClass } from "../../../../data/biologyRegistry";
import { useLabClass, useLabsBase } from "../../../../lib/labAccess";

export default function BiologyModule() {
  const navigate = useNavigate();

  // State
  const labClass = useLabClass();
  const labsBase = useLabsBase();
  // Upstream opened on the Class 9 animal cell; each class opens on its own first diagram.
  const [activeTopicId, setActiveTopicId] = useState(() => firstTopicIdForClass(labClass));
  const [mode, setMode] = useState("study"); // "study" | "test"
  const [selectedComponent, setSelectedComponent] = useState(null);

  // Theme State: "light" (default per user request) or "dark"
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem("bio_theme") || "light";
    } catch {
      return "light";
    }
  });

  const toggleTheme = () => {
    setTheme(prev => {
      const next = prev === "light" ? "dark" : "light";
      try { localStorage.setItem("bio_theme", next); } catch { /* ignore */ }
      return next;
    });
  };

  const isDark = theme === "dark";

  // Test Mode State
  const [testState, setTestState] = useState({
    targetComponent: null,
    remainingComponentIds: [],
    solvedIds: [],
    score: 0,
    totalQuestions: 0,
    correctCount: 0,
    testCompleted: false,
    attemptsCount: 0
  });

  // Topic Mastery Scores: { [topicId]: scorePercentage }
  const [masteryScores, setMasteryScores] = useState(() => {
    try {
      const saved = localStorage.getItem("ncert_bio_mastery");
      return saved ? JSON.parse(saved) : {};
    } catch (e) {
      return {};
    }
  });

  // Custom asset overrides uploaded locally
  const [customAssets, setCustomAssets] = useState({});

  const currentTopic = getTopicById(activeTopicId, labClass);

  // Initialize or reset when activeTopicId or mode changes
  useEffect(() => {
    if (!currentTopic) return;

    // Set first component as selected by default in Study Mode
    if (currentTopic.components && currentTopic.components.length > 0) {
      setSelectedComponent(currentTopic.components[0]);
    } else {
      setSelectedComponent(null);
    }

    // Reset Test Mode when switching topics or modes
    if (mode === "test") {
      startTestMode(currentTopic);
    }
  }, [activeTopicId, mode]);

  const startTestMode = (topicObj) => {
    const topic = topicObj || currentTopic;
    if (!topic || !topic.components || topic.components.length === 0) return;

    const shuffled = [...topic.components].sort(() => 0.5 - Math.random());
    setTestState({
      targetComponent: shuffled[0],
      remainingComponentIds: shuffled.slice(1).map((c) => c.id),
      solvedIds: [],
      score: 0,
      totalQuestions: topic.components.length,
      correctCount: 0,
      testCompleted: false,
      attemptsCount: 0
    });
    setSelectedComponent(null);
  };

  const handleAnswerSubmit = (clickedCompId, isCorrect) => {
    if (mode !== "test" || testState.testCompleted) return;

    setTestState((prev) => {
      const newAttempts = prev.attemptsCount + 1;
      let newScore = isCorrect ? prev.score + 100 : prev.score;
      let newCorrect = isCorrect ? prev.correctCount + 1 : prev.correctCount;

      if (isCorrect && prev.remainingComponentIds.length > 0) {
        const nextId = prev.remainingComponentIds[0];
        const nextComp = currentTopic?.components.find(
          (c) => c.id === nextId
        );
        return {
          ...prev,
          targetComponent: nextComp,
          remainingComponentIds: prev.remainingComponentIds.slice(1),
          solvedIds: [...(prev.solvedIds || []), prev.targetComponent.id],
          score: newScore,
          correctCount: newCorrect,
          attemptsCount: newAttempts
        };
      }

      if (isCorrect && prev.remainingComponentIds.length === 0) {
        const finalAccuracy = Math.round(
          (newCorrect / prev.totalQuestions) * 100
        );

        setMasteryScores((oldScores) => {
          const updated = {
            ...oldScores,
            [activeTopicId]: Math.max(oldScores[activeTopicId] || 0, finalAccuracy)
          };
          try {
            localStorage.setItem("ncert_bio_mastery", JSON.stringify(updated));
          } catch (e) {
            console.error("Failed to save bio mastery:", e);
          }
          return updated;
        });

        return {
          ...prev,
          score: newScore,
          correctCount: newCorrect,
          solvedIds: [...(prev.solvedIds || []), prev.targetComponent.id],
          testCompleted: true,
          attemptsCount: newAttempts
        };
      }

      return { ...prev, attemptsCount: newAttempts };
    });
  };

  return (
    <div
      className={`lab-embed relative flex-1 min-h-0 w-full h-full flex flex-col font-sans overflow-hidden select-none transition-colors duration-200 ${
        isDark ? "bg-slate-950 text-slate-100" : "bg-[#f8fafc] text-slate-800"
      }`}
      data-batch="3"
    >
      {/* ── TOP NAVIGATION BAR ────────────────────────────────────────────────────────── */}
      <header className={`h-16 border-b px-4 flex items-center justify-between shrink-0 z-30 transition-colors ${
        isDark
          ? "border-slate-800 bg-slate-900/90 backdrop-blur-xl"
          : "border-slate-200 bg-white/95 backdrop-blur-md shadow-xs"
      }`}>
        {/* Left branding & Back */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate(labsBase)}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors border cursor-pointer ${
              isDark
                ? "bg-slate-800/80 hover:bg-slate-700 text-slate-300 border-slate-700/60"
                : "bg-slate-50 hover:bg-slate-100 text-slate-700 border-slate-200 shadow-2xs"
            }`}
          >
            <ArrowLeft className="w-4 h-4" /> Back
          </button>

          <div className={`h-6 w-px ${isDark ? "bg-slate-800" : "bg-slate-200"}`} />

          <div className="flex items-center gap-2.5">
            {/* <div className={`w-9 h-9 rounded-xl border flex items-center justify-center ${
              isDark
                ? "bg-emerald-500/15 border-emerald-500/30 text-emerald-400"
                : "bg-emerald-50 border-emerald-200 text-emerald-700"
            }`}>
              <BookOpen className="w-4.5 h-4.5" />
            </div> */}
            <div>
              {/* <div className="flex items-center gap-2">
                <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-teal-600 dark:text-teal-400">
                  Class 9–10 Biology
                </span>
                <span className={`px-2 py-0.5 rounded-full text-[11px] font-mono border ${
                  isDark
                    ? "bg-emerald-500/15 text-emerald-300 border-emerald-500/30"
                    : "bg-emerald-50 text-emerald-700 border-emerald-200"
                }`}>
                  {currentTopic?.grade}
                </span>
              </div> */}
              <h1 className={`font-display text-lg font-bold tracking-tight leading-tight ${
                isDark ? "text-slate-100" : "text-slate-900"
              }`}>
                {currentTopic?.title || "NCERT Biology Diagram Hub"}
              </h1>
            </div>
          </div>
        </div>

        {/* Center Mode Switcher */}
        <div className={`flex items-center p-1 rounded-xl border ${
          isDark ? "bg-slate-950 border-slate-800" : "bg-slate-100 border-slate-200"
        }`}>
          <button
            onClick={() => setMode("study")}
            className={`flex items-center gap-2 px-4 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
              mode === "study"
                ? "bg-gradient-to-r from-emerald-600 to-teal-500 text-white shadow-xs"
                : isDark ? "text-slate-400 hover:text-slate-200" : "text-slate-600 hover:text-slate-900"
            }`}
          >
            {/* <Sparkles className="w-3.5 h-3.5" /> */}
            Study Mode
          </button>
          <button
            onClick={() => setMode("test")}
            className={`flex items-center gap-2 px-4 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
              mode === "test"
                ? "bg-amber-500 text-slate-950 shadow-xs"
                : isDark ? "text-slate-400 hover:text-slate-200" : "text-slate-600 hover:text-slate-900"
            }`}
          >
            {/* <Brain className="w-3.5 h-3.5" /> */}
            Test Mode
          </button>
        </div>

        {/* Right: Theme Toggle Button */}
        <div className="flex items-center gap-2">
          <button
            onClick={toggleTheme}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all cursor-pointer shadow-xs ${
              isDark
                ? "bg-slate-800 hover:bg-slate-700 border-slate-700 text-slate-200"
                : "bg-white hover:bg-slate-50 border-slate-200 text-slate-700"
            }`}
            title={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
          >
            {isDark ? (
              <>
                <Sun size={13} className="text-amber-400" />
                <span>Light</span>
              </>
            ) : (
              <>
                <Moon size={13} className="text-violet-600" />
                <span>Dark</span>
              </>
            )}
          </button>
        </div>
      </header>

      {/* ── MAIN WORKSPACE CONTENT ─────────────────────────────────────────────────── */}
      <div className="bio-work flex-1 flex overflow-hidden min-w-0 relative">
        {/* Navigation Sidebar */}
        <SidebarNav
          activeTopicId={activeTopicId}
          onSelectTopic={(id) => setActiveTopicId(id)}
          masteryScores={masteryScores}
          theme={theme}
        />

        {/* Interactive Diagram Viewer Canvas */}
        <main className="flex-1 min-w-0 relative overflow-hidden flex flex-col bg-white">
          <DiagramViewer
            topic={currentTopic}
            mode={mode}
            selectedComponent={selectedComponent}
            onSelectComponent={(comp) => setSelectedComponent(comp)}
            targetComponent={testState.targetComponent}
            onAnswerSubmit={handleAnswerSubmit}
            customAssetUrl={customAssets[activeTopicId]}
            solvedIds={testState.solvedIds || []}
            testState={testState}
            onRestart={() => startTestMode(currentTopic)}
            onStudy={() => setMode("study")}
            theme={theme}
          />
        </main>

        {/* Right InfoCard Drawer (Active in Study Mode) */}
        {mode === "study" && selectedComponent && (
          <InfoCard
            component={selectedComponent}
            topicTitle={currentTopic?.title}
            currentTopic={currentTopic}
            allComponents={currentTopic?.components || []}
            onSelectComponent={(comp) => setSelectedComponent(comp)}
            onClose={() => setSelectedComponent(null)}
            theme={theme}
          />
        )}
      </div>
    </div>
  );
}
