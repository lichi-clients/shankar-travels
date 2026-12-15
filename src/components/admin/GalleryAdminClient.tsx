"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { Eye, EyeOff, Plus, Trash2, Upload, Video } from "lucide-react";
import { uploadMediaFile } from "@/lib/supabase/storage";
import { useToast } from "@/components/admin/ToastProvider";
import { ConfirmDialog } from "@/components/admin/ConfirmDialog";
import type { VehicleCategorySlug } from "@/types/travel";

export interface GalleryRow {
  id: string;
  title: string;
  src: string;
  thumb: string | null;
  media_type: "photo" | "video";
  category: VehicleCategorySlug;
  view_type: "exterior" | "interior" | "video";
  orientation: "landscape" | "portrait" | "square";
  width: number;
  height: number;
  focus?: string;
  fit?: "cover" | "contain-blur";
  poster: string | null;
  exclude_from_gallery: boolean;
  needs_review: boolean;
  review_note: string | null;
  is_published: boolean;
  sort_order: number;
}

const CATEGORIES: { value: VehicleCategorySlug; label: string }[] = [
  { value: "cars", label: "Cars" },
  { value: "suv-muv", label: "SUV / MUV" },
  { value: "luxury-premium", label: "Luxury & Premium" },
  { value: "tempo-traveller-vans", label: "Tempo Traveller & Vans" },
  { value: "buses", label: "Buses" },
];

