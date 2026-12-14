// Palette taken from the public landing page (index.css, .edu-landing) so the
// auth screens read as the same product: ink navy, warm cream, the brand
// violet and the two learning-path colours the pathway cards already use.
export const INK = '#17233c';
export const PATH_YOUNG = '#ff6b35'; // Classes 1-4 — "Young Explorers" on the landing page
export const PATH_SENIOR = '#6657e8'; // Classes 5-10 — the brand violet

export interface Accent {
  color: string;
  soft: string;
  ring: string;
}

export const ACCENT_YOUNG: Accent = { color: PATH_YOUNG, soft: '#fff2ea', ring: '#ff6b3526' };
export const ACCENT_SENIOR: Accent = { color: PATH_SENIOR, soft: '#f0eeff', ring: '#6657e826' };
export const ACCENT_STAFF: Accent = { color: INK, soft: '#eef1f6', ring: '#17233c1f' };

export const REDIRECT_MESSAGES: Record<string, string> = {
  idle: 'You were signed out after a period of inactivity — sign in again to continue.',
  'session-ended': 'Your teacher ended the class session, so you were signed out. Sign in again once class starts.',
  'token-expired': 'Your session expired — sign in again to continue.',
};

export const inputClass =
  'h-11 w-full rounded-xl border border-[#e2e0d8] bg-white px-4 font-sans text-sm text-[#17233c] outline-none transition-all placeholder:text-[#b3b7c0] focus:border-[var(--accent)] focus:ring-4 focus:ring-[var(--accent-ring)]';

/** Buttons carry no trailing arrow — a submit button already reads as an
 *  action, and the chevron made the form look like a marketing CTA. */
export const submitClass =
  'flex h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#17233c] font-sans text-sm font-bold text-white shadow-[0_8px_22px_#17233c26] transition-all hover:bg-[#253656] disabled:opacity-50 disabled:hover:bg-[#17233c]';
