"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { CTA_QUOTE, getWhatsAppUrl } from "@/lib/constants";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

/**
 * Mobile-only sticky WhatsApp / quote bar.
 * Stays hidden while the first screen (hero or page intro) is in view, then slides in.
 */
export function MobileStickyCta() {
  const pathname = usePathname();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setVisible(false);
    if (pathname === "/contact") return;

    const anchor =
      document.querySelector<HTMLElement>("[data-hero]") ??
      document.querySelector<HTMLElement>("main section");

    if (anchor && "IntersectionObserver" in window) {
      const observer = new IntersectionObserver(
        ([entry]) => {
          // Show once the anchor's bottom edge has scrolled above the viewport.
          setVisible(!entry.isIntersecting && entry.boundingClientRect.bottom <= 0);
        },
        { threshold: 0 },
      );
      observer.observe(anchor);
      return () => observer.disconnect();
    }

    const onScroll = () => setVisible(window.scrollY > window.innerHeight * 0.8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  if (pathname === "/contact") return null;

  const whatsappUrl = getWhatsAppUrl();

  return (
    <div
      aria-label="Quick contact actions"
      aria-hidden={!visible}
      inert={!visible}
      data-sticky-cta={visible ? "visible" : "hidden"}
      className={cn(
        "fixed inset-x-0 bottom-0 z-40 border-t border-border bg-bg px-4 pt-2.5 pb-[max(0.625rem,env(safe-area-inset-bottom))] transition-[transform,opacity] duration-200 ease-out motion-reduce:transition-none md:hidden",
        visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-full opacity-0",
      )}
    >
      <div className="mx-auto flex max-w-content items-center gap-2.5">
        {whatsappUrl ? (
          <Button
            href={whatsappUrl}
            external
            variant="secondary"
            className="flex-1 px-3 text-xs sm:text-sm"
          >
            WhatsApp
          </Button>
        ) : null}
        <Button
          href={CTA_QUOTE.href}
          variant="primary"
          className="flex-1 px-3 text-xs sm:text-sm"
        >
          {CTA_QUOTE.label}
        </Button>
      </div>
    </div>
  );
}
