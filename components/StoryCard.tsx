import type { Story } from "@/lib/types";
import SourceList from "./SourceList";

export default function StoryCard({ story }: { story: Story }) {
  return (
    <article className="py-7 border-t border-rule first:border-t-0">
      <h3 className="text-[22px] font-bold leading-[1.2] tracking-[-0.01em]">
        {story.headline}
      </h3>
      <p className="mt-3 text-[16px] leading-[1.6] text-fg/85">
        {story.summary}
      </p>
      <SourceList sources={story.sources} />
    </article>
  );
}
