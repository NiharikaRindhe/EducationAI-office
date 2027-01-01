import { motion, AnimatePresence } from "framer-motion";
import { Atom, Search, X, HelpCircle, FlaskConical } from "lucide-react";
import { useState, useRef } from "react";
import { BASIC_ELEMENTS, COMPOUND_RECIPES } from "../ElementDb";
import REACTIONS from "../Reactions";
import InventoryCard from "./InventoryCard";
import LazyElementGrid from "./LazyElementGrid";

// ── Tab order for slide-direction calculation ────────────────────────────────
const TAB_ORDER = ["builder", "crafter", "free"];

// ── Staggered grid container variant ────────────────────────────────────────
const gridVariants = {
  hidden: {},
  show:   { transition: { staggerChildren: 0.04 } },
  exit:   {},
};

// ── Section header — slides + fades in ──────────────────────────────────────
function SectionHeader({ icon: Icon, label, accent, count }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -8 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.25, ease: "easeOut" }}
      className="flex items-center gap-2 px-0.5 mb-1"
    >
      <motion.div
        initial={{ scale: 0.6, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.08, type: "spring", stiffness: 400, damping: 20 }}
        className="w-5 h-5 rounded-md flex items-center justify-center shrink-0"
        style={{ background: accent + "20" }}
      >
        <Icon size={11} style={{ color: accent }} />
      </motion.div>

      <span className="text-xs font-bold" style={{ color: accent }}>
        {label}
      </span>

      <div className="flex-1 h-px" style={{ background: accent + "25" }} />

      {count != null && (
        <AnimatePresence mode="wait">
          <motion.span
            key={count}
            initial={{ scale: 1.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ type: "spring", stiffness: 500, damping: 22 }}
            className="text-[11px] font-bold px-1.5 py-0.5 rounded-full"
            style={{ background: accent + "15", color: accent }}
          >
            {count}
          </motion.span>
        </AnimatePresence>
      )}
    </motion.div>
  );
}

// ── Search bar ───────────────────────────────────────────────────────────────
function SearchBar({ value, onChange, onClear, placeholder, focusColor = "sky", theme = "light" }) {
  const isDark = theme === "dark";
  const ringMap = {
    sky:     "focus:border-sky-400 focus:ring-sky-200",
    emerald: "focus:border-emerald-400 focus:ring-emerald-200",
    slate:   "focus:border-slate-400 focus:ring-slate-200",
  };
  return (
    <motion.div
      initial={{ opacity: 0, y: -4 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2 }}
      className="relative"
    >
      <Search size={12} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
      <input
        type="text"
        value={value}
        onChange={e => onChange(e.target.value)}
        placeholder={placeholder}
        className={`w-full pl-8 pr-7 py-1.5 text-xs rounded-md border focus:outline-none focus:ring-1 ${
          isDark
            ? "border-slate-700 bg-slate-900 text-slate-100 placeholder:text-slate-500"
            : "border-slate-200 bg-white text-slate-800 placeholder:text-slate-400"
        } ${ringMap[focusColor] ?? ringMap.sky}`}
      />
      <AnimatePresence>
        {value && (
          <motion.button
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.7 }}
            transition={{ duration: 0.12 }}
            onClick={onClear}
            className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer"
          >
            <X size={11} />
          </motion.button>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

// ── Empty-state card (no compounds crafted yet) ─────────────────────────────
function EmptyCompounds({ accent, onOpenCrafter, bg, border, theme = "light" }) {
  const isDark = theme === "dark";
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ type: "spring", stiffness: 300, damping: 24 }}
      className="flex flex-col items-center gap-2 py-4 px-3 rounded-md border-2 border-dashed text-center"
      style={{
        borderColor: isDark ? accent + "50" : border,
        background: isDark ? "#0f172a" : bg,
      }}
    >
      <motion.span
        animate={{ rotate: [0, -10, 10, -6, 0] }}
        transition={{ delay: 0.3, duration: 0.7 }}
        className="text-2xl"
      >
        ⚗️
      </motion.span>
      <p className="text-[11px] font-semibold" style={{ color: isDark ? "#a78bfa" : accent === "#4a7c59" ? "#2d5a3d" : "#5b21b6" }}>
        No compounds crafted yet
      </p>
      <p className="text-[11px] leading-snug" style={{ color: isDark ? "#cbd5e1" : accent }}>
        Switch to <strong>Compound Crafter</strong> to synthesize compounds — they'll appear here once crafted.
      </p>
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={onOpenCrafter}
        className="mt-1 px-3 py-1 rounded-md text-[11px] font-bold text-white cursor-pointer"
        style={{ background: accent }}
      >
        Open Crafter →
      </motion.button>
    </motion.div>
  );
}

