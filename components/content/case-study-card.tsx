import Image from "next/image";
import Link from "next/link";
import type { CaseStudy } from "@/lib/content/case-studies";

export function CaseStudyCard({
  study,
  compactMobile = false,
}: {
  study: CaseStudy;
  compactMobile?: boolean;
}) {
  const { theme } = study;
  const href = `/portfolio/${study.slug}`;
  const mobileImage = study.imageMobile ?? study.image;
  const desktopImage = study.imageDesktop ?? study.imageMobile ?? study.image;

  return (
    <article
      className="group flex h-full flex-col overflow-hidden border transition-opacity hover:opacity-[0.98]"
      style={{
        backgroundColor: theme.background,
        color: theme.foreground,
        borderColor: theme.border,
      }}
    >
      <Link
        href={href}
        className="flex h-full flex-col focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent"
      >
        {mobileImage || desktopImage ? (
          <div
            className="relative aspect-[16/10] w-full overflow-hidden border-b md:aspect-[3/2]"
            style={{ backgroundColor: theme.panel, borderColor: theme.border }}
          >
            {mobileImage ? (
              <Image
                src={mobileImage.src}
                alt={mobileImage.alt}
                fill
                className="object-cover object-top transition-transform duration-300 group-hover:scale-[1.02] md:hidden"
                sizes="100vw"
              />
            ) : null}
            {desktopImage ? (
              <Image
                src={desktopImage.src}
                alt={desktopImage.alt}
                fill
                className={
                  mobileImage
                    ? "hidden object-cover object-top transition-transform duration-300 group-hover:scale-[1.02] md:block"
                    : "object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
                }
                sizes="(max-width: 1280px) 50vw, 33vw"
              />
            ) : null}
          </div>
        ) : (
          <div
            className="flex aspect-[3/2] items-end border-b p-6"
            style={{ backgroundColor: theme.panel, borderColor: theme.border }}
          >
            <p className="font-display text-4xl tracking-tight" style={{ color: theme.foreground }}>
              {study.title}
            </p>
          </div>
        )}

        <div className={compactMobile ? "flex flex-1 flex-col p-4 md:p-6" : "flex flex-1 flex-col p-6"}>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p
              className="font-mono text-xs tracking-wide uppercase"
              style={{ color: theme.accent }}
            >
              {study.label}
            </p>
            <span className="font-mono text-[0.7rem] tracking-wide uppercase" style={{ color: theme.muted }}>
              {study.builtLabels.join(" · ")}
            </span>
          </div>
          <h3 className="mt-1.5 font-display text-xl md:mt-2 md:text-2xl" style={{ color: theme.foreground }}>
            {study.title}
          </h3>
          <p className="mt-1 text-xs" style={{ color: theme.muted }}>
            {study.sector} · {study.location}
          </p>

          {compactMobile ? (
            <>
              <p className="mt-2.5 text-sm leading-relaxed md:hidden" style={{ color: theme.muted }}>
                {study.result}
              </p>
              <dl className="mt-4 hidden space-y-3 text-sm leading-relaxed md:block">
                <div>
                  <dt className="font-mono text-xs tracking-wide uppercase" style={{ color: theme.accent }}>
                    Problem
                  </dt>
                  <dd className="mt-1" style={{ color: theme.muted }}>
                    {study.problem}
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-xs tracking-wide uppercase" style={{ color: theme.accent }}>
                    Built
                  </dt>
                  <dd className="mt-1" style={{ color: theme.muted }}>
                    {study.built}
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-xs tracking-wide uppercase" style={{ color: theme.accent }}>
                    Result
                  </dt>
                  <dd className="mt-1" style={{ color: theme.muted }}>
                    {study.result}
                  </dd>
                </div>
              </dl>
            </>
          ) : (
            <dl className="mt-4 space-y-3 text-sm leading-relaxed">
              <div>
                <dt className="font-mono text-xs tracking-wide uppercase" style={{ color: theme.accent }}>
                  Problem
                </dt>
                <dd className="mt-1" style={{ color: theme.muted }}>
                  {study.problem}
                </dd>
              </div>
              <div>
                <dt className="font-mono text-xs tracking-wide uppercase" style={{ color: theme.accent }}>
                  Built
                </dt>
                <dd className="mt-1" style={{ color: theme.muted }}>
                  {study.built}
                </dd>
              </div>
              <div>
                <dt className="font-mono text-xs tracking-wide uppercase" style={{ color: theme.accent }}>
                  Result
                </dt>
                <dd className="mt-1" style={{ color: theme.muted }}>
                  {study.result}
                </dd>
              </div>
            </dl>
          )}

          <span
            className="mt-auto inline-flex min-h-11 items-center pt-3 text-sm font-medium underline-offset-4 group-hover:underline"
            style={{ color: theme.accent }}
          >
            View case study →
          </span>
        </div>
      </Link>
    </article>
  );
}
