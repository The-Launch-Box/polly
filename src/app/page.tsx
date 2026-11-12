import Link from "next/link";
import { AppChrome } from "@/components/os-nav/AppChrome";

export const dynamic = "force-dynamic";

const tick =
  "pointer-events-none absolute size-[13px] border-fg-faint opacity-50 transition-[opacity,border-color,width,height,inset] duration-300 ease-[cubic-bezier(0.2,0,0,1)] group-hover:size-[22px] group-hover:border-tlb-orange group-hover:opacity-100 group-focus-visible:size-[22px] group-focus-visible:border-tlb-orange group-focus-visible:opacity-100";

export default function HomePage() {
  return (
    <AppChrome>
      <main className="relative flex flex-1 flex-col bg-bg-canvas text-foreground">
        <div className="os-hero-blueprint" aria-hidden="true" />
        <div className="relative z-[1] flex flex-1 flex-col items-center justify-center px-6 py-10 text-center">
          <p className="inline-flex items-center gap-2.5 font-mono text-xs font-medium uppercase tracking-[0.22em] text-fg-faint after:h-px after:w-[26px] after:bg-border">
            The Launch Box
          </p>
          <h1 className="mt-4 text-[clamp(48px,5.5vw,80px)] leading-[1.04]">
            <span className="text-tlb-orange">Polly</span> Surveys
          </h1>
          <p className="mt-3 max-w-[620px] font-sans text-base font-normal normal-case leading-[1.55] tracking-normal text-muted-foreground">
            The Launch Box&apos;s custom survey creation and analytics app.
          </p>
          <div className="mt-5 inline-flex items-center gap-[18px] rounded-full border border-border bg-card px-[18px] py-[9px] font-mono text-xs tracking-[0.04em] text-muted-foreground">
            <span className="flex items-center gap-[7px]">
              <span
                className="size-[7px] rounded-full bg-positive ring-[3px] ring-positive/15"
                aria-hidden="true"
              />
              <b className="font-semibold text-foreground">Internal</b>
            </span>
            <span className="h-3.5 w-px bg-border" aria-hidden="true" />
            <span>One question at a time</span>
          </div>

          <Link
            href="/admin/forms"
            className="group relative mt-10 block w-full max-w-lg rounded-lg border border-tlb-border-muted bg-card p-5 text-left transition-colors hover:border-border"
          >
            <span className={`${tick} left-3 top-3 border-l-[1.5px] border-t-[1.5px] group-hover:left-1.5 group-hover:top-1.5 group-focus-visible:left-1.5 group-focus-visible:top-1.5`} />
            <span className={`${tick} right-3 top-3 border-r-[1.5px] border-t-[1.5px] group-hover:right-1.5 group-hover:top-1.5 group-focus-visible:right-1.5 group-focus-visible:top-1.5`} />
            <span className={`${tick} bottom-3 left-3 border-b-[1.5px] border-l-[1.5px] group-hover:bottom-1.5 group-hover:left-1.5 group-focus-visible:bottom-1.5 group-focus-visible:left-1.5`} />
            <span className={`${tick} bottom-3 right-3 border-b-[1.5px] border-r-[1.5px] group-hover:bottom-1.5 group-hover:right-1.5 group-focus-visible:bottom-1.5 group-focus-visible:right-1.5`} />
            <span className="absolute right-5 top-5 text-fg-faint transition-colors group-hover:text-tlb-orange" aria-hidden="true">
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M7 17 17 7" />
                <path d="M7 7h10v10" />
              </svg>
            </span>
            <p className="pr-6 font-sans text-[19px] font-bold normal-case leading-tight tracking-[-0.01em] text-foreground transition-colors group-hover:text-tlb-orange">
              Open surveys
            </p>
            <p className="mt-1.5 max-w-[36ch] font-sans text-[13px] font-normal normal-case leading-relaxed tracking-normal text-muted-foreground">
              Create a form, share the link, and read the responses that come
              back.
            </p>
            <p className="mt-3.5 font-mono text-[10.5px] tracking-[0.03em] text-fg-faint">
              Forms · Sharing · Responses
            </p>
          </Link>
        </div>
      </main>
    </AppChrome>
  );
}
