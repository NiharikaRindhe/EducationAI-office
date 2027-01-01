import React, { useEffect, useMemo, useState } from 'react';
import { Link, useLocation, useSearchParams } from 'react-router-dom';
import { ChevronDown, Play, Search } from 'lucide-react';
import { useApp } from '../../../context/AppContext';
import { useAuth } from '../../../context/AuthContext';
import { api } from '../../../lib/api';
import { CHAPTERS, SUBJECT_NAME, type SimChapter, type SimSubject } from '../../../simulations/catalog';
import { SIM_CLASS_NUMS } from '../../../simulations/links';

const MAX_RESULTS = 60;

/**
 * Every simulation for a class, chapter by chapter in textbook order. A student
 * sees only their own class. A teacher can open any class, to plan ahead or to
 * show one on the board.
 */
export const SimulationsPage: React.FC = () => {
  const { currentClass } = useApp();
  const { user } = useAuth();
  const isTeacher = user?.role === 'teacher';
  const base = `/${useLocation().pathname.split('/')[1]}/simulations`;
  const [params, setParams] = useSearchParams();
  const [query, setQuery] = useState('');
  const [openKey, setOpenKey] = useState<string | null>(null);
  const [taught, setTaught] = useState<number[]>([]);

  useEffect(() => {
    if (!isTeacher) return;
    api.get<{ sections: { classNum: number }[] }>('/teacher/my-sections')
      .then((res) => setTaught([...new Set(res.sections.map((s) => s.classNum))].sort((a, b) => a - b)))
      // The page works without it; it only can't mark the teacher's classes.
      .catch(() => {});
  }, [isTeacher]);

  const asked = Number(params.get('class'));
  const firstTaught = taught.find((n) => (SIM_CLASS_NUMS as readonly number[]).includes(n));
  const classNum = !isTeacher ? currentClass
    : (SIM_CLASS_NUMS as readonly number[]).includes(asked) ? asked : firstTaught ?? SIM_CLASS_NUMS[0];

  const forClass = useMemo(() => CHAPTERS.filter((c) => c.classNum === classNum), [classNum]);
  const subjects = (['maths', 'science'] as const).filter((s) => forClass.some((c) => c.subject === s));
  const askedSubject = params.get('subject') as SimSubject;
  const subject = subjects.includes(askedSubject) ? askedSubject : subjects[0];
  const chapters = forClass.filter((c) => c.subject === subject);

  const words = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
  const results = words.length === 0 ? [] : forClass.flatMap((chapter) => chapter.sims
    .filter((sim) => words.every((w) => `${sim.title} ${chapter.title}`.toLowerCase().includes(w)))
    .map((sim) => ({ chapter, sim })));

  const choose = (next: { class?: number; subject?: SimSubject }) => {
    setOpenKey(null);
    setParams({ ...(isTeacher ? { class: String(next.class ?? classNum) } : {}), subject: next.subject ?? subject }, { replace: true });
  };
  const pill = (on: boolean) => `rounded-full border px-4 py-2 text-xs font-bold transition-colors ${
    on ? 'border-slate-900 bg-slate-900 text-white' : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300'}`;

  return (
    <div className="flex flex-col gap-5 font-sans">
      <div>
        <h2 className="font-display text-xl font-extrabold text-slate-800">Simulations</h2>
        <p className="mt-0.5 text-sm text-slate-500">
          Class {classNum}. Pick a chapter, then move the sliders and see what changes.
        </p>
      </div>

      {isTeacher && (
        <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Class">
          {SIM_CLASS_NUMS.map((n) => (
            <button key={n} type="button" aria-pressed={n === classNum} onClick={() => choose({ class: n })} className={pill(n === classNum)}>
              Class {n}{taught.includes(n) ? ' · You teach' : ''}
            </button>
          ))}
        </div>
      )}

      <div className="flex flex-wrap items-center gap-2">
        {subjects.map((s) => (
          <button key={s} type="button" aria-pressed={s === subject} onClick={() => choose({ subject: s })} className={pill(s === subject)}>
            {SUBJECT_NAME[s]}
          </button>
        ))}
        <label className="ml-auto flex w-full items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 sm:w-72">
          <Search size={15} className="shrink-0 text-slate-400" aria-hidden="true" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search, for example mirror"
            aria-label="Search simulations"
            className="w-full bg-transparent text-sm text-slate-800 outline-none placeholder:text-slate-400"
          />
        </label>
      </div>

      {words.length > 0 ? (
        <section aria-live="polite">
          <p className="mb-2 text-sm text-slate-500">
            {results.length === 0 ? 'Nothing found for this class. Try a shorter word.'
              : results.length > MAX_RESULTS ? `Showing ${MAX_RESULTS} of ${results.length}. Add a word to narrow it down.`
              : `${results.length} found`}
          </p>
          <ul className="grid gap-2 sm:grid-cols-2 xl:grid-cols-3">
            {results.slice(0, MAX_RESULTS).map(({ chapter, sim }) => (
              <li key={`${chapter.key}/${sim.id}`}>
                <Link to={`${base}/${chapter.key}/${sim.id}`} className="block h-full rounded-xl border border-slate-200 bg-white px-4 py-3 hover:border-slate-400">
                  <span className="block text-sm font-bold text-slate-800">{sim.title}</span>
                  <span className="block text-xs text-slate-500">{SUBJECT_NAME[chapter.subject]} · {chapter.title}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ) : (
        <ul className="grid items-start gap-3 md:grid-cols-2 xl:grid-cols-3">
          {chapters.map((chapter, i) => (
            <React.Fragment key={chapter.key}>
              {chapter.part && chapter.part !== chapters[i - 1]?.part && (
                <li className="mt-2 font-display text-base font-bold text-slate-700 first:mt-0 md:col-span-2 xl:col-span-3">{chapter.part}</li>
              )}
              <ChapterCard
                chapter={chapter}
                base={base}
                open={openKey === chapter.key}
                onToggle={() => setOpenKey((k) => (k === chapter.key ? null : chapter.key))}
              />
            </React.Fragment>
          ))}
        </ul>
      )}
    </div>
  );
};

const ChapterCard: React.FC<{ chapter: SimChapter; base: string; open: boolean; onToggle: () => void }> = ({ chapter, base, open, onToggle }) => (
  <li className="rounded-2xl border border-slate-200 bg-white shadow-xs">
    <Link to={`${base}/${chapter.key}`} className="group flex items-center gap-3 rounded-t-2xl p-4 hover:bg-slate-50">
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-slate-100 font-display text-sm font-black text-slate-700">{chapter.label}</span>
      <span className="min-w-0 flex-1 font-display text-sm font-bold leading-snug text-slate-800">{chapter.title}</span>
      <Play size={16} className="shrink-0 text-slate-400 group-hover:text-slate-700" aria-hidden="true" />
    </Link>
    <button type="button" onClick={onToggle} aria-expanded={open} className="flex w-full items-center justify-between border-t border-slate-100 px-4 py-2.5 text-xs font-semibold text-slate-500 hover:text-slate-800">
      {chapter.sims.length === 1 ? '1 simulation' : `${chapter.sims.length} simulations`}
      <ChevronDown size={15} className={`transition-transform ${open ? 'rotate-180' : ''}`} aria-hidden="true" />
    </button>
    {open && (
      <ol className="max-h-72 overflow-y-auto border-t border-slate-100 py-1">
        {chapter.sims.map((sim, i) => (
          <li key={sim.id}>
            <Link to={`${base}/${chapter.key}/${sim.id}`} className="flex gap-2 px-4 py-2 text-sm text-slate-700 hover:bg-slate-50">
              <span className="w-6 shrink-0 text-right tabular-nums text-slate-400">{i + 1}</span>{sim.title}
            </Link>
          </li>
        ))}
      </ol>
    )}
  </li>
);
