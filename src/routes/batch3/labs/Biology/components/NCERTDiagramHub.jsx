import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  Sparkles,
  Brain,
  Trophy,
  RotateCcw,
  BookOpen,
  ArrowLeft,
  Sun,
  Moon,
} from "lucide-react";
import SidebarNav from "../SidebarNav";
import DiagramViewer from "../DiagramViewer";
import InfoCard from "../InfoCard";
import { getTopicById, firstTopicIdForClass } from "../../../../../data/biologyRegistry";
import { useLabClass, useLabsBase } from "../../../../../lib/labAccess";
import { CLR } from "../constants/bioConstants";

// ─── Compact Mode Toggle Pill ──────────────────────────────────────────────────
function ModeToggle({ mode, onStudy, onTest, theme = "light" }) {
  const isDark = theme === "dark";
  return (
    <div
      className={`flex items-center p-1 rounded-xl border ${
        isDark ? "bg-slate-950 border-slate-800" : "bg-slate-100 border-slate-200"
      }`}
    >
      <button
        onClick={onStudy}
        className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
          mode === "study"
            ? "bg-gradient-to-r from-emerald-600 to-teal-500 text-white shadow-xs"
            : isDark ? "text-slate-400 hover:text-slate-200" : "text-slate-600 hover:text-slate-900"
        }`}
      >
        <Sparkles className="w-3.5 h-3.5" />
        Study Mode
      </button>
      <button
        onClick={onTest}
        className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
          mode === "test"
            ? "bg-amber-500 text-slate-950 shadow-xs"
            : isDark ? "text-slate-400 hover:text-slate-200" : "text-slate-600 hover:text-slate-900"
        }`}
      >
        <Brain className="w-3.5 h-3.5" />
        Quiz Mode
      </button>
    </div>
  );
}

// ─── Score Readout (Test Mode Only) ────────────────────────────────────────────
function ScoreBadge({ mode, testState, onRestart }) {
  if (mode !== "test") return null;
  return (
    <div
      className="flex items-center gap-2 px-3 py-1.5 rounded-xl border"
      style={{ background: "#f59e0b10", borderColor: "#f59e0b44" }}
    >
      <Trophy className="w-3.5 h-3.5 text-amber-400" />
      <span className="text-[11px] font-mono tabular-nums font-bold text-amber-300">
        {testState.correctCount}/{testState.totalQuestions} Solved
      </span>
      <button
        onClick={onRestart}
        className="p-0.5 hover:bg-amber-500/20 rounded transition-colors text-amber-300 cursor-pointer"
        title="Restart Quiz"
      >
        <RotateCcw className="w-3 h-3" />
      </button>
    </div>
  );
}

// ─── Single Unified Top Bar ───────────────────────────────────────────────────
function TopicStrip({ topic, mode, testState, onStudy, onTest, onRestart, onBack, theme = "light", toggleTheme }) {
  const navigate = useNavigate();
  const labsBase = useLabsBase();
  const labClass = useLabClass();
  const handleBack = onBack || (() => navigate(labsBase));
  const isDark = theme === "dark";

  return (
    <div
      className={`h-16 shrink-0 flex items-center justify-between gap-3 px-4 border-b select-none transition-colors shadow-xs ${
        isDark ? "bg-slate-900 border-slate-800 text-slate-100" : "bg-white border-slate-200 text-slate-900"
      }`}
    >
      {/* Left: Back button + Divider + Topic Title & Subtitle */}
      <div className="flex items-center gap-3 min-w-0">
        <button
          onClick={handleBack}
          className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-colors border cursor-pointer ${
            isDark
              ? "bg-slate-800/80 hover:bg-slate-700 text-slate-300 border-slate-700/60"
              : "bg-slate-50 hover:bg-slate-100 text-slate-700 border-slate-200 shadow-2xs"
          }`}
        >
          <ArrowLeft className="w-3.5 h-3.5" /> Back
        </button>

        <div className={`h-6 w-px shrink-0 ${isDark ? "bg-slate-800" : "bg-slate-200"}`} />

        <div
          className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 border ${
            isDark
              ? "bg-emerald-500/15 border-emerald-500/30 text-emerald-400"
              : "bg-emerald-50 border-emerald-200 text-emerald-700"
          }`}
        >
          <BookOpen className="w-4.5 h-4.5" />
        </div>

        <div className="min-w-0">
          <div className="flex items-center gap-2 truncate">
            <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-teal-600 dark:text-teal-400">
              Class {labClass} Biology
            </span>
            {topic?.grade && (
              <span
                className={`px-2 py-0.5 rounded-full text-[11px] font-mono border shrink-0 ${
                  isDark
                    ? "bg-emerald-500/15 text-emerald-300 border-emerald-500/30"
                    : "bg-emerald-50 text-emerald-700 border-emerald-200"
                }`}
              >
                {topic.grade}
              </span>
            )}
          </div>
          <h1 className={`font-display text-sm font-bold tracking-tight truncate leading-tight ${
            isDark ? "text-slate-100" : "text-slate-900"
          }`}>
            {topic?.title || "Select a Topic"}
          </h1>
        </div>
      </div>

      {/* Right: Study Mode & Quiz Mode Toggle Switch + Theme Switcher */}
      <div className="flex items-center gap-3 shrink-0">
        <ModeToggle mode={mode} onStudy={onStudy} onTest={onTest} theme={theme} />
        {toggleTheme && (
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
        )}
      </div>
    </div>
  );
}



