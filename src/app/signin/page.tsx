import type { Metadata } from "next";
import { Suspense } from "react";
import { AppChrome } from "@/components/os-nav/AppChrome";
import { SilentSignIn } from "@/components/SilentSignIn";

export const metadata: Metadata = {
  title: "Sign in · Polly",
  description: "Sign in to Polly with your Microsoft work account.",
};

export const dynamic = "force-dynamic";

function first(value: string | string[] | undefined): string | null {
  if (Array.isArray(value)) return value[0] ?? null;
  return value ?? null;
}

async function SignInBody({
  searchParams,
}: {
  searchParams: Promise<{
    callbackUrl?: string | string[];
    interactive?: string | string[];
  }>;
}) {
  const params = await searchParams;
  return (
    <SilentSignIn
      callbackUrl={first(params.callbackUrl)}
      interactive={first(params.interactive) === "1"}
    />
  );
}

export default function SignInPage({
  searchParams,
}: {
  searchParams: Promise<{
    callbackUrl?: string | string[];
    interactive?: string | string[];
  }>;
}) {
  return (
    <AppChrome>
      <main className="flex flex-1 items-center justify-center bg-background px-4 py-16 text-foreground">
        <div className="w-full max-w-lg rounded-lg border border-border bg-card p-8">
          <p className="text-xs font-medium uppercase tracking-[0.16em] text-muted-foreground">
            Sign in
          </p>
          <h1 className="mt-2 text-4xl text-foreground">Checking your Microsoft session</h1>
          <p className="mt-3 font-sans text-sm font-normal normal-case tracking-normal text-muted-foreground">
            If you are already signed in at work, this continues without a
            password. Otherwise you will get the Microsoft sign-in page.
          </p>
          <div className="mt-8">
            <Suspense
              fallback={
                <p>
                  <a className="text-primary underline" href="/api/auth/signin">
                    Continue to sign in
                  </a>
                </p>
              }
            >
              <SignInBody searchParams={searchParams} />
            </Suspense>
            <noscript>
              <p className="mt-4">
                <a className="text-primary underline" href="/api/auth/signin">
                  Continue to sign in
                </a>
              </p>
            </noscript>
          </div>
        </div>
      </main>
    </AppChrome>
  );
}
