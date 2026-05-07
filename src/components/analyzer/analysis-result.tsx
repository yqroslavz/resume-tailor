import { AlertTriangle, CheckCircle2, XCircle } from "lucide-react";
import type { ReactNode } from "react";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import type {
  CoverLetter,
  Killer,
  Match,
  PartialAnalysis,
  Verdict,
} from "@/lib/schemas";

import { CoverLetterCard } from "./cover-letter-card";
import { VerdictBadge } from "./verdict-badge";

type Props = {
  analysis: PartialAnalysis;
  loading: boolean;
};

export function AnalysisResult({ analysis, loading }: Props) {
  const matches = compactObjects<Match>(analysis.matches);
  const gaps = compactStrings(analysis.gaps);
  const killers = compactObjects<Killer>(analysis.killers);
  const coverLetters = compactObjects<CoverLetter>(analysis.coverLetters);

  return (
    <div className="space-y-6">
      {(analysis.verdict || analysis.verdictReasoning) && (
        <Card>
          <CardContent className="space-y-4 py-6">
            {analysis.verdict ? (
              <VerdictBadge verdict={analysis.verdict as Verdict} />
            ) : null}
            {analysis.verdictReasoning ? (
              <p className="text-sm leading-relaxed">
                {analysis.verdictReasoning}
              </p>
            ) : null}
          </CardContent>
        </Card>
      )}

      <div className="grid gap-4 md:grid-cols-3">
        <SectionCard
          title="Matches"
          icon={
            <CheckCircle2 className="h-4 w-4 text-green-600 dark:text-green-400" />
          }
          items={matches}
          loading={loading}
          emptyText="No strong matches identified."
          renderItem={(m) => (
            <div className="space-y-1">
              {m.requirement ? (
                <p className="text-sm font-medium leading-snug">
                  {m.requirement}
                </p>
              ) : null}
              {m.evidence ? (
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {m.evidence}
                </p>
              ) : null}
            </div>
          )}
        />

        <SectionCard
          title="Gaps"
          icon={
            <AlertTriangle className="h-4 w-4 text-amber-600 dark:text-amber-400" />
          }
          items={gaps}
          loading={loading}
          emptyText="No notable gaps."
          renderItem={(g) => <p className="text-sm leading-relaxed">{g}</p>}
        />

        <SectionCard
          title="Killers"
          icon={<XCircle className="h-4 w-4 text-red-600 dark:text-red-400" />}
          items={killers}
          loading={loading}
          emptyText="No killers — clean fit on hard requirements."
          renderItem={(k) => (
            <div className="space-y-1">
              {k.requirement ? (
                <p className="text-sm font-medium leading-snug">
                  {k.requirement}
                </p>
              ) : null}
              {k.cvReality ? (
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {k.cvReality}
                </p>
              ) : null}
            </div>
          )}
        />
      </div>

      {(coverLetters.length > 0 || loading) && (
        <div className="space-y-4">
          <h2 className="text-lg font-semibold tracking-tight">
            Cover letter variants
          </h2>
          <div className="grid gap-4 md:grid-cols-2">
            {coverLetters.map((letter, i) => (
              <CoverLetterCard key={i} letter={letter} index={i} />
            ))}
            {loading && coverLetters.length < 2
              ? Array.from({ length: 2 - coverLetters.length }).map((_, i) => (
                  <CoverLetterPlaceholder key={`p-${i}`} />
                ))
              : null}
          </div>
        </div>
      )}
    </div>
  );
}

type SectionCardProps<T> = {
  title: string;
  icon: ReactNode;
  items: T[];
  loading: boolean;
  emptyText: string;
  renderItem: (item: T, index: number) => ReactNode;
};

function SectionCard<T>({
  title,
  icon,
  items,
  loading,
  emptyText,
  renderItem,
}: SectionCardProps<T>) {
  const showEmpty = items.length === 0 && !loading;
  const showStreaming = items.length === 0 && loading;

  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center gap-2 text-sm font-medium">
          {icon}
          {title}
          <span className="text-muted-foreground ml-auto text-xs font-normal">
            {items.length}
          </span>
        </CardTitle>
      </CardHeader>
      <CardContent>
        {showEmpty ? (
          <p className="text-muted-foreground text-sm italic">{emptyText}</p>
        ) : showStreaming ? (
          <p className="text-muted-foreground text-sm italic">Streaming…</p>
        ) : (
          <ul className="space-y-3">
            {items.map((item, i) => (
              <li key={i}>{renderItem(item, i)}</li>
            ))}
          </ul>
        )}
      </CardContent>
    </Card>
  );
}

function CoverLetterPlaceholder() {
  return (
    <Card className="flex h-full flex-col">
      <CardHeader>
        <p className="text-muted-foreground text-xs font-medium tracking-wide uppercase">
          Variant
        </p>
        <p className="text-muted-foreground text-sm italic">Streaming…</p>
      </CardHeader>
      <CardContent className="text-muted-foreground flex-1 text-sm" />
    </Card>
  );
}

function compactObjects<T>(
  items: ReadonlyArray<Partial<T> | undefined> | undefined,
): Partial<T>[] {
  if (!items) return [];
  return items.filter((x): x is Partial<T> => x != null);
}

function compactStrings(
  items: ReadonlyArray<string | undefined> | undefined,
): string[] {
  if (!items) return [];
  return items.filter((x): x is string => typeof x === "string" && x.length > 0);
}
