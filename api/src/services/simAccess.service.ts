// api/src/services/simAccess.service.ts
//
// The single access-control gate every student-facing sim endpoint goes
// through: which book, whose class, whose school. Centralised here rather
// than repeated per-route so the trust boundary is asserted once — the
// same reasoning chat.service.ts documents for RAG retrieval: "the
// session's class is ALWAYS the student's own class from their profile —
// never the client-supplied value."
//
// A book is reachable by a student only once its RAG index is ready
// (status='done') AND its simulations are ready (sim_status='ready') — the
// student-facing book list (listReadableBooks) only ever offers sim-ready
// books, so this is consistent rather than an extra restriction layered on
// top of what the UI already implies.

import { browserUrl, supabaseAdmin } from '../lib/supabase.js';
import { ApiError } from '../lib/errors.js';
import { NCERT_BUCKET } from './superAdminContent.service.js';
import { writeAuditLog } from './auditLog.service.js';

import type { SimSpec } from '../lib/simShared/index.js';
import type { Role } from '../types/index.js';

const SIGNED_URL_TTL_SECONDS = 15 * 60;

/** Whoever is reading a book — a student in one class, or a teacher who
 *  may read every class they actually teach. Carries the role because the
 *  class check below is the only thing that differs between them. */
export interface ReaderIdentity {
  id: string;
  schoolId: string | null;
  role: Role;
}

/** @deprecated Kept so existing call sites keep compiling; use ReaderIdentity. */
export type StudentIdentity = ReaderIdentity;

export interface ReadableBook {
  id: string;
  classNum: number;
  subject: string;
  bookTitle: string;
  schoolId: string | null;
  storagePath: string | null;
}

/** The PDF Simulator is a Classes 5-10 feature: App.tsx mounts the reader
 *  under /batch2 (5-8) and /batch3 (9-10) only, and there is deliberately no
 *  reader route for Classes 1-4. */
const SIM_CLASS_NUMS = [5, 6, 7, 8, 9, 10];

/**
 * Which classes this reader may open a book from.
 *
 * A student gets exactly their own class — never a client-supplied value,
 * same rule chat.service.ts documents for RAG retrieval.
 *
 * A teacher gets the whole Classes 5-10 range rather than only the classes
 * they are timetabled for. Teaching scope is the wrong boundary for this
 * material: a teacher preparing a lesson routinely reads the year above and
 * below to pitch it, covers a colleague's period, or moves classes
 * mid-year — and being shown an empty library because their assignments
 * haven't been entered yet reads as the feature being broken. The content
 * is the school's own published NCERT library, identical to what its
 * students already open, so there is nothing here a teacher at that school
 * should be walled off from. School scope still applies below, and that is
 * the boundary that actually matters.
 */
async function readableClassNums(reader: ReaderIdentity): Promise<number[]> {
  if (reader.role === 'teacher') {
    return SIM_CLASS_NUMS;
  }

  const { data, error } = await supabaseAdmin
    .from('student_profiles')
    .select('class_num')
    .eq('user_id', reader.id)
    .single();
  if (error || !data) throw new ApiError('NOT_FOUND', 'Student profile not found');
  return [data.class_num as number];
}

/** Every check a student's book access must pass. Returns NOT_FOUND (never
 *  FORBIDDEN) on any failure — matching requireJobOwnedBySchool's own
 *  reasoning: a wrong-class or wrong-school request must never confirm
 *  that a book with this id exists at all. */
export async function requireReadableBook(jobId: string, student: ReaderIdentity): Promise<ReadableBook> {
  const classNums = await readableClassNums(student);

  const { data: job, error } = await supabaseAdmin
    .from('ncert_ingestion_jobs')
    .select('id, class_num, subject, book_title, school_id, storage_path, status, sim_status')
    .eq('id', jobId)
    .maybeSingle();
  if (error) throw new ApiError('INTERNAL_ERROR', 'Failed to load book', error.message);

  const notFound = () => new ApiError('NOT_FOUND', 'Book not found');
  if (!job) throw notFound();
  if (!classNums.includes(job.class_num as number)) throw notFound();
  if (job.school_id && job.school_id !== student.schoolId) throw notFound();
  if (job.status !== 'done' || job.sim_status !== 'ready') throw notFound();

  return {
    id: job.id,
    classNum: job.class_num,
    subject: job.subject,
    bookTitle: job.book_title,
    schoolId: job.school_id,
    storagePath: job.storage_path,
  };
}

