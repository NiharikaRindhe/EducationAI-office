import { supabaseAdmin } from '../lib/supabase.js';
import { ApiError } from '../lib/errors.js';
import { LAB_CLASS_NUMS, type ChemistryQuestionInput } from '../schemas/chemistryQuestions.schema.js';

// ─────────────────────────────────────────────────────────────
//  CHEMISTRY LAB CUSTOM QUESTIONS
//
//  Teachers write questions in the lab's Question Builder; students of the
//  same school get the ones marked for their class, after the lab's built-in
//  set. Each teacher manages only their own questions. Students see every
//  teacher's questions for their class.
// ─────────────────────────────────────────────────────────────

type Row = {
  client_id: string;
  class_nums: number[];
  question: Record<string, unknown>;
};

/** Back to the builder's shape: its own id and the classes it is shown to. */
function toQuestion(row: Row) {
  return { ...row.question, id: row.client_id, classNums: row.class_nums, isCustom: true };
}

function uniqueClasses(nums: number[] | undefined): number[] {
  const allowed = LAB_CLASS_NUMS as readonly number[];
  const picked = [...new Set(nums ?? [])].filter((n) => allowed.includes(n)).sort((a, b) => a - b);
  return picked.length > 0 ? picked : [...allowed];
}

/** The calling teacher's own questions, in the order they arranged them. */
export async function listTeacherQuestions(teacherId: string, schoolId: string) {
  const { data, error } = await supabaseAdmin
    .from('chemistry_lab_questions')
    .select('client_id, class_nums, question')
    .eq('school_id', schoolId)
    .eq('created_by', teacherId)
    .order('position', { ascending: true });
  if (error) throw new ApiError('INTERNAL_ERROR', 'Failed to load chemistry questions', error.message);
  return (data as Row[]).map(toQuestion);
}

/**
 * Make the teacher's saved set exactly `questions`. The builder always saves
 * its whole list, so a question missing from it was removed in the builder.
 * Only the caller's own rows are touched.
 */
export async function replaceTeacherQuestions(
  teacherId: string,
  schoolId: string,
  questions: ChemistryQuestionInput[],
) {
  const ids = questions.map((q) => q.id);
  if (new Set(ids).size !== ids.length) {
    throw new ApiError('VALIDATION_ERROR', 'Two questions share the same id. Reload the builder and save again.');
  }

  const now = new Date().toISOString();
  const rows = questions.map((q, position) => {
    const { id, classNums, ...rest } = q;
    return {
      school_id: schoolId,
      created_by: teacherId,
      client_id: id,
      class_nums: uniqueClasses(classNums),
      question: rest,
      position,
      updated_at: now,
    };
  });

  if (rows.length > 0) {
    const { error } = await supabaseAdmin
      .from('chemistry_lab_questions')
      .upsert(rows, { onConflict: 'created_by,client_id' });
    if (error) throw new ApiError('INTERNAL_ERROR', 'Failed to save chemistry questions', error.message);
  }

  // Remove the teacher's questions that are no longer in the list. Read then
  // delete by row id, rather than a NOT IN filter built from client-supplied
  // ids, so no id can ever be interpreted as filter syntax.
  const { data: existing, error: readError } = await supabaseAdmin
    .from('chemistry_lab_questions')
    .select('id, client_id')
    .eq('school_id', schoolId)
    .eq('created_by', teacherId);
  if (readError) throw new ApiError('INTERNAL_ERROR', 'Failed to save chemistry questions', readError.message);
  const keep = new Set(ids);
  const staleIds = (existing ?? []).filter((r) => !keep.has(r.client_id as string)).map((r) => r.id as string);
  if (staleIds.length > 0) {
    const { error: delError } = await supabaseAdmin.from('chemistry_lab_questions').delete().in('id', staleIds);
    if (delError) throw new ApiError('INTERNAL_ERROR', 'Failed to remove deleted questions', delError.message);
  }

  return { saved: rows.length, removed: staleIds.length };
}

/** Delete one of the caller's questions. An unknown id is a no-op. */
export async function deleteTeacherQuestion(teacherId: string, schoolId: string, clientId: string) {
  const { error } = await supabaseAdmin
    .from('chemistry_lab_questions')
    .delete()
    .eq('school_id', schoolId)
    .eq('created_by', teacherId)
    .eq('client_id', clientId);
  if (error) throw new ApiError('INTERNAL_ERROR', 'Failed to delete the question', error.message);
}

/** Delete all of the caller's questions. Other teachers' questions stay. */
export async function clearTeacherQuestions(teacherId: string, schoolId: string) {
  const { error } = await supabaseAdmin
    .from('chemistry_lab_questions')
    .delete()
    .eq('school_id', schoolId)
    .eq('created_by', teacherId);
  if (error) throw new ApiError('INTERNAL_ERROR', 'Failed to clear questions', error.message);
}

/** Every teacher's questions for the student's own class, in their school. */
export async function listStudentQuestions(studentId: string, schoolId: string) {
  const { data: profile, error: profileError } = await supabaseAdmin
    .from('student_profiles')
    .select('class_num')
    .eq('user_id', studentId)
    .maybeSingle();
  if (profileError) throw new ApiError('INTERNAL_ERROR', 'Failed to read student profile', profileError.message);
  const classNum = profile?.class_num as number | undefined;
  if (!classNum) return [];
  return listSchoolQuestionsForClass(schoolId, classNum);
}

/**
 * Every teacher's questions for one class in a school: what that class's
 * students get in their lab. Also used by the Teacher portal's lab preview.
 */
export async function listSchoolQuestionsForClass(schoolId: string, classNum: number) {
  if (!(LAB_CLASS_NUMS as readonly number[]).includes(classNum)) return [];

  const { data, error } = await supabaseAdmin
    .from('chemistry_lab_questions')
    .select('client_id, class_nums, question')
    .eq('school_id', schoolId)
    .contains('class_nums', [classNum])
    .order('created_at', { ascending: true })
    .order('position', { ascending: true });
  if (error) throw new ApiError('INTERNAL_ERROR', 'Failed to load chemistry questions', error.message);
  return (data as Row[]).map(toQuestion);
}
