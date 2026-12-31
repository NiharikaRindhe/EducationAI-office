import React, { useCallback, useEffect, useRef, useState } from 'react';
import confetti from 'canvas-confetti';
import { Button, GameFinishScreen, GameOption, GameOptionState, GameProgressDots, Pic, T } from './ui';
import { buildDeck, DEFAULT_ROUNDS } from './questRounds';
import type { LineKind, QuestParams, Round, ScenePlace, ShapeName, Visual } from './questTypes';
import { SpeakButton } from './SpeakButton';
import { toSpeech, useReadAloud } from './voice';

/**
 * QuestEngine — one picture-question engine for every chapter.
 *
 * `params.generator` picks the kind of question (see questRounds.ts and
 * questMaths.ts); `mix` lets one chapter's game ask several kinds in turn.
 * Classes 1–2 hear every question. After a wrong answer the game waits, shows
 * the right one and says why, and moves on only when the child presses Next —
 * it used to disappear after 1.8 seconds with no reason given.
 */

interface QuestGame {
  gameId: string;
  name: string;
  icon: string;
  params: QuestParams;
}

interface QuestProps {
  game: QuestGame;
  numChoices: number;
  isPreReader: boolean;
  onFinish: (gameId: string, stars: number, score: number) => void;
}

const PICTURE_NAMES: Record<string, string> = {
  '🔴': 'red circle', '🔵': 'blue circle', '🔺': 'red triangle', '🟨': 'yellow square',
  '🌸': 'flower', '🍀': 'clover', '⭐': 'star', '🌙': 'moon',
  '🟦': 'blue square', '🟧': 'orange square', '🟩': 'green square',
  '🌱': 'plant', '🐟': 'fish', '🪨': 'stone', '🍃': 'leaf',
  '🥚': 'egg', '🧱': 'brick', '🌻': 'flower', '🐚': 'shell', '🥾': 'boot',
  '⬆️': 'up', '⬇️': 'down', '➡️': 'right', '⬅️': 'left',
  '👨‍👩‍👧': 'family', '🚗': 'car', '🌳': 'tree',
};

const PICTURE_LABEL_PALETTE: Record<GameOptionState, { bg: string; color: string; border: string; shadow: string }> = {
  idle: { bg: '#FFFFFF', color: T.ink.strong, border: T.surface.line, shadow: '0 3px 0 rgba(20,90,140,.10)' },
  correct: { bg: '#3FCB6E', color: '#FFFFFF', border: 'transparent', shadow: '0 3px 0 #2E9E54' },
  wrong: { bg: '#F0554C', color: '#FFFFFF', border: 'transparent', shadow: '0 3px 0 #C33F38' },
  dimmed: { bg: T.surface.sunk, color: T.ink.faint, border: T.surface.line, shadow: 'none' },
};

/**
 * Catalog answer choices use a compact `"emoji label"` string. Rendering the
 * whole value as text made the picture only 16px in labelled choices (the
 * giraffe/rabbit measurement round is the clearest example). Split just the
 * leading picture so it can use the same large, artwork-aware `<Pic>` path as
 * the rest of the child UI. Numbers, fractions and ordinary words stay text.
 */
function splitOptionPicture(option: string): { emoji: string; label: string } | null {
  const [first = '', ...rest] = option.trim().split(/\s+/);
  const isPicture = /^(?:\p{Extended_Pictographic}|[\u2190-\u2BFF])(?:\uFE0F|\u200D|\p{Emoji_Modifier}|\p{Extended_Pictographic}|[\u2190-\u2BFF])*$/u.test(first);
  if (!isPicture) return null;
  return { emoji: first, label: rest.join(' ') || PICTURE_NAMES[first] || 'picture' };
}

/* ── Visual renderer ──────────────────────────────────────── */

const ClockFace: React.FC<{ h: number; m: number }> = ({ h, m }) => {
  const hourAngle = ((h % 12) + m / 60) * 30;
  const minAngle = m * 6;
  return (
    <svg width="150" height="150" viewBox="0 0 100 100" role="img" aria-label={`Clock showing ${h}:${m}`}>
      <circle cx="50" cy="50" r="46" fill="#fff" stroke="#17425F" strokeWidth="5" />
      {Array.from({ length: 12 }).map((_, i) => {
        const a = (i * 30 * Math.PI) / 180;
        return <circle key={i} cx={50 + 38 * Math.sin(a)} cy={50 - 38 * Math.cos(a)} r="2.4" fill="#7BA2BC" />;
      })}
      <line x1="50" y1="50" x2={50 + 20 * Math.sin((hourAngle * Math.PI) / 180)} y2={50 - 20 * Math.cos((hourAngle * Math.PI) / 180)}
            stroke="#17425F" strokeWidth="5.5" strokeLinecap="round" />
      <line x1="50" y1="50" x2={50 + 31 * Math.sin((minAngle * Math.PI) / 180)} y2={50 - 31 * Math.cos((minAngle * Math.PI) / 180)}
            stroke="#FF62A5" strokeWidth="3.5" strokeLinecap="round" />
      <circle cx="50" cy="50" r="4" fill="#17425F" />
    </svg>
  );
};

