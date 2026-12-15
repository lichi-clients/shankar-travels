"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Play, Video, X } from "lucide-react";
import type { MediaPhotoEntry, MediaVideoEntry } from "@/data/media-manifest";

type GalleryTab =
  | "all"
  | "cars"
  | "suv-muv"
  | "luxury-premium"
  | "tempo-traveller-vans"
  | "buses"
  | "interiors";

const TABS: { id: GalleryTab; label: string }[] = [
  { id: "all", label: "All Photos" },
  { id: "cars", label: "Cars" },
  { id: "suv-muv", label: "SUV / MUV" },
  { id: "luxury-premium", label: "Luxury & Premium" },
  { id: "tempo-traveller-vans", label: "Tempo Travellers" },
  { id: "buses", label: "Buses" },
  { id: "interiors", label: "Interiors" },
];

export function GalleryClient({
  photos,
  videos,
}: {
  photos: MediaPhotoEntry[];
  videos: MediaVideoEntry[];
}) {
  const [activeTab, setActiveTab] = useState<GalleryTab>("all");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [loadedVideos, setLoadedVideos] = useState<Record<string, boolean>>({});

  const filteredPhotos = photos.filter((p) => {
    if (activeTab === "all") return true;
    if (activeTab === "interiors") return p.view === "interior";
    return p.category === activeTab;
  });

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxIndex(null);
      if (e.key === "ArrowRight")
        setLightboxIndex((i) =>
          i === null ? null : (i + 1) % filteredPhotos.length
        );
      if (e.key === "ArrowLeft")
        setLightboxIndex((i) =>
          i === null
            ? null
            : (i - 1 + filteredPhotos.length) % filteredPhotos.length
        );
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightboxIndex, filteredPhotos.length]);

  const activeLightboxPhoto =
    lightboxIndex !== null ? filteredPhotos[lightboxIndex] : null;

  return (
    <div className="space-y-14">
      {/* Category Tabs */}
      <div>
        <div
          role="tablist"
          aria-label="Filter gallery photos"
          className="flex flex-wrap gap-2"
        >
          {TABS.map((tab) => {
            const count = photos.filter((p) => {
              if (tab.id === "all") return true;
              if (tab.id === "interiors") return p.view === "interior";
              return p.category === tab.id;
            }).length;

            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setActiveTab(tab.id);
                  setLightboxIndex(null);
                }}
                className={`min-h-[44px] rounded-full px-4 py-2 text-sm font-semibold transition ${
                  active
                    ? "bg-navy text-white shadow-sm"
                    : "border border-border bg-surface text-ink hover:bg-cream"
                }`}
              >
                {tab.label} ({count})
              </button>
            );
          })}
        </div>

        {/* Masonry Grid handling portrait, landscape and square naturally */}
        <div className="mt-7 columns-2 gap-3.5 sm:columns-3 lg:columns-4">
          {filteredPhotos.map((photo, index) => (
            <button
              key={photo.id}
              type="button"
              onClick={() => setLightboxIndex(index)}
              className="group relative mb-3.5 block w-full break-inside-avoid overflow-hidden rounded-2xl border border-border bg-surface text-left shadow-xs transition hover:shadow-md focus-visible:outline-2 focus-visible:outline-teal"
            >
              <Image
                src={photo.thumb}
                alt={`${photo.vehicleName} (${photo.view} view)`}
                width={photo.width}
                height={photo.height}
                loading="lazy"
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                className="h-auto w-full object-cover transition duration-300 group-hover:scale-[1.03]"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy-deep/80 via-navy-deep/30 to-transparent p-2.5 opacity-0 transition group-hover:opacity-100">
                <p className="text-xs font-semibold text-white">
                  {photo.vehicleName}
                </p>
                <p className="text-[11px] capitalize text-white/80">
                  {photo.view}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Videos Section */}
      <section aria-labelledby="videos-heading">
        <div className="flex items-center gap-2 text-teal">
          <Video className="h-5 w-5" aria-hidden="true" />
          <span className="text-xs font-bold uppercase tracking-wider">
            Fleet Walkthrough Clips
          </span>
        </div>
        <h2
          id="videos-heading"
          className="font-heading mt-1 text-2xl font-bold text-navy sm:text-3xl"
        >
          Cabin & Interior Videos
        </h2>
        <p className="mt-2 text-sm text-muted">
          Tap play to stream any compressed clip on demand (videos never
          autoplay).
        </p>

        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {videos.map((vid) => {
            const isLoaded = Boolean(loadedVideos[vid.id]);
            return (
              <div
                key={vid.id}
                className="overflow-hidden rounded-3xl border border-border bg-surface shadow-sm"
              >
                <div className="relative aspect-[16/10] w-full bg-navy-deep">
                  {isLoaded ? (
                    <video
                      src={vid.src}
                      poster={vid.poster}
                      controls
                      playsInline
                      preload="metadata"
                      autoPlay
                      muted
                      className="h-full w-full object-contain bg-black"
                    />
                  ) : (
                    <button
                      type="button"
                      onClick={() =>
                        setLoadedVideos((prev) => ({
                          ...prev,
                          [vid.id]: true,
                        }))
                      }
                      aria-label={`Play video: ${vid.title}`}
                      className="group relative h-full w-full overflow-hidden"
                    >
                      <Image
                        src={vid.poster}
                        alt={vid.title}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover opacity-85 transition group-hover:scale-105"
                      />
                      <div className="absolute inset-0 flex flex-col items-center justify-center bg-navy-deep/35">
                        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-saffron text-white shadow-lg transition group-hover:scale-110">
                          <Play className="ml-0.5 h-6 w-6" aria-hidden="true" />
                        </span>
                        <span className="mt-2 rounded-full bg-black/65 px-3 py-1 text-xs font-semibold text-white">
                          {vid.durationSec}s • {vid.sizeMB} MB
                        </span>
                      </div>
                    </button>
                  )}
                </div>
                <div className="p-4">
                  <h3 className="font-heading text-base font-bold text-navy">
                    {vid.title}
                  </h3>
                  <p className="mt-0.5 text-xs text-muted">
                    {vid.durationSec} seconds • Tap to load
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Lightbox Modal */}
      {activeLightboxPhoto && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeLightboxPhoto.vehicleName}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4"
        >
          <button
            type="button"
            aria-label="Close lightbox"
            onClick={() => setLightboxIndex(null)}
            className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full bg-white/15 text-white hover:bg-white/25"
          >
            <X className="h-6 w-6" aria-hidden="true" />
          </button>

          <button
            type="button"
            aria-label="Previous photo"
            onClick={() =>
              setLightboxIndex(
                (lightboxIndex - 1 + filteredPhotos.length) %
                  filteredPhotos.length
              )
            }
            className="absolute left-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/15 text-white hover:bg-white/25"
          >
            <ChevronLeft className="h-6 w-6" aria-hidden="true" />
          </button>

          <div className="relative flex max-h-[85vh] max-w-4xl flex-col items-center">
            <div className="relative h-[70vh] w-[90vw] max-w-4xl">
              <Image
                src={activeLightboxPhoto.src}
                alt={activeLightboxPhoto.vehicleName}
                fill
                sizes="90vw"
                className="object-contain"
              />
            </div>
            <p className="mt-3 text-center text-sm font-semibold text-white">
              {activeLightboxPhoto.vehicleName} •{" "}
              <span className="capitalize text-white/75">
                {activeLightboxPhoto.view}
              </span>{" "}
              ({lightboxIndex + 1} / {filteredPhotos.length})
            </p>
          </div>

          <button
            type="button"
            aria-label="Next photo"
            onClick={() =>
              setLightboxIndex((lightboxIndex + 1) % filteredPhotos.length)
            }
            className="absolute right-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/15 text-white hover:bg-white/25"
          >
            <ChevronRight className="h-6 w-6" aria-hidden="true" />
          </button>
        </div>
      )}
    </div>
  );
}
