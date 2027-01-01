import React, { lazy, Suspense, useState } from 'react';
import { Link, Navigate, useLocation, useParams } from 'react-router-dom';
import { useApp } from '../../../context/AppContext';
import { useAuth } from '../../../context/AuthContext';
import { chapterByKey, loadChapter, type SimChapter } from '../../../simulations/catalog';
import { SimulationHome } from '../../../simulations/host/Link.jsx';
import { openNotebookFor } from '../../../simulations/host/notebook.js';

/**
 * One chapter's simulations, using the whole window. The chapters were drawn
 * for a full screen, and a teacher shows them on a board, so the portal's menu
 * and header are left out; the chapter's own back arrow returns to the list.
 */
export const ChapterStage: React.FC = () => {
  const { chapterKey, simId } = useParams();
  const { currentClass } = useApp();
  const { user, hasFeature } = useAuth();
  const portal = `/${useLocation().pathname.split('/')[1]}`;
  const list = `${portal}/simulations`;
  const chapter = chapterByKey(chapterKey);

  if (!hasFeature('virtual_labs')) return <Navigate to={portal} replace />;
  // Hiding other classes on the list is not enough: an address can be typed.
  if (!chapter || (user?.role === 'student' && chapter.classNum !== currentClass)) return <Navigate to={list} replace />;

  const home = user?.role === 'teacher'
    ? `${list}?class=${chapter.classNum}&subject=${chapter.subject}`
    : `${list}?subject=${chapter.subject}`;
  return (
    <StageBoundary key={`${chapter.key}/${simId ?? ''}`} home={home}>
      <SimulationHome.Provider value={home}>
        <ChapterView chapter={chapter} simId={simId} userId={user?.id ?? 'nobody'} />
      </SimulationHome.Provider>
    </StageBoundary>
  );
};

const ChapterView: React.FC<{ chapter: SimChapter; simId?: string; userId: string }> = ({ chapter, simId, userId }) => {
  // Once per visit: the key on StageBoundary starts a new one for each address.
  const [Page] = useState(() => {
    openNotebookFor(userId);
    return lazy(() => loadChapter(chapter));
  });
  return (
    <div className="sim-stage">
      <Suspense fallback={<p className="p-10 text-center text-sm text-slate-500" role="status">Opening {chapter.title}…</p>}>
        <Page simId={simId} />
      </Suspense>
    </div>
  );
};

/** A fault in one simulation must not take the student out of the app. */
class StageBoundary extends React.Component<{ home: string; children: React.ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  componentDidCatch(error: Error) { console.error('Simulation failed:', error); }
  render() {
    if (!this.state.failed) return this.props.children;
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-slate-50 px-6 text-center">
        <p className="font-display text-lg font-bold text-slate-800">This simulation did not open.</p>
        <p className="text-sm text-slate-500">Check the internet connection and try again, or pick another one.</p>
        <div className="flex gap-2">
          <button type="button" onClick={() => window.location.reload()} className="rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-bold text-white">Try again</button>
          <Link to={this.props.home} className="rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-bold text-slate-700">Back to simulations</Link>
        </div>
      </div>
    );
  }
}
