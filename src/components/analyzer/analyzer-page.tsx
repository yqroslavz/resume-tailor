"use client";

import { useEffect, useState } from "react";
import { experimental_useObject as useObject } from "@ai-sdk/react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { analysisSchema } from "@/lib/schemas";
import { getActiveKey, useSettings } from "@/lib/use-settings";

import { Header } from "./header";
import { ResultPanel } from "./result-panel";

export function AnalyzerPage() {
  const { settings, hydrated } = useSettings();
  const [cv, setCv] = useState("");
  const [jd, setJd] = useState("");

  const { object, submit, isLoading, error, stop } = useObject({
    api: "/api/analyze",
    schema: analysisSchema,
  });

  useEffect(() => {
    if (error) {
      toast.error(error.message || "Analysis failed");
    }
  }, [error]);

  const hasInputs = cv.trim().length > 0 && jd.trim().length > 0;
  const hasKey = getActiveKey(settings).trim().length > 0;
  const canAnalyze = hydrated && hasInputs && hasKey && !isLoading;

  const onAnalyze = () => {
    submit({
      cv,
      jd,
      apiKey: getActiveKey(settings),
      provider: settings.provider,
      model: settings.model,
    });
  };

  const buttonLabel = !hydrated
    ? "Loading..."
    : isLoading
      ? "Analyzing..."
      : !hasKey
        ? "Set API key in settings →"
        : !hasInputs
          ? "Paste CV and job description"
          : "Analyze";

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="mx-auto w-full max-w-6xl flex-1 space-y-8 px-6 py-8">
        <div className="grid gap-6 md:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="cv">CV / Resume</Label>
            <Textarea
              id="cv"
              placeholder="Paste your CV here (markdown or plain text)..."
              value={cv}
              onChange={(e) => setCv(e.target.value)}
              disabled={isLoading}
              className="min-h-[420px] font-mono text-sm"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="jd">Job description</Label>
            <Textarea
              id="jd"
              placeholder="Paste the job description here..."
              value={jd}
              onChange={(e) => setJd(e.target.value)}
              disabled={isLoading}
              className="min-h-[420px] font-mono text-sm"
            />
          </div>
        </div>

        <div className="flex justify-center gap-3">
          <Button
            size="lg"
            disabled={!canAnalyze}
            onClick={onAnalyze}
            className="min-w-48"
          >
            {buttonLabel}
          </Button>
          {isLoading ? (
            <Button size="lg" variant="outline" onClick={() => stop()}>
              Stop
            </Button>
          ) : null}
        </div>

        <ResultPanel result={object ?? null} loading={isLoading} />
      </main>
    </div>
  );
}
