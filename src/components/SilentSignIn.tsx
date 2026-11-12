"use client";

import { signIn } from "next-auth/react";
import { useEffect } from "react";
import {
  LOGIN_HINT_KEY,
  SILENT_ATTEMPT_COOKIE,
  entraLoginHint,
  microsoftAuthParams,
  safeCallbackUrl,
} from "@/lib/silent-auth";

let started = false;

function cookieSuffix(): string {
  return window.location.protocol === "https:" ? "; Secure" : "";
}

function markSilentAttempt(callbackPath: string) {
  document.cookie = `${SILENT_ATTEMPT_COOKIE}=${encodeURIComponent(callbackPath)}; Path=/; Max-Age=120; SameSite=Lax${cookieSuffix()}`;
}

function clearSilentAttempt() {
  document.cookie = `${SILENT_ATTEMPT_COOKIE}=; Path=/; Max-Age=0; SameSite=Lax${cookieSuffix()}`;
}

export function SilentSignIn({
  callbackUrl,
  interactive,
}: {
  callbackUrl: string | null;
  interactive: boolean;
}) {
  useEffect(() => {
    if (started) return;
    started = true;

    const next = safeCallbackUrl(callbackUrl, window.location.origin);
    let remembered: string | null = null;
    try {
      remembered = localStorage.getItem(LOGIN_HINT_KEY);
    } catch {
      remembered = null;
    }
    const hint = entraLoginHint(document.cookie, remembered);
    const params = microsoftAuthParams(hint, !interactive);

    if (interactive) clearSilentAttempt();
    else markSilentAttempt(next);

    void signIn("microsoft-entra-id", { callbackUrl: next }, params).catch(() => {
      window.location.assign("/api/auth/signin");
    });
  }, [callbackUrl, interactive]);

  return (
    <p>
      <a className="text-primary underline" href="/api/auth/signin">
        Continue to sign in
      </a>
    </p>
  );
}
