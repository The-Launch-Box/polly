"use client";

import { useEffect } from "react";
import { SILENT_ATTEMPT_COOKIE } from "@/lib/silent-auth";

/** Drops the one-shot silent marker so a real refusal does not retry forever. */
export function ClearSilentAttempt() {
  useEffect(() => {
    const secure = window.location.protocol === "https:" ? "; Secure" : "";
    document.cookie = `${SILENT_ATTEMPT_COOKIE}=; Path=/; Max-Age=0; SameSite=Lax${secure}`;
  }, []);
  return null;
}
