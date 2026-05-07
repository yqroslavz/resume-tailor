"use client";

import { useCallback, useEffect, useState } from "react";
import { experimental_useObject as useObject } from "@ai-sdk/react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { analysisSchema } from "@/lib/schemas";
import { getActiveKey, useSettings } from "@/lib/use-settings";

import { Header } from "./header";
import { HeroSection } from "./hero-section";
import { PdfUploadButton } from "./pdf-upload-button";
import { ResultPanel } from "./result-panel";
import { SiteFooter } from "./site-footer";

export function AnalyzerPage() {
  const { settings, hydrated } = useSettings();
  const [cv, setCv] = useState("");
  const [jd, setJd] = useState("");
  const [cleared, setCleared] = useState(false);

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
  const visibleResult = cleared ? null : (object ?? null);
  const hasSomethingToClear =
    cv.length > 0 || jd.length > 0 || visibleResult !== null;

  const onAnalyze = useCallback(() => {
    if (!hasInputs || !hasKey || isLoading) return;
    setCleared(false);
    submit({
      cv,
      jd,
      apiKey: getActiveKey(settings),
      provider: settings.provider,
      model: settings.model,
    });
  }, [cv, jd, hasInputs, hasKey, isLoading, settings, submit]);

  const onClear = () => {
    if (isLoading) stop();
    setCv("");
    setJd("");
    setCleared(true);
  };

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "Enter") {
        e.preventDefault();
        onAnalyze();
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [onAnalyze]);

  const shortcutHint =
    typeof navigator !== "undefined" && /Mac/i.test(navigator.platform)
      ? "⌘"
      : "Ctrl";

  const buttonLabel = !hydrated
    ? "Loading..."
    : isLoading
      ? "Analyzing..."
      : !hasKey
        ? "Set API key in settings →"
        : !hasInputs
          ? "Paste CV and job description"
          : `Analyze (${shortcutHint}+Enter)`;

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="mx-auto w-full max-w-6xl flex-1 space-y-10 px-6 py-8">
        <HeroSection />
        <div className="grid gap-6 md:grid-cols-2">
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <Label htmlFor="cv">CV / Resume</Label>
              <PdfUploadButton onText={setCv} disabled={isLoading} />
            </div>
            <Textarea
              id="cv"
              placeholder="Paste your CV here (markdown or plain text), or upload a PDF..."
              value={cv}
              onChange={(e) => setCv(e.target.value)}
              disabled={isLoading}
              className="max-h-[60vh] min-h-[420px] resize-y overflow-auto font-mono text-sm"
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
              className="max-h-[60vh] min-h-[420px] resize-y overflow-auto font-mono text-sm"
            />
          </div>
        </div>

        <div className="flex flex-wrap justify-center gap-3">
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
          {!isLoading && hasSomethingToClear ? (
            <Button size="lg" variant="ghost" onClick={onClear}>
              Clear
            </Button>
          ) : null}
        </div>

        <ResultPanel
          result={visibleResult}
          loading={isLoading}
          onRetry={canAnalyze ? onAnalyze : undefined}
        />
      </main>
      <SiteFooter />
    </div>
  );
}
