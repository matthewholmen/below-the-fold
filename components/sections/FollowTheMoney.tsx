import type { Dispatch } from "@/lib/types";
import SourceList from "../SourceList";

export default function FollowTheMoney({
  data,
}: {
  data: Dispatch["followTheMoney"];
}) {
  return (
    <section>
      <p className="text-[16px] leading-[1.6] text-fg/90">{data.summary}</p>
      <div className="mt-4 border-l-2 border-accent pl-4 py-2">
        <div className="text-[10px] uppercase tracking-[0.22em] text-fg-muted">
          Cited document
        </div>
        <div className="mt-1 font-mono text-[13px] text-fg/90">
          {data.document.url ? (
            <a
              href={data.document.url}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-accent transition-colors underline decoration-rule underline-offset-4"
            >
              {data.document.label}
            </a>
          ) : (
            data.document.label
          )}
        </div>
      </div>
      <SourceList sources={data.sources} />
    </section>
  );
}
