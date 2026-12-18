import { useState } from "react";
import { cn } from "@/lib/utils";

type Props = {
  src: (w: number) => string;
  alt: string;
  label: string;
  widths?: number[];
  sizes?: string;
  className?: string;
  eager?: boolean;
};

export function SafeImage({
  src,
  alt,
  label,
  widths = [640, 1066, 1600],
  sizes = "100vw",
  className,
  eager,
}: Props) {
  const [failed, setFailed] = useState(false);
  if (failed) {
    return (
      <div
        className={cn("flex items-end bg-espresso-3 p-6", className)}
        role="img"
        aria-label={alt}
      >
        <span className="font-display text-2xl font-bold tracking-[-0.02em] text-cream-text">{label}</span>
      </div>
    );
  }
  return (
    <img
      src={src(widths[1] ?? widths[0] ?? 1066)}
      srcSet={widths.map((w) => `${src(w)} ${w}w`).join(", ")}
      sizes={sizes}
      alt={alt}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
      onError={() => setFailed(true)}
      className={cn("object-cover", className)}
    />
  );
}
