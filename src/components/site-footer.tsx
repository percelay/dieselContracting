import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";

import type { SiteContent } from "@/lib/content";

type SiteFooterProps = {
  navigation: SiteContent["navigation"];
  contact: SiteContent["contact"];
  copyright: string;
};

export function SiteFooter({
  navigation,
  contact,
  copyright,
}: SiteFooterProps) {
  return (
    <footer className="border-t border-border bg-surface">
      <div className="container-shell py-12">
        <div className="grid gap-10 lg:grid-cols-[1.35fr_1fr_1fr]">
          <div className="space-y-4">
            <p className="font-mono text-xs uppercase tracking-[0.28em] text-muted">
              Diesel Contracting
            </p>
            <p className="max-w-xl text-sm leading-7 text-muted">{copyright}</p>
          </div>

          <div className="space-y-4">
            <h2 className="text-sm font-semibold uppercase tracking-[0.18em] text-text">
              Navigation Links
            </h2>
            <div className="flex flex-col gap-2 text-sm text-muted">
              {navigation.map((item) =>
                item.external ? (
                  <a
                    key={item.label}
                    href={item.href}
                    target="_blank"
                    rel="noreferrer"
                    className="transition-colors duration-300 hover:text-text"
                  >
                    {item.label}
                  </a>
                ) : (
                  <Link
                    key={item.label}
                    href={item.href}
                    className="transition-colors duration-300 hover:text-text"
                  >
                    {item.label}
                  </Link>
                ),
              )}
            </div>
          </div>

          <div className="space-y-4">
            <h2 className="text-sm font-semibold uppercase tracking-[0.18em] text-text">
              Contact Info
            </h2>
            <div className="space-y-3 text-sm text-muted">
              <a
                href={`tel:${contact.telephone.replace(/[^\d]/g, "")}`}
                className="flex items-start gap-3 transition-colors duration-300 hover:text-text"
              >
                <Phone className="mt-0.5 size-4 shrink-0" />
                <span>{contact.telephone}</span>
              </a>
              <a
                href={`mailto:${contact.email}`}
                className="flex items-start gap-3 transition-colors duration-300 hover:text-text"
              >
                <Mail className="mt-0.5 size-4 shrink-0" />
                <span>{contact.email}</span>
              </a>
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 size-4 shrink-0" />
                <span>{contact.address}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
