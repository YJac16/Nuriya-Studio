import type { Metadata } from "next";
import Image from "next/image";
import { PageIntro } from "@/components/marketing/page-intro";
import { ProductGrid } from "@/components/marketing/product-grid";
import { CtaBand } from "@/components/marketing/cta-band";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { liveGoOpsProduct } from "@/lib/content/products";

export const metadata: Metadata = {
  alternates: { canonical: "/products" },
  title: "Products",
  description:
    "Software products built by Nūriya Studios — starting with GoOps live in production for transport and fleet operations.",
};

export default function ProductsPage() {
  return (
    <>
      <PageIntro
        title="Products"
        description="Operational software built by Nūriya Studios — starting with GoOps live in production for transport and fleet teams."
      />
      <Container className="pb-16">
        <section
          aria-labelledby="live-products-heading"
          className="border border-border bg-bg-elevated p-6 sm:p-8 lg:p-10"
        >
          <div className="grid items-center gap-8 lg:grid-cols-[1.05fr_0.95fr]">
            <div>
              <p className="font-mono text-xs tracking-wide text-accent uppercase">
                Live in production
              </p>
              <h2 id="live-products-heading" className="mt-2 font-display text-3xl text-fg sm:text-4xl">
                {liveGoOpsProduct.name}
              </h2>
              <p className="mt-3 text-base text-fg">{liveGoOpsProduct.tagline}</p>
              <p className="mt-4 text-sm leading-relaxed text-fg-muted">
                {liveGoOpsProduct.summary}
              </p>
              <ul className="mt-5 space-y-2 text-sm text-fg-muted">
                {liveGoOpsProduct.highlights.map((item) => (
                  <li key={item}>— {item}</li>
                ))}
              </ul>
              <div className="mt-7 flex flex-wrap gap-3">
                <Button href={liveGoOpsProduct.url} external>
                  Visit goops.co.za ↗
                </Button>
                <Button href={liveGoOpsProduct.caseStudyHref} variant="secondary">
                  View case study
                </Button>
              </div>
            </div>

            <div className="overflow-hidden border border-border bg-[#0b0f17]">
              <div className="relative aspect-[16/10] w-full">
                <Image
                  src={liveGoOpsProduct.image.src}
                  alt={liveGoOpsProduct.image.alt}
                  fill
                  className="object-cover object-top"
                  sizes="(max-width: 1024px) 100vw, 45vw"
                />
              </div>
            </div>
          </div>
        </section>

        <section aria-labelledby="upcoming-products-heading" className="mt-16">
          <p className="font-mono text-xs tracking-wide text-fg-muted uppercase">
            Next up
          </p>
          <h2 id="upcoming-products-heading" className="mt-2 font-display text-3xl text-fg">
            In development
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-fg-muted">
            Focused tools we are productising alongside client work. Join a waitlist for early
            access, or ask us to scope a tailored build today.
          </p>
          <ProductGrid />
        </section>
      </Container>
      <CtaBand
        title="Need a custom operational system today?"
        description="Many products start as tailored client builds. Request a quote and we will scope the right fit."
      />
    </>
  );
}
