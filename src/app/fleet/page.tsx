import type { Metadata } from "next";
import { getPublishedVehicles, getVehicleCategories } from "@/lib/data";
import { FleetExplorer } from "@/components/FleetExplorer";

export const metadata: Metadata = {
  title: "Our Fleet — Cabs, SUVs, Luxury Cars, Tempo Travellers & Buses",
  description:
    "Browse Shankar Travels vehicles in Visakhapatnam: Dzire, Ertiga, Innova Crysta, Brezza, Creta, Fortuner, BMW, Audi, Thar, Force Tempo Traveller, Urbania and AC Tourist Buses.",
};

export default async function FleetPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const [{ category }, vehicles] = await Promise.all([
    searchParams,
    getPublishedVehicles(),
  ]);
  const categories = getVehicleCategories();

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:py-14">
      <div className="max-w-3xl">
        <span className="text-xs font-bold uppercase tracking-wider text-teal">
          Shankar Travels Fleet
        </span>
        <h1 className="font-heading mt-1 text-3xl font-extrabold text-navy sm:text-4xl">
          Cars, SUVs, Luxury Vehicles, Tempo Travellers & Buses
        </h1>
        <p className="mt-3 text-base text-muted">
          Select a category below to explore our vehicles available for
          Visakhapatnam local sightseeing, Araku Valley tours, airport transfers,
          weddings and group travel.
        </p>
      </div>

      <div className="mt-8">
        <FleetExplorer
          vehicles={vehicles}
          categories={categories}
          initialCategory={category}
        />
      </div>
    </div>
  );
}
