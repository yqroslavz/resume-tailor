"use client";

import { useEffect, useState } from "react";
import { Eye, EyeOff, Settings as SettingsIcon } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

import {
  MODEL_OPTIONS,
  type Provider,
  type Settings,
  useSettings,
} from "@/lib/use-settings";

export function SettingsDialog() {
  const { settings, update, hydrated } = useSettings();
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState<Settings>(settings);
  const [showKey, setShowKey] = useState(false);

  useEffect(() => {
    if (open) {
      setDraft(settings);
      setShowKey(false);
    }
  }, [open, settings]);

  const onProviderChange = (value: string) => {
    const provider = value as Provider;
    setDraft({
      ...draft,
      provider,
      model: MODEL_OPTIONS[provider][0].value,
    });
  };

  const onKeyChange = (value: string) => {
    setDraft({
      ...draft,
      apiKeys: { ...draft.apiKeys, [draft.provider]: value },
    });
  };

  const onSave = () => {
    update(draft);
    toast.success("Settings saved to this browser");
    setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="ghost" size="icon" aria-label="Open settings">
          <SettingsIcon className="h-5 w-5" />
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Settings</DialogTitle>
          <DialogDescription>
            Bring your own API key. Keys are stored only in this browser&apos;s
            localStorage and sent only to the selected provider.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-5 py-2">
          <div className="space-y-2">
            <Label>Provider</Label>
            <Tabs value={draft.provider} onValueChange={onProviderChange}>
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="anthropic">Anthropic</TabsTrigger>
                <TabsTrigger value="openai">OpenAI</TabsTrigger>
              </TabsList>
            </Tabs>
          </div>

          <div className="space-y-2">
            <Label htmlFor="model">Model</Label>
            <select
              id="model"
              value={draft.model}
              onChange={(e) => setDraft({ ...draft, model: e.target.value })}
              className="border-input bg-background ring-offset-background focus-visible:ring-ring flex h-9 w-full rounded-md border px-3 py-1 text-sm shadow-sm focus-visible:ring-1 focus-visible:outline-none"
            >
              {MODEL_OPTIONS[draft.provider].map((m) => (
                <option key={m.value} value={m.value}>
                  {m.label}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="apiKey">
              {draft.provider === "anthropic"
                ? "Anthropic API key"
                : "OpenAI API key"}
            </Label>
            <div className="relative">
              <Input
                id="apiKey"
                type={showKey ? "text" : "password"}
                autoComplete="off"
                spellCheck={false}
                placeholder={
                  draft.provider === "anthropic" ? "sk-ant-..." : "sk-..."
                }
                value={draft.apiKeys[draft.provider]}
                onChange={(e) => onKeyChange(e.target.value)}
                className="pr-10 font-mono"
              />
              <button
                type="button"
                onClick={() => setShowKey((v) => !v)}
                aria-label={showKey ? "Hide key" : "Show key"}
                className="text-muted-foreground hover:text-foreground absolute top-1/2 right-2 -translate-y-1/2"
              >
                {showKey ? (
                  <EyeOff className="h-4 w-4" />
                ) : (
                  <Eye className="h-4 w-4" />
                )}
              </button>
            </div>
            <p className="text-muted-foreground text-xs">
              Each provider stores its own key. Switching providers does not
              share or overwrite keys.
            </p>
          </div>
        </div>

        <DialogFooter>
          <Button onClick={onSave} disabled={!hydrated}>
            Save to localStorage
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
