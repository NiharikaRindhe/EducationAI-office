import { z } from 'zod';

// Credentials reach teachers on printed slips and in emails, so they arrive
// pasted — and a pasted value routinely carries a trailing space or newline.
// Untrimmed, that surfaced as a bare "invalid email or password" (or a 422)
// with nothing on screen hinting at whitespace, which is indistinguishable
// from a genuinely wrong password. Trimming is safe here: emails never contain
// surrounding whitespace, and every password this system issues comes from
// `generatePassword()`, which emits alphanumerics only.
/* What people type to sign in: a school login ID (DEMO2024-S0007) or, for
   school admins and accounts still on their old ID, an email.
   auth.service.ts resolveAuthEmail turns either into the Supabase Auth
   identity. `email` is the original field name and is still accepted, so
   existing callers (api/tests/helpers.ts) keep working unchanged. */
export const loginSchema = z
  .object({
    loginId: z.string().trim().min(1).max(320).optional(),
    email: z.string().trim().min(1).max(320).optional(),
    password: z.string().trim().min(1),
  })
  .refine((v) => Boolean(v.loginId || v.email), { message: 'Enter your login ID', path: ['loginId'] });

export const pinRosterQuerySchema = z.object({
  schoolCode: z.string().trim().min(1), // a wrong code gets "Unknown school code"
  classNum: z.coerce.number().int().min(1).max(4), // PIN login is Batch 1 only
  section: z.string().min(1).max(4),
});

export const pinSectionsQuerySchema = pinRosterQuerySchema.omit({ section: true });

export const pinLoginSchema = z.object({
  schoolCode: z.string().min(3),
  studentId: z.string().uuid(),
  pin: z.string().regex(/^\d{4}$/, 'PIN must be exactly 4 digits'),
});

export const refreshSchema = z.object({ refreshToken: z.string().min(1).max(4096) });

export const changePasswordSchema = z.object({
  currentPassword: z.string().min(1),
  newPassword: z.string().min(8, 'New password must be at least 8 characters'),
});

export type LoginInput = z.infer<typeof loginSchema>;
export type PinSectionsQuery = z.infer<typeof pinSectionsQuerySchema>;
export type PinRosterQuery = z.infer<typeof pinRosterQuerySchema>;
export type PinLoginInput = z.infer<typeof pinLoginSchema>;
export type ChangePasswordInput = z.infer<typeof changePasswordSchema>;
