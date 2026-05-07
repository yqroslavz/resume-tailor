import { formatStrategiesForPrompt } from "./cover-letter-strategies";

type BuildUserPromptInput = {
  cv: string;
  jd: string;
};

export function buildUserPrompt({ cv, jd }: BuildUserPromptInput): string {
  return `# Job description

${jd.trim()}

# Candidate CV

${cv.trim()}

# Cover letter strategy archetypes (inspiration, not a fixed menu)

Use these as inspiration when choosing your two angles. You may pick two of them as-is, combine them, or write a custom label for an angle that better fits this specific CV+JD pair. The hard rule is that the two variants must take genuinely different angles, not different tones.

${formatStrategiesForPrompt()}

# Task

Produce the structured analysis. Remember:
- Every match must cite concrete CV evidence (requirement + evidence object).
- Killers must be real, not invented. If none, return []. Each killer is a requirement + cvReality object.
- Gaps must be honest (not killers, not soft-skill filler) — plain strings.
- Two cover letters, two DIFFERENT angles (different opening hook, different argument order), each tailored to this CV+JD pair.
- Write the cover letters in the same language as the job description.`;
}
