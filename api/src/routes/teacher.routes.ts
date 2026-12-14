import { Router } from 'express';
import { requireAuth, requireRole } from '../middleware/auth.js';
import { requireFeature } from '../middleware/requireFeature.js';
import { rateLimit } from '../middleware/rateLimit.js';
import { craftCompoundController, freeReactController } from '../controllers/chemistryLab.controller.js';
import {
  listTeacherChemistryQuestionsController,
  replaceTeacherChemistryQuestionsController,
  deleteTeacherChemistryQuestionController,
  clearTeacherChemistryQuestionsController,
  previewClassChemistryQuestionsController,
} from '../controllers/chemistryQuestions.controller.js';
import {
  dashboardController,
  listStudentsController,
  studentDrillDownController,
  resetStudentCredentialByTeacherController,
  studentAccessLogController,
  atRiskController,
  mySectionsController,
} from '../controllers/teacher.controller.js';
import {
  startSessionController,
  endSessionController,
  activeSessionForTeacherController,
  participantsController,
  attendanceController,
  markAttendanceController,
} from '../controllers/liveSession.controller.js';
import { createAnnouncementController, deleteAnnouncementController } from '../controllers/announcement.controller.js';
import {
  teacherListController,
  teacherIdsController,
  teacherExportController,
} from '../controllers/studentDirectory.controller.js';
import { createTaskController, listTasksForTeacherController } from '../controllers/task.controller.js';
import { addToBankController, listBankController } from '../controllers/questionBank.controller.js';
import {
  createExamController,
  listExamsController,
  getExamController,
  duplicateExamController,
  addQuestionController,
  addQuestionsFromBankController,
  removeQuestionController,
  publishExamController,
  updateDraftExamController,
  deleteDraftExamController,
  setResultsReleasedController,
  closeExamController,
} from '../controllers/exam.controller.js';
import {
  listPendingReviewsController,
  listSubmissionsController,
  getSubmissionDetailController,
  finalizeAnswerScoreController,
  getMeritListController,
} from '../controllers/examReview.controller.js';
import {
  listGeneratableChaptersController,
  generateQuestionsController,
  saveGeneratedQuestionsController,
} from '../controllers/examGenerator.controller.js';
import { deleteFromBankController } from '../controllers/questionBank.controller.js';
import { recomputeLeaderboardController } from '../controllers/leaderboard.controller.js';
import {
  getClassPerformanceHeatmapController,
  getEnglishAssessmentReportController,
  getTaskCompletionMatrixController,
  getPtmReportController,
} from '../controllers/teacherReport.controller.js';
import {
  getMyTeacherTimetableController,
  createExceptionController,
  getMyTeacherOccurrencesController,
} from '../controllers/timetable.controller.js';
import { listLabsController } from '../controllers/lab.controller.js';
import {
  listBooksController,
  getPdfUrlController,
  getAnnotationsController,
  chatController,
  explainController,
  explainSelectionController,
  generateController,
  simBriefController,
  listNotesController as listSimNotesController,
  createNoteController as createSimNoteController,
  updateNoteController as updateSimNoteController,
  deleteNoteController as deleteSimNoteController,
} from '../controllers/sim.controller.js';

export const teacherRouter = Router();

teacherRouter.use(requireAuth, requireRole('teacher'));

/* Declared here rather than with the sim limiters at the bottom of this file:
   those sit *after* the routes that use them, which is only safe because they
   are referenced inside handlers rather than at registration time. This one is
   passed as middleware when the route is registered, so it must already be
   initialised — a const in the temporal dead zone would throw on import.
   Generous enough for a full class in one sitting, tight enough that a
   compromised teacher session cannot churn a whole school's credentials. */
const teacherResetLimiter = rateLimit({
  windowMs: 60 * 60_000,
  max: 60,
  keyFn: (req) => `teacher-cred-reset:${req.user!.id}`,
});

teacherRouter.get('/dashboard', dashboardController);
teacherRouter.get('/my-sections', mySectionsController);
// Paged roster for the directory table, scoped to this teacher's sections.
// Declared before /students/:id so "directory" isn't captured as an id.
teacherRouter.get('/students/directory', teacherListController);
teacherRouter.get('/students/directory/ids', teacherIdsController);
teacherRouter.get('/students/directory/export', teacherExportController);