export interface ReadableBookSummary {
  id: string;
  classNum: number;
  subject: string;
  bookTitle: string;
  pagesSimulated: number;
}

/** Every sim-ready book this student's class can read — platform-wide
 *  (school_id IS NULL) union their own school's uploads. Matches the
 *  `school_id.is.null,school_id.eq.<schoolId>` idiom already used by
 *  examGenerator.service.ts's chapter/chunk lookups. */
export async function listReadableBooks(student: ReaderIdentity): Promise<ReadableBookSummary[]> {
  const classNums = await readableClassNums(student);
  if (classNums.length === 0) return [];

  let query = supabaseAdmin
    .from('ncert_ingestion_jobs')
    .select('id, class_num, subject, book_title, sim_pages_done')
    .in('class_num', classNums)
    .eq('status', 'done')
    .eq('sim_status', 'ready');
  query = student.schoolId
    ? query.or(`school_id.is.null,school_id.eq.${student.schoolId}`)
    : query.is('school_id', null);

  const { data, error } = await query.order('subject').order('book_title');
  if (error) throw new ApiError('INTERNAL_ERROR', 'Failed to list books', error.message);

  return (data ?? []).map((row) => ({
    id: row.id as string,
    classNum: row.class_num as number,
    subject: row.subject as string,
    bookTitle: row.book_title as string,
    pagesSimulated: (row.sim_pages_done as number) ?? 0,
  }));
}

/** A short-lived signed URL so react-pdf can stream the PDF directly from
 *  Storage — a 40MB textbook never passes through this API process. The
 *  cost of the short window is that the URL is shareable for that long;
 *  accepted for a book any student in the class can already open. */
export async function getSignedPdfUrl(jobId: string, student: StudentIdentity): Promise<{ url: string; expiresAt: string }> {
  const book = await requireReadableBook(jobId, student);
  if (!book.storagePath) throw new ApiError('NOT_FOUND', 'This book has no stored PDF');

  const { data, error } = await supabaseAdmin.storage
    .from(NCERT_BUCKET)
    .createSignedUrl(book.storagePath, SIGNED_URL_TTL_SECONDS);
  if (error || !data) throw new ApiError('INTERNAL_ERROR', 'Failed to create a download link', error?.message);

  await writeAuditLog({
    schoolId: student.schoolId,
    actorId: student.id,
    action: 'sim.pdf_url_issued',
    entity: 'ncert_ingestion_job',
    entityId: jobId,
  });

  return { url: browserUrl(data.signedUrl), expiresAt: new Date(Date.now() + SIGNED_URL_TTL_SECONDS * 1000).toISOString() };
}

export interface AnnotationSummary {
  id: string;
  pageNumber: number;
  quote: string;
  spec: SimSpec;
  specVersion: string;
}

/** Raw annotation specs (templateId + params, no stage) for a book, or one
 *  page of it. The browser binds templateId/params to a live stage itself
 *  via bindTemplate() from @sim/shared — matching upstream's read path,
 *  where ingest stores template metadata only and the client's shared
 *  package does the solving at render time. */
export async function getAnnotations(jobId: string, student: StudentIdentity, page?: number): Promise<AnnotationSummary[]> {
  await requireReadableBook(jobId, student);

  let query = supabaseAdmin
    .from('sim_annotations')
    .select('id, page_number, quote, spec, spec_version')
    .eq('job_id', jobId);
  if (page !== undefined) query = query.eq('page_number', page);

  const { data, error } = await query.order('page_number');
  if (error) throw new ApiError('INTERNAL_ERROR', 'Failed to load annotations', error.message);

  // Bulk classification (simClassify.service.ts) is instructed to say
  // isSimulatable:false rather than invent a stage when nothing in the
  // template catalog fits a page — but it still writes a row so the page
  // isn't reclassified every run. That row has neither templateId nor a
  // stage, so it's not launchable; showing it as a "Launch" card was a
  // guaranteed dead end (UI feedback Aug 27 2026). Filtered out here so
  // every caller (book counts, per-page badge, the drawer list) agrees.
  return (data ?? [])
    .filter((row) => {
      const spec = row.spec as SimSpec & { stage?: unknown };
      return Boolean(spec.templateId) || Boolean(spec.stage);
    })
    .map((row) => ({
      id: row.id as string,
      pageNumber: row.page_number as number,
      quote: row.quote as string,
      spec: row.spec as SimSpec,
      specVersion: row.spec_version as string,
    }));
}

