# Resume Tailor — Project Context for Claude Code

> Read this file at the start of every session. It defines what we're building, why, and the rules of engagement.

## What this is

A web app that takes a CV and a job description, then produces:
1. A verdict (🟢 apply / 🟡 stretch / 🔴 skip) with reasoning
2. A list of matches, gaps, and killers (anti-overclaim heuristic)
3. Two or three cover letter variants with **different strategies** (not just different tones — different angles like "lead with strengths" vs "honest stretch" vs "domain match")
4. Tailored CV bullets reformulated for the specific JD

The owner is using this on his own job hunt right now. He has been getting these outputs from Claude in conversation — this app productizes that workflow.

## Why this exists (the story)

The owner is applying to roles and noticed that existing AI resume tools (Teal, Rezi, Resume.io AI) produce single-shot, optimistic, generic outputs. They oversell the candidate against the JD. He wants the opposite: **honest tailoring with anti-overclaim built in**.

This is a portfolio piece for product-engineering roles (Maker, Cloro, Wingspan-tier). It needs to ship as a real demo, not a tutorial project.

## Design decisions (hold these firm)

- **Bring your own key.** The user pastes their own Anthropic or OpenAI API key. We never call paid APIs from a server-held key. This is a feature, not a limitation — it means user data stays in their browser, and the project costs nothing to host.
- **No database.** State lives in localStorage on the client. No accounts, no history persistence beyond the browser. If we ever add history, it's localStorage with import/export, not a server DB.
- **No authentication.** It's a tool, not a service.
- **Multi-variant outputs.** Two or three cover letter variants with **different strategies** must be the headline differentiator. Single-output is not acceptable.
- **Honest-gap section is non-negotiable.** Even if the verdict is 🟢, the app must surface what doesn't match. This is the anti-overclaim feature.
- **Streaming responses.** User sees text appearing as it generates, not a 30-second loading spinner. Use Vercel AI SDK for streaming.
- **No telemetry, no analytics, no tracking.** Privacy-respecting by design.

## Stack

- **Next.js 15** with App Router (this is one of the things the owner is learning — prefer modern patterns: Server Actions, Route Handlers, Server Components by default)
- **TypeScript** strict mode
- **Tailwind CSS** for styling
- **Vercel AI SDK** (`ai` package) for streaming and provider abstraction
- **Zod** for validating structured outputs from the LLM
- **shadcn/ui** components where they save time (don't reinvent buttons and textareas)
- **Deployed on Vercel** free tier — `vercel deploy` from CLI or just push to main

No state management library yet (React state + localStorage is enough for MVP). Add Zustand only if state truly demands it.

## What's IN scope for MVP (v0.1)

- Single page with two large textareas: CV (markdown or plain text) and Job Description
- Settings panel for API key (stored in localStorage, never sent anywhere except directly to the AI provider)
- Provider toggle: Anthropic or OpenAI
- "Analyze" button that triggers the pipeline
- Streamed result panel showing:
  - Verdict + one-paragraph reasoning
  - Matches / Gaps / Killers as three lists
  - 2 cover letter variants with labels (e.g. "Lead with strengths", "Honest stretch")
- Copy-to-clipboard buttons on each variant
- Mobile-responsive (Tailwind handles most of this)
- A landing-section explaining the project, the bring-your-own-key model, and why honest gaps matter

## What's OUT of scope for MVP

- User accounts
- History of past analyses (beyond what localStorage holds for one session)
- Tailored CV download as PDF
- Multiple JD comparison
- Browser extension
- Mobile app
- Anything blockchain, social, or "viral"

These can come in v0.2+. Resist scope creep aggressively.

## Prompt strategy

The system prompt should:
1. Frame the LLM as a "no-bullshit job application advisor"
2. Demand structured JSON output (Zod schema)
3. Explicitly forbid overclaim — instructions to flag stretches, not hide them
4. For cover letters: produce 2 variants with **labeled different strategies** (not different tones)

Prompt files live in `lib/prompts/`. Treat them as code — versioned, reviewed.

## Code style

- Server Components by default, Client Components only when interactivity demands it (`"use client"` at the top)
- Server Actions for form submission instead of manual fetch + API route, where appropriate
- Use Route Handlers for the streaming endpoint (Server Actions don't stream as cleanly yet)
- Strict TypeScript — no `any`, no `as` casts unless you write a comment explaining why
- File naming: kebab-case for files, PascalCase for components, camelCase for functions

## What NOT to do

- Don't add a database. Even SQLite. Even "just for sessions". No.
- Don't add auth. Not even Clerk free tier. The point is no accounts.
- Don't call AI from the user's browser directly via the SDK — go through our Route Handler so we can validate / shape / stream properly. (Yes the API key passes through our server, but we never store it. Document this clearly.)
- Don't optimize prematurely. No edge runtime tricks until the basic version works.
- Don't add Sentry, Posthog, GA, or any analytics. Privacy-first.
- Don't add a logo or branding work until v0.2. Ship plain typography first.

## Owner notes

- The owner is mid-level full-stack: deep in NestJS / Node / TypeScript / React-on-JS. Next.js App Router and Server Actions are **new** to him — explain modern patterns when you use them, don't assume familiarity.
- He's working from Kraków, primarily communicates in Russian, English level B1+. Code comments and docs in English. Conversational responses can be in Russian if he writes in Russian.
- Job hunt context: this project is a portfolio piece for ongoing applications. Time pressure exists but quality matters more than speed.
