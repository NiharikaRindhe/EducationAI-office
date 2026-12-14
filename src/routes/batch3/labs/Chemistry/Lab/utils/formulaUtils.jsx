/** Parse a formula string into segments for superscript/subscript rendering.
 *  - Numbers following elements/parentheses become subscripts (e.g. H2 → H₂).
 *  - Numbers preceding elements/parentheses become coefficients (e.g. 2HCl → 2 normal/bold, HCl).
 *  - Superscript markers (↑/↓) become superscripts.
 *  - Everything else is normal chemical text.
 */
export function parseFormula(formula) {
  if (!formula) return [];
  // Convert any unicode subscripts (₀-₉) to normal digits for standard parsing
  const clean = String(formula).replace(/[\u2080-\u2089]/g, m => String.fromCharCode(m.charCodeAt(0) - 0x2080 + 48));

  const parts = [];
  const regex = /(?:^|(?<=[\s+→(]))(\d+)(?=[A-Za-z(])|(\d+)|([↓↑])|([A-Za-z]+|[^\s0-9A-Za-z↓↑]+|\s+)/g;
  let match;

  while ((match = regex.exec(clean)) !== null) {
    if (match[1] !== undefined) {
      parts.push({ text: match[1], type: "coeff" });
    } else if (match[2] !== undefined) {
      parts.push({ text: match[2], type: "sub" });
    } else if (match[3] !== undefined) {
      parts.push({ text: match[3], type: "sup" });
    } else if (match[4] !== undefined) {
      parts.push({ text: match[4], type: "normal" });
    }
  }

  return parts;
}

/** Renders a chemical formula with proper sub/superscripts.
 *  Coefficients (e.g. "2" in "2HCl" or "2H₂O") are rendered at normal size.
 */
export function FormulaText({ formula, className = "" }) {
  if (!formula) return null;
  const parts = parseFormula(formula);

  return (
    <span className={`inline-flex items-baseline ${className}`}>
      {parts.map((p, i) => {
        if (p.type === "sub") {
          return (
            <sub key={i} className="text-[0.75em] bottom-[-0.2em] font-bold leading-none select-none">
              {p.text}
            </sub>
          );
        }
        if (p.type === "sup") {
          return (
            <sup key={i} className="text-[0.75em] top-[-0.4em] font-bold leading-none select-none">
              {p.text}
            </sup>
          );
        }
        if (p.type === "coeff") {
          return (
            <span key={i} className="font-extrabold mr-[1px]">
              {p.text}
            </span>
          );
        }
        return (
          <span key={i} className="font-bold">
            {p.text}
          </span>
        );
      })}
    </span>
  );
}

/**
 * Build a formula string from beaker items.
 *
 * For single-compound crafting (crafter tab, isCrafter = true):
 *   items = [{symbol:"H", atomCount:2}, {symbol:"O", atomCount:1}], moleculeCount = 2
 *   → "2H2O"
 *
 * For multi-reactant mixture (builder / free lab):
 *   items = [{id:"Zn", coefficient:1}, {id:"HCl", coefficient:2}], moleculeCount = 1
 *   → "Zn + 2HCl"
 */
export function buildFormulaString(beaker, moleculeCount = 1, isCrafter = false) {
  if (!beaker || beaker.length === 0) return "";

  const prefix = moleculeCount > 1 ? String(moleculeCount) : "";
  const body = beaker
    .map(el => {
      const rawId = el.id || el.symbol || "";
      const isElement =
        el.atomicNum !== undefined ||
        el.category !== undefined ||
        el.isElement === true ||
        /^[A-Z][a-z]?\d*$/.test(rawId);

      const coeff = el.coefficient ?? 1;
      const coeffStr = (!isElement && coeff > 1) ? String(coeff) : "";

      const baseSymbol = el.symbol || rawId.replace(/\d+$/, "");
      let base = el.label || rawId;

      if (isElement && baseSymbol) {
        const atoms = el.atomCount ?? 1;
        base = `${baseSymbol}${atoms > 1 ? atoms : ""}`;
      }

      return `${coeffStr}${base}`;
    })
    .join("");

  return prefix + body;
}

/** Check whether the beaker contents match the correct reactants (order-independent). */
export function checkAnswer(beaker, correctReactants) {
  if (beaker.length !== correctReactants.length) return false;
  const sorted = [...beaker].sort().join(",");
  const correct = [...correctReactants].sort().join(",");
  return sorted === correct;
}

/** Parses balanced reactants from the equation string, e.g. "2H₂ + O₂ → 2H₂O" → ["2H2", "O2"] */
export function getBalancedReactants(balancedEquation) {
  if (!balancedEquation) return [];
  const reactantsPart = balancedEquation.split("→")[0].trim();
  return reactantsPart.split("+").map(part => {
    return part.trim()
      .replace(/[\u2080-\u2089]/g, m => String.fromCharCode(m.charCodeAt(0) - 0x2080 + 48)) // Unicode subscripts to normal numbers
      .replace(/\s+/g, "");
  });
}
