import React, { lazy, Suspense } from 'react';
import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import { AuthProvider } from './context/AuthContext';
import { ProtectedRoute } from './components/shared/ProtectedRoute';
import { ErrorBoundary } from './components/shared/ErrorBoundary';
import { ScrollToTop } from './components/shared/ScrollToTop';
import { EnvironmentBanner } from './components/shared/EnvironmentBanner';

// Import Auth/Public Pages
import { Landing } from './routes/public/Landing';
import { Features } from './routes/public/Features';
import { Pricing } from './routes/public/Pricing';
import { Login } from './routes/auth/Login';
import { StaffLogin } from './routes/auth/StaffLogin';
import { Register } from './routes/auth/Register';
import { NotFound } from './routes/public/NotFound';

// Import Batch 1 Pages
import { Batch1Layout } from './routes/batch1/Layout';
import { Batch1Home } from './routes/batch1/Home';
import { Batch1Stories } from './routes/batch1/Stories';
import { Batch1Games } from './routes/batch1/Games';
import { Batch1MyStuff } from './routes/batch1/MyStuff';
import { Batch1Syllabus } from './routes/batch1/Syllabus';
import { Batch1Tasks } from './routes/batch1/Tasks';

// Import Batch 2 Pages
import { Batch2Layout } from './routes/batch2/Layout';
import { Batch2Home } from './routes/batch2/Home';
import { Batch2Subjects } from './routes/batch2/Subjects';
import { Batch2Chat } from './routes/batch2/Chat';
import { Batch2Exams } from './routes/batch2/Exams';
import { Batch2Tasks } from './routes/batch2/Tasks';
import { Batch2Activities } from './routes/batch2/Activities';
import {
  Batch2Notes,
  Batch2Pyq,
  Batch2DailyChallenges,
  Batch2Streak,
  Batch2Badges,
  Batch2Profile
} from './routes/batch2/MinorPages';

// PDF Simulator reader — re-enabled per user request (Aug 26 2026); see
// PDF_SIMULATOR_ENABLED in batch2/batch3 Layout.tsx (nav tab) and
// api/src/worker.ts (sim generation). See src/routes/shared/reader/ for the
// port itself.
const ReaderLibrary = lazy(() => import('./routes/shared/reader/routes/ReaderLibrary').then((m) => ({ default: m.ReaderLibrary })));
const ReaderSubjectChapters = lazy(() => import('./routes/shared/reader/routes/ReaderSubjectChapters').then((m) => ({ default: m.ReaderSubjectChapters })));
const ReaderBookPage = lazy(() => import('./routes/shared/reader/routes/ReaderBookPage').then((m) => ({ default: m.ReaderBookPage })));

// Import Batch 3 Pages
import { Batch3Layout } from './routes/batch3/Layout';
import { Batch3Home } from './routes/batch3/Home';
/* Class 9-10 science labs — ported from Virtual-LAB-master (the Science AI
   Suite). They render inside Batch3Layout so the dashboard sidebar/topbar stay
   in place; the .lab-embed rules in index.css size their viewport-based roots
   to the content area. Lazy-loaded so the simulation/diagram code stays out of
   the main bundle for students who never open a lab. */
const ScienceHub = lazy(() => import('./routes/batch3/labs/ScienceHub'));
const BioHub = lazy(() => import('./routes/batch3/labs/Biology/BioHub'));
const BiologyModule = lazy(() => import('./routes/batch3/labs/Biology/BiologyModule'));
const ChemistryLab = lazy(() => import('./routes/batch3/labs/Chemistry/Lab/Lab'));
const PeriodicTable = lazy(() => import('./routes/batch3/labs/Chemistry/PeriodicTable'));
// The lab's Question Builder lives in the Teacher portal (/teacher/chemistry-questions),
// never in the student route tree: its upstream "Question Studio" button is left out
// of the student lab header. Questions are saved through the platform API
// (labQuestionStore.js -> chemistryQuestions.service.ts) and reach students of the
// classes each question is marked for.
const TeacherQuestionBuilder = lazy(() => import('./routes/batch3/labs/Chemistry/Lab/TeacherQuestionBuilder'));
const PhysicsHub = lazy(() => import('./routes/batch3/labs/Physics/PhysicsHub/PhysicsHub'));
const PhysicsLab = lazy(() => import('./routes/batch3/labs/Physics/PhysicsLab'));
const FrictionSimulator = lazy(() => import('./routes/batch3/labs/Physics/FrictionSimulator/FrictionSimulator'));
const SoundWaveTank = lazy(() => import('./routes/batch3/labs/Physics/SoundWave/SoundWaveTank'));
import {
  Batch3Chat,
  Batch3Exams,
  Batch3Pyq,
  Batch3Profile
} from './routes/batch3/MinorPages';

