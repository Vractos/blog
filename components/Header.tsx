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

function NavLinks({
  pathname,
  onNavigate,
}: {
  pathname: string;
  onNavigate?: () => void;
}) {
  return (
    <>
      {NAV.map((item) => {
        const active = isActive(pathname, item.href);
        return (
          <Link
            key={item.href}
            href={item.href}
            onClick={onNavigate}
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
    </>
  );
}

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [openPath, setOpenPath] = useState(pathname);
  const menuId = useId();
  const panelRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  // Close when the route changes (including browser back/forward).
  if (openPath !== pathname) {
    setOpenPath(pathname);
    if (open) {
      setOpen(false);
    }
  }

  useEffect(() => {
    if (!open) {
      return;
    }

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };

    const onPointerDown = (event: PointerEvent) => {
      const target = event.target as Node;
      if (
        panelRef.current?.contains(target) ||
        buttonRef.current?.contains(target)
      ) {
        return;
      }
      setOpen(false);
    };

    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [open]);

  return (
    <header className="relative pb-12">
      <div className="flex items-center justify-between">
        <Link
          href="/"
          onClick={() => setOpen(false)}
          className="text-lg font-semibold tracking-tight text-foreground"
        >
          {SITE.title}
        </Link>

        <nav
          className="hidden items-center gap-6 md:flex"
          aria-label="Primary"
        >
          <NavLinks pathname={pathname} />
          <ThemeToggle />
        </nav>

        <div className="flex items-center gap-1 md:hidden">
          <ThemeToggle />
          <button
            ref={buttonRef}
            type="button"
            className="inline-flex size-9 items-center justify-center text-muted transition-colors hover:text-foreground"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls={menuId}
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

      {open ? (
        <nav
          id={menuId}
          ref={panelRef}
          aria-label="Mobile"
          className="absolute inset-x-0 top-full z-20 mt-2 flex flex-col gap-4 border border-border bg-background px-4 py-4 shadow-sm md:hidden"
        >
          <NavLinks pathname={pathname} onNavigate={() => setOpen(false)} />
        </nav>
      ) : null}
    </header>
  );
}
