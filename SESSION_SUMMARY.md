# Session Summary — Resume Tailor (Days 2–10)

Working tree clean. Shipped to prod at <https://resume-tailor-yqroslavz.vercel.app>.

Latest commits on `main`:
- `0a89e52` docs: rewrite README for v0.1 ship
- merge of `day_1` into `main` (`-X theirs --allow-unrelated-histories --no-ff`)
- `f0b929e` feat: polish UX and add landing/explainer
- `e7069f0` feat: ship MVP analyzer with streaming and multi-variant cover letters

---

## Day 2 — UI shell

- Two-column layout (CV / JD textareas) with a single Analyze button.
- Header + SettingsDialog: Anthropic/OpenAI toggle, model select, per-provider API key input with show/hide toggle.
- `SettingsProvider` (React Context) owns one source of truth, persists to `localStorage` under `resume-tailor:settings`, runs a legacy migration from the old `apiKey: string` shape to `apiKeys: Record<Provider, string>`. *(later replaced by `useSyncExternalStore` on Day 8.5.)*
- `Toaster` (sonner) wired in the root layout.

## Day 3 — Prompts + schema

- `analysisSchema` (Zod): `verdict`, `verdictReasoning`, `matches[]`, `gaps[]`, `killers[]`, `coverLetters` (length exactly 2). Each field has `.describe()` so the contract reaches the LLM.
- `SYSTEM_PROMPT` enforces five principles: anti-overclaim, evidence-based matches, honest gaps, killers downgrade the verdict, "angles not tones" for cover letters. Banned-phrase list included.
- `buildUserPrompt({ cv, jd })` interpolates inputs and a list of cover-letter strategy archetypes.
- `cover-letter-strategies.ts` — six archetypes passed as inspiration, not a fixed menu.

## Day 4 — API route

- `POST /api/analyze`: Zod-validated body, provider instantiation via `createAnthropic` / `createOpenAI`, `runtime = "nodejs"`, `maxDuration = 60`. Bring-your-own-key passes through, never stored. *(Overwritten by Day 6 streaming.)*

## Day 5 — Render results

- `VerdictBadge`, `AnalysisResult`, `CoverLetterCard` with copy-to-clipboard, `ResultPanel` orchestrator (skeleton → faded example → real result).
- Critical bug fix: split `useState` across two components → state divergence. Refactored to Context.

## Day 6 — Streaming

- Route uses `streamObject` + `toTextStreamResponse()`. Errors after stream-start go through `onError`.
- Client uses `experimental_useObject` with the same Zod schema; **Stop** cancels in flight.
- `DeepPartial<Analysis>` rendered progressively; cover-letter copy stays disabled until `body` is present.

## Day 7 — Polish + edge cases

- **Clear** + **Re-run** buttons. **Cmd/Ctrl+Enter** shortcut with auto-detected hint label.
- Faded example analysis as empty state (`opacity-60` + linear-mask fade).
- Internally-scrolling textareas (`max-h-[60vh]`, `resize-y`, `overflow-auto`).
- Dark mode via `next-themes` (system preference, class strategy).

## Day 8 — Landing + meta

- `HeroSection`, `SiteFooter`, centralised `src/lib/site.ts`.
- Extended `metadata` (openGraph, twitter, authors, metadataBase).
- Dynamic OG image at `src/app/opengraph-image.tsx` (1200×630, edge runtime).

---

## Day 8.5 — Google Gemini provider + lint cleanup *(today)*

- Added **Google Gemini** as third provider (`@ai-sdk/google`), so the project has a free-tier path. Models: `gemini-2.5-flash` (default), `gemini-2.5-pro`, `gemini-2.0-flash`.
- Extended `Provider` union, `MODEL_OPTIONS`, settings UI tab, and the route handler's provider switch.
- **Refactored `useSettings` from React Context → `useSyncExternalStore`.** Module-level `snapshot` + listener set, `subscribe` lazily hydrates from localStorage on first mount, cross-tab sync via the `storage` event for free. Removed `SettingsProvider` from `layout.tsx`.
- **Refactored `SettingsDialog`** — extracted form into child `SettingsForm` that mounts fresh on each open (Radix Dialog unmounts content). Removed the old useEffect-based draft sync.
- Eliminated both pre-existing `react-hooks/set-state-in-effect` lint warnings without losing functionality (cross-tab sync, draft state on cancel).

Files: `src/lib/use-settings.tsx`, `src/components/analyzer/settings-dialog.tsx`, `src/app/api/analyze/route.ts`, `src/app/layout.tsx`.

## Day 8.75 — PDF upload *(today)*