teacherRouter.get('/students', listStudentsController);
teacherRouter.get('/students/:id', studentDrillDownController);
/* Class-teacher credential reset. Guarded in the service by
   class_sections.class_teacher_id, so teaching a section is not enough —
   only its designated class teacher can reset a login there. Audited under
   the teacher's own id via the shared resetStudentCredential. */
teacherRouter.get('/students/:id/access', studentAccessLogController);
teacherRouter.post('/students/:id/reset-credentials', teacherResetLimiter, resetStudentCredentialByTeacherController);
teacherRouter.get('/at-risk', atRiskController);
teacherRouter.get('/timetable', getMyTeacherTimetableController);
teacherRouter.get('/timetable/occurrences', getMyTeacherOccurrencesController);
teacherRouter.post('/timetable/:slotId/exceptions', createExceptionController);
teacherRouter.get('/labs', requireFeature('virtual_labs'), listLabsController);

// Chemistry lab Question Builder. Each teacher reads and writes only their
// own questions; students read them at /student/chemistry/questions.
teacherRouter.get('/chemistry-questions', requireFeature('virtual_labs'), listTeacherChemistryQuestionsController);
// Science Labs preview: what a chosen class's students see under Custom Questions.
teacherRouter.get('/chemistry-questions/preview', requireFeature('virtual_labs'), previewClassChemistryQuestionsController);
teacherRouter.put('/chemistry-questions', requireFeature('virtual_labs'), replaceTeacherChemistryQuestionsController);
teacherRouter.delete('/chemistry-questions', requireFeature('virtual_labs'), clearTeacherChemistryQuestionsController);
teacherRouter.delete('/chemistry-questions/:id', requireFeature('virtual_labs'), deleteTeacherChemistryQuestionController);
// The builder checks a new compound formula with the same AI call the
// student lab uses. Own limiter: this costs real AI time per call.
const teacherChemistryLimiter = rateLimit({ windowMs: 60 * 60_000, max: 60, keyFn: (req) => `teacher-chem:${req.user!.id}` });
teacherRouter.post('/chemistry/craft_compound', requireFeature('virtual_labs'), teacherChemistryLimiter, craftCompoundController);
// Teachers open the same Chemistry lab students do (Science Labs), whose free lab calls this.
teacherRouter.post('/chemistry/free_react', requireFeature('virtual_labs'), teacherChemistryLimiter, freeReactController);

teacherRouter.post('/sessions/start', startSessionController);
teacherRouter.post('/sessions/:id/end', endSessionController);
teacherRouter.get('/sessions/active', activeSessionForTeacherController);
teacherRouter.get('/sessions/:id/participants', participantsController);
// Attendance register for a lab period: the whole roster, present or not.
teacherRouter.get('/sessions/:id/attendance', attendanceController);
teacherRouter.post('/sessions/:id/attendance', markAttendanceController);

teacherRouter.post('/announcements', createAnnouncementController);
teacherRouter.delete('/announcements/:id', deleteAnnouncementController);

teacherRouter.post('/tasks', createTaskController);
teacherRouter.get('/tasks', listTasksForTeacherController);

teacherRouter.post('/question-bank', addToBankController);
teacherRouter.get('/question-bank', listBankController);
// A teacher may delete their own school's questions (never global EduAI ones).
teacherRouter.delete('/question-bank/:id', deleteFromBankController);

// ── AI question generation from uploaded books ────────────────
// Generation never persists; the teacher reviews and then POSTs /save.
teacherRouter.get('/exam-generator/chapters', requireFeature('ai_exam_generator'), listGeneratableChaptersController);
teacherRouter.post('/exam-generator/generate', requireFeature('ai_exam_generator'), generateQuestionsController);
teacherRouter.post('/exam-generator/save', requireFeature('ai_exam_generator'), saveGeneratedQuestionsController);

// Exams with subjective answers still awaiting this teacher's sign-off.
teacherRouter.get('/pending-reviews', listPendingReviewsController);

