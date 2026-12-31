import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart, Play } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { api } from '../../lib/api';
import { getClassTheme } from './theme';
import { ActionTile, Pic, PRESS, T, type TileMeter } from './ui';

/**
 * Home — one big "Play next", then the doors.
 *
 * A class can have more than fifty games. "Play next" picks the next one in
 * book order, so a child who cannot read a menu still knows where to go.
 *
 * Labels always show, for every class: a picture with its word underneath is
 * how a six-year-old learns the word. Every meter is a real number from the
 * page behind that door. "My Work" appears only when a teacher has given work.
 */

interface Door {
  emoji: string;
  artKey: string;
  label: string;
  subtitle: string;
  href: string;
  accent: string;
  /** Which count, if any, rides on this tile as a badge. */
  badge?: 'tasks';
  /** Which live-computed progress meter, if any, this tile shows. */
  meterKey?: MeterKey;
}

const DOORS: Door[] = [
  { emoji: '🎮', artKey: 'nav-games', label: 'Games', subtitle: 'Play and learn', href: '/batch1/games', accent: '#2F8A3B', meterKey: 'games' },
  { emoji: '📖', artKey: 'nav-stories', label: 'Stories', subtitle: 'Read and listen', href: '/batch1/stories', accent: '#3B7DDE', meterKey: 'stories' },
  { emoji: '🗺️', artKey: 'nav-journey', label: 'My Map', subtitle: 'See your chapters', href: '/batch1/syllabus', accent: '#C2620C', meterKey: 'map' },
  { emoji: '🏆', artKey: 'nav-trophies', label: 'My Trophies', subtitle: 'Badges you earned', href: '/batch1/my-stuff', accent: '#7C4FE0', meterKey: 'badges' },
];
const WORK_DOOR: Door = { emoji: '✅', artKey: 'nav-tasks', label: 'My Work', subtitle: 'From your teacher', href: '/batch1/tasks', accent: '#C0396B', badge: 'tasks', meterKey: 'tasks' };

interface GameListItem {
  gameId: string; engine: string; name: string; icon: string; subject: string; chapterRef: string | null; stars: number; locked: boolean;
}
interface Chapter { chapterRef: string; subject: string; chapterNum: number; title: string; completed: boolean; games: unknown[] }
interface TaskAssignment { status: 'not_started' | 'in_progress' | 'in_review' | 'completed' }
interface BadgeEntry { earned: boolean }

type MeterKey = 'games' | 'stories' | 'map' | 'tasks' | 'badges';
type Meters = Partial<Record<MeterKey, TileMeter>>;

interface Next { gameId: string; name: string; icon: string; chapter: string }

/** The next game in book order, from the subject this child is furthest
 *  behind in, so nobody finishes Maths without ever opening English. */
function pickNext(games: GameListItem[], chapters: Chapter[]): Next | null {
  const bySubject = new Map<string, Chapter[]>();
  for (const c of chapters) if (c.games.length > 0) bySubject.set(c.subject, [...(bySubject.get(c.subject) ?? []), c]);
  const subjects = [...bySubject.values()]
    .map((list) => ({ list: [...list].sort((a, b) => a.chapterNum - b.chapterNum), done: list.filter((c) => c.completed).length / list.length }))
    .sort((a, b) => a.done - b.done);
  for (const { list } of subjects) {
    for (const c of list) {
      const g = games.find((x) => x.chapterRef === c.chapterRef && !x.locked && x.stars < 2);
      if (g) return { gameId: g.gameId, name: g.name, icon: g.icon, chapter: c.title };
    }
  }
  return null;
}

