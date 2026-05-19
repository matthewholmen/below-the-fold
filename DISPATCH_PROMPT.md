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

- **Every `sources[].url` must be a real, specific article URL** — not a publication homepage. If you can't find a real URL for a source, drop that source rather than guess. One real source is better than two fabricated ones.
- **Dates are ISO** (`YYYY-MM-DD`). The dispatch's `date` field doubles as the slug/URL.
- **Lede story (index 0 of `dispatch`) gets an `image` field**; secondary stories do not. The lede `image.src` can be omitted — the publisher will generate a placeholder if missing. Always provide `alt`.
- **`invisibleDesign.wikipediaUrl` must resolve.** Pick a design that has a real Wikipedia article.
- **`overlookedMedia.titleUrl`** must be a real link: IMDB for film/TV, Bandcamp/Spotify/AllMusic for an album, official site or Apple Podcasts for a podcast, Goodreads for a book.
- **`shortcut.keys`** uses real key symbols (`⌘`, `⇧`, `⌥`, `⌃`, `Ctrl`, `Alt`, `Shift`, plain letters/digits). Verify the shortcut against the named platform/app before publishing.
- **`wordleWord.word`** is uppercase, exactly five letters, real English, but genuinely uncommon — not archaic curiosities nobody could use.
- **`artist.name`** is just the name; the site auto-generates a Google Images link from it.
- **No prose around the JSON block.** Just the fenced JSON, as the final thing in your message.

### Schema

```json
{
  "issueNumber": 43,
  "date": "2026-05-26",
  "dispatch": [
    {
      "headline": "Lede headline — punchy, specific, written by you",
      "summary": "2–4 sentences. Plain prose. What happened, why it matters.",
      "sources": [
        { "name": "Outlet name", "url": "https://specific-article-url" },
        { "name": "Outlet name", "url": "https://specific-article-url" }
      ],
      "image": {
        "alt": "Concise description of the photo for screen readers",
        "src": "https://optional-real-image-url-or-omit"
      }
    },
    {
      "headline": "Secondary story 1",
      "summary": "2–4 sentences.",
      "sources": [{ "name": "Outlet", "url": "https://..." }]
    }
  ],
  "slowBurn": {
    "headline": "Headline of the follow-up",
    "summary": "2–4 sentences on what's changed.",
    "brokeOn": "Original date the story broke, in natural English (e.g. 'February 3, 2023')",
    "sources": [{ "name": "Outlet", "url": "https://..." }]
  },
  "followTheMoney": {
    "summary": "2–4 sentences. Point at the document, explain why it matters.",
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
    "context": "1–3 sentences. The number, why it matters, why it didn't make noise.",
    "sources": [{ "name": "Report publisher or outlet", "url": "https://..." }]
  },
  "blindSpot": {
    "headline": "Story summary as a headline",
    "summary": "Neutral 2–4 sentence summary of the underlying story.",
    "drivenBy": "Which side is amplifying it (e.g. 'progressive press', 'right-leaning outlets')",
    "ignoredBy": "Which side is silent",
    "sources": [{ "name": "Outlet", "url": "https://..." }]
  },
  "youShouldKnow": {
    "insight": "1–3 sentences in your own words — the core practical takeaway.",
    "threadUrl": "https://www.reddit.com/r/YouShouldKnow/comments/<id>/<slug>/"
  },
  "showerThought": {
    "quote": "Single line, no quotation marks needed."
  },
  "wordleWord": {
    "word": "INURE",
    "definition": "Short definition in one sentence.",
    "note": "Optional usage/origin note."
  },
  "shortcut": {
    "keys": ["⌘", "⇧", "."],
    "platform": "macOS Finder",
    "description": "1–2 sentences on what it does and why it's underused."
  },
  "artist": {
    "name": "Artist Name",
    "discipline": "e.g. 'Photography (Bauhaus, 1920s–30s)'",
    "pitch": "2–4 sentences on what they made and the recognition gap.",
    "encounter": {
      "label": "e.g. 'Bauhaus-Archiv Berlin'",
      "url": "https://archive-or-portfolio-url"
    }
  },
  "fiveWordPitch": {
    "pitch": ["exactly", "five", "words", "no", "more"],
    "unpack": "1–2 sentences explaining the imaginary app."
  },
  "invisibleDesign": {
    "name": "Name of the design",
    "description": "2–4 sentences on why it's brilliant and invisible.",
    "wikipediaUrl": "https://en.wikipedia.org/wiki/..."
  },
  "overlookedMedia": {
    "title": "Title (Year) for film/TV; just title otherwise",
    "format": "Film | TV series | Album | Podcast | Podcast episode | Book | etc.",
    "framing": "2–4 sentences on the critics-vs-audience gap and why it's overlooked.",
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
- The site does not currently render `image.credit` — omit it.
- Optional fields: `image.src` (lede only, auto-generated if missing), `wordleWord.note`, `artist.encounter`, `overlookedMedia.where`.
- Do not output `slug` — it is derived from `date`.
- Do not output `isIllustrative` — only the publisher sets that, and only for design previews.
