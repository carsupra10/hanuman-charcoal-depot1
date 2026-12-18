import { useEffect, useRef, useState, type CSSProperties } from "react";
import { business, logo } from "@/config/site";

let splashShownInPageLifecycle = false;

export function hasSplashCompleted() {
  return splashShownInPageLifecycle;
}

type Spark = {
  left: string;
  bottom: string;
  size: number;
  duration: number;
  delay: number;
  drift: string;
  color: string;
};

type EdgeEmber = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  size: number;
  color: string;
};

const RISING_SPARKS: Spark[] = [
  { left: "14%", bottom: "4%", size: 3.5, duration: 3.2, delay: 0.05, drift: "20px", color: "#ff8c24" },
  { left: "24%", bottom: "6%", size: 3, duration: 2.8, delay: 0.35, drift: "-16px", color: "#ffd27d" },
  { left: "34%", bottom: "2%", size: 4.5, duration: 3.4, delay: 0.15, drift: "24px", color: "#ff6b1a" },
  { left: "44%", bottom: "8%", size: 3, duration: 2.7, delay: 0.5, drift: "-18px", color: "#f6c26b" },
  { left: "54%", bottom: "4%", size: 4, duration: 3.1, delay: 0.2, drift: "16px", color: "#ff9b3d" },
  { left: "64%", bottom: "3%", size: 4.5, duration: 3.5, delay: 0.1, drift: "-14px", color: "#ff731d" },
  { left: "74%", bottom: "7%", size: 3, duration: 2.9, delay: 0.45, drift: "22px", color: "#ffe099" },
  { left: "84%", bottom: "5%", size: 3.5, duration: 3.3, delay: 0.25, drift: "-20px", color: "#ff8520" },
];

function burnRadiusAt(angle: number, baseRadius: number, phase: number) {
  const wobble =
    Math.sin(angle * 3 + 0.8 + phase * 0.7) * 0.075 +
    Math.sin(angle * 7 - 1.4 - phase * 1.0) * 0.04 +
    Math.sin(angle * 13 + 2.1 + phase * 1.2) * 0.02 +
    Math.cos(angle * 19 - 0.5) * 0.01;
  return Math.max(0, baseRadius * (1 + wobble));
}

function easeInOutCubic(t: number) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

type SplashScreenProps = {
  onRevealContent?: () => void;
  onLogoDocked?: () => void;
};

