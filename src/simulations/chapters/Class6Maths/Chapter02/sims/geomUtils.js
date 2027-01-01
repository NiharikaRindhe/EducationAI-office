export function clamp(val, min, max) {
  return Math.max(min, Math.min(max, val));
}

export function normalizeDeg(deg) {
  return ((deg % 360) + 360) % 360;
}

/**
 * Standard math-angle helper in SVG coords where 0° is right (+x) and
 * positive degrees sweep counterclockwise (so 90° points UP).
 */
export function polarMath(cx, cy, r, degCCW) {
  const rad = (degCCW * Math.PI) / 180;
  return {
    x: cx + r * Math.cos(rad),
    y: cy - r * Math.sin(rad),
  };
}

export function describeArcMath(cx, cy, r, startDeg, endDeg) {
  const sweep = endDeg - startDeg;
  if (Math.abs(sweep) >= 359.99) {
    const p1 = polarMath(cx, cy, r, 0);
    const p2 = polarMath(cx, cy, r, 180);
    return `M ${p1.x} ${p1.y} A ${r} ${r} 0 1 0 ${p2.x} ${p2.y} A ${r} ${r} 0 1 0 ${p1.x} ${p1.y}`;
  }
  const s = polarMath(cx, cy, r, startDeg);
  const e = polarMath(cx, cy, r, endDeg);
  const large = Math.abs(sweep) > 180 ? 1 : 0;
  const sweepFlag = sweep >= 0 ? 0 : 1; // 0 = CCW on SVG
  return `M ${s.x.toFixed(2)} ${s.y.toFixed(2)} A ${r} ${r} 0 ${large} ${sweepFlag} ${e.x.toFixed(2)} ${e.y.toFixed(2)}`;
}

export function describeSectorMath(cx, cy, r, startDeg, endDeg) {
  const sweep = endDeg - startDeg;
  if (Math.abs(sweep) <= 0.01) return '';
  if (Math.abs(sweep) >= 359.99) {
    return describeArcMath(cx, cy, r, 0, 360);
  }
  const s = polarMath(cx, cy, r, startDeg);
  const e = polarMath(cx, cy, r, endDeg);
  const large = Math.abs(sweep) > 180 ? 1 : 0;
  const sweepFlag = sweep >= 0 ? 0 : 1;
  return `M ${cx} ${cy} L ${s.x.toFixed(2)} ${s.y.toFixed(2)} A ${r} ${r} 0 ${large} ${sweepFlag} ${e.x.toFixed(2)} ${e.y.toFixed(2)} Z`;
}

export function classifyAngle(deg) {
  const raw = deg < 0 ? normalizeDeg(deg) : deg;
  const d = Number(raw.toFixed(1));
  if (d === 0) return { label: 'Zero', color: '#64748b', bg: '#f1f5f9' };
  if (d < 90) return { label: 'Acute', color: '#0f766e', bg: '#ccfbf1' };
  if (d === 90) return { label: 'Right', color: '#0284c7', bg: '#e0f2fe' };
  if (d < 180) return { label: 'Obtuse', color: '#d97706', bg: '#fef3c7' };
  if (d === 180) return { label: 'Straight', color: '#4f46e5', bg: '#e0e7ff' };
  if (d < 360) return { label: 'Reflex', color: '#e11d48', bg: '#ffe4e6' };
  return { label: 'Full Turn', color: '#0f766e', bg: '#ccfbf1' };
}

export function toSvgPoint(svgEl, clientX, clientY) {
  if (!svgEl) return { x: 0, y: 0 };
  const ctm = svgEl.getScreenCTM();
  if (!ctm) return { x: 0, y: 0 };
  const pt = new DOMPoint(clientX, clientY).matrixTransform(ctm.inverse());
  return { x: pt.x, y: pt.y };
}
