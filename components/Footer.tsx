import Link from "next/link";

export default function Footer() {
  return (
    <footer className="mt-20 border-t border-rule pt-8 pb-12 text-[11px] uppercase tracking-[0.2em] text-fg-muted">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <span className="font-semibold text-fg">Below the Fold</span>
        <nav className="flex items-center gap-5">
          <Link href="/" className="hover:text-accent transition-colors">
            Today
          </Link>
          <Link href="/archive" className="hover:text-accent transition-colors">
            Archive
          </Link>
        </nav>
      </div>
      <p className="mt-4 text-fg-muted/70 normal-case tracking-normal text-[12px]">
        A weekly roundup of stories the front pages missed.
      </p>
    </footer>
  );
}
