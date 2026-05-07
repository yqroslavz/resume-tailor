export type CoverLetterStrategy = {
  name: string;
  label: string;
  whenToUse: string;
  angle: string;
};

export const COVER_LETTER_STRATEGIES: CoverLetterStrategy[] = [
  {
    name: "lead-with-strengths",
    label: "Lead with strengths",
    whenToUse:
      "When the CV maps strongly to the JD's top must-have requirements with clear evidence (years of experience, shipped projects, concrete outputs).",
    angle:
      "Open by directly addressing the strongest match between candidate and role. Front-load the most relevant project or outcome. Treat gaps as secondary, mention briefly if at all.",
  },
  {
    name: "honest-stretch",
    label: "Honest stretch",
    whenToUse:
      "When there is a real, named gap (technology, seniority, domain) that the candidate could plausibly close, but cannot hide. Yellow-verdict roles, especially where the candidate has a track record of picking up adjacent tech fast.",
    angle:
      "Name the gap explicitly in the first or second paragraph. Frame the candidate as someone who has crossed similar gaps before, with concrete examples. Trade self-awareness for trust. Do not pretend the gap doesn't exist.",
  },
  {
    name: "domain-match",
    label: "Domain match",
    whenToUse:
      "When the JD is in a specific industry (fintech, health, ecommerce, edtech, gaming, dev tools) and the CV shows real domain experience there — not just transferable engineering skills.",
    angle:
      "Open with the domain. Make the case that domain context (regulations, user behavior, ecosystem, jargon) is non-trivial and transfers. Engineering skills become the second-tier argument.",
  },
  {
    name: "builder-operator",
    label: "Builder / operator",
    whenToUse:
      "Startup, scale-up, scrappy product-engineering roles where shipping end-to-end matters more than depth in any single technology. JD signals like 'wear many hats', 'own the feature end-to-end', 'work directly with founders'.",
    angle:
      "Emphasize end-to-end delivery: cases where the candidate took something from idea to production, talked to customers, owned trade-offs. De-emphasize specific tech depth in favor of operator instincts.",
  },
  {
    name: "specialist-depth",
    label: "Specialist depth",
    whenToUse:
      "When the JD calls out a specific technology or capability that is rare and the CV genuinely has it (deep TypeScript, NestJS, performance work, GraphQL, AI integration, distributed systems, infra). The role is hiring for that depth specifically.",
    angle:
      "Go deep on the specialty in the opening. Cite a hard problem solved with that tech, with specifics (numbers, scale, before/after). Show that the candidate is hired for this thing, not adjacent to it.",
  },
  {
    name: "adjacent-transfer",
    label: "Adjacent transfer",
    whenToUse:
      "When the CV does not match the JD's primary stack but shows a pattern of moving between adjacent stacks successfully (e.g. NestJS dev applying to a Go role; React dev applying to a Vue role; backend dev moving to platform). The candidate has the conceptual skill, not the surface syntax.",
    angle:
      "Name the stack difference openly. Make the transfer credible by pointing to a previous, completed transfer in the candidate's history. Argue that the conceptual layer (architecture, debugging, system design) is the load-bearing skill, not the surface syntax.",
  },
];

export function formatStrategiesForPrompt(): string {
  return COVER_LETTER_STRATEGIES.map(
    (s, i) =>
      `${i + 1}. ${s.label} ("${s.name}")\n   When to use: ${s.whenToUse}\n   Angle: ${s.angle}`,
  ).join("\n\n");
}
