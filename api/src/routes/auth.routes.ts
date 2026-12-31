import { Router } from 'express';
import {
  loginController, refreshController, logoutController, meController, pinLoginController, pinRosterController, pinSectionsController, changePasswordController,
} from '../controllers/auth.controller.js';
import { requireAuth } from '../middleware/auth.js';
import { rateLimit } from '../middleware/rateLimit.js';

export const authRouter = Router();

/* Two limits, because a whole school reaches us from one IP address.
   Per account: stops someone guessing one person's password.
   Per address: a ceiling on trying many accounts from one place, set high
   enough for several full labs signing in during the same minute. */
const loginLimiter = rateLimit({
  windowMs: 60_000,
  max: 10,
  keyFn: (req) => {
    const { loginId, email } = (req.body ?? {}) as { loginId?: unknown; email?: unknown };
    return `login:${req.ip}:${String(loginId ?? email ?? '').trim().toLowerCase().slice(0, 320)}`;
  },
});
const loginAddressLimiter = rateLimit({ windowMs: 60_000, max: 300, keyFn: (req) => `login-ip:${req.ip}` });
const refreshLimiter = rateLimit({ windowMs: 60_000, max: 600, keyFn: (req) => `refresh:${req.ip}` });
const pinLimiter = rateLimit({
  windowMs: 60_000,
  max: 8,
  keyFn: (req) => `pin:${req.ip}:${(req.body as { studentId?: string })?.studentId ?? ''}`,
});

const passwordChangeLimiter = rateLimit({ windowMs: 60_000, max: 5, keyFn: (req) => `password-change:${req.user?.id ?? req.ip}` });

authRouter.post('/login', loginAddressLimiter, loginLimiter, loginController);
authRouter.post('/refresh', refreshLimiter, refreshController);
authRouter.post('/logout', requireAuth, logoutController);
const pinLookupLimiter = rateLimit({ windowMs: 60_000, max: 300, keyFn: (req) => `pin-lookup:${req.ip}` });
authRouter.get('/pin-sections', pinLookupLimiter, pinSectionsController);
authRouter.get('/pin-roster', pinLookupLimiter, pinRosterController);
authRouter.post('/pin-login', pinLimiter, pinLoginController);
authRouter.get('/me', requireAuth, meController);
authRouter.patch('/password', requireAuth, passwordChangeLimiter, changePasswordController);
