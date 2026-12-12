"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { nav } from "@/lib/site";
import { cn } from "@/lib/utils";

/** Nav links; `pathname` is null while it isn't known yet (prerendered shell). */
export function NavItems({ pathname }: { pathname: string | null }) {
  return nav.map(item => {
    const active =
      pathname === item.href || !!pathname?.startsWith(`${item.href}/`);
    return (
      <Link
        key={item.href}
        href={item.href}
        aria-current={active ? "page" : undefined}
        className={cn(
          "rounded-md px-2 py-1.5 text-muted-foreground transition-colors hover:text-foreground",
          active && "text-foreground"
        )}
      >
        {item.label}
      </Link>
    );
  });
}

export function NavLinks() {
  return <NavItems pathname={usePathname()} />;
}
