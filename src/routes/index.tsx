import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/site/Header";
import { Hero } from "@/components/site/Hero";
import { hasSplashCompleted, SplashScreen } from "@/components/site/SplashScreen";
import {
  Commitment,
  ContactSection,
  Distribution,
  Gallery,
  Heritage,
  ImageBreak,
  Industries,
  Products,
  WhyHanuman,
} from "@/components/site/Sections";
import { Enquiry } from "@/components/site/Enquiry";
import { Footer } from "@/components/site/Footer";
import { business, contact, products } from "@/config/site";

const title = "Hanuman Charcoal Depot | Charcoal & Industrial Supplies Chennai";
const description =
  "Established in 1936, Hanuman Charcoal Depot supplies charcoal, briquettes, industrial salt and firewood to businesses across Tamil Nadu.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      ...(contact.siteUrl
        ? [{ property: "og:image", content: `${contact.siteUrl}/hanuman-logo-full.png` }]
        : []),
      ...(contact.siteUrl
        ? [{ name: "twitter:image", content: `${contact.siteUrl}/hanuman-logo-full.png` }]
        : []),
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      ...(contact.siteUrl ? [{ property: "og:url", content: contact.siteUrl }] : []),
    ],
    links: contact.siteUrl ? [{ rel: "canonical", href: contact.siteUrl }] : [],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "LocalBusiness",
          name: business.name,
          description: business.description,
          foundingDate: String(business.established),
          telephone: contact.phone,
          image: contact.siteUrl ? `${contact.siteUrl}/hanuman-logo-full.png` : undefined,
          areaServed: "Tamil Nadu, India",
          address: {
            "@type": "PostalAddress",
            addressLocality: "Chennai",
            addressRegion: "Tamil Nadu",
            addressCountry: "IN",
          },
          makesOffer: products.map((p) => ({
            "@type": "Offer",
            itemOffered: { "@type": "Product", name: p.name },
          })),
          ...(contact.siteUrl ? { url: contact.siteUrl } : {}),
        }),
      },
    ],
  }),
  component: Index,
});

function Index() {
  const [contentReady, setContentReady] = useState(() => hasSplashCompleted());
  const [logoReady, setLogoReady] = useState(() => hasSplashCompleted());

  return (
    <>
      <SplashScreen
        onRevealContent={() => setContentReady(true)}
        onLogoDocked={() => setLogoReady(true)}
      />
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground"
      >
        Skip to content
      </a>
      <Header logoReady={logoReady} navReady={contentReady} />
      <main id="main">
        <Hero revealReady={contentReady} />
        <Heritage />
        <Products />
        <Industries />
        <Gallery />
        <ImageBreak />
        <Distribution />
        <WhyHanuman />
        <Commitment />
        <Enquiry />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
