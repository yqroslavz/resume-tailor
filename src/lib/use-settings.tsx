"use client";

import { useSyncExternalStore } from "react";

export type Provider = "anthropic" | "openai" | "google";

export type Settings = {
  apiKeys: Record<Provider, string>;
  provider: Provider;
  model: string;
};

export const MODEL_OPTIONS: Record<Provider, { value: string; label: string }[]> = {
  anthropic: [
    { value: "claude-sonnet-4-6", label: "Claude Sonnet 4.6 (recommended)" },
    { value: "claude-opus-4-7", label: "Claude Opus 4.7 (best quality)" },
    { value: "claude-haiku-4-5-20251001", label: "Claude Haiku 4.5 (fast & cheap)" },
  ],
  openai: [
    { value: "gpt-4o-mini", label: "GPT-4o mini (recommended)" },
    { value: "gpt-4o", label: "GPT-4o" },
  ],
  google: [
    { value: "gemini-2.5-flash", label: "Gemini 2.5 Flash (free tier, recommended)" },
    { value: "gemini-2.5-pro", label: "Gemini 2.5 Pro (best quality)" },
    { value: "gemini-2.0-flash", label: "Gemini 2.0 Flash (fast)" },
  ],
};

const DEFAULT_SETTINGS: Settings = {
  apiKeys: { anthropic: "", openai: "", google: "" },
  provider: "anthropic",
  model: MODEL_OPTIONS.anthropic[0].value,
};

const STORAGE_KEY = "resume-tailor:settings";

type LegacySettings = {
  apiKey?: string;
  apiKeys?: Partial<Record<Provider, string>>;
  provider?: Provider;
  model?: string;
};

function migrate(raw: LegacySettings): Settings {
  const provider: Provider = raw.provider ?? DEFAULT_SETTINGS.provider;
  const model = raw.model ?? MODEL_OPTIONS[provider][0].value;
  const apiKeys: Record<Provider, string> = {
    anthropic: raw.apiKeys?.anthropic ?? "",
    openai: raw.apiKeys?.openai ?? "",
    google: raw.apiKeys?.google ?? "",
  };
  if (raw.apiKey && !apiKeys[provider]) {
    apiKeys[provider] = raw.apiKey;
  }
  return { apiKeys, provider, model };
}

function loadFromStorage(): Settings {
  if (typeof window === "undefined") return DEFAULT_SETTINGS;
  const raw = window.localStorage.getItem(STORAGE_KEY);
  if (!raw) return DEFAULT_SETTINGS;
  try {
    return migrate(JSON.parse(raw) as LegacySettings);
  } catch {
    return DEFAULT_SETTINGS;
  }
}

type StoreSnapshot = { settings: Settings; hydrated: boolean };

const INITIAL_SNAPSHOT: StoreSnapshot = {
  settings: DEFAULT_SETTINGS,
  hydrated: false,
};

let snapshot: StoreSnapshot = INITIAL_SNAPSHOT;
const listeners = new Set<() => void>();

function emit() {
  listeners.forEach((l) => l());
}

function getSnapshot(): StoreSnapshot {
  return snapshot;
}

function getServerSnapshot(): StoreSnapshot {
  return INITIAL_SNAPSHOT;
}

function subscribe(callback: () => void): () => void {
  if (!snapshot.hydrated) {
    snapshot = { settings: loadFromStorage(), hydrated: true };
  }
  listeners.add(callback);

  const onStorage = (e: StorageEvent) => {
    if (e.key === STORAGE_KEY) {
      snapshot = { settings: loadFromStorage(), hydrated: true };
      emit();
    }
  };
  window.addEventListener("storage", onStorage);

  return () => {
    listeners.delete(callback);
    window.removeEventListener("storage", onStorage);
  };
}

export function updateSettings(patch: Partial<Settings>): void {
  const next = { ...snapshot.settings, ...patch };
  snapshot = { settings: next, hydrated: true };
  if (typeof window !== "undefined") {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  }
  emit();
}

type UseSettingsReturn = {
  settings: Settings;
  hydrated: boolean;
  update: (patch: Partial<Settings>) => void;
};

export function useSettings(): UseSettingsReturn {
  const state = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  return {
    settings: state.settings,
    hydrated: state.hydrated,
    update: updateSettings,
  };
}

export function getActiveKey(settings: Settings): string {
  return settings.apiKeys[settings.provider];
}
