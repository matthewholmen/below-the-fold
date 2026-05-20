# Below the Fold — Claude Code instructions

A minimalist Next.js news site that publishes a weekly **Underreported News Dispatch**.

## Stack

- Next.js 15 (App Router) + TypeScript + Tailwind v3
- Statically generated; deployable as static output to Vercel/Netlify
- All content lives as typed TS files in `lib/dispatches/` — no CMS, no backend

## File layout

```
app/                        # Routes: /, /archive, /dispatch/[slug]
components/                 # Masthead, Dispatch composer, sections/
lib/
  types.ts                  # Dispatch type (single source of truth)
  source-urls.ts            # Publication name → homepage map (fallback)
  dispatches/
    index.ts                # Exports all dispatches; sorted newest first
    YYYY-MM-DD.ts           # One file per weekly issue
```

## Publishing a new dispatch

**Trigger:** either (a) the user provides an approved dispatch as a JSON block (see `DISPATCH_PROMPT.md` for the schema produced by chat research), or (b) the user asks you to research and publish a new dispatch directly in this session.

### Two modes of operation

**JSON handoff mode** — the user pastes an approved JSON block. Skip research, run the checks below, write the TS file.

**Single-session mode** — you do the research yourself with `WebSearch` / `WebFetch`, iterate with the user in conversation, then publish. In this mode:

- Apply every rule in `DISPATCH_PROMPT.md` to your draft: source URL rigor, lede image sourcing, writing style, word-count targets per field. Those rules describe the prose, not the handoff — they apply wherever the prose is written.
- Iterate with the user until they approve the content. Don't move to publishing until they've signed off.
- Skip emitting JSON. Once approved, write the TS file directly from your working state.
- Run the URL sanity check and length sanity check (below) on the approved draft before writing — same checks as JSON mode.
- Download the lede image as described in "Lede image handling" (below).

Everything from step 1 of the Procedure onward applies the same way in both modes.

### Procedure

