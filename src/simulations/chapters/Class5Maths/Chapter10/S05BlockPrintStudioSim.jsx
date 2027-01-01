import { useMemo, useState } from 'react';
import {
  Check,
  FlipHorizontal2,
  Grid2x2,
  RotateCcw,
  RotateCw,
  Scissors,
  Sparkles,
  Stamp,
  Trash2,
} from 'lucide-react';
import { LabShell, Pill, Scene } from '../../Class6Maths/Chapter01/sims/MathUI';
import { CoachTip, FoldBadge, SpinBadge } from './Ch10Art';
import { BLOCK_PAIRS } from './ch10Configs';

const TABS = [
  { id: 'match', label: 'Flip-Stamp Match' },
  { id: 'ab', label: 'Designs A & B' },
  { id: 'cloth', label: 'Vegetable Print Cloth' },
];

const PRINT_ORDER = ['a', 'b', 'c', 'd', 'e'];

const TURN_OPTIONS = [
  { step: 0, label: 'Start', hint: 'Starting position' },
  { step: 1, label: '¼', hint: '¼ turn' },
  { step: 2, label: '½', hint: '½ turn' },
  { step: 3, label: '¾', hint: '¾ turn' },
  { step: 4, label: '1 full', hint: '1 full turn' },
];

const PRINT_COLORS = {
  a: { ink: '#1d4ed8', soft: '#93c5fd', dark: '#1e3a8a', label: 'Blue' },
  b: { ink: '#15803d', soft: '#86efac', dark: '#14532d', label: 'Green' },
  c: { ink: '#9a3412', soft: '#fdba74', dark: '#7c2d12', label: 'Ochre' },
  d: { ink: '#ca8a04', soft: '#fde047', dark: '#854d0e', label: 'Yellow' },
  e: { ink: '#b91c1c', soft: '#fca5a5', dark: '#7f1d1d', label: 'Red' },
};

const INK_BOWLS = [
  { id: 'indigo', label: 'Indigo', fill: '#1e3a8a', rim: '#1d4ed8', light: '#dbeafe' },
  { id: 'marigold', label: 'Marigold', fill: '#d97706', rim: '#b45309', light: '#fef3c7' },
  { id: 'madder', label: 'Madder Red', fill: '#b91c1c', rim: '#991b1b', light: '#fee2e2' },
];

const INK_MAP = Object.fromEntries(INK_BOWLS.map((b) => [b.id, b]));

const BLOCK_BY_ID = Object.fromEntries(BLOCK_PAIRS.map((p) => [p.blockId, p]));
const PRINT_TO_PAIR = Object.fromEntries(BLOCK_PAIRS.map((p) => [p.printId, p]));

const SHORT_PRINT_NAMES = {
  a: 'Blue rosette',
  b: 'Green leafy vine',
  c: 'Scalloped paisley',
  d: 'Yellow lotus',
  e: 'Red fan arch',
};

const SLOT_ORDER = ['top', 'right', 'bottom', 'left'];
const SLOT_ANGLES = { top: 0, right: 90, bottom: 180, left: 270 };
const SLOT_LABELS = { top: 'Top', right: 'Right', bottom: 'Bottom', left: 'Left' };

function buildOkraStarPath(outerR = 26, innerR = 13) {
  const pts = [];
  for (let k = 0; k < 5; k += 1) {
    const aTip = ((k * 72 - 90) * Math.PI) / 180;
    const aLeft = ((k * 72 - 90 - 24) * Math.PI) / 180;
    const aRight = ((k * 72 - 90 + 24) * Math.PI) / 180;
    const aMid = ((k * 72 - 90 + 36) * Math.PI) / 180;

    const tipX = (Math.cos(aTip) * outerR).toFixed(2);
    const tipY = (Math.sin(aTip) * outerR).toFixed(2);
    const lX = (Math.cos(aLeft) * (outerR * 0.92)).toFixed(2);
    const lY = (Math.sin(aLeft) * (outerR * 0.92)).toFixed(2);
    const rX = (Math.cos(aRight) * (outerR * 0.92)).toFixed(2);
    const rY = (Math.sin(aRight) * (outerR * 0.92)).toFixed(2);
    const mX = (Math.cos(aMid) * innerR).toFixed(2);
    const mY = (Math.sin(aMid) * innerR).toFixed(2);

    if (k === 0) {
      pts.push(`M ${lX} ${lY}`);
    }
    pts.push(`Q ${tipX} ${tipY} ${rX} ${rY}`);
    pts.push(`L ${mX} ${mY}`);
    const nextL = (((k + 1) * 72 - 90 - 24) * Math.PI) / 180;
    pts.push(
      `L ${(Math.cos(nextL) * (outerR * 0.92)).toFixed(2)} ${(
        Math.sin(nextL) *
        (outerR * 0.92)
      ).toFixed(2)}`
    );
  }
  pts.push('Z');
  return pts.join(' ');
}

const OKRA_PATH = buildOkraStarPath(26, 14.5);

const OKRA_SEEDS = [0, 1, 2, 3, 4].map((k) => {
  const ang = k * 72;
  return { k, ang };
});

function createEmptyGrid() {
  return Array.from({ length: 4 }, () => Array(4).fill(null));
}

function sameStamp(a, b) {
  if (!a && !b) return true;
  if (!a || !b) return false;
  return a.stamp === b.stamp && a.color === b.color && a.state === b.state;
}

function flipStampX(cell) {
  if (!cell) return null;
  if (cell.stamp === 'potato') return cell;
  return { ...cell, state: (72 - cell.state) % 72 };
}

function flipStampY(cell) {
  if (!cell) return null;
  if (cell.stamp === 'potato') return cell;
  return { ...cell, state: (36 - cell.state + 72) % 72 };
}

function rotateStampCW(cell, quarterTurns = 1) {
  if (!cell) return null;
  const q = ((quarterTurns % 4) + 4) % 4;
  if (cell.stamp === 'potato') {
    return { ...cell, state: (cell.state + q) % 2 };
  }
  return { ...cell, state: (cell.state + q * 18) % 72 };
}

