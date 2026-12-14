import type { Request, Response, NextFunction } from 'express';
import { ApiError } from '../lib/errors.js';
import { replaceChemistryQuestionsSchema } from '../schemas/chemistryQuestions.schema.js';
import * as service from '../services/chemistryQuestions.service.js';

function context(req: Request) {
  if (!req.user?.schoolId) throw new ApiError('FORBIDDEN', 'No school associated with this account');
  return { userId: req.user.id, schoolId: req.user.schoolId };
}

export async function listTeacherChemistryQuestionsController(req: Request, res: Response, next: NextFunction) {
  try {
    const { userId, schoolId } = context(req);
    res.json({ questions: await service.listTeacherQuestions(userId, schoolId) });
  } catch (err) {
    next(err);
  }
}

export async function replaceTeacherChemistryQuestionsController(req: Request, res: Response, next: NextFunction) {
  try {
    const { userId, schoolId } = context(req);
    const { questions } = replaceChemistryQuestionsSchema.parse(req.body);
    res.json(await service.replaceTeacherQuestions(userId, schoolId, questions));
  } catch (err) {
    next(err);
  }
}

export async function deleteTeacherChemistryQuestionController(req: Request, res: Response, next: NextFunction) {
  try {
    const { userId, schoolId } = context(req);
    await service.deleteTeacherQuestion(userId, schoolId, String(req.params.id));
    res.json({ deleted: true });
  } catch (err) {
    next(err);
  }
}

export async function clearTeacherChemistryQuestionsController(req: Request, res: Response, next: NextFunction) {
  try {
    const { userId, schoolId } = context(req);
    await service.clearTeacherQuestions(userId, schoolId);
    res.json({ cleared: true });
  } catch (err) {
    next(err);
  }
}

/** Teacher lab preview: the custom questions a given class's students see. */
export async function previewClassChemistryQuestionsController(req: Request, res: Response, next: NextFunction) {
  try {
    const { schoolId } = context(req);
    const classNum = Number(req.query.class);
    res.json({ questions: await service.listSchoolQuestionsForClass(schoolId, classNum) });
  } catch (err) {
    next(err);
  }
}

export async function listStudentChemistryQuestionsController(req: Request, res: Response, next: NextFunction) {
  try {
    const { userId, schoolId } = context(req);
    res.json({ questions: await service.listStudentQuestions(userId, schoolId) });
  } catch (err) {
    next(err);
  }
}
