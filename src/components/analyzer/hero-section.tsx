import { KeyRound, ScanSearch, Split } from "lucide-react";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { GithubIcon } from "@/components/icons/brand-icons";
import { SITE } from "@/lib/site";

const FEATURES = [
  {
    icon: ScanSearch,
    title: "Anti-overclaim by design",
    body: "Every analysis surfaces matches, honest gaps and hard killers. The verdict downgrades when killers are present — no optimistic spin.",
  },
  {
    icon: Split,
    title: "Two cover letters, different angles",
    body: "Not different tones — different strategies (lead with strengths, honest stretch, domain match…). Pick the one that fits the role.",
  },
  {
    icon: KeyRound,
    title: "Bring your own key",
    body: "Your Anthropic or OpenAI key stays in your browser. No accounts, no database, no analytics — the tool costs you only the model tokens.",
  },
] as const;

export function HeroSection() {
  return (
    <section className="space-y-6">
      <div className="space-y-3 text-center">
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
          {SITE.name}
        </h1>
        <p className="text-muted-foreground mx-auto max-w-2xl text-sm leading-relaxed sm:text-base">
          Paste a CV and a job description. Get a verdict, evidence-backed
          matches, honest gaps, hard killers and two cover letter variants
          with different angles — streamed live as the model thinks.
        </p>
        <div className="flex justify-center pt-1">
          <a
            href={SITE.author.github}
            target="_blank"
            rel="noreferrer"
            className="text-muted-foreground hover:text-foreground inline-flex items-center gap-1.5 text-xs"
          >
            <GithubIcon className="h-3.5 w-3.5" />
            View source on GitHub
          </a>
        </div>
      </div>

      <div className="grid gap-3 md:grid-cols-3">
        {FEATURES.map((f) => (
          <Card key={f.title}>
            <CardHeader className="pb-2">
              <CardTitle className="flex items-center gap-2 text-sm font-medium">
                <f.icon className="text-foreground/70 h-4 w-4" />
                {f.title}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription className="leading-relaxed">
                {f.body}
              </CardDescription>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}
