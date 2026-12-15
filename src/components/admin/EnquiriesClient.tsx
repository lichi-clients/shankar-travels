"use client";

import { useMemo, useState } from "react";
import {
  Download,
  MessageCircle,
  Phone,
  Search,
  Trash2,
  X,
} from "lucide-react";
import { useToast } from "@/components/admin/ToastProvider";
import { ConfirmDialog } from "@/components/admin/ConfirmDialog";

export interface EnquiryRow {
  id: string;
  reference_code: string;
  trip_type: string;
  tour_package: string | null;
  pickup: string;
  destination: string;
  travel_date: string;
  return_date: string | null;
  pickup_time: string | null;
  passengers: string;
  vehicle_preference: string;
  name: string;
  mobile: string;
  notes: string | null;
  status: "New" | "Contacted" | "Quoted" | "Confirmed" | "Completed" | "Cancelled";
  quoted_fare_inr: number | null;
  internal_notes: string | null;
  assigned_vehicle_id: string | null;
  assigned_driver_id: string | null;
  created_at: string;
}

interface OptionItem {
  id: string;
  name: string;
  extra?: string;
}

const STATUSES: EnquiryRow["status"][] = [
  "New",
  "Contacted",
  "Quoted",
  "Confirmed",
  "Completed",
  "Cancelled",
];

const STATUS_STYLE: Record<EnquiryRow["status"], string> = {
  New: "bg-saffron/15 text-saffron",
  Contacted: "bg-teal/15 text-teal",
  Quoted: "bg-amber-100 text-amber-800",
  Confirmed: "bg-araku/15 text-araku",
  Completed: "bg-navy/10 text-navy",
  Cancelled: "bg-red-100 text-red-700",
};

function formatCustomerWaHref(row: EnquiryRow, quotedFare: string) {
  const digits = row.mobile.replace(/\D/g, "");
  const phone = digits.length === 10 ? `91${digits}` : digits;
  const farePart = quotedFare
    ? ` Estimated fare: ₹${quotedFare}.`
    : "";
  const msg = `Namaste ${row.name}, this is Shankar Travels regarding your enquiry ${row.reference_code} (${row.pickup} to ${row.destination} on ${row.travel_date}).${farePart}`;
  return `https://wa.me/${phone}?text=${encodeURIComponent(msg)}`;
}

function formatTelHref(mobile: string) {
  const digits = mobile.replace(/\D/g, "");
  return digits.length === 10 ? `tel:+91${digits}` : `tel:+${digits}`;
}

