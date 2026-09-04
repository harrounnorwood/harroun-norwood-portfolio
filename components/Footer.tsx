import { Github, Linkedin } from "lucide-react";
import { profile } from "@/data/content";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-canvasLine px-6 py-8 dark:border-dark-line md:px-12">
      <div className="mx-auto flex max-w-content flex-col items-center justify-between gap-4 sm:flex-row">
        {/* Wordmark */}
        <a
          href="#"
          className="font-mono text-sm font-medium tracking-tight text-ink dark:text-dark-ink"
        >
          {profile.name.toLowerCase()}
          <span className="text-action">.norwood</span>
        </a>

        {/* Social links */}
        <div className="flex items-center gap-4">
          <a
            href={profile.socials.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="text-muted transition-colors hover:text-action dark:text-dark-muted dark:hover:text-action"
          >
            <Linkedin size={16} />
          </a>
          <a
            href={profile.socials.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="text-muted transition-colors hover:text-action dark:text-dark-muted dark:hover:text-action"
          >
            <Github size={16} />
          </a>
          <a
            href={profile.socials.upwork}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Upwork"
            className="font-mono text-xs font-medium text-muted transition-colors hover:text-action dark:text-dark-muted dark:hover:text-action"
          >
            Upwork
          </a>
          <a
            href={profile.socials.onlinejobs}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="OnlineJobs.ph"
            className="font-mono text-xs font-medium text-muted transition-colors hover:text-action dark:text-dark-muted dark:hover:text-action"
          >
            OJ.ph
          </a>
        </div>

        {/* Back to top + copyright */}
        <div className="flex items-center gap-4">
          <p className="hidden font-mono text-xs text-muted dark:text-dark-muted sm:block">
            &copy; {year} {profile.name}
          </p>
          <a
            href="#"
            className="font-mono text-xs text-muted transition-colors hover:text-ink dark:text-dark-muted dark:hover:text-dark-ink"
          >
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
