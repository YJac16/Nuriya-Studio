import { Container } from "@/components/ui/container";

export function PageIntro({
  title,
  description,
  compact = false,
}: {
  title: string;
  description: string;
  compact?: boolean;
}) {
  return (
    <section className={compact ? "border-b border-border py-10 sm:py-14" : "border-b border-border py-20 sm:py-24"}>
      <Container>
        <h1 className="max-w-3xl font-display text-4xl tracking-tight text-fg sm:text-5xl">
          {title}
        </h1>
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-fg-muted sm:text-lg">
          {description}
        </p>
      </Container>
    </section>
  );
}
