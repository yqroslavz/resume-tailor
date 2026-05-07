"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

export type Provider = "anthropic" | "openai";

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
};

const DEFAULT_SETTINGS: Settings = {
  apiKeys: { anthropic: "", openai: "" },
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
  };
  if (raw.apiKey && !apiKeys[provider]) {
    apiKeys[provider] = raw.apiKey;
  }
  return { apiKeys, provider, model };
}

function readFromStorage(): Settings | null {
  if (typeof window === "undefined") return null;
  const raw = window.localStorage.getItem(STORAGE_KEY);
  if (!raw) return null;
  try {
    return migrate(JSON.parse(raw) as LegacySettings);
  } catch {
    return null;
  }
}

type SettingsContextValue = {
  settings: Settings;
  update: (patch: Partial<Settings>) => void;
  hydrated: boolean;
};

const SettingsContext = createContext<SettingsContextValue | null>(null);

export function SettingsProvider({ children }: { children: ReactNode }) {
  const [settings, setSettings] = useState<Settings>(DEFAULT_SETTINGS);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const stored = readFromStorage();
    if (stored) setSettings(stored);
    setHydrated(true);
  }, []);

  const update = useCallback((patch: Partial<Settings>) => {
    setSettings((prev) => {
      const next = { ...prev, ...patch };
      if (typeof window !== "undefined") {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      }
      return next;
    });
  }, []);

  return (
    <SettingsContext.Provider value={{ settings, update, hydrated }}>
      {children}
    </SettingsContext.Provider>
  );
}

export function useSettings(): SettingsContextValue {
  const ctx = useContext(SettingsContext);
  if (!ctx) {
    throw new Error("useSettings must be used inside <SettingsProvider>");
  }
  return ctx;
}

export function getActiveKey(settings: Settings): string {
  return settings.apiKeys[settings.provider];
}
