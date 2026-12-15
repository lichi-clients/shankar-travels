import Image from "next/image";
import type { MediaFitMode } from "@/types/travel";
import { resolveMediaDisplay } from "@/lib/media-display";

interface SmartImageProps {
  src: string;
  alt: string;
  sizes: string;
  priority?: boolean;
  focus?: string | null;
  fit?: MediaFitMode | null;
  className?: string;
}

export function SmartImage({
  src,
  alt,
  sizes,
  priority = false,
  focus,
  fit,
  className = "",
}: SmartImageProps) {
  const resolved = resolveMediaDisplay(src, { focus, fit });

  if (resolved.fit === "contain-blur") {
    return (
      <>
        <Image
          src={src}
          alt=""
          aria-hidden="true"
          fill
          sizes={sizes}
          className="pointer-events-none select-none scale-115 object-cover blur-xl brightness-75 saturate-125"
          style={{ objectPosition: resolved.focus }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-navy-deep/15"
        />
        <Image
          src={src}
          alt={alt}
          fill
          priority={priority}
          sizes={sizes}
          className={`object-contain ${className}`}
        />
      </>
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      fill
      priority={priority}
      sizes={sizes}
      className={`object-cover ${className}`}
      style={{ objectPosition: resolved.focus }}
    />
  );
}
