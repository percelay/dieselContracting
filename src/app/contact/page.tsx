import type { Metadata } from "next";
import { Mail, MapPin, Phone } from "lucide-react";

import { ContactForm } from "@/components/contact-form";
import { HeroSection } from "@/components/hero-section";
import { getSiteContent } from "@/lib/content";

const content = getSiteContent();

export const metadata: Metadata = {
  title: "Contact",
  description: content.contact.title,
};

export default function ContactPage() {
  return (
    <>
      <HeroSection
        title={content.contact.title}
        description={content.home.subheadline}
        imageSrc="/images/p1.webp"
        imageAlt="Residential project"
        actions={[
          {
            label: content.home.secondaryCta,
            href: `tel:${content.contact.telephone.replace(/[^\d]/g, "")}`,
          },
        ]}
        eyebrow="Contact"
        compact
      />

      <section className="py-16 sm:py-20">
        <div className="container-shell grid gap-6 lg:grid-cols-[0.78fr_1.22fr]">
          <div className="grid gap-5">
            <article className="card-surface">
              <div className="flex size-12 items-center justify-center rounded-2xl bg-primary/12 text-primary">
                <Phone className="size-5" />
              </div>
              <h2 className="mt-6 font-serif text-3xl leading-tight text-text">
                {content.contact.telephone}
              </h2>
            </article>

            <article className="card-surface">
              <div className="flex size-12 items-center justify-center rounded-2xl bg-primary/12 text-primary">
                <Mail className="size-5" />
              </div>
              <h2 className="mt-6 break-all font-serif text-2xl leading-tight text-text sm:text-3xl">
                {content.contact.email}
              </h2>
            </article>

            <article className="card-surface">
              <div className="flex size-12 items-center justify-center rounded-2xl bg-primary/12 text-primary">
                <MapPin className="size-5" />
              </div>
              <h2 className="mt-6 font-serif text-3xl leading-tight text-text">
                {content.contact.address}
              </h2>
            </article>
          </div>

          <ContactForm contact={content.contact} />
        </div>
      </section>
    </>
  );
}
