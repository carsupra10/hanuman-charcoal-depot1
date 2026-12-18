import { useEffect, useState, type CSSProperties } from "react";
import { business, logo } from "@/config/site";

let splashShownInPageLifecycle = false;

type Spark = {
  left: string;
  bottom: string;
  size: number;
  duration: number;
  delay: number;
  drift: string;
  color: string;
};

type PopSpark = {
  left: string;
  top: string;
  size: number;
  duration: number;
  delay: number;
  color: string;
};

const RISING_SPARKS: Spark[] = [
  { left: "12%", bottom: "4%", size: 4, duration: 4.8, delay: 0.1, drift: "24px", color: "#ff8c24" },
  { left: "19%", bottom: "8%", size: 3, duration: 4.2, delay: 0.6, drift: "-18px", color: "#ffd27d" },
  { left: "26%", bottom: "2%", size: 5, duration: 5.2, delay: 0.25, drift: "30px", color: "#ff6b1a" },
  { left: "33%", bottom: "10%", size: 3, duration: 4.0, delay: 0.9, drift: "-22px", color: "#f6c26b" },
  { left: "40%", bottom: "5%", size: 4, duration: 4.6, delay: 0.35, drift: "18px", color: "#ff9b3d" },
  { left: "46%", bottom: "3%", size: 5, duration: 5.4, delay: 0.15, drift: "-14px", color: "#ff731d" },
  { left: "52%", bottom: "7%", size: 3, duration: 3.9, delay: 0.75, drift: "26px", color: "#ffe099" },
  { left: "58%", bottom: "4%", size: 4, duration: 5.0, delay: 0.5, drift: "-28px", color: "#ff8520" },
  { left: "64%", bottom: "9%", size: 3, duration: 4.4, delay: 1.05, drift: "20px", color: "#f5c16c" },
  { left: "70%", bottom: "3%", size: 5, duration: 5.2, delay: 0.2, drift: "-20px", color: "#ff6e1a" },
  { left: "77%", bottom: "8%", size: 3, duration: 4.1, delay: 0.85, drift: "22px", color: "#ffd88a" },
  { left: "84%", bottom: "5%", size: 4, duration: 4.8, delay: 0.4, drift: "-26px", color: "#ff902b" },
  { left: "22%", bottom: "14%", size: 2.5, duration: 3.8, delay: 1.4, drift: "14px", color: "#ffe7b3" },
  { left: "38%", bottom: "12%", size: 3, duration: 4.2, delay: 1.6, drift: "-16px", color: "#ff9e44" },
  { left: "55%", bottom: "15%", size: 2.5, duration: 3.9, delay: 1.3, drift: "16px", color: "#ffd580" },
  { left: "68%", bottom: "13%", size: 3.5, duration: 4.4, delay: 1.5, drift: "-24px", color: "#ff7c24" },
  { left: "48%", bottom: "1%", size: 4.5, duration: 4.6, delay: 1.1, drift: "12px", color: "#ffaa4c" },
  { left: "89%", bottom: "10%", size: 3, duration: 4.3, delay: 1.2, drift: "-18px", color: "#f6c26b" },
];

const POP_SPARKS: PopSpark[] = [
  { left: "28%", top: "42%", size: 6, duration: 2.0, delay: 0.4, color: "#ffd88a" },
  { left: "72%", top: "38%", size: 7, duration: 2.2, delay: 0.9, color: "#ff8c24" },
  { left: "35%", top: "64%", size: 5, duration: 1.8, delay: 1.35, color: "#ffe7b3" },
  { left: "65%", top: "60%", size: 6, duration: 1.9, delay: 1.75, color: "#ff731d" },
  { left: "44%", top: "30%", size: 5, duration: 2.1, delay: 2.1, color: "#f6c26b" },
  { left: "59%", top: "70%", size: 7, duration: 2.2, delay: 2.5, color: "#ff9b3d" },
  { left: "20%", top: "56%", size: 5, duration: 1.9, delay: 2.9, color: "#ffd27d" },
  { left: "80%", top: "52%", size: 6, duration: 2.0, delay: 3.3, color: "#ff8520" },
];

export function SplashScreen() {
  const [visible, setVisible] = useState(() => !splashShownInPageLifecycle);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    if (!visible) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      splashShownInPageLifecycle = true;
      setVisible(false);
      return;
    }

    splashShownInPageLifecycle = true;

    const exitTimer = window.setTimeout(() => setExiting(true), 4200);
    const hideTimer = window.setTimeout(() => setVisible(false), 6050);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") dismiss();
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      window.clearTimeout(exitTimer);
      window.clearTimeout(hideTimer);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [visible]);

  function dismiss() {
    if (exiting) return;
    setExiting(true);
    window.setTimeout(() => setVisible(false), 1850);
  }

  if (!visible) return null;

  return (
    <div
      role="presentation"
      onClick={dismiss}
      className={`fixed inset-0 z-[100] flex cursor-pointer items-center justify-center overflow-hidden bg-espresso px-6 transition-transform duration-[1800ms] ease-[cubic-bezier(0.76,0,0.24,1)] ${
        exiting ? "-translate-y-full pointer-events-none" : "translate-y-0"
      }`}
    >
      {/* Warm breathing hearth glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 50% 62%, rgba(255, 122, 24, 0.22), rgba(200, 168, 107, 0.08) 38%, transparent 68%)",
          animation: "ember-glow 4.5s ease-in-out infinite",
        }}
      />

      {/* Rising charcoal sparks */}
      <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
        {RISING_SPARKS.map((spark, i) => (
          <span
            key={i}
            className="absolute rounded-full"
            style={
              {
                left: spark.left,
                bottom: spark.bottom,
                width: `${spark.size}px`,
                height: `${spark.size}px`,
                backgroundColor: spark.color,
                boxShadow: `0 0 ${spark.size * 3}px ${spark.color}, 0 0 ${spark.size * 6}px rgba(255, 115, 29, 0.55)`,
                "--drift": spark.drift,
                animation: `ember-rise ${spark.duration}s ease-out ${spark.delay}s infinite`,
              } as CSSProperties
            }
          />
        ))}

        {/* Popping ember sparks */}
        {POP_SPARKS.map((pop, i) => (
          <span
            key={i}
            className="absolute rounded-full"
            style={{
              left: pop.left,
              top: pop.top,
              width: `${pop.size}px`,
              height: `${pop.size}px`,
              backgroundColor: pop.color,
              boxShadow: `0 0 ${pop.size * 3}px ${pop.color}, 0 0 ${pop.size * 7}px rgba(255, 138, 36, 0.7)`,
              animation: `ember-pop ${pop.duration}s ease-out ${pop.delay}s infinite`,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 flex flex-col items-center text-center">
        {logo.mark && (
          <img
            src={logo.mark}
            alt=""
            aria-hidden
            className="h-16 w-auto animate-rise object-contain sm:h-20"
          />
        )}

        <p className="eyebrow mt-6 animate-rise text-[#c8a86b] [animation-delay:300ms]">
          Welcome to
        </p>

        <p className="mt-3 animate-rise font-sans text-3xl font-bold leading-[1.08] tracking-[-0.03em] text-white [animation-delay:600ms] sm:text-5xl">
          {business.name}
        </p>

        <p className="mt-3 animate-rise text-sm text-cream-text [animation-delay:900ms] sm:text-base">
          Since {business.established} · Chennai
        </p>

        <div className="mt-8 h-px w-44 overflow-hidden bg-line-dark sm:w-56" aria-hidden>
          <div className="h-full w-full origin-left animate-splash-bar bg-[#c8a86b]" />
        </div>
      </div>
    </div>
  );
}
