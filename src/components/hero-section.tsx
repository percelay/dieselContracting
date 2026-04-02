import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ExternalLink } from "lucide-react";

import type { ActionLink } from "@/lib/content";

type HeroSectionProps = {
  title: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
  actions?: ActionLink[];
  eyebrow?: string;
  compact?: boolean;
};

export function HeroSection({
  title,
  description,
  imageSrc,
  imageAlt,
  actions = [],
  eyebrow,
  compact = false,
}: HeroSectionProps) {
  const heightClass = compact ? "min-h-[28rem]" : "min-h-[40rem]";

  return (
    <section className={`relative isolate overflow-hidden border-b border-border ${heightClass}`}>
      <Image
        src={imageSrc}
        alt={imageAlt}
        fill
        priority
        className="object-cover"
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-[linear-gradient(130deg,rgba(18,22,29,0.92),rgba(18,22,29,0.62)_45%,rgba(18,22,29,0.28))]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(214,157,53,0.22),transparent_32%),radial-gradient(circle_at_bottom_right,rgba(245,241,233,0.14),transparent_28%)]" />

      <div className={`container-shell relative z-10 flex items-end py-16 sm:py-20 lg:py-24 ${heightClass}`}>
        <div className="max-w-3xl space-y-6 text-white">
          {eyebrow ? (
            <p className="font-mono text-xs uppercase tracking-[0.32em] text-white/72">
              {eyebrow}
            </p>
          ) : null}

          <h1 className="max-w-2xl font-serif text-5xl leading-[0.95] sm:text-6xl lg:text-7xl">
            {title}
          </h1>
          <p className="max-w-2xl text-base leading-8 text-white/82 sm:text-lg">
            {description}
          </p>

          {actions.length ? (
            <div className="flex flex-col gap-3 pt-2 sm:flex-row">
              {actions.map((action, index) => {
                const className =
                  index === 0 ? "button-primary" : "button-secondary-on-dark";
                const isDirectAnchor =
                  action.external ||
                  action.href.startsWith("tel:") ||
                  action.href.startsWith("mailto:");

                return isDirectAnchor ? (
                  <a
                    key={`${action.label}-${action.href}`}
                    href={action.href}
                    target={action.external ? "_blank" : undefined}
                    rel={action.external ? "noreferrer" : undefined}
                    className={className}
                  >
                    {action.label}
                    {action.external ? <ExternalLink className="size-4" /> : null}
                  </a>
                ) : (
                  <Link
                    key={`${action.label}-${action.href}`}
                    href={action.href}
                    className={className}
                  >
                    {action.label}
                    {index === 0 ? (
                      <ArrowRight className="size-4" />
                    ) : null}
                  </Link>
                );
              })}
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
