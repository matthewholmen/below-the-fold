import type { Source } from "@/lib/types";
import { resolveSourceUrl } from "@/lib/source-urls";

export default function SourceList({ sources }: { sources: Source[] }) {
  if (sources.length === 0) return null;
  return (
    <div className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px] uppercase tracking-[0.16em] text-fg-muted">
      <span className="opacity-60">Sources</span>
      {sources.map((s, i) => (
        <a
          key={i}
          href={resolveSourceUrl(s.name, s.url)}
          target="_blank"
          rel="noopener noreferrer"
          className="border border-rule px-2 py-[3px] hover:border-accent hover:text-accent transition-colors"
        >
          {s.name}
        </a>
      ))}
    </div>
  );
}
