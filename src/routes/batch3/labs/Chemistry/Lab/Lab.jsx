import { authorizedFetch } from "../../../../../lib/api";
import { useState, useEffect, useMemo, useRef } from "react";
import { AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";

import REACTIONS from "./Reactions";
import { BASIC_ELEMENTS, COMPOUND_RECIPES, MAX_ATOMS } from "./ElementDb";
import REACTION_TYPES from "./constants/REACTION_TYPES";
import { checkAnswer, buildFormulaString } from "./utils/formulaUtils";
import { fetchQuestionsFromDb } from "../../lib/labQuestionStore";

// Layout panels
import LabHeader from "./components/LabHeader";
import InventoryPanel from "./components/InventoryPanel";
import BeakerSection from "./components/BeakerSection";
import ReactionTypesPanel from "./components/ReactionTypesPanel";

// Modals
import ExplanationModal from "./components/ExplanationModal";
import CompoundInfoModal from "./components/CompoundInfoModal";
import CraftFailureModal from "./components/CraftFailureModal";
import FreeReactionModal from "./components/FreeReactionModal";
import LlmErrorModal from "./components/LlmErrorModal";

/* The standalone FastAPI service this lab shipped against (Backend/main.py)
   lives inside the platform API instead — api/src/services/chemistryLab.service.ts
   ports it onto this app's unified AI provider. Same endpoint names and same
   request/response shapes, so only the base URL changes here, plus the bearer
   token every authenticated platform route requires. */
/* Teachers open this same lab from Science Labs in their portal; their calls
   go to the teacher routes, since /student/* is student-only. */
const API = () =>
  `${import.meta.env.VITE_API_URL ?? "http://localhost:4000/api"}/${
    window.location.hash.startsWith("#/teacher") ? "teacher" : "student"
  }/chemistry`;
const authHeaders = () => {
  return { "Content-Type": "application/json" };
};

export default function Lab() {
  const navigate = useNavigate();

  // ── Quiz state ────────────────────────────────────────────────────────────
  const [questionIndex, setQuestionIndex] = useState(0);
  const [beaker, setBeaker] = useState([]);
  const [status, setStatus] = useState("idle"); // idle | wrong | correct
  const [score, setScore] = useState(0);
  const [solvedIds, setSolvedIds] = useState(() => new Set());
  const [attempts, setAttempts] = useState(0);
  const [showHint, setShowHint] = useState(false);
  const [showExplanation, setShowExplanation] = useState(false);

  // ── Crafting state ────────────────────────────────────────────────────────
  // craftedCompounds persists across question navigation so students can use
  // compounds they've crafted in the Free Lab at any time.
  const [craftedCompounds, setCraftedCompounds] = useState([]);
  const [craftingBeaker, setCraftingBeaker] = useState([]);
  const [moleculeCount, setMoleculeCount] = useState(1);
  const [builderMoleculeCount, setBuilderMoleculeCount] = useState(1);
  const [activeTab, setActiveTab] = useState("builder");
  // Goes up whenever the student does something new. A facts card that comes
  // back late, for a compound made several steps ago, must not cover the screen.
  const stepRef = useRef(0);
  useEffect(() => { stepRef.current += 1; }, [activeTab, questionIndex, craftingBeaker.length]);
  const [craftingStatus, setCraftingStatus] = useState("idle");
  const [craftedMessage, setCraftedMessage] = useState("");

  // ── AI compound info state ────────────────────────────────────────────────
  const [isCrafting, setIsCrafting] = useState(false);
  const [compoundInfoData, setCompoundInfoData] = useState(null);
  const [showCompoundInfo, setShowCompoundInfo] = useState(false);
  const [showCraftFailure, setShowCraftFailure] = useState(false);
  const [craftFailureReason, setCraftFailureReason] = useState("");
  const [failedElements, setFailedElements] = useState([]);

  // ── Free Lab state ──────────────────────────────────────────────────────
  const [freeBeaker, setFreeBeaker] = useState([]);
  const [freeMoleculeCount, setFreeMoleculeCount] = useState(1);
  const [isFreeReacting, setIsFreeReacting] = useState(false);
  const [freeReactionData, setFreeReactionData] = useState(null);
  const [showFreeResult, setShowFreeResult] = useState(false);

  // ── LLM Error state ──────────────────────────────────────────────────────
  const [llmError, setLlmError] = useState(null);

  // ── Theme state ──────────────────────────────────────────────────────────
  const [theme, setTheme] = useState(() => {
    try {
      const saved = localStorage.getItem("chem_theme") || "light";
      if (saved === "dark") {
        document.documentElement.classList.add("dark");
      } else {
        document.documentElement.classList.remove("dark");
      }
      return saved;
    } catch {
      return "light";
    }
  });

  const toggleTheme = () => {
    setTheme(prev => {
      const next = prev === "light" ? "dark" : "light";
      try { localStorage.setItem("chem_theme", next); } catch { /* ignore */ }
      if (next === "dark") {
        document.documentElement.classList.add("dark");
      } else {
        document.documentElement.classList.remove("dark");
      }
      return next;
    });
  };

  const isDark = theme === "dark";

  // ── Load custom questions from localStorage, fallback to default REACTIONS ──
  const toSubscript = (num) => {
    const subs = {
      "0": "₀", "1": "₁", "2": "₂", "3": "₃", "4": "₄",
      "5": "₅", "6": "₆", "7": "₇", "8": "₈", "9": "₉"
    };
    return String(num).split("").map(c => subs[c] || c).join("");
  };

  // ── Custom Questions loaded from Supabase / localStorage ─────────────────
  const [customQuestions, setCustomQuestions] = useState(() => {
    try {
      const stored = localStorage.getItem("chem_lab_custom_questions");
      if (stored) {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch { /* ignore */ }
    return [];
  });

  useEffect(() => {
    let isMounted = true;

    const syncCustom = () => {
      try {
        const stored = localStorage.getItem("chem_lab_custom_questions");
        if (stored) {
          const parsed = JSON.parse(stored);
          if (Array.isArray(parsed) && isMounted) {
            setCustomQuestions(parsed);
          }
        }
      } catch { /* ignore */ }

      fetchQuestionsFromDb().then(res => {
        // Any successful answer replaces the list, an empty one included,
        // so questions a teacher deleted disappear here too.
        if (isMounted && res.source !== "error" && Array.isArray(res.data)) {
          setCustomQuestions(res.data);
        }
      }).catch(err => {
        console.warn("Lab: could not fetch Supabase questions:", err);
      });
    };

    syncCustom();
    window.addEventListener("focus", syncCustom);
    return () => {
      isMounted = false;
      window.removeEventListener("focus", syncCustom);
    };
  }, []);

  const questionsList = useMemo(() => {
    const defaultQuestions = REACTIONS;
    let customMapped = [];

    try {
      if (Array.isArray(customQuestions) && customQuestions.length > 0) {
        customMapped = customQuestions.map((q, idx) => ({
          id: q.id || `custom-${idx}`,
          type: q.type || (q.isCustom ? "custom" : "combination"),
          question: q.question,
          hint: q.hint || "",
          isCustom: true,
          equation: {
            reactants: (q.correctReactants || []).map(r =>
              r.isCompound
                ? `${r.coefficient > 1 ? r.coefficient : ""}${r.label || r.symbol}`
                : `${r.coefficient > 1 ? r.coefficient : ""}${r.symbol}${r.atomCount > 1 ? toSubscript(r.atomCount) : ""}`
            ),
            arrow: "→",
            products: [q.balancedEquation ? q.balancedEquation.split("→")[1]?.trim() || "Product" : "Product"],
            balanced: q.balancedEquation || `${(q.correctReactants || []).map(r =>
              r.isCompound
                ? `${r.coefficient > 1 ? r.coefficient : ""}${r.label || r.symbol}`
                : `${r.coefficient > 1 ? r.coefficient : ""}${r.symbol}${r.atomCount > 1 ? toSubscript(r.atomCount) : ""}`
            ).join(" + ")} → Product`
          },
          correctReactants: (q.correctReactants || []).map(r =>
            r.isCompound
              ? (r.id || r.symbol)
              : `${r.symbol}${r.atomCount > 1 ? r.atomCount : ""}`
          ),
          inventory: (q.correctReactants || []).map(r => ({
            id: r.isCompound ? (r.id || r.symbol) : `${r.symbol}${r.atomCount > 1 ? r.atomCount : ""}`,
            label: r.isCompound ? (r.label || r.symbol) : `${r.symbol}${r.atomCount > 1 ? toSubscript(r.atomCount) : ""}`,
            name: r.name,
            color: r.color,
            dark: r.dark,
            symbol: r.symbol,
            atomicNum: r.atomicNum,
            isCompound: !!r.isCompound,
            coefficient: r.coefficient || 1,
            atomCount: r.atomCount || 1,
          })),
          explanation: {
            summary: `${(q.type || "custom").replace(/_/g, " ").replace(/\b\w/g, l => l.toUpperCase())} Reaction (Custom)`,
            mechanism: (() => {
              if (Array.isArray(q.mechanism) && q.mechanism.filter(s => typeof s === "string" && s.trim().length > 0).length > 0) {
                return q.mechanism.filter(s => typeof s === "string" && s.trim().length > 0);
              }
              if (typeof q.explanation === "string" && q.explanation.startsWith("__MECHANISM_JSON__")) {
                try {
                  const parsed = JSON.parse(q.explanation.replace("__MECHANISM_JSON__", ""));
                  if (Array.isArray(parsed) && parsed.length > 0) return parsed;
                } catch { /* ignore */ }
              }
              if (typeof q.explanation === "string" && q.explanation.trim().length > 0) {
                const parts = q.explanation.split(/\n\n+/).filter(s => s.trim().length > 0);
                if (parts.length > 0) return parts;
              }
              return ["Correct reaction combined successfully!"];
            })(),
            realWorld: q.realWorld || "",
            energyType: q.energyType || ""
          }
        }));
      }
    } catch (e) {
      console.error("Error loading custom questions:", e);
    }

    return [...defaultQuestions, ...customMapped];
  }, [customQuestions]);

  // ── Derived ───────────────────────────────────────────────────────────────
  const reaction = questionsList[questionIndex] || questionsList[0];
  const typeMeta = REACTION_TYPES[reaction.type];
  const totalQuestions = questionsList.length;
  const hasCompoundsInInventory = reaction.inventory.some(
    item => item.isCompound || COMPOUND_RECIPES[item.id] !== undefined
  );

  // ── Beaker actions ────────────────────────────────────────────────────────
  const addToBeaker = (item) => {
    const baseSym = item.isCompound ? item.id : (item.symbol || item.id.replace(/\d+$/, ""));
    if (beaker.some(b => b.id === item.id || (!b.isCompound && !item.isCompound && ((b.symbol && item.symbol && b.symbol === item.symbol) || (b.symbol || b.id.replace(/\d+$/, "")) === baseSym)))) return;
    const match = !item.isCompound ? item.id.match(/^([A-Za-z]+)(\d+)$/) : null;
    const defaultAtomCount = match ? parseInt(match[2], 10) : (item.atomCount || 1);
    const instanceId = item.instanceId || `b_${item.id}_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
    setBeaker(prev => [...prev, { ...item, instanceId, atomCount: defaultAtomCount, coefficient: item.coefficient || 1 }]);
    setStatus("idle");
  };
  const removeFromBeaker = (target) => {
    setBeaker(prev => prev.filter((el, i) => (typeof target === "string" && el.instanceId) ? el.instanceId !== target : i !== target));
    setStatus("idle");
  };
  const clearBeaker = () => { setBeaker([]); setStatus("idle"); setBuilderMoleculeCount(1); };

  /** Update the stoichiometric coefficient of one substance in the reaction beaker. */
  const updateCoefficient = (target, newCoeff) => {
    const clamped = Math.max(1, Math.min(9, newCoeff));
    setBeaker(prev => prev.map((el, i) => {
      const isMatch = typeof target === "string" ? el.instanceId === target : i === target;
      return isMatch ? { ...el, coefficient: clamped } : el;
    }));
  };

  /** Update the atomCount subscript of one element in the reaction builder beaker,
   *  dynamically updating its ID & label so that it matches checking logic (e.g. H + subscript 2 -> ID "H2").
   */
  const updateBuilderAtomCount = (target, newCount) => {
    const clamped = Math.max(1, Math.min(9, newCount));
    setBeaker(prev => prev.map((el, i) => {
      const isMatch = typeof target === "string" ? el.instanceId === target : i === target;
      if (isMatch) {
        const baseSymbol = el.symbol || el.id.replace(/\d+$/, "");
        const newId = `${baseSymbol}${clamped > 1 ? clamped : ""}`;
        const newLabel = `${baseSymbol}${clamped > 1 ? clamped : ""}`;
        return { ...el, id: newId, label: newLabel, atomCount: clamped };
      }
      return el;
    }));
  };


  // ── Free Lab beaker actions ─────────────────────────────────────────────
  const addToFreeBeaker = (item) => {
    const baseSym = item.symbol || item.id.replace(/\d+$/, "");
    if (freeBeaker.some(b => b.id === item.id || (b.symbol && item.symbol && b.symbol === item.symbol) || (b.symbol || b.id.replace(/\d+$/, "")) === baseSym)) return;
    const instanceId = item.instanceId || `f_${item.id}_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
    setFreeBeaker(prev => [...prev, { ...item, instanceId, atomCount: 1, coefficient: 1 }]);
  };
  const removeFromFreeBeaker = (target) => {
    setFreeBeaker(prev => prev.filter((el, i) => (typeof target === "string" && el.instanceId) ? el.instanceId !== target : i !== target));
  };
  const clearFreeBeaker = () => { setFreeBeaker([]); setFreeMoleculeCount(1); };

  const updateFreeCoefficient = (target, newCoeff) => {
    const clamped = Math.max(1, Math.min(9, newCoeff));
    setFreeBeaker(prev => prev.map((el, i) => {
      const isMatch = typeof target === "string" ? el.instanceId === target : i === target;
      return isMatch ? { ...el, coefficient: clamped } : el;
    }));
  };

  /** Update the atomCount subscript of one element in the free beaker (e.g. H → H₂). */
  const updateFreeAtomCount = (target, newCount) => {
    const clamped = Math.max(1, Math.min(9, newCount));
    setFreeBeaker(prev => prev.map((el, i) => {
      const isMatch = typeof target === "string" ? el.instanceId === target : i === target;
      if (isMatch) {
        const baseSymbol = el.symbol || el.id.replace(/\d+$/, "");
        const newId = `${baseSymbol}${clamped > 1 ? clamped : ""}`;
        const newLabel = `${baseSymbol}${clamped > 1 ? clamped : ""}`;
        return { ...el, id: newId, label: newLabel, atomCount: clamped };
      }
      return el;
    }));
  };

  /** Call the /free_react API with whatever is in the free beaker. */
  const handleFreeReact = async () => {
    if (freeBeaker.length === 0) return;
    setIsFreeReacting(true);
    setLlmError(null);
    try {
      // Build per-substance formula strings that encode both atomCount (subscript)
      // and the shared molecule coefficient: e.g. 2H₂O → "2H2O"
      const reactants = freeBeaker.map(b => {
        const atomPart = `${b.symbol || b.id}${(b.atomCount ?? 1) > 1 ? (b.atomCount) : ""}`;
        const molPrefix = freeMoleculeCount > 1 ? freeMoleculeCount : "";
        return `${molPrefix}${atomPart}`;
      });
      const res = await authorizedFetch(`${API()}/free_react`, {
        method: "POST",
        headers: authHeaders(),
        body: JSON.stringify({ reactants }),
      });
      if (!res.ok) {
        let errDetail = `HTTP ${res.status}: ${res.statusText}`;
        try {
          const errData = await res.json();
          if (errData?.detail) errDetail = errData.detail;
        } catch { /* ignore */ }
        throw new Error(errDetail);
      }
      const data = await res.json();
      if (!data || (typeof data.has_reaction === "undefined" && !data.reaction_name && !data.what_happens)) {
        throw new Error("The AI model returned an empty or unparseable reaction output.");
      }

      // ── Auto-craft & register compounds formed in Free Lab ──────────────────
      const newCraftedIds = [];

      // 1. Match against known COMPOUND_RECIPES from freeBeaker contents
      const beakerIds = freeBeaker.map(b => b.symbol || b.id);
      const beakerFingerprint = Object.fromEntries(
        freeBeaker.map(el => [el.symbol || el.id, el.atomCount ?? 1])
      );
      for (const [recipeKey, recipe] of Object.entries(COMPOUND_RECIPES)) {
        if (recipe.atomCounts) {
          const recipeElems = Object.keys(recipe.atomCounts).sort();
          const bElems = Object.keys(beakerFingerprint).sort();
          if (recipeElems.join(",") === bElems.join(",") && recipeElems.every(el => recipe.atomCounts[el] === beakerFingerprint[el])) {
            newCraftedIds.push(recipeKey);
          }
        } else if ([...recipe.elements].sort().join(",") === [...beakerIds].sort().join(",")) {
          newCraftedIds.push(recipeKey);
        }
      }

      // 2. If reaction occurred, extract all product compound formulas
      if (data.has_reaction && Array.isArray(data.products)) {
        data.products.forEach(prod => {
          // Extracts parenthesized formula like "Water (H2O)" or "2H2O"
          const parenMatch = prod.match(/\(([A-Za-z0-9]+)\)/);
          const formulaCandidate = parenMatch ? parenMatch[1] : prod.replace(/^\d+/, "").trim();

          let matchedKey = Object.keys(COMPOUND_RECIPES).find(k =>
            k.toLowerCase() === formulaCandidate.toLowerCase() ||
            COMPOUND_RECIPES[k].name.toLowerCase() === prod.toLowerCase() ||
            COMPOUND_RECIPES[k].label.toLowerCase() === formulaCandidate.toLowerCase()
          );

          if (matchedKey) {
            newCraftedIds.push(matchedKey);
          } else if (formulaCandidate && formulaCandidate.length >= 2 && !BASIC_ELEMENTS.some(e => e.symbol === formulaCandidate)) {
            newCraftedIds.push(formulaCandidate);
          }
        });
      }

      // 3. Extract products from balanced equation
      if (data.has_reaction && data.balanced_equation) {
        const parts = data.balanced_equation.split(/->|→/);
        if (parts.length > 1) {
          const productSide = parts[1].trim();
          const productTerms = productSide.split("+").map(p => p.trim().replace(/^\d+/, "").replace(/[\(\)]/g, ""));
          productTerms.forEach(term => {
            const cleanTerm = term.replace(/[\u2080-\u2089]/g, m => String.fromCharCode(m.charCodeAt(0) - 0x2080 + 48));
            const matchedKey = Object.keys(COMPOUND_RECIPES).find(k => k.toLowerCase() === cleanTerm.toLowerCase());
            if (matchedKey) {
              newCraftedIds.push(matchedKey);
            } else if (cleanTerm && cleanTerm.length >= 2 && !BASIC_ELEMENTS.some(e => e.symbol === cleanTerm)) {
              newCraftedIds.push(cleanTerm);
            }
          });
        }
      }

      if (newCraftedIds.length > 0) {
        setCraftedCompounds(prev => {
          const next = [...prev];
          newCraftedIds.forEach(id => {
            if (!next.includes(id)) next.push(id);
          });
          return next;
        });
      }

      setFreeReactionData(data);
      setShowFreeResult(true);
    } catch (err) {
      console.error("Free react failed:", err);
      const isNetworkError = err.name === "TypeError" || err.message?.includes("fetch");
      const friendlyDetail = isNetworkError
        ? "Could not reach the EduAI server. Check your connection and try again."
        : err.message;
      setLlmError({
        title: "AI Model Reaction Analysis Failed",
        message: "The AI model failed to produce an output for the reaction in the beaker.",
        detail: friendlyDetail,
        onRetry: () => handleFreeReact(),
      });
    } finally {
      setIsFreeReacting(false);
    }
  };

  // ── Crafting beaker actions ───────────────────────────────────────────────
  const addToCraftingBeaker = (item) => {
    if (craftingBeaker.some(b => b.id === item.id)) return;
    const instanceId = item.instanceId || `c_${item.id}_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
    setCraftingBeaker(prev => [...prev, { ...item, instanceId, atomCount: 1 }]);
    setCraftingStatus("idle");
  };
  const removeFromCraftingBeaker = (target) => {
    setCraftingBeaker(prev => prev.filter((el, i) => (typeof target === "string" && el.instanceId) ? el.instanceId !== target : i !== target));
    setCraftingStatus("idle");
  };
  const clearCraftingBeaker = () => { setCraftingBeaker([]); setMoleculeCount(1); setCraftingStatus("idle"); };

  /** Update the atomCount of one element in the crafting beaker. */
  const updateAtomCount = (target, newCount) => {
    const clamped = Math.max(1, Math.min(MAX_ATOMS, newCount));
    setCraftingBeaker(prev => prev.map((el, i) => {
      const isMatch = typeof target === "string" ? el.instanceId === target : i === target;
      return isMatch ? { ...el, atomCount: clamped } : el;
    }));
  };

  // ── Craft compound (calls AI) ─────────────────────────────────────────────
  const handleCraftCompound = async () => {
    const ids = craftingBeaker.map(b => b.id);
    if (ids.length === 0) return;

    // Build a fingerprint from the crafter beaker: { elementId → atomCount }
    // e.g. [{id:"H", atomCount:2}, {id:"O", atomCount:2}] → { H:"2", O:"2" }
    const beakerFingerprint = Object.fromEntries(
      craftingBeaker.map(el => [el.id, el.atomCount ?? 1])
    );

    // Known compounds are checked here, atom by atom, so making one never
    // depends on the AI being on. The AI only adds the facts about it.
    const matchedId = Object.keys(COMPOUND_RECIPES).find((id) => {
      const want = COMPOUND_RECIPES[id].atomCounts;
      const elements = Object.keys(want);
      return elements.length === Object.keys(beakerFingerprint).length
        && elements.every((el) => want[el] === beakerFingerprint[el]);
    });
    const matched = matchedId ? { id: matchedId } : null;

    setLlmError(null);
    if (matched) {
      // Ready at once. The facts card follows if the AI answers.
      const compound = COMPOUND_RECIPES[matched.id];
      setCraftingBeaker([]);
      setCraftedCompounds(prev => prev.includes(matched.id) ? prev : [...prev, matched.id]);
      setCraftingStatus("success");
      setCraftedMessage(`Crafted ${compound.label} (${compound.name}) — now in the Builder.`);
    } else {
      setIsCrafting(true);
      setCraftingStatus("idle");
    }

    // +1: emptying the crafting beaker just now counts as a step itself.
    const step = stepRef.current + (matched ? 1 : 0);

    try {
      const elementNames = craftingBeaker.map(b => b.symbol || b.id);
      const attemptedFormula = buildFormulaString(craftingBeaker, moleculeCount);

      const res = await authorizedFetch(`${API()}/craft_compound`, {
        method: "POST",
        headers: authHeaders(),
        body: JSON.stringify({ elements: elementNames, attempted_formula: attemptedFormula }),
      });
      if (!res.ok) {
        let errDetail = `HTTP ${res.status}: ${res.statusText}`;
        try {
          const errData = await res.json();
          if (errData?.detail) errDetail = errData.detail;
        } catch { /* ignore */ }
        throw new Error(errDetail);
      }
      const data = await res.json();
      if (!data || (typeof data.success === "undefined" && !data.compound_name && !data.failure_reason)) {
        throw new Error("The AI model returned an empty or unparseable synthesis output.");
      }

      if (data.success || matched) {
        if (!matched) {
          // Not one of ours: use the formula the AI gave, so it still shows up
          // in the Free Lab components.
          const compoundId = data.formula || attemptedFormula;
          setCraftedCompounds(prev => prev.includes(compoundId) ? prev : [...prev, compoundId]);
          setCraftingStatus("unsupported");
          setCraftedMessage(`${data.compound_name} crafted! Added to Free Lab components.`);
        }
        if (data.success && (!matched || stepRef.current === step)) {
          setCompoundInfoData(data);
          setShowCompoundInfo(true);
        }
      } else {
        setFailedElements(elementNames);
        setCraftFailureReason(data.failure_reason);
        setShowCraftFailure(true);
        setCraftingStatus("wrong");
        setCraftedMessage("These elements don't form a stable compound.");
      }
    } catch (err) {
      console.error("Craft compound failed:", err);
      if (!matched) {
        setCraftingStatus("wrong");
        setCraftedMessage("AI model failed to synthesize this combination.");
        const isNetworkError = err.name === "TypeError" || err.message?.includes("fetch");
        const friendlyDetail = isNetworkError
          ? "Could not reach the EduAI server. Check your connection and try again."
          : err.message;
        setLlmError({
          title: "AI Model Compound Synthesis Failed",
          message: "The AI model failed to produce an output for this element combination.",
          detail: friendlyDetail,
          onRetry: () => handleCraftCompound(),
        });
      }
    } finally {
      setIsCrafting(false);
    }
  };

  // ── Reaction check ────────────────────────────────────────────────────────
  const checkReaction = () => {
    if (status === "correct") { setShowExplanation(true); return; }
    // Compare the IDs of items currently in the beaker against the
    // reaction's correctReactants list (order-independent).
    const beakerIds = beaker.map(item => item.id);
    const correct = checkAnswer(beakerIds, reaction.correctReactants);

    if (correct) {
      setStatus("correct");
      // A question counts once, however many times it is answered.
      if (!solvedIds.has(reaction.id)) {
        setSolvedIds(prev => new Set(prev).add(reaction.id));
        setScore(prev => prev + 1);
      }
      setTimeout(() => setShowExplanation(true), 400);
    } else {
      setStatus("wrong");
      setAttempts(prev => prev + 1);
    }
  };



  // ── Navigation ────────────────────────────────────────────────────────────
  const resetQuestion = () => {
    setBeaker([]); setStatus("idle"); setAttempts(0); setShowHint(false);
    setBuilderMoleculeCount(1);
    // craftedCompounds intentionally NOT reset here — compounds persist across questions
    // so students can use them in Free Lab at any time.
    setCraftingBeaker([]); setMoleculeCount(1); setCraftingStatus("idle");
    setActiveTab("builder");
  };

  const goToNext = () => {
    setShowExplanation(false);
    if (questionIndex + 1 >= totalQuestions) {
      setQuestionIndex(0);
    } else {
      setQuestionIndex(prev => prev + 1);
    }
    resetQuestion();
  };

  const handleRestart = () => {
    setQuestionIndex(0); setScore(0); setSolvedIds(new Set());
    setCraftedCompounds([]); // clear crafted compounds on full restart only
    resetQuestion();
  };

  const handleSelectQuestion = (idx) => {
    if (idx >= 0 && idx < questionsList.length) {
      setQuestionIndex(idx);
      resetQuestion();
    }
  };

  const handleSelectReactionType = (typeKey) => {
    if (typeKey === "custom") {
      const customStartIndex = questionsList.findIndex(
        q => q.isCustom || q.id?.startsWith?.("custom-") || q.type === "custom"
      );
      if (customStartIndex !== -1) {
        setQuestionIndex(customStartIndex);
        resetQuestion();
        return;
      }
    }

    const index = questionsList.findIndex(r => r.type === typeKey);
    if (index !== -1) {
      setQuestionIndex(index);
      resetQuestion();
    }
  };

  return (
    <div className={`lab-embed relative flex-1 min-h-0 w-full h-full overflow-hidden flex flex-col ${
      isDark ? "dark bg-slate-950 text-slate-100" : "bg-slate-50 text-slate-800"
    }`} data-batch="3" style={{ fontFamily: "var(--font-sans)" }}>

      {/* ── Modals ──────────────────────────────────────────────────────── */}
      <AnimatePresence>
        {showExplanation && (
          <ExplanationModal
            reaction={reaction}
            onNext={goToNext}
            onClose={() => setShowExplanation(false)}
            isLastQuestion={questionIndex + 1 >= totalQuestions}
            theme={theme}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showCompoundInfo && compoundInfoData && (
          <CompoundInfoModal
            data={compoundInfoData}
            onClose={() => { setShowCompoundInfo(false); setCompoundInfoData(null); }}
            theme={theme}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showFreeResult && freeReactionData && (
          <FreeReactionModal
            data={freeReactionData}
            reactantLabels={freeBeaker.map(b => {
              const atomPart = `${b.symbol || b.id}${(b.atomCount ?? 1) > 1 ? (b.atomCount) : ""}`;
              const molPrefix = freeMoleculeCount > 1 ? freeMoleculeCount : "";
              return `${molPrefix}${atomPart}`;
            })}
            onClose={() => { setShowFreeResult(false); setFreeReactionData(null); clearFreeBeaker(); }}
            theme={theme}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showCraftFailure && (
          <CraftFailureModal
            reason={craftFailureReason}
            elements={failedElements}
            onClose={() => setShowCraftFailure(false)}
            theme={theme}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {llmError && (
          <LlmErrorModal
            error={llmError}
            onClose={() => setLlmError(null)}
            theme={theme}
          />
        )}
      </AnimatePresence>

      {/* ── Header ──────────────────────────────────────────────────────── */}
      <LabHeader
        navigate={navigate}
        questionIndex={questionIndex}
        totalQuestions={totalQuestions}
        score={score}
        theme={theme}
        toggleTheme={toggleTheme}
        questionsList={questionsList}
        customQuestions={customQuestions}
        onSelectQuestion={handleSelectQuestion}
      />

      {/* ── Main grid ───────────────────────────────────────────────────── */}
      <main className={`flex-1 min-h-0 w-full px-4 py-3 grid ${activeTab === "free" ? "grid-cols-[250px_minmax(0,1fr)]" : "grid-cols-[250px_minmax(0,1fr)] lg:grid-cols-[250px_minmax(0,1fr)_230px] xl:grid-cols-[260px_minmax(0,1fr)_300px]"
        } gap-3 overflow-hidden`}>

        <InventoryPanel
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          hasCompoundsInInventory={hasCompoundsInInventory}
          craftingBeaker={craftingBeaker}
          addToCraftingBeaker={addToCraftingBeaker}
          craftedCompounds={craftedCompounds}
          reactionInventory={reaction.inventory}
          beaker={beaker}
          addToBeaker={addToBeaker}
          setCraftingStatus={setCraftingStatus}
          freeBeaker={freeBeaker}
          addToFreeBeaker={addToFreeBeaker}
          theme={theme}
        />

        <BeakerSection
          reaction={reaction}
          typeMeta={typeMeta}
          questionIndex={questionIndex}
          attempts={attempts}
          showHint={showHint}
          setShowHint={setShowHint}
          beaker={beaker}
          removeFromBeaker={removeFromBeaker}
          clearBeaker={clearBeaker}
          checkReaction={checkReaction}
          status={status}
          updateCoefficient={updateCoefficient}
          updateBuilderAtomCount={updateBuilderAtomCount}
          updateBeakerAtomCount={updateBuilderAtomCount}
          builderMoleculeCount={builderMoleculeCount}
          setBuilderMoleculeCount={setBuilderMoleculeCount}
          activeTab={activeTab}
          craftingBeaker={craftingBeaker}
          removeFromCraftingBeaker={removeFromCraftingBeaker}
          clearCraftingBeaker={clearCraftingBeaker}
          handleCraftCompound={handleCraftCompound}
          craftingStatus={craftingStatus}
          craftedMessage={craftedMessage}
          isCrafting={isCrafting}
          moleculeCount={moleculeCount}
          setMoleculeCount={setMoleculeCount}
          updateAtomCount={updateAtomCount}
          freeBeaker={freeBeaker}
          removeFromFreeBeaker={removeFromFreeBeaker}
          clearFreeBeaker={clearFreeBeaker}
          updateFreeCoefficient={updateFreeCoefficient}
          updateFreeAtomCount={updateFreeAtomCount}
          freeMoleculeCount={freeMoleculeCount}
          setFreeMoleculeCount={setFreeMoleculeCount}
          handleFreeReact={handleFreeReact}
          isFreeReacting={isFreeReacting}
          onNext={goToNext}
          setShowExplanation={setShowExplanation}
          isLastQuestion={questionIndex + 1 >= totalQuestions}
          theme={theme}
          llmError={llmError}
          onDismissLlmError={() => setLlmError(null)}
        />

        {activeTab !== "free" && (
          <div className="hidden lg:contents">
          <ReactionTypesPanel
            currentType={reaction.type}
            questionIndex={questionIndex}
            questionsList={questionsList}
            customQuestions={customQuestions}
            onSelectType={handleSelectReactionType}
            onSelectQuestion={handleSelectQuestion}
            theme={theme}
          />
          </div>
        )}

      </main>

    </div>
  );
}
