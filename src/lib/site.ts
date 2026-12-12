export const site = {
  url: "https://viniciusr.com",
  title: "Paulo Vinicius",
  author: "Paulo Vinicius",
  description: "A personal blog about coding, startups, and life.",
  lang: "en",
  locale: "en_US",
  timezone: "America/Sao_Paulo",
  repo: "https://github.com/vractos/blog",
  googleAnalyticsId: "G-XNY3M2GKLW",
} as const;

export const nav = [
  { href: "/posts", label: "Posts" },
  { href: "/about", label: "About" },
] as const;

export const socials = [
  { label: "GitHub", href: "https://github.com/vractos" },
  { label: "X", href: "https://x.com/echovinr" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/pauloviniciusr" },
  { label: "Email", href: "mailto:pauloviniciusrp9@gmail.com" },
] as const;
