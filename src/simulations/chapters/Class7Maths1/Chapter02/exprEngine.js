// Safe arithmetic expression evaluator & helpers for Class 7 Maths Part 1 — Chapter 2
// Uses recursive-descent parsing (no eval() / Function()).

export function evalExpr(raw) {
  const s = raw.replace(/\s+/g, '').replace(/×/g, '*').replace(/÷/g, '/').replace(/−/g, '-');
  let i = 0;

  function parseAddSub() {
    let left = parseMulDiv();
    while (i < s.length && (s[i] === '+' || s[i] === '-')) {
      const op = s[i++];
      const right = parseMulDiv();
      left = op === '+' ? left + right : left - right;
    }
    return left;
  }

  function parseMulDiv() {
    let left = parseUnary();
    while (i < s.length && (s[i] === '*' || s[i] === '/')) {
      const op = s[i++];
      const right = parseUnary();
      if (op === '/') {
        if (right === 0) throw new Error('Division by zero');
        left = left / right;
      } else {
        left = left * right;
      }
    }
    return left;
  }

  function parseUnary() {
    if (s[i] === '+') { i++; return parseUnary(); }
    if (s[i] === '-') { i++; return -parseUnary(); }
    if (s[i] === '(') {
      i++;
      const val = parseAddSub();
      if (s[i] !== ')') throw new Error('Unmatched parenthesis');
      i++;
      return val;
    }
    const start = i;
    while (i < s.length && /[0-9.]/.test(s[i])) i++;
    if (start === i) throw new Error(`Unexpected token at ${i}`);
    return Number(s.slice(start, i));
  }

  const result = parseAddSub();
  if (i !== s.length) throw new Error(`Unexpected trailing input at ${i}`);
  return result;
}

// Snail climb simulation (stop immediately upon reaching target height; no final night slip!)
export function simulateSnail(target = 10, dayUp = 3, nightDown = 2) {
  const log = [];
  let h = 0;
  for (let day = 1; day <= 30; day++) {
    h += dayUp;
    if (h >= target) {
      log.push({ day, start: h - dayUp, peak: h, end: h, reached: true });
      return { day, log };
    }
    const peak = h;
    h -= nightDown;
    log.push({ day, start: peak - dayUp, peak, end: h, reached: false });
  }
  return { day: null, log };
}

export function fmtSigned(n) {
  return n < 0 ? `−${Math.abs(n)}` : String(n);
}