function analyzeClothSymmetry(grid) {
  let count = 0;
  for (let r = 0; r < 4; r += 1) {
    for (let c = 0; c < 4; c += 1) {
      if (grid[r][c]) count += 1;
    }
  }
  if (count === 0) {
    return {
      count: 0,
      foldV: false,
      foldH: false,
      hasFold: false,
      quarter: false,
      half: false,
      hasSpin: false,
      smallestTurn: null,
    };
  }

  let foldV = true;
  let foldH = true;
  let quarter = true;
  let half = true;

  for (let r = 0; r < 4; r += 1) {
    for (let c = 0; c < 4; c += 1) {
      const cell = grid[r][c];
      if (!sameStamp(flipStampX(cell), grid[r][3 - c])) foldV = false;
      if (!sameStamp(flipStampY(cell), grid[3 - r][c])) foldH = false;
      if (!sameStamp(rotateStampCW(cell, 1), grid[c][3 - r])) quarter = false;
      if (!sameStamp(rotateStampCW(cell, 2), grid[3 - r][3 - c])) half = false;
    }
  }

  return {
    count,
    foldV,
    foldH,
    hasFold: foldV || foldH,
    quarter,
    half,
    hasSpin: quarter || half,
    smallestTurn: quarter ? '¼' : half ? '½' : null,
  };
}

function analyzeDesignASymmetry(stamps) {
  const vals = SLOT_ORDER.map((k) => Boolean(stamps[k]));
  const count = vals.filter(Boolean).length;
  if (count === 0) {
    return {
      count: 0,
      matchesQuarter: false,
      matchesHalf: false,
      matchesThreeQuarter: false,
      hasSpin: false,
      foldV: false,
      foldH: false,
      foldDiag1: false,
      foldDiag2: false,
      hasFold: false,
      smallestTurn: null,
    };
  }
  const { top, right, bottom, left } = stamps;
  const matchesQuarter = top === right && right === bottom && bottom === left;
  const matchesHalf = top === bottom && right === left;
  const matchesThreeQuarter = matchesQuarter;
  const foldV = left === right;
  const foldH = top === bottom;
  const foldDiag1 = top === left && right === bottom;
  const foldDiag2 = top === right && left === bottom;
  return {
    count,
    matchesQuarter,
    matchesHalf,
    matchesThreeQuarter,
    hasSpin: matchesQuarter || matchesHalf,
    foldV,
    foldH,
    foldDiag1,
    foldDiag2,
    hasFold: foldV || foldH || foldDiag1 || foldDiag2,
    smallestTurn: matchesQuarter ? '¼' : matchesHalf ? '½' : null,
  };
}

// Stylised vector versions matching NCERT p. 140's 5 blocks (i)–(v) & prints (a)–(e)
function BlockMotifGlyph({ blockId, main = '#6b3e1f', accent = '#f3d9b1', detail = '#4a2a12' }) {
  if (blockId === 'i') {
    // Paisley (i) — curves strongly to the RIGHT on the wooden block face
    return (
      <g>
        <path
          d="M 38 66 C 18 64 16 40 28 24 C 36 14 52 12 61 18 C 52 21 48 28 53 35 C 62 46 58 66 38 66 Z"
          fill={main}
        />
        <path
          d="M 38 59 C 26 58 24 42 32 30 C 37 23 45 21 51 22 C 44 26 42 32 46 38 C 51 46 49 59 38 59 Z"
          fill="none"
          stroke={accent}
          strokeWidth="2.5"
          strokeDasharray="3 2.5"
        />
        <circle cx="38" cy="48" r="6" fill={accent} />
        <circle cx="38" cy="48" r="2.5" fill={detail} />
        <circle cx="34" cy="36" r="2" fill={accent} />
        <circle cx="41" cy="31" r="1.8" fill={accent} />
        <circle cx="48" cy="21" r="1.6" fill={accent} />
      </g>
    );
  }
  if (blockId === 'ii') {
    // Lotus (ii) — flared petals + clear small leaf curl on RIGHT side
    return (
      <g>
        <path d="M 40 15 C 31 28 31 44 40 53 C 49 44 49 28 40 15 Z" fill={main} />
        <path d="M 36 53 C 23 46 18 33 23 21 C 30 27 34 39 36 53 Z" fill={main} />
        <path d="M 44 53 C 57 46 62 33 57 21 C 50 27 46 39 44 53 Z" fill={main} />
        <path d="M 33 54 C 20 53 12 46 13 38 C 21 40 28 46 33 54 Z" fill={main} />
        <path d="M 47 54 C 60 53 68 46 67 38 C 59 40 52 46 47 54 Z" fill={main} />
        <path d="M 38 53 L 38 66 L 42 66 L 42 53 Z" fill={main} />
        {/* Asymmetric curling side bud on the right so left-right flip is unmistakable */}
        <path
          d="M 42 62 C 53 64 62 60 66 52 C 62 52 57 54 55 58 C 52 59 47 59 42 60 Z"
          fill={main}
        />
        <circle cx="65" cy="51" r="2.6" fill={accent} stroke={detail} strokeWidth="1.2" />
        <path d="M 40 24 L 40 44" stroke={accent} strokeWidth="2.2" strokeLinecap="round" />
        <circle cx="29" cy="36" r="2" fill={accent} />
        <circle cx="51" cy="36" r="2" fill={accent} />
      </g>
    );
  }
  if (blockId === 'iii') {
    // Rosette (iii) — 8-petal flower + distinct corner leafy swirl on top-RIGHT
    const petals = Array.from({ length: 8 }, (_, idx) => idx * 45);
    return (
      <g>
        {petals.map((ang) => (
          <ellipse
            key={ang}
            cx="40"
            cy="24"
            rx="5.5"
            ry="11"
            fill={main}
            transform={`rotate(${ang} 40 40)`}
          />
        ))}
        <circle cx="40" cy="40" r="10.5" fill={accent} />
        <circle cx="40" cy="40" r="5.5" fill={detail} />
        <circle cx="40" cy="40" r="2" fill={accent} />
        {/* Asymmetric top-right carved corner bud */}
        <path
          d="M 55 21 C 61 13 69 13 70 21 C 64 21 59 23 55 25 Z"
          fill={main}
        />
        <circle cx="67" cy="18" r="1.8" fill={accent} />
      </g>
    );
  }
  if (blockId === 'iv') {
    // Fan Arch (iv) — textbook example! Radiating fan pleats + right-side stem curl
    return (
      <g>
        <path
          d="M 14 55 C 14 27 26 14 40 14 C 54 14 66 27 66 55 Z"
          fill={main}
        />
        <path d="M 40 53 L 21 39" stroke={accent} strokeWidth="2.4" strokeLinecap="round" />
        <path d="M 40 53 L 28 24" stroke={accent} strokeWidth="2.4" strokeLinecap="round" />
        <path d="M 40 53 L 40 19" stroke={accent} strokeWidth="2.4" strokeLinecap="round" />
        <path d="M 40 53 L 52 24" stroke={accent} strokeWidth="2.4" strokeLinecap="round" />
        <path d="M 40 53 L 59 39" stroke={accent} strokeWidth="2.4" strokeLinecap="round" />
        <path d="M 27 55 A 13 13 0 0 1 53 55 Z" fill={accent} />
        <circle cx="40" cy="52" r="4.5" fill={detail} />
        {/* Distinct right-side arch flourish so flip is crystal clear */}
        <path
          d="M 60 55 C 67 55 71 61 65 66 C 60 66 57 62 57 55 Z"
          fill={main}
        />
        <rect x="14" y="55" width="44" height="5" rx="2" fill={detail} />
      </g>
    );
  }
  // Leafy Vine (v) — S-curving vine bending strongly across left-to-right
  return (
    <g>
      <path
        d="M 22 65 C 24 47 52 46 56 26 C 57 20 55 16 52 14"
        fill="none"
        stroke={main}
        strokeWidth="5"
        strokeLinecap="round"
      />
      <path d="M 30 55 C 17 51 14 41 21 37 C 28 40 31 48 30 55 Z" fill={main} />
      <path d="M 42 46 C 54 49 65 44 64 35 C 55 34 46 39 42 46 Z" fill={main} />
      <path d="M 46 35 C 33 32 29 22 36 16 C 43 19 47 28 46 35 Z" fill={main} />
      <path d="M 55 21 C 62 15 68 15 69 22 C 63 24 58 24 55 21 Z" fill={main} />
      <circle cx="28" cy="60" r="3" fill={accent} stroke={detail} strokeWidth="1.2" />
      <circle cx="38" cy="41" r="2.6" fill={accent} stroke={detail} strokeWidth="1.2" />
      <circle cx="52" cy="30" r="2.6" fill={accent} stroke={detail} strokeWidth="1.2" />
    </g>
  );
}

