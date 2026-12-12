import { ArrowUpRight, Rss } from "lucide-react";
import { site, socials } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="mt-auto pt-24 pb-12 text-sm text-muted-foreground">
      <div className="flex flex-col gap-4 border-t border-dotted border-rule pt-6 sm:flex-row sm:items-center sm:justify-between">
        <ul className="flex flex-wrap gap-x-5 gap-y-2">
          {Object.values(socials).map(link => (
            <li key={link.label}>
              <a
                href={link.href}
                target={link.href.startsWith("http") ? "_blank" : undefined}
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-0.5 transition-colors hover:text-foreground"
              >
                {link.label}
                <ArrowUpRight
                  aria-hidden
                  strokeWidth={1.5}
                  className="size-3.5 opacity-60 transition-transform group-hover:translate-x-px group-hover:-translate-y-px"
                />
              </a>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-4">
          <a
            href="/rss.xml"
            className="inline-flex items-center gap-1.5 transition-colors hover:text-foreground"
          >
            <Rss aria-hidden strokeWidth={1.5} className="size-3.5" />
            RSS
          </a>
          <span>{site.author}</span>
        </div>
      </div>
    </footer>
  );
}
