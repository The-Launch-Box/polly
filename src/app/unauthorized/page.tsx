import Link from "next/link";
import type { Metadata } from "next";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { AppChrome } from "@/components/os-nav/AppChrome";
import { ClearSilentAttempt } from "@/components/ClearSilentAttempt";
import {
  SILENT_ATTEMPT_COOKIE,
  safeCallbackUrl,
  shouldRetryInteractive,
} from "@/lib/silent-auth";

export const metadata: Metadata = {
  title: "Unauthorized · The Launch Box",
  description: "You do not have permission to access this page.",
};

export const dynamic = "force-dynamic";

function first(value: string | string[] | undefined): string | undefined {
  if (Array.isArray(value)) return value[0];
  return value;
}

export default async function UnauthorizedPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string | string[] }>;
}) {
  const params = await searchParams;
  const silentCookie = (await cookies()).get(SILENT_ATTEMPT_COOKIE)?.value;
  if (shouldRetryInteractive(first(params.error), silentCookie)) {
    const callbackUrl = safeCallbackUrl(silentCookie, "https://polly.local");
    redirect(`/signin?interactive=1&callbackUrl=${encodeURIComponent(callbackUrl)}`);
  }

  return (
    <AppChrome>
    <main className="flex flex-1 items-center justify-center bg-background px-4 py-16 text-foreground">
      <div className="w-full max-w-lg rounded-lg border border-border bg-card p-8">
        <p className="text-xs font-medium uppercase tracking-[0.16em] text-muted-foreground">
          Access
        </p>
        <h1 className="mt-2 text-4xl text-foreground">Unauthorized</h1>
        <p className="mt-3 font-sans text-sm font-normal normal-case tracking-normal text-muted-foreground">
          You do not have permission to access this page. Contact your
          administrators if you are outside of The Launch Box&apos;s portfolio
          companies.
        </p>

        <ClearSilentAttempt />
        <div className="mt-8">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-md border border-border bg-card px-4 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-muted"
          >
            <span>Back to home</span>
            <span aria-hidden>→</span>
          </Link>
        </div>
      </div>
    </main>
    </AppChrome>
  );
}
