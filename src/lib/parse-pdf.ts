export const MAX_PDF_BYTES = 5 * 1024 * 1024;

export class PdfParseError extends Error {
  constructor(
    message: string,
    public readonly code:
      | "too_large"
      | "wrong_type"
      | "no_text"
      | "parse_failed",
  ) {
    super(message);
    this.name = "PdfParseError";
  }
}

export async function extractTextFromPdf(file: File): Promise<string> {
  if (file.type && file.type !== "application/pdf") {
    throw new PdfParseError("Only PDF files are supported.", "wrong_type");
  }
  if (file.size > MAX_PDF_BYTES) {
    throw new PdfParseError(
      `PDF is larger than ${MAX_PDF_BYTES / 1024 / 1024} MB.`,
      "too_large",
    );
  }

  const { extractText, getDocumentProxy } = await import("unpdf");
  const buffer = await file.arrayBuffer();

  let text: string;
  try {
    const pdf = await getDocumentProxy(new Uint8Array(buffer));
    const result = await extractText(pdf, { mergePages: true });
    text = result.text.trim();
  } catch (err) {
    throw new PdfParseError(
      err instanceof Error ? err.message : "Failed to parse PDF.",
      "parse_failed",
    );
  }

  if (!text) {
    throw new PdfParseError(
      "No extractable text — this PDF may be a scan. Paste the CV manually.",
      "no_text",
    );
  }
  return text;
}
