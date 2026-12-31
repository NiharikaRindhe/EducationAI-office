/**
 * Turns content/class-1-4-*.mjs into a database migration, and refuses to if a
 * question is broken (no right answer, a repeated choice, too few choices...).
 *
 *   node scripts/build-class-1-4-content.mjs --check
 *   node scripts/build-class-1-4-content.mjs supabase/migrations/<next number>_class1_4_content.sql
 *
 * A migration that has already run on a server must not be edited. To change
 * questions later, edit the content files and write a NEW migration file. It
 * updates what is there and keeps every child's stars.
 */
import { writeFileSync } from 'node:fs';
import { ENGLISH } from '../content/class-1-4-english.mjs';
import { EVS } from '../content/class-1-4-evs.mjs';
import { HALVES, MATHS } from '../content/class-1-4-maths.mjs';
import { STORIES } from '../content/class-1-4-stories.mjs';

const problems = [];
const PICTURE = /^(?:\p{Regional_Indicator}{2}|\p{Extended_Pictographic})(?:\uFE0F|\u200D|\p{Emoji_Modifier}|\p{Extended_Pictographic})*\s+/u;

/** "question | right | wrong | wrong // why" → { q, o, a, why } */
function parse(text, where, choices, defaultWhy) {
  const seen = new Set();
  return text.trim().split('\n').map((line) => {
    const [body, why] = line.split(' // ').map((x) => x.trim());
    let [q, ...o] = body.split(' | ').map((x) => x.trim());
    // Some choices with a picture and some without look like a hint.
    if (o.some((x) => PICTURE.test(x)) && !o.every((x) => PICTURE.test(x))) o = o.map((x) => x.replace(PICTURE, ''));
    const bad = (m) => problems.push(`${where}: ${m} — ${line}`);
    if (o.length !== choices) bad(`needs ${choices} choices, has ${o.length}`);
    if (new Set(o.map((x) => x.toLowerCase())).size !== o.length && !/written the right way/.test(q)) bad('two choices are the same');
    if (o.some((x) => !x)) bad('an empty choice');
    if (!why && !defaultWhy) bad('no reason after //');
    if (q.length > 170) bad('the question is too long to read on a lab screen');
    if (seen.has(q + o[0])) bad('asked twice');
    seen.add(q + o[0]);
    return { q, o, a: 0, why: why || defaultWhy };
  });
}

const chapters = [];
const games = [];
const moves = [];
const BOOKS = {
  English: { 1: 'Mridang', 2: 'Mridang', 3: 'Santoor', 4: 'Santoor' },
  Mathematics: { 1: 'Joyful Mathematics', 2: 'Joyful Mathematics', 3: 'Maths Mela', 4: 'Maths Mela' },
  'World Around Us': { 3: 'Our Wondrous World', 4: 'Our Wondrous World' },
};
const chapter = (cls, subject, num, ref, title, book = BOOKS[subject][cls]) => chapters.push({ cls, subject, num, ref, title, book });
const game = (g) => games.push({ level: 1, skill: g.id, ...g });

/* Old English and World Around Us games, moved under the chapter they suit.
   The game id stays, so the stars a child has already won stay too. */
const MOVED = {
  'c1-mridang-3': [['w1-happy', 'Picture Words']], 'c1-mridang-5': [['w1-lalu', 'Hen and Chick Words']], 'c1-mridang-6': [['w1-kitten', 'Kitten Words']],
  'c1-mridang-8': [['w1-clouds', 'Weather Words']], 'c1-mridang-9': [['w1-kite', 'Sky Words']],
  'c2-mridang-3': [['w2-music', 'Music Words']], 'c2-mridang-6': [['w2-school', 'School Words'], ['wb2-school', 'Word Builder']],
  'c2-mridang-9': [['cross-2', 'Word Crossword']], 'c2-mridang-11': [['w2-zoo', 'Animal Words']],
  'c3-santoor-6': [['ctxfill-3', 'Context Clues']], 'c3-santoor-11': [['grammar-3', 'Sentence Builder']],
  'c4-santoor-5': [['picread-3', 'Reading Explorer']], 'c4-santoor-11': [['story-4', 'Story Sequencer']],
  'c3-world-1': [['e3-family', 'Family Quiz']], 'c3-world-2': [['e3-lr', 'Which Way?']], 'c3-world-4': [['e3-plants', 'Plant Quiz']],
  'c3-world-5': [['e3-animals', 'Animal Quiz']], 'c3-world-7': [['e3-water', 'Water Quiz']], 'c3-world-8': [['e3-food', 'Food Quiz']], 'c3-world-9': [['e3-games', 'Games Quiz']],
  'c4-world-1': [['e4-family', 'Changing Times']], 'c4-world-3': [['e4-animals', 'Animal Explorer']], 'c4-world-6': [['e4-farm', 'Farm to Home']], 'c4-world-9': [['e4-water', 'River Tale']],
};

