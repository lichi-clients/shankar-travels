"use client";

import { useState } from "react";
import { Edit3, Phone, Plus, Trash2, UserCheck, X } from "lucide-react";
import { useToast } from "@/components/admin/ToastProvider";
import { ConfirmDialog } from "@/components/admin/ConfirmDialog";

export interface DriverRow {
  id: string;
  name: string;
  phone: string;
  notes: string | null;
  is_active: boolean;
}

export function DriversClient({
  initialDrivers,
}: {
  initialDrivers: DriverRow[];
}) {
  const { showToast } = useToast();
  const [drivers, setDrivers] = useState<DriverRow[]>(initialDrivers);
  const [editing, setEditing] = useState<DriverRow | null>(null);
  const [isNew, setIsNew] = useState(false);

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [notes, setNotes] = useState("");
  const [isActive, setIsActive] = useState(true);
  const [saving, setSaving] = useState(false);

  const [deleteTarget, setDeleteTarget] = useState<DriverRow | null>(null);
  const [deleting, setDeleting] = useState(false);

  const openEditor = (d: DriverRow | null) => {
    if (d) {
      setIsNew(false);
      setEditing(d);
      setName(d.name);
      setPhone(d.phone);
      setNotes(d.notes || "");
      setIsActive(d.is_active);
    } else {
      setIsNew(true);
      setEditing({ id: "", name: "", phone: "", notes: null, is_active: true });
      setName("");
      setPhone("");
      setNotes("");
      setIsActive(true);
    }
  };

  const handleSave = async () => {
    if (!name.trim() || phone.trim().length < 10) {
      showToast("Driver name and valid phone number are required.", "error");
      return;
    }

    setSaving(true);
    const res = await fetch("/api/admin/drivers", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        id: isNew ? undefined : editing?.id,
        name: name.trim(),
        phone: phone.trim(),
        notes: notes.trim() || null,
        is_active: isActive,
      }),
    });
    const json = await res.json();
    setSaving(false);

    if (!res.ok || !json.ok) {
      showToast(json.error || "Could not save driver.", "error");
      return;
    }

    if (isNew) {
      setDrivers((prev) => [...prev, json.driver]);
    } else {
      setDrivers((prev) =>
        prev.map((d) => (d.id === json.driver.id ? json.driver : d))
      );
    }
    setEditing(null);
    showToast("Driver saved.");
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    const res = await fetch(
      `/api/admin/drivers?id=${encodeURIComponent(deleteTarget.id)}`,
      { method: "DELETE" }
    );
    const json = await res.json();
    setDeleting(false);
    if (!res.ok || !json.ok) {
      showToast(json.error || "Failed to delete driver", "error");
      return;
    }
    setDrivers((prev) => prev.filter((d) => d.id !== deleteTarget.id));
    setDeleteTarget(null);
    showToast("Driver deleted.");
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <h1 className="font-heading text-2xl font-extrabold text-navy">
            Drivers ({drivers.length})
          </h1>
          <p className="text-sm text-muted">
            Maintain your driver roster to assign drivers to confirmed bookings.
          </p>
        </div>
        <button
          type="button"
          onClick={() => openEditor(null)}
          className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-saffron px-5 py-2 text-sm font-semibold text-white hover:bg-saffron-hover"
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
          Add Driver
        </button>
      </div>

      {drivers.length === 0 ? (
        <div className="rounded-3xl border border-border bg-surface p-10 text-center">
          <UserCheck className="mx-auto h-10 w-10 text-muted" aria-hidden="true" />
          <p className="font-heading mt-3 text-lg font-bold text-navy">
            No drivers added yet
          </p>
          <p className="mt-1 text-sm text-muted">
            Add your drivers here so you can assign them to customer bookings.
          </p>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {drivers.map((d) => (
            <div
              key={d.id}
              className="flex flex-col justify-between rounded-3xl border border-border bg-surface p-5 shadow-xs"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <h2 className="font-heading text-lg font-bold text-navy">
                    {d.name}
                  </h2>
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                      d.is_active
                        ? "bg-araku/15 text-araku"
                        : "bg-cream text-muted"
                    }`}
                  >
                    {d.is_active ? "Active" : "Inactive"}
                  </span>
                </div>
                <a
                  href={`tel:${d.phone}`}
                  className="mt-1.5 inline-flex items-center gap-1.5 text-sm font-semibold text-teal hover:underline"
                >
                  <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                  {d.phone}
                </a>
                {d.notes && (
                  <p className="mt-2 text-xs text-muted">{d.notes}</p>
                )}
              </div>

              <div className="mt-4 flex justify-end gap-2 border-t border-border pt-3">
                <button
                  type="button"
                  onClick={() => openEditor(d)}
                  className="inline-flex h-9 items-center gap-1 rounded-lg bg-navy px-3 text-xs font-semibold text-white"
                >
                  <Edit3 className="h-3.5 w-3.5" aria-hidden="true" /> Edit
                </button>
                <button
                  type="button"
                  aria-label={`Delete ${d.name}`}
                  onClick={() => setDeleteTarget(d)}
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
                {isNew ? "Add Driver" : `Edit: ${editing.name}`}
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
                  Driver Name *
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="min-h-[42px] w-full rounded-xl border border-border bg-cream/60 px-3 text-sm"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-navy">
                  Phone Number *
                </label>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="10-digit mobile"
                  className="min-h-[42px] w-full rounded-xl border border-border bg-cream/60 px-3 text-sm"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-navy">
                  Notes (Optional)
                </label>
                <textarea
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Badge, vehicle speciality, languages..."
                  className="w-full rounded-xl border border-border bg-cream/60 p-3 text-sm"
                />
              </div>
              <label className="flex items-center gap-2 text-sm font-medium">
                <input
                  type="checkbox"
                  checked={isActive}
                  onChange={(e) => setIsActive(e.target.checked)}
                  className="h-4 w-4 accent-araku"
                />
                Active driver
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
                  {saving ? "Saving..." : "Save Driver"}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Delete Driver?"
        message={`Remove driver "${deleteTarget?.name}"?`}
        loading={deleting}
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}
