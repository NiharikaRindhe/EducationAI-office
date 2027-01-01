import { describe, it, expect } from 'vitest';
// @ts-expect-error the labs are plain JavaScript
import REACTIONS from '../../src/routes/batch3/labs/Chemistry/Lab/Reactions.js';
// @ts-expect-error the labs are plain JavaScript
import { BASIC_ELEMENTS, COMPOUND_RECIPES, MAX_ATOMS } from '../../src/routes/batch3/labs/Chemistry/Lab/ElementDb.js';
// @ts-expect-error the labs are plain JavaScript
import { solveCircuit, sourceTotals } from '../../src/routes/batch3/labs/Physics/PhysicsHub/hooks/useCircuitSolver.js';
// @ts-expect-error the labs are plain JavaScript
import { calcOpticsMetrics } from '../../src/routes/batch3/labs/Physics/PhysicsHub/hooks/useOpticsLab.js';
// @ts-expect-error the labs are plain JavaScript
import { MEDIUM_PRESETS, visibleSpanMetres } from '../../src/routes/batch3/labs/Physics/SoundWave/constants/soundConstants.js';

import { displacement } from '../src/services/chemistryLab.service.js';

/** The science in the Class 9-10 labs. Each of these was wrong once. */

interface Reaction { id: string; correctReactants: string[]; equation: { balanced: string } }
const reactions = REACTIONS as Reaction[];
const symbols = new Set((BASIC_ELEMENTS as { symbol: string }[]).map((e) => e.symbol));
const recipes = COMPOUND_RECIPES as Record<string, { label: string; atomCounts: Record<string, number> }>;

const plain = (s: string) => s.replace(/[\u2080-\u2089]/g, (c) => String(c.charCodeAt(0) - 0x2080)).replace(/[\u2191\u2193\s]/g, '');
function atoms(formula: string, total: Record<string, number> = {}) {
  const [, n, body] = plain(formula).match(/^(\d*)(.*)$/)!;
  const flat = body!.replace(/\(([A-Za-z0-9]+)\)(\d+)/g, (_, group: string, times: string) => group.repeat(Number(times)));
  for (const m of flat.matchAll(/([A-Z][a-z]?)(\d*)/g)) total[m[1]!] = (total[m[1]!] ?? 0) + Number(n || 1) * Number(m[2] || 1);
  return total;
}
const side = (s: string) => s.split('+').reduce((t, f) => atoms(f, t), {} as Record<string, number>);

describe('chemistry lab', () => {
  it.each(reactions.map((r) => [r.id, r] as const))('%s is balanced and can be finished', (_, r) => {
    const [left, right] = r.equation.balanced.split('\u2192');
    expect(side(left!)).toEqual(side(right!));
    for (const id of r.correctReactants) {
      const element = id.match(/^([A-Z][a-z]?)\d*$/);
      expect(Boolean(recipes[id]) || (element !== null && symbols.has(element[1]!)), `${id} cannot be made`).toBe(true);
    }
    const inEquation = left!.split('+').map((f) => JSON.stringify(Object.entries(atoms(plain(f).replace(/^\d+/, ''))).sort())).sort();
    const inKey = r.correctReactants.map((id) => JSON.stringify(Object.entries(recipes[id]?.atomCounts ?? atoms(id)).sort())).sort();
    expect(inKey).toEqual(inEquation);
  });

  it('every recipe has the atoms its formula shows, and can be built', () => {
    for (const [id, r] of Object.entries(recipes)) {
      expect(r.atomCounts, id).toEqual(atoms(r.label));
      expect(Math.max(...Object.values(r.atomCounts)), id).toBeLessThanOrEqual(MAX_ATOMS as number);
    }
  });
});

describe('circuit lab', () => {
  const part = (type: string, nodeA: string, nodeB: string, value?: number) => ({ id: `${type}${nodeA}${nodeB}`, type, nodeA, nodeB, value });
  const run = (components: object[]) => {
    const r = solveCircuit(components) as { currents: Record<string, number> };
    const t = sourceTotals(components, r.currents) as { volts: number; amps: number };
    return { amps: t.amps, volts: t.volts, ohms: t.volts / t.amps };
  };

  it('resistors in series and in parallel', () => {
    const series = run([part('battery', '1', '0', 9), part('wire', '1', '2'), part('resistor', '2', '3', 10), part('bulb', '3', '0', 5)]);
    expect(series.amps).toBeCloseTo(0.6, 3);
    expect(series.ohms).toBeCloseTo(15, 2);
    const parallel = run([part('battery', '1', '0', 9), part('resistor', '1', '0', 10), part('bulb', '1', '0', 10)]);
    expect(parallel.amps).toBeCloseTo(1.8, 3);
    expect(parallel.ohms).toBeCloseTo(5, 2);
  });

  it('cells in series add their voltage, not their current', () => {
    const r = run([part('battery', '1', '0', 9), part('battery', '2', '1', 9), part('resistor', '2', '0', 10)]);
    expect(r).toEqual({ amps: expect.closeTo(1.8, 3), volts: expect.closeTo(18, 2), ohms: expect.closeTo(10, 2) });
  });

  it('cells in parallel keep their voltage and share the current', () => {
    const r = run([part('battery', '1', '0', 9), part('battery', '2', '3', 9), part('wire', '1', '2'), part('wire', '3', '0'), part('resistor', '2', '3', 10)]);
    expect(r).toEqual({ amps: expect.closeTo(0.9, 3), volts: expect.closeTo(9, 2), ohms: expect.closeTo(10, 2) });
  });
});

describe('light lab', () => {
  // focal length, object distance -> image distance, magnification, real?
  it.each([
    ['concave_mirror', 120, 280, -210, -0.75, true],
    ['concave_mirror', 120, 60, 120, 2, false],
    ['convex_mirror', 120, 280, 84, 0.3, false],
    ['convex_lens', 120, 280, 210, -0.75, true],
    ['convex_lens', 120, 80, -240, 3, false],
    ['concave_lens', 120, 280, -84, 0.3, false],
  ] as const)('%s f=%d u=%d', (type, f, u, v, m, real) => {
    const r = calcOpticsMetrics(type, f, u, 60) as { v: number; m: number; real: boolean; erect: boolean };
    expect(r.v).toBeCloseTo(v, 1);
    expect(r.m).toBeCloseTo(m, 2);
    expect(r.real).toBe(real);
    expect(r.erect).toBe(!real);
  });
});

describe('sound lab', () => {
  it('a wavelength read off the graph is v / f in every medium', () => {
    for (const [key, medium] of Object.entries(MEDIUM_PRESETS as Record<string, { vRef: number; vNorm: number }>)) {
      const frequency = 4;
      const drawnWavelength = (medium.vNorm / frequency) * (visibleSpanMetres(key) as number);
      expect(drawnWavelength).toBeCloseTo(medium.vRef / frequency, 6);
    }
  });
});

describe('free lab: which metal displaces which', () => {
  it.each([
    [['Cu', 'ZnSO4'], false],
    [['Ag', 'CuSO4'], false],
    [['Cu', 'HCl'], false],
    [['Fe', 'CuSO4'], true],
    [['Zn', 'HCl'], true],
    [['Al', 'Fe2O3'], true],
  ])('%s -> %s', (pair, reacts) => {
    expect(displacement(pair)?.reacts).toBe(reacts);
  });

  it('leaves everything else to the AI', () => {
    for (const pair of [['Na', 'Cl2'], ['HCl', 'NaOH'], ['Cu', 'HNO3'], ['Na', 'H2O'], ['CH4', 'O2']]) expect(displacement(pair), pair.join('+')).toBeNull();
  });
});
