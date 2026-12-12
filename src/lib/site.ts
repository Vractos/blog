export const site = {
  url: "https://viniciusr.com",
  title: "Paulo Vinicius",
  author: "Paulo Vinicius",
  tagline: "Notes on code, startups and the stuff in between.",
  description: "A personal blog about coding, startups, and life.",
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