export const Batch1Home: React.FC = () => {
  const { currentClass } = useApp();
  const [waiting, setWaiting] = useState(0);
  const [hasWork, setHasWork] = useState(false);
  const [next, setNext] = useState<Next | null>(null);
  const [meters, setMeters] = useState<Meters>({});
  const theme = getClassTheme(currentClass);

  useEffect(() => {
    let cancelled = false;

    // Every source settles on its own — one endpoint being slow or down must
    // never blank the doors a child can still use, so a rejection just leaves
    // that one tile's badge/meter at its empty state.
    void Promise.allSettled([
      api.get<{ games: GameListItem[] }>('/student/games'),
      api.get<TaskAssignment[]>('/student/tasks'),
      api.get<Chapter[]>('/student/curriculum'),
      api.get<BadgeEntry[]>('/student/badges'),
    ]).then(([g, t, c, b]) => {
      if (cancelled) return;

      const tasks = t.status === 'fulfilled' ? t.value : [];
      const chapters = c.status === 'fulfilled' ? c.value : [];

      setWaiting(tasks.filter((a) => a.status !== 'completed').length);
      setHasWork(tasks.length > 0);

      const meter: Meters = {};

      if (g.status === 'fulfilled') {
        const stories = g.value.games.filter((x) => x.engine === 'story');
        const games = g.value.games.filter((x) => x.engine !== 'story');
        if (games.length > 0) meter.games = { value: games.reduce((sum, x) => sum + x.stars, 0), max: games.length * 3 };
        if (stories.length > 0) meter.stories = { value: stories.filter((x) => x.stars > 0).length, max: stories.length };
        setNext(pickNext(games, chapters));
      }
      if (chapters.length > 0) meter.map = { value: chapters.filter((x) => x.completed).length, max: chapters.length };
      if (tasks.length > 0) meter.tasks = { value: tasks.filter((a) => a.status === 'completed').length, max: tasks.length };
      if (b.status === 'fulfilled' && b.value.length > 0) {
        meter.badges = { value: b.value.filter((x) => x.earned).length, max: b.value.length };
      }
      setMeters(meter);
    });

    return () => { cancelled = true; };
  }, []);

  return (
    <div className="flex flex-col gap-5 anim-fade-up flex-1 justify-center">
      {next && (
        <Link
          to={`/batch1/games?game=${next.gameId}`}
          className={`self-center w-full max-w-5xl flex items-center gap-5 bg-white px-6 py-4 ${PRESS}`}
          style={{ borderRadius: T.radius.lg, boxShadow: T.shadow.raised, border: `3px solid ${theme.accent}` }}
        >
          <Pic emoji={next.icon} size={72} />
          <span className="flex-1 min-w-0">
            <span className="block font-bold text-base" style={{ color: T.ink.muted }}>{next.chapter}</span>
            <span className="block font-display font-black text-2xl leading-tight truncate" style={{ color: T.ink.strong }}>{next.name}</span>
          </span>
          <span
            className="inline-flex items-center gap-2 shrink-0 px-6 font-display font-black text-xl text-white"
            style={{ height: 64, borderRadius: T.radius.sm, background: 'linear-gradient(180deg,#4DB04F,#2F8A3B)', boxShadow: '0 4px 0 #1F6B2A' }}
          >
            <Play size={24} className="fill-current" /> Play next
          </span>
        </Link>
      )}

      <div
        className="grid grid-cols-2 gap-4 sm:gap-5 max-w-5xl mx-auto w-full md:grid-cols-(--doors)"
        style={{ '--doors': `repeat(${hasWork ? 5 : 4}, minmax(0, 1fr))` } as React.CSSProperties}
      >
        {(hasWork ? [WORK_DOOR, ...DOORS] : DOORS).map((d) => (
          <ActionTile
            key={d.href}
            to={d.href}
            emoji={d.emoji}
            artKey={d.artKey}
            label={d.label}
            subtitle={d.subtitle}
            accent={d.accent}
            badge={d.badge ? waiting : undefined}
            meter={d.meterKey ? meters[d.meterKey] : undefined}
          />
        ))}
      </div>

      {/* Encouragement strip — from the mockup. Deliberately not a data
          readout (no invented "you're doing great, 73%!" number): just a
          warm, constant line, the way the reference shows it. */}
      <div
        className="self-center mt-1 flex items-center gap-2.5 bg-white px-5 py-3"
        style={{ borderRadius: 999, boxShadow: T.shadow.card }}
      >
        <Pic emoji="🌟" size={22} />
        <span className="font-display font-black text-sm" style={{ color: T.ink.strong }}>
          Little steps every day, big progress always!
        </span>
        <Heart size={16} className="fill-current" style={{ color: theme.accent }} />
      </div>
    </div>
  );
};
