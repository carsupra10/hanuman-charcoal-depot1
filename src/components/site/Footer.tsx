import { business, contact, logo, nav } from "@/config/site";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-line-dark bg-espresso pt-24 pb-10">
      <div className="container-x">
        <p aria-hidden className="font-display text-[clamp(4.5rem,18vw,15rem)] font-bold leading-[0.8]">HANUMAN</p>
        <div className="mt-8 grid gap-10 border-t border-line-dark pt-10 md:grid-cols-[2fr_1fr_1fr]">
          <div>
            {logo.src && (
              <span className="mb-4 inline-block rounded-sm bg-foreground p-3"><img src={logo.stackedSrc} alt={logo.alt} className="h-32 w-auto object-contain" /></span>
            )}
            <p className="font-display text-2xl font-bold tracking-[0.2em]">CHARCOAL DEPOT</p>
            <p className="mt-2 text-cream-text">{business.tagline}</p>
          </div>
          <nav aria-label="Footer">
            <ul className="space-y-3">
              {[...nav, { label: "Enquiry", href: "#enquiry" }].map((n) => (
                <li key={n.href}><a href={n.href} className="text-cream-text hover:text-foreground">{n.label}</a></li>
              ))}
            </ul>
          </nav>
          <ul className="space-y-3 text-cream-text">
            {contact.phone && <li><a href={`tel:${contact.phone.replace(/[^\d+]/g, "")}`}>{contact.phone}</a></li>}
            {contact.email && <li><a href={`mailto:${contact.email}`}>{contact.email}</a></li>}
            {contact.address && <li>{contact.address}</li>}
            <li>Chennai, Tamil Nadu</li>
          </ul>
        </div>
        <p className="mt-16 text-sm text-cream-text">© {year} {business.name}. All rights reserved.</p>
      </div>
    </footer>
  );
}
