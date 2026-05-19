import type { Dispatch } from "@/lib/types";

export default function ShowerThought({
  data,
}: {
  data: Dispatch["showerThought"];
}) {
  return (
    <section>
      <blockquote className="border-l-2 border-accent pl-5 py-1">
        <p className="text-[20px] leading-[1.4] font-medium text-fg/95 italic">
          “{data.quote}”
        </p>
      </blockquote>
      <p className="mt-3 text-[11px] uppercase tracking-[0.2em] text-fg-muted">
        — r/Showerthoughts
      </p>
    </section>
  );
}