function WoodBlockTile({ blockId, size = 64 }) {
  return (
    <svg
      viewBox="0 0 80 80"
      width={size}
      height={size}
      className="shrink-0"
      aria-hidden="true"
    >
      <rect x="4" y="6" width="72" height="70" rx="12" fill="#854d0e" />
      <rect x="4" y="2" width="72" height="70" rx="12" fill="#deb887" stroke="#92400e" strokeWidth="2.5" />
      <rect x="10" y="8" width="60" height="58" rx="8" fill="#ebd2ae" stroke="#b45309" strokeWidth="1" strokeDasharray="3 2" />
      <g transform="translate(0 -1)">
        <BlockMotifGlyph blockId={blockId} main="#6b3e1f" accent="#ebd2ae" detail="#451a03" />
      </g>
    </svg>
  );
}

function ClothPrintTile({ printId, size = 64 }) {
  const pair = PRINT_TO_PAIR[printId];
  const palette = PRINT_COLORS[printId];
  return (
    <svg
      viewBox="0 0 80 80"
      width={size}
      height={size}
      className="shrink-0"
      aria-hidden="true"
    >
      <rect x="4" y="4" width="72" height="72" rx="10" fill="#fdf8ef" stroke="#d6c7ae" strokeWidth="2" />
      <line x1="4" y1="22" x2="76" y2="22" stroke="#efe4d0" strokeWidth="1" />
      <line x1="4" y1="40" x2="76" y2="40" stroke="#efe4d0" strokeWidth="1" />
      <line x1="4" y1="58" x2="76" y2="58" stroke="#efe4d0" strokeWidth="1" />
      <line x1="22" y1="4" x2="22" y2="76" stroke="#efe4d0" strokeWidth="1" />
      <line x1="40" y1="4" x2="40" y2="76" stroke="#efe4d0" strokeWidth="1" />
      <line x1="58" y1="4" x2="58" y2="76" stroke="#efe4d0" strokeWidth="1" />
      {/* Horizontally mirrored impression — because wooden stamps press face-down! */}
      <g transform="translate(80 0) scale(-1 1)">
        <BlockMotifGlyph
          blockId={pair.blockId}
          main={palette.ink}
          accent={palette.soft}
          detail={palette.dark}
        />
      </g>
    </svg>
  );
}

function FernArm({ fill = '#15803d', berry = '#b91c1c', opacity = 1, dashed = false }) {
  if (dashed) {
    return (
      <g opacity={opacity}>
        <path
          d="M 120 108 L 120 34"
          stroke="#94a3b8"
          strokeWidth="2.5"
          strokeDasharray="4 4"
          strokeLinecap="round"
        />
        <ellipse
          cx="120"
          cy="68"
          rx="22"
          ry="34"
          fill="none"
          stroke="#94a3b8"
          strokeWidth="2"
          strokeDasharray="4 4"
        />
      </g>
    );
  }
  return (
    <g opacity={opacity}>
      <path d="M 120 112 L 120 36" stroke={fill} strokeWidth="3.5" strokeLinecap="round" />
      {/* Symmetric paired leaflets */}
      <path d="M 120 96 C 107 93 102 84 106 78 C 113 80 118 87 120 96 Z" fill={fill} />
      <path d="M 120 96 C 133 93 138 84 134 78 C 127 80 122 87 120 96 Z" fill={fill} />
      <path d="M 120 80 C 105 76 100 66 105 60 C 113 63 118 70 120 80 Z" fill={fill} />
      <path d="M 120 80 C 135 76 140 66 135 60 C 127 63 122 70 120 80 Z" fill={fill} />
      <path d="M 120 64 C 109 60 105 51 110 46 C 115 49 119 55 120 64 Z" fill={fill} />
      <path d="M 120 64 C 131 60 135 51 130 46 C 125 49 121 55 120 64 Z" fill={fill} />
      <path d="M 120 48 C 114 40 114 31 120 24 C 126 31 126 40 120 48 Z" fill={fill} />
      <circle cx="120" cy="40" r="2.8" fill={berry} />
      <circle cx="110" cy="86" r="2.2" fill="#f59e0b" />
      <circle cx="130" cy="86" r="2.2" fill="#f59e0b" />
    </g>
  );
}

function QuatrefoilPetal({ fill = '#1e3a8a', inner = '#d97706', core = '#b91c1c', ghost = false }) {
  if (ghost) {
    return (
      <path
        d="M 120 114 C 95 94 94 56 120 28 C 146 56 145 94 120 114 Z"
        fill="none"
        stroke="#94a3b8"
        strokeWidth="2"
        strokeDasharray="4 4"
      />
    );
  }
  return (
    <g>
      <path
        d="M 120 114 C 95 94 94 56 120 28 C 146 56 145 94 120 114 Z"
        fill={fill}
        stroke="#fef3c7"
        strokeWidth="1.5"
      />
      <path d="M 120 104 C 105 90 105 64 120 44 C 135 64 135 90 120 104 Z" fill={inner} />
      <path d="M 120 94 C 112 85 112 69 120 57 C 128 69 128 85 120 94 Z" fill={core} />
      <circle cx="120" cy="76" r="3.6" fill="#fef3c7" />
    </g>
  );
}

