import type { Dispatch } from "@/lib/types";
import SourceList from "../SourceList";

export default function SlowBurn({ data }: { data: Dispatch["slowBurn"] }) {
  return (
    <section>
      <h3 className="text-[22px] font-bold leading-[1.2] tracking-[-0.01em]">
        {data.headline}
      </h3>
      <p className="mt-3 text-[16px] leading-[1.6] text-fg/85">
        {data.summary}
      </p>
      <p className="mt-3 text-[12px] uppercase tracking-[0.18em] text-fg-muted">
        Originally broke: <span className="text-fg/80">{data.brokeOn}</span>
      </p>
      <SourceList sources={data.sources} />
    </section>
  );
}