// Import Super Admin Pages
import { SuperAdminLayout } from './routes/super-admin/Layout';
import { SuperAdminSchools } from './routes/super-admin/Schools';
import { SuperAdminContentPortal } from './routes/super-admin/ContentPortal';
import { SuperAdminOverview } from './routes/super-admin/Overview';
import { SuperAdminAiConsole } from './routes/super-admin/AiConsole';
import { SuperAdminTickets } from './routes/super-admin/Tickets';
import { SuperAdminSchoolDetail } from './routes/super-admin/SchoolDetail';
import { SuperAdminSchoolOnboarding } from './routes/super-admin/SchoolOnboarding';
import { SuperAdminAuditLog } from './routes/super-admin/AuditLog';
import { SuperAdminSupportLookup } from './routes/super-admin/SupportLookup';
import { SuperAdminSimQa } from './routes/super-admin/SimQa';
import { AccountSettings } from './components/shared/AccountSettings';

// Import Teacher Pages
import { TeacherLayout } from './routes/teacher/Layout';
import { TeacherDashboard } from './routes/teacher/Dashboard';
import { TeacherLiveSession } from './routes/teacher/LiveSession';
import { TeacherTimetable } from './routes/teacher/Timetable';
import { TeacherStudents } from './routes/teacher/Students';
import { TeacherCreateExam } from './routes/teacher/CreateExam';
import { TeacherExamReview } from './routes/teacher/ExamReview';
import { TeacherTickets } from './routes/teacher/Tickets';

// Import School Admin Pages
import { SchoolAdminLayout } from './routes/school-admin/Layout';
import { SchoolAdminDashboard } from './routes/school-admin/Dashboard';
import { SchoolAdminClassesSections } from './routes/school-admin/ClassesSections';
import { SchoolAdminStudents } from './routes/school-admin/Students';
import { SchoolAdminTeachers } from './routes/school-admin/Teachers';
import { SchoolAdminTimetable } from './routes/school-admin/Timetable';
import { SchoolAdminTickets } from './routes/school-admin/Tickets';
import { SchoolAdminContentLibrary } from './routes/school-admin/ContentLibrary';
import { SchoolAdminPromotion } from './routes/school-admin/Promotion';
// Labs, Lab In-charges, Feature Toggles, Branding and Principal Report are
// hidden + route-blocked (see Layout.tsx's *_ENABLED flags, UI testing pass
// Aug 24 2026, items #58/#65/#66/#67/#68) — components kept on disk,
// reversible, just not imported while off.

// Import Lab In-charge Pages
import { LabInchargeLayout } from './routes/lab-incharge/Layout';
import { LabInchargeDashboard } from './routes/lab-incharge/Dashboard';
import { LabInchargeStudents } from './routes/lab-incharge/Students';
import { LabInchargeTeachers } from './routes/lab-incharge/Teachers';
import { LabGate } from './components/shared/LabGate';

// Chapter simulations for Classes 5-10 (src/simulations). Each chapter is a
// separate download, so nobody pays for the ones they do not open.
const SimulationsPage = lazy(() => import('./routes/shared/simulations/SimulationsPage').then((m) => ({ default: m.SimulationsPage })));
const ChapterStage = lazy(() => import('./routes/shared/simulations/ChapterStage').then((m) => ({ default: m.ChapterStage })));

