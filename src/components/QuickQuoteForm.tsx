"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { CheckCircle2, MessageCircle, Phone, Send } from "lucide-react";
import type { SiteSettings, Vehicle } from "@/types/travel";
import { buildEnquiryWhatsAppMessage, buildWhatsAppUrl } from "@/lib/whatsapp";

const quickSchema = z.object({
  tripType: z.string().min(1, "Select trip type"),
  pickup: z.string().trim().min(2, "Enter pickup point"),
  destination: z.string().trim().min(2, "Enter destination"),
  travelDate: z.string().min(1, "Select date"),
  passengers: z.string().trim().min(1, "Enter passengers"),
  vehiclePreference: z.string().min(1, "Select vehicle"),
  name: z.string().trim().min(2, "Enter your name"),
  mobile: z
    .string()
    .trim()
    .transform((v) => v.replace(/[\s-]/g, ""))
    .refine(
      (v) => /^(\+91)?[6-9]\d{9}$/.test(v),
      "Enter a valid 10-digit Indian mobile"
    ),
  website: z.string().optional(),
});

type QuickFormValues = z.infer<typeof quickSchema>;

export function QuickQuoteForm({
  vehicles,
  settings,
}: {
  vehicles: Vehicle[];
  settings: SiteSettings;
}) {
  const [submittedData, setSubmittedData] = useState<{
    id: string;
    values: QuickFormValues;
  } | null>(null);
  const [serverError, setServerError] = useState<string | null>(null);

  const today = new Date().toISOString().split("T")[0];

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<QuickFormValues>({
    resolver: zodResolver(quickSchema),
    defaultValues: {
      tripType: "Local Sightseeing",
      pickup: "Madhurawada, Visakhapatnam",
      destination: "",
      travelDate: today,
      passengers: "4",
      vehiclePreference: "Not sure, suggest one",
      name: "",
      mobile: "",
      website: "",
    },
  });

  const onSubmit = async (values: QuickFormValues) => {
    setServerError(null);
    try {
      const res = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const json = await res.json();
      if (!res.ok || !json.ok) {
        setServerError(json.error || "Unable to submit enquiry.");
        return;
      }
      setSubmittedData({ id: json.enquiryId, values });
    } catch {
      setServerError("Network error. Please call or WhatsApp us directly.");
    }
  };

  if (submittedData) {
    const waUrl = buildWhatsAppUrl(
      settings.whatsappNumber,
      buildEnquiryWhatsAppMessage(submittedData.values)
    );
    return (
      <div className="rounded-3xl border border-araku/30 bg-surface p-6 shadow-xl sm:p-8">
        <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-3">
            <CheckCircle2
              className="mt-0.5 h-7 w-7 shrink-0 text-araku"
              aria-hidden="true"
            />
            <div>
              <h3 className="font-heading text-xl font-bold text-navy">
                Quote Request Received ({submittedData.id})
              </h3>
              <p className="mt-1 text-sm text-muted">
                Thank you, {submittedData.values.name}. Send your trip details on
                WhatsApp right now for the fastest fare confirmation.
              </p>
            </div>
          </div>
          <div className="flex flex-wrap gap-2.5">
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-whatsapp px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:brightness-110"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              Send on WhatsApp
            </a>
            <a
              href={settings.phoneHref}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-navy/25 px-4 py-2.5 text-sm font-semibold text-navy hover:bg-cream"
            >
              <Phone className="h-4 w-4 text-saffron" aria-hidden="true" />
              Call Now
            </a>
            <button
              type="button"
              onClick={() => {
                setSubmittedData(null);
                reset();
              }}
              className="inline-flex min-h-[44px] items-center rounded-xl px-3 py-2 text-sm font-medium text-muted hover:text-navy"
            >
              New Quote
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="rounded-3xl border border-border bg-surface p-5 shadow-xl sm:p-7"
    >
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <div>
          <h2 className="font-heading text-lg font-bold text-navy sm:text-xl">
            Get a Quick Cab / Bus Quote
          </h2>
          <p className="text-xs text-muted sm:text-sm">
            No online payment required — Shankar will call or WhatsApp you with
            the fare.
          </p>
        </div>
        <span className="rounded-full bg-cream px-3 py-1 text-xs font-semibold text-araku">
          Madhurawada & All Vizag
        </span>
      </div>

      {/* Honeypot */}
      <input
        type="text"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="hidden"
        {...register("website")}
      />

      <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-4 [&>div]:min-w-0">
        <div>
          <label
            htmlFor="qq-tripType"
            className="mb-1 block text-xs font-semibold text-navy"
          >
            Trip Type
          </label>
          <select
            id="qq-tripType"
            className="min-h-[44px] w-full rounded-xl border border-border bg-cream/60 px-3 text-sm text-ink focus:border-teal focus:outline-none"
            {...register("tripType")}
          >
            <option value="Local Sightseeing">Local Sightseeing</option>
            <option value="Araku Package">Araku Package</option>
            <option value="One Way">One Way</option>
            <option value="Round Trip">Round Trip</option>
            <option value="Airport / Railway Transfer">
              Airport / Railway Transfer
            </option>
          </select>
        </div>

        <div>
          <label
            htmlFor="qq-pickup"
            className="mb-1 block text-xs font-semibold text-navy"
          >
            Pickup Location
          </label>
          <input
            id="qq-pickup"
            type="text"
            placeholder="e.g. Madhurawada / Vizag Airport"
            className="min-h-[44px] w-full rounded-xl border border-border bg-cream/60 px-3 text-sm text-ink focus:border-teal focus:outline-none"
            {...register("pickup")}
          />
          {errors.pickup && (
            <p className="mt-1 text-xs text-red-600">{errors.pickup.message}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="qq-destination"
            className="mb-1 block text-xs font-semibold text-navy"
          >
            Destination
          </label>
          <input
            id="qq-destination"
            type="text"
            placeholder="e.g. Araku Valley / RK Beach"
            className="min-h-[44px] w-full rounded-xl border border-border bg-cream/60 px-3 text-sm text-ink focus:border-teal focus:outline-none"
            {...register("destination")}
          />
          {errors.destination && (
            <p className="mt-1 text-xs text-red-600">
              {errors.destination.message}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="qq-date"
            className="mb-1 block text-xs font-semibold text-navy"
          >
            Travel Date
          </label>
          <input
            id="qq-date"
            type="date"
            min={today}
            className="min-h-[44px] w-full rounded-xl border border-border bg-cream/60 px-3 text-sm text-ink focus:border-teal focus:outline-none"
            {...register("travelDate")}
          />
          {errors.travelDate && (
            <p className="mt-1 text-xs text-red-600">
              {errors.travelDate.message}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="qq-passengers"
            className="mb-1 block text-xs font-semibold text-navy"
          >
            Passengers
          </label>
          <input
            id="qq-passengers"
            type="text"
            placeholder="e.g. 4 or 15"
            className="min-h-[44px] w-full rounded-xl border border-border bg-cream/60 px-3 text-sm text-ink focus:border-teal focus:outline-none"
            {...register("passengers")}
          />
          {errors.passengers && (
            <p className="mt-1 text-xs text-red-600">
              {errors.passengers.message}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="qq-vehicle"
            className="mb-1 block text-xs font-semibold text-navy"
          >
            Vehicle Preference
          </label>
          <select
            id="qq-vehicle"
            className="min-h-[44px] w-full rounded-xl border border-border bg-cream/60 px-3 text-sm text-ink focus:border-teal focus:outline-none"
            {...register("vehiclePreference")}
          >
            <option value="Not sure, suggest one">Not sure, suggest one</option>
            {vehicles.map((v) => (
              <option key={v.id} value={v.name}>
                {v.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="qq-name"
            className="mb-1 block text-xs font-semibold text-navy"
          >
            Your Name
          </label>
          <input
            id="qq-name"
            type="text"
            placeholder="Full name"
            className="min-h-[44px] w-full rounded-xl border border-border bg-cream/60 px-3 text-sm text-ink focus:border-teal focus:outline-none"
            {...register("name")}
          />
          {errors.name && (
            <p className="mt-1 text-xs text-red-600">{errors.name.message}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="qq-mobile"
            className="mb-1 block text-xs font-semibold text-navy"
          >
            Mobile Number
          </label>
          <input
            id="qq-mobile"
            type="tel"
            inputMode="numeric"
            placeholder="10-digit mobile"
            className="min-h-[44px] w-full rounded-xl border border-border bg-cream/60 px-3 text-sm text-ink focus:border-teal focus:outline-none"
            {...register("mobile")}
          />
          {errors.mobile && (
            <p className="mt-1 text-xs text-red-600">{errors.mobile.message}</p>
          )}
        </div>
      </div>

      {serverError && (
        <p className="mt-3 rounded-xl bg-red-50 px-3 py-2 text-xs font-medium text-red-700">
          {serverError}
        </p>
      )}

      <div className="mt-4 flex flex-col items-stretch justify-between gap-3 sm:flex-row sm:items-center">
        <p className="text-xs text-muted">
          Prefer talking directly? Call{" "}
          <a
            href={settings.phoneHref}
            className="font-semibold text-navy underline"
          >
            {settings.phoneDisplay}
          </a>
        </p>
        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl bg-saffron px-6 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-saffron-hover disabled:opacity-60"
        >
          <Send className="h-4 w-4" aria-hidden="true" />
          <span>{isSubmitting ? "Sending..." : "Get Fare Quote"}</span>
        </button>
      </div>
    </form>
  );
}
