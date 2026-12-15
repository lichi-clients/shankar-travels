"use client";

import { useState } from "react";
import Image from "next/image";
import {
  ArrowDown,
  ArrowUp,
  Edit3,
  Eye,
  EyeOff,
  Plus,
  Trash2,
  Upload,
  X,
} from "lucide-react";
import { uploadMediaFile } from "@/lib/supabase/storage";
import { useToast } from "@/components/admin/ToastProvider";
import { ConfirmDialog } from "@/components/admin/ConfirmDialog";

export interface VehicleRow {
  id: string;
  slug: string;
  name: string;
  category:
    | "cars"
    | "suv-muv"
    | "luxury-premium"
    | "tempo-traveller-vans"
    | "buses";
  category_label: string;
  seats: string | null;
  ac: boolean;
  ideal_for: string[];
  features: string[];
  starting_price_label: string;
  price_on_request: boolean;
  description: string;
  primary_image: string;
  images: {
    src: string;
    alt: string;
    view: "exterior" | "interior";
    focus?: string;
    fit?: "cover" | "contain-blur";
  }[];
  admin_note: string | null;
  sort_order: number;
  is_published: boolean;
}

const CATEGORIES: { value: VehicleRow["category"]; label: string }[] = [
  { value: "cars", label: "Cars" },
  { value: "suv-muv", label: "SUV / MUV" },
  { value: "luxury-premium", label: "Luxury & Premium" },
  { value: "tempo-traveller-vans", label: "Tempo Traveller & Vans" },
  { value: "buses", label: "Buses" },
];

