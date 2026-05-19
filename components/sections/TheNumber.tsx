import type { Dispatch } from "@/lib/types";
import SourceList from "../SourceList";

export default function TheNumber({ data }: { data: Dispatch["theNumber"] }) {
  return (
    <section>
      <div className="text-accent font-black leading-none tracking-[-0.04em] text-[72px] sm:text-[96px]">
        {data.value}
      </div>
      <p className="mt-5 text-[16px] leading-[1.6] text-fg/90">
        {data.context}
      </p>
      <SourceList sources={data.sources} />
    </section>
  );
}
