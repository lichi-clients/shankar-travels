"use client";

import { useState } from "react";
import Image from "next/image";

interface VehicleGalleryImage {
  src: string;
  alt: string;
  view: "exterior" | "interior";
}

export function VehicleGalleryClient({
  images,
  vehicleName,
}: {
  images: VehicleGalleryImage[];
  vehicleName: string;
}) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const current = images[selectedIndex] || images[0];

  if (!current) return null;

  return (
    <div className="space-y-3">
      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-3xl border border-border bg-navy/5 shadow-sm">
        <Image
          src={current.src}
          alt={current.alt || vehicleName}
          fill
          priority
          sizes="(max-width: 1024px) 100vw, 640px"
          className="object-cover object-center"
        />
        <span className="absolute left-4 top-4 rounded-full bg-navy/85 px-3 py-1 text-xs font-semibold capitalize text-white">
          {current.view} View
        </span>
      </div>

      {images.length > 1 && (
        <div className="grid grid-cols-4 gap-2.5 sm:grid-cols-6">
          {images.map((img, idx) => (
            <button
              key={img.src}
              type="button"
              onClick={() => setSelectedIndex(idx)}
              aria-label={`View ${img.view} photo ${idx + 1}`}
              className={`relative aspect-square overflow-hidden rounded-xl border-2 transition ${
                idx === selectedIndex
                  ? "border-saffron ring-2 ring-saffron/30"
                  : "border-transparent opacity-80 hover:opacity-100"
              }`}
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                sizes="100px"
                className="object-cover"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
