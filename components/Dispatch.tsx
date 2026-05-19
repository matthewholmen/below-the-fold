import type { Dispatch as DispatchType } from "@/lib/types";
import Masthead from "./Masthead";
import HeadlineStory from "./HeadlineStory";
import StoryCard from "./StoryCard";
import SectionHeader from "./SectionHeader";
import Footer from "./Footer";
import SlowBurn from "./sections/SlowBurn";
import FollowTheMoney from "./sections/FollowTheMoney";
import TheNumber from "./sections/TheNumber";
import BlindSpot from "./sections/BlindSpot";
import YouShouldKnow from "./sections/YouShouldKnow";
import ShowerThought from "./sections/ShowerThought";
import WordleWord from "./sections/WordleWord";
import Shortcut from "./sections/Shortcut";
import Artist from "./sections/Artist";
import FiveWordPitch from "./sections/FiveWordPitch";
import InvisibleDesign from "./sections/InvisibleDesign";
import OverlookedMedia from "./sections/OverlookedMedia";

export default function Dispatch({ dispatch }: { dispatch: DispatchType }) {
  const [lede, ...secondaries] = dispatch.dispatch;

  return (
    <div className="mx-auto w-full max-w-prose px-5 sm:px-6">
      <Masthead issueNumber={dispatch.issueNumber} date={dispatch.date} />

      {dispatch.isIllustrative && (
        <div className="mt-6 border border-rule px-4 py-3 text-[11px] uppercase tracking-[0.16em] text-fg-muted">
          <span className="text-accent">Illustrative issue</span>
          <span className="mx-2 text-rule">·</span>
          Sample dispatch for design preview. Headlines, stories, and statistics
          are not real reporting.
        </div>
      )}

      <HeadlineStory story={lede} />

      <SectionHeader icon="📰" title="The Dispatch" />
      <div>
        {secondaries.map((s, i) => (
          <StoryCard key={i} story={s} />
        ))}
      </div>

      <SectionHeader icon="🔥" title="The Slow Burn" />
      <SlowBurn data={dispatch.slowBurn} />

      <SectionHeader icon="💰" title="Follow the Money" />
      <FollowTheMoney data={dispatch.followTheMoney} />

      <SectionHeader icon="📊" title="The Number" />
      <TheNumber data={dispatch.theNumber} />

      <SectionHeader icon="🔭" title="Blind Spot" />
      <BlindSpot data={dispatch.blindSpot} />

      <SectionHeader icon="📌" title="You Should Know" />
      <YouShouldKnow data={dispatch.youShouldKnow} />

      <SectionHeader icon="🚿" title="Shower Thought of the Week" />
      <ShowerThought data={dispatch.showerThought} />

      <SectionHeader icon="🔤" title="The Wordle Word" />
      <WordleWord data={dispatch.wordleWord} />

      <SectionHeader icon="⌨️" title="Shortcut of the Dispatch" />
      <Shortcut data={dispatch.shortcut} />

      <SectionHeader icon="🎨" title="Underappreciated Artist" />
      <Artist data={dispatch.artist} />

      <SectionHeader icon="💡" title="The Five-Word Pitch" />
      <FiveWordPitch data={dispatch.fiveWordPitch} />

      <SectionHeader icon="🫖" title="Invisible Design" />
      <InvisibleDesign data={dispatch.invisibleDesign} />

      <SectionHeader icon="📺" title="Overlooked Media" />
      <OverlookedMedia data={dispatch.overlookedMedia} />

      <Footer />
    </div>
  );
}
