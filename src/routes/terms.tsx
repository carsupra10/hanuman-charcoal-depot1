import { createFileRoute, Link } from "@tanstack/react-router";
import { business, contact } from "@/config/site";

export const Route = createFileRoute("/terms")({
  head: () => ({
    meta: [
      { title: "Website Terms | Hanuman Charcoal Depot" },
      {
        name: "description",
        content:
          "Terms for using the Hanuman Charcoal Depot website and submitting product enquiries.",
      },
      { property: "og:title", content: "Website Terms | Hanuman Charcoal Depot" },
      {
        property: "og:description",
        content: "Website use, product information and enquiry terms for Hanuman Charcoal Depot.",
      },
      { name: "twitter:title", content: "Website Terms | Hanuman Charcoal Depot" },
      {
        name: "twitter:description",
        content: "Website use, product information and enquiry terms for Hanuman Charcoal Depot.",
      },
      ...(contact.siteUrl ? [{ property: "og:url", content: `${contact.siteUrl}/terms` }] : []),
    ],
    links: contact.siteUrl ? [{ rel: "canonical", href: `${contact.siteUrl}/terms` }] : [],
  }),
  component: TermsPage,
});

function TermsPage() {
  return (
    <main className="min-h-screen bg-paper px-6 py-16 text-ink md:px-12">
      <article className="mx-auto max-w-3xl">
        <Link to="/" className="text-sm underline underline-offset-4">
          Back to home
        </Link>
        <p className="eyebrow mt-12 text-ink-soft">Website information</p>
        <h1 className="display-lg mt-4">Website terms</h1>
        <p className="mt-6 text-sm text-ink-soft">Last updated: 14 December 2026</p>
        <div className="mt-10 space-y-8 leading-7">
          <section>
            <h2 className="text-2xl font-semibold">Website purpose</h2>
            <p className="mt-3">
              This website provides general information about {business.name}, its products and its
              supply capabilities. It allows visitors to contact the business about potential
              requirements.
            </p>
          </section>
          <section>
            <h2 className="text-2xl font-semibold">Product information and quotations</h2>
            <p className="mt-3">
              Product descriptions, photographs and other website content are illustrative and
              informational. Product specifications, grades, stock, minimum quantities, prices,
              taxes, delivery availability and timelines must be confirmed directly with the
              business. A website enquiry is not an order acceptance, quotation, supply commitment
              or contract.
            </p>
          </section>
          <section>
            <h2 className="text-2xl font-semibold">Enquiries and communications</h2>
            <p className="mt-3">
              Submitting the website form opens a prepared message in WhatsApp. You must review and
              send the message yourself. Sending a message does not guarantee availability or
              acceptance of an order. Any commercial transaction is subject to separate confirmation
              by the business.
            </p>
          </section>
          <section>
            <h2 className="text-2xl font-semibold">Website content and third-party services</h2>
            <p className="mt-3">
              We aim to keep information useful and current but do not guarantee that every page,
              image, link or description is complete, error-free or continuously available. The site
              may link to or load services operated by third parties; their terms and policies apply
              to your use of those services.
            </p>
          </section>
          <section>
            <h2 className="text-2xl font-semibold">Acceptable use</h2>
            <p className="mt-3">
              Do not misuse the website, attempt unauthorized access, interfere with its operation,
              or submit unlawful, misleading or harmful content.
            </p>
          </section>
          <section>
            <h2 className="text-2xl font-semibold">Contact and updates</h2>
            <p className="mt-3">
              For questions about these terms, contact Hanuman Charcoal Depot through the contact
              details published on the homepage. These website terms are a general draft and require
              business/legal review before being treated as final contractual terms.
            </p>
          </section>
        </div>
      </article>
    </main>
  );
}
