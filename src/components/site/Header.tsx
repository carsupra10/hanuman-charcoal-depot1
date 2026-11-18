import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { logo, nav } from "@/config/site";
import { cn } from "@/lib/utils";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const btnRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  useEffect(() => {
    if (!open) return;
    panelRef.current?.querySelector<HTMLElement>("a")?.focus();
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        btnRef.current?.focus();
      }
    };
    document.addEventListener("keydown", key);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", key);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300",
        scrolled || open ? "border-line-dark bg-espresso" : "border-transparent bg-transparent",
      )}
    >
      <div className="container-x flex h-[72px] items-center justify-between gap-6">
        <a href="#top" className="flex min-w-0 items-center gap-2 leading-none sm:gap-3" aria-label="Hanuman Charcoal Depot, home">
          {logo.src && (
            <img
              src={logo.src}
              alt={logo.alt}
              className="h-9 w-9 shrink-0 object-contain sm:h-11 sm:w-11"
            />
          )}
          <span className="flex min-w-0 flex-col">
            <span className="font-display text-xl font-bold tracking-wide sm:text-2xl">HANUMAN</span>
            <span className="font-display text-[0.6rem] font-semibold tracking-[0.18em] text-cream-text sm:text-xs sm:tracking-[0.2em]">CHARCOAL DEPOT</span>
          </span>
          <span className="eyebrow shrink-0 border border-line-dark px-1.5 py-1 text-[0.5625rem] text-cream-text sm:px-2 sm:text-[0.625rem]">Est. 1936</span>
        </a>
        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex gap-9">
            {nav.map((n) => (
              <li key={n.href}>
                <a href={n.href} className="text-sm text-cream-text transition-colors hover:text-foreground">{n.label}</a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-2">
          <a href="#enquiry" className="hidden bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-85 sm:inline-block">
            Request a Quote
          </a>
          <button
            ref={btnRef}
            type="button"
            className="flex h-11 w-11 items-center justify-center lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X aria-hidden /> : <Menu aria-hidden />}
          </button>
        </div>
      </div>
      {open && (
        <div id="mobile-menu" ref={panelRef} className="h-[calc(100svh-72px)] border-t border-line-dark bg-espresso lg:hidden">
          <nav aria-label="Mobile" className="container-x py-8">
            <ul className="flex flex-col">
              {[...nav, { label: "Request a Quote", href: "#enquiry" }].map((n) => (
                <li key={n.href} className="border-b border-line-dark">
                  <a href={n.href} onClick={() => setOpen(false)} className="block py-5 font-display text-4xl font-bold uppercase">
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      )}
    </header>
  );
}
