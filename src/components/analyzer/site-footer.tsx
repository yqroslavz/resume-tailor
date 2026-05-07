import { GithubIcon, LinkedinIcon } from "@/components/icons/brand-icons";
import { SITE } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="border-border/60 mt-12 border-t">
      <div className="text-muted-foreground mx-auto flex w-full max-w-6xl flex-col items-center justify-between gap-3 px-6 py-6 text-xs sm:flex-row">
        <p>
          Built by{" "}
          <a
            href={SITE.author.linkedin}
            target="_blank"
            rel="noreferrer"
            className="hover:text-foreground underline-offset-2 hover:underline"
          >
            {SITE.author.name}
          </a>
          . No tracking. No accounts. Your key never leaves your browser
          except to call the model.
        </p>
        <div className="flex items-center gap-4">
          <a
            href={SITE.author.github}
            target="_blank"
            rel="noreferrer"
            className="hover:text-foreground inline-flex items-center gap-1.5"
          >
            <GithubIcon className="h-3.5 w-3.5" />
            GitHub
          </a>
          <a
            href={SITE.author.linkedin}
            target="_blank"
            rel="noreferrer"
            className="hover:text-foreground inline-flex items-center gap-1.5"
          >
            <LinkedinIcon className="h-3.5 w-3.5" />
            LinkedIn
          </a>
        </div>
      </div>
    </footer>
  );
}
