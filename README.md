# Resume Tailor

> An honest job-application assistant that doesn't oversell you.

[Live demo](https://resume-tailor.vercel.app) · [GitHub](https://github.com/USERNAME/resume-tailor)

<!-- TODO: hero screenshot or GIF of streaming output -->

## What it does

Paste your CV and a job description. Get back:

- A **verdict** (apply, stretch, or skip) with reasoning
- A list of **matches**, **gaps**, and **killers** — what fits, what doesn't, what disqualifies you
- **Two cover letter variants** with different strategies (e.g. "lead with strengths" vs "honest stretch") — not just tone variations
- Tailored CV bullets reformulated for the JD without overclaiming

## Why this exists

Existing AI resume tools optimize for one thing: making you sound great. They produce single-shot, optimistic, generic outputs that ignore real gaps. The result is cover letters that recruiters spot as AI-generated within ten seconds, and applications that fail the first phone screen because the candidate oversold their experience.

Resume Tailor optimizes for a different thing: **honesty**. The anti-overclaim heuristic explicitly surfaces what doesn't match, so you can decide what to mention and what to leave out — instead of having an AI hide gaps and surprise you on the call.

## Bring your own key

This app calls Anthropic or OpenAI directly with your own API key. The key is stored only in your browser's localStorage. No accounts, no server-side storage, no telemetry, no data retention.

That means:
- The project costs $0 to host (no server-side AI bills)
- Your CV and job descriptions never sit in a third-party database
- You control the model, provider, and rate limits

Get a key:
- Anthropic: https://console.anthropic.com
- OpenAI: https://platform.openai.com/api-keys

Cheapest models work fine — no need for the flagships.

## How it differs from existing tools

| Feature | Resume Tailor | Teal / Rezi / others |
|---|---|---|
| Multi-variant cover letters with different strategies | ✅ | ❌ |
| Honest-gap surfacing (anti-overclaim) | ✅ | ❌ |
| Bring-your-own-key (no subscription) | ✅ | ❌ |
| No database / accounts | ✅ | ❌ |
| Open source | ✅ | ❌ |

## Tech stack

- **Next.js 15** App Router, Server Components, Server Actions
- **TypeScript** strict mode
- **Tailwind CSS** + **shadcn/ui** for components
- **Vercel AI SDK** for streaming structured outputs
- **Zod** for schema validation
- **Vercel** for hosting (free tier)
- **localStorage** for client state (no DB)

## Design decisions

- **No backend storage.** All state is client-side. The Route Handler at `/api/analyze` is stateless — it accepts the user's API key per-request and forwards to the AI provider.
- **Streaming structured output.** The result UI updates as the LLM generates: verdict appears first, then matches, then gaps, then cover letters one by one. Uses `streamObject` from Vercel AI SDK.
- **Strategy-labeled cover letter variants.** The system prompt picks 2 strategy archetypes most relevant to the CV+JD pair (e.g. "domain match", "honest stretch", "lead with strengths") and produces a cover letter for each. Users compare strategies, not just word choices.
- **No analytics.** Privacy-first — nothing is tracked, ever.

## Run locally

```bash
git clone https://github.com/USERNAME/resume-tailor
cd resume-tailor
npm install
npm run dev
```

Open http://localhost:3000, click the settings icon, paste an API key, paste a CV and JD, click Analyze.

## Deployment

```bash
vercel
```

That's it. No environment variables to configure — the user provides their API key in the UI.

## License

MIT — use it however you want.

## Author

Built by Yaroslav Zhuravskyi while job hunting in 2026. [LinkedIn](https://www.linkedin.com/in/yaroslav-zhuravskyi-a67bba2a4/).
