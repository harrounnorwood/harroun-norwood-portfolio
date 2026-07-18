import { profile } from "@/data/content";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-canvasLine px-6 py-8 dark:border-dark-line md:px-12">
      <div className="mx-auto flex max-w-content flex-col items-center justify-between gap-3 text-center sm:flex-row sm:text-left">
        <a
          href="#"
          className="font-mono text-sm font-medium tracking-tight text-ink dark:text-dark-ink"
        >
          {profile.name.toLowerCase()}
          <span className="text-action">.dev</span>
        </a>

        <p className="font-mono text-xs text-muted dark:text-dark-muted">
          &copy; {year} {profile.name} &mdash; Built with Next.js &amp; Tailwind CSS
        </p>

        <a
          href="#"
          className="font-mono text-xs text-muted transition-colors hover:text-ink dark:text-dark-muted dark:hover:text-dark-ink"
        >
          Back to top ↑
        </a>
      </div>
    </footer>
  );
}
