import type { Metadata } from "next";
import { getPublishedTours } from "@/lib/data";
import { TourCard } from "@/components/TourCard";

export const metadata: Metadata = {
  title: "Vizag Local & Araku Valley Tour Packages",
  description:
    "View transparent cab package prices from Madhurawada, Visakhapatnam: Vizag local sightseeing (Dzire ₹2,400–₹3,600, Ertiga ₹3,200–₹4,200) and Araku Valley 1-Day & 2-Day tours.",
};

export default async function ToursPage() {
  const tours = await getPublishedTours();
  const vizagTours = tours.filter((t) => t.destination === "Vizag Local");
  const arakuTours = tours.filter((t) => t.destination === "Araku Valley");

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:py-14">
      <div className="max-w-3xl">
        <span className="text-xs font-bold uppercase tracking-wider text-araku">
          Fixed-Price Packages
        </span>
        <h1 className="font-heading mt-1 text-3xl font-extrabold text-navy sm:text-4xl">
          Visakhapatnam Local & Araku Valley Tour Packages
        </h1>
        <p className="mt-3 text-base text-muted">
          All tariffs below are direct package rates starting from
          Madhurawada, Visakhapatnam. Choose your package to view the full
          sightseeing list or request a custom SUV, Tempo Traveller or Bus quote.
        </p>
      </div>

      {/* Vizag Local Packages */}
      <section className="mt-10">
        <div className="mb-5 flex flex-col gap-1">
          <h2 className="font-heading text-2xl font-bold text-navy">
            Visakhapatnam Local Sightseeing Packages
          </h2>
          <p className="text-sm text-muted">
            Toll, parking and driver food extra on local city slabs.
          </p>
        </div>
        <div className="grid gap-6 md:grid-cols-2">
          {vizagTours.map((tour) => (
            <TourCard key={tour.id} tour={tour} />
          ))}
        </div>
      </section>

      {/* Araku Valley Packages */}
      <section className="mt-14">
        <div className="mb-5 flex flex-col gap-1">
          <h2 className="font-heading text-2xl font-bold text-navy">
            Araku Valley Tour Packages from Visakhapatnam
          </h2>
          <p className="text-sm text-muted">
            Toll and parking included in all Araku packages; driver food extra.
          </p>
        </div>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {arakuTours.map((tour) => (
            <TourCard key={tour.id} tour={tour} />
          ))}
        </div>
      </section>
    </div>
  );
}
