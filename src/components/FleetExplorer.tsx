"use client";

import { useState } from "react";
import type { Vehicle, VehicleCategoryInfo, VehicleCategorySlug } from "@/types/travel";
import { VehicleCard } from "@/components/VehicleCard";

export function FleetExplorer({
  vehicles,
  categories,
  initialCategory = "all",
}: {
  vehicles: Vehicle[];
  categories: VehicleCategoryInfo[];
  initialCategory?: string;
}) {
  const validInitial = categories.some((c) => c.slug === initialCategory)
    ? (initialCategory as VehicleCategorySlug)
    : "all";

  const [activeCategory, setActiveCategory] = useState<
    "all" | VehicleCategorySlug
  >(validInitial);

  const filtered =
    activeCategory === "all"
      ? vehicles
      : vehicles.filter((v) => v.category === activeCategory);

  return (
    <div>
      {/* 5 Category Filter Chips */}
      <div
        role="tablist"
        aria-label="Filter vehicles by category"
        className="flex flex-wrap gap-2"
      >
        <button
          type="button"
          role="tab"
          aria-selected={activeCategory === "all"}
          onClick={() => setActiveCategory("all")}
          className={`min-h-[44px] rounded-full px-5 py-2 text-sm font-semibold transition ${
            activeCategory === "all"
              ? "bg-navy text-white shadow-sm"
              : "border border-border bg-surface text-ink hover:bg-cream"
          }`}
        >
          All Vehicles ({vehicles.length})
        </button>

        {categories.map((cat) => {
          const count = vehicles.filter((v) => v.category === cat.slug).length;
          const active = activeCategory === cat.slug;
          return (
            <button
              key={cat.slug}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setActiveCategory(cat.slug)}
              className={`min-h-[44px] rounded-full px-5 py-2 text-sm font-semibold transition ${
                active
                  ? "bg-navy text-white shadow-sm"
                  : "border border-border bg-surface text-ink hover:bg-cream"
              }`}
            >
              {cat.name} ({count})
            </button>
          );
        })}
      </div>

      {/* Category helper description */}
      {activeCategory !== "all" && (
        <p className="mt-4 text-sm text-muted">
          {categories.find((c) => c.slug === activeCategory)?.shortDesc}
        </p>
      )}

      {/* Vehicles Grid */}
      <div className="mt-7 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((vehicle) => (
          <VehicleCard key={vehicle.id} vehicle={vehicle} />
        ))}
      </div>
    </div>
  );
}