function VeggieStampGlyph({ cell, size = 48 }) {
  if (!cell) return null;
  const ink = INK_MAP[cell.color];
  if (cell.stamp === 'okra') {
    return (
      <svg viewBox="-34 -34 68 68" width={size} height={size} aria-hidden="true">
        <g transform={`rotate(${cell.state})`}>
          <path d={OKRA_PATH} fill={ink.fill} stroke={ink.rim} strokeWidth="1.2" />
          {OKRA_SEEDS.map(({ k, ang }) => (
            <ellipse
              key={k}
              cx="0"
              cy="-14.5"
              rx="3.1"
              ry="5.2"
              fill="#fdf8ef"
              transform={`rotate(${ang})`}
            />
          ))}
          <circle cx="0" cy="0" r="2.6" fill="#fdf8ef" />
        </g>
      </svg>
    );
  }
  // Potato oval with crisp horizontal stripes at state 0, vertical stripes at state 1
  return (
    <svg viewBox="-34 -34 68 68" width={size} height={size} aria-hidden="true">
      <g transform={`rotate(${cell.state === 1 ? 90 : 0})`}>
        <ellipse cx="0" cy="0" rx="25" ry="18" fill={ink.fill} stroke={ink.rim} strokeWidth="1.2" />
        <path d="M -20 -8 L 20 -8" stroke="#fdf8ef" strokeWidth="3.2" strokeLinecap="round" />
        <path d="M -22 0 L 22 0" stroke="#fdf8ef" strokeWidth="3.2" strokeLinecap="round" />
        <path d="M -20 8 L 20 8" stroke="#fdf8ef" strokeWidth="3.2" strokeLinecap="round" />
      </g>
    </svg>
  );
}

