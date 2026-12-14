import { motion } from "framer-motion";
import { X, XCircle, AlertTriangle, Info } from "lucide-react";

export default function CraftFailureModal({ reason, elements, onClose, theme = "light" }) {
  const isDark = theme === "dark";

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ background: isDark ? "rgba(0,0,0,0.75)" : "rgba(0,0,0,0.55)", backdropFilter: "blur(5px)" }}
    >
      <motion.div
        initial={{ scale: 0.9, y: 24 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.9, y: 24 }}
        transition={{ type: "spring", stiffness: 300, damping: 28 }}
        className={`rounded-md shadow-2xl max-w-md w-full overflow-hidden border ${
          isDark ? "bg-slate-900 border-slate-800 text-slate-100" : "bg-white border-slate-200 text-slate-900"
        }`}
      >
        {/* Header */}
        <div className="px-6 py-5" style={{ background: "linear-gradient(135deg, #dc2626 0%, #ef4444 100%)" }}>
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-md bg-white/20 flex items-center justify-center">
                <XCircle size={22} className="text-white" />
              </div>
              <div>
                <p className="text-red-100 text-xs font-semibold">Craft Failed</p>
                <p className="text-white font-extrabold text-base leading-tight">No Compound Formed</p>
                <p className="text-red-100 text-xs mt-0.5">Elements: {elements.join(" + ")}</p>
              </div>
            </div>
            <button onClick={onClose} className="text-white/60 hover:text-white cursor-pointer">
              <X size={18} />
            </button>
          </div>
        </div>

        {/* Explanation */}
        <div className="p-6">
          <div className={`flex items-start gap-3 p-4 rounded-md border ${
            isDark ? "bg-red-950/30 border-red-800/50" : "bg-red-50 border-red-200"
          }`}>
            <AlertTriangle size={18} className="text-red-500 shrink-0 mt-0.5" />
            <div>
              <p className="text-xs font-bold text-red-600 dark:text-red-400 mb-1.5">Why It Didn't Work</p>
              <p className={`text-sm leading-relaxed ${isDark ? "text-red-200" : "text-red-900"}`}>{reason}</p>
            </div>
          </div>

          <div className={`mt-4 flex items-start gap-2.5 p-3 rounded-md border ${
            isDark ? "bg-amber-950/30 border-amber-800/50" : "bg-amber-50 border-amber-200"
          }`}>
            <Info size={13} className="text-amber-500 shrink-0 mt-0.5" />
            <p className={`text-xs ${isDark ? "text-amber-200" : "text-amber-800"}`}>
              <span className="font-bold">Tip:</span> Try combining elements that have compatible valences,
              like metals with non-metals, or check that both elements can share electrons.
            </p>
          </div>
        </div>

        <div className={`px-6 pb-5 pt-1 border-t ${isDark ? "border-slate-800 bg-slate-950/40" : "border-transparent"}`}>
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
            onClick={onClose}
            className={`w-full py-2.5 rounded-md text-sm font-bold border cursor-pointer ${
              isDark
                ? "border-red-800/60 text-red-300 bg-red-950/40 hover:bg-red-900/50"
                : "border-red-200 text-red-600 bg-red-50 hover:bg-red-100"
            }`}
          >
            Try a Different Combination
          </motion.button>
        </div>
      </motion.div>
    </motion.div>
  );
}
