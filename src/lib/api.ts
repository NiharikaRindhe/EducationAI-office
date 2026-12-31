const API_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:4000/api';

export class ApiClientError extends Error {
  code: string;
  status: number;
  details?: unknown;

  constructor(code: string, message: string, status: number, details?: unknown) {
    super(message);
    this.code = code;
    this.status = status;
    this.details = details;
  }
}

const ACCESS_KEY = 'eduai_access_token';
const REFRESH_KEY = 'eduai_refresh_token';

let accessToken: string | null = localStorage.getItem(ACCESS_KEY);

/** Store (or, with null, forget) the signed-in session. */
export function setSession(session: { accessToken: string; refreshToken?: string } | null) {
  accessToken = session?.accessToken ?? null;
  if (session) localStorage.setItem(ACCESS_KEY, session.accessToken);
  else localStorage.removeItem(ACCESS_KEY);
  if (session?.refreshToken) localStorage.setItem(REFRESH_KEY, session.refreshToken);
  else localStorage.removeItem(REFRESH_KEY);
}

/** Forget the session here and end it on the server, so a token copied off a
 *  shared lab computer stops working. Signing out never waits on the network. */
export function endSession() {
  const token = accessToken;
  setSession(null);
  if (!token) return;
  void fetch(`${API_URL}/auth/logout`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}` },
    keepalive: true,
  }).catch(() => { /* offline — the session still expires on its own */ });
}

export function getAccessToken() {
  return accessToken;
}

// AuthContext only checks the token once, on app load — a token that dies
// mid-session (expiry, or the local Supabase instance restarting with a
// fresh auth store) used to surface as a raw "Invalid or expired token"
// error on whatever request hit it next, leaving the page stuck instead of
// returning the student to login. Any authenticated request that gets a 401
// now clears the dead token and notifies whoever's listening (AuthContext),
// so the existing !user -> redirect-to-login route guard just handles it.
type UnauthorizedHandler = () => void;
let onUnauthorized: UnauthorizedHandler | null = null;

export function setUnauthorizedHandler(handler: UnauthorizedHandler | null) {
  onUnauthorized = handler;
}

function handleSessionExpired() {
  sessionStorage.setItem('eduai_login_reason', 'token-expired');
  setSession(null);
  onUnauthorized?.();
}

type RefreshOutcome = 'renewed' | 'dead' | 'unavailable';
let refreshInFlight: Promise<RefreshOutcome> | null = null;

/** Access tokens live for an hour. Swap the stored refresh token for a new one
 *  so a lesson (or an exam) longer than that is not cut off. Requests that fail
 *  together share one renewal. */
function renewSession(failedToken: string): Promise<RefreshOutcome> {
  // Another tab may already have renewed it.
  const stored = localStorage.getItem(ACCESS_KEY);
  if (stored && stored !== failedToken) {
    accessToken = stored;
    return Promise.resolve('renewed');
  }
  refreshInFlight ??= (async (): Promise<RefreshOutcome> => {
    const refreshToken = localStorage.getItem(REFRESH_KEY);
    if (!refreshToken) return 'dead';
    try {
      const res = await fetch(`${API_URL}/auth/refresh`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ refreshToken }),
      });
      if (res.status === 401) return 'dead';
      if (!res.ok) return 'unavailable';
      const next = (await res.json()) as { accessToken: string; refreshToken: string };
      // Signed out while this was in flight: do not sign them back in.
      if (localStorage.getItem(REFRESH_KEY) !== refreshToken) return 'dead';
      setSession(next);
      return 'renewed';
    } catch {
      return 'unavailable';
    }
  })().finally(() => { refreshInFlight = null; });
  return refreshInFlight;
}

/** fetch() with the signed-in user's token: renews an expired session once and
 *  repeats the request, and drops back to login only when the session is
 *  genuinely over. Every authenticated call in the app goes through this. */
export async function authorizedFetch(url: string, init: RequestInit = {}): Promise<Response> {
  const send = (token: string | null) => {
    const headers = new Headers(init.headers);
    if (token) headers.set('Authorization', `Bearer ${token}`);
    return fetch(url, { ...init, headers });
  };
  const token = accessToken;
  const res = await send(token);
  if (res.status !== 401 || !token) return res;

  const outcome = await renewSession(token);
  if (outcome === 'unavailable') return res;
  if (outcome === 'renewed') {
    const retried = await send(accessToken);
    if (retried.status !== 401) return retried;
    handleSessionExpired();
    return retried;
  }
  handleSessionExpired();
  return res;
}

interface RequestOptions {
  method?: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
  body?: unknown;
  query?: Record<string, string | number | boolean | undefined>;
  /** Skip attaching the Authorization header (login/pin-roster/pin-login are called before a token exists). */
  skipAuth?: boolean;
  /** Let the request outlive the page (a last save while the tab closes). */
  keepalive?: boolean;
}

function buildUrl(path: string, query?: RequestOptions['query']): string {
  const url = new URL(`${API_URL}${path}`);
  if (query) {
    for (const [key, value] of Object.entries(query)) {
      if (value !== undefined) url.searchParams.set(key, String(value));
    }
  }
  return url.toString();
}

async function request<T>(path: string, options: RequestOptions = {}): Promise<T> {
  const headers: Record<string, string> = {};
  if (options.body !== undefined) headers['Content-Type'] = 'application/json';

  // skipAuth calls (login itself) return 401 for wrong credentials, which is a
  // normal login-form error, not a reason to renew or end a session.
  const send = options.skipAuth ? fetch : authorizedFetch;
  const res = await send(buildUrl(path, options.query), {
    method: options.method ?? 'GET',
    headers,
    body: options.body !== undefined ? JSON.stringify(options.body) : undefined,
    keepalive: options.keepalive,
  });

  if (res.status === 204) return undefined as T;

  const isJson = res.headers.get('content-type')?.includes('application/json');
  const payload = isJson ? await res.json().catch(() => null) : null;

  if (!res.ok) {
    const err = payload?.error;
    throw new ApiClientError(err?.code ?? 'UNKNOWN', err?.message ?? res.statusText, res.status, err?.details);
  }

  return payload as T;
}

/** Non-text fields carried on a chat stream's closing frame — everything
 *  the plain (non-streamed) response used to return alongside `answer`.
 *  Generic over the source/image shapes so callers get real typing instead
 *  of `unknown[]`. */
export interface ChatStreamDone<TSource = unknown, TImage = unknown> {
  sources: TSource[];
  returnedImages: TImage[];
  imageUrl: string | null;
  subjectWarning: string | null;
}

/** Streaming counterpart to `api.post`, for the one endpoint (AI Doubt
 *  Tutor chat) that responds with `text/event-stream` instead of JSON — a
 *  streamed body can't be read with `res.json()`, so this can't go through
 *  the shared `request()` helper above. Calls `onDelta` with each
 *  incremental chunk of the reply as it arrives, then resolves with the
 *  closing frame's non-text fields once the stream ends. */
async function postStream<TSource = unknown, TImage = unknown>(
  path: string,
  body: unknown,
  onDelta: (delta: string) => void,
  signal?: AbortSignal,
): Promise<ChatStreamDone<TSource, TImage>> {
  const res = await authorizedFetch(buildUrl(path), {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
    signal,
  });

  if (!res.ok) {
    const payload = await res.json().catch(() => null);
    const err = payload?.error;
    throw new ApiClientError(err?.code ?? 'UNKNOWN', err?.message ?? res.statusText, res.status, err?.details);
  }
  if (!res.body) throw new ApiClientError('NETWORK', 'The chat stream came back empty', 0);

  const reader = res.body.getReader();
  const decoder = new TextDecoder();
  let buffer = '';
  let doneFrame: ChatStreamDone<TSource, TImage> | null = null;
  let streamError: string | null = null;

  const applyFrame = (payload: string) => {
    let event: { type: string; text?: string; error?: string } & Partial<ChatStreamDone<TSource, TImage>>;
    try {
      event = JSON.parse(payload);
    } catch {
      return; // a stray/partial frame — skip rather than crash the stream
    }
    if (event.type === 'delta' && event.text) {
      onDelta(event.text);
    } else if (event.type === 'done') {
      doneFrame = {
        sources: event.sources ?? [],
        returnedImages: event.returnedImages ?? [],
        imageUrl: event.imageUrl ?? null,
        subjectWarning: event.subjectWarning ?? null,
      };
    } else if (event.type === 'error') {
      streamError = event.error ?? 'Failed to generate a reply';
    }
  };

  const consume = () => {
    const parts = buffer.split('\n\n');
    buffer = parts.pop() ?? '';
    for (const block of parts) {
      const payload = block
        .split('\n')
        .filter((l) => l.startsWith('data:'))
        .map((l) => l.replace(/^data:\s?/, ''))
        .join('\n')
        .trim();
      if (payload) applyFrame(payload);
    }
  };

  while (true) {
    const { done: readerDone, value } = await reader.read();
    if (readerDone) break;
    buffer += decoder.decode(value, { stream: true });
    consume();
  }
  buffer += decoder.decode();
  consume();

  if (streamError) throw new ApiClientError('AI_ERROR', streamError, 0);
  if (!doneFrame) throw new ApiClientError('NETWORK', 'The chat stream ended unexpectedly', 0);
  return doneFrame;
}

export const api = {
  get: <T>(path: string, query?: RequestOptions['query']) => request<T>(path, { method: 'GET', query }),
  post: <T>(path: string, body?: unknown, opts?: Partial<RequestOptions>) =>
    request<T>(path, { method: 'POST', body, ...opts }),
  postStream,
  put: <T>(path: string, body?: unknown, opts?: Partial<RequestOptions>) =>
    request<T>(path, { method: 'PUT', body, ...opts }),
  patch: <T>(path: string, body?: unknown) => request<T>(path, { method: 'PATCH', body }),
  delete: <T>(path: string) => request<T>(path, { method: 'DELETE' }),
  /** For endpoints returning a binary blob (CSV export, etc.) rather than
   *  JSON. Takes a query so an export can carry the same filters the
   *  on-screen table is using. */
  async download(path: string, query?: RequestOptions['query']): Promise<Blob> {
    const res = await authorizedFetch(buildUrl(path, query));
    if (!res.ok) throw new ApiClientError('DOWNLOAD_FAILED', res.statusText, res.status);
    return res.blob();
  },
  /** A download whose input is too big or too structured for a query string —
   *  a list of student ids, or a batch of just-issued credentials. Returns the
   *  server's own filename so callers don't have to re-derive it, and surfaces
   *  the JSON error body rather than a bare status when something fails. */
  async downloadPost(
    path: string,
    body: unknown,
  ): Promise<{ blob: Blob; filename: string | null; headers: Headers }> {
    const res = await authorizedFetch(buildUrl(path), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });
    if (!res.ok) {
      let message = res.statusText;
      try {
        const payload = (await res.json()) as { error?: { message?: string } };
        if (payload.error?.message) message = payload.error.message;
      } catch { /* non-JSON error body — keep the status text */ }
      throw new ApiClientError('DOWNLOAD_FAILED', message, res.status);
    }
    const disposition = res.headers.get('Content-Disposition') ?? '';
    const match = /filename="?([^";]+)"?/i.exec(disposition);
    return { blob: await res.blob(), filename: match?.[1] ?? null, headers: res.headers };
  },
  /** Multipart upload. Goes through XMLHttpRequest rather than fetch because
   *  fetch cannot report upload progress — and a 150MB textbook uploading
   *  behind nothing but a spinner is indistinguishable from a hung page. */
  upload<T>(
    path: string,
    file: File,
    fields?: Record<string, string>,
    onProgress?: (percent: number) => void,
  ): Promise<T> {
    const formData = new FormData();
    formData.append('file', file);
    if (fields) {
      for (const [key, value] of Object.entries(fields)) formData.append(key, value);
    }

    const attempt = (canRenew: boolean): Promise<T> => new Promise<T>((resolve, reject) => {
      const token = accessToken;
      const xhr = new XMLHttpRequest();
      xhr.open('POST', buildUrl(path));
      if (token) xhr.setRequestHeader('Authorization', `Bearer ${token}`);

      if (onProgress) {
        xhr.upload.addEventListener('progress', (e) => {
          if (e.lengthComputable) onProgress(Math.round((e.loaded / e.total) * 100));
        });
      }

      xhr.addEventListener('load', () => {
        const payload = (() => {
          try { return JSON.parse(xhr.responseText); } catch { return null; }
        })();
        if (xhr.status === 401 && token && canRenew) {
          void renewSession(token).then((outcome) => {
            if (outcome === 'renewed') return resolve(attempt(false));
            if (outcome === 'dead') handleSessionExpired();
            reject(new ApiClientError('UNAUTHORIZED', payload?.error?.message ?? 'Please sign in again', 401));
          });
          return;
        }
        if (xhr.status === 401 && token) handleSessionExpired();
        if (xhr.status >= 200 && xhr.status < 300) {
          resolve(payload as T);
          return;
        }
        const err = payload?.error;
        reject(new ApiClientError(err?.code ?? 'UNKNOWN', err?.message ?? xhr.statusText, xhr.status, err?.details));
      });
      xhr.addEventListener('error', () => reject(new ApiClientError('NETWORK', 'Upload failed — check your connection', 0)));
      xhr.addEventListener('abort', () => reject(new ApiClientError('ABORTED', 'Upload cancelled', 0)));

      xhr.send(formData);
    });
    return attempt(true);
  },
};