/** `v.text` is a plain string built by `'🍎'.repeat(n)` (or several such runs
 *  joined by spaces/newlines — see place-value and tally above), so it still
 *  has to be split back into individual glyphs to route each one through
 *  `<Pic>`. `Array.from` splits on Unicode code points, not UTF-16 units,
 *  which is what every emoji this generator produces needs. Newlines become
 *  rows (tally's two counted kinds); spaces become a gap within a row
 *  (place-value's tens/ones groups) without breaking into a new row. */
const EmojiText: React.FC<{ text: string }> = ({ text }) => (
  <div className="flex flex-col items-center gap-2.5">
    {text.split('\n').map((row, ri) => (
      <div key={ri} className="flex items-center justify-center gap-3 flex-wrap">
        {row.split(' ').filter(Boolean).map((group, gi) => (
          <div key={gi} className="flex items-center gap-1 flex-wrap justify-center">
            {Array.from(group).map((ch, ci) => (
              <Pic key={ci} emoji={ch} size={36} />
            ))}
          </div>
        ))}
      </div>
    ))}
  </div>
);

/** A sum set out in columns, the way it is written in the notebook. */
const ColumnSum: React.FC<{ a: number; b: number; op: string }> = ({ a, b, op }) => {
  const width = Math.max(String(a).length, String(b).length);
  const row = (n: number) => String(n).padStart(width, ' ').split('');
  const cell = 'w-11 text-center font-display font-black text-4xl';
  return (
    <div className="inline-flex flex-col items-end bg-white px-6 py-4" style={{ borderRadius: T.radius.sm, color: T.ink.strong }} role="img" aria-label={`${a} ${op === '+' ? 'plus' : 'minus'} ${b}`}>
      <span className="flex">{row(a).map((d, i) => <span key={i} className={cell}>{d}</span>)}</span>
      <span className="flex pb-2" style={{ borderBottom: `4px solid ${T.ink.strong}` }}>
        <span className={cell} style={{ color: '#DB9A00' }}>{op}</span>
        {row(b).map((d, i) => <span key={i} className={cell}>{d}</span>)}
      </span>
      <span className="font-display font-black text-4xl pt-1 pr-2" style={{ color: '#DB9A00' }}>?</span>
    </div>
  );
};

const INK = '#17425F';
const FILL = '#FFD166';
const SIDE = '#F2B136';
const TOP = '#FFE3A1';

const ShapePicture: React.FC<{ shape: ShapeName }> = ({ shape }) => {
  const poly = (n: number, turn = -90) => Array.from({ length: n }, (_, i) => {
    const a = ((turn + (360 / n) * i) * Math.PI) / 180;
    return `${60 + 46 * Math.cos(a)},${60 + 46 * Math.sin(a)}`;
  }).join(' ');
  const line = { stroke: INK, strokeWidth: 3.5, strokeLinejoin: 'round' as const };
  const draw: Record<ShapeName, React.ReactNode> = {
    circle: <circle cx="60" cy="60" r="45" fill={FILL} {...line} />,
    oval: <ellipse cx="60" cy="60" rx="50" ry="32" fill={FILL} {...line} />,
    square: <rect x="18" y="18" width="84" height="84" fill={FILL} {...line} />,
    rectangle: <rect x="8" y="30" width="104" height="60" fill={FILL} {...line} />,
    triangle: <polygon points="60,14 108,102 12,102" fill={FILL} {...line} />,
    pentagon: <polygon points={poly(5)} fill={FILL} {...line} />,
    hexagon: <polygon points={poly(6, 0)} fill={FILL} {...line} />,
    cube: <><polygon points="16,44 44,20 104,20 76,44" fill={TOP} {...line} /><polygon points="76,44 104,20 104,80 76,104" fill={SIDE} {...line} /><rect x="16" y="44" width="60" height="60" fill={FILL} {...line} /></>,
    cuboid: <><polygon points="6,58 28,38 114,38 92,58" fill={TOP} {...line} /><polygon points="92,58 114,38 114,72 92,92" fill={SIDE} {...line} /><rect x="6" y="58" width="86" height="34" fill={FILL} {...line} /></>,
    cone: <><path d="M60 10 L100 92 A40 13 0 0 1 20 92 Z" fill={FILL} {...line} /><path d="M20 92 A40 13 0 0 1 100 92" fill="none" stroke={INK} strokeWidth="2.5" strokeDasharray="5 5" /></>,
    cylinder: <><path d="M22 26 V94 A38 13 0 0 0 98 94 V26" fill={FILL} {...line} /><ellipse cx="60" cy="26" rx="38" ry="13" fill={TOP} {...line} /></>,
    sphere: <><circle cx="60" cy="60" r="46" fill={FILL} {...line} /><ellipse cx="60" cy="60" rx="46" ry="14" fill="none" stroke={INK} strokeWidth="2.5" strokeDasharray="5 5" /><circle cx="44" cy="40" r="9" fill={TOP} /></>,
  };
  return <svg width="170" height="170" viewBox="0 0 120 120" role="img" aria-label="A shape">{draw[shape]}</svg>;
};

