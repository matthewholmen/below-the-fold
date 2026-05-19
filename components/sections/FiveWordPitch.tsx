import type { Dispatch } from "@/lib/types";

export default function FiveWordPitch({
  data,
}: {
  data: Dispatch["fiveWordPitch"];
}) {
  return (
    <section>
      <p className="text-[26px] sm:text-[32px] font-bold leading-[1.15] tracking-[-0.015em]">
        {data.pitch.map((word, i) => (
          <span key={i}>
            {word}
            {i < data.pitch.length - 1 && (
              <span className="text-accent mx-1" aria-hidden>
                ·
              </span>
            )}
          </span>
        ))}
      </p>
      <p className="mt-4 text-[16px] leading-[1.6] text-fg/90">{data.unpack}</p>
    </section>
  );
}
