"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

import { Container } from "@/components/layout/container";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { Button } from "@/components/ui/button";
import { profileData } from "@content/profile";
import { siteConfig } from "@content/site.config";

const navItems = [...siteConfig.sections]
  .filter((section) => section.enabled && section.navVisible)
  .sort((a, b) => a.order - b.order);

function getVisibleFocusables(container: HTMLElement): HTMLElement[] {
  const selector = 'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';
  return Array.from(container.querySelectorAll<HTMLElement>(selector)).filter(
    (el) => el.offsetParent !== null || getComputedStyle(el).position === "fixed"
  );
}

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const headerRef = useRef<HTMLElement | null>(null);
  const menuButtonRef = useRef<HTMLButtonElement | null>(null);
  const mobileNavRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!mobileOpen) return;

    // Move initial focus to the first link inside the opened mobile menu
    const rafId = requestAnimationFrame(() => {
      const firstLink = mobileNavRef.current?.querySelector<HTMLElement>("a[href]");
      firstLink?.focus();
    });

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setMobileOpen(false);
        menuButtonRef.current?.focus();
        return;
      }

      if (event.key === "Tab" && headerRef.current) {
        const focusables = getVisibleFocusables(headerRef.current);
        if (focusables.length === 0) return;

        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        const active = document.activeElement as HTMLElement | null;

        if (!active || !headerRef.current.contains(active)) {
          event.preventDefault();
          first?.focus();
          return;
        }

        if (event.shiftKey && active === first) {
          event.preventDefault();
          last?.focus();
        } else if (!event.shiftKey && active === last) {
          event.preventDefault();
          first?.focus();
        }
      }
    };

    const desktopMedia = window.matchMedia("(min-width: 1024px)");
    const handleResize = (event: MediaQueryListEvent) => {
      if (event.matches) setMobileOpen(false);
    };

    window.addEventListener("keydown", handleKeyDown);
    desktopMedia.addEventListener("change", handleResize);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("keydown", handleKeyDown);
      desktopMedia.removeEventListener("change", handleResize);
    };
  }, [mobileOpen]);

  return (
    <header
      ref={headerRef}
      className="sticky top-0 z-40 w-full border-b border-border bg-background/90 backdrop-blur-md"
    >
      <Container>
        <div
          className="flex h-16 items-center justify-between gap-4"
          data-reveal="fade-in"
          data-reveal-duration="400"
        >
          <Link
            href="/"
            onClick={() => setMobileOpen(false)}
            className="min-w-0 truncate rounded-[var(--radius-sm)] py-1 text-sm font-semibold tracking-tight text-text-primary transition-colors hover:text-accent"
          >
            {profileData.name}
          </Link>

          <div className="flex shrink-0 items-center gap-2">
            <nav aria-label="Primary navigation" className="hidden lg:block">
              <ul className="flex items-center gap-1">
                {navItems.map((item) => (
                  <li key={item.id}>
                    <Link
                      href={`/#${item.id}`}
                      className="inline-flex h-10 items-center rounded-[var(--radius-sm)] px-3 text-sm text-text-secondary transition-colors hover:bg-surface-subtle hover:text-text-primary"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <ThemeToggle />

            <Button
              ref={menuButtonRef}
              type="button"
              variant="outline"
              size="icon"
              className="size-11 sm:size-10 lg:hidden"
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation"
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              onClick={() => setMobileOpen((prev) => !prev)}
            >
              {mobileOpen ? (
                <X className="size-4" aria-hidden="true" />
              ) : (
                <Menu className="size-4" aria-hidden="true" />
              )}
            </Button>
          </div>
        </div>
      </Container>

      {mobileOpen && (
        <div
          ref={mobileNavRef}
          id="mobile-navigation"
          className="border-t border-border bg-background lg:hidden"
        >
          <Container className="py-3">
            <nav aria-label="Mobile navigation">
              <ul className="flex flex-col gap-1">
                {navItems.map((item) => (
                  <li key={item.id}>
                    <Link
                      href={`/#${item.id}`}
                      onClick={() => setMobileOpen(false)}
                      className="flex min-h-11 items-center justify-between rounded-[var(--radius-sm)] px-3 py-2 text-sm font-medium text-text-secondary transition-colors hover:bg-surface-subtle hover:text-text-primary"
                    >
                      <span>{item.label}</span>
                      <span className="font-mono text-xs text-text-muted">
                        #{item.id}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </Container>
        </div>
      )}
    </header>
  );
}
