"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu } from "lucide-react";
import { ThemeToggle } from "@/components/ThemeToggle";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { NAV, SITE } from "@/lib/site";

function isActive(pathname: string, href: string): boolean {
  if (href === "/posts") {
    return pathname === "/posts" || pathname.startsWith("/posts/");
  }
  return pathname === href;
}

function navClass(active: boolean): string {
  return active
    ? "text-sm font-medium leading-[18px] text-foreground underline decoration-1 underline-offset-4"
    : "text-sm font-medium leading-[18px] text-muted-foreground transition-colors hover:text-foreground";
}

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="pb-12">
      <div className="flex items-center justify-between">
        <Link
          href="/"
          className="text-lg font-semibold tracking-tight text-foreground"
        >
          {SITE.title}
        </Link>

        <nav
          className="hidden items-center gap-6 md:flex"
          aria-label="Primary"
        >
          {NAV.map((item) => {
            const active = isActive(pathname, item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={navClass(active)}
                aria-current={active ? "page" : undefined}
              >
                {item.label}
              </Link>
            );
          })}
          <ThemeToggle />
        </nav>

        <div className="flex items-center md:hidden">
          <Sheet key={pathname} open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                aria-label="Open menu"
                className="text-muted-foreground hover:text-foreground"
              >
                <Menu />
              </Button>
            </SheetTrigger>
            <SheetContent
              side="right"
              className="w-[min(100%,18rem)] gap-0 border-border bg-background p-0"
            >
              <SheetHeader className="border-b border-border px-4 py-4">
                <SheetTitle className="text-left text-base font-semibold tracking-tight text-foreground">
                  Menu
                </SheetTitle>
              </SheetHeader>
              <nav
                className="flex flex-1 flex-col gap-1 px-2 py-3"
                aria-label="Mobile"
              >
                {NAV.map((item) => {
                  const active = isActive(pathname, item.href);
                  return (
                    <SheetClose asChild key={item.href}>
                      <Link
                        href={item.href}
                        className={`rounded-md px-3 py-2.5 ${navClass(active)}`}
                        aria-current={active ? "page" : undefined}
                      >
                        {item.label}
                      </Link>
                    </SheetClose>
                  );
                })}
              </nav>
              <div className="mt-auto flex items-center justify-between border-t border-border px-4 py-3">
                <span className="text-sm text-muted-foreground">Theme</span>
                <ThemeToggle />
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
