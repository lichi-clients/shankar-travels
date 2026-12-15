"use client";

import { useState } from "react";
import { Edit3, Plus, Trash2, Upload, X } from "lucide-react";
import { uploadMediaFile } from "@/lib/supabase/storage";
import { useToast } from "@/components/admin/ToastProvider";
import { ConfirmDialog } from "@/components/admin/ConfirmDialog";

export interface ServiceRow {
  id: string;
  slug: string;
  title: string;
  short_description: string;
  description: string;
  highlights: string[];
  ideal_vehicles: string[];
  icon_name: "compass" | "mountain" | "route" | "plane" | "sparkles" | "users";
  image: string;
  sort_order: number;
  is_published: boolean;
}

export function ServicesClient({
  initialServices,
}: {
  initialServices: ServiceRow[];
}) {
  const { showToast } = useToast();
  const [services, setServices] = useState<ServiceRow[]>(initialServices);
  const [editing, setEditing] = useState<ServiceRow | null>(null);
  const [isNew, setIsNew] = useState(false);

  const [title, setTitle] = useState("");
  const [slug, setSlug] = useState("");
  const [shortDesc, setShortDesc] = useState("");
  const [description, setDescription] = useState("");
  const [iconName, setIconName] =
    useState<ServiceRow["icon_name"]>("compass");
  const [highlightsText, setHighlightsText] = useState("");
  const [vehiclesText, setVehiclesText] = useState("");
  const [image, setImage] = useState("");
  const [isPublished, setIsPublished] = useState(true);

  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<ServiceRow | null>(null);
  const [deleting, setDeleting] = useState(false);

  const openEditor = (s: ServiceRow | null) => {
    if (s) {
      setIsNew(false);
      setEditing(s);
      setTitle(s.title);
      setSlug(s.slug);
      setShortDesc(s.short_description);
      setDescription(s.description);
      setIconName(s.icon_name);
      setHighlightsText((s.highlights || []).join("\n"));
      setVehiclesText((s.ideal_vehicles || []).join(", "));
      setImage(s.image);
      setIsPublished(s.is_published);
    } else {
      setIsNew(true);
      setEditing({
        id: "",
        slug: "",
        title: "",
        short_description: "",
        description: "",
        highlights: [],
        ideal_vehicles: [],
        icon_name: "compass",
        image: "/media/photos/dzire-silver-coastal-01.webp",
        sort_order: services.length + 1,
        is_published: true,
      });
      setTitle("");
      setSlug("");
      setShortDesc("");
      setDescription("");
      setIconName("compass");
      setHighlightsText("");
      setVehiclesText("");
      setImage("/media/photos/dzire-silver-coastal-01.webp");
      setIsPublished(true);
    }
  };

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    const res = await uploadMediaFile(file, "services");
    setUploading(false);
    if (res.error) showToast(res.error, "error");
    else {
      setImage(res.url);
      showToast("Service image uploaded.");
    }
    e.target.value = "";
  };

  const handleSave = async () => {
    if (!title.trim() || !slug.trim() || !shortDesc.trim() || !description.trim()) {
      showToast("Title, slug, short description and description are required.", "error");
      return;
    }

    setSaving(true);
    const res = await fetch("/api/admin/services", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        id: isNew ? undefined : editing?.id,
        slug: slug.trim().toLowerCase().replace(/[^a-z0-9-]+/g, "-"),
        title: title.trim(),
        short_description: shortDesc.trim(),
        description: description.trim(),
        icon_name: iconName,
        highlights: highlightsText
          .split("\n")
          .map((s) => s.trim())
          .filter(Boolean),
        ideal_vehicles: vehiclesText
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean),
        image: image.trim(),
        sort_order: editing?.sort_order ?? services.length + 1,
        is_published: isPublished,
      }),
    });
    const json = await res.json();
    setSaving(false);

    if (!res.ok || !json.ok) {
      showToast(json.error || "Failed to save service", "error");
      return;
    }

    if (isNew) {
      setServices((prev) => [...prev, json.service]);
    } else {
      setServices((prev) =>
        prev.map((item) => (item.id === json.service.id ? json.service : item))
      );
    }
    setEditing(null);
    showToast("Service saved.");
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    const res = await fetch(
      `/api/admin/services?id=${encodeURIComponent(deleteTarget.id)}`,
      { method: "DELETE" }
    );
    const json = await res.json();
    setDeleting(false);
    if (!res.ok || !json.ok) {
      showToast(json.error || "Failed to delete service", "error");
      return;
    }
    setServices((prev) => prev.filter((s) => s.id !== deleteTarget.id));
    setDeleteTarget(null);
    showToast("Service deleted.");
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <h1 className="font-heading text-2xl font-extrabold text-navy">
            Services ({services.length})
          </h1>
          <p className="text-sm text-muted">
            Manage travel service descriptions, highlights and images.
          </p>
        </div>
        <button
          type="button"
          onClick={() => openEditor(null)}
          className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-saffron px-5 py-2 text-sm font-semibold text-white hover:bg-saffron-hover"
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
          Add Service
        </button>
      </div>

      {services.length === 0 ? (
        <div className="rounded-3xl border border-border bg-surface p-10 text-center">
          <p className="font-heading text-lg font-bold text-navy">
            No services yet
          </p>
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <div
              key={s.id}
              className="flex flex-col justify-between rounded-3xl border border-border bg-surface p-5 shadow-xs"
            >
              <div>
                <div className="flex items-center justify-between text-xs text-muted">
                  <span className="font-mono">{s.slug}</span>
                  <span>{s.is_published ? "Published" : "Hidden"}</span>
                </div>
                <h2 className="font-heading mt-2 text-lg font-bold text-navy">
                  {s.title}
                </h2>
                <p className="mt-1 text-xs leading-relaxed text-muted">
                  {s.short_description}
                </p>
              </div>
              <div className="mt-4 flex justify-end gap-2 border-t border-border pt-3">
                <button
                  type="button"
                  onClick={() => openEditor(s)}
                  className="inline-flex h-9 items-center gap-1 rounded-lg bg-navy px-3 text-xs font-semibold text-white"
                >
                  <Edit3 className="h-3.5 w-3.5" aria-hidden="true" /> Edit
                </button>
                <button
                  type="button"
                  aria-label={`Delete ${s.title}`}
                  onClick={() => setDeleteTarget(s)}
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-red-200 text-red-600 hover:bg-red-50"
                >
                  <Trash2 className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {editing && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex justify-end bg-black/50"
        >
          <div className="h-full w-full max-w-xl overflow-y-auto bg-surface p-5 shadow-2xl sm:p-7">
            <div className="flex items-center justify-between border-b border-border pb-4">
              <h2 className="font-heading text-xl font-extrabold text-navy">
                {isNew ? "Add Service" : `Edit: ${editing.title}`}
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
                    Title *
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
                    Slug *
                  </label>
                  <input
                    type="text"
                    value={slug}
                    onChange={(e) => setSlug(e.target.value)}
                    className="min-h-[42px] w-full rounded-xl border border-border bg-cream/60 px-3 text-sm font-mono"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-navy">
                  Icon
                </label>
                <select
                  value={iconName}
                  onChange={(e) =>
                    setIconName(e.target.value as ServiceRow["icon_name"])
                  }
                  className="min-h-[42px] w-full rounded-xl border border-border bg-cream/60 px-3 text-sm"
                >
                  <option value="compass">Compass (Local Sightseeing)</option>
                  <option value="mountain">Mountain (Araku Tours)</option>
                  <option value="route">Route (Outstation)</option>
                  <option value="plane">Plane (Airport/Railway)</option>
                  <option value="sparkles">Sparkles (Wedding/Event)</option>
                  <option value="users">Users (Group/Corporate)</option>
                </select>
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-navy">
                  Short Description *
                </label>
                <textarea
                  rows={2}
                  value={shortDesc}
                  onChange={(e) => setShortDesc(e.target.value)}
                  className="w-full rounded-xl border border-border bg-cream/60 p-3 text-sm"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-navy">
                  Full Description *
                </label>
                <textarea
                  rows={4}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full rounded-xl border border-border bg-cream/60 p-3 text-sm"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-navy">
                  Highlights (one per line)
                </label>
                <textarea
                  rows={3}
                  value={highlightsText}
                  onChange={(e) => setHighlightsText(e.target.value)}
                  className="w-full rounded-xl border border-border bg-cream/60 p-3 text-xs"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-navy">
                  Ideal Vehicles (comma-separated)
                </label>
                <input
                  type="text"
                  value={vehiclesText}
                  onChange={(e) => setVehiclesText(e.target.value)}
                  className="min-h-[42px] w-full rounded-xl border border-border bg-cream/60 px-3 text-sm"
                />
              </div>

              <div className="flex flex-wrap items-end gap-3">
                <div className="flex-1 min-w-[200px]">
                  <label className="mb-1 block text-xs font-semibold text-navy">
                    Image URL
                  </label>
                  <input
                    type="text"
                    value={image}
                    onChange={(e) => setImage(e.target.value)}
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
                    onChange={handleUpload}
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
                  {saving ? "Saving..." : "Save Service"}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Delete Service?"
        message={`Delete "${deleteTarget?.title}"?`}
        loading={deleting}
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}