function App() {
  return (
    <ErrorBoundary>
      {/* Outside the Router so it renders on every route, including login and
          the public marketing pages. Renders nothing when VITE_ENV_LABEL is
          unset, which is what production does. */}
      <EnvironmentBanner />
      <AuthProvider>
        <AppProvider>
          <Router>
          <ScrollToTop />
          <Routes>
            {/* Public Marketing Routes */}
            <Route path="/" element={<Landing />} />
            <Route path="/features" element={<Features />} />
            <Route path="/pricing" element={<Pricing />} />

            {/* Authentication Routes */}
            <Route path="/login" element={<Login />} />
            <Route path="/staff-login" element={<StaffLogin />} />
            <Route path="/register" element={<Register />} />

            {/* Student Batch 1 (Class 1-4) Dashboard Routes */}
            <Route
              path="/batch1"
              element={
                <ProtectedRoute allow={['student']}>
                  <Batch1Layout />
                </ProtectedRoute>
              }
            >
              <Route index element={<Navigate to="/batch1/home" replace />} />
              <Route path="home" element={<Batch1Home />} />
              <Route path="stories" element={<Batch1Stories />} />
              {/* No Exams & Mocks component exists for Class 1-4 — genuinely
                  not built (age-appropriate exams weren't in scope), unlike
                  the batch2/batch3 redirects that were fixed alongside this. */}
              <Route path="exams" element={<Navigate to="/batch1/home" replace />} />
              <Route path="tasks" element={<Batch1Tasks />} />
              <Route path="games" element={<Batch1Games />} />
              <Route path="my-stuff" element={<Batch1MyStuff />} />
              <Route path="syllabus" element={<Batch1Syllabus />} />
            </Route>

            {/* Student Batch 2 (Class 5-8) Dashboard Routes */}
            <Route
              path="/batch2"
              element={
                <ProtectedRoute allow={['student']}>
                  <Batch2Layout />
                </ProtectedRoute>
              }
            >
              <Route index element={<Navigate to="/batch2/home" replace />} />
              <Route path="home" element={<Batch2Home />} />
              <Route path="subjects" element={<Batch2Subjects />} />
              <Route path="activities" element={<Batch2Activities />} />
              <Route path="chat" element={<Batch2Chat />} />
              <Route path="exams" element={<Batch2Exams />} />
              <Route path="tasks" element={<Batch2Tasks />} />
              <Route path="notes" element={<Batch2Notes />} />
              <Route path="pyq" element={<Batch2Pyq />} />
              <Route path="daily-challenges" element={<Batch2DailyChallenges />} />
              <Route path="streak" element={<Batch2Streak />} />
              <Route path="badges" element={<Batch2Badges />} />
              <Route path="profile" element={<Batch2Profile />} />
              {/* PDF Simulator — re-enabled per user request (Aug 26 2026). */}
              <Route path="reader" element={<ReaderLibrary />} />
              <Route path="reader/subject/:subject" element={<ReaderSubjectChapters />} />
              <Route path="reader/:bookId" element={<ReaderBookPage />} />
              {/* Science labs for Classes 6-8: Biology only, each student's own
                  class (the drop has no Chemistry or Physics below Class 9, and
                  nothing at all for Class 5, which LabGate sends home). */}
              <Route path="labs" element={<LabGate><ScienceHub /></LabGate>} />
              <Route path="labs/biology" element={<LabGate subject="biology"><BioHub /></LabGate>} />
              <Route path="labs/biology/diagram-hub" element={<LabGate subject="biology"><BiologyModule /></LabGate>} />
              <Route path="labs/*" element={<Navigate to="/batch2/labs" replace />} />
              <Route path="simulations" element={<Suspense fallback={null}><SimulationsPage /></Suspense>} />
            </Route>

            {/* Student Batch 3 (Class 9-10) Dashboard Routes */}
            <Route
              path="/batch3"
              element={
                <ProtectedRoute allow={['student']}>
                  <Batch3Layout />
                </ProtectedRoute>
              }
            >
              <Route index element={<Navigate to="/batch3/home" replace />} />
              <Route path="home" element={<Batch3Home />} />
              <Route path="chat" element={<Batch3Chat />} />
              <Route path="exams" element={<Batch3Exams />} />
              <Route path="pyq" element={<Batch3Pyq />} />
              <Route path="profile" element={<Batch3Profile />} />
              {/* PDF Simulator — re-enabled per user request (Aug 26 2026). */}
              <Route path="reader" element={<ReaderLibrary />} />
              <Route path="reader/subject/:subject" element={<ReaderSubjectChapters />} />
              <Route path="reader/:bookId" element={<ReaderBookPage />} />

              {/* Class 9-10 science labs. Rendered inside this layout so the
                  dashboard sidebar/topbar stay put; Batch3Layout gives lab
                  routes a full-bleed, fixed-height content area. Each route
                  is gated to the student's own class (src/lib/labAccess.ts):
                  Motion, Friction and Sound are Class 9, Circuits and Light
                  Class 10, so a typed URL cannot open another class's lab. */}
              <Route path="labs" element={<LabGate><ScienceHub /></LabGate>} />
              {/* Biology */}
              <Route path="labs/biology" element={<LabGate subject="biology"><BioHub /></LabGate>} />
              <Route path="labs/biology/diagram-hub" element={<LabGate subject="biology"><BiologyModule /></LabGate>} />
              {/* Chemistry */}
              <Route path="labs/chemistry" element={<LabGate subject="chemistry"><ChemistryLab /></LabGate>} />
              <Route path="labs/chemistry/periodic-table" element={<LabGate subject="chemistry"><PeriodicTable /></LabGate>} />
              {/* Physics */}
              <Route path="labs/physics" element={<LabGate subject="physics"><PhysicsHub /></LabGate>} />
              <Route path="labs/physics/motion" element={<LabGate physicsTab="motion"><PhysicsLab /></LabGate>} />
              <Route path="labs/physics/friction" element={<LabGate physicsTab="friction"><FrictionSimulator /></LabGate>} />
              <Route path="labs/physics/sound" element={<LabGate physicsTab="sound"><SoundWaveTank /></LabGate>} />
              <Route path="labs/*" element={<Navigate to="/batch3/labs" replace />} />
              <Route path="simulations" element={<Suspense fallback={null}><SimulationsPage /></Suspense>} />
            </Route>

            {/* One chapter's simulations. Outside the portal layouts because they use the whole window. */}
            {(['batch2', 'batch3', 'teacher'] as const).map((portal) => (
              <Route
                key={portal}
                path={`/${portal}/simulations/:chapterKey/:simId?`}
                element={
                  <ProtectedRoute allow={[portal === 'teacher' ? 'teacher' : 'student']}>
                    <Suspense fallback={null}><ChapterStage /></Suspense>
                  </ProtectedRoute>
                }
              />
            ))}

            {/* Teacher Portal Routes */}
            <Route
              path="/teacher"
              element={
                <ProtectedRoute allow={['teacher']}>
                  <TeacherLayout />
                </ProtectedRoute>
              }
            >
              <Route index element={<Navigate to="/teacher/dashboard" replace />} />
              <Route path="dashboard" element={<TeacherDashboard />} />
              <Route path="live-session" element={<TeacherLiveSession />} />
              <Route path="timetable" element={<TeacherTimetable />} />
              <Route path="students" element={<TeacherStudents />} />
              <Route path="assign-tasks" element={<Navigate to="/teacher/dashboard" replace />} />
              <Route path="create-exam" element={<TeacherCreateExam />} />
              <Route path="exams/:examId/review" element={<TeacherExamReview />} />
              <Route path="reports" element={<Navigate to="/teacher/dashboard" replace />} />
              <Route path="question-bank" element={<Navigate to="/teacher/dashboard" replace />} />
              <Route path="tickets" element={<TeacherTickets />} />
              {/* PDF Simulator — the same reader students get. Teachers teach
                  from these books, so they read the classes they're assigned
                  to; scope is resolved server-side in simAccess.service.ts. */}
              <Route path="reader" element={<ReaderLibrary />} />
              <Route path="reader/subject/:subject" element={<ReaderSubjectChapters />} />
              <Route path="reader/:bookId" element={<ReaderBookPage />} />
              <Route path="chemistry-questions" element={<TeacherQuestionBuilder />} />
              {/* Science Labs: the same labs and class rules as students, for the
                  class picked in TeacherLayout (every class 6-10). */}
              <Route path="labs" element={<LabGate><ScienceHub /></LabGate>} />
              <Route path="labs/biology" element={<LabGate subject="biology"><BioHub /></LabGate>} />
              <Route path="labs/biology/diagram-hub" element={<LabGate subject="biology"><BiologyModule /></LabGate>} />
              <Route path="labs/chemistry" element={<LabGate subject="chemistry"><ChemistryLab /></LabGate>} />
              <Route path="labs/chemistry/periodic-table" element={<LabGate subject="chemistry"><PeriodicTable /></LabGate>} />
              <Route path="labs/physics" element={<LabGate subject="physics"><PhysicsHub /></LabGate>} />
              <Route path="labs/physics/motion" element={<LabGate physicsTab="motion"><PhysicsLab /></LabGate>} />
              <Route path="labs/physics/friction" element={<LabGate physicsTab="friction"><FrictionSimulator /></LabGate>} />
              <Route path="labs/physics/sound" element={<LabGate physicsTab="sound"><SoundWaveTank /></LabGate>} />
              <Route path="labs/*" element={<Navigate to="/teacher/labs" replace />} />
              <Route path="simulations" element={<Suspense fallback={null}><SimulationsPage /></Suspense>} />
            </Route>

            {/* School Admin Portal Routes */}
            <Route
              path="/school-admin"
              element={
                <ProtectedRoute allow={['school_admin']}>
                  <SchoolAdminLayout />
                </ProtectedRoute>
              }
            >
              <Route index element={<Navigate to="/school-admin/dashboard" replace />} />
              <Route path="dashboard" element={<SchoolAdminDashboard />} />
              <Route path="classes" element={<SchoolAdminClassesSections />} />
              <Route path="students" element={<SchoolAdminStudents />} />
              <Route path="teachers" element={<SchoolAdminTeachers />} />
              {/* Removed from nav — items #58/#65/#66/#67/#68. Routes blocked, not deleted. */}
              <Route path="lab-incharges" element={<Navigate to="/school-admin/dashboard" replace />} />
              <Route path="labs" element={<Navigate to="/school-admin/dashboard" replace />} />
              <Route path="feature-toggles" element={<Navigate to="/school-admin/dashboard" replace />} />
              <Route path="branding" element={<Navigate to="/school-admin/profile" replace />} />
              <Route path="principal-report" element={<Navigate to="/school-admin/dashboard" replace />} />
              <Route path="timetable" element={<SchoolAdminTimetable />} />
              <Route path="content" element={<SchoolAdminContentLibrary />} />
              {/* Restored (Aug 25 2026, user request) — see Layout.tsx comment. */}
              <Route path="promotion" element={<SchoolAdminPromotion />} />
              <Route path="tickets" element={<SchoolAdminTickets />} />
              <Route path="profile" element={<AccountSettings />} />
            </Route>

            {/* Super Admin Portal Routes */}
            <Route
              path="/super-admin"
              element={
                <ProtectedRoute allow={['super_admin']}>
                  <SuperAdminLayout />
                </ProtectedRoute>
              }
            >
              <Route index element={<Navigate to="/super-admin/overview" replace />} />
              <Route path="dashboard" element={<Navigate to="/super-admin/overview" replace />} />
              <Route path="overview" element={<SuperAdminOverview />} />
              <Route path="schools" element={<SuperAdminSchools />} />
              {/* Declared before :schoolId so "new" isn't captured as an id. */}
              <Route path="schools/new" element={<SuperAdminSchoolOnboarding />} />
              <Route path="schools/:schoolId" element={<SuperAdminSchoolDetail />} />
              {/* Removed from the nav and blocked as a direct URL too — a Super
                  Admin browsing student data cross-school was judged a real
                  privacy risk, not just clutter (UI feedback Aug 24 2026).
                  SuperAdminStudents.tsx is left unused rather than deleted. */}
              <Route path="students" element={<Navigate to="/super-admin/overview" replace />} />
              <Route path="content" element={<SuperAdminContentPortal />} />
              <Route path="sim-qa" element={<SuperAdminSimQa />} />
              <Route path="sim-qa/:templateId" element={<SuperAdminSimQa />} />
              <Route path="ai-console" element={<SuperAdminAiConsole />} />
              <Route path="tickets" element={<SuperAdminTickets />} />
              <Route path="support" element={<SuperAdminSupportLookup />} />
              <Route path="audit-log" element={<SuperAdminAuditLog />} />
              <Route path="profile" element={<AccountSettings />} />
            </Route>

            {/* Lab In-charge Portal Routes */}
            <Route
              path="/lab-incharge"
              element={
                <ProtectedRoute allow={['lab_incharge']}>
                  <LabInchargeLayout />
                </ProtectedRoute>
              }
            >
              <Route index element={<Navigate to="/lab-incharge/dashboard" replace />} />
              <Route path="dashboard" element={<LabInchargeDashboard />} />
              <Route path="students" element={<LabInchargeStudents />} />
              <Route path="teachers" element={<LabInchargeTeachers />} />
            </Route>

            {/* Unknown URL. Shows a real 404 rather than bouncing a signed-in
                user to the marketing page as if they'd been logged out. */}
            <Route path="*" element={<NotFound />} />
            </Routes>
          </Router>
        </AppProvider>
      </AuthProvider>
    </ErrorBoundary>
  );
}

export default App;