teacherRouter.post('/exams', createExamController);
teacherRouter.get('/exams', listExamsController);
teacherRouter.get('/exams/:id', getExamController);
teacherRouter.patch('/exams/:id', updateDraftExamController);
teacherRouter.delete('/exams/:id', deleteDraftExamController);
teacherRouter.post('/exams/:id/results-released', setResultsReleasedController);
teacherRouter.post('/exams/:id/questions', addQuestionController);
teacherRouter.post('/exams/:id/questions/from-bank', addQuestionsFromBankController);
teacherRouter.delete('/exams/:examId/questions/:questionId', removeQuestionController);
teacherRouter.post('/exams/:id/publish', publishExamController);
teacherRouter.post('/exams/:id/close', closeExamController);
teacherRouter.post('/exams/:id/duplicate', duplicateExamController);

teacherRouter.get('/exams/:examId/submissions', listSubmissionsController);
teacherRouter.get('/exams/:examId/submissions/:submissionId', getSubmissionDetailController);
teacherRouter.put('/exams/:examId/answers/:answerId/score', finalizeAnswerScoreController);
teacherRouter.get('/exams/:examId/merit-list', getMeritListController);

teacherRouter.post('/leaderboard/recompute', requireFeature('leaderboard'), recomputeLeaderboardController);

teacherRouter.get('/reports/performance', requireFeature('reports_analytics'), getClassPerformanceHeatmapController);
teacherRouter.get('/reports/english', requireFeature('reports_analytics'), getEnglishAssessmentReportController);
teacherRouter.get('/reports/tasks', requireFeature('reports_analytics'), getTaskCompletionMatrixController);
teacherRouter.get('/reports/ptm', requireFeature('reports_analytics'), getPtmReportController);


// ─── PDF Simulator ──────────────────────────────────────────
// Same reader students get, mounted for teachers so staff can open the
// simulated textbook they are teaching from. Book scope is resolved
// server-side in simAccess.service.ts: a teacher reads the classes they
// are actually assigned to teach, never a client-supplied class.
//
// Own rate-limit keys, not shared with the student router: a teacher
// demonstrating to a class runs through explains far faster than one
// student working alone, and must not be throttled on a budget sized for
// individual study.
const teacherSimChatLimiter = rateLimit({ windowMs: 60 * 60_000, max: 120, keyFn: (req) => `teacher-sim-chat:${req.user!.id}` });
const teacherSimExplainLimiter = rateLimit({ windowMs: 60 * 60_000, max: 120, keyFn: (req) => `teacher-sim-explain:${req.user!.id}` });
const teacherSimGenerateLimiter = rateLimit({ windowMs: 60 * 60_000, max: 40, keyFn: (req) => `teacher-sim-generate:${req.user!.id}` });

teacherRouter.get('/sim/books', requireFeature('pdf_simulator'), listBooksController);
teacherRouter.get('/sim/books/:jobId/pdf-url', requireFeature('pdf_simulator'), getPdfUrlController);
teacherRouter.get('/sim/books/:jobId/annotations', requireFeature('pdf_simulator'), getAnnotationsController);
teacherRouter.post('/sim/chat', requireFeature('pdf_simulator'), teacherSimChatLimiter, chatController);
teacherRouter.post('/sim/explain', requireFeature('pdf_simulator'), teacherSimExplainLimiter, explainController);
teacherRouter.post('/sim/explain-selection', requireFeature('pdf_simulator'), teacherSimExplainLimiter, explainSelectionController);
teacherRouter.post('/sim/generate', requireFeature('pdf_simulator'), teacherSimGenerateLimiter, generateController);
teacherRouter.post('/sim/sim-brief', requireFeature('pdf_simulator'), simBriefController);

teacherRouter.get('/sim/notes/:jobId', requireFeature('pdf_simulator'), listSimNotesController);
teacherRouter.post('/sim/notes', requireFeature('pdf_simulator'), createSimNoteController);
teacherRouter.patch('/sim/notes/:noteId', requireFeature('pdf_simulator'), updateSimNoteController);
teacherRouter.delete('/sim/notes/:noteId', requireFeature('pdf_simulator'), deleteSimNoteController);
