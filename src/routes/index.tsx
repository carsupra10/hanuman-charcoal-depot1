import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Header } from "@/components/site/Header";
import { Hero } from "@/components/site/Hero";
import { Commitment, Distribution, Gallery, Heritage, ImageBreak, Industries, Products, WhyHanuman } from "@/components/site/Sections";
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
          areaServed: "Tamil Nadu, India",
          address: { "@type": "PostalAddress", addressLocality: "Chennai", addressRegion: "Tamil Nadu", addressCountry: "IN" },
          makesOffer: products.map((p) => ({ "@type": "Offer", itemOffered: { "@type": "Product", name: p.name } })),
          ...(contact.siteUrl ? { url: contact.siteUrl } : {}),
        }),
      },
    ],
  }),
  component: Index,
});

function Index() {
  const [selected, setSelected] = useState("");
  const [nonce, setNonce] = useState(0);
  const [announce, setAnnounce] = useState("");

  const onEnquire = (p: string) => {
    setSelected(p);
    setNonce((n) => n + 1);
    setAnnounce(`${p} selected in the enquiry form.`);
    document.getElementById("enquiry")?.scrollIntoView({ behavior: "smooth" });
    setTimeout(() => document.getElementById("product")?.focus({ preventScroll: true }), 500);
  };

  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground">Skip to content</a>
      <Header />
      <main id="main">
        <Hero />
        <Heritage />
        <Products onEnquire={onEnquire} />
        <Industries />
        <Gallery />
        <ImageBreak />
        <Distribution />
        <WhyHanuman />
        <Commitment />
        <Enquiry selected={selected} selectNonce={nonce} />
      </main>
      <Footer />
      <p aria-live="polite" className="sr-only">{announce}</p>
    </>
  );
}
