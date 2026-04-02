import type { Metadata } from "next";
import { Building2, MapPin, Users } from "lucide-react";

import { HeroSection } from "@/components/hero-section";
import { getSiteContent } from "@/lib/content";

const content = getSiteContent();

export const metadata: Metadata = {
  title: "About",
  description: content.about.body,
};

export default function AboutPage() {
  return (
    <>
      <HeroSection
        title={content.about.title}
        description={content.about.body}
        imageSrc="/images/p6.webp"
        imageAlt="Diesel Contracting interior work"
        actions={[{ label: content.home.primaryCta, href: "/contact" }]}
        eyebrow="About"
        compact
      />

      <section className="border-b border-border py-16 sm:py-20">
        <div className="container-shell grid gap-5 lg:grid-cols-3">
          <article className="card-surface">
            <div className="flex size-12 items-center justify-center rounded-2xl bg-primary/12 text-primary">
              <Building2 className="size-5" />
            </div>
            <p className="mt-6 text-sm leading-7 text-muted">{content.about.body}</p>
          </article>

          <article className="card-surface">
            <div className="flex size-12 items-center justify-center rounded-2xl bg-primary/12 text-primary">
              <Users className="size-5" />
            </div>
            <p className="mt-6 text-sm leading-7 text-muted">
              We place great emphasis on teamwork and quality control.
            </p>
          </article>

          <article className="card-surface">
            <div className="flex size-12 items-center justify-center rounded-2xl bg-primary/12 text-primary">
              <MapPin className="size-5" />
            </div>
            <p className="mt-6 text-sm leading-7 text-muted">
              Our main offices are based in Astoria.
            </p>
          </article>
        </div>
      </section>
    </>
  );
}
