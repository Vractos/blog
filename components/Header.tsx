"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { NAV, SITE } from "@/lib/site";
import { ThemeToggle } from "@/components/ThemeToggle";

function isActive(pathname: string, href: string): boolean {
  if (href === "/posts") {
    return pathname === "/posts" || pathname.startsWith("/posts/");
  }
  return pathname === href;
}

export function Header() {
  const pathname = usePathname();

  return (
    <header className="flex items-center justify-between pb-12">
      <Link
        href="/"
        className="text-lg font-semibold tracking-tight text-foreground"
      >
        {SITE.title}
      </Link>
      <nav className="flex items-center gap-6" aria-label="Primary">
        {NAV.map((item) => {
          const active = isActive(pathname, item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={
                active
                  ? "text-sm font-medium leading-[18px] text-foreground underline decoration-1 underline-offset-4"
                  : "text-sm font-medium leading-[18px] text-muted transition-colors hover:text-foreground"
              }
              aria-current={active ? "page" : undefined}
            >
              {item.label}
            </Link>
          );
        })}
        <ThemeToggle />
      </nav>
    </header>
  );
}
