import type { Dispatch } from "@/lib/types";

export default function YouShouldKnow({
  data,
}: {
  data: Dispatch["youShouldKnow"];
}) {
  return (
    <section>
      <p className="text-[16px] leading-[1.6] text-fg/90">{data.insight}</p>
      <a
        href={data.threadUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-4 inline-block text-[11px] uppercase tracking-[0.18em] text-fg-muted hover:text-accent transition-colors"
      >
        r/YouShouldKnow thread →
      </a>
    </section>
  );
}
