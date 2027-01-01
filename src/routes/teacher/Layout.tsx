import React, { Suspense } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { useAuth, type FeatureKey } from '../../context/AuthContext';
import { Sidebar, NavItem } from '../../components/shared/Sidebar';
import { TopBar } from '../../components/shared/TopBar';
import { LabClassContext } from '../../lib/labAccess';
import { LabClassPicker } from './LabClassPicker';
import { useTeacherLabClass } from './useTeacherLabClass';

export const TeacherLayout: React.FC = () => {
  const location = useLocation();
  const { user, hasFeature } = useAuth();

  // Entries whose feature the school hasn't bought are dropped. Create Exam
  // stays — manual exam creation is core; only the AI generator inside it is
  // gated, so the page itself must remain reachable.
  // Sheet items #99 / #102 / #108 / #109 — removed from nav, routes blocked.
  // Live Session stays reachable from the dashboard strip so Batch 1 PIN login
  // can still be started.
  // Mirrors batch2/batch3 Layout.tsx — same reader, same flag name.
  const PDF_SIMULATOR_ENABLED = true;

  const LIVE_SESSIONS_NAV = false;
  const ASSIGN_TASKS_NAV = false;
  const QUESTION_BANK_NAV = false;
  const REPORTS_NAV = false;

  const navItems: NavItem[] = ([
    { href: '/teacher/dashboard', label: 'Dashboard', iconName: 'dashboard' },
    LIVE_SESSIONS_NAV ? { href: '/teacher/live-session', label: 'Live Session', iconName: 'cast_for_education' } : null,
    { href: '/teacher/timetable', label: 'Timetable', iconName: 'calendar_month' },
    { href: '/teacher/students', label: 'Students', iconName: 'people' },
    ASSIGN_TASKS_NAV ? { href: '/teacher/assign-tasks', label: 'Assign Tasks', iconName: 'assignment_add' } : null,
    { href: '/teacher/create-exam', label: 'Create Exam', iconName: 'edit_note' },
    ...(PDF_SIMULATOR_ENABLED
      ? [{ href: '/teacher/reader', label: 'PDF Simulator', iconName: 'auto_stories', feature: 'pdf_simulator' as const }]
      : []),
    { href: '/teacher/simulations', label: 'Simulations', iconName: 'animation', feature: 'virtual_labs' as const },
    { href: '/teacher/labs', label: 'Science Labs', iconName: 'biotech', feature: 'virtual_labs' as const },
    { href: '/teacher/chemistry-questions', label: 'Chemistry Questions', iconName: 'science', feature: 'virtual_labs' as const },
    QUESTION_BANK_NAV ? { href: '/teacher/question-bank', label: 'Question Bank', iconName: 'library_books' } : null,
    REPORTS_NAV ? { href: '/teacher/reports', label: 'Reports & Analytics', iconName: 'analytics', feature: 'reports_analytics' } : null,
    { href: '/teacher/tickets', label: 'Report an Issue', iconName: 'confirmation_number' }
  ] as (NavItem & { feature?: FeatureKey } | null)[])
    .filter((item): item is NavItem & { feature?: FeatureKey } => item !== null)
    .filter((item) => !item.feature || hasFeature(item.feature));

  const getHeaderDetails = () => {
    const path = location.pathname;
    if (path.includes('/live-session')) return { title: 'Live Session', sub: 'Start a lab period for one of your sections — students join and Batch 1 PIN login unlocks.' };
    if (path.includes('/timetable')) return { title: 'My Timetable', sub: 'Your weekly lab periods — reschedule or cancel if the lab is unavailable.' };
    if (path.includes('/students')) return { title: 'Students Directory', sub: 'Monitor student analytics, streaks, and drill down into individual profiles.' };
    if (path.includes('/assign-tasks')) return { title: 'Assign New Task', sub: 'Create assignments for your sections — the same task to many sections, or different ones per section.' };
    if (path.includes('/create-exam')) return { title: 'Exam Builder Workspace', sub: 'Build customized quizzes using question types or NCERT question banks.' };
    if (path.includes('/reports')) return { title: 'Class Analytics & Heatmaps', sub: 'Analyze class averages and export final report cards.' };
    if (path.startsWith('/teacher/labs')) return { title: 'Science Labs', sub: "Open any class's labs exactly as its students see them." };
    if (path.includes('/simulations')) return { title: 'Simulations', sub: 'Maths and Science simulations for every chapter, Classes 5–10. Open one to show it on the board.' };
    if (path.includes('/chemistry-questions')) return { title: 'Chemistry Questions', sub: 'Write reaction questions for the Class 9-10 Chemistry lab. Students see the ones marked for their class.' };
    if (path.includes('/reader')) return { title: 'PDF Simulator', sub: 'Open the simulated NCERT textbooks for the classes you teach.' };
    return { title: 'Teacher Dashboard', sub: 'Tracking classroom engagement, mock scores, and homework progress.' };
  };

  const header = getHeaderDetails();

  // The reader book view is a full-bleed app that sizes to its container
  // (see .reader-embed in index.css); the library and chapter pickers are
  // ordinary pages and stay in the padded scroll container.
  const isReaderBook = PDF_SIMULATOR_ENABLED
    && /^\/teacher\/reader\/(?!subject\/)[^/]+/.test(location.pathname);
  // The chemistry Question Builder is a full-screen lab app too; it gets the
  // same .lab-embed container the student labs use (see index.css).
  const isLabBuilder = location.pathname.startsWith('/teacher/chemistry-questions');
  // Science Labs: every class's labs, picked above the lab (LabClassPicker).
  const isTeacherLabs = location.pathname.startsWith('/teacher/labs');
  const { labClass, setLabClass, taught } = useTeacherLabClass(isTeacherLabs);
  const isFullBleed = isReaderBook || isLabBuilder || isTeacherLabs;

  return (
    <div className={`flex bg-[#f5f6f8] ${isFullBleed ? 'h-screen overflow-hidden' : 'min-h-screen'}`}>
      {/* Sidebar Navigation */}
      <Sidebar
        navItems={navItems}
        batchColor="teacher"
        logoText="EduAI"
      />

      {/* Main content wrapper */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Header TopBar */}
        <TopBar
          greeting="Welcome,"
          userName={user?.full_name ?? 'Teacher'}
          subtitle={header.sub}
          batchColor="teacher"
          profileHref="/teacher/dashboard"
          showProfileLink={false}
        />

        {/* Dynamic page container */}
        {isTeacherLabs ? (
          <div className="flex flex-1 min-h-0 flex-col">
            <LabClassPicker value={labClass} onChange={setLabClass} taught={taught} />
            <main className="lab-embed relative flex-1 min-h-0 w-full overflow-hidden font-sans text-slate-800">
              <LabClassContext.Provider value={labClass}>
                <Suspense fallback={<div className="p-8 text-sm text-slate-500">Loading the lab...</div>}>
                  {/* Keyed by class: switching class reopens the lab from scratch,
                      so no state (a picked diagram, a Physics tab, loaded
                      questions) carries over from the previous class. */}
                  <React.Fragment key={labClass}>
                    <Outlet />
                  </React.Fragment>
                </Suspense>
              </LabClassContext.Provider>
            </main>
          </div>
        ) : isLabBuilder ? (
          <main className="lab-embed relative flex-1 min-h-0 w-full overflow-hidden font-sans text-slate-800">
            <Suspense fallback={<div className="p-8 text-sm text-slate-500">Loading the question builder...</div>}>
              <Outlet />
            </Suspense>
          </main>
        ) : isReaderBook ? (
          <main className="reader-embed relative flex-1 min-h-0 w-full overflow-hidden font-sans text-slate-800">
            <Outlet />
          </main>
        ) : (
          <main className="mx-auto flex-1 w-full max-w-[1600px] overflow-y-auto p-4 sm:p-5 lg:p-7">
            <Outlet />
          </main>
        )}
      </div>
    </div>
  );
};
