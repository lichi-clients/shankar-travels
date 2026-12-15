"use client";

import { useState } from "react";
import { Edit3, Plus, Trash2, Upload, X } from "lucide-react";
import { uploadMediaFile } from "@/lib/supabase/storage";
import { useToast } from "@/components/admin/ToastProvider";
import { ConfirmDialog } from "@/components/admin/ConfirmDialog";
import type { TourTier } from "@/types/travel";

export interface TourRow {
  id: string;
  slug: string;
  title: string;
  short_title: string;
  destination: "Vizag Local" | "Araku Valley";
  duration_label: string;
  vehicle_name: string;
  vehicle_slug: string;
  seats_label: string;
  base_price_inr: number;
  price_tiers: TourTier[];
  stops: string[];
  inclusions: string[];
  exclusions: string[];
  note: string | null;
  hero_image: string;
  sort_order: number;
  is_published: boolean;
}

export function ToursClient({ initialTours }: { initialTours: TourRow[] }) {
  const { showToast } = useToast();
  const [tours, setTours] = useState<TourRow[]>(initialTours);
  const [editing, setEditing] = useState<TourRow | null>(null);
  const [isNew, setIsNew] = useState(false);

  const [title, setTitle] = useState("");
  const [shortTitle, setShortTitle] = useState("");
  const [slug, setSlug] = useState("");
  const [destination, setDestination] = useState<"Vizag Local" | "Araku Valley">(
    "Araku Valley"
  );
  const [durationLabel, setDurationLabel] = useState("");
  const [vehicleName, setVehicleName] = useState("");
  const [vehicleSlug, setVehicleSlug] = useState("");
  const [seatsLabel, setSeatsLabel] = useState("");
  const [tiers, setTiers] = useState<TourTier[]>([]);
  const [stops, setStops] = useState<string[]>([]);
  const [inclusionsText, setInclusionsText] = useState("");
  const [exclusionsText, setExclusionsText] = useState("");
  const [note, setNote] = useState("");
  const [heroImage, setHeroImage] = useState("");
  const [isPublished, setIsPublished] = useState(true);

  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<TourRow | null>(null);
  const [deleting, setDeleting] = useState(false);

  const openEditor = (t: TourRow | null) => {
    if (t) {
      setIsNew(false);
      setEditing(t);
      setTitle(t.title);
      setShortTitle(t.short_title);
      setSlug(t.slug);
      setDestination(t.destination);
      setDurationLabel(t.duration_label);
      setVehicleName(t.vehicle_name);
      setVehicleSlug(t.vehicle_slug);
      setSeatsLabel(t.seats_label);
      setTiers(t.price_tiers || []);
      setStops(t.stops || []);
      setInclusionsText((t.inclusions || []).join("\n"));
      setExclusionsText((t.exclusions || []).join("\n"));
      setNote(t.note || "");
      setHeroImage(t.hero_image);
      setIsPublished(t.is_published);
    } else {
      setIsNew(true);
      setEditing({
        id: "",
        slug: "",
        title: "",
        short_title: "",
        destination: "Araku Valley",
        duration_label: "1 Day Trip",
        vehicle_name: "Maruti Suzuki Ertiga (New 2026 Model)",
        vehicle_slug: "maruti-suzuki-ertiga",
        seats_label: "6+1 Seater",
        base_price_inr: 0,
        price_tiers: [
          { label: "1 Day Package", hoursKm: "Full Day", priceInr: 0 },
        ],
        stops: [],
        inclusions: [],
        exclusions: [],
        note: null,
        hero_image: "/media/photos/ertiga-white-palms-11.webp",
        sort_order: tours.length + 1,
        is_published: true,
      });
      setTitle("");
      setShortTitle("");
      setSlug("");
      setDestination("Araku Valley");
      setDurationLabel("1 Day Trip");
      setVehicleName("Maruti Suzuki Ertiga (New 2026 Model)");
      setVehicleSlug("maruti-suzuki-ertiga");
      setSeatsLabel("6+1 Seater");
      setTiers([{ label: "1 Day Package", hoursKm: "Full Day", priceInr: 0 }]);
      setStops([""]);
      setInclusionsText("Toll charges included\nParking fees included");
      setExclusionsText("Driver food extra");
      setNote("");
      setHeroImage("/media/photos/ertiga-white-palms-11.webp");
      setIsPublished(true);
    }
  };

  const handleUploadHero = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    const res = await uploadMediaFile(file, "tours");
    setUploading(false);
    if (res.error) {
      showToast(res.error, "error");
    } else {
      setHeroImage(res.url);
      showToast("Cover image uploaded.");
    }
    e.target.value = "";
  };

  const handleSave = async () => {
    if (!title.trim() || !slug.trim() || tiers.length === 0) {
      showToast("Title, slug and at least one price tier are required.", "error");
      return;
    }

    setSaving(true);
    const basePrice = Math.min(...tiers.map((t) => Number(t.priceInr) || 0));
    const res = await fetch("/api/admin/tours", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        id: isNew ? undefined : editing?.id,
        slug: slug.trim().toLowerCase().replace(/[^a-z0-9-]+/g, "-"),
        title: title.trim(),
        short_title: shortTitle.trim() || title.trim(),
        destination,
        duration_label: durationLabel.trim(),
        vehicle_name: vehicleName.trim(),
        vehicle_slug: vehicleSlug.trim(),
        seats_label: seatsLabel.trim(),
        base_price_inr: basePrice,
        price_tiers: tiers.map((t) => ({
          label: t.label.trim(),
          hoursKm: t.hoursKm.trim(),
          priceInr: Number(t.priceInr) || 0,
        })),
        stops: stops.map((s) => s.trim()).filter(Boolean),
        inclusions: inclusionsText
          .split("\n")
          .map((s) => s.trim())
          .filter(Boolean),
        exclusions: exclusionsText
          .split("\n")
          .map((s) => s.trim())
          .filter(Boolean),
        note: note.trim() || null,
        hero_image: heroImage.trim(),
        sort_order: editing?.sort_order ?? tours.length + 1,
        is_published: isPublished,
      }),
    });
    const json = await res.json();
    setSaving(false);

    if (!res.ok || !json.ok) {
      showToast(json.error || "Failed to save tour", "error");
      return;
    }

    if (isNew) {
      setTours((prev) => [...prev, json.tour]);
    } else {
      setTours((prev) =>
        prev.map((item) => (item.id === json.tour.id ? json.tour : item))
      );
    }
    setEditing(null);
    showToast("Tour package saved.");
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    const res = await fetch(
      `/api/admin/tours?id=${encodeURIComponent(deleteTarget.id)}`,
      { method: "DELETE" }
    );
    const json = await res.json();
    setDeleting(false);
    if (!res.ok || !json.ok) {
      showToast(json.error || "Failed to delete tour", "error");
      return;
    }
    setTours((prev) => prev.filter((t) => t.id !== deleteTarget.id));
    setDeleteTarget(null);
    showToast("Tour package deleted.");
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <h1 className="font-heading text-2xl font-extrabold text-navy">
            Tours & Packages ({tours.length})
          </h1>
          <p className="text-sm text-muted">
            Manage Vizag local slabs, Araku Valley packages, price tiers and
            numbered stops.
          </p>
        </div>
        <button
          type="button"
          onClick={() => openEditor(null)}
          className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-saffron px-5 py-2 text-sm font-semibold text-white hover:bg-saffron-hover"
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
          Add Tour Package
        </button>
      </div>

      {tours.length === 0 ? (
        <div className="rounded-3xl border border-border bg-surface p-10 text-center">
          <p className="font-heading text-lg font-bold text-navy">
            No tour packages yet
          </p>
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {tours.map((t) => (
            <div
              key={t.id}
              className="flex flex-col justify-between rounded-3xl border border-border bg-surface p-5 shadow-xs"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-full bg-araku/15 px-3 py-0.5 text-xs font-bold text-araku">
                    {t.destination} • {t.duration_label}
                  </span>
                  <span className="text-xs font-semibold text-muted">
                    {t.is_published ? "Published" : "Hidden"}
                  </span>
                </div>
                <h2 className="font-heading mt-2 text-lg font-bold text-navy">
                  {t.title}
                </h2>
                <p className="text-xs text-muted">
                  {t.vehicle_name} ({t.seats_label}) • {t.stops.length} stops
                </p>
                <div className="mt-3 space-y-1 rounded-2xl bg-cream p-3 text-xs">
                  {t.price_tiers.map((tier) => (
                    <div
                      key={tier.label}
                      className="flex items-center justify-between"
                    >
                      <span>{tier.label}</span>
                      <span className="font-bold text-navy">
                        ₹{Number(tier.priceInr).toLocaleString("en-IN")}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-4 flex justify-end gap-2 border-t border-border pt-3">
                <button
                  type="button"
                  onClick={() => openEditor(t)}
                  className="inline-flex h-9 items-center gap-1 rounded-lg bg-navy px-3 text-xs font-semibold text-white"
                >
                  <Edit3 className="h-3.5 w-3.5" aria-hidden="true" />
                  Edit Package
                </button>
                <button
                  type="button"
                  aria-label={`Delete ${t.title}`}
                  onClick={() => setDeleteTarget(t)}
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-red-200 text-red-600 hover:bg-red-50"
                >
                  <Trash2 className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Drawer Editor */}
      {editing && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex justify-end bg-black/50"
        >
          <div className="h-full w-full max-w-2xl overflow-y-auto bg-surface p-5 shadow-2xl sm:p-7">
            <div className="flex items-center justify-between border-b border-border pb-4">
              <h2 className="font-heading text-xl font-extrabold text-navy">
                {isNew ? "Add Tour Package" : `Edit: ${editing.short_title}`}
              </h2>
              <button
                type="button"
                aria-label="Close"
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
                    Full Title *
                  </label>
                  <input
                    type="text"
                    value={title}
                    onChange={(e) => {
                      setTitle(e.target.value);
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

              <div className="grid gap-3 sm:grid-cols-3">
                <div>
                  <label className="mb-1 block text-xs font-semibold text-navy">
                    Short Title
                  </label>
                  <input
                    type="text"
                    value={shortTitle}
                    onChange={(e) => setShortTitle(e.target.value)}
                    className="min-h-[42px] w-full rounded-xl border border-border bg-cream/60 px-3 text-sm"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-navy">
                    Destination
                  </label>
                  <select
                    value={destination}
                    onChange={(e) =>
                      setDestination(
                        e.target.value as "Vizag Local" | "Araku Valley"
                      )
                    }
                    className="min-h-[42px] w-full rounded-xl border border-border bg-cream/60 px-3 text-sm"
                  >
                    <option value="Vizag Local">Vizag Local</option>
                    <option value="Araku Valley">Araku Valley</option>
                  </select>
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-navy">
                    Duration Label
                  </label>
                  <input
                    type="text"
                    value={durationLabel}
                    onChange={(e) => setDurationLabel(e.target.value)}
                    className="min-h-[42px] w-full rounded-xl border border-border bg-cream/60 px-3 text-sm"
                  />
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-3">
                <div>
                  <label className="mb-1 block text-xs font-semibold text-navy">
                    Vehicle Name
                  </label>
                  <input
                    type="text"
                    value={vehicleName}
                    onChange={(e) => setVehicleName(e.target.value)}
                    className="min-h-[42px] w-full rounded-xl border border-border bg-cream/60 px-3 text-sm"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-navy">
                    Vehicle Slug
                  </label>
                  <input
                    type="text"
                    value={vehicleSlug}
                    onChange={(e) => setVehicleSlug(e.target.value)}
                    className="min-h-[42px] w-full rounded-xl border border-border bg-cream/60 px-3 text-sm font-mono"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-navy">
                    Seats Label
                  </label>
                  <input
                    type="text"
                    value={seatsLabel}
                    onChange={(e) => setSeatsLabel(e.target.value)}
                    className="min-h-[42px] w-full rounded-xl border border-border bg-cream/60 px-3 text-sm"
                  />
                </div>
              </div>

              {/* Price Tiers Builder */}
              <div className="rounded-2xl border border-border bg-cream/50 p-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider text-navy">
                    Price Tiers (Hours / Km / Price ₹)
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      setTiers((p) => [
                        ...p,
                        { label: "", hoursKm: "", priceInr: 0 },
                      ])
                    }
                    className="inline-flex items-center gap-1 rounded-lg bg-navy px-2.5 py-1 text-xs font-semibold text-white"
                  >
                    <Plus className="h-3.5 w-3.5" aria-hidden="true" /> Add Tier
                  </button>
                </div>
                <div className="mt-3 space-y-2">
                  {tiers.map((tier, idx) => (
                    <div
                      key={idx}
                      className="grid gap-2 sm:grid-cols-12 items-center"
                    >
                      <input
                        type="text"
                        placeholder="Label (8 Hours / 80 Km)"
                        value={tier.label}
                        onChange={(e) =>
                          setTiers((p) =>
                            p.map((it, i) =>
                              i === idx ? { ...it, label: e.target.value } : it
                            )
                          )
                        }
                        className="min-h-[38px] rounded-lg border border-border bg-surface px-2.5 text-xs sm:col-span-4"
                      />
                      <input
                        type="text"
                        placeholder="Hours/Km note"
                        value={tier.hoursKm}
                        onChange={(e) =>
                          setTiers((p) =>
                            p.map((it, i) =>
                              i === idx ? { ...it, hoursKm: e.target.value } : it
                            )
                          )
                        }
                        className="min-h-[38px] rounded-lg border border-border bg-surface px-2.5 text-xs sm:col-span-4"
                      />
                      <input
                        type="number"
                        placeholder="Price ₹"
                        value={tier.priceInr}
                        onChange={(e) =>
                          setTiers((p) =>
                            p.map((it, i) =>
                              i === idx
                                ? { ...it, priceInr: Number(e.target.value) }
                                : it
                            )
                          )
                        }
                        className="min-h-[38px] rounded-lg border border-border bg-surface px-2.5 text-xs sm:col-span-3"
                      />
                      <button
                        type="button"
                        aria-label="Remove tier"
                        onClick={() =>
                          setTiers((p) => p.filter((_, i) => i !== idx))
                        }
                        className="text-red-600 sm:col-span-1 flex justify-center"
                      >
                        <X className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Numbered Stops Builder */}
              <div className="rounded-2xl border border-border bg-cream/50 p-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider text-navy">
                    Numbered Sightseeing Stops ({stops.length})
                  </span>
                  <button
                    type="button"
                    onClick={() => setStops((p) => [...p, ""])}
                    className="inline-flex items-center gap-1 rounded-lg bg-navy px-2.5 py-1 text-xs font-semibold text-white"
                  >
                    <Plus className="h-3.5 w-3.5" aria-hidden="true" /> Add Stop
                  </button>
                </div>
                <div className="mt-3 space-y-2 max-h-56 overflow-y-auto pr-1">
                  {stops.map((st, idx) => (
                    <div key={idx} className="flex items-center gap-2">
                      <span className="w-6 text-xs font-bold text-muted">
                        {idx + 1}.
                      </span>
                      <input
                        type="text"
                        value={st}
                        onChange={(e) =>
                          setStops((p) =>
                            p.map((it, i) => (i === idx ? e.target.value : it))
                          )
                        }
                        placeholder="Sightseeing point name"
                        className="min-h-[36px] flex-1 rounded-lg border border-border bg-surface px-2.5 text-xs"
                      />
                      <button
                        type="button"
                        aria-label="Remove stop"
                        onClick={() =>
                          setStops((p) => p.filter((_, i) => i !== idx))
                        }
                        className="text-red-600"
                      >
                        <X className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-semibold text-navy">
                    Inclusions (one per line)
                  </label>
                  <textarea
                    rows={4}
                    value={inclusionsText}
                    onChange={(e) => setInclusionsText(e.target.value)}
                    className="w-full rounded-xl border border-border bg-cream/60 p-3 text-xs"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-navy">
                    Exclusions (one per line)
                  </label>
                  <textarea
                    rows={4}
                    value={exclusionsText}
                    onChange={(e) => setExclusionsText(e.target.value)}
                    className="w-full rounded-xl border border-border bg-cream/60 p-3 text-xs"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-navy">
                  Package Note (Optional)
                </label>
                <input
                  type="text"
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  className="min-h-[42px] w-full rounded-xl border border-border bg-cream/60 px-3 text-sm"
                />
              </div>

              <div className="flex flex-wrap items-end gap-3">
                <div className="flex-1 min-w-[200px]">
                  <label className="mb-1 block text-xs font-semibold text-navy">
                    Hero Image URL
                  </label>
                  <input
                    type="text"
                    value={heroImage}
                    onChange={(e) => setHeroImage(e.target.value)}
                    className="min-h-[42px] w-full rounded-xl border border-border bg-cream/60 px-3 text-xs font-mono"
                  />
                </div>
                <label className="inline-flex min-h-[42px] cursor-pointer items-center gap-1.5 rounded-xl border border-navy/25 px-3.5 text-xs font-semibold text-navy hover:bg-cream">
                  <Upload className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{uploading ? "Uploading..." : "Upload Image"}</span>
                  <input
                    type="file"
                    accept="image/*"
                    disabled={uploading}
                    onChange={handleUploadHero}
                    className="hidden"
                  />
                </label>
              </div>

              <label className="flex items-center gap-2 text-sm font-medium">
                <input
                  type="checkbox"
                  checked={isPublished}
                  onChange={(e) => setIsPublished(e.target.checked)}
                  className="h-4 w-4 accent-araku"
                />
                Published on website
              </label>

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
                  {saving ? "Saving..." : "Save Tour Package"}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Delete Tour Package?"
        message={`Delete "${deleteTarget?.title}"?`}
        loading={deleting}
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}
