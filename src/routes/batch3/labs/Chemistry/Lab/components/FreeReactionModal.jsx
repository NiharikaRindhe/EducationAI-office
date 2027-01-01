import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  X, Zap, Sparkles, Star, Shield, FlaskConical,
  Eye, Package, AlertTriangle, CheckCircle2, Ban,
} from "lucide-react";

// ── Energy badge colours ────────────────────────────────────────────────────
const ENERGY_STYLES = {
  "Exothermic":      { bg: "#fef3c7", darkBg: "#451a0360", border: "#fcd34d", darkBorder: "#b45309", text: "#92400e", darkText: "#fde68a", emoji: "🔥" },
  "Endothermic":     { bg: "#eff6ff", darkBg: "#17255460", border: "#93c5fd", darkBorder: "#1d4ed8", text: "#1e40af", darkText: "#bfdbfe", emoji: "❄️" },
  "No Reaction":     { bg: "#f1f5f9", darkBg: "#0f172a",   border: "#cbd5e1", darkBorder: "#334155", text: "#475569", darkText: "#94a3b8", emoji: "⚗️" },
  "Physical Change": { bg: "#ecfdf5", darkBg: "#064e3b50", border: "#6ee7b7", darkBorder: "#047857", text: "#065f46", darkText: "#a7f3d0", emoji: "💧" },
};

const REACTION_TYPE_COLORS = {
  "Combination":          "#0284c7",
  "Decomposition":        "#db2777",
  "Single Displacement":  "#d97706",
  "Double Displacement":  "#0891b2",
  "Combustion":           "#ea580c",
  "Acid-Base":            "#16a34a",
  "Redox":                "#0284c7",
  "Physical Change":      "#64748b",
  "No Reaction":          "#94a3b8",
};

const TABS = [
  { id: "observe",  label: "Observe",  icon: Eye },
  { id: "products", label: "Products", icon: Package },
  { id: "safety",   label: "Safety",   icon: Shield },
];

function ObserveTab({ data, isDark }) {
  return (
    <motion.div
      key="observe"
      initial={{ opacity: 0, x: 10 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -10 }}
      className="space-y-3"
    >
      {/* What happens */}
      <div className={`p-3.5 rounded-md border ${
        isDark ? "bg-emerald-950/30 border-emerald-800/50" : "bg-[#f0f7f2] border-[#a8d4b5]"
      }`}>
        <p className="text-xs font-semibold mb-1.5 flex items-center gap-1.5 text-emerald-600 dark:text-emerald-400">
          <Eye size={11} /> What you'd observe
        </p>
        <p className={`text-sm leading-relaxed ${isDark ? "text-emerald-200" : "text-[#1a3d28]"}`}>{data.what_happens}</p>
      </div>

      {/* Equation */}
      {data.balanced_equation && (
        <div className={`p-3 rounded-md border ${
          isDark ? "bg-slate-950 border-slate-800" : "bg-slate-900 border-slate-700 text-emerald-400"
        }`}>
          <p className="text-xs font-semibold text-slate-400 mb-1">
            Balanced Equation
          </p>
          <p className="text-sm font-mono font-bold text-emerald-400 tabular-nums">{data.balanced_equation}</p>
        </div>
      )}

      {/* Fun fact */}
      {data.fun_fact && (
        <div className={`flex items-start gap-2.5 p-3 rounded-md border ${
          isDark ? "bg-amber-950/30 border-amber-800/50" : "bg-amber-50 border-amber-200"
        }`}>
          <Star size={14} className="text-amber-500 shrink-0 mt-0.5" />
          <div>
            <p className="text-xs font-bold text-amber-600 dark:text-amber-400 mb-0.5">Scientific Fact</p>
            <p className={`text-xs leading-relaxed ${isDark ? "text-amber-200" : "text-amber-800"}`}>{data.fun_fact}</p>
          </div>
        </div>
      )}

      {/* No reaction reason */}
      {data.no_reaction_reason && (
        <div className={`flex items-start gap-2.5 p-3 rounded-md border ${
          isDark ? "bg-slate-950 border-slate-800" : "bg-slate-50 border-slate-200"
        }`}>
          <Ban size={14} className="text-slate-400 shrink-0 mt-0.5" />
          <div>
            <p className="text-xs font-semibold text-slate-400 mb-0.5">Why No Reaction?</p>
            <p className={`text-xs leading-relaxed ${isDark ? "text-slate-300" : "text-slate-700"}`}>{data.no_reaction_reason}</p>
          </div>
        </div>
      )}
    </motion.div>
  );
}