/** The furry cat, and where it is. The box and the cat never touch unless the
 *  answer says they do. */
const CatScene: React.FC<{ place: ScenePlace }> = ({ place }) => {
  const table = place === 'under';
  const cat: Record<ScenePlace, [number, number, number]> = {
    inside: [118, 62, 54], on: [118, 14, 58], under: [122, 88, 56], near: [196, 88, 56], far: [330, 88, 56],
  };
  const [x, y, size] = cat[place];
  return (
    <svg width="420" height="170" viewBox="0 0 420 170" className="max-w-full h-auto" role="img" aria-label="A cat and a box">
      <rect x="0" y="146" width="420" height="8" rx="4" fill="#8CCB6B" />
      {table ? (
        <g fill="#B97A45" stroke="#7A4A22" strokeWidth="3"><rect x="70" y="60" width="160" height="16" rx="5" /><rect x="82" y="76" width="12" height="70" /><rect x="206" y="76" width="12" height="70" /></g>
      ) : (
        <g stroke="#7A4A22" strokeWidth="3"><rect x="100" y="76" width="90" height="70" fill="#D9A066" /></g>
      )}
      <foreignObject x={x} y={y} width={size} height={size}><Pic emoji="🐱" size={size} /></foreignObject>
      {place === 'inside' && <rect x="100" y="104" width="90" height="42" fill="#D9A066" stroke="#7A4A22" strokeWidth="3" />}
    </svg>
  );
};

const LinePicture: React.FC<{ line: LineKind }> = ({ line }) => {
  const d: Record<LineKind, string> = { standing: 'M90 16 V144', sleeping: 'M16 80 H164', slanting: 'M34 138 L146 22', curved: 'M16 100 C50 10, 110 10, 104 80 S150 150, 166 60' };
  return <svg width="200" height="178" viewBox="0 0 180 160" role="img" aria-label="A line"><path d={d[line]} fill="none" stroke="#F0554C" strokeWidth="9" strokeLinecap="round" /></svg>;
};

const BAR_COLOURS = ['#3B7DDE', '#F2A03D', '#3FA84B', '#7C4FE0'];
const BarChart: React.FC<{ title: string; labels: string[]; values: number[]; step: number }> = ({ title, labels, values, step }) => {
  const top = Math.max(...values) + step;
  const lines = Math.round(top / step);
  const H = 190;
  const y = (n: number) => 20 + H - (n / top) * H;
  return (
    <svg width="380" height="216" viewBox="0 0 460 262" className="max-w-full h-auto" role="img" aria-label={`Bar chart. ${title}. ${labels.map((l, i) => `${l} ${values[i]}`).join(', ')}`}>
      <text x="250" y="13" textAnchor="middle" fontSize="15" fontWeight="800" fill={INK}>{title}</text>
      {Array.from({ length: lines + 1 }).map((_, i) => (
        <g key={i}>
          <line x1="48" x2="450" y1={y(i * step)} y2={y(i * step)} stroke={i === 0 ? INK : '#D5E3EC'} strokeWidth={i === 0 ? 3 : 1.5} />
          <text x="40" y={y(i * step) + 5} textAnchor="end" fontSize="14" fontWeight="700" fill={INK}>{i * step}</text>
        </g>
      ))}
      <line x1="48" x2="48" y1="20" y2={20 + H} stroke={INK} strokeWidth="3" />
      {labels.map((l, i) => {
        const slot = 402 / labels.length;
        const x = 48 + slot * i + slot * 0.22;
        return (
          <g key={l}>
            <rect x={x} y={y(values[i])} width={slot * 0.56} height={y(0) - y(values[i])} rx="4" fill={BAR_COLOURS[i % BAR_COLOURS.length]} />
            <text x={x + slot * 0.28} y={20 + H + 23} textAnchor="middle" fontSize="16" fontWeight="800" fill={INK}>{l}</text>
          </g>
        );
      })}
    </svg>
  );
};

