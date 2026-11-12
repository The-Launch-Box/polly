/** One-shot marker that the current Microsoft redirect used prompt=none. */
export const SILENT_ATTEMPT_COOKIE = "polly.silentAuth";

/** Last Microsoft account this browser signed in with. A hint, not a credential. */
export const LOGIN_HINT_KEY = "polly.loginHint";

/** Portal session marker. Compared so a portal sign-out ends this app's session. */
export const PORTAL_MARKER_KEY = "polly.portalSession";

export const PORTAL_SESSION_COOKIE = "tlb_portal_session";
export const PORTAL_HINT_COOKIE = "tlb_portal_login_hint";

/** Auth.js error when Entra returns login_required or interaction_required. */
export const SILENT_FAILURE_ERROR = "OAuthCallbackError";

export const DEFAULT_CALLBACK = "/admin/forms";

export function readCookie(cookieString: string, name: string): string | null {
  for (const part of String(cookieString || "").split(";")) {
    const eq = part.indexOf("=");
    const key = (eq === -1 ? part : part.slice(0, eq)).trim();
    if (key !== name) continue;
    const raw = eq === -1 ? "" : part.slice(eq + 1).trim();
    if (!raw) return null;
    try {
      return decodeURIComponent(raw);
    } catch {
      return raw;
    }
  }
  return null;
}

export function cleanHint(hint: unknown): string | null {
  if (typeof hint !== "string") return null;
  const value = hint.trim();
  if (!value || value.length > 256 || /[\r\n]/.test(value)) return null;
  return value;
}

/**
 * Portal hint cookie is `entra:<login hint>` or `google:<sub>`.
 * A Google hint must not be sent to Entra, and it replaces any remembered
 * Microsoft account so the wrong person is not requested.
 */
export function entraLoginHint(
  cookieString: string,
  remembered: string | null,
): string | null {
  const raw = readCookie(cookieString, PORTAL_HINT_COOKIE);
  if (raw) {
    const idx = raw.indexOf(":");
    if (idx <= 0) return null;
    const provider = raw.slice(0, idx);
    const hint = raw.slice(idx + 1);
    if (provider === "google") return null;
    if (provider === "entra") return cleanHint(hint);
    return null;
  }
  return cleanHint(remembered);
}

/** Null stored means this browser has not recorded a marker yet. */
export function shouldDropSession(
  stored: string | null | undefined,
  current: string | null | undefined,
): boolean {
  if (stored === null || stored === undefined) return false;
  return stored !== (current || "");
}

export function sessionDecision(stored: string | null, cookieString: string) {
  const current = readCookie(cookieString, PORTAL_SESSION_COOKIE) || "";
  return {
    current,
    action: shouldDropSession(stored, current) ? ("drop" as const) : ("keep" as const),
  };
}

/**
 * Only admin paths on this origin. Absolute URLs are kept when they match
 * `origin`. Everything else, including the sign-in page itself, becomes the
 * surveys list.
 */
export function safeCallbackUrl(
  raw: string | null | undefined,
  origin: string,
): string {
  if (!raw) return DEFAULT_CALLBACK;
  let url: URL;
  try {
    url = new URL(raw, origin);
  } catch {
    return DEFAULT_CALLBACK;
  }
  if (url.origin !== origin) return DEFAULT_CALLBACK;
  const path = `${url.pathname}${url.search}`;
  if (
    !url.pathname.startsWith("/admin") ||
    url.pathname.startsWith("/admin/api")
  ) {
    return DEFAULT_CALLBACK;
  }
  return path;
}

export function shouldRetryInteractive(
  error: string | undefined,
  silentCookie: string | undefined,
): boolean {
  return (
    error === SILENT_FAILURE_ERROR &&
    typeof silentCookie === "string" &&
    silentCookie.length > 0
  );
}

/** Params added to the Auth.js Microsoft sign-in request. */
export function microsoftAuthParams(
  hint: string | null,
  silent: boolean,
): Record<string, string> {
  const params: Record<string, string> = {};
  if (silent) params.prompt = "none";
  if (hint) params.login_hint = hint;
  else params.domain_hint = "organizations";
  return params;
}
