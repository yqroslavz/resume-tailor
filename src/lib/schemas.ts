import { z } from "zod";

export const verdictSchema = z.enum(["green", "yellow", "red"]).describe(
  "Overall recommendation. green = clearly worth applying; yellow = real stretch but doable with the right cover letter; red = don't waste time, fundamental mismatch or hard killers present.",
);

export const coverLetterSchema = z.object({
  label: z
    .string()
    .min(3)
    .max(60)
    .describe(
      "Short human-readable name of the strategy used in this variant (3-6 words), e.g. 'Lead with shipped products' or 'Honest stretch on Rust'.",
    ),
  strategy: z
    .string()
    .min(20)
    .describe(
      "One sentence explaining what angle this variant takes and why it fits THIS specific CV+JD pair. Not a generic strategy description.",
    ),
  body: z
    .string()
    .min(600)
    .describe(
      "The cover letter body, 180-260 words, in the candidate's voice, in the same language as the job description. Concrete, references specific things from the CV, addresses the JD's top requirements, ends with a clear call to action. No corporate clichés.",
    ),
});

export const matchSchema = z.object({
  requirement: z
    .string()
    .min(5)
    .describe(
      "The specific JD requirement or signal being matched against. Quote or closely paraphrase the JD; do not invent generic categories.",
    ),
  evidence: z
    .string()
    .min(10)
    .describe(
      "Concrete evidence from the CV that satisfies the requirement: named project, named technology, years of experience, shipped output, measurable result. No vague soft skills.",
    ),
});

export const killerSchema = z.object({
  requirement: z
    .string()
    .min(5)
    .describe(
      "The hard JD requirement that the CV cannot meet. Quote or closely paraphrase the JD.",
    ),
  cvReality: z
    .string()
    .min(10)
    .describe(
      "What the CV actually shows for this requirement, making clear why this is a hard miss (e.g. 'Python does not appear anywhere in the CV; entire stack is TypeScript').",
    ),
});

export const analysisSchema = z.object({
  verdict: verdictSchema,
  verdictReasoning: z
    .string()
    .min(40)
    .describe(
      "2-4 sentences: state the verdict, the strongest reason for it, and the most important caveat.",
    ),
  matches: z
    .array(matchSchema)
    .min(3)
    .max(8)
    .describe(
      "Specific, evidence-backed mappings from CV to JD. Each item pairs a JD requirement with concrete CV evidence. No vague soft skills.",
    ),
  gaps: z
    .array(z.string().min(15))
    .min(0)
    .max(8)
    .describe(
      "Things the JD asks for that the CV does not directly demonstrate, but which the candidate could plausibly grow into or compensate for. Honest and specific. NOT killers (killers go in their own array).",
    ),
  killers: z
    .array(killerSchema)
    .min(0)
    .max(4)
    .describe(
      "Hard mismatches the CV cannot meet. Empty array if none. Do not invent killers. If killers.length >= 1, verdict cannot be 'green'.",
    ),
  coverLetters: z
    .array(coverLetterSchema)
    .length(2)
    .describe(
      "Exactly 2 cover letter variants taking DIFFERENT angles (not different tones). Use the provided strategy archetypes as inspiration; you may combine them or write a custom label that captures the angle for THIS pair. The two variants must differ in their opening hook and framing.",
    ),
});

export type Verdict = z.infer<typeof verdictSchema>;
export type Match = z.infer<typeof matchSchema>;
export type Killer = z.infer<typeof killerSchema>;
export type CoverLetter = z.infer<typeof coverLetterSchema>;
export type Analysis = z.infer<typeof analysisSchema>;

export type DeepPartial<T> = T extends Array<infer U>
  ? Array<DeepPartial<U> | undefined>
  : T extends object
    ? { [K in keyof T]?: DeepPartial<T[K]> }
    : T;

export type PartialAnalysis = DeepPartial<Analysis>;
