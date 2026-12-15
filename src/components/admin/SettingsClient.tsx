"use client";

import { useState } from "react";
import { Save } from "lucide-react";
import { useToast } from "@/components/admin/ToastProvider";

export interface SettingsRow {
  business_name: string;
  contact_person: string;
  phone_display: string;
  phone_href: string;
  whatsapp_number: string;
  address: string;
  city_state: string;
  map_url: string;
  map_embed_url: string;
  working_hours: string | null;
  hero_headline: string;
  hero_subheadline: string;
  top_bar_text: string;
  social_facebook: string | null;
  social_instagram: string | null;
}

export function SettingsClient({
  initialSettings,
}: {
  initialSettings: SettingsRow;
}) {
  const { showToast } = useToast();
  const [form, setForm] = useState<SettingsRow>(initialSettings);
  const [saving, setSaving] = useState(false);

  const update = (key: keyof SettingsRow, value: string) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.business_name.trim() || !form.phone_display.trim() || !form.hero_headline.trim()) {
      showToast("Business name, phone and hero headline are required.", "error");
      return;
    }

    setSaving(true);
    try {
      const res = await fetch("/api/admin/settings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const json = await res.json();
      if (!res.ok || !json.ok) {
        showToast(json.error || "Failed to save settings", "error");
        return;
      }
      setForm(json.settings);
      showToast("Site settings saved and public site refreshed.");
    } catch {
      showToast("Network error saving settings.", "error");
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={handleSave} className="max-w-4xl space-y-6">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <h1 className="font-heading text-2xl font-extrabold text-navy">
            Site Settings
          </h1>
          <p className="text-sm text-muted">
            Changes here update phone numbers, WhatsApp, address, map link and
            homepage hero text dynamically.
          </p>
        </div>
        <button
          type="submit"
          disabled={saving}
          className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-saffron px-6 py-2 text-sm font-semibold text-white hover:bg-saffron-hover disabled:opacity-60"
        >
          <Save className="h-4 w-4" aria-hidden="true" />
          <span>{saving ? "Saving..." : "Save Settings"}</span>
        </button>
      </div>

      {/* Business & Contact */}
      <section className="rounded-3xl border border-border bg-surface p-5 sm:p-6 space-y-4">
        <h2 className="font-heading text-lg font-bold text-navy">
          Business & Contact Information
        </h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1 block text-xs font-semibold text-navy">
              Business Name
            </label>
            <input
              type="text"
              value={form.business_name}
              onChange={(e) => update("business_name", e.target.value)}
              className="min-h-[42px] w-full rounded-xl border border-border bg-cream/60 px-3 text-sm"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-semibold text-navy">
              Contact Person
            </label>
            <input
              type="text"
              value={form.contact_person}
              onChange={(e) => update("contact_person", e.target.value)}
              className="min-h-[42px] w-full rounded-xl border border-border bg-cream/60 px-3 text-sm"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-semibold text-navy">
              Display Phone
            </label>
            <input
              type="text"
              value={form.phone_display}
              onChange={(e) => update("phone_display", e.target.value)}
              className="min-h-[42px] w-full rounded-xl border border-border bg-cream/60 px-3 text-sm"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-semibold text-navy">
              Phone Link (tel:...)
            </label>
            <input
              type="text"
              value={form.phone_href}
              onChange={(e) => update("phone_href", e.target.value)}
              className="min-h-[42px] w-full rounded-xl border border-border bg-cream/60 px-3 text-sm font-mono"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-semibold text-navy">
              WhatsApp Number (digits with country code, e.g. 916303617751)
            </label>
            <input
              type="text"
              value={form.whatsapp_number}
              onChange={(e) => update("whatsapp_number", e.target.value)}
              className="min-h-[42px] w-full rounded-xl border border-border bg-cream/60 px-3 text-sm font-mono"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-semibold text-navy">
              Working Hours (Optional)
            </label>
            <input
              type="text"
              value={form.working_hours || ""}
              onChange={(e) => update("working_hours", e.target.value)}
              placeholder="e.g. Open Daily 6:00 AM – 10:00 PM"
              className="min-h-[42px] w-full rounded-xl border border-border bg-cream/60 px-3 text-sm"
            />
          </div>
        </div>

        <div>
          <label className="mb-1 block text-xs font-semibold text-navy">
            Full Address
          </label>
          <textarea
            rows={2}
            value={form.address}
            onChange={(e) => update("address", e.target.value)}
            className="w-full rounded-xl border border-border bg-cream/60 p-3 text-sm"
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1 block text-xs font-semibold text-navy">
              Google Maps Link
            </label>
            <input
              type="url"
              value={form.map_url}
              onChange={(e) => update("map_url", e.target.value)}
              className="min-h-[42px] w-full rounded-xl border border-border bg-cream/60 px-3 text-xs font-mono"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-semibold text-navy">
              Google Maps Embed URL
            </label>
            <input
              type="url"
              value={form.map_embed_url}
              onChange={(e) => update("map_embed_url", e.target.value)}
              className="min-h-[42px] w-full rounded-xl border border-border bg-cream/60 px-3 text-xs font-mono"
            />
          </div>
        </div>
      </section>

      {/* Homepage & Social */}
      <section className="rounded-3xl border border-border bg-surface p-5 sm:p-6 space-y-4">
        <h2 className="font-heading text-lg font-bold text-navy">
          Homepage Text & Social Links
        </h2>
        <div>
          <label className="mb-1 block text-xs font-semibold text-navy">
            Top Bar Text
          </label>
          <input
            type="text"
            value={form.top_bar_text}
            onChange={(e) => update("top_bar_text", e.target.value)}
            className="min-h-[42px] w-full rounded-xl border border-border bg-cream/60 px-3 text-sm"
          />
        </div>
        <div>
          <label className="mb-1 block text-xs font-semibold text-navy">
            Hero Headline
          </label>
          <input
            type="text"
            value={form.hero_headline}
            onChange={(e) => update("hero_headline", e.target.value)}
            className="min-h-[42px] w-full rounded-xl border border-border bg-cream/60 px-3 text-sm"
          />
        </div>
        <div>
          <label className="mb-1 block text-xs font-semibold text-navy">
            Hero Subheadline
          </label>
          <textarea
            rows={3}
            value={form.hero_subheadline}
            onChange={(e) => update("hero_subheadline", e.target.value)}
            className="w-full rounded-xl border border-border bg-cream/60 p-3 text-sm"
          />
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1 block text-xs font-semibold text-navy">
              Facebook URL (Optional)
            </label>
            <input
              type="url"
              value={form.social_facebook || ""}
              onChange={(e) => update("social_facebook", e.target.value)}
              className="min-h-[42px] w-full rounded-xl border border-border bg-cream/60 px-3 text-xs"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-semibold text-navy">
              Instagram URL (Optional)
            </label>
            <input
              type="url"
              value={form.social_instagram || ""}
              onChange={(e) => update("social_instagram", e.target.value)}
              className="min-h-[42px] w-full rounded-xl border border-border bg-cream/60 px-3 text-xs"
            />
          </div>
        </div>
      </section>
    </form>
  );
}
