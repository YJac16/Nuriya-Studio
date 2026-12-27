import Image from "next/image";
import Link from "next/link";
import {
  CONTACT_EMAIL,
  CONTACT_WHATSAPP_DISPLAY,
  FOOTER_LINKS,
  LOGO_MARK,
  SITE_NAME,
  SITE_SHORT_NAME,
  SITE_TAGLINE,
  STUDIO_LOCATION_FOOTER,
  STUDIO_RESPONSE_WINDOW,
  getWhatsAppUrl,
} from "@/lib/constants";
import { Container } from "@/components/ui/container";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-bg-elevated">
      <Container className="pt-16 pb-24 md:pb-16">
        <div className="grid grid-cols-2 gap-x-6 gap-y-8 md:grid-cols-[1.4fr_1fr_1fr_1fr] md:gap-12">
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-3">
              <Image
                src={LOGO_MARK}
                alt=""
                width={36}
                height={35}
                className="logo-asset size-9 object-contain"
              />
              <span className="flex flex-col leading-none">
                <span className="font-sans text-sm font-medium tracking-[0.04em] text-fg">
                  {SITE_SHORT_NAME}
                </span>
                <span className="mt-1 font-sans text-[0.6rem] font-medium tracking-[0.28em] text-fg-muted uppercase">
                  Studios
                </span>
              </span>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-fg-muted">
              {SITE_TAGLINE}
            </p>
            <p className="mt-3 text-sm text-fg-muted">{STUDIO_LOCATION_FOOTER}</p>
            <p className="mt-1 text-xs text-fg-muted">{STUDIO_RESPONSE_WINDOW}</p>
            <div className="mt-4 flex flex-col items-start">
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="inline-flex min-h-11 items-center text-sm text-fg transition-opacity hover:opacity-70"
              >
                {CONTACT_EMAIL}
              </a>
              {getWhatsAppUrl() ? (
                <a
                  href={getWhatsAppUrl()!}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center text-sm text-fg transition-opacity hover:opacity-70"
                >
                  WhatsApp {CONTACT_WHATSAPP_DISPLAY}
                </a>
              ) : null}
            </div>
          </div>

          {(
            [
              ["Company", FOOTER_LINKS.company],
              ["Commercial", FOOTER_LINKS.commercial],
              ["Connect", FOOTER_LINKS.connect],
            ] as const
          ).map(([title, links]) => (
            <div key={title}>
              <p className="font-mono text-xs tracking-wide text-fg-muted uppercase">
                {title}
              </p>
              <ul className="mt-3 space-y-0.5">
                {links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="inline-flex min-h-11 items-center text-sm text-fg-muted transition-colors hover:text-fg"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-border pt-6 text-sm text-fg-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {SITE_NAME}
          </p>
          <div className="flex flex-wrap gap-5">
            <Link href="/privacy" className="inline-flex min-h-11 items-center hover:text-fg">
              Privacy
            </Link>
            <Link href="/terms" className="inline-flex min-h-11 items-center hover:text-fg">
              Terms
            </Link>
            <Link href="/brands" className="inline-flex min-h-11 items-center hover:text-fg">
              Our Brands
            </Link>
          </div>
        </div>
      </Container>
    </footer>
  );
}