function ProductsTab({ products, isDark }) {
  if (!products || products.length === 0) {
    return (
      <div className="py-10 flex flex-col items-center gap-2 text-slate-400">
        <Ban size={24} className="opacity-30" />
        <p className="text-sm font-medium">No products formed</p>
      </div>
    );
  }
  return (
    <motion.div
      key="products"
      initial={{ opacity: 0, x: 10 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -10 }}
      className="space-y-2"
    >
      <div className={`p-2.5 mb-1 rounded-md border flex items-center gap-2 text-xs font-semibold ${
        isDark ? "bg-emerald-950/40 border-emerald-800/60 text-emerald-300" : "bg-emerald-50 border-emerald-200 text-emerald-800"
      }`}>
        <Sparkles size={13} className="text-emerald-500 shrink-0" />
        <span>Synthesized compounds are saved to your Compound Library!</span>
      </div>
      {products.map((product, i) => (
        <div
          key={i}
          className={`flex items-center justify-between gap-3 p-3 rounded-md border ${
            isDark ? "bg-emerald-950/30 border-emerald-800/50" : "bg-emerald-50 border-emerald-200"
          }`}
        >
          <div className="flex items-center gap-3 min-w-0">
            <span className="w-7 h-7 rounded-full bg-emerald-500 text-white text-xs font-extrabold flex items-center justify-center shrink-0">
              {i + 1}
            </span>
            <p className={`text-sm font-semibold truncate ${isDark ? "text-emerald-200" : "text-emerald-900"}`}>{product}</p>
          </div>
          <span className={`text-[11px] font-bold px-2 py-0.5 rounded shrink-0 border ${
            isDark ? "bg-emerald-500/20 border-emerald-500/40 text-emerald-300" : "bg-emerald-100 border-emerald-200 text-emerald-800"
          }`}>
            Saved to Library ✓
          </span>
        </div>
      ))}
    </motion.div>
  );
}

function SafetyTab({ safetyInfo, isDark }) {
  return (
    <motion.div
      key="safety"
      initial={{ opacity: 0, x: 10 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -10 }}
    >
      <div className={`flex items-start gap-3 p-4 rounded-md border ${
        isDark ? "bg-red-950/30 border-red-800/50" : "bg-red-50 border-red-200"
      }`}>
        <AlertTriangle size={18} className="text-red-500 shrink-0 mt-0.5" />
        <p className={`text-sm leading-relaxed ${isDark ? "text-red-200" : "text-red-800"}`}>{safetyInfo || "No specific hazards noted."}</p>
      </div>
    </motion.div>
  );
}

