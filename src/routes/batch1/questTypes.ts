/** Shared shapes for the quiz engine: one round, its picture, and the knobs a
 *  `games_catalog.params` row may set. No React here, so rounds can be tested
 *  by the thousand without a browser. */

export type ShapeName =
  | 'circle' | 'square' | 'triangle' | 'rectangle' | 'pentagon' | 'hexagon' | 'oval'
  | 'cube' | 'cuboid' | 'cone' | 'cylinder' | 'sphere';

export type ScenePlace = 'inside' | 'on' | 'under' | 'near' | 'far';
export type LineKind = 'standing' | 'sleeping' | 'slanting' | 'curved';

export type Visual =
  | { kind: 'emojis'; text: string }
  | { kind: 'grid'; rows: number; cols: number; emoji: string; count?: number }
  | { kind: 'clock'; h: number; m: number }
  | { kind: 'coins'; values: number[] }
  | { kind: 'fraction'; num: number; den: number }
  | { kind: 'big'; e: string }
  | { kind: 'text'; text: string }
  | { kind: 'ten-frame'; filled: number }
  | { kind: 'groups'; groups: number; size: number; emoji: string }
  | { kind: 'take-away'; total: number; gone: number; emoji: string }
  | { kind: 'column'; a: number; b: number; op: '+' | '−' }
  | { kind: 'shape'; shape: ShapeName }
  | { kind: 'scene'; place: ScenePlace }
  | { kind: 'shadow'; emoji: string }
  | { kind: 'line'; line: LineKind }
  | { kind: 'bars'; title: string; labels: string[]; values: number[]; step: number }
  | { kind: 'field'; w: number; h: number; unit: string }
  | { kind: 'none' };

export interface Round {
  visual: Visual;
  prompt: string;
  options: string[];
  answer: number; // index into options
  /** One short line that says why the answer is right. Shown (and read aloud
   *  in Classes 1–2) after a wrong answer, so a mistake teaches something. */
  why?: string;
  /** Read the choices aloud too. Off where reading the word IS the task. */
  readOptions?: boolean;
}

export interface QuizQuestion {
  q: string;
  /** The right answer is `o[a]`; the engine mixes the order. */
  o: string[];
  a: number;
  why?: string;
  /** Optional picture shown above the choices. */
  e?: string;
}

/**
 * Tuning knobs read from `games_catalog.params` (a JSONB column), so every key
 * is optional and each generator reads only the ones it understands.
 * `level` is deliberately `number | string`: the pattern generator grades
 * difficulty numerically while the clock generator uses it as a mode flag.
 */
export interface QuestParams {
  generator?: string;
  /** Questions in one game. Five when absent. */
  rounds?: number;
  /** For `mix`: several generators taking turns inside one game. */
  of?: QuestParams[];
  min?: number;
  max?: number;
  steps?: number[];
  tables?: number[];
  divisorMax?: number;
  maxItems?: number;
  level?: number | string;
  mode?: string;
  maxAmount?: number;
  parts?: number[];
  ops?: string[];
  words?: { w: string; e: string }[];
  questions?: QuizQuestion[];
}
