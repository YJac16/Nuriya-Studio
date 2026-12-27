import Image from "next/image";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type Shot = { src: string; alt: string };

/**
 * Theme-aware screenshot. When a dark capture exists it is shown in dark mode;
 * otherwise the light capture is gently softened in dark mode so it does not glare.
 */
export function PreviewImage({
  light,
  dark,
  sizes,
  priority = false,
  className,
}: {
  light: Shot;
  dark?: Shot;
  sizes: string;
  priority?: boolean;
  className?: string;
}) {
  return (
    <>
      <Image
        src={light.src}
        alt={light.alt}
        fill
        priority={priority}
        sizes={sizes}
        className={cn(
          "object-cover object-top",
          dark ? "dark:hidden" : "dark:brightness-[0.88] dark:contrast-[0.96]",
          className,
        )}
      />
      {dark ? (
        <Image
          src={dark.src}
          alt={dark.alt}
          fill
          priority={priority}
          sizes={sizes}
          className={cn("hidden object-cover object-top dark:block", className)}
        />
      ) : null}
    </>
  );
}

/** Minimal studio browser window: hairline bezel, three quiet dots, soft depth. */
export function BrowserFrame({
  children,
  label,
  className,
}: {
  children: ReactNode;
  label?: string;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "overflow-hidden border border-[#d9cfbd] bg-[#faf7f0] shadow-[0_22px_48px_-28px_rgba(61,47,31,0.45)]",
        "dark:border-[#3a3228] dark:bg-[#1c1814] dark:shadow-[0_26px_56px_-26px_rgba(0,0,0,0.85)]",
        className,
      )}
    >
      <div
        aria-hidden="true"
        className="flex h-7 items-center gap-1.5 border-b border-[#e3dac9] bg-[#f3eee3] px-3 dark:border-[#332c24] dark:bg-[#181410]"
      >
        <span className="size-1.5 rounded-full bg-[#c9bda8] dark:bg-[#4a4034]" />
        <span className="size-1.5 rounded-full bg-[#c9bda8] dark:bg-[#4a4034]" />
        <span className="size-1.5 rounded-full bg-[#c9bda8] dark:bg-[#4a4034]" />
        {label ? (
          <span className="ml-2 truncate font-mono text-[0.62rem] tracking-wide text-[#6b5c4c] dark:text-[#a89a88]">
            {label}
          </span>
        ) : null}
      </div>
      <div className="relative">{children}</div>
    </div>
  );
}

/** Slim phone bezel with a small speaker slot. */
export function PhoneFrame({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "rounded-[1.35rem] border border-[#d3c8b4] bg-[#efe9dc] p-[5px] shadow-[0_22px_44px_-22px_rgba(61,47,31,0.55)]",
        "dark:border-[#453b2f] dark:bg-[#221d18] dark:shadow-[0_26px_50px_-22px_rgba(0,0,0,0.9)]",
        className,
      )}
    >
      <div
        aria-hidden="true"
        className="mx-auto mb-[5px] mt-[2px] h-[3px] w-8 rounded-full bg-[#c9bda8] dark:bg-[#4a4034]"
      />
      <div className="relative overflow-hidden rounded-[1rem]">{children}</div>
    </div>
  );
}
