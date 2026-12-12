export const SITE = {
  website: "https://viniciusr.com",
  author: "Paulo Vinicius",
  title: "Paulo Vinicius",
  description:
    "A personal blog about coding, startups, and life.",
  lang: "en",
  timezone: "America/Sao_Paulo",
  postsPerHome: 3,
} as const;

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

export const NAV = [
  { href: "/posts", label: "Writing" },
  { href: "/projects", label: "Projects" },
  { href: "/about", label: "About" },
] as const;
