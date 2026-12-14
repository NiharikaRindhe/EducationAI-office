import { useState, useEffect, useCallback, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";
import {
  ArrowLeft, Plus, Trash2, Save,
  CheckCircle2, BookOpen, ChevronDown, ChevronUp, Eye, EyeOff,
  Copy, Download, Upload, Sparkles, HelpCircle, RefreshCw,
  Layers, Beaker, Atom, FileText, Check, AlertCircle, ChevronLeft, ChevronRight, ArrowRight,
  Database, Cloud, CloudOff, Loader2, CheckCheck, Sun, Moon, Search, X
} from "lucide-react";
import { BASIC_ELEMENTS } from "./ElementDb";
import {
  CUSTOM_QUESTIONS_KEY,
  isSupabaseConfigured,
  fetchQuestionsFromDb,
  upsertQuestionsToDb,
  deleteQuestionFromDb,
  clearAllQuestionsFromDb
} from "../../lib/labQuestionStore";

// ── API Endpoint ─────────────────────────────────────────────────────────────
// Upstream's standalone FastAPI service is ported into the platform API
// (chemistryLab.service.ts). The builder runs in the Teacher portal, so it
// calls the teacher route, with the bearer token every platform route needs.
const API = `${import.meta.env.VITE_API_URL ?? "http://localhost:4000/api"}/teacher/chemistry`;
const authHeaders = () => {
  const token = localStorage.getItem("eduai_access_token");
  return {
    "Content-Type": "application/json",
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };
};

// Helper to extract chemical element symbols from formula string
function extractElementsFromFormula(formula) {
  if (!formula) return [];
  const matches = formula.match(/[A-Z][a-z]?/g);
  return matches ? Array.from(new Set(matches)) : [];
}

// Map of elements for fast color and metadata lookup
const ELEMENT_MAP = new Map(BASIC_ELEMENTS.map(e => [e.symbol, e]));

// Helper to get curated color and dark variant for any element or compound
function getSubstanceColor(item) {
  if (!item) return { color: "#6366f1", dark: "#4f46e5" };
  if (item.color) return { color: item.color, dark: item.dark || item.color };
  if (item.symbol && ELEMENT_MAP.has(item.symbol)) {
    const e = ELEMENT_MAP.get(item.symbol);
    return { color: e.color, dark: e.dark };
  }
  if (item.id && ELEMENT_MAP.has(item.id)) {
    const e = ELEMENT_MAP.get(item.id);
    return { color: e.color, dark: e.dark };
  }
  const firstElem = item.symbol ? item.symbol.match(/[A-Z][a-z]?/) : null;
  if (firstElem && ELEMENT_MAP.has(firstElem[0])) {
    const e = ELEMENT_MAP.get(firstElem[0]);
    return { color: e.color, dark: e.dark };
  }
  return { color: "#6366f1", dark: "#4f46e5" };
}

// ── Reaction type options ─────────────────────────────────────────────────────
const REACTION_TYPES = [
  { id: "combination",         label: "Combination",         desc: "Two or more reactants combine to form a single product." },
  { id: "decomposition",       label: "Decomposition",       desc: "A single compound breaks down into two or more simpler substances." },
  { id: "single_displacement", label: "Single Displacement", desc: "A more reactive element displaces a less reactive element." },
  { id: "double_displacement", label: "Double Displacement", desc: "Two compounds exchange partners to form two new compounds." },
  { id: "combustion",          label: "Combustion",          desc: "Substance reacts rapidly with oxygen releasing energy." },
];

// ── Standard Curriculum Compounds for Mixing ─────────────────────────────────
const STANDARD_COMPOUNDS = [
  { id: "HCl",      symbol: "HCl",      label: "HCl",      name: "Hydrochloric Acid",        isCompound: true },
  { id: "H2SO4",    symbol: "H₂SO₄",    label: "H₂SO₄",    name: "Sulfuric Acid",             isCompound: true },
  { id: "HNO3",     symbol: "HNO₃",     label: "HNO₃",     name: "Nitric Acid",               isCompound: true },
  { id: "NaOH",     symbol: "NaOH",     label: "NaOH",     name: "Sodium Hydroxide",          isCompound: true },
  { id: "CuSO4",    symbol: "CuSO₄",    label: "CuSO₄",    name: "Copper(II) Sulfate",        isCompound: true },
  { id: "NaCl",     symbol: "NaCl",     label: "NaCl",     name: "Sodium Chloride",           isCompound: true },
  { id: "AgNO3",    symbol: "AgNO₃",    label: "AgNO₃",    name: "Silver Nitrate",            isCompound: true },
  { id: "CaCO3",    symbol: "CaCO₃",    label: "CaCO₃",    name: "Calcium Carbonate",         isCompound: true },
  { id: "H2O",      symbol: "H₂O",      label: "H₂O",      name: "Water",                     isCompound: true },
  { id: "H2O2",     symbol: "H₂O₂",     label: "H₂O₂",     name: "Hydrogen Peroxide",         isCompound: true },
  { id: "CH4",      symbol: "CH₄",      label: "CH₄",      name: "Methane",                   isCompound: true },
  { id: "CO2",      symbol: "CO₂",      label: "CO₂",      name: "Carbon Dioxide",            isCompound: true },
  { id: "MgO",      symbol: "MgO",      label: "MgO",      name: "Magnesium Oxide",           isCompound: true },
  { id: "CaO",      symbol: "CaO",      label: "CaO",      name: "Calcium Oxide (Quicklime)", isCompound: true },
  { id: "Na2CO3",   symbol: "Na₂CO₃",   label: "Na₂CO₃",   name: "Sodium Carbonate",          isCompound: true },
  { id: "ZnCl2",    symbol: "ZnCl₂",    label: "ZnCl₂",    name: "Zinc Chloride",             isCompound: true },
  { id: "FeSO4",    symbol: "FeSO₄",    label: "FeSO₄",    name: "Iron(II) Sulfate",          isCompound: true },
  { id: "BaCl2",    symbol: "BaCl₂",    label: "BaCl₂",    name: "Barium Chloride",           isCompound: true },
  { id: "Na2SO4",   symbol: "Na₂SO₄",   label: "Na₂SO₄",   name: "Sodium Sulfate",            isCompound: true },
  { id: "BaSO4",    symbol: "BaSO₄",    label: "BaSO₄",    name: "Barium Sulfate",            isCompound: true },
  { id: "AgCl",     symbol: "AgCl",     label: "AgCl",     name: "Silver Chloride",           isCompound: true },
  { id: "KI",       symbol: "KI",       label: "KI",       name: "Potassium Iodide",          isCompound: true },
  { id: "Pb(NO3)2", symbol: "Pb(NO₃)₂", label: "Pb(NO₃)₂", name: "Lead(II) Nitrate",         isCompound: true },
  { id: "PbI2",     symbol: "PbI₂",     label: "PbI₂",     name: "Lead(II) Iodide",           isCompound: true },
  { id: "KNO3",     symbol: "KNO₃",     label: "KNO₃",     name: "Potassium Nitrate",         isCompound: true },
  { id: "Cu(OH)2",  symbol: "Cu(OH)₂",  label: "Cu(OH)₂",  name: "Copper(II) Hydroxide",      isCompound: true },
];

// ── Preset Curriculum Templates ──────────────────────────────────────────────
const PRESET_TEMPLATES = [
  {
    title: "Zinc + Hydrochloric Acid",
    type: "single_displacement",
    question: "Zinc metal granules are dropped into hydrochloric acid in a test tube, liberating hydrogen gas bubbles. Which reactants are needed?",
    hint: "Combine a transition metal with a common strong halogen acid.",
    balancedEquation: "Zn + 2HCl → ZnCl₂ + H₂",
    explanation: "Zinc is more reactive than hydrogen in the activity series, so it displaces hydrogen from HCl to form aqueous zinc chloride (ZnCl₂) and hydrogen gas (H₂).",
    mechanism: [
      "Zinc metal (Zn) granules are dropped into aqueous hydrochloric acid (HCl).",
      "Because zinc has a higher oxidation potential than hydrogen, Zn atoms donate 2 valence electrons.",
      "Hydrogen ions (2H⁺) from the acid accept those electrons to form diatomic hydrogen gas (H₂), which bubbles out.",
      "The remaining Zn²⁺ and Cl⁻ ions dissolve in water to form aqueous zinc chloride (ZnCl₂)."
    ],
    correctReactants: [
      { id: "Zn", symbol: "Zn", name: "Zinc", coefficient: 1, atomCount: 1 },
      { id: "HCl", symbol: "HCl", label: "HCl", name: "Hydrochloric Acid", isCompound: true, coefficient: 2, atomCount: 1 },
    ],
  },
  {
    title: "Iron Nail in Copper Sulfate",
    type: "single_displacement",
    question: "An iron nail is immersed in a blue copper sulfate solution. Over time, the solution turns pale green and reddish copper deposits on the nail. Pick the reactants.",
    hint: "Think of an iron nail placed into a blue vitriol salt solution.",
    balancedEquation: "Fe + CuSO₄ → FeSO₄ + Cu",
    explanation: "Iron is more reactive than copper. It displaces copper from copper(II) sulfate (CuSO₄) solution, producing iron(II) sulfate (FeSO₄) and solid copper (Cu).",
    mechanism: [
      "An iron (Fe) nail is immersed in an aqueous blue copper(II) sulfate (CuSO₄) solution.",
      "Iron is higher than copper in the reactivity series, losing 2 electrons to form Fe²⁺ ions.",
      "Copper ions (Cu²⁺) accept the electrons and deposit as reddish solid elemental copper (Cu) on the nail.",
      "The blue Cu²⁺ color gradually fades into pale green as ferrous sulfate (FeSO₄) accumulates."
    ],
    correctReactants: [
      { id: "Fe", symbol: "Fe", name: "Iron", coefficient: 1, atomCount: 1 },
      { id: "CuSO4", symbol: "CuSO₄", label: "CuSO₄", name: "Copper(II) Sulfate", isCompound: true, coefficient: 1, atomCount: 1 },
    ],
  },
  {
    title: "Sodium Sulfate + Barium Chloride",
    type: "double_displacement",
    question: "A solution of sodium sulfate is mixed with barium chloride solution, producing an insoluble white precipitate of barium sulfate. Select the starting compounds.",
    hint: "Two aqueous salts exchange sulfate and chloride ions.",
    balancedEquation: "Na₂SO₄ + BaCl₂ → BaSO₄ + 2NaCl",
    explanation: "This is a double displacement precipitation reaction. Barium ions (Ba²⁺) and sulfate ions (SO₄²⁻) combine to form insoluble barium sulfate (BaSO₄) white precipitate.",
    mechanism: [
      "Aqueous solutions of sodium sulfate (Na₂SO₄) and barium chloride (BaCl₂) are mixed together.",
      "Both ionic salts dissociate completely into free solvated Na⁺, SO₄²⁻, Ba²⁺, and Cl⁻ ions.",
      "Barium ions (Ba²⁺) and sulfate ions (SO₄²⁻) have high lattice energy and combine immediately.",
      "Insoluble barium sulfate (BaSO₄) precipitates out as a dense white solid, while NaCl remains dissolved."
    ],
    correctReactants: [
      { id: "Na2SO4", symbol: "Na₂SO₄", label: "Na₂SO₄", name: "Sodium Sulfate", isCompound: true, coefficient: 1, atomCount: 1 },
      { id: "BaCl2", symbol: "BaCl₂", label: "BaCl₂", name: "Barium Chloride", isCompound: true, coefficient: 1, atomCount: 1 },
    ],
  },
  {
    title: "Silver Nitrate + Sodium Chloride",
    type: "double_displacement",
    question: "Colorless silver nitrate solution is mixed with sodium chloride solution to form a curdy white precipitate. Choose the two starting compounds.",
    hint: "Mix the silver salt with ordinary table salt.",
    balancedEquation: "AgNO₃ + NaCl → AgCl + NaNO₃",
    explanation: "Silver ions (Ag⁺) react with chloride ions (Cl⁻) in a double displacement exchange, instantly precipitating insoluble white silver chloride (AgCl).",
    mechanism: [
      "Colorless silver nitrate (AgNO₃) solution is combined with sodium chloride (NaCl) solution.",
      "In solution, free Ag⁺, NO₃⁻, Na⁺, and Cl⁻ ions collide in aqueous medium.",
      "The attraction between Ag⁺ and Cl⁻ produces insoluble silver chloride (AgCl).",
      "A curdy white precipitate forms instantly, leaving spectator Na⁺ and NO₃⁻ ions dissolved."
    ],
    correctReactants: [
      { id: "AgNO3", symbol: "AgNO₃", label: "AgNO₃", name: "Silver Nitrate", isCompound: true, coefficient: 1, atomCount: 1 },
      { id: "NaCl", symbol: "NaCl", label: "NaCl", name: "Sodium Chloride", isCompound: true, coefficient: 1, atomCount: 1 },
    ],
  },
  {
    title: "Water Synthesis",
    type: "combination",
    question: "Hydrogen gas burns in the presence of oxygen to form water droplets. Which reactants do you need in the beaker?",
    hint: "Think about the simplest gas in the universe and the gas that supports combustion.",
    balancedEquation: "2H₂ + O₂ → 2H₂O",
    explanation: "Two molecules of diatomic hydrogen (2H₂) react with one molecule of oxygen (O₂) to produce two molecules of water (2H₂O).",
    mechanism: [
      "Hydrogen gas (H₂) and oxygen gas (O₂) mix in the reaction chamber.",
      "An ignition spark provides activation energy, breaking the strong H–H and O=O bonds.",
      "Each oxygen atom shares electrons with two hydrogen atoms to form two covalent O–H bonds.",
      "The resulting polar H₂O molecules condense, releasing intense thermal energy."
    ],
    correctReactants: [
      { id: "H", symbol: "H", name: "Hydrogen", coefficient: 2, atomCount: 2 },
      { id: "O", symbol: "O", name: "Oxygen", coefficient: 1, atomCount: 2 },
    ],
  },
  {
    title: "Limestone Thermal Decomposition",
    type: "decomposition",
    question: "Limestone (calcium carbonate) is strongly heated in a lime kiln to produce quicklime and carbon dioxide gas. Select the reactant compound.",
    hint: "A common white sedimentary mineral made of calcium, carbon, and oxygen.",
    balancedEquation: "CaCO₃ → CaO + CO₂",
    explanation: "Thermal energy breaks down solid calcium carbonate (CaCO₃) into calcium oxide (quicklime, CaO) and releases carbon dioxide gas (CO₂).",
    mechanism: [
      "Solid calcium carbonate (CaCO₃) limestone is heated to high temperatures (above 840°C).",
      "Thermal energy destabilizes the planar carbonate ion (CO₃²⁻) within the crystal lattice.",
      "A C–O bond breaks, releasing gaseous carbon dioxide (CO₂) into the air.",
      "The remaining calcium and oxide ions reorganize into solid calcium oxide (CaO quicklime)."
    ],
    correctReactants: [
      { id: "CaCO3", symbol: "CaCO₃", label: "CaCO₃", name: "Calcium Carbonate", isCompound: true, coefficient: 1, atomCount: 1 },
    ],
  },
  {
    title: "Methane Combustion",
    type: "combustion",
    question: "Natural gas (methane) burns cleanly in oxygen gas to produce carbon dioxide and steam. Select the starting substances.",
    hint: "Hydrocarbon fuel CH₄ plus oxygen gas.",
    balancedEquation: "CH₄ + 2O₂ → CO₂ + 2H₂O",
    explanation: "One molecule of methane reacts with two molecules of oxygen gas to undergo complete combustion, yielding carbon dioxide and water vapor with great heat.",
    mechanism: [
      "Methane gas (CH₄) mixes with diatomic oxygen (O₂) in the presence of an ignition source.",
      "All four C–H single bonds in methane and the double bonds in O₂ molecules are cleaved.",
      "Carbon forms very stable double bonds with oxygen to generate carbon dioxide (CO₂).",
      "Hydrogen atoms pair with oxygen to yield water vapor (H₂O), liberating immense heat and light."
    ],
    correctReactants: [
      { id: "CH4", symbol: "CH₄", label: "CH₄", name: "Methane", isCompound: true, coefficient: 1, atomCount: 1 },
      { id: "O", symbol: "O", name: "Oxygen", coefficient: 2, atomCount: 2 },
    ],
  },
];

// ── Element Categories for quick filtering ───────────────────────────────────
const ELEMENT_CATEGORIES = [
  { id: "all", label: "All Elements" },
  { id: "nonmetals", label: "Nonmetals" },
  { id: "metals", label: "Metals" },
  { id: "gases", label: "Gases" },
  { id: "halogens", label: "Halogens" },
];

const GAS_SYMBOLS = new Set(["H", "He", "N", "O", "F", "Ne", "Cl", "Ar", "Kr", "Xe", "Rn", "Og"]);
const HALOGEN_SYMBOLS = new Set(["F", "Cl", "Br", "I", "At", "Ts"]);
const NONMETAL_SYMBOLS = new Set(["H", "C", "N", "O", "P", "S", "Se", "F", "Cl", "Br", "I", "At", "Ts", "He", "Ne", "Ar", "Kr", "Xe", "Rn", "Og"]);

function toSubscript(num) {
  const subs = {
    "0": "₀", "1": "₁", "2": "₂", "3": "₃", "4": "₄",
    "5": "₅", "6": "₆", "7": "₇", "8": "₈", "9": "₉"
  };
  return String(num).split("").map(c => subs[c] || c).join("");
}

function toSubscriptFormula(formulaStr) {
  if (!formulaStr) return "";
  return formulaStr.replace(/\d+/g, match => toSubscript(match));
}

function formatFormula(coeff, symbol, atomCount, isCompound = false, label = null) {
  const c = coeff > 1 ? coeff : "";
  if (isCompound) {
    return `${c}${label || symbol}`;
  }
  const sub = atomCount > 1 ? toSubscript(atomCount) : "";
  return `${c}${symbol}${sub}`;
}

function blankQuestion(id) {
  return {
    id: `custom-${id}`,
    question: "",
    hint: "",
    type: "combination",
    correctReactants: [],
    balancedEquation: "",
    explanation: "",
    mechanism: [""],
    classNums: [9, 10],
    isCustom: true,
  };
}

// ── Sample Question JSON & LLM Generation Prompt ─────────────────────────────
const SAMPLE_QUESTIONS_JSON = [
  {
    "id": "custom-001",
    "question": "2H₂ + O₂ → 2H₂O",
    "hint": "Identify the two substances that combine to form water.",
    "type": "combination",
    "correctReactants": [
      {
        "id": "H2",
        "symbol": "H₂",
        "label": "H₂",
        "name": "Hydrogen",
        "color": "#0ea5e9",
        "dark": "#0369a1",
        "isCompound": false,
        "coefficient": 2,
        "atomCount": 2
      },
      {
        "id": "O2",
        "symbol": "O₂",
        "label": "O₂",
        "name": "Oxygen",
        "color": "#22c55e",
        "dark": "#15803d",
        "isCompound": false,
        "coefficient": 1,
        "atomCount": 2
      }
    ],
    "balancedEquation": "2H₂ + O₂ → 2H₂O",
    "explanation": "Hydrogen combines with oxygen to form water. Two hydrogen molecules react with one oxygen molecule to produce two water molecules.",
    "mechanism": [
      ""
    ],
    "isCustom": true
  }
];

export default function TeacherQuestionBuilder() {
  const navigate = useNavigate();

  // ── Theme State ────────────────────────────────────────────────────────────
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
      try {
        localStorage.setItem("chem_theme", next);
      } catch { /* ignore */ }
      if (next === "dark") {
        document.documentElement.classList.add("dark");
      } else {
        document.documentElement.classList.remove("dark");
      }
      return next;
    });
  };

  const isDark = theme === "dark";

  const [questions, setQuestions] = useState(() => {
    try {
      const stored = localStorage.getItem(CUSTOM_QUESTIONS_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch { /* ignore */ }
    return [blankQuestion(Date.now())];
  });

  const [activeIndex, setActiveIndex] = useState(0);
  const [activeTab, setActiveTab] = useState("prompt"); // "prompt" | "reactants" | "equation"
  const [substanceMode, setSubstanceMode] = useState("elements"); // "elements" | "compounds"
  const [elementCategory, setElementCategory] = useState("all");
  const [elementSearch, setElementSearch] = useState("");
  const [compoundSearch, setCompoundSearch] = useState("");
  const [customCompoundsList, setCustomCompoundsList] = useState([]);
  const [newCompoundFormula, setNewCompoundFormula] = useState("");
  const [newCompoundName, setNewCompoundName] = useState("");
  const [isAddingCompound, setIsAddingCompound] = useState(false);
  const [isValidatingCompound, setIsValidatingCompound] = useState(false);
  const [compoundValidationErr, setCompoundValidationErr] = useState(null);
  const [showStudentPreview, setShowStudentPreview] = useState(false);
  const [templatesOpen, setTemplatesOpen] = useState(false);
  const [importExportOpen, setImportExportOpen] = useState(false);
  const [importJsonText, setImportJsonText] = useState("");
  const [copiedType, setCopiedType] = useState(null); // "sample" | "export" | null
  const [savedToast, setSavedToast] = useState(false);
  const [toastMessage, setToastMessage] = useState("");
  
  const [isSyncing, setIsSyncing] = useState(false);
  const [activeMechPage, setActiveMechPage] = useState(0);

  // Safe active question pointer
  const activeQ = questions[activeIndex] || questions[0] || blankQuestion(Date.now());

  useEffect(() => {
    setActiveMechPage(0);
  }, [activeIndex]);

  const rawMechanism = activeQ.mechanism;
  const mechanismSteps = useMemo(() => {
    if (Array.isArray(rawMechanism) && rawMechanism.length > 0) {
      return rawMechanism;
    }
    if (typeof activeQ.explanation === "string" && activeQ.explanation.trim().length > 0) {
      if (activeQ.explanation.startsWith("__MECHANISM_JSON__")) {
        try {
          const parsed = JSON.parse(activeQ.explanation.replace("__MECHANISM_JSON__", ""));
          if (Array.isArray(parsed) && parsed.length > 0) return parsed;
        } catch { /* ignore */ }
      }
      const splitLines = activeQ.explanation.split(/\n\n+/).filter(Boolean);
      if (splitLines.length > 0) return splitLines;
      return [activeQ.explanation];
    }
    return [""];
  }, [rawMechanism, activeQ.explanation]);

  const safeMechPage = Math.min(activeMechPage, Math.max(0, mechanismSteps.length - 1));

  const updateMechanismStep = (stepIdx, text) => {
    const next = [...mechanismSteps];
    next[stepIdx] = text;
    updateActiveQuestion({
      mechanism: next,
      explanation: next.filter(Boolean).join("\n\n")
    });
  };

  const addMechanismPage = () => {
    const next = [...mechanismSteps, ""];
    updateActiveQuestion({
      mechanism: next,
      explanation: next.filter(Boolean).join("\n\n")
    });
    setActiveMechPage(next.length - 1);
  };

  const removeMechanismPage = (stepIdx) => {
    if (mechanismSteps.length <= 1) return;
    const next = mechanismSteps.filter((_, idx) => idx !== stepIdx);
    updateActiveQuestion({
      mechanism: next,
      explanation: next.filter(Boolean).join("\n\n")
    });
    setActiveMechPage(prev => Math.min(prev, next.length - 1));
  };

  // ── Sync with Supabase on mount ─────────────────────────────────────────────
  useEffect(() => {
    let isMounted = true;
    setIsSyncing(true);
    fetchQuestionsFromDb().then(res => {
      if (!isMounted) return;
      setIsSyncing(false);
      if (res.data && Array.isArray(res.data) && res.data.length > 0) {
        setQuestions(res.data);
      }
    }).catch(err => {
      if (!isMounted) return;
      setIsSyncing(false);
      console.warn("Error fetching Supabase questions:", err);
    });
    return () => { isMounted = false; };
  }, []);

  // Filtered elements for picker (all 118 elements)
  const filteredElements = useMemo(() => {
    return BASIC_ELEMENTS.filter(el => {
      const matchSearch =
        el.symbol.toLowerCase().includes(elementSearch.toLowerCase()) ||
        el.name.toLowerCase().includes(elementSearch.toLowerCase()) ||
        String(el.atomicNum).includes(elementSearch.trim());
      if (!matchSearch) return false;

      if (elementCategory === "gases") return GAS_SYMBOLS.has(el.symbol);
      if (elementCategory === "halogens") return HALOGEN_SYMBOLS.has(el.symbol);
      if (elementCategory === "nonmetals") return NONMETAL_SYMBOLS.has(el.symbol);
      if (elementCategory === "metals") return !NONMETAL_SYMBOLS.has(el.symbol);
      return true;
    });
  }, [elementSearch, elementCategory]);

  // Combined compound catalog (Standard + Teacher Custom)
  const allCompounds = useMemo(() => {
    return [...STANDARD_COMPOUNDS, ...customCompoundsList];
  }, [customCompoundsList]);

  const filteredCompounds = useMemo(() => {
    return allCompounds.filter(comp => {
      const q = compoundSearch.toLowerCase().trim();
      if (!q) return true;
      return (
        comp.name.toLowerCase().includes(q) ||
        comp.symbol.toLowerCase().includes(q) ||
        (comp.label && comp.label.toLowerCase().includes(q)) ||
        comp.id.toLowerCase().includes(q)
      );
    });
  }, [allCompounds, compoundSearch]);

  // Update active question patch
  const updateActiveQuestion = useCallback((patch) => {
    setQuestions(prev => prev.map((q, idx) => idx === activeIndex ? { ...q, ...patch } : q));
  }, [activeIndex]);

  // Question List Management
  const addQuestion = () => {
    const newQ = blankQuestion(Date.now());
    setQuestions(prev => [...prev, newQ]);
    setActiveIndex(questions.length);
    setActiveTab("prompt");
  };

  const duplicateQuestion = (index) => {
    const source = questions[index];
    const clone = {
      ...source,
      id: `custom-${Date.now()}`,
      question: source.question ? `${source.question} (Copy)` : "",
      mechanism: Array.isArray(source.mechanism)
        ? [...source.mechanism]
        : (source.explanation ? [source.explanation] : [""]),
    };
    setQuestions(prev => {
      const copy = [...prev];
      copy.splice(index + 1, 0, clone);
      return copy;
    });
    setActiveIndex(index + 1);
    setActiveMechPage(0);
  };

  // ── Delete Question ────────────────────────────────────────────────────────
  const deleteQuestion = async (index) => {
    const targetQ = questions[index];
    
    if (questions.length <= 1) {
      if (targetQ?.id) {
        setIsSyncing(true);
        await deleteQuestionFromDb(targetQ.id);
        setIsSyncing(false);
      }
      setQuestions([blankQuestion(Date.now())]);
      setActiveIndex(0);
      setToastMessage("Question reset");
      setSavedToast(true);
      setTimeout(() => setSavedToast(false), 2500);
      return;
    }

    if (targetQ?.id) {
      setIsSyncing(true);
      const res = await deleteQuestionFromDb(targetQ.id);
      setIsSyncing(false);
      if (res.source === "supabase") {
        setToastMessage("Deleted from database");
      } else {
        setToastMessage("Deleted locally");
      }
      setSavedToast(true);
      setTimeout(() => setSavedToast(false), 2500);
    }

    setQuestions(prev => prev.filter((_, i) => i !== index));
    if (activeIndex >= index && activeIndex > 0) {
      setActiveIndex(activeIndex - 1);
    }
  };

  const moveQuestion = (from, to) => {
    if (to < 0 || to >= questions.length) return;
    setQuestions(prev => {
      const copy = [...prev];
      const [removed] = copy.splice(from, 1);
      copy.splice(to, 0, removed);
      return copy;
    });
    setActiveIndex(to);
  };

  // Add / Remove Reactant
  const toggleReactant = (item) => {
    const isCompound = !!item.isCompound;
    const itemId = item.id || item.symbol;
    const exists = activeQ.correctReactants.some(r => (r.id ? r.id === itemId : r.symbol === item.symbol));
    if (exists) {
      updateActiveQuestion({
        correctReactants: activeQ.correctReactants.filter(r => (r.id ? r.id !== itemId : r.symbol !== item.symbol)),
      });
    } else {
      const meta = getSubstanceColor(item);
      const newReactant = isCompound ? {
        id: itemId,
        symbol: item.symbol || item.label || itemId,
        label: item.label || item.symbol || itemId,
        name: item.name,
        color: meta.color,
        dark: meta.dark,
        isCompound: true,
        coefficient: item.coefficient || 1,
        atomCount: 1,
      } : {
        id: item.id,
        symbol: item.symbol,
        name: item.name,
        color: meta.color,
        dark: meta.dark,
        atomicNum: item.atomicNum,
        coefficient: item.coefficient || 1,
        atomCount: item.atomCount || (GAS_SYMBOLS.has(item.symbol) && !["He", "Ne", "Ar", "Kr", "Xe"].includes(item.symbol) ? 2 : 1),
      };

      updateActiveQuestion({
        correctReactants: [...activeQ.correctReactants, newReactant],
      });
    }
  };

  const updateReactantValue = (listKey, itemIdx, patch) => {
    const list = activeQ[listKey] || [];
    const updated = list.map((item, idx) => idx === itemIdx ? { ...item, ...patch } : item);
    updateActiveQuestion({ [listKey]: updated });
  };

  const handleAddCustomCompound = async () => {
    const rawFormula = newCompoundFormula.trim();
    if (!rawFormula) return;

    setIsValidatingCompound(true);
    setCompoundValidationErr(null);

    const knownMatch = STANDARD_COMPOUNDS.find(
      c => c.id.toLowerCase() === rawFormula.toLowerCase() ||
           c.symbol.toLowerCase() === rawFormula.toLowerCase() ||
           c.name.toLowerCase() === rawFormula.toLowerCase()
    );
    if (knownMatch) {
      setIsValidatingCompound(false);
      toggleReactant(knownMatch);
      setNewCompoundFormula("");
      setNewCompoundName("");
      setIsAddingCompound(false);
      setToastMessage(`Added ${knownMatch.name} (${knownMatch.symbol})`);
      setSavedToast(true);
      setTimeout(() => setSavedToast(false), 2500);
      return;
    }

    try {
      const parsedElements = extractElementsFromFormula(rawFormula);
      const res = await fetch(`${API}/craft_compound`, {
        method: "POST",
        headers: authHeaders(),
        body: JSON.stringify({
          elements: parsedElements.length > 0 ? parsedElements : [rawFormula],
          attempted_formula: rawFormula,
        }),
      });

      if (!res.ok) {
        throw new Error(`Server returned HTTP ${res.status}`);
      }

      const data = await res.json();
      setIsValidatingCompound(false);

      if (data.success) {
        const finalFormula = data.formula || rawFormula;
        const formatted = toSubscriptFormula(finalFormula);
        const newComp = {
          id: finalFormula,
          symbol: formatted,
          label: formatted,
          name: data.compound_name || newCompoundName.trim() || finalFormula,
          isCompound: true,
          coefficient: 1,
          atomCount: 1,
        };

        setCustomCompoundsList(prev => [...prev.filter(c => c.id !== newComp.id), newComp]);
        toggleReactant(newComp);
        setNewCompoundFormula("");
        setNewCompoundName("");
        setIsAddingCompound(false);
        setToastMessage(`Added ${newComp.name} (${newComp.symbol})`);
        setSavedToast(true);
        setTimeout(() => setSavedToast(false), 2500);
      } else {
        setCompoundValidationErr(
          data.failure_reason ||
          `"${rawFormula}" is not a chemically stable neutral compound. Check valence and ensure you aren't attempting an isolated ion.`
        );
      }
    } catch (err) {
      setIsValidatingCompound(false);
      console.warn("Compound validation error:", err);
      setCompoundValidationErr(
        "Could not verify compound with AI backend. Please check backend connection or formula syntax."
      );
    }
  };

  // Auto-generate equation
  const generatedEquation = useMemo(() => {
    if (!activeQ.correctReactants.length) return "";
    const reactantPart = activeQ.correctReactants
      .map(r => formatFormula(r.coefficient, r.symbol, r.atomCount, r.isCompound, r.label))
      .join(" + ");
    return `${reactantPart} → Product`;
  }, [activeQ.correctReactants]);

  // Load Preset Template
  const loadPreset = (template) => {
    const newQ = {
      id: `custom-${Date.now()}`,
      question: template.question,
      hint: template.hint,
      type: template.type,
      correctReactants: template.correctReactants || [],
      balancedEquation: template.balancedEquation,
      explanation: template.explanation,
      mechanism: template.mechanism || (template.explanation ? [template.explanation] : [""]),
      isCustom: true,
    };
    setQuestions(prev => [...prev, newQ]);
    setActiveIndex(questions.length);
    setActiveMechPage(0);
    setTemplatesOpen(false);
  };

  // ── Save Questions ─────────────────────────────────────────────────────────
  const handleSave = async () => {
    const valid = questions.filter(q => q.question.trim() && q.correctReactants.length > 0);
    if (valid.length === 0) {
      alert("Please ensure at least one question has a challenge prompt and at least one correct reactant.");
      return;
    }

    setIsSyncing(true);
    const res = await upsertQuestionsToDb(valid);
    setIsSyncing(false);
    if (!res.success) {
      alert(`Could not save the questions: ${res.error}`);
      return;
    }
    setToastMessage(`Question sheet saved (${valid.length} question${valid.length !== 1 ? 's' : ''})`);
    setSavedToast(true);
    setTimeout(() => setSavedToast(false), 1000);
  };

  // ── Clear All Questions ───────────────────────────────────────────────────
  const handleClearAll = async () => {
    if (!window.confirm("Clear all custom questions? This action cannot be undone.")) return;
    setIsSyncing(true);
    await clearAllQuestionsFromDb();
    setIsSyncing(false);
    setQuestions([blankQuestion(Date.now())]);
    setActiveIndex(0);
    setToastMessage("All questions cleared");
    setSavedToast(true);
    setTimeout(() => setSavedToast(false), 2500);
  };

  // Export & Import
  const handleExportJson = () => {
    const jsonStr = JSON.stringify(questions, null, 2);
    navigator.clipboard.writeText(jsonStr);
    setCopiedType("export");
    setTimeout(() => setCopiedType(null), 2200);
    setToastMessage("Question JSON copied to clipboard!");
    setSavedToast(true);
    setTimeout(() => setSavedToast(false), 2000);
  };

  const handleCopySampleJson = () => {
    const jsonStr = JSON.stringify(SAMPLE_QUESTIONS_JSON, null, 2);
    navigator.clipboard.writeText(jsonStr);
    setCopiedType("sample");
    setTimeout(() => setCopiedType(null), 2200);
    setToastMessage("Sample JSON copied to clipboard!");
    setSavedToast(true);
    setTimeout(() => setSavedToast(false), 2000);
  };

  const handleDownloadFile = () => {
    const jsonStr = JSON.stringify(questions, null, 2);
    const blob = new Blob([jsonStr], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `chemistry-custom-questions-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImportJson = async () => {
    try {
      const parsed = JSON.parse(importJsonText.trim());

      // Support array of questions, wrapper objects ({ questions: [...] } / { data: [...] }), or a single question object
      let incomingList = [];
      if (Array.isArray(parsed)) {
        incomingList = parsed;
      } else if (parsed && Array.isArray(parsed.questions)) {
        incomingList = parsed.questions;
      } else if (parsed && Array.isArray(parsed.data)) {
        incomingList = parsed.data;
      } else if (parsed && typeof parsed === "object" && (parsed.question !== undefined || parsed.correctReactants !== undefined || parsed.type !== undefined)) {
        incomingList = [parsed];
      } else {
        alert("Invalid JSON format. Expected a question object or an array of question objects.");
        return;
      }

      if (incomingList.length === 0) {
        alert("No questions found in the imported JSON.");
        return;
      }

      // Track existing IDs to ensure no collisions
      const existingIds = new Set(questions.map(q => String(q.id)));

      // Normalize each incoming question
      const normalizedIncoming = incomingList.map((q, idx) => {
        let uniqueId = q.id ? String(q.id) : `custom-${Date.now()}-${idx}-${Math.random().toString(36).slice(2, 6)}`;
        if (existingIds.has(uniqueId)) {
          uniqueId = `custom-${Date.now()}-${idx}-${Math.random().toString(36).slice(2, 6)}`;
        }
        existingIds.add(uniqueId);

        let mechanism = Array.isArray(q.mechanism) ? q.mechanism : (q.mechanism ? [String(q.mechanism)] : [""]);
        let explanation = q.explanation || mechanism.filter(Boolean).join("\n\n") || "";

        return {
          id: uniqueId,
          question: q.question || "",
          hint: q.hint || "",
          type: q.type || "combination",
          correctReactants: Array.isArray(q.correctReactants) ? q.correctReactants : (Array.isArray(q.correct_reactants) ? q.correct_reactants : []),
          balancedEquation: q.balancedEquation || q.balanced_equation || "",
          explanation,
          mechanism,
          classNums: Array.isArray(q.classNums) && q.classNums.some(n => n === 9 || n === 10)
            ? q.classNums.filter(n => n === 9 || n === 10)
            : [9, 10],
          isCustom: true,
        };
      });

      // If the current list only has one untouched empty starter question, replace it; otherwise append
      const isOnlyEmptyBlank =
        questions.length === 1 &&
        !questions[0].question?.trim() &&
        (!questions[0].correctReactants || questions[0].correctReactants.length === 0);

      const mergedQuestions = isOnlyEmptyBlank
        ? normalizedIncoming
        : [...questions, ...normalizedIncoming];

      const newActiveIndex = isOnlyEmptyBlank ? 0 : questions.length;

      setQuestions(mergedQuestions);
      setActiveIndex(newActiveIndex);
      setImportExportOpen(false);
      setImportJsonText("");

      setIsSyncing(true);
      const saveRes = await upsertQuestionsToDb(
        mergedQuestions.filter(q => q.question.trim() && q.correctReactants.length > 0)
      );
      setIsSyncing(false);
      if (!saveRes.success) {
        alert(`Imported, but saving failed: ${saveRes.error}`);
        return;
      }

      const count = normalizedIncoming.length;
      alert(`Successfully imported and appended ${count} ${count === 1 ? "question" : "questions"}!`);
    } catch {
      alert("JSON parsing error. Please check your syntax.");
    }
  };

  const validCount = questions.filter(q => q.question.trim() && q.correctReactants.length > 0).length;

  return (
    <div
      className={`lab-embed relative flex-1 min-h-0 w-full h-full flex flex-col overflow-hidden font-sans select-none ${
        isDark ? "dark bg-slate-950 text-slate-100" : "bg-slate-50 text-slate-900"
      }`}
    >
      {/* ── FLOATING SAVE ANIMATION & TOAST NOTIFICATION ── */}
      {/* <AnimatePresence>
        {savedToast && (
          <motion.div
            initial={{ opacity: 0, y: -24, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -16, scale: 0.94 }}
            transition={{ type: "spring", stiffness: 450, damping: 26 }}
            className="fixed top-5 left-1/2 -translate-x-1/2 z-50 pointer-events-none select-none"
          >
            <div
              className={`flex items-center gap-3 px-4 py-2.5 rounded-lg border shadow-xl backdrop-blur-md overflow-hidden relative ${
                isDark
                  ? "bg-slate-900/95 border-emerald-500/40 text-slate-100 shadow-black/50"
                  : "bg-white/95 border-emerald-400 text-slate-900 shadow-slate-900/10"
              }`}
            >
              <div className="relative flex items-center justify-center shrink-0">
                <motion.div
                  initial={{ scale: 0, rotate: -35 }}
                  animate={{ scale: [0, 1.25, 1], rotate: 0 }}
                  transition={{ duration: 0.35, ease: "easeOut" }}
                  className="w-7 h-7 rounded-full bg-emerald-500 flex items-center justify-center text-white shadow-xs shadow-emerald-500/40"
                >
                  <Check size={15} strokeWidth={2.5} />
                </motion.div>
                <motion.span
                  initial={{ scale: 0.8, opacity: 0.9 }}
                  animate={{ scale: 2.1, opacity: 0 }}
                  transition={{ duration: 0.85, ease: "easeOut" }}
                  className="absolute inset-0 rounded-full border-2 border-emerald-500 pointer-events-none"
                />
              </div>

              <div className="flex flex-col pr-1">
                <span className="text-xs font-bold leading-tight flex items-center gap-1.5">
                  {toastMessage || "Question Sheet Saved"}
                </span>
                <span className={`text-[10px] leading-tight mt-0.5 ${isDark ? "text-slate-400" : "text-slate-500"}`}>
                  {toastMessage?.toLowerCase().includes("saved")
                    ? "Changes saved to storage & ready for lab"
                    : "Sheet updated successfully"}
                </span>
              </div>

              <motion.div
                initial={{ width: "100%" }}
                animate={{ width: "0%" }}
                transition={{ duration: 2.8, ease: "linear" }}
                className="absolute bottom-0 left-0 h-[2.5px] bg-emerald-500"
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence> */}

      {/* ── Top Header Bar (Crisp, Low Radius) ────────────────────────────── */}
      <header className={`shrink-0 h-13 border-b px-4 flex items-center justify-between z-20 ${
        isDark ? "bg-slate-900/90 border-slate-700 text-slate-100" : "bg-white/90 border-slate-200 text-slate-900"
      }`}>
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate("/teacher/dashboard")}
            className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-xs font-medium cursor-pointer ${
              isDark ? "text-slate-400 hover:text-slate-100 hover:bg-slate-800" : "text-slate-600 hover:text-slate-900 hover:bg-slate-100"
            }`}
          >
            <ArrowLeft size={14} />
          </button>
          
          <div className={`h-4 w-px ${isDark ? "bg-slate-700" : "bg-slate-400"}`} />

          <div className="flex items-center gap-2">
            <h1 className={`text-xs font-bold tracking-tight ${isDark ? "text-slate-100" : "text-slate-900"}`}>
              Question Builder
            </h1>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {/* Import / Export (Symbol Button) */}
          <button
            onClick={() => setImportExportOpen(true)}
            className={`p-1.5 rounded-md border cursor-pointer ${
              isDark
                ? "bg-slate-900 hover:bg-slate-800 text-slate-300 border-slate-700"
                : "bg-white hover:bg-slate-50 text-slate-600 border-slate-200"
            }`}
            title="Import / Export Questions"
          >
            <Download size={13} />
          </button>

          {/* Student Preview Toggle */}
          <button
            onClick={() => setShowStudentPreview(v => !v)}
            className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-xs font-medium border cursor-pointer ${
              showStudentPreview
                ? isDark ? "bg-slate-800 border-slate-600 text-white" : "bg-slate-200 border-slate-200 text-slate-900"
                : isDark ? "bg-slate-900 border-slate-700 text-slate-400 hover:text-slate-200" : "bg-white border-slate-200 text-slate-600 hover:text-slate-900"
            }`}
          >
            {showStudentPreview ? <EyeOff size={13} /> : <Eye size={13} />}
            {/* <span>Preview</span> */}
          </button>

          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            className={`p-1.5 rounded-md border cursor-pointer ${
              isDark ? "bg-slate-900 hover:bg-slate-800 border-slate-700 text-slate-300" : "bg-white hover:bg-slate-50 border-slate-200 text-slate-600"
            }`}
            title={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
          >
            {isDark ? <Sun size={13} /> : <Moon size={13} />}
          </button>
        </div>
      </header>

      {/* ── Main Work Area ───────────────────────────────────────────────── */}
      <div className="flex-1 min-h-0 flex overflow-hidden">
        
        {/* ── LEFT SIDEBAR: Minimal Questions List ────────────────────────── */}
        <aside className={`w-64 border-r flex flex-col shrink-0 ${
          isDark ? "bg-slate-900/50 border-slate-700" : "bg-white border-slate-200"
        }`}>
          {/* Header */}
          <div className={`p-3 border-b flex items-center justify-between ${
            isDark ? "border-slate-700" : "border-slate-200"
          }`}>
            <span className={`text-xs font-semibold ${isDark ? "text-slate-400" : "text-slate-700"}`}>
              Questions ({questions.length})
            </span>
            <button
              onClick={addQuestion}
              className={`flex items-center gap-1 px-2 py-1 rounded text-xs font-semibold cursor-pointer ${
                isDark ? "bg-slate-800 hover:bg-slate-700 text-slate-200" : "bg-slate-100 hover:bg-slate-200 text-slate-800"
              }`}
            >
              <Plus size={12} />
              <span>Add</span>
            </button>
          </div>

          {/* Question List */}
          <div className="flex-1 min-h-0 overflow-y-auto p-2 space-y-1.5">
            {questions.map((q, idx) => {
              const isSelected = idx === activeIndex;
              const isReady = q.question.trim() && q.correctReactants.length > 0;
              const typeMeta = REACTION_TYPES.find(t => t.id === q.type) || REACTION_TYPES[0];

              return (
                <div
                  key={q.id || idx}
                  onClick={() => setActiveIndex(idx)}
                  className={`group relative p-2.5 rounded-md border cursor-pointer ${
                    isSelected
                      ? isDark
                        ? "bg-slate-800 border-slate-600 text-white"
                        : "bg-slate-100 border-slate-300 text-slate-900"
                      : isDark
                        ? "bg-slate-900/40 border-slate-700 hover:border-slate-600 text-slate-300"
                        : "bg-white border-slate-200 hover:border-slate-300 text-slate-700"
                  }`}
                >
                  <div className="flex items-center justify-between gap-1 mb-1">
                    <div className="flex items-center gap-1.5 min-w-0">
                      <span className={`text-[10px] font-bold font-mono px-1 py-0.2 rounded ${
                        isSelected
                          ? isDark ? "bg-slate-700 text-slate-200" : "bg-slate-200 text-slate-800"
                          : isDark ? "bg-slate-800 text-slate-400" : "bg-slate-100 text-slate-600"
                      }`}>
                        Q{idx + 1}
                      </span>
                      <span className={`text-[11px] font-medium truncate ${isDark ? "text-slate-400" : "text-slate-600"}`}>
                        {typeMeta.label}
                      </span>
                    </div>

                    <span className={`text-[9px] font-medium px-1 rounded ${
                      isReady
                        ? isDark ? "text-emerald-400 bg-emerald-950/40" : "text-emerald-700 bg-emerald-50"
                        : isDark ? "text-slate-500" : "text-slate-400"
                    }`}>
                      {isReady ? "Ready" : "Draft"}
                    </span>
                  </div>

                  <p className="text-xs font-medium line-clamp-1 mb-1.5">
                    {q.question.trim() || <span className="italic text-slate-400">Untitled Question</span>}
                  </p>

                  <div className="flex items-center justify-between text-[10px] text-slate-400">
                    <span className="truncate font-mono">
                      {q.correctReactants.length > 0
                        ? q.correctReactants.map(r => formatFormula(r.coefficient, r.symbol, r.atomCount, r.isCompound, r.label)).join(" + ")
                        : "No reactants"}
                    </span>

                    {/* Quick action buttons on hover */}
                    <div className="flex items-center gap-0.5 opacity-0 group-hover:opacity-100 transition-opacity ml-1">
                      <button
                        onClick={(e) => { e.stopPropagation(); duplicateQuestion(idx); }}
                        title="Duplicate"
                        className={`p-0.5 rounded cursor-pointer ${isDark ? "hover:text-slate-100" : "hover:text-slate-900"}`}
                      >
                        <Copy size={11} />
                      </button>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          if (window.confirm(`Delete question Q${idx + 1}?`)) {
                            deleteQuestion(idx);
                          }
                        }}
                        title="Delete"
                        className="p-0.5 rounded hover:text-red-500 cursor-pointer"
                      >
                        <Trash2 size={11} />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Footer */}
          <div className={`p-2.5 border-t flex items-center justify-between text-[11px] ${
            isDark ? "border-slate-700 text-slate-400" : "border-slate-200 text-slate-500"
          }`}>
            <span>{validCount} of {questions.length} complete</span>
            <button
              onClick={handleClearAll}
              className="text-slate-400 hover:text-red-500 cursor-pointer"
            >
              Clear All
            </button>
          </div>
        </aside>

        {/* ── CENTER: Clean Minimal Editor ─────────────────────────────────── */}
        <main className={`flex-1 min-h-0 flex flex-col overflow-hidden ${
          isDark ? "bg-slate-950" : "bg-slate-50"
        }`}>
          {/* Clean Stepper / Tab Nav */}
          <div className={`shrink-0 px-6 py-2.5 border-b flex items-center justify-between ${
            isDark ? "bg-slate-900/60 border-slate-700" : "bg-white border-slate-200"
          }`}>
            <div className="flex items-center gap-2">
              <span className={`text-xs font-bold ${isDark ? "text-slate-100" : "text-slate-900"}`}>
                Question {activeIndex + 1}
              </span>
            </div>

            <div className={`flex items-center gap-1 p-0.5 rounded-md border ${
              isDark ? "bg-slate-950 border-slate-700" : "bg-slate-100 border-slate-200"
            }`}>
              {[
                { id: "prompt", label: "1. Prompt & Type" },
                { id: "reactants", label: "2. Reactants" },
                { id: "equation", label: "3. Equation & Mechanism" },
              ].map(tab => {
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`px-3 py-1 rounded text-xs font-medium cursor-pointer ${
                      isActive
                        ? isDark
                          ? "bg-slate-800 text-white"
                          : "bg-white text-slate-900 shadow-xs"
                        : isDark
                          ? "text-slate-400 hover:text-slate-200"
                          : "text-slate-600 hover:text-slate-900"
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Tab Body - Full Screen Height */}
          <div className="flex-1 min-h-0 overflow-y-auto [scrollbar-gutter:stable] p-4 sm:p-5 flex flex-col">
            <div className="w-full max-w-4xl mx-auto flex-1 flex flex-col min-h-0">

              {/* ════ TAB 1: PROMPT & REACTION TYPE ════ */}
              {activeTab === "prompt" && (
                <div className="flex-1 flex flex-col justify-between gap-4">
                  <div className="space-y-4">
                    {/* Classes: which students get this question in their lab */}
                    <div className={`p-4 rounded-lg border space-y-2.5 ${
                      isDark ? "bg-slate-900/60 border-slate-700" : "bg-white border-slate-200"
                    }`}>
                      <label className={`block text-xs font-bold ${isDark ? "text-slate-200" : "text-slate-800"}`}>
                        Show to <span className="text-red-500">*</span>
                      </label>
                      <div className="flex flex-wrap gap-2">
                        {[9, 10].map(classNum => {
                          const current = Array.isArray(activeQ.classNums) && activeQ.classNums.length > 0
                            ? activeQ.classNums
                            : [9, 10];
                          const isSelected = current.includes(classNum);
                          const isLast = isSelected && current.length === 1;
                          return (
                            <button
                              key={classNum}
                              type="button"
                              aria-pressed={isSelected}
                              disabled={isLast}
                              title={isLast ? "At least one class must stay selected" : undefined}
                              onClick={() => updateActiveQuestion({
                                classNums: isSelected
                                  ? current.filter(n => n !== classNum)
                                  : [...current, classNum].sort((a, b) => a - b),
                              })}
                              className={`px-3.5 py-1.5 rounded-md border text-xs font-semibold cursor-pointer disabled:cursor-not-allowed ${
                                isSelected
                                  ? isDark
                                    ? "bg-slate-800 border-slate-500 text-white"
                                    : "bg-slate-900 border-slate-900 text-white"
                                  : isDark
                                    ? "bg-slate-900 border-slate-700 text-slate-400 hover:border-slate-600"
                                    : "bg-white border-slate-200 text-slate-600 hover:border-slate-300"
                              }`}
                            >
                              Class {classNum}
                            </button>
                          );
                        })}
                      </div>
                      <p className={`text-[11px] leading-snug ${isDark ? "text-slate-400" : "text-slate-500"}`}>
                        Students in the selected classes see this question in their Chemistry lab after you save.
                      </p>
                    </div>

                    {/* Reaction Type */}
                    <div className={`p-4 rounded-lg border space-y-2.5 ${
                      isDark ? "bg-slate-900/60 border-slate-700" : "bg-white border-slate-200"
                    }`}>
                      <label className={`block text-xs font-bold ${isDark ? "text-slate-200" : "text-slate-800"}`}>
                        Reaction Type
                      </label>
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
                        {REACTION_TYPES.map(rt => {
                          const isSelected = activeQ.type === rt.id;
                          return (
                            <button
                              key={rt.id}
                              type="button"
                              onClick={() => updateActiveQuestion({ type: rt.id })}
                              className={`p-2.5 rounded-md border text-left cursor-pointer ${
                                isSelected
                                  ? isDark
                                    ? "bg-slate-800 border-slate-500 text-white"
                                    : "bg-slate-100 border-slate-300 text-slate-900"
                                  : isDark
                                    ? "bg-slate-900 border-slate-700 text-slate-300 hover:border-slate-600"
                                    : "bg-white border-slate-200 text-slate-700 hover:border-slate-300"
                              }`}
                            >
                              <div className="text-xs font-bold mb-0.5">{rt.label}</div>
                              <div className={`text-[11px] leading-snug ${isDark ? "text-slate-400" : "text-slate-600"}`}>
                                {rt.desc}
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Question Prompt */}
                    <div className={`p-4 rounded-lg border space-y-2 flex-1 flex flex-col ${
                      isDark ? "bg-slate-900/60 border-slate-700" : "bg-white border-slate-200"
                    }`}>
                      <label className={`block text-xs font-bold ${isDark ? "text-slate-200" : "text-slate-800"}`}>
                        Question Challenge Prompt <span className="text-red-500">*</span>
                      </label>
                      <textarea
                        rows={4}
                        value={activeQ.question}
                        onChange={e => updateActiveQuestion({ question: e.target.value })}
                        placeholder="e.g. Zinc metal is added to hydrochloric acid, liberating hydrogen gas. Select the reactants needed."
                        className={`w-full flex-1 min-h-[100px] px-3 py-2 text-xs rounded-md border resize-none focus:outline-none focus:ring-1 focus:ring-slate-400 leading-relaxed ${
                          isDark
                            ? "bg-slate-900 border-slate-700 text-slate-100 placeholder:text-slate-500"
                            : "bg-slate-50 border-slate-200 text-slate-900 placeholder:text-slate-400"
                        }`}
                      />
                    </div>

                    {/* Hint */}
                    <div className={`p-4 rounded-lg border space-y-2 ${
                      isDark ? "bg-slate-900/60 border-slate-700" : "bg-white border-slate-200"
                    }`}>
                      <label className={`block text-xs font-bold ${isDark ? "text-slate-200" : "text-slate-800"}`}>
                        Hint for Students (Optional)
                      </label>
                      <input
                        type="text"
                        value={activeQ.hint}
                        onChange={e => updateActiveQuestion({ hint: e.target.value })}
                        placeholder="e.g. Combine a transition metal with a strong halogen acid."
                        className={`w-full px-3 py-2 text-xs rounded-md border focus:outline-none focus:ring-1 focus:ring-slate-400 ${
                          isDark
                            ? "bg-slate-900 border-slate-700 text-slate-100 placeholder:text-slate-500"
                            : "bg-slate-50 border-slate-200 text-slate-900 placeholder:text-slate-400"
                        }`}
                      />
                    </div>
                  </div>

                  <div className="flex justify-end pt-2 mt-auto">
                    <button
                      onClick={() => setActiveTab("reactants")}
                      className={`flex items-center gap-1.5 px-4 py-2 rounded-md text-xs font-semibold cursor-pointer ${
                        isDark
                          ? "bg-white text-slate-950 hover:bg-slate-200"
                          : "bg-slate-900 text-white hover:bg-slate-800"
                      }`}
                    >
                      <span>Next: Select Reactants</span>
                      <ArrowRight size={13} />
                    </button>
                  </div>
                </div>
              )}

              {/* ════ TAB 2: REACTANTS & INVENTORY ════ */}
              {activeTab === "reactants" && (
                <div className="flex-1 flex flex-col justify-between gap-3 min-h-0">
                  <div className="space-y-3 flex-1 flex flex-col min-h-0">
                    {/* Substance Selector */}
                    <div className={`p-3.5 sm:p-4 rounded-sm border flex-1 flex flex-col min-h-0 space-y-3 ${
                      isDark ? "bg-slate-900/60 border-slate-700" : "bg-white border-slate-200"
                    }`}>
                      <div className={`flex items-center justify-between pb-2 border-b shrink-0 ${
                        isDark ? "border-slate-700" : "border-slate-200"
                      }`}>
                        <div>
                          <h2 className={`text-xs font-bold ${isDark ? "text-slate-100" : "text-slate-900"}`}>
                            Select Reactants
                          </h2>
                          <p className={`text-[11px] ${isDark ? "text-slate-400" : "text-slate-600"}`}>
                            Click any element or compound to add/remove it from the beaker.
                          </p>
                        </div>

                        {/* Mode switcher */}
                        <div className={`flex items-center gap-1 p-0.5 rounded-sm border ${
                          isDark ? "bg-slate-950 border-slate-700" : "bg-slate-100 border-slate-200"
                        }`}>
                          <button
                            type="button"
                            onClick={() => setSubstanceMode("elements")}
                            className={`px-2.5 py-1 rounded-sm text-xs font-medium cursor-pointer ${
                              substanceMode === "elements"
                                ? isDark ? "bg-slate-800 text-white" : "bg-white text-slate-900 shadow-xs"
                                : isDark ? "text-slate-400 hover:text-slate-200" : "text-slate-600 hover:text-slate-900"
                            }`}
                          >
                            Elements ({BASIC_ELEMENTS.length})
                          </button>
                          <button
                            type="button"
                            onClick={() => setSubstanceMode("compounds")}
                            className={`px-2.5 py-1 rounded-sm text-xs font-medium cursor-pointer ${
                              substanceMode === "compounds"
                                ? isDark ? "bg-slate-800 text-white" : "bg-white text-slate-900 shadow-xs"
                                : isDark ? "text-slate-400 hover:text-slate-200" : "text-slate-600 hover:text-slate-900"
                            }`}
                          >
                            Compounds ({allCompounds.length})
                          </button>
                        </div>
                      </div>

                      {/* ELEMENTS VIEW */}
                      {substanceMode === "elements" && (
                        <div className="space-y-2.5 flex-1 flex flex-col min-h-0">
                          <div className="flex flex-col sm:flex-row gap-2 shrink-0">
                            <div className="relative flex-1">
                              <Search size={13} className="absolute left-2.5 top-2.5 text-slate-400" />
                              <input
                                type="text"
                                value={elementSearch}
                                onChange={e => setElementSearch(e.target.value)}
                                placeholder="Search elements by symbol or name..."
                                className={`w-full pl-8 pr-3 py-1.5 text-xs rounded/sm border focus:outline-none focus:ring-1 focus:ring-slate-400 ${
                                  isDark
                                    ? "bg-slate-900 border-slate-700 text-slate-100 placeholder:text-slate-500"
                                    : "bg-slate-50 border-slate-200 text-slate-900 placeholder:text-slate-400"
                                }`}
                              />
                            </div>

                            <div className="flex items-center gap-1 overflow-x-auto shrink-0">
                              {ELEMENT_CATEGORIES.map(cat => (
                                <button
                                  key={cat.id}
                                  onClick={() => setElementCategory(cat.id)}
                                  className={`px-2 py-1 rounded/sm text-[11px] font-medium whitespace-nowrap cursor-pointer ${
                                    elementCategory === cat.id
                                      ? isDark ? "bg-slate-800 text-white" : "bg-slate-200 text-slate-900"
                                      : isDark ? "text-slate-400 hover:text-slate-200" : "text-slate-600 hover:text-slate-900"
                                  }`}
                                >
                                  {cat.label}
                                </button>
                              ))}
                            </div>
                          </div>

                          {/* Elements Grid - Fills full height */}
                          <div className={`flex-1 min-h-[140px] flex flex-wrap content-start gap-1.5 overflow-y-auto [scrollbar-gutter:stable] p-2.5 rounded-md border ${
                            isDark ? "bg-slate-950 border-slate-600" : "bg-slate-50 border-slate-200"
                          }`}>
                            {filteredElements.map(el => {
                              const isReactant = activeQ.correctReactants.some(r => r.symbol === el.symbol && !r.isCompound);
                              const elColor = el.color || "#0ea5e9";
                              const elDark = el.dark || el.color;

                              return (
                                <button
                                  key={el.id}
                                  type="button"
                                  onClick={() => toggleReactant(el)}
                                  className="group px-2 py-1 rounded text-xs font-medium border flex items-center gap-1.5 cursor-pointer select-none"
                                  style={{
                                    backgroundColor: isReactant
                                      ? elColor
                                      : isDark
                                        ? `${elColor}18`
                                        : `${elColor}0f`,
                                    borderColor: isReactant
                                      ? elColor
                                      : isDark
                                        ? `${elColor}55`
                                        : `${elColor}45`,
                                    color: isReactant
                                      ? "#ffffff"
                                      : isDark
                                        ? elColor
                                        : elDark,
                                    boxShadow: isReactant
                                      ? `0 2px 10px ${elColor}60`
                                      : "none",
                                  }}
                                  title={`${el.name} (#${el.atomicNum})`}
                                >
                                  <span
                                    className="w-1.5 h-1.5 rounded-full shrink-0 transition-transform group-hover:scale-125"
                                    style={{
                                      backgroundColor: isReactant ? "#ffffff" : elColor,
                                    }}
                                  />
                                  <span className="font-mono font-bold tracking-tight">{el.symbol}</span>
                                  <span
                                    className="text-[9px] font-mono transition-opacity"
                                    style={{
                                      color: isReactant ? "#ffffffd0" : (isDark ? elColor : elDark),
                                      opacity: isReactant ? 0.9 : 0.65,
                                    }}
                                  >
                                    {el.atomicNum}
                                  </span>
                                  {/* {isReactant && <Check size={10} className="ml-0.5 stroke-[2.5]" />} */}
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      )}

                      {/* COMPOUNDS VIEW */}
                      {substanceMode === "compounds" && (
                        <div className="space-y-2.5 flex-1 flex flex-col min-h-0">
                          <div className="flex gap-2 shrink-0">
                            <div className="relative flex-1">
                              <Search size={13} className="absolute left-2.5 top-2.5 text-slate-400" />
                              <input
                                type="text"
                                value={compoundSearch}
                                onChange={e => setCompoundSearch(e.target.value)}
                                placeholder="Search compounds (e.g. HCl, CuSO4, Water)..."
                                className={`w-full pl-8 pr-3 py-1.5 text-xs rounded-md border focus:outline-none focus:ring-1 focus:ring-slate-400 ${
                                  isDark
                                    ? "bg-slate-900 border-slate-700 text-slate-100 placeholder:text-slate-500"
                                    : "bg-slate-50 border-slate-200 text-slate-900 placeholder:text-slate-400"
                                }`}
                              />
                            </div>

                            <button
                              type="button"
                              onClick={() => setIsAddingCompound(prev => !prev)}
                              className={`flex items-center gap-1 px-2.5 py-1.5 rounded-md text-xs font-medium border cursor-pointer shrink-0 ${
                                isAddingCompound
                                  ? isDark ? "bg-slate-800 text-white border-slate-700" : "bg-slate-200 text-slate-900 border-slate-200"
                                  : isDark ? "bg-slate-900 text-slate-300 border-slate-700 hover:bg-slate-800" : "bg-white text-slate-700 border-slate-200 hover:bg-slate-50"
                              }`}
                            >
                              <Plus size={12} />
                              <span>{isAddingCompound ? "Close" : "Custom"}</span>
                            </button>
                          </div>

                          {/* Custom Compound Creator */}
                          {isAddingCompound && (
                            <div className={`p-3 rounded-md border space-y-2 shrink-0 ${
                              isDark ? "bg-slate-900 border-slate-700" : "bg-slate-100 border-slate-200"
                            }`}>
                              <div className={`text-xs font-bold ${isDark ? "text-slate-100" : "text-slate-900"}`}>
                                Add Custom Compound
                              </div>

                              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                                <div>
                                  <label className="block text-[10px] font-medium text-slate-500 mb-0.5">
                                    Formula (e.g. Al2(SO4)3, CuSO4)
                                  </label>
                                  <input
                                    type="text"
                                    value={newCompoundFormula}
                                    onChange={e => {
                                      setNewCompoundFormula(e.target.value);
                                      if (compoundValidationErr) setCompoundValidationErr(null);
                                    }}
                                    placeholder="e.g. CuSO4"
                                    className={`w-full px-2.5 py-1.5 text-xs font-mono rounded border ${
                                      isDark ? "bg-slate-950 border-slate-700 text-white" : "bg-white border-slate-200 text-slate-900"
                                    }`}
                                  />
                                </div>

                                <div>
                                  <label className="block text-[10px] font-medium text-slate-500 mb-0.5">
                                    Name (Optional)
                                  </label>
                                  <input
                                    type="text"
                                    value={newCompoundName}
                                    onChange={e => {
                                      setNewCompoundName(e.target.value);
                                      if (compoundValidationErr) setCompoundValidationErr(null);
                                    }}
                                    placeholder="e.g. Copper Sulfate"
                                    className={`w-full px-2.5 py-1.5 text-xs rounded border ${
                                      isDark ? "bg-slate-950 border-slate-700 text-white" : "bg-white border-slate-200 text-slate-900"
                                    }`}
                                  />
                                </div>
                              </div>

                              {compoundValidationErr && (
                                <p className="text-[11px] text-red-500 leading-tight">
                                  {compoundValidationErr}
                                </p>
                              )}

                              <div className="flex justify-end pt-1">
                                <button
                                  type="button"
                                  onClick={handleAddCustomCompound}
                                  disabled={!newCompoundFormula.trim() || isValidatingCompound}
                                  className={`flex items-center gap-1 px-3 py-1 rounded text-xs font-semibold disabled:opacity-50 cursor-pointer ${
                                    isDark ? "bg-white text-slate-950 hover:bg-slate-200" : "bg-slate-900 text-white hover:bg-slate-800"
                                  }`}
                                >
                                  {isValidatingCompound ? <Loader2 size={11} className="animate-spin" /> : <Check size={11} />}
                                  <span>{isValidatingCompound ? "Validating..." : "Add Compound"}</span>
                                </button>
                              </div>
                            </div>
                          )}

                          {/* Compounds Chips - Fills full height */}
                          <div className={`flex-1 min-h-[140px] flex flex-wrap content-start gap-1.5 overflow-y-auto [scrollbar-gutter:stable] p-2.5 rounded-md border ${
                            isDark ? "bg-slate-950 border-slate-700" : "bg-slate-50 border-slate-200"
                          }`}>
                            {filteredCompounds.map(comp => {
                              const isReactant = activeQ.correctReactants.some(r => r.id === comp.id || r.symbol === comp.symbol);
                              const meta = getSubstanceColor(comp);

                              return (
                                <button
                                  key={comp.id}
                                  type="button"
                                  onClick={() => toggleReactant(comp)}
                                  className="px-2.5 py-1.5 rounded text-xs font-medium border flex items-center gap-1.5 cursor-pointer"
                                  style={{
                                    backgroundColor: isReactant
                                      ? meta.color
                                      : isDark
                                        ? `${meta.color}18`
                                        : `${meta.color}0d`,
                                    borderColor: isReactant
                                      ? meta.color
                                      : isDark
                                        ? `${meta.color}50`
                                        : `${meta.color}35`,
                                    color: isReactant
                                      ? "#ffffff"
                                      : isDark
                                        ? meta.color
                                        : meta.dark,
                                    boxShadow: isReactant
                                      ? `0 2px 8px ${meta.color}55`
                                      : "none",
                                  }}
                                >
                                  <span className="font-mono font-bold">{comp.label || comp.symbol}</span>
                                  <span
                                    className="text-[11px] truncate max-w-28"
                                    style={{
                                      color: isReactant ? "#ffffffd0" : undefined,
                                      opacity: isReactant ? 0.9 : 0.75,
                                    }}
                                  >
                                    {comp.name}
                                  </span>
                                  {isReactant && <Check size={10} className="stroke-[2.5]" />}
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Selected Reactants List */}
                    <div className={`p-3.5 sm:p-4 rounded-lg border flex flex-col shrink-0 h-44 sm:h-48 space-y-2 ${
                      isDark ? "bg-slate-900/60 border-slate-700" : "bg-white border-slate-200"
                    }`}>
                      <div className="flex items-center justify-between shrink-0">
                        <h3 className={`text-xs font-bold ${isDark ? "text-slate-100" : "text-slate-900"}`}>
                          Configured Reactants ({activeQ.correctReactants.length})
                        </h3>
                        {activeQ.correctReactants.length > 0 && (
                          <span className="text-[11px] font-mono font-semibold text-slate-500">
                            {activeQ.correctReactants.map(r => formatFormula(r.coefficient, r.symbol, r.atomCount, r.isCompound, r.label)).join(" + ")}
                          </span>
                        )}
                      </div>

                      {activeQ.correctReactants.length === 0 ? (
                        <div className={`flex-1 flex items-center justify-center p-3 rounded-md border border-dashed text-center text-xs ${
                          isDark ? "border-slate-700 text-slate-500" : "border-slate-200 text-slate-400"
                        }`}>
                          No reactants added yet. Click items above to add them.
                        </div>
                      ) : (
                        <div className="flex-1 min-h-0 overflow-y-auto space-y-1.5 pr-1 [scrollbar-gutter:stable]">
                          {activeQ.correctReactants.map((item, idx) => {
                            const meta = getSubstanceColor(item);
                            return (
                              <div
                                key={item.id || item.symbol}
                                className={`flex items-center justify-between p-2 rounded-md border ${
                                  isDark ? "bg-slate-950 border-slate-700" : "bg-slate-50 border-slate-200"
                                }`}
                              >
                                <div className="flex items-center gap-2 min-w-0 flex-1">
                                  <span
                                    className="text-xs font-bold font-mono px-1.5 py-0.5 rounded border"
                                    style={{
                                      backgroundColor: isDark ? `${meta.color}25` : `${meta.color}15`,
                                      color: isDark ? meta.color : meta.dark,
                                      borderColor: isDark ? `${meta.color}55` : `${meta.color}35`,
                                    }}
                                  >
                                    {item.label || item.symbol}
                                  </span>
                                  <div className="min-w-0">
                                    <span className={`text-xs font-medium block truncate ${
                                      isDark ? "text-slate-200" : "text-slate-800"
                                    }`}>
                                      {item.name}
                                    </span>
                                  </div>
                                </div>

                              <div className="flex items-center gap-2 shrink-0">
                                {/* Coefficient stepper */}
                                <div className={`flex items-center gap-1 border rounded px-1 py-0.5 text-xs ${
                                  isDark ? "bg-slate-900 border-slate-700" : "bg-white border-slate-200"
                                }`}>
                                  <span className="text-[10px] text-slate-400">Coeff:</span>
                                  <button
                                    type="button"
                                    onClick={() => updateReactantValue("correctReactants", idx, { coefficient: Math.max(1, item.coefficient - 1) })}
                                    className={`w-4 text-center font-bold text-slate-500 cursor-pointer ${isDark ? "hover:text-white" : "hover:text-slate-900"}`}
                                  >-</button>
                                  <span className="w-3 text-center font-mono font-bold">{item.coefficient}</span>
                                  <button
                                    type="button"
                                    onClick={() => updateReactantValue("correctReactants", idx, { coefficient: Math.min(9, item.coefficient + 1) })}
                                    className={`w-4 text-center font-bold text-slate-500 cursor-pointer ${isDark ? "hover:text-white" : "hover:text-slate-900"}`}
                                  >+</button>
                                </div>

                                {/* Atoms stepper (only elements) */}
                                {!item.isCompound && (
                                  <div className={`flex items-center gap-1 border rounded px-1 py-0.5 text-xs ${
                                    isDark ? "bg-slate-900 border-slate-700" : "bg-white border-slate-200"
                                  }`}>
                                    <span className="text-[10px] text-slate-400">Atoms:</span>
                                    <button
                                      type="button"
                                      onClick={() => updateReactantValue("correctReactants", idx, { atomCount: Math.max(1, item.atomCount - 1) })}
                                      className={`w-4 text-center font-bold text-slate-500 cursor-pointer ${isDark ? "hover:text-white" : "hover:text-slate-900"}`}
                                    >-</button>
                                    <span className="w-3 text-center font-mono font-bold">{item.atomCount}</span>
                                    <button
                                      type="button"
                                      onClick={() => updateReactantValue("correctReactants", idx, { atomCount: Math.min(9, item.atomCount + 1) })}
                                      className={`w-4 text-center font-bold text-slate-500 cursor-pointer ${isDark ? "hover:text-white" : "hover:text-slate-900"}`}
                                    >+</button>
                                  </div>
                                )}

                                <button
                                  type="button"
                                  onClick={() => toggleReactant(item)}
                                  className="p-1 text-slate-400 hover:text-red-500 cursor-pointer"
                                  title="Remove"
                                >
                                  <Trash2 size={12} />
                                </button>
                              </div>
                            </div>
                          );
                        })}
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="flex justify-between pt-2 mt-auto">
                    <button
                      onClick={() => setActiveTab("prompt")}
                      className={`px-3 py-1.5 rounded-md text-xs font-medium border cursor-pointer ${
                        isDark ? "border-slate-700 text-slate-300 hover:bg-slate-900" : "border-slate-200 text-slate-700 hover:bg-slate-100"
                      }`}
                    >
                      ← Back
                    </button>
                    <button
                      onClick={() => setActiveTab("equation")}
                      className={`flex items-center gap-1.5 px-4 py-2 rounded-md text-xs font-semibold cursor-pointer ${
                        isDark
                          ? "bg-white text-slate-950 hover:bg-slate-200"
                          : "bg-slate-900 text-white hover:bg-slate-800"
                      }`}
                    >
                      <span>Next: Target Equation</span>
                      <ArrowRight size={13} />
                    </button>
                  </div>
                </div>
              )}

              {/* ════ TAB 3: EQUATION & EXPLANATION ════ */}
              {activeTab === "equation" && (
                <div className="flex-1 flex flex-col justify-between gap-4">
                  <div className="space-y-4 flex-1 flex flex-col">
                    {/* Balanced Equation */}
                    <div className={`p-4 rounded-lg border space-y-2 ${
                      isDark ? "bg-slate-900/60 border-slate-700" : "bg-white border-slate-200"
                    }`}>
                      <div className="flex items-center justify-between">
                        <label className={`block text-xs font-bold ${isDark ? "text-slate-200" : "text-slate-800"}`}>
                          Balanced Chemical Equation
                        </label>
                        {generatedEquation && (
                          <button
                            type="button"
                            onClick={() => updateActiveQuestion({ balancedEquation: generatedEquation })}
                            className={`flex items-center gap-1 text-[11px] font-medium cursor-pointer ${
                              isDark ? "text-slate-400 hover:text-slate-100" : "text-slate-600 hover:text-slate-900"
                            }`}
                          >
                            <RefreshCw size={10} /> Auto-fill Reactants
                          </button>
                        )}
                      </div>
                      <input
                        type="text"
                        value={activeQ.balancedEquation}
                        onChange={e => updateActiveQuestion({ balancedEquation: e.target.value })}
                        placeholder={generatedEquation || "e.g. Zn + 2HCl → ZnCl₂ + H₂"}
                        className={`w-full px-3 py-2 text-xs font-mono rounded-md border focus:outline-none focus:ring-1 focus:ring-slate-400 ${
                          isDark
                            ? "bg-slate-900 border-slate-700 text-slate-100 placeholder:text-slate-500"
                            : "bg-slate-50 border-slate-200 text-slate-900 placeholder:text-slate-400"
                        }`}
                      />
                    </div>

                    {/* Reaction Mechanism - Multi-Page Step System */}
                    <div className={`p-4 rounded-lg border space-y-3 flex-1 flex flex-col ${
                      isDark ? "bg-slate-900/60 border-slate-700" : "bg-white border-slate-200"
                    }`}>
                      {/* Mechanism Header with Add Page */}
                      <div className="flex flex-wrap items-center justify-between gap-2 border-b pb-2.5 border-slate-200 dark:border-slate-800">
                        <div className="flex items-center gap-2">
                          <div className="w-7 h-7 rounded-md bg-sky-500/10 dark:bg-sky-400/20 text-sky-600 dark:text-sky-400 flex items-center justify-center font-bold">
                            <BookOpen size={15} />
                          </div>
                          <div>
                            <label className={`block text-xs font-bold leading-tight ${isDark ? "text-slate-100" : "text-slate-900"}`}>
                              Reaction Mechanism (Pages / Steps)
                            </label>
                            <p className="text-[11px] text-slate-500 dark:text-slate-400">
                              Pages shown in the student's reaction mechanism carousel card
                            </p>
                          </div>
                        </div>

                        <div className="flex items-center gap-2">
                          <span className="text-xs font-mono font-bold px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                            Page {safeMechPage + 1} of {mechanismSteps.length}
                          </span>

                          <button
                            type="button"
                            onClick={addMechanismPage}
                            className={`flex items-center gap-1 px-2.5 py-1 text-xs font-semibold rounded-md border cursor-pointer ${
                              isDark
                                ? "bg-sky-950/40 border-sky-800/60 text-sky-300 hover:bg-sky-900/50"
                                : "bg-sky-50 border-sky-200 text-sky-700 hover:bg-sky-100"
                            }`}
                            title="Add a new mechanism step page"
                          >
                            <Plus size={13} />
                            <span>Add Page</span>
                          </button>
                        </div>
                      </div>

                      {/* Page Tabs Strip & Stepper Controls */}
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-1.5 overflow-x-auto py-1 max-w-[calc(100%-90px)]">
                          {mechanismSteps.map((_, idx) => {
                            const isCurrent = idx === safeMechPage;
                            return (
                              <button
                                key={idx}
                                type="button"
                                onClick={() => setActiveMechPage(idx)}
                                className={`flex items-center gap-1.5 px-3 py-1 rounded-md text-xs font-semibold shrink-0 cursor-pointer border ${
                                  isCurrent
                                    ? isDark
                                      ? "bg-sky-600 border-sky-500 text-white shadow-xs"
                                      : "bg-sky-600 border-sky-600 text-white shadow-xs"
                                    : isDark
                                      ? "bg-slate-950 border-slate-800 text-slate-400 hover:text-slate-200 hover:border-slate-700"
                                      : "bg-slate-100 border-slate-200 text-slate-600 hover:text-slate-900 hover:border-slate-300"
                                }`}
                              >
                                <span>Page {idx + 1}</span>
                                {mechanismSteps.length > 1 && isCurrent && (
                                  <span
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      removeMechanismPage(idx);
                                    }}
                                    className="hover:text-red-200 cursor-pointer ml-0.5"
                                    title={`Delete Page ${idx + 1}`}
                                  >
                                    <X size={12} />
                                  </span>
                                )}
                              </button>
                            );
                          })}
                        </div>

                        {/* Prev / Next buttons matching Lab card controls */}
                        <div className="flex items-center gap-1 shrink-0">
                          <button
                            type="button"
                            onClick={() => setActiveMechPage(p => Math.max(0, p - 1))}
                            disabled={safeMechPage === 0}
                            className={`p-1.5 rounded-md border text-xs font-semibold cursor-pointer disabled:opacity-30 ${
                              isDark
                                ? "border-slate-800 hover:bg-slate-800 text-slate-300"
                                : "border-slate-200 hover:bg-slate-100 text-slate-700"
                            }`}
                            title="Previous Page"
                          >
                            <ChevronLeft size={14} />
                          </button>

                          <button
                            type="button"
                            onClick={() => setActiveMechPage(p => Math.min(mechanismSteps.length - 1, p + 1))}
                            disabled={safeMechPage >= mechanismSteps.length - 1}
                            className={`p-1.5 rounded-md border text-xs font-semibold cursor-pointer disabled:opacity-30 ${
                              isDark
                                ? "border-slate-800 hover:bg-slate-800 text-slate-300"
                                : "border-slate-200 hover:bg-slate-100 text-slate-700"
                            }`}
                            title="Next Page"
                          >
                            <ChevronRight size={14} />
                          </button>
                        </div>
                      </div>

                      {/* Current Page Step Content Editor */}
                      <div className="flex-1 flex flex-col min-h-[130px] space-y-1.5">
                        <div className="flex items-center justify-between text-xs">
                          <span className={`font-semibold flex items-center gap-1.5 ${isDark ? "text-slate-300" : "text-slate-700"}`}>
                            <span className="w-4 h-4 rounded-full bg-sky-500 text-white font-extrabold text-[10px] flex items-center justify-center">
                              {safeMechPage + 1}
                            </span>
                            Page {safeMechPage + 1} Explanation:
                          </span>
                          <span className="text-[11px] text-slate-400">
                            {(mechanismSteps[safeMechPage] || "").length} characters
                          </span>
                        </div>

                        <textarea
                          rows={4}
                          value={mechanismSteps[safeMechPage] || ""}
                          onChange={e => updateMechanismStep(safeMechPage, e.target.value)}
                          placeholder={`Describe step ${safeMechPage + 1} of the reaction (e.g. molecular rearrangement, electron transfer, state changes, or precipitate formation)...`}
                          className={`w-full flex-1 min-h-[110px] px-3 py-2 text-xs rounded-md border resize-none focus:outline-none focus:ring-1 focus:ring-sky-500 leading-relaxed ${
                            isDark
                              ? "bg-slate-900 border-slate-700 text-slate-100 placeholder:text-slate-500"
                              : "bg-slate-50 border-slate-200 text-slate-900 placeholder:text-slate-400"
                          }`}
                        />
                      </div>

                      {/* Student Lab Completion Card Live Preview */}
                      <div className={`mt-2 p-3 rounded-md border ${
                        isDark ? "bg-slate-950/80 border-slate-800" : "bg-slate-50 border-slate-200"
                      }`}>
                        <div className="flex items-center justify-between mb-1.5">
                          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1">
                            <Eye size={11} /> Student Lab Card Preview
                          </span>
                          <span className="text-[10px] font-mono text-slate-500">
                            Step {safeMechPage + 1} / {mechanismSteps.length}
                          </span>
                        </div>

                        <div className={`p-3 rounded border text-xs leading-relaxed ${
                          isDark ? "bg-slate-900 border-slate-800 text-slate-200" : "bg-white border-slate-200 text-slate-700"
                        }`}>
                          <div className="flex items-start gap-2">
                            <span className="inline-flex items-center justify-center w-5 h-5 rounded-full text-[10px] font-extrabold shrink-0 bg-sky-500 text-white mt-0.5">
                              {safeMechPage + 1}
                            </span>
                            <p className="flex-1 min-h-[32px]">
                              {mechanismSteps[safeMechPage]?.trim() || (
                                <span className="italic text-slate-400">Empty step text... Write your step explanation above to preview.</span>
                              )}
                            </p>
                          </div>
                        </div>

                        {/* Carousel Dots Preview */}
                        {mechanismSteps.length > 1 && (
                          <div className="flex items-center justify-center gap-1.5 mt-2">
                            {mechanismSteps.map((_, i) => (
                              <button
                                key={i}
                                type="button"
                                onClick={() => setActiveMechPage(i)}
                                className={`w-2 h-2 rounded-full cursor-pointer ${
                                  i === safeMechPage ? "bg-sky-500 scale-125" : isDark ? "bg-slate-700" : "bg-slate-300"
                                }`}
                              />
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="flex justify-between items-center pt-2 mt-auto">
                    <button
                      onClick={() => setActiveTab("reactants")}
                      className={`px-3 py-1.5 rounded-md text-xs font-medium border cursor-pointer ${
                        isDark ? "border-slate-700 text-slate-300 hover:bg-slate-900" : "border-slate-200 text-slate-700 hover:bg-slate-100"
                      }`}
                    >
                      ← Back
                    </button>

                    <motion.button
                      whileTap={{ scale: 0.97 }}
                      onClick={handleSave}
                      disabled={isSyncing}
                      className={`flex items-center gap-1.5 px-4 py-2 rounded-md text-xs font-semibold cursor-pointer disabled:opacity-50 transition-all duration-200 ${
                        savedToast
                          ? "bg-emerald-600 text-white shadow-xs shadow-emerald-600/30"
                          : isDark
                            ? "bg-white text-slate-950 hover:bg-slate-200"
                            : "bg-slate-900 text-white hover:bg-slate-800"
                      }`}
                    >
                      {isSyncing ? (
                        <Loader2 size={13} className="animate-spin" />
                      ) : savedToast ? (
                        <motion.div
                          initial={{ scale: 0, rotate: -45 }}
                          animate={{ scale: 1, rotate: 0 }}
                          transition={{ type: "spring", stiffness: 500, damping: 25 }}
                        >
                          <CheckCheck size={14} />
                        </motion.div>
                      ) : (
                        <Save size={13} />
                      )}
                      <span>
                        {isSyncing ? "Saving..." : savedToast ? "Saved!" : "Save"}
                      </span>
                    </motion.button>
                  </div>
                </div>
              )}

            </div>
          </div>
        </main>

        {/* ── RIGHT DRAWER: Minimal Preview ────────────────────────────────── */}
        <AnimatePresence>
          {showStudentPreview && (
            <motion.aside
              initial={{ width: 0, opacity: 0 }}
              animate={{ width: 300, opacity: 1 }}
              exit={{ width: 0, opacity: 0 }}
              transition={{ duration: 0.15 }}
              className={`border-l flex flex-col shrink-0 overflow-hidden ${
                isDark ? "bg-slate-900/60 border-slate-700 text-slate-100" : "bg-white border-slate-200 text-slate-900"
              }`}
            >
              <div className={`p-3 border-b flex items-center justify-between ${
                isDark ? "border-slate-700" : "border-slate-200"
              }`}>
                <span className={`text-xs font-bold ${isDark ? "text-slate-200" : "text-slate-800"}`}>
                  Student View Preview
                </span>
                <button
                  onClick={() => setShowStudentPreview(false)}
                  className="text-slate-400 hover:text-slate-200 text-xs cursor-pointer"
                >
                  <X size={13} />
                </button>
              </div>

              <div className="flex-1 min-h-0 overflow-y-auto p-3.5 space-y-3">
                <div className={`p-3 rounded-md border space-y-2 ${
                  isDark ? "bg-slate-950 border-slate-700" : "bg-slate-50 border-slate-200"
                }`}>
                  <div className="flex items-center justify-between text-[11px] text-slate-400">
                    <span>Q{activeIndex + 1} of {questions.length}</span>
                    <span className="capitalize">{activeQ.type.replace("_", " ")}</span>
                  </div>

                  <p className="text-xs font-semibold leading-relaxed">
                    {activeQ.question || "Question challenge prompt will display here."}
                  </p>

                  {activeQ.hint && (
                    <div className={`text-[11px] p-2 rounded border ${
                      isDark ? "bg-slate-900 border-slate-700 text-slate-400" : "bg-white border-slate-200 text-slate-600"
                    }`}>
                      Hint: {activeQ.hint}
                    </div>
                  )}

                  {(activeQ.balancedEquation || generatedEquation) && (
                    <div className={`pt-1.5 border-t text-[11px] font-mono ${
                      isDark ? "border-slate-700 text-slate-400" : "border-slate-200 text-slate-600"
                    }`}>
                      Target: {activeQ.balancedEquation || generatedEquation}
                    </div>
                  )}
                </div>

                <div className="space-y-1.5">
                  <div className={`text-[11px] font-bold ${isDark ? "text-slate-400" : "text-slate-700"}`}>
                    Required Reactants ({activeQ.correctReactants.length})
                  </div>
                  {activeQ.correctReactants.map((item, i) => {
                    const meta = getSubstanceColor(item);
                    return (
                      <div
                        key={i}
                        className={`p-2 rounded-md border flex items-center justify-between text-xs ${
                          isDark ? "bg-slate-950 border-slate-700" : "bg-white border-slate-200"
                        }`}
                      >
                        <div className="flex items-center gap-1.5 min-w-0">
                          <span
                            className="font-mono font-bold text-[11px] px-1.5 py-0.5 rounded border"
                            style={{
                              backgroundColor: isDark ? `${meta.color}25` : `${meta.color}15`,
                              color: isDark ? meta.color : meta.dark,
                              borderColor: isDark ? `${meta.color}55` : `${meta.color}35`,
                            }}
                          >
                            {item.label || item.symbol}
                          </span>
                          <span className="text-[11px] text-slate-500 truncate max-w-28">{item.name}</span>
                        </div>
                        <span className="font-mono font-bold text-[11px]">
                          {formatFormula(item.coefficient, item.symbol, item.atomCount, item.isCompound, item.label)}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </motion.aside>
          )}
        </AnimatePresence>

      </div>

      {/* ── PRESET TEMPLATES MODAL (Minimal) ──────────────────────────────── */}
      <AnimatePresence>
        {templatesOpen && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs"
            onClick={() => setTemplatesOpen(false)}
          >
            <div
              onClick={e => e.stopPropagation()}
              className={`w-full max-w-md border rounded-lg shadow-xl overflow-hidden ${
                isDark ? "bg-slate-900 border-slate-700 text-slate-100" : "bg-white border-slate-200 text-slate-900"
              }`}
            >
              <div className={`px-4 py-3 border-b flex items-center justify-between ${
                isDark ? "border-slate-700" : "border-slate-200"
              }`}>
                <h3 className={`text-xs font-bold ${isDark ? "text-slate-100" : "text-slate-900"}`}>
                  Curriculum Presets
                </h3>
                <button onClick={() => setTemplatesOpen(false)} className="text-slate-400 hover:text-slate-200 cursor-pointer">
                  <X size={14} />
                </button>
              </div>

              <div className="p-3 max-h-96 overflow-y-auto space-y-2">
                {PRESET_TEMPLATES.map((tmpl, i) => (
                  <div
                    key={i}
                    className={`p-3 rounded-md border flex items-center justify-between gap-3 ${
                      isDark ? "bg-slate-950 border-slate-700 hover:border-slate-600" : "bg-slate-50 border-slate-200 hover:border-slate-300"
                    }`}
                  >
                    <div className="min-w-0 flex-1">
                      <div className="text-xs font-bold truncate mb-0.5">{tmpl.title}</div>
                      <div className="text-[11px] text-slate-500 font-mono truncate">{tmpl.balancedEquation}</div>
                    </div>

                    <button
                      onClick={() => loadPreset(tmpl)}
                      className={`px-2.5 py-1 rounded text-xs font-semibold cursor-pointer shrink-0 ${
                        isDark ? "bg-white text-slate-950 hover:bg-slate-200" : "bg-slate-900 text-white hover:bg-slate-800"
                      }`}
                    >
                      Use
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </AnimatePresence>

      {/* ── IMPORT / EXPORT MODAL ───────────────────────────────── */}
      <AnimatePresence>
        {importExportOpen && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs"
            onClick={() => setImportExportOpen(false)}
          >
            <div
              onClick={e => e.stopPropagation()}
              className={`w-full max-w-lg border rounded-xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh] ${
                isDark ? "bg-slate-900 border-slate-700 text-slate-100" : "bg-white border-slate-200 text-slate-900"
              }`}
            >
              <div className={`px-4 py-3 border-b flex items-center justify-between shrink-0 ${
                isDark ? "border-slate-700/80 bg-slate-900/60" : "border-slate-200 bg-slate-50/80"
              }`}>
                <div className="flex items-center gap-2">
                  <FileText size={15} className="text-sky-500" />
                  <h3 className={`text-xs font-bold ${isDark ? "text-slate-100" : "text-slate-900"}`}>
                    Import / Export Questions
                  </h3>
                </div>
                <button onClick={() => setImportExportOpen(false)} className="text-slate-400 hover:text-slate-200 cursor-pointer p-1 rounded-md">
                  <X size={14} />
                </button>
              </div>

              <div className="p-4 space-y-4 overflow-y-auto min-h-0 text-xs">
                {/* ── EXPORT SECTION ── */}
                <div className="space-y-2">
                  <label className={`block text-xs font-bold ${isDark ? "text-slate-200" : "text-slate-800"}`}>
                    Export Current Questions ({questions.length})
                  </label>
                  <div className="flex gap-2">
                    <button
                      onClick={handleExportJson}
                      className={`flex-1 py-1.5 px-3 rounded-md text-xs font-medium border flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                        copiedType === "export"
                          ? "bg-emerald-600 border-emerald-600 text-white"
                          : isDark
                          ? "border-slate-700 text-slate-300 hover:bg-slate-800"
                          : "border-slate-200 text-slate-700 hover:bg-slate-100"
                      }`}
                    >
                      {copiedType === "export" ? <Check size={13} /> : <Copy size={13} />}
                      {copiedType === "export" ? "Copied Questions!" : "Copy JSON"}
                    </button>
                    <button
                      onClick={handleDownloadFile}
                      className={`flex-1 py-1.5 px-3 rounded-md text-xs font-medium border flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                        isDark ? "border-slate-700 text-slate-300 hover:bg-slate-800" : "border-slate-200 text-slate-700 hover:bg-slate-100"
                      }`}
                    >
                      <Download size={13} />
                      Download .json
                    </button>
                  </div>
                </div>

                {/* ── IMPORT SECTION ── */}
                <div className={`space-y-2 pt-2 border-t ${isDark ? "border-slate-800" : "border-slate-200"}`}>
                  <div className="flex items-center justify-between">
                    <label className={`block text-xs font-bold ${isDark ? "text-slate-200" : "text-slate-800"}`}>
                      Import JSON
                    </label>
                    <button
                      onClick={handleCopySampleJson}
                      className={`py-1 px-2.5 rounded-md text-[11px] font-semibold flex items-center gap-1.5 border transition-all cursor-pointer ${
                        copiedType === "sample"
                          ? "bg-emerald-600 border-emerald-600 text-white"
                          : isDark
                          ? "bg-slate-800 hover:bg-slate-700 border-slate-700 text-sky-400 hover:text-sky-300"
                          : "bg-sky-50 hover:bg-sky-100 border-sky-200 text-sky-700"
                      }`}
                      title="Copy sample JSON structure"
                    >
                      {copiedType === "sample" ? <Check size={12} className="text-white" /> : <Copy size={12} />}
                      {copiedType === "sample" ? "Copied Sample JSON!" : "Copy Sample JSON"}
                    </button>
                  </div>
                  <textarea
                    rows={4}
                    value={importJsonText}
                    onChange={e => setImportJsonText(e.target.value)}
                    placeholder='Paste question JSON here (single object or array)...'
                    className={`w-full px-3 py-2 text-xs font-mono rounded-md border resize-none focus:outline-hidden focus:ring-1 focus:ring-sky-500 ${
                      isDark ? "bg-slate-950 border-slate-700 text-slate-100 placeholder-slate-600" : "bg-slate-50 border-slate-200 text-slate-900 placeholder-slate-400"
                    }`}
                  />
                  <button
                    onClick={handleImportJson}
                    disabled={!importJsonText.trim()}
                    className={`w-full py-2 rounded-md text-xs font-semibold flex items-center justify-center gap-1.5 disabled:opacity-50 transition-all cursor-pointer ${
                      isDark
                        ? "bg-sky-500 hover:bg-sky-400 text-slate-950 font-bold"
                        : "bg-sky-600 hover:bg-sky-500 text-white font-bold"
                    }`}
                  >
                    <Upload size={13} />
                    Import &amp; Append Questions
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
