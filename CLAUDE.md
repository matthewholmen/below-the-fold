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

**Trigger:** the user provides an approved dispatch as a JSON block (see `DISPATCH_PROMPT.md` for the schema produced by chat research).

### Procedure

1. **Read `lib/types.ts`** to confirm the current `Dispatch` shape. The JSON must map 1:1 to it.
2. **Create `lib/dispatches/<date>.ts`** where `<date>` is the dispatch's ISO date. The file should:
   - Export the dispatch as `default`
   - Be typed as `Dispatch`
   - Match the JSON content exactly (don't paraphrase headlines or summaries)
   - Use the existing dispatch files (e.g. `2026-05-19.ts`) as a structural template
3. **Update `lib/dispatches/index.ts`** — import the new file and add it to the `all` array. The array is sorted by date desc automatically; just include it.
4. **Run `npm run build`** to verify. Type errors and missing required fields will surface here.
5. **Report back** with the path of the new file and any image URLs that need user review.

### Rules and conventions

- **Every source must have a `url`.** If the chat output omits one (rare), find a specific article or omit the source entirely — never fabricate a URL.
- **Lede image:** the first story in `dispatch[]` gets a hero image. If the JSON provides `image.src`, use it. Otherwise generate a placeholder: `https://picsum.photos/seed/btf-<2-3-word-keyword-from-headline>/1280/720` and a sensible `alt`.
- **Secondary stories: no `image` field.** The UI doesn't render one on secondaries; including it just bloats hydration payload.
- **`isIllustrative: true`** only when the user explicitly says the issue is a design preview. Real dispatches omit the field.
- **Wikipedia / IMDB / Google Image URLs**: `invisibleDesign.wikipediaUrl` and `overlookedMedia.titleUrl` should be real and resolve. The Artist's name auto-links to Google Images via the component — no URL needed in data.
- **Source publication not in `lib/source-urls.ts`?** If the JSON gives a URL per source, you don't need to touch this file. If not, and you want the fallback to work cleanly, add the homepage there.

### Verification

- `npm run build` must finish with no type errors and prerender all routes.
- The new file should appear in the build output as `/dispatch/<date>`.
- The latest issue is what `/` renders, so the new dispatch becomes the homepage automatically.

### Do not

- Do **not** edit existing dispatches when adding a new one.
- Do **not** create commits unless the user asks.
- Do **not** invent source URLs or alter the user-approved content.

## Local dev

```bash
npm run dev          # http://localhost:3000
npm run build        # production build + static prerender
```

If you hit a webpack chunk error after switching between dev and build, delete `.next/` and restart dev — it's a stale cache, not a code issue.