export function SplashScreen({ onRevealContent, onLogoDocked }: SplashScreenProps) {
  const [visible, setVisible] = useState(() => !splashShownInPageLifecycle);
  const [burning, setBurning] = useState(false);
  const [logoStyle, setLogoStyle] = useState<CSSProperties>({});
  const logoRef = useRef<HTMLImageElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const completedRef = useRef(false);
  const rafRef = useRef<number | null>(null);

  // Paint initial solid espresso paper sheet on canvas
  useEffect(() => {
    if (!visible || burning) return;
    const canvas = canvasRef.current;
    if (!canvas) return;

    const resizeAndPaint = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.floor(window.innerWidth * dpr);
      canvas.height = Math.floor(window.innerHeight * dpr);
      const ctx = canvas.getContext("2d");
      if (!ctx) return;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.fillStyle = "#140c08";
      ctx.fillRect(0, 0, window.innerWidth, window.innerHeight);
    };

    resizeAndPaint();
    window.addEventListener("resize", resizeAndPaint);
    return () => window.removeEventListener("resize", resizeAndPaint);
  }, [visible, burning]);

  // Smooth 60fps canvas paper burn-out animation (1.25s)
  useEffect(() => {
    if (!burning || !visible) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const width = window.innerWidth;
    const height = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const cx = width / 2;
    const cy = height / 2;
    const maxRadius = Math.hypot(width, height) * 0.68;
    const duration = 1250;
    const startTime = performance.now();
    const segments = 88;
    const embers: EdgeEmber[] = [];
    const emberColors = ["#ff6b1a", "#ff9b3d", "#ffd27d", "#ffe7b3"];

    const drawFrame = (now: number) => {
      const rawT = Math.min(1, (now - startTime) / duration);
      const t = easeInOutCubic(rawT);
      const baseRadius = t * maxRadius;
      const phase = rawT * 2.2;

      ctx.clearRect(0, 0, width, height);

      // 1. Solid espresso paper sheet
      ctx.globalCompositeOperation = "source-over";
      ctx.fillStyle = "#140c08";
      ctx.fillRect(0, 0, width, height);

      if (baseRadius > 2) {
        const buildPath = (radiusOffset = 0) => {
          ctx.beginPath();
          for (let i = 0; i <= segments; i++) {
            const angle = (i / segments) * Math.PI * 2;
            const r = Math.max(0, burnRadiusAt(angle, baseRadius, phase) + radiusOffset);
            const x = cx + Math.cos(angle) * r;
            const y = cy + Math.sin(angle) * r;
            if (i === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
          }
          ctx.closePath();
        };

        // 2. Burn organic hole out of paper to reveal live hero underneath
        ctx.globalCompositeOperation = "destination-out";
        buildPath(0);
        ctx.fill();

        // 3. Charred ash rim + glowing molten ember edge
        ctx.globalCompositeOperation = "source-over";
        const edgeFade = rawT > 0.8 ? Math.max(0, 1 - (rawT - 0.8) / 0.2) : 1;

        if (edgeFade > 0.01) {
          ctx.save();
          ctx.globalAlpha = edgeFade;

          buildPath(9);
          ctx.strokeStyle = "rgba(8, 4, 2, 0.92)";
          ctx.lineWidth = 20;
          ctx.stroke();

          buildPath(3);
          ctx.strokeStyle = "rgba(235, 78, 16, 0.88)";
          ctx.lineWidth = 9;
          ctx.shadowColor = "#ff5500";
          ctx.shadowBlur = 18;
          ctx.stroke();

          buildPath(0);
          ctx.strokeStyle = "rgba(255, 206, 112, 0.96)";
          ctx.lineWidth = 3;
          ctx.shadowColor = "#ffb84d";
          ctx.shadowBlur = 8;
          ctx.stroke();

          ctx.restore();

          if (rawT < 0.82) {
            for (let k = 0; k < 2; k++) {
              const angle = Math.random() * Math.PI * 2;
              const r = burnRadiusAt(angle, baseRadius, phase);
              embers.push({
                x: cx + Math.cos(angle) * r,
                y: cy + Math.sin(angle) * r,
                vx: Math.cos(angle) * (0.5 + Math.random() * 1.2) + (Math.random() - 0.5) * 0.8,
                vy: Math.sin(angle) * (0.5 + Math.random() * 0.9) - (0.9 + Math.random() * 1.6),
                life: 0,
                maxLife: 20 + Math.random() * 18,
                size: 1.5 + Math.random() * 2.2,
                color: emberColors[Math.floor(Math.random() * emberColors.length)]!,
              });
            }
          }
        }
      }

      // 4. Burning-edge sparks
      ctx.globalCompositeOperation = "source-over";
      for (let i = embers.length - 1; i >= 0; i--) {
        const e = embers[i]!;
        e.x += e.vx;
        e.y += e.vy;
        e.life += 1;
        const alpha = Math.max(0, 1 - e.life / e.maxLife);
        if (alpha <= 0) {
          embers.splice(i, 1);
          continue;
        }
        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.fillStyle = e.color;
        ctx.shadowColor = e.color;
        ctx.shadowBlur = 6;
        ctx.beginPath();
        ctx.arc(e.x, e.y, e.size * alpha, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      if (rawT < 1) {
        rafRef.current = requestAnimationFrame(drawFrame);
      } else {
        ctx.clearRect(0, 0, width, height);
      }
    };

    rafRef.current = requestAnimationFrame(drawFrame);
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, [burning, visible]);

  const startBurnAndDock = () => {
    if (burning || completedRef.current) return;

    const source = logoRef.current;
    const target = document.querySelector<HTMLElement>("[data-navbar-logo]");
    if (source && target) {
      const sRect = source.getBoundingClientRect();
      const tRect = target.getBoundingClientRect();
      if (sRect.width > 0 && tRect.width > 0) {
        const dx = tRect.left + tRect.width / 2 - (sRect.left + sRect.width / 2);
        const dy = tRect.top + tRect.height / 2 - (sRect.top + sRect.height / 2);
        const scale = tRect.height / sRect.height;
        setLogoStyle({
          transform: `translate3d(${dx}px, ${dy}px, 0) scale(${scale})`,
        });
      }
    }

    setBurning(true);

    // Reveal navbar links & hero letters smoothly as the burn opens
    window.setTimeout(() => {
      onRevealContent?.();
    }, 520);

    // Swap seamlessly to the real navbar logo right as the burn & flight complete
    window.setTimeout(() => {
      if (completedRef.current) return;
      completedRef.current = true;
      splashShownInPageLifecycle = true;
      onLogoDocked?.();
      setVisible(false);
    }, 1300);
  };

  useEffect(() => {
    if (!visible) return;
    splashShownInPageLifecycle = true;

    const burnTimer = window.setTimeout(() => {
      startBurnAndDock();
    }, 2000);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") startBurnAndDock();
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      window.clearTimeout(burnTimer);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [visible]);

  if (!visible) return null;

  return (
    <div
      role="presentation"
      onClick={startBurnAndDock}
      className={`fixed inset-0 z-[100] flex cursor-pointer items-center justify-center overflow-hidden px-6 ${
        burning ? "pointer-events-none bg-transparent" : "bg-espresso"
      }`}
    >
      {/* Solid-to-burning paper canvas */}
      <canvas
        ref={canvasRef}
        aria-hidden
        className="pointer-events-none absolute inset-0 h-full w-full"
      />

      {/* Ambient hearth glow + rising sparks */}
      <div
        aria-hidden
        className={`pointer-events-none absolute inset-0 overflow-hidden transition-opacity duration-500 ease-out ${
          burning ? "opacity-0" : "opacity-100"
        }`}
      >
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(circle at 50% 62%, rgba(255, 122, 24, 0.2), rgba(200, 168, 107, 0.08) 38%, transparent 68%)",
            animation: "ember-glow 4s ease-in-out infinite",
          }}
        />
        {RISING_SPARKS.map((spark, i) => (
          <span
            key={i}
            className="absolute rounded-full will-change-transform"
            style={
              {
                left: spark.left,
                bottom: spark.bottom,
                width: `${spark.size}px`,
                height: `${spark.size}px`,
                backgroundColor: spark.color,
                boxShadow: `0 0 ${spark.size * 2.5}px ${spark.color}`,
                "--drift": spark.drift,
                animation: `ember-rise ${spark.duration}s ease-out ${spark.delay}s infinite`,
              } as CSSProperties
            }
          />
        ))}
      </div>

      {/* Centerpiece: logo glides smoothly to navbar while brand intro clears */}
      <div className="relative z-10 flex flex-col items-center text-center">
        {logo.full && (
          <img
            ref={logoRef}
            src={logo.full}
            alt=""
            aria-hidden
            style={logoStyle}
            className="h-24 w-auto object-contain transition-transform duration-[1250ms] ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform sm:h-28"
          />
        )}

        <div
          className={`flex flex-col items-center transition-all duration-500 ease-out ${
            burning ? "scale-95 opacity-0" : "scale-100 opacity-100"
          }`}
        >
          <p className="eyebrow mt-5 animate-rise text-[#c8a86b] [animation-delay:120ms]">
            Welcome to
          </p>

          <p
            aria-label={business.name}
            className="mt-3 font-sans text-2xl font-bold leading-[1.15] tracking-[-0.03em] text-white sm:text-5xl"
          >
            {(() => {
              let cursor = 0;
              const words = business.name.split(" ");
              return words.map((word, wIdx) => {
                const start = cursor;
                cursor += word.length + 1;
                return (
                  <span key={`${word}-${wIdx}`} className="inline-block whitespace-nowrap">
                    {word.split("").map((char, cIdx) => (
                      <span
                        key={cIdx}
                        aria-hidden
                        className="inline-block animate-letter-in"
                        style={{ animationDelay: `${200 + (start + cIdx) * 32}ms` }}
                      >
                        {char}
                      </span>
                    ))}
                    {wIdx < words.length - 1 ? "\u00A0" : ""}
                  </span>
                );
              });
            })()}
          </p>

          <p className="mt-3 animate-rise text-sm text-cream-text [animation-delay:900ms] sm:text-base">
            Since {business.established} · Chennai
          </p>

          <div className="mt-7 h-px w-44 overflow-hidden bg-line-dark sm:w-56" aria-hidden>
            <div className="h-full w-full origin-left animate-splash-bar bg-[#c8a86b]" />
          </div>
        </div>
      </div>
    </div>
  );
}
