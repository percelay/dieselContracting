import Image from "next/image";

import { featuredProjects } from "@/lib/content";

export function ProjectShowcase() {
  return (
    <section className="border-b border-border bg-surface py-16 sm:py-20">
      <div className="container-shell">
        <div className="grid gap-5 lg:grid-cols-3">
          {featuredProjects.map((project) => (
            <article
              key={project.imageSrc}
              className="group relative overflow-hidden rounded-[2rem] border border-border bg-background shadow-card"
            >
              <div className="relative aspect-[4/4.5] overflow-hidden">
                <Image
                  src={project.imageSrc}
                  alt={project.imageAlt}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                  sizes="(min-width: 1024px) 33vw, 100vw"
                />
                <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_28%,rgba(18,22,29,0.78)_100%)]" />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-6">
                  <p className="max-w-[12rem] font-mono text-xs uppercase tracking-[0.28em] text-white/88">
                    {project.label}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
