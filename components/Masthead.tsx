import Link from "next/link";

type Props = {
  issueNumber: number;
  date: string;
};

function formatDate(iso: string) {
  const d = new Date(iso + "T00:00:00");
  return d.toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

export default function Masthead({ issueNumber, date }: Props) {
  return (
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
          href="/archive"
          className="mt-2 shrink-0 text-[11px] uppercase tracking-[0.18em] text-fg-muted hover:text-accent transition-colors"
        >
          Archive →
        </Link>
      </div>
      <div className="mt-5 flex items-center gap-3 text-[11px] uppercase tracking-[0.22em]">
        <span className="text-accent font-semibold">No. {String(issueNumber).padStart(3, "0")}</span>
        <span className="text-rule">·</span>
        <span className="text-fg-muted">{formatDate(date)}</span>
      </div>
    </header>
  );
}
