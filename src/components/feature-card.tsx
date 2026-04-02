import type { LucideIcon } from "lucide-react";

type FeatureCardProps = {
  icon: LucideIcon;
  title: string;
  description: string;
};

export function FeatureCard({
  icon: Icon,
  title,
  description,
}: FeatureCardProps) {
  return (
    <article className="card-surface h-full">
      <div className="flex size-12 items-center justify-center rounded-2xl bg-primary/12 text-primary">
        <Icon className="size-5" />
      </div>
      <div className="mt-6 space-y-4">
        <h2 className="font-serif text-3xl leading-tight text-text">{title}</h2>
        <p className="text-sm leading-7 text-muted">{description}</p>
      </div>
    </article>
  );
}
