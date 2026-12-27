"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { CTA_CONTACT, CTA_QUOTE, NAV_LINKS } from "@/lib/constants";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { WhatsAppButton } from "@/components/forms/whatsapp-button";

/** Viewport-locked offsets — never derive from getBoundingClientRect while scroll-locked. */
const PANEL_TOP = "var(--site-header-height, 4.25rem)";
const PANEL_MAX_HEIGHT =
  "min(75vh, calc(100dvh - var(--site-header-height, 4.25rem)))";

function CloseIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M6 6l12 12M18 6L6 18"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

function MenuIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M4 7h16M4 12h16M4 17h16"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

type MobileNavProps = {
  onOpenChange?: (open: boolean) => void;
};

export function MobileNav({ onOpenChange }: MobileNavProps) {
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const pathname = usePathname();
  const buttonRef = useRef<HTMLButtonElement>(null);
  const panelId = useId();
  const scrollLockY = useRef(0);

  const setOpenState = useCallback(
    (value: boolean) => {
      setOpen(value);
      onOpenChange?.(value);
    },
    [onOpenChange],
  );

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    setOpenState(false);
  }, [pathname, setOpenState]);

  useEffect(() => {
    if (!open) return;

    scrollLockY.current = window.scrollY;
    const { body, documentElement: html } = document;

    html.style.overflow = "hidden";
    body.style.overflow = "hidden";
    body.style.touchAction = "none";

    return () => {
      html.style.overflow = "";
      body.style.overflow = "";
      body.style.touchAction = "";
      window.scrollTo(0, scrollLockY.current);
    };
  }, [open]);

  const closeMenu = useCallback(() => {
    setOpenState(false);
    buttonRef.current?.focus();
  }, [setOpenState]);

  const openMenu = useCallback(() => {
    scrollLockY.current = window.scrollY;
    setOpenState(true);
  }, [setOpenState]);

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeMenu();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, closeMenu]);

  return (
    <div className="md:hidden">
      <button
        ref={buttonRef}
        type="button"
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => (open ? closeMenu() : openMenu())}
        className="relative z-[110] inline-flex size-11 items-center justify-center text-fg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
      >
        <span className="sr-only">{open ? "Close" : "Menu"}</span>
        {open ? <CloseIcon /> : <MenuIcon />}
      </button>

      {mounted
        ? createPortal(
            <>
              {open ? (
                <button
                  type="button"
                  aria-label="Close menu"
                  className="fixed inset-x-0 bottom-0 z-[90] bg-fg/20 md:hidden"
                  style={{ top: PANEL_TOP }}
                  onClick={closeMenu}
                />
              ) : null}

              <div
                id={panelId}
                role="dialog"
                aria-modal="true"
                aria-label="Mobile navigation"
                className={cn(
                  "fixed inset-x-0 z-[100] overflow-y-auto overscroll-contain border-b border-border bg-bg px-6 py-6 shadow-lg transition-all duration-200 md:hidden",
                  open
                    ? "pointer-events-auto translate-y-0 opacity-100"
                    : "pointer-events-none -translate-y-2 opacity-0",
                )}
                style={{
                  top: PANEL_TOP,
                  maxHeight: PANEL_MAX_HEIGHT,
                }}
                aria-hidden={!open}
              >
                <nav aria-label="Mobile" className="flex flex-col divide-y divide-border">
                  {NAV_LINKS.map((item) => {
                    const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={closeMenu}
                        className={cn(
                          "flex min-h-11 items-center py-3 text-base transition-colors",
                          active ? "font-medium text-fg" : "text-fg-muted hover:text-fg",
                        )}
                      >
                        {item.label}
                      </Link>
                    );
                  })}
                  <Link
                    href="/products"
                    onClick={closeMenu}
                    className={cn(
                      "flex min-h-11 items-center py-3 text-base transition-colors",
                      pathname.startsWith("/products")
                        ? "font-medium text-fg"
                        : "text-fg-muted hover:text-fg",
                    )}
                  >
                    Products
                  </Link>
                </nav>
                <div className="mt-6 flex flex-col gap-3">
                  <Button href={CTA_QUOTE.href} className="w-full" onClick={closeMenu}>
                    {CTA_QUOTE.label}
                  </Button>
                  <WhatsAppButton label="WhatsApp us" variant="secondary" className="w-full" />
                  <Button
                    href={CTA_CONTACT.href}
                    variant="ghost"
                    className="w-full"
                    onClick={closeMenu}
                  >
                    {CTA_CONTACT.label}
                  </Button>
                </div>
              </div>
            </>,
            document.body,
          )
        : null}
    </div>
  );
}
