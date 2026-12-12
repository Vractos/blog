export const SITE = {
  website: "https://viniciusr.com",
  author: "Paulo Vinicius",
  title: "Paulo Vinicius",
  description: "A personal blog about coding, startups, and life.",
  lang: "en",
  timezone: "America/Sao_Paulo",
  postsPerHome: 3,
} as const;

/** Flip to true to show Projects in nav/sitemap and stop redirecting /projects. */
export const SHOW_PROJECTS = false;

export const SOCIALS = {
  github: {
    href: "https://github.com/vractos",
    label: "GitHub",
  },
  x: {
    href: "https://x.com/echovinr",
    label: "X",
  },
  linkedin: {
    href: "https://www.linkedin.com/in/pauloviniciusr",
    label: "LinkedIn",
  },
  email: {
    href: "mailto:pauloviniciusrp9@gmail.com",
    label: "Email",
  },
  rss: {
    href: "/rss.xml",
    label: "RSS",
  },
} as const;

const NAV_ALL = [
  { href: "/posts", label: "Writing" },
  { href: "/projects", label: "Projects" },
  { href: "/about", label: "About" },
] as const;

export type NavItem = (typeof NAV_ALL)[number];

export const NAV: NavItem[] = NAV_ALL.filter(
  (item) => SHOW_PROJECTS || item.href !== "/projects",
);

/** Light-mode paper surface used by CSS tokens and OG images. */
export const THEME_LIGHT = {
  background: "#F6F1E7",
  foreground: "#1A1D21",
  muted: "#5C6470",
  accent: "#1D4E89",
} as const;
