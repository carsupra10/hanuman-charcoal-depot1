import { business, contact, logo, nav } from "@/config/site";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-line-dark bg-espresso pt-24 pb-10">
      <div className="container-x">
        <p
          aria-hidden
          className="font-display text-[clamp(3.25rem,12vw,10rem)] font-bold leading-[0.9] tracking-[-0.04em]"
        >
          HANUMAN
        </p>
        <div className="mt-8 grid gap-10 border-t border-line-dark pt-10 md:grid-cols-[2fr_1fr_1fr]">
          <div>
            {logo.full && (
              <span className="mb-4 inline-block">
                <img src={logo.full} alt={logo.alt} className="h-36 w-auto object-contain" />
              </span>
            )}
            <p className="mt-2 text-cream-text">{business.tagline}</p>
          </div>
          <nav aria-label="Footer">
            <ul className="space-y-3">
              {[...nav, { label: "Enquiry", href: "#enquiry" }].map((n) => (
                <li key={n.href}>
                  <a href={n.href} className="text-cream-text hover:text-foreground">
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <ul className="space-y-3 text-cream-text">
            {contact.landline && (
              <li>
                <a href={`tel:${contact.landline.replace(/[^\d+]/g, "")}`}>
                  Landline: {contact.landline}
                </a>
              </li>
            )}
            {contact.phone && (
              <li>
                <a href={`tel:${contact.phone.replace(/[^\d+]/g, "")}`}>{contact.phone}</a>
                {contact.alternatePhone && ", "}
                {contact.alternatePhone && (
                  <a href={`tel:${contact.alternatePhone.replace(/[^\d+]/g, "")}`}>
                    {contact.alternatePhone}
                  </a>
                )}
              </li>
            )}
            {contact.email && (
              <li>
                <a href={`mailto:${contact.email}`}>{contact.email}</a>
              </li>
            )}
            {contact.address && <li>{contact.address}</li>}
            {business.owners.length > 0 && <li>Owners: {business.owners.join(", ")}</li>}
            <li>GSTIN: {business.gstin}</li>
            <li>Chennai, Tamil Nadu</li>
          </ul>
        </div>
        <div className="mt-16 flex flex-wrap items-center justify-between gap-4 border-t border-line-dark pt-6 text-sm text-cream-text">
          <p>
            © {year} {business.name}. All rights reserved.
          </p>
          <p>
            Designed by The SOVO,{" "}
            <a
              href="https://strucureo.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-foreground"
            >
              Maintenance &amp; Security by Strucureo
            </a>
          </p>
          <nav aria-label="Legal" className="flex gap-5">
            <a href="/privacy" className="hover:text-foreground">
              Privacy
            </a>
            <a href="/terms" className="hover:text-foreground">
              Terms
            </a>
          </nav>
        </div>
      </div>
    </footer>
  );
}
