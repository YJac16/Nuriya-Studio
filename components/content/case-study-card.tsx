import Link from "next/link";
import type { CaseStudy } from "@/lib/content/case-studies";
import { BrowserFrame, PreviewImage } from "@/components/content/device-frames";

/** One editorial card style for every project: studio surface, framed preview, shared type colours. */
export function CaseStudyCard({
  study,
  compactMobile = false,
}: {
  study: CaseStudy;
  compactMobile?: boolean;
}) {
  const href = `/portfolio/${study.slug}`;
  const mobileImage = study.imageMobile ?? study.image;
  const desktopImage = study.imageDesktop ?? study.imageMobile ?? study.image;
  const mobileDark = study.imageMobileDark;
  const desktopDark = study.imageDesktopDark;

  return (
    <article className="group flex h-full flex-col border border-border bg-bg-elevated text-fg transition-[transform,box-shadow,border-color] duration-200 ease-out hover:-translate-y-0.5 hover:border-fg/25 hover:shadow-[0_18px_36px_-26px_rgba(61,47,31,0.5)] motion-reduce:transform-none motion-reduce:transition-none dark:hover:shadow-[0_18px_36px_-22px_rgba(0,0,0,0.8)]">
      <Link
        href={href}
        className="flex h-full flex-col focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent"
      >
        <div className="border-b border-border bg-bg p-3 sm:p-4">
          {mobileImage || desktopImage ? (
            <BrowserFrame label={study.access.type === "live" ? study.access.label : undefined}>
              <div className="relative aspect-[16/10] w-full overflow-hidden">
                {mobileImage ? (
                  <div className="absolute inset-0 md:hidden">
                    <PreviewImage
                      light={mobileImage}
                      dark={mobileDark}
                      sizes="100vw"
                      className="transition-transform duration-300 ease-out group-hover:scale-[1.015] motion-reduce:transform-none"
                    />
                  </div>
                ) : null}
                {desktopImage ? (
                  <div className={mobileImage ? "absolute inset-0 hidden md:block" : "absolute inset-0"}>
                    <PreviewImage
                      light={desktopImage}
                      dark={desktopDark}
                      sizes="(max-width: 1280px) 50vw, 33vw"
                      className="transition-transform duration-300 ease-out group-hover:scale-[1.015] motion-reduce:transform-none"
                    />
                  </div>
                ) : null}
              </div>
            </BrowserFrame>
          ) : (
            <div className="flex aspect-[16/10] items-end border border-border p-6">
              <p className="font-display text-4xl tracking-tight text-fg">{study.title}</p>
            </div>
          )}
        </div>

        <div className={compactMobile ? "flex flex-1 flex-col p-4 md:p-6" : "flex flex-1 flex-col p-6"}>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="font-mono text-xs tracking-wide text-fg-muted uppercase">{study.label}</p>
            <span className="font-mono text-[0.7rem] tracking-wide text-fg-muted uppercase">
              {study.builtLabels.join(" · ")}
            </span>
          </div>
          <h3 className="mt-1.5 font-display text-xl text-fg md:mt-2 md:text-2xl">{study.title}</h3>
          <p className="mt-1 text-xs text-fg-muted">
            {study.sector} · {study.location}
          </p>

          {compactMobile ? (
            <>
              <p className="mt-2.5 text-sm leading-relaxed text-fg-muted md:hidden">{study.result}</p>
              <dl className="mt-4 hidden space-y-3 text-sm leading-relaxed md:block">
                <div>
                  <dt className="font-mono text-xs tracking-wide text-fg-muted uppercase">Problem</dt>
                  <dd className="mt-1 text-fg-muted">{study.problem}</dd>
                </div>
                <div>
                  <dt className="font-mono text-xs tracking-wide text-fg-muted uppercase">Built</dt>
                  <dd className="mt-1 text-fg-muted">{study.built}</dd>
                </div>
                <div>
                  <dt className="font-mono text-xs tracking-wide text-fg-muted uppercase">Result</dt>
                  <dd className="mt-1 text-fg-muted">{study.result}</dd>
                </div>
              </dl>
            </>
          ) : (
            <dl className="mt-4 space-y-3 text-sm leading-relaxed">
              <div>
                <dt className="font-mono text-xs tracking-wide text-fg-muted uppercase">Problem</dt>
                <dd className="mt-1 text-fg-muted">{study.problem}</dd>
              </div>
              <div>
                <dt className="font-mono text-xs tracking-wide text-fg-muted uppercase">Built</dt>
                <dd className="mt-1 text-fg-muted">{study.built}</dd>
              </div>
              <div>
                <dt className="font-mono text-xs tracking-wide text-fg-muted uppercase">Result</dt>
                <dd className="mt-1 text-fg-muted">{study.result}</dd>
              </div>
            </dl>
          )}

          <span className="mt-auto inline-flex min-h-11 items-center pt-3 text-sm font-medium text-fg underline-offset-4 transition-colors duration-200 group-hover:underline">
            View case study →
          </span>
        </div>
      </Link>
    </article>
  );
}