1. **Read `lib/types.ts`** to confirm the current `Dispatch` shape. The JSON must map 1:1 to it.
2. **Run the URL sanity check** (see below) on every URL in the JSON. **If any URL fails, stop and ask the user** before writing the file — do not silently ship suspect links.
3. **Create `lib/dispatches/<date>.ts`** where `<date>` is the dispatch's ISO date. The file should:
   - Export the dispatch as `default`
   - Be typed as `Dispatch`
   - Match the JSON content exactly (don't paraphrase headlines or summaries)
   - Use the existing dispatch files (e.g. `2026-05-19.ts`) as a structural template
4. **Update `lib/dispatches/index.ts`** — import the new file and add it to the `all` array. The array is sorted by date desc automatically; just include it.
5. **Run `npm run build`** to verify. Type errors and missing required fields will surface here.
6. **Report back** with the path of the new file and any image URLs that need user review.

### URL sanity check (run before writing the file)

Scan every URL in the JSON — `sources[].url` across all sections, `followTheMoney.document.url`, `artist.encounter.url`, `overlookedMedia.titleUrl`, `overlookedMedia.where.url`, `invisibleDesign.wikipediaUrl`. Flag any that match these patterns:

1. **Section / category / homepage indexes** — URLs ending in `/`, `/news/`, `/sections/<x>/`, `/category/<x>/`, `/topic/<x>/`, `/section/<x>/`, `/tag/<x>/`, or paths that are clearly a topic index (`/health_medicine/`, `/world/`, etc.) rather than an article.
2. **Daily / weekly digests, "media reviews," round-ups, "early editions," briefings** — anything with `daily-media-review`, `media-review`, `digest`, `round-up`, `roundup`, `weekly-recap`, `early-edition`, `morning-briefing`, `the-news-you-didnt-hear`, or similar in the path. These are aggregators that link out to the real story; they're not the source.
3. **Generic Wikipedia used as a journalistic source** — any `en.wikipedia.org` URL appearing in `dispatch[].sources`, `slowBurn.sources`, `followTheMoney.sources`, `theNumber.sources`, or `blindSpot.sources`. Especially refuse year pages (`/wiki/2026`, `/wiki/2025_in_X`) and broad topic pages. Wikipedia is acceptable **only** for `invisibleDesign.wikipediaUrl`.
4. **Source `name` that signals a missing real source** — a `name` like `"Wikipedia (citing wire reports)"`, `"various wire reports"`, `"social media"`, or any parenthetical hedge means the upstream research didn't find a real source. Flag it.
5. **Suspiciously generic article slugs** — e.g. a URL like `allafrica.com/stories/202605190001.html` used as a source for an OPEC story has no semantic relationship to the topic. If the URL slug bears no resemblance to the headline subject, flag it for verification.

When you flag suspect URLs, list them to the user in a short table — story headline, suspect URL, which pattern it matched — and ask whether to (a) publish as-is, (b) drop that source/story, or (c) wait while they get a better URL from the research chat. Default to pausing; do not assume (a).

### Length sanity check (run before writing the file)

`DISPATCH_PROMPT.md` defines word-count targets for every prose field. If a field comes in noticeably over target (rule of thumb: 1.5× the upper bound — e.g. a `dispatch[].summary` of 85+ words, a `theNumber.context` of 60+ words), flag it to the user with the word count and ask whether to publish as-is or have them retighten in chat. **Do not paraphrase or rewrite the copy yourself** — the user owns the prose; the publisher just ships it.

### Rules and conventions

- **Every source must have a `url`.** If the chat output omits one (rare), find a specific article or omit the source entirely — never fabricate a URL.
- **Lede image:** the first story in `dispatch[]` gets a hero image. See "Lede image handling" below — when the JSON provides a remote `image.src`, download it into the repo; otherwise generate a picsum placeholder.
- **Secondary stories: no `image` field.** The UI doesn't render one on secondaries; including it just bloats hydration payload.
- **`isIllustrative: true`** only when the user explicitly says the issue is a design preview. Real dispatches omit the field.
- **Wikipedia / IMDB / Google Image URLs**: `invisibleDesign.wikipediaUrl` and `overlookedMedia.titleUrl` should be real and resolve. The Artist's name auto-links to Google Images via the component — no URL needed in data.
- **Source publication not in `lib/source-urls.ts`?** If the JSON gives a URL per source, you don't need to touch this file. If not, and you want the fallback to work cleanly, add the homepage there.

### Lede image handling

The lede story's `image.src` should end up as a **local path** in the committed TS file (e.g. `/dispatches/2026-05-26/lede.jpg`), not a remote URL. Outlet image CDNs rotate URLs, block hotlinks via Referer checks, and disappear when articles are unpublished — downloading at publish time avoids all of that.

**If the JSON provides a remote `image.src` (http/https):**

1. Pick an extension from the URL path (`.jpg`, `.jpeg`, `.png`, `.webp`, `.avif`). If the URL has no extension, default to `.jpg`.
2. Create the directory and download:
   ```bash
   mkdir -p "public/dispatches/<date>"
   curl -fSL --max-time 30 -o "public/dispatches/<date>/lede.<ext>" "<image.src>"
   ```
   `-fSL` fails the command on 4xx/5xx and follows redirects. If `curl` fails (404, Referer block, timeout), fall through to the picsum fallback below and tell the user.
3. Verify the file is non-empty and looks like an image (`file public/dispatches/<date>/lede.<ext>` should report a JPEG/PNG/WebP). If it's HTML (a paywall page or block page), discard it and fall back to picsum.
4. In the TS file, set `image.src` to the local path: `"/dispatches/<date>/lede.<ext>"`. Pass `image.credit` through verbatim from the JSON. Pass `image.alt` through verbatim.
5. Mention the downloaded file path in your final report — the user will decide whether to commit the binary.

**If the JSON omits `image.src` (or download failed):**

- Generate a picsum placeholder: `https://picsum.photos/seed/btf-<2-3-word-keyword-from-headline>/1280/720`
- Use the `alt` from the JSON if provided; otherwise write a sensible one based on the headline.
- Omit `image.credit` (picsum needs no attribution).

**Never hotlink an outlet image directly** — it'll break, get Referer-blocked, or require loosening `next.config.ts`. Always download or fall back to picsum.

### Verification

- `npm run build` must finish with no type errors and prerender all routes.
- The new file should appear in the build output as `/dispatch/<date>`.
- The latest issue is what `/` renders, so the new dispatch becomes the homepage automatically.

### Do not

- Do **not** edit existing dispatches when adding a new one.
- Do **not** create commits unless the user asks.
- Do **not** invent source URLs or alter the user-approved content.
- Do **not** silently pass through suspect URLs (digests, section indexes, generic Wikipedia, unrelated articles). Pause and flag them instead — see the URL sanity check above.

## Local dev

```bash
npm run dev          # http://localhost:3000
npm run build        # production build + static prerender
```

If you hit a webpack chunk error after switching between dev and build, delete `.next/` and restart dev — it's a stale cache, not a code issue.
