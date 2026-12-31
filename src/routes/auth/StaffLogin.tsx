import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth, friendlyAuthError } from '../../context/AuthContext';
import { rememberPortal } from '../../lib/lastPortal';
import {
  AuthShell, AuthCard, PasswordForm, PortalSwitch, ACCENT_STAFF, REDIRECT_MESSAGES,
} from './authShell';

/**
 * Sign-in for teachers, school admins, lab in-charges and super admins.
 *
 * Split from the students' page so neither audience has to read past the
 * other's options. Everything staff need is one form — they all authenticate
 * the same way and the server routes them to the right workspace by role, so
 * there is nothing here to choose between.
 */
export const StaffLogin: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { login } = useAuth();

  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  // A mid-session 401 (lib/api.ts) can't navigate here with router state the
  // way idle/session-ended logout do — it just clears the user, and the
  // route guard lands here plainly. This flag is the one-shot substitute.
  const [sessionExpiredFlag] = useState(() => {
    const flagged = sessionStorage.getItem('eduai_login_reason');
    if (flagged) sessionStorage.removeItem('eduai_login_reason');
    return flagged;
  });
  const redirectReason = (location.state as { reason?: string } | null)?.reason ?? sessionExpiredFlag ?? undefined;

  const handleSubmit = async (email: string, password: string) => {
    setError('');
    if (!email.trim() || !password.trim()) { setError('Enter your login ID and password'); return; }
    setIsLoading(true);
    try {
      // Trimmed because these credentials are pasted from a printed slip or an
      // email far more often than typed, and a stray trailing space otherwise
      // reads back as "invalid email or password".
      const redirectPath = await login(email.trim(), password.trim());
      rememberPortal('staff');
      navigate(redirectPath);
    } catch (err) {
      setError(friendlyAuthError(err));
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <AuthShell
      accent={ACCENT_STAFF}
      heading="Staff sign in"
      subheading="For teachers and school administrators."
      redirectMessage={redirectReason ? REDIRECT_MESSAGES[redirectReason] : undefined}
      error={error}
      footer={
        /* ?portal=student marks this as a deliberate switch, so /login shows the
           student page instead of forwarding a staff device straight back here —
           see the forwardToStaff note in Login.tsx. */
        <PortalSwitch to="/login?portal=student" prompt="Are you a student?" label="Go to student sign in" />
      }
    >
      <AuthCard
        accent={ACCENT_STAFF}
        eyebrow="School staff access"
        title="Teachers & administrators"
        description="Sign in with your login ID (teachers) or email (school admins) and the password issued by your school."
      >
        <PasswordForm
          isLoading={isLoading}
          onSubmit={handleSubmit}
          idLabel="Login ID or email"
          idPlaceholder="Teacher login ID, or school admin email"
        />
      </AuthCard>
    </AuthShell>
  );
};
