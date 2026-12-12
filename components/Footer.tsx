import { SITE } from "@/lib/site";
import { SocialIcons } from "@/components/SocialIcons";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="flex items-center justify-between gap-5 pt-16">
      <SocialIcons variant="footer" />
      <p className="shrink-0 text-sm leading-[18px] text-muted-foreground">
        © {year} {SITE.author}
      </p>
    </footer>
  );
}
