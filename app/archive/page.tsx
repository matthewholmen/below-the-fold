import Link from "next/link";
import Footer from "@/components/Footer";
import { getAllDispatches } from "@/lib/dispatches";

function formatDate(iso: string) {
  return new Date(iso + "T00:00:00").toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

export default function ArchivePage() {
  const dispatches = getAllDispatches();
  return (
    <div className="mx-auto w-full max-w-prose px-5 sm:px-6">
      <header className="border-b border-rule pt-10 pb-6">
        <div className="flex items-start justify-between gap-4">
          <Link href="/" className="block">
            <div className="text-[11px] uppercase tracking-[0.22em] text-fg-muted">
              An underreported news dispatch
            </div>
            <h1 className="mt-1 text-[42px] sm:text-[56px] font-black tracking-[-0.02em] leading-[0.95]">
              Below the Fold
            </h1>
          </Link>
          <Link
            href="/"
            className="mt-2 shrink-0 text-[11px] uppercase tracking-[0.18em] text-fg-muted hover:text-accent transition-colors"
          >
            ← Today
          </Link>
        </div>
        <div className="mt-5 text-[11px] uppercase tracking-[0.22em] text-accent font-semibold">
          The Archive
        </div>
      </header>

      <ul className="mt-2">
        {dispatches.map((d) => {
          const lede = d.dispatch[0];
          return (
            <li key={d.slug} className="border-b border-rule py-7">
              <Link
                href={`/dispatch/${d.slug}`}
                className="group block"
              >
                <div className="flex items-baseline flex-wrap gap-x-3 gap-y-1 text-[11px] uppercase tracking-[0.2em]">
                  <span className="text-accent font-semibold">
                    No. {String(d.issueNumber).padStart(3, "0")}
                  </span>
                  <span className="text-rule">·</span>
                  <span className="text-fg-muted">{formatDate(d.date)}</span>
                  {d.isIllustrative && (
                    <>
                      <span className="text-rule">·</span>
                      <span className="text-fg-muted/80">Illustrative</span>
                    </>
                  )}
                </div>
                <h2 className="mt-3 text-[22px] sm:text-[24px] font-bold leading-[1.2] tracking-[-0.01em] group-hover:text-accent transition-colors">
                  {lede.headline}
                </h2>
                <p className="mt-2 text-[15px] leading-[1.55] text-fg-muted">
                  {lede.summary}
                </p>
                <span className="mt-3 inline-block text-[11px] uppercase tracking-[0.18em] text-fg-muted group-hover:text-accent transition-colors">
                  Read issue →
                </span>
              </Link>
            </li>
          );
        })}
      </ul>

      <Footer />
    </div>
  );
}
