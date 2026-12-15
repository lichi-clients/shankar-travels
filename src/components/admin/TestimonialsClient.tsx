"use client";

import { useState } from "react";
import { Edit3, Eye, EyeOff, MessageSquareQuote, Plus, Star, Trash2, X } from "lucide-react";
import { useToast } from "@/components/admin/ToastProvider";
import { ConfirmDialog } from "@/components/admin/ConfirmDialog";

export interface TestimonialRow {
  id: string;
  customer_name: string;
  location: string | null;
  trip_type: string | null;
  rating: number;
  quote: string;
  is_published: boolean;
}

export function TestimonialsClient({
  initialTestimonials,
}: {
  initialTestimonials: TestimonialRow[];
}) {
  const { showToast } = useToast();
  const [items, setItems] = useState<TestimonialRow[]>(initialTestimonials);
  const [editing, setEditing] = useState<TestimonialRow | null>(null);
  const [isNew, setIsNew] = useState(false);

  const [customerName, setCustomerName] = useState("");
  const [location, setLocation] = useState("");
  const [tripType, setTripType] = useState("");
  const [rating, setRating] = useState(5);
  const [quote, setQuote] = useState("");
  const [isPublished, setIsPublished] = useState(true);
  const [saving, setSaving] = useState(false);

  const [deleteTarget, setDeleteTarget] = useState<TestimonialRow | null>(null);
  const [deleting, setDeleting] = useState(false);

  const openEditor = (t: TestimonialRow | null) => {
    if (t) {
      setIsNew(false);
      setEditing(t);
      setCustomerName(t.customer_name);
      setLocation(t.location || "");
      setTripType(t.trip_type || "");
      setRating(t.rating);
      setQuote(t.quote);
      setIsPublished(t.is_published);
    } else {
      setIsNew(true);
      setEditing({
        id: "",
        customer_name: "",
        location: null,
        trip_type: null,
        rating: 5,
        quote: "",
        is_published: true,
      });
      setCustomerName("");
      setLocation("");
      setTripType("");
      setRating(5);
      setQuote("");
      setIsPublished(true);
    }
  };

  const handleSave = async () => {
    if (!customerName.trim() || quote.trim().length < 5) {
      showToast("Customer name and review quote are required.", "error");
      return;
    }

    setSaving(true);
    const res = await fetch("/api/admin/testimonials", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        id: isNew ? undefined : editing?.id,
        customer_name: customerName.trim(),
        location: location.trim() || null,
        trip_type: tripType.trim() || null,
        rating: Number(rating),
        quote: quote.trim(),
        is_published: isPublished,
      }),
    });
    const json = await res.json();
    setSaving(false);

    if (!res.ok || !json.ok) {
      showToast(json.error || "Failed to save testimonial", "error");
      return;
    }

    if (isNew) {
      setItems((prev) => [json.testimonial, ...prev]);
    } else {
      setItems((prev) =>
        prev.map((item) =>
          item.id === json.testimonial.id ? json.testimonial : item
        )
      );
    }
    setEditing(null);
    showToast("Testimonial saved.");
  };

  const togglePublish = async (t: TestimonialRow) => {
    const res = await fetch("/api/admin/testimonials", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        id: t.id,
        customer_name: t.customer_name,
        location: t.location,
        trip_type: t.trip_type,
        rating: t.rating,
        quote: t.quote,
        is_published: !t.is_published,
      }),
    });
    const json = await res.json();
    if (!res.ok || !json.ok) {
      showToast(json.error || "Failed to toggle status", "error");
      return;
    }
    setItems((prev) =>
      prev.map((item) =>
        item.id === t.id ? json.testimonial : item
      )
    );
    showToast(json.testimonial.is_published ? "Testimonial published" : "Testimonial hidden");
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    const res = await fetch(
      `/api/admin/testimonials?id=${encodeURIComponent(deleteTarget.id)}`,
      { method: "DELETE" }
    );
    const json = await res.json();
    setDeleting(false);
    if (!res.ok || !json.ok) {
      showToast(json.error || "Failed to delete testimonial", "error");
      return;
    }
    setItems((prev) => prev.filter((t) => t.id !== deleteTarget.id));
    setDeleteTarget(null);
    showToast("Testimonial deleted.");
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <h1 className="font-heading text-2xl font-extrabold text-navy">
            Testimonials ({items.length})
          </h1>
          <p className="text-sm text-muted">
            The Testimonials section stays hidden on the public homepage until at
            least one real review is published here.
          </p>
        </div>
        <button
          type="button"
          onClick={() => openEditor(null)}
          className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-saffron px-5 py-2 text-sm font-semibold text-white hover:bg-saffron-hover"
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
          Add Real Review
        </button>
      </div>

      {items.length === 0 ? (
        <div className="rounded-3xl border border-border bg-surface p-10 text-center">
          <MessageSquareQuote
            className="mx-auto h-10 w-10 text-muted"
            aria-hidden="true"
          />
          <p className="font-heading mt-3 text-lg font-bold text-navy">
            No reviews added yet
          </p>
          <p className="mt-1 text-sm text-muted">
            Public testimonials section is currently hidden. Add real customer
            reviews here once verified.
          </p>
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {items.map((t) => (
            <div
              key={t.id}
              className="flex flex-col justify-between rounded-3xl border border-border bg-surface p-5 shadow-xs"
            >
              <div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-0.5 text-saffron">
                    {Array.from({ length: t.rating }).map((_, idx) => (
                      <Star
                        key={idx}
                        className="h-4 w-4 fill-current"
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={() => togglePublish(t)}
                    className="inline-flex items-center gap-1 rounded-full border border-border px-2.5 py-0.5 text-xs font-semibold"
                  >
                    {t.is_published ? (
                      <>
                        <Eye className="h-3.5 w-3.5 text-araku" aria-hidden="true" />
                        Published
                      </>
                    ) : (
                      <>
                        <EyeOff className="h-3.5 w-3.5 text-muted" aria-hidden="true" />
                        Hidden
                      </>
                    )}
                  </button>
                </div>
                <p className="mt-3 text-sm text-ink">&ldquo;{t.quote}&rdquo;</p>
                <p className="mt-3 text-xs font-bold text-navy">
                  {t.customer_name}
                  {t.location ? ` • ${t.location}` : ""}
                </p>
              </div>
              <div className="mt-4 flex justify-end gap-2 border-t border-border pt-3">
                <button
                  type="button"
                  onClick={() => openEditor(t)}
                  className="inline-flex h-9 items-center gap-1 rounded-lg bg-navy px-3 text-xs font-semibold text-white"
                >
                  <Edit3 className="h-3.5 w-3.5" aria-hidden="true" /> Edit
                </button>
                <button
                  type="button"
                  aria-label={`Delete review by ${t.customer_name}`}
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

      {editing && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
        >
          <div className="w-full max-w-md rounded-3xl border border-border bg-surface p-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-border pb-3">
              <h2 className="font-heading text-lg font-extrabold text-navy">
                {isNew ? "Add Testimonial" : "Edit Testimonial"}
              </h2>
              <button
                type="button"
                aria-label="Close"
                onClick={() => setEditing(null)}
                className="flex h-9 w-9 items-center justify-center rounded-xl border border-border"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-4 space-y-3.5">
              <div>
                <label className="mb-1 block text-xs font-semibold text-navy">
                  Customer Name *
                </label>
                <input
                  type="text"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  className="min-h-[42px] w-full rounded-xl border border-border bg-cream/60 px-3 text-sm"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="mb-1 block text-xs font-semibold text-navy">
                    Location (Optional)
                  </label>
                  <input
                    type="text"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder="Visakhapatnam"
                    className="min-h-[42px] w-full rounded-xl border border-border bg-cream/60 px-3 text-sm"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-navy">
                    Rating
                  </label>
                  <select
                    value={rating}
                    onChange={(e) => setRating(Number(e.target.value))}
                    className="min-h-[42px] w-full rounded-xl border border-border bg-cream/60 px-3 text-sm"
                  >
                    <option value={5}>5 Stars</option>
                    <option value={4}>4 Stars</option>
                    <option value={3}>3 Stars</option>
                    <option value={2}>2 Stars</option>
                    <option value={1}>1 Star</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-navy">
                  Trip Type (Optional)
                </label>
                <input
                  type="text"
                  value={tripType}
                  onChange={(e) => setTripType(e.target.value)}
                  placeholder="Araku 1-Day Ertiga"
                  className="min-h-[42px] w-full rounded-xl border border-border bg-cream/60 px-3 text-sm"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-navy">
                  Customer Quote *
                </label>
                <textarea
                  rows={3}
                  value={quote}
                  onChange={(e) => setQuote(e.target.value)}
                  className="w-full rounded-xl border border-border bg-cream/60 p-3 text-sm"
                />
              </div>
              <label className="flex items-center gap-2 text-sm font-medium">
                <input
                  type="checkbox"
                  checked={isPublished}
                  onChange={(e) => setIsPublished(e.target.checked)}
                  className="h-4 w-4 accent-araku"
                />
                Publish on homepage
              </label>

              <div className="flex gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={() => setEditing(null)}
                  className="min-h-[42px] rounded-xl border border-border px-4 text-sm font-semibold text-navy"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  disabled={saving}
                  onClick={handleSave}
                  className="min-h-[42px] flex-1 rounded-xl bg-saffron px-4 text-sm font-semibold text-white hover:bg-saffron-hover disabled:opacity-60"
                >
                  {saving ? "Saving..." : "Save Review"}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Delete Review?"
        message={`Remove review by "${deleteTarget?.customer_name}"?`}
        loading={deleting}
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}
