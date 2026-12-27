"use client";

import { usePathname } from "next/navigation";
import { CTA_QUOTE, getWhatsAppUrl } from "@/lib/constants";
import { Button } from "@/components/ui/button";

export function MobileStickyCta() {
  const pathname = usePathname();
  if (pathname === "/contact") return null;

  const whatsappUrl = getWhatsAppUrl();

  return (
    <div
      aria-label="Quick contact actions"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-bg/95 px-4 pt-2.5 pb-[max(0.625rem,env(safe-area-inset-bottom))] backdrop-blur-sm md:hidden"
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
