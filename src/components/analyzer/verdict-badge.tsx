import { cn } from "@/lib/utils";
import type { Verdict } from "@/lib/schemas";

const STYLES: Record<
  Verdict,
  { className: string; emoji: string; text: string }
> = {
  green: {
    className:
      "border-green-500/30 bg-green-500/10 text-green-700 dark:text-green-300",
    emoji: "🟢",
    text: "Apply",
  },
  yellow: {
    className:
      "border-amber-500/30 bg-amber-500/10 text-amber-700 dark:text-amber-300",
    emoji: "🟡",
    text: "Stretch",
  },
  red: {
    className: "border-red-500/30 bg-red-500/10 text-red-700 dark:text-red-300",
    emoji: "🔴",
    text: "Skip",
  },
};

export function VerdictBadge({ verdict }: { verdict: Verdict }) {
  const s = STYLES[verdict];
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full border px-3 py-1 text-sm font-medium",
        s.className,
      )}
    >
      <span aria-hidden>{s.emoji}</span>
      {s.text}
    </span>
  );
}
