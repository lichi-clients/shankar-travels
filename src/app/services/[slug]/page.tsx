import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  CalendarCheck,
  CheckCircle2,
  MessageCircle,
  Phone,
} from "lucide-react";
import {
  getPublishedServices,
  getServiceBySlug,
  getSiteSettings,
} from "@/lib/data";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { ServiceIcon } from "@/components/ServiceIcon";

export async function generateStaticParams() {
  const services = await getPublishedServices();
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = await getServiceBySlug(slug);
  if (!service) return { title: "Service Not Found" };
  return {
    title: `${service.title} in Visakhapatnam`,
    description: service.shortDescription,
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [service, allServices, settings] = await Promise.all([
    getServiceBySlug(slug),
    getPublishedServices(),
    getSiteSettings(),
  ]);

  if (!service) notFound();

  const waUrl = buildWhatsAppUrl(
    settings.whatsappNumber,
    `Namaste Shankar Travels, I'd like to enquire about ${service.title}.`
  );

  const otherServices = allServices.filter((s) => s.slug !== service.slug);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:py-12">
      <Link
        href="/services"
        className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-navy hover:text-saffron"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        <span>All Services</span>
      </Link>

      <div className="mt-6 grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <div className="relative aspect-[16/10] overflow-hidden rounded-3xl border border-border bg-navy/5">
            <Image
              src={service.image}
              alt={service.title}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 660px"
              className="object-cover"
            />
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="rounded-3xl border border-border bg-surface p-6 shadow-sm sm:p-8">
            <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-navy text-white">
              <ServiceIcon name={service.iconName} className="h-6 w-6" />
            </div>

            <h1 className="font-heading mt-4 text-2xl font-extrabold text-navy sm:text-3xl">
              {service.title}
            </h1>

            <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
              {service.description}
            </p>

            <div className="mt-6">
              <h2 className="font-heading text-xs font-bold uppercase tracking-wider text-muted">
                Key Details
              </h2>
              <ul className="mt-2.5 space-y-2 text-sm text-ink">
                {service.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-araku"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6">
              <h2 className="font-heading text-xs font-bold uppercase tracking-wider text-muted">
                Commonly Chosen Vehicles
              </h2>
              <div className="mt-2 flex flex-wrap gap-2">
                {service.idealVehicles.map((v) => (
                  <span
                    key={v}
                    className="rounded-lg bg-cream px-3 py-1.5 text-xs font-semibold text-navy"
                  >
                    {v}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-7 space-y-2.5">
              <Link
                href="/book"
                className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-saffron px-5 py-3 text-sm font-semibold text-white hover:bg-saffron-hover"
              >
                <CalendarCheck className="h-4 w-4" aria-hidden="true" />
                Request Quote for {service.title}
              </Link>
              <div className="grid grid-cols-2 gap-2.5">
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl bg-whatsapp px-4 py-2 text-sm font-semibold text-white hover:brightness-110"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  WhatsApp
                </a>
                <a
                  href={settings.phoneHref}
                  className="flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-navy/25 px-4 py-2 text-sm font-semibold text-navy hover:bg-cream"
                >
                  <Phone className="h-4 w-4 text-saffron" aria-hidden="true" />
                  Call Now
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Other Services */}
      <section className="mt-14">
        <h2 className="font-heading text-xl font-bold text-navy sm:text-2xl">
          Other Services
        </h2>
        <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {otherServices.map((s) => (
            <Link
              key={s.id}
              href={`/services/${s.slug}`}
              className="rounded-2xl border border-border bg-surface p-4 text-sm font-semibold text-navy transition hover:border-teal hover:bg-cream"
            >
              {s.title} →
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
