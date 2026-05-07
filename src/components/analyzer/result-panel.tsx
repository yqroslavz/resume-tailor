import { Card, CardContent } from "@/components/ui/card";
import type { PartialAnalysis } from "@/lib/schemas";

import { AnalysisResult } from "./analysis-result";

type Props = {
  result: PartialAnalysis | null;
  loading: boolean;
};

export function ResultPanel({ result, loading }: Props) {
  if (!result) {
    if (loading) return <ResultPending />;
    return <ResultEmpty />;
  }
  return <AnalysisResult analysis={result} loading={loading} />;
}

function ResultEmpty() {
  return (
    <Card>
      <CardContent className="text-muted-foreground py-16 text-center text-sm">
        Verdict, matches, gaps, killers and cover letter variants will appear
        here once you run an analysis.
      </CardContent>
    </Card>
  );
}

function ResultPending() {
  return (
    <Card>
      <CardContent className="text-muted-foreground flex items-center justify-center gap-3 py-16 text-sm">
        <span className="inline-flex gap-1">
          <Dot delay="0ms" />
          <Dot delay="150ms" />
          <Dot delay="300ms" />
        </span>
        Streaming analysis…
      </CardContent>
    </Card>
  );
}

function Dot({ delay }: { delay: string }) {
  return (
    <span
      className="bg-foreground/60 inline-block h-1.5 w-1.5 animate-pulse rounded-full"
      style={{ animationDelay: delay }}
    />
  );
}
