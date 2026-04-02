import Link from "next/link";
import {
  ArrowRight,
  Building2,
  ClipboardList,
  Leaf,
  Phone,
  Sparkles,
} from "lucide-react";

import { FeatureCard } from "@/components/feature-card";
import { HeroSection } from "@/components/hero-section";
import { ProjectShowcase } from "@/components/project-showcase";
import { getContactActions, getSiteContent } from "@/lib/content";

export default function HomePage() {
  const content = getSiteContent();

  return (
    <>
      <HeroSection
        title={content.home.headline}
        description={content.home.subheadline}
        imageSrc="/storefront.png"
        imageAlt="Diesel Contracting storefront"
        actions={getContactActions(content)}
        eyebrow="Diesel Contracting"
      />

      <ProjectShowcase />

      <section className="border-b border-border py-16 sm:py-20">
        <div className="container-shell grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-start">
          <div className="space-y-6">
            <p className="font-mono text-xs uppercase tracking-[0.28em] text-primary">
              {content.about.title}
            </p>
            <h2 className="font-serif text-4xl leading-tight text-text sm:text-5xl">
              {content.about.title}
            </h2>
            <p className="max-w-2xl text-base leading-8 text-muted">
              {content.about.body}
            </p>
          </div>

          <div className="card-surface">
            <div className="flex size-12 items-center justify-center rounded-2xl bg-primary/12 text-primary">
              <Building2 className="size-5" />
            </div>
            <p className="mt-6 text-sm leading-7 text-muted">
              {content.contact.address}
            </p>
            <Link href="/about" className="button-secondary mt-8">
              About
              <ArrowRight className="size-4" />
            </Link>
          </div>
        </div>
      </section>

      <section className="border-b border-border bg-surface py-16 sm:py-20">
        <div className="container-shell space-y-10">
          <div className="max-w-3xl space-y-4">
            <p className="font-mono text-xs uppercase tracking-[0.28em] text-primary">
              {content.greenWork.title}
            </p>
            <h2 className="font-serif text-4xl leading-tight text-text sm:text-5xl">
              {content.greenWork.title}
            </h2>
            <p className="text-base leading-8 text-muted">{content.greenWork.body}</p>
          </div>

          <div className="grid gap-5 lg:grid-cols-3">
            <FeatureCard
              icon={Leaf}
              title={content.greenWork.sections[0].title}
              description={content.greenWork.sections[0].description}
            />
            <FeatureCard
              icon={Sparkles}
              title={content.greenWork.sections[1].title}
              description={content.greenWork.sections[1].description}
            />
            <FeatureCard
              icon={ClipboardList}
              title={content.greenWork.sections[2].title}
              description={content.greenWork.sections[2].description}
            />
          </div>

          <Link href="/green-work" className="button-secondary">
            Green Work
            <ArrowRight className="size-4" />
          </Link>
        </div>
      </section>

      <section className="border-b border-border py-16 sm:py-20">
        <div className="container-shell grid gap-6 lg:grid-cols-[0.85fr_1.15fr]">
          <div className="space-y-4">
            <p className="font-mono text-xs uppercase tracking-[0.28em] text-primary">
              {content.advantage.title}
            </p>
            <h2 className="font-serif text-4xl leading-tight text-text sm:text-5xl">
              {content.advantage.title}
            </h2>
            <p className="inline-flex rounded-full border border-primary/20 bg-primary/10 px-4 py-2 font-mono text-xs uppercase tracking-[0.24em] text-primary">
              {content.advantage.experience}
            </p>
          </div>

          <div className="grid gap-5">
            <article className="card-surface">
              <p className="text-base leading-8 text-muted">{content.advantage.body}</p>
            </article>
            <article className="card-surface">
              <div className="flex size-12 items-center justify-center rounded-2xl bg-primary/12 text-primary">
                <Building2 className="size-5" />
              </div>
              <h3 className="mt-6 font-serif text-3xl leading-tight text-text">
                {content.advantage.assistTitle}
              </h3>
              <p className="mt-4 text-sm leading-7 text-muted">
                {content.advantage.assistBody}
              </p>
            </article>
            <Link href="/advantage" className="button-secondary">
              Competitive Advantage
              <ArrowRight className="size-4" />
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-[linear-gradient(135deg,color-mix(in_oklab,var(--color-primary)_14%,transparent),transparent_55%)] py-16 sm:py-20">
        <div className="container-shell grid gap-8 rounded-[2rem] border border-border bg-surface p-8 shadow-card sm:p-10 lg:grid-cols-[1fr_auto] lg:items-center">
          <div className="space-y-4">
            <p className="font-mono text-xs uppercase tracking-[0.28em] text-primary">
              {content.contact.title}
            </p>
            <h2 className="font-serif text-4xl leading-tight text-text sm:text-5xl">
              {content.contact.title}
            </h2>
            <div className="space-y-2 text-sm leading-7 text-muted">
              <p>{content.contact.telephone}</p>
              <p>{content.contact.email}</p>
              <p>{content.contact.address}</p>
            </div>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
            <Link href="/contact" className="button-primary">
              {content.home.primaryCta}
              <ArrowRight className="size-4" />
            </Link>
            <a
              href={`tel:${content.contact.telephone.replace(/[^\d]/g, "")}`}
              className="button-secondary"
            >
              <Phone className="size-4" />
              {content.home.secondaryCta}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
