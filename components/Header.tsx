"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu } from "lucide-react";
import { ThemeToggle } from "@/components/ThemeToggle";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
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
          <DropdownMenu
            key={pathname}
            open={open}
            onOpenChange={setOpen}
            modal={false}
          >
            <DropdownMenuTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                aria-label={open ? "Close menu" : "Open menu"}
                aria-expanded={open}
                className="text-muted-foreground hover:text-foreground"
              >
                <Menu />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent
              align="end"
              sideOffset={8}
              className="min-w-44 rounded-lg border border-border bg-background p-1.5 shadow-sm ring-0"
            >
              {NAV.map((item) => {
                const active = isActive(pathname, item.href);
                return (
                  <DropdownMenuItem key={item.href} asChild>
                    <Link
                      href={item.href}
                      className={`cursor-pointer px-2.5 py-2 ${navClass(active)}`}
                      aria-current={active ? "page" : undefined}
                    >
                      {item.label}
                    </Link>
                  </DropdownMenuItem>
                );
              })}
              <DropdownMenuSeparator className="bg-border" />
              <DropdownMenuItem
                onSelect={(event) => event.preventDefault()}
                className="flex items-center justify-between gap-4 px-2.5 py-1.5 focus:bg-transparent"
              >
                <span className="text-sm text-muted-foreground">Theme</span>
                <ThemeToggle />
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  );
}
