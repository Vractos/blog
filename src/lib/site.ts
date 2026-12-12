export const site = {
  url: "https://viniciusr.com",
  title: "Paulo Vinicius",
  author: "Paulo Vinicius",
  tagline: "A little space on the internet.",
  intro:
    "Where I collect my thoughts, document things I’m learning, share things I’m working on, and explore whatever else I find interesting. Nothing too serious.",
  description:
    "A little space on the internet to collect my thoughts, document things I’m learning, share things I’m working on, and explore whatever else I find interesting.",
  lang: "en",
  locale: "en_US",
  timezone: "America/Sao_Paulo",
  googleAnalyticsId: "G-XNY3M2GKLW",
} as const;

/** Light-mode colours for places that can't read CSS variables (OG images, theme-color). Mirrors globals.css. */
export const palette = {
  paper: "#fdfdfc",
  paperDark: "#19191a",
  ink: "#1f1f1e",
  muted: "#6b6b68",
  rule: "#cfcfcb",
  link: "#6d32d9",
} as const;

export const absoluteUrl = (path: string) => new URL(path, site.url).href;

export const nav = [
  { href: "/posts", label: "Posts" },
  { href: "/about", label: "About" },
] as const;

export const socials = {
  github: { label: "GitHub", href: "https://github.com/vractos" },
  x: { label: "X", href: "https://x.com/echovinr" },
  linkedin: {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/pauloviniciusr",
  },
  email: { label: "Email", href: "mailto:pauloviniciusrp9@gmail.com" },
} as const;
