import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { contact, launchBanner, logo, nav } from "@/config/site";
import { createGeneralWhatsAppUrl } from "@/lib/enquiry";
import { cn } from "@/lib/utils";

function isLaunchBannerLive(nowMs = Date.now()) {
  const start = Date.parse(launchBanner.startsAt);
  const end = Date.parse(launchBanner.endsAt);
  return nowMs >= start && nowMs <= end;
}

export function Header({
  logoReady = true,
  navReady = true,
}: {
  logoReady?: boolean;
  navReady?: boolean;
}) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [showLaunchBanner, setShowLaunchBanner] = useState(() => isLaunchBannerLive());
  const btnRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const tickerWrapRef = useRef<HTMLDivElement>(null);
  const tickerTextRef = useRef<HTMLSpanElement>(null);
  const tickerPausedRef = useRef(false);

  useEffect(() => {
    setShowLaunchBanner(isLaunchBannerLive());
  }, []);

  useEffect(() => {
    if (!showLaunchBanner || open) return;
    const wrap = tickerWrapRef.current;
    const text = tickerTextRef.current;
    if (!wrap || !text) return;

    let rafId = 0;
    let lastTime = performance.now();
    let x = wrap.clientWidth;
    const speedPxPerSec = 75;

    const step = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      if (!tickerPausedRef.current) {
        x -= speedPxPerSec * dt;
        if (x < -text.offsetWidth) {
          x = wrap.clientWidth;
        }
        text.style.transform = `translate3d(${x}px, 0, 0)`;
      }

      rafId = requestAnimationFrame(step);
    };

    text.style.transform = `translate3d(${x}px, 0, 0)`;
    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [showLaunchBanner, open]);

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
        <a
          href="#top"
          className="flex min-w-0 items-center gap-2 leading-none sm:gap-3"
          aria-label="Hanuman Charcoal Depot, home"
        >
          <img
            data-navbar-logo
            src={logo.full}
            alt={logo.alt}
            className={cn(
              "h-16 w-auto object-contain",
              logoReady ? "opacity-100" : "opacity-0",
            )}
          />
        </a>
        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex gap-9">
            {nav.map((n, idx) => (
              <li
                key={n.href}
                className={cn(
                  "transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform",
                  navReady ? "translate-y-0 opacity-100" : "-translate-y-1.5 opacity-0",
                )}
                style={{ transitionDelay: navReady ? `${60 + idx * 90}ms` : "0ms" }}
              >
                <a
                  href={n.href}
                  className="text-sm text-cream-text transition-colors hover:text-foreground"
                >
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div
          className={cn(
            "flex items-center gap-2 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform",
            navReady ? "translate-y-0 opacity-100" : "-translate-y-1.5 opacity-0",
          )}
          style={{ transitionDelay: navReady ? `${60 + nav.length * 90}ms` : "0ms" }}
        >
          <a
            href={createGeneralWhatsAppUrl(contact.whatsapp)}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-85 sm:inline-block"
          >
            WhatsApp for a Quote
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
      {showLaunchBanner && !open && (
        <div
          role="region"
          aria-label="Launch announcement"
          className={cn(
            "overflow-hidden border-y border-black/15 bg-[#f4c430] text-espresso transition-opacity duration-700",
            navReady ? "opacity-100" : "opacity-0",
          )}
        >
          <div className="flex items-stretch">
            <span className="z-10 flex shrink-0 items-center bg-espresso px-4 py-2.5 text-xs font-bold uppercase tracking-[0.16em] text-[#f4c430] sm:px-5 sm:text-sm">
              {launchBanner.badge}
            </span>
            <div
              ref={tickerWrapRef}
              onMouseEnter={() => {
                tickerPausedRef.current = true;
              }}
              onMouseLeave={() => {
                tickerPausedRef.current = false;
              }}
              className="relative flex-1 overflow-hidden py-2.5"
            >
              <span
                ref={tickerTextRef}
                className="inline-block whitespace-nowrap text-sm font-bold tracking-[-0.01em] will-change-transform sm:text-base"
              >
                {launchBanner.items[0]}
              </span>
            </div>
          </div>
        </div>
      )}
      {open && (
        <div
          id="mobile-menu"
          ref={panelRef}
          className="h-[calc(100svh-72px)] border-t border-line-dark bg-espresso lg:hidden"
        >
          <nav aria-label="Mobile" className="container-x py-8">
            <ul className="flex flex-col">
              {[...nav, { label: "Enquiry", href: "#enquiry" }].map((n) => (
                <li key={n.href} className="border-b border-line-dark">
                  <a
                    href={n.href}
                    onClick={() => setOpen(false)}
                    className="block py-5 font-display text-3xl font-bold tracking-[-0.02em]"
                  >
                    {n.label}
                  </a>
                </li>
              ))}
              <li className="mt-8">
                <a
                  href={createGeneralWhatsAppUrl(contact.whatsapp)}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setOpen(false)}
                  className="inline-flex bg-primary px-6 py-4 text-sm font-semibold text-primary-foreground"
                >
                  WhatsApp for a Quote
                </a>
              </li>
            </ul>
          </nav>
        </div>
      )}
    </header>
  );
}
