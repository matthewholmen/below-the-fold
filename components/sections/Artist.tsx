import type { Dispatch } from "@/lib/types";

function imageSearchUrl(name: string) {
  return `https://www.google.com/search?tbm=isch&q=${encodeURIComponent(name)}`;
}

export default function Artist({ data }: { data: Dispatch["artist"] }) {
  return (
    <section>
      <div className="flex items-baseline flex-wrap gap-x-3 gap-y-1">
        <h3 className="text-[22px] font-bold leading-[1.2] tracking-[-0.01em]">
          <a
            href={imageSearchUrl(data.name)}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-accent transition-colors"
          >
            {data.name}
          </a>
        </h3>
        <span className="text-[12px] uppercase tracking-[0.18em] text-fg-muted">
          {data.discipline}
        </span>
      </div>
      <p className="mt-3 text-[16px] leading-[1.6] text-fg/90">{data.pitch}</p>
      <div className="mt-4 flex flex-wrap gap-x-5 gap-y-1 text-[11px] uppercase tracking-[0.18em] text-fg-muted">
        <a
          href={imageSearchUrl(data.name)}
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-accent transition-colors"
        >
          See the work →
        </a>
        {data.encounter && (
          <a
            href={data.encounter.url}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-accent transition-colors"
          >
            {data.encounter.label} →
          </a>
        )}
      </div>
    </section>
  );
}