export function GalleryAdminClient({
  initialItems,
}: {
  initialItems: GalleryRow[];
}) {
  const { showToast } = useToast();
  const [items, setItems] = useState<GalleryRow[]>(initialItems);
  const [filter, setFilter] = useState<string>("all");
  const [showUpload, setShowUpload] = useState(false);

  const [newTitle, setNewTitle] = useState("");
  const [newCategory, setNewCategory] = useState<VehicleCategorySlug>("cars");
  const [newMediaType, setNewMediaType] = useState<"photo" | "video">("photo");
  const [newViewType, setNewViewType] = useState<"exterior" | "interior">(
    "exterior"
  );
  const [newFocus, setNewFocus] = useState("50% 60%");
  const [uploading, setUploading] = useState(false);

  const [deleteTarget, setDeleteTarget] = useState<GalleryRow | null>(null);
  const [deleting, setDeleting] = useState(false);

  const filtered = useMemo(() => {
    if (filter === "all") return items;
    if (filter === "review") return items.filter((i) => i.needs_review);
    if (filter === "excluded")
      return items.filter((i) => i.exclude_from_gallery || !i.is_published);
    if (filter === "videos") return items.filter((i) => i.media_type === "video");
    return items.filter((i) => i.category === filter);
  }, [items, filter]);

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!newTitle.trim()) {
      showToast("Enter a title before uploading.", "error");
      e.target.value = "";
      return;
    }

    setUploading(true);
    let dims = { w: 1200, h: 800 };
    if (newMediaType === "photo") {
      dims = await new Promise<{ w: number; h: number }>((resolve) => {
        const img = new window.Image();
        img.onload = () => {
          resolve({ w: img.naturalWidth, h: img.naturalHeight });
          URL.revokeObjectURL(img.src);
        };
        img.onerror = () => resolve({ w: 1200, h: 800 });
        img.src = URL.createObjectURL(file);
      });
    }

    const res = await uploadMediaFile(file, "gallery");
    if (res.error) {
      setUploading(false);
      showToast(res.error, "error");
      return;
    }

    const orientation =
      dims.w > dims.h ? "landscape" : dims.w < dims.h ? "portrait" : "square";

    const saveRes = await fetch("/api/admin/gallery", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title: newTitle.trim(),
        src: res.url,
        thumb: res.url,
        media_type: newMediaType,
        category: newCategory,
        view_type: newMediaType === "video" ? "video" : newViewType,
        orientation,
        width: dims.w,
        height: dims.h,
        focus: newFocus,
        fit: orientation === "portrait" ? "contain-blur" : "cover",
        poster: newMediaType === "video" ? "/media/photos/bus-blue-night-side-02.webp" : null,
        is_published: true,
        exclude_from_gallery: false,
        sort_order: items.length + 1,
      }),
    });
    const json = await saveRes.json();
    setUploading(false);
    e.target.value = "";

    if (!saveRes.ok || !json.ok) {
      showToast(json.error || "Failed to save gallery item", "error");
      return;
    }

    setItems((prev) => [json.item, ...prev]);
    setNewTitle("");
    setShowUpload(false);
    showToast("Media uploaded and published.");
  };

  const toggleVisibility = async (item: GalleryRow) => {
    const nextPublished = !item.is_published;
    const res = await fetch("/api/admin/gallery", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        id: item.id,
        is_published: nextPublished,
        exclude_from_gallery: !nextPublished,
      }),
    });
    const json = await res.json();
    if (!res.ok || !json.ok) {
      showToast(json.error || "Failed to update visibility", "error");
      return;
    }
    setItems((prev) => prev.map((i) => (i.id === item.id ? json.item : i)));
    showToast(nextPublished ? "Visible in public gallery" : "Hidden from gallery");
  };

  const handleRename = async (item: GalleryRow, title: string) => {
    if (!title.trim() || title.trim() === item.title) return;
    const res = await fetch("/api/admin/gallery", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: item.id, title: title.trim() }),
    });
    const json = await res.json();
    if (!res.ok || !json.ok) {
      showToast(json.error || "Failed to update title", "error");
      return;
    }
    setItems((prev) => prev.map((i) => (i.id === item.id ? json.item : i)));
    showToast("Title updated.");
  };

  const handleFocusUpdate = async (item: GalleryRow, focus: string) => {
    const res = await fetch("/api/admin/gallery", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: item.id, focus }),
    });
    const json = await res.json();
    if (!res.ok || !json.ok) {
      showToast(json.error || "Failed to update focus", "error");
      return;
    }
    setItems((prev) => prev.map((i) => (i.id === item.id ? json.item : i)));
    showToast("Photo focus updated.");
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    const res = await fetch(
      `/api/admin/gallery?id=${encodeURIComponent(deleteTarget.id)}`,
      { method: "DELETE" }
    );
    const json = await res.json();
    setDeleting(false);
    if (!res.ok || !json.ok) {
      showToast(json.error || "Failed to delete item", "error");
      return;
    }
    setItems((prev) => prev.filter((i) => i.id !== deleteTarget.id));
    setDeleteTarget(null);
    showToast("Gallery item deleted.");
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <h1 className="font-heading text-2xl font-extrabold text-navy">
            Gallery Manager ({items.length})
          </h1>
          <p className="text-sm text-muted">
            Upload photos/videos, confirm flagged items, or hide/remove media.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setShowUpload((v) => !v)}
          className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-saffron px-5 py-2 text-sm font-semibold text-white hover:bg-saffron-hover"
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
          Upload Photo / Video
        </button>
      </div>

      {showUpload && (
        <div className="rounded-3xl border border-border bg-surface p-5 shadow-xs space-y-4">
          <h2 className="font-heading text-base font-bold text-navy">
            Upload New Media to Supabase Storage
          </h2>
          <div className="grid gap-3 sm:grid-cols-4">
            <input
              type="text"
              placeholder="Title (e.g. White Ertiga Side)"
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              className="min-h-[42px] rounded-xl border border-border bg-cream/60 px-3 text-sm sm:col-span-2"
            />
            <select
              value={newCategory}
              onChange={(e) =>
                setNewCategory(e.target.value as VehicleCategorySlug)
              }
              className="min-h-[42px] rounded-xl border border-border bg-cream/60 px-3 text-sm"
            >
              {CATEGORIES.map((c) => (
                <option key={c.value} value={c.value}>
                  {c.label}
                </option>
              ))}
            </select>
            <select
              value={newMediaType}
              onChange={(e) =>
                setNewMediaType(e.target.value as "photo" | "video")
              }
              className="min-h-[42px] rounded-xl border border-border bg-cream/60 px-3 text-sm"
            >
              <option value="photo">Photo</option>
              <option value="video">Video (MP4)</option>
            </select>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            {newMediaType === "photo" && (
              <>
                <select
                  value={newViewType}
                  onChange={(e) =>
                    setNewViewType(e.target.value as "exterior" | "interior")
                  }
                  className="min-h-[40px] rounded-xl border border-border bg-cream/60 px-3 text-xs"
                >
                  <option value="exterior">Exterior View</option>
                  <option value="interior">Interior View</option>
                </select>
                <select
                  aria-label="Focus position"
                  value={newFocus}
                  onChange={(e) => setNewFocus(e.target.value)}
                  className="min-h-[40px] rounded-xl border border-border bg-cream/60 px-3 text-xs"
                >
                  <option value="50% 60%">Focus: Default</option>
                  <option value="50% 25%">Focus: Top</option>
                  <option value="50% 50%">Focus: Center</option>
                  <option value="50% 75%">Focus: Bottom</option>
                </select>
              </>
            )}
            <label className="inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-xl bg-navy px-4 text-xs font-semibold text-white">
              <Upload className="h-4 w-4" aria-hidden="true" />
              <span>
                {uploading ? "Uploading..." : "Select File & Publish"}
              </span>
              <input
                type="file"
                accept={newMediaType === "video" ? "video/mp4" : "image/*"}
                disabled={uploading}
                onChange={handleFileUpload}
                className="hidden"
              />
            </label>
          </div>
        </div>
      )}

      {/* Filter Chips */}
      <div className="flex flex-wrap gap-2">
        {[
          { id: "all", label: `All (${items.length})` },
          {
            id: "review",
            label: `Needs Review (${items.filter((i) => i.needs_review).length})`,
          },
          {
            id: "excluded",
            label: `Hidden (${
              items.filter((i) => i.exclude_from_gallery || !i.is_published)
                .length
            })`,
          },
          {
            id: "videos",
            label: `Videos (${items.filter((i) => i.media_type === "video").length})`,
          },
          ...CATEGORIES.map((c) => ({ id: c.value, label: c.label })),
        ].map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setFilter(tab.id)}
            className={`min-h-[38px] rounded-full px-3.5 text-xs font-semibold transition ${
              filter === tab.id
                ? "bg-navy text-white"
                : "border border-border bg-surface text-ink hover:bg-cream"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-3xl border border-border bg-surface p-10 text-center">
          <p className="font-heading text-lg font-bold text-navy">
            No gallery items match this filter
          </p>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.map((item) => (
            <div
              key={item.id}
              className={`flex flex-col rounded-2xl border bg-surface p-3 shadow-xs ${
                item.is_published && !item.exclude_from_gallery
                  ? "border-border"
                  : "border-amber-300 opacity-75"
              }`}
            >
              <div className="relative aspect-[16/10] overflow-hidden rounded-xl bg-navy/5">
                {item.media_type === "video" ? (
                  <div className="relative h-full w-full">
                    <Image
                      src={item.poster || "/media/photos/bus-blue-night-side-02.webp"}
                      alt={item.title}
                      fill
                      sizes="300px"
                      className="object-cover"
                    />
                    <span className="absolute left-2 top-2 inline-flex items-center gap-1 rounded bg-navy/85 px-2 py-0.5 text-[10px] font-bold text-white">
                      <Video className="h-3 w-3" aria-hidden="true" /> Video
                    </span>
                  </div>
                ) : (
                  <Image
                    src={item.thumb || item.src}
                    alt={item.title}
                    fill
                    sizes="300px"
                    className="object-cover"
                  />
                )}
              </div>

              <div className="mt-2.5 flex-1 space-y-1.5">
                <input
                  type="text"
                  defaultValue={item.title}
                  onBlur={(e) => handleRename(item, e.target.value)}
                  className="w-full rounded-lg border border-transparent bg-cream/60 px-2 py-1 text-xs font-bold text-navy focus:border-teal focus:bg-surface focus:outline-none"
                />
                <div className="flex items-center justify-between text-[11px] text-muted">
                  <span>{item.category}</span>
                  <span className="capitalize">{item.view_type}</span>
                </div>
                {item.media_type === "photo" && (
                  <select
                    aria-label="Photo focus"
                    value={item.focus || "50% 60%"}
                    onChange={(e) => handleFocusUpdate(item, e.target.value)}
                    className="w-full rounded-lg border border-border bg-cream/50 px-2 py-1 text-[11px] text-navy"
                  >
                    <option value="50% 60%">Focus: Default</option>
                    <option value="50% 25%">Focus: Top</option>
                    <option value="50% 50%">Focus: Center</option>
                    <option value="50% 75%">Focus: Bottom</option>
                    <option value="50% 78%">Focus: Lower (Sky-heavy)</option>
                  </select>
                )}
                {item.review_note && (
                  <p className="rounded bg-amber-50 p-1.5 text-[11px] text-amber-900">
                    {item.review_note}
                  </p>
                )}
              </div>

              <div className="mt-3 flex items-center justify-between gap-2 border-t border-border pt-2">
                <button
                  type="button"
                  onClick={() => toggleVisibility(item)}
                  className="inline-flex h-8 items-center gap-1 rounded-lg border border-border px-2.5 text-xs font-semibold text-navy hover:bg-cream"
                >
                  {item.is_published && !item.exclude_from_gallery ? (
                    <>
                      <Eye className="h-3.5 w-3.5 text-araku" aria-hidden="true" />
                      Shown
                    </>
                  ) : (
                    <>
                      <EyeOff className="h-3.5 w-3.5 text-muted" aria-hidden="true" />
                      Hidden
                    </>
                  )}
                </button>
                <button
                  type="button"
                  aria-label={`Delete ${item.title}`}
                  onClick={() => setDeleteTarget(item)}
                  className="flex h-8 w-8 items-center justify-center rounded-lg border border-red-200 text-red-600 hover:bg-red-50"
                >
                  <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Remove Gallery Item?"
        message={`Remove "${deleteTarget?.title}" from the gallery?`}
        loading={deleting}
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}