/* ── Letters and sounds: the start of reading, before Chapter 1 ── */
chapter(1, 'English', 0, 'c1-eng-alphabet', 'Letters A to Z', 'Letters and Sounds');
chapter(1, 'English', 0, 'c1-eng-phonics', 'Sounds of the Letters', 'Letters and Sounds');
chapter(2, 'English', 0, 'c2-eng-phonics', 'Two Letters, One Sound', 'Letters and Sounds');
const sets = ['ABCDE', 'FGHIJ', 'KLMNO', 'PQRST', 'UVWXYZ'];
const SOUND = {
  A: ['🍎', 'apple'], B: ['🐝', 'bee'], C: ['🐱', 'cat'], D: ['🐶', 'dog'], E: ['🐘', 'elephant'], F: ['🐟', 'fish'], G: ['🐐', 'goat'], H: ['🏠', 'house'], I: ['🍦', 'ice cream'], J: ['🫙', 'jar'],
  K: ['🔑', 'key'], L: ['🦁', 'lion'], M: ['🥭', 'mango'], N: ['👃', 'nose'], O: ['🍊', 'orange'], P: ['🦜', 'parrot'], Q: ['👸', 'queen'], R: ['🐇', 'rabbit'], S: ['☀️', 'sun'], T: ['🐅', 'tiger'],
  U: ['☂️', 'umbrella'], V: ['🎻', 'violin'], W: ['⌚', 'watch'], X: ['🩻', 'X-ray'], Y: ['🪀', 'yo-yo'], Z: ['🦓', 'zebra'],
};
sets.forEach((set, i) => {
  const span = `${set[0]} to ${set.at(-1)}`;
  game({ id: i ? `trace-1-${i + 1}` : 'trace-1', engine: 'letter-trace', subject: 'English', skill: 'literacy-tracing', cls: 1, level: i + 1, ref: 'c1-eng-alphabet', name: `Trace ${span}`, icon: '✍️', params: { case: 'upper', letters: [...set] } });
  game({ id: i ? `phon-1-${i + 1}` : 'phon-1', engine: 'phonics-pop', subject: 'English', skill: 'phonics', cls: 1, level: i + 1, ref: 'c1-eng-phonics', name: `Phonics ${span}`, icon: '🎈', params: { mode: 'picture-to-letter', pairs: [...set].map((letter) => ({ letter, emoji: SOUND[letter][0], word: SOUND[letter][1] })) } });
});
game({ id: 'letters-1', engine: 'quest', subject: 'English', cls: 1, ref: 'c1-eng-alphabet', name: 'Big and Small Letters', icon: '🔤', params: { generator: 'letter-case', rounds: 6 } });
const pairs = (list) => list.map(([letter, emoji, word]) => ({ letter, emoji, word }));
game({ id: 'phon-2', engine: 'phonics-pop', subject: 'English', skill: 'phonics', cls: 2, level: 1, ref: 'c2-eng-phonics', name: 'Sh, Ch, Th', icon: '🎈', params: { mode: 'picture-to-letter', pairs: pairs([['SH', '🐑', 'sheep'], ['CH', '🪑', 'chair'], ['TH', '👍', 'thumb'], ['WH', '🐋', 'whale'], ['PH', '📞', 'phone']]) } });
game({ id: 'phon-2-2', engine: 'phonics-pop', subject: 'English', skill: 'phonics', cls: 2, level: 2, ref: 'c2-eng-phonics', name: 'Tr, Fr, St', icon: '🎈', params: { mode: 'picture-to-letter', pairs: pairs([['TR', '🌳', 'tree'], ['FR', '🐸', 'frog'], ['ST', '⭐', 'star'], ['BR', '🍞', 'bread'], ['CL', '🕐', 'clock'], ['DR', '🥁', 'drum']]) } });

