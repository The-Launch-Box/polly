"use client";

import { signOut } from "next-auth/react";
import { useEffect } from "react";
import {
  LOGIN_HINT_KEY,
  PORTAL_MARKER_KEY,
  sessionDecision,
} from "@/lib/silent-auth";

/**
 * Remembers the signed-in email for the next silent attempt, and ends this
 * app's session when the portal session cookie changes. The cookie is only
 * visible on hosts under the portal's parent domain.
 */
export function PortalSession({ email }: { email: string | null | undefined }) {
  useEffect(() => {
    if (email && email.includes("@")) {
      try {
        localStorage.setItem(LOGIN_HINT_KEY, email);
      } catch {
        // Storage blocked: the next sign-in still works, without a hint.
      }
    }

    let stored: string | null = null;
    try {
      stored = localStorage.getItem(PORTAL_MARKER_KEY);
    } catch {
      return;
    }
    const decision = sessionDecision(stored, document.cookie);
    if (decision.action === "drop") {
      try {
        localStorage.removeItem(LOGIN_HINT_KEY);
        // Record the new marker before leaving, so the sign-in that follows
        // does not see another change and sign out again.
        localStorage.setItem(PORTAL_MARKER_KEY, decision.current);
      } catch {
        // Still sign out.
      }
      void signOut({ callbackUrl: "/signin" });
      return;
    }
    try {
      localStorage.setItem(PORTAL_MARKER_KEY, decision.current);
    } catch {
      // Next load records it.
    }
  }, [email]);

  return null;
}
