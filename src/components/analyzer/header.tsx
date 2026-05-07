import { SettingsDialog } from "./settings-dialog";

export function Header() {
  return (
    <header className="border-b">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-4">
        <div className="flex items-baseline gap-3">
          <h1 className="text-xl font-semibold tracking-tight">Resume Tailor</h1>
          <span className="text-muted-foreground text-xs">
            honest tailoring, no overclaim
          </span>
        </div>
        <SettingsDialog />
      </div>
    </header>
  );
}
