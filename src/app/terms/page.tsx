import type { Metadata } from "next";
import { getSiteSettings } from "@/lib/data";

export const metadata: Metadata = {
  title: "Terms of Service",
  description:
    "Booking enquiry and package terms for Shankar Travels, Visakhapatnam.",
};

export default async function TermsPage() {
  const settings = await getSiteSettings();
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:py-16">
      <h1 className="font-heading text-3xl font-extrabold text-navy">
        Terms of Service
      </h1>
      <div className="mt-6 space-y-4 text-sm leading-relaxed text-ink/90">
        <p>
          Submitting a quote or booking enquiry on this website does not create
          an instant automated booking or charge any online payment. All trips
          are confirmed manually by {settings.contactPerson} via phone call or
          WhatsApp after confirming vehicle availability and final fare.
        </p>
        <p>
          Package rates displayed for Visakhapatnam local sightseeing apply
          within the stated hour and kilometre limits; toll, parking and driver
          food are extra unless explicitly marked as included (such as toll and
          parking on Araku Valley packages).
        </p>
        <p>
          For questions, call{" "}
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