export default function FreeReactionModal({ data, reactantLabels, onClose, theme = "light" }) {
  const isDark = theme === "dark";
  const [tab, setTab] = useState("observe");

  const energyStyle = ENERGY_STYLES[data.energy_type] ?? ENERGY_STYLES["No Reaction"];
  const reactionTypeColor = REACTION_TYPE_COLORS[data.reaction_type] ?? "#64748b";

  // Header gradient — warm emerald for reactions, sleek slate for no-reaction
  const headerGradient = data.has_reaction
    ? "linear-gradient(135deg, #2d5a3d 0%, #4a7c59 50%, #6a9e7a 100%)"
    : "linear-gradient(135deg, #334155 0%, #475569 50%, #64748b 100%)";

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ background: isDark ? "rgba(0,0,0,0.75)" : "rgba(0,0,0,0.65)", backdropFilter: "blur(8px)" }}
    >
      <motion.div
        initial={{ scale: 0.88, y: 30 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.88, y: 30 }}
        transition={{ type: "spring", stiffness: 300, damping: 28 }}
        className={`rounded-md shadow-2xl max-w-lg w-full overflow-hidden border ${
          isDark ? "bg-slate-900 border-slate-800 text-slate-100" : "bg-white border-slate-200 text-slate-900"
        }`}
      >
        {/* ── Header ───────────────────────────────────────────────────── */}
        <div className="px-6 py-5 relative overflow-hidden" style={{ background: headerGradient }}>
          <div className="absolute -top-8 -right-8 w-28 h-28 rounded-full bg-white/10" />
          <div className="absolute -bottom-6 -left-6 w-20 h-20 rounded-full bg-white/10" />

          <div className="relative flex items-start justify-between">
            <div className="flex items-start gap-3">
              <div className="w-12 h-12 rounded-md bg-white/20 flex items-center justify-center text-2xl shrink-0">
                {data.has_reaction ? "⚗️" : "🧪"}
              </div>

              <div>
                <p className="text-white/80 text-xs font-semibold mb-0.5">
                  {data.has_reaction ? "Reaction Detected!" : "No Chemical Reaction"}
                </p>
                <p className="text-white font-display text-lg font-bold tracking-tight leading-tight">
                  {data.reaction_name || "Physical Change"}
                </p>

                {/* Reactants pill */}
                <div className="mt-1.5 flex flex-wrap gap-1">
                  {reactantLabels.map((label, i) => (
                    <span key={i} className="px-2 py-0.5 rounded bg-white/20 text-white text-[11px] font-bold font-mono">
                      {label}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <button onClick={onClose} className="text-white/60 hover:text-white mt-1 cursor-pointer">
              <X size={18} />
            </button>
          </div>

          {/* Badges row */}
          <div className="relative mt-3 flex flex-wrap gap-2">
            <span
              className="inline-flex items-center gap-1.5 text-[11px] font-bold px-3 py-1 rounded border"
              style={{
                background: isDark ? energyStyle.darkBg : energyStyle.bg,
                color: isDark ? energyStyle.darkText : energyStyle.text,
                borderColor: isDark ? energyStyle.darkBorder : energyStyle.border,
              }}
            >
              {energyStyle.emoji} {data.energy_type}
            </span>
            {data.reaction_type && data.reaction_type !== "No Reaction" && (
              <span
                className="inline-flex items-center gap-1.5 text-[11px] font-bold px-3 py-1 rounded text-white"
                style={{ background: reactionTypeColor + "cc" }}
              >
                <Zap size={10} /> {data.reaction_type}
              </span>
            )}
          </div>
        </div>

        {/* ── Tab bar ──────────────────────────────────────────────────── */}
        <div className={`flex border-b ${
          isDark ? "bg-slate-950 border-slate-800" : "bg-slate-50 border-slate-100"
        }`}>
          {TABS.map(t => {
            const TIcon = t.icon;
            const isActive = tab === t.id;
            return (
              <button
                key={t.id}
                onClick={() => setTab(t.id)}
                className={`flex-1 flex items-center justify-center gap-1.5 py-2.5 text-[11px] font-bold cursor-pointer ${
                  isActive
                    ? isDark ? "text-emerald-400 border-b-2 border-emerald-500 bg-slate-900" : "text-emerald-700 border-b-2 border-[#4a7c59] bg-white"
                    : isDark ? "text-slate-400 hover:text-slate-200" : "text-slate-400 hover:text-slate-600"
                }`}
              >
                <TIcon size={11} />
                {t.label}
              </button>
            );
          })}
        </div>

        {/* ── Tab content ──────────────────────────────────────────────── */}
        <div className="p-5 overflow-y-auto" style={{ height: 350 }}>
          <AnimatePresence mode="wait">
            {tab === "observe"  && <ObserveTab  data={data} isDark={isDark} />}
            {tab === "products" && <ProductsTab products={data.products} isDark={isDark} />}
            {tab === "safety"   && <SafetyTab   safetyInfo={data.safety_info} />}
          </AnimatePresence>
        </div>

        {/* ── Footer ───────────────────────────────────────────────────── */}
        <div className={`px-5 pb-5 pt-1 border-t ${isDark ? "border-slate-800 bg-slate-950/40" : "border-transparent"}`}>
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
            onClick={onClose}
            className="w-full py-2.5 rounded-md text-sm font-bold text-white flex items-center justify-center gap-2 cursor-pointer shadow-md"
            style={{
              background: data.has_reaction
                ? "linear-gradient(135deg, #4a7c59 0%, #2d5a3d 100%)"
                : "linear-gradient(135deg, #334155 0%, #475569 100%)",
            }}
          >
            {data.has_reaction ? <><Sparkles size={14} /> Cool! Clear beaker</> : <><CheckCircle2 size={14} /> Got it! Clear beaker</>}
          </motion.button>
        </div>
      </motion.div>
    </motion.div>
  );
}
