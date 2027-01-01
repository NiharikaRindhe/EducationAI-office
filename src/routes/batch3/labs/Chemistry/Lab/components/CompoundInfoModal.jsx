import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  X, CheckCircle2, Zap, Sparkles, Thermometer, Globe2,
  Star, Shield, Beaker, Flame, Droplets, Weight, TestTube2,
} from "lucide-react";

const TABS = [
  { id: "overview",    label: "Overview",        icon: Sparkles },
  { id: "properties", label: "Properties",       icon: Thermometer },
  { id: "uses",       label: "Real-World Uses",  icon: Globe2 },
];

function OverviewTab({ data, isDark }) {
  return (
    <motion.div
      key="overview"
      initial={{ opacity: 0, x: 10 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -10 }}
      className="space-y-3"
    >
      {data.balanced_equation && (
        <div className={`p-3 rounded-md border ${
          isDark ? "bg-emerald-950/40 border-emerald-800/60" : "bg-emerald-50 border-emerald-200"
        }`}>
          <p className="text-xs font-bold text-emerald-600 dark:text-emerald-400 mb-1">
            Balanced Formation Equation
          </p>
          <p className="text-sm font-mono font-bold text-emerald-800 dark:text-emerald-200">{data.balanced_equation}</p>
        </div>
      )}
      {data.fun_fact && (
        <div className={`flex items-start gap-2.5 p-3 rounded-md border ${
          isDark ? "bg-amber-950/30 border-amber-800/50" : "bg-amber-50 border-amber-200"
        }`}>
          <Star size={14} className="text-amber-500 shrink-0 mt-0.5" />
          <div>
            <p className="text-xs font-bold text-amber-600 dark:text-amber-400 mb-0.5">Fun Fact</p>
            <p className={`text-xs leading-relaxed ${isDark ? "text-amber-200" : "text-amber-800"}`}>{data.fun_fact}</p>
          </div>
        </div>
      )}
      {data.safety_info && (
        <div className={`flex items-start gap-2.5 p-3 rounded-md border ${
          isDark ? "bg-red-950/30 border-red-800/50" : "bg-red-50 border-red-200"
        }`}>
          <Shield size={14} className="text-red-500 shrink-0 mt-0.5" />
          <div>
            <p className="text-xs font-bold text-red-600 dark:text-red-400 mb-0.5">Safety</p>
            <p className={`text-xs leading-relaxed ${isDark ? "text-red-200" : "text-red-800"}`}>{data.safety_info}</p>
          </div>
        </div>
      )}
    </motion.div>
  );
}

function PropertiesTab({ properties, isDark }) {
  if (!properties) {
    return <p className="text-sm text-slate-400 text-center py-8">No property data available.</p>;
  }

  const rows = [
    { label: "Molar Mass",    value: properties.molar_mass,        icon: Weight },
    { label: "State",         value: properties.state_at_room_temp, icon: Beaker },
    { label: "Appearance",    value: properties.color,              icon: Sparkles },
    { label: "Melting Point", value: properties.melting_point,      icon: Thermometer },
    { label: "Boiling Point", value: properties.boiling_point,      icon: Flame },
    { label: "Solubility",    value: properties.solubility,         icon: Droplets },
    ...(properties.ph ? [{ label: "pH", value: properties.ph, icon: TestTube2 }] : []),
  ];

  return (
    <motion.div
      key="properties"
      initial={{ opacity: 0, x: 10 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -10 }}
    >
      <div className="grid grid-cols-2 gap-2">
        {rows.map(({ label, value, icon: PIcon }, i) => (
          <div key={i} className={`p-2.5 rounded-md border ${
            isDark ? "bg-slate-950 border-slate-800" : "bg-slate-50 border-slate-200"
          }`}>
            <div className="flex items-center gap-1.5 mb-1">
              <PIcon size={10} className="text-slate-400" />
              <p className="text-[11px] font-semibold text-slate-400">{label}</p>
            </div>
            <p className={`text-xs font-semibold font-mono ${isDark ? "text-slate-100" : "text-slate-800"}`}>{value}</p>
          </div>
        ))}
      </div>
    </motion.div>
  );
}