/* ── Chapters ── */
function written(cls, subject, slug, list) {
  list.forEach((c, i) => {
    const ref = `c${cls}-${slug}-${i + 1}`;
    chapter(cls, subject, i + 1, ref, c.title);
    const words = (c.words ?? '').split(',').filter(Boolean).map((x) => { const [e, ...w] = x.trim().split(' '); return { e, w: w.join(' ') }; });
    for (const key of ['e', 'w']) if (new Set(words.map((x) => x[key])).size !== words.length) problems.push(`${ref}: a word or picture is used twice`);
    game({ id: ref, engine: 'quest', subject, cls, ref, name: c.game, icon: c.icon, params: { generator: 'chapter-quiz', rounds: cls <= 2 ? 6 : 8, ...(words.length ? { words } : {}), questions: parse(c.qs, ref, cls <= 2 ? 3 : 4) } });
    for (const [id, name] of MOVED[ref] ?? []) moves.push({ id, ref, name });
  });
}
for (const cls of [1, 2]) written(cls, 'English', 'mridang', ENGLISH[cls]);
for (const cls of [3, 4]) written(cls, 'English', 'santoor', ENGLISH[cls]);
for (const cls of [3, 4]) written(cls, 'World Around Us', 'world', EVS[cls]);

for (const cls of [1, 2, 3, 4]) {
  MATHS[cls].forEach((c, i) => {
    const ref = `c${cls}-maths-${i + 1}`;
    chapter(cls, 'Mathematics', i + 1, ref, c.title);
    for (const id of c.keep ?? []) moves.push({ id, ref });
    c.games.forEach((g, k) => {
      const of = g.of.map(({ qs, ...rest }) => (qs ? { ...rest, questions: parse(qs, ref, cls <= 2 ? 3 : 4) } : rest));
      const rounds = g.rounds ?? (cls <= 2 ? 6 : 8);
      game({ id: k ? `${ref}-${k + 1}` : ref, engine: 'quest', subject: 'Mathematics', cls, ref, name: g.name, icon: g.icon, params: of.length === 1 ? { ...of[0], rounds } : { generator: 'mix', rounds, of } });
    });
  });
  STORIES[cls].forEach((s, i) => {
    const id = `c${cls}-story-${i + 1}`;
    const words = s.pages.join(' ').split(/\s+/).length;
    game({ id, engine: 'story', subject: s.subject, cls, ref: null, name: s.title, icon: s.icon, params: { minutes: Math.max(1, Math.round(words / (25 + cls * 10))), pages: s.pages, questions: parse(s.qs, id, cls <= 2 ? 3 : 4, 'Look back at the story.') } });
  });
}

const halves = JSON.stringify({ generator: 'mix', rounds: 8, of: [{ generator: 'picture-quiz', questions: parse(HALVES, 'q3-fraction', 4) }, { generator: 'picture-quiz', questions: parse(HALVES, 'q3-fraction', 4) }, { generator: 'fractions', parts: [2, 4] }] });

const known = new Set(chapters.map((c) => c.ref));
for (const ref of [...Object.keys(MOVED), ...games.map((g) => g.ref).filter(Boolean)]) if (!known.has(ref)) problems.push(`no such chapter: ${ref}`);
for (const c of chapters) if (!games.some((g) => g.ref === c.ref) && !moves.some((m) => m.ref === c.ref)) problems.push(`${c.ref} "${c.title}" has no game`);
if (new Set(games.map((g) => g.id)).size !== games.length) problems.push('a game id is used twice');

const questions = games.reduce((n, g) => n + (g.params.questions?.length ?? 0) + (g.params.of ?? []).reduce((m, o) => m + (o.questions?.length ?? 0), 0), 0);
console.log(`${chapters.length} chapters, ${games.length} new or updated games, ${moves.length} moved games, ${questions} written questions`);
if (problems.length) {
  console.error(problems.join('\n'));
  process.exit(1);
}

