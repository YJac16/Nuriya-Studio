import type { CaseStudy } from "@/lib/content/case-studies";
import { BrowserFrame, PhoneFrame, PreviewImage } from "@/components/content/device-frames";
import { Container } from "@/components/ui/container";

/** Above-the-fold visual preview on case study pages: desktop browser frame + mobile phone frame. */
export function CaseStudyPreview({ study }: { study: CaseStudy }) {
  const desktop = study.imageDesktop ?? study.imageMobile ?? study.image;
  const mobile = study.imagePhone ?? study.imageMobile ?? study.imageDesktop ?? study.image;
  if (!desktop || !mobile) return null;

  const desktopDark = study.imageDesktopDark;
  const mobileDark = study.imagePhone
    ? study.imagePhoneDark
    : (study.imageMobileDark ?? study.imageDesktopDark);
  const label = study.access.type === "live" && study.access.label ? study.access.label : study.title;

  return (
    <section aria-label={`${study.title} preview`} className="border-b border-border bg-bg-elevated">
      <Container className="pt-8 pb-12 sm:pt-12 sm:pb-16">
        <div className="relative mx-auto max-w-5xl pr-[16%] sm:pr-[14%]">
          <BrowserFrame label={label}>
            <div className="relative aspect-[16/10] w-full overflow-hidden">
              <PreviewImage
                light={desktop}
                dark={desktopDark}
                priority
                sizes="(max-width: 640px) 84vw, (max-width: 1024px) 80vw, 900px"
              />
            </div>
          </BrowserFrame>

          <div className="absolute -bottom-5 right-0 w-[27%] sm:-bottom-6 sm:w-[23%]">
            <PhoneFrame>
              <div className="relative aspect-[9/17] w-full overflow-hidden">
                <PreviewImage
                  light={mobile}
                  dark={mobileDark}
                  priority
                  sizes="(max-width: 640px) 27vw, 240px"
                />
              </div>
            </PhoneFrame>
          </div>
        </div>
      </Container>
    </section>
  );
}
