import { z } from 'zod';

const questionTypeEnum = z.enum(['mcq', 'true_false', 'short_answer', 'long_answer', 'fill_blank']);

export const createExamSchema = z.object({
  title: z.string().min(2),
  subject: z.string().min(1),
  classNum: z.number().int().min(1).max(10),
  durationMin: z.number().int().min(5).max(240).default(30),
  startsAt: z.string().datetime().optional(),
  endsAt: z.string().datetime().optional(),
});

const optionSchema = z.object({ id: z.string(), text: z.string(), isCorrect: z.boolean() });

export const addQuestionSchema = z.object({
  type: questionTypeEnum,
  text: z.string().min(2),
  options: z.array(optionSchema).optional(),
  correctAnswer: z.string().optional(),
  marks: z.number().int().min(1).max(20).default(1),
  rubric: z.string().optional(),
  aiScoring: z.boolean().default(true),
}).superRefine((q, ctx) => {
  // These types are marked by the computer. Saved without a key, every student
  // who answers is marked wrong, and nobody finds out until results are out.
  if (q.type === 'mcq' && (q.options ?? []).filter((o) => o.isCorrect).length !== 1) {
    ctx.addIssue({ code: 'custom', path: ['options'], message: 'Mark exactly one option as correct.' });
  }
  if (q.type === 'true_false' && !/^(true|false)$/i.test(q.correctAnswer?.trim() ?? '')) {
    ctx.addIssue({ code: 'custom', path: ['correctAnswer'], message: 'Choose True or False as the correct answer.' });
  }
  if (q.type === 'fill_blank' && !q.correctAnswer?.trim()) {
    ctx.addIssue({ code: 'custom', path: ['correctAnswer'], message: 'Write the correct answer for the blank.' });
  }
});

export const addFromBankSchema = z.object({
  bankIds: z.array(z.string().uuid()).min(1),
});

export const publishExamSchema = z.object({
  assignTo: z.discriminatedUnion('mode', [
    z.object({ mode: z.literal('students'), studentIds: z.array(z.string().uuid()).min(1) }),
    z.object({ mode: z.literal('class'), classNum: z.number().int().min(1).max(10), section: z.string().min(1) }),
    // One exam, many sections, each with its OWN open/close window —
    // 7-A sits it Monday, 7-B Wednesday. Windows are optional (always-open).
    z.object({
      mode: z.literal('sections'),
      sections: z
        .array(
          z.object({
            sectionId: z.string().uuid(),
            startsAt: z.string().datetime().optional(),
            endsAt: z.string().datetime().optional(),
          }),
        )
        .min(1),
    }),
    z.object({ mode: z.literal('batch'), batchId: z.number().int().min(1).max(3) }),
  ]),
  randomizeQuestions: z.boolean().default(true),
  shuffleOptions: z.boolean().default(true),
  autoSubmitOnSwitch: z.boolean().default(true),
  switchLimit: z.number().int().min(1).max(10).default(3),
});

export const saveAnswerSchema = z.object({
  questionId: z.string().uuid(),
  studentAnswer: z.string().optional(),
  selectedOptionId: z.string().optional(),
});

export const proctorEventSchema = z.object({
  examSubmissionId: z.string().uuid(),
  eventType: z.enum(['tab_switch', 'fullscreen_exit']),
});

export const finalizeScoreSchema = z.object({
  finalScore: z.number().min(0),
  teacherNote: z.string().optional(),
});

export const addQuestionBankSchema = z.object({
  classNum: z.number().int().min(1).max(10),
  subject: z.string().min(1),
  chapterNum: z.number().int().optional(),
  type: questionTypeEnum,
  difficulty: z.enum(['easy', 'medium', 'hard']).default('medium'),
  text: z.string().min(2),
  options: z.array(optionSchema).optional(),
  correctAnswer: z.string().optional(),
  rubric: z.string().optional(),
  marks: z.number().int().min(1).max(20).default(1),
  isPyq: z.boolean().default(false),
  pyqYear: z.number().int().optional(),
  pyqSource: z.string().optional(),
});

/** Partial edit of a DRAFT exam's metadata. Nulls clear the optional fields. */
export const updateExamSchema = z
  .object({
    title: z.string().min(2).max(160).optional(),
    subject: z.string().min(1).max(60).optional(),
    durationMin: z.number().int().min(1).max(360).nullable().optional(),
    startsAt: z.string().datetime().nullable().optional(),
    endsAt: z.string().datetime().nullable().optional(),
  })
  .refine((v) => Object.keys(v).length > 0, { message: 'No fields to update' });

export const setResultsReleasedSchema = z.object({
  released: z.boolean(),
});

export type UpdateExamInput = z.infer<typeof updateExamSchema>;
export type CreateExamInput = z.infer<typeof createExamSchema>;
export type AddQuestionInput = z.infer<typeof addQuestionSchema>;
export type PublishExamInput = z.infer<typeof publishExamSchema>;
export type SaveAnswerInput = z.infer<typeof saveAnswerSchema>;
export type AddQuestionBankInput = z.infer<typeof addQuestionBankSchema>;
