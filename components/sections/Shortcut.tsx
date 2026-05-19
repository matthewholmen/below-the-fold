import type { Dispatch } from "@/lib/types";

export default function Shortcut({ data }: { data: Dispatch["shortcut"] }) {
  return (
    <section>
      <div className="flex flex-wrap items-center gap-2">
        {data.keys.map((k, i) => (
          <span key={i} className="contents">
            <kbd className="inline-flex min-w-[2.25rem] h-9 items-center justify-center border border-fg/30 bg-bg-elev px-2 text-[15px] font-semibold text-fg shadow-[0_2px_0_0_#1f1f1f]">
              {k}
            </kbd>
            {i < data.keys.length - 1 && (
              <span className="text-fg-muted text-sm" aria-hidden>
                +
              </span>
            )}
          </span>
        ))}
      </div>
      <p className="mt-4 text-[11px] uppercase tracking-[0.18em] text-accent">
        {data.platform}
      </p>
      <p className="mt-2 text-[16px] leading-[1.6] text-fg/90">
        {data.description}
      </p>
    </section>
  );
}
