import React, { useEffect, useState } from 'react';
import { Navigate, useNavigate, useLocation } from 'react-router-dom';
import { Loader2, ArrowLeft, KeyRound, Presentation, UserRound } from 'lucide-react';
import { useAuth, friendlyAuthError } from '../../context/AuthContext';
import { api } from '../../lib/api';
import { getRememberedClass, rememberClass, forgetClass } from '../../lib/pinDevice';
import { getLastPortal, rememberPortal } from '../../lib/lastPortal';
import {
  AuthShell, AuthCard, PasswordForm, PortalSwitch,
  ACCENT_YOUNG, ACCENT_SENIOR, REDIRECT_MESSAGES, inputClass, submitClass,
} from './authShell';

interface RosterStudent {
  id: string;
  fullName: string;
  avatar: string;
}

/** Shown until the school's own list is known. */
const DEFAULT_SECTIONS = ['A', 'B', 'C', 'D'];

type Mode = 'password' | 'pin-setup' | 'pin-roster' | 'pin-pad';
type StudentPortal = 'student-pin' | 'student-email';

const ACCENT = {
  'student-pin': ACCENT_YOUNG,
  'student-email': ACCENT_SENIOR,
} as const;

const COPY: Record<StudentPortal, { title: string; eyebrow: string; description: string }> = {
  'student-pin': {
    eyebrow: 'Classes 1–4 · teacher assisted',
    title: 'Classroom sign in',
    description: 'Set up once by the teacher — after that children just pick their name.',
  },
  'student-email': {
    eyebrow: 'Classes 5–10',
    title: 'Student sign in',
    description: 'Use the login ID and password issued to you.',
  },
};

const OPTIONS = [
  { value: 'student-pin' as const, label: 'Classes 1–4', hint: 'Pick your name, then your PIN', icon: KeyRound },
  { value: 'student-email' as const, label: 'Classes 5–10', hint: 'Login ID and password', icon: UserRound },
];

/**
 * Students' sign-in — Classes 1-4 by name + PIN, Classes 5-10 by login ID.
 *
 * Staff live on their own page (/staff-login) so a seven-year-old is never
 * asked to pick past "Super admin" to find their class. Because every route
 * guard and both logout hooks redirect to this one path, a device whose last
 * sign-in was staff is forwarded there rather than being shown the wrong
 * page — see lib/lastPortal.ts.
 */
