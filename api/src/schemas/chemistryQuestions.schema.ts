import { z } from 'zod';

/** Classes the labs serve. Mirrors the class_nums check in migration 193. */
export const LAB_CLASS_NUMS = [9, 10] as const;

/*
 * One question as the Chemistry lab's Question Builder produces it. Only the
 * fields the student lab needs to render and grade a question are checked;
 * anything else the builder adds (mechanism steps, explanation, type, ...) is
 * kept as-is, so a newer builder can add fields without an API change.
 */
export const chemistryQuestionSchema = z
  .object({
    id: z.string().trim().min(1).max(120),
    question: z.string().trim().min(1, 'Every question needs a prompt').max(2000),
    correctReactants: z
      .array(z.record(z.string(), z.unknown()))
      .min(1, 'Every question needs at least one reactant')
      .max(30),
    classNums: z
      .array(z.union([z.literal(9), z.literal(10)]))
      .min(1, 'Choose at least one class')
      .max(2)
      .optional(),
  })
  .passthrough()
  // A question is a few KB; this stops one oversized row, not normal use.
  .refine((q) => JSON.stringify(q).length <= 50_000, { message: 'Question is too large' });

export const replaceChemistryQuestionsSchema = z.object({
  questions: z.array(chemistryQuestionSchema).max(200, 'At most 200 questions per teacher'),
});

export type ChemistryQuestionInput = z.infer<typeof chemistryQuestionSchema>;
