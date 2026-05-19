import type { Dispatch } from "@/lib/types";

export default function InvisibleDesign({
  data,
}: {
  data: Dispatch["invisibleDesign"];
}) {
  return (
    <section>
      <h3 className="text-[22px] font-bold leading-[1.2] tracking-[-0.01em]">
        <a
          href={data.wikipediaUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-accent transition-colors"
        >
          {data.name}
        </a>
      </h3>
      <p className="mt-3 text-[16px] leading-[1.6] text-fg/90">
        {data.description}
      </p>
      <a
        href={data.wikipediaUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-4 inline-block text-[11px] uppercase tracking-[0.18em] text-fg-muted hover:text-accent transition-colors"
      >
        Wikipedia →
      </a>
    </section>
  );
}
