import { NextResponse } from "next/server";
import { z } from "zod";
import { streamObject } from "ai";
import { createAnthropic } from "@ai-sdk/anthropic";
import { createOpenAI } from "@ai-sdk/openai";
import { createGoogleGenerativeAI } from "@ai-sdk/google";

import { SYSTEM_PROMPT } from "@/lib/prompts/system";
import { buildUserPrompt } from "@/lib/prompts/user";
import { analysisSchema } from "@/lib/schemas";

export const runtime = "nodejs";
export const maxDuration = 60;

const requestSchema = z.object({
  cv: z.string().min(20).max(50_000),
  jd: z.string().min(20).max(20_000),
  apiKey: z.string().min(10),
  provider: z.enum(["anthropic", "openai", "google"]),
  model: z.string().min(3),
});

type ErrorBody = { error: string; message: string };

function jsonError(status: number, body: ErrorBody) {
  return NextResponse.json(body, { status });
}

export async function POST(req: Request) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return jsonError(400, {
      error: "invalid_json",
      message: "Request body must be valid JSON.",
    });
  }

  const parsed = requestSchema.safeParse(body);
  if (!parsed.success) {
    return jsonError(400, {
      error: "invalid_request",
      message: parsed.error.issues
        .map((i) => `${i.path.join(".") || "body"}: ${i.message}`)
        .join("; "),
    });
  }

  const { cv, jd, apiKey, provider, model: modelId } = parsed.data;

  const model =
    provider === "anthropic"
      ? createAnthropic({ apiKey })(modelId)
      : provider === "openai"
        ? createOpenAI({ apiKey })(modelId)
        : createGoogleGenerativeAI({ apiKey })(modelId);

  const result = streamObject({
    model,
    schema: analysisSchema,
    system: SYSTEM_PROMPT,
    prompt: buildUserPrompt({ cv, jd }),
    onError: ({ error }) => {
      console.error("[analyze] stream error:", error);
    },
  });

  return result.toTextStreamResponse();
}
