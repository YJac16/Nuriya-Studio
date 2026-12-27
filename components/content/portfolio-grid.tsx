"use client";

import { useState } from "react";
import type { CaseStudy, CaseStudyBuiltLabel } from "@/lib/content/case-studies";
import { CaseStudyCard } from "@/components/content/case-study-card";
import { cn } from "@/lib/utils";

type FilterValue = "All" | CaseStudyBuiltLabel;

const FILTERS: { value: FilterValue; label: string }[] = [
  { value: "All", label: "All work" },
  { value: "Site", label: "Sites" },
  { value: "Booking", label: "Booking" },
  { value: "Ops", label: "Ops" },
];

export function PortfolioGrid({
  studies,
  compactMobile = true,
}: {
  studies: CaseStudy[];
  compactMobile?: boolean;
}) {
  const [active, setActive] = useState<FilterValue>("All");

  const filtered =
    active === "All"
      ? studies
      : studies.filter((study) => study.builtLabels.includes(active));

  return (
    <div>
      <div
        role="group"
        aria-label="Filter work by category"
        className="flex flex-wrap gap-2"
      >
        {FILTERS.map((filter) => {
          const isSelected = active === filter.value;
          return (
            <button
              key={filter.value}
              type="button"
              aria-pressed={isSelected}
              onClick={() => setActive(filter.value)}
              className={cn(
                "inline-flex min-h-11 items-center justify-center border px-4 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg",
                isSelected
                  ? "border-accent bg-accent text-accent-fg"
                  : "border-border bg-bg text-fg-muted hover:border-fg/40 hover:text-fg",
              )}
            >
              {filter.label}
            </button>
          );
        })}
      </div>

      <div className="mt-8 grid gap-5 md:grid-cols-2 md:gap-6 xl:grid-cols-3">
        {filtered.map((study) => (
          <CaseStudyCard
            key={study.slug}
            study={study}
            compactMobile={compactMobile}
          />
        ))}
      </div>
    </div>
  );
}
