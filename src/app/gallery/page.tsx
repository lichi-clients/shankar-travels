import type { Metadata } from "next";
import { getGalleryPhotosAsync, getGalleryVideosAsync } from "@/lib/data";
import { GalleryClient } from "@/components/GalleryClient";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Fleet Photo & Video Gallery",
  description:
    "View real exterior and interior photos and cabin walkthrough videos of Shankar Travels cars, SUVs, luxury vehicles, Force Tempo Travellers, Urbania vans and tourist buses.",
};

export default async function GalleryPage() {
  const [photos, videos] = await Promise.all([
    getGalleryPhotosAsync(),
    getGalleryVideosAsync(),
  ]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:py-14">
      <div className="max-w-3xl">
        <span className="text-xs font-bold uppercase tracking-wider text-teal">
          Photo & Video Gallery
        </span>
        <h1 className="font-heading mt-1 text-3xl font-extrabold text-navy sm:text-4xl">
          Inspect Our Fleet Inside & Out
        </h1>
        <p className="mt-3 text-base text-muted">
          Browse exterior and cabin interior photos across our Cars, SUV / MUV,
          Luxury & Premium vehicles, Tempo Travellers, Force Urbania vans and
          AC Tourist Buses.
        </p>
      </div>

      <div className="mt-8">
        <GalleryClient photos={photos} videos={videos} />
      </div>
    </div>
  );
}
