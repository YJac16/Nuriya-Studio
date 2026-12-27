import type { Metadata } from "next";
import { CONTACT_EMAIL, SITE_NAME } from "@/lib/constants";
import { PageIntro } from "@/components/marketing/page-intro";
import { Container } from "@/components/ui/container";

export const metadata: Metadata = {
  title: "Privacy",
  description: "How Nūriya Studios handles enquiries, bookings, and website analytics.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <>
      <PageIntro
        title="Privacy"
        description="Plain-language summary of what we collect when you use this site or get in touch."
      />
      <Container className="max-w-prose space-y-8 py-16 text-sm leading-relaxed text-fg-muted">
        <section className="space-y-3">
          <h2 className="font-display text-2xl text-fg">What we collect</h2>
          <p>
            When you submit a quote request, contact form, or product waitlist form on{" "}
            {SITE_NAME}, we collect the information you provide — such as your name, email,
            optional phone number, company, and message content.
          </p>
        </section>
        <section className="space-y-3">
          <h2 className="font-display text-2xl text-fg">Cookies & analytics</h2>
          <p>
            Essential browser storage keeps the site working (for example your light or dark
            theme preference). Optional analytics scripts — such as Google Analytics,
            Microsoft Clarity, or Meta Pixel — are not loaded unless configured and accepted
            via the consent prompt. When optional analytics are not active on this site, no
            cookie banner is shown and no analytics cookies are set.
          </p>
        </section>
        <section className="space-y-3">
          <h2 className="font-display text-2xl text-fg">How we use it</h2>
          <p>
            We use enquiry data to respond to you, prepare proposals, deliver services, and
            improve our products. Waitlist emails are used for product updates related to
            the product you selected.
          </p>
        </section>
        <section className="space-y-3">
          <h2 className="font-display text-2xl text-fg">Sharing</h2>
          <p>
            We use processors such as hosting, email, CMS, and database providers to operate
            this site. We do not sell personal information.
          </p>
        </section>
        <section className="space-y-3">
          <h2 className="font-display text-2xl text-fg">Retention & requests</h2>
          <p>
            We keep enquiry records as long as needed for business and legal purposes. To
            access, correct, or delete your information, email{" "}
            <a className="text-fg underline-offset-4 hover:underline" href={`mailto:${CONTACT_EMAIL}`}>
              {CONTACT_EMAIL}
            </a>
            .
          </p>
        </section>
        <p className="text-xs">Last updated: 27 December 2026</p>
      </Container>
    </>
  );
}
