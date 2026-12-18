import { ArrowRight, ArrowUpRight, Star } from "lucide-react";
import { business, contact, googleReviews, industries, media, products } from "@/config/site";
import { createGeneralWhatsAppUrl, createProductWhatsAppUrl } from "@/lib/enquiry";
import { SafeImage } from "./SafeImage";

export function Heritage() {
  return (
    <section id="story" className="section-y bg-espresso" aria-labelledby="story-title">
      <div className="container-x grid gap-12 lg:grid-cols-[2fr_3fr] lg:gap-20">
        <p aria-hidden className="font-display display-xl font-bold leading-[0.95] tracking-[-0.03em]">
          Since
          <br />
          <span className="outline-text">1936</span>
        </p>
        <div>
          <p className="eyebrow text-cream-text">Our Story</p>
          <h2 id="story-title" className="display-md mt-5">
            Three generations. A lasting commitment.
          </h2>
          <p className="mt-8 max-w-2xl text-lg text-cream-text">{business.description}</p>
          <hr className="my-10 border-line-dark" />
          <p className="font-display text-xl font-semibold tracking-[-0.02em] sm:text-2xl">
            A family legacy built on quality, integrity, and dependable service.
          </p>
        </div>
      </div>
    </section>
  );
}

export function Products() {
  const [a, b, ...rest] = products;
  return (
    <section id="products" className="section-y bg-paper text-ink" aria-labelledby="products-title">
      <div className="container-x">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="eyebrow text-ink-soft">Our Products</p>
            <h2 id="products-title" className="display-lg mt-5">
              Materials you
              <br />
              can depend on.
            </h2>
          </div>
          <p className="max-w-sm text-ink-soft">
            Six product lines supplied in bulk and wholesale to customers across Tamil Nadu.
          </p>
        </div>

        <div className="mt-14 grid gap-8 md:grid-cols-2">
          {[a, b]
            .filter((p): p is NonNullable<typeof p> => Boolean(p))
            .map((p, i) => (
              <article key={p.name} className="group">
                <div className="aspect-[4/3] overflow-hidden bg-espresso-3">
                  <SafeImage
                    src={p.image}
                    alt={p.alt}
                    label={p.name}
                    sizes="(min-width:768px) 50vw, 100vw"
                    className="h-full w-full transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="mt-6 flex items-start justify-between gap-6 border-b border-line-light pb-6">
                  <div>
                    <span className="eyebrow text-ink-soft">0{i + 1}</span>
                    <h3 className="mt-2 text-4xl">{p.name}</h3>
                    <p className="mt-3 max-w-md text-ink-soft">{p.description}</p>
                  </div>
                  <EnquireButton name={p.name} />
                </div>
              </article>
            ))}
        </div>

        <ul className="mt-8 md:mt-12 md:border-t md:border-line-light">
          {rest.map((p, i) => (
            <li
              key={p.name}
              className="group grid grid-cols-1 gap-5 border-b border-line-light py-7 md:grid-cols-[60px_140px_1fr_auto] md:items-center md:gap-8"
            >
              <span className="eyebrow order-2 text-ink-soft md:order-1">0{i + 3}</span>
              <div className="order-1 aspect-[4/3] w-full overflow-hidden bg-espresso-3 md:order-2 md:w-[140px]">
                <SafeImage
                  src={p.image}
                  alt={p.alt}
                  label={p.name}
                  sizes="(min-width:768px) 140px, 100vw"
                  className="h-full w-full transition-transform duration-700 group-hover:scale-[1.03]"
                />
              </div>
              <div className="order-3">
                <h3 className="text-3xl md:text-4xl">{p.name}</h3>
                <p className="mt-2 max-w-xl text-ink-soft">{p.description}</p>
              </div>
              <div className="order-4">
                <EnquireButton name={p.name} />
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function EnquireButton({ name }: { name: string }) {
  return (
    <a
      href={createProductWhatsAppUrl(name, contact.whatsapp)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Enquire about ${name} on WhatsApp`}
      className="group/btn inline-flex min-h-11 shrink-0 items-center gap-2 font-semibold underline-offset-8 hover:underline"
    >
      Enquire{" "}
      <ArrowRight
        size={18}
        aria-hidden
        className="transition-transform group-hover/btn:translate-x-1"
      />
    </a>
  );
}

export function Industries() {
  return (
    <section id="industries" className="section-y bg-espresso-2" aria-labelledby="ind-title">
      <div className="container-x grid gap-12 lg:grid-cols-2 lg:gap-20">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <p className="eyebrow text-cream-text">Industries We Serve</p>
          <h2 id="ind-title" className="display-lg mt-5">
            Supplying small businesses
            <br />
            and major industries.
          </h2>
        </div>
        <ol className="border-t border-line-dark">
          {industries.map((n, i) => (
            <li
              key={n}
              className="group flex items-baseline gap-8 border-b border-line-dark py-8 transition-colors hover:bg-espresso-3 md:py-10 md:pl-4"
            >
              <span className="eyebrow text-cream-text">0{i + 1}</span>
              <span className="font-display text-2xl font-bold tracking-[-0.02em] transition-transform duration-300 group-hover:translate-x-2 md:text-4xl">
                {n}
              </span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function Gallery() {
  return (
    <section id="gallery" className="section-y bg-espresso" aria-labelledby="gallery-title">
      <div className="container-x">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="eyebrow text-cream-text">Gallery</p>
            <h2 id="gallery-title" className="display-lg mt-5">
              From wood
              <br />
              to charcoal.
            </h2>
          </div>
          <p className="max-w-sm text-cream-text">
            A short look at how our charcoal is made — wood stacked into mounds, burned slow, then
            cooled and quenched at our yards.
          </p>
        </div>

        <figure className="mx-auto mt-14 w-full max-w-4xl border border-line-dark bg-espresso-3">
          <video
            className="block h-auto w-full bg-black"
            src={media.galleryVideo}
            poster={media.galleryPoster}
            controls
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
          >
            Your browser does not support the video tag.
          </video>
          <figcaption className="flex flex-wrap items-baseline justify-between gap-3 border-t border-line-dark px-5 py-4">
            <span className="font-display text-lg font-semibold tracking-[-0.01em] text-cream">
              Inside the depot
            </span>
            <span className="eyebrow text-cream-text">2 min 52 sec</span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}

export function ImageBreak() {
  return (
    <section
      className="relative flex min-h-[70vh] items-end overflow-hidden bg-espresso"
      aria-labelledby="break-title"
    >
      <SafeImage
        src={media.charcoalLighting}
        alt="Charcoal glowing in a grill"
        label=""
        widths={[640, 1066, 1600]}
        className="absolute inset-0 h-full w-full object-[center_40%]"
      />
      <div className="absolute inset-0 bg-overlay-break" aria-hidden />
      <div className="container-x relative pb-16 pt-28 sm:pb-20 sm:pt-36">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <h2
            id="break-title"
            className="text-[clamp(1.75rem,3.4vw,3rem)] font-bold leading-[1.12] tracking-[-0.03em]"
          >
            Quality materials.
            <br />
            Reliable relationships.
          </h2>
          <a
            href={googleReviews.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group/rev inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-white underline-offset-8 hover:underline"
          >
            View on Google
            <ArrowRight
              size={15}
              aria-hidden
              className="transition-transform group-hover/rev:translate-x-1"
            />
          </a>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {googleReviews.items.map((review) => (
            <article
              key={review.title}
              className="flex flex-col justify-between border border-line-dark bg-espresso/80 p-6 backdrop-blur-sm"
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <span className="eyebrow text-[#c8a86b]">{review.title}</span>
                  <div
                    className="flex items-center gap-0.5 text-[#c8a86b]"
                    aria-label={`${review.rating} out of 5 stars`}
                  >
                    {Array.from({ length: 5 }).map((_, starIdx) => (
                      <Star
                        key={starIdx}
                        size={13}
                        aria-hidden
                        className={starIdx < review.rating ? "fill-current" : "opacity-30"}
                      />
                    ))}
                  </div>
                </div>
                <blockquote className="mt-4 text-sm leading-relaxed text-cream-text sm:text-base">
                  “{review.text}”
                </blockquote>
              </div>
              <p className="mt-5 border-t border-line-dark pt-4 text-xs font-semibold text-white">
                {review.segment}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

const manufacturingHighlights = [
  "Multiple manufacturing units",
  "Continuous production operations",
  "Coordinated manufacturing activities",
  "Consistent product availability",
  "Bulk order support",
];

export function Distribution() {
  return (
    <section id="distribution" className="section-y bg-espresso" aria-labelledby="dist-title">
      <div className="container-x">
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-20">
          <div>
            <p className="eyebrow text-[#c8a86b]">Multiple Manufacturing Units</p>
            <h2 id="dist-title" className="display-lg mt-5">
              Continuous Production.
              <br />
              Consistent Supply.
            </h2>
          </div>
          <p className="self-end text-xl text-cream-text">{business.distribution}</p>
        </div>
        <ol className="mt-16 grid border-t border-line-dark sm:grid-cols-2 lg:grid-cols-3">
          {manufacturingHighlights.map((t, i) => (
            <li
              key={t}
              className="border-b border-line-dark py-8 sm:pr-8 lg:pr-10"
            >
              <span className="eyebrow text-[#c8a86b]">0{i + 1}</span>
              <h3 className="mt-3 text-2xl sm:text-3xl">{t}</h3>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

const reasons = [
  "Serving customers since 1936",
  "Proud third-generation family business",
  "Supplying hotels and industries",
  "Yards across Tamil Nadu",
  "Reliable bulk and wholesale distribution",
  "Commitment to quality and dependable service",
];

export function WhyHanuman() {
  return (
    <section
      className="section-y border-t border-line-dark bg-espresso-2"
      aria-labelledby="why-title"
    >
      <div className="container-x grid gap-12 lg:grid-cols-[1fr_2fr]">
        <div>
          <p className="eyebrow text-cream-text">Why Hanuman</p>
          <h2 id="why-title" className="display-md mt-5">
            Why businesses choose us.
          </h2>
        </div>
        <ol className="grid border-t border-line-dark sm:grid-cols-2 sm:gap-x-10">
          {reasons.map((r, i) => (
            <li key={r} className="flex gap-5 border-b border-line-dark py-6">
              <span className="eyebrow pt-1.5 text-cream-text">0{i + 1}</span>
              <span className="text-lg">{r}</span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function Commitment() {
  return (
    <section className="section-y bg-espresso" aria-labelledby="commit-title">
      <div className="container-x">
        <p className="eyebrow text-cream-text">Our Commitment</p>
        <h2 id="commit-title" className="display-lg mt-6 max-w-5xl normal-case">
          “Three generations of quality, trust, and reliable supply.”
        </h2>
        <p className="mt-10 max-w-2xl text-lg text-cream-text lg:ml-auto">
          For three generations, Hanuman Charcoal Depot has remained committed to delivering quality
          products and building long-term relationships with customers. Our experience, extensive
          supply network, and customer-first approach make us a dependable partner for businesses
          across Tamil Nadu.
        </p>
      </div>
    </section>
  );
}

export function ContactSection() {
  return (
    <section
      id="contact"
      className="section-y border-t border-line-light bg-paper text-ink"
      aria-labelledby="contact-title"
    >
      <div className="container-x">
        <p className="eyebrow text-[#8e7448]">Get in Touch</p>
        <h2
          id="contact-title"
          className="mt-4 text-[clamp(2rem,4vw,3rem)] font-bold leading-[1.1] tracking-[-0.03em] text-ink"
        >
          Contact Hanuman Charcoal Depot
        </h2>
        <p className="mt-4 max-w-2xl text-base text-ink-soft sm:text-lg">
          For product details, bulk orders and supply enquiries, please contact us.
        </p>

        <div className="mt-12 grid gap-x-16 md:grid-cols-2">
          <div>
            <div className="border-b border-line-light py-6">
              <p className="eyebrow text-[#8e7448]">Phone</p>
              <p className="mt-2.5 text-base font-medium text-ink sm:text-lg">
                <a
                  href={`tel:${contact.landline.replace(/[^\d+]/g, "")}`}
                  className="underline-offset-4 hover:underline"
                >
                  044 2535 4243
                </a>
                <span className="mx-2 text-ink-soft" aria-hidden>
                  ·
                </span>
                <a
                  href={`tel:+91${contact.phone.replace(/\D/g, "")}`}
                  className="underline-offset-4 hover:underline"
                >
                  +91 98401 83050
                </a>
              </p>
            </div>

            <div className="border-b border-line-light py-6">
              <p className="eyebrow text-[#8e7448]">Email</p>
              <p className="mt-2.5 text-base font-medium text-ink sm:text-lg">
                <a
                  href={`mailto:${contact.email}`}
                  className="break-all underline-offset-4 hover:underline"
                >
                  {contact.email}
                </a>
              </p>
            </div>

            <div className="border-b border-line-light py-6">
              <p className="eyebrow text-[#8e7448]">Address</p>
              <p className="mt-2.5 max-w-lg text-base leading-relaxed text-ink sm:text-lg">
                {contact.address}
              </p>
            </div>
          </div>

          <div>
            <div className="border-b border-line-light py-6">
              <p className="eyebrow text-[#8e7448]">Business Hours</p>
              <div className="mt-2.5 space-y-1 text-base text-ink sm:text-lg">
                {contact.hours.map((line) => (
                  <p key={line}>{line}</p>
                ))}
              </div>
            </div>

            <div className="border-b border-line-light py-6">
              <p className="eyebrow text-[#8e7448]">Find Us</p>
              <p className="mt-2.5">
                <a
                  href={googleReviews.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group/link inline-flex items-center gap-1.5 text-base font-medium text-ink underline-offset-4 hover:underline sm:text-lg"
                >
                  Open location in Google Maps
                  <ArrowUpRight
                    size={17}
                    aria-hidden
                    className="transition-transform group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5"
                  />
                </a>
              </p>
            </div>

            <div className="border-b border-line-light py-6">
              <p className="eyebrow text-[#8e7448]">WhatsApp Enquiry</p>
              <p className="mt-2.5">
                <a
                  href={createGeneralWhatsAppUrl(contact.whatsapp)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group/link inline-flex items-center gap-1.5 text-base font-medium text-ink underline-offset-4 hover:underline sm:text-lg"
                >
                  Message us on WhatsApp
                  <ArrowUpRight
                    size={17}
                    aria-hidden
                    className="transition-transform group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5"
                  />
                </a>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
