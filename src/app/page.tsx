import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  CalendarCheck,
  CarFront,
  CheckCircle2,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import {
  getGalleryPhotosAsync,
  getPublishedServices,
  getPublishedTestimonials,
  getPublishedTours,
  getPublishedVehicles,
  getSiteSettings,
} from "@/lib/data";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { QuickQuoteForm } from "@/components/QuickQuoteForm";
import { VehicleCard } from "@/components/VehicleCard";
import { TourCard } from "@/components/TourCard";
import { ServiceIcon } from "@/components/ServiceIcon";

export const revalidate = 60;

export default async function HomePage() {
  const [settings, vehicles, tours, services, testimonials, galleryPhotos] =
    await Promise.all([
      getSiteSettings(),
      getPublishedVehicles(),
      getPublishedTours(),
      getPublishedServices(),
      getPublishedTestimonials(),
      getGalleryPhotosAsync(),
    ]);
  const stripPhotos = [
    "/media/photos/dzire-silver-coastal-01.webp",
    "/media/photos/ertiga-leather-interior-01.webp",
    "/media/photos/urbania-grey-side-01.webp",
    "/media/photos/tempo-traveller-red-shankar-04.webp",
    "/media/photos/bus-interior-tan-recliners-12.webp",
    "/media/photos/audi-white-angle-02.webp",
  ];
  const featuredFleetSlugs = [
    "maruti-suzuki-ertiga",
    "maruti-suzuki-dzire",
    "toyota-innova-crysta",
    "toyota-fortuner",
    "force-tempo-traveller",
    "ac-tourist-coach-bus",
  ];
  const featuredVehicles = featuredFleetSlugs
    .map((slug) => vehicles.find((v) => v.slug === slug))
    .filter((v): v is NonNullable<typeof v> => Boolean(v));

  const heroWhatsApp = buildWhatsAppUrl(
    settings.whatsappNumber,
    "Namaste Shankar Travels, I'd like to enquire about a cab / tour package from Visakhapatnam."
  );

  const trustTiles = [
    {
      icon: MapPin,
      title: "Madhurawada Local Base",
      desc: "Based in Pothinamallayya Palem, Madhurawada for prompt Vizag & airport pickups.",
    },
    {
      icon: ShieldCheck,
      title: "Upfront Package Fares",
      desc: "Clear rates for Vizag local slabs and 1-Day / 2-Day Araku Valley tours.",
    },
    {
      icon: CarFront,
      title: "Sedans to AC Coaches",
      desc: "Dzire, 2026 Ertiga, SUVs, Luxury cars, Force Urbania, Tempo Travellers & Buses.",
    },
    {
      icon: Phone,
      title: "Direct Owner Response",
      desc: "Speak directly with Shankar on call or WhatsApp — no call-centre middlemen.",
    },
  ];

  const bookingSteps = [
    {
      step: "01",
      title: "Share Your Trip Plan",
      desc: "Submit pickup, destination, travel date and passenger count online or on WhatsApp.",
    },
    {
      step: "02",
      title: "Receive Fare Quote",
      desc: "Shankar calls or messages you back directly with availability and the exact fare.",
    },
    {
      step: "03",
      title: "Confirm Manually",
      desc: "Approve the vehicle and pickup timing — no online prepayment required to enquire.",
    },
    {
      step: "04",
      title: "Enjoy Your Ride",
      desc: "Your clean AC cab, tempo traveller or tourist bus arrives on schedule.",
    },
  ];

  return (
    <div>
      {/* HERO */}
      <section className="relative overflow-hidden bg-navy text-white">
        <div className="absolute inset-0">
          <Image
            src="/media/photos/fortuner-white-hills-01.webp"
            alt="Shankar Travels vehicle on misty Eastern Ghats hill road"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center opacity-55"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-navy-deep/95 via-navy/85 to-navy/50" />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 pb-20 pt-12 sm:pb-24 sm:pt-16 lg:py-24">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-xs font-semibold tracking-wide text-white backdrop-blur-sm">
                <MapPin className="h-3.5 w-3.5 text-saffron" aria-hidden="true" />
                Madhurawada, Visakhapatnam (Vizag)
              </span>

              <h1 className="font-heading mt-5 text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
                {settings.heroHeadline}
              </h1>

              <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/85 sm:text-lg">
                {settings.heroSubheadline}
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                <Link
                  href="/book"
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-saffron px-6 py-3 text-sm font-semibold text-white shadow-lg transition hover:bg-saffron-hover sm:text-base"
                >
                  <CalendarCheck className="h-5 w-5" aria-hidden="true" />
                  <span>Book Now / Get Quote</span>
                </Link>
                <a
                  href={heroWhatsApp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-whatsapp px-6 py-3 text-sm font-semibold text-white shadow-lg transition hover:brightness-110 sm:text-base"
                >
                  <MessageCircle className="h-5 w-5" aria-hidden="true" />
                  <span>WhatsApp Us</span>
                </a>
                <a
                  href={settings.phoneHref}
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-white/35 bg-white/10 px-5 py-3 text-sm font-semibold text-white backdrop-blur-sm transition hover:bg-white/20 sm:text-base"
                >
                  <Phone className="h-4 w-4 text-saffron" aria-hidden="true" />
                  <span>{settings.phoneDisplay}</span>
                </a>
              </div>
            </div>

            {/* Hero Feature Snapshot Card */}
            <div className="hidden lg:col-span-5 lg:block">
              <div className="rounded-3xl border border-white/15 bg-navy-deep/80 p-6 backdrop-blur-md">
                <div className="relative aspect-[16/10] overflow-hidden rounded-2xl">
                  <Image
                    src="/media/photos/ertiga-white-trees-10.webp"
                    alt="New 2026 6+1 Seater Maruti Suzuki Ertiga"
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 420px"
                    className="object-cover"
                  />
                  <span className="absolute bottom-3 left-3 rounded-full bg-araku px-3 py-1 text-xs font-semibold text-white">
                    New 2026 Ertiga (6+1) Available
                  </span>
                </div>
                <div className="mt-4 grid grid-cols-2 gap-3 text-sm">
                  <div className="rounded-2xl bg-white/8 p-3">
                    <p className="text-xs text-white/70">Vizag Local (8h / 80km)</p>
                    <p className="font-heading mt-0.5 text-lg font-bold text-white">
                      ₹2,400 <span className="text-xs font-normal text-white/70">Dzire</span>
                    </p>
                  </div>
                  <div className="rounded-2xl bg-white/8 p-3">
                    <p className="text-xs text-white/70">Araku 1-Day (14 Stops)</p>
                    <p className="font-heading mt-0.5 text-lg font-bold text-white">
                      ₹6,500 <span className="text-xs font-normal text-white/70">Dzire</span>
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* QUICK QUOTE FORM (overlapping hero bottom) */}
      <section aria-label="Quick quote form" className="relative z-10 mx-auto -mt-10 max-w-7xl px-4">
        <QuickQuoteForm vehicles={vehicles} settings={settings} />
      </section>

      {/* TRUST STRIP */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:py-14">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {trustTiles.map((tile) => {
            const Icon = tile.icon;
            return (
              <div
                key={tile.title}
                className="flex items-start gap-3.5 rounded-2xl border border-border bg-surface p-5 shadow-xs"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-teal/12 text-teal">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-heading text-sm font-bold text-navy sm:text-base">
                    {tile.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-muted sm:text-sm">
                    {tile.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* FEATURED FLEET */}
      <section className="mx-auto max-w-7xl px-4 py-10 sm:py-14">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-teal">
              Our Vehicles
            </span>
            <h2 className="font-heading mt-1 text-2xl font-bold text-navy sm:text-3xl">
              Featured Fleet in Visakhapatnam
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-muted sm:text-base">
              Choose from compact sedans, 6+1 Ertiga MUVs, SUVs, luxury wedding
              cars, Force Tempo Travellers and AC tourist buses.
            </p>
          </div>
          <Link
            href="/fleet"
            className="inline-flex min-h-[44px] shrink-0 items-center gap-1.5 rounded-xl border border-navy/20 bg-surface px-4 py-2 text-sm font-semibold text-navy transition hover:bg-navy hover:text-white"
          >
            <span>Explore Full Fleet ({vehicles.length})</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featuredVehicles.map((vehicle) => (
            <VehicleCard key={vehicle.id} vehicle={vehicle} />
          ))}
        </div>
      </section>

      {/* SERVICES GRID */}
      <section className="bg-surface py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-teal">
                What We Offer
              </span>
              <h2 className="font-heading mt-1 text-2xl font-bold text-navy sm:text-3xl">
                Travel Services Across Vizag & Beyond
              </h2>
            </div>
            <Link
              href="/services"
              className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-saffron hover:underline"
            >
              <span>All Services</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((srv) => (
              <Link
                key={srv.id}
                href={`/services/${srv.slug}`}
                className="group flex flex-col rounded-3xl border border-border bg-cream/60 p-6 transition hover:-translate-y-1 hover:border-teal/40 hover:bg-surface hover:shadow-md"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-navy text-white transition group-hover:bg-saffron">
                  <ServiceIcon name={srv.iconName} className="h-6 w-6" />
                </div>
                <h3 className="font-heading mt-4 text-lg font-bold text-navy">
                  {srv.title}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">
                  {srv.shortDescription}
                </p>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-teal">
                  View Service Details
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* POPULAR TOURS & PACKAGES */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:py-16">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-araku">
              Fixed-Price Packages
            </span>
            <h2 className="font-heading mt-1 text-2xl font-bold text-navy sm:text-3xl">
              Vizag Local & Araku Valley Tour Packages
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-muted sm:text-base">
              Transparent package tariffs starting from Madhurawada. Araku
              packages include toll and parking (driver food extra).
            </p>
          </div>
          <Link
            href="/tours"
            className="inline-flex min-h-[44px] shrink-0 items-center gap-1.5 rounded-xl border border-navy/20 bg-surface px-4 py-2 text-sm font-semibold text-navy transition hover:bg-navy hover:text-white"
          >
            <span>Compare All 5 Packages</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {tours.slice(0, 3).map((tour) => (
            <TourCard key={tour.id} tour={tour} />
          ))}
        </div>
      </section>

      {/* HOW BOOKING WORKS */}
      <section className="bg-navy py-14 text-white sm:py-16">
        <div className="mx-auto max-w-7xl px-4">
          <div className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-wider text-saffron">
              Simple Process
            </span>
            <h2 className="font-heading mt-1 text-2xl font-bold text-white sm:text-3xl">
              How Booking Works in 4 Easy Steps
            </h2>
          </div>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {bookingSteps.map((item) => (
              <div
                key={item.step}
                className="rounded-3xl border border-white/12 bg-white/6 p-6"
              >
                <span className="font-heading text-3xl font-extrabold text-saffron">
                  {item.step}
                </span>
                <h3 className="font-heading mt-3 text-lg font-bold text-white">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-white/75">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* GALLERY STRIP */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:py-16">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-teal">
              Real Fleet Photos
            </span>
            <h2 className="font-heading mt-1 text-2xl font-bold text-navy sm:text-3xl">
              Inside & Out Gallery ({galleryPhotos.length} Photos)
            </h2>
          </div>
          <Link
            href="/gallery"
            className="inline-flex min-h-[44px] shrink-0 items-center gap-1.5 rounded-xl bg-navy px-5 py-2 text-sm font-semibold text-white transition hover:bg-navy-deep"
          >
            <span>Open Photo & Video Gallery</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {stripPhotos.map((src, idx) => (
            <Link
              key={src}
              href="/gallery"
              className="group relative aspect-square overflow-hidden rounded-2xl bg-navy/10"
            >
              <Image
                src={src}
                alt={`Shankar Travels fleet photo ${idx + 1}`}
                fill
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 180px"
                className="object-cover transition duration-500 group-hover:scale-105"
              />
            </Link>
          ))}
        </div>
      </section>

      {/* CONDITIONAL TESTIMONIALS (only renders if >= 1 published testimonial exists) */}
      {testimonials.length > 0 && (
        <section className="bg-surface py-14">
          <div className="mx-auto max-w-7xl px-4">
            <h2 className="font-heading text-2xl font-bold text-navy sm:text-3xl">
              Traveller Feedback
            </h2>
            <div className="mt-6 grid gap-6 md:grid-cols-3">
              {testimonials.map((t) => (
                <blockquote
                  key={t.id}
                  className="rounded-3xl border border-border bg-cream p-6"
                >
                  <p className="text-sm text-ink">&ldquo;{t.quote}&rdquo;</p>
                  <footer className="mt-4 text-xs font-semibold text-navy">
                    {t.customerName}
                    {t.location ? ` • ${t.location}` : ""}
                  </footer>
                </blockquote>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ABOUT TEASER + MAP & CONTACT */}
      <section className="bg-surface py-14 sm:py-16">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 lg:grid-cols-12">
          <div className="flex flex-col justify-center lg:col-span-5">
            <span className="text-xs font-bold uppercase tracking-wider text-teal">
              About Shankar Travels
            </span>
            <h2 className="font-heading mt-1 text-2xl font-bold text-navy sm:text-3xl">
              Your Local Travel Desk in Madhurawada, Vizag
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
              Led by {settings.contactPerson} from Pothinamallayya Palem,
              Madhurawada, Shankar Travels provides clean, air-conditioned cabs,
              SUVs, luxury wedding cars, Force Tempo Travellers, Urbania vans
              and tourist buses for families, tourists and group trips across
              Visakhapatnam and Araku Valley.
            </p>
            <ul className="mt-5 space-y-2.5 text-sm text-ink">
              <li className="flex items-start gap-2">
                <CheckCircle2
                  className="mt-0.5 h-4 w-4 shrink-0 text-araku"
                  aria-hidden="true"
                />
                <span>{settings.address}</span>
              </li>
              <li className="flex items-start gap-2">
                <Sparkles
                  className="mt-0.5 h-4 w-4 shrink-0 text-saffron"
                  aria-hidden="true"
                />
                <span>
                  Direct enquiries with instant WhatsApp & phone confirmation
                </span>
              </li>
            </ul>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/about"
                className="inline-flex min-h-[44px] items-center justify-center rounded-xl border border-navy/25 px-5 py-2.5 text-sm font-semibold text-navy hover:bg-cream"
              >
                About Our Fleet
              </Link>
              <a
                href={settings.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-navy px-5 py-2.5 text-sm font-semibold text-white hover:bg-navy-deep"
              >
                <Navigation className="h-4 w-4" aria-hidden="true" />
                Get Directions
              </a>
            </div>
          </div>

          <div className="overflow-hidden rounded-3xl border border-border bg-cream shadow-sm lg:col-span-7">
            <iframe
              title="Shankar Travels location on Google Maps"
              src={settings.mapEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-80 w-full border-0 sm:h-96"
            />
          </div>
        </div>
      </section>

      {/* FINAL CTA BAND */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:py-14">
        <div className="flex flex-col items-start justify-between gap-6 rounded-3xl bg-gradient-to-r from-navy to-navy-deep p-7 text-white shadow-xl sm:flex-row sm:items-center sm:p-10">
          <div>
            <h2 className="font-heading text-2xl font-bold sm:text-3xl">
              Planning a Vizag Sightseeing or Araku Trip?
            </h2>
            <p className="mt-2 max-w-xl text-sm text-white/80 sm:text-base">
              Call {settings.contactPerson} on {settings.phoneDisplay} or send
              your dates on WhatsApp for quick availability and fares.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href={settings.phoneHref}
              className="inline-flex min-h-[46px] items-center gap-2 rounded-xl bg-white px-5 py-2.5 text-sm font-semibold text-navy hover:bg-cream"
            >
              <Phone className="h-4 w-4 text-saffron" aria-hidden="true" />
              Call Now
            </a>
            <a
              href={heroWhatsApp}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[46px] items-center gap-2 rounded-xl bg-whatsapp px-5 py-2.5 text-sm font-semibold text-white hover:brightness-110"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              WhatsApp
            </a>
            <Link
              href="/book"
              className="inline-flex min-h-[46px] items-center rounded-xl bg-saffron px-5 py-2.5 text-sm font-semibold text-white hover:bg-saffron-hover"
            >
              Book Online
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
