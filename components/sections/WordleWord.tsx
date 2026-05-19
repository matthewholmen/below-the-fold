import type { Dispatch } from "@/lib/types";

export default function WordleWord({ data }: { data: Dispatch["wordleWord"] }) {
  const letters = data.word.toUpperCase().split("");
  return (
    <section>
      <div className="flex gap-2">
        {letters.map((ch, i) => (
          <div
            key={i}
            className="flex h-12 w-12 sm:h-14 sm:w-14 items-center justify-center border-2 border-accent text-accent text-[22px] sm:text-[26px] font-bold tracking-tight"
            aria-hidden
          >
            {ch}
          </div>
        ))}
      </div>
      <p className="mt-5 text-[16px] leading-[1.6] text-fg/90">
        <span className="sr-only">{data.word}: </span>
        {data.definition}
      </p>
      {data.note && (
        <p className="mt-2 text-[14px] leading-[1.6] text-fg-muted">
          {data.note}
        </p>
      )}
    </section>
  );
}
