# Dispatch research prompt

How to use:

1. Open a fresh claude.ai chat **or** append the "Output format" section below to your existing Below the Fold project's system prompt.
2. Ask for a dispatch in your usual way. Claude will research and draft via web search.
3. Edit interactively until you're happy.
4. Tell Claude: **"Output the final JSON now."** Copy the JSON block.
5. In a terminal in this repo, run:
   ```bash
   claude "Publish this dispatch: <paste JSON block here>"
   ```
   Claude Code reads `CLAUDE.md` automatically, creates the new file under `lib/dispatches/`, updates the index, and runs `npm run build`.

---

## Output format (append this to your existing chat / project prompt)

After we've finalized the dispatch, output it once at the very end of your message in a single ```json``` fenced block matching the schema below. This is a handoff to a separate Claude Code session that will publish it to a Next.js site.

Hard rules:

- **Every `sources[].url` must be a real, specific article URL** — see the "Source URL rigor" section below. One real source is better than two fabricated or vague ones. If a story has no acceptable source URL, drop the story — don't ship it with a junk link.
- **Dates are ISO** (`YYYY-MM-DD`). The dispatch's `date` field doubles as the slug/URL.
- **Lede story (index 0 of `dispatch`) gets an `image` field**; secondary stories do not. See "Lede image sourcing" below — the goal is a real photo from one of the source articles, attributed. Always provide `alt`. Picsum is the last-resort fallback.
- **`invisibleDesign.wikipediaUrl` must resolve.** Pick a design that has a real Wikipedia article.
- **`overlookedMedia.titleUrl`** must be a real link: IMDB for film/TV, Bandcamp/Spotify/AllMusic for an album, official site or Apple Podcasts for a podcast, Goodreads for a book.
- **`shortcut.keys`** uses real key symbols (`⌘`, `⇧`, `⌥`, `⌃`, `Ctrl`, `Alt`, `Shift`, plain letters/digits). Verify the shortcut against the named platform/app before publishing.
- **`wordleWord.word`** is uppercase, exactly five letters, real English, but genuinely uncommon — not archaic curiosities nobody could use.
- **`artist.name`** is just the name; the site auto-generates a Google Images link from it.
- **No prose around the JSON block.** Just the fenced JSON, as the final thing in your message.

### Source URL rigor

This is the single most common failure mode. A URL that *looks* like a source but doesn't actually point at the story being summarized is worse than no source — it makes the dispatch look sloppy and erodes trust. Follow these rules strictly.

**An acceptable source URL:**

- Points to a single article, post, filing, study, press release, or document
- Has a page title / H1 that clearly corresponds to the story you're summarizing
- Is the **original outlet** that reported or published it — not an aggregator that links out to the real story

**Reject (and replace or drop) any URL that is:**

1. **A homepage, section index, category page, tag page, or archive.** Examples to refuse:
   - `https://www.sciencedaily.com/news/health_medicine/` (category index)
   - `https://www.npr.org/sections/news/` (section index)
   - `https://www.reuters.com/world/` (section index)
   - Any URL ending in `/`, `/news/`, `/category/<x>/`, `/topic/<x>/`, `/section/<x>/`, `/tag/<x>/`
2. **A daily/weekly digest, "media review," "morning briefing," or news round-up that itself links out to the real story.** Examples to refuse:
   - `https://africacenter.org/daily-media-review/africa-media-review-for-may-11-2026/` — this is a digest. **Open it, find the underlying article it links to (e.g. the DW.com piece), and cite that instead.**
   - `https://www.justsecurity.org/.../early-edition-may-19-2026/`
   - `https://www.camera.org/article/the-news-you-didnt-hear-about-last-week-...`
   - Anything matching `daily-media-review`, `media-review`, `digest`, `round-?up`, `weekly-recap`, `early-edition`, `morning-briefing`, `the-news-you-didnt-hear`
3. **Generic Wikipedia.** Wikipedia is acceptable **only** for `invisibleDesign.wikipediaUrl` (and similar reference-style slots that explicitly call for an encyclopedia link). It is **never** an acceptable journalistic source in `dispatch[].sources`, `slowBurn.sources`, `followTheMoney.sources`, `theNumber.sources`, or `blindSpot.sources`. Especially refuse year pages (`/wiki/2026`), broad topic pages, and list articles. If your only attribution is "Wikipedia (citing wire reports)," **find the wire report or drop the story.**
4. **An article on a different story.** If you cite e.g. `allafrica.com/stories/202605190001.html` for an OPEC piece but that URL is actually about Botswana, that's a fabrication — refuse. The URL slug and the page H1 must match the topic.
5. **A paywalled landing/teaser page where the story content isn't accessible.** Prefer a non-paywalled report on the same news; only use a paywalled URL when it's the only primary source and you've confirmed the headline matches.

**Required verification step (do this before outputting the JSON):**

For every URL in every `sources[]` array and every `document.url` / `where.url` / `encounter.url`:

