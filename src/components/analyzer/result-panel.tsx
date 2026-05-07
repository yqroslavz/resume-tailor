import { RotateCcw } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import type { Analysis, PartialAnalysis } from "@/lib/schemas";

import { AnalysisResult } from "./analysis-result";

type Props = {
  result: PartialAnalysis | null;
  loading: boolean;
  onRetry?: () => void;
};

export function ResultPanel({ result, loading, onRetry }: Props) {
  if (!result) {
    if (loading) return <ResultPending />;
    return <ResultEmpty />;
  }
  return (
    <div className="space-y-4">
      <AnalysisResult analysis={result} loading={loading} />
      {!loading && onRetry ? (
        <div className="flex justify-center">
          <Button variant="outline" size="sm" onClick={onRetry}>
            <RotateCcw className="mr-1.5 h-3.5 w-3.5" />
            Re-run analysis
          </Button>
        </div>
      ) : null}
    </div>
  );
}

function ResultEmpty() {
  return (
    <div className="space-y-3">
      <div className="text-muted-foreground flex items-center justify-between text-xs uppercase tracking-wide">
        <span>Example output</span>
        <span className="italic normal-case">
          Results appear here once you run an analysis
        </span>
      </div>
      <div
        aria-hidden
        className="pointer-events-none select-none opacity-60 [mask-image:linear-gradient(to_bottom,black_0%,black_60%,transparent_100%)]"
      >
        <AnalysisResult analysis={EXAMPLE_ANALYSIS} loading={false} />
      </div>
    </div>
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

const EXAMPLE_ANALYSIS: Analysis = {
  verdict: "yellow",
  verdictReasoning:
    "Strong frontend engineering signal but the role explicitly asks for production GraphQL experience, which the CV does not show. Worth applying with a cover letter that acknowledges the gap honestly.",
  matches: [
    {
      requirement: "5+ years building user-facing React applications",
      evidence:
        "Six years on React across two product companies, including a rewrite from Angular to React 18 cited in the CV.",
    },
    {
      requirement: "Experience leading a small team",
      evidence:
        "Tech-lead role for a four-engineer squad shipping the billing redesign at Acme Corp.",
    },
    {
      requirement: "TypeScript in production",
      evidence:
        "Entire current stack is TypeScript strict mode; CV mentions migrating ~80k LoC to strict.",
    },
  ],
  gaps: [
    "GraphQL — CV references REST throughout; no Apollo or urql experience listed.",
    "Design system ownership — contributed to one but did not lead.",
  ],
  killers: [],
  coverLetters: [
    {
      label: "Lead with shipped products",
      strategy:
        "Open on the billing redesign you shipped to anchor credibility before addressing the GraphQL gap.",
      body: "Example body — opens with the shipped redesign, names the metric, then names the GraphQL gap directly and how you'd close it in the first month.",
    },
    {
      label: "Honest stretch on GraphQL",
      strategy:
        "Acknowledge the GraphQL gap up front, then pivot to the REST/TS depth that proves you'll pick it up fast.",
      body: "Example body — acknowledges the gap in sentence one, then walks through the REST schema work and TypeScript migration as evidence of fast ramp.",
    },
  ],
};
