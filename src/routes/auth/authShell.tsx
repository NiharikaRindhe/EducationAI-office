import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Eye, EyeOff, Loader2, Info, LockKeyhole, Sparkles, Check, UserRound } from 'lucide-react';

import {
  PATH_SENIOR, type Accent, inputClass, submitClass,
} from './authTokens';

export * from './authTokens';

interface AuthShellProps {
  accent: Accent;
  /** Page heading, e.g. "Student sign in". */
  heading: string;
  /** One line under the heading. */
  subheading: string;
  redirectMessage?: string;
  error?: string;
  /** The link to the other portal, rendered under the card. */
  footer: React.ReactNode;
  children: React.ReactNode;
}

/**
 * The two-column frame both auth pages share — brand panel on the left, form
 * column on the right. Kept in one place so the student and staff pages stay
 * visually identical; only what sits inside the card differs.
 */
export const AuthShell: React.FC<AuthShellProps> = ({
  accent, heading, subheading, redirectMessage, error, footer, children,
}) => (
  <div
    className="flex h-screen overflow-hidden bg-[#fbfaf6] font-sans text-[#17233c]"
    style={{ ['--accent' as string]: accent.color, ['--accent-ring' as string]: accent.ring }}
  >
    {/* ── Brand panel (desktop only) ─────────────────────────── */}
    <div className="relative hidden w-[38%] max-w-[560px] flex-col justify-between overflow-hidden bg-[#17233c] p-12 select-none lg:flex xl:p-14">
      <div
        aria-hidden
        className="pointer-events-none absolute -left-40 -top-24 h-[380px] w-[380px] rounded-full opacity-[0.1] blur-[60px]"
        style={{ background: PATH_SENIOR }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-32 -right-24 h-[300px] w-[300px] rounded-full bg-[#dfff70] opacity-[0.08] blur-[60px]"
      />

      <Link to="/" className="relative z-10 flex w-fit items-center gap-2.5 no-underline">
        <span className="grid h-[34px] w-[34px] -rotate-[5deg] place-items-center rounded-[11px] bg-white text-[#17233c]">
          <Sparkles size={17} />
        </span>
        <span className="font-display text-[21px] font-extrabold text-white">EduAI</span>
        <span className="rounded-full bg-white/10 px-2 py-[5px] text-[10px] font-bold uppercase tracking-[0.08em] text-[#b8c4da]">
          for schools
        </span>
      </Link>

      <div className="relative z-10 my-auto">
        <p className="flex items-center gap-2.5 text-[11px] font-extrabold uppercase tracking-[0.1em] text-[#8e9db8]">
          <span className="h-2 w-2 rounded-full bg-[#29ad72] shadow-[0_0_0_5px_#29ad7220]" />
          Secure school access
        </p>
        <h2 className="mt-6 max-w-[420px] font-display text-[42px] font-bold leading-[1.05] tracking-[-0.045em] text-white">
          One school.
          <br />
          Every role.
          <br />
          <span className="relative inline-block">
            <span aria-hidden className="absolute bottom-0.5 left-0.5 right-0 h-1.5 -rotate-[1deg] bg-[#dfff70]" />
            <span className="relative">One sign in.</span>
          </span>
        </h2>
        <p className="mt-6 max-w-[380px] text-sm leading-7 text-[#aab4c7]">
          Choose how you learn or teach. Every account opens straight into the workspace built for it.
        </p>
      </div>

      <div className="relative z-10 flex flex-wrap gap-x-5 gap-y-2.5">
        {['NCERT aligned', 'Classes 1–10', 'Teacher controlled'].map((item) => (
          <span key={item} className="flex items-center gap-1.5 text-[11px] font-semibold text-[#8e9db8]">
            <Check size={13} className="text-[#dfff70]" />
            {item}
          </span>
        ))}
      </div>
    </div>

    {/* ── Form column ────────────────────────────────────────── */}
    <div className="flex flex-1 flex-col items-center justify-center overflow-y-auto p-4 sm:p-6 lg:p-8">
      <div className="flex w-full max-w-[520px] flex-col gap-4">
        <Link to="/" className="flex items-center gap-2.5 no-underline lg:hidden">
          <span className="grid h-8 w-8 -rotate-[5deg] place-items-center rounded-[10px] bg-[#17233c] text-white">
            <Sparkles size={16} />
          </span>
          <span className="font-display text-[19px] font-extrabold text-[#17233c]">EduAI</span>
        </Link>

        <div>
          <h1 className="font-display text-[26px] font-bold leading-none tracking-[-0.04em] text-[#17233c]">
            {heading}
          </h1>
          <p className="mt-1.5 text-[12.5px] leading-5 text-[#667085]">{subheading}</p>
        </div>

        {redirectMessage && !error && (
          <div className="flex items-center gap-2 rounded-xl border border-[#dcd8ff] bg-[#f4f2ff] px-4 py-3 text-xs font-medium text-[#5044b8]">
            <Info size={14} className="shrink-0" /> {redirectMessage}
          </div>
        )}

        {error && (
          <div className="rounded-xl border border-[#f4cfc4] bg-[#fdf1ed] px-4 py-3 text-xs font-medium text-[#b4432a]">
            {error}
          </div>
        )}

        {children}

        {footer}
      </div>
    </div>
  </div>
);

interface AuthCardProps {
  accent: Accent;
  eyebrow: string;
  title: string;
  description: string;
  children: React.ReactNode;
}

/** The white card every form sits in. */
export const AuthCard: React.FC<AuthCardProps> = ({ accent, eyebrow, title, description, children }) => (
  <div className="rounded-[20px] border border-[#e7e5df] bg-white p-5 shadow-[0_10px_35px_#17233c0d] sm:p-6">
    <div className="mb-4 border-b border-[#f0efe9] pb-4">
      <p className="text-[10px] font-extrabold uppercase tracking-[0.12em]" style={{ color: accent.color }}>
        {eyebrow}
      </p>
      <h2 className="mt-1 font-display text-[19px] font-bold tracking-[-0.025em] text-[#17233c]">{title}</h2>
      <p className="mt-1 text-[11.5px] leading-[18px] text-[#667085]">{description}</p>
    </div>
    {children}
  </div>
);

interface PasswordFormProps {
  isLoading: boolean;
  onSubmit: (email: string, password: string) => void;
  /** Placeholder shown in the email field. */
  /** Label for the identifier field: "Login ID" for students, "Login ID or email"
   *  for staff, where school admins still sign in with their email. */
  idLabel?: string;
  idPlaceholder?: string;
}

/** Email + password, shared by the staff page and the Classes 5-10 tab. */
export const PasswordForm: React.FC<PasswordFormProps> = ({
  isLoading, onSubmit, idLabel = 'Login ID', idPlaceholder = 'As printed on your login sheet',
}) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit(email, password);
      }}
      className="flex flex-col gap-4"
    >
      <div className="flex flex-col gap-2">
        <label htmlFor="login-id" className="text-[11px] font-bold text-[#4a5468]">{idLabel}</label>
        <div className="relative">
          <UserRound size={17} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#a8adb8]" />
          <input
            id="login-id"
            type="text"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            autoComplete="username"
            autoCapitalize="none"
            autoCorrect="off"
            spellCheck={false}
            className={`${inputClass} pl-11`}
            placeholder={idPlaceholder}
          />
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="login-password" className="text-[11px] font-bold text-[#4a5468]">Password</label>
        <div className="relative">
          <LockKeyhole size={17} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#a8adb8]" />
          <input
            id="login-password"
            type={showPassword ? 'text' : 'password'}
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            autoComplete="current-password"
            className={`${inputClass} pl-11 pr-12`}
            placeholder="Enter your password"
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            aria-label={showPassword ? 'Hide password' : 'Show password'}
            className="absolute right-4 top-1/2 -translate-y-1/2 cursor-pointer text-[#a8adb8] transition-colors hover:text-[#17233c]"
          >
            {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
          </button>
        </div>
      </div>

      <button type="submit" disabled={isLoading} className={`mt-1 ${submitClass}`}>
        {isLoading ? (
          <>
            <Loader2 size={16} className="animate-spin" />
            Signing in…
          </>
        ) : (
          'Sign in securely'
        )}
      </button>
    </form>
  );
};

/** Small link under the card that switches to the other portal. */
export const PortalSwitch: React.FC<{ to: string; label: string; prompt: string }> = ({ to, label, prompt }) => (
  <p className="border-t border-[#e7e4dc] pt-3.5 text-center font-sans text-[11.5px] text-[#8b93a5]">
    {prompt}{' '}
    <Link to={to} className="font-bold text-[#6657e8] hover:underline">
      {label}
    </Link>
  </p>
);
