// Which sign-in page this device used last.
//
// Sign-in is split into two pages so a child never has to scroll past staff
// options to find their own. That split creates one problem: every route
// guard, the idle-logout hook and the session-end watcher all redirect to a
// single path (/login), so a teacher whose session expires would land on the
// students' page. Remembering the last portal lets /login send them back to
// the one they actually use, without threading a role through ten redirect
// sites that have no user in hand to inspect.
//
// Device-scoped on purpose, same reasoning as lib/pinDevice.ts: it describes
// this machine (the staff-room laptop, the lab kiosk), not a person, and is
// a convenience only — both pages always remain reachable by link.

const KEY = 'eduai_last_portal';

export type LastPortal = 'student' | 'staff';

export function rememberPortal(portal: LastPortal): void {
  try {
    localStorage.setItem(KEY, portal);
  } catch {
    // Private mode / blocked storage — the default page is still correct.
  }
}

export function getLastPortal(): LastPortal | null {
  try {
    const value = localStorage.getItem(KEY);
    return value === 'student' || value === 'staff' ? value : null;
  } catch {
    return null;
  }
}
