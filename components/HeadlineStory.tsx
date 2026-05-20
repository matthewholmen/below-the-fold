import Image from "next/image";
import type { Story } from "@/lib/types";
import SourceList from "./SourceList";

export default function HeadlineStory({ story }: { story: Story }) {
  return (
    <article className="mt-8">
      {story.image && (
        <figure>
          <div className="relative aspect-[16/10] w-full overflow-hidden bg-bg-elev">
            <Image
              src={story.image.src}
              alt={story.image.alt}
              fill
              sizes="(max-width: 720px) 100vw, 720px"
              className="object-cover"
              priority
            />
          </div>
          {story.image.credit && (
            <figcaption className="mt-2 text-[12px] leading-[1.4] text-fg/60">
              {story.image.credit}
            </figcaption>
          )}
        </figure>
      )}
      <h2 className="mt-6 text-[28px] sm:text-[34px] font-bold leading-[1.1] tracking-[-0.015em]">
        {story.headline}
      </h2>
      <p className="mt-4 text-[17px] leading-[1.6] text-fg/90">
        {story.summary}
      </p>
      <SourceList sources={story.sources} />
    </article>
  );
}
