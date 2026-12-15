import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { getPublishedServices } from "@/lib/data";
import { ServiceIcon } from "@/components/ServiceIcon";

export const metadata: Metadata = {
  title: "Travel Services in Visakhapatnam",
  description:
    "Explore cab and bus services by Shankar Travels: Vizag local sightseeing, Araku Valley tours, outstation trips, airport & railway transfers, wedding cars and group travel.",
};

export default async function ServicesPage() {
  const services = await getPublishedServices();

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:py-14">
      <div className="max-w-3xl">
        <span className="text-xs font-bold uppercase tracking-wider text-teal">
          Our Services
        </span>
        <h1 className="font-heading mt-1 text-3xl font-extrabold text-navy sm:text-4xl">
          Private Cab, Van & Bus Services from Madhurawada, Vizag
        </h1>
        <p className="mt-3 text-base text-muted">
          Whether you need a quick airport pickup, a fixed-price Visakhapatnam
          or Araku Valley sightseeing package, luxury wedding cars or a tourist
          bus for group travel, request a direct fare quote in minutes.
        </p>
      </div>

      <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {services.map((srv) => (
          <article
            key={srv.id}
            className="flex flex-col overflow-hidden rounded-3xl border border-border bg-surface shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
          >
            <Link
              href={`/services/${srv.slug}`}
              className="relative aspect-[16/10] w-full overflow-hidden bg-navy/5"
            >
              <Image
                src={srv.image}
                alt={srv.title}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover"
              />
              <div className="absolute left-3 top-3 flex h-10 w-10 items-center justify-center rounded-xl bg-navy/90 text-white shadow">
                <ServiceIcon name={srv.iconName} className="h-5 w-5" />
              </div>
            </Link>

            <div className="flex flex-1 flex-col p-6">
              <h2 className="font-heading text-xl font-bold text-navy">
                <Link
                  href={`/services/${srv.slug}`}
                  className="hover:text-saffron"
                >
                  {srv.title}
                </Link>
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {srv.shortDescription}
              </p>

              <ul className="mt-4 space-y-1.5 text-xs text-ink">
                {srv.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-2">
                    <CheckCircle2
                      className="mt-0.5 h-3.5 w-3.5 shrink-0 text-araku"
                      aria-hidden="true"
                    />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-auto flex items-center gap-2.5 pt-6">
                <Link
                  href="/book"
                  className="inline-flex min-h-[44px] flex-1 items-center justify-center rounded-xl bg-saffron px-4 py-2 text-sm font-semibold text-white hover:bg-saffron-hover"
                >
                  Enquire Now
                </Link>
                <Link
                  href={`/services/${srv.slug}`}
                  className="inline-flex min-h-[44px] items-center gap-1 rounded-xl border border-navy/20 px-3.5 py-2 text-sm font-semibold text-navy hover:bg-cream"
                >
                  <span>More</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