const Field: React.FC<{ w: number; h: number; unit: string }> = ({ w, h, unit }) => {
  const k = Math.min(220 / w, 110 / h);
  const W = w * k;
  const H = h * k;
  const label = { fontSize: 17, fontWeight: 800, fill: INK };
  return (
    <svg width={W + 120} height={H + 66} role="img" aria-label={`A field ${w} ${unit} long and ${h} ${unit} wide`}>
      <rect x="60" y="30" width={W} height={H} fill="#BFE6A8" stroke="#7A4A22" strokeWidth="5" strokeDasharray="12 5" />
      <text x={60 + W / 2} y="20" textAnchor="middle" {...label}>{w} {unit}</text>
      <text x={60 + W / 2} y={H + 54} textAnchor="middle" {...label}>{w} {unit}</text>
      <text x="50" y={36 + H / 2} textAnchor="end" {...label}>{h} {unit}</text>
      <text x={70 + W} y={36 + H / 2} {...label}>{h} {unit}</text>
    </svg>
  );
};

const VisualView: React.FC<{ v: Visual }> = ({ v }) => {
  switch (v.kind) {
    case 'emojis':
      return <EmojiText text={v.text} />;
    case 'grid':
      return (
        <div className="grid gap-1.5 justify-center" style={{ gridTemplateColumns: `repeat(${v.cols}, minmax(0,1fr))` }}>
          {Array.from({ length: v.count ?? v.rows * v.cols }).map((_, i) => (
            <Pic key={i} emoji={v.emoji} size={30} />
          ))}
        </div>
      );
    case 'clock':
      return <ClockFace h={v.h} m={v.m} />;
    case 'coins':
      return (
        <div className="flex gap-3 flex-wrap justify-center">
          {v.values.map((val, i) => (
            <span key={i}
                  className="w-16 h-16 rounded-full flex items-center justify-center font-display font-black text-lg"
                  style={{ background: 'radial-gradient(circle at 35% 30%, #FFE9A8, #F2B60C 75%)', color: '#7A5200',
                           boxShadow: '0 4px 0 #C28E00, inset 0 0 0 4px #E8AE0B' }}>
              ₹{val}
            </span>
          ))}
        </div>
      );
    case 'fraction': {
      const pct = (v.num / v.den) * 100;
      return (
        <div className="flex items-center justify-center">
          <div className="w-36 h-36 rounded-full"
               style={{ background: `conic-gradient(#FF62A5 0 ${pct}%, #E4EEF8 ${pct}% 100%)`,
                        boxShadow: '0 5px 0 rgba(20,90,140,.18), inset 0 0 0 6px #fff' }} />
        </div>
      );
    }
    case 'big':
      return <Pic emoji={v.e} size={120} className="anim-bob" />;
    case 'ten-frame':
      return (
        <div className="grid grid-cols-5 gap-1.5 p-2" style={{ borderRadius: 14, background: '#17425F' }} role="img" aria-label={`${v.filled} of 10 filled`}>
          {Array.from({ length: 10 }).map((_, i) => (
            <span key={i} className="flex items-center justify-center bg-white" style={{ width: 58, height: 58, borderRadius: 8 }}>
              {i < v.filled && <span className="rounded-full" style={{ width: 38, height: 38, background: 'radial-gradient(circle at 35% 30%, #FF9A8F, #F0554C 75%)' }} />}
            </span>
          ))}
        </div>
      );
    case 'groups':
      return (
        <div className="flex flex-wrap gap-3 justify-center">
          {Array.from({ length: v.groups }).map((_, g) => (
            <span key={g} className="flex flex-wrap items-center justify-center gap-1 bg-white p-3" style={{ borderRadius: 22, border: `3px solid ${T.surface.line}`, maxWidth: 150 }}>
              {Array.from({ length: v.size }).map((__, i) => <Pic key={i} emoji={v.emoji} size={34} />)}
            </span>
          ))}
        </div>
      );
    case 'take-away':
      return (
        <div className="grid grid-cols-10 gap-2" role="img" aria-label={`${v.total} things, ${v.gone} crossed out`}>
          {Array.from({ length: v.total }).map((_, i) => {
            const gone = i >= v.total - v.gone;
            return (
              <span key={i} className="relative inline-flex">
                <Pic emoji={v.emoji} size={40} className={gone ? 'opacity-30' : ''} />
                {gone && <span aria-hidden="true" className="absolute inset-0 flex items-center justify-center font-black text-3xl" style={{ color: '#D2453F' }}>✕</span>}
              </span>
            );
          })}
        </div>
      );
    case 'column':
      return <ColumnSum a={v.a} b={v.b} op={v.op} />;
    case 'shape':
      return <ShapePicture shape={v.shape} />;
    case 'scene':
      return <CatScene place={v.place} />;
    case 'shadow':
      return <span style={{ filter: 'brightness(0) opacity(.82)' }}><Pic emoji={v.emoji} size={130} /></span>;
    case 'line':
      return <LinePicture line={v.line} />;
    case 'bars':
      return <BarChart title={v.title} labels={v.labels} values={v.values} step={v.step} />;
    case 'field':
      return <Field w={v.w} h={v.h} unit={v.unit} />;
    case 'text':
      return <div className="font-display font-black text-3xl text-center tracking-wider" style={{ color: '#17425F' }}>{v.text}</div>;
    default:
      return null;
  }
};