// ── Main component ──────────────────────────────────────────────────────────
export default function InventoryPanel({
  activeTab, setActiveTab,
  hasCompoundsInInventory,
  craftingBeaker, addToCraftingBeaker,
  craftedCompounds,
  reactionInventory,
  beaker, addToBeaker,
  setCraftingStatus,
  freeBeaker = [],
  addToFreeBeaker,
  theme = "light",
}) {
  const isDark = theme === "dark";
  const [craftingSearch, setCraftingSearch] = useState("");
  const [elementSearch,  setElementSearch]  = useState("");
  const [freeSearch,     setFreeSearch]     = useState("");
  const [helpOpen,       setHelpOpen]       = useState(false);
  const prevTabRef = useRef(activeTab);

  // Slide direction: positive = slide right (forward), negative = slide left (back)
  const tabIndex     = TAB_ORDER.indexOf(activeTab);
  const prevTabIndex = TAB_ORDER.indexOf(prevTabRef.current);
  const direction    = tabIndex >= prevTabIndex ? 1 : -1;

  const tabContentVariants = {
    enter:   { opacity: 0, x: direction * 24 },
    center:  { opacity: 1, x: 0, transition: { duration: 0.22, ease: "easeOut" } },
    exit:    { opacity: 0, x: direction * -24, transition: { duration: 0.16 } },
  };

  const handleTabChange = (id) => {
    prevTabRef.current = activeTab;
    setActiveTab(id);
    setCraftingStatus("idle");
  };

  const getCompoundItem = (id) => {
    let item = reactionInventory.find(inv => inv.id === id || inv.symbol === id || inv.label === id);
    if (item) return item;
    for (const r of REACTIONS) {
      const found = r.inventory.find(inv => inv.id === id || inv.symbol === id || inv.label === id);
      if (found) return found;
    }
    const recipe = COMPOUND_RECIPES[id];
    if (recipe) return { id, label: recipe.label, name: recipe.name, color: "#0284c7", dark: "#0369a1" };
    const formattedLabel = String(id).replace(/\d+/g, m => m.split("").map(d => String.fromCharCode(0x2080 + parseInt(d))).join(""));
    return { id, label: formattedLabel, name: id, color: "#10b981", dark: "#059669" };
  };

  const craftingElements = BASIC_ELEMENTS.filter(el => {
    const q = craftingSearch.toLowerCase();
    return !q || el.name.toLowerCase().includes(q) || el.symbol.toLowerCase().includes(q) || String(el.atomicNum).includes(q);
  });

  const builderElements = BASIC_ELEMENTS.filter(el => {
    const q = elementSearch.toLowerCase();
    return !q || el.name.toLowerCase().includes(q) || el.symbol.toLowerCase().includes(q) || String(el.atomicNum).includes(q);
  });

  const freeElements = BASIC_ELEMENTS.filter(el => {
    const q = freeSearch.toLowerCase();
    return !q || el.name.toLowerCase().includes(q) || el.symbol.toLowerCase().includes(q) || String(el.atomicNum).includes(q);
  });

  return (
    <aside className="h-full flex flex-col gap-2 overflow-hidden">

      {/* ── Panel heading ────────────────────────────────────────────────── */}
      <h2 className="text-xs font-bold text-slate-500 dark:text-slate-400">
        {activeTab === "crafter" ? "Crafting Elements" : "Inventory"}
      </h2>

      {/* ── Tab switcher with sliding pill indicator ─────────────────────── */}
      <div className={`relative flex p-1 rounded-md border shrink-0 gap-0.5 shadow-xs ${
        isDark ? "bg-slate-900 border-slate-800" : "bg-slate-100 border-slate-200"
      }`}>
        {/* Sliding background pill */}
        <motion.div
          className={`absolute top-1 bottom-1 rounded shadow-xs pointer-events-none ${
            isDark ? "bg-slate-800" : "bg-white"
          }`}
          style={{ width: "calc(33.33% - 2px)" }}
          animate={{ x: `calc(${TAB_ORDER.indexOf(activeTab)} * 100% + ${TAB_ORDER.indexOf(activeTab)} * 2px)` }}
          transition={{ type: "spring", stiffness: 400, damping: 30 }}
        />
        {[
          { id: "builder", label: "Builder" },
          { id: "crafter", label: "Crafter" },
          { id: "free",    label: "Free Lab" },
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => handleTabChange(tab.id)}
            className="relative flex-1 py-1.5 text-[11px] font-bold rounded cursor-pointer focus:outline-none z-10"
            style={{
              color: activeTab === tab.id
                ? tab.id === "free" ? (isDark ? "#34d399" : "#2d5a3d") : (isDark ? "#38bdf8" : "#0284c7")
                : isDark ? "#94a3b8" : "#64748b",
            }}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* ── Scrollable content with directional slide ────────────────────── */}
      <div className="flex-1 min-h-0 overflow-y-auto overflow-x-hidden pr-0.5">
        <AnimatePresence mode="wait" initial={false}>

          {/* ════════ COMPOUND CRAFTER TAB ════════ */}
          {activeTab === "crafter" && (
            <motion.div
              key="crafter"
              variants={tabContentVariants}
              initial="enter"
              animate="center"
              exit="exit"
              className="flex flex-col gap-2"
            >
              <SearchBar
                value={craftingSearch}
                onChange={setCraftingSearch}
                onClear={() => setCraftingSearch("")}
                placeholder="Search elements..."
                focusColor="sky"
                theme={theme}
              />
              <LazyElementGrid
                items={craftingElements}
                onAdd={addToCraftingBeaker}
                isItemDisabled={(item) => craftingBeaker.some(b => b.id === item.id)}
                showAtomicNum
                theme={theme}
                searchQuery={craftingSearch}
              />
            </motion.div>
          )}

          {/* ════════ REACTION BUILDER TAB ════════ */}
          {activeTab === "builder" && (
            <motion.div
              key="builder"
              variants={tabContentVariants}
              initial="enter"
              animate="center"
              exit="exit"
              className="flex flex-col gap-5"
            >
              {/* Components section */}
              {(hasCompoundsInInventory || craftedCompounds.length > 0) && (
                <div className="flex flex-col gap-2">
                  <SectionHeader icon={FlaskConical} label="Components" accent="#0284c7" count={craftedCompounds.length} />
                  {craftedCompounds.length === 0 ? (
                    <EmptyCompounds
                      accent="#0284c7"
                      bg="#f0f9ff"
                      border="#bae6fd"
                      onOpenCrafter={() => handleTabChange("crafter")}
                      theme={theme}
                    />
                  ) : (
                    <motion.div
                      variants={gridVariants} initial="hidden" animate="show"
                      className="grid grid-cols-2 gap-2"
                    >
                      {craftedCompounds.map((id, i) => {
                        const item = getCompoundItem(id);
                        if (!item) return null;
                        return (
                          <InventoryCard
                            key={item.id} index={i} item={item}
                            onAdd={addToBeaker}
                            disabled={beaker.some(b => b.id === item.id || (b.symbol && item.symbol && b.symbol === item.symbol))}
                            theme={theme}
                          />
                        );
                      })}
                    </motion.div>
                  )}
                </div>
              )}

              {/* Elements section */}
              <div className="flex flex-col gap-2">
                <SectionHeader icon={Atom} label="Elements" accent="#0284c7" />
                <SearchBar
                  value={elementSearch}
                  onChange={setElementSearch}
                  onClear={() => setElementSearch("")}
                  placeholder="Search all 118 elements…"
                  focusColor="sky"
                  theme={theme}
                />
                <LazyElementGrid
                  items={builderElements}
                  onAdd={addToBeaker}
                  isItemDisabled={(item) => beaker.some(b => b.id === item.id || (b.symbol && item.symbol && b.symbol === item.symbol))}
                  showAtomicNum
                  theme={theme}
                  searchQuery={elementSearch}
                />
              </div>
            </motion.div>
          )}

          {/* ════════ FREE LAB TAB ════════ */}
          {activeTab === "free" && (
            <motion.div
              key="free"
              variants={tabContentVariants}
              initial="enter"
              animate="center"
              exit="exit"
              className="flex flex-col gap-5"
            >
              {/* Intro badge */}
              <motion.div
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.05, duration: 0.22 }}
                className="flex items-center gap-2 px-3 py-2 rounded-md border"
                style={{
                  background: isDark ? "#064e3b30" : "#f0f7f2",
                  borderColor: isDark ? "#064e3b80" : "#a8d4b5",
                }}
              >
                <motion.span
                  animate={{ rotate: [0, -12, 12, -6, 0] }}
                  transition={{ delay: 0.25, duration: 0.6 }}
                  className="text-lg"
                >
                  🧪
                </motion.span>
                <p className="text-[11px] leading-snug font-medium" style={{ color: isDark ? "#34d399" : "#2d5a3d" }}>
                  Mix anything freely — the AI will tell you what happens!
                </p>
              </motion.div>

              {/* Components */}
              <div className="flex flex-col gap-2">
                <SectionHeader icon={FlaskConical} label="Components" accent="#4a7c59" count={craftedCompounds.length} />
                <AnimatePresence mode="wait">
                  {craftedCompounds.length === 0 ? (
                    <EmptyCompounds
                      key="empty"
                      accent="#4a7c59"
                      bg="#f0f7f2"
                      border="#a8d4b5"
                      onOpenCrafter={() => handleTabChange("crafter")}
                      theme={theme}
                    />
                  ) : (
                    <motion.div
                      key="grid"
                      variants={gridVariants} initial="hidden" animate="show"
                      className="grid grid-cols-2 gap-2"
                    >
                      {craftedCompounds.map((id, i) => {
                        const item = getCompoundItem(id);
                        if (!item) return null;
                        return (
                          <InventoryCard
                            key={item.id} index={i} item={item}
                            onAdd={addToFreeBeaker}
                            disabled={freeBeaker.some(b => b.id === item.id || (b.symbol && item.symbol && b.symbol === item.symbol))}
                            theme={theme}
                          />
                        );
                      })}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Elements */}
              <div className="flex flex-col gap-2">
                <SectionHeader icon={Atom} label="Elements" accent="#4a7c59" />
                <SearchBar
                  value={freeSearch}
                  onChange={setFreeSearch}
                  onClear={() => setFreeSearch("")}
                  placeholder="Search all 118 elements…"
                  focusColor="sky"
                  theme={theme}
                />
                <LazyElementGrid
                  items={freeElements}
                  onAdd={addToFreeBeaker}
                  isItemDisabled={(item) => freeBeaker.some(b => b.id === item.id || (b.symbol && item.symbol && b.symbol === item.symbol))}
                  showAtomicNum
                  theme={theme}
                  searchQuery={freeSearch}
                />
              </div>
            </motion.div>
          )}

        </AnimatePresence>
      </div>

      {/* ── Help tooltip ─────────────────────────────────────────────────── */}
      <AnimatePresence>
        {helpOpen && (
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.97 }}
            transition={{ duration: 0.18 }}
            className="bg-white border border-slate-200 rounded-md shadow-md text-xs text-slate-600 overflow-hidden"
          >
            <div className="flex items-start gap-2 p-3 border-b border-slate-100">
              <FlaskConical size={13} className="mt-0.5 shrink-0 text-sky-500" />
              <p><strong className="text-sky-600">Components</strong> — substances specific to this reaction. 🔒 items must be crafted first in the Compound Crafter.</p>
            </div>
            <div className="flex items-start gap-2 p-3">
              <Atom size={13} className="mt-0.5 shrink-0 text-sky-500" />
              <p><strong className="text-sky-600">Elements</strong> — search all 118 elements and add them directly to your beaker.</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </aside>
  );
}
