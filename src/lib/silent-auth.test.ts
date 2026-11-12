import assert from "node:assert/strict";
import test from "node:test";
import {
  DEFAULT_CALLBACK,
  entraLoginHint,
  microsoftAuthParams,
  safeCallbackUrl,
  sessionDecision,
  shouldDropSession,
  shouldRetryInteractive,
} from "./silent-auth.ts";

const ORIGIN = "https://polly.example";

test("entra hint follows the portal account", () => {
  assert.equal(
    entraLoginHint("tlb_portal_login_hint=entra%3Aada%40thelaunchbox.com", "old@x.com"),
    "ada@thelaunchbox.com",
  );
  assert.equal(entraLoginHint("tlb_portal_login_hint=google%3A123", "old@x.com"), null);
  assert.equal(entraLoginHint("", "ada@thelaunchbox.com"), "ada@thelaunchbox.com");
  assert.equal(entraLoginHint("", " "), null);
});

test("portal marker drops only after a recorded value changes", () => {
  assert.equal(shouldDropSession(null, ""), false);
  assert.equal(shouldDropSession(null, "abc"), false);
  assert.deepEqual(sessionDecision(null, ""), { current: "", action: "keep" });
  assert.deepEqual(sessionDecision("", "tlb_portal_session=abc"), {
    current: "abc",
    action: "drop",
  });
  assert.deepEqual(sessionDecision("abc", "tlb_portal_session=abc"), {
    current: "abc",
    action: "keep",
  });
  assert.deepEqual(sessionDecision("abc", ""), { current: "", action: "drop" });
});

test("callback url stays on an admin path of this site", () => {
  assert.equal(safeCallbackUrl(null, ORIGIN), DEFAULT_CALLBACK);
  assert.equal(safeCallbackUrl("https://evil.example/admin/forms", ORIGIN), DEFAULT_CALLBACK);
  assert.equal(safeCallbackUrl("//evil.example/admin/forms", ORIGIN), DEFAULT_CALLBACK);
  assert.equal(safeCallbackUrl("/q/claude-comfort", ORIGIN), DEFAULT_CALLBACK);
  assert.equal(safeCallbackUrl("/signin", ORIGIN), DEFAULT_CALLBACK);
  assert.equal(safeCallbackUrl("/api/auth/signin", ORIGIN), DEFAULT_CALLBACK);
  assert.equal(
    safeCallbackUrl(`${ORIGIN}/admin/forms?x=1`, ORIGIN),
    "/admin/forms?x=1",
  );
  assert.equal(safeCallbackUrl("/admin/members", ORIGIN), "/admin/members");
});

test("silent params use prompt=none and interactive params do not", () => {
  const silent = microsoftAuthParams("ada@thelaunchbox.com", true);
  assert.equal(silent.prompt, "none");
  assert.equal(silent.login_hint, "ada@thelaunchbox.com");
  assert.equal(silent.domain_hint, undefined);
  assert.notEqual(silent.prompt, "login");
  assert.notEqual(silent.prompt, "select_account");

  const interactive = microsoftAuthParams(null, false);
  assert.equal(interactive.prompt, undefined);
  assert.equal(interactive.domain_hint, "organizations");
});

test("only a silent OAuth failure retries the interactive login", () => {
  assert.equal(shouldRetryInteractive("OAuthCallbackError", "/admin/forms"), true);
  assert.equal(shouldRetryInteractive("OAuthCallbackError", ""), false);
  assert.equal(shouldRetryInteractive("AccessDenied", "/admin/forms"), false);
  assert.equal(shouldRetryInteractive(undefined, "/admin/forms"), false);
});
