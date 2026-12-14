import { createFileRoute, Link } from "@tanstack/react-router";
import { business, contact } from "@/config/site";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: "Privacy Policy | Hanuman Charcoal Depot" },
      {
        name: "description",
        content:
          "How Hanuman Charcoal Depot handles website enquiries, technical logs, cookies and third-party services.",
      },
      { property: "og:title", content: "Privacy Policy | Hanuman Charcoal Depot" },
      {
        property: "og:description",
        content: "Website enquiry, technical data and third-party service information.",
      },
      { name: "twitter:title", content: "Privacy Policy | Hanuman Charcoal Depot" },
      {
        name: "twitter:description",
        content: "Website enquiry, technical data and third-party service information.",
      },
      ...(contact.siteUrl ? [{ property: "og:url", content: `${contact.siteUrl}/privacy` }] : []),
    ],
    links: contact.siteUrl ? [{ rel: "canonical", href: `${contact.siteUrl}/privacy` }] : [],
  }),
  component: PrivacyPage,
});

function PrivacyPage() {
  return (
    <main className="min-h-screen bg-paper px-6 py-16 text-ink md:px-12">
      <article className="mx-auto max-w-3xl">
        <Link to="/" className="text-sm underline underline-offset-4">
          Back to home
        </Link>
        <p className="eyebrow mt-12 text-ink-soft">Website information</p>
        <h1 className="display-lg mt-4">Privacy policy</h1>
        <p className="mt-6 text-sm text-ink-soft">Last updated: 14 December 2026</p>
        <div className="mt-10 space-y-8 leading-7">
          <section>
            <h2 className="text-2xl font-semibold">Who operates this website</h2>
            <p className="mt-3">
              This website is operated by {business.name}, Chennai, Tamil Nadu, India ("we", "us" or
              "our").
            </p>
          </section>
          <section>
            <h2 className="text-2xl font-semibold">Information you choose to provide</h2>
            <p className="mt-3">
              When you complete an enquiry form, the information you enter is processed in your
              browser to prepare a message. Selecting the enquiry action opens WhatsApp with that
              message addressed to our published business contact. The website does not currently
              submit the form to its own enquiry API or store those form entries in a website
              database. The message is not delivered until you choose to send it in WhatsApp.
            </p>
            <p className="mt-3">
              Please do not include passwords, payment-card details, government identity numbers or
              other sensitive information in an enquiry.
            </p>
          </section>
          <section>
            <h2 className="text-2xl font-semibold">Third-party services</h2>
            <p className="mt-3">
              The site loads fonts from Google Fonts and video from Cloudinary. When your browser
              requests these resources, those providers may receive technical information such as
              your IP address, browser details and requested resource. Product photographs sourced
              under the Pexels License are optimized and hosted on this website; your browser does
              not request those photographs from Pexels. If you choose to send an enquiry,
              WhatsApp/Meta processes that communication under its own terms and privacy policy.
            </p>
          </section>
          <section>
            <h2 className="text-2xl font-semibold">Cookies and browser storage</h2>
            <p className="mt-3">
              The current application does not intentionally set first-party cookies or use browser
              local storage or session storage for analytics, advertising or user profiling. This
              website does not display its own cookie-consent popup or human-verification challenge.
              Hosting or CDN providers may independently process technical request data under their
              own security and service settings.
            </p>
            <p className="mt-3">
              No optional analytics or marketing trackers are intentionally installed. A consent
              preference centre is therefore not currently presented. This must be reassessed before
              any optional analytics, advertising pixels or non-essential cookies are added.
            </p>
          </section>
          <section>
            <h2 className="text-2xl font-semibold">Retention and deletion</h2>
            <p className="mt-3">
              Enquiry form entries are processed in your browser to prepare a WhatsApp message; this
              website does not store those entries in an application database. If you send the
              message, WhatsApp/Meta handles that conversation under its own terms and retention
              practices. The hosting and security provider may retain technical request and security
              logs under the settings and policies applicable to the business account; the business
              must confirm those provider-level retention periods.
            </p>
            <p className="mt-3">
              Because the website does not hold a copy of an enquiry submission, it cannot delete a
              copy held in your WhatsApp account or by WhatsApp/Meta. Manage or request deletion of
              that conversation through the relevant WhatsApp/Meta controls. For a privacy request
              about information held directly by the business, contact the business using the
              published telephone numbers.
            </p>
          </section>
          <section>
            <h2 className="text-2xl font-semibold">Privacy requests and applicable law</h2>
            <p className="mt-3">
              You may contact the business to ask about personal information it holds or to raise a
              privacy concern. Requests may require reasonable identity verification. The business
              must assess and respond to requests in accordance with the privacy laws that apply to
              its activities and the relevant service providers.
            </p>
            <p className="mt-3">
              This notice is an implementation draft, not a legal determination that the business
              complies with the Indian Digital Personal Data Protection framework, GDPR or any other
              law. Applicability, notices, lawful grounds, retention, processor arrangements and
              response deadlines require review by the business and qualified counsel.
            </p>
          </section>
          <section>
            <h2 className="text-2xl font-semibold">How to contact us</h2>
            <p className="mt-3">
              For privacy questions, contact the business using the published phone numbers:{" "}
              <a className="underline" href={`tel:${contact.phone}`}>
                {contact.phone}
              </a>
              {contact.alternatePhone ? `, ${contact.alternatePhone}` : ""}. Please identify the
              enquiry and information concerned. Requests involving messages already sent through
              WhatsApp may also need to be made through WhatsApp/Meta.
            </p>
          </section>
          <section>
            <h2 className="text-2xl font-semibold">Updates</h2>
            <p className="mt-3">
              We may update this notice when website features or data practices change. This page
              should be reviewed against actual business operations and applicable privacy
              requirements before publication as a final legal policy.
            </p>
          </section>
        </div>
      </article>
    </main>
  );
}