// ─── Main NCERTDiagramHub Tab Component ──────────────────────────────────────
export default function NCERTDiagramHub({ active }) {
  const labClass = useLabClass();
  const [activeTopicId, setActiveTopicId] = useState(() => firstTopicIdForClass(labClass));
  const [mode, setMode] = useState("study"); // "study" | "test"
  const [selectedComponent, setSelectedComponent] = useState(null);
  const [customAssets] = useState({});

  // Theme State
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

  const [testState, setTestState] = useState({
    targetComponent: null,
    remainingComponentIds: [],
    solvedIds: [],
    score: 0,
    totalQuestions: 0,
    correctCount: 0,
    testCompleted: false,
    attemptsCount: 0,
  });

  const [masteryScores, setMasteryScores] = useState(() => {
    try {
      const saved = localStorage.getItem("ncert_bio_mastery");
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  const currentTopic = getTopicById(activeTopicId, labClass);

  // Auto-select first component on topic/mode change
  useEffect(() => {
    if (!currentTopic) return;
    if (currentTopic.components?.length > 0) {
      setSelectedComponent(currentTopic.components[0]);
    } else {
      setSelectedComponent(null);
    }
    if (mode === "test") startTestMode(currentTopic);
  }, [activeTopicId, mode]);

  const startTestMode = (topicObj) => {
    const topic = topicObj || currentTopic;
    if (!topic?.components?.length) return;
    const shuffled = [...topic.components].sort(() => 0.5 - Math.random());
    setTestState({
      targetComponent: shuffled[0],
      remainingComponentIds: shuffled.slice(1).map((c) => c.id),
      solvedIds: [],
      score: 0,
      totalQuestions: topic.components.length,
      correctCount: 0,
      testCompleted: false,
      attemptsCount: 0,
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
        const nextComp = currentTopic.components.find((c) => c.id === nextId);
        return {
          ...prev,
          targetComponent: nextComp,
          remainingComponentIds: prev.remainingComponentIds.slice(1),
          solvedIds: [...prev.solvedIds, prev.targetComponent.id],
          score: newScore,
          correctCount: newCorrect,
          attemptsCount: newAttempts,
        };
      }

      if (isCorrect && prev.remainingComponentIds.length === 0) {
        const finalMastery = Math.round((newCorrect / prev.totalQuestions) * 100);
        setMasteryScores((pm) => {
          const updated = {
            ...pm,
            [activeTopicId]: Math.max(pm[activeTopicId] || 0, finalMastery),
          };
          try { localStorage.setItem("ncert_bio_mastery", JSON.stringify(updated)); } catch {}
          return updated;
        });
        return {
          ...prev,
          score: newScore,
          correctCount: newCorrect,
          solvedIds: [...prev.solvedIds, prev.targetComponent.id],
          testCompleted: true,
          attemptsCount: newAttempts,
        };
      }

      return { ...prev, attemptsCount: newAttempts };
    });
  };

  if (!active) return null;

  return (
    <div className={`flex flex-col h-full overflow-hidden transition-colors ${
      isDark ? "bg-slate-950 text-slate-100" : "bg-[#f8fafc] text-slate-800"
    }`}>
      {/* ── Compact Topic Strip / Mode Bar ─────────────────── */}
      <TopicStrip
        topic={currentTopic}
        mode={mode}
        testState={testState}
        masteryScores={masteryScores}
        onStudy={() => setMode("study")}
        onTest={() => setMode("test")}
        onRestart={() => startTestMode(currentTopic)}
        theme={theme}
        toggleTheme={toggleTheme}
      />

      {/* ── Main 3-column workspace ─────────────────────────── */}
      <div className="bio-work flex-1 flex overflow-hidden min-w-0">
        {/* Left: Sidebar Nav */}
        <SidebarNav
          activeTopicId={activeTopicId}
          onSelectTopic={(id) => setActiveTopicId(id)}
          masteryScores={masteryScores}
          theme={theme}
        />

        {/* Center: Diagram Viewer */}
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

        {/* Right: InfoCard (Study Mode only) */}
        <AnimatePresence>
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
        </AnimatePresence>
      </div>
    </div>
  );
}
