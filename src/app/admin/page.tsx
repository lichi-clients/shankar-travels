import Link from "next/link";
import {
  CalendarClock,
  CarFront,
  ClipboardList,
  Clock,
  Map,
  Settings,
  UserCheck,
} from "lucide-react";
import { requireAdminPage } from "@/lib/supabase/admin-auth";
import { AdminSetupNotice } from "@/components/admin/AdminSetupNotice";
import { AdminShell } from "@/components/admin/AdminShell";

export const dynamic = "force-dynamic";

const STATUSES = [
  "New",
  "Contacted",
  "Quoted",
  "Confirmed",
  "Completed",
  "Cancelled",
] as const;

export default async function AdminDashboardPage() {
  const session = await requireAdminPage();
  if (!session) {
    return <AdminSetupNotice />;
  }

  const { supabase, user } = session;
  const now = new Date();
  const todayStr = now.toISOString().split("T")[0];
  const startOfToday = new Date(
    now.getFullYear(),
    now.getMonth(),
    now.getDate()
  ).toISOString();
  const weekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000).toISOString();

  const [enquiriesRes, vehiclesRes, toursRes, driversRes] = await Promise.all([
    supabase
      .from("enquiries")
      .select(
        "id, reference_code, name, mobile, pickup, destination, travel_date, vehicle_preference, status, created_at"
      )
      .order("created_at", { ascending: false }),
    supabase.from("vehicles").select("id", { count: "exact", head: true }),
    supabase.from("tours").select("id", { count: "exact", head: true }),
    supabase
      .from("drivers")
      .select("id", { count: "exact", head: true })
      .eq("is_active", true),
  ]);

  const enquiries = enquiriesRes.data || [];
  const newToday = enquiries.filter(
    (e) => e.created_at >= startOfToday && e.status === "New"
  ).length;
  const thisWeek = enquiries.filter((e) => e.created_at >= weekAgo).length;

  const statusCounts = STATUSES.reduce<Record<string, number>>((acc, s) => {
    acc[s] = enquiries.filter((e) => e.status === s).length;
    return acc;
  }, {});

  const upcomingTrips = enquiries
    .filter(
      (e) =>
        e.travel_date >= todayStr &&
        e.status !== "Cancelled" &&
        e.status !== "Completed"
    )
    .sort((a, b) => a.travel_date.localeCompare(b.travel_date))
    .slice(0, 6);

  return (
    <AdminShell userEmail={user.email}>
      <div className="space-y-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h1 className="font-heading text-2xl font-extrabold text-navy sm:text-3xl">
              Admin Dashboard
            </h1>
            <p className="mt-1 text-sm text-muted">
              Overview of customer enquiries, upcoming trips and website content.
            </p>
          </div>
          <Link
            href="/admin/enquiries"
            className="inline-flex min-h-[44px] items-center justify-center rounded-xl bg-saffron px-5 py-2 text-sm font-semibold text-white hover:bg-saffron-hover"
          >
            Manage Enquiries
          </Link>
        </div>

        {/* Top KPI Cards */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-2xl border border-border bg-surface p-5 shadow-xs">
            <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-muted">
              <span>New Today</span>
              <Clock className="h-4 w-4 text-saffron" aria-hidden="true" />
            </div>
            <p className="font-heading mt-2 text-3xl font-extrabold text-navy">
              {newToday}
            </p>
          </div>

          <div className="rounded-2xl border border-border bg-surface p-5 shadow-xs">
            <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-muted">
              <span>This Week</span>
              <ClipboardList className="h-4 w-4 text-teal" aria-hidden="true" />
            </div>
            <p className="font-heading mt-2 text-3xl font-extrabold text-navy">
              {thisWeek}
            </p>
          </div>

          <div className="rounded-2xl border border-border bg-surface p-5 shadow-xs">
            <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-muted">
              <span>Vehicles & Tours</span>
              <CarFront className="h-4 w-4 text-araku" aria-hidden="true" />
            </div>
            <p className="font-heading mt-2 text-3xl font-extrabold text-navy">
              {vehiclesRes.count ?? 0}{" "}
              <span className="text-sm font-semibold text-muted">
                / {toursRes.count ?? 0} tours
              </span>
            </p>
          </div>

          <div className="rounded-2xl border border-border bg-surface p-5 shadow-xs">
            <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-muted">
              <span>Active Drivers</span>
              <UserCheck className="h-4 w-4 text-navy" aria-hidden="true" />
            </div>
            <p className="font-heading mt-2 text-3xl font-extrabold text-navy">
              {driversRes.count ?? 0}
            </p>
          </div>
        </div>

        {/* Status Counts */}
        <section className="rounded-3xl border border-border bg-surface p-5 sm:p-6">
          <h2 className="font-heading text-lg font-bold text-navy">
            Enquiries by Status ({enquiries.length} total)
          </h2>
          <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {STATUSES.map((st) => (
              <Link
                key={st}
                href={`/admin/enquiries?status=${encodeURIComponent(st)}`}
                className="rounded-2xl border border-border bg-cream/60 p-3.5 transition hover:border-teal"
              >
                <div className="text-xs font-semibold text-muted">{st}</div>
                <div className="font-heading mt-1 text-2xl font-extrabold text-navy">
                  {statusCounts[st] ?? 0}
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Upcoming Trips + Quick Shortcuts */}
        <div className="grid gap-6 lg:grid-cols-12">
          <section className="rounded-3xl border border-border bg-surface p-5 sm:p-6 lg:col-span-8">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <CalendarClock className="h-5 w-5 text-saffron" aria-hidden="true" />
                <h2 className="font-heading text-lg font-bold text-navy">
                  Upcoming Trips
                </h2>
              </div>
              <Link
                href="/admin/enquiries"
                className="text-xs font-semibold text-teal hover:underline"
              >
                View all →
              </Link>
            </div>

            {upcomingTrips.length === 0 ? (
              <p className="mt-6 rounded-2xl bg-cream p-6 text-center text-sm text-muted">
                No upcoming trips yet. New customer enquiries from the website
                will appear here.
              </p>
            ) : (
              <div className="mt-4 space-y-3">
                {upcomingTrips.map((trip) => (
                  <Link
                    key={trip.id}
                    href={`/admin/enquiries?ref=${encodeURIComponent(
                      trip.reference_code
                    )}`}
                    className="flex flex-col justify-between gap-2 rounded-2xl border border-border bg-cream/50 p-4 transition hover:border-teal sm:flex-row sm:items-center"
                  >
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono text-xs font-bold text-navy">
                          {trip.reference_code}
                        </span>
                        <span className="rounded-full bg-navy/10 px-2.5 py-0.5 text-[11px] font-semibold text-navy">
                          {trip.status}
                        </span>
                      </div>
                      <p className="mt-1 text-sm font-semibold text-ink">
                        {trip.name} • {trip.pickup} → {trip.destination}
                      </p>
                      <p className="text-xs text-muted">
                        {trip.vehicle_preference} • {trip.mobile}
                      </p>
                    </div>
                    <div className="text-xs font-bold text-araku sm:text-right">
                      {trip.travel_date}
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </section>

          <section className="rounded-3xl border border-border bg-surface p-5 sm:p-6 lg:col-span-4">
            <h2 className="font-heading text-lg font-bold text-navy">
              Quick Actions
            </h2>
            <div className="mt-4 space-y-2.5">
              <Link
                href="/admin/vehicles"
                className="flex min-h-[44px] items-center gap-2.5 rounded-xl border border-border bg-cream/60 px-4 text-sm font-semibold text-navy hover:bg-cream"
              >
                <CarFront className="h-4 w-4 text-saffron" aria-hidden="true" />
                Manage Vehicles & Photos
              </Link>
              <Link
                href="/admin/tours"
                className="flex min-h-[44px] items-center gap-2.5 rounded-xl border border-border bg-cream/60 px-4 text-sm font-semibold text-navy hover:bg-cream"
              >
                <Map className="h-4 w-4 text-araku" aria-hidden="true" />
                Edit Tours & Package Fares
              </Link>
              <Link
                href="/admin/drivers"
                className="flex min-h-[44px] items-center gap-2.5 rounded-xl border border-border bg-cream/60 px-4 text-sm font-semibold text-navy hover:bg-cream"
              >
                <UserCheck className="h-4 w-4 text-teal" aria-hidden="true" />
                Manage Drivers
              </Link>
              <Link
                href="/admin/settings"
                className="flex min-h-[44px] items-center gap-2.5 rounded-xl border border-border bg-cream/60 px-4 text-sm font-semibold text-navy hover:bg-cream"
              >
                <Settings className="h-4 w-4 text-navy" aria-hidden="true" />
                Edit Phone, Map & Hero Text
              </Link>
            </div>
          </section>
        </div>
      </div>
    </AdminShell>
  );
}
