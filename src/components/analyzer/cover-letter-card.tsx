"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import type { CoverLetter } from "@/lib/schemas";

type Props = {
  letter: Partial<CoverLetter>;
  index: number;
};

export function CoverLetterCard({ letter, index }: Props) {
  const [copied, setCopied] = useState(false);
  const body = letter.body ?? "";
  const canCopy = body.length > 0;

  const onCopy = async () => {
    if (!canCopy) return;
    try {
      await navigator.clipboard.writeText(body);
      setCopied(true);
      toast.success(`Variant ${index + 1} copied`);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error("Could not copy. Select the text and copy manually.");
    }
  };

  return (
    <Card className="flex h-full flex-col">
      <CardHeader>
        <div className="flex items-start justify-between gap-3">
          <div className="space-y-1">
            <p className="text-muted-foreground text-xs font-medium tracking-wide uppercase">
              Variant {index + 1}
            </p>
            <CardTitle className="text-base leading-snug">
              {letter.label ?? (
                <span className="text-muted-foreground italic">Streaming…</span>
              )}
            </CardTitle>
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={onCopy}
            disabled={!canCopy}
            className="shrink-0"
          >
            {copied ? (
              <Check className="mr-1.5 h-3.5 w-3.5" />
            ) : (
              <Copy className="mr-1.5 h-3.5 w-3.5" />
            )}
            {copied ? "Copied" : "Copy"}
          </Button>
        </div>
        {letter.strategy ? (
          <CardDescription className="leading-relaxed">
            {letter.strategy}
          </CardDescription>
        ) : null}
      </CardHeader>
      <CardContent className="flex-1">
        {body ? (
          <pre className="font-sans text-sm leading-relaxed whitespace-pre-wrap">
            {body}
          </pre>
        ) : (
          <p className="text-muted-foreground text-sm italic">Streaming…</p>
        )}
      </CardContent>
    </Card>
  );
}