function FlipStampMatchTab() {
  const [selectedBlockId, setSelectedBlockId] = useState('i');
  const [stamped, setStamped] = useState(false);
  // Pre-match textbook example (iv) ↔ (e)
  const [matched, setMatched] = useState({ iv: 'e' });
  const [tip, setTip] = useState(null);

  const activePair = BLOCK_BY_ID[selectedBlockId];
  const matchedPrints = useMemo(() => new Set(Object.values(matched)), [matched]);

  function handleSelectBlock(blockId) {
    setSelectedBlockId(blockId);
    setStamped(false);
    const pair = BLOCK_BY_ID[blockId];
    if (matched[blockId]) {
      setTip({
        tone: 'aha',
        title: 'Matched',
        text: `${pair.blockName} ↔ Print (${matched[blockId]}).`,
      });
    } else {
      setTip(null);
    }
  }

  function handleSelectPrint(printId) {
    const pair = BLOCK_BY_ID[selectedBlockId];
    if (matched[selectedBlockId]) {
      setTip({
        tone: 'info',
        title: 'Pick Another Block',
        text: `${pair.blockName} is already matched! Tap an unmatched wooden block above.`,
      });
      return;
    }
    if (pair.printId === printId) {
      const next = { ...matched, [selectedBlockId]: printId };
      setMatched(next);
      setStamped(true);
      if (Object.keys(next).length === BLOCK_PAIRS.length) {
        setTip({
          tone: 'aha',
          title: 'All 5 matched',
          text: 'Face-down stamps always mirror L ↔ R.',
        });
      } else {
        setTip({
          tone: 'aha',
          title: 'Match',
          text: `${pair.blockName} ↔ (${printId}) ${SHORT_PRINT_NAMES[printId]}.`,
        });
      }
    } else {
      setTip({
        tone: 'oops',
        title: 'Not a match',
        text: `Block flips L ↔ R — (${printId}) doesn't match ${pair.blockName}.`,
      });
    }
  }

  return (
    <div className="flex flex-col gap-3">
      {/* Hero Ink & Flip-Stamp demonstration */}
      <Scene className="p-3 sm:p-4">
        <div className="flex flex-col items-center justify-between gap-3 sm:flex-row sm:gap-4">
          <div className="flex flex-col items-center gap-1">
            <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-[11px] font-bold text-amber-900">
              Wooden Block (face-up)
            </span>
            <div className="relative flex h-28 w-28 items-center justify-center rounded-2xl border border-amber-200 bg-amber-50/70 shadow-inner">
              <div
                className="transition-transform duration-700 ease-out"
                style={{
                  transform: stamped ? 'translateX(6px) scaleX(-1)' : 'translateX(0px) scaleX(1)',
                }}
              >
                <WoodBlockTile blockId={selectedBlockId} size={88} />
              </div>
              <span className="absolute bottom-1 left-2 text-[10px] font-bold text-amber-900/70">
                L
              </span>
              <span className="absolute bottom-1 right-2 text-[10px] font-bold text-amber-900/70">
                R
              </span>
            </div>
            <span className="text-xs font-bold text-slate-700">{activePair.blockName}</span>
          </div>

          <div className="flex flex-col items-center gap-2">
            <div className="flex items-center gap-1.5 text-xs font-bold text-teal-800">
              <FlipHorizontal2 className="h-4 w-4" aria-hidden="true" />
              <span>Flips L ↔ R face-down</span>
            </div>
            <button
              type="button"
              onClick={() => setStamped((prev) => !prev)}
              className="inline-flex cursor-pointer items-center gap-2 rounded-full border-2 border-teal-700 bg-teal-700 px-5 py-2.5 text-sm font-bold text-white shadow-sm transition-all hover:bg-teal-800"
            >
              <Stamp className="h-4 w-4" aria-hidden="true" />
              {stamped ? 'Lift Block & Reset' : 'Ink & Flip-Stamp!'}
            </button>
          </div>

          <div className="flex flex-col items-center gap-1">
            <span className="rounded-full bg-rose-50 px-2.5 py-0.5 text-[11px] font-bold text-rose-900">
              Cloth Print (mirror!)
            </span>
            <div className="relative flex h-28 w-28 items-center justify-center rounded-2xl border border-stone-300 bg-[#fdf8ef] shadow-inner">
              <div
                className="transition-all duration-500 ease-out"
                style={{
                  opacity: stamped ? 1 : 0.14,
                  transform: stamped ? 'scale(1)' : 'scale(0.92)',
                }}
              >
                <ClothPrintTile printId={activePair.printId} size={88} />
              </div>
              {!stamped && (
                <span className="absolute inset-0 flex items-center justify-center px-2 text-center text-[11px] font-semibold text-stone-500">
                  Tap button to stamp
                </span>
              )}
              <span className="absolute bottom-1 left-2 text-[10px] font-bold text-stone-500">
                R
              </span>
              <span className="absolute bottom-1 right-2 text-[10px] font-bold text-stone-500">
                L
              </span>
            </div>
            <span className="text-xs font-bold text-slate-700">
              {stamped ? `Print (${activePair.printId}) mirror!` : 'Waiting for ink…'}
            </span>
          </div>
        </div>
      </Scene>

      {tip && (
        <CoachTip tone={tip.tone} title={tip.title}>
          {tip.text}
        </CoachTip>
      )}

      {/* Matching Board */}
      <div className="flex flex-col gap-2.5 rounded-2xl border border-slate-200 bg-white/90 p-3 shadow-2xs">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-bold text-slate-700">
            1. Pick a wooden block (i)–(v)
          </span>
          <div className="flex items-center gap-2">
            <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-bold text-emerald-800">
              {Object.keys(matched).length} / 5 matched
            </span>
            <button
              type="button"
              onClick={() => {
                setMatched({ iv: 'e' });
                setSelectedBlockId('i');
                setStamped(false);
                setTip(null);
              }}
              className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-slate-200 bg-white px-2.5 py-0.5 text-[11px] font-semibold text-slate-600 hover:bg-slate-50"
            >
              <RotateCcw className="h-3 w-3" aria-hidden="true" />
              Reset
            </button>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2 sm:grid-cols-5">
          {BLOCK_PAIRS.map((pair) => {
            const isSelected = selectedBlockId === pair.blockId;
            const isMatched = Boolean(matched[pair.blockId]);
            return (
              <button
                key={pair.blockId}
                type="button"
                onClick={() => handleSelectBlock(pair.blockId)}
                className={`relative flex cursor-pointer flex-col items-center gap-1 rounded-xl border-2 p-2 text-center transition-all ${
                  isSelected
                    ? 'border-teal-700 bg-teal-50/70 shadow-xs'
                    : isMatched
                    ? 'border-emerald-300 bg-emerald-50/60'
                    : 'border-slate-200 bg-white hover:border-amber-300 hover:bg-amber-50/40'
                }`}
              >
                <WoodBlockTile blockId={pair.blockId} size={56} />
                <span className="text-[11px] font-bold leading-tight text-slate-800">
                  {pair.blockName}
                </span>
                {isMatched ? (
                  <span className="inline-flex items-center gap-0.5 rounded-full bg-emerald-600 px-2 py-0.5 text-[10px] font-bold text-white">
                    <Check className="h-3 w-3" aria-hidden="true" />
                    ({pair.printId}){pair.blockId === 'iv' ? ' ex.' : ''}
                  </span>
                ) : (
                  <span className="text-[10px] font-medium text-slate-500">
                    {isSelected ? 'Selected' : 'Tap to pick'}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        <div className="pt-1 text-xs font-bold text-slate-700">
          2. Tap its mirrored cloth half-print (a)–(e)
        </div>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-5">
          {PRINT_ORDER.map((printId) => {
            const pair = PRINT_TO_PAIR[printId];
            const isMatched = matchedPrints.has(printId);
            const palette = PRINT_COLORS[printId];
            return (
              <button
                key={printId}
                type="button"
                disabled={isMatched}
                onClick={() => handleSelectPrint(printId)}
                className={`relative flex cursor-pointer flex-col items-center gap-1 rounded-xl border-2 p-2 text-center transition-all disabled:cursor-default ${
                  isMatched
                    ? 'border-emerald-300 bg-emerald-50/60'
                    : 'border-slate-200 bg-[#fdf8ef]/60 hover:border-teal-500 hover:bg-white'
                }`}
              >
                <ClothPrintTile printId={printId} size={56} />
                <span className="text-[11px] font-bold leading-tight text-slate-800">
                  ({printId}) {SHORT_PRINT_NAMES[printId]}
                </span>
                {isMatched ? (
                  <span className="inline-flex items-center gap-0.5 rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-bold text-emerald-800">
                    <Check className="h-3 w-3" aria-hidden="true" />
                    Block ({pair.blockId})
                  </span>
                ) : (
                  <span
                    className="rounded-full px-2 py-0.5 text-[10px] font-semibold"
                    style={{ backgroundColor: `${palette.soft}55`, color: palette.dark }}
                  >
                    {palette.label} ink
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function DesignsABTab() {
  const [design, setDesign] = useState('A');
  const [stampsA, setStampsA] = useState({
    top: true,
    right: true,
    bottom: true,
    left: true,
  });
  const [turnStep, setTurnStep] = useState(0);
  const [showFold, setShowFold] = useState(false);

  const symA = useMemo(() => analyzeDesignASymmetry(stampsA), [stampsA]);

  const currentMatch = useMemo(() => {
    if (design === 'B') return true;
    if (symA.count === 0) return false;
    if (turnStep === 0 || turnStep === 4) return true;
    if (turnStep === 1 || turnStep === 3) return symA.matchesQuarter;
    return symA.matchesHalf;
  }, [design, symA, turnStep]);

  function switchDesign(next) {
    setDesign(next);
    setTurnStep(0);
    setShowFold(false);
  }

  function toggleSlot(slot) {
    setStampsA((prev) => ({ ...prev, [slot]: !prev[slot] }));
  }

  function handleRemoveOrRestore() {
    if (symA.count === 4) {
      setStampsA({ top: true, right: true, bottom: true, left: false });
      setTurnStep(1);
    } else {
      setStampsA({ top: true, right: true, bottom: true, left: true });
      setTurnStep(0);
    }
  }

  const tipContent = useMemo(() => {
    if (design === 'B') {
      if (showFold) {
        return { tone: 'aha', title: 'Fold + Spin', text: 'Fold: YES · Spin: YES (¼ turn).' };
      }
      if (turnStep === 0) return null;
      return {
        tone: 'aha',
        title: 'Match',
        text: `Matches at ${TURN_OPTIONS[turnStep].hint}.`,
      };
    }

    // Design A
    if (symA.count === 0) return null;
    if (symA.count < 4 && turnStep >= 1 && turnStep <= 3 && !currentMatch) {
      return {
        tone: 'oops',
        title: 'Spin broken',
        text: `Missing ${4 - symA.count} stamp — misses at ${TURN_OPTIONS[turnStep].hint} (1 full alone ≠ ★).`,
      };
    }
    if (symA.count === 4 && turnStep >= 1 && turnStep <= 4) {
      return {
        tone: 'aha',
        title: 'Match',
        text: `Matches at ${TURN_OPTIONS[turnStep].hint}.`,
      };
    }
    if (symA.count < 4) {
      return {
        tone: 'oops',
        title: 'Incomplete',
        text: `${symA.count}/4 stamps placed.`,
      };
    }
    return null;
  }, [design, showFold, turnStep, symA, currentMatch]);

  const rotationDeg = turnStep * 90;

  return (
    <div className="flex flex-col gap-3">
      {/* Design switcher */}
      <div className="flex flex-wrap items-center justify-center gap-2">
        <Pill active={design === 'A'} onClick={() => switchDesign('A')}>
          Design A · Fern-Leaf Cross
        </Pill>
        <Pill active={design === 'B'} onClick={() => switchDesign('B')}>
          Design B · Paisley Quatrefoil
        </Pill>
      </div>

      {/* Turntable scene */}
      <Scene className="flex flex-col items-center gap-3 p-4">
        <div className="relative flex items-center justify-center">
          <svg
            viewBox="-14 -14 268 268"
            className="h-60 w-60 select-none sm:h-64 sm:w-64"
            role="img"
            aria-label={
              design === 'A'
                ? 'Design A 4-stamp fern-leaf cross on spinning turntable'
                : 'Design B 4-petal paisley quatrefoil on spinning turntable'
            }
          >
            {/* Cream cotton turntable disc */}
            <circle cx="120" cy="120" r="106" fill="#fdf8ef" stroke="#d6c7ae" strokeWidth="2.5" />
            <circle cx="120" cy="120" r="96" fill="none" stroke="#e7dcc8" strokeWidth="1.5" strokeDasharray="3 5" />

            {/* Fixed fraction dial markers (fractions only — no degrees!) */}
            <text x="120" y="1" textAnchor="middle" fontSize="11" fontWeight="700" fill="#64748b">
              0 / 1 full
            </text>
            <text x="242" y="124" textAnchor="middle" fontSize="11" fontWeight="700" fill="#64748b">
              ¼
            </text>
            <text x="120" y="246" textAnchor="middle" fontSize="11" fontWeight="700" fill="#64748b">
              ½
            </text>
            <text x="-2" y="124" textAnchor="middle" fontSize="11" fontWeight="700" fill="#64748b">
              ¾
            </text>

            {/* Fixed ghost outline of starting design */}
            <g opacity="0.55">
              {design === 'A'
                ? SLOT_ORDER.map((slot) =>
                    stampsA[slot] ? (
                      <g key={`ghost-${slot}`} transform={`rotate(${SLOT_ANGLES[slot]} 120 120)`}>
                        <FernArm dashed />
                      </g>
                    ) : null
                  )
                : SLOT_ORDER.map((slot) => (
                    <g key={`ghost-b-${slot}`} transform={`rotate(${SLOT_ANGLES[slot]} 120 120)`}>
                      <QuatrefoilPetal ghost />
                    </g>
                  ))}
            </g>

            {/* Dashed cross fold lines on Design B (always gently shown) or during Fold Check */}
            {(design === 'B' || showFold) && (
              <g>
                <line
                  x1="120"
                  y1="20"
                  x2="120"
                  y2="220"
                  stroke={
                    showFold && (design === 'B' || symA.foldV) ? '#059669' : '#94a3b8'
                  }
                  strokeWidth={showFold && (design === 'B' || symA.foldV) ? '2.5' : '1.5'}
                  strokeDasharray="6 5"
                />
                <line
                  x1="20"
                  y1="120"
                  x2="220"
                  y2="120"
                  stroke={
                    showFold && (design === 'B' || symA.foldH) ? '#059669' : '#94a3b8'
                  }
                  strokeWidth={showFold && (design === 'B' || symA.foldH) ? '2.5' : '1.5'}
                  strokeDasharray="6 5"
                />
                {showFold && (design === 'B' || symA.foldDiag1) && (
                  <line
                    x1="46"
                    y1="46"
                    x2="194"
                    y2="194"
                    stroke="#059669"
                    strokeWidth="2"
                    strokeDasharray="5 5"
                    opacity="0.7"
                  />
                )}
                {showFold && (design === 'B' || symA.foldDiag2) && (
                  <line
                    x1="194"
                    y1="46"
                    x2="46"
                    y2="194"
                    stroke="#059669"
                    strokeWidth="2"
                    strokeDasharray="5 5"
                    opacity="0.7"
                  />
                )}
              </g>
            )}

            {/* Rotating design layer */}
            <g
              style={{
                transformOrigin: '120px 120px',
                transform: `rotate(${rotationDeg}deg)`,
                transition: 'transform 650ms cubic-bezier(0.22, 1, 0.36, 1)',
              }}
            >
              {design === 'A' ? (
                <>
                  {SLOT_ORDER.map((slot) =>
                    stampsA[slot] ? (
                      <g key={slot} transform={`rotate(${SLOT_ANGLES[slot]} 120 120)`}>
                        <FernArm />
                      </g>
                    ) : null
                  )}
                  <circle cx="120" cy="120" r="10" fill="#d97706" stroke="#fef3c7" strokeWidth="2.5" />
                  <circle cx="120" cy="120" r="4" fill="#7c2d12" />
                </>
              ) : (
                <>
                  {SLOT_ORDER.map((slot) => (
                    <g key={slot} transform={`rotate(${SLOT_ANGLES[slot]} 120 120)`}>
                      <QuatrefoilPetal />
                    </g>
                  ))}
                  <circle cx="120" cy="120" r="13" fill="#fef3c7" stroke="#1e3a8a" strokeWidth="2.5" />
                  <circle cx="120" cy="120" r="6" fill="#d97706" />
                </>
              )}
              {/* Small orientation pin so kids can track the top stamp as it spins! */}
              <circle cx="120" cy="24" r="5" fill="#b91c1c" stroke="#ffffff" strokeWidth="1.8" />
            </g>
          </svg>
        </div>

        {/* Turn match indicator */}
        <div className="flex flex-wrap items-center justify-center gap-2">
          <FoldBadge yes={design === 'B' ? true : symA.hasFold} label="Fold" />
          <SpinBadge
            yes={design === 'B' ? true : symA.hasSpin}
            label={
              design === 'B'
                ? 'Spin (¼ turn)'
                : symA.smallestTurn
                ? `Spin (${symA.smallestTurn} turn)`
                : 'Spin'
            }
          />
          {turnStep > 0 && (
            <span
              className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[11px] font-bold ${
                currentMatch
                  ? 'border-emerald-400 bg-emerald-50 text-emerald-800'
                  : 'border-amber-400 bg-amber-50 text-amber-900'
              }`}
            >
              {currentMatch ? 'Matches ghost!' : 'Does NOT match!'}
            </span>
          )}
        </div>
      </Scene>

      {/* Primary controls: turn fractions + design-specific action */}
      <div className="flex flex-wrap items-center justify-center gap-2">
        {TURN_OPTIONS.map((opt) => (
          <Pill
            key={opt.step}
            active={turnStep === opt.step}
            onClick={() => setTurnStep(opt.step)}
          >
            {opt.label}
          </Pill>
        ))}
        <button
          type="button"
          onClick={() => setShowFold((prev) => !prev)}
          className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-bold transition-all ${
            showFold
              ? 'border-emerald-700 bg-emerald-700 text-white'
              : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50'
          }`}
        >
          <Scissors className="h-3.5 w-3.5" aria-hidden="true" />
          Fold Check
        </button>
      </div>

      {/* Design A stamp builder & "Remove 1 Stamp" button */}
      {design === 'A' && (
        <div className="flex flex-wrap items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white/90 px-3 py-2">
          <span className="text-[11px] font-bold text-slate-600">Stamps:</span>
          {SLOT_ORDER.map((slot) => (
            <button
              key={slot}
              type="button"
              onClick={() => toggleSlot(slot)}
              className={`inline-flex cursor-pointer items-center gap-1 rounded-full border px-3 py-1 text-xs font-bold transition-all ${
                stampsA[slot]
                  ? 'border-emerald-600 bg-emerald-50 text-emerald-900'
                  : 'border-dashed border-slate-300 bg-slate-50 text-slate-500'
              }`}
            >
              {stampsA[slot] ? <Check className="h-3 w-3 text-emerald-600" aria-hidden="true" /> : null}
              {SLOT_LABELS[slot]}
            </button>
          ))}
          <button
            type="button"
            onClick={handleRemoveOrRestore}
            className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-amber-400 bg-amber-50 px-3.5 py-1 text-xs font-bold text-amber-950 hover:bg-amber-100"
          >
            {symA.count === 4 ? (
              <>
                <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                Remove 1 Stamp
              </>
            ) : (
              <>
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                Restore All 4
              </>
            )}
          </button>
        </div>
      )}

      {tipContent && (
        <CoachTip tone={tipContent.tone} title={tipContent.title}>
          {tipContent.text}
        </CoachTip>
      )}
    </div>
  );
}

function VegetablePrintClothTab() {
  const [grid, setGrid] = useState(createEmptyGrid);
  const [activeStamp, setActiveStamp] = useState('okra');
  const [activeColor, setActiveColor] = useState('indigo');
  const [stampRot, setStampRot] = useState(0); // 0, 1, 2, 3 quarter turns
  const [mirrorFill, setMirrorFill] = useState(false);
  const [showFold, setShowFold] = useState(false);
  const [spinStep, setSpinStep] = useState(0); // 0..4 quarter turns for live spin check

  const sym = useMemo(() => analyzeClothSymmetry(grid), [grid]);

  const currentStampState = activeStamp === 'potato' ? stampRot % 2 : stampRot * 18;

  const spinMatches = useMemo(() => {
    if (sym.count === 0) return false;
    if (spinStep === 0 || spinStep === 4) return true;
    if (spinStep === 1 || spinStep === 3) return sym.quarter;
    return sym.half;
  }, [sym, spinStep]);

  function handleCellClick(r, c) {
    const baseCell = {
      stamp: activeStamp,
      color: activeColor,
      state: currentStampState,
    };

    setSpinStep(0);
    setGrid((prev) => {
      const next = prev.map((row) => row.slice());
      if (mirrorFill) {
        next[r][c] = baseCell;
        next[r][3 - c] = flipStampX(baseCell);
        next[3 - r][c] = flipStampY(baseCell);
        next[3 - r][3 - c] = flipStampX(flipStampY(baseCell));
      } else {
        // Clicking an identical cell lifts it cleanly; otherwise stamps the active tool
        next[r][c] = sameStamp(prev[r][c], baseCell) ? null : baseCell;
      }
      return next;
    });
  }

  function handleRotateStamp() {
    setStampRot((prev) => (prev + 1) % 4);
  }

  function handleTestSpin() {
    setSpinStep((prev) => (prev >= 4 ? 1 : prev + 1));
  }

  function handleClear() {
    setGrid(createEmptyGrid());
    setSpinStep(0);
    setShowFold(false);
  }

  const tip = useMemo(() => {
    if (sym.count === 0) return null;
    if (spinStep >= 1 && spinStep <= 3) {
      if (spinMatches) {
        return {
          tone: 'aha',
          title: 'Spin match',
          text: `Matches at ${TURN_OPTIONS[spinStep].hint}.`,
        };
      }
      return {
        tone: 'oops',
        title: 'Spin off',
        text: `Misses at ${TURN_OPTIONS[spinStep].hint}.`,
      };
    }
    if (showFold) {
      if (sym.hasFold) {
        const lines = sym.foldV && sym.foldH ? 'V + H' : sym.foldV ? 'V' : 'H';
        return {
          tone: 'aha',
          title: 'Fold match',
          text: `Even (${lines})${sym.hasSpin ? ` · Spin ${sym.smallestTurn}` : ''}.`,
        };
      }
      return {
        tone: 'oops',
        title: 'Not even',
        text: 'Try Mirror-Fill 4 Corners.',
      };
    }
    if (sym.hasFold && sym.hasSpin) {
      return {
        tone: 'aha',
        title: 'Fold + Spin',
        text: `Fold: YES · Spin: YES (${sym.smallestTurn} turn).`,
      };
    }
    return null;
  }, [sym, spinStep, spinMatches, showFold]);

  const rotationLabel =
    stampRot === 0 ? '0' : stampRot === 1 ? '¼' : stampRot === 2 ? '½' : '¾';

  return (
    <div className="flex flex-col gap-3">
      {/* Tool bar: Stamps + Ink bowls */}
      <div className="flex flex-wrap items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-white/95 px-3 py-2.5 shadow-2xs">
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setActiveStamp('okra')}
            className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border-2 px-3 py-1 text-xs font-bold transition-all ${
              activeStamp === 'okra'
                ? 'border-teal-700 bg-teal-50 text-teal-950'
                : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
            }`}
          >
            <VeggieStampGlyph
              cell={{ stamp: 'okra', color: activeColor, state: activeStamp === 'okra' ? currentStampState : 0 }}
              size={22}
            />
            Okra Flower
          </button>
          <button
            type="button"
            onClick={() => setActiveStamp('potato')}
            className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border-2 px-3 py-1 text-xs font-bold transition-all ${
              activeStamp === 'potato'
                ? 'border-teal-700 bg-teal-50 text-teal-950'
                : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
            }`}
          >
            <VeggieStampGlyph
              cell={{ stamp: 'potato', color: activeColor, state: activeStamp === 'potato' ? currentStampState : 0 }}
              size={22}
            />
            Potato Oval
          </button>
        </div>

        <span className="hidden h-5 w-px bg-slate-200 sm:inline-block" aria-hidden="true" />

        {/* 3 Rajasthan ink bowls */}
        <div className="flex items-center gap-1.5">
          {INK_BOWLS.map((bowl) => {
            const active = activeColor === bowl.id;
            return (
              <button
                key={bowl.id}
                type="button"
                onClick={() => setActiveColor(bowl.id)}
                className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border-2 px-2.5 py-1 text-xs font-bold transition-all ${
                  active
                    ? 'border-slate-900 bg-slate-50 shadow-xs'
                    : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                }`}
              >
                <span
                  className="inline-flex h-4 w-4 items-center justify-center rounded-full border border-white shadow-inner"
                  style={{ backgroundColor: bowl.fill }}
                  aria-hidden="true"
                >
                  {active && <Check className="h-2.5 w-2.5 text-white" />}
                </span>
                <span>{bowl.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Creative action row */}
      <div className="flex flex-wrap items-center justify-center gap-2">
        <button
          type="button"
          onClick={handleRotateStamp}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-slate-300 bg-white px-3.5 py-1.5 text-xs font-bold text-slate-800 hover:bg-slate-50"
        >
          <RotateCw className="h-3.5 w-3.5 text-teal-700" aria-hidden="true" />
          Rotate Stamp ¼ ({rotationLabel})
        </button>

        <Pill active={mirrorFill} onClick={() => setMirrorFill((prev) => !prev)}>
          <span className="inline-flex items-center gap-1.5">
            <Grid2x2 className="h-3.5 w-3.5" aria-hidden="true" />
            Mirror-Fill 4 Corners{mirrorFill ? ': ON' : ''}
          </span>
        </Pill>

        <button
          type="button"
          onClick={handleClear}
          className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-600 hover:bg-slate-50"
        >
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          Clear Cloth
        </button>
      </div>

      {/* 4×4 cotton cloth grid */}
      <Scene className="flex flex-col items-center gap-3 p-4">
        <div className="relative h-64 w-64 sm:h-72 sm:w-72">
          {/* Faint stationary ghost outline when spinning */}
          {spinStep > 0 && sym.count > 0 && (
            <div className="pointer-events-none absolute inset-0 grid grid-cols-4 grid-rows-4 rounded-xl opacity-25">
              {grid.map((row, r) =>
                row.map((cell, c) => (
                  <div key={`g-${r}-${c}`} className="flex items-center justify-center">
                    <VeggieStampGlyph cell={cell} size={46} />
                  </div>
                ))
              )}
            </div>
          )}

          {/* Rotating cloth container */}
          <div
            className="relative grid h-full w-full grid-cols-4 grid-rows-4 overflow-hidden rounded-xl border-2 border-[#c8b89b] bg-[#fdf8ef] shadow-inner"
            style={{
              transform: `rotate(${spinStep * 90}deg)`,
              transition: 'transform 650ms cubic-bezier(0.22, 1, 0.36, 1)',
            }}
          >
            {grid.map((row, r) =>
              row.map((cell, c) => (
                <button
                  key={`${r}-${c}`}
                  type="button"
                  onClick={() => handleCellClick(r, c)}
                  aria-label={`Cloth square row ${r + 1} column ${c + 1}${cell ? `, ${cell.color} ${cell.stamp}` : ', empty'}`}
                  className="relative flex cursor-pointer items-center justify-center border border-[#e7dcc8] transition-colors hover:bg-amber-100/40 active:bg-amber-200/40"
                >
                  <VeggieStampGlyph cell={cell} size={48} />
                </button>
              ))
            )}

            {/* Dashed fold guide overlay */}
            {showFold && (
              <svg
                viewBox="0 0 100 100"
                className="pointer-events-none absolute inset-0 h-full w-full"
                aria-hidden="true"
              >
                <line
                  x1="50"
                  y1="0"
                  x2="50"
                  y2="100"
                  stroke={sym.foldV ? '#059669' : '#d97706'}
                  strokeWidth="1.8"
                  strokeDasharray="4 3"
                />
                <line
                  x1="0"
                  y1="50"
                  x2="100"
                  y2="50"
                  stroke={sym.foldH ? '#059669' : '#d97706'}
                  strokeWidth="1.8"
                  strokeDasharray="4 3"
                />
              </svg>
            )}
          </div>
        </div>

        {/* Live test buttons & badges */}
        <div className="flex flex-wrap items-center justify-center gap-2">
          <button
            type="button"
            onClick={() => {
              setSpinStep(0);
              setShowFold((prev) => !prev);
            }}
            className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-bold transition-all ${
              showFold
                ? 'border-emerald-700 bg-emerald-700 text-white'
                : 'border-emerald-300 bg-emerald-50 text-emerald-900 hover:bg-emerald-100'
            }`}
          >
            Test Fold (✓)
          </button>

          <button
            type="button"
            disabled={sym.count === 0}
            onClick={handleTestSpin}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-amber-400 bg-amber-50 px-3.5 py-1.5 text-xs font-bold text-amber-950 hover:bg-amber-100 disabled:cursor-not-allowed disabled:opacity-45"
          >
            <RotateCw className="h-3.5 w-3.5" aria-hidden="true" />
            Test Spin (★){spinStep > 0 ? `: ${TURN_OPTIONS[spinStep].label}` : ''}
          </button>

          <FoldBadge yes={sym.hasFold} label="Fold" />
          <SpinBadge
            yes={sym.hasSpin}
            label={sym.smallestTurn ? `Spin (${sym.smallestTurn} turn)` : 'Spin'}
          />
        </div>
      </Scene>

      {tip && (
        <CoachTip tone={tip.tone} title={tip.title}>
          {tip.text}
        </CoachTip>
      )}
    </div>
  );
}

export default function S05BlockPrintStudioSim() {
  const [tab, setTab] = useState('match');

  return (
    <LabShell>
      <div className="flex flex-wrap items-center justify-center gap-2">
        {TABS.map((t) => (
          <Pill key={t.id} active={tab === t.id} onClick={() => setTab(t.id)}>
            {t.label}
          </Pill>
        ))}
      </div>

      {tab === 'match' && <FlipStampMatchTab />}
      {tab === 'ab' && <DesignsABTab />}
      {tab === 'cloth' && <VegetablePrintClothTab />}
    </LabShell>
  );
}