function UsesTab({ uses, isDark }) {
  if (!uses || uses.length === 0) {
    return <p className="text-sm text-slate-400 text-center py-8">No uses data available.</p>;
  }
  return (
    <motion.div
      key="uses"
      initial={{ opacity: 0, x: 10 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -10 }}
      className="space-y-2"
    >
      {uses.map((use, i) => (
        <div key={i} className={`flex items-start gap-2.5 p-3 rounded-md border ${
          isDark ? "bg-sky-950/30 border-sky-800/50" : "bg-blue-50 border-blue-200"
        }`}>
          <span className="w-5 h-5 rounded-full bg-sky-600 text-white text-[11px] font-bold flex items-center justify-center shrink-0 mt-0.5">
            {i + 1}
          </span>
          <p className={`text-xs leading-relaxed ${isDark ? "text-sky-200" : "text-blue-900"}`}>{use}</p>
        </div>
      ))}
    </motion.div>
  );
}

export default function CompoundInfoModal({ data, onClose, theme = "light" }) {
  const isDark = theme === "dark";
  const [tab, setTab] = useState("overview");

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ background: isDark ? "rgba(0,0,0,0.75)" : "rgba(0,0,0,0.6)", backdropFilter: "blur(6px)" }}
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
        {/* Gradient header */}
        <div
          className="px-6 py-5 relative overflow-hidden"
          style={{ background: "linear-gradient(135deg, #059669 0%, #10b981 50%, #34d399 100%)" }}
        >
          <div className="absolute -top-6 -right-6 w-24 h-24 rounded-full bg-white/10" />
          <div className="absolute -bottom-4 -left-4 w-16 h-16 rounded-full bg-white/10" />

          <div className="relative flex items-start justify-between">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-md bg-white/20 flex items-center justify-center">
                <CheckCircle2 size={24} className="text-white" />
              </div>
              <div>
                <p className="text-emerald-100 text-xs font-semibold">Compound Crafted!</p>
                <p className="text-white font-display text-lg font-bold tracking-tight leading-tight">{data.compound_name}</p>
                <p className="text-emerald-100 text-sm font-semibold font-mono tabular-nums">{data.formula}</p>
              </div>
            </div>
            <button onClick={onClose} className="text-white/60 hover:text-white mt-1 cursor-pointer">
              <X size={18} />
            </button>
          </div>

          {data.bond_type && (
            <div className="mt-3 flex items-center gap-2">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-bold px-3 py-1 rounded bg-white/20 text-white">
                <Zap size={10} /> {data.bond_type} bond
              </span>
            </div>
          )}
        </div>

        {/* Tab bar */}
        <div className={`flex border-b ${
          isDark ? "bg-slate-950 border-slate-800" : "bg-slate-50 border-slate-100"
        }`}>
          {TABS.map(t => {
            const TIcon = t.icon;
            return (
              <button
                key={t.id}
                onClick={() => setTab(t.id)}
                className={`flex-1 flex items-center justify-center gap-1.5 py-2.5 text-[11px] font-bold cursor-pointer ${
                  tab === t.id
                    ? isDark ? "text-emerald-400 border-b-2 border-emerald-500 bg-slate-900" : "text-emerald-700 border-b-2 border-emerald-500 bg-white"
                    : isDark ? "text-slate-400 hover:text-slate-200" : "text-slate-400 hover:text-slate-600"
                }`}
              >
                <TIcon size={11} />
                {t.label}
              </button>
            );
          })}
        </div>

        {/* Tab content */}
        <div className="p-5 overflow-y-auto" style={{ maxHeight: 340 }}>
          <AnimatePresence mode="wait">
            {tab === "overview"    && <OverviewTab    data={data} isDark={isDark} />}
            {tab === "properties"  && <PropertiesTab  properties={data.properties} isDark={isDark} />}
            {tab === "uses"        && <UsesTab        uses={data.real_world_uses} isDark={isDark} />}
          </AnimatePresence>
        </div>

        {/* Footer */}
        <div className={`px-5 pb-5 pt-1 border-t ${isDark ? "border-slate-800/80 bg-slate-950/40" : "border-transparent"}`}>
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
            onClick={onClose}
            className="w-full py-2.5 rounded-md text-sm font-bold text-white flex items-center justify-center gap-2 cursor-pointer shadow-md"
            style={{ background: "linear-gradient(135deg, #059669 0%, #10b981 100%)" }}
          >
            <CheckCircle2 size={14} /> Awesome, got it!
          </motion.button>
        </div>
      </motion.div>
    </motion.div>
  );
}
