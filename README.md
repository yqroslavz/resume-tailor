# Resume Tailor

> An honest job-application assistant that doesn't oversell you.

**[Live demo](https://resume-tailor-yqroslavz.vercel.app)** · **[GitHub](https://github.com/yqroslavz/resume-tailor)**

![Resume Tailor — input view](docs/01-input.png)

## What it does

Paste your CV and a job description. Get back:

- A **verdict** (🟢 apply / 🟡 stretch / 🔴 skip) with one-paragraph reasoning
- Lists of **matches**, **gaps**, and **killers** — what fits, what doesn't, what disqualifies you
- **Two cover letter variants** with different *strategies* (e.g. "lead with strengths" vs "honest stretch") — not just different tones
- Everything streams in as the model generates it, so you see verdict → matches → gaps → letters appear progressively

CV input accepts plain text, markdown, or a PDF upload (parsed in your browser, never uploaded).

![Verdict, matches, gaps, killers](docs/02-verdict.png)

![Two strategy-labeled cover letter variants](docs/03-cover-letters.png)

## Why this exists

Existing AI resume tools optimize for one thing: making you sound great. They produce single-shot, optimistic, generic outputs that ignore real gaps. The result is cover letters recruiters spot as AI-generated in ten seconds and applications that fail the first phone screen because the candidate oversold their experience.

Resume Tailor optimizes for a different thing: **honesty**. The anti-overclaim heuristic explicitly surfaces what doesn't match, so you can decide what to mention and what to leave out — instead of having an AI hide gaps and surprise you on the call.

## Bring your own key

This app calls the AI provider directly with **your** API key. The key is stored only in your browser's localStorage. No accounts, no server-side storage, no telemetry, no data retention.

That means:
- The project costs $0 to host (no server-side AI bills)
- Your CV and job descriptions never sit in a third-party database
- You control the model, provider, and rate limits

### Three providers supported

| Provider | Free tier? | Where to get a key |
|---|---|---|
| **Google Gemini** | ✅ Generous free tier (Gemini 2.5 Flash) | [aistudio.google.com/apikey](https://aistudio.google.com/apikey) |
| Anthropic Claude | ❌ Paid only | [console.anthropic.com](https://console.anthropic.com) |
| OpenAI | ❌ Paid only | [platform.openai.com/api-keys](https://platform.openai.com/api-keys) |

If you don't want to pay anything to try this, use **Gemini** — it's free and the structured output stays stable.

## PDF upload

Click "Upload PDF" above the CV textarea. The PDF is parsed entirely in the browser via [`unpdf`](https://github.com/unjs/unpdf) — the file never reaches any server. Scanned PDFs (image-only, no text layer) aren't supported and surface a clear toast.

## How it differs from existing tools

| Feature | Resume Tailor | Teal / Rezi / Resume.io |
|---|---|---|
| Multi-variant cover letters with different *strategies* | ✅ | ❌ |
| Honest-gap surfacing (anti-overclaim) | ✅ | ❌ |
| Bring-your-own-key (no subscription) | ✅ | ❌ |
| Free tier via Gemini | ✅ | ❌ |
| No database / no accounts / no tracking | ✅ | ❌ |
| Open source | ✅ | ❌ |

## Tech stack

- **Next.js 16** App Router, React 19, Server Components by default
- **TypeScript** strict mode
- **Tailwind CSS 4** + **shadcn/ui** (Radix primitives)
- **Vercel AI SDK v6** — `streamObject` server-side, `experimental_useObject` client-side
- **Zod 4** for structured-output schema validation
- `@ai-sdk/anthropic` · `@ai-sdk/openai` · `@ai-sdk/google` provider adapters
- `unpdf` for browser-side PDF text extraction (lazy-loaded)
- `next-themes` for dark mode, `sonner` for toasts, `lucide-react` for icons
- **Vercel** free tier for hosting
- **localStorage** for all client state — no DB, no auth

## Design decisions

- **No backend storage.** State lives entirely in the browser. The Route Handler at `/api/analyze` is stateless — it accepts the user's API key per request and forwards to the chosen provider.
- **Streaming structured output.** The result UI updates as the LLM generates: verdict appears first, then matches, then gaps, then killers, then cover letters fill in field by field. Uses `streamObject` with a Zod schema.
- **Strategy-labeled cover letter variants.** The system prompt picks two strategy archetypes most relevant to the CV+JD pair (e.g. "domain match", "honest stretch", "lead with strengths", "specialist depth", "adjacent transfer") and writes one letter per strategy. Users compare *angles*, not just word choices.
- **Settings store via `useSyncExternalStore`.** A single module-level snapshot, no Provider context, no setState-in-effect anti-pattern. Cross-tab sync via the `storage` event for free.
- **No analytics, no telemetry, no tracking.** Privacy-first — nothing is logged, ever.

## Run locally

```bash
git clone https://github.com/yqroslavz/resume-tailor
cd resume-tailor
npm install
npm run dev
```

Open http://localhost:3000, click the settings icon, paste an API key, paste a CV and JD, click **Analyze** (or hit `Cmd/Ctrl+Enter`).

## Deployment

Push to GitHub and import the repo on [vercel.com/new](https://vercel.com/new). No environment variables needed — keys are entered by users in the UI.

```bash
# Or from CLI
vercel
```

## Roadmap (v0.2+)

- Tailored CV export to PDF
- Multiple JDs at once (compare verdicts side by side)
- Local history with import/export (still no server DB)
- Optional self-hosted Ollama / LM Studio provider for fully offline usage

## License

MIT — use it however you want.

## Author

Built by Yaroslav Zhuravskyi while job hunting in 2026. [LinkedIn](https://www.linkedin.com/in/yaroslav-zhuravskyi-a67bba2a4/) · [GitHub](https://github.com/yqroslavz).
