import type { Metadata } from "next";
import { Fraunces, JetBrains_Mono, Manrope } from "next/font/google";

import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { getSiteContent } from "@/lib/content";
import "@/styles/globals.css";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
});

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
});

const jetBrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
});

const content = getSiteContent();

export const metadata: Metadata = {
  title: {
    default: "Diesel Contracting",
    template: "%s | Diesel Contracting",
  },
  description: content.home.subheadline,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${manrope.variable} ${fraunces.variable} ${jetBrainsMono.variable} bg-background font-sans text-text`}
      >
        <div className="relative min-h-screen bg-background">
          <SiteHeader
            navigation={content.navigation}
            ctaLabel={content.home.primaryCta}
          />
          <main>{children}</main>
          <SiteFooter
            navigation={content.navigation}
            contact={content.contact}
            copyright={content.footer.copyright}
          />
        </div>
      </body>
    </html>
  );
}
