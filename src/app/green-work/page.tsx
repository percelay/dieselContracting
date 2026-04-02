import type { Metadata } from "next";
import { Fan, Leaf, ShowerHead } from "lucide-react";

import { FeatureCard } from "@/components/feature-card";
import { HeroSection } from "@/components/hero-section";
import { getSiteContent } from "@/lib/content";

const content = getSiteContent();

export const metadata: Metadata = {
  title: "Green Work",
  description: content.greenWork.body,
};

export default function GreenWorkPage() {
  return (
    <>
      <HeroSection
        title={content.greenWork.title}
        description={content.greenWork.body}
        imageSrc="/images/k1.webp"
        imageAlt="Eco-friendly kitchen remodeling"
        actions={[{ label: content.home.primaryCta, href: "/contact" }]}
        eyebrow="Green Work"
        compact
      />

      <section className="py-16 sm:py-20">
        <div className="container-shell grid gap-5 lg:grid-cols-3">
          <FeatureCard
            icon={Leaf}
            title={content.greenWork.sections[0].title}
            description={content.greenWork.sections[0].description}
          />
          <FeatureCard
            icon={ShowerHead}
            title={content.greenWork.sections[1].title}
            description={content.greenWork.sections[1].description}
          />
          <FeatureCard
            icon={Fan}
            title={content.greenWork.sections[2].title}
            description={content.greenWork.sections[2].description}
          />
        </div>
      </section>
    </>
  );
}
