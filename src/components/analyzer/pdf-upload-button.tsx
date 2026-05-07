"use client";

import { useRef, useState } from "react";
import { FileUp, Loader2 } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { extractTextFromPdf, PdfParseError } from "@/lib/parse-pdf";

export function PdfUploadButton({
  onText,
  disabled,
}: {
  onText: (text: string) => void;
  disabled?: boolean;
}) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [parsing, setParsing] = useState(false);

  const onPick = async (file: File) => {
    setParsing(true);
    try {
      const text = await extractTextFromPdf(file);
      onText(text);
      toast.success(`Extracted ${text.length.toLocaleString()} chars from ${file.name}`);
    } catch (err) {
      const message =
        err instanceof PdfParseError
          ? err.message
          : err instanceof Error
            ? err.message
            : "Failed to read PDF";
      toast.error(message);
    } finally {
      setParsing(false);
      if (inputRef.current) inputRef.current.value = "";
    }
  };

  return (
    <>
      <input
        ref={inputRef}
        type="file"
        accept="application/pdf,.pdf"
        className="hidden"
        onChange={(e) => {
          const file = e.target.files?.[0];
          if (file) onPick(file);
        }}
      />
      <Button
        type="button"
        variant="ghost"
        size="sm"
        disabled={disabled || parsing}
        onClick={() => inputRef.current?.click()}
        className="h-7 gap-1.5 text-xs"
      >
        {parsing ? (
          <Loader2 className="h-3.5 w-3.5 animate-spin" />
        ) : (
          <FileUp className="h-3.5 w-3.5" />
        )}
        {parsing ? "Parsing..." : "Upload PDF"}
      </Button>
    </>
  );
}
