# Resume Tailor — Project Plan

> Working document. Update as you go. Mark items done with ✅, in-progress with 🚧, blocked with ⛔.

## Goal

Ship a working public demo at `resume-tailor.vercel.app` (or similar) that:
- Anyone with their own API key can use right now
- Shows multi-variant cover letter generation as the headline feature
- Has a clean README explaining the project, design decisions, and bring-your-own-key model
- Is good enough to link in a job application as "I built this"

Target: **shipped within 10 calendar days from start**, working irregularly. Polish in week two if needed.

---

## Day-by-day breakdown

### Day 1 — Setup and scaffolding

- [ ] `npx create-next-app@latest resume-tailor` with flags: TypeScript, Tailwind, App Router, ESLint, src/ directory yes, import alias yes (`@/*`)
- [ ] Initial commit to GitHub
- [ ] Install dependencies: `ai`, `@ai-sdk/anthropic`, `@ai-sdk/openai`, `zod`
- [ ] Initialize shadcn/ui: `npx shadcn@latest init` (default config), then add `button`, `textarea`, `tabs`, `dialog`, `card`, `label`
- [ ] Folder structure inside `src/`:
  ```
  src/
    app/
      api/
        analyze/
          route.ts
      page.tsx
      layout.tsx
    components/
      ui/              ← shadcn
      analyzer/        ← our components
    lib/
      prompts/
      types.ts
      schemas.ts
  ```
- [ ] Smoke test: `npm run dev`, see default page, change `page.tsx` to "Resume Tailor — coming soon", commit

### Day 2 — Core UI shell

- [ ] Build the page layout: header with project name, two-column on desktop (CV textarea left, JD textarea right), single column on mobile
- [ ] Settings dialog (gear icon top-right): API key input, provider toggle (Anthropic / OpenAI), model select (claude-sonnet-4 / gpt-4o-mini etc), "Save to localStorage" button
- [ ] Helper hook `useApiKey()` that reads/writes localStorage
- [ ] Empty result panel below the inputs with placeholder text
- [ ] Big "Analyze" button (disabled until both textareas have content + key is set)
- [ ] Toast notification for errors (use `sonner` from shadcn)

### Day 3 — Prompts and schema

- [ ] Define Zod schema for the structured output:
  - `verdict: "green" | "yellow" | "red"`
  - `verdictReasoning: string`
  - `matches: string[]`
  - `gaps: string[]`
  - `killers: string[]`
  - `coverLetters: { label: string, strategy: string, body: string }[]` (length 2)
- [ ] Write `lib/prompts/system.ts` with the no-bullshit advisor system prompt
- [ ] Write `lib/prompts/user.ts` template that interpolates CV and JD
- [ ] Write `lib/prompts/cover-letter-strategies.ts` defining 4-5 strategy archetypes (lead-with-strengths, honest-stretch, domain-match, multi-codebase-pivot, etc) and instructions to pick the 2 most relevant for the given CV+JD pair
- [ ] Test prompts manually in Claude or OpenAI playground before wiring them up

### Day 4 — Wire up the API route (non-streaming first)

- [ ] `app/api/analyze/route.ts` — POST handler:
  - Read `{ cv, jd, apiKey, provider, model }` from body
  - Use `generateObject` from Vercel AI SDK with the Zod schema
  - Return the structured result as JSON
- [ ] Frontend: `analyze()` function calls the route, sets loading state, displays raw result as JSON in result panel for now
- [ ] Confirm end-to-end: paste CV, paste JD, paste your own key, click button, see JSON
- [ ] Commit

### Day 5 — Render results properly

- [ ] Result component: verdict badge with color coding, verdict reasoning paragraph
- [ ] Three columns or accordion for Matches / Gaps / Killers
- [ ] Cover letter cards with: strategy label, body, copy button
- [ ] Loading skeleton while waiting for response
- [ ] Error handling: invalid API key, rate limit, network failure — all with clear user-facing messages
- [ ] Mobile: stack everything vertically, ensure textareas are usable

### Day 6 — Switch to streaming

- [ ] Replace `generateObject` with `streamObject` (Vercel AI SDK supports streaming structured output)
- [ ] Update frontend to consume the stream (use `useObject` hook from `ai/react`)
- [ ] Render partial state as it arrives — verdict appears first, then matches, then gaps, then killers, then cover letters one by one
- [ ] This is the "wow" moment — make sure it feels alive

### Day 7 — Polish and edge cases

- [ ] Empty state: when no analysis has run yet, show example output as a teaser
- [ ] Long CV / long JD: ensure textareas scroll, don't break layout
- [ ] Retry button on the result panel
- [ ] "Clear" button to reset everything
- [ ] Keyboard shortcuts: Cmd+Enter to analyze
- [ ] Dark mode (Tailwind `dark:` classes — should mostly work via shadcn default)

### Day 8 — Landing section and explainer

- [ ] Add a section above the analyzer or on a separate `/about` route explaining:
  - What it does
  - Why bring-your-own-key
  - Why anti-overclaim matters
  - Tech stack
  - Link to GitHub repo
- [ ] Footer: "Built by Yaroslav Zhuravskyi" with link to LinkedIn and GitHub
- [ ] OG image and meta tags for nice link previews when shared

### Day 9 — Deploy

- [ ] `vercel` CLI: `npm i -g vercel`, then `vercel` from project root
- [ ] Verify production build: nothing leaks server keys (since there are none), localStorage works, streaming works in production environment
- [ ] Custom domain via Vercel free tier (`resume-tailor.vercel.app` is fine, no need to buy domain)
- [ ] Test from a different browser / incognito with a fresh API key

### Day 10 — README and ship

- [ ] Write README.md with: hero screenshot, what it is, why, how to use (with-your-own-key), tech stack, design decisions, demo URL, screenshots
- [ ] Record a 30-second screen capture of the streaming demo, embed as GIF in README
- [ ] LinkedIn post draft (save for later, post after first job application uses this as portfolio link)
- [ ] Update Yaroslav's CV and LinkedIn to mention this project under "Side projects" or "Portfolio"

---

## Open questions / decisions to make

- [ ] Which LLM model to recommend by default in the settings? (current lean: Claude Sonnet 4 for quality, GPT-4o-mini for cost)
- [ ] Should the "Tailored CV bullets" feature be in MVP or v0.2? (current lean: v0.2 — keep MVP focused)
- [ ] Logo / favicon — generate something minimal in v0.1 or skip until v0.2?

---

## Decisions made (don't relitigate)

- ✅ Next.js 15 App Router, not Vite + Express, not separate NestJS backend
- ✅ Vercel free tier deployment, not Azure / Render / Railway
- ✅ Bring-your-own-key, no server-held API keys
- ✅ No database, localStorage only
- ✅ Multi-variant cover letters with different strategies (not just tones) is the headline differentiator
- ✅ Honest-gap section is non-negotiable
- ✅ shadcn/ui for components, Tailwind for styling
- ✅ Vercel AI SDK for streaming and provider abstraction
- ✅ TypeScript strict mode

---

## Status log

Update after every working session.

| Date | Session length | What got done | Open items |
|---|---|---|---|
| TBD | TBD | TBD | TBD |
