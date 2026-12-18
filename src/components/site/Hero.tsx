import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import { contact, media } from "@/config/site";
import { createGeneralWhatsAppUrl } from "@/lib/enquiry";

export function Hero() {
  const ref = useRef<HTMLVideoElement>(null);
  const [reduced, setReduced] = useState(true);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const on = () => setReduced(mq.matches);
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);

  useEffect(() => {
    const v = ref.current;
    if (!v || reduced) return;
    v.play()
      .then(() => setPlaying(true))
      .catch(() => setPlaying(false));
  }, [reduced]);

  const toggle = () => {
    const v = ref.current;
    if (!v) return;
    if (v.paused)
      v.play()
        .then(() => setPlaying(true))
        .catch(() => setPlaying(false));
    else {
      v.pause();
      setPlaying(false);
    }
  };

  return (
    <section
      id="top"
      className="relative flex min-h-[100svh] flex-col overflow-hidden bg-espresso"
      aria-labelledby="hero-title"
    >
      <img
        src={media.heroPoster}
        alt=""
        aria-hidden
        className="absolute inset-0 h-full w-full object-cover"
      />
      {!reduced && (
        <video
          ref={ref}
          className="absolute inset-0 h-full w-full object-cover"
          src={media.heroVideo}
          poster={media.heroPoster}
          muted
          loop
          playsInline
          preload="metadata"
          aria-hidden
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
        />
      )}
      <div className="absolute inset-0 bg-overlay-hero" aria-hidden />

      <div className="container-x relative flex flex-1 items-end pb-6 pt-24 max-[359px]:pt-16 sm:pb-8 sm:pt-32">
        <div className="max-w-3xl">
          <p className="eyebrow animate-rise text-cream-text">Chennai · Established 1936</p>
          <h1
            id="hero-title"
            className="mt-6 animate-rise font-sans text-[clamp(2.85rem,7.2vw,5.75rem)] font-bold normal-case leading-[1.06] tracking-[-0.03em] [animation-delay:120ms] max-[359px]:mt-4"
          >
            <span className="block text-white">A Legacy of Trust.</span>
            <span className="block text-[#c8a86b]">
              A Tradition of
              <br />
              Excellence.
            </span>
          </h1>
          <p className="mt-6 max-w-xl animate-rise text-base text-cream-text [animation-delay:240ms] max-[359px]:mt-4 max-[359px]:text-sm sm:mt-7 sm:text-lg">
            Premium charcoal and industrial supplies, backed by three generations of experience and
            dependable distribution across Tamil Nadu.
          </p>
          <div className="mt-8 flex flex-col items-start gap-5 animate-rise [animation-delay:360ms] max-[359px]:mt-6 max-[359px]:gap-4 sm:mt-10 sm:flex-row sm:items-center sm:gap-8">
            <a
              href="#products"
              className="bg-primary px-7 py-4 font-semibold text-primary-foreground transition-opacity hover:opacity-85"
            >
              Explore Products
            </a>
            <a
              href={createGeneralWhatsAppUrl(contact.whatsapp)}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold underline decoration-1 underline-offset-8 hover:decoration-2"
            >
              Request a Bulk Quote
            </a>
          </div>
        </div>
      </div>

      <div className="relative border-t border-line-dark bg-espresso/60">
        <div className="container-x relative">
          {!reduced && (
            <button
              type="button"
              onClick={toggle}
              aria-label={playing ? "Pause background video" : "Play background video"}
              className="absolute bottom-full right-[clamp(1.25rem,4vw,2.5rem)] z-10 mb-4 flex h-10 w-10 items-center justify-center border border-line-dark bg-espresso/70 transition-colors hover:bg-espresso sm:h-11 sm:w-11"
            >
              {playing ? <Pause size={16} aria-hidden /> : <Play size={16} aria-hidden />}
            </button>
          )}
          <ul className="grid grid-cols-3 divide-x divide-line-dark text-center sm:text-left">
            {["Third-generation business", "Bulk & wholesale", "Across Tamil Nadu"].map((t, i) => (
              <li
                key={t}
                className={`eyebrow py-3 text-cream-text sm:py-4 ${i ? "pl-2 sm:pl-6" : ""}`}
              >
                {t}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