export function EnquiriesClient({
  initialEnquiries,
  vehicles,
  drivers,
  initialStatus = "ALL",
}: {
  initialEnquiries: EnquiryRow[];
  vehicles: OptionItem[];
  drivers: OptionItem[];
  initialStatus?: string;
}) {
  const { showToast } = useToast();
  const [rows, setRows] = useState<EnquiryRow[]>(initialEnquiries);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState(
    STATUSES.includes(initialStatus as EnquiryRow["status"])
      ? initialStatus
      : "ALL"
  );
  const [dateFrom, setDateFrom] = useState("");
  const [dateTo, setDateTo] = useState("");

  const [selected, setSelected] = useState<EnquiryRow | null>(null);
  const [statusVal, setStatusVal] = useState<EnquiryRow["status"]>("New");
  const [fareVal, setFareVal] = useState("");
  const [notesVal, setNotesVal] = useState("");
  const [vehicleVal, setVehicleVal] = useState("");
  const [driverVal, setDriverVal] = useState("");
  const [saving, setSaving] = useState(false);

  const [deleteTarget, setDeleteTarget] = useState<EnquiryRow | null>(null);
  const [deleting, setDeleting] = useState(false);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return rows.filter((r) => {
      if (statusFilter !== "ALL" && r.status !== statusFilter) return false;
      if (dateFrom && r.travel_date < dateFrom) return false;
      if (dateTo && r.travel_date > dateTo) return false;
      if (!q) return true;
      return (
        r.name.toLowerCase().includes(q) ||
        r.mobile.toLowerCase().includes(q) ||
        r.reference_code.toLowerCase().includes(q) ||
        r.pickup.toLowerCase().includes(q) ||
        r.destination.toLowerCase().includes(q)
      );
    });
  }, [rows, search, statusFilter, dateFrom, dateTo]);

  const openDrawer = (row: EnquiryRow) => {
    setSelected(row);
    setStatusVal(row.status);
    setFareVal(row.quoted_fare_inr !== null ? String(row.quoted_fare_inr) : "");
    setNotesVal(row.internal_notes || "");
    setVehicleVal(row.assigned_vehicle_id || "");
    setDriverVal(row.assigned_driver_id || "");
  };

  const handleSave = async () => {
    if (!selected) return;
    setSaving(true);
    try {
      const parsedFare = fareVal.trim() ? Number(fareVal.trim()) : null;
      if (parsedFare !== null && (Number.isNaN(parsedFare) || parsedFare < 0)) {
        showToast("Enter a valid non-negative fare amount.", "error");
        setSaving(false);
        return;
      }

      const res = await fetch("/api/admin/enquiries", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: selected.id,
          status: statusVal,
          quoted_fare_inr: parsedFare,
          internal_notes: notesVal.trim() || null,
          assigned_vehicle_id: vehicleVal || null,
          assigned_driver_id: driverVal || null,
        }),
      });
      const json = await res.json();
      if (!res.ok || !json.ok) {
        showToast(json.error || "Failed to update enquiry", "error");
        return;
      }

      setRows((prev) =>
        prev.map((r) => (r.id === selected.id ? json.enquiry : r))
      );
      setSelected(json.enquiry);
      showToast("Enquiry updated successfully.");
    } catch {
      showToast("Network error saving enquiry.", "error");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      const res = await fetch(
        `/api/admin/enquiries?id=${encodeURIComponent(deleteTarget.id)}`,
        { method: "DELETE" }
      );
      const json = await res.json();
      if (!res.ok || !json.ok) {
        showToast(json.error || "Failed to delete enquiry", "error");
        return;
      }
      setRows((prev) => prev.filter((r) => r.id !== deleteTarget.id));
      if (selected?.id === deleteTarget.id) setSelected(null);
      setDeleteTarget(null);
      showToast("Enquiry deleted.");
    } catch {
      showToast("Network error deleting enquiry.", "error");
    } finally {
      setDeleting(false);
    }
  };

  const exportCsv = () => {
    const headers = [
      "Ref",
      "Status",
      "Name",
      "Mobile",
      "Trip Type",
      "Package",
      "Pickup",
      "Destination",
      "Travel Date",
      "Return Date",
      "Time",
      "Passengers",
      "Vehicle Preference",
      "Quoted Fare (INR)",
      "Internal Notes",
      "Created At",
    ];
    const esc = (v: unknown) =>
      `"${String(v ?? "").replace(/"/g, '""')}"`;
    const csvRows = [
      headers.join(","),
      ...filtered.map((r) =>
        [
          r.reference_code,
          r.status,
          r.name,
          r.mobile,
          r.trip_type,
          r.tour_package,
          r.pickup,
          r.destination,
          r.travel_date,
          r.return_date,
          r.pickup_time,
          r.passengers,
          r.vehicle_preference,
          r.quoted_fare_inr,
          r.internal_notes,
          r.created_at,
        ]
          .map(esc)
          .join(",")
      ),
    ];
    const blob = new Blob([csvRows.join("\n")], {
      type: "text/csv;charset=utf-8;",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `shankar-travels-enquiries-${new Date()
      .toISOString()
      .slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <h1 className="font-heading text-2xl font-extrabold text-navy">
            Enquiries & Bookings
          </h1>
          <p className="text-sm text-muted">
            Track status, quote fares, assign vehicles/drivers and contact
            customers directly.
          </p>
        </div>
        <button
          type="button"
          onClick={exportCsv}
          disabled={filtered.length === 0}
          className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-navy/20 bg-surface px-4 py-2 text-sm font-semibold text-navy hover:bg-cream disabled:opacity-50"
        >
          <Download className="h-4 w-4" aria-hidden="true" />
          Export CSV ({filtered.length})
        </button>
      </div>

      {/* Filters */}
      <div className="grid gap-3 rounded-2xl border border-border bg-surface p-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="relative">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted"
            aria-hidden="true"
          />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search name, mobile, ref, route..."
            className="min-h-[42px] w-full rounded-xl border border-border bg-cream/60 pl-9 pr-3 text-sm focus:border-teal focus:outline-none"
          />
        </div>

        <select
          aria-label="Filter by status"
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="min-h-[42px] w-full rounded-xl border border-border bg-cream/60 px-3 text-sm focus:border-teal focus:outline-none"
        >
          <option value="ALL">All Statuses ({rows.length})</option>
          {STATUSES.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>

        <input
          type="date"
          aria-label="Travel date from"
          value={dateFrom}
          onChange={(e) => setDateFrom(e.target.value)}
          className="min-h-[42px] w-full rounded-xl border border-border bg-cream/60 px-3 text-sm focus:border-teal focus:outline-none"
        />

        <input
          type="date"
          aria-label="Travel date to"
          value={dateTo}
          onChange={(e) => setDateTo(e.target.value)}
          className="min-h-[42px] w-full rounded-xl border border-border bg-cream/60 px-3 text-sm focus:border-teal focus:outline-none"
        />
      </div>

      {/* Empty State */}
      {filtered.length === 0 ? (
        <div className="rounded-3xl border border-border bg-surface p-10 text-center">
          <p className="font-heading text-lg font-bold text-navy">
            No enquiries yet
          </p>
          <p className="mt-1 text-sm text-muted">
            {rows.length === 0
              ? "Customer booking enquiries submitted on the website will appear here."
              : "No enquiries match your current search or filter criteria."}
          </p>
        </div>
      ) : (
        <>
          {/* Mobile Cards (< md) */}
          <div className="space-y-3 md:hidden">
            {filtered.map((row) => (
              <div
                key={row.id}
                className="rounded-2xl border border-border bg-surface p-4 shadow-xs"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs font-bold text-navy">
                    {row.reference_code}
                  </span>
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                      STATUS_STYLE[row.status]
                    }`}
                  >
                    {row.status}
                  </span>
                </div>
                <p className="mt-2 font-heading text-base font-bold text-navy">
                  {row.name} • {row.mobile}
                </p>
                <p className="mt-1 text-xs text-ink">
                  {row.pickup} → {row.destination}
                </p>
                <p className="mt-1 text-xs text-muted">
                  {row.travel_date} • {row.vehicle_preference}
                </p>
                <div className="mt-3 flex gap-2">
                  <button
                    type="button"
                    onClick={() => openDrawer(row)}
                    className="min-h-[40px] flex-1 rounded-xl bg-navy px-3 text-xs font-semibold text-white"
                  >
                    Manage
                  </button>
                  <a
                    href={formatCustomerWaHref(
                      row,
                      row.quoted_fare_inr ? String(row.quoted_fare_inr) : ""
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[40px] items-center justify-center rounded-xl bg-whatsapp px-3 text-xs font-semibold text-white"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  </a>
                  <a
                    href={formatTelHref(row.mobile)}
                    className="inline-flex min-h-[40px] items-center justify-center rounded-xl border border-border px-3 text-xs font-semibold text-navy"
                  >
                    <Phone className="h-4 w-4 text-saffron" aria-hidden="true" />
                  </a>
                </div>
              </div>
            ))}
          </div>

          {/* Desktop Table (md+) */}
          <div className="hidden overflow-x-auto rounded-3xl border border-border bg-surface md:block">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-border bg-cream/70 text-xs font-bold uppercase tracking-wider text-muted">
                <tr>
                  <th className="px-4 py-3">Ref</th>
                  <th className="px-4 py-3">Customer</th>
                  <th className="px-4 py-3">Route & Date</th>
                  <th className="px-4 py-3">Vehicle</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3">Fare</th>
                  <th className="px-4 py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/70">
                {filtered.map((row) => (
                  <tr key={row.id} className="hover:bg-cream/40">
                    <td className="px-4 py-3 font-mono text-xs font-bold text-navy">
                      {row.reference_code}
                    </td>
                    <td className="px-4 py-3">
                      <div className="font-semibold text-navy">{row.name}</div>
                      <div className="text-xs text-muted">{row.mobile}</div>
                    </td>
                    <td className="px-4 py-3">
                      <div className="text-ink">
                        {row.pickup} → {row.destination}
                      </div>
                      <div className="text-xs text-muted">
                        {row.travel_date} • {row.passengers} pax
                      </div>
                    </td>
                    <td className="px-4 py-3 text-xs text-ink">
                      {row.vehicle_preference}
                    </td>
                    <td className="px-4 py-3">
                      <span
                        className={`inline-block rounded-full px-2.5 py-1 text-xs font-bold ${
                          STATUS_STYLE[row.status]
                        }`}
                      >
                        {row.status}
                      </span>
                    </td>
                    <td className="px-4 py-3 font-semibold text-araku">
                      {row.quoted_fare_inr !== null
                        ? `₹${row.quoted_fare_inr.toLocaleString("en-IN")}`
                        : "—"}
                    </td>
                    <td className="px-4 py-3 text-right">
                      <button
                        type="button"
                        onClick={() => openDrawer(row)}
                        className="rounded-xl bg-navy px-3 py-1.5 text-xs font-semibold text-white hover:bg-navy-deep"
                      >
                        Open
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}

      {/* Detail Slide-over Drawer */}
      {selected && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Enquiry ${selected.reference_code}`}
          className="fixed inset-0 z-50 flex justify-end bg-black/45"
        >
          <div className="h-full w-full max-w-lg overflow-y-auto bg-surface p-5 shadow-2xl sm:p-7">
            <div className="flex items-start justify-between gap-3 border-b border-border pb-4">
              <div>
                <span className="font-mono text-xs font-bold text-teal">
                  {selected.reference_code}
                </span>
                <h2 className="font-heading text-xl font-extrabold text-navy">
                  {selected.name}
                </h2>
                <p className="text-sm text-muted">{selected.mobile}</p>
              </div>
              <button
                type="button"
                aria-label="Close drawer"
                onClick={() => setSelected(null)}
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-border text-navy hover:bg-cream"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            {/* One-Click Contact */}
            <div className="mt-4 grid grid-cols-2 gap-2.5">
              <a
                href={formatCustomerWaHref(selected, fareVal)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-whatsapp px-4 text-sm font-semibold text-white hover:brightness-110"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                WhatsApp Customer
              </a>
              <a
                href={formatTelHref(selected.mobile)}
                className="flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-navy/25 px-4 text-sm font-semibold text-navy hover:bg-cream"
              >
                <Phone className="h-4 w-4 text-saffron" aria-hidden="true" />
                Call Customer
              </a>
            </div>

            {/* Trip Summary */}
            <div className="mt-5 space-y-2 rounded-2xl bg-cream p-4 text-sm">
              <div>
                <span className="font-semibold text-navy">Trip Type:</span>{" "}
                {selected.trip_type}
                {selected.tour_package ? ` (${selected.tour_package})` : ""}
              </div>
              <div>
                <span className="font-semibold text-navy">Route:</span>{" "}
                {selected.pickup} → {selected.destination}
              </div>
              <div>
                <span className="font-semibold text-navy">Date / Time:</span>{" "}
                {selected.travel_date}
                {selected.return_date ? ` to ${selected.return_date}` : ""}
                {selected.pickup_time ? ` at ${selected.pickup_time}` : ""}
              </div>
              <div>
                <span className="font-semibold text-navy">Passengers:</span>{" "}
                {selected.passengers} •{" "}
                <span className="font-semibold text-navy">Requested:</span>{" "}
                {selected.vehicle_preference}
              </div>
              {selected.notes && (
                <div>
                  <span className="font-semibold text-navy">Customer Notes:</span>{" "}
                  {selected.notes}
                </div>
              )}
            </div>

            {/* Editable Admin Fields */}
            <div className="mt-5 space-y-4">
              <div>
                <label className="mb-1 block text-xs font-semibold text-navy">
                  Booking Status
                </label>
                <select
                  value={statusVal}
                  onChange={(e) =>
                    setStatusVal(e.target.value as EnquiryRow["status"])
                  }
                  className="min-h-[44px] w-full rounded-xl border border-border bg-cream/60 px-3 text-sm"
                >
                  {STATUSES.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-navy">
                  Quoted Fare (INR ₹)
                </label>
                <input
                  type="number"
                  min={0}
                  value={fareVal}
                  onChange={(e) => setFareVal(e.target.value)}
                  placeholder="e.g. 8500"
                  className="min-h-[44px] w-full rounded-xl border border-border bg-cream/60 px-3 text-sm"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-navy">
                  Assign Vehicle
                </label>
                <select
                  value={vehicleVal}
                  onChange={(e) => setVehicleVal(e.target.value)}
                  className="min-h-[44px] w-full rounded-xl border border-border bg-cream/60 px-3 text-sm"
                >
                  <option value="">Unassigned</option>
                  {vehicles.map((v) => (
                    <option key={v.id} value={v.id}>
                      {v.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-navy">
                  Assign Driver
                </label>
                <select
                  value={driverVal}
                  onChange={(e) => setDriverVal(e.target.value)}
                  className="min-h-[44px] w-full rounded-xl border border-border bg-cream/60 px-3 text-sm"
                >
                  <option value="">Unassigned</option>
                  {drivers.map((d) => (
                    <option key={d.id} value={d.id}>
                      {d.name} {d.extra ? `(${d.extra})` : ""}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-navy">
                  Internal Notes
                </label>
                <textarea
                  rows={3}
                  value={notesVal}
                  onChange={(e) => setNotesVal(e.target.value)}
                  placeholder="Advance received, pickup landmarks, driver instructions..."
                  className="w-full rounded-xl border border-border bg-cream/60 p-3 text-sm"
                />
              </div>

              <div className="flex items-center justify-between gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setDeleteTarget(selected)}
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-red-200 px-4 text-xs font-semibold text-red-700 hover:bg-red-50"
                >
                  <Trash2 className="h-4 w-4" aria-hidden="true" />
                  Delete
                </button>
                <button
                  type="button"
                  disabled={saving}
                  onClick={handleSave}
                  className="min-h-[44px] flex-1 rounded-xl bg-saffron px-5 py-2.5 text-sm font-semibold text-white hover:bg-saffron-hover disabled:opacity-60"
                >
                  {saving ? "Saving..." : "Save Changes"}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Delete Enquiry?"
        message={`Remove enquiry ${deleteTarget?.reference_code} (${deleteTarget?.name}) permanently?`}
        loading={deleting}
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}
