import type { Metadata } from "next";
import { CheckCircle2, ClipboardList, Warehouse } from "lucide-react";

import { HeroSection } from "@/components/hero-section";
import { getSiteContent } from "@/lib/content";

const content = getSiteContent();

export const metadata: Metadata = {
  title: "Competitive Advantage",
  description: content.advantage.body,
};

export default function AdvantagePage() {
  return (
    <>
      <HeroSection
        title={content.advantage.title}
        description={content.advantage.body}
        imageSrc="/images/c1.webp"
        imageAlt="Commercial project"
        actions={[{ label: content.home.primaryCta, href: "/contact" }]}
        eyebrow="Competitive Advantage"
        compact
      />

      <section className="border-b border-border py-16 sm:py-20">
        <div className="container-shell grid gap-5 lg:grid-cols-[0.8fr_1.2fr]">
          <article className="card-surface space-y-6">
            <p className="font-mono text-xs uppercase tracking-[0.28em] text-primary">
              {content.advantage.experience}
            </p>
            <p className="text-base leading-8 text-muted">{content.advantage.body}</p>
          </article>

          <article className="card-surface">
            <div className="flex size-12 items-center justify-center rounded-2xl bg-primary/12 text-primary">
              <ClipboardList className="size-5" />
            </div>
            <h2 className="mt-6 font-serif text-4xl leading-tight text-text">
              {content.advantage.assistTitle}
            </h2>
            <div className="mt-6 grid gap-4">
              {content.advantage.assistItems.map((item, index) => (
                <div
                  key={`${item}-${index}`}
                  className="flex items-start gap-3 rounded-2xl border border-border bg-background px-4 py-4"
                >
                  {index < 5 ? (
                    <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-primary" />
                  ) : index < 7 ? (
                    <Warehouse className="mt-0.5 size-4 shrink-0 text-primary" />
                  ) : (
                    <ClipboardList className="mt-0.5 size-4 shrink-0 text-primary" />
                  )}
                  <p className="text-sm leading-7 text-muted">{item}</p>
                </div>
              ))}
            </div>
          </article>
        </div>
      </section>
    </>
  );
}
