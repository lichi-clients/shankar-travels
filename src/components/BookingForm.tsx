"use client";

import { useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { CheckCircle2, MessageCircle, Phone, Send } from "lucide-react";
import type { SiteSettings, TourPackage, Vehicle } from "@/types/travel";
import { buildEnquiryWhatsAppMessage, buildWhatsAppUrl } from "@/lib/whatsapp";

const bookingSchema = z.object({
  tripType: z.enum([
    "Local Sightseeing",
    "Araku Package",
    "One Way",
    "Round Trip",
    "Airport / Railway Transfer",
  ]),
  tourPackage: z.string().optional(),
  pickup: z.string().trim().min(2, "Enter pickup address or landmark"),
  destination: z.string().trim().min(2, "Enter drop or destination"),
  travelDate: z.string().min(1, "Select travel date"),
  returnDate: z.string().optional(),
  pickupTime: z.string().optional(),
  passengers: z.string().trim().min(1, "Enter passenger count"),
  vehiclePreference: z.string().min(1, "Select a vehicle preference"),
  name: z.string().trim().min(2, "Enter your full name"),
  mobile: z
    .string()
    .trim()
    .transform((v) => v.replace(/[\s-]/g, ""))
    .refine(
      (v) => /^(\+91)?[6-9]\d{9}$/.test(v),
      "Enter a valid 10-digit Indian mobile number"
    ),
  notes: z.string().max(500).optional(),
  website: z.string().optional(),
});

type BookingFormValues = z.infer<typeof bookingSchema>;

export function BookingForm({
  vehicles,
  tours,
  settings,
  initialVehicleSlug,
  initialTourSlug,
}: {
  vehicles: Vehicle[];
  tours: TourPackage[];
  settings: SiteSettings;
  initialVehicleSlug?: string;
  initialTourSlug?: string;
}) {
  const matchedTour = initialTourSlug
    ? tours.find((t) => t.slug === initialTourSlug)
    : undefined;
  const matchedVehicle = initialVehicleSlug
    ? vehicles.find((v) => v.slug === initialVehicleSlug)
    : matchedTour
    ? vehicles.find((v) => v.slug === matchedTour.vehicleSlug)
    : undefined;

  const today = new Date().toISOString().split("T")[0];

  const [submitted, setSubmitted] = useState<{
    id: string;
    values: BookingFormValues;
  } | null>(null);
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    control,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<BookingFormValues>({
    resolver: zodResolver(bookingSchema),
    defaultValues: {
      tripType: matchedTour
        ? matchedTour.destination === "Araku Valley"
          ? "Araku Package"
          : "Local Sightseeing"
        : "Local Sightseeing",
      tourPackage: matchedTour?.title || "",
      pickup: "Madhurawada, Visakhapatnam",
      destination: matchedTour
        ? matchedTour.destination === "Araku Valley"
          ? "Araku Valley"
          : "Visakhapatnam Local Sightseeing"
        : "",
      travelDate: today,
      returnDate: "",
      pickupTime: "07:00",
      passengers: "4",
      vehiclePreference: matchedVehicle?.name || "Not sure, suggest one",
      name: "",
      mobile: "",
      notes: "",
      website: "",
    },
  });

  const tripType = useWatch({ control, name: "tripType" });
  const showReturnDate =
    tripType === "Round Trip" || tripType === "Araku Package";

  const onSubmit = async (values: BookingFormValues) => {
    setServerError(null);
    try {
      const res = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const json = await res.json();
      if (!res.ok || !json.ok) {
        setServerError(json.error || "Could not submit your enquiry.");
        return;
      }
      setSubmitted({ id: json.enquiryId, values });
    } catch {
      setServerError(
        "Network error submitting form. Please call or WhatsApp us directly."
      );
    }
  };

  if (submitted) {
    const waUrl = buildWhatsAppUrl(
      settings.whatsappNumber,
      buildEnquiryWhatsAppMessage(submitted.values)
    );
    return (
      <div className="rounded-3xl border border-araku/30 bg-surface p-6 shadow-md sm:p-10">
        <div className="mx-auto max-w-xl text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-araku/15 text-araku">
            <CheckCircle2 className="h-8 w-8" aria-hidden="true" />
          </div>
          <h2 className="font-heading mt-4 text-2xl font-bold text-navy">
            Booking Enquiry Saved!
          </h2>
          <p className="mt-2 text-sm text-muted">
            Reference ID:{" "}
            <span className="font-semibold text-navy">{submitted.id}</span>.
            Shankar will review your trip details and call back with a fare
            confirmation. For immediate confirmation, send the pre-filled
            message on WhatsApp now:
          </p>

          <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-whatsapp px-6 py-3 text-sm font-semibold text-white shadow-sm hover:brightness-110"
            >
              <MessageCircle className="h-5 w-5" aria-hidden="true" />
              Send on WhatsApp
            </a>
            <a
              href={settings.phoneHref}
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-navy/25 px-5 py-3 text-sm font-semibold text-navy hover:bg-cream"
            >
              <Phone className="h-4 w-4 text-saffron" aria-hidden="true" />
              Call {settings.phoneDisplay}
            </a>
          </div>

          <button
            type="button"
            onClick={() => {
              setSubmitted(null);
              reset();
            }}
            className="mt-5 text-xs font-semibold text-teal underline"
          >
            Submit another enquiry
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="rounded-3xl border border-border bg-surface p-6 shadow-md sm:p-8"
    >
      <h2 className="font-heading text-xl font-bold text-navy sm:text-2xl">
        Trip & Contact Details
      </h2>
      <p className="mt-1 text-sm text-muted">
        Share your travel plan — no advance payment is charged on this website.
      </p>

      {/* Honeypot */}
      <input
        type="text"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="hidden"
        {...register("website")}
      />

      <div className="mt-6 grid gap-4 sm:grid-cols-2 [&>div]:min-w-0">
        <div>
          <label
            htmlFor="bk-tripType"
            className="mb-1.5 block text-xs font-semibold text-navy"
          >
            Trip Type *
          </label>
          <select
            id="bk-tripType"
            className="min-h-[46px] w-full rounded-xl border border-border bg-cream/60 px-3.5 text-sm text-ink focus:border-teal focus:outline-none"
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
            htmlFor="bk-tour"
            className="mb-1.5 block text-xs font-semibold text-navy"
          >
            Package (Optional)
          </label>
          <select
            id="bk-tour"
            className="min-h-[46px] w-full rounded-xl border border-border bg-cream/60 px-3.5 text-sm text-ink focus:border-teal focus:outline-none"
            {...register("tourPackage")}
          >
            <option value="">Custom trip (no fixed package)</option>
            {tours.map((t) => (
              <option key={t.id} value={t.title}>
                {t.title}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="bk-pickup"
            className="mb-1.5 block text-xs font-semibold text-navy"
          >
            Pickup Location *
          </label>
          <input
            id="bk-pickup"
            type="text"
            placeholder="e.g. Madhurawada, Visakhapatnam"
            className="min-h-[46px] w-full rounded-xl border border-border bg-cream/60 px-3.5 text-sm text-ink focus:border-teal focus:outline-none"
            {...register("pickup")}
          />
          {errors.pickup && (
            <p className="mt-1 text-xs text-red-600">{errors.pickup.message}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="bk-destination"
            className="mb-1.5 block text-xs font-semibold text-navy"
          >
            Drop / Destination *
          </label>
          <input
            id="bk-destination"
            type="text"
            placeholder="e.g. Araku Valley / Vizag Airport"
            className="min-h-[46px] w-full rounded-xl border border-border bg-cream/60 px-3.5 text-sm text-ink focus:border-teal focus:outline-none"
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
            htmlFor="bk-date"
            className="mb-1.5 block text-xs font-semibold text-navy"
          >
            Travel Date *
          </label>
          <input
            id="bk-date"
            type="date"
            min={today}
            className="min-h-[46px] w-full rounded-xl border border-border bg-cream/60 px-3.5 text-sm text-ink focus:border-teal focus:outline-none"
            {...register("travelDate")}
          />
          {errors.travelDate && (
            <p className="mt-1 text-xs text-red-600">
              {errors.travelDate.message}
            </p>
          )}
        </div>

        {showReturnDate ? (
          <div>
            <label
              htmlFor="bk-returnDate"
              className="mb-1.5 block text-xs font-semibold text-navy"
            >
              Return Date (if multi-day)
            </label>
            <input
              id="bk-returnDate"
              type="date"
              min={today}
              className="min-h-[46px] w-full rounded-xl border border-border bg-cream/60 px-3.5 text-sm text-ink focus:border-teal focus:outline-none"
              {...register("returnDate")}
            />
          </div>
        ) : (
          <div>
            <label
              htmlFor="bk-time"
              className="mb-1.5 block text-xs font-semibold text-navy"
            >
              Preferred Pickup Time
            </label>
            <input
              id="bk-time"
              type="time"
              className="min-h-[46px] w-full rounded-xl border border-border bg-cream/60 px-3.5 text-sm text-ink focus:border-teal focus:outline-none"
              {...register("pickupTime")}
            />
          </div>
        )}

        {showReturnDate && (
          <div>
            <label
              htmlFor="bk-time-multi"
              className="mb-1.5 block text-xs font-semibold text-navy"
            >
              Preferred Pickup Time
            </label>
            <input
              id="bk-time-multi"
              type="time"
              className="min-h-[46px] w-full rounded-xl border border-border bg-cream/60 px-3.5 text-sm text-ink focus:border-teal focus:outline-none"
              {...register("pickupTime")}
            />
          </div>
        )}

        <div>
          <label
            htmlFor="bk-passengers"
            className="mb-1.5 block text-xs font-semibold text-navy"
          >
            Number of Passengers *
          </label>
          <input
            id="bk-passengers"
            type="text"
            placeholder="e.g. 4 adults, 2 kids"
            className="min-h-[46px] w-full rounded-xl border border-border bg-cream/60 px-3.5 text-sm text-ink focus:border-teal focus:outline-none"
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
            htmlFor="bk-vehicle"
            className="mb-1.5 block text-xs font-semibold text-navy"
          >
            Vehicle Preference *
          </label>
          <select
            id="bk-vehicle"
            className="min-h-[46px] w-full rounded-xl border border-border bg-cream/60 px-3.5 text-sm text-ink focus:border-teal focus:outline-none"
            {...register("vehiclePreference")}
          >
            <option value="Not sure, suggest one">Not sure, suggest one</option>
            {vehicles.map((v) => (
              <option key={v.id} value={v.name}>
                {v.name} ({v.categoryLabel})
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="bk-name"
            className="mb-1.5 block text-xs font-semibold text-navy"
          >
            Your Full Name *
          </label>
          <input
            id="bk-name"
            type="text"
            placeholder="Enter your name"
            className="min-h-[46px] w-full rounded-xl border border-border bg-cream/60 px-3.5 text-sm text-ink focus:border-teal focus:outline-none"
            {...register("name")}
          />
          {errors.name && (
            <p className="mt-1 text-xs text-red-600">{errors.name.message}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="bk-mobile"
            className="mb-1.5 block text-xs font-semibold text-navy"
          >
            Mobile / WhatsApp Number *
          </label>
          <input
            id="bk-mobile"
            type="tel"
            inputMode="numeric"
            placeholder="10-digit Indian mobile"
            className="min-h-[46px] w-full rounded-xl border border-border bg-cream/60 px-3.5 text-sm text-ink focus:border-teal focus:outline-none"
            {...register("mobile")}
          />
          {errors.mobile && (
            <p className="mt-1 text-xs text-red-600">{errors.mobile.message}</p>
          )}
        </div>

        <div className="sm:col-span-2">
          <label
            htmlFor="bk-notes"
            className="mb-1.5 block text-xs font-semibold text-navy"
          >
            Additional Notes (Optional)
          </label>
          <textarea
            id="bk-notes"
            rows={3}
            placeholder="Flight/train number, luggage details, wedding timing, or custom stops..."
            className="w-full rounded-xl border border-border bg-cream/60 p-3.5 text-sm text-ink focus:border-teal focus:outline-none"
            {...register("notes")}
          />
        </div>
      </div>

      {serverError && (
        <p className="mt-4 rounded-xl bg-red-50 px-4 py-2.5 text-sm font-medium text-red-700">
          {serverError}
        </p>
      )}

      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-muted">
          By submitting, you agree to be contacted by Shankar Travels on phone
          or WhatsApp regarding your trip quote.
        </p>
        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex min-h-[48px] shrink-0 items-center justify-center gap-2 rounded-xl bg-saffron px-7 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-saffron-hover disabled:opacity-60"
        >
          <Send className="h-4 w-4" aria-hidden="true" />
          <span>{isSubmitting ? "Submitting..." : "Submit Booking Enquiry"}</span>
        </button>
      </div>
    </form>
  );
}
