import React from 'react';

interface Issued { fullName: string; username: string; password?: string; pin?: string }

/**
 * The new login, readable on the spot. With only "Print" and "CSV", adding one
 * person meant downloading a file to find out their password.
 */
export const IssuedLogins: React.FC<{ credentials: Issued[] }> = ({ credentials }) => {
  if (credentials.length === 0 || credentials.length > 3) return null;
  return (
    <ul className="flex flex-col gap-1.5">
      {credentials.map((c) => (
        <li key={c.username} className="flex flex-wrap items-center gap-x-5 gap-y-1 rounded-lg bg-white px-3 py-2 text-[13px] text-slate-700">
          <span className="font-semibold text-slate-900">{c.fullName}</span>
          <span>Login ID <span className="font-mono font-semibold text-slate-900">{c.username}</span></span>
          <span>{c.pin ? 'PIN' : 'Password'} <span className="font-mono font-semibold text-slate-900">{c.pin ?? c.password}</span></span>
        </li>
      ))}
    </ul>
  );
};

/** Which rows of an import failed, one to a line, so they can be fixed. */
export const ImportErrors: React.FC<{ errors: { row?: number; fullName?: string; reason: string }[] }> = ({ errors }) => {
  if (errors.length === 0) return null;
  const shown = errors.slice(0, 20);
  return (
    <div className="text-[12px] text-rose-700">
      <p className="font-semibold">{errors.length === 1 ? '1 row was not added:' : `${errors.length} rows were not added:`}</p>
      <ul className="mt-1 max-h-48 overflow-y-auto">
        {shown.map((e, i) => (
          <li key={i}>{e.row ? `Row ${e.row}` : 'This row'}{e.fullName ? ` (${e.fullName})` : ''}: {e.reason}</li>
        ))}
      </ul>
      {errors.length > shown.length && <p>…and {errors.length - shown.length} more.</p>}
    </div>
  );
};