- **Browser-side** PDF text extraction via [`unpdf`](https://github.com/unjs/unpdf) — no server upload, no worker config.
- `src/lib/parse-pdf.ts` — `MAX_PDF_BYTES = 5MB`, typed `PdfParseError` with codes (`too_large` / `wrong_type` / `no_text` / `parse_failed`), dynamic `import("unpdf")` so it stays out of the initial bundle.
- `src/components/analyzer/pdf-upload-button.tsx` — hidden `<input type="file">` triggered by Button, `Loader2` spinner during parse, sonner toasts for errors, calls `onText(extracted)` on success.
- Wired into `AnalyzerPage` next to the CV label inside `flex items-center justify-between`. Updated CV textarea placeholder.
- Scanned (image-only) PDFs surface a clear toast: "No extractable text — this PDF may be a scan. Paste the CV manually."

Files: `src/lib/parse-pdf.ts` (new), `src/components/analyzer/pdf-upload-button.tsx` (new), `src/components/analyzer/analyzer-page.tsx`.

## Day 9 — Git hygiene + Vercel deploy *(today)*

### Git history rewrite

- Two commits on `day_1` had the EVA.AI job description text accidentally pasted into the commit editor. Fixed via reset+cherry-pick trick (non-interactive reword).
- Old commits were authored under work email `yaroslav.zhuravskyi@mirs.com` and personal email mapped to a different GitHub account ("AllderSier" avatar) → switched to GitHub noreply `106235091+yqroslavz@users.noreply.github.com` and ran `git rebase --root --exec "git commit --amend --no-edit --reset-author"` to rewrite the entire history.
- Force-pushed `day_1`. After the rewrite, `day_1`'s SHAs no longer matched `main`'s history → resolved via `git merge -X theirs day_1 --allow-unrelated-histories --no-ff -m "..."` (main was a strict subset of day_1's tree, so "theirs" wins safely).
- All commits now show under `yqroslavz` avatar.

### Deploy

- Pushed repo to GitHub (`yqroslavz/resume-tailor`), imported on Vercel, no env vars needed (BYO-key model).
- Initial Vercel domain was `resume-tailor-five-mocha.vercel.app` — renamed to `resume-tailor-yqroslavz.vercel.app`.
- Caught two hard-coded URL leaks: `src/lib/site.ts` `url` field and `src/app/opengraph-image.tsx` (was hardcoding the host string). Replaced the OG hardcode with `new URL(SITE.url).host` so both stay in sync.

## Day 10 — README rewrite *(today)*

- Rewrote `README.md` from scratch for the v0.1 ship:
  - Live demo + GitHub URLs (placeholders fixed).
  - "Three providers supported" comparison table emphasising Gemini's free tier.
  - PDF upload section explaining browser-side parsing via `unpdf`.
  - Updated tech stack to actual shipped versions: Next.js 16, AI SDK v6, `useSyncExternalStore`, `unpdf`.
  - Comparison table vs Teal / Rezi / Resume.io (multi-variant strategies, anti-overclaim, BYO-key, free tier, no DB, OSS).
  - "Design decisions" callouts: streaming structured output, strategy-labeled variants, useSyncExternalStore rationale, no telemetry.
  - Roadmap (v0.2+): tailored CV PDF export, multi-JD compare, local history with import/export, optional Ollama / LM Studio provider.
- Committed as `0a89e52` and pushed to `main` → Vercel auto-redeployed.

---

## Stack snapshot

- Next.js 16 (App Router), React 19, TypeScript strict.
- Tailwind 4, shadcn/ui (Radix / Nova preset).
- Vercel AI SDK v6 — `streamObject` server-side, `experimental_useObject` client-side.
- `@ai-sdk/anthropic`, `@ai-sdk/openai`, **`@ai-sdk/google`**, Zod 4.
- `unpdf` for browser PDF extraction (lazy-loaded).
- `useSyncExternalStore` for settings — no Provider context, cross-tab sync via `storage` event.
- `sonner` for toasts, `next-themes` for dark mode, lucide-react for icons.
- Vercel free-tier hosting, no DB, no auth, no analytics. State in `localStorage` only.

---

## What's left

### Day 10 ship items

- **Hero screenshot or 30-sec GIF** of the streaming flow. User-driven (Win+G or ScreenToGif). Tip: use a slower model (Claude Opus / GPT-4o non-mini) so streaming is visible — Gemini Flash is too fast for a noticeable progressive fill.
- **GitHub repo metadata** — Description, Website URL, Topics. `gh` CLI not installed locally; doing it via the GitHub web UI (text drafts already prepared).
- **LinkedIn post** — first draft pending. ~150–200 words, anti-overclaim angle + BYO-key + free Gemini tier.
- **CV update** — add a Projects bullet pointing to the live demo + GitHub.

### Known UX follow-up (optional)

- Streaming is technically real (`streamObject` → progressive partial JSON via `experimental_useObject`), but visually muted because:
  1. `result-panel.tsx:16-19` gates rendering behind `if (!result) return <ResultPending />` — the "Streaming analysis…" spinner hides early partial state.
  2. Gemini 2.5 Flash finishes so fast that the progressive fill is imperceptible.
- To make streaming visible on any model: drop the gating spinner and render `AnalysisResult` immediately with `loading=true`, even when `object` is `null`. Skeleton headers for Verdict / Matches / Gaps / Killers fill in as fields populate. ~10 minutes of work in `result-panel.tsx` + null-guards in `analysis-result.tsx`. Decided **not to do** — nothing is broken, the GIF can use a slower model instead.

### v0.2+ ideas (out of scope for now)

- Tailored CV export to PDF.
- Multi-JD comparison view.
- Local history with localStorage + import/export (still no server DB).
- Optional self-hosted Ollama / LM Studio provider for fully offline use.
- Manual prompt-quality regression suite (deferred from Day 4, "к тестам позже вернемся").
