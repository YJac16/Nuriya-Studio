"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { DesktopNav } from "@/components/layout/desktop-nav";
import { MobileNav } from "@/components/layout/mobile-nav";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { CTA_QUOTE, LOGO_MARK, SITE_NAME, SITE_SHORT_NAME } from "@/lib/constants";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const header = headerRef.current;
    if (!header) return;

    const syncHeaderHeight = () => {
      document.documentElement.style.setProperty(
        "--site-header-height",
        `${header.offsetHeight}px`,
      );
    };

    syncHeaderHeight();
    const observer = new ResizeObserver(syncHeaderHeight);
    observer.observe(header);
    window.addEventListener("resize", syncHeaderHeight);

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", syncHeaderHeight);
    };
  }, []);

  const solid = !isHome || scrolled || mobileNavOpen;

  return (
    <header
      ref={headerRef}
      id="site-header"
      className={cn(
        "top-0 transition-colors duration-300",
        mobileNavOpen
          ? "fixed inset-x-0 z-[110] border-b border-border bg-bg"
          : cn(
              "sticky z-50",
              solid
                ? "border-b border-border bg-bg/95 backdrop-blur-sm"
                : "border-b border-transparent bg-transparent",
            ),
      )}
    >
      <Container className="flex h-[4.25rem] items-center justify-between gap-2 sm:gap-4">
        <Link
          href="/"
          aria-label={SITE_NAME}
          className="inline-flex min-h-11 items-center gap-2.5 py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent sm:gap-3"
        >
          <Image
            src={LOGO_MARK}
            alt=""
            width={40}
            height={38}
            className="logo-asset size-9 object-contain"
            priority
          />
          <span className="flex flex-col leading-none">
            <span className="font-sans text-[0.95rem] font-medium tracking-[0.04em] text-fg">
              {SITE_SHORT_NAME}
            </span>
            <span className="mt-1 font-sans text-[0.62rem] font-medium tracking-[0.28em] text-fg-muted uppercase">
              Studios
            </span>
          </span>
        </Link>

        <DesktopNav />

        <div className="flex items-center gap-1">
          <ThemeToggle />
          <Button
            href={CTA_QUOTE.href}
            className="px-3 text-xs sm:hidden"
            variant="primary"
          >
            Quote
          </Button>
          <Button href={CTA_QUOTE.href} className="hidden sm:inline-flex" variant="primary">
            Request quote
          </Button>
          <MobileNav onOpenChange={setMobileNavOpen} />
        </div>
      </Container>
    </header>
  );
}