export const Login: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { login, pinLogin } = useAuth();

  const [mode, setMode] = useState<Mode>(() => (getRememberedClass() ? 'pin-setup' : 'password'));
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [sessionExpiredFlag] = useState(() => {
    const flagged = sessionStorage.getItem('eduai_login_reason');
    if (flagged) sessionStorage.removeItem('eduai_login_reason');
    return flagged;
  });
  const redirectReason = (location.state as { reason?: string } | null)?.reason ?? sessionExpiredFlag ?? undefined;

  // A shared staff machine should come back to the staff page. Only when this
  // device has never signed in as a student — a returning PIN classroom is
  // remembered separately and always wins, since that device is a lab kiosk.
  //
  // ?portal=student opts out. The forward is for the many *implicit* ways a
  // user lands on /login (route guards, both logout hooks, session expiry),
  // which have no user in hand and would otherwise show staff the children's
  // page. It must not swallow the one *deliberate* arrival: the staff page's
  // own "Go to student sign in" link, which it did — the click navigated and
  // this bounced it straight back, so the link looked dead. A query param
  // rather than router state so that reloading the student page, or sharing
  // the URL with a parent, does not bounce either.
  const [forwardToStaff] = useState(() =>
    new URLSearchParams(location.search).get('portal') !== 'student'
    && getLastPortal() === 'staff'
    && !getRememberedClass());

  const remembered = getRememberedClass();
  const [portal, setPortal] = useState<StudentPortal>(() => (remembered ? 'student-pin' : 'student-email'));
  const [schoolCode, setSchoolCode] = useState(remembered?.schoolCode ?? '');
  const [classNum, setClassNum] = useState(remembered?.classNum ?? 1);
  const [section, setSection] = useState(remembered?.section ?? 'A');
  const [sectionOptions, setSectionOptions] = useState(DEFAULT_SECTIONS);
  const [roster, setRoster] = useState<RosterStudent[]>([]);
  const [selectedStudent, setSelectedStudent] = useState<RosterStudent | null>(null);
  const [pin, setPin] = useState('');
  const [deviceSetupDone, setDeviceSetupDone] = useState(() => remembered !== null);

  // Offer the sections this school really has for the class. A fixed A–D list
  // left children in any other section with no way to sign in.
  useEffect(() => {
    if (mode !== 'pin-setup' || schoolCode.trim().length < 3) return;
    let cancelled = false;
    const timer = window.setTimeout(() => {
      api.get<string[]>('/auth/pin-sections', { schoolCode: schoolCode.trim(), classNum })
        .then((list) => {
          if (cancelled) return;
          const options = list.length > 0 ? list : DEFAULT_SECTIONS;
          setSectionOptions(options);
          setSection((current) => (options.includes(current) ? current : options[0]));
        })
        .catch(() => { /* keep the usual list — Continue reports any real problem */ });
    }, 300);
    return () => { cancelled = true; window.clearTimeout(timer); };
  }, [mode, schoolCode, classNum]);

  const handlePasswordSubmit = async (loginId: string, password: string) => {
    setError('');
    if (!loginId.trim() || !password.trim()) { setError('Enter your login ID and password'); return; }
    setIsLoading(true);
    try {
      // Trimmed because these credentials are pasted from a printed slip or an
      // email far more often than typed, and a stray trailing space otherwise
      // reads back as "invalid login ID or password".
      const redirectPath = await login(loginId.trim(), password.trim());
      rememberPortal('student');
      navigate(redirectPath);
    } catch (err) {
      setError(friendlyAuthError(err));
    } finally {
      setIsLoading(false);
    }
  };

  const loadRoster = async () => {
    setError('');
    setIsLoading(true);
    try {
      const students = await api.get<RosterStudent[]>('/auth/pin-roster', { schoolCode: schoolCode.trim(), classNum, section });
      if (students.length === 0) {
        setError('No students found for that class right now — check with your teacher that class is live.');
      } else {
        setRoster(students);
        setMode('pin-roster');
        // Remembers the *classroom*, not the child — see lib/pinDevice.ts.
        // Next time this device loads the login page it skips straight here.
        rememberClass({ schoolCode, classNum, section });
        setDeviceSetupDone(true);
      }
    } catch (err) {
      setError(friendlyAuthError(err));
    } finally {
      setIsLoading(false);
    }
  };

  const handleLoadRoster = (e: React.FormEvent) => {
    e.preventDefault();
    void loadRoster();
  };

  // A device already set up for a class jumps straight to the roster fetch
  // instead of making a Class 1-4 student wait through the setup form.
  useEffect(() => {
    if (deviceSetupDone && !forwardToStaff) void loadRoster();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleForgetDevice = () => {
    forgetClass();
    setSchoolCode('');
    setClassNum(1);
    setSection('A');
    setRoster([]);
    setError('');
    setDeviceSetupDone(false);
    setMode('pin-setup');
  };

  const handlePinDigit = (digit: string) => {
    if (pin.length >= 4) return;
    const next = pin + digit;
    setPin(next);
    if (next.length === 4 && selectedStudent) {
      void submitPin(next);
    }
  };

  const submitPin = async (enteredPin: string) => {
    if (!selectedStudent) return;
    setError('');
    setIsLoading(true);
    try {
      const redirectPath = await pinLogin(schoolCode.trim(), selectedStudent.id, enteredPin);
      rememberPortal('student');
      navigate(redirectPath);
    } catch (err) {
      setError(friendlyAuthError(err));
      setPin('');
    } finally {
      setIsLoading(false);
    }
  };

  const selectPortal = (next: StudentPortal) => {
    setPortal(next);
    setError('');
    setSelectedStudent(null);
    setPin('');
    setMode(next === 'student-pin' ? 'pin-setup' : 'password');
  };

  if (forwardToStaff) return <Navigate to="/staff-login" replace state={location.state} />;

  const accent = ACCENT[portal];

  return (
    <AuthShell
      accent={accent}
      heading="Student sign in"
      subheading="Choose your class group to continue."
      redirectMessage={redirectReason ? REDIRECT_MESSAGES[redirectReason] : undefined}
      error={error}
      footer={<PortalSwitch to="/staff-login" prompt="Teacher or school staff?" label="Go to staff sign in" />}
    >
      <div className="grid grid-cols-2 gap-3">
        {OPTIONS.map(({ value, label, hint, icon: Icon }) => {
          const active = portal === value;
          const tone = ACCENT[value];
          return (
            <button
              key={value}
              type="button"
              onClick={() => selectPortal(value)}
              aria-pressed={active}
              className={`relative cursor-pointer overflow-hidden rounded-2xl border bg-white p-3.5 text-left transition-all ${
                active ? 'border-transparent' : 'border-[#e7e5df] hover:border-[#d5d2c8] hover:shadow-[0_6px_18px_#17233c0a]'
              }`}
              style={active ? { boxShadow: `0 0 0 2px ${tone.color}, 0 10px 28px #17233c14` } : undefined}
            >
              <span
                aria-hidden
                className="absolute inset-x-0 top-0 h-[5px] transition-opacity"
                style={{ background: tone.color, opacity: active ? 1 : 0 }}
              />
              <span
                className="grid h-9 w-9 place-items-center rounded-[10px] transition-colors"
                style={{ background: active ? tone.soft : '#f5f4f0', color: active ? tone.color : '#9aa1af' }}
              >
                <Icon size={17} />
              </span>
              <span className="mt-2.5 block font-display text-[14px] font-bold tracking-[-0.02em] text-[#17233c]">
                {label}
              </span>
              <span className="mt-0.5 block text-[10.5px] font-medium leading-[14px] text-[#8b93a5]">{hint}</span>
            </button>
          );
        })}
      </div>

      <AuthCard
        accent={accent}
        eyebrow={COPY[portal].eyebrow}
        title={COPY[portal].title}
        description={COPY[portal].description}
      >
        {mode === 'password' && <PasswordForm isLoading={isLoading} onSubmit={handlePasswordSubmit} />}

        {mode === 'pin-setup' && (
          <form onSubmit={handleLoadRoster} className="flex flex-col gap-4">
            {!deviceSetupDone && (
              <div className="flex gap-3 rounded-xl border border-[#ffddcb] bg-[#fff6f1] px-3.5 py-3">
                <Presentation size={17} className="mt-0.5 shrink-0 text-[#ff6b35]" />
                <div>
                  <p className="text-[11px] font-bold text-[#8f3d15]">Teacher setup — only required once</p>
                  <p className="mt-1 text-[11px] leading-5 text-[#a55a33]">
                    A teacher enters the classroom details on this device. Students will only see the class list on
                    future visits.
                  </p>
                </div>
              </div>
            )}
            {deviceSetupDone && (
              <div className="flex flex-col gap-2 rounded-xl border border-[#e7e5df] bg-[#faf9f5] px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-[11px] text-[#667085]">
                  This computer is set up for{' '}
                  <strong className="font-bold text-[#17233c]">
                    Class {classNum}-{section}
                  </strong>
                  .
                </p>
                <button
                  type="button"
                  onClick={handleForgetDevice}
                  className="cursor-pointer self-start text-[11px] font-bold text-[#ff6b35] hover:underline sm:self-auto"
                >
                  Change class
                </button>
              </div>
            )}
            <div className="flex flex-col gap-2">
              <label htmlFor="pin-school" className="text-[11px] font-bold text-[#4a5468]">School code</label>
              <input
                id="pin-school"
                type="text"
                required
                value={schoolCode}
                onChange={(e) => setSchoolCode(e.target.value.toUpperCase())}
                autoComplete="off"
                className={inputClass}
                placeholder="e.g. SPS-DELHI-01"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="flex flex-col gap-2">
                <label htmlFor="pin-class" className="text-[11px] font-bold text-[#4a5468]">Class</label>
                <select id="pin-class" value={classNum} onChange={(e) => setClassNum(Number(e.target.value))} className={inputClass}>
                  {[1, 2, 3, 4].map((c) => (
                    <option key={c} value={c}>
                      Class {c}
                    </option>
                  ))}
                </select>
              </div>
              <div className="flex flex-col gap-2">
                <label htmlFor="pin-section" className="text-[11px] font-bold text-[#4a5468]">Section</label>
                <select id="pin-section" value={section} onChange={(e) => setSection(e.target.value)} className={inputClass}>
                  {(sectionOptions.includes(section) ? sectionOptions : [section, ...sectionOptions]).map((s) => (
                    <option key={s} value={s}>
                      Section {s}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <p className="-mt-2 text-[11px] leading-5 text-[#9aa1af]">
              PIN sign-in is available only while the teacher&rsquo;s classroom session is active.
            </p>
            <button type="submit" disabled={isLoading} className={submitClass}>
              {isLoading ? (
                <>
                  <Loader2 size={16} className="animate-spin" /> Finding class…
                </>
              ) : (
                'Continue to student list'
              )}
            </button>
          </form>
        )}

        {mode === 'pin-roster' && (
          <div>
            <button
              onClick={() => setMode('pin-setup')}
              className="mb-4 flex cursor-pointer items-center gap-1.5 text-[11px] font-bold text-[#667085] transition-colors hover:text-[#ff6b35]"
            >
              <ArrowLeft size={14} /> Change class
            </button>
            <div className="mb-4 flex items-center justify-between gap-3">
              <div>
                <p className="font-display text-[15px] font-bold text-[#17233c]">Choose your name</p>
                <p className="mt-0.5 text-[11px] text-[#8b93a5]">
                  Class {classNum}-{section}
                </p>
              </div>
              <span className="rounded-lg bg-[#f5f4f0] px-2.5 py-1 text-[10px] font-bold text-[#667085]">
                {roster.length} {roster.length === 1 ? 'student' : 'students'}
              </span>
            </div>
            <div className="grid max-h-[248px] grid-cols-2 gap-3 overflow-y-auto pr-1 sm:grid-cols-3">
              {roster.map((s) => (
                <button
                  key={s.id}
                  onClick={() => {
                    setSelectedStudent(s);
                    setPin('');
                    setMode('pin-pad');
                  }}
                  className="flex min-h-24 cursor-pointer flex-col items-center justify-center gap-2 rounded-2xl border border-[#e7e5df] bg-white p-3 transition-all hover:border-[#ffb996] hover:bg-[#fff6f1] hover:shadow-[0_6px_18px_#ff6b3518]"
                >
                  <span className="text-3xl">{s.avatar}</span>
                  <span className="text-center font-sans text-[11px] font-bold leading-tight text-[#3c4557]">
                    {s.fullName}
                  </span>
                </button>
              ))}
            </div>
          </div>
        )}

        {mode === 'pin-pad' && selectedStudent && (
          <div className="flex flex-col items-center">
            <button
              onClick={() => setMode('pin-roster')}
              className="mb-4 flex cursor-pointer items-center gap-1.5 self-start text-[11px] font-bold text-[#667085] transition-colors hover:text-[#ff6b35]"
            >
              <ArrowLeft size={14} /> Student list
            </button>
            <span className="text-4xl">{selectedStudent.avatar}</span>
            <span className="mt-2 font-display text-lg font-bold text-[#17233c]">{selectedStudent.fullName}</span>
            <p className="mt-1 text-[11px] text-[#8b93a5]">Enter your unique four-digit classroom PIN</p>

            <div className="my-4 flex gap-2.5">
              {[0, 1, 2, 3].map((i) => (
                <div
                  key={i}
                  className={`flex h-10 w-10 items-center justify-center rounded-xl border font-display text-base font-bold transition-colors ${
                    pin.length > i
                      ? 'border-[#ffb996] bg-[#fff2ea] text-[#ff6b35]'
                      : 'border-[#e7e5df] bg-white text-[#c9ccd4]'
                  }`}
                >
                  {pin.length > i ? '●' : ''}
                </div>
              ))}
            </div>

            {isLoading ? (
              <div className="flex h-[188px] items-center justify-center">
                <Loader2 size={26} className="animate-spin text-[#ff6b35]" />
              </div>
            ) : (
              <div className="grid select-none grid-cols-3 gap-2.5">
                {['1', '2', '3', '4', '5', '6', '7', '8', '9', '', '0', '⌫'].map((digit, idx) =>
                  digit === '' ? (
                    <div key={idx} />
                  ) : (
                    <button
                      key={idx}
                      onClick={() => (digit === '⌫' ? setPin((p) => p.slice(0, -1)) : handlePinDigit(digit))}
                      className="h-12 w-[58px] cursor-pointer rounded-xl border border-[#e7e5df] bg-white font-display text-lg font-bold text-[#3c4557] transition-all hover:border-[#ffb996] hover:bg-[#fff6f1] active:scale-95"
                    >
                      {digit}
                    </button>
                  ),
                )}
              </div>
            )}
            <p className="mt-4 text-center text-[10px] leading-4 text-[#9aa1af]">
              Each student has a different PIN. Keep your PIN private.
            </p>
          </div>
        )}
      </AuthCard>
    </AuthShell>
  );
};