export function VehiclesClient({
  initialVehicles,
}: {
  initialVehicles: VehicleRow[];
}) {
  const { showToast } = useToast();
  const [vehicles, setVehicles] = useState<VehicleRow[]>(initialVehicles);
  const [editing, setEditing] = useState<VehicleRow | null>(null);
  const [isNew, setIsNew] = useState(false);

  // Form states
  const [name, setName] = useState("");
  const [slug, setSlug] = useState("");
  const [category, setCategory] = useState<VehicleRow["category"]>("cars");
  const [seats, setSeats] = useState("");
  const [ac, setAc] = useState(true);
  const [priceOnRequest, setPriceOnRequest] = useState(true);
  const [startingPriceLabel, setStartingPriceLabel] = useState("Call for fare");
  const [idealForText, setIdealForText] = useState("");
  const [featuresText, setFeaturesText] = useState("");
  const [description, setDescription] = useState("");
  const [adminNote, setAdminNote] = useState("");
  const [primaryImage, setPrimaryImage] = useState("");
  const [images, setImages] = useState<
    {
      src: string;
      alt: string;
      view: "exterior" | "interior";
      focus?: string;
      fit?: "cover" | "contain-blur";
    }[]
  >([]);
  const [uploadFocus, setUploadFocus] = useState("50% 60%");
  const [isPublished, setIsPublished] = useState(true);

  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<VehicleRow | null>(null);
  const [deleting, setDeleting] = useState(false);

  const openEditor = (v: VehicleRow | null) => {
    if (v) {
      setIsNew(false);
      setEditing(v);
      setName(v.name);
      setSlug(v.slug);
      setCategory(v.category);
      setSeats(v.seats || "");
      setAc(v.ac);
      setPriceOnRequest(v.price_on_request);
      setStartingPriceLabel(v.starting_price_label || "Call for fare");
      setIdealForText((v.ideal_for || []).join(", "));
      setFeaturesText((v.features || []).join(", "));
      setDescription(v.description || "");
      setAdminNote(v.admin_note || "");
      setPrimaryImage(v.primary_image || "");
      setImages(v.images || []);
      setIsPublished(v.is_published);
    } else {
      setIsNew(true);
      setEditing({
        id: "",
        slug: "",
        name: "",
        category: "cars",
        category_label: "Cars",
        seats: null,
        ac: true,
        ideal_for: [],
        features: [],
        starting_price_label: "Call for fare",
        price_on_request: true,
        description: "",
        primary_image: "",
        images: [],
        admin_note: null,
        sort_order: vehicles.length + 1,
        is_published: true,
      });
      setName("");
      setSlug("");
      setCategory("cars");
      setSeats("");
      setAc(true);
      setPriceOnRequest(true);
      setStartingPriceLabel("Call for fare");
      setIdealForText("");
      setFeaturesText("AC Cabin");
      setDescription("");
      setAdminNote("");
      setPrimaryImage("/media/photos/ertiga-white-trees-10.webp");
      setImages([]);
      setIsPublished(true);
    }
  };

  const handleMultiUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    if (files.length === 0) return;
    setUploading(true);
    const uploaded: {
      src: string;
      alt: string;
      view: "exterior" | "interior";
      focus: string;
      fit: "cover" | "contain-blur";
    }[] = [];
    for (const file of files) {
      // Detect natural orientation in browser so portrait uploads default to contain-blur
      const dims = await new Promise<{ w: number; h: number }>((resolve) => {
        const img = new window.Image();
        img.onload = () => {
          resolve({ w: img.naturalWidth, h: img.naturalHeight });
          URL.revokeObjectURL(img.src);
        };
        img.onerror = () => resolve({ w: 1200, h: 800 });
        img.src = URL.createObjectURL(file);
      });
      const res = await uploadMediaFile(file, "vehicles");
      if (res.error) {
        showToast(res.error, "error");
      } else {
        uploaded.push({
          src: res.url,
          alt: `${name || "Vehicle"} photo`,
          view: "exterior",
          focus: uploadFocus,
          fit: dims.h > dims.w ? "contain-blur" : "cover",
        });
      }
    }
    if (uploaded.length > 0) {
      const next = [...images, ...uploaded];
      setImages(next);
      if (!primaryImage) setPrimaryImage(uploaded[0].src);
      showToast(`Uploaded ${uploaded.length} image(s).`);
    }
    setUploading(false);
    e.target.value = "";
  };

  const handleSave = async () => {
    if (!name.trim() || !slug.trim() || !primaryImage.trim()) {
      showToast("Name, slug, and primary image are required.", "error");
      return;
    }

    setSaving(true);
    try {
      const finalImages =
        images.length > 0
          ? images
          : [{ src: primaryImage.trim(), alt: name.trim(), view: "exterior" as const }];

      const res = await fetch("/api/admin/vehicles", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: isNew ? undefined : editing?.id,
          name: name.trim(),
          slug: slug.trim().toLowerCase().replace(/[^a-z0-9-]+/g, "-"),
          category,
          seats: seats.trim() || null,
          ac,
          price_on_request: priceOnRequest,
          starting_price_label: priceOnRequest
            ? "Call for fare"
            : startingPriceLabel.trim() || "Call for fare",
          ideal_for: idealForText
            .split(",")
            .map((s) => s.trim())
            .filter(Boolean),
          features: featuresText
            .split(",")
            .map((s) => s.trim())
            .filter(Boolean),
          description: description.trim(),
          admin_note: adminNote.trim() || null,
          primary_image: primaryImage.trim(),
          images: finalImages,
          sort_order: editing?.sort_order ?? vehicles.length + 1,
          is_published: isPublished,
        }),
      });
      const json = await res.json();
      if (!res.ok || !json.ok) {
        showToast(json.error || "Could not save vehicle.", "error");
        return;
      }

      if (isNew) {
        setVehicles((prev) => [...prev, json.vehicle]);
      } else {
        setVehicles((prev) =>
          prev.map((v) => (v.id === json.vehicle.id ? json.vehicle : v))
        );
      }
      setEditing(null);
      showToast("Vehicle saved.");
    } catch {
      showToast("Network error saving vehicle.", "error");
    } finally {
      setSaving(false);
    }
  };

  const togglePublish = async (v: VehicleRow) => {
    const res = await fetch("/api/admin/vehicles", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: v.id, is_published: !v.is_published }),
    });
    const json = await res.json();
    if (!res.ok || !json.ok) {
      showToast(json.error || "Failed to toggle visibility", "error");
      return;
    }
    setVehicles((prev) =>
      prev.map((item) => (item.id === v.id ? json.vehicle : item))
    );
    showToast(json.vehicle.is_published ? "Vehicle published" : "Vehicle hidden");
  };

  const moveOrder = async (index: number, dir: -1 | 1) => {
    const target = index + dir;
    if (target < 0 || target >= vehicles.length) return;
    const copy = [...vehicles];
    const [moved] = copy.splice(index, 1);
    copy.splice(target, 0, moved);
    const reordered = copy.map((v, i) => ({ ...v, sort_order: i + 1 }));
    setVehicles(reordered);

    await fetch("/api/admin/vehicles", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        updates: reordered.map((v) => ({ id: v.id, sort_order: v.sort_order })),
      }),
    });
    showToast("Vehicle order updated.");
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    const res = await fetch(
      `/api/admin/vehicles?id=${encodeURIComponent(deleteTarget.id)}`,
      { method: "DELETE" }
    );
    const json = await res.json();
    setDeleting(false);
    if (!res.ok || !json.ok) {
      showToast(json.error || "Failed to delete vehicle", "error");
      return;
    }
    setVehicles((prev) => prev.filter((v) => v.id !== deleteTarget.id));
    setDeleteTarget(null);
    showToast("Vehicle deleted.");
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <h1 className="font-heading text-2xl font-extrabold text-navy">
            Vehicles & Fleet ({vehicles.length})
          </h1>
          <p className="text-sm text-muted">
            Add, edit, reorder or hide vehicles across the 5 categories.
          </p>
        </div>
        <button
          type="button"
          onClick={() => openEditor(null)}
          className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-saffron px-5 py-2 text-sm font-semibold text-white hover:bg-saffron-hover"
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
          Add Vehicle
        </button>
      </div>

      {vehicles.length === 0 ? (
        <div className="rounded-3xl border border-border bg-surface p-10 text-center">
          <p className="font-heading text-lg font-bold text-navy">
            No vehicles added yet
          </p>
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {vehicles.map((v, idx) => (
            <div
              key={v.id}
              className={`flex flex-col rounded-3xl border bg-surface p-4 shadow-xs ${
                v.is_published ? "border-border" : "border-amber-300 opacity-75"
              }`}
            >
              <div className="flex items-start gap-3">
                <div className="relative h-20 w-28 shrink-0 overflow-hidden rounded-2xl bg-cream">
                  <Image
                    src={v.primary_image}
                    alt={v.name}
                    fill
                    sizes="120px"
                    className="object-cover"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <span className="inline-block rounded-full bg-navy/10 px-2 py-0.5 text-[11px] font-semibold text-navy">
                    {v.category_label}
                  </span>
                  <h2 className="font-heading mt-1 truncate text-base font-bold text-navy">
                    {v.name}
                  </h2>
                  <p className="text-xs font-semibold text-araku">
                    {v.price_on_request ? "Call for fare" : v.starting_price_label}
                  </p>
                  {v.admin_note && (
                    <p className="mt-1 rounded bg-amber-50 px-2 py-0.5 text-[11px] text-amber-900">
                      Note: {v.admin_note}
                    </p>
                  )}
                </div>
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-border pt-3">
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    aria-label="Move up"
                    disabled={idx === 0}
                    onClick={() => moveOrder(idx, -1)}
                    className="flex h-9 w-9 items-center justify-center rounded-lg border border-border text-navy hover:bg-cream disabled:opacity-35"
                  >
                    <ArrowUp className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    aria-label="Move down"
                    disabled={idx === vehicles.length - 1}
                    onClick={() => moveOrder(idx, 1)}
                    className="flex h-9 w-9 items-center justify-center rounded-lg border border-border text-navy hover:bg-cream disabled:opacity-35"
                  >
                    <ArrowDown className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => togglePublish(v)}
                    className="inline-flex h-9 items-center gap-1 rounded-lg border border-border px-2.5 text-xs font-semibold text-navy hover:bg-cream"
                  >
                    {v.is_published ? (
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
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => openEditor(v)}
                    className="inline-flex h-9 items-center gap-1 rounded-lg bg-navy px-3 text-xs font-semibold text-white hover:bg-navy-deep"
                  >
                    <Edit3 className="h-3.5 w-3.5" aria-hidden="true" />
                    Edit
                  </button>
                  <button
                    type="button"
                    aria-label={`Delete ${v.name}`}
                    onClick={() => setDeleteTarget(v)}
                    className="flex h-9 w-9 items-center justify-center rounded-lg border border-red-200 text-red-600 hover:bg-red-50"
                  >
                    <Trash2 className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Vehicle Editor Drawer */}
      {editing && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex justify-end bg-black/50"
        >
          <div className="h-full w-full max-w-xl overflow-y-auto bg-surface p-5 shadow-2xl sm:p-7">
            <div className="flex items-center justify-between border-b border-border pb-4">
              <h2 className="font-heading text-xl font-extrabold text-navy">
                {isNew ? "Add Vehicle" : `Edit: ${editing.name}`}
              </h2>
              <button
                type="button"
                aria-label="Close editor"
                onClick={() => setEditing(null)}
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-border"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-5 space-y-4">
              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-semibold text-navy">
                    Vehicle Name *
                  </label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (isNew) {
                        setSlug(
                          e.target.value
                            .toLowerCase()
                            .replace(/[^a-z0-9]+/g, "-")
                            .replace(/^-|-$/g, "")
                        );
                      }
                    }}
                    className="min-h-[42px] w-full rounded-xl border border-border bg-cream/60 px-3 text-sm"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-navy">
                    URL Slug *
                  </label>
                  <input
                    type="text"
                    value={slug}
                    onChange={(e) => setSlug(e.target.value)}
                    className="min-h-[42px] w-full rounded-xl border border-border bg-cream/60 px-3 text-sm font-mono"
                  />
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-semibold text-navy">
                    Category *
                  </label>
                  <select
                    value={category}
                    onChange={(e) =>
                      setCategory(e.target.value as VehicleRow["category"])
                    }
                    className="min-h-[42px] w-full rounded-xl border border-border bg-cream/60 px-3 text-sm"
                  >
                    {CATEGORIES.map((c) => (
                      <option key={c.value} value={c.value}>
                        {c.label}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-navy">
                    Seats (leave blank if unknown)
                  </label>
                  <input
                    type="text"
                    value={seats}
                    onChange={(e) => setSeats(e.target.value)}
                    placeholder="e.g. 6+1 Seater"
                    className="min-h-[42px] w-full rounded-xl border border-border bg-cream/60 px-3 text-sm"
                  />
                </div>
              </div>

              <div className="flex flex-wrap gap-5 pt-1">
                <label className="flex items-center gap-2 text-sm font-medium">
                  <input
                    type="checkbox"
                    checked={ac}
                    onChange={(e) => setAc(e.target.checked)}
                    className="h-4 w-4 accent-navy"
                  />
                  AC Vehicle
                </label>
                <label className="flex items-center gap-2 text-sm font-medium">
                  <input
                    type="checkbox"
                    checked={priceOnRequest}
                    onChange={(e) => setPriceOnRequest(e.target.checked)}
                    className="h-4 w-4 accent-saffron"
                  />
                  Show &ldquo;Call for fare&rdquo;
                </label>
                <label className="flex items-center gap-2 text-sm font-medium">
                  <input
                    type="checkbox"
                    checked={isPublished}
                    onChange={(e) => setIsPublished(e.target.checked)}
                    className="h-4 w-4 accent-araku"
                  />
                  Published on site
                </label>
              </div>

              {!priceOnRequest && (
                <div>
                  <label className="mb-1 block text-xs font-semibold text-navy">
                    Starting Price Label
                  </label>
                  <input
                    type="text"
                    value={startingPriceLabel}
                    onChange={(e) => setStartingPriceLabel(e.target.value)}
                    placeholder="From ₹3,200 (Local)"
                    className="min-h-[42px] w-full rounded-xl border border-border bg-cream/60 px-3 text-sm"
                  />
                </div>
              )}

              <div>
                <label className="mb-1 block text-xs font-semibold text-navy">
                  Ideal For (comma-separated)
                </label>
                <input
                  type="text"
                  value={idealForText}
                  onChange={(e) => setIdealForText(e.target.value)}
                  className="min-h-[42px] w-full rounded-xl border border-border bg-cream/60 px-3 text-sm"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-navy">
                  Features (comma-separated)
                </label>
                <input
                  type="text"
                  value={featuresText}
                  onChange={(e) => setFeaturesText(e.target.value)}
                  className="min-h-[42px] w-full rounded-xl border border-border bg-cream/60 px-3 text-sm"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-navy">
                  Public Description
                </label>
                <textarea
                  rows={3}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full rounded-xl border border-border bg-cream/60 p-3 text-sm"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-navy">
                  Internal Admin Note (never shown on public site)
                </label>
                <input
                  type="text"
                  value={adminNote}
                  onChange={(e) => setAdminNote(e.target.value)}
                  placeholder="e.g. Confirm model name with owner"
                  className="min-h-[42px] w-full rounded-xl border border-amber-200 bg-amber-50/50 px-3 text-sm"
                />
              </div>

              {/* Multi-image upload */}
              <div className="rounded-2xl border border-border bg-cream/50 p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-navy">
                    Vehicle Photos ({images.length})
                  </span>
                  <div className="flex flex-wrap items-center gap-2">
                    <select
                      aria-label="Default upload focus"
                      value={uploadFocus}
                      onChange={(e) => setUploadFocus(e.target.value)}
                      className="min-h-[38px] rounded-xl border border-border bg-surface px-2.5 text-xs font-medium"
                    >
                      <option value="50% 60%">Focus: Default</option>
                      <option value="50% 25%">Focus: Top</option>
                      <option value="50% 50%">Focus: Center</option>
                      <option value="50% 75%">Focus: Bottom</option>
                    </select>
                    <label className="inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 rounded-xl bg-navy px-3 py-1.5 text-xs font-semibold text-white hover:bg-navy-deep">
                      <Upload className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{uploading ? "Uploading..." : "Upload Photos"}</span>
                      <input
                        type="file"
                        multiple
                        accept="image/*"
                        disabled={uploading}
                        onChange={handleMultiUpload}
                        className="hidden"
                      />
                    </label>
                  </div>
                </div>

                <div className="mt-3">
                  <label className="mb-1 block text-xs font-semibold text-navy">
                    Primary Image URL *
                  </label>
                  <input
                    type="text"
                    value={primaryImage}
                    onChange={(e) => setPrimaryImage(e.target.value)}
                    className="min-h-[40px] w-full rounded-xl border border-border bg-surface px-3 text-xs font-mono"
                  />
                </div>

                {images.length > 0 && (
                  <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3">
                    {images.map((img, i) => (
                      <div
                        key={`${img.src}-${i}`}
                        className="rounded-xl border border-border bg-surface p-1.5"
                      >
                        <div className="relative aspect-[4/3] overflow-hidden rounded-lg bg-navy/10">
                          <Image
                            src={img.src}
                            alt={img.alt}
                            fill
                            sizes="140px"
                            className={
                              img.fit === "contain-blur"
                                ? "object-contain"
                                : "object-cover"
                            }
                            style={{ objectPosition: img.focus || "50% 60%" }}
                          />
                        </div>
                        <div className="mt-1.5 grid grid-cols-2 gap-1">
                          <select
                            aria-label="Image view"
                            value={img.view}
                            onChange={(e) =>
                              setImages((prev) =>
                                prev.map((it, idx) =>
                                  idx === i
                                    ? {
                                        ...it,
                                        view: e.target.value as
                                          | "exterior"
                                          | "interior",
                                      }
                                    : it
                                )
                              )
                            }
                            className="rounded border border-border px-1 text-[10px]"
                          >
                            <option value="exterior">Exterior</option>
                            <option value="interior">Interior</option>
                          </select>
                          <select
                            aria-label="Image focus"
                            value={img.focus || "50% 60%"}
                            onChange={(e) =>
                              setImages((prev) =>
                                prev.map((it, idx) =>
                                  idx === i
                                    ? { ...it, focus: e.target.value }
                                    : it
                                )
                              )
                            }
                            className="rounded border border-border px-1 text-[10px]"
                          >
                            <option value="50% 60%">Default</option>
                            <option value="50% 25%">Top</option>
                            <option value="50% 50%">Center</option>
                            <option value="50% 75%">Bottom</option>
                          </select>
                        </div>
                        <div className="mt-1 flex items-center justify-between gap-1">
                          <select
                            aria-label="Image fit"
                            value={img.fit || "cover"}
                            onChange={(e) =>
                              setImages((prev) =>
                                prev.map((it, idx) =>
                                  idx === i
                                    ? {
                                        ...it,
                                        fit: e.target.value as
                                          | "cover"
                                          | "contain-blur",
                                      }
                                    : it
                                )
                              )
                            }
                            className="rounded border border-border px-1 text-[10px]"
                          >
                            <option value="cover">Cover</option>
                            <option value="contain-blur">Contain+Blur</option>
                          </select>
                          <button
                            type="button"
                            onClick={() => setPrimaryImage(img.src)}
                            className="text-[10px] font-semibold text-teal"
                          >
                            Main
                          </button>
                          <button
                            type="button"
                            aria-label="Remove image"
                            onClick={() =>
                              setImages((prev) =>
                                prev.filter((_, idx) => idx !== i)
                              )
                            }
                            className="text-red-600"
                          >
                            <X className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setEditing(null)}
                  className="min-h-[44px] rounded-xl border border-border px-4 text-sm font-semibold text-navy"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  disabled={saving}
                  onClick={handleSave}
                  className="min-h-[44px] flex-1 rounded-xl bg-saffron px-5 text-sm font-semibold text-white hover:bg-saffron-hover disabled:opacity-60"
                >
                  {saving ? "Saving..." : "Save Vehicle"}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Delete Vehicle?"
        message={`Delete "${deleteTarget?.name}"? Any linked enquiries will keep their text preference.`}
        loading={deleting}
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}
