import { Suspense } from "react";
import Link from "next/link";
import { site, nav } from "@/lib/site";
import { NavLinks } from "@/components/nav-links";
import { ThemeToggle } from "@/components/theme-toggle";

/**
 * Two text links and a theme toggle fit on the narrowest phones,
 * so there is no burger menu: everything stays one tap away.
 */
export function SiteHeader() {
  return (
    <header className="flex items-center justify-between gap-4 pt-10 pb-16 sm:pt-16 sm:pb-20">
      <Link
        href="/"
        className="-mx-1 rounded-md px-1 text-[1.0625rem] font-semibold tracking-[-0.035em]"
      >
        {site.title}
      </Link>
      <nav
        aria-label="Main"
        className="-mr-2 flex items-center gap-0.5 text-sm"
      >
        <Suspense
          fallback={nav.map(item => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-md px-2 py-1.5 text-muted-foreground"
            >
              {item.label}
            </Link>
          ))}
        >
          <NavLinks />
        </Suspense>
        <ThemeToggle />
      </nav>
    </header>
  );
}
