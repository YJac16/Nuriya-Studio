import Image from "next/image";
import Link from "next/link";
import { CTA_QUOTE, LOGO_MARK } from "@/lib/constants";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { WhatsAppButton } from "@/components/forms/whatsapp-button";
import { BrowserFrame, PreviewImage } from "@/components/content/device-frames";

export function Hero() {
  return (
    <section data-hero className="relative overflow-hidden bg-bg lg:min-h-[calc(100vh-4.25rem)]">
      <div aria-hidden="true" className="absolute inset-0 bg-hero-glow" />
      <Image
        src={LOGO_MARK}
        alt=""
        width={244}
        height={235}
        aria-hidden="true"
        className="logo-asset pointer-events-none absolute -right-6 bottom-6 size-44 opacity-[0.06] sm:size-56 dark:opacity-[0.12]"
      />

      <Container className="relative flex flex-col justify-center py-12 sm:py-16 lg:min-h-[calc(100vh-4.25rem)] lg:py-20">
        <div className="grid items-center gap-10 lg:grid-cols-[1.08fr_0.92fr] lg:gap-12">
          <div className="animate-fade-up">
            <p className="font-mono text-xs tracking-wide text-fg-muted uppercase">
              Cape Town, South Africa · Live in production
            </p>
            <h1 className="mt-4 max-w-2xl font-display text-[2rem] leading-[1.08] tracking-[-0.015em] text-fg sm:text-4xl lg:text-[2.65rem]">
              We design and build the digital systems SMEs actually run on — sites, booking,
              and ops.
            </h1>
            <p className="mt-5 max-w-lg text-base leading-relaxed text-fg/80 sm:text-lg">
              Fast, reliable software scoped for how small teams work — built in Cape Town for
              South African and international businesses.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Button href={CTA_QUOTE.href}>{CTA_QUOTE.label}</Button>
              <WhatsAppButton label="WhatsApp us" variant="secondary" />
              <Button href="/portfolio" variant="ghost">
                View work
              </Button>
            </div>
          </div>

          <div className="hidden animate-fade-up lg:block">
            <div className="border border-border bg-bg-elevated p-3 sm:p-4">
              <div className="flex items-center justify-between gap-3 pb-3 text-xs">
                <span className="font-mono tracking-wide text-fg-muted uppercase">
                  Live flagship · GoOps
                </span>
                <a
                  href="https://goops.co.za"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-fg underline-offset-4 hover:underline"
                >
                  goops.co.za ↗
                </a>
              </div>
              <Link
                href="/portfolio/goops"
                className="group block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                <BrowserFrame label="GoOps · Demo workspace">
                  <div className="relative aspect-[16/10] w-full overflow-hidden">
                    <PreviewImage
                      light={{
                        src: "/case-study-media/goops-desktop.jpg",
                        alt: "GoOps Demo Transport operations dashboard",
                      }}
                      dark={{
                        src: "/case-study-media/goops-desktop-dark.jpg",
                        alt: "GoOps Demo Transport operations dashboard in dark mode",
                      }}
                      priority
                      sizes="(max-width: 1024px) 100vw, 44vw"
                      className="transition-transform duration-300 ease-out group-hover:scale-[1.01] motion-reduce:transform-none"
                    />
                  </div>
                </BrowserFrame>
              </Link>
              <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-fg-muted">
                <span>Multi-tenant fleet ops · Demo workspace</span>
                <Link
                  href="/portfolio/goops"
                  className="font-medium text-fg underline-offset-4 hover:underline"
                >
                  Case study →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
