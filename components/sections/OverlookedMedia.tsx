import type { Dispatch } from "@/lib/types";

export default function OverlookedMedia({
  data,
}: {
  data: Dispatch["overlookedMedia"];
}) {
  return (
    <section>
      <div className="flex items-baseline flex-wrap gap-x-3 gap-y-1">
        <h3 className="text-[22px] font-bold leading-[1.2] tracking-[-0.01em]">
          {data.titleUrl ? (
            <a
              href={data.titleUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-accent transition-colors"
            >
              {data.title}
            </a>
          ) : (
            data.title
          )}
        </h3>
        <span className="text-[12px] uppercase tracking-[0.18em] text-fg-muted">
          {data.format}
        </span>
      </div>
      <p className="mt-3 text-[16px] leading-[1.6] text-fg/90">{data.framing}</p>
      {data.where && (
        <a
          href={data.where.url}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 inline-block text-[11px] uppercase tracking-[0.18em] text-fg-muted hover:text-accent transition-colors"
        >
          {data.where.label} →
        </a>
      )}
    </section>
  );
}