/** One annotation, scoped to a readable book — the /explain endpoint's
 *  input. The client sends an annotationId it already legitimately holds
 *  (from a prior getAnnotations call), not a free-form spec, so the
 *  explanation is always grounded in what this server actually classified. */
export async function getAnnotationById(jobId: string, annotationId: string, student: StudentIdentity): Promise<AnnotationSummary> {
  await requireReadableBook(jobId, student);
  const { data, error } = await supabaseAdmin
    .from('sim_annotations')
    .select('id, page_number, quote, spec, spec_version')
    .eq('id', annotationId)
    .eq('job_id', jobId)
    .maybeSingle();
  if (error) throw new ApiError('INTERNAL_ERROR', 'Failed to load simulation', error.message);
  if (!data) throw new ApiError('NOT_FOUND', 'Simulation not found');
  return {
    id: data.id as string,
    pageNumber: data.page_number as number,
    quote: data.quote as string,
    spec: data.spec as SimSpec,
    specVersion: data.spec_version as string,
  };
}

/** Overwrites an existing annotation's spec — the /generate endpoint's
 *  "re-animate this sim with a custom prompt" path. Scoped to job_id so a
 *  student can only ever touch an annotation on a book they can read. */
export async function updateAnnotationSpec(
  jobId: string,
  annotationId: string,
  student: StudentIdentity,
  spec: SimSpec,
  quote: string,
): Promise<AnnotationSummary> {
  await requireReadableBook(jobId, student);
  const { data, error } = await supabaseAdmin
    .from('sim_annotations')
    .update({ spec, quote, spec_version: spec.version || '2.0' })
    .eq('id', annotationId)
    .eq('job_id', jobId)
    .select('id, page_number, quote, spec, spec_version')
    .maybeSingle();
  if (error) throw new ApiError('INTERNAL_ERROR', 'Failed to save the regenerated simulation', error.message);
  if (!data) throw new ApiError('NOT_FOUND', 'Simulation not found');
  return {
    id: data.id as string,
    pageNumber: data.page_number as number,
    quote: data.quote as string,
    spec: data.spec as SimSpec,
    specVersion: data.spec_version as string,
  };
}

/** Server-side grounding text for chat / highlight-explain — the client
 *  sends a page number, never page text (see the module header comment). */
export async function getPageText(jobId: string, student: StudentIdentity, pageNumber: number): Promise<string> {
  await requireReadableBook(jobId, student);

  const { data, error } = await supabaseAdmin
    .from('sim_pages')
    .select('text')
    .eq('job_id', jobId)
    .eq('page_number', pageNumber)
    .maybeSingle();
  if (error) throw new ApiError('INTERNAL_ERROR', 'Failed to load page text', error.message);
  return (data?.text as string | undefined) ?? '';
}

/** Other chapters / mapped simulations across this book, for the chat
 *  system prompt's "other topics you may mention" list — mirrors upstream's
 *  attachBookSyllabus. Capped at 60 annotation rows: topicsFromSpecs itself
 *  dedupes and caps at 24 topics, this just bounds the read. */
export async function listBookTopics(jobId: string, student: StudentIdentity): Promise<SimSpec[]> {
  await requireReadableBook(jobId, student);
  const { data, error } = await supabaseAdmin
    .from('sim_annotations')
    .select('spec')
    .eq('job_id', jobId)
    .limit(60);
  if (error) throw new ApiError('INTERNAL_ERROR', 'Failed to load book topics', error.message);
  return (data ?? []).map((row) => row.spec as SimSpec);
}
