import type { ReactNode } from "react";
import { Mail, Rss } from "lucide-react";
import { SOCIALS } from "@/lib/site";

type IconLink = {
  href: string;
  label: string;
  external?: boolean;
  icon: ReactNode;
};

function GitHubIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden
    >
      <path
        d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function XIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      width="18"
      height="18"
      viewBox="0 0 24 24"
      aria-hidden
    >
      <path
        d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.227-8.26L1.61 2.25H8.08l4.253 5.622L18.244 2.25zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77z"
        fill="currentColor"
      />
    </svg>
  );
}

function LinkedInIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden
    >
      <path
        d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M2 9h4v12H2z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="4" cy="4" r="2" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

const iconClass = "text-current";

export function SocialIcons({
  variant = "profile",
}: {
  variant?: "profile" | "footer";
}) {
  const links: IconLink[] =
    variant === "footer"
      ? [
          {
            href: SOCIALS.rss.href,
            label: SOCIALS.rss.label,
            icon: <Rss className={iconClass} size={20} strokeWidth={1.5} />,
          },
          {
            href: SOCIALS.github.href,
            label: SOCIALS.github.label,
            external: true,
            icon: <GitHubIcon className={iconClass} />,
          },
          {
            href: SOCIALS.x.href,
            label: SOCIALS.x.label,
            external: true,
            icon: <XIcon className={iconClass} />,
          },
        ]
      : [
          {
            href: SOCIALS.github.href,
            label: SOCIALS.github.label,
            external: true,
            icon: <GitHubIcon className={iconClass} />,
          },
          {
            href: SOCIALS.x.href,
            label: SOCIALS.x.label,
            external: true,
            icon: <XIcon className={iconClass} />,
          },
          {
            href: SOCIALS.linkedin.href,
            label: SOCIALS.linkedin.label,
            external: true,
            icon: <LinkedInIcon className={iconClass} />,
          },
          {
            href: SOCIALS.email.href,
            label: SOCIALS.email.label,
            icon: <Mail className={iconClass} size={20} strokeWidth={1.5} />,
          },
        ];

  const colorClass =
    variant === "footer"
      ? "text-muted-foreground hover:text-primary"
      : "text-foreground hover:text-primary";

  return (
    <div className="flex items-center gap-1">
      {links.map((link) => (
        <a
          key={link.label}
          href={link.href}
          aria-label={link.label}
          className={`inline-flex size-9 items-center justify-center transition-colors ${colorClass}`}
          {...(link.external
            ? { target: "_blank", rel: "noopener noreferrer" }
            : {})}
        >
          {link.icon}
        </a>
      ))}
    </div>
  );
}

export function FindMeOn() {
  return (
    <div className="flex items-center gap-3 pt-2">
      <span className="shrink-0 text-sm leading-[18px] text-muted-foreground">
        Find me on
      </span>
      <SocialIcons variant="profile" />
    </div>
  );
}
