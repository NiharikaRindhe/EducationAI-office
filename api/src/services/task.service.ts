import { supabaseAdmin } from '../lib/supabase.js';
import { ApiError } from '../lib/errors.js';
import { addXp, logStreakActivity } from './gamification.service.js';
import { getTeachingScope } from './teacher.service.js';
import type { CreateTaskInput } from '../schemas/task.schema.js';

const STATUS_ORDER = ['not_started', 'in_progress', 'in_review', 'completed'] as const;
type Status = (typeof STATUS_ORDER)[number];

async function resolveStudentIds(
  teacherId: string,
  schoolId: string,
  assignTo: CreateTaskInput['assignTo'],
): Promise<string[]> {
  if (assignTo.mode === 'students') {
    // SECURITY: these ids arrive from the client. Returned unvalidated, a
    // crafted request could assign a task to any student in ANY school.
    // Same rule the 'sections' mode enforces: the student must sit in a
    // section this teacher actually teaches.
    const scope = await getTeachingScope(teacherId, schoolId);
    if (scope.sections.length === 0) {
      throw new ApiError('FORBIDDEN', 'You have no assigned sections to assign tasks to');
    }

    const pairs = scope.sections
      .map((s) => `and(class_num.eq.${s.classNum},section.eq.${String(s.section).replace(/[^A-Za-z0-9]/g, '')})`)
      .join(',');

    const { data: allowed, error } = await supabaseAdmin
      .from('user_profiles')
      .select('id, student_profiles!inner(class_num, section)')
      .eq('school_id', schoolId)
      .eq('role', 'student')
      .or(pairs, { referencedTable: 'student_profiles' });
    if (error) throw new ApiError('INTERNAL_ERROR', 'Failed to resolve teaching scope', error.message);

    const allowedIds = new Set((allowed ?? []).map((r) => r.id as string));
    const rejected = assignTo.studentIds.filter((id) => !allowedIds.has(id));
    if (rejected.length > 0) {
      throw new ApiError(
        'FORBIDDEN',
        `You can only assign tasks to students you teach (${rejected.length} of ${assignTo.studentIds.length} selected are outside your sections)`,
      );
    }
    return assignTo.studentIds;
  }

  let query = supabaseAdmin
    .from('user_profiles')
    .select('id, student_profiles!inner(class_num, section, batch_id)')
    .eq('school_id', schoolId)
    .eq('role', 'student');

  if (assignTo.mode === 'class') {
    query = query.eq('student_profiles.class_num', assignTo.classNum).eq('student_profiles.section', assignTo.section);
  } else if (assignTo.mode === 'sections') {
    const { data: sections, error } = await supabaseAdmin
      .from('class_sections')
      .select('id, class_num, section_label')
      .in('id', assignTo.sectionIds)
      .eq('school_id', schoolId);
    if (error) throw new ApiError('INTERNAL_ERROR', 'Failed to resolve sections', error.message);
    if (!sections || sections.length !== assignTo.sectionIds.length) {
      throw new ApiError('VALIDATION_ERROR', 'One or more sections do not exist in this school');
    }
    const pairs = sections
      .map((s) => `and(class_num.eq.${s.class_num},section.eq.${String(s.section_label).replace(/[^A-Za-z0-9]/g, '')})`)
      .join(',');
    query = query.or(pairs, { referencedTable: 'student_profiles' });
  } else {
    query = query.eq('student_profiles.batch_id', assignTo.batchId);
  }

  const { data, error } = await query;
  if (error) throw new ApiError('INTERNAL_ERROR', 'Failed to resolve students for assignment', error.message);
  return (data ?? []).map((r) => r.id);
}

