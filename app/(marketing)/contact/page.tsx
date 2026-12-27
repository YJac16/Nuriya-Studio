import type { Metadata } from "next";
import {
  CONTACT_EMAIL,
  CONTACT_WHATSAPP_DISPLAY,
  STUDIO_LOCATION_DETAIL,
  STUDIO_RESPONSE_WINDOW,
} from "@/lib/constants";
import { PageIntro } from "@/components/marketing/page-intro";
import { QuoteForm } from "@/components/forms/quote-form";
import { WhatsAppButton } from "@/components/forms/whatsapp-button";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";

export const metadata: Metadata = {
  alternates: { canonical: "/contact" },
  title: "Contact",
  description: "Contact Nūriya Studios on WhatsApp or request a project quote.",
};

type Props = { searchParams: Promise<{ service?: string }> };

export default async function ContactPage({ searchParams }: Props) {
  const { service } = await searchParams;

  return (
    <>
      <PageIntro
        title="Contact"
        description="Message us on WhatsApp for a quick chat, or send your project details below for a written scope and quote."
      />
      <Container className="py-10 sm:py-14">
        <div className="grid gap-10 lg:grid-cols-[0.82fr_1.18fr] lg:gap-14">
          <aside className="space-y-6">
            <div className="border border-border bg-bg-elevated p-6">
              <p className="font-mono text-xs tracking-wide text-accent uppercase">
                Fastest response
              </p>
              <h2 className="mt-2 font-display text-2xl text-fg">Chat on WhatsApp</h2>
              <p className="mt-2 text-sm leading-relaxed text-fg-muted">
                Prefer a quick message? Tell us what you are building and we will reply with
                clear next steps.
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <WhatsAppButton
                  label={`WhatsApp ${CONTACT_WHATSAPP_DISPLAY}`}
                  variant="primary"
                  className="w-full sm:w-auto"
                />
                <Button
                  href={`mailto:${CONTACT_EMAIL}`}
                  external
                  variant="secondary"
                  className="w-full sm:w-auto"
                >
                  {CONTACT_EMAIL}
                </Button>
              </div>
            </div>

            <div className="space-y-2 text-sm text-fg-muted">
              <p>{STUDIO_LOCATION_DETAIL}</p>
              <p>{STUDIO_RESPONSE_WINDOW}</p>
            </div>
          </aside>

          <div id="quote" className="scroll-mt-24">
            <h2 className="font-display text-2xl text-fg sm:text-3xl">
              Request a quote or get in touch
            </h2>
            <p className="mt-2 text-sm text-fg-muted">
              Share what you need and we will reply by email or WhatsApp with scope and
              timing.
            </p>
            <div className="mt-6">
              <QuoteForm defaultService={service} />
            </div>
          </div>
        </div>
      </Container>
    </>
  );
}
