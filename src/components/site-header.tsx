import Link from "next/link";
import { ArrowRight, ExternalLink } from "lucide-react";

import type { SiteContent } from "@/lib/content";

type SiteHeaderProps = {
  navigation: SiteContent["navigation"];
  ctaLabel: string;
};

export function SiteHeader({ navigation, ctaLabel }: SiteHeaderProps) {
  return (
    <header className="sticky top-0 z-50 border-b border-border/70 bg-background/90 backdrop-blur-xl">
      <div className="container-shell">
        <div className="flex flex-col gap-4 py-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-center justify-between gap-6">
            <Link
              href="/"
              className="flex flex-col transition-opacity duration-300 hover:opacity-80"
            >
              <span className="font-mono text-xs uppercase tracking-[0.28em] text-muted">
                Diesel Contracting of NY
              </span>
              <span className="text-xl font-semibold text-text">
                Diesel Contracting
              </span>
            </Link>

            <Link href="/contact" className="button-primary lg:hidden">
              {ctaLabel}
            </Link>
          </div>

          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:gap-8">
            <nav className="flex flex-wrap items-center gap-2 text-sm text-muted">
              {navigation.map((item) =>
                item.external ? (
                  <a
                    key={item.label}
                    href={item.href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full px-3 py-2 transition-colors duration-300 hover:bg-surface hover:text-text"
                  >
                    {item.label}
                    <ExternalLink className="size-3.5" />
                  </a>
                ) : (
                  <Link
                    key={item.label}
                    href={item.href}
                    className="rounded-full px-3 py-2 transition-colors duration-300 hover:bg-surface hover:text-text"
                  >
                    {item.label}
                  </Link>
                ),
              )}
            </nav>

            <Link href="/contact" className="button-primary hidden lg:inline-flex">
              {ctaLabel}
              <ArrowRight className="size-4" />
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