export async function createAndAssignTask(teacherId: string, schoolId: string, input: CreateTaskInput) {
  // Same scoping rule as everywhere else in the service-role layer: a
  // teacher may only target sections they actually teach.
  if (input.assignTo.mode === 'sections') {
    const scope = await getTeachingScope(teacherId, schoolId);
    const allowed = new Set(scope.sections.map((s) => s.classSectionId));
    if (input.assignTo.sectionIds.some((id) => !allowed.has(id))) {
      throw new ApiError('FORBIDDEN', 'You can only assign tasks to sections you teach');
    }
  }

  const studentIds = await resolveStudentIds(teacherId, schoolId, input.assignTo);
  if (studentIds.length === 0) throw new ApiError('VALIDATION_ERROR', 'No students matched the assignment target');

  const batchId = input.assignTo.mode === 'batch' ? input.assignTo.batchId : null;

  const { data: task, error: taskError } = await supabaseAdmin
    .from('tasks')
    .insert({
      school_id: schoolId,
      created_by: teacherId,
      title: input.title,
      subject: input.subject,
      task_type: input.taskType,
      instructions: input.instructions ?? null,
      xp_reward: input.xpReward,
      due_date: input.dueDate ?? null,
      batch_id: batchId,
    })
    .select()
    .single();

  if (taskError) throw new ApiError('INTERNAL_ERROR', 'Failed to create task', taskError.message);

  const assignments = studentIds.map((studentId) => ({ task_id: task.id, student_id: studentId }));
  const { error: assignError } = await supabaseAdmin.from('task_assignments').insert(assignments);
  if (assignError) throw new ApiError('INTERNAL_ERROR', 'Failed to assign task', assignError.message);

  return { task, assignedCount: studentIds.length };
}

export async function listTasksForTeacher(teacherId: string) {
  const { data, error } = await supabaseAdmin
    .from('tasks')
    .select('id, title, subject, task_type, xp_reward, due_date, batch_id, created_at, task_assignments(status)')
    .eq('created_by', teacherId)
    .order('created_at', { ascending: false });

  if (error) throw new ApiError('INTERNAL_ERROR', 'Failed to list tasks', error.message);

  return (data ?? []).map((t) => {
    const assignments = t.task_assignments as { status: Status }[];
    return {
      ...t,
      task_assignments: undefined,
      totalAssigned: assignments.length,
      completed: assignments.filter((a) => a.status === 'completed').length,
    };
  });
}

export async function listTasksForStudent(studentId: string, filters: { status?: Status } = {}) {
  let query = supabaseAdmin
    .from('task_assignments')
    .select('id, status, xp_awarded, completed_at, tasks(id, title, subject, task_type, instructions, xp_reward, due_date)')
    .eq('student_id', studentId);

  if (filters.status) query = query.eq('status', filters.status);

  const { data, error } = await query;
  if (error) throw new ApiError('INTERNAL_ERROR', 'Failed to list tasks', error.message);
  return data;
}

/** Cycles Not Started -> In Progress -> In Review -> Completed, or jumps straight to an explicit status. XP fires exactly once, on the transition into 'completed'. */
export async function cycleTaskStatus(studentId: string, taskAssignmentId: string, explicitStatus?: Status) {
  const { data: assignment, error } = await supabaseAdmin
    .from('task_assignments')
    .select('id, status, xp_awarded, tasks(xp_reward)')
    .eq('id', taskAssignmentId)
    .eq('student_id', studentId)
    .single();

  if (error || !assignment) throw new ApiError('NOT_FOUND', 'Task assignment not found');

  const currentIndex = STATUS_ORDER.indexOf(assignment.status as Status);
  const nextStatus = explicitStatus ?? STATUS_ORDER[(currentIndex + 1) % STATUS_ORDER.length];

  const becomingComplete = nextStatus === 'completed' && assignment.status !== 'completed';
  const task = Array.isArray(assignment.tasks) ? assignment.tasks[0] : assignment.tasks;
  // Once per task. Un-ticking and re-ticking a finished task used to pay out
  // again every time; xp_awarded stays on the row as the record that it did.
  const xpReward = becomingComplete && assignment.xp_awarded === 0 ? (task?.xp_reward ?? 0) : 0;

  const { data: updated, error: updateError } = await supabaseAdmin
    .from('task_assignments')
    .update({
      status: nextStatus,
      xp_awarded: assignment.xp_awarded + xpReward,
      completed_at: nextStatus === 'completed' ? new Date().toISOString() : null,
    })
    .eq('id', taskAssignmentId)
    // Only from the state read above, so a double click cannot be paid twice.
    .eq('status', assignment.status)
    .select()
    .maybeSingle();

  if (updateError) throw new ApiError('INTERNAL_ERROR', 'Failed to update task status', updateError.message);
  if (!updated) {
    const { data: latest } = await supabaseAdmin.from('task_assignments').select().eq('id', taskAssignmentId).single();
    return { assignment: latest, newBadges: [] };
  }

  let newBadges: { id: string; name: string; icon: string | null }[] = [];
  if (becomingComplete && xpReward > 0) {
    const result = await addXp(studentId, xpReward);
    newBadges = result.newBadges;
    await logStreakActivity(studentId, xpReward);
  }

  return { assignment: updated, newBadges };
}
