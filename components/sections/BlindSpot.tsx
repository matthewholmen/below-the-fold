import type { Dispatch } from "@/lib/types";
import SourceList from "../SourceList";

export default function BlindSpot({ data }: { data: Dispatch["blindSpot"] }) {
  return (
    <section>
      <h3 className="text-[22px] font-bold leading-[1.2] tracking-[-0.01em]">
        {data.headline}
      </h3>
      <p className="mt-3 text-[16px] leading-[1.6] text-fg/85">
        {data.summary}
      </p>
      <div className="mt-4 grid gap-2 text-[12px] uppercase tracking-[0.16em]">
        <div className="flex items-baseline gap-2">
          <span className="text-fg-muted shrink-0">Driven by</span>
          <span className="text-accent">{data.drivenBy}</span>
        </div>
        <div className="flex items-baseline gap-2">
          <span className="text-fg-muted shrink-0">Ignored by</span>
          <span className="text-fg/80">{data.ignoredBy}</span>
        </div>
      </div>
      <SourceList sources={data.sources} />
    </section>
  );
}
