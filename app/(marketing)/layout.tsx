import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { MobileStickyCta } from "@/components/layout/mobile-sticky-cta";
import { CookieConsent } from "@/components/analytics/cookie-consent";
import { JsonLd } from "@/components/seo/json-ld";
import { organizationJsonLd, websiteJsonLd } from "@/lib/seo";

export default function MarketingLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd data={[organizationJsonLd(), websiteJsonLd()]} />
      <SiteHeader />
      <main id="main-content">{children}</main>
      <SiteFooter />
      <MobileStickyCta />
      <CookieConsent />
    </>
  );
}
