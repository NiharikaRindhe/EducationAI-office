export const CH12_SIMS = [
  {
    id: 'CH12-S01',
    title: 'Elapsed Time Timeline',
    topic: 'p. 155 · Clocks, Hop Line & Duration Bars',
    bookPage: 1,
  },
  {
    id: 'CH12-S02',
    title: '12-Hr ↔ 24-Hr Day Strip',
    topic: 'pp. 156, 163 · Formats & Rollover',
    bookPage: 2,
  },
  {
    id: 'CH12-S03',
    title: 'Seconds, Race & 60-Tick Clock',
    topic: 'pp. 156–158 · 60 s = 1 min, Race & Timer',
    bookPage: 3,
  },
  {
    id: 'CH12-S04',
    title: 'Seconds-Hand Wraparound Lab',
    topic: 'pp. 159–160 · Crossing 12 & Set Hand',
    bookPage: 5,
  },
  {
    id: 'CH12-S05',
    title: 'Base-60 Conversions & Schedules',
    topic: 'pp. 161–163 · ×60 / ÷60 & Timelines',
    bookPage: 7,
  },
];

export function pad2(n) {
  return String(Math.max(0, Math.trunc(n))).padStart(2, '0');
}

export function fmt12(totalMin) {
  const m = ((Math.trunc(totalMin) % 1440) + 1440) % 1440;
  const h24 = Math.floor(m / 60);
  const min = m % 60;
  const suffix = h24 >= 12 ? 'p.m.' : 'a.m.';
  const h12 = h24 % 12 === 0 ? 12 : h24 % 12;
  return `${pad2(h12)}:${pad2(min)} ${suffix}`;
}

export function fmt24(totalMin) {
  const m = ((Math.trunc(totalMin) % 1440) + 1440) % 1440;
  const h24 = Math.floor(m / 60);
  const min = m % 60;
  return `${pad2(h24)}:${pad2(min)}`;
}

export function fmtDurHM(totalMin) {
  const safe = Math.max(0, Math.trunc(totalMin));
  const h = Math.floor(safe / 60);
  const m = safe % 60;
  if (h === 0) return `${m} min`;
  if (m === 0) return `${h} h`;
  return `${h} h ${m} min`;
}

export function fmtDurMS(totalSec) {
  const safe = Math.max(0, Math.trunc(totalSec));
  const m = Math.floor(safe / 60);
  const s = safe % 60;
  if (m === 0) return `${s} s`;
  if (s === 0) return `${m} min`;
  return `${m} min ${s} s`;
}

// CH12-S01: Elapsed time presets (p. 155)
export const ELAPSED_PRESETS = [
  { id: 'yoga', label: '05:35 → 05:55 a.m.', startMin: 5 * 60 + 35, endMin: 5 * 60 + 55 },
  { id: 'p1', label: '01:15 → 01:42 p.m.', startMin: 13 * 60 + 15, endMin: 13 * 60 + 42 },
  { id: 'p2', label: '03:18 → 08:18 p.m.', startMin: 15 * 60 + 18, endMin: 20 * 60 + 18 },
  { id: 'p3', label: '09:15 → 11:30 a.m.', startMin: 9 * 60 + 15, endMin: 11 * 60 + 30 },
  { id: 'ch', label: '10:45 a.m. → 12:10 p.m.', startMin: 10 * 60 + 45, endMin: 12 * 60 + 10 },
];

export const PAINTING_TIMES = [
  { id: 'raghav', name: 'Raghav', mins: 80, label: '1 h 20 min', color: '#0d9488' },
  { id: 'ritu', name: 'Ritu', mins: 95, label: '1 h 35 min', color: '#d97706' },
  { id: 'rani', name: 'Rani', mins: 130, label: '2 h 10 min', color: '#e11d48' },
];

// CH12-S02: 24-hour match pairs (p. 156)
export const MATCH_PAIRS_24 = [
  { id: 'm1', t12: '06:30 a.m.', t24: '06:30' },
  { id: 'm2', t12: '08:45 p.m.', t24: '20:45' },
  { id: 'm3', t12: '11:45 p.m.', t24: '23:45' },
  { id: 'm4', t12: '04:30 a.m.', t24: '04:30' },
  { id: 'm5', t12: '07:30 p.m.', t24: '19:30' },
  { id: 'm6', t12: '01:30 a.m.', t24: '01:30' },
];

// CH12-S04: Set End Hand scenarios (p. 160)
export const SET_HAND_CASES = [
  { id: 'e1', label: ':00 + 20 s', startSec: 0, durSec: 20, endSec: 20 },
  { id: 'e2', label: ':00 + 30 s', startSec: 0, durSec: 30, endSec: 30 },
  { id: 'e3', label: ':45 + 60 s', startSec: 45, durSec: 60, endSec: 45 },
  { id: 'e4', label: ':55 + 40 s', startSec: 55, durSec: 40, endSec: 35 },
];

// CH12-S05: Schedule stories (pp. 162–163)
export const SCHEDULE_STORIES = [
  { id: 'study', label: 'Study 4×50', startMin: 16 * 60, deltaMin: 200, dir: 1, text: '4 × 50 min = 200 min' },
  { id: 'visit', label: 'Visit', startMin: 8 * 60, deltaMin: 65, dir: 1, text: '08:00 → 09:05 a.m.' },
  { id: 'jyoti', label: 'Jyoti', startMin: 18 * 60 + 15, deltaMin: 105, dir: 1, text: '06:15 p.m. + 1 h 45 min' },
  { id: 'raji', label: 'Raji', startMin: 18 * 60, deltaMin: 90, dir: 1, text: '06:00 p.m. + 1 h 30 min' },
  { id: 'alya', label: 'Alya', startMin: 17 * 60 + 30, deltaMin: 70, dir: 1, text: '05:30 p.m. + 1 h 10 min' },
  { id: 'ragini', label: 'Ragini (−)', startMin: 21 * 60 + 40, deltaMin: 70, dir: -1, text: '09:40 p.m. − 1 h 10 min' },
  { id: 'picnic', label: 'Picnic', startMin: 8 * 60 + 30, deltaMin: 250, dir: 1, text: '08:30 a.m. + 4 h 10 min' },
  { id: 'lunch', label: 'Lunch', startMin: 12 * 60 + 30, deltaMin: 35, dir: 1, text: '12:30 p.m. + 35 min' },
  { id: 'midnight', label: 'Midnight', startMin: 20 * 60 + 35, deltaMin: 505, dir: 1, text: '08:35 p.m. + 8 h 25 min' },
];
