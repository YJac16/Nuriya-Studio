import type { Metadata } from "next";
import { PageIntro } from "@/components/marketing/page-intro";
import { CtaBand } from "@/components/marketing/cta-band";
import { PortfolioGrid } from "@/components/content/portfolio-grid";
import { Container } from "@/components/ui/container";
import { caseStudies } from "@/lib/content/case-studies";

export const metadata: Metadata = {
  alternates: { canonical: "/portfolio" },
  title: "Portfolio",
  description: "Selected work and case studies from Nūriya Studios.",
};

export default function PortfolioPage() {
  return (
    <>
      <PageIntro
        title="Portfolio"
        description="Selected live work across websites, booking systems, and operational software."
      />
      <Container className="py-12 sm:py-16">
        <PortfolioGrid studies={caseStudies} compactMobile />
      </Container>
      <CtaBand />
    </>
  );
}