/* ── The engine ───────────────────────────────────────────── */

export const QuestEngine: React.FC<QuestProps> = ({ game, numChoices, isPreReader, onFinish }) => {
  const gen: string = game.params.generator ?? 'counting';

  const [round, setRound] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const wanted = game.params.rounds ?? DEFAULT_ROUNDS;
  // One deck per session, dealt up front. Holding the whole deck (rather than
  // generating each round on demand) is what lets a question be excluded
  // because an EARLIER round already asked it.
  const [deck, setDeck] = useState<Round[]>(() => buildDeck(gen, game.params, numChoices, wanted));
  const [selected, setSelected] = useState<number | null>(null);
  const [finished, setFinished] = useState(false);

  const totalRounds = Math.max(deck.length, 1);
  const current: Round = deck[round] ?? deck[0];

  const deal = useCallback(() => {
    setSelected(null);
    setRound(0);
    setCorrectCount(0);
    setDeck(buildDeck(gen, game.params, numChoices, wanted));
  }, [gen, game.params, numChoices, wanted]);

  /* Stars scale to the deck, because a small pool deals a shorter game:
     every question right = 3, four fifths = 2, three fifths = 1. On a full
     5-round deck this is the original 5/4/3 thresholds exactly. */
  const starsFor = (correct: number) => {
    const pct = correct / totalRounds;
    return pct >= 1 ? 3 : pct >= 0.8 ? 2 : pct >= 0.6 ? 1 : 0;
  };

  const goOn = useCallback((correct: number) => {
    if (round + 1 >= totalRounds) {
      const pct = correct / totalRounds;
      const earned = pct >= 1 ? 3 : pct >= 0.8 ? 2 : pct >= 0.6 ? 1 : 0;
      setFinished(true);
      onFinish(game.gameId, earned, correct);
      if (earned >= 2) confetti({ particleCount: 80, spread: 60, colors: ['#FFC800', '#55C400', '#1CA5F1'] });
    } else {
      setSelected(null);
      setRound((r) => r + 1);
    }
  }, [round, totalRounds, onFinish, game.gameId]);

  // Leaving mid-game must not finish it a second later.
  const timer = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(timer.current), []);

  const wrongPicked = selected !== null && selected !== current.answer;
  const spokenOptions = current.readOptions ? `. ${current.options.map((o) => toSpeech(o) || PICTURE_NAMES[o]).filter(Boolean).join(', or ')}?` : '';
  const question = finished ? '' : current.prompt + spokenOptions;
  // Classes 1–2 hear the question, then the reason when they get it wrong.
  useReadAloud(wrongPicked ? (current.why ?? '') : selected === null ? question : '', isPreReader);

  const handleSelect = (idx: number) => {
    if (selected !== null) return;
    setSelected(idx);
    const isRight = idx === current.answer;
    const newCorrect = correctCount + (isRight ? 1 : 0);
    if (isRight) {
      setCorrectCount(newCorrect);
      confetti({ particleCount: 25, spread: 30, origin: { y: 0.7 } });
    }
    if (isRight) timer.current = window.setTimeout(() => goOn(newCorrect), 1200);
  };

  // One size for all the choices. Sized one by one, a short word came out
  // bigger than the rest and looked like the answer.
  const long = current.options.some((o) => o.length > 5);
  const wordsOnly = current.visual.kind === 'none' && !current.options.some(splitOptionPicture);

  const handlePlayAgain = () => {
    setFinished(false);
    deal();
  };

  if (finished) {
    const earned = starsFor(correctCount);
    return (
      <GameFinishScreen
        earned={earned}
        scoreLabel={isPreReader ? undefined : `${correctCount} of ${totalRounds} correct`}
        onPlayAgain={handlePlayAgain}
      />
    );
  }

  return (
    <div className="flex flex-col items-center gap-5 max-w-3xl mx-auto anim-fade-up">
      <GameProgressDots total={totalRounds} current={round} />

      {/* Prompt bubble */}
      <div className="flex items-center gap-3">
        <SpeakButton text={question} />
        <h2 className="px-6 py-3 text-center font-display font-black text-xl sm:text-2xl leading-snug" style={{ borderRadius: T.radius.md, background: '#FFF7E0', border: '2px solid #FFE9A8', color: '#8A5B00' }}>
          {current.prompt}
        </h2>
      </div>

      {/* Visual */}
      {current.visual.kind !== 'none' && (
        <div className="w-full flex items-center justify-center min-h-[150px] p-5" style={{ borderRadius: T.radius.md, background: T.surface.sunk }}>
          <VisualView v={current.visual} />
        </div>
      )}

      {/* Options */}
      <div className={wordsOnly ? 'grid grid-cols-2 gap-4 w-full max-w-2xl mt-2' : 'flex gap-4 flex-wrap justify-center'}>
        {current.options.map((opt, idx) => {
          const isAnswer = idx === current.answer;
          const isSelected = selected === idx;
          let state: GameOptionState = 'idle';
          let extra = '';
          if (selected !== null) {
            if (isAnswer) { state = 'correct'; extra = 'scale-[1.12]'; }
            else if (isSelected) state = 'wrong';
            else state = 'dimmed';
            if (isAnswer && selected !== current.answer) extra += ' animate-pulse-hint';
          }
          const picture = splitOptionPicture(opt);
          const picturePalette = PICTURE_LABEL_PALETTE[state];
          return (
            <GameOption
              key={idx}
              state={state}
              disabled={selected !== null}
              onClick={() => handleSelect(idx)}
              ariaLabel={picture?.label}
              className={`${extra} ${picture ? 'flex flex-col items-center justify-start gap-2 p-1' : long ? (wordsOnly ? 'text-xl sm:text-2xl' : 'text-xl') : 'text-3xl'}`}
              style={picture ? {
                width: 156,
                minHeight: 120,
                background: 'transparent',
                border: '2px solid transparent',
                boxShadow: 'none',
              } : { minWidth: long ? 140 : 96, minHeight: wordsOnly ? 92 : 76, padding: '10px 20px' }}
            >
              {picture ? (
                <>
                  <Pic emoji={picture.emoji} size={76} className="anim-bob drop-shadow-[0_4px_4px_rgba(20,66,95,.16)]" />
                  <span
                    className="w-full min-h-11 px-3 py-2 rounded-2xl flex items-center justify-center text-lg leading-tight"
                    style={{
                      background: picturePalette.bg,
                      color: picturePalette.color,
                      border: `2px solid ${picturePalette.border}`,
                      boxShadow: picturePalette.shadow,
                    }}
                  >
                    {picture.label}
                  </span>
                </>
              ) : opt}
            </GameOption>
          );
        })}
      </div>

      {/* A wrong answer waits here until the child is ready. */}
      {wrongPicked && (
        <div ref={(el) => el?.scrollIntoView({ block: 'nearest', behavior: 'smooth' })} className="flex flex-wrap items-center justify-center gap-4 pb-2 anim-fade-up" role="status">
          {current.why && (
            <p className="px-5 py-3 font-bold text-lg text-center" style={{ borderRadius: T.radius.sm, background: '#E7F8EC', color: '#17603A', border: '2px solid #B6E9C6' }}>
              {current.why}
            </p>
          )}
          <Button tone="primary" onClick={() => goOn(correctCount)}>Next</Button>
        </div>
      )}
    </div>
  );
};
