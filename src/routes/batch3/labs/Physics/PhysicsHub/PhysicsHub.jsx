import { useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  Orbit,
  Layers,
  Volume2,
  Zap,
  Sparkles,
  Sun,
  Moon,
} from "lucide-react";
import { CLR as hubCLR, applyHubTheme } from "./constants/hubConstants";
import { physicsTabsFor, useLabClass } from "../../../../../lib/labAccess";
import { CLR as frictionCLR, applyFrictionTheme } from "../FrictionSimulator/constants/frictionConstants";
import { CLR as physicsCLR, applyPhysicsTheme } from "../ProjectileMotion/constants/physicsConstants";
import { CLR as soundCLR, applySoundTheme } from "../SoundWave/constants/soundConstants";
import { CLR_O, applyOpticsTheme } from "./constants/opticsConstants";

import ProjectileMotion from "../ProjectileMotion/ProjectileMotion";
import FrictionSimulator from "../FrictionSimulator/FrictionSimulator";
import SoundWaveTank from "../SoundWave/SoundWaveTank";
import OpticsMirrorLab from "./OpticsMirrorLab";
import CircuitBuilder from "./components/CircuitBuilder";

// Define local copy of CLR for backwards compatibility inside the component file structure
const CLR = hubCLR;

const TAB_ICONS = {
  motion: Orbit,
  friction: Layers,
  sound: Volume2,
  power: Zap,
  optics: Sparkles,
};

const TAB_ACCENT_DARK = {
  motion: "#38bdf8",
  friction: "#34d399",
  sound: "#22d3ee",
  power: "#38bdf8", // Sky blue for Circuits
  optics: "#fbbf24",
};

const TAB_ACCENT_LIGHT = {
  motion: "#0284c7", // sky-600
  friction: "#059669", // emerald-600
  sound: "#0891b2", // cyan-600
  power: "#0284c7", // sky-600
  optics: "#d97706", // amber-600
};

// ─── Wrapper for existing full-screen simulators ──────────────────────────────
function SimulatorPane({ children }) {
  return <div className="absolute inset-0 overflow-hidden">{children}</div>;
}

// ─── Theme mutator (module-level so ESLint immutability rule is satisfied) ────
// Called synchronously at the top of each render so all CLR references are
// already updated before JSX evaluates style={{ background: CLR.bg }} etc.
function applyTheme(isDark) {
  localStorage.setItem("physics-theme", isDark ? "dark" : "light");

  applyHubTheme(isDark);
  applyFrictionTheme(isDark);
  applyPhysicsTheme(isDark);
  applySoundTheme(isDark);
  applyOpticsTheme(isDark);
}

export default function PhysicsHub() {
  const navigate = useNavigate();
  // Only the student's own class's tabs (hubConstants tags each "9th" or "10th").
  const TABS = physicsTabsFor(useLabClass());
  const [activeTab, setActiveTab] = useState(() => TABS[0]?.id ?? "motion");
  const [isDarkMode, setIsDarkMode] = useState(() => {
    const saved = localStorage.getItem("physics-theme");
    return saved !== "light"; // default to dark
  });

  const handleTabChange = useCallback((id) => setActiveTab(id), []);

  const TAB_ACCENT = isDarkMode ? TAB_ACCENT_DARK : TAB_ACCENT_LIGHT;

  // Apply theme synchronously every render — CLR objects are updated before
  // JSX evaluates so all inline styles and canvas draw calls get fresh values.
  applyTheme(isDarkMode);

  return (
    <div
      className="physics-lab flex h-full w-full min-h-0 overflow-hidden flex-col"
      data-module="physics"
      style={{ background: CLR.bg, fontFamily: "var(--font-display)" }}
    >
      {/* ── TOP BAR (§7 & §10 of DESIGN.md) ─────────────────────────────────── */}
      <motion.header
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25 }}
        className="flex items-center justify-between gap-3 border-b px-4 py-2.5 shrink-0 shadow-xs"
        style={{ background: CLR.panel, borderColor: CLR.border }}
      >
        <div className="flex items-center gap-3">
          <motion.button
            whileHover={{ x: -2 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => navigate(-1)}
            className="flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-colors border cursor-pointer"
            style={{ color: CLR.muted, background: isDarkMode ? "rgba(30,41,59,0.5)" : "rgba(241,245,249,0.8)", borderColor: CLR.border }}
          >
            <ArrowLeft size={14} /> Back
          </motion.button>
          
          <div className="h-5 w-px shrink-0" style={{ background: CLR.border }} />
          <div>
            <h1
              className="font-display text-sm md:text-base font-bold tracking-tight leading-tight"
              style={{ color: CLR.text }}
            >
              Physics Lab Studio
            </h1>
          </div>
        </div>

        {/* Tab Navigation Strip */}
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar py-0.5">
          {TABS.map((tab) => {
            const accent = TAB_ACCENT[tab.id];
            const isActive = activeTab === tab.id;
            const TabIcon = TAB_ICONS[tab.id] || Orbit;
            return (
              <motion.button
                key={tab.id}
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => handleTabChange(tab.id)}
                className="flex cursor-pointer items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold whitespace-nowrap border transition-all"
                style={{
                  background: isActive
                    ? `${accent}18`
                    : isDarkMode ? "rgba(255, 255, 255, 0.04)" : "rgba(15, 23, 42, 0.03)",
                  borderColor: isActive ? accent + "66" : CLR.border,
                  color: isActive ? accent : CLR.muted,
                  boxShadow: isActive ? `0 2px 8px ${accent}22` : undefined,
                }}
              >
                {/* <TabIcon size={14} /> */}
                <span>{tab.label}</span>
              </motion.button>
            );
          })}
        </div>

        {/* Theme Toggle Button */}
        <div className="flex items-center gap-2 shrink-0">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => setIsDarkMode((prev) => !prev)}
            className="flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold border transition-colors cursor-pointer"
            style={{
              borderColor: CLR.border,
              background: isDarkMode ? "rgba(30,41,59,0.5)" : "rgba(241,245,249,0.8)",
              color: CLR.text,
            }}
          >
            {isDarkMode ? (
              <Moon size={14} style={{ color: CLR.accent }} />
            ) : (
              <Sun size={14} style={{ color: CLR.amber }} />
            )}
            <span className="text-[11px] font-medium">{isDarkMode ? "Dark" : "Light"}</span>
          </motion.button>
        </div>
      </motion.header>

      {/* ── CONTENT AREA (fills remaining space, simulators manage their own 3-col layout) ── */}
      <div className="flex-1 relative overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, x: 18 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -18 }}
            transition={{ duration: 0.2, ease: "easeInOut" }}
            className="absolute inset-0 flex flex-col overflow-hidden"
          >
            {activeTab === "motion" && (
              <SimulatorPane>
                <ProjectileMotion embedded theme={isDarkMode} />
              </SimulatorPane>
            )}
            {activeTab === "friction" && (
              <SimulatorPane>
                <FrictionSimulator embedded theme={isDarkMode} />
              </SimulatorPane>
            )}
            {activeTab === "sound" && (
              <SimulatorPane>
                <SoundWaveTank embedded theme={isDarkMode} />
              </SimulatorPane>
            )}
            {activeTab === "power" && (
              <div className="flex flex-1 min-h-0 overflow-hidden">
                <CircuitBuilder
                  active={activeTab === "power"}
                  theme={isDarkMode}
                />
              </div>
            )}
            {activeTab === "optics" && (
              <div className="flex flex-1 min-h-0 overflow-hidden">
                <OpticsMirrorLab
                  active={activeTab === "optics"}
                  theme={isDarkMode}
                />
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
