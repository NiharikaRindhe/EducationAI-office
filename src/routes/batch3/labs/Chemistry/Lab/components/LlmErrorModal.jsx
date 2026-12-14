import { useState } from "react";
import { motion } from "framer-motion";
import { X, AlertOctagon, RotateCcw, ChevronDown, ChevronUp, Server, Key, Wifi, AlertTriangle } from "lucide-react";

export default function LlmErrorModal({
  error,
  onClose,
  theme = "light",
}) {
  const [showDetails, setShowDetails] = useState(false);
  const isDark = theme === "dark";

  if (!error) return null;

  const { title, message, detail, onRetry } = error;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ background: "rgba(0, 0, 0, 0.65)", backdropFilter: "blur(6px)" }}
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.9, y: 20 }}
        transition={{ type: "spring", stiffness: 320, damping: 26 }}
        onClick={(e) => e.stopPropagation()}
        className={`relative w-full max-w-md rounded-md shadow-2xl overflow-hidden border ${
          isDark ? "bg-slate-900 border-slate-800 text-slate-100" : "bg-white border-slate-200 text-slate-900"
        }`}
      >
        {/* Header Bar */}
        <div className="px-6 py-4 bg-gradient-to-r from-rose-600 via-rose-500 to-amber-600 text-white relative">
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-md bg-white/20 backdrop-blur-xs flex items-center justify-center shrink-0 shadow-xs">
                <AlertOctagon size={22} className="text-white" />
              </div>
              <div>
                <span className="text-[11px] font-semibold text-rose-100 block">
                  AI Model Error
                </span>
                <h3 className="font-display font-bold text-base leading-snug">
                  {title || "LLM Output Failed"}
                </h3>
              </div>
            </div>

            <button
              onClick={onClose}
              className="w-8 h-8 rounded-full bg-black/15 hover:bg-black/25 flex items-center justify-center text-white/80 hover:text-white cursor-pointer"
            >
              <X size={16} />
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 space-y-4">
          <p className={`text-sm leading-relaxed ${isDark ? "text-slate-300" : "text-slate-700"}`}>
            {message || "The AI model encountered an issue and was unable to generate output for this request."}
          </p>

          {/* Diagnostic Checklist */}
          <div className={`p-4 rounded-md border text-xs space-y-2.5 ${
            isDark ? "bg-slate-950/60 border-slate-800" : "bg-slate-50 border-slate-200"
          }`}>
            <span className="font-bold text-xs text-slate-500 dark:text-slate-400 block mb-1">
              Troubleshooting Checklist
            </span>

            <div className="flex items-start gap-2.5">
              <Server size={14} className="text-sky-500 shrink-0 mt-0.5" />
              <span className={isDark ? "text-slate-300" : "text-slate-700"}>
                <strong>Backend Server:</strong> Verify FastAPI is running at <code className="text-sky-500 font-mono">http://127.0.0.1:8000</code>.
              </span>
            </div>

            <div className="flex items-start gap-2.5">
              <Key size={14} className="text-amber-500 shrink-0 mt-0.5" />
              <span className={isDark ? "text-slate-300" : "text-slate-700"}>
                <strong>API Keys:</strong> Check that <code className="text-amber-400 font-mono">GROQ_API_KEY</code> or <code className="text-amber-400 font-mono">GEMINI_API_KEY</code> is set in <code className="font-mono">Backend/.env</code>.
              </span>
            </div>

            <div className="flex items-start gap-2.5">
              <Wifi size={14} className="text-emerald-500 shrink-0 mt-0.5" />
              <span className={isDark ? "text-slate-300" : "text-slate-700"}>
                <strong>Network:</strong> Ensure an active internet connection to contact LLM providers.
              </span>
            </div>
          </div>

          {/* Technical Details Accordion */}
          {detail && (
            <div>
              <button
                type="button"
                onClick={() => setShowDetails(v => !v)}
                className="flex items-center gap-1.5 text-xs font-semibold text-rose-500 hover:text-rose-600 cursor-pointer"
              >
                <AlertTriangle size={12} />
                <span>{showDetails ? "Hide technical details" : "Show technical details"}</span>
                {showDetails ? <ChevronUp size={12} /> : <ChevronDown size={12} />}
              </button>

              {showDetails && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  className={`mt-2 p-3 rounded-md border text-xs font-mono break-all leading-relaxed overflow-x-auto ${
                    isDark ? "bg-rose-950/30 border-rose-900/60 text-rose-300" : "bg-rose-50 border-rose-200 text-rose-800"
                  }`}
                >
                  {detail}
                </motion.div>
              )}
            </div>
          )}
        </div>

        {/* Footer Actions */}
        <div className={`px-6 py-4 border-t flex items-center justify-end gap-3 ${
          isDark ? "border-slate-800 bg-slate-950/40" : "border-slate-100 bg-slate-50/60"
        }`}>
          <button
            onClick={onClose}
            className={`px-4 py-2 rounded-md text-xs font-semibold border cursor-pointer ${
              isDark
                ? "border-slate-700 bg-slate-800 text-slate-300 hover:bg-slate-700"
                : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
            }`}
          >
            Dismiss
          </button>

          {onRetry && (
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => {
                onClose();
                onRetry();
              }}
              className="flex items-center gap-1.5 px-4 py-2 rounded-md text-xs font-bold text-white bg-gradient-to-r from-rose-600 to-amber-600 hover:from-rose-700 hover:to-amber-700 shadow-xs cursor-pointer"
            >
              <RotateCcw size={13} />
              <span>Retry</span>
            </motion.button>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}