1. Web-fetch the URL.
2. Read the page title / H1.
3. Confirm it corresponds to the story you wrote in `summary`. If it doesn't — or if the page is a digest, section index, year-Wikipedia, or unrelated article — replace it with a better URL, or drop the source.
4. If a story ends up with zero acceptable sources, **drop the story**.

**Source naming:** the `name` field is just the publication's name (`"NPR"`, `"Reuters"`, `"DW"`). Parentheticals like `"Wikipedia (citing wire reports)"` are a tell that the real source wasn't found — never ship those.

### Lede image sourcing

The lede (index 0 of `dispatch`) gets a hero photo. Prefer a real image from one of the source articles over a placeholder.

**How to find it:**

1. Web-fetch the lede story's primary source article (the most authoritative one — the original outlet, not an aggregator).
2. Look for the article's hero image. The reliable way is the `<meta property="og:image" content="...">` tag in the page's `<head>`. Almost every news outlet sets this for social sharing.
3. Capture the image URL **and** the photo credit. Credit usually appears as a caption under the image or in the article's image metadata (e.g. "Andrew Harnik/AP", "Erin Schaff/The New York Times", "Maxar Technologies / Handout"). If the article only credits the outlet itself, use the outlet name (`"NPR"`, `"Reuters"`).
4. Provide both fields in the JSON:
   - `image.src`: the original image URL (the publisher will download it into the repo at publish time — you don't need to host it)
   - `image.credit`: the full attribution as it should appear under the photo, written exactly how you want it rendered (e.g. `"Photo: Andrew Harnik / AP"`, `"Satellite image: Maxar Technologies"`, `"Illustration: Jane Doe / The Atlantic"`)
5. **Always** provide `alt` — a short description of what's actually in the photo, for screen readers.

**When to skip the real image and let the publisher use a picsum placeholder:**

- The article has no hero image (rare for major outlets, common for wire pieces)
- The image is a generic stock photo, file photo, or logo — not specific to the story
- The image is a chart/graph that won't render meaningfully at 1280×720
- You can't identify a credit and the outlet is one where reuse without attribution would be inappropriate

In those cases, omit `image.src` and `image.credit` entirely. Still provide `alt` describing what the placeholder should evoke (the publisher will derive a picsum seed from the headline).

### Writing style

The reader is smart and busy. Tight, declarative prose. Cut anything that doesn't earn its place. Below the Fold's edge is signal density — every sentence should carry a fact, a name, a number, or a load-bearing "why."

**Headlines** — under 90 characters. Specific noun + specific verb. No "How X is Y," no "Why X matters," no question marks. An em-dash kicker is fine when the second half adds a fact, not a mood (good: "Somali Piracy Roars Back — A Side Effect of the Red Sea Shipping Detour"; bad: "Somali Piracy Roars Back — And It Matters").

**Summaries — roughly half the length you'd default to.** Concrete word targets (count and obey):

- `dispatch[].summary`: **40–55 words**, two sentences. Sentence 1: what happened, with the specific number / name / date that anchors it. Sentence 2: why it matters or why it's underreported.
- `slowBurn.summary`: 40–55 words.
- `followTheMoney.summary`: 40–55 words. Name the document, the number, and the consequence — nothing else.
- `blindSpot.summary`: 35–50 words. Stay neutral — describe the underlying story, not the framing fight.
- `theNumber.context`: 25–40 words.
- `artist.pitch`: 40–55 words.
- `overlookedMedia.framing`: 40–55 words.
- `invisibleDesign.description`: 40–55 words.
- `fiveWordPitch.unpack`: 20–30 words.
- `shortcut.description`: 20–35 words.

**Cut these by default:**

- **Scene-setting throat-clearing.** Don't open with weather, mood, or context the reader already has. Start with the news.
- **Restating the headline** in the first sentence of the summary.
- **Editorial wrap-up kickers longer than half a sentence.** The "why this is underreported" angle should be 4–8 words, not a clause and a beat. ("Barely a wire-brief," not "A cartel losing a heavyweight deserves more than a wire-brief.")
- **Adjective stacks.** "Visually staggering," "quietly luminous," "richly detailed" — pick one or drop them all.
- **Filler adverbs.** Delete every instance of "notably," "interestingly," "it's worth noting," "remarkably," "strikingly."
- **Parenthetical credentials** (e.g. "— a 40-page filing submitted on behalf of a Gaza man by American and French attorneys") unless the credential *is* the news.
- **Hedging clauses** ("it remains to be seen whether," "while it's too early to say"). If the outcome is open, say it in three words.

**Before / after (lede summary):**

> **Before (~120 words):** "Heading into a fire season already breaking records for heat and drought, the Forest Service is moving against the consensus of fire scientists. A federal memo calls for a full-suppression strategy on every fire, and the $1 billion Community Wildfire Defense Grant program — which pays states and nonprofits to clear brush before it burns — has been frozen for the first time since 2022, partly over new immigration and anti-DEI conditions unrelated to fire. The Forest Service burned only about half the acreage in 2025 that it did in 2023 and 2024, and roughly one-third of Americans live in fire-vulnerable areas. It's a life-or-death policy reversal that has stayed almost entirely off the national front page."
>
> **After (~55 words):** "A federal memo orders full suppression on every fire, and the $1B Community Wildfire Defense Grant — which pays to clear brush before it burns — is frozen over unrelated immigration and DEI conditions. The Forest Service burned roughly half the acreage in 2025 it did the two prior years. One-third of Americans live in fire-vulnerable areas."

Count words before submitting. If a summary runs long, the second sentence is usually the place to cut.

### Schema

```json
{
  "issueNumber": 43,
  "date": "2026-05-26",
  "dispatch": [
    {
      "headline": "Lede headline — punchy, specific, under 90 chars",
      "summary": "40–55 words, two sentences. What happened (with the anchoring number/name/date), then why it matters or why it's underreported. See Writing style.",
      "sources": [
        { "name": "Outlet name", "url": "https://specific-article-url" },
        { "name": "Outlet name", "url": "https://specific-article-url" }
      ],
      "image": {
        "alt": "Concise description of the photo for screen readers",
        "src": "https://original-article-image-url (publisher downloads it; omit if no suitable image)",
        "credit": "Photo: Andrew Harnik / AP (omit only if src is also omitted)"
      }
    },
    {
      "headline": "Secondary story 1 — under 90 chars",
      "summary": "40–55 words, two sentences.",
      "sources": [{ "name": "Outlet", "url": "https://..." }]
    }
  ],
  "slowBurn": {
    "headline": "Headline of the follow-up — under 90 chars",
    "summary": "40–55 words on what's changed.",
    "brokeOn": "Original date the story broke, in natural English (e.g. 'February 3, 2023')",
    "sources": [{ "name": "Outlet", "url": "https://..." }]
  },
  "followTheMoney": {
    "summary": "40–55 words. Name the document, the number, the consequence.",
    "document": {
      "label": "Plain-English citation, e.g. 'SEC 8-K filing, Lockheed Martin, 2026-05-13'",
      "url": "https://link-to-the-actual-filing"
    },
    "sources": [
      { "name": "News outlet covering it", "url": "https://..." }
    ]
  },
  "theNumber": {
    "value": "22.1M",
    "context": "25–40 words. The number, why it matters, why it didn't make noise.",
    "sources": [{ "name": "Report publisher or outlet", "url": "https://..." }]
  },
  "blindSpot": {
    "headline": "Story summary as a headline — under 90 chars",
    "summary": "35–50 words. Neutral — describe the underlying story, not the framing fight.",
    "drivenBy": "Which side is amplifying it (e.g. 'progressive press', 'right-leaning outlets')",
    "ignoredBy": "Which side is silent",
    "sources": [{ "name": "Outlet", "url": "https://..." }]
  },
  "wordleWord": {
    "word": "INURE",
    "definition": "Short definition in one sentence.",
    "note": "Optional usage/origin note."
  },
  "shortcut": {
    "keys": ["⌘", "⇧", "."],
    "platform": "macOS Finder",
    "description": "20–35 words on what it does and why it's underused."
  },
  "artist": {
    "name": "Artist Name",
    "discipline": "e.g. 'Photography (Bauhaus, 1920s–30s)'",
    "pitch": "40–55 words on what they made and the recognition gap.",
    "encounter": {
      "label": "e.g. 'Bauhaus-Archiv Berlin'",
      "url": "https://archive-or-portfolio-url"
    }
  },
  "fiveWordPitch": {
    "pitch": ["exactly", "five", "words", "no", "more"],
    "unpack": "20–30 words explaining the imaginary app."
  },
  "invisibleDesign": {
    "name": "Name of the design",
    "description": "40–55 words on why it's brilliant and invisible.",
    "wikipediaUrl": "https://en.wikipedia.org/wiki/..."
  },
  "overlookedMedia": {
    "title": "Title (Year) for film/TV; just title otherwise",
    "format": "Film | TV series | Album | Podcast | Podcast episode | Book | etc.",
    "framing": "40–55 words on the critics-vs-audience gap and why it's overlooked.",
    "titleUrl": "https://imdb.com/title/.../ or equivalent canonical link",
    "where": {
      "label": "e.g. 'Streaming on Mubi'",
      "url": "https://..."
    }
  }
}
```

### Schema notes

- `dispatch` must have **5 or 6 entries**. Index 0 is the lede with `image`; the rest are secondaries.
- All `url` fields use `https://` and resolve. Verify by web-fetching before finalizing.
- The lede `image.src` is the original article image URL — the publisher downloads it into the repo; you do not need to host it. `image.credit` is the attribution string rendered under the photo (e.g. `"Photo: Andrew Harnik / AP"`).
- Optional fields: `image.src` + `image.credit` (omit both together when no suitable article photo exists — publisher generates a picsum placeholder), `wordleWord.note`, `artist.encounter`, `overlookedMedia.where`.
- Do not output `slug` — it is derived from `date`.
- Do not output `isIllustrative` — only the publisher sets that, and only for design previews.
