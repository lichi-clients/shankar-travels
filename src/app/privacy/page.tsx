import type { Metadata } from "next";
import { getSiteSettings } from "@/lib/data";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How Shankar Travels collects and uses customer enquiry details for cab and bus bookings.",
};

export default async function PrivacyPage() {
  const settings = await getSiteSettings();
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:py-16">
      <h1 className="font-heading text-3xl font-extrabold text-navy">
        Privacy Policy
      </h1>
      <div className="mt-6 space-y-4 text-sm leading-relaxed text-ink/90">
        <p>
          {settings.businessName} (&ldquo;we&rdquo;, &ldquo;our&rdquo;)
          collects only the contact and trip information you submit through our
          booking enquiry forms (such as your name, mobile number, pickup
          location, destination, travel date, passenger count and vehicle
          preference).
        </p>
        <p>
          We use these details solely to check vehicle availability, share a
          fare quotation, and coordinate your trip over phone call or WhatsApp.
          We do not sell or rent customer contact details to third parties.
        </p>
        <p>
          To update or request deletion of an enquiry record, please contact{" "}
          {settings.contactPerson} at{" "}
          <a
            href={settings.phoneHref}
            className="font-semibold text-navy underline"
          >
            {settings.phoneDisplay}
          </a>
          .
        </p>
      </div>
    </div>
  );
}
