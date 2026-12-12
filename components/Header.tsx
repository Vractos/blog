"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { ThemeToggle } from "@/components/ThemeToggle";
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

function mobileNavClass(active: boolean): string {
  return active
    ? "text-lg font-medium text-foreground"
    : "text-lg font-medium text-muted-foreground transition-colors hover:text-foreground";
}

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [menuPath, setMenuPath] = useState(pathname);
  const panelId = useId();
  const firstLinkRef = useRef<HTMLAnchorElement>(null);
  const wasOpen = useRef(false);

  if (menuPath !== pathname) {
    setMenuPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    if (!open) {
      wasOpen.current = false;
      return;
    }

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };

    document.addEventListener("keydown", onKeyDown);

    if (!wasOpen.current) {
      firstLinkRef.current?.focus();
      wasOpen.current = true;
    }

    return () => {
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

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

        <div className="flex items-center gap-1 md:hidden">
          <ThemeToggle />
          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls={panelId}
            className="inline-flex size-9 shrink-0 items-center justify-center text-muted-foreground transition-colors hover:text-foreground"
            onClick={() => setOpen((value) => !value)}
          >
            {open ? (
              <X aria-hidden size={20} strokeWidth={1.5} />
            ) : (
              <Menu aria-hidden size={20} strokeWidth={1.5} />
            )}
          </button>
        </div>
      </div>

      <div
        className={`grid md:hidden ${
          open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
        } transition-[grid-template-rows] duration-200 ease-out motion-reduce:transition-none`}
      >
        <div className="overflow-hidden">
          <nav
            id={panelId}
            aria-label="Mobile"
            aria-hidden={!open}
            inert={!open ? true : undefined}
            className={`mt-6 border-t border-border ${
              open ? "opacity-100" : "opacity-0"
            } transition-opacity duration-200 ease-out motion-reduce:transition-none`}
          >
            {NAV.map((item, index) => {
              const active = isActive(pathname, item.href);
              return (
                <Link
                  key={item.href}
                  ref={index === 0 ? firstLinkRef : undefined}
                  href={item.href}
                  className={`block border-b border-border py-4 last:border-b-0 ${mobileNavClass(active)}`}
                  aria-current={active ? "page" : undefined}
                  tabIndex={open ? undefined : -1}
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>
      </div>
    </header>
  );
}