const out = process.argv[2];
if (!out || out === '--check') process.exit(0);
const q = (v) => (v === null || v === undefined ? 'null' : `'${String(v).replace(/'/g, "''")}'`);
const sql = `-- ═════════════════════════════════════════════════════════════
--  CLASSES 1–4: THE CURRENT NCERT BOOKS, EVERY CHAPTER
--
--  GENERATED by scripts/build-class-1-4-content.mjs from content/class-1-4-*.
--  Do not edit by hand.
--
--  The chapter list used to follow the older books (Marigold, Math-Magic,
--  Looking Around) and left three chapters with nothing to play. It now
--  follows Mridang, Santoor, Joyful Mathematics, Maths Mela and Our Wondrous
--  World, and every chapter has at least one game.
--
--  Existing games keep their ids and move under the chapter they suit, so no
--  child loses a star. Safe to run twice.
-- ═════════════════════════════════════════════════════════════

alter table public.curriculum_chapters add column if not exists book text;

insert into public.curriculum_chapters (class_num, subject, chapter_num, chapter_ref, title, book) values
${chapters.map((c) => `  (${c.cls}, ${q(c.subject)}, ${c.num}, ${q(c.ref)}, ${q(c.title)}, ${q(c.book)})`).join(',\n')}
on conflict (chapter_ref) do update set
  chapter_num = excluded.chapter_num, title = excluded.title, book = excluded.book;

insert into public.games_catalog (game_id, engine, subject, skill_tag, class_num, level, chapter_ref, name, icon, params, is_active) values
${games.map((g) => `  (${q(g.id)}, ${q(g.engine)}, ${q(g.subject)}, ${q(g.skill)}, ${g.cls}, ${g.level}, ${q(g.ref)}, ${q(g.name)}, ${q(g.icon)}, ${q(JSON.stringify(g.params))}::jsonb, true)`).join(',\n')}
on conflict (game_id) do update set
  engine = excluded.engine, subject = excluded.subject, skill_tag = excluded.skill_tag, level = excluded.level,
  chapter_ref = excluded.chapter_ref, name = excluded.name, icon = excluded.icon, params = excluded.params, is_active = true;

update public.games_catalog g
set chapter_ref = m.ref, name = coalesce(m.name, g.name)
from (values
${moves.map((m) => `  (${q(m.id)}, ${q(m.ref)}, ${q(m.name)})`).join(',\n')}
) as m (id, ref, name)
where g.game_id = m.id;

-- A chart game that shows a chart. It used to be rows of animals to count.
update public.games_catalog set params = '{"generator":"bar-chart","level":2,"rounds":6}'::jsonb where game_id = 'q4-data';

-- Halves and quarters of one circle is only three different pictures.
update public.games_catalog set params = ${q(halves)}::jsonb where game_id = 'q3-fraction';

-- Start on the small board; the child can still choose a bigger one.
update public.games_catalog set params = '{"startSize":3}'::jsonb where game_id = 'slide-4';

-- Pictures that did not show the word beside them.
update public.games_catalog set params = replace(params::text, '{"e": "🔒", "w": "cage"}', '{"e": "🦓", "w": "zebra"}')::jsonb where game_id = 'w2-zoo';
update public.games_catalog set params = replace(params::text, '{"e": "🎺", "w": "band"}', '{"e": "🎺", "w": "trumpet"}')::jsonb where game_id = 'w2-music';
update public.games_catalog set params = replace(params::text, '{"e": "🧒", "w": "friend"}', '{"e": "🧒", "w": "child"}')::jsonb where game_id = 'w2-school';
-- A Class 4 question that was too easy for Class 4.
update public.games_catalog
set params = jsonb_set(params, '{questions}', (
  select jsonb_agg(case when x->>'q' = 'Who is younger than a child?'
    then '{"q":"Your father is your grandfather''s…","o":["👨 son","👴 brother","👦 grandson"],"a":0,"why":"Grandfather is your father''s father."}'::jsonb else x end)
  from jsonb_array_elements(params->'questions') x))
where game_id = 'e4-family';

-- Chapters of the older books. Retired games may still point at them.
update public.games_catalog set chapter_ref = null
where class_num between 1 and 4 and not is_active;
delete from public.curriculum_chapters c
where c.class_num between 1 and 4
  and c.chapter_ref not in (${chapters.map((c) => q(c.ref)).join(', ')})
  and not exists (select 1 from public.games_catalog g where g.chapter_ref = c.chapter_ref);

-- "3 of 7 chapters done" was counted against the old list. Count it again.
update public.subject_progress p
set total_chapters = t.total,
    chapters_done = coalesce(d.done, 0),
    last_chapter = d.last_title
from (
  select class_num, subject, count(*)::int as total from public.curriculum_chapters where class_num between 1 and 4 group by 1, 2
) t
left join lateral (
  select 1
) one on true
left join (
  select a.student_id, g.class_num, g.subject, count(distinct g.chapter_ref)::int as done,
         (array_agg(c.title order by a.last_played_at desc nulls last))[1] as last_title
  from public.game_attempts a
  join public.games_catalog g on g.game_id = a.game_id
  join public.curriculum_chapters c on c.chapter_ref = g.chapter_ref
  where a.stars >= 1 and g.class_num between 1 and 4
  group by 1, 2, 3
) d on d.class_num = t.class_num and d.subject = t.subject
where p.class_num = t.class_num and p.subject = t.subject and p.student_id = d.student_id;
`;
writeFileSync(out, sql.replace(`left join lateral (\n  select 1\n) one on true\nleft join (`, 'join ('));
console.log(`wrote ${out}`);
